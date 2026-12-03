# Test questions brief (Physics Phase 4)

The Tests tab already uses every subsection's notes `questions`. This file tops up thin
chapters with extra exam-style written questions in `physics-test-questions.js`.

## Write
`physics-test-questions.js`, in this shape (copy it exactly):

```js
// Extra exam-style written questions for Physics chapters with few notes questions.
// Requires physics-notes.js to be loaded first. Calculation answers are laid out in steps.
(function () {
  if (typeof COURSE_DATA === "undefined") return;

  function q(marks, prompt, model) {
    return { type: "short", marks: marks, prompt: prompt, model: model };
  }

  var ADDITIONS = {
    "phy5-s1": [
      q(8, "...", "..."),
    ],
  };

  Object.keys(ADDITIONS).forEach(function (outcomeId) {
    COURSE_DATA.chapters.some(function (chapter) {
      var outcome = (chapter.learningOutcomes || []).find(function (item) { return item.id === outcomeId; });
      if (!outcome) return false;
      outcome.questions = (outcome.questions || []).concat(ADDITIONS[outcomeId]);
      return true;
    });
  });
})();
```

Key each question by the subsection (`phyN-sM`) whose package it comes from.

## Rules
- **Facts only from the packages** (`course-outlines/packages/physics/<loId>.md`) and the booklet
  transcription (`pipeline/resources/physics/formulae-and-tables-physics.md`). Read the
  subsection's notes (`content/physics/<loId>.json`) first: don't duplicate a notes question or
  copy a key-term or flashcard front.
- **No past-paper wording or figures.** All numbers are new sample data. Use constants as the
  booklet gives them (g = 9.8 m s⁻² unless the package says otherwise).
- **Prompt:** at least 35 characters, exam-style, says what to give (e.g. "Calculate …, showing
  your working"). Multi-part prompts use (a), (b), (c). Marks 6–12.
- **Model:** at least 140 characters, plain text, no LaTeX or `$`. A calculation model is laid
  out one step per line (separate with `\n`):
  `Step 1 (formula): …\nStep 2 (substitute): …\nStep 3 (answer): … with unit`.
  Explain-type models give the reason with each point.
- **Higher Level:** start the prompt with "(Higher Level) " if it uses a formula or content the
  package marks [HL]. Otherwise make it answerable at Ordinary Level.
- **Recompute every number with Python** and give answers to sensible significant figures.
- Prefer calculations where the chapter has formulas; otherwise explain, describe-an-experiment
  or evaluate questions.

## Check
Run `node -e` to load `data.js`, `physics-notes.js` and `physics-test-questions.js` in a vm
context (as `tests/science-subject-test-questions.test.cjs` does) and confirm every chapter
listed has its target count of questions. Edit no other file; don't commit.
