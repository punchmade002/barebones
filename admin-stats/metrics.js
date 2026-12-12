/* Turns the admin_analytics() export (supabase/analytics.sql) into every
   number the stats dashboard shows. Pure functions, so tests can run them. */
(function () {
  const DAY = 86400000;
  const ACTIVATION_SECONDS = 600; // 10 minutes of study…
  const ACTIVATION_DAYS = 7; // …within the first week
  const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  // shortcut: used only when a plan row has no mrr_cents (monthly list prices); remove once the webhook always sets it.
  const PRICE_GUESS_CENTS = { scholar: 1299, master: 2999 };

  const pad = (n) => String(n).padStart(2, "0");
  const localDay = (ms) => {
    const d = new Date(ms);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };
  // Days since epoch for a "YYYY-MM-DD" string: plain integers make ranges trivial.
  const dayNum = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return Math.round(Date.UTC(y, m - 1, d) / DAY);
  };
  const dayLabel = (n) => new Date(n * DAY).toISOString().slice(0, 10);
  const median = (xs) => {
    if (!xs.length) return 0;
    const s = [...xs].sort((a, b) => a - b);
    const mid = s.length >> 1;
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  };
  const pct = (a, b) => (b ? a / b : null);
  const inc = (map, key, by = 1) => map.set(key, (map.get(key) || 0) + by);

  function compute(raw, rangeDays, nowMs = Date.now(), outcomes = (typeof window !== "undefined" && window.STATS_OUTCOMES) || {}) {
    const today = dayNum(localDay(nowMs));
    const users = new Map();
    raw.users.forEach(([id, name, joined]) => {
      users.set(id, { id, name, join: dayNum(localDay(Date.parse(joined))), days: new Map(), subjects: new Map(), visits: [] });
    });
    const userFor = (id) => users.get(id);

    raw.usage.forEach(([uid, day, subject, screen, seconds]) => {
      const u = userFor(uid);
      if (u) inc(u.days, dayNum(day), seconds);
    });

    let first = today;
    users.forEach((u) => { first = Math.min(first, u.join); });
    const from = rangeDays ? today - rangeDays + 1 : first;
    const span = today - from + 1;
    const prevFrom = from - span;
    const inRange = (d) => d >= from && d <= today;
    const inPrev = (d) => rangeDays && d >= prevFrom && d < from;

    // ── Per-period totals ──
    const subjectSecs = new Map();
    const subjectUsers = new Map();
    const screenSecs = new Map();
    const screenUsers = new Map();
    const daySubject = new Map(); // day -> Map(subject -> secs)
    let secs = 0;
    let prevSecs = 0;
    raw.usage.forEach(([uid, day, subject, screen, seconds]) => {
      const d = dayNum(day);
      const u = userFor(uid);
      if (!u) return;
      if (inPrev(d)) prevSecs += seconds;
      if (!inRange(d)) return;
      secs += seconds;
      inc(u.subjects, subject, seconds);
      inc(subjectSecs, subject, seconds);
      inc(screenSecs, screen, seconds);
      (subjectUsers.get(subject) || subjectUsers.set(subject, new Set()).get(subject)).add(uid);
      (screenUsers.get(screen) || screenUsers.set(screen, new Set()).get(screen)).add(uid);
      const m = daySubject.get(d) || daySubject.set(d, new Map()).get(d);
      inc(m, subject, seconds);
    });

    const all = [...users.values()];
    const activeIn = (u, a, b) => [...u.days.keys()].some((d) => d >= a && d <= b);
    const active = all.filter((u) => activeIn(u, from, today));
    const prevActive = rangeDays ? all.filter((u) => activeIn(u, prevFrom, from - 1)).length : null;
    const userDays = active.reduce((n, u) => n + [...u.days.keys()].filter(inRange).length, 0);
    const signups = all.filter((u) => inRange(u.join));
    const prevSignups = rangeDays ? all.filter((u) => inPrev(u.join)).length : null;

    // ── Daily series ──
    const daily = [];
    for (let d = from; d <= today; d++) {
      daily.push({
        day: d,
        dau: all.filter((u) => u.days.has(d)).length,
        signups: all.filter((u) => u.join === d).length,
        subjects: daySubject.get(d) || new Map(),
      });
    }
    const activeOn = (d) => all.filter((u) => u.days.has(d)).length;
    const mau = all.filter((u) => activeIn(u, today - 29, today)).length;
    let dauSum = 0;
    for (let d = today - 29; d <= today; d++) dauSum += activeOn(d);

    // ── Visits ──
    const visits = [];
    const hourGrid = WEEKDAYS.map(() => Array(24).fill(0));
    const devices = new Map();
    const deviceSecs = new Map();
    const screensPerVisit = [];
    const dayVisits = new Map(); // d -> [[seconds, screens]]
    raw.sessions.forEach(([uid, started, seconds, device, screens]) => {
      const t = Date.parse(started);
      const d = dayNum(localDay(t));
      const u = userFor(uid);
      if (u) u.visits.push(d);
      if (!inRange(d)) return;
      visits.push(seconds);
      const at = new Date(t);
      hourGrid[(at.getDay() + 6) % 7][at.getHours()] += 1;
      inc(devices, device);
      inc(deviceSecs, device, seconds);
      screensPerVisit.push((screens || []).length);
      (dayVisits.get(d) || dayVisits.set(d, []).get(d)).push([seconds, (screens || []).length]);
    });
    const visitBins = [
      ["< 1m", 0, 60], ["1–5m", 60, 300], ["5–15m", 300, 900], ["15–30m", 900, 1800],
      ["30–60m", 1800, 3600], ["1–2h", 3600, 7200], ["2h+", 7200, Infinity],
    ].map(([label, a, b]) => ({ label, value: visits.filter((s) => s >= a && s < b).length }));

    // ── Activation & retention (by signup) ──
    const firstWeekSecs = (u) => [...u.days].reduce((n, [d, s]) => (d >= u.join && d < u.join + ACTIVATION_DAYS ? n + s : n), 0);
    const activated = signups.filter((u) => firstWeekSecs(u) >= ACTIVATION_SECONDS);
    const retention = [1, 7, 30].map((n) => {
      const base = all.filter((u) => u.join <= today - n);
      const back = base.filter((u) => [...u.days.keys()].some((d) => d >= u.join + n));
      return { n, rate: pct(back.length, base.length), base: base.length };
    });

    // Weekly cohorts: share of each signup week active in each later week.
    const weekOf = (d) => d - ((d + 3) % 7); // Monday (day 0 was a Thursday)
    const cohorts = new Map();
    all.forEach((u) => {
      const w = weekOf(u.join);
      (cohorts.get(w) || cohorts.set(w, []).get(w)).push(u);
    });
    const cohortRows = [...cohorts.keys()].sort((a, b) => a - b).slice(-12).map((w) => {
      const members = cohorts.get(w);
      const weeks = [];
      for (let k = 0; k < 12; k++) {
        const a = w + k * 7;
        // Unfinished weeks would read as drop-off; only week 0 shows while in progress.
        if (a > today || (k > 0 && a + 6 > today)) { weeks.push(null); continue; }
        const n = members.filter((u) => [...u.days.keys()].some((d) => d >= a && d < a + 7 && d >= u.join)).length;
        weeks.push({ n, rate: n / members.length });
      }
      return { week: w, size: members.length, weeks };
    });

    // Activation by sign-up week, counting only people whose first week is over.
    const activationWeeks = [...cohorts.keys()].sort((a, b) => a - b).filter((w) => w + 6 >= from).map((w) => {
      const done = cohorts.get(w).filter((u) => u.join + ACTIVATION_DAYS <= today);
      const n = done.filter((u) => firstWeekSecs(u) >= ACTIVATION_SECONDS).length;
      return { day: w, rate: done.length ? n / done.length : null, n, size: done.length };
    });

    // ── Lifecycle (as of today) ──
    const lastDay = (u) => Math.max(-Infinity, ...u.days.keys());
    const daysIn = (u, a, b) => [...u.days.keys()].filter((d) => d >= a && d <= b).length;
    const lifecycle = { power: [], regular: [], new: [], atRisk: [], dormant: [], never: [] };
    all.forEach((u) => {
      const last = lastDay(u);
      if (!u.days.size) lifecycle[today - u.join < 7 ? "new" : "never"].push(u);
      else if (today - u.join < 7) lifecycle.new.push(u);
      else if (daysIn(u, today - 6, today) >= 3) lifecycle.power.push(u);
      else if (today - last < 7) lifecycle.regular.push(u);
      else if (today - last <= 30) lifecycle.atRisk.push(u);
      else lifecycle.dormant.push(u);
    });
    // People who had a habit (3+ days in the 30 before) and have gone quiet for 10+ days.
    const slipping = all
      .filter((u) => today - lastDay(u) >= 10 && daysIn(u, lastDay(u) - 29, lastDay(u)) >= 3)
      .sort((a, b) => lastDay(b) - lastDay(a))
      .slice(0, 12)
      .map((u) => ({ name: u.name, last: lastDay(u), quiet: today - lastDay(u), days: u.days.size }));

    // ── Depth ──
    const activeDaysDist = [1, 2, 3, 5, 8, 15].map((a, i, arr) => {
      const b = arr[i + 1] ?? Infinity;
      return { label: b === Infinity ? `${a}+` : b - a === 1 ? `${a}` : `${a}–${b - 1}`, value: active.filter((u) => { const n = daysIn(u, from, today); return n >= a && n < b; }).length };
    });
    const subjectsPerUser = [1, 2, 3, 4, 5, 6].map((n) => ({
      label: n === 6 ? "6+" : String(n),
      value: active.filter((u) => (n === 6 ? u.subjects.size >= 6 : u.subjects.size === n)).length,
    }));

    // ── Plans ──
    const planCounts = new Map();
    const payers = new Set();
    raw.plans.forEach(([uid, product, status]) => {
      if (status === "active" || status === "trialing") {
        inc(planCounts, `${product} · ${status}`);
        if (status === "active") payers.add(uid); // trials aren't paying yet
      }
    });

    // ── Accounts and revenue over time ──
    const dayOf = (iso) => (iso ? dayNum(localDay(Date.parse(iso))) : null);
    const paid = raw.plans.map(([, product, status, created, updated, mrrCents]) => {
      const key = Object.keys(PRICE_GUESS_CENTS).find((k) => String(product).startsWith(k));
      const guess = /annual|year/.test(product) ? 0 : PRICE_GUESS_CENTS[key] || 0;
      const ended = status === "canceled" || status === "expired";
      return {
        start: dayOf(created) ?? -Infinity,
        // A cancelled plan stopped paying when its row last changed.
        end: ended ? dayOf(updated) ?? -Infinity : Infinity,
        cents: status === "trialing" ? 0 : mrrCents ?? guess,
        trial: status === "trialing",
      };
    });
    const mrrOn = (d) => paid.reduce((n, p) => (p.start <= d && d < p.end ? n + p.cents : n), 0) / 100;
    const usersOn = (d) => all.filter((u) => u.join <= d).length;
    const payingOn = (d) => paid.filter((p) => !p.trial && p.start <= d && d < p.end).length;
    const payingNow = payingOn(today);

    // ── Every tile's value on each day of the range (the expanded charts) ──
    // Distinct students active in the n days up to each day.
    const rolling = (n) => {
      const c = new Map();
      all.forEach((u) => {
        const seen = new Set();
        u.days.forEach((_, a) => { for (let d = a; d < a + n; d++) seen.add(d); });
        seen.forEach((d) => inc(c, d));
      });
      return c;
    };
    const deep = more(raw, { all, users, from, today, inRange, nowMs, outcomes, mrr: mrrOn(today), payingNow });
    const dauOn = rolling(1);
    const wauOn = rolling(7);
    const mauOn = rolling(30);
    const history = daily.map((p) => {
      const d = p.day;
      const s = [...p.subjects.values()].reduce((a, b) => a + b, 0);
      const v = dayVisits.get(d) || [];
      let sum30 = 0;
      for (let k = d - 29; k <= d; k++) sum30 += dauOn.get(k) || 0;
      const mauD = mauOn.get(d) || 0;
      return {
        day: d, users: usersOn(d), signups: p.signups, dau: p.dau,
        wau: wauOn.get(d) || 0, mau: mauD, stickiness: pct(sum30 / 30, mauD),
        secs: s, perUserDay: p.dau ? s / p.dau : null,
        paying: payingOn(d), mrr: mrrOn(d), arpu: payingOn(d) ? mrrOn(d) / payingOn(d) : null,
        visits: v.length,
        visitMedian: v.length ? median(v.map((x) => x[0])) : null,
        visitMean: v.length ? v.reduce((a, x) => a + x[0], 0) / v.length : null,
        screens: v.length ? median(v.map((x) => x[1])) : null,
        ...deep.byDay(d),
      };
    });

    // ── Leaderboard ──
    const visitCount = (u) => u.visits.filter(inRange).length;
    const top = active
      .map((u) => {
        const s = [...u.days].reduce((n, [d, v]) => (inRange(d) ? n + v : n), 0);
        const fav = [...u.subjects].sort((a, b) => b[1] - a[1])[0];
        return { name: u.name, join: u.join, secs: s, days: daysIn(u, from, today), visits: visitCount(u), fav: fav?.[0] || "", last: lastDay(u), paid: payers.has(u.id), tests: deep.testsBy.get(u.id) || 0, course: deep.courseBy.get(u.id) ?? null };
      })
      .sort((a, b) => b.secs - a.secs)
      .slice(0, 25);

    return {
      today, from, span, ranged: Boolean(rangeDays),
      totals: {
        users: all.length,
        signups: signups.length, prevSignups,
        active: active.length, prevActive,
        secs, prevSecs: rangeDays ? prevSecs : null,
        perUserDay: userDays ? secs / userDays : 0,
        dau: activeOn(today), wau: all.filter((u) => activeIn(u, today - 6, today)).length, mau,
        stickiness: pct(dauSum / 30, mau),
        visits: visits.length,
        visitMedian: median(visits),
        visitMean: visits.length ? visits.reduce((a, b) => a + b, 0) / visits.length : 0,
        visitsPerUser: pct(visits.length, active.length),
        screensPerVisit: median(screensPerVisit),
        activation: pct(activated.length, signups.length), activated: activated.length,
        payers: payers.size, conversion: pct(payers.size, all.length),
        usersBefore: rangeDays ? usersOn(from - 1) : null,
        mrr: mrrOn(today), mrrBefore: rangeDays ? mrrOn(from - 1) : null,
        payingNow, trialing: paid.filter((p) => p.trial && p.end === Infinity).length,
      },
      daily, history, activationWeeks, retention, cohortRows, visitBins, hourGrid, devices, deviceSecs,
      subjects: [...subjectSecs].map(([k, v]) => ({ key: k, secs: v, users: subjectUsers.get(k).size })).sort((a, b) => b.secs - a.secs),
      screens: [...screenSecs].map(([k, v]) => ({ key: k, secs: v, users: screenUsers.get(k).size })).sort((a, b) => b.secs - a.secs),
      lifecycle, slipping, activeDaysDist, subjectsPerUser, planCounts, top, ...deep.out,
    };
  }

  // Counts students into labelled ranges: edges [0, 1, 5] -> "0", "1–4", "5+".
  const bins = (values, edges, fmt = (a, b) => (b === Infinity ? `${a}+` : b - a === 1 ? `${a}` : `${a}–${b - 1}`)) =>
    edges.map((a, i) => {
      const b = edges[i + 1] ?? Infinity;
      return { label: fmt(a, b), value: values.filter((v) => v >= a && v < b).length };
    });
  const count = (list) => {
    const m = new Map();
    list.forEach((k) => k != null && inc(m, k));
    return [...m].map(([key, value]) => ({ key, value })).sort((a, b) => b.value - a.value);
  };
  const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
  const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : null);

  // Everything beyond time and visits: learning, tests, who students are, habits, the game,
  // friends, feedback, paper markup and money. Every list is optional, so an older export still works.
  function more(raw, { all, users, from, today, inRange, nowMs, outcomes, mrr, payingNow }) {
    const known = (id) => users.has(id);
    const dayOfMs = (ms) => (ms == null ? null : dayNum(localDay(ms)));
    const dayOfIso = (iso) => (iso ? dayOfMs(Date.parse(iso)) : null);
    const perDay = new Map(); // day -> counts for the expanded charts
    const bump = (d, key, by = 1) => {
      if (d == null || !inRange(d)) return;
      const o = perDay.get(d) || perDay.set(d, { tests: 0, scored: 0, testPct: 0, passed: 0, right: 0, cards: 0, marks: 0, total: 0, ratios: [], treehouse: 0, treeScore: 0, friendRequests: 0, feedback: 0 }).get(d);
      if (Array.isArray(o[key])) o[key].push(by); else o[key] += by;
    };

    // ── Topic -> subject (admin-stats/outcomes.js) ──
    const topicOf = new Map();
    const subjectCards = new Map();
    const subjectTopics = new Map();
    Object.entries(outcomes).forEach(([subject, list]) => list.forEach(([id, cards]) => {
      topicOf.set(id, { subject, cards });
      inc(subjectCards, subject, cards);
      inc(subjectTopics, subject);
    }));

    // ── Study state, one row per student ──
    const study = (raw.study || []).filter((r) => known(r[0])).map((r) => ({
      id: r[0], saved: r[1], passed: num(r[2]) || 0, notes: num(r[3]) || 0, year: r[4] || null,
      subjects: r[5] || [], ordinary: r[6] || [], onboarded: r[7] ?? null, hidden: r[8] || [],
      own: r[9] || {}, crunch: r[10] || {}, english: r[11] || null, theme: r[12] || null,
      streak: r[13] || null, progress: r[14] || {},
    }));

    // Learning: cards ticked off, topics done (level 1+ counts every card in the topic, as the app does)
    const courseBy = new Map();
    const subjectPct = new Map(); // subject -> [% per student]
    const levels = [0, 0, 0];
    let ticked = 0, topicsDone = 0, mastered = 0;
    study.forEach((st) => {
      const earned = new Map();
      Object.entries(st.progress).forEach(([id, [level, learned]]) => {
        ticked += learned || 0;
        if (level >= 1) { topicsDone++; levels[Math.min(3, level) - 1]++; }
        if (level >= 3) mastered++;
        const t = topicOf.get(id);
        if (!t) return;
        // Maths has no flashcards, so its topics are the unit.
        const got = t.cards ? (level >= 1 ? t.cards : Math.min(learned || 0, t.cards)) : (level >= 1 ? 1 : 0);
        inc(earned, t.subject, got);
      });
      const chosen = st.subjects.filter((k) => !st.hidden.includes(k) && subjectCards.has(k));
      const mine = new Set([...chosen, ...[...earned.keys()].filter((k) => earned.get(k) > 0)]);
      let e = 0, t = 0;
      mine.forEach((k) => {
        const total = subjectCards.get(k) || subjectTopics.get(k);
        const p = (earned.get(k) || 0) / total;
        (subjectPct.get(k) || subjectPct.set(k, []).get(k)).push(p);
        if (subjectCards.get(k)) { e += earned.get(k) || 0; t += total; }
      });
      if (t) courseBy.set(st.id, e / t);
    });
    const coursePcts = [...courseBy.values()];
    const ownCount = (st) => Object.values(st.own).reduce((a, [n]) => a + (n || 0), 0);
    const ownBySubject = new Map();
    study.forEach((st) => Object.entries(st.own).forEach(([k, [n]]) => n && inc(ownBySubject, k, n)));
    const learn = {
      ticked, topicsDone, mastered, levels,
      notes: study.reduce((a, st) => a + st.notes, 0),
      noteReaders: study.filter((st) => st.notes > 0).length,
      own: study.reduce((a, st) => a + ownCount(st), 0),
      ownMakers: study.filter((st) => ownCount(st) > 0).length,
      ownLearned: study.reduce((a, st) => a + Object.values(st.own).reduce((x, [, l]) => x + (l || 0), 0), 0),
      ownBySubject: [...ownBySubject].map(([key, value]) => ({ key, value })).sort((a, b) => b.value - a.value),
      learners: coursePcts.filter((p) => p > 0).length,
      courseMedian: coursePcts.length ? median(coursePcts) : null,
      courseDist: bins(coursePcts.map((p) => p * 100), [0, 1, 5, 10, 25, 50], (a, b) => (b === Infinity ? `${a}%+` : a === 0 ? "<1%" : `${a}–${b}%`)),
      bySubject: [...subjectPct].map(([key, ps]) => ({ key, pct: mean(ps), students: ps.length })).sort((a, b) => b.students - a.students),
    };

    // ── Tests (each student's last 30 are kept, so long-ago tests drop off) ──
    const allTests = (raw.tests || []).filter((r) => known(r[0]) && num(r[1]) != null).map((r) => ({
      id: r[0], day: dayOfMs(r[1]), hour: new Date(r[1]).getHours(), subject: r[2], minutes: num(r[3]), used: num(r[4]), pct: num(r[5]),
      right: num(r[6]) || 0, cards: num(r[7]) || 0, marks: num(r[8]) || 0, total: num(r[9]) || 0,
    }));
    const tests = allTests.filter((t) => inRange(t.day));
    const testsBy = new Map();
    tests.forEach((t) => {
      inc(testsBy, t.id);
      bump(t.day, "tests");
      if (t.pct != null) { bump(t.day, "scored"); bump(t.day, "testPct", t.pct); if (t.pct >= 70) bump(t.day, "passed"); }
      bump(t.day, "right", t.right); bump(t.day, "cards", t.cards); bump(t.day, "marks", t.marks); bump(t.day, "total", t.total);
      if (t.minutes && t.used != null) bump(t.day, "ratios", t.used / (t.minutes * 60));
    });
    const scored = tests.filter((t) => t.pct != null);
    const bySubjectTests = new Map();
    tests.forEach((t) => { const k = t.subject || "other"; const o = bySubjectTests.get(k) || bySubjectTests.set(k, { n: 0, pct: [] }).get(k); o.n++; if (t.pct != null) o.pct.push(t.pct); });
    const testStats = {
      count: tests.length, takers: testsBy.size,
      avg: mean(scored.map((t) => t.pct)),
      passRate: scored.length ? scored.filter((t) => t.pct >= 70).length / scored.length : null,
      cardAccuracy: pct(tests.reduce((a, t) => a + t.right, 0), tests.reduce((a, t) => a + t.cards, 0)),
      examRate: pct(tests.reduce((a, t) => a + t.marks, 0), tests.reduce((a, t) => a + t.total, 0)),
      timeUsed: (() => { const r = tests.filter((t) => t.minutes && t.used != null).map((t) => t.used / (t.minutes * 60)); return r.length ? median(r) : null; })(),
      perTaker: pct(tests.length, testsBy.size),
      scores: bins(scored.map((t) => t.pct), [0, 40, 55, 70, 85], (a, b) => (b === Infinity ? `${a}%+` : `${a}–${b - 1}%`)),
      lengths: count(tests.map((t) => (t.minutes ? `${t.minutes}m` : null))).sort((a, b) => parseInt(a.key) - parseInt(b.key)),
      bySubject: [...bySubjectTests].map(([key, o]) => ({ key, value: o.n, avg: mean(o.pct) })).sort((a, b) => b.value - a.value),
      hours: Array.from({ length: 24 }, (_, h) => tests.filter((t) => t.hour === h).length),
    };

    // ── Who students are (sign-up answers and account) ──
    const userRows = raw.users.filter((u) => known(u[0]));
    const onboarded = study.filter((st) => st.onboarded != null);
    const joinOf = (id) => users.get(id).join;
    const onboardDays = onboarded.map((st) => {
      const at = typeof st.onboarded === "number" ? st.onboarded : Date.parse(st.onboarded);
      return Number.isFinite(at) ? dayOfMs(at) - joinOf(st.id) : null;
    }).filter((d) => d != null && d >= 0);
    const levelBy = new Map();
    study.forEach((st) => st.subjects.forEach((k) => {
      const o = levelBy.get(k) || levelBy.set(k, { n: 0, ordinary: 0 }).get(k);
      o.n++; if (st.ordinary.includes(k)) o.ordinary++;
    }));
    const signins = userRows.map((u) => (u[6] ? today - dayOfIso(u[6]) : null));
    const people = {
      studyRows: study.length,
      onboarded: onboarded.length,
      onboardSameDay: onboardDays.length ? onboardDays.filter((d) => d === 0).length / onboardDays.length : null,
      years: count(study.map((st) => st.year)),
      subjects: [...levelBy].map(([key, o]) => ({ key, value: o.n, ordinary: o.ordinary })).sort((a, b) => b.value - a.value),
      subjectsEach: bins(onboarded.map((st) => st.subjects.length), [1, 2, 3, 4, 5, 6, 7, 8]),
      subjectsMedian: onboarded.length ? median(onboarded.map((st) => st.subjects.length)) : null,
      hidden: count(study.flatMap((st) => st.hidden)),
      hiders: study.filter((st) => st.hidden.length).length,
      themes: count(study.map((st) => st.theme || "default")),
      providers: count(userRows.map((u) => (u.length > 4 ? u[4] || "email" : null))),
      confirmed: userRows.some((u) => u.length > 5) ? userRows.filter((u) => u[5]).length : null,
      lastSeen: userRows.some((u) => u.length > 6) ? [
        { label: "Today", value: signins.filter((d) => d === 0).length },
        { label: "1–7d", value: signins.filter((d) => d >= 1 && d <= 7).length },
        { label: "8–30d", value: signins.filter((d) => d > 7 && d <= 30).length },
        { label: "31–90d", value: signins.filter((d) => d > 30 && d <= 90).length },
        { label: "90d+", value: signins.filter((d) => d > 90).length },
        { label: "Never", value: signins.filter((d) => d == null).length },
      ] : [],
    };

    // ── Habits: login streaks ──
    const liveStreak = (st) => (st.streak && st.streak[2] && today - dayNum(st.streak[2]) <= 1 ? num(st.streak[0]) || 0 : 0);
    const streakers = study.filter((st) => st.streak);
    const live = streakers.map(liveStreak);
    const habits = {
      live: live.filter((n) => n > 0).length,
      week: live.filter((n) => n >= 7).length,
      avgLive: mean(live.filter((n) => n > 0)),
      best: Math.max(0, ...streakers.map((st) => num(st.streak[1]) || 0)),
      liveDist: bins(live.filter((n) => n > 0), [1, 2, 3, 5, 7, 14, 30]),
      bestDist: bins(streakers.map((st) => num(st.streak[1]) || 0).filter((n) => n > 0), [1, 2, 3, 5, 7, 14, 30]),
    };

    // ── Crunch mode and English ──
    const crunchOn = study.flatMap((st) => Object.entries(st.crunch).filter(([, [on]]) => on).map(([k, [, cut]]) => ({ k, cut: num(cut) })));
    const english = study.filter((st) => st.english);
    const tools = {
      crunchers: new Set(study.filter((st) => Object.values(st.crunch).some(([on]) => on)).map((st) => st.id)).size,
      crunchBySubject: count(crunchOn.map((c) => c.k)),
      cutAvg: mean(crunchOn.map((c) => c.cut).filter((c) => c != null)),
      cuts: bins(crunchOn.map((c) => c.cut).filter((c) => c != null), [0, 10, 20, 30, 40, 50, 60], (a, b) => (b === Infinity ? `${a}%+` : `${a}–${b - 1}%`)),
      englishUsers: english.filter((st) => st.english[0] > 0).length,
      englishPicks: english.reduce((a, st) => a + (st.english[0] || 0), 0),
      quotes: english.reduce((a, st) => a + (st.english[1] || 0), 0),
      quotesLearned: english.reduce((a, st) => a + (st.english[2] || 0), 0),
    };

    // ── Community: the Treehouse game, the points board and friends ──
    const plays = (raw.treehouse || []).filter((r) => known(r[0])).map((r) => ({ id: r[0], day: dayNum(r[1]), subject: r[2], score: num(r[3]) || 0 }));
    const inPlays = plays.filter((p) => inRange(p.day));
    inPlays.forEach((p) => { bump(p.day, "treehouse"); bump(p.day, "treeScore", p.score); });
    const playDays = new Map();
    inPlays.forEach((p) => (playDays.get(p.id) || playDays.set(p.id, new Set()).get(p.id)).add(p.day));
    const weekMonday = (() => { const d = new Date(nowMs); return dayNum(localDay(nowMs - ((d.getDay() + 6) % 7) * 86400000)); })();
    const players = (raw.players || []).filter((r) => known(r[0])).map((r) => ({ id: r[0], points: num(r[1]) || 0, week: r[2] ? dayNum(r[2]) : null, start: num(r[3]) || 0, public: Boolean(r[4]), gear: r[5] || [] }));
    const friends = (raw.friends || []).filter((r) => known(r[0]) && known(r[1])).map((r) => ({ a: r[0], b: r[1], ok: Boolean(r[2]), day: dayOfIso(r[3]) }));
    friends.forEach((f) => bump(f.day, "friendRequests"));
    const friendCount = new Map();
    friends.filter((f) => f.ok).forEach((f) => { inc(friendCount, f.a); inc(friendCount, f.b); });
    const community = {
      plays: inPlays.length, players: playDays.size,
      regulars: [...playDays.values()].filter((s) => s.size >= 3).length,
      avgScore: mean(inPlays.map((p) => p.score)),
      playsBySubject: count(inPlays.map((p) => p.subject)),
      scores: bins(inPlays.map((p) => p.score), [0, 100, 200, 300, 400, 500]),
      boardPlayers: players.length,
      public: players.filter((p) => p.public).length,
      points: players.reduce((a, p) => a + p.points, 0),
      weekPoints: players.reduce((a, p) => a + (p.week === weekMonday ? Math.max(0, p.points - p.start) : 0), 0),
      pointsDist: bins(players.map((p) => p.points), [0, 1, 50, 100, 250, 500, 1000]),
      gear: count(players.flatMap((p) => p.gear)),
      dressed: players.filter((p) => p.gear.length).length,
      friendships: friends.filter((f) => f.ok).length,
      pending: friends.filter((f) => !f.ok).length,
      withFriend: friendCount.size,
      friendsEach: bins([...friendCount.values()], [1, 2, 3, 5, 10]),
      acceptRate: pct(friends.filter((f) => f.ok).length, friends.length),
    };

    // ── Feedback (counts and timings only; the messages stay in the main app) ──
    const fb = (raw.feedback || []).map((r) => ({ id: r[0], status: r[1], day: dayOfIso(r[2]), at: Date.parse(r[2]), done: r[3] ? Date.parse(r[3]) : null, seen: Boolean(r[4]), len: num(r[5]) || 0 }));
    fb.forEach((f) => bump(f.day, "feedback"));
    const replied = fb.filter((f) => f.done);
    const support = {
      inRange: fb.filter((f) => inRange(f.day)).length,
      total: fb.length, open: fb.filter((f) => f.status === "open").length,
      senders: new Set(fb.map((f) => f.id)).size,
      replyHours: replied.length ? median(replied.map((f) => (f.done - f.at) / 3600000)) : null,
      seenRate: pct(replied.filter((f) => f.seen).length, replied.length),
      length: fb.length ? median(fb.map((f) => f.len)) : null,
    };

    // ── Exam paper markup ──
    const ink = (raw.ink || []).filter((r) => known(r[0])).map((r) => ({ id: r[0], file: String(r[1] || ""), day: dayOfIso(r[2]) }));
    const papers = {
      papers: ink.length, inkers: new Set(ink.map((i) => i.id)).size,
      recent: ink.filter((i) => inRange(i.day)).length,
      top: count(ink.map((i) => i.file)).slice(0, 12),
      bySubject: count(ink.map((i) => /exam-papers\/([^/]+)\//.exec(i.file)?.[1] || "other")),
    };

    // ── Money beyond the run rate ──
    const plans = raw.plans || [];
    const soon = nowMs + 30 * 86400000;
    const money = {
      arpu: payingNow ? mrr / payingNow : null,
      pastDue: plans.filter((p) => p[2] === "past_due").length,
      cancelled: plans.filter((p) => p[2] === "canceled" || p[2] === "expired").length,
      renewing: plans.filter((p) => p[2] === "active" && p[6] && Date.parse(p[6]) >= nowMs && Date.parse(p[6]) <= soon).length,
      trialEnding: plans.filter((p) => p[2] === "trialing" && p[6] && Date.parse(p[6]) >= nowMs && Date.parse(p[6]) <= nowMs + 7 * 86400000).length,
    };

    // ── Daily totals the server snapshots (cards, streaks, friends...): the only history they have ──
    const snapshots = (raw.snapshots || []).map(([day, data]) => ({ day: dayNum(day), ...data })).sort((a, b) => a.day - b.day);
    // One point per day from the first snapshot, so a day nobody recorded is a gap, not squeezed out.
    const snapAt = new Map(snapshots.map((p) => [p.day, p]));
    const snapSeries = [];
    if (snapshots.length) {
      for (let d = Math.max(from, snapshots[0].day); d <= today; d++) {
        const p = snapAt.get(d);
        snapSeries.push(p ? {
          ...p,
          avg_streak: p.streaks ? p.streak_days / p.streaks : null,
          onboarded_rate: pct(p.onboarded, p.students),
          public_rate: pct(p.public, p.players),
          confirmed_rate: pct(p.confirmed, p.accounts),
        } : { day: d });
      }
    }

    return {
      testsBy, courseBy,
      byDay: (d) => {
        const o = perDay.get(d);
        return {
          tests: o?.tests || 0, testScore: o?.scored ? o.testPct / o.scored : null,
          passRate: o?.scored ? o.passed / o.scored : null,
          cardAccuracy: o?.cards ? o.right / o.cards : null,
          examRate: o?.total ? o.marks / o.total : null,
          timeUsed: o?.ratios.length ? median(o.ratios) : null,
          treehouse: o?.treehouse || 0, treeScore: o?.treehouse ? o.treeScore / o.treehouse : null,
          friendRequests: o?.friendRequests || 0, feedback: o?.feedback || 0,
        };
      },
      out: { learn, testStats, people, habits, tools, community, support, papers, money, snapshots, snapSeries },
    };
  }

  const api = { compute, bins, dayNum, dayLabel, localDay, median, WEEKDAYS, ACTIVATION_SECONDS, ACTIVATION_DAYS };
  if (typeof window !== "undefined") window.StatsMetrics = api;
  if (typeof module !== "undefined") module.exports = api;
})();
