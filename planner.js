(function () {
  "use strict";

  // Study-planner intake: what Bear needs before he writes a plan (BEAR.md "Study plan").
  // Same frame and classes as onboarding.js; app.js supplies the subjects and saves the answers.
  // shape() turns the answers into the plan's outline and the rules Bear's tips added; write_plan fills in sessions.

  const GLYPHS = {
    check: '<polyline points="20 6 9 17 4 12"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    gauge: '<path d="M12 14 16 9"/><path d="M3.3 18a10 10 0 1 1 17.4 0Z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    school: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r=".5"/><circle cx="16" cy="14.5" r=".5"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>',
    sunrise: '<path d="M12 2v6M4.9 10.9l1.4 1.4M2 18h20M19.1 10.9l-1.4 1.4M16 18a4 4 0 0 0-8 0"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sunset: '<path d="M12 10V2M4.9 10.9l1.4 1.4M2 18h20M19.1 10.9l-1.4 1.4M16 18a4 4 0 0 0-8 0"/><path d="m16 6-4 4-4-4"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    shuffle: '<path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22"/><path d="m18 2 4 4-4 4"/><path d="M2 6h1.9c1.5 0 2.9.9 3.6 2.2"/><path d="M22 18h-5.9c-1.3 0-2.6-.7-3.3-1.8l-.5-.8"/><path d="m18 14 4 4-4 4"/>',
    lunch: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  };

  const DAYS = [["mon", "Mon"], ["tue", "Tue"], ["wed", "Wed"], ["thu", "Thu"], ["fri", "Fri"], ["sat", "Sat"], ["sun", "Sun"]];
  const FULL_DAY = { mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday" };
  const DURATIONS = [[0, "Off"], [30, "30m"], [60, "1h"], [90, "1h 30m"], [120, "2h"], [180, "3h+"]];
  const TIMES = [
    { id: "morning", label: "Early morning", hint: "Before school", icon: "sunrise" },
    { id: "afternoon", label: "After school", hint: "Bag down, straight in", icon: "sun" },
    { id: "evening", label: "Evening", hint: "After dinner", icon: "sunset" },
    { id: "night", label: "Late night", hint: "When it's quiet", icon: "moon" },
    { id: "any", label: "No favourite", hint: "Whenever suits", icon: "shuffle" },
  ];
  const SHORT = [
    { id: "commute", label: "Bus or train", hint: "Or a lift", icon: "bus" },
    { id: "lunch", label: "Lunch break", hint: "Part of it", icon: "lunch" },
    { id: "before", label: "Before school", hint: "Early arrivals", icon: "sunrise" },
  ];
  const COMMUTE = [10, 20, 30, 45];
  const BLOCK = 45; // longest single-subject block (BEAR.md: never three hours of one thing)
  const SCHOOL_DAYS = DAYS.slice(0, 5);
  const PERIOD_LENGTHS = [35, 40, 45, 60, 80]; // 80 = a double period
  const MAX_PERIODS = 10;
  // CAO points (points-calculator.js has the full scale and the rules): best six count, +25 for Higher Maths H6 or above.
  const CAO = { higher: [100, 88, 77, 66, 56, 46, 37, 0], ordinary: [56, 46, 37, 28, 20, 12, 0, 0] };
  const COUNTED = 6;
  const MAX_POINTS = 625;

  const STEPS = [
    { id: "now", kicker: "Now", icon: "gauge" },
    { id: "goal", kicker: "Goals", icon: "target" },
    { id: "days", kicker: "Days", icon: "calendar" },
    { id: "time", kicker: "Time", icon: "clock" },
    { id: "periods", kicker: "School", icon: "school" },
    { id: "short", kicker: "Short", icon: "bus" },
    { id: "scope", kicker: "Scope", icon: "layers" },
  ];

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const grade = (s, n) => (n ? `${s.level === "ordinary" ? "O" : "H"}${n}` : "?");
  // Always whole hours and minutes, e.g. "6h 30m", never "6.5h".
  const hours = (min) => {
    const m = Math.round(min / 5) * 5;
    const h = Math.floor(m / 60);
    return [h && `${h}h`, m % 60 && `${m % 60}m`].filter(Boolean).join(" ") || "0m";
  };
  const list = (names) => names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

  function icon(name) {
    const body = GLYPHS[name] || (typeof ICONS !== "undefined" && ICONS[name]) || GLYPHS.layers;
    return `<svg class="ob-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  // Crunch work left in a subject (crunch-chapters.js): minutes of the kept chapters' points the goal grade needs
  // (Crunch value decides which points), and minutes of everything kept. null when the subject has no Crunch yet.
  const crunchKey = (s) => (s.id === "maths" && s.level === "ordinary" ? "maths-ordinary" : s.id);
  // Only the climb counts: what the goal needs minus what their current grade already covers. "Not sure" stands for
  // the national median grade (a.typical). shortcut: assumes everything below their grade is known; per-point
  // diagnostics replace that once Bear has them.
  function workOf(a, s) {
    const data = a.crunch?.[crunchKey(s)];
    if (!data) return null;
    const skipped = a.skipped[s.id] || [];
    const need = (row, g) => (g >= 8 ? 0 : row[g]);
    const g = a.goal[s.id] || 3;
    const now = a.now[s.id] || a.typical?.[s.id] || 5;
    let goal = 0, climb = 0, all = 0;
    for (const [chapter, row] of Object.entries(data)) {
      if (skipped.includes(chapter)) continue;
      all += row[0];
      goal += need(row, g);
      climb += Math.max(0, need(row, g) - need(row, now));
    }
    // Already at the goal: a tenth of it still comes back as review, so the subject keeps a slot.
    return { goal: Math.max(climb, Math.round(goal / 10)), all };
  }

  // The national median grade for a subject and level (grade-stats.js, SEC figures); H5/O5 if there are none.
  const STATS_NAME = { maths: "Mathematics", pe: "Physical Education" };
  function medianGrade(s) {
    const p = window.BB_GRADE_STATS?.subjects?.[STATS_NAME[s.id] || s.title]?.[s.level === "ordinary" ? "O" : "H"]?.p;
    if (!p) return 5;
    let total = 0;
    for (let i = 0; i < 8; i++) if ((total += p[i]) >= 50) return i + 1;
    return 8;
  }

  // % of the subject's candidates nationally who got grade g or better; null with no figures.
  function topShare(s, g) {
    const p = window.BB_GRADE_STATS?.subjects?.[STATS_NAME[s.id] || s.title]?.[s.level === "ordinary" ? "O" : "H"]?.p;
    return p ? p.slice(0, g).reduce((x, y) => x + y, 0) : null;
  }
  const caoPoints = (s, g) => {
    const level = s.level === "ordinary" ? "ordinary" : "higher";
    return (CAO[level][g - 1] || 0) + (s.id === "maths" && level === "higher" && g <= 6 ? 25 : 0);
  };
  // CAO points for a set of grades: the best six, bonus included.
  const pointsOf = (subjects, grades) => subjects.map((s) => (grades[s.id] ? caoPoints(s, grades[s.id]) : 0))
    .sort((x, y) => y - x).slice(0, COUNTED).reduce((x, y) => x + y, 0);

  // The least-effort goals that reach `target` points. Effort is how much rarer the goal is than where they are:
  // ln(share of students at their grade or better / share at the goal or better), so a climb most students make is
  // cheap and one into the top few percent is dear. now: { id: grade } with every subject filled in.
  // Returns { goal, points, counted: ids, reached }; when the target is out of reach, every subject aims for a 1.
  // shortcut: no figures for a subject means every grade counts as equally common (12.5% each).
  function goalsForPoints(subjects, now, target) {
    const share = (s, g) => Math.max(0.1, topShare(s, g) ?? g * 12.5);
    const cost = (s, g) => (g >= now[s.id] ? 0 : Math.log(share(s, now[s.id]) / share(s, g)));
    target = Math.max(0, Math.min(MAX_POINTS, Math.round(target)));
    // best[k][p]: least effort with k subjects counted for at least p points (p capped at target).
    const empty = () => Array.from({ length: COUNTED + 1 }, () => new Array(target + 1).fill(Infinity));
    let best = empty();
    best[0][0] = 0;
    const steps = [];
    for (const s of subjects) {
      const next = empty();
      const from = Array.from({ length: COUNTED + 1 }, () => new Array(target + 1).fill(null));
      for (let k = 0; k <= COUNTED; k++) for (let p = 0; p <= target; p++) {
        const c = best[k][p];
        if (c === Infinity) continue;
        if (c < next[k][p]) { next[k][p] = c; from[k][p] = { k, p, g: 0 }; } // not counted: stays where it is
        if (k === COUNTED) continue;
        for (let g = 1; g <= now[s.id]; g++) {
          const q = Math.min(target, p + caoPoints(s, g));
          const v = c + cost(s, g);
          if (v < next[k + 1][q] - 1e-9) { next[k + 1][q] = v; from[k + 1][q] = { k, p, g }; }
        }
      }
      steps.push(from);
      best = next;
    }
    let k = -1;
    for (let j = 0; j <= COUNTED; j++) if (best[j][target] < (k < 0 ? Infinity : best[k][target])) k = j;
    if (k < 0) {
      const goal = Object.fromEntries(subjects.map((s) => [s.id, 1]));
      return { goal, points: pointsOf(subjects, goal), counted: [], reached: false };
    }
    const goal = {};
    let p = target;
    for (let i = subjects.length - 1; i >= 0; i--) {
      const f = steps[i][k][p];
      const s = subjects[i];
      goal[s.id] = f.g || now[s.id];
      k = f.k;
      p = f.p;
    }
    // The six that count are the best six of the goals, not the DP's path (a subject that sits out can still score).
    const counted = [...subjects].sort((x, y) => caoPoints(y, goal[y.id]) - caoPoints(x, goal[x.id])).slice(0, COUNTED).map((s) => s.id);
    return { goal, points: pointsOf(subjects, goal), counted, reached: true };
  }

  // Study periods are asked as how many and how long, so they're spread Mon to Fri with no start time.
  // shortcut: the real timetable days are unknown; ask for them if sessions ever need to land on the right day.
  const spreadPeriods = (count, minutes) => Array.from({ length: count }, (_, i) =>
    ({ day: SCHOOL_DAYS[Math.floor((i * SCHOOL_DAYS.length) / count)][0], start: "", minutes }));

  // How much of a subject is still in after skips: 1 = all, 0 = left out. Subjects with no chapter list skip whole ("*").
  const keptShare = (a, s) => {
    const skipped = a.skipped[s.id] || [];
    if (!s.chapters?.length) return skipped.includes("*") ? 0 : 1;
    return 1 - s.chapters.filter((c) => skipped.includes(c.id)).length / s.chapters.length;
  };
  const isOut = (a, s) => keptShare(a, s) === 0;
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  // Whole weeks from `today` to the student's June exams. shortcut: the Leaving Cert starts in the first week of
  // June; 2 June stands in for it until the SEC timetable is published (BEAR.md, School-year calendar).
  function weeksToJune(year, today = new Date()) {
    const june = today.getMonth() >= 6 ? today.getFullYear() + 1 : today.getFullYear(); // this school year's June
    const exam = new Date(june + ({ "5th": 1, ty: 2 }[year] || 0), 5, 2);
    return Math.max(0, Math.floor(Math.round((exam - today) / 864e5) / 7)); // whole days first: the clocks change in March
  }

  // The plan's outline. Pure, so tests/planner.test.cjs can check it.
  function shape(a) {
    const included = a.subjects.filter((s) => !isOut(a, s));
    const dayMinutes = DAYS.reduce((t, [d]) => t + (a.days[d] || 0), 0);
    const slots = a.studyPeriods.has ? a.studyPeriods.slots : [];
    const periodMinutes = slots.reduce((t, p) => t + p.minutes, 0);
    const deepMinutes = dayMinutes + periodMinutes;
    const shortMinutes = a.short.includes("commute") ? a.commuteMinutes * 2 * 5 : 0; // there and back, school days
    // Time follows the Crunch work each goal needs. shortcut: subjects with no Crunch yet (languages, Art, CS) get
    // the average of the others, scaled by chapters kept; give them real study minutes when their Crunch is built.
    const work = included.map((s) => workOf(a, s));
    const known = work.filter(Boolean).map((w) => w.goal);
    const average = known.length ? known.reduce((x, y) => x + y, 0) / known.length : 1;
    let weights = included.map((s, i) => (work[i] ? work[i].goal : average * keptShare(a, s)));
    if (!weights.some((w) => w > 0)) weights = included.map(() => 1); // every goal already met: share evenly
    const total = weights.reduce((x, y) => x + y, 0);
    const bySubject = included
      .map((s, i) => ({ id: s.id, title: s.title, goalMinutes: work[i]?.goal ?? null, allMinutes: work[i]?.all ?? null,
        minutes: Math.round((deepMinutes * weights[i]) / total / 5) * 5 }))
      .sort((x, y) => y.minutes - x.minutes);
    const daysUsed = DAYS.filter(([d]) => a.days[d] > 0).length;
    const blocks = DAYS.reduce((n, [d]) => n + Math.ceil((a.days[d] || 0) / BLOCK), 0) + slots.reduce((n, p) => n + Math.ceil(p.minutes / BLOCK), 0);

    // Each rule names the LEARNING.md article behind it, for write_plan and for Bear to explain.
    const rules = [];
    const time = TIMES.find((t) => t.id === a.bestTime);
    if (included.length) rules.push({ tag: "Marks first", article: 2, text: "Everything you kept, in order of marks: what your goal needs comes first, then the rest." });
    const top = bySubject[0];
    if (top && bySubject[1] && top.minutes > bySubject[1].minutes) rules.push({ tag: "Your goals", text: `${top.title} gets the most time: it has the most to learn for your goal.` });
    rules.push({ tag: "Mixing", article: 11, text: `No more than ${BLOCK} minutes on one subject, then a different one.` });
    rules.push({ tag: "Spacing", article: 6, text: "Every topic comes back a few days later, then a few weeks later." });
    if (slots.length) rules.push({ tag: "Exam practice", article: 35, text: "Study periods are for timed exam questions, written by hand." });
    if (a.short.length) {
      const names = SHORT.filter((s) => a.short.includes(s.id)).map((s) => s.label.toLowerCase());
      rules.push({ tag: "Recall", article: 5, text: `${list(names).replace(/^./, (c) => c.toUpperCase())}: flashcards and quick questions, never new notes.` });
    }
    if (time && time.id !== "any") rules.push({ tag: "Habit", article: 36, text: `Long sessions go in the ${time.id === "afternoon" ? "afternoon" : time.label.toLowerCase()}, at the same time each day.` });
    const skipped = a.subjects.filter((s) => keptShare(a, s) < 1)
      .map((s) => (isOut(a, s) ? `all of ${s.title}` : `${plural(a.skipped[s.id].filter((id) => s.chapters.some((c) => c.id === id)).length, "chapter")} of ${s.title}`));
    if (skipped.length) rules.push({ tag: "Your call", text: `Left out: ${list(skipped)}.` });

    const warnings = [];
    if (!deepMinutes) warnings.push({ article: 6, text: "No long sessions yet, so new topics have nowhere to go. Add a day or a study period." });
    else if (daysUsed && daysUsed <= 2 && !slots.length) warnings.push({ article: 6, text: `All your time is on ${daysUsed === 1 ? "one day" : "two days"}. Spread out, the same hours stick better.` });

    // Weeks to June: does this week, repeated, cover what the goals need before the exams? Only subjects with
    // Crunch study times count, and only the first time through; reviews come on top of that.
    const counted = bySubject.filter((s) => s.goalMinutes != null);
    const goalMinutes = counted.reduce((t, s) => t + s.goalMinutes, 0);
    const weeksNeeded = deepMinutes && goalMinutes ? Math.ceil(goalMinutes / deepMinutes) : null;
    const weeksLeft = a.weeksLeft ?? null;
    if (weeksNeeded && weeksLeft && weeksNeeded <= weeksLeft) {
      rules.push({ tag: "June", text: `${weeksNeeded} weeks of learning for your goals, ${weeksLeft} weeks to June. The rest goes on review and past papers.` });
    } else if (weeksNeeded && weeksLeft) {
      const perWeek = Math.ceil(goalMinutes / weeksLeft / 15) * 15;
      const uncounted = bySubject.filter((s) => s.goalMinutes == null).map((s) => s.title);
      warnings.push({ article: 4, tight: true, text: `Your goals need about ${hours(goalMinutes)} of learning${uncounted.length ? ` (not counting ${list(uncounted)} yet)` : ""}. At ${hours(deepMinutes)} a week that's ${weeksNeeded} weeks, and there are ${weeksLeft} to June. About ${hours(perWeek)} a week would get there.` });
    }

    return { deepMinutes, shortMinutes, blocks, daysUsed, bySubject, rules, warnings, goalMinutes, weeksNeeded, weeksLeft };
  }

  // Bear's tip for a step, reacting to the answers so far. Short, sourced in LEARNING.md, no em dashes.
  function tipFor(id, a) {
    const subjectsNamed = (ids) => list(a.subjects.filter((s) => ids.includes(s.id)).map((s) => s.title));
    if (id === "now") {
      if (a.subjects.some((s) => a.now[s.id] === 0)) return { anim: "idle", text: "Not sure is a fine answer. Until your first tests, I'll assume you're where most students are." };
      return { anim: "read", text: "Honest beats hopeful. Most students misjudge what they know, and I can only plan for the student who's actually here." };
    }
    if (id === "goal") {
      const plan = a.goalMode === "points" ? a.pointsPlan : null;
      if (plan && !plan.reached) return { anim: "sad", text: `Your subjects top out at ${plan.points} points, so I've aimed every one at a 1. Try a lower target.` };
      if (plan) return { anim: "write", text: "Your best six count. I aimed for the grades most students already reach, so each climb is as small as it can be." };
      const big = a.subjects.filter((s) => !isOut(a, s) && a.now[s.id] && a.now[s.id] - a.goal[s.id] >= 3);
      if (big.length) return { anim: "surprise", text: `${subjectsNamed(big.map((s) => s.id))}: that's a big climb. Doable. I'll put the time where the marks are.` };
      return { anim: "write", text: "Goals decide where the time goes. The bigger the gap, the more of your week a subject gets." };
    }
    if (id === "days") {
      const used = DAYS.filter(([d]) => a.days[d] > 0).length;
      const mins = DAYS.reduce((t, [d]) => t + (a.days[d] || 0), 0);
      if (!used) return { anim: "idle", text: "Pick the days you can give me. Thirty minutes counts." };
      if (used <= 2) return { anim: "sad", text: "Two long days lose to five short ones. Spread the same hours out and more of it sticks." };
      if (mins >= 1200) return { anim: "surprise", text: "That's a lot on top of school. A smaller plan you keep beats a bigger one you drop." };
      return { anim: "clap", text: "Good. Short sessions most days beat a marathon on Sunday." };
    }
    if (id === "time") {
      if (a.bestTime === "night") return { anim: "sleep", text: "Night owl. Fine. Same time every night, though, so it's a habit and not a decision." };
      if (a.bestTime === "any") return { anim: "idle", text: "Then I'll pick, and keep it the same each day. One less thing to decide." };
      if (a.bestTime) return { anim: "wave", text: "Noted. Same time each day means you never have to decide to start." };
      return { anim: "idle", text: "Pick the time you'll actually keep, not the one you wish you'd keep." };
    }
    if (id === "periods") {
      if (a.studyPeriods.has === true) return { anim: "write", text: "Study periods are the closest you get to exam conditions: a desk, quiet, a clock. That's where your handwritten exam questions go." };
      if (a.studyPeriods.has === false) return { anim: "idle", text: "No study periods. Fine, we'll find that time elsewhere." };
      return { anim: "read", text: "This one matters. A study period is the best slot in most students' week." };
    }
    if (id === "short") {
      if (a.short.includes("commute")) return { anim: "clap", text: "Ten minutes of flashcards on the bus does more than an hour of rereading. Pulling it out of memory is what makes it stick." };
      if (a.short.length) return { anim: "wave", text: "Small gaps add up. They get quick recall, never new notes." };
      return { anim: "idle", text: "None? Fair enough. If a bus ride turns up, tell me." };
    }
    if (id === "scope") {
      const picking = a.subjects.filter((s) => a.skipSome?.includes(s.id) && keptShare(a, s) === 1).map((s) => s.id);
      const cut = a.subjects.filter((s) => keptShare(a, s) < 1).map((s) => s.id);
      if (picking.length) return { anim: "idle", text: `Tap what to skip in ${subjectsNamed(picking)}. Everything else stays in.` };
      if (cut.length) return { anim: "sad", text: `Skipping parts of ${subjectsNamed(cut)}. Your call. What's left still goes most marks first.` };
      return { anim: "read", text: "Everything goes in, most marks first. If time runs out, what's left over is what mattered least." };
    }
    return { anim: "clap", text: "That's the shape of it. Next I fill in the sessions, and you promise to turn up." };
  }

  // The pixel bear (every frame inlined) and the Crunch summary load only when the planner opens.
  function loadScript(src, global) {
    if (window[global]) return Promise.resolve();
    return new Promise((resolve) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = s.onerror = () => resolve();
      document.head.appendChild(s);
    });
  }

  // subjects: [{ id, title, level }] from onboarding. initial: a saved planIntake to edit.
  // year: onboarding's school year ("ty", "5th", "6th"), for the weeks to June.
  function open({ subjects, year = "6th", initial = {}, editing = false, onComplete }) {
    document.getElementById("plannerScreen")?.remove();

    const a = {
      weeksLeft: weeksToJune(year),
      subjects,
      now: { ...(initial.now || {}) },
      goal: { ...(initial.goal || {}) },
      days: { ...(initial.days || {}) },
      bestTime: initial.bestTime || "",
      studyPeriods: {
        has: initial.studyPeriods?.has ?? null,
        slots: (initial.studyPeriods?.slots || []).map((p) => ({ ...p })),
        minutes: initial.studyPeriods?.minutes ?? initial.studyPeriods?.slots?.[0]?.minutes ?? 40,
      },
      goalMode: initial.pointsTarget ? "points" : "grades",
      points: initial.pointsTarget || 0,
      crunch: window.CRUNCH_CHAPTERS || null,
      short: (initial.short || []).filter((id) => SHORT.some((s) => s.id === id)),
      commuteMinutes: initial.commuteMinutes || 20,
      skipped: Object.fromEntries(Object.entries(initial.skipped || {}).filter(([id]) => subjects.some((s) => s.id === id))),
    };
    a.skipSome = Object.keys(a.skipped); // subjects on "Skip some"; "Study everything" is the default
    const goalTouched = new Set(Object.keys(a.goal));
    let handGoals = null; // their grade-by-grade goals, kept while they look at a points target
    // A goal they haven't set yet sits one grade above where they are (H3 if they're not sure).
    const defaultGoals = () => subjects.forEach((s) => {
      if (!goalTouched.has(s.id)) a.goal[s.id] = a.now[s.id] ? Math.max(1, a.now[s.id] - 1) : 3;
    });
    defaultGoals();
    // A "Not sure" subject counts as the national median grade.
    const nowOf = (s) => a.now[s.id] || medianGrade(s);
    const kept = () => subjects.filter((s) => !isOut(a, s));
    function solvePoints() {
      a.pointsPlan = goalsForPoints(kept(), Object.fromEntries(kept().map((s) => [s.id, nowOf(s)])), a.points);
      Object.assign(a.goal, a.pointsPlan.goal);
      kept().forEach((s) => goalTouched.add(s.id));
    }
    function setPeriods(count, minutes) {
      const sp = a.studyPeriods;
      sp.minutes = minutes;
      sp.slots = spreadPeriods(Math.max(1, Math.min(MAX_PERIODS, count)), minutes);
    }

    let stepIndex = 0;
    let direction = 1;
    let bear = null;

    const root = document.createElement("section");
    root.id = "plannerScreen";
    root.className = "ob-screen pl-screen";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "obTitle");
    root.innerHTML = `
      <div class="ob-aura" aria-hidden="true"><span class="ob-blob ob-blob-a"></span><span class="ob-blob ob-blob-b"></span><span class="ob-blob ob-blob-c"></span></div>
      <div class="ob-frame" style="--steps:${STEPS.length}">
        <header class="ob-head">
          <div class="ob-head-top">
            <img class="ob-logo" src="design_handoff_barebones_landing/assets/logo-wordmark.png" alt="barebones" />
            ${editing ? `<button type="button" class="ob-close" data-ob-close aria-label="Close without saving">${icon("close")}</button>` : ""}
          </div>
          <div class="pl-progress" role="progressbar" aria-label="Planner progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <div class="pl-progress-track"><span class="ob-rail-fill"></span></div>
            <b class="pl-progress-num">0%</b>
          </div>
        </header>
        <div class="ob-stage"></div>
        <aside class="pl-bear" aria-live="polite">
          <span class="pl-bear-sprite" aria-hidden="true"></span>
          <p class="pl-bear-text"><b>Bear</b><span></span></p>
        </aside>
        <footer class="ob-foot">
          <button type="button" class="ob-back" data-ob-back>${icon("arrowLeft")}<span>Back</span></button>
          <button type="button" class="ob-next" data-ob-next><span>Continue</span>${icon("arrowRight")}</button>
        </footer>
      </div>`;
    document.body.appendChild(root);
    document.body.classList.add("onboarding-open");

    const stage = root.querySelector(".ob-stage");
    const nextBtn = root.querySelector("[data-ob-next]");
    const backBtn = root.querySelector("[data-ob-back]");
    const tipText = root.querySelector(".pl-bear-text span");
    const bubble = root.querySelector(".pl-bear-text");
    const sprite = root.querySelector(".pl-bear-sprite");
    loadScript("./crunch-chapters.js?v=1", "CRUNCH_CHAPTERS").then(() => { a.crunch = window.CRUNCH_CHAPTERS || null; });
    loadScript("./grade-stats.js?v=1", "BB_GRADE_STATS").then(() => {
      a.typical = Object.fromEntries(subjects.map((s) => [s.id, medianGrade(s)]));
      if (root.isConnected && !isDone()) refresh(); // the "Not sure" medians and the Top x% labels need the figures
    });
    loadScript("./mascot/bear/bear-mascot.js", "BearMascot").then(() => {
      if (!window.BearMascot || !root.isConnected) return;
      bear = new window.BearMascot(sprite, { scale: 2, anim: "idle" });
      setTip();
    });

    const isDone = () => stepIndex >= STEPS.length;
    const stepId = () => (isDone() ? "done" : STEPS[stepIndex].id);

    function setTip() {
      const tip = tipFor(stepId(), a);
      if (tipText.textContent !== tip.text) {
        tipText.textContent = tip.text;
        bubble.classList.remove("is-new");
        void bubble.offsetWidth; // restart the pop
        bubble.classList.add("is-new");
      }
      bear?.play(tip.anim);
    }

    function isValid(id) {
      if (id === "days") return DAYS.some(([d]) => a.days[d] > 0) || a.studyPeriods.has === true;
      if (id === "time") return Boolean(a.bestTime);
      if (id === "periods") return a.studyPeriods.has === false || (a.studyPeriods.has === true && a.studyPeriods.slots.length > 0);
      if (id === "goal") return a.goalMode !== "points" || a.points > 0;
      if (id === "scope") return subjects.some((s) => !isOut(a, s));
      return true;
    }

    const titles = {
      now: "Where are you <em>now</em>?",
      goal: "Where do you want to <em>be</em>?",
      days: "Which days can you <em>study</em>?",
      time: "When do you study <em>best</em>?",
      periods: "Do you have <em>study periods</em> in school?",
      short: "Any <em>short</em> gaps in your day?",
      scope: "What should the plan <em>cover</em>?",
    };
    const subs = {
      now: "Slide to your latest result in each: a test, a mock or your best guess.",
      goal: "The grades you're aiming for in June, or just the points you need.",
      days: "Roughly how long on each day, outside school.",
      time: "For the longer sessions.",
      periods: "Timetabled classes where you just study. How many a week, and how long each one is.",
      short: "Five or ten minutes is plenty for flashcards. Pick all that apply.",
      scope: "Bear plans the points worth the most marks first. Skip any chapters you don't sit.",
    };

    // Grades run H8 to H1 left to right, so a better grade sits further right.
    const pos = (g) => (8 - g) / 7;
    // How common a grade is nationally (this grade or better): "Top 13%" for strong grades, "73% reach this" for the rest.
    function gradeLabel(s, g) {
      const top = topShare(s, g);
      if (top == null) return "";
      return top <= 50 ? `Top ${Math.max(1, Math.round(top))}%` : `${Math.round(top)}% reach this`;
    }
    const gradeText = (s, g) => [grade(s, g), gradeLabel(s, g) && `${gradeLabel(s, g)} nationally`].filter(Boolean).join(", ");
    const outHtml = (s, g, unsure) => (unsure ? `<b>?</b><small>Most get ${grade(s, g)}</small>` : `<b>${grade(s, g)}</b><small>${gradeLabel(s, g)}</small>`);

    function gradeRows(kind) {
      return `<div class="ob-levels pl-rows">${subjects.map((s, i) => {
        const unsure = kind === "now" && !a.now[s.id];
        const g = a[kind][s.id] || nowOf(s);
        const now = kind === "goal" ? a.now[s.id] : 0;
        return `<div class="ob-level-row pl-row pl-grade ${isOut(a, s) ? "is-off" : ""} ${unsure ? "is-unsure" : ""} ${now ? "has-now" : ""}" style="--i:${i}">
          <span class="ob-level-icon">${icon(s.id)}</span>
          <span class="ob-level-name">${esc(s.title)}${now ? `<small>now ${grade(s, now)}</small>` : ""}</span>
          <div class="pl-slide" style="--v:${pos(g)};--n:${now ? pos(now) : 0}">
            <input type="range" class="pl-range" min="1" max="8" step="1" value="${9 - g}" data-${kind}="${s.id}"
              aria-label="${esc(s.title)} ${kind === "now" ? "current grade" : "goal grade"}" aria-valuetext="${unsure ? "Not sure" : gradeText(s, g)}" />
            <output class="pl-grade-out">${outHtml(s, g, unsure)}</output>
          </div>
          ${kind === "now" ? `<button type="button" class="pl-chip pl-chip-wide pl-unsure ${unsure ? "is-on" : ""}" aria-pressed="${unsure}" data-unsure="${s.id}">Not sure</button>` : ""}
        </div>`;
      }).join("")}</div>`;
    }

    // Dragging a slider updates its row in place; re-rendering would drop the drag.
    function moveSlider(input) {
      const kind = input.dataset.now ? "now" : "goal";
      const s = subjects.find((x) => x.id === input.dataset[kind]);
      const g = 9 - Number(input.value);
      a[kind][s.id] = g;
      if (kind === "now") defaultGoals();
      else goalTouched.add(s.id);
      const row = input.closest(".pl-grade");
      row.classList.remove("is-unsure");
      row.querySelector("[data-unsure]")?.classList.remove("is-on");
      row.querySelector("[data-unsure]")?.setAttribute("aria-pressed", "false");
      input.parentElement.style.setProperty("--v", pos(g));
      input.setAttribute("aria-valuetext", gradeText(s, g));
      row.querySelector(".pl-grade-out").innerHTML = outHtml(s, g, false);
      const total = root.querySelector("[data-total]");
      if (total) total.textContent = pointsOf(kept(), a.goal);
      renderFoot();
    }

    const goalModes = () => `<div class="pl-chips pl-mode" role="radiogroup" aria-label="Set your goals by">
      ${[["grades", "Grade by grade"], ["points", "A points target"]].map(([v, l]) => `<button type="button" class="pl-chip pl-chip-wide ${a.goalMode === v ? "is-on" : ""}" role="radio" aria-checked="${a.goalMode === v}" data-goalmode="${v}">${l}</button>`).join("")}
    </div>`;

    // The points route: each subject's goal, and whether it's one of the six that count.
    function pointsOut() {
      const plan = a.pointsPlan;
      return `<div class="ob-levels pl-rows">${kept().map((s, i) => {
        const now = nowOf(s), g = plan.goal[s.id], counts = plan.counted.includes(s.id);
        const from = a.now[s.id] ? grade(s, now) : `about ${grade(s, now)}`;
        const how = !plan.reached ? `From ${from}` : !counts ? "Not in your best six" : g < now ? `${from} to ${grade(s, g)}` : `Keep your ${grade(s, g)}`;
        return `<div class="ob-level-row pl-row pl-route ${plan.reached && !counts ? "is-off" : ""}" style="--i:${i}">
          <span class="ob-level-icon">${icon(s.id)}</span>
          <span class="ob-level-name">${esc(s.title)}<small>${how}</small></span>
          <span class="pl-grade-out"><b>${grade(s, g)}</b><small>${gradeLabel(s, g)}</small></span>
        </div>`;
      }).join("")}</div>
      <p class="ob-meta"><span class="ob-meta-num">${plan.points}</span> points from these grades</p>
      <button type="button" class="pl-add" data-goalmode="grades" data-keep>Adjust grade by grade</button>`;
    }

    function tiles(items, isOn, attr, cls = "") {
      return `<div class="ob-grid pl-tiles ${cls}">${items.map((t, i) => `
        <button type="button" class="ob-tile ${isOn(t.id) ? "is-on" : ""}" ${attr}="${t.id}" aria-pressed="${isOn(t.id)}" style="--i:${i}">
          <span class="ob-tile-icon">${icon(t.icon)}</span>
          <span class="ob-tile-label">${esc(t.label)}</span>
          ${t.hint ? `<span class="pl-tile-hint">${esc(t.hint)}</span>` : ""}
          <span class="ob-tick">${icon("check")}</span>
        </button>`).join("")}</div>`;
    }

    function bodyFor(id) {
      if (id === "now") return gradeRows("now");
      if (id === "goal") {
        if (a.goalMode === "grades") {
          return `${goalModes()}${gradeRows("goal")}
            <p class="ob-meta"><span class="ob-meta-num" data-total>${pointsOf(kept(), a.goal)}</span> CAO points from your best six</p>`;
        }
        solvePoints(); // the route follows their current grades, which may have changed since
        return `${goalModes()}
          <label class="pl-stepper pl-points"><span>Points you need</span>
            <input type="number" class="pl-time pl-points-in" inputmode="numeric" min="0" max="${MAX_POINTS}" step="5" value="${a.points}" data-points /></label>
          <div class="pl-points-out">${pointsOut()}</div>`;
      }
      if (id === "days") {
        const total = DAYS.reduce((t, [d]) => t + (a.days[d] || 0), 0);
        return `<div class="ob-levels pl-rows">${DAYS.map(([d, label], i) => `
          <div class="ob-level-row pl-row pl-day ${a.days[d] ? "" : "is-off"}" style="--i:${i}">
            <span class="pl-day-name">${label}</span>
            <div class="pl-chips" role="radiogroup" aria-label="${label}">
              ${DURATIONS.map(([m, l]) => `<button type="button" class="pl-chip pl-chip-wide ${(a.days[d] || 0) === m ? "is-on" : ""} ${m ? "" : "is-zero"}" role="radio" aria-checked="${(a.days[d] || 0) === m}" data-day="${d}" data-v="${m}">${l}</button>`).join("")}
            </div>
          </div>`).join("")}</div>
          <p class="ob-meta"><span class="ob-meta-num">${hours(total)}</span> a week</p>`;
      }
      if (id === "time") return tiles(TIMES, (t) => a.bestTime === t, "data-time", "pl-tiles-5");
      if (id === "periods") {
        const sp = a.studyPeriods;
        const n = sp.slots.length;
        return `${tiles([{ id: "yes", label: "Yes", hint: "I have study periods", icon: "school" }, { id: "no", label: "No", hint: "Not on my timetable", icon: "close" }],
          (v) => (v === "yes" ? sp.has === true : sp.has === false), "data-periods", "pl-tiles-2")}
          ${sp.has ? `<div class="pl-periods">
            <div class="pl-stepper"><span>How many a week</span>
              <button type="button" class="pl-chip pl-step" data-pcount="-1" aria-label="One fewer study period, ${n} now" aria-disabled="${n <= 1}">&minus;</button>
              <b class="ob-meta-num" aria-live="polite">${n}</b>
              <button type="button" class="pl-chip pl-step" data-pcount="1" aria-label="One more study period, ${n} now" aria-disabled="${n >= MAX_PERIODS}">+</button>
            </div>
            <div class="pl-stepper"><span>How long is each</span><div class="pl-chips" role="radiogroup" aria-label="Length of each study period">
              ${PERIOD_LENGTHS.map((m) => `<button type="button" class="pl-chip pl-chip-wide ${sp.minutes === m ? "is-on" : ""}" role="radio" aria-checked="${sp.minutes === m}" data-plen="${m}">${hours(m)}</button>`).join("")}
            </div></div>
            <p class="ob-meta"><span class="ob-meta-num">${hours(sp.slots.reduce((t, p) => t + p.minutes, 0))}</span> a week in school</p>
          </div>` : ""}`;
      }
      if (id === "short") {
        return `${tiles(SHORT, (v) => a.short.includes(v), "data-short", "pl-tiles-5")}
          ${a.short.includes("commute") ? `<div class="pl-stepper"><span>The trip, one way</span><div class="pl-chips" role="radiogroup" aria-label="Trip length">
            ${COMMUTE.map((m) => `<button type="button" class="pl-chip pl-chip-wide ${a.commuteMinutes === m ? "is-on" : ""}" role="radio" aria-checked="${a.commuteMinutes === m}" data-commute="${m}">${m === 45 ? "45m+" : `${m}m`}</button>`).join("")}
          </div></div>` : ""}`;
      }
      if (id === "scope") {
        return `<div class="ob-levels pl-rows">${subjects.map((s, i) => {
          const some = a.skipSome.includes(s.id);
          const kept = keptShare(a, s);
          const skipped = a.skipped[s.id] || [];
          const items = s.chapters?.length ? s.chapters : [{ id: "*", title: `All of ${s.title}` }];
          const count = items.filter((c) => skipped.includes(c.id)).length;
          const status = kept === 0 ? "Not in the plan" : count ? `Skipping ${count} of ${plural(items.length, "chapter")}` : some ? "Tap what to skip" : "Everything, most marks first";
          return `<div class="ob-level-row pl-row ${kept === 0 ? "is-off" : ""}" style="--i:${i}">
            <span class="ob-level-icon">${icon(s.id)}</span>
            <span class="ob-level-name">${esc(s.title)}<small>${status}</small></span>
            <div class="pl-chips" role="radiogroup" aria-label="${esc(s.title)}">
              <button type="button" class="pl-chip pl-chip-wide ${some ? "" : "is-on"}" role="radio" aria-checked="${!some}" data-mode="${s.id}" data-v="all">Study everything</button>
              <button type="button" class="pl-chip pl-chip-wide ${some ? "is-on" : ""}" role="radio" aria-checked="${some}" data-mode="${s.id}" data-v="some">Skip some</button>
            </div>
            ${some ? `<div class="pl-chapters" role="group" aria-label="${esc(s.title)}: chapters to skip">${items.map((c) => {
              const off = skipped.includes(c.id);
              return `<button type="button" class="pl-chapter ${off ? "is-off" : ""}" aria-pressed="${off}" data-chapter="${s.id}" data-v="${esc(c.id)}">${icon(off ? "close" : "check")}<span>${esc(c.title)}</span></button>`;
            }).join("")}</div>` : ""}
          </div>`;
        }).join("")}</div>`;
      }
      return "";
    }

    function summary() {
      const p = shape(a);
      const max = Math.max(1, ...p.bySubject.map((s) => s.minutes));
      return `<div class="ob-panel pl-done">
        <h2 id="obTitle" class="ob-title" tabindex="-1">Here's your <em>week.</em></h2>
        <p class="ob-sub">The shape of the plan. Bear fills in the sessions next.</p>
        <div class="pl-stats">
          <div style="--i:0"><b>${hours(p.deepMinutes)}</b><span>long sessions</span></div>
          <div style="--i:1"><b>${p.blocks}</b><span>blocks of ${BLOCK} min or less</span></div>
          <div style="--i:2"><b>${hours(p.shortMinutes)}</b><span>on the go</span></div>
        </div>
        ${p.warnings.map((w) => `<p class="pl-warn">${esc(w.text)}</p>`).join("")}
        ${p.bySubject.length ? `<ol class="pl-bars">${p.bySubject.map((s, i) => `
          <li style="--i:${i};--w:${s.minutes / max}"><span>${esc(s.title)}</span><i></i><b>${hours(s.minutes)}</b></li>`).join("")}</ol>` : ""}
        ${weekTable(p)}
      </div>`;
    }

    // The week day by day, and what each day's time goes on: from the same builder as the real plan (plan-week.js),
    // so it's a close preview (the real week also carries on from last week's plan). Without it, days show no subjects.
    let week = null, pinned = null;
    function weekTable(p) {
      week = Object.fromEntries(DAYS.map(([d]) => [d, { total: 0, subjects: [] }]));
      pinned = null; // a fresh summary starts unpinned, after Back and returning too
      const slots = a.studyPeriods.has ? a.studyPeriods.slots : [];
      for (const [d] of DAYS) week[d].total = (a.days[d] || 0) + slots.filter((x) => x.day === d).reduce((t, x) => t + x.minutes, 0);
      try {
        const plan = window.BarebonesPlan?.buildWeek({ intake: { ...a, studyPeriods: { ...a.studyPeriods, slots }, outline: p }, subjects, crunch: a.crunch || {}, today: new Date() });
        const by = {};
        for (const x of plan?.sessions || []) (by[x.day] ||= {})[x.subjectTitle] = (by[x.day][x.subjectTitle] || 0) + x.minutes;
        for (const [d] of DAYS) week[d].subjects = Object.entries(by[d] || {}).sort((x, y) => y[1] - x[1]);
      } catch (error) {
        console.warn("Planner week", error);
      }
      const max = Math.max(1, ...DAYS.map(([d]) => week[d].total));
      return `<section class="pl-week" aria-labelledby="plWeekTitle">
        <h3 id="plWeekTitle" class="pl-week-title">Day by day</h3>
        <div class="pl-week-days">${DAYS.map(([d, l], i) => {
          const t = week[d].total;
          return `<button type="button" class="pl-wday ${t ? "" : "is-off"}" data-wday="${d}" aria-pressed="false" aria-controls="plWeekDetail"
            aria-label="${FULL_DAY[d]}: ${t ? hours(t) : "no study"}" style="--i:${i};--h:${t / max}">
            <span class="pl-wday-bar" aria-hidden="true"><i></i></span><b>${t ? hours(t) : "Off"}</b><span>${l}</span></button>`;
        }).join("")}</div>
        <div id="plWeekDetail" class="pl-week-detail" aria-live="polite">${dayDetail(null)}</div>
      </section>`;
    }
    function dayDetail(d) {
      if (!d) return `<p class="pl-week-hint">${window.matchMedia?.("(hover: hover)").matches ? "Hover over" : "Tap"} a day to see what it goes on.</p>`;
      const day = week[d];
      if (!day.total) return `<p class="pl-week-hint"><b>${FULL_DAY[d]}</b>: a day off.</p>`;
      if (!day.subjects.length) return `<p class="pl-week-hint"><b>${FULL_DAY[d]}</b>: ${hours(day.total)}. Bear picks the subjects when he fills in the sessions.</p>`;
      return `<p class="pl-week-day"><b>${FULL_DAY[d]}</b><span>${hours(day.total)}</span></p>
        <ul class="pl-week-subjects">${day.subjects.map(([title, m]) => `<li style="--w:${m / day.total}"><span>${esc(title)}</span><i aria-hidden="true"></i><b>${hours(m)}</b></li>`).join("")}</ul>`;
    }
    // Hover (or focus) shows a day; a tap or click pins it, and a second tap on the same day unpins.
    function showDay(d, pin) {
      if (pin) pinned = pinned === d ? null : d;
      const show = pin ? pinned : d || pinned;
      const box = root.querySelector("#plWeekDetail");
      if (!box) return;
      box.innerHTML = dayDetail(show);
      root.querySelectorAll("[data-wday]").forEach((b) => {
        b.classList.toggle("is-on", b.dataset.wday === show);
        b.setAttribute("aria-pressed", String(b.dataset.wday === pinned));
      });
    }

    function renderFoot() {
      backBtn.classList.toggle("is-hidden", stepIndex === 0);
      backBtn.tabIndex = stepIndex === 0 ? -1 : 0;
      nextBtn.disabled = !isDone() && !isValid(stepId());
      nextBtn.querySelector("span").textContent = isDone() ? "Looks right" : stepIndex === STEPS.length - 1 ? "See my week" : "Continue";
      const pct = Math.round((Math.min(stepIndex, STEPS.length) / STEPS.length) * 100); // the summary is 100%
      root.querySelector(".ob-rail-fill").style.setProperty("--p", String(pct / 100));
      root.querySelector(".pl-progress").setAttribute("aria-valuenow", String(pct));
      root.querySelector(".pl-progress-num").textContent = `${pct}%`;
      setTip();
    }

    function render({ animate = true } = {}) {
      const id = stepId();
      const wrap = document.createElement("div");
      wrap.innerHTML = id === "done" ? summary()
        : `<div class="ob-panel" data-step="${id}"><h2 id="obTitle" class="ob-title">${titles[id]}</h2><p class="ob-sub">${subs[id]}</p><div class="ob-body">${bodyFor(id)}</div></div>`;
      const panel = wrap.firstElementChild;
      const old = stage.querySelector(".ob-panel:not(.is-leaving)");
      if (old && animate && !reducedMotion()) {
        old.classList.add("is-leaving");
        old.style.setProperty("--dir", direction);
        window.setTimeout(() => old.remove(), 340);
      } else old?.remove();
      panel.style.setProperty("--dir", direction);
      stage.appendChild(panel);
      renderFoot();
      // The summary opens on its heading: focusing Monday's button would open Monday before they've chosen a day.
      window.setTimeout(() => (id === "done" ? panel.querySelector("#obTitle") : panel.querySelector(".is-on, button"))?.focus({ preventScroll: true }), animate ? 260 : 0);
    }

    // Re-render the current step's body in place, keeping focus on the same control.
    function refresh() {
      const body = stage.querySelector(".ob-panel:not(.is-leaving) .ob-body");
      if (!body) return;
      const active = document.activeElement;
      const key = ["now", "goal", "unsure", "goalmode", "day", "time", "periods", "pcount", "plen", "short", "commute", "mode", "chapter"]
        .map((k) => (active?.dataset?.[k] != null ? `[data-${k}="${active.dataset[k]}"]${active.dataset.v != null ? `[data-v="${active.dataset.v}"]` : ""}` : ""))
        .find(Boolean);
      body.innerHTML = bodyFor(stepId());
      body.classList.add("is-static");
      if (key) body.querySelector(key)?.focus({ preventScroll: true });
      renderFoot();
    }

    function go(delta) {
      if (delta > 0 && !isDone() && !isValid(stepId())) return;
      if (delta > 0 && isDone()) return finish();
      const target = stepIndex + delta;
      if (target < 0) return;
      direction = delta > 0 ? 1 : -1;
      stepIndex = target;
      render();
    }

    function finish() {
      if (a.goalMode === "points") solvePoints(); // scope may have dropped a subject since the goal step
      const result = {
        now: { ...a.now },
        goal: { ...a.goal },
        days: Object.fromEntries(DAYS.map(([d]) => [d, a.days[d] || 0])),
        bestTime: a.bestTime,
        // slots: {day, start "HH:MM" or "", minutes}; count and minutes are what they answered
        studyPeriods: a.studyPeriods.has
          ? { has: true, count: a.studyPeriods.slots.length, minutes: a.studyPeriods.minutes, slots: a.studyPeriods.slots.map((p) => ({ ...p })) }
          : { has: a.studyPeriods.has, slots: [] },
        pointsTarget: a.goalMode === "points" ? a.points : null,
        short: [...a.short],
        commuteMinutes: a.short.includes("commute") ? a.commuteMinutes : 0,
        skipped: Object.fromEntries(Object.entries(a.skipped).filter(([, ids]) => ids.length)), // chapter ids, or "*" for a whole subject
        exempt: subjects.filter((s) => isOut(a, s)).map((s) => s.id),
        outline: shape(a), // what write_plan starts from
        completedAt: new Date().toISOString(),
      };
      showPromise(result);
    }

    // The Promise screen (mascot/bear/promise-mockup.html): hold to promise, Bear's eyes widen, then he claps
    // and asks "Will we start now?". startNow tells app.js to open the first subject straight away.
    function showPromise(result) {
      const p = result.outline;
      const frame = root.querySelector(".ob-frame");
      const time = TIMES.find((t) => t.id === a.bestTime);
      const daysOn = DAYS.filter(([d]) => a.days[d] > 0);
      const slots = a.studyPeriods.has ? a.studyPeriods.slots : [];
      const schoolOn = (d) => slots.filter((x) => x.day === d).reduce((t, x) => t + x.minutes, 0);
      const sessions = daysOn.length + slots.length;
      const first = p.bySubject[0];
      const line = p.warnings.length
        ? "I can work with this, but I'd be lying if I said it was enough."
        : `${list(daysOn.map(([d]) => FULL_DAY[d]))}${{ morning: " mornings", afternoon: " after school", evening: " evenings", night: " nights" }[a.bestTime] || ""}${a.studyPeriods.has ? ", plus your study periods" : ""}. I plan every session.`;
      const HEART = '<svg viewBox="0 0 7 6" shape-rendering="crispEdges"><path fill="#fa4c06" d="M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z"/></svg>';
      const STAR = '<svg viewBox="0 0 5 5" shape-rendering="crispEdges"><path fill="#ffb04a" d="M2 0h1v5h-1zM0 2h5v1h-5z"/><path fill="#fff" d="M2 2h1v1h-1z"/></svg>';

      frame.style.display = "none"; // .ob-frame sets display, so the hidden attribute wouldn't stick
      const view = document.createElement("div");
      view.className = "pr-screen";
      view.setAttribute("aria-labelledby", "prTitle");
      view.innerHTML = `
        <div class="pr-flash"></div>
        <p class="pr-kicker">Your week with Bear</p>
        <div class="pr-stage">
          <div class="pr-glow"></div>
          ${[[-112, -62, 0.12], [104, -78, 0.24], [-96, 24, 0.36], [118, 8, 0.48], [-58, -118, 0.6], [64, -124, 0.68], [-130, -14, 0.78], [132, -36, 0.86]]
            .map(([x, y, t], i) => `<i class="pr-star" style="--x:${x}px;--y:${y}px;--t:${t};--d:${i * 130}ms">${STAR}</i>`).join("")}
          <div class="pr-bear"></div>
          <div class="pr-hearts"></div>
        </div>
        <h2 class="pr-title" id="prTitle">Promise<span>?</span></h2>
        <p class="pr-line">${esc(line)}</p>
        ${p.warnings.map((w) => `<p class="pr-nudge">${esc(w.text)}</p>`).join("")}
        <section class="pr-week" aria-label="Your study week">
          <div class="pr-days">${DAYS.map(([d, l]) => {
            const home = a.days[d] || 0, school = schoolOn(d);
            return `<div class="pr-day"><b>${l[0]}</b><div class="pr-slot ${home || school ? "on" : ""}" ${home || school ? `aria-label="${l}: ${[home && `${hours(home)} at home`, school && `${hours(school)} at school`].filter(Boolean).join(", ")}"` : ""}>
              ${home ? `<span>${hours(home)}</span>` : ""}${school ? `<i>${hours(school)} school</i>` : ""}</div></div>`;
          }).join("")}</div>
          <div class="pr-total"><span>${plural(sessions, "session")} a week${slots.length ? `, ${slots.length} in school` : ""}</span><strong>${hours(p.deepMinutes)}</strong></div>
        </section>
        <div class="pr-actions">
          <div class="pr-hold-wrap">
            <button type="button" class="pr-hold" aria-describedby="prHint"><span>Hold to promise</span></button>
            <div class="pr-ring"></div>
          </div>
          <span id="prHint" hidden>Press and hold for about two seconds</span>
          <button type="button" class="pr-text" data-pr-change>Change the times</button>
        </div>`;
      root.appendChild(view);

      let promiseBear = null;
      const bearEl = view.querySelector(".pr-bear");
      if (window.BearMascot) { promiseBear = new window.BearMascot(bearEl, { scale: 5 }); promiseBear.still("plead", 0); }
      const hold = view.querySelector(".pr-hold");
      const label = hold.querySelector("span");
      window.setTimeout(() => hold.focus({ preventScroll: true }), 300);

      // Press and hold: the longer it's held the more hopeful he gets; letting go drains it.
      const HOLD_MS = 1800;
      let level = 0, start = 0, raf = 0, holding = false, eyes = -1, promised = false;
      const setFill = (v) => {
        view.style.setProperty("--fill", v);
        const e = v >= 0.7 ? 2 : v >= 0.34 ? 1 : 0;
        if (e === eyes) return;
        eyes = e;
        promiseBear?.still("plead", e);
        label.textContent = ["Hold to promise", "Keep holding", "Almost"][e];
      };
      const tick = (now) => {
        const dt = now - start;
        start = now;
        level = Math.min(1, Math.max(0, level + (holding ? dt / HOLD_MS : -dt / 450)));
        setFill(level);
        if (level >= 1) return celebrate();
        if (holding || level > 0) raf = requestAnimationFrame(tick);
      };
      const down = (e) => {
        if (promised || (e.type === "keydown" && (e.repeat || (e.key !== " " && e.key !== "Enter")))) return;
        e.preventDefault();
        holding = true;
        view.classList.add("is-holding");
        cancelAnimationFrame(raf);
        start = performance.now();
        raf = requestAnimationFrame(tick);
      };
      const up = () => {
        if (!holding) return;
        holding = false;
        view.classList.remove("is-holding");
        cancelAnimationFrame(raf);
        start = performance.now();
        raf = requestAnimationFrame(tick);
      };
      hold.addEventListener("pointerdown", down);
      hold.addEventListener("keydown", down);
      ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach((t) => hold.addEventListener(t, up));
      hold.addEventListener("contextmenu", (e) => e.preventDefault());

      // The button pops, he cheers, then asks whether to start straight away.
      function celebrate() {
        promised = true;
        holding = false;
        view.classList.remove("is-holding");
        view.classList.add("is-pop");
        navigator.vibrate?.([12, 40, 70]);
        view.querySelector(".pr-hearts").innerHTML = [-46, -22, 0, 24, 48, -8]
          .map((x, i) => `<i class="pr-heart" style="--x:${x}px;--d:${300 + i * 110}ms">${HEART}</i>`).join("");
        window.setTimeout(() => {
          view.classList.add("is-done");
          view.style.setProperty("--fill", 0);
          promiseBear?.play("clap");
          view.querySelector(".pr-kicker").textContent = "Locked in";
          view.querySelector(".pr-title").innerHTML = "Deal<span>.</span>";
          view.querySelector(".pr-line").textContent = "I'll have every session ready. You just turn up.";
          view.querySelector(".pr-week").outerHTML = `<section class="pr-start" aria-labelledby="prStart">
            <h3 id="prStart">Will we start now?</h3>
            ${first ? `<p>First up: <b>${esc(first.title)}</b>${first.minutes > (p.bySubject[1]?.minutes ?? -1) ? ", where your goal needs the most work" : ""}.</p>` : ""}
          </section>`;
          view.querySelector(".pr-actions").innerHTML = `
            <button type="button" class="pr-hold pr-go" data-pr-start><span>Start now</span>${icon("arrowRight")}</button>
            <button type="button" class="pr-text" data-pr-later>Later</button>`;
          view.querySelector("[data-pr-start]").focus({ preventScroll: true });
        }, 300);
        window.setTimeout(() => view.classList.remove("is-pop"), 950);
      }

      view.addEventListener("click", (event) => {
        const t = event.target.closest("button");
        if (!t) return;
        event.stopPropagation();
        if (t.dataset.prChange != null) {
          cancelAnimationFrame(raf);
          promiseBear?.destroy();
          view.remove();
          frame.style.display = "";
          stepIndex = STEPS.findIndex((st) => st.id === "days");
          direction = -1;
          return render();
        }
        if (t.dataset.prStart != null || t.dataset.prLater != null) {
          promiseBear?.destroy();
          close({ ...result, promisedAt: new Date().toISOString(), startNow: t.dataset.prStart != null, firstSubject: first?.id || "" });
        }
      });
    }

    function close(result) {
      root.classList.add("is-exiting");
      const done = () => {
        bear?.destroy();
        root.remove();
        document.body.classList.remove("onboarding-open");
        document.removeEventListener("keydown", onKey);
      };
      if (reducedMotion()) done();
      else window.setTimeout(done, 520);
      onComplete?.(result);
    }

    function onKey(event) {
      if (editing && event.key === "Escape") { event.preventDefault(); close(null); }
    }

    root.addEventListener("click", (event) => {
      // A tap on a "Not sure" slider without moving it still means "this one".
      if (event.target.matches?.(".pl-range[data-now]") && !a.now[event.target.dataset.now]) return moveSlider(event.target);
      const t = event.target.closest("button");
      if (!t || !root.contains(t)) return;
      const d = t.dataset;
      if (d.obClose != null) return close(null);
      if (d.wday) return showDay(d.wday, true);
      if (d.obNext != null) return go(1);
      if (d.obBack != null) return go(-1);

      if (d.unsure) {
        // A toggle: off sets the grade the thumb is showing (the median), so they can then slide from there.
        a.now[d.unsure] = a.now[d.unsure] ? 0 : medianGrade(subjects.find((s) => s.id === d.unsure));
        defaultGoals();
      } else if (d.goalmode) {
        if (d.goalmode === "points" && a.goalMode !== "points") {
          handGoals = { goal: { ...a.goal }, touched: new Set(goalTouched) }; // the route mustn't cost them their own goals
          if (!a.points) a.points = Math.round(pointsOf(kept(), a.goal) / 5) * 5;
        } else if (d.goalmode === "grades" && a.goalMode === "points" && d.keep == null && handGoals) {
          Object.assign(a.goal, handGoals.goal);
          goalTouched.clear();
          handGoals.touched.forEach((id) => goalTouched.add(id));
        }
        a.goalMode = d.goalmode;
      }
      else if (d.day) a.days[d.day] = Number(d.v);
      else if (d.time) a.bestTime = d.time;
      else if (d.periods) {
        a.studyPeriods.has = d.periods === "yes";
        if (a.studyPeriods.has && !a.studyPeriods.slots.length) setPeriods(1, a.studyPeriods.minutes);
      } else if (d.pcount) setPeriods(a.studyPeriods.slots.length + Number(d.pcount), a.studyPeriods.minutes);
      else if (d.plen) setPeriods(a.studyPeriods.slots.length, Number(d.plen));
      else if (d.short) a.short = a.short.includes(d.short) ? a.short.filter((s) => s !== d.short) : SHORT.map((s) => s.id).filter((s) => s === d.short || a.short.includes(s));
      else if (d.commute) a.commuteMinutes = Number(d.commute);
      else if (d.mode || d.chapter) {
        if (d.mode) {
          a.skipSome = a.skipSome.filter((id) => id !== d.mode);
          if (d.v === "some") a.skipSome.push(d.mode);
          else delete a.skipped[d.mode]; // back to everything
        } else {
          const cur = a.skipped[d.chapter] || [];
          a.skipped[d.chapter] = cur.includes(d.v) ? cur.filter((id) => id !== d.v) : [...cur, d.v];
        }
        if (a.goalMode === "points") solvePoints(); // the target now falls on the subjects still in
      }
      else return;
      refresh();
    });

    root.addEventListener("pointerover", (e) => {
      const b = e.target.closest?.("[data-wday]");
      if (b && e.pointerType === "mouse") showDay(b.dataset.wday);
    });
    root.addEventListener("pointerout", (e) => {
      if (e.pointerType === "mouse" && e.target.closest?.(".pl-week-days") && !e.relatedTarget?.closest?.(".pl-week-days")) showDay(null);
    });
    root.addEventListener("focusin", (e) => { if (e.target.dataset?.wday) showDay(e.target.dataset.wday); });

    // Sliders and the points box update in place, without re-rendering under the pointer or the cursor.
    root.addEventListener("input", (event) => {
      const t = event.target;
      if (t.dataset?.now || t.dataset?.goal) return moveSlider(t);
      if (t.dataset?.points == null) return;
      if (t.value === "") { a.points = 0; return renderFoot(); } // mid-edit: keep the last route on screen
      a.points = Math.max(0, Math.min(MAX_POINTS, Math.round(Number(t.value) || 0)));
      if (Number(t.value) > MAX_POINTS) t.value = a.points;
      solvePoints();
      const body = stage.querySelector(".ob-panel:not(.is-leaving) .ob-body");
      body.classList.add("is-static");
      body.querySelector(".pl-points-out").innerHTML = pointsOut();
      renderFoot();
    });

    document.addEventListener("keydown", onKey);
    render({ animate: false });
    return { close: () => close(null) };
  }

  window.BarebonesPlanner = { open, shape, tipFor, hours, weeksToJune, medianGrade, goalsForPoints, pointsOf, spreadPeriods };
})();
