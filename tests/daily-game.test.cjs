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
const named = (item, input) => item.a[G.score(item, input).idx][0];
const q = (text) => {
  const found = G.BANK.find((x) => x.q === text);
  assert.ok(found, `no question "${text}"`);
  return found;
};

test("plurals, case, accents and articles match for free", () => {
  assert.equal(named(q("Name a noble gas."), "  ARGON "), "argon");
  assert.equal(named(q("Name a signatory of the 1916 Proclamation."), "Eamonn Ceannt"), "Éamonn Ceannt");
  assert.equal(named(q("Name a play by Shakespeare."), "tempest"), "The Tempest");
  assert.equal(named(q("Name a region of the electromagnetic spectrum."), "x ray"), "X-rays");
  assert.equal(named(q("Name a day of the week in Irish."), "de ceadaoin"), "Dé Céadaoin");
  assert.equal(G.score(q("Name a noble gas."), "argon").typo, false);
});

test("3 good (rare) and 2 alright (uncommon) answers reach the treehouse; less doesn't", () => {
  const [wrong, common, uncommon, rare, veryRare] = G.TIER_POINTS;
  assert.ok(common < 40 && rare > 80, "common answers climb less and rare ones more than before");
  assert.ok(G.climbTotal([rare, rare, rare, uncommon, uncommon]) >= G.TREEHOUSE_AT);
  assert.ok(G.climbTotal([rare, rare, rare, uncommon, common]) < G.TREEHOUSE_AT);
  assert.ok(G.climbTotal([rare, rare, rare, uncommon, wrong]) < G.TREEHOUSE_AT);
  assert.ok(G.climbTotal([uncommon, uncommon, uncommon, uncommon, uncommon]) < G.TREEHOUSE_AT);
  assert.ok(G.climbTotal([veryRare, veryRare, rare, uncommon, common]) >= G.TREEHOUSE_AT);
});

test("rarer answers score more (tiers come from book frequency, scripts/treehouse_rarity.py)", () => {
  const pts = (text, input) => G.score(q(text), input).pts;
  assert.ok(pts("Name a noble gas.", "oganesson") > pts("Name a noble gas.", "helium"));
  assert.ok(pts("Name a country where Spanish is an official language.", "Equatorial Guinea") > pts("Name a country where Spanish is an official language.", "Spain"));
  assert.ok(pts("Name a play by Shakespeare.", "Timon of Athens") > pts("Name a play by Shakespeare.", "Macbeth"));
  for (const item of G.BANK) {
    const tiers = new Set(item.a.map((a) => a[1]));
    assert.ok(tiers.size >= 2, `${item.q}: every answer scores the same`);
  }
});

test("a wrong answer slides him down a little, but never below the ground", () => {
  const [wrong, , uncommon, rare] = G.TIER_POINTS;
  assert.ok(wrong < 0 && -wrong <= uncommon / 2, "a small slide, not a fall");
  assert.equal(G.climbTotal([rare, wrong]), rare + wrong);
  assert.equal(G.climbTotal([wrong, wrong, uncommon]), uncommon, "wrong answers on the ground cost nothing later");
});

test("language answers keep their endings: elle and elles are different pronouns", () => {
  const fr = q("Name a French subject pronoun.");
  assert.equal(fr.a[G.score(fr, "elles").idx][0], "elles");
  assert.equal(fr.a[G.score(fr, "elle").idx][0], "elle");
  const es = q("Name a Spanish subject pronoun.");
  assert.equal(es.a[G.score(es, "ellas").idx][0], "ellas");
});

test("aliases score as their answer", () => {
  assert.equal(named(q("Name a bone in the human arm, hand, leg or foot."), "kneecap"), "patella");
  assert.equal(named(q("Name a country in the EU."), "Holland"), "Netherlands");
});

test("typos cost 10; wrong answers, number and numeral near-misses are wrong", () => {
  const r = G.score(q("Name a halogen."), "astatin");
  assert.deepEqual([r.typo, r.pts], [true, G.TIER_POINTS[r.tier] - 10]);
  const wrong = G.TIER_POINTS[0];
  assert.equal(G.score(q("Name a noble gas."), "oxygen").pts, wrong);
  assert.equal(G.score(q("Name a prime number under 100."), "57").pts, wrong);
  assert.equal(G.score(q("Name a prime number under 100."), "54").pts, wrong);
  assert.equal(G.score(q("Name a Tudor monarch of England."), "Henry VI").pts, wrong);
  assert.equal(G.score(q("Name a noble gas."), "").tier, 0);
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
      const k = G.keyFor(item, f);
      assert.ok(!seen.has(k) || seen.get(k) === i, `${item.q}: "${f}" clashes`);
      seen.set(k, i);
    }));
  }
});

test("picking subjects limits the daily and replay questions to them", () => {
  const picked = ["Geography", "History"];
  const day = G.questionsFor(new Date(2026, 11, 4), picked);
  assert.equal(new Set(day).size, G.PER_DAY);
  assert.ok(day.every((i) => picked.includes(G.BANK[i].s)));
  assert.notDeepEqual(G.questionsFor(new Date(2026, 11, 5), picked), day);
  for (let n = 0; n < 6; n++) {
    const r = G.randomRound(day, Math.random, picked);
    assert.equal(new Set(r).size, G.PER_DAY);
    assert.ok(r.every((i) => picked.includes(G.BANK[i].s)));
  }
  assert.equal(G.countFor(picked), G.BANK.filter((q) => picked.includes(q.s)).length);
  assert.equal(G.countFor(null), G.BANK.length);
  assert.ok(G.SUBJECTS.length >= 10);
});
