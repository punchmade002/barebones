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

test("typos score in full; wrong answers, number and numeral near-misses are wrong", () => {
  const r = G.score(q("Name a halogen."), "astatin");
  assert.deepEqual([r.typo, r.pts], [true, G.TIER_POINTS[r.tier]]);
  const wrong = G.TIER_POINTS[0];
  assert.equal(G.score(q("Name a noble gas."), "oxygen").pts, wrong);
  assert.equal(G.score(q("Name a prime number under 100."), "57").pts, wrong);
  assert.equal(G.score(q("Name a prime number under 100."), "54").pts, wrong);
  assert.equal(G.score(q("Name a Tudor monarch of England."), "Henry VI").pts, wrong);
  assert.equal(G.score(q("Name a noble gas."), "").tier, 0);
});

test("slips snap to the nearest answer; real things that are something else don't", () => {
  const gas = q("Name a noble gas.");
  for (const s of ["neeon", "noen", "nen", "krpyton", "argn"]) assert.notEqual(named(gas, s), undefined, s);
  assert.equal(named(q("Name one of the six trigonometric functions."), "tangnet"), "tangent");
  assert.equal(named(q("Name a Tudor monarch of England."), "henry the eigth"), "Henry VIII");
  // a different real answer is never a slip, however close
  assert.equal(G.match(q("Name a country in the EU."), "Australia"), null);
  assert.equal(G.match(q("Name a nitrogenous base found in DNA or RNA."), "tyrosine"), null);
  assert.equal(G.match(q("Name one of the six trigonometric functions."), "line"), null);
  assert.equal(G.match(q("Name an alkali metal (Group 1)."), "uranium"), null);
  assert.equal(G.match(q("Name a Tudor monarch of England."), "henry the fifth"), null);
});

test("words the question already says can be left off; names in the question can't", () => {
  const sys = q("Name one of the 11 organ systems of the human body.");
  assert.equal(named(sys, "renal"), "excretory system");
  assert.equal(named(sys, "hormonal"), "endocrine system");
  assert.equal(named(q("Name one of the 20 amino acids that make up human proteins."), "aspartic"), "aspartic acid");
  assert.equal(named(q("Name a hormone released by the pituitary gland."), "growth"), "growth hormone");
  assert.equal(G.match(q("Name a character in Macbeth."), "lady"), null);
  assert.equal(G.match(q("Name a member of the Bennet family in Pride and Prejudice."), "mr"), null);
});

test("each subject gets five different questions a day, and the next day moves on", () => {
  for (const subject of G.SUBJECTS) {
    // Days past the frozen SCHEDULE, so this tests the live rotation with today's bank.
    const d1 = G.questionsFor(new Date("2027-01-04T12:00:00Z"), subject);
    const d2 = G.questionsFor(new Date("2027-01-05T12:00:00Z"), subject);
    assert.equal(new Set(d1).size, G.PER_DAY, subject);
    assert.ok(d1.every((i) => G.BANK[i].s === subject), `${subject} got another subject's question`);
    assert.notDeepEqual(d1, d2, subject);
    const pool = G.BANK.filter((q) => q.s === subject).length;
    // No repeats between consecutive days while the subject has enough questions.
    assert.equal(d1.filter((i) => d2.includes(i)).length, Math.max(0, 2 * G.PER_DAY - pool), subject);
  }
});

test("days change over at midnight in Ireland, not at the player's midnight", () => {
  // 23:59:59 and 00:00:00 Irish time in winter (GMT) and summer (IST, UTC+1).
  assert.equal(G.dayKey(new Date("2026-12-07T23:59:59Z")), "2026-12-07");
  assert.equal(G.dayKey(new Date("2026-12-08T00:00:00Z")), "2026-12-08");
  assert.equal(G.dayKey(new Date("2027-06-01T22:59:59Z")), "2027-06-01");
  assert.equal(G.dayKey(new Date("2027-06-01T23:00:00Z")), "2027-06-02");
  assert.equal(G.msToNextDay(new Date("2026-12-07T23:59:00Z")), 60000);
  assert.equal(G.msToNextDay(new Date("2027-06-01T22:00:00Z")), 3600000);
  assert.equal(G.dayNumber(new Date("2026-12-04T12:00:00Z")), 1);
  const late = G.questionsFor(new Date("2026-12-08T23:59:00Z"), "Biology");
  const early = G.questionsFor(new Date("2026-12-09T00:01:00Z"), "Biology");
  assert.notDeepEqual(late, early, "a new game at midnight");
});

test("the next three days are frozen in the schedule and every scheduled game is playable", () => {
  for (const day of ["2026-12-08", "2026-12-09", "2026-12-10"]) {
    assert.ok(G.SCHEDULE[day], `${day} is not scheduled`);
    for (const subject of G.SUBJECTS) {
      const texts = G.SCHEDULE[day][subject];
      assert.equal(new Set(texts).size, G.PER_DAY, `${day} ${subject}`);
      const idx = G.questionsFor(new Date(day + "T12:00:00Z"), subject);
      assert.deepEqual(idx.map((i) => G.BANK[i].q), texts);
      assert.ok(idx.every((i) => G.BANK[i].s === subject));
    }
  }
});

test("scheduled questions accept the answers the audit found", () => {
  const ok = (text, input, expected) => assert.equal(named(q(text), input), expected, `${text}: "${input}"`);
  ok("Name a country that borders mainland France, in French.", "l'Espagne", "Espagne");
  ok("Name a country that borders mainland France, in French.", "la Suisse", "Suisse");
  ok("Name a Spanish definite or indefinite article.", "la", "la");
  ok("Name a Spanish definite or indefinite article.", "el", "el");
  ok("Name a blood group (ABO and Rhesus together, like A+).", "O-", "O-");
  ok("Name a blood group (ABO and Rhesus together, like A+).", "o +ve", "O+");
  ok("Name a blood group (ABO and Rhesus together, like A+).", "AB negative", "AB-");
  ok("Name a bone in the human arm, hand, leg or foot.", "sesamoid", "sesamoid bones");
  ok("Name a stage of the cell cycle or of mitosis.", "mitosis", "M phase");
  ok("Name a British monarch who reigned at any point since 1900.", "Elizabeth", "Elizabeth II");
  ok("Name a character in Othello.", "the moor", "Othello");
  ok("Name a multiple of ten from 20 to 100, in French.", "septante", "septante");
  ok("Name a Spanish possessive adjective (like mi or nuestro).", "mío", "mío");
  assert.equal(G.score(q("Name one of the 11 organ systems of the human body."), "skin").tier, 0, "skin is an organ, not a system");
});

test("every question has a closed, complete-looking answer set", () => {
  assert.ok(G.BANK.length >= 130, `only ${G.BANK.length} questions`);
  for (const subject of G.SUBJECTS) assert.ok(G.BANK.filter((x) => x.s === subject).length >= 6, `${subject} has too few questions`);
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
