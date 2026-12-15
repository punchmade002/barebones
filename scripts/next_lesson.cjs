// Pick the next unbuilt lesson in a subject's series (stage 1 of COST_PLAYBOOK.md §1). Read-only.
//   node scripts/next_lesson.cjs <subject>[/<chapter>] [--json]
//   node scripts/next_lesson.cjs --self-test
// Order: chapters in series.json order, lessons in order, then the chapter's test (kind "test") once its lessons exist.
// "Built" = lessons/<id>.js exists. No series.json yet: says the chapter needs its evidence file, then the series plan.
const fs = require("fs"), assert = require("assert");
const L = require("./_lesson_lib.cjs");

// Pure: series object + a built(id) predicate + chapter filter -> the pick, or a "done" note.
function pickNext(subject, series, built, chapterFilter) {
  let total = 0, done = 0, pick = null;
  for (const c of series.chapters) {
    if (chapterFilter && c.chapter !== chapterFilter) continue;
    const items = c.lessons.map((l, i) => ({ kind: "lesson", id: L.lessonId(subject, c, l), n: l.n ?? i + 1, of: c.lessons.length, title: l.title, skills: l.skills, continues: l.continues || [], chapter: c.chapter, series: c.series }));
    items.push({ kind: "test", id: L.testId(subject, c), n: c.lessons.length + 1, of: c.lessons.length, title: `${c.series}: chapter test`, skills: [], continues: [], chapter: c.chapter, series: c.series });
    for (const it of items) { total++; if (built(it.id)) done++; else if (!pick) pick = it; }
  }
  return { pick, total, done };
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) return selfTest();
  const json = args.includes("--json"), target = args.find((a) => !a.startsWith("--"));
  const { subject, chapter } = L.parseTarget(target);
  if (!subject) L.fail("usage: node scripts/next_lesson.cjs <subject>[/<chapter>] [--json]");
  const series = L.loadSeries(subject);
  if (!series) {
    console.log(`${subject} has no series plan (drafts/lessons/${subject}/series.json).\nNext job is a chapter, not a lesson: pick a chapter, then\n  1. node scripts/evidence_bundle.cjs ${subject}/<chapter>   (Haiku reads the images once; then check_evidence.cjs)\n  2. node scripts/series_bundle.cjs ${subject}/<chapter>     (Opus writes the series plan)`);
    process.exit(2);
  }
  if (chapter && !series.chapters.some((c) => c.chapter === chapter)) L.fail(`${subject}/series.json has no chapter ${chapter} (has: ${series.chapters.map((c) => c.chapter).join(", ")})`);
  const { pick, total, done } = pickNext(subject, series, (id) => fs.existsSync(L.p("lessons", `${id}.js`)), chapter);
  if (!pick) { console.log(`Nothing to build: all ${total} items of ${subject}${chapter ? "/" + chapter : ""} (lessons and chapter tests) have a lessons/<id>.js.`); return; }
  const f = (n) => L.p("drafts/lessons", subject, n);
  const status = { evidence: fs.existsSync(L.evidencePath(subject, pick.chapter)), outline: fs.existsSync(f(`${pick.id}-outline.md`)) };
  const info = { ...pick, subject, position: `${pick.kind === "test" ? "chapter test" : `lesson ${pick.n} of ${pick.of}`} in ${pick.series} (${pick.chapter})`, overall: `${done} of ${total} built`, evidenceFile: status.evidence, outlineFile: status.outline };
  if (json) return console.log(JSON.stringify(info, null, 2));
  console.log(`next: ${pick.id}`);
  console.log(`position: ${info.position}; ${info.overall}`);
  console.log(`title: ${pick.title}`);
  if (pick.skills.length) console.log(`topics: ${pick.skills.join(", ")}`);
  if (pick.continues.length) console.log(`continues: ${pick.continues.join(", ")}`);
  console.log(`chapter evidence: ${status.evidence ? "exists" : `MISSING (run evidence_bundle.cjs ${subject}/${pick.chapter} first)`}`);
  console.log(`outline: ${status.outline ? `drafts/lessons/${subject}/${pick.id}-outline.md exists` : "not written"}`);
  console.log(`\nREMINDER (cost log): before starting, call get_usage (mcp__ccd_session_mgmt__get_usage) and note "Weekly · all models" % and the 5-hour %.\nThen add the "before" line to drafts/lessons/cost-log.csv for ${pick.id} (lesson_cost.py --log writes the "after" line).`);
}

function selfTest() {
  const series = { chapters: [
    { chapter: "c1", series: "Alpha Beta", lessons: [{ n: 1, title: "one", skills: ["a"] }, { n: 2, title: "two", skills: ["b"], continues: ["a"] }] },
    { chapter: "c2", series: "Gamma", lessons: [{ n: 1, title: "g1", skills: ["c"], id: "x-custom" }] }] };
  const none = () => false;
  let r = pickNext("x", series, none);
  assert.strictEqual(r.pick.id, "x-alpha-beta-1"); assert.strictEqual(r.total, 5); assert.strictEqual(r.done, 0);
  r = pickNext("x", series, (id) => id === "x-alpha-beta-1");
  assert.strictEqual(r.pick.id, "x-alpha-beta-2"); assert.deepStrictEqual(r.pick.continues, ["a"]);
  r = pickNext("x", series, (id) => id.startsWith("x-alpha"));
  assert.strictEqual(r.pick.id, "x-c1-test", "the chapter test comes after its lessons");
  assert.strictEqual(r.pick.kind, "test");
  r = pickNext("x", series, (id) => id.startsWith("x-alpha") || id === "x-c1-test");
  assert.strictEqual(r.pick.id, "x-custom", "explicit id wins");
  r = pickNext("x", series, none, "c2"); assert.strictEqual(r.pick.id, "x-custom"); assert.strictEqual(r.total, 2);
  r = pickNext("x", series, () => true); assert.strictEqual(r.pick, null);
  console.log("self-test ok");
}
main();
