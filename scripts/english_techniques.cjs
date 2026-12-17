// Builds english-techniques.js: the technique map for each poem, as positions and our own notes only.
//
//     node scripts/english_techniques.cjs                    rebuild english-techniques.js from drafts/techniques/
//     node scripts/english_techniques.cjs --check <file>     check one source file, writing nothing
//     node scripts/english_techniques.cjs --resolve <file>   turn a working file for a poem in copyright into a
//                                                            positions-only source, then delete the working file
//     node scripts/english_techniques.cjs --convert <file>   one-off: move an old source counted in whitespace
//                                                            chunks to word counts, from a working file of its lines
//     node scripts/english_techniques.cjs --fingerprint <file>  record line fingerprints for a poem in copyright
//                                                            from two independent copies that agree word for word
//
// Sources are drafts/techniques/<poet>/<poem-slug>.json. A note marks its words with "at": a list of
//   [line, "phrase"]     public-domain poems: the phrase is found in the line of english-poems.js, or
//   [line, first, last]  poems in copyright: word indices only, so no poem text is kept in the repo; the source
//                        says "positions": "words".
// Lines count non-blank lines from 1. Words count from 0 and are split exactly as the line fingerprints split them
// (letters, digits and apostrophes; dashes and other punctuation aren't words), so a student's copy that spaces a
// dash differently, or that OCR read with different punctuation, still puts each highlight on the right words.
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

// The same word split and hash as english.js's line fingerprints
const fpWords = (s) => String(s).replace(/[’‘]/g, "'").split(/[^A-Za-z0-9']+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean).map((w) => w.toLowerCase());
const fingerprint = (poet, poem, line) => crypto.createHash("sha256").update(`${poet}|${poem}|${fpWords(line).join(" ")}`).digest("hex").slice(0, 16);
const slug = (title) => title.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Index of the phrase's first and last word in the line, matching words without case or punctuation
function locate(line, phrase) {
  const want = fpWords(phrase), have = fpWords(line);
  if (!want.length) return null;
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
  const lines = pd?.split("\n").filter((l) => l.trim());
  const count = lines?.length ?? LINES[src.poet]?.[src.poem]?.lines?.length;
  if (!count) throw new Error(`${file}: ${src.poet} / ${src.poem} is neither in english-poems.js nor english-lines.js`);
  const notes = src.notes.map((n) => {
    checkNote(file, n);
    return {
      technique: n.technique, group: n.group, note: n.note,
      at: n.at.map((a) => {
        if (typeof a[1] === "number") {
          if (src.positions !== "words") throw new Error(`${file}: numeric positions need "positions": "words" (an old whitespace-counted source? use --convert)`);
          if (!(a[0] >= 1 && a[0] <= count && Number.isInteger(a[1]) && Number.isInteger(a[2]) && a[1] >= 0 && a[1] <= a[2])) throw new Error(`${file}: bad position ${JSON.stringify(a)}`);
          if (lines && a[2] >= fpWords(lines[a[0] - 1]).length) throw new Error(`${file}: position ${JSON.stringify(a)} runs past its line`);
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

// A working file: outside the repo, and every line it gives matches the official fingerprint
function readWorking(file) {
  const w = JSON.parse(fs.readFileSync(file, "utf8"));
  if (path.resolve(file).startsWith(ROOT + path.sep)) throw new Error("Keep the working file outside the repo: it holds lines of a poem in copyright");
  const fp = LINES[w.poet]?.[w.poem]?.lines;
  if (!fp) throw new Error(`${w.poet} / ${w.poem} has no line fingerprints, so its lines can't be checked`);
  const bad = Object.entries(w.lines).filter(([n, l]) => fp[n - 1] && fp[n - 1] !== fingerprint(w.poet, w.poem, l)).map(([n]) => n);
  const missing = Object.keys(w.lines).filter((n) => n < 1 || n > fp.length);
  if (bad.length || missing.length) throw new Error(`Lines don't match the official text: ${[...bad, ...missing].join(", ")}. Check them against the licensed copy.`);
  return w;
}

// { poet, poem, copies: [{ url, lines: ["line", ...] }, ...] }: any two copies from different sites whose every
// line has the same words become the official text. Lines under 3 words get no fingerprint (as in english-lines.js).
function fingerprints(file) {
  if (path.resolve(file).startsWith(ROOT + path.sep)) throw new Error("Keep the working file outside the repo: it holds a poem in copyright");
  const w = JSON.parse(fs.readFileSync(file, "utf8"));
  global.window = {};
  require(path.join(ROOT, "english-course.js"));
  const poet = window.ENGLISH_COURSE.poets.find((p) => p.id === w.poet);
  if (!poet || ![...(poet.higher || []), ...(poet.ordinary || [])].includes(w.poem)) throw new Error(`${w.poet} / ${w.poem} isn't a poem on the course (check the exact title)`);
  if (POEMS[w.poet]?.[w.poem]) throw new Error(`${w.poem} is public domain and stored in english-poems.js already`);
  const copies = (w.copies || []).map((c) => ({ ...c, lines: c.lines.filter((l) => l.trim()) }));
  const host = (u) => new URL(u).hostname.replace(/^www\./, "");
  const same = (a, b) => a.lines.length === b.lines.length && a.lines.every((l, i) => fpWords(l).join(" ") === fpWords(b.lines[i]).join(" "));
  let pair = null;
  for (let i = 0; i < copies.length && !pair; i++) for (let j = i + 1; j < copies.length && !pair; j++) {
    if (host(copies[i].url) !== host(copies[j].url) && same(copies[i], copies[j])) pair = copies[i];
  }
  // "single": true is for poems with only one full copy online (agreed with the user 2026-12-17); the dictionary
  // check below is then the only guard against a copying slip
  if (!pair && w.single && copies.length === 1) pair = copies[0];
  if (!pair) {
    const [a, b] = copies;
    if (!a || !b) throw new Error("Give at least two copies from different sites");
    const diff = a.lines.length !== b.lines.length ? [`line counts differ: ${a.lines.length} vs ${b.lines.length}`]
      : a.lines.map((l, i) => fpWords(l).join(" ") !== fpWords(b.lines[i]).join(" ") ? `line ${i + 1}` : null).filter(Boolean);
    throw new Error(`No two copies from different sites agree word for word (${diff.slice(0, 8).join(", ")}). Fix copying slips, or add a third copy.`);
  }
  const lines = pair.lines.map((l) => fpWords(l).length < 3 ? null : fingerprint(w.poet, w.poem, l));
  // Several writers may run at once: take a lock, and read the file afresh inside it
  const target = path.join(ROOT, "english-lines.js"), lock = `${target}.lock`;
  for (let tries = 0; ; tries++) {
    try { fs.mkdirSync(lock); break; } catch (e) {
      if (e.code !== "EEXIST" || tries > 300) throw new Error(`english-lines.js is locked (${lock}); try again`);
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
  }
  try {
    const src = fs.readFileSync(target, "utf8"), win = {};
    new Function("window", src)(win);
    const all = win.ENGLISH_LINES;
    all[w.poet] ||= {};
    const old = all[w.poet][w.poem] || {};
    if (old.lines && old.lines.join() !== lines.join()) throw new Error(`${w.poem} already has different fingerprints: not overwriting them`);
    all[w.poet][w.poem] = { ...old, lines };
    fs.writeFileSync(target, `${src.split("window.ENGLISH_LINES")[0]}window.ENGLISH_LINES = ${JSON.stringify(all)};\n`);
    Object.assign(LINES, all);
  } finally { fs.rmdirSync(lock); }
  fs.unlinkSync(file);
  // Typos travel between sites (two copied "amoong"), so name words no dictionary knows for a second look
  let dict = null;
  try { dict = new Set(fs.readFileSync("/usr/share/dict/words", "utf8").toLowerCase().split("\n")); } catch {}
  const odd = dict ? [...new Set(pair.lines.flatMap(fpWords))].filter((x) => !/\d/.test(x) && !dict.has(x) && !dict.has(x.replace(/'s$|s$|es$|ed$|d$|ing$|'d$|ly$|er$|est$/, ""))) : [];
  return { count: lines.length, odd };
}

function resolve(file) {
  const w = readWorking(file);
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
      const hit = locate(text, phrase);
      if (!hit) throw new Error(`"${phrase}" not found in line ${line}`);
      return [line, ...hit];
    }) };
  });
  const out = path.join(SRC, w.poet, `${slug(w.poem)}.json`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, `${JSON.stringify({ poet: w.poet, poem: w.poem, positions: "words", whole: w.whole || [], notes }, null, 2)}\n`);
  fs.rmSync(file);
  return out;
}

// [line, firstChunk, lastChunk] counted in whitespace chunks → the same span counted in words
function chunksToWords(text, [line, a, b]) {
  const sizes = text.trim().split(/\s+/).map((c) => fpWords(c).length);
  const start = (k) => sizes.slice(0, k).reduce((x, y) => x + y, 0);
  if (b >= sizes.length) throw new Error(`line ${line}: chunk ${b} is past the end of the line`);
  const span = [line, start(a), start(b) + sizes[b] - 1];
  // A highlight on punctuation alone (a caesura on "...") moves to the word just before the pause
  if (span[2] < span[1]) {
    if (span[1] === 0) throw new Error(`line ${line}: chunks ${a}-${b} hold no words and nothing comes before them`);
    return [line, span[1] - 1, span[1] - 1];
  }
  return span;
}

function convert(file) {
  const w = readWorking(file);
  const out = path.join(SRC, w.poet, `${slug(w.poem)}.json`);
  const src = JSON.parse(fs.readFileSync(out, "utf8"));
  if (src.positions === "words") throw new Error(`${path.relative(ROOT, out)} is already counted in words`);
  for (const n of src.notes) n.at = n.at.map((a) => {
    if (!w.lines[a[0]]) throw new Error(`line ${a[0]} isn't in the working file`);
    return chunksToWords(w.lines[a[0]], a);
  });
  fs.writeFileSync(out, `${JSON.stringify({ poet: src.poet, poem: src.poem, positions: "words", whole: src.whole, notes: src.notes }, null, 2)}\n`);
  // For the person converting to check each highlight still sits on words that fit its note (printed, never stored)
  const shown = src.notes.map((n) => `${n.technique} | ${n.at.map(([l, a, b]) => `${l}: ${fpWords(w.lines[l]).slice(a, b + 1).join(" ")}`).join(" / ")}`);
  fs.rmSync(file);
  return { out, shown };
}

if (require.main === module) {
  const [flag, file] = process.argv.slice(2);
  try {
    if (flag === "--check") {
      const src = JSON.parse(fs.readFileSync(file, "utf8"));
      const { notes } = compile(path.basename(file), src);
      console.log(`OK: ${src.poem}, ${notes.length} notes`);
    } else if (flag === "--convert") {
      const { out, shown } = convert(file);
      console.log(`Converted ${path.relative(ROOT, out)} to word counts and deleted the working file. Highlights now cover:\n${shown.join("\n")}`);
    } else if (flag === "--fingerprint") {
      const { count, odd } = fingerprints(file);
      console.log(`Recorded ${count} line fingerprints in english-lines.js and deleted the working file`);
      if (odd.length) console.log(`Not in the dictionary (fine if they're names, dialect or coinages; a typo shared by both copies needs a third copy and a rerun): ${odd.join(", ")}`);
    } else if (flag === "--resolve") {
      console.log(`Wrote ${path.relative(ROOT, resolve(file))} (positions only) and deleted the working file`);
    } else {
      const data = build();
      const n = Object.values(data).reduce((a, p) => a + Object.keys(p).length, 0);
      fs.writeFileSync(path.join(ROOT, "english-techniques.js"),
        "// Generated by scripts/english_techniques.cjs from drafts/techniques/. Positions and our own notes only, no poem text.\n" +
        "// at: [line, firstWord, lastWord]; line counts non-blank lines from 1, words count from 0 (split as the line fingerprints split them).\n" +
        `window.ENGLISH_TECHNIQUES = ${JSON.stringify(data, null, 1)};\n`);
      console.log(`Wrote english-techniques.js: ${n} poem${n === 1 ? "" : "s"}`);
    }
  } catch (e) { console.error(e.message); process.exit(1); }
}

module.exports = { build, locate, resolve, convert, fingerprints, chunksToWords, fingerprint, LINES };
