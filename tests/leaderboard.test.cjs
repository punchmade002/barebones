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
    const width = a.px[0].length;
    assert.ok(a.px.every((row) => row.length === width), `${a.id}: rows differ in length`);
    for (const ch of a.px.join("")) assert.ok(ch === "." || ch === "a" || a.col[ch], `${a.id}: no colour for "${ch}"`);
    assert.ok(a.x >= 0 && a.y >= 0 && a.x + width <= 40 && a.y + a.px.length <= 40, `${a.id}: outside the frame`);
    assert.match(a.id, /^[a-z-]{1,20}$/, "set_bear() in supabase/leaderboard.sql only accepts ids like this");
  }
});

test("accessory ids are unique and unlock in rising order of points", () => {
  const list = accessories();
  assert.equal(new Set(list.map((a) => a.id)).size, list.length);
  list.slice(1).forEach((a, i) => assert.ok(a.at > list[i].at, `${a.id} unlocks before ${list[i].id}`));
});
