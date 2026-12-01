// Economics exam bank, rebuilt to the Biology blueprint (pipeline/EXAM_BANK_REBUILD.md): questions
// ship as crops of the original paper and every answer was written against the marking scheme
// (short answers by Haiku, long answers by Sonnet, every answer checked by Sonnet).
// Covers 2021-2026 Higher and Ordinary plus the 2022 Higher deferred paper (current specification),
// and the 2015-2020 old-course papers (legacy, with parts off the 2019 specification tagged offSpec).
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "economics-exam-questions.js"), "utf8"), context);
const bank = context.window.EXAM_QUESTIONS_DB;
const chapters = new Set(
  fs.readdirSync(path.join(root, "content/economics")).map((f) => f.replace(/-s\d+\.json$/, ""))
);

test("economics questions ship as paper crops, never as transcribed text", () => {
  assert.ok(bank.length >= 395, "every 2015-2026 paper (2020 Higher only), plus the 2022 Higher deferred paper");
  for (const q of bank) {
    assert.ok(q.images.length > 0, `${q.id} has no crops`);
    q.images.forEach((src) => assert.ok(fs.existsSync(path.join(root, src)), `${src} must exist`));
    for (const part of q.parts) {
      assert.ok(!("question" in part) && !("text" in part), `${q.id} ${part.label} ships question text`);
    }
  }
});

test("every question is tagged with its paper, number, section, chapter and spec status", () => {
  const ids = new Set();
  for (const q of bank) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
    ids.add(q.id);
    assert.match(q.id, /^economics-pp-\d{4}-(higher|ordinary)-q\d+$/);
    // 2015-2020 papers restart Section B at Question 1; it is keyed q101-q108 (printed 1-8).
    const key = Number(q.id.match(/-q(\d+)$/)[1]);
    const section = q.legacy ? (key > 100 ? "B" : "A") : q.questionNumber <= 10 ? "A" : "B";
    assert.equal(q.sectionId, `econ-section${section}`, `${q.id} section`);
    assert.equal(q.legacy, q.year < 2021, `${q.id}: the 2019 specification is examined from 2021`);
    assert.ok(chapters.has(q.chapterId), `${q.id} chapter ${q.chapterId}`);
    if (section === "B") assert.equal(q.totalMarks, 75, `${q.id}: Section B questions carry 75 marks`);
    // Only old-course parts can fall outside the 2019 specification.
    if (!q.legacy) q.parts.forEach((p) => assert.ok(!p.offSpec, `${q.id} ${p.label}: current-spec parts are on-spec`));
  }
});

test("part marks cover the question total, allowing for either/or choices", () => {
  for (const q of bank) {
    const sum = q.parts.reduce((s, p) => s + (p.marks || 0), 0);
    q.parts.forEach((p) => assert.ok(p.marks > 0, `${q.id} ${p.label} has no marks`));
    // An "answer (b) or (c)" question lists both options, so its parts add up to more than the total.
    if (/\bor\b/i.test(q.attemptRule)) assert.ok(sum >= q.totalMarks, `${q.id}: parts ${sum} < ${q.totalMarks}`);
    else assert.ok(Math.abs(sum - q.totalMarks) < 0.5, `${q.id}: parts sum to ${sum}, not ${q.totalMarks}`);
  }
});

test("answers are plain text with no examiner notation, and only checked answers ship", () => {
  for (const q of bank) {
    for (const p of q.parts) {
      assert.equal(Boolean(p.model), ["written", "kept"].includes(p.answerStatus), `${q.id} ${p.label} status`);
      if (!p.model) continue;
      assert.ok(!/\*\*|\/\/|\[accept|\ballow\b|also acceptable|\(\d+ ?m(ar)?ks?\)/i.test(p.model), `${q.id} ${p.label} notation`);
      assert.ok(p.notesRefs.length > 0, `${q.id} ${p.label} names no notes section`);
    }
  }
});
