/* Usage tracker.
   Counts active time (tab visible, some input in the last IDLE_MS) and files
   it under the subject + screen the student is on. Totals wait in
   localStorage, keyed by account, and are sent about once a minute through
   the record_usage() RPC (supabase/usage.sql). If a send fails or the tab
   closes first, the time is sent next visit.

   It also counts actions (count("card-flip")): how many times a day each
   student did each thing, per subject. Opening a screen is counted on its own
   as "screen-<name>". Counts only, never content; they wait in localStorage
   too and go to record_events() on the same flush, retried separately. */
(function () {
  const TICK_MS = 5000;
  const FLUSH_MS = 60000;
  const IDLE_MS = 90000;
  // A long gap between ticks means the machine slept or the tab was frozen.
  const MAX_TICK_MS = TICK_MS * 3;
  const STORAGE_PREFIX = "bb-usage-pending-v1:";
  const SESSION_PREFIX = "bb-usage-sessions-v1:";
  const EVENTS_PREFIX = "bb-usage-events-v1:";
  // Different kinds of action waiting to be sent; past this, new kinds wait for the next flush.
  const MAX_EVENT_KEYS = 400;
  // A new visit starts after this long without active time.
  const SESSION_GAP_MS = 30 * 60 * 1000;
  const SLUG = /^[a-z0-9-]{1,40}$/;

  function localDay(time) {
    const d = new Date(time);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function createUsageTracker(options) {
    const {
      getContext, // () => { userId, subject, screen } | null (null = don't count)
      send, // async (entries, sessions) => void
      sendEvents = null, // async (entries) => void, entries [{ day, event, subject, count }]
      getDevice = () => "desktop",
      newId = () => crypto.randomUUID(),
      storage = safeStorage(),
      now = () => Date.now(),
      isVisible = () => typeof document === "undefined" || document.visibilityState === "visible",
    } = options;

    let lastTick = now();
    let lastInput = now();
    let lastFlush = now();
    let flushing = null;
    let lastView = "";

    function readPending(userId, prefix = STORAGE_PREFIX) {
      try {
        const parsed = JSON.parse(storage.getItem(prefix + userId) || "{}");
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
      } catch (error) {
        return {};
      }
    }

    function readSessions(userId) {
      return readPending(userId, SESSION_PREFIX);
    }

    function writeSessions(userId, sessions) {
      writePending(userId, sessions, SESSION_PREFIX);
    }

    // Visits: { id: { start, last, seconds, device, screens } }, re-sent whole until closed.
    function addToSession(userId, t, seconds, screen) {
      const sessions = readSessions(userId);
      let current = Object.entries(sessions).sort((a, b) => b[1].last - a[1].last)[0];
      if (!current || t - current[1].last > SESSION_GAP_MS) {
        current = [newId(), { start: t - seconds * 1000, last: t, seconds: 0, device: getDevice(), screens: [] }];
      }
      const session = current[1];
      session.seconds += seconds;
      session.last = t;
      if (!session.screens.includes(screen) && session.screens.length < 20) session.screens.push(screen);
      sessions[current[0]] = session;
      writeSessions(userId, sessions);
    }

    function writePending(userId, pending, prefix = STORAGE_PREFIX) {
      try {
        if (Object.keys(pending).length) storage.setItem(prefix + userId, JSON.stringify(pending));
        else storage.removeItem(prefix + userId);
      } catch (error) {
        // Storage full or blocked: the time is simply not kept.
      }
    }

    function markInput() {
      lastInput = now();
    }

    // One more of `event` today, under `subject` (defaults to the subject the student is in).
    function count(event, subject) {
      const context = getContext();
      const where = subject || context?.subject;
      if (!context?.userId || !SLUG.test(event || "") || !SLUG.test(where || "")) return;
      const pending = readPending(context.userId, EVENTS_PREFIX);
      const key = `${localDay(now())}|${event}|${where}`;
      if (!(key in pending) && Object.keys(pending).length >= MAX_EVENT_KEYS) return;
      pending[key] = (Number(pending[key]) || 0) + 1;
      writePending(context.userId, pending, EVENTS_PREFIX);
    }

    function tick() {
      const t = now();
      const elapsed = t - lastTick;
      lastTick = t;
      if (elapsed <= 0 || elapsed > MAX_TICK_MS) return;
      if (!isVisible() || t - lastInput > IDLE_MS) return;
      const context = getContext();
      if (!context?.userId || !SLUG.test(context.subject || "") || !SLUG.test(context.screen || "")) return;

      // Each time the student lands on a different screen or subject, that's one screen opened.
      const view = `${context.userId}|${context.subject}|${context.screen}`;
      if (view !== lastView) {
        lastView = view;
        count(`screen-${context.screen}`, context.subject);
      }

      const pending = readPending(context.userId);
      const key = `${localDay(t)}|${context.subject}|${context.screen}`;
      pending[key] = (Number(pending[key]) || 0) + elapsed / 1000;
      writePending(context.userId, pending);
      addToSession(context.userId, t, elapsed / 1000, context.screen);

      if (t - lastFlush >= FLUSH_MS) flush();
    }

    async function flush() {
      if (flushing) return flushing;
      lastFlush = now();
      const userId = getContext()?.userId;
      if (!userId) return;
      const pending = readPending(userId);
      const entries = [];
      Object.entries(pending).forEach(([key, value]) => {
        const seconds = Math.floor(Number(value) || 0);
        if (seconds < 1) return;
        const [day, subject, screen] = key.split("|");
        entries.push({ day, subject, screen, seconds });
      });
      const sessions = Object.entries(readSessions(userId))
        .slice(-50)
        .map(([id, s]) => ({ id, ...s, seconds: Math.floor(s.seconds) }))
        .filter((s) => s.seconds >= 1);
      const events = sendEvents ? Object.entries(readPending(userId, EVENTS_PREFIX)).slice(0, 200).map(([key, value]) => {
        const [day, event, subject] = key.split("|");
        return { day, event, subject, count: Math.floor(Number(value) || 0) };
      }).filter((e) => e.count >= 1) : [];
      if (!entries.length && !sessions.length && !events.length) return;

      flushing = (async () => {
        // Actions go on their own: a failure here must not resend time (record_usage adds up).
        if (events.length) {
          try {
            await sendEvents(events);
            const latest = readPending(userId, EVENTS_PREFIX);
            events.forEach(({ day, event, subject, count: n }) => {
              const key = `${day}|${event}|${subject}`;
              const left = (Number(latest[key]) || 0) - n;
              if (left >= 1) latest[key] = left;
              else delete latest[key];
            });
            writePending(userId, latest, EVENTS_PREFIX);
          } catch (error) {
            // Left pending; the next flush retries.
          }
        }
        if (!entries.length && !sessions.length) { flushing = null; return; }
        try {
          await send(entries.slice(0, 200), sessions);
          // Visits that have ended are now stored in full; drop them here.
          const openSessions = readSessions(userId);
          sessions.forEach(({ id, last }) => {
            if (now() - last > SESSION_GAP_MS && openSessions[id]?.last === last) delete openSessions[id];
          });
          writeSessions(userId, openSessions);
          // Subtract what was sent; time added while the request was in
          // flight stays pending.
          const latest = readPending(userId);
          entries.slice(0, 200).forEach(({ day, subject, screen, seconds }) => {
            const key = `${day}|${subject}|${screen}`;
            const left = (Number(latest[key]) || 0) - seconds;
            if (left >= 0.5) latest[key] = left;
            else delete latest[key];
          });
          writePending(userId, latest);
        } catch (error) {
          // Leave it pending; the next flush retries.
        } finally {
          flushing = null;
        }
      })();
      return flushing;
    }

    return { tick, flush, markInput, count, readPending, readSessions, readEvents: (userId) => readPending(userId, EVENTS_PREFIX) };
  }

  function safeStorage() {
    try {
      return window.localStorage;
    } catch (error) {
      const memory = new Map();
      return {
        getItem: (k) => (memory.has(k) ? memory.get(k) : null),
        setItem: (k, v) => memory.set(k, String(v)),
        removeItem: (k) => memory.delete(k),
      };
    }
  }

  function deviceType() {
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    if (!coarse) return "desktop";
    return Math.min(screen.width, screen.height) < 600 ? "mobile" : "tablet";
  }

  const kebab = (s) => String(s || "").replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  // data-* attributes whose values are fixed menu choices, safe to count by value. Every other
  // attribute is counted by its name only: some hold usernames, card ids or typed text.
  const VALUE_KEYS = new Set(["tab", "mode", "minutes", "tool", "lbBoard", "inboxFilter", "filter", "testAction", "testMix",
    "testScope", "preset", "subject", "usageRange", "authMode", "crunchPick", "range"]);

  // The name a tap is counted under: "tap-" + the element's id, or its first data-* attribute
  // (with the value only for VALUE_KEYS). Never the element's text. null when there's nothing to name it by.
  function tapName(target) {
    const el = target?.closest?.('button, a, summary, select, [role="button"], [role="tab"], input[type="checkbox"], input[type="radio"]');
    if (!el) return null;
    // Ids made from data ("reply-<uuid>", "ans-q12") keep only the fixed part before the first number.
    let name = kebab(el.id).split("-").reduce((kept, part, i, all) => (kept.stop || /\d/.test(part) ? { ...kept, stop: true } : { parts: [...kept.parts, part] }), { parts: [] }).parts.join("-");
    if (!name && el.dataset) {
      const [key, value] = Object.entries(el.dataset)[0] || [];
      if (key) {
        const v = kebab(value);
        name = VALUE_KEYS.has(key) && /^[a-z0-9-]{1,20}$/.test(v) ? `${kebab(key)}-${v}` : kebab(key);
      }
    }
    name = name && `tap-${name}`;
    return name && SLUG.test(name) ? name : null;
  }

  function startUsageTracker(options) {
    const tracker = createUsageTracker({ getDevice: deviceType, ...options });
    // Every named tap and form sent, and every script error, counted per day; no listener reads content.
    document.addEventListener("click", (event) => { const name = tapName(event.target); if (name) tracker.count(name); }, { capture: true, passive: true });
    document.addEventListener("submit", (event) => { const id = kebab(event.target?.id); if (id && SLUG.test(`form-${id}`)) tracker.count(`form-${id}`); }, true);
    window.addEventListener("error", () => tracker.count("js-error", "general"));
    window.addEventListener("unhandledrejection", () => tracker.count("js-error", "general"));
    api.track = tracker.count;
    ["pointerdown", "keydown", "wheel", "touchstart", "scroll"].forEach((type) => {
      window.addEventListener(type, tracker.markInput, { passive: true, capture: true });
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") tracker.markInput();
      else tracker.flush();
    });
    window.addEventListener("pagehide", () => tracker.flush());
    setInterval(tracker.tick, TICK_MS);
    return tracker;
  }

  const api = { createUsageTracker, startUsageTracker, tapName, localDay, track: () => {}, TICK_MS, FLUSH_MS, IDLE_MS, SESSION_GAP_MS };
  if (typeof window !== "undefined") window.BarebonesUsage = api;
  if (typeof module !== "undefined") module.exports = api;
})();
