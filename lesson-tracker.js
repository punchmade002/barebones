/* Bear lesson run tracker.
   One event per step visit of a Bear lesson (bear-chat.js): active time on the
   screen before and after answering, wall-clock time, paragraphs tapped
   through, how the answer went (right / partly / not, a box score, the option
   picked) and how many questions were asked of Bear there. Never the typed
   answer. Plus a run record per lesson (done / stopped / open).

   Active time: tab visible and some input in the last IDLE_MS (5 minutes: a
   maths student can work in a copybook for minutes without touching the
   browser), settled at every step event as well as every tick, so a short
   step isn't rounded to the tick. A long gap between ticks (sleep, a frozen
   tab) isn't counted.

   Events queue in localStorage per account and go every ~30 s, when a step
   ends, and when the tab is hidden or closed, through record_lesson_events()
   (supabase/lesson-runs.sql), which upserts by run and by (run, seq). A failed
   send keeps the queue and backs off; the next visit retries. When the tab is
   hidden or closed the open step is queued as it stands, so a run that's
   abandoned still says where it stopped; the final version replaces it.
   The last RING_RUNS runs also stay in localStorage (bb-lesson-runs-v1)
   whatever happens to sending, so this browser's own runs can be read. */
(function () {
  const TICK_MS = 5000;
  const FLUSH_MS = 30000;
  const IDLE_MS = 5 * 60 * 1000;
  const MAX_TICK_MS = TICK_MS * 3; // a longer gap between ticks: the machine slept or the tab was frozen
  const MAX_BACKOFF_MS = 15 * 60 * 1000;
  const BATCH_STEPS = 60; // record_lesson_events saves at most 60 steps and 30 runs per call
  const BATCH_RUNS = 30;
  const MAX_PENDING_STEPS = 3000;
  const RING_RUNS = 30;
  const PENDING_PREFIX = "bb-lesson-pending-v1:";
  const RING_KEY = "bb-lesson-runs-v1";
  const LIVE_KEY = "bb-lesson-live-v1"; // sessionStorage: the open run, so a reload carries on with it
  const TEST_KEY = "bb_lesson_tracker_test";

  // The ?v= of the lesson's own file in lessons/index.js (not its -visuals file), as text.
  function lessonVersion(id, files) {
    const esc = String(id).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(^|/)${esc}\\.js\\?(?:.*&)?v=([^&#]+)`);
    for (const f of files || []) {
      const m = String(f).match(re);
      if (m) return m[2];
    }
    return "";
  }

  // The same split as the app's phone rule (max-width: 640px); a wider screen whose main pointer is a finger is a tablet.
  function deviceKind(win = typeof window !== "undefined" ? window : null) {
    try {
      if (win.matchMedia("(max-width: 640px)").matches) return "mobile";
      if (win.matchMedia("(pointer: coarse)").matches) return "tablet";
      return "desktop";
    } catch (error) {
      return null;
    }
  }

  function memoryStorage() {
    const memory = new Map();
    return {
      getItem: (k) => (memory.has(k) ? memory.get(k) : null),
      setItem: (k, v) => memory.set(k, String(v)),
      removeItem: (k) => memory.delete(k),
    };
  }

  function safeStorage(name) {
    try {
      const s = window[name];
      s.getItem("x");
      return s;
    } catch (error) {
      return memoryStorage();
    }
  }

  function randomUuid() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  function createLessonTracker(options = {}) {
    const {
      send, // async ({ runs: [{ run, steps }] }) => void; throws when it didn't land
      getUserId = () => null, // the signed-in account, or null
      storage = memoryStorage(), // localStorage: the send queue and the ring of recent runs
      session = memoryStorage(), // sessionStorage: the open run, for a reload
      now = () => Date.now(),
      isVisible = () => typeof document === "undefined" || document.visibilityState === "visible",
      uuid = randomUuid,
      device = () => null,
      isTest = () => storage.getItem(TEST_KEY) === "1",
    } = options;

    let run = null; // the run record being played
    let owner = null; // the account it's queued under, bound when known
    let seq = 0; // the next visit's number
    let visit = null; // the open step visit
    let lastTick = now();
    let lastInput = now();
    let visible = isVisible();
    let lastFlush = now();
    let flushing = null;
    let again = false; // something new was queued while a send was out
    let failures = 0;
    let retryAt = 0;

    const read = (store, key, fallback) => {
      try {
        const v = JSON.parse(store.getItem(key) || "null");
        return v == null ? fallback : v;
      } catch (error) {
        return fallback;
      }
    };
    const write = (store, key, value) => {
      try {
        if (value == null) store.removeItem(key);
        else store.setItem(key, JSON.stringify(value));
      } catch (error) {
        // Storage full or blocked: this part isn't kept.
      }
    };
    const iso = (t) => new Date(t).toISOString();
    const stepKey = (s) => `${s.run_id}:${s.seq}`;

    // ── Active time ──
    // Credit the time since the last settle to the open visit: only while the tab was visible, and only up to IDLE_MS
    // after the last input.
    function settle() {
      const t = now();
      const start = lastTick;
      const elapsed = t - start;
      lastTick = t;
      const wasVisible = visible;
      visible = isVisible();
      if (!visit || elapsed <= 0 || elapsed > MAX_TICK_MS || !wasVisible) return;
      const credit = Math.min(t, lastInput + IDLE_MS) - start;
      if (credit > 0) visit.active += Math.min(credit, elapsed);
    }

    function markInput() {
      const t = now();
      if (t - lastInput > IDLE_MS) settle(); // back from idle: settle the idle stretch first, so it isn't counted
      lastInput = t;
    }

    // ── Storage ──
    // Only this page's own run is written: a page with no lesson (home, another subject) must leave a run open in this
    // tab alone, so the lesson's page can carry on with it. endRun removes it.
    function saveLive(dropId = null) {
      if (!run && !dropId) return;
      const live = read(session, LIVE_KEY, {});
      if (dropId) delete live[dropId];
      if (run) live[run.run_id] = { run, owner, seq, visit };
      write(session, LIVE_KEY, Object.keys(live).length ? live : null);
    }

    function readPending(userId) {
      const p = read(storage, PENDING_PREFIX + userId, null);
      return p && typeof p === "object" && p.runs && Array.isArray(p.steps) ? p : { runs: {}, sent: {}, steps: [] };
    }
    function writePending(userId, p) {
      // A run record is dropped once its latest version was sent and none of its steps wait.
      const waiting = new Set(p.steps.map((s) => s.run_id));
      for (const id of Object.keys(p.runs)) {
        if (!waiting.has(id) && p.sent?.[id] === JSON.stringify(p.runs[id])) { delete p.runs[id]; delete p.sent[id]; }
      }
      for (const id of Object.keys(p.sent || {})) if (!p.runs[id]) delete p.sent[id];
      if (p.steps.length > MAX_PENDING_STEPS) p.steps = p.steps.slice(-MAX_PENDING_STEPS);
      write(storage, PENDING_PREFIX + userId, Object.keys(p.runs).length || p.steps.length ? p : null);
    }
    function pendingAdd(userId, record, step) {
      if (!userId) return;
      const p = readPending(userId);
      p.sent ||= {};
      p.runs[record.run_id] = record;
      if (step) {
        const i = p.steps.findIndex((s) => stepKey(s) === stepKey(step));
        if (i >= 0) p.steps[i] = step; // a later version of the same visit replaces it
        else p.steps.push(step);
      }
      writePending(userId, p);
    }

    function readRing() {
      const r = read(storage, RING_KEY, []);
      return Array.isArray(r) ? r : [];
    }
    function ringAdd(record, step) {
      const ring = readRing();
      let entry = ring.find((e) => e?.run?.run_id === record.run_id);
      if (!entry) { entry = { run: record, steps: [] }; ring.push(entry); }
      entry.run = record;
      if (step) {
        const i = entry.steps.findIndex((s) => s.seq === step.seq);
        if (i >= 0) entry.steps[i] = step;
        else entry.steps.push(step);
      }
      write(storage, RING_KEY, ring.slice(-RING_RUNS));
    }

    // The account isn't always known when a run starts (auth still loading): once it is, what the run has so far
    // moves into that account's queue.
    function bindOwner() {
      if (owner || !run) return;
      owner = getUserId() || null;
      if (!owner) return;
      const entry = readRing().find((e) => e?.run?.run_id === run.run_id);
      pendingAdd(owner, run);
      for (const s of entry?.steps || []) pendingAdd(owner, run, s);
    }

    function queue(step) {
      if (!run) return;
      ringAdd(run, step);
      bindOwner();
      pendingAdd(owner, run, step);
    }

    // ── The step event ──
    function eventOf(v) {
      const answered = v.answerActive != null;
      const next = v.kind === "next";
      return {
        run_id: run.run_id,
        seq: v.seq,
        lesson_id: run.lesson_id,
        lesson_v: run.lesson_v,
        step_id: v.step_id,
        part: v.part,
        kind: v.kind,
        attempt: v.attempt,
        skipped: Boolean(v.skipped),
        shown_at: v.shown_at,
        // Unanswered (left, stopped or still open): null, and all of its time is in active_ms_after.
        active_ms_to_answer: next || !answered ? null : Math.round(v.answerActive),
        active_ms_after: Math.round(next || !answered ? v.active : v.active - v.answerActive),
        wall_ms: Math.max(0, Math.round(now() - v.shownMs)),
        beats: v.beats,
        outcome: v.outcome,
        got: v.got,
        of: v.of,
        picked: v.picked,
        asks: v.asks,
      };
    }

    function closeVisit() {
      if (!visit || !run) return;
      queue(eventOf(visit));
      visit = null;
    }

    // ── What bear-chat.js calls ──
    function startRun({ lessonId, lessonV = "", sim = false, short = false }) {
      if (run) endRun("stopped");
      settle();
      const t = now();
      run = {
        run_id: uuid(),
        lesson_id: String(lessonId),
        lesson_v: String(lessonV ?? ""),
        started_at: iso(t),
        ended_at: null,
        status: "open",
        short: Boolean(short),
        sim: Boolean(sim),
        device: device() || null,
        test: Boolean(isTest()),
      };
      owner = null;
      seq = 0;
      visit = null;
      queue(null);
      saveLive();
      return run.run_id;
    }

    // After a reload: carry on with the run the lesson was on. Time while the page was gone isn't active time.
    function resume(runId) {
      if (run?.run_id === runId) return true;
      const entry = read(session, LIVE_KEY, {})[runId];
      if (!entry?.run) return false;
      ({ run, owner, seq } = entry);
      visit = entry.visit || null;
      lastTick = now();
      visible = isVisible();
      bindOwner();
      return true;
    }

    function showStep({ stepId, part = null, kind, attempt = 1 }) {
      if (!run) return;
      settle();
      closeVisit(); // shouldn't be open; if it is, it's kept rather than lost
      const t = now();
      visit = {
        seq: seq++, step_id: String(stepId), part: part == null ? null : String(part), kind, attempt,
        shown_at: iso(t), shownMs: t, active: 0, answerActive: null,
        beats: 0, outcome: null, got: null, of: null, picked: null, asks: 0,
      };
      saveLive();
    }

    function beat() {
      if (!visit) return;
      visit.beats++;
      saveLive();
    }

    // The student submitted an answer (a typed answer, the boxes, a tapped option): the clock to answer stops here,
    // not when Bear's marking comes back.
    function answered() {
      if (!visit) return;
      settle();
      if (visit.answerActive == null) visit.answerActive = visit.active;
      saveLive();
    }

    // Bear's verdict, taken before the app hides it on an unscored step. got/of for marked boxes.
    function outcome({ outcome: verdict = null, got = null, of = null } = {}) {
      if (!visit) return;
      if (visit.answerActive == null) answered();
      visit.outcome = verdict || null;
      visit.got = got ?? null;
      visit.of = of ?? null;
      saveLive();
    }

    function pick(index, verdict = null) {
      if (!visit) return;
      answered();
      visit.picked = Number.isInteger(index) ? index : null;
      visit.outcome = verdict || null;
      saveLive();
    }

    function ask() {
      if (!visit) return;
      visit.asks++;
      saveLive();
    }

    function leaveStep({ short = false } = {}) {
      if (!run) return;
      settle();
      if (short && !run.short) { run.short = true; queue(null); }
      closeVisit();
      saveLive();
      flush();
    }

    // An optional step passed over in short mode.
    function skipStep({ stepId, part = null, kind }) {
      if (!run) return;
      const t = now();
      queue({
        run_id: run.run_id, seq: seq++, lesson_id: run.lesson_id, lesson_v: run.lesson_v,
        step_id: String(stepId), part: part == null ? null : String(part), kind, attempt: 1, skipped: true,
        shown_at: iso(t), active_ms_to_answer: null, active_ms_after: 0, wall_ms: 0, beats: 0,
        outcome: null, got: null, of: null, picked: null, asks: 0,
      });
      saveLive();
    }

    function endRun(status, { short = false } = {}) {
      if (!run) return;
      settle();
      closeVisit();
      if (short) run.short = true;
      run = { ...run, status: status === "done" ? "done" : "stopped", ended_at: iso(now()) };
      queue(null);
      const id = run.run_id;
      run = null;
      owner = null;
      visit = null;
      saveLive(id);
      flush();
    }

    // The tab is being hidden or closed: settle, and queue the open step as it stands.
    function snapshot() {
      settle();
      if (run && visit) queue(eventOf(visit));
      saveLive();
    }

    function tick() {
      settle();
      if (run) saveLive();
      if (now() - lastFlush >= FLUSH_MS) flush();
    }

    function visibilityChanged() {
      settle(); // the stretch before the change counts as it was
      if (visible) markInput();
      else { snapshot(); flush(); }
    }

    function pageHide() {
      snapshot();
      flush();
    }

    // ── Sending ──
    async function flush() {
      if (flushing) { again = true; return flushing; }
      again = false;
      lastFlush = now();
      if (now() < retryAt) return;
      bindOwner();
      const userId = getUserId();
      if (!userId) return;
      const p = readPending(userId);
      const steps = p.steps.slice(0, BATCH_STEPS);
      const ids = [...new Set(steps.map((s) => s.run_id))];
      for (const id of Object.keys(p.runs)) if (!ids.includes(id) && p.sent?.[id] !== JSON.stringify(p.runs[id])) ids.push(id);
      const runIds = ids.filter((id) => p.runs[id]).slice(0, BATCH_RUNS);
      if (!runIds.length) return;
      const batch = runIds.map((id) => ({ run: p.runs[id], steps: steps.filter((s) => s.run_id === id) }));
      const sentRuns = Object.fromEntries(runIds.map((id) => [id, JSON.stringify(p.runs[id])]));
      const sentSteps = new Map(batch.flatMap((b) => b.steps).map((s) => [stepKey(s), JSON.stringify(s)]));

      flushing = (async () => {
        try {
          await send({ runs: batch });
          failures = 0;
          retryAt = 0;
          // Take off what was sent; anything added or changed while the request was out stays.
          const latest = readPending(userId);
          latest.sent ||= {};
          latest.steps = latest.steps.filter((s) => sentSteps.get(stepKey(s)) !== JSON.stringify(s));
          for (const [id, json] of Object.entries(sentRuns)) if (latest.runs[id]) latest.sent[id] = json;
          writePending(userId, latest);
        } catch (error) {
          // Not signed in, offline, or the RPC isn't there yet: keep it all, and wait longer before the next try.
          failures++;
          retryAt = now() + Math.min(FLUSH_MS * 2 ** failures, MAX_BACKOFF_MS);
        } finally {
          flushing = null;
        }
        if (again) await flush();
      })();
      return flushing;
    }

    return {
      startRun, resume, showStep, beat, answered, outcome, pick, ask, leaveStep, skipStep, endRun,
      tick, markInput, visibilityChanged, pageHide, flush,
      readPending, readRing,
      currentRunId: () => run?.run_id || null,
    };
  }

  function startLessonTracker(options = {}) {
    const tracker = createLessonTracker({
      storage: safeStorage("localStorage"),
      session: safeStorage("sessionStorage"),
      device: () => deviceKind(window),
      ...options,
    });
    ["pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach((type) => {
      window.addEventListener(type, tracker.markInput, { passive: true, capture: true });
    });
    document.addEventListener("visibilitychange", tracker.visibilityChanged);
    window.addEventListener("pagehide", tracker.pageHide);
    setInterval(tracker.tick, TICK_MS);
    return tracker;
  }

  const api = { createLessonTracker, startLessonTracker, lessonVersion, deviceKind, TICK_MS, FLUSH_MS, IDLE_MS, RING_KEY, RING_RUNS, PENDING_PREFIX, TEST_KEY };
  if (typeof window !== "undefined") window.BarebonesLessonTracker = api;
  if (typeof module !== "undefined") module.exports = api;
})();
