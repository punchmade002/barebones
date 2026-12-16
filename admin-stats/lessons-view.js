/* Lesson run stats for the analytics dashboard's Lessons chapter: picks rows out of
   admin_lesson_stats() (supabase/lesson-runs.sql) and applies the "Needs a look" rules.
   Pure functions, so tests can run them; dashboard.js does the drawing. */
(function () {
  const LOW = 5; // below this many, a figure is shown but flagged as too few to trust

  const isNum = (v) => typeof v === "number" && isFinite(v);
  const median = (xs) => {
    const v = xs.filter(isNum).sort((a, b) => a - b);
    if (!v.length) return null;
    const h = v.length / 2;
    return v.length % 2 ? v[Math.floor(h)] : (v[h - 1] + v[h]) / 2;
  };
  // Newest first: versions are ?v= numbers, but compare as text when they aren't.
  const verSort = (a, b) => (parseFloat(b) - parseFloat(a)) || String(b).localeCompare(String(a));

  const registry = (reg) => (reg && reg.LESSONS) || null;
  const lessonName = (reg, id) => { const r = registry(reg); return r && r[id] && typeof r[id].title === "string" && r[id].title ? r[id].title : id; };
  // The ?v= on the lesson's own file (not its visuals file), i.e. the version students get now.
  function fileVersion(reg, id) {
    const r = registry(reg);
    const files = r && r[id] && r[id].files;
    if (!Array.isArray(files) || !files.length) return null;
    const own = files.find((f) => String(f).includes(`/${id}.js`)) || files[files.length - 1];
    const m = /[?&]v=([^&]+)/.exec(own);
    return m ? m[1] : null;
  }
  // "loaded" with a number, "missing" (registry loaded, lesson not in it) or "unloaded".
  function estimate(reg, id) {
    const r = registry(reg);
    if (!r) return { state: "unloaded", minutes: null };
    return r[id] && isNum(r[id].minutes) ? { state: "loaded", minutes: r[id].minutes } : { state: "missing", minutes: null };
  }

  // Every lesson with anything to show, including one whose runs are all excluded (so they can be put back).
  function lessonIds(d, reg) {
    const ids = new Set();
    (d.lessons || []).forEach((l) => ids.add(l.lesson_id));
    (d.hidden || []).forEach((h) => ids.add(h.lesson_id));
    (d.runs || []).forEach((r) => ids.add(r.lesson_id));
    return [...ids].filter((id) => id != null).sort((a, b) => String(lessonName(reg, a)).localeCompare(String(lessonName(reg, b))));
  }

  // A lesson's latest version seen (the pooled row, lesson_v null, never counts as a version).
  const latestRow = (d, id) => (d.lessons || []).filter((l) => l.lesson_id === id && l.lesson_v != null)
    .sort((a, b) => verSort(a.lesson_v, b.lesson_v))[0] || null;

  // The all-lessons table: one row per lesson, measured minutes only from LOW timed runs.
  function overview(d, ids, reg) {
    return ids.map((id) => {
      const L = latestRow(d, id);
      return { id, L, est: estimate(reg, id), enough: Boolean(L && L.n_timed >= LOW), refreshEnough: Boolean(L && L.refresh_n_timed >= LOW) };
    });
  }

  // The picked lesson at the picked version: "latest", "all" (pooled) or a version string.
  function select(d, lesson, pref) {
    const rows = (d.lessons || []).filter((l) => l.lesson_id === lesson);
    const versions = rows.map((l) => l.lesson_v).filter((v) => v != null).sort(verSort);
    let ver = pref === "latest" ? (versions[0] ?? null) : pref === "all" ? null : pref;
    if (ver != null && !versions.includes(ver)) ver = versions[0] ?? null;
    return {
      versions,
      ver,
      L: rows.find((l) => (l.lesson_v ?? null) === ver) || null,
      hid: (d.hidden || []).find((h) => h.lesson_id === lesson) || { students: 0, admin: 0, sim: 0 },
      steps: (d.steps || []).filter((s) => s.lesson_id === lesson && (s.lesson_v ?? null) === ver),
      runs: (d.runs || []).filter((r) => r.lesson_id === lesson && (ver == null || r.lesson_v === ver)),
    };
  }

  // The time a step is judged by. A "next" step has nothing to answer, so its time on screen. A question step:
  // the time on the question itself (from "Your turn" to submitting), so a long teaching lead-in above it doesn't
  // make it look hard; time to answer only where the question time isn't recorded.
  const qTime = (s) => s.n_question_time > 0;
  const judgeTime = (s) => (s.kind === "next" ? s.median_after_s : qTime(s) ? s.median_question_s : s.median_answer_s);
  const judgeN = (s) => (s.kind === "next" ? s.n_after_time : qTime(s) ? s.n_question_time : s.n_answer_time);

  // Each rule judges a step only on at least LOW observations; with fewer, a rule that would fire goes to
  // "too few to judge" instead, so early on the list isn't one admin's wrong answer.
  // Returns Maps of step_id -> { s, why: [{ rule, n, ... }] }, in lesson order.
  function flagsFor(steps) {
    const byKind = {};
    steps.forEach((s) => { const t = judgeTime(s); if (isNum(t) && judgeN(s) >= LOW) (byKind[s.kind] = byKind[s.kind] || []).push(t); });
    const kindMed = Object.fromEntries(Object.entries(byKind).map(([k, v]) => [k, median(v)]));
    const out = new Map(), weak = new Map();
    const add = (s, why) => { const m = why.n >= LOW ? out : weak; if (!m.has(s.step_id)) m.set(s.step_id, { s, why: [] }); m.get(s.step_id).why.push(why); };
    steps.forEach((s) => {
      if (s.n_scored > 0 && s.n_right / s.n_scored < 0.5)
        add(s, { rule: "right", n: s.n_scored, right: s.n_right, partly: s.n_partly, scored: s.n_scored });
      if (s.n_reached > 0 && s.total_asks / s.n_reached > 0.2)
        add(s, { rule: "asks", n: s.n_reached, asks: s.total_asks, reached: s.n_reached });
      const t = judgeTime(s), km = kindMed[s.kind];
      if (isNum(t) && isNum(km) && (byKind[s.kind] || []).length >= 2 && t > 2 * km)
        add(s, { rule: "slow", n: judgeN(s), time: t, kindMedian: km, kind: s.kind, basis: s.kind === "next" ? "screen" : qTime(s) ? "question" : "answer" });
      if (s.n_reached > 0 && s.n_left_first > 0 && s.n_left_first / s.n_reached >= 0.15)
        add(s, { rule: "stopped", n: s.n_reached, left: s.n_left_first, reached: s.n_reached });
      if (s.n_reached > 0 && s.n_unanswered > 0 && s.n_unanswered / s.n_reached >= 0.15)
        add(s, { rule: "unanswered", n: s.n_reached, unanswered: s.n_unanswered, reached: s.n_reached, time: s.median_unanswered_s });
    });
    for (const id of out.keys()) weak.delete(id);
    const ordered = (m) => new Map([...m].sort((a, b) => a[1].s.pos - b[1].s.pos));
    return { out: ordered(out), weak: ordered(weak) };
  }

  // PostgREST says this when lesson-runs.sql hasn't been run on the database yet.
  const isMissingFunction = (error) => {
    const msg = String((error && error.message) || error || "");
    return (error && (error.code === "PGRST202" || error.code === "42883")) || /could not find the function|function [^ ]+ does not exist/i.test(msg);
  };

  const api = { LOW, isNum, median, verSort, lessonName, fileVersion, estimate, lessonIds, latestRow, overview, select, qTime, judgeTime, judgeN, flagsFor, isMissingFunction };
  if (typeof window !== "undefined") window.LessonStats = api;
  if (typeof module !== "undefined") module.exports = api;
})();
