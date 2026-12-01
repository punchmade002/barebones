const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function createContext(files) {
  const context = { console };
  context.window = context;
  context.globalThis = context;
  vm.createContext(context);
  files.forEach((file) => {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  });
  vm.runInContext("globalThis.__courseData = COURSE_DATA", context);
  return context;
}

function shortQuestions(outcome) {
  return (outcome.questions || []).filter((question) => question.type === "short" && question.prompt);
}

for (const config of [
  {
    subject: "pe",
    chapters: 13,
    outcomes: 13,
    minimumPerOutcome: 3,
    added: 10,
    setup: ["data.js", "pe-content.js", "pe-flashcards.js", "pe-pipeline-content.js"],
    additions: "pe-test-questions.js",
  },
  {
    subject: "biology",
    chapters: 36,
    outcomes: 36,
    minimumPerOutcome: 3,
    added: 60,
    setup: ["data.js", "bio-content.js"],
    additions: "biology-test-questions.js",
  },
  {
    subject: "chemistry",
    chapters: 26,
    outcomes: 26,
    minimumPerOutcome: 1,
    added: 0,
    setup: ["data.js", "chemistry-content.js"],
    additions: "chemistry-test-questions.js",
  },
]) {
  test(`${config.subject} has authored written questions for every learning outcome`, () => {
    const context = createContext(config.setup);
    const chaptersBefore = context.__courseData.chapters.filter(
      (chapter) => chapter.subject === config.subject
    );
    const promptsBefore = new Set(
      chaptersBefore.flatMap((chapter) => chapter.learningOutcomes)
        .flatMap(shortQuestions)
        .map((question) => question.prompt.trim().toLowerCase())
    );
    const flashcardPrompts = new Set(
      chaptersBefore.flatMap((chapter) => chapter.learningOutcomes)
        .flatMap((outcome) => outcome.keyTerms || [])
        .map((card) => card.term.trim().toLowerCase())
    );

    vm.runInContext(fs.readFileSync(path.join(root, config.additions), "utf8"), context, {
      filename: config.additions,
    });

    const chapters = context.__courseData.chapters.filter(
      (chapter) => chapter.subject === config.subject
    );
    // Chapters split into syllabus subsections (<chapter>-s1 ...) keep their authored test set
    // on the review outcome; the subsections get questions from the authored notes instead.
    const outcomes = chapters
      .flatMap((chapter) => chapter.learningOutcomes)
      .filter((outcome) => !/-s\d+$/.test(outcome.id));
    const allQuestions = outcomes.flatMap(shortQuestions);
    const addedQuestions = allQuestions.filter(
      (question) => !promptsBefore.has(question.prompt.trim().toLowerCase())
    );

    assert.equal(chapters.length, config.chapters);
    assert.equal(outcomes.length, config.outcomes);
    outcomes.forEach((outcome) => {
      assert.ok(
        shortQuestions(outcome).length >= config.minimumPerOutcome,
        `${outcome.id} should have at least ${config.minimumPerOutcome} written question(s)`
      );
    });
    assert.equal(addedQuestions.length, config.added);
    addedQuestions.forEach((question) => {
      assert.ok(question.prompt.length >= 35, "new prompt should be exam-style");
      assert.ok(question.model.length >= 140, "new question should have substantive marking content");
      assert.ok(question.marks >= 6, "new question should carry a meaningful mark allocation");
      assert.ok(
        !flashcardPrompts.has(question.prompt.trim().toLowerCase()),
        "new question should not copy a flashcard front"
      );
    });
    const newPrompts = addedQuestions.map((question) => question.prompt.trim().toLowerCase());
    assert.equal(newPrompts.length, new Set(newPrompts).size, "new prompts should be unique");
  });
}

test("the Test tab keeps authored questions on their own outcome in multi-outcome chapters", () => {
  const appSource = fs.readFileSync(path.join(root, "app.js"), "utf8");
  // Multi-outcome subjects such as Chemistry expose source outcome IDs with a
  // display-only "-core" suffix; merged single-outcome chapters fall back to the one outcome.
  assert.match(appSource, /function authoredQuestionsForChapter\(chapter\)/);
  assert.match(appSource, /outcomeIds\.has\(`\$\{lo\.id\}-core`\) \? `\$\{lo\.id\}-core` : fallbackId/);
});

// Physics has only syllabus subsections (no chapter review), so its Test set is every
// subsection's notes questions plus physics-test-questions.js, counted per chapter.
test("physics has at least 10 written questions in every chapter", () => {
  const context = createContext(["data.js", "physics-notes.js"]);
  const physicsChapters = () =>
    context.__courseData.chapters.filter((chapter) => chapter.subject === "physics");
  const prompts = () =>
    physicsChapters().flatMap((chapter) => chapter.learningOutcomes).flatMap(shortQuestions);
  const before = new Set(prompts().map((question) => question.prompt.trim().toLowerCase()));
  const flashcardPrompts = new Set(
    physicsChapters().flatMap((chapter) => chapter.learningOutcomes)
      .flatMap((outcome) => outcome.keyTerms || [])
      .map((card) => card.term.trim().toLowerCase())
  );

  vm.runInContext(fs.readFileSync(path.join(root, "physics-test-questions.js"), "utf8"), context, {
    filename: "physics-test-questions.js",
  });

  assert.equal(physicsChapters().length, 26);
  physicsChapters().forEach((chapter) => {
    const count = chapter.learningOutcomes.flatMap(shortQuestions).length;
    assert.ok(count >= 10, `${chapter.id} should have at least 10 written questions (has ${count})`);
  });
  const added = prompts().filter((question) => !before.has(question.prompt.trim().toLowerCase()));
  assert.equal(added.length, 24);
  added.forEach((question) => {
    assert.ok(question.prompt.length >= 35, "new prompt should be exam-style");
    assert.ok(question.model.length >= 140, "new question should have substantive marking content");
    assert.ok(question.marks >= 6, "new question should carry a meaningful mark allocation");
    assert.ok(!flashcardPrompts.has(question.prompt.trim().toLowerCase()), "should not copy a flashcard front");
    assert.ok(!/\$|\\frac|\\times/.test(question.model), "model should be plain text, not LaTeX");
  });
  const newPrompts = added.map((question) => question.prompt.trim().toLowerCase());
  assert.equal(newPrompts.length, new Set(newPrompts).size, "new prompts should be unique");
});
