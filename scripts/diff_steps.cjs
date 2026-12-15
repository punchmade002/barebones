#!/usr/bin/env node
// Proves a fix touched only the steps it was meant to (COST_PLAYBOOK stage 11; LESSONS.md section 20.6).
//   node scripts/diff_steps.cjs <lesson-id> --save [--rev <git rev>]
//        saves drafts/lessons/<subject>/_build/<id>/steps-before.json: every step, the lesson's title and parts, and
//        each frame of the lesson's own visuals file (from the working tree, or from a git rev).
//   node scripts/diff_steps.cjs <lesson-id> [--allow A1,B3] [--allow-meta] [--against <git rev>]
//        compares the saved snapshot (or the rev given to --against) with the lessons/ files now, and lists
//        changed, added, removed and moved steps and changed picture frames (with the steps that use them).
//        With --allow, exit 1 if anything outside those step ids changed.
//   node scripts/diff_steps.cjs --self-test
// Works on unwired lessons: it loads lessons/<id>.js directly, not through lessons/index.js.
const assert = require("node:assert/strict");
const os = require("node:os");
const { execFileSync } = require("node:child_process");
const { fs, path, DEFAULT_ROOT, fail, loadLesson, stable, buildDir, parseArgs } = require("./lesson_lib.cjs");

function snapshot({ lesson, visuals }) {
  const steps = {}, frames = {};
  for (const x of lesson.steps) steps[x.id] = JSON.parse(JSON.stringify(x));
  for (const [vid, v] of Object.entries(visuals)) for (const [f, p] of Object.entries(v)) (frames[vid] ||= {})[f] = p.html;
  return { id: lesson.id || null, meta: { title: lesson.title, subject: lesson.subject, parts: lesson.parts }, order: lesson.steps.map((x) => x.id), steps, frames };
}

// Paths of every leaf that differs, e.g. "task.options[1].reply".
function deepDiff(a, b, p = "") {
  if (stable(a) === stable(b)) return [];
  const obj = (v) => v && typeof v === "object";
  if (!obj(a) || !obj(b) || Array.isArray(a) !== Array.isArray(b)) return [p || "(whole)"];
  const keys = Array.isArray(a) ? [...Array(Math.max(a.length, b.length)).keys()] : [...new Set([...Object.keys(a), ...Object.keys(b)])];
  return keys.flatMap((k) => deepDiff(a[k], b[k], Array.isArray(a) ? `${p}[${k}]` : p ? `${p}.${k}` : k));
}

function compare(before, after) {
  const r = { changed: {}, added: [], removed: [], moved: false, meta: [], frames: [], usedBy: {} };
  for (const id of after.order) if (!(id in before.steps)) r.added.push(id);
  for (const id of before.order) if (!(id in after.steps)) r.removed.push(id);
  for (const id of after.order) if (id in before.steps) { const d = deepDiff(before.steps[id], after.steps[id]); if (d.length) r.changed[id] = d; }
  const keep = (o) => o.order.filter((i) => i in before.steps && i in after.steps);
  r.moved = stable(before.order.filter((i) => keep(after).includes(i))) !== stable(keep(after));
  r.meta = deepDiff(before.meta, after.meta);
  for (const vid of new Set([...Object.keys(before.frames), ...Object.keys(after.frames)])) {
    for (const f of new Set([...Object.keys(before.frames[vid] || {}), ...Object.keys(after.frames[vid] || {})])) {
      if (before.frames[vid]?.[f] !== after.frames[vid]?.[f]) {
        r.frames.push(`${vid} frame ${f}`);
        r.usedBy[vid] = Object.values(after.steps).concat(Object.values(before.steps)).filter((x) => x.visual?.id === vid).map((x) => x.id).filter((v, i, a) => a.indexOf(v) === i);
      }
    }
  }
  return r;
}

// Steps touched in any way: changed, added, removed, or using a changed picture.
function violations(r, allow, allowMeta) {
  const ok = new Set(allow), bad = [];
  for (const id of Object.keys(r.changed)) if (!ok.has(id)) bad.push(`step ${id} changed (${r.changed[id].slice(0, 4).join(", ")}) but is not allowed`);
  for (const id of r.added) if (!ok.has(id)) bad.push(`step ${id} was added and is not allowed`);
  for (const id of r.removed) if (!ok.has(id)) bad.push(`step ${id} was removed and is not allowed`);
  if (r.moved) bad.push("steps changed order");
  if (r.meta.length && !allowMeta) bad.push(`lesson-level fields changed (${r.meta.join(", ")}); --allow-meta if intended`);
  for (const f of r.frames) { const vid = f.split(" frame ")[0], users = r.usedBy[vid] || []; if (!users.some((u) => ok.has(u))) bad.push(`picture ${f} changed and none of its steps (${users.join(", ") || "none"}) is allowed`); }
  return bad;
}

function fromRev(id, rev, root) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "diff-steps-")); fs.mkdirSync(path.join(dir, "lessons"));
  for (const f of [`lessons/${id}.js`, `lessons/${id}-visuals.js`]) {
    try { fs.writeFileSync(path.join(dir, f), execFileSync("git", ["-C", root, "show", `${rev}:${f}`], { stdio: ["ignore", "pipe", "ignore"], maxBuffer: 1 << 26 })); }
    catch { if (f === `lessons/${id}.js`) fail(`${f} does not exist at ${rev}`); }
  }
  try { return loadLesson(id, dir); } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

function selfTest() {
  const mk = (steps, visuals = {}, title = "T") => ({ lesson: { title, subject: "x", parts: { 1: "a" }, steps }, visuals });
  const S = (id, say, extra = {}) => ({ id, say, part: 1, task: { type: "choice", prompt: "p", options: [{ text: "a", reply: "r1" }, { text: "b", right: true, reply: "r2" }, { text: "c", reply: "r3" }] }, ...extra });
  const pic = (t) => ({ 1: { html: `<svg viewBox="0 0 320 10" aria-label="x"><text>${t}</text></svg>` } });
  const a = snapshot(mk([S("A1", "one", { visual: { id: "V" } }), S("A2", "two"), S("A3", "three")], { V: pic("q") }));
  const same = compare(a, snapshot(mk([S("A1", "one", { visual: { id: "V" } }), S("A2", "two"), S("A3", "three")], { V: pic("q") })));
  assert.equal(Object.keys(same.changed).length + same.added.length + same.removed.length + same.frames.length + same.meta.length, 0);
  assert.equal(same.moved, false);
  // a fix to A2's third reply only
  const s2 = S("A2", "two"); s2.task.options[2].reply = "new";
  const fix = compare(a, snapshot(mk([S("A1", "one", { visual: { id: "V" } }), s2, S("A3", "three")], { V: pic("q") })));
  assert.deepEqual(fix.changed, { A2: ["task.options[2].reply"] });
  assert.deepEqual(violations(fix, ["A2"], false), []);
  assert.equal(violations(fix, ["A1"], false).length, 1);
  // a stray edit to A3 and a changed picture used by A1
  const s3 = compare(a, snapshot(mk([S("A1", "one", { visual: { id: "V" } }), s2, S("A3", "THREE")], { V: pic("z") })));
  assert.deepEqual(violations(s3, ["A2"], false).map((v) => v.split(" ")[0]), ["step", "picture"]);
  assert.deepEqual(violations(s3, ["A1", "A2", "A3"], false), []);
  // removed, added, moved, meta
  const m = compare(a, snapshot(mk([S("A3", "three"), S("A2", "two"), S("A4", "new")], { V: pic("q") }, "T2")));
  assert.deepEqual([m.removed, m.added, m.moved, m.meta], [["A1"], ["A4"], true, ["title"]]);
  console.log("self-test ok");
}

function main() {
  const { pos, flags } = parseArgs(process.argv.slice(2), ["allow", "rev", "against", "root"]);
  if (flags["self-test"]) return selfTest();
  const id = pos[0];
  if (!id) fail("usage: node scripts/diff_steps.cjs <lesson-id> --save [--rev R] | [--allow A1,B3] [--against R] | --self-test");
  const root = flags.root || DEFAULT_ROOT, file = path.join(buildDir(id, root), "steps-before.json");
  const load = (rev) => { try { return rev ? fromRev(id, rev, root) : loadLesson(id, root); } catch (e) { fail(e.message); } };
  if (flags.save) {
    const snap = snapshot(load(flags.rev)); fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify(snap));
    return console.log(`saved ${snap.order.length} steps and ${Object.keys(snap.frames).length} pictures${flags.rev ? ` (from ${flags.rev})` : ""} to ${path.relative(root, file)}`);
  }
  let before;
  if (flags.against) before = snapshot(load(flags.against));
  else if (fs.existsSync(file)) before = JSON.parse(fs.readFileSync(file, "utf8"));
  else fail(`no snapshot at ${path.relative(root, file)}; run with --save first (or give --against <git rev>)`);
  const r = compare(before, snapshot(load()));
  const n = Object.keys(r.changed).length;
  console.log(`diff_steps ${id}: ${n} changed, ${r.added.length} added, ${r.removed.length} removed, ${r.frames.length} picture frame(s) changed, order ${r.moved ? "CHANGED" : "same"}, lesson fields ${r.meta.length ? "changed (" + r.meta.join(", ") + ")" : "same"}`);
  for (const [sid, d] of Object.entries(r.changed)) console.log(`  changed ${sid}: ${d.join(", ")}`);
  for (const sid of r.added) console.log(`  added ${sid}`);
  for (const sid of r.removed) console.log(`  removed ${sid}`);
  for (const f of r.frames) console.log(`  picture ${f} (used by ${(r.usedBy[f.split(" frame ")[0]] || []).join(", ") || "no step"})`);
  if (flags.allow) {
    const allow = String(flags.allow).split(",").map((s) => s.trim()).filter(Boolean);
    const bad = violations(r, allow, Boolean(flags["allow-meta"]));
    for (const a of allow) if (!(a in r.changed) && !r.added.includes(a) && !r.removed.includes(a)) console.log(`  note: ${a} is allowed but did not change`);
    for (const b of bad) console.log(`  VIOLATION: ${b}`);
    console.log(bad.length ? `FAIL: ${bad.length} change(s) outside the named steps` : `ok: only the named steps changed`);
    process.exit(bad.length ? 1 : 0);
  }
}
main();
