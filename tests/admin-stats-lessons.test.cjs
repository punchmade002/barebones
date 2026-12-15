const test = require("node:test");
const assert = require("node:assert/strict");
const V = require("../admin-stats/lessons-view.js");

// admin_lesson_stats() output: six students replaying one real 28-step run (times scaled), and a small
// mixed sample with three versions and one student per version.
const real = require("./fixtures/admin-lessons/sample-real.json");
const small = require("./fixtures/admin-lessons/sample-small.json");
const reg = {
  LESSONS: {
    "maths-statistics-1": { title: "Statistics 1", minutes: 20, files: ["./lessons/maths-statistics-1-visuals.js?v=4", "./lessons/maths-statistics-1.js?v=6"] },
  },
};
const rules = (entry) => entry.why.map((w) => w.rule);

test("picks the latest version seen, not the pooled row", () => {
  assert.equal(V.latestRow(small, "maths-statistics-1").lesson_v, "5");
  const s = V.select(small, "maths-statistics-1", "latest");
  assert.deepEqual(s.versions, ["5", "4", "3"]);
  assert.equal(s.ver, "5");
  assert.equal(s.L.lesson_v, "5");
  assert.ok(s.steps.every((x) => x.lesson_v === "5"));
  assert.ok(s.runs.every((r) => r.lesson_v === "5"));
});

test("all versions pooled uses the null row and every run", () => {
  const s = V.select(small, "maths-statistics-1", "all");
  assert.equal(s.ver, null);
  assert.equal(s.L.lesson_v, null);
  assert.equal(s.runs.length, small.runs.length);
  assert.ok(s.steps.every((x) => x.lesson_v == null));
});

test("a version no longer listed falls back to the latest", () => {
  assert.equal(V.select(small, "maths-statistics-1", "99").ver, "5");
  assert.equal(V.select(small, "maths-statistics-1", "3").ver, "3");
});

test("versions sort as numbers, newest first", () => {
  assert.deepEqual(["9", "10", "2"].sort(V.verSort), ["10", "9", "2"]);
});

test("overview shows measured minutes only from 5 timed runs", () => {
  const [r] = V.overview(real, V.lessonIds(real, reg), reg);
  assert.equal(r.L.lesson_v, "5");
  assert.equal(r.L.n_timed, 5);
  assert.equal(r.enough, true);
  assert.deepEqual(r.est, { state: "loaded", minutes: 20 });
  const [s] = V.overview(small, V.lessonIds(small, null), null);
  assert.equal(s.enough, false); // one timed run
  assert.equal(s.est.state, "unloaded");
  assert.equal(V.estimate({ LESSONS: {} }, "maths-statistics-1").state, "missing");
});

test("names and the live version come from the registry, raw ids without it", () => {
  assert.equal(V.lessonName(reg, "maths-statistics-1"), "Statistics 1");
  assert.equal(V.lessonName(null, "maths-statistics-1"), "maths-statistics-1");
  assert.equal(V.fileVersion(reg, "maths-statistics-1"), "6"); // the lesson file, not its visuals file
  assert.equal(V.fileVersion(null, "maths-statistics-1"), null);
});

test("lessons whose runs are all excluded are still listed, so they can be put back", () => {
  const d = { lessons: [], hidden: [], steps: [], runs: [{ lesson_id: "b-lesson", excluded: true }, { lesson_id: "a-lesson" }] };
  assert.deepEqual(V.lessonIds(d, null), ["a-lesson", "b-lesson"]);
});

test("needs a look: the rules on the real sample", () => {
  const { out, weak } = V.flagsFor(V.select(real, "maths-statistics-1", "latest").steps);
  assert.equal(weak.size, 0);
  assert.deepEqual(rules(out.get("check-1")), ["right"]); // 0 of 6 right
  assert.ok(!out.has("check-2")); // 6 of 6 right
  assert.deepEqual(rules(out.get("A1")), ["right", "asks"]); // 2 asks over 6 visits
  assert.deepEqual(rules(out.get("B3")), ["right", "stopped"]); // 1 of 6 stopped there
  assert.deepEqual(rules(out.get("intro")), ["slow"]); // long on screen against the other "next" steps
  assert.equal(out.get("intro").why[0].basis, "screen");
  assert.deepEqual([...out.keys()].slice(0, 3), ["intro", "check-1", "A0"]); // lesson order
});

test("a question step is timed on the question, not its teaching lead-in", () => {
  const steps = V.select(real, "maths-statistics-1", "latest").steps;
  const a1 = steps.find((s) => s.step_id === "A1");
  assert.ok(a1.median_answer_s > 2000 && a1.median_question_s < 30);
  assert.equal(V.judgeTime(a1), a1.median_question_s);
  assert.ok(!rules(V.flagsFor(steps).out.get("A1")).includes("slow"));
  // Without question times recorded, the long time to answer is what's judged, and it stands out.
  const old = steps.map((s) => (s.step_id === "A1" ? { ...s, n_question_time: 0 } : s));
  const slow = V.flagsFor(old).out.get("A1").why.find((w) => w.rule === "slow");
  assert.equal(slow.basis, "answer");
  assert.equal(slow.time, a1.median_answer_s);
});

test("rules on fewer than 5 observations go under too few to judge", () => {
  const { out, weak } = V.flagsFor(V.select(small, "maths-statistics-1", "latest").steps);
  assert.equal(out.size, 0);
  assert.deepEqual(rules(weak.get("A1")), ["right", "asks"]);
  assert.ok(weak.get("A1").why.every((w) => w.n < V.LOW));
});

test("left without an answer: 15% or more of those who reached it", () => {
  const s = { step_id: "q", pos: 0, kind: "type", n_reached: 6, n_unanswered: 1, n_scored: 5, n_right: 5, total_asks: 0, n_left_first: 0, median_unanswered_s: 40 };
  assert.deepEqual(rules(V.flagsFor([s]).out.get("q")), ["unanswered"]);
  assert.equal(V.flagsFor([{ ...s, n_reached: 7 }]).out.size, 0); // 1 of 7 is under 15%
});

test("spots the missing-function error, not other errors", () => {
  assert.ok(V.isMissingFunction({ code: "PGRST202", message: "x" }));
  assert.ok(V.isMissingFunction({ code: "42883", message: "x" }));
  assert.ok(V.isMissingFunction({ message: "Could not find the function public.admin_lesson_stats(include_admin, include_sim, p_lesson) in the schema cache" }));
  assert.ok(!V.isMissingFunction({ code: "P0001", message: "Only admins can read lesson stats." }));
});
