// Accounting exam bank (pipeline/rebuild/acc_state.py + bank_assemble.py): questions ship as crops of
// the original paper; every answer was written by Sonnet against the marking scheme and re-added by
// pipeline/rebuild/acc_fill_check.py. Answers mix pipe tables (account-table.js) with workings lines.
// Section 1 is Q1-4, Section 2 Q5-7, Section 3 Q8-9; the whole 2015-2026 bank is on the current syllabus.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "accounting-exam-questions.js"), "utf8"), context);
const bank = context.window.EXAM_QUESTIONS_DB;
const CHAPTER = /^acc([1-9]|1\d|2[0-8])$/;

test("accounting questions ship as paper crops with scheme crops, never as transcribed text", () => {
  assert.ok(bank.length >= 216, "every 2015-2026 Higher and Ordinary question (12 years × 2 levels × 9)");
  for (const q of bank) {
    assert.ok(q.images.length > 0, `${q.id} has no crops`);
    assert.ok(q.schemeImages?.length > 0, `${q.id} has no scheme crops`);
    [...q.images, ...q.schemeImages].forEach((src) => assert.ok(fs.existsSync(path.join(root, src)), `${src} must exist`));
    for (const part of q.parts) {
      assert.ok(!("question" in part) && !("text" in part), `${q.id} ${part.label} ships question text`);
    }
  }
});

test("every question is tagged with its paper, section and chapter", () => {
  const ids = new Set();
  for (const q of bank) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
    ids.add(q.id);
    assert.match(q.id, /^accounting-pp-\d{4}-(higher|ordinary)-q[1-9]$/);
    const section = q.questionNumber <= 4 ? 1 : q.questionNumber <= 7 ? 2 : 3;
    assert.equal(q.sectionId, `acc-section${section}`, `${q.id} section`);
    assert.equal(q.legacy, false, `${q.id}: the syllabus has not changed since 1995`);
    assert.match(q.chapterId, CHAPTER, `${q.id} chapter ${q.chapterId}`);
    for (const p of q.parts) (p.topics || []).forEach((t) => assert.match(t, CHAPTER, `${q.id} ${p.label} topic ${t}`));
    // The attempt rule is a choice inside the question, never the section's "answer any two".
    assert.ok(!/any (one|two|three)/i.test(q.attemptRule || ""), `${q.id} attemptRule is the section's`);
  }
});

test("part marks cover the question total; Question 1 (A) and (B) each carry the full marks", () => {
  for (const q of bank) {
    const sum = q.parts.reduce((s, p) => s + (p.marks || 0), 0);
    q.parts.forEach((p) => assert.ok(p.marks > 0, `${q.id} ${p.label} has no marks`));
    if (/\(A\) OR \(B\)/i.test(q.attemptRule)) q.parts.forEach((p) => assert.equal(p.marks, q.totalMarks, `${q.id} ${p.label}`));
    else assert.equal(sum, q.totalMarks, `${q.id}: parts sum to ${sum}, not ${q.totalMarks}`);
  }
});

test("answers carry no examiner notation, and only checked answers ship", () => {
  for (const q of bank) {
    for (const p of q.parts) {
      assert.equal(Boolean(p.model), ["written", "kept"].includes(p.answerStatus), `${q.id} ${p.label} status`);
      if (!p.model) continue;
      // **bold** marks totals in tables, so it is allowed here, unlike the other banks.
      assert.ok(!/\/\/|\[accept|\ballow\b|also acceptable|\(\d+ ?m(ar)?ks?\)|\[\d+\]/i.test(p.model), `${q.id} ${p.label} notation`);
      assert.ok(p.notesRefs.length > 0, `${q.id} ${p.label} names no notes section`);
    }
  }
});
