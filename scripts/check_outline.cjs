// Script checks on a lesson outline (COST_PLAYBOOK.md §1, stage 4), so no agent has to count anything.
//   node scripts/check_outline.cjs <lesson-id> [--file path] [--max-kb N] [--fixes N] [--test] [--quiet]   |   --self-test
// Checks: size (default 40 KB, LESSONS.md §20.9); the 11 parts of LESSONS.md §2 as headings; the step ids (§5's grammar,
// unique, the frame in order); taps and words (§7, §11) where the outline writes taps, replies and notes in full; the
// minutes recounted at §6's rates, with teaching at least half; the lesson's series skills all named; source paths exist;
// the exam names an existing scheme image and no earlier step cites its part. Errors exit 1; warnings do not.
const assert = require("assert");
const L = require("./lib_lesson_outline.cjs");
const { LIMITS, RATE, words } = L;

// "- Tap 3 ...: "text"" bullets, with their wrapped lines: returns [{label, text, body}] for bullets starting with `key`.
function quoted(block, key) {
  const lines = block.split("\n"), out = [], re = new RegExp("^\\s*- " + key + "\\b");
  for (let i = 0; i < lines.length; i++) {
    if (!re.test(lines[i])) continue;
    let b = lines[i];
    while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1]) && !/^\s*[-*] /.test(lines[i + 1])) b += " " + lines[++i].trim();
    // the quoted text starts at `: "` and ends at the first `"` that closes the bullet or comes before a "(" aside
    const m = /:\s*"(.*?)"(?=\s*(?:\(|$))/.exec(b) || /:\s*"(.*)"/.exec(b);
    out.push({ label: b.slice(0, 40).trim(), body: b, text: m ? m[1] : null });
  }
  return out;
}
const round1 = (n) => Math.round(n * 10) / 10;

function checkOutline(md, ctx = {}) {
  const errors = [], warns = [], info = {};
  const E = (m) => errors.push(m), W = (m) => warns.push(m);
  const maxKB = ctx.maxKB ?? LIMITS.outlineKB, fixes = ctx.fixes ?? 1, isTest = !!ctx.test, has = ctx.exists || L.exists;
  const o = L.parseOutline(md), steps = o.steps;

  // 1 size
  const size = Buffer.byteLength(md) / 1024;
  info.sizeKB = round1(size);
  if (size > maxKB) E(`size: ${size.toFixed(1)} KB, over the ${maxKB} KB cap (LESSONS.md §20.9); move review logs to <id>-log.md and old versions to -v<N>.md`);

  // 2 the 11 parts
  const heads = o.headings.map((h) => h.text);
  for (const [name, re] of L.REQUIRED_SECTIONS) if (!heads.some((h) => re.test(h))) E(`sections: no heading for "${name}" (LESSONS.md §2 part list)`);

  // 3 step ids
  if (!steps.length) E(`steps: none found under "## The steps" (a step header is **\`id\` Title** (N min, kind, task type, ...))`);
  const seen = new Set(), idx = Object.fromEntries(steps.map((s, i) => [s.id, i]));
  for (const s of steps) {
    if (seen.has(s.id)) E(`steps: id ${s.id} is used twice (line ${s.line}); times and missed taps are kept by id`);
    seen.add(s.id);
    if (!s.minutesStated && !/^check-/.test(s.id)) W(`steps: ${s.id} states no "N min" in its header (line ${s.line})`);
    if (!s.taskType) W(`steps: ${s.id} does not say its task type (next, choice, typed or questions) in its header (line ${s.line})`);
    if (!s.kind) W(`steps: ${s.id} does not say its kind (teaching, check, practice, exam, feedback) in its header (line ${s.line})`);
  }
  const need = (id) => { if (!(id in idx)) E(`frame: no \`${id}\` step`); return id in idx; };
  if (steps.length) {
    if (steps[0].id !== "intro") E(`frame: the first step must be intro, not ${steps[0].id}`);
    if (steps[steps.length - 1].id !== "close") E(`frame: the last step must be close, not ${steps[steps.length - 1].id}`);
    const checks = steps.filter((s) => /^check-\d+$/.test(s.id)), rounds = steps.filter((s) => /^round-\d+$/.test(s.id));
    if (!isTest) {
      if (checks.length < 2 || checks.length > 3) W(`frame: ${checks.length} opening checks; LESSONS.md §5 has 2-3`);
      checks.forEach((c, i) => { if (c.id !== `check-${i + 1}`) E(`frame: opening checks must be check-1, check-2.. in order; found ${c.id} at position ${i + 1}`); });
      checks.forEach((c, i) => { if (idx[c.id] !== 1 + i) E(`frame: ${c.id} must come straight after intro (checks first)`); });
      need("half"); need("before");
      if (!rounds.length) E("frame: no round-N step (a marked round)");
      if (steps.filter((s) => s.id === "half").length === 1 && "before" in idx && idx.half > idx.before) E("frame: half must come before before");
    }
    rounds.forEach((r, i) => { if (r.id !== `round-${i + 1}`) E(`frame: marked rounds are round-1, round-2.. (§5); found ${r.id} at position ${i + 1}`); });
    if (need("exam")) {
      if ("close" in idx && idx.exam > idx.close) E("frame: exam must come before close");
      if ("before" in idx && idx.before > idx.exam) E("frame: before must come before exam");
      if (steps.some((s) => s.taskType === "questions" && idx[s.id] > idx.exam)) E("frame: the exam must be the last marked step");
    }
    need("close");
    if (!isTest) {
      const half = steps.find((s) => s.id === "half");
      if (half && !half.milestone) W("frame: half should carry milestone: \"half\"");
      const before = steps.find((s) => s.id === "before");
      if (before && !before.redo) W("frame: before should carry redo: true (missed taps come back before it)");
    }
  }

  // 4 taps and words
  let tapsChecked = 0, repliesChecked = 0, notesChecked = 0;
  const title = ctx.title || "x".repeat(40);
  for (const s of steps) {
    const taps = quoted(s.block, "Tap \\d+");
    if (taps.length > LIMITS.beatsPerStep) E(`taps: ${s.id} has ${taps.length} taps (at most ${LIMITS.beatsPerStep}); split the step`);
    for (const t of taps) {
      if (t.text == null) { W(`taps: ${s.id} "${t.label}" has no quoted text`); continue; }
      tapsChecked++;
      const w = words(t.text);
      if (w > LIMITS.beatWords) E(`taps: ${s.id} "${t.label}" is ${w} words (at most ${LIMITS.beatWords})`);
    }
    for (const r of quoted(s.block, "Reply")) {
      if (r.text == null) continue;
      repliesChecked++;
      if (words(r.text) > LIMITS.replyWords) E(`taps: ${s.id} a reply of ${words(r.text)} words (at most ${LIMITS.replyWords})`);
    }
    for (const n of quoted(s.block, "Note")) {
      if (n.text == null) continue;
      notesChecked++;
      // as sent: bear-chat.js wraps the note; a box of questions adds the marking line (tests/lessons.test.cjs NOTE_SENT)
      const sent = `[Lesson: ${title}, step ${s.id}. ${n.text} The app moves the lesson on, not you: don't start guided study or set other work.]` + (s.taskType === "questions" ? ` [Their answers to your question boxes "${s.title || "Round 1"}": mark each one.]` : "");
      if (sent.length > LIMITS.noteChars) E(`taps: ${s.id} note is ${sent.length} characters as sent (at most ${LIMITS.noteChars}); Bear gets only the first ${LIMITS.noteChars}`);
    }
    for (const l of s.block.split("\n")) {
      const m = /\b(20\d\d) (OL|HL|Higher Level|Ordinary Level) Q\d+.*?\b(\d+) marks?\b/.exec(l);
      if (m && Number(m[3]) > LIMITS.marksPerQuestion && s.id !== "exam") W(`marks: ${s.id} quotes a ${m[3]}-mark part; one answer box fits ${LIMITS.marksPerQuestion}`);
    }
    if (s.id === "exam") for (const m of s.block.matchAll(/\b(\d+) marks?\b/g)) if (Number(m[1]) > LIMITS.marksPerQuestion) { E(`marks: the exam is ${m[1]} marks; LESSONS.md §11 allows ${LIMITS.marksPerQuestion} a question (split it by part)`); break; }
  }
  info.checked = `${tapsChecked} taps, ${repliesChecked} replies, ${notesChecked} notes written in full`;
  if (steps.length && !tapsChecked) W("taps: the outline writes no taps in full (- Tap N: \"...\"), so tap and word limits are unchecked until the lesson is built (tests/lessons.test.cjs checks them then)");

  // 5 minutes
  const by = { teaching: 0, testing: 0, other: 0 };
  for (const s of steps) {
    const m = s.minutes ?? 0;
    const k = s.kind === "teaching" ? "teaching" : ["check", "practice", "exam", "feedback"].includes(s.kind) ? "testing" : "other";
    by[k] += m;
    const rate = L.rateMinutes(s), perMark = /at 0\.5 a mark|0\.5 a mark|per mark/.test(s.header) || s.kind === "exam";
    if (rate != null && s.minutes != null && !perMark && Math.abs(rate - s.minutes) > 0.01) W(`minutes: ${s.id} says ${s.minutes} but §6's rate for a ${s.taskType} step is ${rate} (a real part at 0.5 a mark is fine, say so)`);
    if (s.kind === "exam" || s.id === "exam") {
      const mk = /\b(\d+) marks?\b/.exec(s.header + " " + s.block);
      if (mk && s.minutes != null && Math.abs(Number(mk[1]) * RATE.perMark - s.minutes) > 0.01) W(`minutes: exam is ${mk[1]} marks, so ${Number(mk[1]) * RATE.perMark} minutes at 0.5 a mark, not ${s.minutes}`);
    }
  }
  const reserve = fixes * 2; // §6: a fix is about 2 minutes, counted as teaching
  by.teaching += reserve;
  const total = by.teaching + by.testing + by.other;
  info.minutes = { teaching: round1(by.teaching), testing: round1(by.testing), other: round1(by.other), fixReserve: reserve, total: round1(total), teachingShare: total ? round1((by.teaching / total) * 100) : 0 };
  if (!isTest && total && by.teaching / total < LIMITS.teachingShare) E(`minutes: teaching is ${info.minutes.teachingShare}% of ${info.minutes.total} minutes; LESSONS.md §6 wants at least half`);
  const tbl = md.split("\n").find((l) => /^\|.*\*\*Total\*\*/.test(l));
  if (tbl) {
    const nums = [...tbl.matchAll(/\*\*([\d.]+)\*\*/g)].map((m) => Number(m[1]));
    if (nums.length && Math.abs(nums[0] - total) > 0.11) E(`minutes: the time table's total is ${nums[0]} but the steps add up to ${round1(total)} (including ${reserve} for the fix reserve; use --fixes N if the table counts another number of fixes)`);
  } else W("minutes: no time table row with a **Total** to compare with");
  const hasHalf = steps.filter((s) => s.id === "half")[0];
  if (hasHalf) { const h = idx.half, p1 = steps.slice(0, h + 1).reduce((t, s) => t + (s.minutes || 0), 0); info.minutes.part1 = round1(p1); }

  // 6 ids, sources, series topics
  const text = md;
  for (const sk of ctx.skills || []) if (!text.includes(sk)) E(`series: the lesson's skill \`${sk}\` is never named`);
  for (const sk of ctx.badSkills || []) E(`series: skill \`${sk}\` is not in skills.json`);
  const paths = new Set([...md.matchAll(/`((?:exam-images|content|pipeline|maths-skills)\/[^\s`*<>{}]+)`/g)].map((m) => m[1].replace(/[.,;:]+$/, "")).filter((p) => !p.endsWith("/")));
  for (const p of paths) if (!has(p)) E(`ids: \`${p}\` does not exist in the repo`);
  const exam = steps.find((s) => s.id === "exam");
  if (exam) {
    const examSec = L.sectionByHeading(md, /^The exam\b/i) || "";
    const blob = exam.header + "\n" + exam.block + "\n" + examSec;
    const imgs = [...blob.matchAll(/exam-images\/[^\s`*<>{}]+?\.(?:webp|png|jpg)/g)].map((m) => m[0]);
    if (!imgs.length) E("exam: the exam step names no scheme image (exam-images/<subject>/<year>/...-ms-...); the part must be on-spec with its scheme image present");
    const ref = /\b(20\d\d) (OL|HL) Q(\d+)(?:\(([a-z])\))?/.exec(blob);
    if (!ref) W("exam: the exam step names no paper part like \"2025 OL Q6(b)\"");
    else for (const s of steps.slice(0, idx.exam)) {
      const cites = [...(s.header + "\n" + s.block).matchAll(/\b(20\d\d) (OL|HL) Q(\d+)(?:\(([a-z])\))?/g)].some((m) => m[1] === ref[1] && m[2] === ref[2] && m[3] === ref[3] && (!ref[4] || !m[4] || m[4] === ref[4]));
      if (cites) E(`exam: step ${s.id} cites the exam's own part (${ref[0]}); the worked example must be a different case (LESSONS.md §5)`);
    }
  }
  info.counts = { steps: steps.length, paths: paths.size };
  return { errors, warns, info };
}

function run(argv) {
  const opts = { file: null, maxKB: undefined, fixes: undefined, test: false, quiet: false }, pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--file") opts.file = argv[++i]; else if (a === "--max-kb") opts.maxKB = Number(argv[++i]); else if (a === "--fixes") opts.fixes = Number(argv[++i]);
    else if (a === "--test") opts.test = true; else if (a === "--quiet") opts.quiet = true; else if (a.startsWith("--")) L.fail(`unknown flag ${a}`); else pos.push(a);
  }
  const id = pos[0];
  if (!id) L.fail("usage: node scripts/check_outline.cjs <lesson-id> [--file path] [--max-kb N] [--fixes N] [--test]");
  const info = L.resolveLesson(id), file = opts.file || `drafts/lessons/${info.subject}/${id}-outline.md`;
  if (!L.exists(file)) L.fail(`${file} does not exist`);
  const ctx = { maxKB: opts.maxKB, fixes: opts.fixes, test: opts.test, title: info.reg?.title, skills: [], badSkills: [] };
  if (info.lesson) {
    ctx.skills = [...info.lesson.skills, ...(info.lesson.continues || [])];
    const sf = `pipeline/requirements/${info.subject}/skills.json`;
    if (L.exists(sf)) { const sk = L.readJSON(sf), list = Array.isArray(sk) ? sk : sk.skills, ids = new Set(list.map((s) => s.id)); ctx.badSkills = ctx.skills.filter((s) => !ids.has(s)); }
  }
  const r = checkOutline(L.read(file), ctx);
  const m = r.info.minutes;
  console.log(`${file}: ${r.info.sizeKB} KB, ${r.info.counts.steps} steps; ${r.info.checked}`);
  console.log(`minutes (guesses, §6 rates): teaching ${m.teaching} (incl. ${m.fixReserve} fix reserve), testing ${m.testing}, other ${m.other}; total ${m.total}; teaching share ${m.teachingShare}%${m.part1 != null ? `; part 1 to half ${m.part1}` : ""}`);
  if (!opts.quiet) for (const w of r.warns) console.log(`warn: ${w}`);
  for (const e of r.errors) console.log(`ERROR: ${e}`);
  console.log(r.errors.length ? `FAIL: ${r.errors.length} error(s), ${r.warns.length} warning(s)` : `ok: no errors, ${r.warns.length} warning(s)`);
  process.exit(r.errors.length ? 1 : 0);
}

function selfTest() {
  const filler = (n) => Array.from({ length: n }, (_, i) => `w${i}`).join(" ");
  const secs = (skip) => ["Decisions carried over", "Length: the honest count", "Visuals", "The steps", "The 15-minute version", "The 5-minute version", "Fix rule, by kind of mistake", "Misconceptions targeted", "Analogies, and facts not in the sources", "Ids used", "Content errors and gaps found", "Open decisions"]
    .filter((s) => s !== skip).map((s) => (s === "The steps" ? STEPS : `## ${s}\ntext\n`)).join("\n");
  let STEPS;
  const mk = (o = {}) => {
    STEPS = o.steps || [
      "## The steps", "### Part 1: a", "",
      "**`intro`** (0.5 min, teaching, next, short \"I'm short\")", "- Tap 1: \"" + filler(o.tapWords || 20) + "\"", "",
      "- **`check-1`** (prereq)", "- **`check-2`** (prereq)", "",
      "**`A1` Idea** (1 min, teaching, typed, `t-V1` f1)", "- Prompt: \"Find the mean.\"", "- Reply: \"" + filler(o.replyWords || 10) + "\"", "- Note: \"" + filler(20) + "\"", "",
      "**`A2` Another** (9.5 min, teaching, typed)", "",
      "**`round-1` Marked round 1** (2 min, practice, questions)", "",
      "**`half`** (0.5 min, `milestone: \"half\"`)", "",
      "### Part 2: b", "**`before` Habits** (0.5 min, teaching, `redo: true`, next)", "",
      "**`exam` A real exam question** (5 min, exam, questions, 2025 OL Q6(b), 10 marks, `exam-images/maths/2025/ordinary-p2-q6-ms-1.webp`)", "",
      "**`close` Back** (1 min, unscored typed)", "",
    ].concat(o.dupe ? ["**`A1` Again** (1 min, teaching, typed)"] : []).join("\n") + "\n";
    return "# t\n\n" + secs(o.skip) + (o.pad ? "\n" + "x".repeat(o.pad) : "");
  };
  const ctx = { exists: () => true, fixes: 1 };
  // good: teaching 0.5+1+4.5+0.5+2 = 8.5, testing 1+2+5 = 8, other 0.5+1 ... check-N 0.5 each (check kind) -> testing
  const good = checkOutline(mk(), ctx);
  assert.deepStrictEqual(good.errors, [], "a good outline has no errors: " + good.errors.join(" | "));
  assert.strictEqual(good.info.minutes.total, 0.5 + 1 + 1 + 9.5 + 2 + 0.5 + 0.5 + 5 + 1 + 2, "minutes add up, with the fix reserve");
  const bad = (o, c = ctx) => checkOutline(mk(o), c).errors.join(" | ");
  assert.match(bad({ pad: 41 * 1024 }), /size: .* KB, over the 40 KB cap/);
  assert.match(bad({ skip: "Open decisions" }), /no heading for "Open decisions"/);
  assert.match(bad({ dupe: true }), /id A1 is used twice/);
  assert.match(bad({ tapWords: 61 }), /Tap 1.* 61 words/);
  assert.match(bad({ replyWords: 61 }), /a reply of 61 words/);
  assert.match(bad({ steps: mk().split("\n").filter((l) => !/exam/.test(l)).join("\n").match(/## The steps[\s\S]*/)[0].split("\n## ")[0] }), /no `exam` step/);
  assert.match(bad({}, { ...ctx, skills: ["not-named-skill"] }), /skill `not-named-skill` is never named/);
  assert.match(bad({}, { ...ctx, exists: (p) => !/exam-images/.test(p) }), /does not exist in the repo/);
  // teaching under half: make A2 a 'practice' step
  const lowTeach = mk().replace("**`A2` Another** (9.5 min, teaching, typed)", "**`A2` Another** (9.5 min, practice, typed)").replace("(1 min, teaching, typed, `t-V1` f1)", "(1 min, practice, typed, `t-V1` f1)");
  const r = checkOutline(lowTeach, ctx);
  assert.match(r.errors.join(" | "), /teaching is .*% of .* minutes/);
  // exam part cited earlier
  const cited = mk().replace('- Prompt: "Find the mean."', '- Prompt: "Find the mean. 2025 OL Q6(b)"');
  assert.match(checkOutline(cited, ctx).errors.join(" | "), /step A1 cites the exam's own part/);
  // a wrapped Note over the limit, as sent
  const longNote = mk().replace('- Note: "' + filler(20) + '"', '- Note: "' + "word ".repeat(300) + '"');
  assert.match(checkOutline(longNote, ctx).errors.join(" | "), /note is \d+ characters as sent/);
  console.log("self-test ok");
}

if (require.main === module) { if (process.argv.includes("--self-test")) selfTest(); else run(process.argv.slice(2)); }
module.exports = { checkOutline };
