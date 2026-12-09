const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = { console };
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "planner.js"), "utf8"), context);
const { shape, tipFor, hours } = context.BarebonesPlanner;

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
  studyPeriods: { has: true, perWeek: 2 },
  short: ["commute", "lunch"],
  commuteMinutes: 20,
  skipped: {},
  ...over,
});

test("weekly minutes count days, study periods and the commute", () => {
  const p = shape(answers());
  assert.equal(p.deepMinutes, 270 + 2 * 40);
  assert.equal(p.shortMinutes, 20 * 2 * 5);
  assert.equal(p.daysUsed, 3);
  assert.equal(p.blocks, 2 + 2 + 3 + 2); // 60/45, 90/45, 120/45 rounded up, plus 2 periods
});

test("the biggest climb gets the most time; an unknown grade still gets a share", () => {
  const p = shape(answers());
  assert.deepEqual(p.bySubject.map((s) => s.id), ["biology", "irish", "maths"]);
  assert.equal(p.bySubject[0].gap, 3);
  assert.equal(p.bySubject.find((s) => s.id === "irish").gap, 1);
  assert.ok(p.rules.some((r) => r.tag === "Your goals" && r.text.startsWith("Biology")));
});

test("skipped chapters shrink a subject's time; skipping all of it leaves it out", () => {
  const full = shape(answers()).bySubject.find((s) => s.id === "biology").minutes;
  const half = shape(answers({ skipped: { biology: ["b2"] } }));
  assert.ok(half.bySubject.find((s) => s.id === "biology").minutes < full);
  assert.ok(half.rules.some((r) => r.text === "Left out: 1 chapter of Biology."));
  const out = shape(answers({ skipped: { biology: ["b1", "b2"], irish: ["*"] } }));
  assert.deepEqual(out.bySubject.map((s) => s.id), ["maths"]);
  assert.ok(out.rules.some((r) => r.text === "Left out: all of Biology and all of Irish."));
});

test("time bunched into two days is flagged; no long time at all is flagged", () => {
  const bunched = shape(answers({ days: { sat: 180, sun: 180 }, studyPeriods: { has: false, perWeek: 0 } }));
  assert.equal(bunched.warnings.length, 1);
  const none = shape(answers({ days: {}, studyPeriods: { has: false, perWeek: 0 } }));
  assert.equal(none.deepMinutes, 0);
  assert.match(none.warnings[0].text, /No long sessions/);
});

test("rules follow the answers", () => {
  const tags = (a) => shape(answers(a)).rules.map((r) => r.tag);
  assert.ok(tags({}).includes("Exam practice"));
  assert.ok(!tags({ studyPeriods: { has: false, perWeek: 0 } }).includes("Exam practice"));
  assert.ok(!tags({ short: [] }).includes("Recall"));
  assert.ok(!tags({ bestTime: "any" }).includes("Habit"));
});

test("Bear's tips react to answers and never use em dashes", () => {
  assert.match(tipFor("days", answers({ days: { sat: 180 } })).text, /Two long days/);
  assert.match(tipFor("goal", answers()).text, /^Biology: that's a big climb/);
  for (const id of ["now", "goal", "days", "time", "periods", "short", "scope", "done"]) {
    assert.ok(!tipFor(id, answers()).text.includes("—"), id);
  }
});

test("times read as hours and minutes, never decimals", () => {
  assert.equal(hours(550), "9h 10m");
  assert.equal(hours(390), "6h 30m");
  assert.equal(hours(240), "4h");
  assert.equal(hours(45), "45m");
  assert.equal(hours(0), "0m");
});
