// english-techniques.js must be up to date with drafts/techniques/, and every position must sit inside its line
const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { build, locate } = require("../scripts/english_techniques.cjs");

test("locate finds a phrase ignoring case and punctuation", () => {
  assert.deepStrictEqual(locate("The bell-beat of their wings", "Bell-beat of"), [1, 3], "a hyphenated word is two words");
  assert.deepStrictEqual(locate("I felt a Funeral, in my Brain – and", "Brain and"), [6, 7], "a dash is not a word");
  assert.strictEqual(locate("The trees", "the leaves"), null);
});

test("old chunk-counted positions convert to word counts", () => {
  const { chunksToWords } = require("../scripts/english_techniques.cjs");
  assert.deepStrictEqual(chunksToWords("I felt a Funeral, in my Brain – and", [1, 4, 6]), [1, 4, 6]);
  assert.deepStrictEqual(chunksToWords("Brain – and Mourners", [1, 2, 3]), [1, 1, 2], "words after a lone dash move back one");
  assert.deepStrictEqual(chunksToWords("The bell-beat of their wings", [1, 1, 2]), [1, 1, 3], "a hyphenated chunk is two words");
  assert.deepStrictEqual(chunksToWords("Brain – and", [1, 1, 1]), [1, 0, 0], "a highlight on a lone dash moves to the word before it");
  assert.throws(() => chunksToWords("– and", [1, 0, 0]), /no words/);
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
  // Only our own notes and numbers go out: no field that could carry the poem's words
  for (const p of Object.values(built).flatMap((x) => Object.values(x))) {
    for (const n of p.notes) assert.deepStrictEqual(Object.keys(n).sort(), ["at", "group", "note", "technique"]);
  }
});

test("--resolve checks lines against fingerprints, refuses quoting, and keeps only positions", () => {
  const { resolve, fingerprint, LINES } = require("../scripts/english_techniques.cjs");
  const os = require("node:os");
  const poet = "zz-test-poet", poem = "A Test Poem";
  const lines = ["The grey heron waits beside the weir", "and the water talks to itself all night"];
  LINES[poet] = { [poem]: { lines: lines.map((l) => fingerprint(poet, poem, l)) } };
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "techniques-"));
  const out = path.join(__dirname, "..", "drafts", "techniques", poet);
  const work = (over) => { const f = path.join(dir, "w.json"); fs.writeFileSync(f, JSON.stringify({ poet, poem, lines: { 1: lines[0], 2: lines[1] }, whole: [],
    notes: [{ technique: "Personification", group: "figurative", at: [[2, "water talks"]], note: "The river is given a voice, so the night feels alive." }], ...over })); return f; };
  try {
    assert.throws(() => resolve(work({ lines: { 1: lines[0], 2: "and the water walks to itself all night" } })), /don't match the official text: 2/);
    assert.throws(() => resolve(work({ notes: [{ technique: "Imagery", group: "imagery", at: [[1, "grey heron"]], note: "The grey heron waits beside it." }] })), /quotes the poem/);
    const f = work();
    resolve(f);
    assert.ok(!fs.existsSync(f), "working file deleted");
    const src = fs.readFileSync(path.join(out, "a-test-poem.json"), "utf8");
    assert.deepStrictEqual(JSON.parse(src).notes[0].at, [[2, 2, 3]]);
    assert.ok(!src.includes("heron") && !src.includes("talks"), "no poem text kept");
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
    fs.rmSync(dir, { recursive: true, force: true });
    delete LINES[poet];
  }
});
