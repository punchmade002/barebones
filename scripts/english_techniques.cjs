// Builds english-techniques.js: the technique map for each poem, as positions and our own notes only.
//
//     node scripts/english_techniques.cjs                    rebuild english-techniques.js from drafts/techniques/
//     node scripts/english_techniques.cjs --check <file>     check one source file, writing nothing
//     node scripts/english_techniques.cjs --resolve <file>   turn a working file for a poem in copyright into a
//                                                            positions-only source, then delete the working file
//
// Sources are drafts/techniques/<poet>/<poem-slug>.json. A note marks its words with "at": a list of
//   [line, "phrase"]     public-domain poems: the phrase is found in the line of english-poems.js, or
//   [line, first, last]  poems in copyright: word indices only, so no poem text is kept in the repo.
// Lines count non-blank lines from 1; words count from 0, split on whitespace (as english.js draws the poem).
//
// A poem in copyright is written in a working file kept outside the repo, with the anchored lines as read from
// the licensed copy: { poet, poem, lines: { "12": "the line" }, whole, notes: [{ ..., at: [[12, "phrase"]] }] }.
// --resolve checks every line against its fingerprint in english-lines.js (so a misread line can't misplace a
// highlight), locates the phrases, refuses notes that quote four or more words of the poem in a row, writes the
// positions-only source and deletes the working file.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "drafts", "techniques");
const GROUPS = new Set(["imagery", "sound", "figurative", "structure"]);
global.window = {};
require(path.join(ROOT, "english-poems.js"));
require(path.join(ROOT, "english-lines.js"));
// Kept here, not read off window later, so a caller that replaces window (the tests do) can't empty them
const POEMS = window.ENGLISH_POEMS, LINES = window.ENGLISH_LINES;

// Quote marks around a word ("‘My") aren't part of it, as in english.js's word split
const norm = (w) => w.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']/g, "").replace(/^'+|'+$/g, "");
// The same word split and hash as english.js's line fingerprints
const fpWords = (s) => String(s).replace(/[’‘]/g, "'").split(/[^A-Za-z0-9']+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean).map((w) => w.toLowerCase());
const fingerprint = (poet, poem, line) => crypto.createHash("sha256").update(`${poet}|${poem}|${fpWords(line).join(" ")}`).digest("hex").slice(0, 16);
const slug = (title) => title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Index of the phrase's first and last word in the line, matching words without case or punctuation
function locate(lineWords, phrase) {
  const want = phrase.trim().split(/\s+/).map(norm);
  const have = lineWords.map(norm);
  for (let s = 0; s + want.length <= have.length; s++) {
    if (want.every((w, k) => have[s + k] === w)) return [s, s + want.length - 1];
  }
  return null;
}

function checkNote(where, n) {
  if (!n.technique || !n.note || !GROUPS.has(n.group)) throw new Error(`${where}: every note needs a technique, a note and a group (${[...GROUPS].join(", ")})`);
  if (!Array.isArray(n.at) || !n.at.length) throw new Error(`${where}: "${n.technique}" has no "at"`);
}

// One source file → { whole, notes } with numeric positions
function compile(file, src) {
  const pd = POEMS[src.poet]?.[src.poem]?.text;
  const lines = pd?.split("\n").filter((l) => l.trim()).map((l) => l.trim().split(/\s+/));
  const count = lines?.length ?? LINES[src.poet]?.[src.poem]?.lines?.length;
  if (!count) throw new Error(`${file}: ${src.poet} / ${src.poem} is neither in english-poems.js nor english-lines.js`);
  const notes = src.notes.map((n) => {
    checkNote(file, n);
    return {
      technique: n.technique, group: n.group, note: n.note,
      at: n.at.map((a) => {
        if (typeof a[1] === "number") {
          if (!(a[0] >= 1 && a[0] <= count && Number.isInteger(a[1]) && Number.isInteger(a[2]) && a[1] >= 0 && a[1] <= a[2])) throw new Error(`${file}: bad position ${JSON.stringify(a)}`);
          if (lines && a[2] >= lines[a[0] - 1].length) throw new Error(`${file}: position ${JSON.stringify(a)} runs past its line`);
          return a.slice(0, 3);
        }
        if (!lines) throw new Error(`${file}: "${a[1]}" is a phrase, but ${src.poem} is in copyright, so only positions may be stored (use --resolve)`);
        const hit = lines[a[0] - 1] && locate(lines[a[0] - 1], a[1]);
        if (!hit) throw new Error(`${file}: "${a[1]}" not found in line ${a[0]}`);
        return [a[0], ...hit];
      }),
    };
  });
  return { whole: src.whole || [], notes };
}

function build() {
  const out = {};
  const files = fs.existsSync(SRC) ? fs.readdirSync(SRC, { recursive: true }).filter((f) => f.endsWith(".json")) : [];
  for (const f of files.sort()) {
    const src = JSON.parse(fs.readFileSync(path.join(SRC, f), "utf8"));
    (out[src.poet] ??= {})[src.poem] = compile(f, src);
  }
  return out;
}

function resolve(file) {
  const w = JSON.parse(fs.readFileSync(file, "utf8"));
  if (path.resolve(file).startsWith(ROOT + path.sep)) throw new Error("Keep the working file outside the repo: it holds lines of a poem in copyright");
  const fp = LINES[w.poet]?.[w.poem]?.lines;
  if (!fp) throw new Error(`${w.poet} / ${w.poem} has no line fingerprints, so its lines can't be checked`);
  const bad = Object.entries(w.lines).filter(([n, l]) => fp[n - 1] && fp[n - 1] !== fingerprint(w.poet, w.poem, l)).map(([n]) => n);
  const missing = Object.keys(w.lines).filter((n) => n < 1 || n > fp.length);
  if (bad.length || missing.length) throw new Error(`Lines don't match the official text: ${[...bad, ...missing].join(", ")}. Check them against the licensed copy.`);
  // Notes are our own words: a run of four or more of the poem's words would be quoting it
  const runs = new Set();
  for (const l of Object.values(w.lines)) { const ws = fpWords(l); for (let i = 0; i + 4 <= ws.length; i++) runs.add(ws.slice(i, i + 4).join(" ")); }
  for (const n of [...w.notes, ...(w.whole || [])]) {
    const ws = fpWords(n.note);
    for (let i = 0; i + 4 <= ws.length; i++) if (runs.has(ws.slice(i, i + 4).join(" "))) throw new Error(`"${n.technique}" quotes the poem ("${ws.slice(i, i + 4).join(" ")}…"): say it in your own words`);
  }
  const notes = w.notes.map((n) => {
    checkNote(file, n);
    return { technique: n.technique, group: n.group, note: n.note, at: n.at.map(([line, phrase]) => {
      const text = w.lines[line];
      if (!text) throw new Error(`"${phrase}": line ${line} isn't in "lines"`);
      const hit = locate(text.trim().split(/\s+/), phrase);
      if (!hit) throw new Error(`"${phrase}" not found in line ${line}`);
      return [line, ...hit];
    }) };
  });
  const out = path.join(SRC, w.poet, `${slug(w.poem)}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `${JSON.stringify({ poet: w.poet, poem: w.poem, whole: w.whole || [], notes }, null, 2)}\n`);
  fs.rmSync(file);
  return out;
}

if (require.main === module) {
  const [flag, file] = process.argv.slice(2);
  try {
    if (flag === "--check") {
      const src = JSON.parse(fs.readFileSync(file, "utf8"));
      const { notes } = compile(path.basename(file), src);
      console.log(`OK: ${src.poem}, ${notes.length} notes`);
    } else if (flag === "--resolve") {
      console.log(`Wrote ${path.relative(ROOT, resolve(file))} (positions only) and deleted the working file`);
    } else {
      const data = build();
      const n = Object.values(data).reduce((a, p) => a + Object.keys(p).length, 0);
      fs.writeFileSync(path.join(ROOT, "english-techniques.js"),
        "// Generated by scripts/english_techniques.cjs from drafts/techniques/. Positions and our own notes only, no poem text.\n" +
        "// at: [line, firstWord, lastWord]; line counts non-blank lines from 1, words count from 0 (split on whitespace).\n" +
        `window.ENGLISH_TECHNIQUES = ${JSON.stringify(data, null, 1)};\n`);
      console.log(`Wrote english-techniques.js: ${n} poem${n === 1 ? "" : "s"}`);
    }
  } catch (e) { console.error(e.message); process.exit(1); }
}

module.exports = { build, locate, resolve, fingerprint, LINES };
