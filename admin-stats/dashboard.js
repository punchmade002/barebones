/* Admin stats dashboard. Signs in with the normal Supabase account, then reads
   everything through admin_analytics() — the server refuses anyone who isn't
   in public.admins, so this page holds no data or secrets of its own. */
(function () {
  const M = window.StatsMetrics;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const SCREENS = {
    home: "Subject list", dashboard: "Dashboard", "subject-home": "Subject home", learn: "Learn",
    test: "Test setup", "test-session": "Taking a test", exam: "Exam questions", notes: "Full notes",
    "notes-list": "Notes list", crunch: "Crunch mode", "live-reader": "Live reader",
    "exam-breakdown": "Exam breakdown", papers: "Exam papers", "paper-viewer": "Reading a paper",
    progress: "Progress", onboarding: "Onboarding",
  };
  const RANGES = [["7", "7 days"], ["30", "30 days"], ["90", "90 days"], ["0", "All time"]];
  const SLOTS = ["--s1", "--s2", "--s3", "--s4", "--s5", "--s6", "--s7"];

  let raw = null;
  let demo = false;
  let range = localStorage.getItem("bb-stats-range") || "30";
  let subjectColor = () => "var(--other)";

  // ── Formatting ──
  const nf = new Intl.NumberFormat("en-IE", { notation: "compact", maximumFractionDigits: 1 });
  const num = (n) => (n == null ? "—" : n < 10000 ? Math.round(n).toLocaleString("en-IE") : nf.format(n));
  const eur = (n) => new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", notation: n >= 10000 ? "compact" : "standard", maximumFractionDigits: n >= 1000 || Number.isInteger(n) ? 0 : 2 }).format(n);
  const pct = (r, d = 0) => (r == null ? "—" : `${(r * 100).toFixed(d)}%`);
  const dur = (s) => {
    if (!s) return "0m";
    if (s < 60) return `${Math.round(s)}s`;
    if (s < 3600) return `${Math.round(s / 60)}m`;
    const h = s / 3600;
    return h < 100 ? `${+h.toFixed(1)}h` : `${num(h)}h`;
  };
  const date = (d, opts = { day: "numeric", month: "short" }) => new Date(d * 86400000).toLocaleDateString("en-IE", { ...opts, timeZone: "UTC" });
  const title = (k) => (k === "pe" ? "PE" : k.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase()));
  const screenName = (k) => SCREENS[k] || title(k);
  const seq = (r) => (r <= 0 ? "var(--seq-0)" : `color-mix(in oklab, var(--seq-hi) ${Math.round(r * 100)}%, var(--seq-lo))`);

  // ── Auth ──
  const cfg = window.BAREBONES_AUTH_CONFIG || {};
  const client = window.supabase?.createClient(cfg.supabaseUrl, cfg.supabasePublishableKey, {
    auth: { storageKey: "bb-admin-stats-auth", persistSession: true },
  });

  async function load() {
    const { data, error } = await client.rpc("admin_analytics");
    if (error) throw error;
    raw = data;
    demo = false;
    show();
  }

  $("signin").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("err").textContent = "";
    const email = $("email").value.trim().toLowerCase();
    // Apple Passwords often saved the bare bones username at sign-up; sign-in needs the email.
    if (!email.includes("@")) {
      $("err").textContent = `“${$("email").value.trim()}” looks like your username. Use the email on your account — and in Apple Passwords, change this login's username to that email so it fills in right next time.`;
      $("email").focus();
      return;
    }
    const button = e.submitter;
    if (button) button.disabled = true;
    try {
      const { error } = await client.auth.signInWithPassword({ email, password: $("password").value });
      if (error) throw error;
      await load();
    } catch (error) {
      const admin = /admin/i.test(error.message);
      $("err").textContent = admin ? "This account isn't an admin." : /invalid login/i.test(error.message) ? "Wrong email or password." : error.message;
      if (admin) client.auth.signOut();
    } finally {
      if (button) button.disabled = false;
    }
  });
  $("demo").addEventListener("click", () => {
    raw = demoData();
    demo = true;
    show();
  });
  client?.auth.getSession().then(({ data }) => { if (data.session) load().catch(() => {}); });

  function show() {
    $("gate").hidden = true;
    $("app").hidden = false;
    // Colours follow the subject, fixed by all-time rank, so changing the range never repaints them.
    const totals = new Map();
    raw.usage.forEach((r) => totals.set(r[2], (totals.get(r[2]) || 0) + r[4]));
    const order = [...totals].sort((a, b) => b[1] - a[1]).map(([k]) => k);
    subjectColor = (k) => (order.indexOf(k) > -1 && order.indexOf(k) < SLOTS.length ? `var(${SLOTS[order.indexOf(k)]})` : "var(--other)");
    render();
  }

  // ── Render ──
  function render() {
    const m = M.compute(raw, Number(range));
    const t = m.totals;
    const prevLabel = m.ranged ? `vs previous ${m.span} days` : "since launch";
    const app = $("app");
    app.innerHTML = `
      <header class="top reveal">
        <div>
          <div class="kicker">bare bones · user stats ${demo ? '<span class="demo-flag">DEMO DATA</span>' : ""}</div>
          <h1>Analytics<em>.</em></h1>
        </div>
        <div class="controls">
          <div class="seg" role="group" aria-label="Date range">${RANGES.map(([v, l]) => `<button data-range="${v}" aria-pressed="${v === range}">${l}</button>`).join("")}</div>
          <button class="btn" id="refresh">${demo ? "Sign in" : "Refresh"}</button>
          ${demo ? "" : '<button class="btn" id="signout">Sign out</button>'}
          <span class="stamp">${m.ranged ? `${date(m.from)} – ${date(m.today)}` : `Since ${date(m.from, { day: "numeric", month: "short", year: "numeric" })}`}</span>
        </div>
      </header>
      <section class="hero reveal">
        <div class="grid">
          <div class="card hero-card" data-metric="users" role="button" tabindex="0">
            <div class="kicker">Users</div>
            <div class="hero-num">${num(t.users)}</div>
            <div class="sub">${m.ranged ? `${delta(t.users, t.usersBefore)} +${num(t.users - t.usersBefore)} in the last ${m.span} days` : "accounts, all time"}</div>
            ${lineChart(m.history, [{ key: "users", name: "Accounts", color: "var(--s1)" }], { cols: 6, tip: (p) => `${num(p.users)} accounts` })}
          </div>
          <div class="card hero-card" data-metric="mrr" role="button" tabindex="0">
            <div class="kicker">Revenue · monthly run rate</div>
            <div class="hero-num">${eur(t.mrr)}</div>
            <div class="sub">${m.ranged ? `${delta(t.mrr, t.mrrBefore)} ` : ""}${eur(t.mrr * 12)} a year · ${num(t.payingNow)} paying · ${num(t.trialing)} on trial</div>
            ${lineChart(m.history, [{ key: "mrr", name: "Run rate", color: "var(--s2)" }], { cols: 6, fmt: eur, minTop: 50, tip: (p) => `${eur(p.mrr)} a month` })}
          </div>
        </div>
      </section>
      <div class="insights reveal">${insights(m).map((s) => `<div class="insight">${s}</div>`).join("")}</div>

      ${chapter("01", "Pulse", `
        <div class="kpis">
          ${kpi("Total accounts", num(t.users), null, `${num(t.signups)} new this period`, "users")}
          ${kpi("New sign-ups", num(t.signups), delta(t.signups, t.prevSignups), prevLabel, "signups")}
          ${kpi("Active students", num(t.active), delta(t.active, t.prevActive), "studied at least once", "active")}
          ${kpi("Study time", dur(t.secs), delta(t.secs, t.prevSecs), "active, tab in view", "secs")}
          ${kpi("Daily / weekly / monthly", `${num(t.dau)}<small style="font-size:.5em;color:var(--muted)"> / ${num(t.wau)} / ${num(t.mau)}</small>`, null, "active today · 7d · 30d", "actives")}
          ${kpi("Stickiness", pct(t.stickiness), null, "avg daily ÷ monthly actives", "stickiness")}
          ${kpi("Study per active day", dur(t.perUserDay), null, "per student, on days they study", "perUserDay")}
          ${kpi("Activation", pct(t.activation), null, `${num(t.activated)} of ${num(t.signups)} did ${M.ACTIVATION_SECONDS / 60}m+ in week one`, "activation")}
          ${kpi("Paying", num(t.payers), null, `${pct(t.conversion, 1)} of all accounts`, "paying")}
        </div>`)}

      ${chapter("02", "Growth", `
        <div class="grid">
          ${card("w8", "Active students and sign-ups per day", "Students who studied each day, against new accounts.", lineChart(m.daily, [{ key: "dau", name: "Active students", color: "var(--s1)" }, { key: "signups", name: "Sign-ups", color: "var(--s2)" }], { tip: (p) => `${p.dau} active · ${p.signups} sign-ups` }))}
          ${card("w4", "Who's who today", "Every account, by how it's been behaving.", lifecycle(m))}
        </div>`)}

      ${chapter("03", "Where time goes", `
        <div class="grid">
          ${card("w12", "Study time per day, by subject", m.span > 45 ? "Weekly totals." : "Daily totals.", stacked(m))}
          ${card("", "Subjects", "Total time, and how many students touched each.", hbars(m.subjects.map((s) => ({ label: title(s.key), value: s.secs, text: dur(s.secs), note: `${num(s.users)} students`, color: subjectColor(s.key) }))))}
          ${card("", "Features", "Time on each part of the app.", hbars(m.screens.map((s) => ({ label: screenName(s.key), value: s.secs, text: dur(s.secs), note: `${num(s.users)} students`, color: "var(--s1)" }))))}
          ${card("", "Feature reach", "Share of active students who used each part of the app.", hbars([...m.screens].sort((a, b) => b.users - a.users).map((s) => ({ label: screenName(s.key), value: s.users / (t.active || 1), text: pct(s.users / (t.active || 1)), color: "var(--s3)" })), 1))}
          ${card("", "Subjects per student", "How many subjects each active student studies.", columns(m.subjectsPerUser, "students"))}
        </div>`)}

      ${chapter("04", "Visits", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Visits", num(t.visits), null, `${t.visitsPerUser == null ? "—" : t.visitsPerUser.toFixed(1)} per active student`, "visits")}
          ${kpi("Median visit", dur(t.visitMedian), null, "half are shorter, half longer", "visitMedian")}
          ${kpi("Average visit", dur(t.visitMean), null, "pulled up by long sessions", "visitMean")}
          ${kpi("Features per visit", t.visitMedian ? String(t.screensPerVisit) : "—", null, "median distinct screens", "screens")}
        </div>
        <div class="grid">
          ${card("", "How long visits last", "Active time per visit. A visit ends after 30 minutes away.", columns(m.visitBins, "visits"))}
          ${card("", "Devices", "Where visits happen, and how long they last there.", devices(m))}
          ${card("w12", "When students study", "Visits by start time, your local time.", hourHeat(m))}
        </div>`)}

      ${chapter("05", "Retention", `
        <div class="grid">
          ${card("w4", "Do they come back?", "Share of all accounts that studied again after…", trio(m))}
          ${card("w8", "Study habits", "Active students by how many days they studied this period.", columns(m.activeDaysDist, "students", "days"))}
          ${card("w12", "Weekly cohorts", "Each row is a sign-up week. Cells show the share studying in each week after joining.", cohorts(m))}
        </div>`)}

      ${chapter("06", "People", `
        <div class="grid">
          ${card("w8", "Most dedicated", "Top students by study time this period.", leaderboard(m))}
          ${card("w4", "Slipping away", "Had a habit (3+ days in a month), quiet for 10+ days. Worth a nudge.", slipping(m))}
          ${card("w12", "Plans", "Active and trialing subscriptions.", plans(m))}
        </div>`)}
    `;
    app.querySelectorAll("[data-range]").forEach((b) => b.addEventListener("click", () => {
      range = b.dataset.range;
      localStorage.setItem("bb-stats-range", range);
      render();
    }));
    $("signout")?.addEventListener("click", async () => {
      await client.auth.signOut();
      raw = null;
      $("app").hidden = true;
      $("gate").hidden = false;
    });
    $("refresh").addEventListener("click", () => {
      if (demo) { $("app").hidden = true; $("gate").hidden = false; return; }
      load().catch((e) => alert(e.message));
    });
  }

  // ── Expanded tiles: the same number, drawn over every day of the range ──
  const ZOOM = {
    users: { title: "Total accounts", desc: "Accounts that existed on each day.", lines: [["users", "Accounts"]] },
    mrr: { title: "Revenue · monthly run rate", desc: "What running plans pay per month, on each day.", lines: [["mrr", "Run rate"]], fmt: eur, minTop: 50 },
    signups: { title: "New sign-ups", desc: "New accounts each day.", lines: [["signups", "Sign-ups"]] },
    active: { title: "Active students", desc: "Students who studied each day.", lines: [["dau", "Active"]] },
    secs: { title: "Study time", desc: "Total study time each day.", lines: [["secs", "Study time"]], fmt: dur, minTop: 3600 },
    actives: { title: "Daily, weekly and monthly actives", desc: "Students active that day, in the 7 days to it, and in the 30 days to it.", lines: [["dau", "Daily"], ["wau", "Weekly"], ["mau", "Monthly"]] },
    stickiness: { title: "Stickiness", desc: "Average daily actives over the 30 days to each day, divided by monthly actives.", lines: [["stickiness", "Stickiness"]], fmt: pct, minTop: 0.2 },
    perUserDay: { title: "Study per active day", desc: "Average study time for each student who studied that day.", lines: [["perUserDay", "Per student"]], fmt: dur, minTop: 600 },
    activation: { title: "Activation", desc: `Share of each sign-up week who did ${M.ACTIVATION_SECONDS / 60}m+ in their first week. Only people whose first week is over count.`, lines: [["rate", "Activated"]], fmt: pct, minTop: 0.2, week: true, pts: (m) => m.activationWeeks, tip: (p) => (p.size ? `${pct(p.rate)} · ${p.n} of ${p.size}` : "No finished first weeks yet") },
    paying: { title: "Paying", desc: "Paid plans running on each day. Trials don't count.", lines: [["paying", "Paying"]] },
    visits: { title: "Visits", desc: "Visits started each day.", lines: [["visits", "Visits"]] },
    visitMedian: { title: "Median visit", desc: "Middle visit length each day.", lines: [["visitMedian", "Median visit"]], fmt: dur, minTop: 300 },
    visitMean: { title: "Average visit", desc: "Mean visit length each day.", lines: [["visitMean", "Average visit"]], fmt: dur, minTop: 300 },
    screens: { title: "Features per visit", desc: "Median distinct screens per visit, each day.", lines: [["screens", "Features"]] },
  };
  const dlg = $("zoom");
  let zoomKey = null;

  function openZoom(key) {
    const z = ZOOM[key];
    const tile = $("app").querySelector(`[data-metric="${key}"]`);
    if (!z || !tile) return;
    zoomKey = key;
    const m = M.compute(raw, Number(range));
    const fmt = z.fmt || num;
    const lines = z.lines.map(([k, name], i) => ({ key: k, name, color: `var(--s${i + 1})` }));
    const width = Math.min(1100, innerWidth - 24) - 2 - (innerWidth < 640 ? 28 : 56);
    // The header repeats the tile itself, so the big number always matches the dashboard.
    const value = tile.querySelector(".value, .hero-num")?.innerHTML || "";
    const sub = tile.querySelector(".sub")?.innerHTML || "";
    $("zoom-body").innerHTML = `
      <div class="zoom-head">
        <div><div class="kicker">${m.ranged ? `${date(m.from)} – ${date(m.today)}` : `Since ${date(m.from, { day: "numeric", month: "short", year: "numeric" })}`}</div><h2 id="zoom-title">${z.title}</h2></div>
        <button class="btn" type="button" data-close>Close</button>
      </div>
      <div class="seg" role="group" aria-label="Date range">${RANGES.map(([v, l]) => `<button type="button" data-zrange="${v}" aria-pressed="${v === range}">${l}</button>`).join("")}</div>
      <div class="zoom-num">${value}</div>
      <p class="sub">${sub}</p>
      <p class="desc">${z.desc}</p>
      ${lineChart(z.pts ? z.pts(m) : m.history, lines, { w: width, h: innerWidth < 640 ? 260 : 380, fmt, minTop: z.minTop ?? 4, week: z.week, tip: z.tip || ((p) => lines.map((l) => `${l.name}: ${fmt(p[l.key])}`).join("\n")) })}`;
    if (!dlg.open) dlg.showModal();
  }
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) return dlg.close();
    const r = e.target.closest("[data-zrange]");
    if (!r) return;
    range = r.dataset.zrange;
    localStorage.setItem("bb-stats-range", range);
    render();
    openZoom(zoomKey);
  });
  $("app").addEventListener("click", (e) => {
    const el = e.target.closest("[data-metric]");
    if (el) openZoom(el.dataset.metric);
  });
  $("app").addEventListener("keydown", (e) => {
    const el = e.target.closest?.('[data-metric][role="button"]');
    if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openZoom(el.dataset.metric); }
  });

  // ── Pieces ──
  const chapter = (n, name, body) => `<section class="chapter reveal"><h2><span>${n}</span>${name}</h2>${body}</section>`;
  const card = (w, h, desc, body) => `<div class="card ${w}"><h3>${h}</h3><p class="desc">${desc}</p>${body}</div>`;
  // A tile with a key is a button that opens its chart over time (ZOOM).
  const kpi = (label, value, d, sub, key) => {
    const tag = key ? "button" : "div";
    return `<${tag} class="kpi"${key ? ` data-metric="${key}" type="button"` : ""}><div class="label">${label}</div><div class="value">${value}</div><div class="sub">${d ? `${d} ` : ""}${sub}</div></${tag}>`;
  };
  function delta(now, prev) {
    if (prev == null) return "";
    if (!prev) return now ? `<span class="delta up">▲ new</span>` : "";
    const r = (now - prev) / prev;
    return `<span class="delta ${r >= 0 ? "up" : "down"}">${r >= 0 ? "▲" : "▼"} ${Math.abs(r * 100).toFixed(0)}%</span>`;
  }
  const empty = (msg = "No data for this period yet.") => `<p class="empty">${msg}</p>`;

  function insights(m) {
    const t = m.totals;
    const out = [];
    const sub = m.subjects[0];
    if (sub && t.secs) out.push(`<b>${esc(title(sub.key))}</b> takes ${pct(sub.secs / t.secs)} of all study time.`);
    const scr = m.screens[0];
    if (scr && t.secs) out.push(`Students spend most time in <b>${esc(screenName(scr.key))}</b> — ${dur(scr.secs)} in total.`);
    let best = [0, 0, -1];
    m.hourGrid.forEach((row, d) => row.forEach((v, h) => { if (v > best[2]) best = [d, h, v]; }));
    if (best[2] > 0) out.push(`Peak time is <b>${M.WEEKDAYS[best[0]]} around ${best[1]}:00</b>. Typical visit: ${dur(t.visitMedian)}.`);
    const d7 = m.retention[1];
    if (d7.rate != null) out.push(`<b>${pct(d7.rate)}</b> of students come back after their first week.`);
    return out.length ? out : ["No activity recorded yet. Usage appears here once students study."];
  }

  // series: [{ key, name, color }]; one series gets no legend (the card title names it).
  function lineChart(pts, series, { cols = 8, fmt = num, minTop = 4, tip, w, h = 240, week = false }) {
    if (!pts.length) return empty();
    const vw = $("app").clientWidth || 1200;
    // Match the card's real width so text isn't scaled: full width on small screens, `cols` of 12 otherwise.
    const L = fmt === num ? 34 : 50;
    const W = w || Math.max(280, vw < 900 ? vw - 60 : ((vw - 56) * cols) / 12 - 58), H = h, R = 12, T = 10, B = 24;
    const max = Math.max(minTop, ...pts.flatMap((p) => series.map((s) => p[s.key] ?? 0)));
    // Durations step in whole minutes or hours, not odd numbers of seconds.
    const unit = fmt === dur ? (max >= 4 * 3600 ? 3600 : 60) : 1;
    const step = niceStep(max / unit) * unit;
    const top = Math.ceil(max / step) * step;
    const x = (i) => L + (pts.length === 1 ? (W - L - R) / 2 : (i * (W - L - R)) / (pts.length - 1));
    const y = (v) => T + (H - T - B) * (1 - v / top);
    // A null value breaks the line: a day with nothing to measure isn't a zero.
    const path = (key) => pts.map((p, i) => (p[key] == null ? "" : `${i && pts[i - 1][key] != null ? "L" : "M"}${x(i).toFixed(1)},${y(p[key]).toFixed(1)}`)).join("");
    const gapless = (key) => pts.every((p) => p[key] != null);
    let grid = "";
    for (let v = 0; v <= top; v += step) grid += `<line class="gl" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
    const every = Math.ceil(pts.length / (vw < 600 ? 4 : 8));
    const xl = pts.map((p, i) => ((i % every === 0 && pts.length - 1 - i >= every / 2) || i === pts.length - 1 ? `<text x="${x(i)}" y="${H - 6}" text-anchor="middle">${date(p.day)}</text>` : "")).join("");
    const bw = (W - L - R) / Math.max(1, pts.length - 1);
    const hits = pts.map((p, i) => `<g class="g" data-tip="${esc(`${week ? "Week of " : ""}${date(p.day, { weekday: "short", day: "numeric", month: "short" })}\n${tip(p)}`)}"><line class="cross" x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}"/><rect class="hit" x="${x(i) - bw / 2}" y="${T}" width="${bw}" height="${H - T - B}"/></g>`).join("");
    const last = pts.length - 1;
    const first = series[0];
    const legend = series.length > 1 ? `<div class="legend">${series.map((s) => `<span><i class="ln" style="background:${s.color}"></i>${s.name}</span>`).join("")}</div>` : "";
    return `${legend}
      <svg class="line" viewBox="0 0 ${W} ${H}">
        ${grid}${xl}
        ${gapless(first.key) ? `<path d="${path(first.key)}L${x(last)},${y(0)}L${x(0)},${y(0)}Z" fill="${first.color}" opacity=".1"/>` : ""}
        ${series.map((s) => `<path d="${path(s.key)}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`).join("")}
        ${series.filter((s) => pts[last][s.key] != null).map((s) => `<circle cx="${x(last)}" cy="${y(pts[last][s.key])}" r="4" fill="${s.color}" stroke="var(--panel)" stroke-width="2"/>`).join("")}${hits}
      </svg>`;
  }

  function niceStep(max) {
    const raw = max / 4;
    const p = 10 ** Math.floor(Math.log10(raw));
    return [1, 2, 5, 10].map((k) => k * p).find((s) => s >= raw);
  }

  function stacked(m) {
    // Weekly buckets past ~6 weeks so columns stay readable.
    const size = m.span > 45 ? 7 : 1;
    const buckets = [];
    for (let i = m.daily.length; i > 0; i -= size) buckets.unshift(m.daily.slice(Math.max(0, i - size), i));
    const subjects = new Set();
    const rows = buckets.map((b) => {
      const by = new Map();
      b.forEach((d) => d.subjects.forEach((v, k) => { by.set(k, (by.get(k) || 0) + v); subjects.add(k); }));
      return { day: b[0].day, by, total: [...by.values()].reduce((a, c) => a + c, 0) };
    });
    const max = Math.max(...rows.map((r) => r.total));
    if (!max) return empty();
    const keys = m.subjects.map((s) => s.key);
    const colorKeys = [...new Set(keys.map((k) => subjectColor(k)))];
    const legend = keys.filter((k) => subjectColor(k) !== "var(--other)").map((k) => `<span><i style="background:${subjectColor(k)}"></i>${esc(title(k))}</span>`).join("") + (keys.some((k) => subjectColor(k) === "var(--other)") ? `<span><i style="background:var(--other)"></i>Other</span>` : "");
    const every = Math.ceil(rows.length / 10);
    const cols = rows.map((r) => {
      const segs = new Map();
      r.by.forEach((v, k) => { const c = subjectColor(k); segs.set(c, (segs.get(c) || 0) + v); });
      const ordered = colorKeys.filter((c) => segs.get(c)).map((c) => `<div style="height:${(segs.get(c) / max) * 150}px;background:${c}"></div>`).join("");
      const tip = `${size > 1 ? "Week of " : ""}${date(r.day, { weekday: "short", day: "numeric", month: "short" })} · ${dur(r.total)}\n` + [...r.by].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, v]) => `${title(k)}: ${dur(v)}`).join("\n");
      return `<div class="c" data-tip="${esc(tip)}"><div class="stack">${ordered}</div></div>`;
    }).join("");
    const xl = rows.map((r, i) => `<span>${i % every === 0 ? date(r.day) : ""}</span>`).join("");
    return `<div class="legend">${legend}</div><div class="cols">${cols}</div><div class="xlabels">${xl}</div>`;
  }

  function hbars(rows, maxValue) {
    if (!rows.length) return empty();
    const max = maxValue || Math.max(...rows.map((r) => r.value));
    return `<div class="hbars">${rows.slice(0, 12).map((r) => `
      <div class="name" title="${esc(r.label)}">${esc(r.label)}</div>
      <div class="track" data-tip="${esc(`${r.label}\n${r.text}${r.note ? ` · ${r.note}` : ""}`)}"><div class="bar" style="width:${(r.value / max) * 100}%;background:${r.color}"></div></div>
      <div class="val">${r.text}${r.note ? `<small>${r.note}</small>` : ""}</div>`).join("")}</div>`;
  }

  function columns(bins, unit, xUnit = "") {
    const max = Math.max(...bins.map((b) => b.value));
    if (!max) return empty();
    const total = bins.reduce((a, b) => a + b.value, 0);
    return `<div class="cols">${bins.map((b) => `<div class="c" data-tip="${esc(`${b.label}${xUnit ? ` ${xUnit}` : ""}: ${num(b.value)} ${unit} (${pct(b.value / total)})`)}">
      <div class="stack"><div style="height:${(b.value / max) * 140}px;background:var(--s1)"></div></div><div class="cap">${num(b.value)}</div></div>`).join("")}</div>
      <div class="xlabels">${bins.map((b) => `<span>${b.label}</span>`).join("")}</div>`;
  }

  function lifecycle(m) {
    const parts = [
      ["power", "Power", "3+ days this week", "--s1"], ["regular", "Regular", "studied this week", "--s3"],
      ["new", "New", "joined this week", "--s4"], ["atRisk", "At risk", "quiet 1–4 weeks", "--s2"],
      ["dormant", "Dormant", "quiet 30+ days", "--s7"], ["never", "Never studied", "signed up only", "--other"],
    ];
    const total = parts.reduce((a, [k]) => a + m.lifecycle[k].length, 0);
    if (!total) return empty("No accounts yet.");
    return `<div class="segbar">${parts.filter(([k]) => m.lifecycle[k].length).map(([k, l, , c]) => `<div style="flex:${m.lifecycle[k].length};background:var(${c})" data-tip="${l}: ${m.lifecycle[k].length} (${pct(m.lifecycle[k].length / total)})"></div>`).join("")}</div>
      <div class="seglist">${parts.map(([k, l, d, c]) => `<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px;background:var(${c})"></i>${l}</span><b>${num(m.lifecycle[k].length)}</b><span>${d}</span></div>`).join("")}</div>`;
  }

  function devices(m) {
    const names = [["desktop", "Desktop", "--s1"], ["mobile", "Phone", "--s2"], ["tablet", "Tablet", "--s3"]];
    const total = [...m.devices.values()].reduce((a, b) => a + b, 0);
    if (!total) return empty("No visits recorded yet. Visits are counted once analytics.sql is live.");
    return `<div class="segbar">${names.filter(([k]) => m.devices.get(k)).map(([k, l, c]) => `<div style="flex:${m.devices.get(k)};background:var(${c})" data-tip="${l}: ${pct(m.devices.get(k) / total)} of visits"></div>`).join("")}</div>
      <div class="seglist">${names.map(([k, l, c]) => { const n = m.devices.get(k) || 0; return `<div><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:6px;background:var(${c})"></i>${l}</span><b>${pct(n / total)}</b><span>${num(n)} visits · avg ${dur(n ? m.deviceSecs.get(k) / n : 0)}</span></div>`; }).join("")}</div>`;
  }

  function hourHeat(m) {
    const max = Math.max(...m.hourGrid.flat());
    if (!max) return empty("No visits recorded yet.");
    const head = `<div></div>${Array.from({ length: 24 }, (_, h) => `<div class="cl">${h % 3 === 0 ? h : ""}</div>`).join("")}`;
    const rows = m.hourGrid.map((row, d) => `<div class="rl">${M.WEEKDAYS[d]}</div>${row.map((v, h) => `<div class="cell" style="background:${seq(v / max)}" data-tip="${M.WEEKDAYS[d]} ${h}:00–${h + 1}:00\n${v} visits"></div>`).join("")}`).join("");
    return `<div class="scroll"><div class="heat hours" style="grid-template-columns:auto repeat(24,minmax(0,1fr))">${head}${rows}</div></div>
      <div class="scale">Fewer<span class="ramp"></span>More visits</div>`;
  }

  function trio(m) {
    return `<div class="big-trio">${m.retention.map((r) => `<div data-tip="${r.base} accounts old enough to count"><b>${pct(r.rate)}</b><span>${r.n === 1 ? "day 1" : r.n === 7 ? "week 1" : "month 1"}</span></div>`).join("")}</div>
      <p class="desc" style="margin-top:14px">“After week 1” = studied on any day from day 7 on. Counts every account, whatever range is picked.</p>`;
  }

  function cohorts(m) {
    if (!m.cohortRows.length) return empty("No sign-ups yet.");
    const head = `<div class="rl">Joined</div><div class="cl">Size</div>${Array.from({ length: 12 }, (_, k) => `<div class="cl">W${k}</div>`).join("")}`;
    const rows = m.cohortRows.map((c) => `<div class="rl">${date(c.week)}</div><div class="cl" style="align-self:center">${c.size}</div>${c.weeks.map((w, k) => (w == null ? "<div></div>" : `<div class="cell short" style="background:${seq(w.rate)};color:${w.rate > 0.55 ? "var(--panel)" : "var(--ink-2)"}" data-tip="Week of ${date(c.week)} · week ${k}\n${w.n} of ${c.size} studied (${pct(w.rate)})">${pct(w.rate)}</div>`)).join("")}`).join("");
    return `<div class="scroll"><div class="heat" style="grid-template-columns:auto auto repeat(12,1fr)">${head}${rows}</div></div>`;
  }

  function leaderboard(m) {
    if (!m.top.length) return empty();
    return `<div class="scroll"><table><thead><tr><th>Student</th><th>Joined</th><th class="n">Time</th><th class="n">Days</th><th class="n">Visits</th><th>Favourite</th><th>Last seen</th></tr></thead><tbody>
      ${m.top.map((u) => `<tr><td>${esc(u.name)}${u.paid ? '<span class="pill">PAID</span>' : ""}</td><td>${date(u.join)}</td><td class="n">${dur(u.secs)}</td><td class="n">${u.days}</td><td class="n">${u.visits || "—"}</td><td>${esc(title(u.fav))}</td><td>${m.today - u.last === 0 ? "today" : `${m.today - u.last}d ago`}</td></tr>`).join("")}
    </tbody></table></div>`;
  }

  function slipping(m) {
    if (!m.slipping.length) return empty("Nobody — everyone with a habit is still studying.");
    return `<table><thead><tr><th>Student</th><th class="n">Quiet</th><th class="n">Days studied</th></tr></thead><tbody>
      ${m.slipping.map((u) => `<tr><td>${esc(u.name)}</td><td class="n">${u.quiet}d</td><td class="n">${u.days}</td></tr>`).join("")}</tbody></table>`;
  }

  function plans(m) {
    const rows = [...m.planCounts].sort((a, b) => b[1] - a[1]);
    if (!rows.length) return empty("No paid plans yet.");
    return hbars(rows.map(([k, v]) => ({ label: k, value: v, text: num(v), color: "var(--s2)" })));
  }

  // ── Tooltip ──
  const tip = $("tip");
  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest?.("[data-tip]");
    if (!el) { tip.style.opacity = 0; return; }
    // An open modal sits above everything else, so the tooltip has to live inside it.
    const host = el.closest("dialog") || document.body;
    if (tip.parentElement !== host) host.append(tip);
    tip.textContent = el.dataset.tip;
    tip.style.opacity = 1;
  });
  document.addEventListener("pointermove", (e) => {
    const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8);
    tip.style.left = `${x}px`;
    tip.style.top = `${e.clientY + 16}px`;
  });
  let resizeTimer;
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (!raw) return; render(); if (dlg.open) openZoom(zoomKey); }, 200); });

  // ── Demo data: plausible fake students so the layout can be judged before real data exists ──
  function demoData() {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const now = Date.now();
    const subjects = ["biology", "maths", "chemistry", "english", "geography", "business", "physics", "history", "economics", "pe"];
    const screens = ["learn", "test-session", "exam", "notes", "crunch", "papers", "progress", "subject-home"];
    const users = [], usage = new Map(), sessions = [], plans = [];
    for (let i = 0; i < 320; i++) {
      const joined = now - Math.floor(rnd() ** 0.7 * 120) * 86400000;
      const id = `demo-${i}`;
      users.push([id, `student${i + 1}`, new Date(joined).toISOString()]);
      const keen = rnd();
      const mine = subjects.filter(() => rnd() < 0.35).slice(0, 1 + Math.floor(keen * 5));
      if (!mine.length) mine.push(subjects[Math.floor(rnd() * 3)]);
      if (rnd() < 0.12) {
        const start = joined + Math.floor(rnd() * 20) * 86400000;
        const status = rnd() < 0.7 ? "active" : rnd() < 0.5 ? "trialing" : "canceled";
        const end = status === "canceled" ? Math.min(now, start + Math.floor(rnd() * 60) * 86400000) : start;
        if (start < now) plans.push([id, rnd() < 0.7 ? "scholar" : "master", status, new Date(start).toISOString(), new Date(end).toISOString(), null]);
      }
      for (let t = joined; t < now; t += 86400000) {
        const age = (t - joined) / 86400000;
        const p = age < 1 ? 0.85 : keen * 0.6 * Math.exp(-age / (10 + keen * 60));
        if (rnd() > p) continue;
        const visits = 1 + Math.floor(rnd() * 2.2 * keen);
        for (let v = 0; v < visits; v++) {
          const start = new Date(t);
          const hour = rnd() < 0.7 ? 16 + Math.floor(rnd() * 7) : 7 + Math.floor(rnd() * 9);
          start.setHours(hour, Math.floor(rnd() * 60));
          if (start.getTime() > now) continue;
          const secs = Math.round(Math.exp(4.6 + rnd() * 3.2));
          const used = screens.filter(() => rnd() < 0.4).slice(0, 4);
          if (!used.length) used.push("learn");
          sessions.push([id, start.toISOString(), secs, rnd() < 0.55 ? "mobile" : rnd() < 0.85 ? "desktop" : "tablet", used]);
          const subject = mine[Math.floor(rnd() * mine.length)];
          const day = M.localDay(start.getTime());
          used.forEach((s) => {
            const k = `${id}|${day}|${subject}|${s}`;
            usage.set(k, (usage.get(k) || 0) + Math.round(secs / used.length));
          });
        }
      }
    }
    return {
      users, sessions, plans,
      usage: [...usage].map(([k, v]) => [...k.split("|"), v]),
    };
  }
})();
