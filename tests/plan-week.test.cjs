// Bear's weekly plan builder (plan-week.js).
//     node --test tests/plan-week.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { console };
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "plan-week.js"), "utf8"), context);
const { buildWeek, blocksOf, queueFor } = context.BarebonesPlan;

// [total, minutes needed for H1..H7]: b3 is needed even at H7, b1 only from H4 up, b2 never past H1.
const crunch = {
  biology: { b1: [120, 100, 80, 60, 40, 0, 0, 0], b2: [60, 60, 0, 0, 0, 0, 0, 0], b3: [200, 150, 120, 100, 90, 80, 60, 40] },
};
const subjects = [
  { id: "biology", title: "Biology", level: "higher", exam: true,
    chapters: [{ id: "b1", title: "Cells" }, { id: "b2", title: "Ecology" }, { id: "b3", title: "Enzymes" }] },
  { id: "maths", title: "Maths", level: "higher", exam: true, chapters: [{ id: "m1", title: "Algebra" }, { id: "m2", title: "Calculus" }] },
];
const intake = (over = {}) => ({
  now: { biology: 5, maths: 4 },
  goal: { biology: 2, maths: 3 },
  days: { mon: 90, tue: 0, wed: 60, thu: 0, fri: 0, sat: 120, sun: 0 },
  bestTime: "evening",
  studyPeriods: { has: true, slots: [{ day: "thu", start: "11:20", minutes: 40 }] },
  short: ["commute"],
  commuteMinutes: 20,
  skipped: {},
  outline: { bySubject: [{ id: "biology", title: "Biology", minutes: 190 }, { id: "maths", title: "Maths", minutes: 120 }] },
  ...over,
});
const MONDAY = new Date(2026, 11, 7); // Mon 7 Dec 2026

test("days split into blocks of at most 45 minutes", () => {
  assert.deepEqual([...blocksOf(90)], [45, 45]);
  assert.deepEqual([...blocksOf(120)], [45, 45, 30]);
  assert.deepEqual([...blocksOf(60)], [30, 30]);
  assert.deepEqual([...blocksOf(30)], [30]);
  assert.deepEqual([...blocksOf(0)], []);
  for (const m of [15, 35, 75, 100, 180, 200]) {
    const b = blocksOf(m);
    assert.equal(b.reduce((x, y) => x + y, 0), m, `blocks add up for ${m}`);
    assert.ok(b.every((x) => x <= 45), `no block over 45 for ${m}`);
  }
});

test("the week uses all the free time, and never one subject twice in a row on a day", () => {
  const plan = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  assert.equal(plan.from, "2026-12-07");
  assert.equal(plan.to, "2026-12-13");
  const total = plan.sessions.reduce((t, s) => t + s.minutes, 0);
  assert.equal(total, 90 + 60 + 120 + 40, "home days plus the study period");
  for (const date of new Set(plan.sessions.map((s) => s.date))) {
    const day = plan.sessions.filter((s) => s.date === date).map((s) => s.subject);
    day.forEach((s, i) => assert.ok(i === 0 || s !== day[i - 1], `${date}: ${day}`));
  }
  assert.ok(plan.sessions.every((s) => s.minutes <= 45), "45-minute cap");
  const bio = plan.totals.biology, maths = plan.totals.maths;
  assert.ok(bio > maths, `time follows the outline (biology ${bio}, maths ${maths})`);
});

test("study periods are timed exam practice; short gaps are flashcards on school days", () => {
  const plan = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  const period = plan.sessions.find((s) => s.date === "2026-12-10");
  assert.equal(period.kind, "exam");
  assert.match(period.when, /Study period, 11:20/);
  assert.match(period.steps[0].text, /by hand/);
  assert.equal(plan.onTheGo.length, 5, "Mon to Fri");
  assert.match(plan.onTheGo[0].text, /^On the bus: flashcards on /);
});

test("marks first: chapters even low grades need come first; chapters the goal doesn't need are left out", () => {
  const q = queueFor(subjects[0], intake(), crunch, []);
  // Goal H2, now H5: b3 climb 120-80=40, b1 climb 80-0=80 (needed from H4), b2 0 (only H1)
  assert.deepEqual(q.map((c) => c.id), ["b3", "b1"]);
  assert.deepEqual(q.map((c) => c.minutes), [40, 80]);
  const plan = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  const firstBio = plan.sessions.find((s) => s.subject === "biology" && s.kind === "learn");
  assert.equal(firstBio.title, "Enzymes");
  assert.ok(!plan.sessions.some((s) => s.chapters?.includes("b2")), "Ecology isn't needed for H2 from H5");
  assert.ok(plan.sessions.some((s) => s.subject === "maths" && s.title.startsWith("Algebra")), "no Crunch: chapters in order");
});

test("sessions are recall first, then notes, flashcards and an exam question, adding up", () => {
  const plan = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  for (const s of plan.sessions.filter((x) => x.kind === "learn")) {
    assert.equal(s.steps.reduce((t, x) => t + x.minutes, 0), s.minutes, `${s.title} steps add up`);
    assert.ok(s.steps.every((x) => x.minutes > 0), `${s.title}: no empty steps`);
    if (s.minutes >= 30) assert.match(s.steps[0].text, /^Warm-up/);
    if (s.minutes >= 40) assert.match(s.steps.at(-1).text, /past exam question/);
  }
});

test("next week carries on, and chapters come back for spaced review", () => {
  const week1 = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  const week2 = buildWeek({ intake: intake(), subjects, crunch, previous: week1, today: new Date(2026, 11, 14) });
  const learned1 = new Set(week1.sessions.flatMap((s) => (s.kind === "learn" ? s.chapters : [])));
  const finished = [...learned1].filter((id) => !Object.values(week1.carry).some((c) => c.chapter === id));
  for (const id of finished) {
    assert.ok(!week2.sessions.some((s) => s.kind === "learn" && s.chapters.includes(id) && !s.title.includes("continued")),
      `${id} isn't taught again from scratch`);
  }
  assert.ok(week2.sessions.some((s) => s.review), "a chapter from last week is the warm-up of a session");
  const lesson = week2.sessions.find((s) => s.kind === "learn" && s.review);
  assert.match(lesson.steps[0].text, /Warm-up: close the notes and write what you remember about Algebra/);
  const review = week2.sessions.find((s) => s.kind === "review" && s.review);
  assert.equal(review.title, "Review: Enzymes", "goal chapters all learned: the block reviews one by name");
  // Three weeks on, it comes back again.
  const week3 = buildWeek({ intake: intake(), subjects, crunch, previous: week2, today: new Date(2026, 11, 21) });
  const week4 = buildWeek({ intake: intake(), subjects, crunch, previous: week3, today: new Date(2026, 11, 28) });
  const first = week1.sessions.find((s) => s.kind === "learn").chapters[0];
  assert.ok(week4.sessions.some((s) => s.review === first), `${first} is reviewed again three weeks later`);
});

test("skipped chapters, left-out subjects and done chapters stay out", () => {
  const plan = buildWeek({ intake: intake({ skipped: { biology: ["b3"] } }), subjects, crunch, done: ["m1"], today: MONDAY });
  assert.ok(!plan.sessions.some((s) => s.chapters?.includes("b3")));
  assert.ok(!plan.sessions.some((s) => s.chapters?.includes("m1")));
  assert.deepEqual([...queueFor(subjects[0], intake({ skipped: { biology: ["*"] } }), crunch, [])], []);
});
