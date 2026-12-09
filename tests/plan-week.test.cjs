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
const { buildWeek, blocksOf, queueFor, progressAfter, owedAfter, statusOf, missedSessions, sessionsOn, setMark, mergeMarks } = context.BarebonesPlan;
// The student does every session on its day (tracking counts only ticked sessions).
const tickAll = (plan) => { for (const s of plan.sessions) setMark(plan, s.id, { done: s.date }); return plan; };
const week = (previous, d, over = {}) => tickAll(buildWeek({ intake: intake(over), subjects, crunch, previous, today: new Date(2026, 11, d) }));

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
  const unscheduled = buildWeek({ intake: intake({ studyPeriods: { has: true, slots: [{ day: "thu", start: "", minutes: 40 }] } }), subjects, crunch, today: MONDAY });
  assert.equal(unscheduled.sessions.find((s) => s.kind === "exam").when, "Study period");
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
  const week1 = week(null, 7);
  const week2 = week(week1, 14);
  const studied = progressAfter(week1).studied;
  const finished = queueFor(subjects[0], intake(), crunch, []).filter((c) => studied[`biology:${c.id}`] >= c.minutes).map((c) => c.id);
  assert.ok(finished.length, "week one finishes a chapter");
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
  const week3 = week(week2, 21);
  const week4 = week(week3, 28);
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
    plan = tickAll(buildWeek({ intake: short, subjects: four, crunch: {}, previous: plan, today: new Date(2026, 11, 7 + 7 * w) }));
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
    plan = tickAll(buildWeek({ intake: sunMon, subjects, crunch: {}, previous: plan, today: new Date(2026, 11, 7 + 7 * w) }));
    for (const s of plan.sessions) if (s.review) reviews.push(`${s.review}@${s.date}`);
  }
  const once = reviews.map((r) => r.split("@")[0]);
  assert.ok(once.filter((c) => c === "m1").length <= 2, `m1 comes back at most twice (1 and 3 weeks): ${reviews}`);
  assert.ok(once.includes("m1"), `m1 is reviewed: ${reviews}`);

  // 25-minute blocks have no warm-up, so a review can't ride on a lesson: it waits for a block that can hold it.
  const tiny = intake({ days: { mon: 25, wed: 25, sat: 25 }, studyPeriods: { has: false, slots: [] } });
  const w1 = tickAll(buildWeek({ intake: tiny, subjects, crunch, today: MONDAY }));
  const w2 = buildWeek({ intake: tiny, subjects, crunch, previous: w1, today: new Date(2026, 11, 14) });
  for (const s of w2.sessions.filter((x) => x.review)) {
    assert.ok(s.kind === "review" || /Warm-up: close the notes/.test(s.steps[0].text), `${s.date} ${s.title}: review ${s.review} isn't in its steps`);
  }
});

test("changing the planner mid-week keeps what was done and re-plans the rest", () => {
  const plain = [{ id: "biology", title: "Biology", level: "higher", exam: true,
    chapters: ["c0", "c1", "c2", "c3", "c4", "c5"].map((id) => ({ id, title: id.toUpperCase() })) }];
  const bioOnly = intake({ days: { mon: 90, wed: 90, sat: 90 }, studyPeriods: { has: false, slots: [] },
    outline: { bySubject: [{ id: "biology", title: "Biology", minutes: 270 }] } });
  const old = buildWeek({ intake: bioOnly, subjects: plain, crunch: {}, today: MONDAY });
  for (const s of old.sessions.filter((x) => x.date === "2026-12-07")) setMark(old, s.id, { done: s.date }); // Monday done (c0, 90m)
  const again = buildWeek({ intake: { ...bioOnly, completedAt: "later" }, subjects: plain, crunch: {}, previous: old, today: new Date(2026, 11, 8) });
  assert.equal(again.base.studied["biology:c0"], 90);
  assert.ok(!again.sessions.some((s) => s.chapters.includes("c0")), "c0 (90m, done Monday) isn't taught again");
  assert.equal(again.sessions[0].chapters[0], "c1", "the rest of the old week is planned again, from c1");
});

test("a missed session's chapter stays in the queue; nothing is moved unless the student picks it", () => {
  const w1 = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  const first = w1.sessions.find((s) => s.subject === "biology" && s.kind === "learn"); // Enzymes, Monday
  // Wednesday: Monday's sessions weren't ticked.
  assert.equal(statusOf(w1, first, "2026-12-09"), "missed");
  assert.equal(missedSessions(w1, "2026-12-09").length, w1.sessions.filter((s) => s.date < "2026-12-09").length);
  // Do it today: it joins Wednesday's list and isn't missed any more.
  setMark(w1, first.id, { moved: "2026-12-09" });
  assert.equal(statusOf(w1, first, "2026-12-09"), "today");
  assert.ok(sessionsOn(w1, "2026-12-09").some((s) => s.id === first.id));
  setMark(w1, first.id, { done: "2026-12-09" });
  assert.equal(statusOf(w1, first, "2026-12-09"), "done");
  // Skip: gone from the missed list, but the chapter isn't counted as studied.
  const other = w1.sessions.find((s) => s.date === "2026-12-07" && s.id !== first.id);
  setMark(w1, other.id, { skipped: true });
  assert.ok(!missedSessions(w1, "2026-12-09").some((s) => s.id === other.id));
  assert.equal(progressAfter(w1).studied[`${other.subject}:${other.chapters[0]}`] || 0, 0);
  // Next week: Enzymes counts (done, on Wednesday); Algebra (skipped) comes back.
  const w2 = buildWeek({ intake: intake(), subjects, crunch, previous: w1, today: new Date(2026, 11, 14) });
  assert.equal(w2.base.first["biology:b3"], "2026-12-09", "spacing counts from the day it was actually done");
  assert.ok(w2.sessions.some((s) => s.subject === "maths" && s.chapters.includes("m1")), "Algebra is planned again");
  assert.equal(JSON.stringify(w2.last), JSON.stringify({ done: 1, planned: w1.sessions.length }));
});

test("a subject that's missed is owed its time next week; one that was done isn't", () => {
  const w1 = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  for (const s of w1.sessions) if (s.subject === "biology") setMark(w1, s.id, { done: s.date });
  const owed = owedAfter(w1);
  assert.equal(owed.biology, undefined, `biology done: ${JSON.stringify(owed)}`);
  assert.equal(owed.maths, 120, "maths missed: its 120 minutes are owed");
  const w2 = buildWeek({ intake: intake(), subjects, crunch, previous: w1, today: new Date(2026, 11, 14) });
  assert.ok(w2.totals.maths > w1.totals.maths, `maths gets more next week (${w1.totals.maths} -> ${w2.totals.maths})`);
});

test("ticks merge across devices per session, newest first, so an untick sticks", () => {
  const a = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  const b = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  assert.equal(JSON.stringify(a.sessions.map((s) => s.id)), JSON.stringify(b.sessions.map((s) => s.id)), "same inputs, same ids on both devices");
  const [x, y] = a.sessions;
  setMark(a, x.id, { done: "2026-12-07" }, 100); // phone ticks x
  setMark(b, x.id, { done: "2026-12-07" }, 50);
  setMark(b, x.id, { done: null }, 200); // laptop unticks it later
  setMark(a, y.id, { done: "2026-12-07" }, 120); // phone ticks y
  const merged = { ...a, marks: mergeMarks(a.marks, b.marks) };
  assert.equal(statusOf(merged, x, "2026-12-07"), "today", "the later untick wins");
  assert.equal(statusOf(merged, y, "2026-12-07"), "done", "a tick only one device has is kept");
});

test("rebuilt the same day: today's ticked time isn't planned again, and old ids don't point at new sessions", () => {
  const q1 = buildWeek({ intake: intake(), subjects, crunch, today: MONDAY });
  for (const s of q1.sessions.filter((x) => x.date === "2026-12-07")) setMark(q1, s.id, { done: "2026-12-07" });
  const q2 = buildWeek({ intake: { ...intake(), completedAt: "edited" }, subjects, crunch, previous: q1, today: MONDAY });
  assert.equal(q2.sessions.filter((s) => s.date === "2026-12-07").length, 0, "Monday's 90 minutes are done already");
  for (const s of q2.sessions) {
    const old = q1.sessions.find((o) => o.id === s.id);
    if (old) assert.equal(old.title.replace(/ \(continued\)$/, ""), s.title.replace(/ \(continued\)$/, ""), `${s.id} is the same session`);
  }
});
