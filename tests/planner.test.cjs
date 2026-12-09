const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { console };
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "grade-stats.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "planner.js"), "utf8"), context);
const { shape, tipFor, hours, weeksToJune, medianGrade, goalsForPoints, pointsOf, spreadPeriods } = context.BarebonesPlanner;

const answers = (over = {}) => ({
  subjects: [
    { id: "biology", title: "Biology", level: "higher", chapters: [{ id: "b1", title: "Cells" }, { id: "b2", title: "Ecology" }] },
    { id: "maths", title: "Maths", level: "higher" },
    { id: "irish", title: "Irish", level: "ordinary" },
  ],
  now: { biology: 5, maths: 3, irish: 0 },
  goal: { biology: 2, maths: 3, irish: 3 },
  days: { mon: 60, wed: 90, sat: 120 },
  bestTime: "evening",
  studyPeriods: { has: true, slots: [{ day: "mon", start: "11:20", minutes: 40 }, { day: "thu", start: "09:00", minutes: 80 }] },
  short: ["commute", "lunch"],
  commuteMinutes: 20,
  skipped: {},
  // [total, minutes needed for grade 1..7] per chapter, as crunch-chapters.js has it
  crunch: {
    biology: { b1: [300, 200, 150, 100, 60, 40, 20, 10], b2: [300, 250, 200, 150, 100, 50, 20, 10] },
    maths: { m1: [200, 100, 80, 60, 40, 20, 10, 0] },
  },
  ...over,
});

test("weekly minutes count days, each study period and the commute", () => {
  const p = shape(answers());
  assert.equal(p.deepMinutes, 270 + 40 + 80);
  assert.equal(p.shortMinutes, 20 * 2 * 5);
  assert.equal(p.daysUsed, 3);
  assert.equal(p.blocks, 2 + 2 + 3 + 1 + 2); // 60/45, 90/45, 120/45 rounded up, then a 40m and an 80m double period
});

test("time follows the climb from the current grade to the goal; a subject with no Crunch gets the average", () => {
  const p = shape(answers());
  const by = Object.fromEntries(p.bySubject.map((s) => [s.id, s]));
  assert.equal(by.biology.goalMinutes, (150 - 40) + (200 - 50)); // H5 now, H2 goal
  assert.equal(by.biology.allMinutes, 600);
  assert.equal(by.maths.goalMinutes, 6); // already at the H3 goal: a tenth of its 60 minutes as review
  assert.equal(by.irish.goalMinutes, null);
  assert.deepEqual(p.bySubject.map((s) => s.id), ["biology", "irish", "maths"]); // irish = (260 + 6) / 2
  assert.ok(p.rules.some((r) => r.tag === "Your goals" && r.text.startsWith("Biology")));
});

test("a higher goal needs more of the course, so more time", () => {
  const share = (goal) => shape(answers({ goal: { biology: goal, maths: 3, irish: 3 } })).bySubject.find((s) => s.id === "biology").minutes;
  assert.ok(share(1) > share(4));
});

test("skipped chapters shrink a subject's time; skipping all of it leaves it out", () => {
  const full = shape(answers()).bySubject.find((s) => s.id === "biology").minutes;
  const half = shape(answers({ skipped: { biology: ["b2"] } }));
  const bio = half.bySubject.find((s) => s.id === "biology");
  assert.equal(bio.goalMinutes, 110);
  assert.ok(bio.minutes < full);
  assert.ok(half.rules.some((r) => r.text === "Left out: 1 chapter of Biology."));
  const out = shape(answers({ skipped: { biology: ["b1", "b2"], irish: ["*"] } }));
  assert.deepEqual(out.bySubject.map((s) => s.id), ["maths"]);
  assert.ok(out.rules.some((r) => r.text === "Left out: all of Biology and all of Irish."));
});

test("Not sure counts as the national median grade, or H5 when there are no figures", () => {
  assert.equal(medianGrade({ id: "biology", title: "Biology", level: "higher" }), 4); // 13.1 + 16 + 14.6 + 14.2 > 50
  assert.equal(medianGrade({ id: "maths", title: "Maths", level: "higher" }) > 0, true); // looked up as Mathematics
  assert.equal(medianGrade({ id: "x", title: "Nothing", level: "higher" }), 5);
  const unsure = shape(answers({ now: { biology: 0 }, typical: { biology: 4 } }));
  assert.equal(unsure.bySubject.find((s) => s.id === "biology").goalMinutes, (150 - 60) + (200 - 100));
});

test("with no Crunch data at all, subjects share evenly", () => {
  const p = shape(answers({ crunch: null }));
  assert.equal(new Set(p.bySubject.map((s) => s.minutes)).size, 1);
});

test("time bunched into two days is flagged; no long time at all is flagged", () => {
  const bunched = shape(answers({ days: { sat: 180, sun: 180 }, studyPeriods: { has: false, slots: [] } }));
  assert.equal(bunched.warnings.length, 1);
  const none = shape(answers({ days: {}, studyPeriods: { has: false, slots: [] } }));
  assert.equal(none.deepMinutes, 0);
  assert.match(none.warnings[0].text, /No long sessions/);
});

test("rules follow the answers", () => {
  const tags = (a) => shape(answers(a)).rules.map((r) => r.tag);
  assert.ok(tags({}).includes("Exam practice"));
  assert.ok(!tags({ studyPeriods: { has: false, slots: [] } }).includes("Exam practice"));
  assert.ok(!tags({ short: [] }).includes("Recall"));
  assert.ok(!tags({ bestTime: "any" }).includes("Habit"));
});

test("Bear's tips react to answers and never use em dashes", () => {
  assert.match(tipFor("days", answers({ days: { sat: 180 } })).text, /Two long days/);
  assert.match(tipFor("goal", answers()).text, /^Biology: that's a big climb/);
  assert.match(tipFor("periods", answers({ studyPeriods: { has: true, slots: [{ day: "mon", start: "", minutes: 40 }] } })).text, /exam conditions/);
  for (const id of ["now", "goal", "days", "time", "periods", "short", "scope", "done"]) {
    assert.ok(!tipFor(id, answers()).text.includes("—"), id);
  }
});

test("weeks to June follow the school year", () => {
  const today = new Date(2026, 11, 9);
  assert.equal(weeksToJune("6th", today), 25); // 2 June 2027
  assert.equal(weeksToJune("5th", today), 77);
  assert.equal(weeksToJune("6th", new Date(2027, 7, 30)), 39); // a new school year: June 2028
  assert.equal(weeksToJune("6th", new Date(2027, 5, 20)), 0); // exams over
});

test("too few weeks to June is flagged with the weekly time that would get there", () => {
  // the climb: biology 260 + maths 6 = 266 min; 390 min a week
  const ok = shape(answers({ weeksLeft: 25 }));
  assert.equal(ok.weeksNeeded, 1);
  assert.ok(ok.rules.some((r) => r.tag === "June"));
  assert.ok(!ok.warnings.length);
  const tight = shape(answers({ weeksLeft: 25, days: { mon: 30 }, studyPeriods: { has: false, slots: [] }, crunch: {
    biology: { b1: [3000, 2000, 1500, 1000, 600, 400, 200, 100], b2: [3000, 2500, 2000, 1500, 1000, 500, 200, 100] } } }));
  const w = tight.warnings.find((x) => x.tight);
  assert.equal(tight.weeksNeeded, 87); // (1500 - 400) + (2000 - 500) = 2600 min at 30 a week
  assert.match(w.text, /about 43h 20m of learning \(not counting Maths and Irish yet\)/);
  assert.match(w.text, /that's 87 weeks, and there are 25 to June\. About 1h 45m a week would get there\./);
});

test("times read as hours and minutes, never decimals", () => {
  assert.equal(hours(550), "9h 10m");
  assert.equal(hours(390), "6h 30m");
  assert.equal(hours(240), "4h");
  assert.equal(hours(45), "45m");
  assert.equal(hours(0), "0m");
});

test("CAO points: best six, with the Higher Maths bonus from H6 up", () => {
  const subs = ["a", "b", "c", "d", "e", "f", "g"].map((id) => ({ id, level: "higher" }));
  assert.equal(pointsOf(subs, { a: 1, b: 1, c: 1, d: 1, e: 1, f: 1, g: 8 }), 600);
  assert.equal(pointsOf(subs, { a: 3, b: 3, c: 3, d: 3, e: 3, f: 3, g: 1 }), 100 + 5 * 77);
  assert.equal(pointsOf([{ id: "maths", level: "higher" }], { maths: 6 }), 46 + 25);
  assert.equal(pointsOf([{ id: "maths", level: "higher" }], { maths: 7 }), 37);
  assert.equal(pointsOf([{ id: "maths", level: "ordinary" }], { maths: 1 }), 56);
});

// Every combination of goals at or above where they are now, cheapest first, as a check on the solver.
const STATS = context.BB_GRADE_STATS.subjects;
const share = (s, g) => Math.max(0.1, STATS[s.stat][s.level === "ordinary" ? "O" : "H"].p.slice(0, g).reduce((x, y) => x + y, 0));
const effort = (subs, now, goal) => subs.reduce((t, s) => t + Math.log(share(s, now[s.id]) / share(s, goal[s.id])), 0);
function cheapest(subs, now, target) {
  let best = Infinity;
  const goal = {};
  (function walk(i) {
    if (i === subs.length) {
      if (pointsOf(subs, goal) >= target) best = Math.min(best, effort(subs, now, goal));
      return;
    }
    for (let g = 1; g <= now[subs[i].id]; g++) { goal[subs[i].id] = g; walk(i + 1); }
  })(0);
  return best;
}

test("a points target gets the least-effort goals, judged by how many students reach each grade", () => {
  const subs = [
    { id: "english", title: "English", level: "higher" }, { id: "irish", title: "Irish", level: "ordinary" },
    { id: "maths", title: "Mathematics", level: "higher" }, { id: "biology", title: "Biology", level: "higher" },
    { id: "art", title: "Art", level: "higher" }, { id: "history", title: "History", level: "higher" },
    { id: "business", title: "Business", level: "higher" },
  ].map((s) => ({ ...s, stat: s.title }));
  const now = { english: 5, irish: 4, maths: 6, biology: 5, art: 5, history: 6, business: 5 };
  for (const target of [300, 380, 450, 520]) {
    const r = goalsForPoints(subs, now, target);
    assert.ok(r.reached, `${target} is reachable`);
    assert.ok(r.points >= target, `${target}: got ${r.points}`);
    assert.ok(subs.every((s) => r.goal[s.id] >= 1 && r.goal[s.id] <= now[s.id]), "never below where they are");
    assert.ok(r.counted.length <= 6);
    assert.ok(Math.abs(effort(subs, now, r.goal) - cheapest(subs, now, target)) < 1e-9, `${target} is the cheapest route`);
  }
  // A low target: nothing moves, and the six that count are the real best six, Maths and its bonus included.
  const low = goalsForPoints(subs, { english: 3, irish: 3, maths: 3, biology: 3, art: 3, history: 3, business: 3 }, 300);
  assert.equal(low.counted.length, 6);
  assert.ok(low.counted.includes("maths"));
  assert.ok(!low.counted.includes("irish"), "an O3 is the weakest");
  // Already there: nothing has to move.
  const easy = goalsForPoints(subs, now, 200);
  assert.deepEqual({ ...easy.goal }, now);
});

test("a points target out of reach aims every subject at a 1 and says so", () => {
  const subs = [{ id: "irish", title: "Irish", level: "ordinary" }, { id: "biology", title: "Biology", level: "higher" }];
  const r = goalsForPoints(subs, { irish: 4, biology: 5 }, 400);
  assert.equal(r.reached, false);
  assert.deepEqual({ ...r.goal }, { irish: 1, biology: 1 });
  assert.equal(r.points, 156);
  assert.match(tipFor("goal", { ...answers(), goalMode: "points", pointsPlan: r }).text, /top out at 156 points/);
});

test("study periods are asked as a count and a length, then spread across the school week", () => {
  assert.deepEqual([...spreadPeriods(3, 40).map((p) => p.day)], ["mon", "tue", "thu"]);
  assert.deepEqual([...spreadPeriods(5, 40).map((p) => p.day)], ["mon", "tue", "wed", "thu", "fri"]);
  assert.equal(spreadPeriods(7, 80).length, 7);
  assert.ok(spreadPeriods(7, 80).every((p) => p.minutes === 80 && p.start === ""));
  assert.equal(shape(answers({ days: {}, studyPeriods: { has: true, slots: spreadPeriods(4, 35) } })).deepMinutes, 140);
});
