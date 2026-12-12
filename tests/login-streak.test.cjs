// Login streak (login-streak.js).
//     node --test tests/login-streak.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = {};
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "login-streak.js"), "utf8"), context);
const { markDay, merge, current } = context.BarebonesStreak;
const plain = (v) => JSON.parse(JSON.stringify(v));

test("days in a row extend the streak, the same day twice doesn't, a gap restarts it", () => {
  const user = {};
  assert.equal(markDay(user, "2026-03-28"), true);
  assert.equal(markDay(user, "2026-03-29"), true); // across the March clock change
  assert.equal(markDay(user, "2026-03-29"), false);
  assert.equal(markDay(user, "2026-03-30"), true);
  assert.deepEqual(plain(user.loginStreak), { last: "2026-03-30", count: 3, best: 3 });
  markDay(user, "2026-04-02");
  assert.deepEqual(plain(user.loginStreak), { last: "2026-04-02", count: 1, best: 3 });
});

test("month and year ends count as consecutive", () => {
  const user = { loginStreak: { last: "2026-12-31", count: 4, best: 4 } };
  markDay(user, "2027-01-01");
  assert.equal(user.loginStreak.count, 5);
});

test("merging devices joins touching runs and keeps the newest otherwise", () => {
  const laptop = { last: "2026-12-09", count: 7, best: 7 };
  const phone = { last: "2026-12-10", count: 1, best: 1 };
  assert.deepEqual(plain(merge(laptop, phone)), { last: "2026-12-10", count: 8, best: 8 });
  assert.deepEqual(plain(merge(phone, laptop)), { last: "2026-12-10", count: 8, best: 8 });
  assert.deepEqual(plain(merge(laptop, laptop)), laptop);
  const stale = { last: "2026-11-01", count: 20, best: 20 };
  assert.deepEqual(plain(merge(stale, phone)), { last: "2026-12-10", count: 1, best: 20 });
  assert.equal(merge(undefined, phone), phone);
});

test("a streak that ended before yesterday reads as 0", () => {
  const s = { last: "2026-12-08", count: 5, best: 5 };
  assert.equal(current(s, "2026-12-09"), 5);
  assert.equal(current(s, "2026-12-10"), 0);
  assert.equal(current(undefined, "2026-12-10"), 0);
});
