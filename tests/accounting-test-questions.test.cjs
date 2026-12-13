const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const run = (context, file) =>
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
const shortQuestions = (outcome) =>
  (outcome.questions || []).filter((question) => question.type === "short" && question.prompt);

// Accounting' Test set is every subsection's notes questions plus accounting-test-questions.js.
test("accounting has at least 10 written questions in every chapter", () => {
  const context = { console };
  context.window = context;
  context.globalThis = context;
  vm.createContext(context);
  run(context, "data.js");
  run(context, "accounting-notes.js");
  vm.runInContext("globalThis.__courseData = COURSE_DATA", context);
  const chapters = () => context.__courseData.chapters.filter((chapter) => chapter.subject === "accounting");
  const prompts = () => chapters().flatMap((chapter) => chapter.learningOutcomes).flatMap(shortQuestions);
  const before = new Set(prompts().map((question) => question.prompt.trim().toLowerCase()));
  const cardFronts = new Set(
    chapters().flatMap((chapter) => chapter.learningOutcomes)
      .flatMap((outcome) => outcome.keyTerms || [])
      .map((card) => card.term.trim().toLowerCase())
  );

  run(context, "accounting-test-questions.js");

  assert.equal(chapters().length, 28);
  chapters().forEach((chapter) => {
    const count = chapter.learningOutcomes.flatMap(shortQuestions).length;
    assert.ok(count >= 10, `${chapter.id} should have at least 10 written questions (has ${count})`);
  });
  const added = prompts().filter((question) => !before.has(question.prompt.trim().toLowerCase()));
  assert.equal(added.length, 100);
  added.forEach((question) => {
    assert.ok(question.prompt.length >= 35, "new prompt should be exam-style");
    assert.ok(question.model.length >= 140, "new question should have substantive marking content");
    assert.ok(question.marks >= 6, "new question should carry a meaningful mark allocation");
    assert.ok(!cardFronts.has(question.prompt.trim().toLowerCase()), "should not copy a flashcard front");
    assert.ok(!/\$|\\frac|\\times|\[HL\]|Higher Level only/.test(question.prompt + question.model));
  });
});
