#!/usr/bin/env node
// Prints a built lesson as plain text, without code, for the Haiku build review (COST_PLAYBOOK stage 10): every step's
// words in order, each choice option with its reply, each note to Bear, and each picture frame's printed labels and
// description. A reviewer reads this in place of the two .js files: the words only, no code and no SVG.
//   node scripts/lesson_text.cjs <lesson-id> [--out <file>]     default: drafts/lessons/<subject>/_build/<id>/lesson-text.md
//   node scripts/lesson_text.cjs <lesson-id> --stdout
//   node scripts/lesson_text.cjs --self-test
const assert = require("node:assert/strict");
const { fs, path, DEFAULT_ROOT, fail, loadLesson, frameText, buildDir } = require("./lesson_lib.cjs");

const SKIP = new Set(["id", "title", "part", "type", "src", "visual", "frame", "right", "unscored", "teaches"]);

// Every string under a value, one line each, labelled by its key path ("task.options[1].reply").
function strings(v, at, out) {
  if (typeof v === "string") { if (v.trim()) out.push(`- ${at}: ${v.replace(/\s+/g, " ").trim()}`); return; }
  if (Array.isArray(v)) { v.forEach((x, i) => strings(x, `${at}[${i + 1}]`, out)); return; }
  if (v && typeof v === "object") {
    for (const [k, x] of Object.entries(v)) {
      if (SKIP.has(k)) continue;
      const mark = k === "text" && v.right === true ? `${at ? at + "." : ""}text (RIGHT)` : `${at ? at + "." : ""}${k}`;
      strings(x, mark, out);
    }
  }
}

function render({ lesson, visuals }, id) {
  const out = [`# ${id}: ${lesson.title || ""}`.trim(), "", "Plain text of the built lesson, in step order. (RIGHT) marks a choice step's right option.", ""];
  for (const s of lesson.steps || []) {
    const flags = [s.part && `part ${s.part}`, s.task && s.task.type, s.unscored && "unscored"].filter(Boolean).join(", ");
    out.push(`## ${s.id}: ${s.title || ""} (${flags})`);
    const vis = s.visual || (s.task && s.task.visual);
    if (vis) out.push(`- picture: ${typeof vis === "string" ? vis : JSON.stringify(vis)}`);
    strings(s, "", out);
    // A marked box's links back to the teaching (LESSONS.md §23), one line per question, for the review.
    if (s.task && s.task.type === "questions") {
      const t = s.task.teaches;
      if (!Array.isArray(t)) out.push("- teaches: (missing)");
      else (s.task.questions || []).forEach((_, i) => out.push(`- teaches, question ${i + 1}: ${Array.isArray(t[i]) && t[i].length ? t[i].join(", ") : "(none)"}`));
    }
    out.push("");
  }
  const ids = Object.keys(visuals).filter((k) => JSON.stringify(lesson.steps || []).includes(k));
  if (ids.length) out.push("# Pictures: what each frame prints and how it is described", "");
  for (const k of ids) for (const [n, f] of Object.entries(visuals[k])) {
    const { labels, aria } = frameText(f.html || "");
    out.push(`## ${k} frame ${n}`, `- printed labels: ${labels.join(" | ") || "(none)"}`, `- description: ${aria || f.desc || "(none)"}`, "");
  }
  return out.join("\n");
}

function selfTest() {
  const lesson = { title: "T", steps: [{ id: "A1", title: "One", part: 1, say: "Say  this.", visual: "x-V1", task: { type: "choice", prompt: "Which?", options: [{ text: "a", right: true, reply: "Yes." }, { text: "b", reply: "No." }] }, note: "N" }] };
  const visuals = { "x-V1": { 1: { html: '<svg aria-label="A box"><text>mean</text></svg>' } }, "other-V1": { 1: { html: "<svg/>" } } };
  const t = render({ lesson, visuals }, "x-1");
  assert.match(t, /## A1: One \(part 1, choice\)/);
  assert.match(t, /- say: Say this\./);
  assert.match(t, /- task\.options\[1\]\.text \(RIGHT\): a/);
  assert.match(t, /- task\.options\[2\]\.reply: No\./);
  assert.match(t, /## x-V1 frame 1\n- printed labels: mean\n- description: A box/);
  assert.ok(!t.includes("other-V1"), "pictures the lesson does not use are left out");
  assert.ok(!t.includes("svg"), "no markup");
  const box = render({ lesson: { steps: [{ id: "round-1", part: 1, task: { type: "questions", title: "Round 1", questions: ["a", "b"], teaches: [["A1", "A2"], []], note: "n" } }] }, visuals: {} }, "x-1");
  assert.match(box, /- teaches, question 1: A1, A2\n- teaches, question 2: \(none\)/);
  assert.ok(!/teaches\[/.test(box), "teaches is printed once per question, not id by id");
  console.log("self-test ok");
}

if (require.main === module) {
  const argv = process.argv.slice(2);
  if (argv[0] === "--self-test") { selfTest(); process.exit(0); }
  const id = argv.find((a) => !a.startsWith("--"));
  if (!id) fail("usage: node scripts/lesson_text.cjs <lesson-id> [--out <file>] [--stdout]");
  const text = render(loadLesson(id, DEFAULT_ROOT), id);
  if (argv.includes("--stdout")) { process.stdout.write(text + "\n"); process.exit(0); }
  const i = argv.indexOf("--out");
  const out = i >= 0 ? path.resolve(argv[i + 1]) : path.join(buildDir(id), "lesson-text.md");
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, text + "\n");
  console.log(`${path.relative(DEFAULT_ROOT, out)}: ${(Buffer.byteLength(text) / 1024).toFixed(1)} KB, ${(lesson_steps(text))} steps`);
}
function lesson_steps(text) { return (text.split("# Pictures")[0].match(/^## /gm) || []).length; }

module.exports = { render };
