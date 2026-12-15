#!/usr/bin/env node
// Wires a lesson into the app (LESSONS.md section 16; COST_PLAYBOOK stage 12). DRY RUN by default: it prints what it
// would change. Only --write edits files.
//   node scripts/wire_lesson.cjs <lesson-id> [--write] [--chapter c] [--minutes n] [--kind test] [--after <id>] [--root dir]
//   node scripts/wire_lesson.cjs --self-test
// What it does:
//   1. lessons/index.js: adds the registry entry (visuals file first, then the lesson, then the audio manifest if
//      lessons/audio/<id>/manifest.js exists), or, for an existing entry, bumps the ?v= of each file that changed, and
//      adds a visuals or audio file the entry lacks. Edits are text-level, so the file's comments survive. A new entry
//      goes after its chapter's last lesson (before the chapter test), so series order holds.
//   2. app.html: bumps lessons/index.js?v= if the registry changed.
//   3. Reports (never edits): bear-chat.css / bear-chat.js version bumps needed, CSS classes the visuals use that
//      bear-chat.css lacks, other pages that mention lessons/index.js?v=, and the commands to run next.
// Which files "changed": a record in drafts/lessons/<subject>/_build/<id>/wired.json (hashes at the last --write); with
// no record, git (the file against the commit that put its current ?v=N in the registry). The audio manifest is
// gitignored, so it only has the record.
// A new entry's chapter and title come from drafts/lessons/<subject>/series.json (title: lesson file's own title, which
// the test requires to equal the registry title); minutes is a guess at LESSONS.md section 6's rates unless --minutes.
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const os = require("node:os");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const { fs, path, DEFAULT_ROOT, fail, loadLesson, buildDir, parseArgs } = require("./lesson_lib.cjs");

const sha = (f) => crypto.createHash("sha1").update(fs.readFileSync(f)).digest("hex");
const git = (root, args) => { try { return execFileSync("git", ["-C", root, ...args], { stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 26 }).toString(); } catch { return null; } };
// Did `file` change since the commit that introduced `needle` (the registry's "<file>?v=N") in `holder`? null: unknown.
function gitChanged(root, holder, needle, file) { // diff --quiet fails with exit 1 when different; distinguish from "no git"
  const c = git(root, ["log", "-S" + needle, "--format=%H", "--", holder]);
  const commit = c && c.split("\n")[0];
  if (!commit) return null;
  try { execFileSync("git", ["-C", root, "diff", "--quiet", commit, "--", file], { stdio: "ignore" }); return false; } catch (e) { return e.status === 1 ? true : null; }
}

// The registry's entries as text blocks: [{ id, start, end }] over the source string.
function entries(src) {
  const out = [], re = /^    "([^"]+)": \{\n[\s\S]*?^    \},?\n/gm;
  for (const m of src.matchAll(re)) out.push({ id: m[1], start: m.index, end: m.index + m[0].length, text: m[0] });
  return out;
}
const field = (text, name) => (text.match(new RegExp(`\\b${name}: ("[^"]*"|[^,\\n]+)`)) || [])[1]?.replace(/^"|"$/g, "");

const RATE = { next: 0.5, choice: 0.5, type: 1, questions: 2 };
function guessMinutes(steps) {
  let m = 0;
  for (const x of steps) {
    const t = x.task; let r = RATE[t.type] ?? 1;
    if (x.id === "exam") { const k = ((t.title || "") + (t.questions || []).join(" ")).match(/\((\d+) marks?\)|: (\d+) marks?/); if (k) r = 0.5 * Number(k[1] || k[2]); }
    m += r;
  }
  return Math.round(m + 2); // plus one fix
}

function seriesInfo(root, subject, id) {
  const f = path.join(root, "drafts", "lessons", subject, "series.json");
  if (!fs.existsSync(f)) return null;
  for (const c of JSON.parse(fs.readFileSync(f, "utf8")).chapters || []) for (const l of c.lessons || [])
    if (`${subject}-${String(c.series).toLowerCase().replace(/\s+/g, "-")}-${l.n}` === id) return { chapter: c.chapter };
  return null;
}

function wire(id, { root = DEFAULT_ROOT, write = false, chapter, minutes, kind, after } = {}) {
  const log = [], next = [];
  const { lesson, visuals } = loadLesson(id, root);
  const subject = lesson.subject;
  const idx = path.join(root, "lessons", "index.js"), appFile = path.join(root, "app.html");
  let src = fs.readFileSync(idx, "utf8");
  const original = src;
  const files = [];
  if (fs.existsSync(path.join(root, "lessons", `${id}-visuals.js`))) files.push(`lessons/${id}-visuals.js`);
  files.push(`lessons/${id}.js`);
  const audioRel = `lessons/audio/${id}/manifest.js`, hasAudio = fs.existsSync(path.join(root, audioRel));
  const recFile = path.join(buildDir(id, root, subject), "wired.json");
  const rec = fs.existsSync(recFile) ? JSON.parse(fs.readFileSync(recFile, "utf8")) : null;
  const hashes = Object.fromEntries([...files, ...(hasAudio ? [audioRel] : [])].map((f) => [f, sha(path.join(root, f))]));

  const all = entries(src), mine = all.find((e) => e.id === id);
  const ref = (f, v) => `./${f}?v=${v}`;
  if (!mine) {
    const isTest = kind === "test" || /-test$/.test(id);
    const info = seriesInfo(root, subject, id);
    const ch = chapter || info?.chapter || (isTest ? (id.match(/^[a-z]+-([a-z]+\d+)-test$/) || [])[1] : null);
    if (!ch) fail(`can't tell ${id}'s chapter (not in drafts/lessons/${subject}/series.json); give --chapter`);
    const mins = minutes ? Number(minutes) : guessMinutes(lesson.steps);
    const sameCh = all.filter((e) => field(e.text, "chapter") === ch), sameSub = all.filter((e) => field(e.text, "subject") === subject);
    let anchor = after ? all.find((e) => e.id === after) : null;
    if (after && !anchor) fail(`--after ${after}: no such entry`);
    if (!anchor) anchor = isTest ? sameCh[sameCh.length - 1] : [...sameCh].reverse().find((e) => field(e.text, "kind") !== "test") || sameSub[sameSub.length - 1] || all[all.length - 1];
    const lines = [`    ${JSON.stringify(id)}: {`,
      `      subject: ${JSON.stringify(subject)}, ${isTest ? 'kind: "test", ' : ""}title: ${JSON.stringify(lesson.title)}, chapter: ${JSON.stringify(ch)}, minutes: ${mins},`,
      `      files: [${files.map((f) => JSON.stringify(ref(f, 1))).join(", ")}],`,
      ...(hasAudio ? [`      audio: ${JSON.stringify(ref(audioRel, 1))},`] : []), "    },"];
    const block = (isTest ? "    // A chapter test (LESSONS.md section 19): nothing taught, every outcome tested; listed after its chapter's lessons.\n" : "") + lines.join("\n") + "\n";
    const at = anchor ? anchor.end : src.search(/^  \};/m);
    src = src.slice(0, at) + block + src.slice(at);
    log.push(`registry: ADD ${id} (chapter ${ch}, ${mins} minutes${minutes ? "" : ", a guess at section 6's rates"}) ${anchor ? `after ${anchor.id}` : "at the end"}`);
    if (!seriesInfo(root, subject, id) && !chapter && !isTest) log.push("  note: chapter came from the id pattern");
    for (const f of Object.keys(hashes)) log.push(`  ${f} at ?v=1`);
  } else {
    let block = mine.text;
    for (const f of Object.keys(hashes)) {
      const m = block.match(new RegExp(`\\./${f.replace(/[.]/g, "\\.")}\\?v=(\\d+)`));
      if (!m) {
        // not listed yet
        if (f === audioRel) block = block.replace(/(      files: \[[^\n]*\],\n)/, `$1      audio: ${JSON.stringify(ref(f, 1))},\n`);
        else if (f.endsWith("-visuals.js")) block = block.replace(/files: \[/, `files: [${JSON.stringify(ref(f, 1))}, `);
        log.push(`registry: ${id} gains ${f} at ?v=1`); continue;
      }
      const v = Number(m[1]);
      const changed = rec?.[f] ? rec[f] !== hashes[f] : f === audioRel ? null : gitChanged(root, "lessons/index.js", `${f}?v=${v}`, f);
      if (changed) { block = block.replace(m[0], ref(f, v + 1).replace(/^\./, ".")); log.push(`registry: ${f} changed, ?v=${v} -> ?v=${v + 1}`); }
      else log.push(`registry: ${f} ?v=${v} ${changed === false ? "is current" : "has no record and no git history to compare; left alone (run --write once to record it)"}`);
    }
    src = src.slice(0, mine.start) + block + src.slice(mine.end);
  }

  const registryChanged = src !== original;
  // app.html: lessons/index.js?v=
  let app = fs.existsSync(appFile) ? fs.readFileSync(appFile, "utf8") : null, appOut = app;
  if (registryChanged && app) {
    const m = app.match(/lessons\/index\.js\?v=(\d+)/);
    if (m) { appOut = app.replace(m[0], `lessons/index.js?v=${Number(m[1]) + 1}`); log.push(`app.html: lessons/index.js?v=${m[1]} -> ${Number(m[1]) + 1}`); }
    else log.push("app.html: no lessons/index.js?v= found to bump");
  } else if (!registryChanged) log.push("app.html: registry unchanged, no bump needed");

  // reports only
  const reports = [];
  const css = fs.existsSync(path.join(root, "bear-chat.css")) ? fs.readFileSync(path.join(root, "bear-chat.css"), "utf8") : "";
  const used = new Set(); for (const v of Object.values(visuals)) for (const p of Object.values(v)) for (const m of p.html.matchAll(/class="([^"]*)"/g)) m[1].split(/\s+/).filter(Boolean).forEach((c) => used.add(c));
  const lacking = [...used].filter((c) => !new RegExp(`\\.${c.replace(/[-\\^$*+?.()|[\]{}]/g, "\\$&")}(?![\\w-])`).test(css));
  if (lacking.length) reports.push(`bear-chat.css has no rule for these classes used by the visuals: ${lacking.join(", ")}. Add them (LESSONS.md section 13), then bump bear-chat.css?v= in bear-chat.js and bear-chat.js?v= in app.html.`);
  const cssV = fs.existsSync(path.join(root, "bear-chat.js")) && fs.readFileSync(path.join(root, "bear-chat.js"), "utf8").match(/bear-chat\.css\?v=(\d+)/);
  if (cssV) { const c = gitChanged(root, "bear-chat.js", `bear-chat.css?v=${cssV[1]}`, "bear-chat.css"); reports.push(c ? `bear-chat.css changed since ?v=${cssV[1]}: bump it to ${Number(cssV[1]) + 1} in bear-chat.js (which then needs bear-chat.js?v= bumped in app.html)` : `bear-chat.css?v=${cssV[1]}: ${c === false ? "current" : "can't tell (no git history)"}`); }
  const jsV = app && app.match(/bear-chat\.js\?v=(\d+)/);
  if (jsV) { const c = gitChanged(root, "app.html", `bear-chat.js?v=${jsV[1]}`, "bear-chat.js"); reports.push(c ? `bear-chat.js changed since ?v=${jsV[1]}: bump it to ${Number(jsV[1]) + 1} in app.html` : `bear-chat.js?v=${jsV[1]}: ${c === false ? "current" : "can't tell (no git history)"}`); }
  if (registryChanged) {
    const others = (git(root, ["grep", "-l", "lessons/index.js?v=", "--", "*.html", "*.ts", "*.js", "*.py"]) || "").split("\n").filter((f) => f && f !== "app.html" && !f.startsWith("app/") && !f.startsWith("drafts/"));
    if (others.length) reports.push(`other files mention lessons/index.js?v=: ${others.join(", ")}`);
    next.push("deno run -A scripts/build_subject_pages.ts   (regenerates app/*/index.html with the new index.js version)");
    next.push("deno test -A tests/");
  }
  if (!hasAudio) next.push(`voice (after sign-off): uv run --with ptts python scripts/lesson_audio.py ${id} Imogen, then run wire_lesson again to list the audio manifest`);

  if (write) {
    if (registryChanged) fs.writeFileSync(idx, src);
    if (appOut !== app) fs.writeFileSync(appFile, appOut);
    fs.mkdirSync(path.dirname(recFile), { recursive: true });
    fs.writeFileSync(recFile, JSON.stringify(hashes, null, 1));
  }
  return { log, reports, next, registryChanged, src };
}

function selfTest() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "wire-lesson-"));
  const w = (f, s) => { fs.mkdirSync(path.dirname(path.join(root, f)), { recursive: true }); fs.writeFileSync(path.join(root, f), s); };
  const les = (id, title, extra = "") => `window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, { "${id}": { subject: "zz", title: "${title}", parts: {1: "a"}, steps: [ { id: "intro", part: 1, say: "s", task: { type: "next" } }${extra} ] } });`;
  try {
    w("lessons/index.js", `(function () {\n  const LESSONS = {\n    // comment kept\n    "zz-a-1": {\n      subject: "zz", title: "A one", chapter: "zz1", minutes: 20,\n      files: ["./lessons/zz-a-1.js?v=3"],\n    },\n    // A chapter test (LESSONS.md section 19)\n    "zz-zz1-test": {\n      subject: "zz", kind: "test", title: "Test", chapter: "zz1", minutes: 10,\n      files: ["./lessons/zz-zz1-test.js?v=1"],\n    },\n    "zz-b-1": {\n      subject: "zz", title: "B one", chapter: "zz2", minutes: 20,\n      files: ["./lessons/zz-b-1.js?v=1"],\n    },\n  };\n  window.R = { LESSONS };\n})();\n`);
    w("app.html", `<script src="./lessons/index.js?v=28"></script><script src="./bear-chat.js?v=5"></script>`);
    w("bear-chat.css", ".t{}"); w("bear-chat.js", "x");
    w("lessons/zz-a-1.js", les("zz-a-1", "A one")); w("lessons/zz-zz1-test.js", les("zz-zz1-test", "Test")); w("lessons/zz-b-1.js", les("zz-b-1", "B one"));
    w("lessons/zz-a-2.js", les("zz-a-2", "A two"));
    w("lessons/zz-a-2-visuals.js", `window.BEAR_VISUALS = { "zz-V1": { 1: { html: '<svg viewBox="0 0 320 9" aria-label="x"><rect class="t zz-new"/></svg>' } } };`);
    // 1. dry run changes nothing, but plans the entry between A one and the chapter test
    const before = fs.readFileSync(path.join(root, "lessons/index.js"), "utf8");
    let r = wire("zz-a-2", { root, chapter: "zz1" });
    assert.equal(fs.readFileSync(path.join(root, "lessons/index.js"), "utf8"), before, "dry run writes nothing");
    assert.ok(r.registryChanged && /ADD zz-a-2/.test(r.log[0]) && /zz-new/.test(r.reports.join()), r.log.join("|") + r.reports.join("|"));
    // 2. --write
    r = wire("zz-a-2", { root, chapter: "zz1", write: true });
    const src = fs.readFileSync(path.join(root, "lessons/index.js"), "utf8");
    assert.ok(src.includes("// comment kept") && src.includes("// A chapter test"), "comments survive");
    const ids = [...src.matchAll(/^    "([^"]+)": \{/gm)].map((m) => m[1]);
    assert.deepEqual(ids, ["zz-a-1", "zz-a-2", "zz-zz1-test", "zz-b-1"], "new lesson sits before its chapter test");
    assert.match(src, /files: \["\.\/lessons\/zz-a-2-visuals\.js\?v=1", "\.\/lessons\/zz-a-2\.js\?v=1"\]/);
    assert.match(fs.readFileSync(path.join(root, "app.html"), "utf8"), /lessons\/index\.js\?v=29/);
    const ctx = vm.createContext({ window: {} }); vm.runInContext(src, ctx);
    // 3. nothing changed: no bump
    r = wire("zz-a-2", { root, write: true });
    assert.ok(!r.registryChanged && /is current/.test(r.log.join()), r.log.join("|"));
    // 4. a changed lesson file bumps only its own ?v=; audio appears as a new line
    w("lessons/zz-a-2.js", les("zz-a-2", "A two", ', { id: "x", part: 1, say: "t", task: { type: "next" } }'));
    w("lessons/audio/zz-a-2/manifest.js", "window.BEAR_AUDIO = {};");
    r = wire("zz-a-2", { root, write: true });
    const s2 = fs.readFileSync(path.join(root, "lessons/index.js"), "utf8");
    assert.match(s2, /zz-a-2\.js\?v=2/); assert.match(s2, /zz-a-2-visuals\.js\?v=1/); assert.match(s2, /audio: "\.\/lessons\/audio\/zz-a-2\/manifest\.js\?v=1"/);
    assert.match(fs.readFileSync(path.join(root, "app.html"), "utf8"), /lessons\/index\.js\?v=30/);
    // 5. a new chapter test goes last in its chapter; a changed audio manifest bumps
    w("lessons/zz-zz9-test.js", les("zz-zz9-test", "Nine test"));
    r = wire("zz-zz9-test", { root, chapter: "zz1", write: true });
    assert.deepEqual([...fs.readFileSync(path.join(root, "lessons/index.js"), "utf8").matchAll(/^    "([^"]+)": \{/gm)].map((m) => m[1]), ["zz-a-1", "zz-a-2", "zz-zz1-test", "zz-zz9-test", "zz-b-1"]);
    w("lessons/audio/zz-a-2/manifest.js", "window.BEAR_AUDIO = {x:1};");
    r = wire("zz-a-2", { root, write: true });
    assert.match(fs.readFileSync(path.join(root, "lessons/index.js"), "utf8"), /manifest\.js\?v=2/);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
  console.log("self-test ok");
}

function main() {
  const { pos, flags } = parseArgs(process.argv.slice(2), ["chapter", "minutes", "kind", "after", "root"]);
  if (flags["self-test"]) return selfTest();
  const id = pos[0];
  if (!id) fail("usage: node scripts/wire_lesson.cjs <lesson-id> [--write] [--chapter c] [--minutes n] [--kind test] [--after id] | --self-test");
  const root = flags.root || DEFAULT_ROOT;
  let r; try { r = wire(id, { root, write: Boolean(flags.write), chapter: flags.chapter, minutes: flags.minutes, kind: flags.kind, after: flags.after }); } catch (e) { fail(e.message); }
  console.log(`wire_lesson ${id} (${flags.write ? "WRITE" : "dry run: nothing written, add --write to apply"})`);
  for (const l of r.log) console.log(`  ${l}`);
  for (const l of r.reports) console.log(`  report: ${l}`);
  for (const l of r.next) console.log(`  next: ${l}`);
}
main();
