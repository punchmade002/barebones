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

  function compute(raw, rangeDays, nowMs = Date.now()) {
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
        paying: payingOn(d), mrr: mrrOn(d),
        visits: v.length,
        visitMedian: v.length ? median(v.map((x) => x[0])) : null,
        visitMean: v.length ? v.reduce((a, x) => a + x[0], 0) / v.length : null,
        screens: v.length ? median(v.map((x) => x[1])) : null,
      };
    });

    // ── Leaderboard ──
    const visitCount = (u) => u.visits.filter(inRange).length;
    const top = active
      .map((u) => {
        const s = [...u.days].reduce((n, [d, v]) => (inRange(d) ? n + v : n), 0);
        const fav = [...u.subjects].sort((a, b) => b[1] - a[1])[0];
        return { name: u.name, join: u.join, secs: s, days: daysIn(u, from, today), visits: visitCount(u), fav: fav?.[0] || "", last: lastDay(u), paid: payers.has(u.id) };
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
      lifecycle, slipping, activeDaysDist, subjectsPerUser, planCounts, top,
    };
  }

  const api = { compute, dayNum, dayLabel, localDay, median, WEEKDAYS, ACTIVATION_SECONDS, ACTIVATION_DAYS };
  if (typeof window !== "undefined") window.StatsMetrics = api;
  if (typeof module !== "undefined") module.exports = api;
})();
