const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const context = {};
context.window = context;
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, "..", "daily-game.js"), "utf8"), context);
const G = context.DAILY_GAME;
const q = (text) => {
  const found = G.BANK.find((x) => x.q === text);
  assert.ok(found, `no question "${text}"`);
  return found;
};

test("plurals, case, accents and articles match for free", () => {
  assert.equal(G.score(q("Name a noble gas."), "  ARGON ").pts, 60);
  assert.equal(G.score(q("Name a signatory of the 1916 Proclamation."), "Eamonn Ceannt").pts, 80);
  assert.equal(G.score(q("Name a play by Shakespeare."), "tempest").pts, 60);
  assert.equal(G.score(q("Name a region of the electromagnetic spectrum."), "x ray").pts, 40);
  assert.equal(G.score(q("Name a day of the week in Irish."), "de ceadaoin").pts, 80);
});

test("aliases score as their answer", () => {
  assert.equal(G.score(q("Name a bone in the human arm, hand, leg or foot."), "kneecap").tier, 2);
  assert.equal(G.score(q("Name a country in the EU."), "Holland").tier, 2);
});

test("typos cost 10; wrong answers, number and numeral near-misses score 0", () => {
  const r = G.score(q("Name a halogen."), "astatin");
  assert.deepEqual([r.tier, r.typo, r.pts], [4, true, 90]);
  assert.equal(G.score(q("Name a noble gas."), "oxygen").pts, 0);
  assert.equal(G.score(q("Name a prime number under 100."), "57").pts, 0);
  assert.equal(G.score(q("Name a prime number under 100."), "54").pts, 0);
  assert.equal(G.score(q("Name a Tudor monarch of England."), "Henry VI").pts, 0);
  assert.equal(G.score(q("Name a noble gas."), "").pts, 0);
});

test("every day gets five different questions and days don't overlap", () => {
  const d1 = G.questionsFor(new Date(2026, 11, 4));
  const d2 = G.questionsFor(new Date(2026, 11, 5));
  assert.equal(new Set(d1).size, G.PER_DAY);
  assert.equal(d1.filter((i) => d2.includes(i)).length, 0);
  assert.equal(G.dayNumber(new Date(2026, 11, 4)), 1);
});

test("replay rounds give five fresh questions, then recycle once the bank runs out", () => {
  const seen = G.questionsFor(new Date(2026, 11, 4));
  const r = G.randomRound(seen);
  assert.equal(new Set(r).size, G.PER_DAY);
  assert.equal(r.filter((i) => seen.includes(i)).length, 0);
  const all = G.BANK.map((_, i) => i);
  assert.equal(G.randomRound(all).length, G.PER_DAY);
});

test("every question has a closed, complete-looking answer set", () => {
  assert.ok(G.BANK.length >= 50, `only ${G.BANK.length} questions`);
  for (const item of G.BANK) {
    for (const ans of item.a) assert.ok([1, 2, 3, 4].includes(ans[1]), `${item.q}: bad tier on ${ans[0]}`);
    assert.ok(item.a.length >= 5, `${item.q} has ${item.a.length} answers`);
  }
  // Spot-check sets that have a known size.
  const sizes = {
    "Name a county on the island of Ireland.": 32, "Name a country in the EU.": 27, "Name the capital city of an EU country.": 27,
    "Name a prime number under 100.": 25, "Name one of the 20 amino acids that make up human proteins.": 20, "Name someone who has been Taoiseach.": 15,
    "Name a planet in our solar system.": 8, "Name one of the seven SI base units.": 7, "Name a signatory of the 1916 Proclamation.": 7,
    "Name one of the 14 allergens food businesses must declare.": 14, "Name one of the 13 vitamins.": 13, "Name a factor of 360.": 24,
    "Name someone who has been President of the United States.": 45, "Name a county in Leinster.": 12, "Name a county in Ulster.": 9,
  };
  for (const [text, n] of Object.entries(sizes)) assert.equal(q(text).a.length, n, text);
});

test("no two answers in a question share a match key", () => {
  for (const item of G.BANK) {
    const seen = new Map();
    item.a.forEach((ans, i) => [ans[0], ...(ans[2] || [])].forEach((f) => {
      const k = G.key(f);
      assert.ok(!seen.has(k) || seen.get(k) === i, `${item.q}: "${f}" clashes`);
      seen.set(k, i);
    }));
  }
});
