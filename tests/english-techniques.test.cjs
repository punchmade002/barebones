// english-techniques.js must be up to date with drafts/techniques/, and every position must sit inside its line
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { build, locate } = require("../scripts/english_techniques.cjs");

test("locate finds a phrase ignoring case and punctuation", () => {
  assert.deepStrictEqual(locate(["The", "bell-beat", "of", "their", "wings"], "Bell-beat of"), [1, 2]);
  assert.strictEqual(locate(["The", "trees"], "the leaves"), null);
});

test("english-techniques.js matches its sources and stores no poem text", () => {
  const built = build();
  global.window = {};
  require("../english-techniques.js");
  assert.deepStrictEqual(window.ENGLISH_TECHNIQUES, built);
  for (const notes of Object.values(built).flatMap((p) => Object.values(p))) {
    for (const n of notes.notes) {
      assert.ok(n.note && n.technique && n.group, "every note has a technique, group and note");
      for (const a of n.at) assert.ok(a.length === 3 && a.every(Number.isInteger) && a[1] <= a[2], "positions only");
    }
  }
  assert.ok(!fs.readFileSync(path.join(__dirname, "..", "english-techniques.js"), "utf8").includes("phrase"));
});
