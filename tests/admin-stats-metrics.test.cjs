const test = require("node:test");
const assert = require("node:assert/strict");
const { compute } = require("../admin-stats/metrics.js");

// Noon on 2026-12-07 local time; days counted back from there.
const NOW = new Date(2026, 11, 7, 12).getTime();
const ago = (n) => {
  const d = new Date(NOW - n * 86400000);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const iso = (n, hour = 18) => { const d = new Date(NOW - n * 86400000); d.setHours(hour); return d.toISOString(); };

const raw = {
  users: [["a", "ann", iso(20)], ["b", "bob", iso(20)], ["c", "cat", iso(3)]],
  usage: [
    ["a", ago(20), "biology", "learn", 900], // activated on day 0
    ["a", ago(12), "biology", "test-session", 300],
    ["a", ago(1), "maths", "learn", 600],
    ["b", ago(20), "biology", "learn", 120], // not activated, never returns
  ],
  sessions: [["a", iso(1), 600, "mobile", ["learn"]], ["a", iso(12), 300, "desktop", ["test-session"]]],
  plans: [["a", "scholar", "active"], ["b", "scholar", "canceled"]],
};

test("counts actives, time, visits and payers in the range", () => {
  const m = compute(raw, 30, NOW);
  assert.equal(m.totals.users, 3);
  assert.equal(m.totals.active, 2);
  assert.equal(m.totals.secs, 1920);
  assert.equal(m.totals.visits, 2);
  assert.equal(m.totals.visitMedian, 450);
  assert.equal(m.totals.payers, 1);
  assert.equal(m.subjects[0].key, "biology");
  assert.equal(m.devices.get("mobile"), 1);
});

test("activation and retention follow each account from its sign-up day", () => {
  const m = compute(raw, 30, NOW);
  assert.equal(m.totals.activated, 1); // ann only; cat hasn't studied
  assert.equal(m.totals.signups, 3);
  const week1 = m.retention.find((r) => r.n === 7);
  assert.equal(week1.base, 2); // cat is too new to count
  assert.equal(week1.rate, 0.5);
});

test("a 7 day range compares with the 7 days before it", () => {
  const m = compute(raw, 7, NOW);
  assert.equal(m.totals.active, 1);
  assert.equal(m.totals.prevActive, 1); // ann on day 12
  assert.equal(m.daily.length, 7);
  assert.equal(m.lifecycle.new.length, 1);
});
