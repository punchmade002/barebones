const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const context = { console };
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, "test-builder.js"), "utf8"), context);
const TB = context.TestBuilder;

function seeded(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

// Two chapters with plenty of old flashcards and one exam question each, plus `points` point questions.
function pool(points) {
  const chapters = ["ch1", "ch2"].map((id) => ({
    id,
    title: id,
    learningOutcomes: [{
      id: `${id}-s1-core`,
      keyTerms: Array.from({ length: 30 }, (_, i) => ({ term: `${id} term ${i}`, definition: `the ${id} definition number ${i} with enough words` })),
    }],
  }));
  const pointMcqs = {};
  for (let i = 0; i < points; i++) {
    const c = i % 2 ? "ch2" : "ch1";
    pointMcqs[`${c}-s1.0.${i}`] = { c, lv: 10, q: `Question ${i}?`, a: `Right ${i}`, d: [`Wrong ${i}a`, `Wrong ${i}b`, `Wrong ${i}c`] };
  }
  pointMcqs["elsewhere-s1.0.0"] = { c: "elsewhere", lv: 1, q: "Out of scope?", a: "x", d: ["y", "z", "w"] };
  return TB.buildPool({
    subjectId: "demo",
    chapters,
    authoredFor: (chapter) => [{ outcomeId: `${chapter.id}-s1-core`, question: { type: "written", marks: 10, prompt: "Explain.", model: "A model answer." } }],
    pointMcqs,
  });
}

test("point questions fill the quick-question share before any old flashcard", () => {
  const built = TB.assembleTest(pool(40), { minutes: 10, mix: "all-flashcards", random: seeded(1) });
  assert.ok(built.items.length > 0);
  built.items.forEach((item) => {
    assert.equal(item.kind, "mcq", "40 point questions cover 10 minutes, so no old format is needed");
    assert.notEqual(item.chapterId, "elsewhere", "out-of-scope chapters are never asked");
    assert.equal(item.options[item.correctIndex], item.definition);
    assert.equal(item.options.length, 4);
    assert.equal(item.outcomeId, undefined, "point questions must not tick flashcards off as learned");
  });
  const right = built.items[0];
  assert.equal(TB.markItem(right, { choice: right.correctIndex }).correct, true);
  assert.equal(TB.markItem(right, { choice: (right.correctIndex + 1) % 4 }).correct, false);
});

test("old flashcards top up once the point questions run out", () => {
  const built = TB.assembleTest(pool(4), { minutes: 10, mix: "all-flashcards", random: seeded(2) });
  const kinds = built.items.map((i) => i.kind);
  assert.equal(kinds.filter((k) => k === "mcq").length, 4);
  assert.equal(kinds.slice(0, 4).join(), "mcq,mcq,mcq,mcq", "point questions are asked first");
  assert.ok(built.plannedSeconds >= 600 * 0.9, "the backup fills the rest of the time");
});

test("the mix still gives exam questions their share, and all-exam has no point questions", () => {
  const balanced = TB.assembleTest(pool(40), { minutes: 20, mix: "balanced", random: seeded(3) });
  assert.ok(balanced.items.some((i) => i.kind === "written"));
  assert.ok(balanced.items.some((i) => i.pointId));
  const exam = TB.assembleTest(pool(40), { minutes: 20, mix: "all-exam", random: seeded(3) });
  assert.ok(exam.items.every((i) => !i.pointId));
});

// Every generated bank: real chapters, a clean set of options, and questions written against today's notes.
const banks = fs.readdirSync(root).filter((f) => f.endsWith("-point-mcqs.js"));
for (const file of banks) {
  test(`${file}: every question matches its note point and has four distinct options`, () => {
    const ctx = { window: {} };
    vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), ctx);
    const [subject, bank] = Object.entries(ctx.window.POINT_MCQS)[0];
    const stale = [];
    for (const [id, q] of Object.entries(bank)) {
      const [sid, block, point] = id.split(".");
      const notes = JSON.parse(fs.readFileSync(path.join(root, "content", subject, `${sid}.json`), "utf8"));
      assert.equal(notes.chapterId, q.c, `${id} chapter`);
      const text = point === "b" ? notes.notes[block]?.b : notes.notes[block]?.points?.[point];
      if (!text || crypto.createHash("sha1").update(text).digest("hex").slice(0, 8) !== q.h) stale.push(id);
      const options = [q.a, ...q.d].map((o) => o.trim().toLowerCase());
      assert.equal(new Set(options).size, 4, `${id} options must be distinct`);
      assert.ok(q.q.length > 10, `${id} needs a real question`);
    }
    // A rewritten note point leaves its question stale; regenerate it (scripts/point_mcqs.py).
    assert.deepEqual(stale, []);
  });
}

test("every subject with a point-MCQ file is loaded by app.js", () => {
  const listed = fs.readFileSync(path.join(root, "app.js"), "utf8").match(/POINT_MCQ_SUBJECTS = new Set\(\[([^\]]*)\]/)[1];
  for (const f of fs.readdirSync(root).filter((n) => n.endsWith("-point-mcqs.js"))) {
    const s = f.replace("-point-mcqs.js", "");
    assert.ok(listed.includes(`"${s}"`), `${f} exists but "${s}" is missing from POINT_MCQ_SUBJECTS in app.js`);
  }
});
