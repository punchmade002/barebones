const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// leaderboard.js is a browser script: run it against a bare window to read its accessory list.
function accessories() {
  const window = {};
  new Function("window", "document", fs.readFileSync(path.join(__dirname, "../leaderboard.js"), "utf8"))(window, {});
  return window.BarebonesLeaderboard.ACCESSORIES;
}

test("every accessory is a rectangular grid of known colours inside Bear's 40×40 frame", () => {
  for (const a of accessories()) {
    assert.ok(a.side, `${a.id}: no side-on drawing for climbing`);
    for (const [view, v] of [["front", a], ["side", { ...a, ...a.side, px: a.side?.px || a.px }]]) {
      const width = v.px[0].length;
      assert.ok(v.px.every((row) => row.length === width), `${a.id} ${view}: rows differ in length`);
      for (const ch of v.px.join("")) assert.ok(ch === "." || ch === "a" || a.col[ch], `${a.id} ${view}: no colour for "${ch}"`);
      assert.ok(v.x >= 0 && v.y >= 0 && v.x + width <= 40 && v.y + v.px.length <= 40, `${a.id} ${view}: outside the frame`);
    }
    assert.match(a.id, /^[a-z-]{1,20}$/, "set_bear() in supabase/leaderboard.sql only accepts ids like this");
  }
});

test("accessory ids are unique and unlock in rising order of points", () => {
  const list = accessories();
  assert.equal(new Set(list.map((a) => a.id)).size, list.length);
  list.slice(1).forEach((a, i) => assert.ok(a.at > list[i].at, `${a.id} unlocks before ${list[i].id}`));
});
