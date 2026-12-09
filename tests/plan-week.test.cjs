// Bear's weekly plan builder (plan-week.js).
//     node --test tests/plan-week.test.cjs
process.env.TZ = "Europe/Dublin"; // Irish students; the October clock change is one of the cases below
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

test("the week has seven different days across the October clock change", () => {
  const every = { mon: 60, tue: 60, wed: 60, thu: 60, fri: 60, sat: 60, sun: 60 };
  for (const day of [23, 24, 25]) { // Fri, Sat, Sun 25 Oct 2026 (the clocks go back that Sunday)
    const plan = buildWeek({ intake: intake({ days: every, studyPeriods: { has: false, slots: [] } }), subjects, crunch, today: new Date(2026, 9, day) });
    const dates = [...new Set(plan.sessions.map((s) => s.date))];
    assert.equal(dates.length, 7, `week from ${day} Oct: ${dates}`);
    assert.equal(plan.to, `2026-10-${day + 6}`);
    for (const d of dates) assert.equal(plan.sessions.filter((s) => s.date === d).reduce((t, s) => t + s.minutes, 0), 60, d);
  }
});

test("a subject that loses out on a short week comes first the next week", () => {
  const four = ["a", "b", "c", "d"].map((id) => ({ id, title: id.toUpperCase(), level: "higher", exam: true, chapters: [{ id: `${id}1`, title: `${id} one` }] }));
  const short = intake({ days: { mon: 90 }, studyPeriods: { has: false, slots: [] },
    outline: { bySubject: four.map((s) => ({ id: s.id, title: s.title, minutes: 25 })) } });
  let plan = null;
  const seen = new Set();
  for (let w = 0; w < 3; w++) {
    plan = buildWeek({ intake: short, subjects: four, crunch: {}, previous: plan, today: new Date(2026, 11, 7 + 7 * w) });
    Object.keys(plan.totals).forEach((id) => seen.add(id));
  }
  assert.deepEqual([...seen].sort(), ["a", "b", "c", "d"], "every subject gets time within two weeks");
});

test("a spaced review isn't repeated across the week end, or spent where it can't happen", () => {
  const sunMon = intake({ days: { mon: 45, sun: 45 }, studyPeriods: { has: false, slots: [] },
    outline: { bySubject: [{ id: "maths", title: "Maths", minutes: 90 }] } });
  let plan = null;
  const reviews = [];
  for (let w = 0; w < 4; w++) {
    plan = buildWeek({ intake: sunMon, subjects, crunch: {}, previous: plan, today: new Date(2026, 11, 7 + 7 * w) });
    for (const s of plan.sessions) if (s.review) reviews.push(`${s.review}@${s.date}`);
  }
  const once = reviews.map((r) => r.split("@")[0]);
  assert.ok(once.filter((c) => c === "m1").length <= 2, `m1 comes back at most twice (1 and 3 weeks): ${reviews}`);
  assert.ok(once.includes("m1"), `m1 is reviewed: ${reviews}`);

  // 25-minute blocks have no warm-up, so a review can't ride on a lesson: it waits for a block that can hold it.
  const tiny = intake({ days: { mon: 25, wed: 25, sat: 25 }, studyPeriods: { has: false, slots: [] } });
  const w1 = buildWeek({ intake: tiny, subjects, crunch, today: MONDAY });
  const w2 = buildWeek({ intake: tiny, subjects, crunch, previous: w1, today: new Date(2026, 11, 14) });
  for (const s of w2.sessions.filter((x) => x.review)) {
    assert.ok(s.kind === "review" || /Warm-up: close the notes/.test(s.steps[0].text), `${s.date} ${s.title}: review ${s.review} isn't in its steps`);
  }
});

test("changing the planner mid-week doesn't skip the chapters the old week still had ahead", () => {
  const plain = [{ id: "biology", title: "Biology", level: "higher", exam: true,
    chapters: ["c0", "c1", "c2", "c3", "c4", "c5"].map((id) => ({ id, title: id.toUpperCase() })) }];
  const bioOnly = intake({ days: { mon: 90, wed: 90, sat: 90 }, studyPeriods: { has: false, slots: [] },
    outline: { bySubject: [{ id: "biology", title: "Biology", minutes: 270 }] } });
  const week = buildWeek({ intake: bioOnly, subjects: plain, crunch: {}, today: MONDAY });
  const learnedMonday = week.sessions.filter((s) => s.date === "2026-12-07").flatMap((s) => s.chapters);
  const ahead = week.sessions.filter((s) => s.date > "2026-12-07").flatMap((s) => s.chapters);
  const again = buildWeek({ intake: { ...bioOnly, completedAt: "later" }, subjects: plain, crunch: {}, previous: week, today: new Date(2026, 11, 8) });
  const planned = new Set(again.sessions.flatMap((s) => s.chapters));
  for (const c of ahead.filter((c) => !learnedMonday.includes(c))) assert.ok(planned.has(c), `${c} is still planned after the rebuild`);
  assert.ok(!again.sessions.some((s) => s.kind === "learn" && learnedMonday.includes(s.chapters[0]) && !ahead.includes(s.chapters[0])),
    "Monday's finished chapter isn't taught again");
});
