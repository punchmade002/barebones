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
   send keeps the queue and backs off; the next visit retries. The open step is
   queued as it stands with every ~30 s send and when the tab is hidden or
   closed, so a run that's abandoned still says where it stopped; the final
   version replaces it (the server keeps whichever copy has more wall time).
   Hidden or closed, the open run goes with a keepalive request (sendKeepalive),
   which the browser finishes after the page is gone; it isn't taken off the
   queue, so the next visit sends it again if it didn't land. Each send carries
   the browser's clock (sent_at) so the server can correct a fast or slow one.
   The last RING_RUNS runs also stay in localStorage (bb-lesson-runs-v1)
   whatever happens to sending, so this browser's own runs can be read; auth.js
   clears it on sign-out.
   A tab duplicated while a lesson is open copies sessionStorage, and with it
   the open run: the run is claimed by one page at a time (a heartbeat in
   localStorage), so the copy doesn't carry on with it and goes untracked. */
(function () {
  const TICK_MS = 5000;
  const FLUSH_MS = 30000;
  const IDLE_MS = 5 * 60 * 1000;
  const MAX_TICK_MS = TICK_MS * 3; // a longer gap between ticks: the machine slept or the tab was frozen
  const MAX_BACKOFF_MS = 15 * 60 * 1000;
  const BATCH_STEPS = 60; // record_lesson_events saves at most 60 steps and 30 runs per call
  const BATCH_RUNS = 30;
  // Storage limits, chosen rather than measured: one step event is about 355 characters (measured with this file,
  // 2026-12-15), so 600 waiting steps is about 213,000 characters.
  const MAX_PENDING_STEPS = 600;
  const RING_RUNS = 30;
  const RING_MAX_CHARS = 400000; // the ring is cut from its oldest run past this (a 24-step run is about 8,500)
  const MAX_AGE_MS = 30 * 24 * 3600 * 1000; // the server refuses runs that started over 30 days ago
  const KEEPALIVE_MAX_CHARS = 60000; // browsers allow 64 KB of keepalive bodies in flight
  const CLAIM_KEY = "bb-lesson-claim-v1"; // localStorage: which page holds each open run
  const CLAIM_STALE_MS = TICK_MS * 4; // a claim not renewed for this long is a page that's gone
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
      send, // async ({ sent_at, runs: [{ run, steps }] }) => void; throws when it didn't land
      sendKeepalive = null, // (payload) => true when a request that outlives the page was started, for hide / unload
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
    const pageId = randomUuid(); // this page, for the run claim (not the injected uuid: that numbers runs)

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
      // Runs the server would refuse (started over 30 days ago) are dropped with their steps.
      const old = new Set(Object.keys(p.runs).filter((id) => now() - Date.parse(p.runs[id]?.started_at) > MAX_AGE_MS));
      if (old.size) {
        p.steps = p.steps.filter((s) => !old.has(s.run_id));
        for (const id of old) { delete p.runs[id]; delete p.sent?.[id]; }
      }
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
      let keep = ring.slice(-RING_RUNS);
      let json = JSON.stringify(keep);
      while (keep.length > 1 && json.length > RING_MAX_CHARS) { keep = keep.slice(1); json = JSON.stringify(keep); }
      try { storage.setItem(RING_KEY, json); } catch (error) { /* storage full: not kept */ }
    }

    // ── Run claim ── One page carries a run at a time. A reload releases it on pagehide, so the reloaded page can
    // take it; a duplicated tab finds it held (renewed every tick) and leaves it alone.
    function claims() {
      const c = read(storage, CLAIM_KEY, {});
      return c && typeof c === "object" ? c : {};
    }
    function heldElsewhere(runId) {
      const c = claims()[runId];
      return Boolean(c && c.page !== pageId && now() - c.at < CLAIM_STALE_MS);
    }
    function claim(runId) {
      const c = claims();
      for (const [id, v] of Object.entries(c)) if (!v || now() - v.at > MAX_AGE_MS) delete c[id];
      c[runId] = { page: pageId, at: now() };
      write(storage, CLAIM_KEY, c);
    }
    function release(runId) {
      const c = claims();
      if (c[runId]?.page !== pageId) return;
      delete c[runId];
      write(storage, CLAIM_KEY, Object.keys(c).length ? c : null);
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
        // The question came up this far into the visit (after its teaching paragraphs); null on a 'next' step.
        active_ms_to_task: next || v.taskActive == null ? null : Math.round(v.taskActive),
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
      claim(run.run_id);
      saveLive();
      return run.run_id;
    }

    // After a reload: carry on with the run the lesson was on. Time while the page was gone isn't active time.
    // Not when another live page holds it (a duplicated tab): this page's copy of the lesson goes untracked.
    function resume(runId) {
      if (run?.run_id === runId) return true;
      const entry = read(session, LIVE_KEY, {})[runId];
      if (!entry?.run) return false;
      if (heldElsewhere(runId)) return false;
      claim(runId);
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
        shown_at: iso(t), shownMs: t, active: 0, taskActive: null, answerActive: null,
        beats: 0, outcome: null, got: null, of: null, picked: null, asks: 0,
      };
      saveLive();
    }

    function beat() {
      if (!visit) return;
      visit.beats++;
      saveLive();
    }

    // The step's question ("Your turn") came up: the reading before it ends here. First call wins.
    function taskShown() {
      if (!visit || visit.kind === "next" || visit.taskActive != null || visit.answerActive != null) return;
      settle();
      visit.taskActive = visit.active;
      saveLive();
    }

    // The student submitted an answer (a typed answer, the boxes, a tapped option): the clock to answer stops here,
    // not when Bear's marking comes back.
    function answered() {
      if (!visit) return;
      settle();
      if (visit.answerActive == null) visit.answerActive = visit.active;
      if (visit.taskActive == null && visit.kind !== "next") visit.taskActive = visit.answerActive; // the question was up by then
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
        shown_at: iso(t), active_ms_to_task: null, active_ms_to_answer: null, active_ms_after: 0, wall_ms: 0, beats: 0,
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
      release(id);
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
      if (run) { saveLive(); claim(run.run_id); }
      if (now() - lastFlush >= FLUSH_MS) {
        // The step on screen goes too, as it stands, so the server knows where the student is even if the page is
        // then closed and its last request lost. Only while it's being looked at (hiding already sent it) and while
        // the student is active: a tab left open and untouched stops sending, and the run reads as abandoned an hour
        // after its last activity until they come back.
        if (run && visit && visible && now() - lastInput <= IDLE_MS) queue(eventOf(visit));
        flush();
      }
    }

    function visibilityChanged() {
      settle(); // the stretch before the change counts as it was
      if (visible) markInput();
      else { snapshot(); if (!unloadSend()) flush(); }
    }

    function pageHide() {
      snapshot();
      if (!unloadSend()) flush();
      if (run) release(run.run_id); // a reload's new page can take the run straight away
    }

    // Back from the back/forward cache: this page holds its run again.
    function pageShow(event) {
      if (event?.persisted && run) claim(run.run_id);
    }

    // The page may be about to go: send the open run's queue (or the first batch) with a request the browser
    // finishes after the page has gone. Started synchronously, nothing awaited. Not taken off the queue: if it didn't
    // land, the next visit sends it again, and the server's upsert makes the repeat harmless.
    function unloadSend() {
      if (!sendKeepalive || now() < retryAt) return false; // backing off (offline, or the RPC isn't there yet): the ordinary path waits too
      const userId = getUserId();
      if (!userId) return false;
      bindOwner();
      const p = readPending(userId);
      let payload;
      if (run && p.runs[run.run_id]) {
        let steps = p.steps.filter((s) => s.run_id === run.run_id).slice(-BATCH_STEPS);
        payload = { sent_at: iso(now()), runs: [{ run: p.runs[run.run_id], steps }] };
        while (steps.length && JSON.stringify(payload).length > KEEPALIVE_MAX_CHARS) {
          steps = steps.slice(1); // the newest (the step on screen) are kept
          payload.runs[0].steps = steps;
        }
      } else {
        const batch = takeBatch(p);
        if (!batch) return false;
        payload = { sent_at: iso(now()), runs: batch.runs };
      }
      if (JSON.stringify(payload).length > KEEPALIVE_MAX_CHARS) return false;
      try { return Boolean(sendKeepalive(payload)); } catch (error) { return false; }
    }

    // ── Sending ──
    // The next batch: the oldest waiting steps (at most BATCH_STEPS) with their runs, and run records changed since
    // they were last sent (at most BATCH_RUNS runs in all).
    function takeBatch(p) {
      const steps = p.steps.slice(0, BATCH_STEPS);
      const ids = [...new Set(steps.map((s) => s.run_id))];
      for (const id of Object.keys(p.runs)) if (!ids.includes(id) && p.sent?.[id] !== JSON.stringify(p.runs[id])) ids.push(id);
      const runIds = ids.filter((id) => p.runs[id]).slice(0, BATCH_RUNS);
      if (!runIds.length) return null;
      const runs = runIds.map((id) => ({ run: p.runs[id], steps: steps.filter((s) => s.run_id === id) }));
      return {
        runs,
        sentRuns: Object.fromEntries(runIds.map((id) => [id, JSON.stringify(p.runs[id])])),
        sentSteps: new Map(runs.flatMap((b) => b.steps).map((s) => [stepKey(s), JSON.stringify(s)])),
      };
    }

    async function flush() {
      if (flushing) { again = true; return flushing; }
      again = false;
      lastFlush = now();
      if (now() < retryAt) return;
      bindOwner();
      const userId = getUserId();
      if (!userId) return;
      const taken = takeBatch(readPending(userId));
      if (!taken) return;
      const { runs: batch, sentRuns, sentSteps } = taken;

      flushing = (async () => {
        try {
          await send({ sent_at: iso(now()), runs: batch });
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
      startRun, resume, showStep, beat, taskShown, answered, outcome, pick, ask, leaveStep, skipStep, endRun,
      tick, markInput, visibilityChanged, pageHide, pageShow, flush,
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
    // Real input only: "scroll" would also catch the app's own scrolling (a new step, Bear's reply arriving).
    ["pointerdown", "keydown", "wheel", "touchstart"].forEach((type) => {
      window.addEventListener(type, tracker.markInput, { passive: true, capture: true });
    });
    document.addEventListener("visibilitychange", tracker.visibilityChanged);
    window.addEventListener("pagehide", tracker.pageHide);
    window.addEventListener("pageshow", tracker.pageShow);
    setInterval(tracker.tick, TICK_MS);
    return tracker;
  }

  const api = { createLessonTracker, startLessonTracker, lessonVersion, deviceKind, TICK_MS, FLUSH_MS, IDLE_MS, RING_KEY, RING_RUNS, PENDING_PREFIX, TEST_KEY, CLAIM_KEY, MAX_PENDING_STEPS };
  if (typeof window !== "undefined") window.BarebonesLessonTracker = api;
  if (typeof module !== "undefined") module.exports = api;
})();
