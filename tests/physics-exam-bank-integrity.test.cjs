// Physics exam bank, rebuilt with the Chemistry recipe (pipeline/EXAM_BANK_REBUILD.md): questions
// ship as crops of the original paper, answers come from the marking scheme and were checked by a
// second agent, and off-spec parts (topics not on the 2025 specification) keep a reference answer
// with their offSpec tag. Every paper up to 2026 is the previous syllabus, so it is legacy.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function bank() {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, "physics-exam-questions.js"), "utf8"), context);
  return context.window.EXAM_QUESTIONS_DB;
}

test("Physics questions ship as paper crops, never as transcribed text", () => {
  const questions = bank();
  assert.ok(questions.length > 0);
  for (const q of questions) {
    assert.ok(q.images.length > 0, `${q.id} has no crops`);
    q.images.forEach((src) => assert.ok(fs.existsSync(path.join(root, src)), `${src} must exist`));
    for (const part of q.parts) {
      assert.ok(!("question" in part) && !("text" in part), `${q.id} ${part.label} ships question text`);
    }
  }
});

test("every Physics question is tagged with its paper, section and legacy status", () => {
  const ids = new Set();
  for (const q of bank()) {
    assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
    ids.add(q.id);
    // Deferred and sample papers are keyed q101+ / q201+ (as Geography's Part Two); students see N % 100.
    const m = q.id.match(/^physics-pp-(\d{4})-(higher|ordinary)-q(\d+)$/);
    assert.ok(m && +m[1] === q.year && m[2] === q.level && +m[3] % 100 === q.questionNumber, `${q.id} id`);
    if (+m[3] > 100) assert.match(q.source, q.year === 2027 ? /Sample [12] — Q\d+$/ : /Deferred — Section [AB]/, `${q.id} names its sitting`);
    assert.ok(["higher", "ordinary"].includes(q.level), `${q.id} level`);
    assert.ok(["phy-sectionA", "phy-sectionB", "phy-shortParts"].includes(q.sectionId), `${q.id} section`);
    assert.equal(q.legacy, q.year < 2027, `${q.id}: papers before 2027 are the previous syllabus`);
    assert.match(q.chapterId, /^phy\d+$/);
  }
});

test("only answered parts carry a model, and every answer cites the notes", () => {
  for (const q of bank()) {
    assert.ok(q.totalMarks > 0, `${q.id} needs the scheme's question total`);
    for (const part of q.parts) {
      const shipped = ["written", "kept"].includes(part.answerStatus);
      assert.equal(Boolean(part.model), shipped, `${q.id} ${part.label}: answer/status mismatch`);
      if (shipped) {
        assert.ok(part.notesRefs.length > 0, `${q.id} ${part.label} cites no notes`);
        assert.ok(!/\*\*|\[accept|\/\/|\ballow\s+\d|\(allow/i.test(part.model), `${q.id} ${part.label}: examiner notation`);
      }
    }
  }
});

test("the paper guide's sections draw on the Physics bank", () => {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, "physics-exam-info.js"), "utf8"), context);
  const sections = context.window.EXAM_BREAKDOWN.physics.sections;
  const banked = new Set(sections.flatMap((s) => (s.bank || []).map((b) => b.sectionId)));
  for (const q of bank()) assert.ok(banked.has(q.sectionId), `${q.id} (${q.sectionId}) is in no guide section`);
});
