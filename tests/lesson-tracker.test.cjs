const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createLessonTracker, lessonVersion, TICK_MS, IDLE_MS, RING_KEY, RING_RUNS, PENDING_PREFIX, TEST_KEY } = require("../lesson-tracker.js");

function memoryStorage() {
  const map = new Map();
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
    map,
  };
}

const flushed = async () => { for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r)); };

// A page with the tracker on it. Pages made from the same harness share localStorage and sessionStorage (a reload).
function harness({ user = "u1", online = true } = {}) {
  const shared = { clock: Date.UTC(2026, 11, 15, 10, 0, 0), storage: memoryStorage(), session: memoryStorage(), ids: 0 };
  const state = { user, online, visible: true, sent: [], calls: 0 };
  function page() {
    return createLessonTracker({
      now: () => shared.clock,
      storage: shared.storage,
      session: shared.session,
      isVisible: () => state.visible,
      getUserId: () => state.user,
      uuid: () => `00000000-0000-4000-8000-${String(++shared.ids).padStart(12, "0")}`,
      device: () => "desktop",
      send: async (payload) => {
        state.calls++;
        if (!state.online) throw new Error("offline");
        state.sent.push(JSON.parse(JSON.stringify(payload)));
      },
    });
  }
  const h = {
    shared, state, page,
    tracker: page(),
    advance(ms) { shared.clock += ms; },
    // ms of time passing with the page's 5 s ticks running.
    wait(ms) {
      while (ms > 0) {
        const d = Math.min(TICK_MS, ms);
        shared.clock += d;
        ms -= d;
        h.tracker.tick();
      }
    },
    pending(u = "u1") { return h.tracker.readPending(u); },
    sentSteps() { return state.sent.flatMap((p) => p.runs.flatMap((r) => r.steps)); },
    sentRuns() { return state.sent.flatMap((p) => p.runs.map((r) => r.run)); },
  };
  return h;
}

const step = (stepId, kind = "next", attempt = 1, part = 1) => ({ stepId, kind, attempt, part });

test("active time leaves out a hidden tab and idle time past 5 minutes; wall time keeps everything", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1", lessonV: "4" });
  t.markInput();
  t.showStep(step("intro"));
  h.wait(20000); // 20 s reading
  h.state.visible = false;
  t.visibilityChanged();
  h.wait(60000); // another tab for a minute
  h.state.visible = true;
  t.visibilityChanged();
  h.wait(10000);
  t.markInput();
  h.wait(8 * 60 * 1000); // 8 minutes in the copybook, no input: the first 5 count
  t.markInput();
  h.wait(5000);
  t.leaveStep();
  const [e] = h.pending().steps;
  assert.equal(e.active_ms_after, 20000 + 10000 + IDLE_MS + 5000);
  assert.equal(e.active_ms_to_answer, null); // a 'next' step has nothing to answer
  assert.equal(e.wall_ms, 20000 + 60000 + 10000 + 8 * 60 * 1000 + 5000);
});

test("a step shorter than one tick is still measured, and a sleep gap isn't counted", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("a"));
  h.advance(1300);
  t.leaveStep();
  t.showStep(step("b"));
  h.advance(2 * 60 * 60 * 1000); // laptop lid shut on the step, no tick ran
  t.markInput();
  h.wait(3000);
  t.leaveStep();
  const [a, b] = h.pending().steps;
  assert.equal(a.active_ms_after, 1300);
  assert.equal(b.active_ms_after, 3000);
  assert.equal(b.wall_ms, 2 * 60 * 60 * 1000 + 3000);
});

test("each step visit is queued when it ends, then flushed with its run, and the queue empties", async () => {
  const h = harness({ online: true });
  const t = h.tracker;
  const runId = t.startRun({ lessonId: "maths-statistics-1", lessonV: "4", sim: true });
  t.showStep(step("intro"));
  t.beat();
  t.beat();
  h.wait(4000);
  t.leaveStep();
  t.showStep(step("check", "type"));
  h.wait(6000);
  t.answered();
  h.wait(1000);
  t.outcome({ outcome: "partly" });
  t.ask();
  h.wait(2000);
  t.leaveStep();
  t.endRun("done");
  await flushed();
  const steps = h.sentSteps();
  assert.deepEqual(steps.map((s) => [s.seq, s.step_id, s.kind]), [[0, "intro", "next"], [1, "check", "type"]]);
  assert.equal(steps[0].beats, 2);
  assert.equal(steps[1].active_ms_to_answer, 6000);
  assert.equal(steps[1].active_ms_after, 3000);
  assert.equal(steps[1].outcome, "partly");
  assert.equal(steps[1].asks, 1);
  for (const s of steps) {
    assert.equal(s.run_id, runId);
    assert.equal(s.lesson_id, "maths-statistics-1");
    assert.equal(s.lesson_v, "4");
    assert.ok(!("answer" in s) && !("text" in s)); // never the typed answer
  }
  const last = h.sentRuns().filter((r) => r.run_id === runId).at(-1);
  assert.equal(last.status, "done");
  assert.ok(last.ended_at);
  assert.equal(last.sim, true);
  assert.equal(last.device, "desktop");
  assert.equal(last.test, false);
  // Every payload stays inside record_lesson_events' limits.
  for (const p of h.state.sent) {
    assert.ok(p.runs.length <= 30);
    assert.ok(p.runs.reduce((n, r) => n + r.steps.length, 0) <= 60);
  }
  assert.equal(h.shared.storage.getItem(PENDING_PREFIX + "u1"), null);
});

test("an abandoned run keeps the steps it reached and the step it stopped on, and the next visit sends them", async () => {
  const h = harness({ online: false });
  const t = h.tracker;
  const runId = t.startRun({ lessonId: "maths-statistics-1" });
  for (const id of ["one", "two"]) { t.showStep(step(id)); h.wait(5000); t.leaveStep(); }
  t.showStep(step("three", "choice"));
  h.wait(7000);
  t.pageHide(); // the tab is closed here
  const p = h.pending();
  assert.deepEqual(p.steps.map((s) => s.step_id), ["one", "two", "three"]);
  assert.equal(p.steps[2].active_ms_to_answer, null); // never answered
  assert.equal(p.steps[2].active_ms_after, 7000);
  assert.equal(p.runs[runId].status, "open");

  // A new visit days later, a new tab (empty sessionStorage), now online.
  h.shared.session.map.clear();
  h.state.online = true;
  h.tracker = h.page();
  await h.tracker.flush();
  assert.deepEqual(h.sentSteps().map((s) => s.step_id), ["one", "two", "three"]);
  assert.equal(h.sentRuns()[0].status, "open");
  assert.equal(h.shared.storage.getItem(PENDING_PREFIX + "u1"), null);
});

test("the final version of a step replaces the snapshot queued when the tab was hidden", async () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("q", "choice"));
  h.wait(5000);
  h.state.visible = false;
  t.visibilityChanged();
  h.state.visible = true;
  t.visibilityChanged();
  h.wait(5000);
  t.pick(2, "right");
  t.leaveStep();
  const steps = h.pending().steps;
  assert.equal(steps.length, 1);
  assert.equal(steps[0].picked, 2);
  assert.equal(steps[0].outcome, "right");
  assert.equal(steps[0].active_ms_to_answer, 10000);
});

test("a reload carries on with the same run, seq and the open step's time", () => {
  const h = harness({ online: false });
  const runId = h.tracker.startRun({ lessonId: "maths-statistics-1" });
  h.tracker.showStep(step("one"));
  h.wait(5000);
  h.tracker.leaveStep();
  h.tracker.showStep(step("two"));
  h.wait(4000);
  h.tracker.pageHide();
  h.advance(3000); // the page reloading
  h.tracker = h.page();
  assert.equal(h.tracker.resume(runId), true);
  h.wait(6000);
  h.tracker.leaveStep();
  const two = h.pending().steps.filter((s) => s.step_id === "two");
  assert.equal(two.length, 1);
  assert.equal(two[0].seq, 1);
  assert.equal(two[0].run_id, runId);
  assert.equal(two[0].active_ms_after, 10000); // not the 3 s the page was gone
  assert.equal(two[0].wall_ms, 13000);
  assert.equal(h.tracker.resume("not-a-run"), false);
});

test("a page with no lesson in the same tab leaves the open run alone, so the lesson's page carries on with it", () => {
  const h = harness({ online: false });
  const runId = h.tracker.startRun({ lessonId: "maths-statistics-1" });
  h.tracker.showStep(step("one"));
  h.wait(5000);
  h.tracker.leaveStep();
  h.tracker.showStep(step("two"));
  h.wait(5000);
  h.tracker.pageHide(); // off to the home page
  h.tracker = h.page(); // home: a tracker with no run
  h.state.visible = false;
  h.tracker.visibilityChanged();
  h.state.visible = true;
  h.tracker.visibilityChanged();
  h.wait(5000);
  h.tracker.pageHide();
  h.tracker = h.page(); // back on the maths page
  assert.equal(h.tracker.resume(runId), true);
  h.wait(2000);
  h.tracker.leaveStep();
  h.tracker.showStep(step("three"));
  h.tracker.leaveStep();
  h.tracker.endRun("done");
  const steps = h.pending().steps;
  assert.deepEqual(steps.map((s) => [s.seq, s.step_id]), [[0, "one"], [1, "two"], [2, "three"]]);
  assert.equal(steps[1].active_ms_after, 7000); // the time on the home page isn't the lesson's
  assert.equal(h.pending().runs[runId].status, "done");
  assert.equal(h.shared.session.getItem("bb-lesson-live-v1"), null); // ended: gone from the tab
});

test("the redo round's visit is attempt 2, and skipped optional steps are marked", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  const runId = t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("c1", "choice"));
  t.pick(0, "not");
  t.leaveStep({ short: true });
  t.skipStep(step("extra", "type", 1, 2));
  t.showStep(step("c1", "choice", 2));
  t.pick(1, "right");
  t.leaveStep();
  const s = h.pending().steps;
  assert.deepEqual(s.map((e) => [e.seq, e.step_id, e.attempt, e.skipped, e.outcome]),
    [[0, "c1", 1, false, "not"], [1, "extra", 1, true, null], [2, "c1", 2, false, "right"]]);
  assert.equal(s[1].part, "2");
  assert.equal(h.pending().runs[runId].short, true);
});

test("an unscored choice keeps the option picked with no outcome; an unscored typed step keeps Bear's verdict", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("guess", "choice"));
  h.wait(5000);
  t.pick(3, null);
  t.leaveStep();
  t.showStep(step("try", "type"));
  t.answered();
  t.outcome({ outcome: "not" }); // the app nulls it on screen afterwards; the tracker has it already
  t.leaveStep();
  t.showStep(step("boxes", "questions"));
  t.answered();
  t.outcome({ outcome: "partly", got: 6, of: 10 });
  t.leaveStep();
  const [guess, tried, boxes] = h.pending().steps;
  assert.equal(guess.picked, 3);
  assert.equal(guess.outcome, null);
  assert.equal(guess.active_ms_to_answer, 5000);
  assert.equal(tried.outcome, "not");
  assert.deepEqual([boxes.got, boxes.of, boxes.outcome], [6, 10, "partly"]);
});

test("time to answer stops at submit, so Bear's marking wait falls in the time after", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("exam", "questions"));
  h.wait(90000);
  t.answered();
  h.wait(25000); // Bear marking
  t.outcome({ outcome: "right", got: 10, of: 10 });
  h.wait(15000); // reading the feedback
  t.leaveStep();
  const [e] = h.pending().steps;
  assert.equal(e.active_ms_to_answer, 90000);
  assert.equal(e.active_ms_after, 40000);
});

test("stopping mid-step, or starting another lesson, closes the open step and the run as stopped", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  const first = t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("one"));
  h.wait(5000);
  const second = t.startRun({ lessonId: "biology-osmosis" });
  t.showStep(step("a"));
  t.endRun("stopped");
  const p = h.pending();
  assert.equal(p.runs[first].status, "stopped");
  assert.equal(p.runs[second].status, "stopped");
  assert.deepEqual(p.steps.map((s) => [s.run_id, s.step_id]), [[first, "one"], [second, "a"]]);
  assert.equal(t.currentRunId(), null);
  t.showStep(step("x")); // no run: nothing
  assert.equal(h.pending().steps.length, 2);
});

test("the test flag marks scripted runs", () => {
  const h = harness({ online: false });
  h.shared.storage.setItem(TEST_KEY, "1");
  const id = h.tracker.startRun({ lessonId: "maths-statistics-1" });
  assert.equal(h.pending().runs[id].test, true);
  h.shared.storage.removeItem(TEST_KEY);
  const id2 = h.tracker.startRun({ lessonId: "maths-statistics-1" });
  assert.equal(h.pending().runs[id2].test, false);
});

test("a failed send keeps the queue, waits before retrying, and sends it all later", async () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("one"));
  h.wait(5000);
  t.leaveStep();
  await flushed();
  assert.ok(h.state.calls >= 1);
  assert.equal(h.pending().steps.length, 1);
  const calls = h.state.calls;
  await t.flush(); // straight away: backing off, no request
  assert.equal(h.state.calls, calls);
  h.state.online = true;
  h.wait(2 * 60 * 1000); // the 30 s ticks retry once the wait is over
  await flushed();
  assert.deepEqual(h.sentSteps().map((s) => s.step_id), ["one"]);
  assert.equal(h.pending().steps.length, 0);
});

test("not signed in: nothing is sent and the run stays in the local ring; signing in mid-run queues what it has", async () => {
  const h = harness({ user: null, online: true });
  const t = h.tracker;
  const id = t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("one"));
  h.wait(5000);
  t.leaveStep();
  await t.flush();
  assert.equal(h.state.calls, 0);
  assert.equal(JSON.parse(h.shared.storage.getItem(RING_KEY))[0].steps.length, 1);
  h.state.user = "u1";
  t.showStep(step("two"));
  t.leaveStep();
  await flushed();
  assert.deepEqual(h.sentSteps().map((s) => s.step_id), ["one", "two"]);
  assert.equal(h.sentRuns()[0].run_id, id);
});

test("big queues go in batches inside the server's limits", async () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  for (let i = 0; i < 130; i++) { t.showStep(step(`s${i}`)); t.leaveStep(); }
  h.state.online = true;
  for (let i = 0; i < 5; i++) { h.advance(20 * 60 * 1000); await h.tracker.flush(); }
  assert.equal(h.sentSteps().length, 130);
  for (const p of h.state.sent) assert.ok(p.runs.reduce((n, r) => n + r.steps.length, 0) <= 60);
  assert.equal(h.pending().steps.length, 0);
});

test("the local ring keeps the last 30 runs whatever happens to sending", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  const ids = [];
  for (let i = 0; i < 35; i++) {
    ids.push(t.startRun({ lessonId: "maths-statistics-1" }));
    t.showStep(step("one"));
    t.leaveStep();
    t.endRun("done");
  }
  const ring = JSON.parse(h.shared.storage.getItem(RING_KEY));
  assert.equal(ring.length, RING_RUNS);
  assert.deepEqual(ring.map((e) => e.run.run_id), ids.slice(-30));
  assert.ok(ring.every((e) => e.steps.length === 1 && e.run.status === "done"));
});

test("lesson_v is the ?v= of the lesson's own file, not its visuals", () => {
  assert.equal(lessonVersion("maths-statistics-1", ["./lessons/maths-statistics-1-visuals.js?v=4", "./lessons/maths-statistics-1.js?v=7"]), "7");
  assert.equal(lessonVersion("biology-bio25-test", ["./lessons/biology-bio25-test.js?v=1"]), "1");
  assert.equal(lessonVersion("x", ["./lessons/y.js?v=2"]), "");
  // Every registered lesson has one.
  global.window = {};
  require("../lessons/index.js");
  const LESSONS = global.window.BarebonesLessons.LESSONS;
  delete global.window;
  for (const [id, l] of Object.entries(LESSONS)) assert.match(lessonVersion(id, l.files), /^\d+$/, id);
});

test("app.html loads the tracker before Bear", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "app.html"), "utf8");
  const tracker = html.indexOf("./lesson-tracker.js?v=");
  assert.ok(tracker > 0 && tracker < html.indexOf("./bear-chat.js?v="));
});
