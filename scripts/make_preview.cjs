#!/usr/bin/env node
// Writes an HTML preview of a lesson's drawn visuals (every frame) and exam pictures, for screenshots (LESSONS.md
// section 13, "Look at every frame in the preview page, in light and dark, at phone width"; COST_PLAYBOOK stage 8b).
//   node scripts/make_preview.cjs <lesson-id> [--out <file>] [--stdout]
//   node scripts/make_preview.cjs --self-test
// Default output: drafts/lessons/<subject>/_build/<id>/preview.html (it never overwrites the older hand-copied
// *-visuals-preview.html files). Open it with ?theme=dark for dark, and add &w=320 to narrow the column.
// Loads lessons/<id>.js and lessons/<id>-visuals.js directly, so it works before the lesson is wired.
const assert = require("node:assert/strict");
const { fs, path, DEFAULT_ROOT, fail, loadLesson, frameText, buildDir, parseArgs } = require("./lesson_lib.cjs");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function render({ lesson, visuals }, id, outFile, root) {
  const rel = (f) => path.relative(path.dirname(outFile), path.join(root, f)).split(path.sep).join("/");
  const users = {};
  for (const x of lesson.steps) if (x.visual) (users[x.visual.id] ||= []).push(`${x.id}${x.visual.frame ? ` f${x.visual.frame}` : ""}`);
  const blocks = [], refs = ["styles.css", "bear-chat.css", `lessons/${id}-visuals.js`];
  for (const [vid, frames] of Object.entries(visuals)) for (const f of Object.keys(frames)) {
    const { aria } = frameText(frames[f].html);
    blocks.push(`<section><h2>${esc(vid)} frame ${esc(f)} <small>${esc((users[vid] || ["unused"]).join(", "))}</small></h2><figure class="bl-vis" data-vid="${esc(vid)}" data-frame="${esc(f)}"></figure><p class="aria">${esc(aria)}</p></section>`);
  }
  for (const x of lesson.steps) if (x.img) {
    refs.push(x.img.src.replace(/^\.\//, ""));
    blocks.push(`<section><h2>exam picture <small>${esc(x.id)}</small></h2><figure class="bl-vis"><img src="${esc(rel(x.img.src.replace(/^\.\//, "")))}" alt="${esc(x.img.alt)}" style="max-width:100%"><figcaption>${esc(x.img.caption || "")}</figcaption></figure><p class="aria">${esc(x.img.alt)}</p></section>`);
  }
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(lesson.title)}: visuals preview</title>
<link rel="stylesheet" href="${rel("styles.css")}"><link rel="stylesheet" href="${rel("bear-chat.css")}">
<style>body{padding:1rem;margin:auto;background:var(--bg)} #out{display:flex;flex-direction:column;gap:1rem} h2{font-size:.9rem;margin:0} small{font-weight:400;opacity:.7} .aria{font-size:.75rem;opacity:.7;margin:.25rem 0 0} figcaption{font-size:.75rem}</style>
</head><body>
<p><button onclick="document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'':'dark'">Toggle dark</button></p>
<div id="out">${blocks.join("\n")}</div>
<script src="${rel(`lessons/${id}-visuals.js`)}"></script>
<script>
const q = new URLSearchParams(location.search);
if (q.get('theme') === 'dark') document.documentElement.dataset.theme = 'dark';
document.body.style.maxWidth = (q.get('w') || 375) + 'px';
for (const f of document.querySelectorAll('figure[data-vid]')) f.innerHTML = window.BEAR_VISUALS[f.dataset.vid][f.dataset.frame].html;
</script></body></html>
`;
  return { html, refs, count: blocks.length };
}

function selfTest() {
  const os = require("node:os"), root = fs.mkdtempSync(path.join(os.tmpdir(), "make-preview-"));
  try {
    for (const d of ["lessons", "drafts/lessons/zz/_build/zz-one", "lessons/img"]) fs.mkdirSync(path.join(root, d), { recursive: true });
    for (const f of ["styles.css", "bear-chat.css", "lessons/img/p.webp"]) fs.writeFileSync(path.join(root, f), "");
    fs.writeFileSync(path.join(root, "lessons/zz-one-visuals.js"), `window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, { "zz-V1": { 1: { html: '<svg viewBox="0 0 320 50" aria-label="a <b> test"><text>hi</text></svg>' }, 2: { html: '<svg viewBox="0 0 320 50" aria-label="two"><text>yo</text></svg>' } } });`);
    fs.writeFileSync(path.join(root, "lessons/zz-one.js"), `window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, { "zz-one": { subject: "zz", title: "ZZ", parts: {1: "a"}, steps: [ { id: "A1", visual: { id: "zz-V1", frame: 2 }, say: "s", task: { type: "next" } }, { id: "exam", img: { src: "./lessons/img/p.webp", alt: "pic", caption: "c" }, say: "s", task: { type: "next" } } ] } });`);
    const out = path.join(buildDir("zz-one", root), "preview.html");
    const r = render(loadLesson("zz-one", root), "zz-one", out, root);
    fs.writeFileSync(out, r.html);
    assert.equal(r.count, 3);
    assert.match(r.html, /zz-V1 frame 2 <small>A1 f2<\/small>/);
    assert.match(r.html, /zz-V1 frame 1 <small>A1 f2<\/small>/, "all frames of a visual list its steps");
    for (const f of [...r.html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])) assert.ok(fs.existsSync(path.resolve(path.dirname(out), f)), `${f} resolves`);
    assert.doesNotMatch(r.html, /aria-label="a <b>/, "text is escaped");
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
  console.log("self-test ok");
}

function main() {
  const { pos, flags } = parseArgs(process.argv.slice(2), ["out", "root"]);
  if (flags["self-test"]) return selfTest();
  const id = pos[0];
  if (!id) fail("usage: node scripts/make_preview.cjs <lesson-id> [--out file] [--stdout] | --self-test");
  const root = flags.root || DEFAULT_ROOT;
  let loaded; try { loaded = loadLesson(id, root); } catch (e) { fail(e.message); }
  if (!Object.keys(loaded.visuals).length && !loaded.lesson.steps.some((x) => x.img)) fail(`${id} has no visuals file and no exam picture, nothing to preview`);
  const out = path.resolve(flags.out || path.join(buildDir(id, root, loaded.lesson.subject), "preview.html"));
  const r = render(loaded, id, out, root);
  const missing = r.refs.filter((f) => !fs.existsSync(path.join(root, f)));
  if (missing.length) fail(`the preview links to files that don't exist: ${missing.join(", ")}`);
  if (flags.stdout) return process.stdout.write(r.html);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, r.html);
  console.log(`wrote ${path.relative(root, out)}: ${r.count} frame/picture block(s). Open it with ?theme=dark for dark, &w=320 for a narrow phone.`);
}
main();
