// Lesson file skeleton for maths-statistics-1, from drafts/lessons/maths/maths-statistics-1-outline.md (scripts/lesson_skeleton.cjs). Every step the outline lists is here, with its id,
// title, part, task type and flags; fill every "" (say, prompt, options' text and reply, questions, note), keep every id, add and remove no step.
// Template: lessons/biology-genetic-code.js (another subject's). Registry entry for lessons/index.js (LESSONS.md §16), not written by this script:
//   "maths-statistics-1": { subject: "maths", title: "Statistics 1: Types of data and averages", chapter: "maths22", minutes: <guess>, files: ["./lessons/maths-statistics-1-visuals.js?v=1", "./lessons/maths-statistics-1.js?v=1"], audio: "./lessons/audio/maths-statistics-1/manifest.js?v=1" },
// Choice steps: exactly 3 options, one right: true (it sits in a different position in turn; keep no more than half in one place, §9).
(function () {
  "use strict";

  const IMG = { src: "./lessons/img/stat1-2025-q6b.webp", alt: "", caption: "" };

  const steps = [
    // ── Part 1: Types of data, and the averages of a list ──
    { id: "intro", title: "Types of data and averages", part: 1, say: "", task: { type: "next", label: "Go", short: "I'm short on time" } },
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
    { id: "A0", title: "The mean number of children", unscored: true, part: 1, say: "", visual: { id: "stat1-V1", frame: 1 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "A1", title: "Numbers or labels", part: 1, say: "", visual: { id: "stat1-V2" },
      task: { type: "choice", prompt: "", options: [
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "A2", title: "Labels with an order", part: 1, say: "", visual: { id: "stat1-V3" },
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "A3", title: "Separate values or any value", part: 1, say: "", visual: { id: "stat1-V4", frame: 1 },
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
      ] } },
    { id: "A4", title: "Tick, then explain", part: 1, say: "", visual: { id: "stat1-V4", frame: 2 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "A5", title: "One value or two", optional: true, part: 1, say: "", visual: { id: "stat1-V5" },
      task: { type: "choice", prompt: "", options: [
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "B1", title: "The mean", part: 1, say: "", visual: { id: "stat1-V1", frame: 2 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "B2", title: "The median: an odd number of values", part: 1, say: "", visual: { id: "stat1-V6", frame: 1 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "B3", title: "The median: an even number of values", part: 1, say: "", visual: { id: "stat1-V6", frame: 2 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "B4", title: "The mode", part: 1, say: "", visual: { id: "stat1-V7", frame: 1 },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "B4b", title: "The range", part: 1, say: "", visual: { id: "stat1-V14" },
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
        { text: "", reply: "" },
      ] } },
    { id: "B5", title: "Which average fits labels", part: 1, say: "", visual: { id: "stat1-V7", frame: 2 },
      task: { type: "choice", prompt: "", options: [
        { text: "", reply: "" },
        { text: "", reply: "" },
        { text: "", right: true, reply: "" },
      ] } },
    { id: "B6", title: "What the median tells you", part: 1, say: "", visual: { id: "stat1-V8" },
      task: { type: "type", prompt: "",
        note: "" } }, // TODO: the outline does not say this step's task type; set it
    { id: "round-1", title: "Marked round 1", part: 1, say: "",
      task: { type: "questions", title: "Round 1", questions: ["", "", "", "", ""],
        note: "" } },
    { id: "half", title: "Halfway", milestone: "half", part: 1, say: "", task: { type: "next", label: "Start the second half" } },
    // ── Part 2: Working backwards from a given mean ──
    { id: "E1", title: "From a mean back to a total", part: 2, say: "", visual: { id: "stat1-V11" },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "E1b", title: "Find the numbers from their averages and range", part: 2, say: "", visual: { id: "stat1-V15" },
      task: { type: "type", prompt: "",
        note: "" } },
    { id: "before", title: "Habits for the paper", redo: true, part: 2, say: "", task: { type: "next", label: "I'm ready" } },
    { id: "exam", title: "A real exam question", part: 2, say: "", img: IMG,
      task: { type: "questions", title: "", questions: [""],
        note: "" } },
    { id: "close", title: "Back to the families", unscored: true, part: 2, say: "",
      task: { type: "type", prompt: "",
        note: "" } },
  ];

  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {
    "maths-statistics-1": { subject: "maths", title: "Statistics 1: Types of data and averages", parts: { 1: "Types of data, and the averages of a list", 2: "Working backwards from a given mean" }, steps },
  });
})();
