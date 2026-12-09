(function () {
  "use strict";

  // Bear's weekly plan (BEAR.md "Study plan", write_plan): turns the planner intake (planIntake, planner.js) into the
  // next seven days of sessions. Plain code, no model and no tokens: the time maths and the rules have to hold exactly,
  // so code does them, the way the marker's code does the adding up. Bear reads the result (get_progress,
  // progressText in bear.ts) and talks it through. Pure functions, so tests/plan-week.test.cjs can check them.
  //
  // How a week is filled:
  // - Time: each free day splits into blocks of at most 45 minutes (Mixing rule). School study periods are timed exam
  //   practice. Short gaps (bus, lunch...) get on-the-go flashcards, outside the blocks.
  // - Subjects: each block goes to the subject furthest behind its weekly minutes from the intake outline, never the
  //   same subject twice in a row on one day.
  // - Topics: marks first. Chapters the goal grade needs that the current grade doesn't already cover, the ones even
  //   the lowest grades need ahead of the rest (crunch-chapters.js). A chapter part-studied comes first.
  // - Spacing: chapters first studied about one and three weeks ago come back as the warm-up of a session.
  // - Tracking: only sessions the student ticks count (plan.marks). What they studied, when, and what each subject is
  //   owed come from those, so a missed session's chapter simply stays in the queue. Nothing is moved without the
  //   student choosing it ("Do it today", "Skip"), BEAR.md "Missed sessions".

  const BLOCK = 45;
  const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"]; // Date#getDay order
  const SCHOOL = ["mon", "tue", "wed", "thu", "fri"];
  const WHEN = { morning: "Morning", afternoon: "After school", evening: "Evening", night: "Late evening", any: "" };
  const SHORT_LABEL = { commute: "On the bus", lunch: "At lunch", frees: "In a free class", before: "Before school", waiting: "While you wait" };
  const DEFAULT_CHAPTER_MINUTES = 90; // subjects with no Crunch study times yet
  const DAY_MS = 864e5; // daysBetween only: it rounds, so a 23- or 25-hour day still counts as one

  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / DAY_MS);
  const round5 = (n) => Math.max(5, Math.round(n / 5) * 5);

  // 90 → 45+45, 120 → 45+45+30, 60 → 30+30 (two subjects beat one 60), 30 → 30.
  function blocksOf(minutes) {
    const out = [];
    let left = minutes;
    while (left > 0) {
      const take = left <= BLOCK ? left : left - BLOCK >= 20 ? BLOCK : round5(left / 2);
      out.push(take);
      left -= take;
    }
    return out;
  }

  // Lowest-grade need first: a chapter even an H7 needs outranks one only an H1 needs (row = [total, H1..H7 minutes]).
  const essential = (row) => row.slice(1).reverse();
  const before = (x, y) => {
    const a = essential(x), b = essential(y);
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return b[i] - a[i];
    return 0;
  };

  // The chapters a subject still has to learn, in order, with the minutes each needs.
  function queueFor(subject, intake, crunch, done) {
    const skipped = intake.skipped?.[subject.id] || [];
    if (skipped.includes("*")) return [];
    const chapters = (subject.chapters || []).filter((c) => !skipped.includes(c.id) && !done.includes(c.id));
    const rows = crunch?.[subject.id === "maths" && subject.level === "ordinary" ? "maths-ordinary" : subject.id];
    if (!rows) return chapters.map((c) => ({ id: c.id, title: c.title, minutes: DEFAULT_CHAPTER_MINUTES }));
    const need = (row, g) => (g >= 8 ? 0 : row[g] || 0);
    const goal = intake.goal?.[subject.id] || 3;
    const now = intake.now?.[subject.id] || intake.typical?.[subject.id] || 5;
    const climbing = chapters
      .filter((c) => rows[c.id])
      .map((c) => ({ id: c.id, title: c.title, row: rows[c.id], minutes: Math.max(0, need(rows[c.id], goal) - need(rows[c.id], now)) }))
      .filter((c) => c.minutes > 0)
      .sort((x, y) => before(x.row, y.row));
    return climbing.map(({ id, title, minutes }) => ({ id, title, minutes: round5(minutes) }));
  }

  // What happens inside a session. LEARNING.md: recall before re-reading (art. 5), spacing (6), exam practice by hand (35).
  function learnSteps(minutes, chapterTitle, warmup, exam) {
    const steps = [];
    let left = minutes;
    const warm = minutes >= 30 ? 5 : 0;
    if (warm) {
      steps.push({ minutes: warm, text: warmup
        ? `Warm-up: close the notes and write what you remember about ${warmup}, then check.`
        : "Warm-up: write down three things you already know about this topic." });
      left -= warm;
    }
    const check = minutes >= 40 ? 10 : 0;
    const cards = minutes >= 25 ? 10 : 0;
    steps.push({ minutes: left - cards - check, text: `Read the notes on ${chapterTitle}.` });
    if (cards) steps.push({ minutes: cards, text: `Flashcards on ${chapterTitle}, until every card is right once.` });
    if (check) steps.push({ minutes: check, text: exam
      ? `One past exam question on ${chapterTitle}, answered by hand, then marked with the scheme.`
      : `One practice question on ${chapterTitle}, answered by hand, then checked.` });
    return steps;
  }

  // One record per session: { done?: day, skipped?: true, moved?: day, steps?: [step numbers], at: ms }. at is when it
  // last changed, so two devices merge per session with the newest winning, and an untick sticks (mergeMarks).
  const markOf = (plan, id) => plan?.marks?.[id] || {};
  function setMark(plan, id, change, now = Date.now()) {
    const next = { ...markOf(plan, id), ...change, at: now };
    for (const k of Object.keys(next)) if (next[k] == null || next[k] === false) delete next[k];
    plan.marks = { ...(plan.marks || {}), [id]: next };
  }
  function mergeMarks(a = {}, b = {}) {
    const out = { ...a };
    for (const [id, m] of Object.entries(b)) if (!out[id] || (m.at || 0) > (out[id].at || 0)) out[id] = m;
    return out;
  }

  // What the student has actually done by the end of a plan: its starting point (plan.base) plus the sessions they
  // ticked. studied = minutes per "subject:chapter"; first = the day each was first studied, for spacing.
  function progressAfter(plan) {
    const base = plan?.base || {};
    const studied = { ...(base.studied || {}) };
    const first = { ...(base.first || {}) };
    const reviewed = [...(base.reviewed || [])];
    for (const s of plan?.sessions || []) {
      const day = markOf(plan, s.id).done;
      if (!day) continue;
      if (s.kind === "learn") {
        for (const c of s.chapters || []) {
          const k = `${s.subject}:${c}`;
          studied[k] = (studied[k] || 0) + s.minutes;
          if (!first[k] || day < first[k]) first[k] = day;
        }
      }
      if (s.reviewKey) reviewed.push({ key: s.reviewKey, date: day });
    }
    return { studied, first, reviewed };
  }

  // What each subject is still owed after a plan: what it wanted minus the minutes actually done, capped at two
  // weeks' worth so a long gap can't swamp the next week.
  function owedAfter(plan) {
    const doneMinutes = {};
    for (const s of plan?.sessions || []) if (markOf(plan, s.id).done) doneMinutes[s.subject] = (doneMinutes[s.subject] || 0) + s.minutes;
    const owed = {};
    for (const [id, want] of Object.entries(plan?.base?.want || {})) {
      const left = Math.min(want - (doneMinutes[id] || 0), plan.base.cap?.[id] ?? want);
      if (left > 0) owed[id] = left;
    }
    return owed;
  }

  // done, skipped, missed (its day is past), today or upcoming. A missed session the student moved ("Do it today")
  // counts on its new day.
  function statusOf(plan, s, today) {
    const m = markOf(plan, s.id);
    if (m.done) return "done";
    if (m.skipped) return "skipped";
    const day = m.moved || s.date;
    return day < today ? "missed" : day === today ? "today" : "upcoming";
  }
  const missedSessions = (plan, today) => (plan?.sessions || []).filter((s) => statusOf(plan, s, today) === "missed");
  // Today's list: sessions planned for today and catch-ups moved to today, done ones included.
  const sessionsOn = (plan, day) => (plan?.sessions || []).filter((s) => (markOf(plan, s.id).moved || s.date) === day);

  /**
   * One week of sessions.
   * @param o.intake    planIntake from planner.js (days, studyPeriods, short, commuteMinutes, bestTime, now, goal, skipped, outline)
   * @param o.subjects  [{ id, title, level, chapters: [{ id, title }], exam: boolean }]
   * @param o.crunch    window.CRUNCH_CHAPTERS
   * @param o.done      chapter ids already learned (from progress)
   * @param o.previous  the plan this one replaces: what was ticked in it is what counts
   * @param o.today     Date the week starts on
   */
  function buildWeek({ intake, subjects, crunch, done = [], previous = null, today = new Date() }) {
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    // Calendar days, not 24-hour steps: the day the clocks go back is 25 hours long.
    const dates = Array.from({ length: 7 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
    const startIso = iso(start);
    const outline = intake.outline || {};
    const targets = (outline.bySubject || []).filter((s) => s.minutes > 0);
    const byId = Object.fromEntries(subjects.map((s) => [s.id, s]));
    const when = WHEN[intake.bestTime] || "";

    // Where the student really is: what they ticked in the plan this replaces (plans from before tracking have no
    // base and start fresh). A rebuild mid-week (the planner answers changed) counts the ticks so far, but the old
    // week isn't over, so it doesn't settle what each subject is owed yet.
    const tracked = Boolean(previous?.base);
    const finished = tracked && previous.to < startIso;
    const prog = tracked ? progressAfter(previous) : { studied: {}, first: {}, reviewed: [] };
    const owedBefore = !tracked ? {} : finished ? owedAfter(previous) : previous.base.owed || {};
    // Rebuilt mid-week: today's home time already spent on ticked sessions isn't planned again.
    const spentToday = tracked && !finished ? (previous.sessions || [])
      .filter((s) => markOf(previous, s.id).done === startIso && s.kind !== "exam").reduce((t, s) => t + s.minutes, 0) : 0;

    // Blocks in time order: study periods (in school) before home blocks on the same day.
    const blocks = [];
    for (const date of dates) {
      const day = DAYS[date.getDay()];
      for (const p of (intake.studyPeriods?.slots || []).filter((s) => s.day === day)) {
        blocks.push({ date: iso(date), day, minutes: p.minutes, kind: "exam", when: `Study period, ${p.start}` });
      }
      const home = Math.max(0, (intake.days?.[day] || 0) - (iso(date) === startIso ? spentToday : 0));
      for (const m of blocksOf(home)) blocks.push({ date: iso(date), day, minutes: m, kind: "learn", when });
    }

    // Subjects by how far behind their weekly minutes they are, counting what they're owed, so a subject that lost out
    // on a short week (or was missed) comes first next week instead of losing out every week.
    const want = Object.fromEntries(targets.map((s) => [s.id, s.minutes + (owedBefore[s.id] || 0)]));
    const given = Object.fromEntries(targets.map((s) => [s.id, 0]));
    let lastDate = "", lastSubject = "";
    for (const b of blocks) {
      if (b.date !== lastDate) lastSubject = "";
      const pick = targets
        .filter((s) => byId[s.id] && (s.id !== lastSubject || targets.length === 1))
        .sort((x, y) => (want[y.id] - given[y.id]) - (want[x.id] - given[x.id]))[0];
      if (!pick) continue;
      b.subject = pick.id;
      given[pick.id] += b.minutes;
      lastDate = b.date;
      lastSubject = pick.id;
    }

    // Topics: what each subject still needs, minus what's been studied; a part-studied chapter carries on first.
    const queues = {};
    for (const s of targets) {
      const subject = byId[s.id];
      if (!subject) continue;
      queues[s.id] = queueFor(subject, intake, crunch, done)
        .map((c) => ({ ...c, before: prog.studied[`${s.id}:${c.id}`] || 0 }))
        .map((c) => ({ ...c, minutes: c.minutes - c.before }))
        .filter((c) => c.minutes > 0)
        .sort((x, y) => (y.before > 0) - (x.before > 0)); // stable: marks order otherwise
    }
    const firstStudied = (subject) => Object.fromEntries(Object.entries(prog.first)
      .filter(([k]) => k.startsWith(`${subject}:`)).map(([k, d]) => [k.slice(subject.length + 1), d]));
    const studiedChapters = (subject) => Object.entries(firstStudied(subject)).sort((x, y) => x[1].localeCompare(y[1])).map(([c]) => c);

    // Due for spacing on a date: first studied 6-8 or 20-22 days before. Each comes back once per window: once done,
    // or once already planned this week.
    const reviewed = new Set(prog.reviewed.map((r) => r.key));
    function dueReview(subject, date) {
      for (const [chapter, first] of Object.entries(firstStudied(subject))) {
        const gap = daysBetween(first, date);
        const key = `${subject}:${chapter}:${gap > 14 ? 3 : 1}`;
        if (((gap >= 6 && gap <= 8) || (gap >= 20 && gap <= 22)) && !reviewed.has(key)) return { chapter, key };
      }
      return null;
    }
    const titleOf = (subjectId, chapterId) => byId[subjectId]?.chapters?.find((c) => c.id === chapterId)?.title || chapterId;

    const sessions = [];
    // Ids from content, not position: two devices building the same week get the same ids (their ticks merge), and a
    // rebuilt week can't hand an old session's id, or the session bar, to a different session.
    const idCount = {};
    const idFor = (date, subject, kind, chapter) => {
      const k = `${date}-${subject}-${kind}-${chapter || "x"}`;
      idCount[k] = (idCount[k] || 0) + 1;
      return idCount[k] > 1 ? `${k}-${idCount[k]}` : k;
    };
    const lastTopic = {};
    const coveredThisWeek = {};
    for (const b of blocks.filter((x) => x.subject)) {
      const subject = byId[b.subject];
      const base = { date: b.date, day: b.day, subject: subject.id, subjectTitle: subject.title, minutes: b.minutes, when: b.when };
      if (b.kind === "exam") {
        const covered = coveredThisWeek[subject.id] || studiedChapters(subject.id).slice(-3);
        const topic = covered.length ? covered.map((id) => titleOf(subject.id, id)).join(", ") : queues[subject.id]?.[0]?.title;
        sessions.push({ ...base, id: idFor(b.date, subject.id, "exam", covered[0]), kind: "exam", chapters: [...covered],
          title: topic ? `Exam practice: ${topic}` : "Exam practice",
          steps: [{ minutes: b.minutes, text: subject.exam
            ? `Timed past exam questions${topic ? ` on ${topic}` : ""}, written by hand. Mark them with the scheme before you leave.`
            : `Timed practice questions${topic ? ` on ${topic}` : ""}, written by hand, then checked.` }] });
        continue;
      }
      if (!subject.chapters?.length) {
        // shortcut: subjects with no chapter list (English) get one open session; give them real topics when their
        // course has a chapter list Bear can plan from.
        sessions.push({ ...base, id: idFor(b.date, subject.id, "practice"), kind: "practice", chapters: [], title: "Carry on with your course",
          steps: [{ minutes: b.minutes, text: subject.exam
            ? "Pick up where you left off in the app, then one past exam question by hand."
            : "Pick up where you left off in the app, then one practice question by hand." }] });
        continue;
      }
      const q = queues[subject.id] || [];
      const item = q[0];
      const due = dueReview(subject.id, b.date);
      // A review only goes where it can happen: a review block, or the warm-up of a lesson long enough to have one
      // (learnSteps) on a different chapter. Otherwise a later block takes it.
      const use = due && (!item || (b.minutes >= 30 && due.chapter !== item.id)) ? due : null;
      if (use) reviewed.add(use.key);
      const review = use?.chapter || null;
      const warmup = review ? titleOf(subject.id, review) : lastTopic[subject.id] || null;
      if (!item) {
        // Nothing left to learn for the goal: the block goes on review and exam questions.
        const on = review ? titleOf(subject.id, review) : "your weakest chapters";
        sessions.push({ ...base, id: idFor(b.date, subject.id, "review", review), kind: "review", chapters: review ? [review] : [], review, reviewKey: use?.key || null,
          title: review ? `Review: ${on}` : "Review and exam questions",
          steps: [{ minutes: b.minutes, text: subject.exam ? `Past exam questions on ${on}, marked with the scheme.` : `Practice questions on ${on}.` }] });
        continue;
      }
      const continuing = lastTopic[subject.id] === item.title || item.before > 0;
      sessions.push({ ...base, id: idFor(b.date, subject.id, "learn", item.id), kind: "learn", chapters: [item.id], review, reviewKey: use?.key || null,
        title: `${item.title}${continuing ? " (continued)" : ""}`,
        steps: learnSteps(b.minutes, item.title, warmup && warmup !== item.title ? warmup : null, subject.exam) });
      (coveredThisWeek[subject.id] ||= []).includes(item.id) || coveredThisWeek[subject.id].push(item.id);
      lastTopic[subject.id] = item.title;
      item.minutes -= b.minutes;
      if (item.minutes <= 0) q.shift();
    }

    // Short gaps: flashcards on what the week covers, school days only.
    const onTheGo = [];
    const shortLabel = (intake.short || []).map((id) => SHORT_LABEL[id]).filter(Boolean)[0];
    if (shortLabel) {
      for (const date of dates.filter((d) => SCHOOL.includes(DAYS[d.getDay()]))) {
        const recent = sessions.filter((s) => s.kind === "learn" && s.date <= iso(date)).at(-1);
        onTheGo.push({ date: iso(date), text: recent
          ? `${shortLabel}: flashcards on ${recent.title.replace(/ \(continued\)$/, "")} (${recent.subjectTitle}).`
          : `${shortLabel}: flashcards from any subject you've started.` });
      }
    }

    const totals = {};
    for (const s of sessions) totals[s.subject] = (totals[s.subject] || 0) + s.minutes;
    const ticked = (plan) => (plan.sessions || []).filter((s) => markOf(plan, s.id).done).length;

    return {
      version: 3,
      from: iso(dates[0]),
      to: iso(dates[6]),
      createdAt: new Date().toISOString(),
      sessions,
      onTheGo,
      totals,
      // Where the student stood when this week was made; progressAfter adds this week's ticks to it.
      base: {
        studied: prog.studied,
        first: prog.first,
        reviewed: prog.reviewed.slice(-200), // capped so study_states stays small
        owed: owedBefore,
        want,
        cap: Object.fromEntries(targets.map((s) => [s.id, s.minutes * 2])),
      },
      marks: {}, // session id -> { done, skipped, moved, steps, at } (setMark)
      last: finished ? { done: ticked(previous), planned: previous.sessions.length } : previous?.last || null,
    };
  }

  window.BarebonesPlan = { buildWeek, blocksOf, queueFor, progressAfter, owedAfter, statusOf, missedSessions, sessionsOn, markOf, setMark, mergeMarks };
})();
