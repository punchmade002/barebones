const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createLessonTracker, lessonVersion, TICK_MS, FLUSH_MS, IDLE_MS, RING_KEY, RING_RUNS, PENDING_PREFIX, TEST_KEY, CLAIM_KEY, MAX_PENDING_STEPS } = require("../lesson-tracker.js");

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
function harness({ user = "u1", online = true, keepalive = null } = {}) {
  const shared = { clock: Date.UTC(2026, 11, 15, 10, 0, 0), storage: memoryStorage(), session: memoryStorage(), ids: 0 };
  const state = { user, online, visible: true, sent: [], calls: 0, beacons: [] };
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
      sendKeepalive: keepalive && ((payload) => { state.beacons.push(JSON.parse(JSON.stringify(payload))); return keepalive(); }),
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

test("the redo round's visit is attempt 2, a skipped step is marked, and a refresher run says so", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  const runId = t.startRun({ lessonId: "maths-statistics-1", refresh: true });
  t.showStep(step("c1", "choice"));
  t.pick(0, "not");
  t.leaveStep();
  t.skipStep(step("extra", "type", 1, 2));
  t.showStep(step("c1", "choice", 2));
  t.pick(1, "right");
  t.leaveStep();
  const s = h.pending().steps;
  assert.deepEqual(s.map((e) => [e.seq, e.step_id, e.attempt, e.skipped, e.outcome]),
    [[0, "c1", 1, false, "not"], [1, "extra", 1, true, null], [2, "c1", 2, false, "right"]]);
  assert.equal(s[1].part, "2");
  assert.equal(h.pending().runs[runId].refresh, true);
  assert.equal("short" in h.pending().runs[runId], false);
});

test("a choice keeps the option picked and its outcome (a prediction with no right option: none); a typed step keeps Bear's verdict", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("guess", "choice"));
  h.wait(5000);
  t.pick(3, null); // a prediction: no right option
  t.leaveStep();
  t.showStep(step("check-2", "choice"));
  t.pick(0, "right"); // an unscored check: bear-chat passes the right option's verdict for the stats only
  t.leaveStep();
  t.showStep(step("try", "type"));
  t.answered();
  t.outcome({ outcome: "not" }); // the app nulls it on screen afterwards; the tracker has it already
  t.leaveStep();
  t.showStep(step("boxes", "questions"));
  t.answered();
  t.outcome({ outcome: "partly", got: 6, of: 10 });
  t.leaveStep();
  const [guess, check, tried, boxes] = h.pending().steps;
  assert.equal(guess.picked, 3);
  assert.equal(guess.outcome, null);
  assert.deepEqual([check.picked, check.outcome], [0, "right"]);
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

test("app.html and every subject page load the tracker before Bear, at the same versions", () => {
  const root = path.join(__dirname, "..");
  const pages = ["app.html", ...fs.readdirSync(path.join(root, "app")).filter((d) => fs.existsSync(path.join(root, "app", d, "index.html"))).map((d) => `app/${d}/index.html`)];
  assert.ok(pages.length > 10);
  const versions = (html) => [/lesson-tracker\.js\?v=(\d+)/.exec(html)?.[1], /bear-chat\.js\?v=(\d+)/.exec(html)?.[1]];
  const want = versions(fs.readFileSync(path.join(root, "app.html"), "utf8"));
  for (const page of pages) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    const tracker = html.indexOf("lesson-tracker.js?v=");
    assert.ok(tracker > 0 && tracker < html.indexOf("bear-chat.js?v="), page);
    assert.deepEqual(versions(html), want, page);
  }
});

test("every ~30 s send also carries the step on screen as it stands, so the server knows where the student is", async () => {
  const h = harness();
  const t = h.tracker;
  const runId = t.startRun({ lessonId: "maths-statistics-1" });
  t.markInput();
  t.showStep(step("one"));
  h.wait(FLUSH_MS + TICK_MS);
  await flushed();
  const open = h.sentSteps().filter((s) => s.step_id === "one");
  assert.equal(open.length, 1);
  assert.equal(open[0].run_id, runId);
  assert.ok(open[0].active_ms_after > 0 && open[0].active_ms_after <= open[0].wall_ms);
  // Hidden: hiding sends it once more; the sends after that add no copy while it stays hidden.
  h.state.visible = false;
  t.visibilityChanged();
  await flushed();
  const copies = () => h.sentSteps().filter((s) => s.step_id === "one").length;
  const afterHide = copies();
  assert.equal(afterHide, 2);
  h.wait(FLUSH_MS * 3);
  await flushed();
  assert.equal(copies(), afterHide);
});

test("every send carries the browser's clock (sent_at) so the server can correct a fast or slow one", async () => {
  const h = harness();
  h.tracker.startRun({ lessonId: "maths-statistics-1" });
  h.tracker.showStep(step("one"));
  h.advance(2000);
  h.tracker.leaveStep();
  await flushed();
  assert.ok(h.state.sent.length > 0);
  for (const p of h.state.sent) assert.equal(p.sent_at, new Date(h.shared.clock).toISOString());
});

test("hidden or closed: the open run goes at once with a keepalive request, and stays queued in case it didn't land", async () => {
  const h = harness({ keepalive: () => true });
  const t = h.tracker;
  const runId = t.startRun({ lessonId: "maths-statistics-1" });
  await flushed();
  t.showStep(step("one"));
  h.advance(3000);
  t.leaveStep();
  await flushed();
  t.showStep(step("two", "choice"));
  h.wait(5000);
  const calls = h.state.calls;
  t.pageHide();
  assert.equal(h.state.beacons.length, 1); // started synchronously, in the pagehide handler
  assert.equal(h.state.calls, calls); // and the ordinary send (which an unload cancels) wasn't used
  const [b] = h.state.beacons;
  assert.equal(b.runs.length, 1);
  assert.equal(b.runs[0].run.run_id, runId);
  assert.deepEqual(b.runs[0].steps.map((s) => s.step_id), ["two"]);
  assert.equal(b.runs[0].steps[0].active_ms_after, 5000);
  assert.ok(b.sent_at);
  assert.ok(JSON.stringify(b).length < 60000);
  assert.deepEqual(h.pending().steps.map((s) => s.step_id), ["two"]); // still queued
  // Hiding the tab does the same.
  h.tracker = h.page();
  assert.equal(h.tracker.resume(runId), true);
  h.state.visible = false;
  h.tracker.visibilityChanged();
  assert.equal(h.state.beacons.length, 2);
});

test("with no keepalive request possible, hiding falls back to the ordinary send", async () => {
  const h = harness({ keepalive: () => false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("one"));
  h.wait(5000);
  h.state.visible = false;
  t.visibilityChanged();
  await flushed();
  assert.equal(h.state.beacons.length, 1);
  assert.deepEqual(h.sentSteps().map((s) => s.step_id), ["one"]);
});

test("a duplicated tab doesn't carry on with the open run; a reload or a page that's gone does", () => {
  const h = harness({ online: false });
  const original = h.tracker;
  const runId = original.startRun({ lessonId: "maths-statistics-1" });
  original.showStep(step("one"));
  h.wait(5000);
  // Duplicate Tab: a second page with a copy of the tab's sessionStorage, while the first is still open.
  const copy = h.page();
  assert.equal(copy.resume(runId), false);
  copy.leaveStep(); // its lesson calls go nowhere
  copy.endRun("stopped");
  h.wait(5000);
  original.leaveStep();
  original.showStep(step("two"));
  original.leaveStep();
  assert.deepEqual(h.pending().steps.map((s) => [s.seq, s.step_id]), [[0, "one"], [1, "two"]]);
  assert.equal(h.pending().runs[runId].status, "open"); // the copy's Stop didn't stop it
  // A page that died without pagehide: its claim goes stale, then the run can be taken.
  const later = h.page();
  assert.equal(later.resume(runId), false);
  h.advance(TICK_MS * 5);
  assert.equal(later.resume(runId), true);
  // pagehide releases it at once (a reload).
  later.pageHide();
  const reloaded = h.page();
  assert.equal(reloaded.resume(runId), true);
  reloaded.endRun("done");
  assert.equal(JSON.parse(h.shared.storage.getItem(CLAIM_KEY) || "{}")[runId], undefined);
});

test("storage stays bounded: the queue keeps the newest steps, and runs the server would refuse (over 30 days) go", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  const old = t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("a"));
  t.leaveStep();
  t.endRun("stopped");
  h.advance(31 * 24 * 3600 * 1000);
  t.startRun({ lessonId: "maths-statistics-1" });
  for (let i = 0; i < MAX_PENDING_STEPS + 50; i++) { t.showStep(step(`s${i}`)); t.leaveStep(); }
  const p = h.pending();
  assert.equal(p.steps.length, MAX_PENDING_STEPS);
  assert.equal(p.steps.at(-1).step_id, `s${MAX_PENDING_STEPS + 49}`);
  assert.equal(p.runs[old], undefined);
  assert.ok(p.steps.every((s) => s.run_id !== old));
});

test("the local ring is also cut by size, oldest run first", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  for (let r = 0; r < 3; r++) {
    t.startRun({ lessonId: "maths-statistics-1" });
    for (let i = 0; i < 400; i++) { t.showStep(step(`s${i}`)); t.leaveStep(); }
    t.endRun("done");
  }
  const raw = h.shared.storage.getItem(RING_KEY);
  assert.ok(raw.length <= 400000, String(raw.length));
  const ring = JSON.parse(raw);
  assert.ok(ring.length >= 1 && ring.length < 3);
  assert.equal(ring.at(-1).steps.length, 400);
});

test("time before the question comes up is kept apart from time answering it; a 'next' step has none", () => {
  const h = harness({ online: false });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("A0", "next"));
  h.wait(20000);
  t.taskShown(); // ignored on a 'next' step
  t.leaveStep();
  t.showStep(step("A1", "choice"));
  h.wait(30000); // reading two paragraphs
  t.beat();
  t.taskShown();
  h.wait(10000); // the render calls it again: first call wins
  t.taskShown();
  h.wait(5000);
  t.pick(1, "right");
  h.wait(8000);
  t.leaveStep();
  t.showStep(step("A2", "type")); // a reload lost the render call: answering marks the question as up
  h.wait(12000);
  t.answered();
  t.leaveStep();
  const [a0, a1, a2] = h.pending().steps;
  assert.equal(a0.active_ms_to_task, null);
  assert.deepEqual([a1.active_ms_to_task, a1.active_ms_to_answer, a1.active_ms_after], [30000, 45000, 8000]);
  assert.deepEqual([a2.active_ms_to_task, a2.active_ms_to_answer], [12000, 12000]);
});

test("the question-up time survives a reload", () => {
  const h = harness({ online: false });
  h.tracker.startRun({ lessonId: "maths-statistics-1" });
  h.tracker.showStep(step("A1", "choice"));
  h.wait(15000);
  h.tracker.taskShown();
  h.tracker.pageHide();
  h.tracker = h.page();
  assert.equal(h.tracker.resume(), true);
  h.wait(5000);
  h.tracker.pick(0, "not");
  h.tracker.leaveStep();
  const a1 = h.pending().steps.filter((s) => s.step_id === "A1").at(-1);
  assert.equal(a1.active_ms_to_task, 15000);
});

// bear-chat.js hooks: their order is what keeps the outcomes right, and no test would see a hook moved below the
// line that hides an unscored step's verdict. Checked on the source.
test("bear-chat.js takes each outcome before the app hides or scores it, and ends the run before the lesson goes", () => {
  const src = fs.readFileSync(path.join(__dirname, "..", "bear-chat.js"), "utf8");
  const at = (needle, from = 0) => { const i = src.indexOf(needle, from); assert.ok(i >= 0, `missing: ${needle}`); return i; };
  // request(): the marking reply. track("outcome") before the unscored nulling and before award().
  const req = at("async function request()");
  const outcome = at('track("outcome"', req);
  assert.ok(outcome < at("if (x?.unscored) verdict = score = null", req));
  assert.ok(outcome < at("award(", req));
  // lessonPick: track("pick") before award().
  const pickFn = at("function lessonPick(");
  assert.ok(at('track("pick"', pickFn) < at("award(", pickFn));
  // An unscored check still records right/not from the lesson file's right option (the screen shows no verdict).
  assert.ok(at("x.task.options.findIndex((opt) => opt.right)", pickFn) < at('track("pick"', pickFn));
  // The stage tells the tracker when the question comes up.
  assert.match(src, /if \(done && t\.type !== "next"\) track\("taskShown"\)/);
  // send(): an Ask Bear question is counted only when the student sent it (not an automatic send).
  assert.match(src, /if \(lesson && !auto\) track\("ask"\)/);
  // lessonEnd, the unmount and "fresh": endRun before lesson = null.
  const end = at("function lessonEnd(");
  assert.ok(at('track("endRun"', end) < at("lesson = null", end));
  const fresh = at('act === "fresh"');
  assert.ok(at('track("endRun"', fresh) < at("lesson = null", fresh));
  const unmountEnd = at('track("endRun", "stopped");');
  assert.ok(unmountEnd < at("lesson = null", unmountEnd));
  // The keepalive send is wired.
  assert.match(src, /sendKeepalive: \(payload\) => Boolean\(window\.BarebonesAuth\?\.recordLessonEventsKeepalive\?\.\(payload\)\)/);
});

test("auth.js clears this browser's lesson runs on sign-out", () => {
  const src = fs.readFileSync(path.join(__dirname, "..", "auth.js"), "utf8");
  const signOut = src.indexOf("async function signOut(");
  const next = src.indexOf("async function", signOut + 10);
  assert.ok(src.slice(signOut, next).includes('localStorage.removeItem("bb-lesson-runs-v1")'));
});

test("while sends are failing (backing off), hiding the tab doesn't fire keepalive requests either", async () => {
  const h = harness({ online: false, keepalive: () => true });
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.showStep(step("one"));
  t.leaveStep(); // an ordinary send fails: backing off
  await flushed();
  t.showStep(step("two"));
  h.advance(2000);
  h.state.visible = false;
  t.visibilityChanged();
  assert.equal(h.state.beacons.length, 0);
  h.state.visible = true;
  t.visibilityChanged();
  h.advance(20 * 60 * 1000); // past the longest wait
  h.state.visible = false;
  t.visibilityChanged();
  assert.equal(h.state.beacons.length, 1);
});

test("a tab left open and untouched stops sending the step on screen once idle", async () => {
  const h = harness();
  const t = h.tracker;
  t.startRun({ lessonId: "maths-statistics-1" });
  t.markInput();
  t.showStep(step("one"));
  h.wait(IDLE_MS + FLUSH_MS);
  await flushed();
  const calls = h.state.calls;
  h.wait(FLUSH_MS * 10);
  await flushed();
  assert.equal(h.state.calls, calls);
  t.markInput(); // back: it goes again on the next send
  h.wait(FLUSH_MS + TICK_MS);
  await flushed();
  assert.ok(h.state.calls > calls);
});
