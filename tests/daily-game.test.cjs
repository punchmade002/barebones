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
const q = (text) => G.BANK.find((x) => x.q === text);

test("plurals, case, accents and articles match for free", () => {
  assert.equal(G.score(q("Name a noble gas."), "  ARGON ").pts, 50);
  assert.equal(G.score(q("Name a part of a flower."), "Petals").pts, 25);
  assert.equal(G.score(q("Name a signatory of the 1916 Proclamation."), "Eamonn Ceannt").pts, 75);
  assert.equal(G.score(q("Name a play by Shakespeare."), "tempest").pts, 50);
  assert.equal(G.score(q("Name a type of electromagnetic radiation."), "x ray").pts, 25);
});

test("aliases score as their answer", () => {
  assert.equal(G.score(q("Name a bone in the human body."), "kneecap").tier, 3);
});

test("typos cost 10, wrong answers and number near-misses score 0", () => {
  const r = G.score(q("Name a halogen."), "astatin");
  assert.deepEqual([r.tier, r.typo, r.pts], [4, true, 90]);
  assert.equal(G.score(q("Name a noble gas."), "oxygen").pts, 0);
  assert.equal(G.score(q("Name a prime number between 50 and 100."), "57").pts, 0);
  assert.equal(G.score(q("Name a prime number between 50 and 100."), "54").pts, 0);
  assert.equal(G.score(q("Name a noble gas."), "").pts, 0);
});

test("every day gets five different questions and days don't overlap", () => {
  const d1 = G.questionsFor(new Date(2026, 11, 4));
  const d2 = G.questionsFor(new Date(2026, 11, 5));
  assert.equal(new Set(d1).size, G.PER_DAY);
  assert.equal(d1.filter((i) => d2.includes(i)).length, 0);
  assert.equal(G.dayNumber(new Date(2026, 11, 4)), 1);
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
