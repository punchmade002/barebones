// Lesson file skeleton for maths-statistics-2, from drafts/lessons/maths/maths-statistics-2-outline.md (scripts/lesson_skeleton.cjs). Every step the outline lists is here, with its id,
// title, part, task type and flags; fill every "" (say, prompt, options' text and reply, questions, note), keep every id, add and remove no step.
// Template: lessons/maths-statistics-1.js. Registry entry for lessons/index.js (LESSONS.md §16), not written by this script:
//   "maths-statistics-2": { subject: "maths", title: "Averages from tables, and working backwards", chapter: "maths22", minutes: <guess>, files: ["./lessons/maths-statistics-2-visuals.js?v=1", "./lessons/maths-statistics-2.js?v=1"], audio: "./lessons/audio/maths-statistics-2/manifest.js?v=1" },
// Choice steps: exactly 3 options, one right: true (it sits in a different position in turn; keep no more than half in one place, §9).
(function () {
  "use strict";

  const IMG = { src: "./lessons/img/stat1-2022-q8c.webp", alt: "", caption: "" };

  const steps = [
    // ── Part 1: Averages from tables and grouped data ──
    { id: "intro", title: "Averages from tables, and working backwards", optional: true, part: 1, say: "", task: { type: "next", label: "Go", short: "I'm short on time" } },
    { id: "check-1", title: "Quick check 1 of 3", unscored: true, part: 1, say: "",
      task: { type: "choice", prompt: "", options: [
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "check-2", title: "Quick check 2 of 3", unscored: true, part: 1, say: "",
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "check-3", title: "Quick check 3 of 3", unscored: true, part: 1, say: "",
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
      ] } },
    { id: "A0", title: "The mean number of goals", unscored: true, part: 1, say: "", visual: { id: "stat1-V16" },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "C1", title: "Mean from a frequency table", part: 1, say: "", visual: { id: "stat1-V9", frame: 1 }, task: { type: "next", label: "Continue" } },
    { id: "C2", title: "A real one: points per game", part: 1, say: "",
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "C3", title: "The mode from a table", part: 1, say: "", visual: { id: "stat1-V9", frame: 2 },
      task: { type: "choice", prompt: "", options: [
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "C4", title: "The median from a table", part: 1, say: "", visual: { id: "stat1-V9", frame: 3 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "D1", title: "Groups, and the middle of a group", part: 1, say: "", visual: { id: "stat1-V10", frame: 1 },
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "D2", title: "Estimate the mean of grouped data", part: 1, say: "", visual: { id: "stat1-V10", frame: 2 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "D3", title: "Which group holds the median", part: 1, say: "", visual: { id: "stat1-V10", frame: 3 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "round-1", title: "Marked round 1", part: 1, say: "",
      task: { type: "questions", title: "Round 1", questions: ["", "", "", ""],
        note: "" } },
    { id: "half", title: "Halfway", milestone: "half", part: 1, say: "", task: { type: "next", label: "Start the second half" } },
    // ── Part 2: Working backwards ──
    { id: "E2", title: "What a median forces", part: 2, say: "", visual: { id: "stat1-V12" },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "E2b", title: "Two unknowns on one side of a median", part: 2, say: "", visual: { id: "stat1-V12" },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "E3", title: "Two unknowns that share a total", part: 2, say: "", visual: { id: "stat1-V13" },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "before", title: "Habits for the paper", redo: true, part: 2, say: "", task: { type: "next", label: "I'm ready" } },
    { id: "exam", title: "A real exam question", part: 2, say: "", img: IMG,
      task: { type: "questions", title: "", questions: [""],
        note: "" } },
    { id: "close", title: "Back to the goals", unscored: true, part: 2, say: "",
      task: { type: "type", prompt: "",
        note: "" } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "maths-statistics-2": { subject: "maths", title: "Averages from tables, and working backwards", parts: { 1: "Averages from tables and grouped data", 2: "Working backwards" }, steps },
  });
})();
