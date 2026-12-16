#!/usr/bin/env node
// Checks beyond tests/lessons.test.cjs (COST_PLAYBOOK stage 9). Run it after the tests pass, on a lesson not yet wired:
//   node scripts/check_lesson_extra.cjs <lesson-id> [--outline <file>] [--fixes N] [--strict]
//   node scripts/check_lesson_extra.cjs --self-test
// Checks: (1) arithmetic in working lines ("a + b = c"), (2) no picture prints its own step's answer, (3) step ids
// match the agreed outline's "## The steps", (4) teaching share recounted at LESSONS.md section 6's rates (guesses),
// (5) note length headroom (the test enforces the 1,200 limit; this shows how near each note is), (6) every marked round's
// and the exam's `teaches` (LESSONS.md §23): one list per question, 1-4 step ids each, only steps that may be linked.
// It finds problems; it doesn't approve a lesson. Exit 1 on an error; warnings are printed but don't fail unless --strict.
const assert = require("node:assert/strict");
const { fs, path, DEFAULT_ROOT, fail, loadLesson, frameText, parseArgs, subjectOf } = require("./lesson_lib.cjs");

// ---------- 1. arithmetic ----------
// Operators: x (multiply sign), division sign, +, U+2212 minus, and a hyphen with spaces round it. An unspaced hyphen is
// a range ("8-13"), never minus. Anything with a letter in the expression (t, n, mean) is skipped.
const NUM = String.raw`\d+(?:\.\d+)?`;
const ATOM = String.raw`\(*\s*${NUM}\s*\)*`;
const OP = String.raw`(?:\s*[+×÷−]\s*|\s+-\s+)`;
const EXPR = `${ATOM}(?:${OP}${ATOM})*`;
const CHAIN = new RegExp(`${EXPR}(?:\\s*=\\s*${EXPR})+`, "g");

function evalExpr(src) { // recursive descent: + - over × ÷ over brackets and numbers
  const t = src.replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").match(/\d+(?:\.\d+)?|[-+*/()]/g);
  let i = 0;
  const atom = () => { const k = t[i++]; if (k === "(") { const v = add(); if (t[i++] !== ")") throw new Error("paren"); return v; } if (k === undefined || !/^\d/.test(k)) throw new Error("atom"); return Number(k); };
  const mul = () => { let v = atom(); while (t[i] === "*" || t[i] === "/") { const o = t[i++], r = atom(); v = o === "*" ? v * r : v / r; } return v; };
  const add = () => { let v = mul(); while (t[i] === "+" || t[i] === "-") { const o = t[i++], r = mul(); v = o === "+" ? v + r : v - r; } return v; };
  const v = add(); if (i !== t.length) throw new Error("trailing"); return v;
}
const balanced = (s) => { let d = 0; for (const c of s) { if (c === "(") d++; if (c === ")") d--; if (d < 0) return false; } return d === 0; };
const decimals = (s) => (s.match(/^\s*\(*\d+\.(\d+)\)*\s*$/) || [])[1]?.length ?? 0;

// Returns [{ text, problem: "wrong"|"rounded", detail }] for each chain in a string.
function arithmetic(text) {
  const out = [];
  for (const m of text.matchAll(CHAIN)) {
    const chain = m[0].trim(), start = m.index + m[0].indexOf(chain), end = start + chain.length;
    const before = text.slice(0, start).trimEnd().slice(-1), tail = text.slice(end), after = tail.trimStart()[0] || "", next = tail[0] || "";
    if (/[+×÷−*/(%=]/.test(before) || /[+×÷−*/%^]/.test(after) || /[A-Za-z]/.test(next) || /^\s+-\s/.test(tail)) continue; // part of a bigger expression or has a variable
    if (!balanced(chain)) continue;
    const parts = chain.split("=").map((s) => s.trim());
    let vals; try { vals = parts.map(evalExpr); } catch { continue; }
    for (let k = 0; k + 1 < parts.length; k++) {
      const l = vals[k], r = vals[k + 1];
      if (Math.abs(l - r) < 1e-9) continue;
      const d = decimals(parts[k + 1]), rhsBare = /^\(*\d+(\.\d+)?\)*$/.test(parts[k + 1]);
      if (rhsBare && Math.abs(l - r) <= 0.5 * 10 ** -d + 1e-9) out.push({ text: chain, problem: "rounded", detail: `${parts[k]} is ${+l.toFixed(6)}, written as ${parts[k + 1]}` });
      else out.push({ text: chain, problem: "wrong", detail: `${parts[k]} is ${+l.toFixed(6)}, not ${parts[k + 1]}` });
    }
  }
  return out;
}

// Every string a student or Bear reads, with where it is.
function stepTexts(x) {
  const t = x.task || {}, out = [[`${x.id} say`, x.say || ""], [`${x.id} prompt`, t.prompt || ""], [`${x.id} note`, t.note || ""]];
  for (const [i, q] of (t.questions || []).entries()) out.push([`${x.id} question ${i + 1}`, q]);
  for (const [i, o] of (t.options || []).entries()) out.push([`${x.id} option ${i + 1}`, o.text], [`${x.id} reply ${i + 1}`, o.reply || ""]);
  return out.filter(([, s]) => s);
}

// ---------- 2. a picture printing its own step's answer ----------
const norm = (s) => s.toLowerCase().replace(/[\s.,;:!?]+$/g, "").replace(/\s+/g, " ").trim();
// The right choice option(s): exact. From a note's "Model" text: the last "= result", a warning only.
function answersOf(x) {
  const t = x.task || {}, exact = [], soft = [];
  for (const o of t.options || []) if (o.right) exact.push(o.text);
  const m = (t.note || "").match(/Model(?: answers?)?[:.]\s*([\s\S]*?)(?=\bIf\b|$)/);
  if (m) {
    const eq = [...m[1].matchAll(/=\s*(\d+(?:\.\d+)?)/g)].map((k) => k[1]);
    if (eq.length) soft.push(eq[eq.length - 1]);
    const first = m[1].match(/^\s*(\d+(?:\.\d+)?)\s*[.;]/);
    if (first) soft.push(first[1]);
  }
  return { exact, soft };
}
function leaks(x, visuals) {
  if (!x.visual) return [];
  const frame = visuals[x.visual.id]?.[x.visual.frame || 1];
  if (!frame) return [];
  const t = x.task || {}, { labels, aria } = frameText(frame.html), { exact, soft } = answersOf(x), out = [];
  const after = (s) => [...s.matchAll(/=\s*([^;,]*)/g)].map((k) => norm(k[1]));
  // exact: the whole label, or the part after "=", equals the answer. loose: a word answer sits inside a longer label.
  const hit = (a) => {
    const na = norm(a);
    if (!na) return null;
    for (const l of labels) {
      if (norm(l) === na) return { exact: true, at: `label "${l}"` };
      if (after(l).includes(na)) return { exact: true, at: `label "${l}" (after =)` };
    }
    if (after(aria).includes(na)) return { exact: true, at: "aria-label (after =)" };
    if (na.length >= 5 && /[a-z]{4}/.test(na)) {
      const l = labels.find((k) => norm(k).includes(na));
      if (l) return { exact: false, at: `label "${l}"` };
      if (norm(aria).includes(na)) return { exact: false, at: "aria-label" };
    }
    return null;
  };
  const where = `${x.id} ${x.visual.id} frame ${x.visual.frame || 1}`;
  // A picture that prints every option names the choices; it only gives the answer away if it prints the right one alone.
  const printed = (t.options || []).filter((o) => hit(o.text)?.exact).length;
  for (const a of exact) {
    const h = hit(a); if (!h) continue;
    if (h.exact && printed < 2) out.push({ level: "error", where, detail: `the right option "${a}" is printed in ${h.at}, and no other option is` });
    else out.push({ level: "warn", where, detail: h.exact ? `the right option "${a}" is printed in ${h.at}, with ${printed - 1} other option(s): the picture names the choices; check it doesn't point to one` : `the right option "${a}" appears inside ${h.at}; check it doesn't give the answer` });
  }
  for (const a of soft) { const h = hit(a); if (h) out.push({ level: "warn", where, detail: `the note's model result "${a}" is printed in ${h.at}; check it isn't this step's question` }); }
  return out;
}

// ---------- 3. step ids against the outline ----------
function outlineIds(md) {
  const at = md.search(/^## The steps\b/m);
  if (at < 0) return null;
  const rest = md.slice(at + 3), end = rest.search(/^## /m), body = end < 0 ? rest : rest.slice(0, end);
  return [...new Set([...body.matchAll(/^(?:[-*]\s+)?\*\*`([A-Za-z0-9-]+)`/gm)].map((m) => m[1]))];
}

// ---------- 4. teaching share (section 6's rates; guesses) ----------
const RATE = { next: 0.5, choice: 0.5, type: 1, questions: 2 };
function share(steps, fixes = 1) {
  let teaching = 0, testing = 0, other = 0;
  for (const x of steps) {
    const t = x.task, isExam = x.id === "exam";
    let m = RATE[t.type] ?? 1;
    if (isExam) { const k = ((t.title || "") + (t.questions || []).join(" ")).match(/\((\d+) marks?\)|: (\d+) marks?/); m = k ? 0.5 * Number(k[1] || k[2]) : m; }
    if (/^check-\d+$/.test(x.id) || /^round-/.test(x.id) || isExam) testing += m;
    else if (x.id === "half" || x.id === "close") other += m;
    else teaching += m;
  }
  teaching += 2 * fixes; // a fix is about 2 minutes, counted as teaching
  const total = teaching + testing + other;
  return { teaching, testing, other, total, pct: Math.round((100 * teaching) / total) };
}

// ---------- 5. note headroom ----------
const noteSent = (lesson, x) => `[Lesson: ${lesson.title}, step ${x.id}. ${x.task.note} The app moves the lesson on, not you: don't start guided study or set other work.]` +
  (x.task.type === "questions" ? ` [Their answers to your question boxes "${x.task.title}": mark each one.]` : "");

// ---------- 6. teaches (LESSONS.md §23) ----------
// Steps a question may not link back to: the frame steps, the hook, other questions steps and unscored steps (a
// refresher never plays them). The player adds REFRESH_ASK (bear-chat.js) to a refresher's marking note when it fits.
const NO_LINK = /^(intro|check-\d+|A0|half|before|close|round-\d+|exam)$/;
function refreshAsk(root = DEFAULT_ROOT) {
  try { return (fs.readFileSync(path.join(root, "bear-chat.js"), "utf8").match(/const REFRESH_ASK = "([^"]+)"/) || [])[1] || null; } catch { return null; }
}
function teachesCheck(steps, { title = "", ask = null } = {}) {
  const errors = [], warns = [], by = new Map(steps.map((x) => [x.id, x])), at = new Map(steps.map((x, i) => [x.id, i])), linked = new Set();
  const linkable = (x) => !NO_LINK.test(x.id) && x.task?.type !== "questions" && !x.unscored;
  const boxes = steps.filter((x) => x.task?.type === "questions");
  for (const x of boxes) {
    const t = x.task.teaches, n = (x.task.questions || []).length;
    if (!Array.isArray(t)) { errors.push(`teaches, ${x.id}: missing (one list of step ids per question, LESSONS.md section 23)`); continue; }
    if (t.length !== n) errors.push(`teaches, ${x.id}: ${t.length} list(s) for ${n} question(s)`);
    t.forEach((l, i) => {
      const where = `teaches, ${x.id} question ${i + 1}`;
      if (!Array.isArray(l) || !l.length) { errors.push(`${where}: names no step`); return; }
      if (l.length > 4) errors.push(`${where}: names ${l.length} steps, more than 4`);
      for (const id of l) {
        const s = by.get(id);
        if (!s) errors.push(`${where}: "${id}" is not a step of the lesson`);
        else if (!linkable(s)) errors.push(`${where}: "${id}" can't be linked (never intro, check-N, A0, half, before, close, a questions step or an unscored step)`);
        else linked.add(id);
      }
      if (l.every((id) => at.has(id)) && !l.every((id, k) => k === 0 || at.get(id) > at.get(l[k - 1]))) errors.push(`${where}: steps not in lesson order`);
    });
    if (ask && n > 1 && x.task.note) {
      const len = noteSent({ title }, x).length + ask.length;
      if (len > 1200) errors.push(`teaches, ${x.id}: no room in the note for the refresher's [missed: ...] line (${len} characters with it, limit 1200)`);
    }
  }
  const loose = steps.filter((x) => linkable(x) && !linked.has(x.id)).map((x) => x.id);
  if (boxes.length && loose.length) warns.push(`teaches: no question links back to ${loose.join(", ")}; fine only if those steps aren't important (section 23)`);
  return { errors, warns, boxes: boxes.length, linked: linked.size };
}

// ---------- run ----------
function check({ lesson, visuals, id, outlineMd, fixes = 1 }) {
  const errors = [], warns = [], info = [];
  const lines = lesson.steps.flatMap(stepTexts).reduce((n, [, s]) => n + [...s.matchAll(CHAIN)].length, 0);
  info.push(`arithmetic: ${lines} candidate working lines scanned`);
  for (const x of lesson.steps) for (const [where, s] of stepTexts(x)) for (const a of arithmetic(s)) {
    (a.problem === "wrong" ? errors : warns).push(`arithmetic, ${where}: "${a.text}": ${a.detail}${a.problem === "rounded" ? " (rounded)" : ""}`);
  }
  for (const x of lesson.steps) for (const l of leaks(x, visuals)) (l.level === "error" ? errors : warns).push(`picture answer, ${l.where}: ${l.detail}`);
  if (outlineMd == null) info.push("step ids vs outline: not checked (no outline file)");
  else {
    const want = outlineIds(outlineMd);
    if (!want) info.push('step ids vs outline: not checked (the outline has no "## The steps" section)');
    else {
      const have = lesson.steps.map((x) => x.id), missing = want.filter((i) => !have.includes(i)), extra = have.filter((i) => !want.includes(i));
      for (const i of missing) errors.push(`outline id "${i}" has no step in the lesson`);
      for (const i of extra) errors.push(`lesson step "${i}" is not in the outline`);
      info.push(`step ids vs outline: ${have.length} steps, ${want.length} ids in the outline`);
    }
  }
  const s = share(lesson.steps, fixes);
  const isTest = /-test$/.test(id);
  info.push(isTest ? "teaching share: not applicable to a chapter test (section 19)"
    : `teaching share (guesses; step rates only, so an outline that counts real parts by marks will differ; ${fixes} fix): ${s.teaching} of ${s.total} minutes teaching (${s.pct}%), testing ${s.testing}, half/close ${s.other}`);
  if (!isTest && s.pct < 50) errors.push(`teaching is ${s.pct}% of the lesson, under half (section 6)`);
  if (isTest) info.push("teaches: not applicable to a chapter test (section 19)");
  else {
    const t = teachesCheck(lesson.steps, { title: lesson.title, ask: refreshAsk() });
    errors.push(...t.errors); warns.push(...t.warns);
    info.push(`teaches: ${t.boxes} questions step(s), ${t.linked} teaching step(s) linked`);
  }
  let tight = [];
  for (const x of lesson.steps) if (x.task?.note) { const n = noteSent(lesson, x).length; if (n > 1200) errors.push(`${x.id}: note is ${n} characters as sent (limit 1200)`); else if (n > 1100) tight.push(`${x.id} ${n}`); }
  if (tight.length) warns.push(`note headroom under 100 characters: ${tight.join(", ")}`);
  return { errors, warns, info };
}

function selfTest() {
  // arithmetic
  assert.equal(arithmetic("10 + 12 = 22, and 2 × 5 + 3 × 4 = 22.").length, 0);
  assert.equal(arithmetic("0 + 1 + 2 + 2 + 3 = 8 children, 8 ÷ 5 = 1.6.").length, 0);
  assert.equal(arithmetic("t = 50 − 34 = 16").length, 0);
  assert.equal(arithmetic("(6 + 7) ÷ 2 = 6.5; 8-13 and 2015-2026 and 4 - 3 = 1").length, 0);
  assert.equal(arithmetic("(15 + 16 + 19 + t + 26) ÷ 5 = 19.6").length, 0, "variables are skipped");
  assert.equal(arithmetic("total = mean × 4 = 60 and 98 − t = 22").length, 0, "variables are skipped");
  const bad = arithmetic("so 39 ÷ 6 = 6.7 and 3 + 4 = 8");
  assert.deepEqual(bad.map((b) => b.problem), ["wrong", "wrong"]);
  assert.equal(arithmetic("39 ÷ 7 = 5.57")[0].problem, "rounded");
  assert.equal(arithmetic("50 − 34 = 17")[0].problem, "wrong");
  // pictures printing the answer
  const vis = { V: { 1: { html: '<svg viewBox="0 0 320 100" role="img" aria-label="a bar of 8 and a level line"><text>mean = 1.6</text><text>numerical discrete</text><text>8</text></svg>' } } };
  const step = (task, extra = {}) => ({ id: "S", visual: { id: "V" }, task, ...extra });
  assert.equal(leaks(step({ type: "choice", options: [{ text: "x" }, { text: "1.6", right: true }, { text: "y" }] }), vis).length, 1, "a right option printed after = is caught");
  assert.equal(leaks(step({ type: "choice", options: [{ text: "Numerical discrete", right: true }] }), vis).length, 1, "a right word answer printed as a label is caught");
  assert.equal(leaks(step({ type: "choice", options: [{ text: "5", right: true }] }), vis).length, 0);
  assert.equal(leaks(step({ type: "type", note: "Model: 3 + 5 = 8. If 7, no." }), vis)[0].level, "warn");
  // ids and share
  assert.deepEqual(outlineIds("## Other\n**`zz`**\n## The steps\n**`intro`** (0.5)\n- **`check-1`** x\n#### Teach\n**`A1` t**\n## Next\n**`no`**"), ["intro", "check-1", "A1"]);
  const lesson = { title: "T", steps: [
    { id: "intro", task: { type: "next" } }, { id: "A1", task: { type: "choice", options: [{ text: "x", right: true }] }, say: "1 + 1 = 3" },
    { id: "exam", task: { type: "questions", title: "Q: 10 marks", questions: ["q"], note: "n" } } ] };
  assert.equal(share(lesson.steps, 0).testing, 5);
  const r = check({ lesson, visuals: {}, id: "x-y", outlineMd: "## The steps\n**`intro`**\n**`A1`**\n**`B1`**" });
  assert.ok(r.errors.some((e) => /arithmetic/.test(e)) && r.errors.some((e) => /"B1" has no step/.test(e)) && r.errors.some((e) => /"exam" is not in the outline/.test(e)), r.errors.join("|"));
  // teaches
  const steps = [
    { id: "intro", task: { type: "next" } }, { id: "A0", unscored: true, task: { type: "type" } }, { id: "A1", task: { type: "choice" } },
    { id: "A2", task: { type: "type" } }, { id: "B1", task: { type: "choice" } },
    { id: "round-1", task: { type: "questions", questions: ["a", "b"], teaches: [["A1"], ["A2", "B1"]] } },
    { id: "exam", task: { type: "questions", questions: ["e"], teaches: [["A1", "B1"]] } }];
  let tc = teachesCheck(steps);
  assert.deepEqual([tc.errors, tc.warns], [[], []], "a full, valid teaches passes with no warning");
  const tb = JSON.parse(JSON.stringify(steps));
  tb[5].task.teaches = [["A0", "Z9"]]; tb[6].task.teaches = [["B1", "A1"]];
  tc = teachesCheck(tb);
  assert.ok(tc.errors.some((e) => /round-1: 1 list\(s\) for 2/.test(e)) && tc.errors.some((e) => /"A0" can't be linked/.test(e)) && tc.errors.some((e) => /"Z9" is not a step/.test(e)) && tc.errors.some((e) => /exam question 1: steps not in lesson order/.test(e)), tc.errors.join("|"));
  assert.ok(tc.warns.some((w) => /links back to A2;/.test(w)), tc.warns.join("|"));
  tc = teachesCheck([{ id: "A1", unscored: true, task: { type: "choice" } }, { id: "round-1", task: { type: "questions", questions: ["a", "b"], teaches: [["A1"], []], note: "x".repeat(1150) } }], { title: "T", ask: "y".repeat(90) });
  assert.ok(tc.errors.some((e) => /"A1" can't be linked/.test(e)) && tc.errors.some((e) => /question 2: names no step/.test(e)) && tc.errors.some((e) => /no room in the note/.test(e)), tc.errors.join("|"));
  delete tb[6].task.teaches; tb[5].task.teaches = [["A1", "A2", "B1", "A1", "A2"], ["round-1"]];
  tc = teachesCheck(tb);
  assert.ok(tc.errors.some((e) => /exam: missing/.test(e)) && tc.errors.some((e) => /more than 4/.test(e)) && tc.errors.some((e) => /"round-1" can't be linked/.test(e)), tc.errors.join("|"));
  console.log("self-test ok");
}

function main() {
  const { pos, flags } = parseArgs(process.argv.slice(2), ["outline", "fixes", "root"]);
  if (flags["self-test"]) return selfTest();
  const id = pos[0];
  if (!id) fail("usage: node scripts/check_lesson_extra.cjs <lesson-id> [--outline file] [--fixes N] [--strict] | --self-test");
  const root = flags.root || DEFAULT_ROOT;
  let loaded; try { loaded = loadLesson(id, root); } catch (e) { fail(e.message); }
  const outlineFile = flags.outline || path.join(root, "drafts", "lessons", subjectOf(id), `${id}-outline.md`);
  const outlineMd = fs.existsSync(outlineFile) ? fs.readFileSync(outlineFile, "utf8") : null;
  const r = check({ ...loaded, id, outlineMd, fixes: flags.fixes == null ? 1 : Number(flags.fixes) });
  console.log(`check_lesson_extra ${id}: ${loaded.lesson.steps.length} steps`);
  for (const s of r.info) console.log(`  info: ${s}`);
  for (const s of r.warns) console.log(`  WARN: ${s}`);
  for (const s of r.errors) console.log(`  ERROR: ${s}`);
  const bad = r.errors.length + (flags.strict ? r.warns.length : 0);
  console.log(bad ? `FAIL: ${r.errors.length} error(s), ${r.warns.length} warning(s)` : `ok: 0 errors, ${r.warns.length} warning(s)`);
  process.exit(bad ? 1 : 0);
}
if (require.main === module) main(); else module.exports = { arithmetic, leaks, share, outlineIds, teachesCheck, check };
