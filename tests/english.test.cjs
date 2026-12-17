const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const context = { escapeHtml: (s) => s, crypto: globalThis.crypto, TextEncoder };
context.window = context;
vm.createContext(context);
for (const file of ["english-course.js", "english-quotes.js", "english-poems.js", "english-bank.js", "english-moments.js", "english.js"]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context);
}
const { ENGLISH_COURSE: course, ENGLISH_BANK: bank, ENGLISH_QUOTES: quotes, ENGLISH_POEMS: poems, ENGLISH_MOMENTS: moments, English } = context;

test("quote checker forgives case, punctuation and one-letter slips, not missing or extra words", () => {
  const target = "Things fall apart; the centre cannot hold;";
  assert.equal(English.checkQuote(target, "things fall apart the centre cannot hold").correct, true);
  assert.equal(English.checkQuote(target, "Things fall apart; the center cannot hold").correct, true, "US spelling is a near miss");
  const missed = English.checkQuote(target, "Things fall apart the centre cant hold");
  assert.equal(missed.correct, false);
  assert.deepEqual(Array.from(missed.words.filter((w) => w.status === "missed").map((w) => w.word)), ["cannot"]);
  assert.deepEqual(Array.from(missed.extra), ["cant"]);
  assert.equal(English.checkQuote(target, "Things fall apart; the centre cannot hold, man").correct, false);
  assert.equal(English.checkQuote("Busy old fool, unruly sun,", "Busy old fool, unruly sunne").correct, true);
  assert.equal(English.checkQuote(target, "").correct, false);
});

test("every 2027 Higher Level single text and poet is on the course and in the bank's keys", () => {
  const higher = Array.from(course.singleTexts.filter((t) => t.levels.includes("higher")).map((t) => t.id));
  assert.deepEqual(higher.sort(), ["dracula", "girl-on-an-altar", "hamnet", "othello", "the-great-gatsby"]);
  const hlPoets = Array.from(course.poets.filter((p) => p.higher.length).map((p) => p.id));
  assert.deepEqual(hlPoets.sort(), ["bishop", "dickinson", "donne", "kavanagh", "mahon", "meehan", "rich", "yeats"]);
  for (const id of hlPoets) assert.ok(bank.poetry.some((q) => q.poet === id), `${id} has past questions`);
  for (const id of ["othello", "the-great-gatsby"]) assert.ok(bank.single.some((q) => q.text === id), `${id} has past questions`);
  assert.equal(course.poets.reduce((n, p) => n + p.ordinary.length, 0), 36, "36 Ordinary Level poems");
});

test("bank covers every HL paper 2001-2026", () => {
  const years = new Set(bank.poetry.map((q) => q.year));
  for (let y = 2001; y <= 2026; y++) assert.ok(years.has(y), `${y} poetry`);
  for (const q of [...bank.single, ...bank.comparative]) assert.ok(q.parts.every((p) => p.length > 20), `${q.year} has question text`);
  assert.ok(!bank.single.some((q) => /Page \d+ of|Leaving Certificate Examination \d/.test(q.parts.join(" "))), "no page furniture");
});

test("starter quotes point at a real source and poem, with unique ids", () => {
  const ids = new Set(quotes.map((q) => q.id));
  assert.equal(ids.size, quotes.length);
  for (const q of quotes) {
    const poet = course.poets.find((p) => p.id === q.source);
    assert.ok(poet || [...course.singleTexts, ...course.comparativeTexts].some((t) => t.id === q.source), `${q.source} is on the course`);
    if (poet) assert.ok([...poet.higher, ...poet.ordinary].includes(q.work), `${q.work} is a prescribed ${poet.name} poem`);
    assert.ok(q.cue && q.text, `${q.id} has a cue and text`);
  }
});

test("poem texts are prescribed poems, and poem quotes appear in them letter for letter", () => {
  // Only apostrophe style and line breaks (" / " in a quote) may differ
  const norm = (t) => t.replace(/[‘’]/g, "'").replace(/\s*\n\s*(\n\s*)?/g, " / ");
  for (const [id, set] of Object.entries(poems)) {
    const poet = course.poets.find((p) => p.id === id);
    for (const [title, poem] of Object.entries(set)) {
      assert.ok([...poet.higher, ...poet.ordinary].includes(title), `${title} is a prescribed ${poet.name} poem`);
      assert.ok(poem.source && poem.text.split("\n").length >= 14, `${title} has a source and full text`);
    }
  }
  const poemQuotes = quotes.filter((q) => poems[q.source]);
  assert.ok(poemQuotes.length >= 20);
  for (const q of poemQuotes) {
    const poem = poems[q.source][q.work];
    assert.ok(poem, `${q.work} has its text, so its quote can be checked`);
    assert.ok(norm(poem.text).includes(norm(q.text)), `"${q.text}" is word for word in ${q.work}`);
  }
});

test("line fingerprints confirm a line word for word without the poem's text", async () => {
  const crypto = globalThis.crypto;
  const fp = async (s) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
  // A made-up poem; real fingerprints are built the same way from poet|poem|the line's words in lower case
  context.ENGLISH_LINES = { testpoet: { "Test Poem": { url: "https://example.org", site: "Example", lines: [
    await fp("testpoet|Test Poem|the grey sea's long slow breath"), null, await fp("testpoet|Test Poem|and o'er the harbour wall"),
  ] } } };
  const m = await English.matchLines("testpoet", "Test Poem", ["The grey sea’s long, slow breath —", "Hi", "and over the harbour wall", "And o'er the harbour wall;"]);
  assert.deepEqual(Array.from(m), [1, null, 0, 3], "case/punctuation ignored, short lines unchecked, a changed word fails");
  delete context.ENGLISH_LINES;
});

test("every comparative question in the bank shows its marks: 70, or 30 + 40", () => {
  for (const q of bank.comparative) for (const p of q.parts) {
    const m = (p.match(/\((\d{2})\)/g) || []).map((x) => Number(x.slice(1, 3)));
    const total = m.reduce((a, b) => a + b, 0);
    assert.ok(total === 70, `${q.year} ${q.mode}: marks ${m.join("+")} in "${p.slice(0, 60)}"`);
  }
});

test("Paper 1 bank: every year has 3+ texts whose Question A and B marks add up, and 6+ compositions", () => {
  const marks = (s) => (s.match(/\((\d{2})\)/g) || []).map((x) => Number(x.slice(1, 3))).reduce((a, b) => a + b, 0);
  assert.equal(bank.paper1.length, 26);
  for (const y of bank.paper1) {
    const full = y.year === 2021 || y.year === 2022 ? 40 : 50; // Section I was cut to 40 marks a question in 2021–22
    assert.ok(y.texts.length >= 3 && y.compositions.length >= 6, `${y.year} texts and compositions`);
    for (const t of y.texts) {
      assert.equal(marks(t.qa.join(" ")), full, `${y.year} Question A marks`);
      assert.equal(marks(t.qb), full, `${y.year} Question B marks`);
    }
    for (const c of y.compositions) {
      assert.match(c.type, /^[A-Z]/, `${y.year} composition type is capitalised`);
      assert.doesNotMatch(c.q, /Page \d+ of \d+|Acknowledg|examination material|https?:/i, `${y.year} composition has page furniture`);
    }
  }
});

test("key moments: every public-domain studied text has 10+, each with a reference, own-words summary and valid modes", () => {
  const ids = ["othello", "macbeth", "the-great-gatsby", "dracula", "wuthering-heights", "the-tenant-of-wildfell-hall", "the-mayor-of-casterbridge"];
  const known = new Set([...course.singleTexts, ...course.comparativeTexts].map((t) => t.id));
  for (const id of Object.keys(moments)) assert.ok(known.has(id), `${id} is a course text`);
  for (const id of ids) {
    assert.ok(moments[id]?.length >= 10, `${id} moments`);
    for (const m of moments[id]) {
      assert.match(m.work, /^(Chapter \d+|Act \d, Scene \d)$/, `${id} reference`);
      assert.ok(m.title && m.what.length > 40 && m.why.length > 40, `${id} ${m.title}`);
      assert.ok(m.modes.length && m.modes.every((x) => course.modes.higher.includes(x)), `${id} ${m.title} modes`);
    }
  }
});

test("a photo's OCR text is repaired line by line against the fingerprints, and page furniture dropped", async () => {
  const poet = "yeats", title = "The Wild Swans at Coole";
  const official = poems[poet][title].text.split("\n").filter((l) => l.trim());
  const norm = (l) => l.replace(/[’‘]/g, "'").split(/[^A-Za-z0-9']+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean).map((w) => w.toLowerCase());
  const hash = async (l) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${poet}|${title}|${norm(l).join(" ")}`)))]
    .slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
  // Pretend this public-domain poem is in copyright: fingerprints only, as english-lines.js stores them
  context.ENGLISH_LINES = { [poet]: { [title]: { lines: await Promise.all(official.map((l) => (norm(l).length < 3 ? null : hash(l)))) } } };
  const ocr = [
    "Yeats wrote this poem at Coole Park in 1916.",    // the anthology's introduction
    "W. B. YEATS", "The Wild Swans at Coole", "",
    "The trees are in their autumn beauty,", "The woodland paths are dry,",
    "Under the October twilight tbe water",            // h read as b
    "Mirrors astill sky;",                             // a space lost
    "Upon the brimming water among the stones    5",   // the book's line number
    "Are nine and fifty swans.", "",
    "The nineteenth Autumn has come upon me", "Since I first made my count;",
    "1 saw, before I had well finished,", "All suddenly mount",   // I read as 1
    "And scatter wheeling in great broken", "rings",   // wrapped by the book
    "Upon their clam orous wings.",                    // a space added
    "Thc first tirne on this shore,",                  // two slips: left for the student
    "42",
  ].join("\n");
  const r = await English.repairLines(poet, title, ocr);
  const lines = r.text.split("\n");
  assert.equal(lines[0], official[0], "introduction, title and poet's name dropped");
  assert.ok(lines.includes("Under the October twilight the water"));
  assert.ok(lines.includes("Mirrors a still sky;"));
  assert.ok(lines.includes("Upon the brimming water among the stones"));
  assert.ok(lines.includes("And scatter wheeling in great broken rings"));
  assert.ok(lines.includes("Upon their clamorous wings."));
  assert.ok(!lines.includes("42"), "page number dropped");
  assert.ok(lines.includes("I saw, before I had well finished,"));
  assert.equal(r.fixed, 6);
  assert.equal(r.total - r.exact, 1, "only the two-slip line is left to fix");
  delete context.ENGLISH_LINES;
});
