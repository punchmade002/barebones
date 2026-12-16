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
  const YEARS = { ty: "Transition Year", "5th": "5th Year", "6th": "6th Year" };
  const THEMES = { default: "Classic", dark: "Dark", mono: "White & grey" };
  const RANGES = [["7", "7 days"], ["30", "30 days"], ["90", "90 days"], ["0", "All time"]];
  const SLOTS = ["--s1", "--s2", "--s3", "--s4", "--s5", "--s6", "--s7"];

  let raw = null;
  let demo = false;
  let range = localStorage.getItem("bb-stats-range") || "30"; // "7" | "30" | "90" | "0" (all time) | "custom"
  const DAY_MS = 86400000;
  let custom = (() => { try { return JSON.parse(localStorage.getItem("bb-stats-custom")); } catch { return null; } })()
    || { from: localDayOf(Date.now() - 29 * DAY_MS), to: localDayOf(Date.now()) };
  let cmp = localStorage.getItem("bb-stats-compare") || "prev"; // "none" | "prev" | "year" | "custom"
  let cmpFrom = localStorage.getItem("bb-stats-compare-from") || localDayOf(Date.now() - 395 * DAY_MS);
  let rawVersion = 0;
  let showPosts = localStorage.getItem("bb-stats-posts") !== "off";
  let postMarks = new Map(); // day -> Instagram posts that day, for chart markers
  const clockTime = (ms) => new Date(ms).toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit" });
  function localDayOf(ms) { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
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
  // "exam-papers/biology/2026-higher-section-c.pdf" -> "Biology · 2026 higher section c"
  const paperName = (file) => {
    const [, subject, rest] = /exam-papers\/([^/]+)\/(.+?)(\.pdf)?$/i.exec(file) || [];
    return subject ? `${title(subject)} · ${rest.replace(/-/g, " ")}` : file;
  };
  const screenName = (k) => SCREENS[k] || title(k);
  const ACTIONS = {
    "test-start": "Started a test", "retest-start": "Started a retest", "test-finish": "Finished a test",
    "test-time-up": "Ran out of time in a test", "paper-search": "Searched exam papers", "paper-open-paper": "Opened an exam paper",
    "paper-open-scheme": "Opened a marking scheme", "js-error": "Script errors", "tap-flip-card": "Flipped a card",
    "tap-next-card": "Next card", "tap-prev-card": "Previous card", "tap-mark-learned": "Marked a card learned",
  };
  const actionName = (k) => ACTIONS[k]
    || (k.startsWith("screen-") ? `Opened ${screenName(k.slice(7))}` : k.startsWith("tap-") ? `Tapped “${k.slice(4).replace(/-/g, " ")}”` : k.startsWith("form-") ? `Sent ${k.slice(5).replace(/-/g, " ")}` : title(k));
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
    loadLessons(); // separate, so a lesson-stats failure never blocks the rest
    if (!igTried) { igTried = true; syncInstagram(false); }
  }

  // ── Instagram: the instagram-sync function copies new posts in; then the export is read again ──
  let igTried = false;
  let igNote = ""; // what the last sync attempt said, for the Instagram chapter
  async function syncInstagram(force) {
    if (demo) return;
    igNote = "Checking Instagram for new posts…";
    paintIgNote();
    try {
      const { data, error } = await client.functions.invoke("instagram-sync", { body: { force } });
      if (error) {
        // Not deployed yet (404) or not reachable: the rest of the dashboard carries on.
        const status = error.context?.status;
        // A function that was never deployed shows as a 404 or, through CORS, as no response at all.
        igNote = !status || status === 404 ? "Instagram isn't set up yet: deploy the instagram-sync function (see its file for the steps)." : `Instagram sync failed (${status}).`;
        return paintIgNote();
      }
      igNote = data?.errors?.length ? `Instagram: ${data.errors.join(" · ")}` : "";
      if (data?.skipped) return paintIgNote();
      const fresh = await client.rpc("admin_analytics");
      if (!fresh.error) { raw = fresh.data; rawVersion++; rerender(); } else paintIgNote();
    } catch (e) {
      igNote = `Instagram sync failed: ${e.message}`;
      paintIgNote();
    }
  }
  function paintIgNote() {
    const el = $("ig-status");
    if (el) el.innerHTML = igStatusHtml();
  }
  function igStatusHtml() {
    const s = raw?.social_refreshed;
    const when = s?.at ? `Last synced ${new Date(s.at).toLocaleString("en-IE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : "Never synced";
    return `${esc(when)}${s?.summary?.account ? ` · @${esc(s.summary.account)}` : ""}${igNote ? ` · <span class="warn">${esc(igNote)}</span>` : ""}`;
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
    live = null;
    rawVersion++;
    render();
    loadLive().catch(() => {});
  }

  // ── Render ──
  function render() {
    const { m, m2 } = models();
    const t = m.totals;
    postMarks = new Map();
    m.instagram.posts.forEach((p) => (postMarks.get(p.day) || postMarks.set(p.day, []).get(p.day)).push(p));
    chapterNo = 0;
    chapters = [];
    const A = m.actions;
    const L = m.learn, T = m.testStats, P = m.people, H = m.habits, X = m.tools, C = m.community, S = m.support, PP = m.papers, $$ = m.money;
    const prevLabel = m.ranged ? `vs previous ${m.span} days` : "since launch";
    const app = $("app");
    const body = `
      <header class="top reveal">
        <div>
          <div class="kicker">bare bones · user stats ${demo ? '<span class="demo-flag">DEMO DATA</span>' : ""}</div>
          <h1 id="view-title">Home<em>.</em></h1>
        </div>
        <div class="controls">
          ${controls()}
          <span class="stamp">${periodLabel(m)}${m2 ? ` <span class="vs">vs ${periodLabel(m2)}</span>` : ""}${m.today < M.dayNum(localDayOf(Date.now())) ? '<br><span class="vs">Saved study totals (cards, streaks, Crunch, English) are as they are today; their charts show the past.</span>' : ""}</span>
        </div>
      </header>
      <section class="home reveal" id="home-tiles" data-view="home"></section>
      <section class="live reveal" id="live" aria-live="polite" data-view="home"></section>
      <section class="hero reveal" data-view="pulse">
        <div class="grid">
          <div class="card hero-card" data-metric="users" role="button" tabindex="0">
            <div class="kicker">Users</div>
            <div class="hero-num">${num(t.users)}</div>
            <div class="sub">${m.ranged ? `${delta(t.users, m2 ? m2.totals.users : t.usersBefore)} +${num(t.users - t.usersBefore)} ${range === "custom" ? "in this period" : `in the last ${m.span} days`}` : "accounts, all time"}</div>
            ${lineChart(m.history, [{ key: "users", name: "Accounts", color: "var(--s1)" }], { cols: 6, tip: (p) => `${num(p.users)} accounts` })}
          </div>
          <div class="card hero-card" data-metric="mrr" role="button" tabindex="0">
            <div class="kicker">Revenue · monthly run rate</div>
            <div class="hero-num">${eur(t.mrr)}</div>
            <div class="sub">${m.ranged ? `${delta(t.mrr, m2 ? m2.totals.mrr : t.mrrBefore)} ` : ""}${eur(t.mrr * 12)} a year · ${num(t.payingNow)} paying · ${num(t.trialing)} on trial</div>
            ${lineChart(m.history, [{ key: "mrr", name: "Run rate", color: "var(--s2)" }], { cols: 6, fmt: eur, minTop: 50, tip: (p) => `${eur(p.mrr)} a month` })}
          </div>
        </div>
      </section>
      <div class="insights reveal" data-view="home">${insights(m).map((s) => `<div class="insight">${s}</div>`).join("")}</div>

      ${chapter("Everything over time", `<p class="lede">Every number on this page as a chart${m2 ? `, with the ${cmpName()} dashed (${periodLabel(m2)})` : ""}. Click one to open it big.</p>${movers()}${wall()}`)}

      ${chapter("Chart builder", `<p class="lede">Put any numbers on one chart, or side by side.</p><div id="builder"></div>`)}

      ${chapter("Pulse", `
        <div class="kpis">
          ${kpi("Total accounts", num(t.users), null, `${num(t.signups)} new this period`, "users")}
          ${kpi("New sign-ups", num(t.signups), delta(t.signups, m2 ? m2.totals.signups : t.prevSignups), m2 ? `vs ${cmpName()}` : prevLabel, "signups")}
          ${kpi("Active students", num(t.active), delta(t.active, m2 ? m2.totals.active : t.prevActive), "studied at least once", "active")}
          ${kpi("Study time", dur(t.secs), delta(t.secs, m2 ? m2.totals.secs : t.prevSecs), "active, tab in view", "secs")}
          ${kpi("Daily / weekly / monthly", `${num(t.dau)}<small style="font-size:.5em;color:var(--muted)"> / ${num(t.wau)} / ${num(t.mau)}</small>`, null, "active today · 7d · 30d", "actives")}
          ${kpi("Stickiness", pct(t.stickiness), null, "avg daily ÷ monthly actives", "stickiness")}
          ${kpi("Study per active day", dur(t.perUserDay), null, "per student, on days they study", "perUserDay")}
          ${kpi("Activation", pct(t.activation), null, `${num(t.activated)} of ${num(t.signups)} did ${M.ACTIVATION_SECONDS / 60}m+ in week one`, "activation")}
          ${kpi("Paying", num(t.payers), null, `${pct(t.conversion, 1)} of all accounts`, "paying")}
        </div>`)}

      ${chapter("Growth", `
        <div class="grid">
          ${card("w8", "Active students and sign-ups per day", "Students who studied each day, against new accounts.", lineChart(m.daily, [{ key: "dau", name: "Active students", color: "var(--s1)" }, { key: "signups", name: "Sign-ups", color: "var(--s2)" }], { tip: (p) => `${p.dau} active · ${p.signups} sign-ups` }))}
          ${card("w4", "Who's who today", "Every account, by how it's been behaving.", lifecycle(m))}
        </div>`)}

      ${chapter("Learning", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Course learned", pct(L.courseMedian), null, "median student, across their subjects")}
          ${kpi("Flashcards ticked off", num(L.ticked), null, `${num(L.learners)} students have started`, "ticked")}
          ${kpi("Topics passed", num(L.topicsDone), null, "topics passed in a test at least once", "topicsDone")}
          ${kpi("Topics mastered", num(L.mastered), null, "passed three times, the top level", "mastered")}
          ${kpi("Notes chapters opened", num(L.notes), null, `${num(L.noteReaders)} students read notes`, "notes")}
          ${kpi("Own flashcards", num(L.own), null, `${num(L.ownMakers)} students made them · ${num(L.ownLearned)} learned`, "own")}
        </div>
        <div class="grid">
          ${card("", "Course learned, by subject", "Average share of each subject learned, for students taking it.", hbars(L.bySubject.map((r) => ({ label: title(r.key), value: r.pct || 0, text: pct(r.pct), note: `${num(r.students)} students`, color: subjectColor(r.key) }))))}
          ${card("", "How far students are", "Students by share of their course learned.", columns(L.courseDist, "students"))}
          ${card("", "Topic levels", "Topics by how many times students have passed them in tests.", columns(L.levels.map((v, i) => ({ label: ["Passed once", "Twice", "Mastered"][i], value: v })), "topics"))}
          ${card("", "Own flashcards, by subject", "Cards students wrote themselves.", hbars(L.ownBySubject.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: subjectColor(r.key) }))))}
        </div>`)}

      ${chapter("Tests", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Tests taken", num(T.count), null, `${num(T.takers)} students · ${T.perTaker == null ? "—" : T.perTaker.toFixed(1)} each`, "tests")}
          ${kpi("Average score", T.avg == null ? "—" : `${Math.round(T.avg)}%`, null, "across every test this period", "testScore")}
          ${kpi("Pass rate", pct(T.passRate), null, "scored 70% or more", "passRate")}
          ${kpi("Flashcard accuracy", pct(T.cardAccuracy), null, "flashcard questions right", "cardAccuracy")}
          ${kpi("Exam marks", pct(T.examRate), null, "of exam-question marks earned", "examRate")}
          ${kpi("Time used", pct(T.timeUsed), null, "median share of the time allowed", "timeUsed")}
        </div>
        <div class="grid">
          ${card("", "Scores", "Tests by score.", columns(T.scores, "tests"))}
          ${card("", "Tests by subject", "How many, and the average score.", hbars(T.bySubject.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), note: r.avg == null ? "" : `avg ${Math.round(r.avg)}%`, color: subjectColor(r.key), vs: was(m2?.testStats.bySubject, r.key, r.value) }))))}
          ${card("", "Test length chosen", "Minutes students set for each test.", columns(T.lengths.map((r) => ({ label: r.key, value: r.value })), "tests"))}
          ${card("", "When tests happen", "Tests by hour finished, your local time.", columns(T.hours.map((v, h) => ({ label: h % 3 ? "" : String(h), value: v, full: `${h}:00` })), "tests"))}
        </div>
        <p class="footnote">Each student's last 30 tests are kept, so very active students' older tests drop out of these counts.</p>`)}

      ${chapter("Lessons", '<div class="lessons" id="lessons-box"></div>')}

      ${chapter("Actions", A.since == null ? `<div class="card">${empty("No actions recorded yet. They start once the site update and analytics.sql are both live.")}</div>` : `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Actions", num(A.total), null, `${num(A.doers)} students · ${A.perStudent == null ? "—" : num(A.perStudent)} each`, "actions")}
          ${kpi("Screens opened", num(A.screens.reduce((a, r) => a + r.value, 0)), null, `${num(A.screens.length)} different screens`, "screenOpens")}
          ${kpi("Kinds of action", num(A.kinds), null, `recorded since ${date(A.since)}`)}
          ${kpi("Script errors", num(A.errors), null, `${num(A.errorStudents)} students hit one`, "errors")}
        </div>
        <div class="grid">
          ${card("w8", "Most done", "Every tap, test and search, by how often it happened. The share is of students who used the app.", hbars(A.top.slice(0, 12).map((r) => ({ label: actionName(r.key), value: r.value, text: num(r.value), note: `${pct(r.students / A.doers)} of students`, color: "var(--s4)", vs: was(m2?.actions.top, r.key, r.value) }))))}
          ${card("w4", "Study funnel", "Students this period who got to each step.", hbars(A.funnel.map((r, i) => ({ label: r.label, value: r.value, text: num(r.value), note: i ? pct(r.value / (A.funnel[0].value || 1)) : "", color: "var(--s1)" })), A.funnel[0].value))}
          ${card("w6", "Screens opened", "How often each screen was opened.", hbars(A.screens.map((r) => ({ label: screenName(r.key), value: r.value, text: num(r.value), note: `${num(r.students)} students`, color: "var(--s3)", vs: was(m2?.actions.screens, r.key, r.value) }))))}
          ${card("w6", "Actions by subject", "Everything students did, by the subject they were in.", hbars(A.bySubject.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), note: `${num(r.students)} students`, color: subjectColor(r.key), vs: was(m2?.actions.bySubject, r.key, r.value) }))))}
          ${A.top.length > 12 ? card("w12", "Everything else", "The rest of the actions, least common last.", hbars(A.top.slice(12).map((r) => ({ label: actionName(r.key), value: r.value, text: num(r.value), note: `${num(r.students)} students`, color: "var(--other)" })), A.top[0].value)) : ""}
        </div>`)}

      ${chapter("Where time goes", `
        <div class="grid">
          ${card("w12", "Study time per day, by subject", m.span > 45 ? "Weekly totals." : "Daily totals.", stacked(m))}
          ${card("", "Subjects", "Total time, and how many students touched each.", hbars(m.subjects.map((s) => ({ label: title(s.key), value: s.secs, text: dur(s.secs), note: `${num(s.users)} students`, color: subjectColor(s.key), vs: was(m2?.subjects, s.key, s.secs, "secs") }))))}
          ${card("", "Features", "Time on each part of the app.", hbars(m.screens.map((s) => ({ label: screenName(s.key), value: s.secs, text: dur(s.secs), note: `${num(s.users)} students`, color: "var(--s1)", vs: was(m2?.screens, s.key, s.secs, "secs") }))))}
          ${card("", "Feature reach", "Share of active students who used each part of the app.", hbars([...m.screens].sort((a, b) => b.users - a.users).map((s) => ({ label: screenName(s.key), value: s.users / (t.active || 1), text: pct(s.users / (t.active || 1)), color: "var(--s3)" })), 1))}
          ${card("", "Subjects per student", "How many subjects each active student studies.", columns(m.subjectsPerUser, "students"))}
        </div>`)}

      ${chapter("Visits", `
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

      ${chapter("Habits", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("On a streak", num(H.live), null, "opened the app today or yesterday", "streaks")}
          ${kpi("Week-long streaks", num(H.week), null, "7 days or more in a row", "weekStreaks")}
          ${kpi("Average streak", H.avgLive == null ? "—" : `${H.avgLive.toFixed(1)}d`, null, "of students on a streak", "avgStreak")}
          ${kpi("Longest streak ever", `${num(H.best)}d`, null, "best run by any student", "bestStreak")}
        </div>
        <div class="grid">
          ${card("", "Streaks running now", "Students on a streak, by days in a row.", columns(H.liveDist, "students", "days"))}
          ${card("", "Best streaks", "Each student's longest run.", columns(H.bestDist, "students", "days"))}
        </div>`)}

      ${chapter("Who they are", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Answered sign-up questions", pct(P.onboarded / (P.studyRows || 1)), null, `${num(P.onboarded)} of ${num(P.studyRows)} students`, "onboarded")}
          ${kpi("Did it on day one", pct(P.onboardSameDay), null, "answered on the day they joined")}
          ${kpi("Subjects each", P.subjectsMedian == null ? "—" : String(P.subjectsMedian), null, "median subjects chosen")}
          ${kpi("Email confirmed", P.confirmed == null ? "—" : pct(P.confirmed / (t.users || 1)), null, P.confirmed == null ? "rerun analytics.sql" : `${num(P.confirmed)} accounts`, "confirmed")}
          ${kpi("Hid a subject", num(P.hiders), null, "turned at least one subject off", "hiders")}
        </div>
        <div class="grid">
          ${card("w4", "School year", "From the sign-up questions.", hbars(P.years.map((r) => ({ label: YEARS[r.key] || r.key, value: r.value, text: num(r.value), color: "var(--s1)" }))))}
          ${card("w8", "Subjects taken", "How many students chose each, and the share at Ordinary level.", hbars(P.subjects.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), note: `${pct(r.ordinary / r.value)} Ordinary`, color: subjectColor(r.key) }))))}
          ${card("", "Subjects per student", "How many subjects each student chose.", columns(P.subjectsEach, "students", "subjects"))}
          ${card("", "Last signed in", "Every account, by its most recent sign-in.", P.lastSeen.length ? columns(P.lastSeen, "accounts") : empty("Rerun analytics.sql to see sign-ins."))}
          ${card("w4", "Sign-in method", "How accounts were made.", hbars(P.providers.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: "var(--s3)" }))))}
          ${card("w4", "Themes", "Colour theme in use (paid plans).", hbars(P.themes.map((r) => ({ label: THEMES[r.key] || title(r.key), value: r.value, text: num(r.value), color: "var(--s7)" }))))}
          ${card("w4", "Subjects hidden", "Subjects students turned off.", hbars(P.hidden.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: "var(--other)" }))))}
        </div>`)}

      ${chapter("Study tools", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Using Crunch", num(X.crunchers), null, "students with Crunch on somewhere", "crunchers")}
          ${kpi("Average cut", X.cutAvg == null ? "—" : `${Math.round(X.cutAvg)}%`, null, "of the course crunched away", "cutAvg")}
          ${kpi("English picks", num(X.englishPicks), null, `texts and poets · ${num(X.englishUsers)} students`, "englishPicks")}
          ${kpi("Quotes added", num(X.quotes), null, `${num(X.quotesLearned)} learned`, "quotes")}
        </div>
        <div class="grid">
          ${card("", "Crunch, by subject", "Students with Crunch switched on.", hbars(X.crunchBySubject.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: subjectColor(r.key) }))))}
          ${card("", "How much they cut", "Crunch settings, by share cut.", columns(X.cuts, "subjects"))}
        </div>`)}

      ${chapter("Community", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Treehouse plays", num(C.plays), null, `${num(C.players)} players · ${num(C.regulars)} on 3+ days`, "treehouse")}
          ${kpi("Treehouse score", C.avgScore == null ? "—" : num(C.avgScore), null, "average, out of 600", "treeScore")}
          ${kpi("Leaderboard points", num(C.points), null, `${num(C.weekPoints)} this week`, "points")}
          ${kpi("On the public board", pct(C.public / (C.boardPlayers || 1)), null, `${num(C.public)} of ${num(C.boardPlayers)} players`, "publicRate")}
          ${kpi("Dressed bears", num(C.dressed), null, "wearing at least one accessory", "dressed")}
          ${kpi("Friendships", num(C.friendships), null, `${num(C.withFriend)} students have a friend`, "friendships")}
          ${kpi("Friend requests waiting", num(C.pending), null, `${pct(C.acceptRate)} of requests accepted`, "requests")}
        </div>
        <div class="grid">
          ${card("", "Treehouse, by subject", "Games played this period.", hbars(C.playsBySubject.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: subjectColor(r.key), vs: was(m2?.community.playsBySubject, r.key, r.value) }))))}
          ${card("", "Treehouse scores", "Games by score.", columns(C.scores, "games"))}
          ${card("", "Leaderboard points", "Players by points learned.", columns(C.pointsDist, "players"))}
          ${card("", "Bear accessories", "Most worn.", hbars(C.gear.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: "var(--s4)" }))))}
          ${card("", "Friends per student", "Students with at least one friend.", columns(C.friendsEach, "students", "friends"))}
        </div>`)}

      ${chapter("Retention", `
        <div class="grid">
          ${card("w4", "Do they come back?", "Share of all accounts that studied again after…", trio(m))}
          ${card("w8", "Study habits", "Active students by how many days they studied this period.", columns(m.activeDaysDist, "students", "days"))}
          ${card("w12", "Weekly cohorts", "Each row is a sign-up week. Cells show the share studying in each week after joining.", cohorts(m))}
        </div>`)}

      ${chapter("People", `
        <form class="find" id="find" role="search">
          <label for="find-name">Look up a student</label>
          <input id="find-name" list="find-list" placeholder="Username" autocomplete="off" spellcheck="false">
          <datalist id="find-list">${raw.users.map((u) => `<option value="${esc(u[1])}">`).join("")}</datalist>
          <button class="btn" type="submit">Open profile</button>
          <span class="find-err" id="find-err" role="status"></span>
        </form>
        <div class="grid">
          ${card("w8", "Most dedicated", "Top students by study time this period. Click one for their profile.", leaderboard(m))}
          ${card("w4", "Slipping away", "Had a habit (3+ days in a month), quiet for 10+ days. Worth a nudge.", slipping(m))}
        </div>`)}

      ${chapter("Money", `
        <div class="kpis" style="margin-bottom:16px">
          ${kpi("Run rate", eur(t.mrr), null, `${eur(t.mrr * 12)} a year`, "mrr")}
          ${kpi("Per paying student", $$.arpu == null ? "—" : eur($$.arpu), null, "monthly, on average", "arpu")}
          ${kpi("Paying", num(t.payingNow), null, `${num(t.trialing)} on trial`, "paying")}
          ${kpi("Renewing soon", num($$.renewing), null, "paid plans renewing in 30 days")}
          ${kpi("Trials ending", num($$.trialEnding), null, "in the next 7 days")}
          ${kpi("Payment problems", num($$.pastDue), null, "plans past due", "pastDue")}
          ${kpi("Cancelled", num($$.cancelled), null, "plans ended, all time", "cancelled")}
        </div>
        <div class="grid">
          ${card("w12", "Plans", "Active and trialing subscriptions.", plans(m))}
        </div>`)}

      ${chapter("Instagram", instagram(m))}

      ${chapter("Feedback and papers", `
        <div class="kpis">
          ${kpi("Feedback sent", num(S.inRange), null, `${num(S.total)} all time · ${num(S.senders)} students`, "feedback")}
          ${kpi("Waiting for a reply", num(S.open), null, "open feedback", "feedbackOpen")}
          ${kpi("Reply time", S.replyHours == null ? "—" : S.replyHours < 48 ? `${S.replyHours.toFixed(1)}h` : `${(S.replyHours / 24).toFixed(1)}d`, null, "median, sent to answered")}
          ${kpi("Replies read", pct(S.seenRate), null, "students who saw the answer")}
          ${kpi("Papers marked up", num(PP.papers), null, `${num(PP.inkers)} students · ${num(PP.recent)} touched this period`, "inked")}
        </div>
        <div class="grid" style="margin-top:16px">
          ${card("w8", "Most marked-up papers", "Exam papers students have drawn or typed on.", hbars(PP.top.map((r) => ({ label: paperName(r.key), value: r.value, text: `${num(r.value)} students`, color: "var(--s2)" }))))}
          ${card("w4", "Marked up, by subject", "Papers with markup in each subject.", hbars(PP.bySubject.map((r) => ({ label: title(r.key), value: r.value, text: num(r.value), color: subjectColor(r.key) }))))}
        </div>`)}
    `;
    app.innerHTML = `<div class="shell">
      <nav class="side" id="side" aria-label="Sections">
        <a class="brand" href="#home">Analytics<em>.</em></a>
        <button class="btn menu" type="button" id="menu" aria-expanded="false" aria-controls="side-links">Menu</button>
        <div class="side-links" id="side-links">
          <a href="#home" data-nav="home"><span>00</span>Home</a>
          ${chapters.map((c, i) => `<a href="#${slug(c)}" data-nav="${slug(c)}"><span>${pad(i + 1)}</span>${c}</a>`).join("")}
          <a href="#all" data-nav="all"><span>··</span>Everything</a>
          <div class="side-foot">
            <button class="btn" id="refresh">${demo ? "Sign in" : "Refresh"}</button>
            ${demo ? "" : '<button class="btn" id="signout">Sign out</button>'}
          </div>
        </div>
      </nav>
      <div class="main wrap">${body}</div>
    </div>`;
    $("menu").addEventListener("click", () => setMenu(!$("side").classList.contains("open")));
    $("signout")?.addEventListener("click", async () => {
      await client.auth.signOut();
      raw = null;
      Object.assign(lessons, { data: null, error: "", missing: false, loading: false, req: lessons.req + 1 }); // drop any answer still on its way
      $("app").hidden = true;
      $("gate").hidden = false;
    });
    $("refresh").addEventListener("click", () => {
      if (demo) { $("app").hidden = true; $("gate").hidden = false; return; }
      load().then(() => syncInstagram(true)).catch((e) => alert(e.message));
    });
    renderLive();
    renderBuilder();
    $("home-tiles").innerHTML = homeTiles();
    applyView();
    paintLessons(); // last, so a lessons problem can't stop the rest of the page drawing
  }

  // ── Sidebar views: one section at a time, named in the address (#growth), so back and bookmarks work ──
  let view = location.hash.slice(1) || "home";
  function setMenu(open) {
    $("side")?.classList.toggle("open", open);
    $("menu")?.setAttribute("aria-expanded", String(open));
  }
  function applyView() {
    const app = $("app");
    if (!raw || !app.querySelector(".shell")) return;
    const names = new Map([["home", "Home"], ["all", "Everything"], ...chapters.map((c) => [slug(c), c])]);
    if (!names.has(view)) view = "home";
    app.querySelectorAll("[data-view]").forEach((el) => { el.hidden = view !== "all" && el.dataset.view !== view; });
    app.classList.toggle("one-view", view !== "all");
    app.querySelectorAll("[data-nav]").forEach((a) => (a.dataset.nav === view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
    $("view-title").innerHTML = `${esc(names.get(view))}<em>.</em>`;
    document.title = `${names.get(view)} · bare bones analytics`;
    setMenu(false);
  }
  addEventListener("hashchange", () => {
    view = location.hash.slice(1) || "home";
    applyView();
    scrollTo(0, 0);
  });

  // ── Home: the tiles you pin, swap, move and remove (saved in this browser) ──
  const HOME_DEFAULT = ["users", "signups", "active", "secs", "actions", "tests", "mrr", "followers"];
  const HOME_MAX = 16;
  let homeKeys = (() => { try { const v = JSON.parse(localStorage.getItem("bb-stats-home")); return Array.isArray(v) ? v : null; } catch { return null; } })() || HOME_DEFAULT.slice();
  let homeEdit = false;
  const saveHome = () => localStorage.setItem("bb-stats-home", JSON.stringify(homeKeys));
  const tileOptions = (selected) => WALL.map(([group, keys]) => `<optgroup label="${esc(group)}">${keys.filter((k) => ZOOM[k]).map((k) => `<option value="${k}"${k === selected ? " selected" : ""}>${esc(ZOOM[k].title)}</option>`).join("")}</optgroup>`).join("");
  function homeTiles() {
    homeKeys = homeKeys.filter((k) => ZOOM[k]);
    const last = homeKeys.length - 1;
    const tiles = homeKeys.map((k, i) => `<div class="pin">
      ${mini(k, { w: 320, h: 96 })}
      ${homeEdit ? `<div class="pin-edit">
        <select data-home-swap="${i}" aria-label="Replace ${esc(ZOOM[k].title)}">${tileOptions(k)}</select>
        <button type="button" class="btn" data-home-move="${i}" data-by="-1" aria-label="Move ${esc(ZOOM[k].title)} earlier"${i ? "" : " disabled"}>←</button>
        <button type="button" class="btn" data-home-move="${i}" data-by="1" aria-label="Move ${esc(ZOOM[k].title)} later"${i < last ? "" : " disabled"}>→</button>
        <button type="button" class="btn" data-home-remove="${i}" aria-label="Remove ${esc(ZOOM[k].title)}">×</button>
      </div>` : ""}
    </div>`).join("");
    const add = homeEdit && homeKeys.length < HOME_MAX
      ? `<label class="pin-add"><span>Add a tile</span><select data-home-add><option value="">Choose a number…</option>${tileOptions()}</select></label>` : "";
    return `<div class="home-head">
        <p class="lede">${homeEdit ? "Swap, move or remove tiles. Changes save in this browser." : `Your numbers${cache.m2 ? `, against ${esc(periodLabel(cache.m2))}` : ""}. Click a tile to open it.`}</p>
        <span>${homeEdit ? '<button class="btn" type="button" data-home-reset>Reset</button> ' : ""}<button class="btn edit" type="button" data-home-edit aria-pressed="${homeEdit}">${homeEdit ? "Done" : "Edit tiles"}</button></span>
      </div>
      ${homeKeys.length || homeEdit ? `<div class="pins">${tiles}${add}</div>` : empty("No tiles yet. Press Edit tiles to add some.")}`;
  }
  const paintHome = () => { saveHome(); $("home-tiles").innerHTML = homeTiles(); };
  document.addEventListener("click", (e) => {
    const t = e.target.closest?.("[data-home-edit], [data-home-reset], [data-home-move], [data-home-remove]");
    if (!t || !raw) return;
    if (t.matches("[data-home-edit]")) homeEdit = !homeEdit;
    else if (t.matches("[data-home-reset]")) homeKeys = HOME_DEFAULT.slice();
    else if (t.matches("[data-home-remove]")) homeKeys.splice(+t.dataset.homeRemove, 1);
    else {
      const i = +t.dataset.homeMove, j = i + +t.dataset.by;
      [homeKeys[i], homeKeys[j]] = [homeKeys[j], homeKeys[i]];
    }
    paintHome();
    const again = document.querySelector(`[data-home-move="${t.dataset.homeMove}"][data-by="${t.dataset.by}"]`) || document.querySelector("[data-home-edit]");
    again?.focus(); // keep the keyboard where it was after the redraw
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!raw || !t.matches?.("[data-home-swap], [data-home-add]") || !ZOOM[t.value]) return;
    if (t.matches("[data-home-swap]")) homeKeys[+t.dataset.homeSwap] = t.value;
    else homeKeys.push(t.value);
    paintHome();
  });

  // ── Live: who is studying right now (admin_live(), polled while the page is open) ──
  let live = null;
  let liveError = "";
  async function loadLive() {
    if (!raw) return;
    if (demo) live = demoLive();
    else {
      const { data, error } = await client.rpc("admin_live");
      // Before analytics.sql is rerun the function doesn't exist yet.
      liveError = error ? (error.code === "PGRST202" ? "Rerun supabase/analytics.sql to switch on the live view." : error.message) : "";
      live = error ? null : data;
    }
    renderLive();
  }
  setInterval(() => { if (!document.hidden) loadLive().catch(() => {}); }, 20000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loadLive().catch(() => {}); });

  function renderLive() {
    const box = $("live");
    if (!box) return;
    if (!live) {
      box.innerHTML = `<div class="live-head"><span class="dot off"></span><b>Live</b><span class="muted">${esc(liveError || "Loading…")}</span></div>`;
      return;
    }
    const now = Date.parse(live.now);
    const since = (iso) => { const s = Math.max(0, Math.round((now - Date.parse(iso)) / 1000)); return s < 60 ? `${s}s ago` : `${Math.round(s / 60)}m ago`; };
    const online = live.online || [];
    const recent = live.recent || [];
    const hourAgo = now - 3600000;
    const lastHour = new Set(recent.filter((r) => Date.parse(r[2]) > hourAgo).map((r) => r[0])).size;
    const day = new Set(recent.map((r) => r[0])).size;
    const secs = recent.reduce((a, r) => a + r[3], 0);
    // Visits started in each of the last 24 hours, oldest first
    const hours = Array.from({ length: 24 }, (_, i) => {
      const end = now - (23 - i) * 3600000;
      const at = new Date(end);
      return { label: i % 4 === 3 ? `${at.getHours()}:00` : "", full: `${at.getHours()}:00`, value: recent.filter((r) => { const t = Date.parse(r[1]); return t > end - 3600000 && t <= end; }).length };
    });
    const nameOf = new Map(raw.users.map((u) => [u[0], u[1]]));
    const actions = (live.actions || []).slice(0, 12);
    box.innerHTML = `
      <div class="live-head"><span class="dot${online.length ? "" : " off"}"></span><b>${online.length ? `${online.length} studying now` : "Nobody studying right now"}</b><span class="muted">updates every 20 seconds · ${new Date(now).toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span></div>
      <div class="grid">
        <div class="card w8"><h3>Online now</h3><p class="desc">Students whose app reported in the last 3 minutes, and where they are. Click one for their profile.</p>
          ${online.length ? `<div class="scroll"><table><thead><tr><th>Student</th><th>Subject</th><th>Screen</th><th>Device</th><th class="n">This visit</th><th class="n">Seen</th></tr></thead><tbody>
            ${online.map((r) => `<tr data-user="${esc(r[0])}" tabindex="0"><td>${esc(r[1])}</td><td>${r[7] ? `<i class="sw" style="background:${subjectColor(r[7])}"></i>${esc(title(r[7]))}` : "—"}</td><td>${esc(r[8] ? screenName(r[8]) : "—")}</td><td>${esc(r[5])}</td><td class="n">${dur(r[4])}</td><td class="n">${since(r[3])}</td></tr>`).join("")}
          </tbody></table></div>` : empty("Nobody right now. The table fills itself as students open the app.")}</div>
        <div class="card w4"><h3>Last 24 hours</h3><p class="desc">Visits by the hour they started.</p>
          <div class="seglist" style="margin-bottom:14px">
            <div><b>${num(lastHour)}</b><span>students this hour</span></div>
            <div><b>${num(day)}</b><span>students today</span></div>
            <div><b>${num(recent.length)}</b><span>visits</span></div>
            <div><b>${dur(secs)}</b><span>studied</span></div>
            <div><b>${num((live.signups || []).length)}</b><span>new accounts</span></div>
          </div>
          ${columns(hours, "visits")}</div>
        ${actions.length ? `<div class="card w12"><h3>Just now</h3><p class="desc">Actions reported in the last hour, with each student's count for the day.</p>
          <ol class="feed">${actions.map((a) => `<li data-user="${esc(a[0])}"><time>${since(a[4])}</time><b>${esc(nameOf.get(a[0]) || "someone")}</b><span>${esc(actionName(a[1]))}${a[2] !== "general" ? ` · ${esc(title(a[2]))}` : ""}</span><em>${num(a[3])} today</em></li>`).join("")}</ol></div>` : ""}
      </div>`;
  }

  function demoLive() {
    const now = Date.now();
    const iso = (ms) => new Date(ms).toISOString();
    const users = raw.users.slice(0, 40);
    const pick = (i, list) => list[i % list.length];
    const SUBJ = ["biology", "maths", "chemistry", "business", "geography", "english"];
    const SCR = ["learn", "test-session", "notes", "paper-viewer", "exam", "crunch"];
    const minute = Math.floor(now / 60000);
    const online = users.slice(0, 3 + (minute % 4)).map((u, i) => [u[0], u[1], iso(now - (5 + i * 7) * 60000), iso(now - ((i * 23) % 150) * 1000), (5 + i * 7) * 60 - 30, pick(i, ["mobile", "desktop", "mobile", "tablet"]), [pick(i, SCR)], pick(i + minute, SUBJ), pick(i * 2 + minute, SCR)]);
    const recent = users.map((u, i) => { const start = now - ((i * 37) % 1440) * 60000; return [u[0], iso(start), iso(start + ((i * 13) % 50 + 3) * 60000), ((i * 13) % 50 + 3) * 60, pick(i, ["mobile", "desktop"])]; });
    const ACTS = ["card-flip", "view", "test-start", "test-finish", "paper-open", "search", "crunch-toggle", "notes-open"];
    const actions = users.slice(0, 14).map((u, i) => [u[0], pick(i, ACTS), pick(i, SUBJ), 3 + ((i * 17) % 60), iso(now - i * 240000)]);
    return { now: iso(now), online, recent, actions, signups: users.slice(0, 2).map((u) => [u[0], u[1], iso(now - 3600000)]) };
  }

  // ── Expanded tiles: the same number, drawn over every day of the range ──
  const ZOOM = {
    actions: { title: "Actions", desc: "Everything students did each day, and how many did something.", lines: [["actions", "Actions"], ["doers", "Students"]] },
    actionsEach: { title: "Actions per student", desc: "Average actions per student who used the app that day.", lines: [["perDoer", "Per student"]] },
    screenOpens: { title: "Screens opened", desc: "Screens opened each day.", lines: [["screenOpens", "Opened"]] },
    errors: { title: "Script errors", desc: "Script errors students hit each day. A spike after a release means something broke.", lines: [["errors", "Errors"]] },
    followers: { title: "Instagram followers", desc: "Followers each day, as recorded at each sync (days with no sync are gaps).", lines: [["followers", "Followers"]], agg: "last" },
    posts: { title: "Instagram posts", desc: "Posts each day.", lines: [["posts", "Posts"]] },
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
    tests: { title: "Tests taken", desc: "Tests finished each day.", lines: [["tests", "Tests"]] },
    testScore: { title: "Average test score", desc: "Average score of the tests finished each day.", lines: [["testScore", "Average score"]], fmt: (v) => (v == null ? "—" : `${Math.round(v)}%`), minTop: 100 },
    treehouse: { title: "Treehouse plays", desc: "Games of the daily Treehouse quiz played each day.", lines: [["treehouse", "Plays"]] },
    feedback: { title: "Feedback sent", desc: "Feedback messages sent each day.", lines: [["feedback", "Messages"]] },
    // Totals with no history of their own: drawn from the server's daily snapshot (analytics_daily).
    ticked: { title: "Flashcards ticked off", desc: "All flashcards students have ticked off, as it stood each day.", snap: true, lines: [["cards", "Cards"]] },
    topicsDone: { title: "Topics passed", desc: "Topics passed in a test at least once, as it stood each day.", snap: true, lines: [["topics", "Topics"]] },
    mastered: { title: "Topics mastered", desc: "Topics at the top level, as it stood each day.", snap: true, lines: [["mastered", "Mastered"]] },
    notes: { title: "Notes chapters opened", desc: "Notes chapters opened, and students who read notes, as it stood each day.", snap: true, lines: [["notes", "Chapters"], ["note_readers", "Students"]] },
    own: { title: "Own flashcards", desc: "Flashcards students have written, and the students writing them, as it stood each day.", snap: true, lines: [["own_cards", "Cards"], ["own_makers", "Students"]] },
    streaks: { title: "On a streak", desc: "Students on a login streak, and the days those streaks add up to.", snap: true, lines: [["streaks", "Students"], ["streak_days", "Streak days"]] },
    crunchers: { title: "Using Crunch", desc: "Students with Crunch switched on, each day.", snap: true, lines: [["crunchers", "Students"]] },
    points: { title: "Leaderboard points", desc: "Points learned across every player, each day.", snap: true, lines: [["points", "Points"]] },
    friendships: { title: "Friendships", desc: "Accepted friendships, as it stood each day.", snap: true, lines: [["friendships", "Friendships"]] },
    requests: { title: "Friend requests waiting", desc: "Requests not yet accepted, each day.", snap: true, lines: [["requests", "Waiting"]] },
    inked: { title: "Papers marked up", desc: "Exam papers with markup, and the students who made it, each day.", snap: true, lines: [["inked", "Papers"], ["inkers", "Students"]] },
    passRate: { title: "Pass rate", desc: "Share of each day's tests scoring 70% or more.", lines: [["passRate", "Passed"]], fmt: pct, minTop: 1 },
    cardAccuracy: { title: "Flashcard accuracy", desc: "Share of flashcard questions answered right, each day.", lines: [["cardAccuracy", "Right"]], fmt: pct, minTop: 1 },
    examRate: { title: "Exam marks", desc: "Share of exam-question marks earned, each day.", lines: [["examRate", "Marks"]], fmt: pct, minTop: 1 },
    timeUsed: { title: "Time used", desc: "Median share of the time allowed that each day's tests took.", lines: [["timeUsed", "Time used"]], fmt: pct, minTop: 1 },
    treeScore: { title: "Treehouse score", desc: "Average Treehouse score each day, out of 600.", lines: [["treeScore", "Average score"]], minTop: 100 },
    arpu: { title: "Per paying student", desc: "Run rate divided by paying students, each day.", lines: [["arpu", "Per student"]], fmt: eur, minTop: 10 },
    weekStreaks: { title: "Week-long streaks", desc: "Students on a streak of 7 days or more, each day.", snap: true, lines: [["week_streaks", "Students"]] },
    avgStreak: { title: "Average streak", desc: "Average length of the streaks running, each day.", snap: true, lines: [["avg_streak", "Days"]], fmt: (v) => (v == null ? "—" : `${v.toFixed(1)}d`) },
    bestStreak: { title: "Longest streak ever", desc: "The best run by any student, as it stood each day.", snap: true, lines: [["best_streak", "Days"]] },
    onboarded: { title: "Answered sign-up questions", desc: "Share of students who had answered them, each day.", snap: true, lines: [["onboarded_rate", "Answered"]], fmt: pct, minTop: 1 },
    confirmed: { title: "Email confirmed", desc: "Share of accounts with a confirmed email, each day.", snap: true, lines: [["confirmed_rate", "Confirmed"]], fmt: pct, minTop: 1 },
    hiders: { title: "Hid a subject", desc: "Students with at least one subject turned off, each day.", snap: true, lines: [["hiders", "Students"]] },
    cutAvg: { title: "Average cut", desc: "Average share cut by Crunch settings that are on, each day.", snap: true, lines: [["cut_avg", "Cut"]], fmt: (v) => (v == null ? "—" : `${Math.round(v)}%`), minTop: 50 },
    englishPicks: { title: "English picks", desc: "Texts and poets chosen across all students, each day.", snap: true, lines: [["english_picks", "Picks"]] },
    quotes: { title: "Quotes", desc: "English quotes added, and learned, each day.", snap: true, lines: [["quotes", "Added"], ["quotes_learned", "Learned"]] },
    publicRate: { title: "On the public board", desc: "Share of leaderboard players shown publicly, each day.", snap: true, lines: [["public_rate", "Public"]], fmt: pct, minTop: 1 },
    dressed: { title: "Dressed bears", desc: "Players whose bear wears an accessory, each day.", snap: true, lines: [["dressed", "Bears"]] },
    pastDue: { title: "Payment problems", desc: "Plans past due, each day.", snap: true, lines: [["past_due", "Past due"]] },
    cancelled: { title: "Cancelled", desc: "Plans ended, as it stood each day.", snap: true, lines: [["cancelled", "Cancelled"]] },
    feedbackOpen: { title: "Waiting for a reply", desc: "Open feedback, each day.", snap: true, lines: [["feedback_open", "Open"]] },
  };
  const dlg = $("zoom");
  let zoomKey = null;
  let zoomCsv = null; // the open chart's numbers, for Download CSV
  const lines0 = (base, m2) => [...base.map((l) => l.name), ...(m2 ? base.map((l) => `${l.name} (${cmpName()})`) : [])];
  function downloadCsv({ name, rows }) {
    const cell = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const blob = new Blob([rows.map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" });
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.csv` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // Snapshot charts only go back to the first day the dashboard (or the daily job) recorded.
  const snapNote = (m) => (m.snapshots.length
    ? `<p class="desc">Recorded daily since ${date(m.snapshots[0].day, { day: "numeric", month: "short", year: "numeric" })}.</p>`
    : `<p class="desc">History starts today: a snapshot is saved each time the dashboard loads.</p>`);

  function openZoom(key) {
    const z = ZOOM[key];
    const tile = $("app").querySelector(`[data-metric="${key}"]:not(.mini):not(.mover)`) || $("app").querySelector(`.mini[data-metric="${key}"]`);
    if (!z || !tile) return;
    zoomKey = key;
    profileId = null;
    const { m, m2, off } = models();
    const fmt = z.fmt || num;
    const base = z.lines.map(([k, name], i) => ({ key: k, name, color: `var(--s${i + 1})` }));
    const pts = compared(z, m, m2, off);
    zoomCsv = { name: z.title, rows: [["day", ...lines0(base, m2)], ...pts.map((p) => [M.localDay(p.day * 86400000 + 43200000), ...base.map((l) => p[l.key]), ...(m2 ? base.map((l) => p[`${l.key}__c`]) : [])])] };
    const lines = m2 ? base.concat(base.map((l) => ({ ...l, key: `${l.key}__c`, name: `${l.name}, ${cmpName()}`, dash: true }))) : base;
    const tipOf = (p) => {
      const now = z.tip ? z.tip(p) : base.map((l) => `${l.name}: ${fmt(p[l.key])}`).join("\n");
      return m2 ? `${now}\n— ${p.cmpDay == null ? "nothing to compare" : `${date(p.cmpDay)}: ${base.map((l) => fmt(p[`${l.key}__c`])).join(" · ")}`}` : now;
    };
    const width = Math.min(1100, innerWidth - 24) - 2 - (innerWidth < 640 ? 28 : 56);
    // The header repeats the tile itself, so the big number always matches the dashboard.
    const value = tile.querySelector(".value, .hero-num")?.innerHTML || "";
    const sub = tile.querySelector(".sub")?.innerHTML || "";
    $("zoom-body").innerHTML = `
      <div class="zoom-head">
        <div><div class="kicker">${m.ranged ? `${date(m.from)} – ${date(m.today)}` : `Since ${date(m.from, { day: "numeric", month: "short", year: "numeric" })}`}</div><h2 id="zoom-title">${z.title}</h2></div>
        <span><button class="btn" type="button" data-csv>Download CSV</button> <button class="btn" type="button" data-close>Close</button></span>
      </div>
      <div class="controls">${controls()}</div>
      <div class="zoom-num">${value}</div>
      <p class="sub">${sub}</p>
      <p class="desc">${z.desc}</p>
      ${z.snap ? snapNote(m) : ""}
      ${summaryRows(z, pts, base, fmt, m, m2)}
      ${lineChart(pts, lines, { w: width, h: innerWidth < 640 ? 260 : 380, fmt, minTop: z.minTop ?? 4, week: z.week, tip: tipOf })}`;
    if (!dlg.open) dlg.showModal();
  }
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg || e.target.closest("[data-close]")) return dlg.close();
    if (e.target.closest("[data-csv]") && zoomCsv) return downloadCsv(zoomCsv);
    if (e.target.closest("[data-all]")) { profileAll = true; return openProfile(profileId); }
  });
  $("app").addEventListener("click", (e) => {
    const user = e.target.closest("[data-user]");
    if (user && raw.users.some((u) => u[0] === user.dataset.user)) return openProfile(user.dataset.user);
    const el = e.target.closest("[data-metric]");
    if (el) openZoom(el.dataset.metric);
  });
  $("app").addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const user = e.target.closest?.("tr[data-user]");
    const el = e.target.closest?.('[data-metric][role="button"]');
    if (user) { e.preventDefault(); openProfile(user.dataset.user); } else if (el) { e.preventDefault(); openZoom(el.dataset.metric); }
  });
  $("app").addEventListener("submit", (e) => {
    if (e.target.id !== "find") return;
    e.preventDefault();
    const q = $("find-name").value.trim().toLowerCase();
    const hit = raw.users.find((u) => String(u[1]).toLowerCase() === q) || raw.users.find((u) => String(u[1]).toLowerCase().startsWith(q));
    $("find-err").textContent = hit ? "" : q ? `No student called “${$("find-name").value.trim()}”.` : "";
    if (hit && q) openProfile(hit[0]);
  });

  // ── Periods: any range, compared with any other ──
  let cache = { key: null };
  function period() {
    if (range !== "custom") return { days: Number(range), end: Date.now() };
    const a = M.dayNum(custom.from), b = M.dayNum(custom.to);
    const lo = Math.min(a, b), hi = Math.max(a, b);
    const [y, mo, d] = M.dayLabel(hi).split("-").map(Number);
    return { days: hi - lo + 1, end: Math.min(Date.now(), new Date(y, mo - 1, d, 23, 59).getTime()) };
  }
  // How many days back the comparison period ends, or null for none.
  function offsetFor(p) {
    if (!p.days || cmp === "none") return null;
    if (cmp === "prev") return p.days;
    if (cmp === "year") return 364; // 52 weeks, so weekdays line up
    const endDay = M.dayNum(localDayOf(p.end));
    const off = endDay - (M.dayNum(cmpFrom) + p.days - 1);
    return off > 0 ? off : null;
  }
  function models() {
    const key = JSON.stringify([rawVersion, range, custom, cmp, cmpFrom, localDayOf(Date.now())]);
    if (cache.key !== key) {
      const p = period();
      const off = offsetFor(p);
      cache = { key, off, m: M.compute(raw, p.days, p.end), m2: off ? M.compute(raw, p.days, p.end - off * DAY_MS) : null };
    }
    return cache;
  }
  const periodLabel = (m) => (m.ranged ? `${date(m.from)} – ${date(m.today, { day: "numeric", month: "short", year: "numeric" })}` : `Since ${date(m.from, { day: "numeric", month: "short", year: "numeric" })}`);
  const cmpName = () => ({ prev: "previous period", year: "a year before", custom: "compared period" })[cmp] || "";
  const CMPS = [["none", "Nothing"], ["prev", "Previous period"], ["year", "Same time last year"], ["custom", "A period starting…"]];
  function controls() {
    return `<div class="seg" role="group" aria-label="Date range">${RANGES.concat([["custom", "Custom"]]).map(([v, l]) => `<button type="button" data-range="${v}" aria-pressed="${v === range}">${l}</button>`).join("")}</div>
      ${range === "custom" ? `<span class="dates"><input type="date" data-custom="from" value="${custom.from}" aria-label="From"> – <input type="date" data-custom="to" value="${custom.to}" aria-label="To"></span>` : ""}
      <label class="cmp">Compare with <select data-cmp ${range === "0" ? "disabled" : ""}>${CMPS.map(([v, l]) => `<option value="${v}"${v === cmp ? " selected" : ""}>${l}</option>`).join("")}</select></label>
      ${cmp === "custom" && range !== "0" ? `<input type="date" data-cmp-from value="${cmpFrom}" aria-label="Compared period starts">` : ""}
      <label class="cmp"><input type="checkbox" data-posts ${showPosts ? "checked" : ""}> Instagram posts on charts</label>`;
  }
  function rerender() {
    render();
    if (dlg.open) (profileId ? openProfile(profileId) : openZoom(zoomKey));
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-range]");
    if (!b || !raw) return;
    range = b.dataset.range;
    localStorage.setItem("bb-stats-range", range);
    rerender();
  });
  document.addEventListener("change", (e) => {
    const el = e.target;
    if (!raw) return;
    if (el.dataset.custom && el.value) { custom = { ...custom, [el.dataset.custom]: el.value }; localStorage.setItem("bb-stats-custom", JSON.stringify(custom)); }
    else if (el.matches("[data-cmp]")) { cmp = el.value; localStorage.setItem("bb-stats-compare", cmp); }
    else if (el.matches("[data-cmp-from]") && el.value) { cmpFrom = el.value; localStorage.setItem("bb-stats-compare-from", cmpFrom); }
    else if (el.matches("[data-posts]")) { showPosts = el.checked; localStorage.setItem("bb-stats-posts", showPosts ? "on" : "off"); }
    else return;
    rerender();
  });

  // A tile's daily points, with the compared period's values alongside as "<key>__c".
  const seriesOf = (z, m) => (z.snap ? m.snapSeries : z.pts ? z.pts(m) : m.history);
  function compared(z, m, m2, off) {
    const pts = seriesOf(z, m);
    if (!m2) return pts;
    const pts2 = seriesOf(z, m2);
    const byDay = new Map(pts2.map((p) => [p.day, p]));
    return pts.map((p, i) => {
      const q = byDay.get(p.day - off) || (z.week ? pts2[pts2.length - (pts.length - i)] : null);
      const o = { ...p, cmpDay: q ? q.day : null };
      z.lines.forEach(([k]) => { o[`${k}__c`] = q ? q[k] ?? null : null; });
      return o;
    });
  }
  // Running totals and levels are read at the end of the period; rates are averaged; counts add up.
  const LAST = new Set(["users", "mrr", "paying", "wau", "mau", "arpu"]);
  const MEAN = new Set(["dau", "doers", "stickiness", "perUserDay", "visitMedian", "visitMean", "screens", "testScore", "perDoer", "rate", "treeScore"]);
  const aggOf = (z, key) => z.agg || (z.snap || LAST.has(key) ? "last" : MEAN.has(key) || (z.fmt && z.fmt !== num && z.fmt !== dur) ? "mean" : "sum");
  function aggregate(pts, key, how) {
    const v = pts.map((p) => p[key]).filter((x) => x != null);
    if (!v.length) return null;
    return how === "last" ? v[v.length - 1] : how === "mean" ? v.reduce((a, b) => a + b, 0) / v.length : v.reduce((a, b) => a + b, 0);
  }
  const AGG_WORD = { sum: "in total", mean: "on average", last: "at the end" };
  function summaryRows(z, pts, base, fmt, m, m2) {
    if (!m2) return "";
    return `<div class="cmpsum">${base.map((l) => {
      const how = aggOf(z, l.key);
      const now = aggregate(pts, l.key, how), then = aggregate(pts, `${l.key}__c`, how);
      return `<div><span class="muted">${esc(l.name)} ${AGG_WORD[how]}</span><b>${now == null ? "—" : fmt(now)}</b>${now != null && then != null ? delta(now, then) : ""}<span class="muted">vs ${then == null ? "—" : fmt(then)} ${periodLabel(m2)}</span></div>`;
    }).join("")}</div>`;
  }

  // ── Instagram ──
  const change = (a, b, fmt = num) => {
    if (a == null || b == null) return "—";
    const d = a - b;
    return `<span class="${d > 0 ? "up" : d < 0 ? "down" : ""}">${fmt(b)} → ${fmt(a)}</span>`;
  };
  function instagram(m) {
    const I = m.instagram;
    const status = `<p class="lede" id="ig-status">${igStatusHtml()}</p>`;
    if (!I.posts.length && !I.followers.length) {
      return `${status}<div class="card">${empty("No Instagram data yet. Once the instagram-sync function is set up (see supabase/functions/instagram-sync), new posts appear here and on every chart by themselves.")}</div>`;
    }
    const rows = I.posts.slice(0, 40).map((p) => {
      const cap = esc(p.caption.length > 90 ? `${p.caption.slice(0, 90)}…` : p.caption) || "<i>no caption</i>";
      const a = p.after, b = p.before;
      return `<tr>
        <td><b>${date(p.day, { weekday: "short", day: "numeric", month: "short" })}</b><br><small>${clockTime(p.at)} · ${esc(p.kind)}</small></td>
        <td class="cap">${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${cap}</a>` : cap}${p.overlap ? '<br><small class="warn">another post within a week</small>' : ""}</td>
        <td class="n">${num(p.likes)}<br><small>${num(p.comments)} comments</small></td>
        <td class="n">${num(p.views)}<br><small>${p.reach == null ? "" : `${num(p.reach)} reached`}</small></td>
        <td class="n">${p.day1 ? change(p.day1.signups, p.day1Before.signups) : "<small>under 24h</small>"}<br><small>${p.day1 ? `visits ${change(p.day1.visits, p.day1Before.visits)}` : ""}</small></td>
        <td class="n">${a ? change(a.signups, b.signups) : "<small>week not over</small>"}</td>
        <td class="n">${a ? change(a.actives, b.actives, (v) => v.toFixed(1)) : ""}</td>
        <td class="n">${a ? change(a.secs, b.secs, dur) : ""}</td>
        <td class="n">${a ? change(a.visits, b.visits) : ""}</td>
      </tr>`;
    }).join("");
    return `${status}
      <div class="kpis" style="margin-bottom:16px">
        ${kpi("Followers", num(I.followersNow), null, I.followersBefore == null ? "recorded at each sync" : `${I.followersNow - I.followersBefore >= 0 ? "+" : ""}${num(I.followersNow - I.followersBefore)} this period`, "followers")}
        ${kpi("Posts", num(I.inPeriod), null, `${num(I.posts.length)} all time`, "posts")}
        ${kpi("Likes per post", I.avgLikes == null ? "—" : num(I.avgLikes), null, I.avgComments == null ? "this period" : `${num(I.avgComments)} comments`)}
        ${kpi("Views per post", I.avgViews == null ? "—" : num(I.avgViews), null, I.avgReach == null ? "needs the insights permission" : `${num(I.avgReach)} reached`)}
      </div>
      <div class="card w12"><h3>Each post, and what happened around it</h3>
        <p class="desc">First 24 hours: sign-ups and visits after the post, against the same 24 hours a week earlier. Week: the 7 days from the post against the 7 days before. Other things happen too, so read these as what came around a post, not what it caused.</p>
        <div class="scroll"><table class="posts"><thead><tr><th>Posted</th><th>Post</th><th class="n">Likes</th><th class="n">Views</th><th class="n">First 24h sign-ups</th><th class="n">Week sign-ups</th><th class="n">Daily actives</th><th class="n">Study time</th><th class="n">Visits</th></tr></thead><tbody>${rows}</tbody></table></div>
      </div>`;
  }

  // ── One student's profile ──
  let profileId = null;
  let profileAll = false;
  const KIND = { join: "Joined", onboard: "Set up", visit: "Visit", test: "Test", game: "Game", friend: "Friends", feedback: "Feedback", paper: "Paper", plan: "Plan", signin: "Sign-in" };
  const ago = (d, today) => (d == null ? "never" : today - d === 0 ? "today" : today - d === 1 ? "yesterday" : `${today - d} days ago`);
  const clock = (ms) => new Date(ms).toLocaleString("en-IE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const dayOf = (ms) => M.dayNum(M.localDay(ms));

  function openProfile(id) {
    const p = M.profile(raw, id);
    if (!p) return;
    if (profileId !== id) profileAll = false;
    profileId = id;
    const t = p.totals;
    const width = Math.min(1100, innerWidth - 24) - 2 - (innerWidth < 640 ? 28 : 56);
    const facts = [
      `Joined ${date(p.join, { day: "numeric", month: "short", year: "numeric" })} (${ago(p.join, p.today)})`,
      p.provider && `signs in with ${p.provider === "email" ? "email" : title(p.provider)}`,
      p.confirmed === false && "email not confirmed",
      p.about?.year && YEARS[p.about.year],
      p.about?.theme && `${THEMES[p.about.theme] || title(p.about.theme)} theme`,
      `last signed in ${p.lastSignIn ? clock(p.lastSignIn) : "never"}`,
    ].filter(Boolean).join(" · ");
    const planPill = p.plan ? `<span class="pill${p.plan.status === "active" ? "" : " soft"}">${esc(`${p.plan.product} · ${p.plan.status}`)}</span>` : "";
    const chosen = p.about ? p.about.subjects.map((k) => `${title(k)}${p.about.ordinary.includes(k) ? " (Ordinary)" : ""}`).join(", ") : "";
    const shown = profileAll ? p.timeline : p.timeline.slice(0, 80);
    let lastDay = null;
    const timeline = shown.map((e) => {
      const d = dayOf(e.at);
      const headRow = d !== lastDay ? `<li class="tl-day">${date(d, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</li>` : "";
      lastDay = d;
      const extra = e.screens?.length ? `<small>${e.screens.map(screenName).map(esc).join(" → ")}</small>` : e.file ? `<small>${esc(paperName(e.file))}</small>` : "";
      return `${headRow}<li class="tl tl-${e.kind}"><time>${e.dayOnly ? "" : new Date(e.at).toLocaleTimeString("en-IE", { hour: "2-digit", minute: "2-digit" })}</time><b>${KIND[e.kind] || e.kind}</b><span>${esc(e.text)}${extra}</span></li>`;
    }).join("");
    $("zoom-body").innerHTML = `
      <div class="zoom-head">
        <div><div class="kicker">Student profile</div><h2 id="zoom-title">${esc(p.name)}${planPill}</h2></div>
        <button class="btn" type="button" data-close>Close</button>
      </div>
      <p class="sub">${esc(facts)}</p>
      <div class="kpis" style="margin-top:16px">
        ${kpi("Study time", dur(t.secs), null, `${dur(t.perDay)} a study day`)}
        ${kpi("Days studied", num(t.days), null, `last ${ago(t.lastActive, p.today)}`)}
        ${kpi("Visits", num(t.visits), null, p.devices.map((d) => `${num(d.value)} ${d.key}`).join(" · ") || "none recorded")}
        ${kpi("Course learned", pct(t.course), null, `${num(t.ticked)} cards ticked off`)}
        ${kpi("Topics", num(t.topicsDone), null, `passed · ${num(t.mastered)} mastered`)}
        ${kpi("Tests", num(t.tests), null, t.avgScore == null ? "no scores yet" : `avg ${Math.round(t.avgScore)}% · ${pct(t.passRate)} passed`)}
        ${kpi("Flashcard accuracy", pct(t.cardAccuracy), null, "in tests")}
        ${kpi("Streak", `${num(t.streak)}d`, null, `best ${num(t.bestStreak)} days`)}
        ${kpi("Notes", num(t.notes), null, "chapters opened")}
        ${kpi("Own flashcards", num(t.own), null, "written by them")}
        ${kpi("Treehouse", num(t.plays), null, t.bestScore == null ? "games played" : `games · best ${num(t.bestScore)}`)}
        ${kpi("Points", t.points == null ? "—" : num(t.points), null, t.public == null ? "not on the board" : t.public ? "on the public board" : "kept private")}
        ${kpi("Friends", num(t.friends), null, `${num(t.pendingFriends)} requests waiting`)}
        ${kpi("Feedback", num(t.feedback), null, "messages sent")}
        ${kpi("Papers", num(t.papers), null, "exam papers marked up")}
      </div>
      <div class="grid" style="margin-top:16px">
        <div class="card w12"><h3>Study time each day</h3><p class="desc">Minutes of active study, ${p.daily.length < 90 ? "since they joined" : "last 90 days"}.</p>
          ${lineChart(p.daily, [{ key: "mins", name: "Minutes", color: "var(--s1)" }], { w: width - 42, h: 200, fmt: (v) => `${Math.round(v)}m`, minTop: 10, tip: (q) => `${Math.round(q.mins)} min`, marks: false })}</div>
        ${card("w6", "Subjects", "Study time, and how much of each course they've learned.", hbars(p.subjects.map((r) => ({ label: title(r.key), value: r.secs, text: dur(r.secs), note: [r.course != null && `${pct(r.course)} learned`, r.tests && `${r.tests} tests${r.avg != null ? ` avg ${Math.round(r.avg)}%` : ""}`].filter(Boolean).join(" · "), color: subjectColor(r.key) }))))}
        ${card("w6", "Screens", "Where their time goes.", hbars(p.screens.map((r) => ({ label: screenName(r.key), value: r.secs, text: dur(r.secs), color: "var(--s3)" }))))}
        ${card("w6", "Time of day", "When their visits start.", columns(p.hours.map((v, h) => ({ label: h % 3 ? "" : `${h}`, full: `${h}:00`, value: v })), "visits"))}
        ${p.scores.filter((x) => x.pct != null).length > 1
          ? `<div class="card w6"><h3>Test scores</h3><p class="desc">Each test in order (their last 30 are kept).</p>${lineChart(p.scores.filter((x) => x.pct != null).map((x, i) => ({ ...x, i })), [{ key: "pct", name: "Score", color: "var(--s2)" }], { w: innerWidth < 900 ? width - 42 : width / 2 - 50, h: 200, fmt: (v) => `${Math.round(v)}%`, minTop: 100, tip: (q) => `${date(q.day)}: ${Math.round(q.pct)}%` })}</div>`
          : card("w6", "Test scores", "Each test in order.", empty("Fewer than two scored tests."))}
        ${p.events.length ? card("w6", "Actions", "Things they've done, counted by the site.", hbars(p.events.map((r) => ({ label: actionName(r.key), value: r.value, text: num(r.value), color: "var(--s4)" })))) : ""}
        ${p.about ? card(p.events.length ? "w6" : "w12", "Set-up", "What they told the app.", `<dl class="facts">
          <dt>Subjects</dt><dd>${esc(chosen) || "—"}</dd>
          <dt>Hidden</dt><dd>${esc(p.about.hidden.map(title).join(", ")) || "none"}</dd>
          <dt>Crunch</dt><dd>${esc(p.about.crunch.map((c) => `${title(c.key)}${c.cut != null ? ` (cut ${Math.round(c.cut)}%)` : ""}`).join(", ")) || "off"}</dd>
          <dt>English</dt><dd>${p.about.english ? `${num(p.about.english[0])} texts and poets · ${num(p.about.english[1])} quotes, ${num(p.about.english[2])} learned` : "—"}</dd>
          <dt>Bear</dt><dd>${esc(t.gear.join(", ")) || "no accessories"}</dd></dl>`) : ""}
        <div class="card w12"><h3>Timeline</h3><p class="desc">${num(p.timeline.length)} things, newest first. Visits, tests, games, friends, feedback, papers and plans.</p>
          <ol class="timeline">${timeline}</ol>
          ${!profileAll && p.timeline.length > shown.length ? `<button class="btn" type="button" data-all>Show all ${num(p.timeline.length)}</button>` : ""}</div>
      </div>`;
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  }

  // ── Lessons: Bear lesson runs, from admin_lesson_stats() (supabase/lesson-runs.sql) ──
  // Loaded after admin_analytics() and on its own, so a missing or failing function leaves the rest alone.
  // No demo data: every figure here is measured, with its n.
  const LV = window.LessonStats; // may be missing if lessons-view.js failed to load; only this chapter should notice
  const LOW = LV ? LV.LOW : 5;
  const lessons = { data: null, error: "", missing: false, loading: false, lesson: null, version: "latest", admin: false, sim: false, allRuns: false, req: 0 };
  // Titles and the registry's minutes live on the main site, not in this deploy; without them, raw ids.
  // That script runs with this page's admin session, so it is added only after an admin signs in,
  // and only as long as the main site's deploy is trusted as much as this one.
  let lessonReg = null, regAdded = false;
  function loadRegistry() {
    if (regAdded) return;
    regAdded = true;
    const s = document.createElement("script");
    s.src = "https://barebones.ie/lessons/index.js";
    s.onload = () => { lessonReg = window.BarebonesLessons || null; paintLessons(); };
    s.onerror = () => {}; // lessons aren't live yet: keep the raw ids
    document.head.appendChild(s);
  }

  async function loadLessons() {
    if (demo || !client || !LV) return paintLessons();
    loadRegistry();
    const req = ++lessons.req; // a slow answer must not overwrite a newer switch
    lessons.loading = true;
    lessons.error = "";
    lessons.missing = false;
    paintLessons();
    let data = null, error = null;
    try { ({ data, error } = await client.rpc("admin_lesson_stats", { p_lesson: null, include_admin: lessons.admin, include_sim: lessons.sim })); }
    catch (e) { error = e; }
    if (req !== lessons.req) return;
    lessons.loading = false;
    lessons.missing = Boolean(error && LV.isMissingFunction(error));
    lessons.error = error ? String(error.message || error) : "";
    lessons.data = error ? null : data;
    paintLessons();
  }

  // Formatting for this chapter: counts in full (no 12K), seconds and minutes as lessons.html showed them.
  const lnum = (v) => (LV.isNum(v) ? Math.round(v).toLocaleString("en-IE") : "—");
  const lsecs = (s) => {
    if (!LV.isNum(s)) return "—";
    if (s < 60) return `${Math.round(s)}s`;
    const m = Math.floor(s / 60), r = Math.round(s - m * 60);
    return r === 60 ? `${m + 1}m 00s` : `${m}m ${String(r).padStart(2, "0")}s`;
  };
  const lmins = (m) => (LV.isNum(m) ? (m < 10 ? m.toFixed(1) : Math.round(m).toString()) : "—");
  const share = (k, n) => (n ? `${Math.round((100 * k) / n)}%` : "—");
  const plural = (n, one, many = `${one}s`) => (n === 1 ? one : many);
  const nTag = (n, what = "") => {
    const t = `n=${lnum(n || 0)}${what ? ` ${what}` : ""}`;
    return (n || 0) < LOW ? `<span class="few">${t}, too few to trust</span>` : `<span class="ln">${t}</span>`;
  };
  const when = (iso) => (iso ? new Date(iso).toLocaleString("en-IE", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "—");
  const lname = (id) => LV.lessonName(lessonReg, id);
  const stepName = (s) => `${esc(s.step_id)}${s.part != null && s.part !== "" ? ` <span class="ln">part ${esc(s.part)}</span>` : ""}`;

  function paintLessons() {
    const box = $("lessons-box");
    if (!box) return;
    try { box.innerHTML = lessonsHtml(); }
    catch (e) { box.innerHTML = `<div class="note"><b>Couldn't show the lesson stats.</b> ${esc(String(e && e.message || e))}</div>`; }
  }

  function lessonsHtml() {
    if (demo) return `<div class="note"><b>Lessons have no demo data.</b> Every lesson figure is measured from real runs, so this section fills in only when you sign in.</div>`;
    if (!LV) return `<div class="note"><b>The lesson stats script didn't load.</b> Press Refresh, or reload the page.</div>`;
    if (lessons.missing) return `<div class="note"><b>The lesson stats aren't switched on yet.</b> Run supabase/lesson-runs.sql in the Supabase SQL editor, then press Refresh.</div>`;
    if (lessons.error) return `<div class="note"><b>Couldn't load the lesson stats.</b> ${esc(/only admins/i.test(lessons.error) ? "This account isn't an admin." : /failed to fetch|network/i.test(lessons.error) ? "Couldn't reach Supabase (offline?)." : lessons.error)}</div>`;
    const d = lessons.data;
    if (!d) return empty(lessons.loading ? "Loading lesson runs…" : "Lesson runs load after the rest of the page.");

    const busy = `<p class="footnote">${lessons.loading ? "Updating… · " : ""}As of ${when(d.generated_at)}. Lesson figures cover every run so far: the date range at the top doesn't change them.</p>`;
    const ids = LV.lessonIds(d, lessonReg);
    const toggles = `<div class="field">Also count
        <div class="seg" role="group" aria-label="Also count">
          <button type="button" data-lesson-tog="admin" aria-pressed="${lessons.admin}">Admin runs</button>
          <button type="button" data-lesson-tog="sim" aria-pressed="${lessons.sim}">Simulator runs</button>
        </div></div>`;
    if (!ids.length) {
      return `${busy}<div class="lpicker">${toggles}</div><div class="note"><b>No lesson runs on the server yet.</b> Runs arrive as students (or you) play a Bear lesson while signed in. Test runs (localStorage <code>bb_lesson_tracker_test</code> = 1) are never counted.</div>`;
    }
    if (!ids.includes(lessons.lesson)) lessons.lesson = ids[0];
    const lesson = lessons.lesson;
    const { versions, ver, L, hid, steps, runs } = LV.select(d, lesson, lessons.version);
    const current = LV.fileVersion(lessonReg, lesson);

    const picker = `<div class="lpicker">
        <label class="field">Lesson
          <select id="pick-lesson">${ids.map((id) => `<option value="${esc(id)}"${id === lesson ? " selected" : ""}>${esc(lname(id))}</option>`).join("")}</select>
        </label>
        <label class="field">Version
          <select id="pick-version">
            ${versions.map((v, i) => `<option value="${esc(v)}"${v === ver ? " selected" : ""}>v${esc(v)}${i === 0 ? " (latest seen)" : ""}${current && v === current ? " · live now" : ""}</option>`).join("")}
            <option value="all"${ver == null ? " selected" : ""}>All versions pooled</option>
          </select>
        </label>
        ${toggles}
      </div>`;

    const excludedHere = runs.filter((r) => r.excluded).length;
    const noStudents = !lessons.admin && !lessons.sim && !hid.students;
    const offer = !L && excludedHere && excludedHere === runs.length
      ? `<div class="note"><b>Every run of this lesson that these switches show is excluded</b> (${lnum(excludedHere)}). Put one back under Runs to count it again.</div>`
      : noStudents && (hid.admin || hid.sim)
      ? `<div class="note"><b>No student runs of this lesson yet.</b> There ${hid.admin === 1 ? "is" : "are"} ${lnum(hid.admin)} admin ${plural(hid.admin, "run")} and ${lnum(hid.sim)} simulator ${plural(hid.sim, "run")} (some may be both). They don't show how students do, but they do show the tracker working.<br><button type="button" class="btn" data-lesson-show-mine>Show admin and simulator runs</button></div>`
      : noStudents ? `<div class="note"><b>No student runs of this lesson yet.</b></div>` : "";
    const verNote = ver == null && versions.length > 1
      ? `<div class="note"><b>Versions pooled.</b> Steps can change between versions, so a step's numbers may mix old and new wording. Pick one version to compare like with like.</div>` : "";

    return `${busy}
      ${card("lcard", "All lessons", `Each lesson's latest version seen. Measured minutes are full lessons only (refreshers left out), each student's first run, finished with every step visit stored. The registry's minutes (lessons/index.js) are the current estimate, not a measurement. Measured figures show only from ${LOW} timed runs.`, overviewHtml(d, ids))}
      <div class="lpick">
        <h3 class="lhead">${esc(lname(lesson))}</h3>
        <p class="lede">${esc(lesson)}${current ? ` · the lesson file is on v${esc(current)} now` : ""}. Times are <b>active</b> time: tab visible, and a gap with no tap or key press counts for at most 5 minutes (the rest of a longer gap is left out, so a long copybook stretch is undercounted; wall time is shown beside it). Rates are from each student's <b>first run</b> of the lesson, and minutes from their <b>first finished run</b>, so a replay doesn't count twice; replays are counted on their own. A new <code>?v=</code> on the lesson file starts that version's figures afresh (pick “All versions pooled” to see them together). Test runs, and runs or accounts you excluded, are never counted.</p>
        ${picker}${offer}${verNote}
        ${L ? summaryHtml(L) : noStudents ? "" : empty("No runs match these switches.")}
      </div>
      ${L ? looksHtml(steps) : ""}
      ${L ? card("lcard", "Step by step", `First attempts of first runs (a step's redo round is counted separately). Refreshers never count here: a refresher teaches only what a student missed, so it would skew a step's figures. A step still on screen in a run in progress is in "reached" but in no time; the last step of an abandoned run (the tab closed on it) counts under "left unanswered" when it had no answer, with its time up to the last copy the browser sent. For question boxes the figures are for the whole step: the tracker doesn't know which box lost the marks (Bear marks by mark point, not by box).`, stepTableHtml(steps)) : ""}
      ${card("lcard", "Runs", "Most recent first. Exclude a run to leave it out of every number above (a run you know was broken or not a real attempt), or exclude its account to leave out all of that account's runs, now and later (one account flooding the stats). Both stay listed so you can put them back. “Student” is a short code for the account, not its name.", runTableHtml(runs))}`;
  }

  // One row per lesson: its latest version's measured minutes beside the registry's estimate.
  function overviewHtml(d, ids) {
    const rows = LV.overview(d, ids, lessonReg).map(({ id, L, est, enough, refreshEnough }) => `<tr>
        <td><button type="button" class="btn small" data-lesson-open="${esc(id)}">${esc(lname(id))}</button>${lname(id) !== id ? ` <span class="ln">${esc(id)}</span>` : ""}</td>
        <td>${L ? `v${esc(L.lesson_v)}` : "—"}</td>
        <td class="n">${est.state === "loaded" ? `${lnum(est.minutes)} <span class="ln">current estimate</span>` : `— <span class="ln">${est.state === "missing" ? "not in the registry" : "registry not loaded"}</span>`}</td>
        <td class="n">${enough ? `${lmins(L.median_min)} <span class="ln">middle half ${lmins(L.p25_min)}–${lmins(L.p75_min)}</span>` : "—"}</td>
        <td class="n">${enough ? lmins(L.mean_min) : "—"}</td>
        <td class="n">${enough ? lmins(L.median_wall_min) : "—"}</td>
        <td class="n">${L ? `${nTag(L.n_timed, "timed")}<span class="ln">${lnum(L.n_users)} ${plural(L.n_users, "student")} · ${lnum(L.first_runs)} first ${plural(L.first_runs, "run")}</span>` : "—"}</td>
        <td class="n">${L ? `${refreshEnough ? lmins(L.refresh_median_min) : "—"} <span class="ln">n=${lnum(L.refresh_n_timed)}</span>` : "—"}</td>
      </tr>`).join("");
    return `<div class="scroll"><table class="wide">
      <thead><tr><th>Lesson</th><th>Latest version</th><th class="n">Registry minutes</th><th class="n">Measured median<br>active min</th><th class="n">Mean<br>active min</th><th class="n">Median<br>wall min</th><th class="n">Timed full runs</th><th class="n">Refresher<br>median min</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
      <p class="footnote">Active minutes count an idle gap for at most 5 minutes, so they are a floor; wall minutes are the whole time on the lesson's screens, tab hidden included. Which of the two should set the registry's minutes is a decision, not something this page settles.</p>`;
  }

  function summaryHtml(L) {
    const split = LV.isNum(L.mean_read_min)
      ? `: <i class="sw" style="background:var(--s1)"></i><b>${lmins(L.mean_read_min)}</b> reading (teaching) · <i class="sw" style="background:var(--s2)"></i><b>${lmins(L.mean_answer_min)}</b> on questions · <i class="sw" style="background:var(--s3)"></i><b>${lmins(L.mean_feedback_min)}</b> on Bear's feedback (marking wait included)` : "";
    const parts = [L.mean_read_min, L.mean_answer_min, L.mean_feedback_min];
    const whole = parts.every(LV.isNum) ? parts.reduce((a, b) => a + b, 0) : 0;
    const bar = whole > 0
      ? `<div class="bar3" role="img" aria-label="Reading ${lmins(parts[0])}, questions ${lmins(parts[1])}, feedback ${lmins(parts[2])} minutes"><i style="width:${(100 * parts[0]) / whole}%;background:var(--s1)"></i><i style="width:${(100 * parts[1]) / whole}%;background:var(--s2)"></i><i style="width:${(100 * parts[2]) / whole}%;background:var(--s3)"></i></div>` : "";
    return `<div class="kpis">
        ${kpi("Students", lnum(L.first_runs), null, `first runs: ${lnum(L.finished)} finished · ${lnum(L.stopped)} stopped · ${lnum(L.abandoned)} abandoned · ${lnum(L.in_progress)} in progress<br>${lnum(L.replay_runs)} ${plural(L.replay_runs, "replay")} counted apart · ${lnum(L.runs)} ${plural(L.runs, "run")} in all<br>${nTag(L.first_runs, "first runs")}`)}
        ${kpi("Finished", LV.isNum(L.finish_rate) ? `${Math.round(L.finish_rate * 100)}%` : "—", null, `of first runs that have ended (in-progress ones left out)${L.n_no_steps ? `; ${lnum(L.n_no_steps)} ended with no step stored` : ""}<br>${nTag(L.n_ended, "ended runs")}`)}
        ${kpi("Median minutes", lmins(L.median_min), null, `active, full lessons (refreshers left out)${LV.isNum(L.p25_min) ? `; middle half ${lmins(L.p25_min)}–${lmins(L.p75_min)}` : ""}<br>${nTag(L.n_timed, "timed runs")}`)}
        ${kpi("Mean minutes", lmins(L.mean_min), null, `active, full runs${split}${bar}${nTag(L.n_timed, "timed runs")}`)}
        ${kpi("Median wall minutes", lmins(L.median_wall_min), null, `whole time on the lesson's screens, same runs (mean ${lmins(L.mean_wall_min)})<br>${nTag(L.n_timed, "timed runs")}`)}
        ${kpi("Refresher", lmins(L.refresh_median_min), null, `median active min of each student's first finished refresher (mean ${lmins(L.refresh_mean_min)}); ${lnum(L.refresh_runs)} ${plural(L.refresh_runs, "refresher")} by ${lnum(L.refresh_users)} ${plural(L.refresh_users, "student")}, ${lnum(L.refresh_finished)} finished<br>${nTag(L.refresh_n_timed, "timed refreshers")}`)}
      </div>
      <p class="footnote">Timed = each student's first finished run with every step visit stored and active time no longer than the run itself (a student who stopped once and finished later is timed on the finished run). A full lesson taken after a refresher counts as a replay (they've seen the questions). Reading = “next” steps plus a question step's paragraphs before “Your turn” comes up; questions = from “Your turn” to submitting (an unanswered question's time after it came up); feedback = after submitting, which teaches too. ${lnum(L.n_incomplete)} finished first ${plural(L.n_incomplete, "run")} not timed for that reason. Later timed runs by the same students: median ${lmins(L.replay_median_min)} active min (${nTag(L.replay_n_timed, "timed replays")}). An open run counts as in progress until its last activity is an hour old, then as abandoned. Runs: ${when(L.first_run)} to ${when(L.last_run)}.</p>`;
  }

  // One "Needs a look" reason, written out with its numbers.
  function whyHtml(w) {
    if (w.rule === "right") return `First-try right: <b>${share(w.right, w.scored)}</b> (${lnum(w.right)} of ${lnum(w.scored)} scored; ${lnum(w.partly)} partly) ${nTag(w.n, "scored")}`;
    if (w.rule === "asks") return `Questions to Bear: <b>${((w.asks / w.reached) * 5).toFixed(1)} per 5 visits</b> (${lnum(w.asks)} ${plural(w.asks, "ask")}, ${lnum(w.reached)} ${plural(w.reached, "visit")}) ${nTag(w.n, "visits")}`;
    if (w.rule === "slow") return `${w.basis === "screen" ? "Median time on screen" : w.basis === "question" ? "Median time on the question (after reading)" : "Median time to answer"}: <b>${lsecs(w.time)}</b>, over twice the ${lsecs(w.kindMedian)} median of this lesson's ${esc(w.kind)} steps ${nTag(w.n, "timed")}`;
    if (w.rule === "stopped") return `Students who reached it and stopped here: <b>${share(w.left, w.reached)}</b> (${lnum(w.left)} of ${lnum(w.reached)} stopped or abandoned on their first try at it) ${nTag(w.n, "reached")}`;
    return `Left without an answer: <b>${share(w.unanswered, w.reached)}</b> (${lnum(w.unanswered)} of ${lnum(w.reached)}; median ${lsecs(w.time)} on it first) ${nTag(w.n, "reached")}`;
  }

  function looksHtml(steps) {
    const { out, weak } = LV.flagsFor(steps);
    const rules = `<ul class="rules">
        <li>first-try right rate under 50% (partly counts as not right)</li>
        <li>more than 1 question to Bear per 5 visits</li>
        <li>median time on the question (from “Your turn” to submitting) over twice the median of the lesson's steps of the same kind (for “next” steps: time on screen)</li>
        <li>15% or more of the students who reached the step stopping or abandoning the lesson there</li>
        <li>15% or more of the students who reached the step leaving it without an answer</li>
        <li>each rule only on ${LOW} or more observations; fewer go under “too few to judge”</li></ul>`;
    const list = (m) => `<ul class="looks">${[...m.values()].map(({ s, why }) =>
      `<li><b>${stepName(s)}</b> <span class="pill soft">${esc(s.kind)}</span><div class="why">${why.map(whyHtml).join("<br>")}</div></li>`).join("")}</ul>`;
    const weakHtml = weak.size ? card("lcard", "Too few runs yet to judge", `A rule would list these, but on fewer than ${LOW} observations.`, list(weak)) : "";
    return out.size
      ? card("lcard", "Needs a look", "A step is listed when any of these holds:", rules + list(out)) + weakHtml
      : card("lcard", "Needs a look: nothing flagged", "The rules:", rules) + weakHtml;
  }

  function stepTableHtml(steps) {
    if (!steps.length) return empty("No step visits recorded for this selection.");
    const flags = LV.flagsFor(steps).out;
    const outcome = (s) => {
      if (!s.n_scored) return `<span class="ln">not scored</span>`;
      const w = (k) => `${(100 * (k || 0)) / s.n_scored}%`;
      return `${share(s.n_right, s.n_scored)} right · ${share(s.n_partly, s.n_scored)} partly · ${share(s.n_not, s.n_scored)} not
        <div class="bar3" aria-hidden="true"><i style="width:${w(s.n_right)};background:var(--good)"></i><i style="width:${w(s.n_partly)};background:var(--s4)"></i><i style="width:${w(s.n_not)};background:var(--bad)"></i></div>
        ${nTag(s.n_scored, "scored")}${s.n_redo ? `<span class="ln">redo round: ${share(s.n_redo_right, s.n_redo_scored)} right of ${lnum(s.n_redo_scored)}</span>` : ""}`;
    };
    const picks = (s) => {
      if (!s.picked || typeof s.picked !== "object") return "—";
      const entries = Object.entries(s.picked);
      const total = entries.reduce((a, [, v]) => a + (LV.isNum(v) ? v : 0), 0);
      return entries.sort((a, b) => Number(a[0]) - Number(b[0]))
        .map(([k, v]) => `option ${Number.isInteger(Number(k)) ? Number(k) + 1 : esc(k)}: ${lnum(v)} <span class="ln">(${share(v, total)})</span>`).join("<br>") + `<span class="ln">n=${lnum(total)}</span>`;
    };
    const one = (v) => (LV.isNum(v) ? String(+v.toFixed(1)) : "—");
    return `<div class="scroll"><table class="wide steps">
      <thead><tr>
        <th>Order</th><th>Step</th><th>Kind</th><th class="n">Reached</th>
        <th class="n">Time to answer<br>median (mean)</th><th class="n">Then until leaving<br>median (mean)</th><th class="n">Total on screen<br>median (mean)</th><th class="n">Left unanswered<br>median time</th>
        <th>First try</th><th class="n">Box score<br>mean</th><th class="n">Asks<br>per visit</th><th class="n">Stopped here</th><th>Picked</th>
      </tr></thead>
      <tbody>${steps.map((s) => `<tr class="${flags.has(s.step_id) ? "flag" : ""}">
        <td>${lnum(s.pos + 1)}</td>
        <td class="nw">${stepName(s)}${flags.has(s.step_id) ? ' <span class="pill">look</span>' : ""}</td>
        <td>${esc(s.kind)}</td>
        <td class="n">${lnum(s.n_reached)}${s.n_skipped ? `<span class="ln">${lnum(s.n_skipped)} skipped</span>` : ""}${s.n_open ? `<span class="ln">${lnum(s.n_open)} still on it</span>` : ""}${s.n_reached < LOW ? `<span class="few">too few</span>` : ""}</td>
        <td class="n">${s.kind === "next" ? "—" : `${lsecs(s.median_answer_s)} <span class="ln">(${lsecs(s.mean_answer_s)}) n=${lnum(s.n_answer_time)}</span>${LV.qTime(s) ? `<span class="ln">reading ${lsecs(s.median_read_s)} · question ${lsecs(s.median_question_s)} (${lsecs(s.mean_question_s)}) n=${lnum(s.n_question_time)}</span>` : ""}`}</td>
        <td class="n">${lsecs(s.median_after_s)} <span class="ln">(${lsecs(s.mean_after_s)}) n=${lnum(s.n_after_time)}</span></td>
        <td class="n">${lsecs(s.median_total_s)} <span class="ln">(${lsecs(s.mean_total_s)}) n=${lnum(s.n_total_time)}</span></td>
        <td class="n">${s.kind === "next" ? "—" : `${lsecs(s.median_unanswered_s)} <span class="ln">n=${lnum(s.n_unanswered)}</span>`}</td>
        <td>${outcome(s)}</td>
        <td class="n">${s.n_boxes ? `${LV.isNum(s.mean_frac) ? `${Math.round(s.mean_frac * 100)}%` : "—"} <span class="ln">${one(s.mean_got)} / ${one(s.mean_of)} on average · n=${lnum(s.n_boxes)}</span>` : "—"}</td>
        <td class="n">${s.n_reached ? (s.total_asks / s.n_reached).toFixed(2) : "—"} <span class="ln">${lnum(s.total_asks)} ${plural(s.total_asks, "ask")}</span></td>
        <td class="n">${lnum(s.n_left_first)} <span class="ln">${share(s.n_left_first, s.n_reached)} of ${lnum(s.n_reached)} who reached it</span>${s.n_left_redo ? `<span class="ln">+${lnum(s.n_left_redo)} in the redo round</span>` : ""}</td>
        <td class="nw">${picks(s)}</td>
      </tr>`).join("")}</tbody></table></div>
      <p class="footnote">Order is the median visit number, so redo-round visits and skipped steps can shift it; it isn't the step's index in the lesson file. "Then until leaving" and "Total" are answered visits only (time on screen for “next” steps); visits left without an answer are their own column. Box score is the mean of each visit's got/out of (Bear's total can be out of a different number between visits), with the mean marks beside it. Option numbers count from 1 in the order the lesson lists them. "Stopped here" counts first runs that were stopped or abandoned with this step, on its first try, as their last visit.</p>`;
  }

  function runTableHtml(runs) {
    if (!runs.length) return empty("No runs for this selection.");
    const shown = lessons.allRuns ? runs : runs.slice(0, 50);
    const pill = (on, text, hot) => (on ? `<span class="pill${hot ? "" : " soft"}">${text}</span>` : "");
    return `<div class="scroll"><table class="wide runs">
      <thead><tr><th>Started</th><th>Version</th><th>Student</th><th>Status</th><th class="n">Active min</th><th class="n">Wall min</th><th class="n">Step visits</th><th>Device</th><th>Flags</th><th></th></tr></thead>
      <tbody>${shown.map((r) => `<tr class="${r.excluded || r.user_excluded ? "out" : ""}">
        <td class="nw">${when(r.started_at)}</td><td>v${esc(r.lesson_v)}</td><td><code>${esc(r.user_ref)}</code></td><td>${esc(String(r.state ?? "—").replace("_", " "))}</td>
        <td class="n">${lmins(r.active_min)}</td><td class="n">${lmins(r.wall_min)}</td><td class="n">${lnum(r.visits)}</td><td>${esc(r.device || "—")}</td>
        <td>${pill(r.replay, "replay")}${pill(r.is_admin, "admin")}${pill(r.sim, "simulator")}${pill(r.refresh, "refresher")}${pill(r.state === "finished" && !r.complete, "visit missing")}${pill(!r.plausible, "active longer than the run", true)}${pill(r.excluded, "excluded", true)}${pill(r.user_excluded, "account excluded", true)}</td>
        <td class="nw"><button type="button" class="btn small" data-lesson-exclude="${esc(r.run_id)}" data-to="${r.excluded ? "0" : "1"}">${r.excluded ? "Put back" : "Exclude"}</button>
          <button type="button" class="btn small" data-lesson-exclude-user="${esc(r.user_ref)}" data-to="${r.user_excluded ? "0" : "1"}">${r.user_excluded ? "Put account back" : "Exclude account"}</button></td>
      </tr>`).join("")}</tbody></table></div>
      ${runs.length > shown.length ? `<button type="button" class="btn" data-lesson-all-runs style="margin-top:10px">Show all ${lnum(runs.length)}</button>` : ""}`;
  }

  // One set of listeners for the chapter, which is redrawn on every paint.
  document.addEventListener("click", async (e) => {
    const t = e.target.closest?.("#lessons-box [data-lesson-tog], #lessons-box [data-lesson-show-mine], #lessons-box [data-lesson-all-runs], #lessons-box [data-lesson-open], #lessons-box [data-lesson-exclude], #lessons-box [data-lesson-exclude-user]");
    if (!t || demo) return;
    if (t.matches("[data-lesson-tog]")) { lessons[t.dataset.lessonTog] = !lessons[t.dataset.lessonTog]; return loadLessons(); }
    if (t.matches("[data-lesson-show-mine]")) { lessons.admin = true; lessons.sim = true; return loadLessons(); }
    if (t.matches("[data-lesson-all-runs]")) { lessons.allRuns = true; return paintLessons(); }
    if (t.matches("[data-lesson-open]")) {
      lessons.lesson = t.dataset.lessonOpen;
      lessons.version = "latest";
      paintLessons();
      return $("pick-lesson")?.scrollIntoView({ block: "center" });
    }
    const to = t.dataset.to === "1";
    const run = t.matches("[data-lesson-exclude]");
    const ask = run
      ? (to ? "Leave this run out of every lesson number? It stays listed, so you can put it back." : "Count this run again?")
      : (to ? "Leave out every run by this account, now and later? It stays listed, so you can put it back." : "Count this account's runs again?");
    if (!confirm(ask)) return;
    t.disabled = true;
    const { error } = run
      ? await client.rpc("admin_exclude_lesson_run", { run_id: t.dataset.lessonExclude, excluded: to })
      : await client.rpc("admin_exclude_lesson_user", { p_user_ref: t.dataset.lessonExcludeUser, p_excluded: to });
    if (error) { alert(LV.isMissingFunction(error) ? "Run supabase/lesson-runs.sql in the Supabase SQL editor first." : error.message); t.disabled = false; return; }
    loadLessons();
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "pick-lesson") { lessons.lesson = e.target.value; lessons.version = "latest"; lessons.allRuns = false; paintLessons(); }
    else if (e.target.id === "pick-version") {
      const latest = lessons.data ? LV.select(lessons.data, lessons.lesson, "latest").ver : null;
      lessons.version = e.target.value === latest ? "latest" : e.target.value;
      paintLessons();
    }
  });

  // ── Pieces ──
  let chapterNo = 0; // reset each render, so chapters number themselves in page order
  let chapters = []; // their names, in order, for the sidebar
  const pad = (n) => String(n).padStart(2, "0");
  const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const chapter = (name, body) => {
    chapters.push(name);
    return `<section class="chapter reveal" data-view="${slug(name)}"><h2><span>${pad(++chapterNo)}</span>${name}</h2>${body}</section>`;
  };
  const card = (w, h, desc, body) => `<div class="card ${w}"><h3>${h}</h3><p class="desc">${desc}</p>${body}</div>`;
  // A tile with a key is a button that opens its chart over time (ZOOM).
  // A tile with a chart also gets its change against the compared period, worked out from that chart.
  function autoDelta(key) {
    const z = ZOOM[key];
    if (!z || !cache.m2) return "";
    const pts = compared(z, cache.m, cache.m2, cache.off);
    const k = z.lines[0][0], how = aggOf(z, k);
    const now = aggregate(pts, k, how), then = aggregate(pts, `${k}__c`, how);
    return now == null || then == null ? "" : delta(now, then);
  }
  const kpi = (label, value, d, sub, key) => {
    if (!d && key) d = autoDelta(key);
    const tag = key ? "button" : "div";
    return `<${tag} class="kpi"${key ? ` data-metric="${key}" type="button"` : ""}><div class="label">${label}</div><div class="value">${value}</div><div class="sub">${d ? `${d} ` : ""}${sub}</div></${tag}>`;
  };
  // upIsBad: errors, failed payments and the like, where a rise is coloured as bad news.
  function delta(now, prev, upIsBad = false) {
    if (prev == null) return "";
    if (!prev) return now ? `<span class="delta ${upIsBad ? "down" : "up"}">▲ new</span>` : "";
    const r = (now - prev) / prev;
    return `<span class="delta ${(r >= 0) !== upIsBad ? "up" : "down"}">${r >= 0 ? "▲" : "▼"} ${Math.abs(r * 100).toFixed(0)}%</span>`;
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
    if (m.learn.courseMedian != null) out.push(`The median student has learned <b>${pct(m.learn.courseMedian)}</b> of their course.`);
    if (m.testStats.passRate != null) out.push(`<b>${pct(m.testStats.passRate)}</b> of tests are passed, averaging ${Math.round(m.testStats.avg)}%.`);
    const d7 = m.retention[1];
    if (d7.rate != null) out.push(`<b>${pct(d7.rate)}</b> of students come back after their first week.`);
    return out.length ? out : ["No activity recorded yet. Usage appears here once students study."];
  }

  // series: [{ key, name, color }]; one series gets no legend (the card title names it).
  function lineChart(pts, series, { cols = 8, fmt = num, minTop = 4, tip, w, h = 240, week = false, bare = false, marks }) {
    if (!pts.length) return bare ? '<div class="mini-empty">No data yet</div>' : empty();
    if (bare) return sparkline(pts, series, w, h, minTop);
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
    // Instagram posts: a line on each day something was posted, and the post in that day's tooltip.
    const marked = (p) => (showPosts && !week && marks !== false ? postMarks.get(p.day) : null);
    const markLines = pts.map((p, i) => (marked(p) ? `<line class="post-mark" x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}"/><circle class="post-dot" cx="${x(i)}" cy="${T + 3}" r="3.5"/>` : "")).join("");
    const postTip = (p) => (marked(p) ? `\n\nInstagram: ${marked(p).map((q) => `${clockTime(q.at)} ${q.kind}${q.caption ? ` “${q.caption.slice(0, 50)}${q.caption.length > 50 ? "…" : ""}”` : ""}`).join("\n")}` : "");
    const hits = pts.map((p, i) => `<g class="g" data-tip="${esc(`${week ? "Week of " : ""}${date(p.day, { weekday: "short", day: "numeric", month: "short" })}\n${tip(p)}${postTip(p)}`)}"><line class="cross" x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}"/><rect class="hit" x="${x(i) - bw / 2}" y="${T}" width="${bw}" height="${H - T - B}"/></g>`).join("");
    const last = pts.length - 1;
    const first = series[0];
    const legend = series.length > 1 ? `<div class="legend">${series.map((s) => `<span><i class="ln${s.dash ? " dash" : ""}" style="${s.dash ? `border-color:${s.color}` : `background:${s.color}`}"></i>${s.name}</span>`).join("")}</div>` : "";
    return `${legend}
      <svg class="line" viewBox="0 0 ${W} ${H}">
        ${grid}${xl}${markLines}
        ${gapless(first.key) ? `<path d="${path(first.key)}L${x(last)},${y(0)}L${x(0)},${y(0)}Z" fill="${first.color}" opacity=".1"/>` : ""}
        ${series.map((s) => `<path d="${path(s.key)}" fill="none" stroke="${s.color}" stroke-width="${s.dash ? 1.6 : 2}"${s.dash ? ' stroke-dasharray="5 4" opacity=".75"' : ""} stroke-linejoin="round" stroke-linecap="round"/>`).join("")}
        ${series.filter((s) => !s.dash && pts[last][s.key] != null).map((s) => `<circle cx="${x(last)}" cy="${y(pts[last][s.key])}" r="4" fill="${s.color}" stroke="var(--panel)" stroke-width="2"/>`).join("")}${hits}
      </svg>`;
  }

  // Just the lines: for the wall of small charts, where there's no room for axes.
  function sparkline(pts, series, W, H, minTop) {
    const vals = pts.flatMap((p) => series.map((s) => p[s.key])).filter((v) => v != null);
    const top = Math.max(minTop > 1 ? 0 : minTop, ...vals) || 1;
    const x = (i) => (pts.length === 1 ? W / 2 : (i * W) / (pts.length - 1));
    const y = (v) => 3 + (H - 6) * (1 - v / top);
    const path = (key) => pts.map((p, i) => (p[key] == null ? "" : `${i && pts[i - 1][key] != null ? "L" : "M"}${x(i).toFixed(1)},${y(p[key]).toFixed(1)}`)).join("");
    return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
      ${series.map((s) => `<path d="${path(s.key)}" fill="none" stroke="${s.color}" stroke-width="${s.dash ? 1.2 : 1.8}"${s.dash ? ' stroke-dasharray="3 3" opacity=".7"' : ""} vector-effect="non-scaling-stroke"/>`).join("")}</svg>`;
  }

  // ── The wall: every metric with a chart, small, grouped like the page ──
  const WALL = [
    ["Growth", ["users", "signups", "active", "actives", "stickiness", "secs", "perUserDay", "activation"]],
    ["Visits", ["visits", "visitMedian", "visitMean", "screens"]],
    ["Actions", ["actions", "actionsEach", "screenOpens", "errors"]],
    ["Learning", ["ticked", "topicsDone", "mastered", "notes", "own"]],
    ["Tests", ["tests", "testScore", "passRate", "cardAccuracy", "examRate", "timeUsed"]],
    ["Habits", ["streaks", "weekStreaks", "avgStreak", "bestStreak"]],
    ["Who they are", ["onboarded", "confirmed", "hiders"]],
    ["Study tools", ["crunchers", "cutAvg", "englishPicks", "quotes"]],
    ["Community", ["treehouse", "treeScore", "points", "publicRate", "dressed", "friendships", "requests"]],
    ["Money", ["mrr", "paying", "arpu", "pastDue", "cancelled"]],
    ["Feedback and papers", ["feedback", "feedbackOpen", "inked"]],
    ["Instagram", ["followers", "posts"]],
  ];
  function mini(key, { w = 240, h = 54 } = {}) {
    const z = ZOOM[key];
    if (!z) return "";
    const { m, m2, off } = cache;
    const fmt = z.fmt || num;
    const pts = compared(z, m, m2, off);
    const k = z.lines[0][0], how = aggOf(z, k);
    const now = aggregate(pts, k, how), then = m2 ? aggregate(pts, `${k}__c`, how) : null;
    const lines = [{ key: k, color: "var(--s1)" }].concat(m2 ? [{ key: `${k}__c`, color: "var(--muted)", dash: true }] : []);
    return `<button type="button" class="mini" data-metric="${key}">
      <span class="label">${esc(z.title)}</span>
      <span class="value">${now == null ? "—" : fmt(now)}</span>
      <span class="sub">${AGG_WORD[how]}${now != null && then != null ? ` ${delta(now, then, UP_IS_BAD.has(key))}` : ""}</span>
      ${lineChart(pts, lines, { bare: true, w, h, minTop: z.minTop ?? 1 })}
    </button>`;
  }
  // ── What changed: every wall number against the compared period, biggest moves first ──
  // Numbers where going up is bad news are coloured the other way round.
  const UP_IS_BAD = new Set(["errors", "pastDue", "cancelled", "feedbackOpen", "hiders"]);
  function moverList(m, m2, off) {
    return WALL.flatMap(([group, keys]) => keys.map((key) => {
      const z = ZOOM[key];
      if (!z || z.week) return null;
      const k = z.lines[0][0], how = aggOf(z, k);
      const pts = compared(z, m, m2, off);
      const now = aggregate(pts, k, how), then = aggregate(pts, `${k}__c`, how);
      // Skip what can't be compared, and counts too small for a percentage to mean anything.
      if (now == null || then == null || then === 0) return null;
      if ((z.fmt || num) === num && how !== "mean" && Math.max(now, then) < 10) return null;
      return { key, group, title: z.title, now, then, r: (now - then) / then, fmt: z.fmt || num };
    })).filter((x) => x && Math.abs(x.r) >= 0.05).sort((a, b) => Math.abs(b.r) - Math.abs(a.r));
  }
  function movers() {
    const { m, m2, off } = cache;
    if (!m2) return `<p class="muted">Pick a period to compare with (above) and the biggest changes are listed here.</p>`;
    const list = moverList(m, m2, off);
    if (!list.length) return `<div class="card movers">${empty("Nothing moved by 5% or more against the compared period.")}</div>`;
    const row = (x) => {
      const good = (x.r > 0) !== UP_IS_BAD.has(x.key);
      return `<button type="button" class="mover" data-metric="${x.key}"><span class="label">${esc(x.title)}<small>${esc(x.group)}</small></span><span class="n">${x.fmt(x.then)} → <b>${x.fmt(x.now)}</b></span><span class="delta ${good ? "up" : "down"}">${x.r > 0 ? "▲" : "▼"} ${Math.abs(x.r * 100).toFixed(0)}%</span></button>`;
    };
    const ups = list.filter((x) => (x.r > 0) !== UP_IS_BAD.has(x.key)).slice(0, 6), downs = list.filter((x) => (x.r > 0) === UP_IS_BAD.has(x.key)).slice(0, 6);
    return `<div class="grid movers-grid">
      <div class="card w6"><h3>Getting better</h3><p class="desc">Against ${esc(periodLabel(m2))}, biggest first.</p>${ups.map(row).join("") || empty("Nothing improved by 5% or more.")}</div>
      <div class="card w6"><h3>Getting worse</h3><p class="desc">Worth a look: click one to open its chart.</p>${downs.map(row).join("") || empty("Nothing got worse by 5% or more.")}</div>
    </div>`;
  }
  const wall = () => WALL.map(([name, keys]) => `<h3 class="wall-h">${name}</h3><div class="wall">${keys.map(mini).join("")}</div>`).join("");

  // ── Chart builder ──
  let builder = (() => { try { return JSON.parse(localStorage.getItem("bb-stats-builder")); } catch { return null; } })()
    || { picks: ["active|dau", "tests|tests", "secs|secs"], mode: "one" };
  const PICKABLE = () => Object.entries(ZOOM).filter(([, z]) => !z.week)
    .flatMap(([k, z]) => z.lines.map(([line, name]) => [`${k}|${line}`, z.lines.length > 1 ? `${z.title} · ${name}` : z.title]));
  function renderBuilder() {
    const box = $("builder");
    if (!box) return;
    const { m, m2, off } = cache;
    const options = PICKABLE();
    const picks = builder.picks.filter((p) => p && ZOOM[p.split("|")[0]]);
    const selects = [0, 1, 2, 3].map((i) => `<select data-pick="${i}" aria-label="Number ${i + 1}"><option value="">${i ? "Add a number…" : "Pick a number…"}</option>${options.map(([v, l]) => `<option value="${v}"${builder.picks[i] === v ? " selected" : ""}>${esc(l)}</option>`).join("")}</select>`).join("");
    const modes = `<div class="seg" role="group" aria-label="Layout">${[["one", "One chart"], ["each", "Side by side"]].map(([v, l]) => `<button type="button" data-bmode="${v}" aria-pressed="${builder.mode === v}">${l}</button>`).join("")}</div>`;
    let body = "";
    if (!picks.length) body = empty("Pick a number above.");
    else if (builder.mode === "each") {
      body = `<div class="grid">${picks.map((p, i) => {
        const [zk, line] = p.split("|"), z = ZOOM[zk], fmt = z.fmt || num;
        const pts = compared(z, m, m2, off);
        const name = z.lines.find(([k]) => k === line)[1];
        const lines = [{ key: line, name, color: `var(--s${i + 1})` }].concat(m2 ? [{ key: `${line}__c`, name: `${name}, ${cmpName()}`, color: `var(--s${i + 1})`, dash: true }] : []);
        return `<div class="card w6"><h3>${esc(options.find(([v]) => v === p)[1])}</h3>${summaryRows({ ...z, lines: [[line, name]] }, pts, [{ key: line, name }], fmt, m, m2)}${lineChart(pts, lines, { cols: 6, h: 200, fmt, minTop: z.minTop ?? 4, tip: (q) => `${fmt(q[line])}${m2 ? `\n— ${q.cmpDay == null ? "nothing" : `${date(q.cmpDay)}: ${fmt(q[`${line}__c`])}`}` : ""}` })}</div>`;
      }).join("")}</div>`;
    } else {
      // One chart: shared units plot as they are; mixed units are indexed so each line starts at 100.
      const fmts = picks.map((p) => ZOOM[p.split("|")[0]].fmt || num);
      const same = fmts.every((f) => f === fmts[0]);
      const days = new Map();
      for (let d = m.from; d <= m.today; d++) days.set(d, { day: d });
      const series = [];
      picks.forEach((p, i) => {
        const [zk, line] = p.split("|"), z = ZOOM[zk];
        const pts = compared(z, m, m2, off);
        const base = same ? 1 : pts.map((q) => q[line]).find((v) => v) || null;
        const scale = (v) => (v == null || base == null ? null : same ? v : (v / base) * 100);
        pts.forEach((q) => { const o = days.get(q.day); if (o) { o[`v${i}`] = scale(q[line]); o[`v${i}__c`] = m2 ? scale(q[`${line}__c`]) : null; o[`r${i}`] = q[line]; o[`r${i}__c`] = q[`${line}__c`]; } });
        const label = options.find(([v]) => v === p)[1];
        series.push({ key: `v${i}`, name: label, color: `var(--s${i + 1})` });
        if (m2) series.push({ key: `v${i}__c`, name: `${label}, ${cmpName()}`, color: `var(--s${i + 1})`, dash: true });
      });
      const pts = [...days.values()];
      body = `<p class="desc">${same ? "Same units, so plotted as they are." : "Different units, so each line is indexed: its first day is 100."}${m2 ? " Dashed lines are the compared period." : ""}</p>
        ${lineChart(pts, series, { cols: 12, h: 340, fmt: same ? fmts[0] : (v) => Math.round(v), minTop: same ? 4 : 120, tip: (q) => picks.map((p, i) => `${options.find(([v]) => v === p)[1]}: ${fmts[i](q[`r${i}`])}${m2 ? ` (then ${fmts[i](q[`r${i}__c`])})` : ""}`).join("\n") })}`;
    }
    box.innerHTML = `<div class="card w12 builder"><div class="builder-controls">${selects}${modes}</div>${body}</div>`;
  }
  document.addEventListener("change", (e) => {
    const i = e.target.dataset?.pick;
    if (i == null) return;
    builder.picks[Number(i)] = e.target.value;
    localStorage.setItem("bb-stats-builder", JSON.stringify(builder));
    renderBuilder();
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest?.("[data-bmode]");
    if (!b) return;
    builder.mode = b.dataset.bmode;
    localStorage.setItem("bb-stats-builder", JSON.stringify(builder));
    renderBuilder();
  });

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

  // A breakdown row's change against the compared period (blank when nothing is compared).
  const was = (list, key, now, field = "value") => (list ? delta(now, list.find((x) => x.key === key)?.[field] ?? 0) : "");
  function hbars(rows, maxValue) {
    if (!rows.length) return empty();
    const max = maxValue || Math.max(...rows.map((r) => r.value));
    return `<div class="hbars">${rows.slice(0, 12).map((r) => `
      <div class="name" title="${esc(r.label)}">${esc(r.label)}</div>
      <div class="track" data-tip="${esc(`${r.label}\n${r.text}${r.note ? ` · ${r.note}` : ""}`)}"><div class="bar" style="width:${(r.value / max) * 100}%;background:${r.color}"></div></div>
      <div class="val">${r.text}${r.note ? `<small>${r.note}</small>` : ""}${r.vs ? `<small>${r.vs}</small>` : ""}</div>`).join("")}</div>`;
  }

  function columns(bins, unit, xUnit = "") {
    const max = Math.max(...bins.map((b) => b.value));
    if (!max) return empty();
    const total = bins.reduce((a, b) => a + b.value, 0);
    return `<div class="cols">${bins.map((b) => `<div class="c" data-tip="${esc(`${b.full || b.label}${xUnit ? ` ${xUnit}` : ""}: ${num(b.value)} ${unit} (${pct(b.value / total)})`)}">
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
    return `<div class="scroll"><table><thead><tr><th>Student</th><th>Joined</th><th class="n">Time</th><th class="n">Days</th><th class="n">Visits</th><th class="n">Tests</th><th class="n">Course</th><th>Favourite</th><th>Last seen</th></tr></thead><tbody>
      ${m.top.map((u) => `<tr data-user="${esc(u.id)}" tabindex="0"><td>${esc(u.name)}${u.paid ? '<span class="pill">PAID</span>' : ""}</td><td>${date(u.join)}</td><td class="n">${dur(u.secs)}</td><td class="n">${u.days}</td><td class="n">${u.visits || "—"}</td><td class="n">${u.tests || "—"}</td><td class="n">${pct(u.course)}</td><td>${esc(title(u.fav))}</td><td>${m.today - u.last === 0 ? "today" : `${m.today - u.last}d ago`}</td></tr>`).join("")}
    </tbody></table></div>`;
  }

  function slipping(m) {
    if (!m.slipping.length) return empty("Nobody — everyone with a habit is still studying.");
    return `<table><thead><tr><th>Student</th><th class="n">Quiet</th><th class="n">Days studied</th></tr></thead><tbody>
      ${m.slipping.map((u) => `<tr data-user="${esc(u.id)}" tabindex="0"><td>${esc(u.name)}</td><td class="n">${u.quiet}d</td><td class="n">${u.days}</td></tr>`).join("")}</tbody></table>`;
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
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (!raw) return; render(); if (dlg.open) (profileId ? openProfile(profileId) : openZoom(zoomKey)); }, 200); });

  // ── Demo data: plausible fake students so the layout can be judged before real data exists ──
  function demoData() {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const now = Date.now();
    const subjects = ["biology", "maths", "chemistry", "english", "geography", "business", "physics", "history", "economics", "pe"];
    const screens = ["learn", "test-session", "exam", "notes", "crunch", "papers", "progress", "subject-home"];
    const users = [], usage = new Map(), sessions = [], plans = [], events = new Map();
    const act = (id, day, event, subject, n = 1) => { const k = `${id}|${day}|${event}|${subject}`; events.set(k, (events.get(k) || 0) + n); };
    // The same shapes admin_analytics() returns (supabase/analytics.sql), so the demo checks the layout.
    const study = [], tests = [], treehouse = [], players = [], friends = [], feedback = [], ink = [];
    const iso = (ms) => new Date(ms).toISOString();
    const pick = (list) => list[Math.floor(rnd() * list.length)];
    const O = window.STATS_OUTCOMES || {};
    const GEAR = ["cap", "scarf", "glasses", "bowtie", "crown", "headphones", "backpack"];
    const PAPERS = ["biology/2025-higher-sections-a-b", "biology/2024-higher-section-c", "maths/2025-higher-paper-1", "maths/2025-higher-paper-2", "chemistry/2025-higher-paper",
      "geography/2024-higher-paper", "business/2025-higher-paper", "maths/2024-ordinary-paper-1"].map((f) => `exam-papers/${f}.pdf`);
    const DAYMS = 86400000;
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
      let activeDays = 0, lastActive = null;
      for (let t = joined; t < now; t += 86400000) {
        const age = (t - joined) / 86400000;
        const p = age < 1 ? 0.85 : keen * 0.6 * Math.exp(-age / (10 + keen * 60));
        if (rnd() > p) continue;
        activeDays++;
        lastActive = t;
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
            // Only the last ~10 weeks have actions, as if the counter shipped then
            if (now - start.getTime() > 70 * 86400000) return;
            act(id, day, `screen-${s}`, subject, 1 + Math.floor(rnd() * 2));
            if (s === "learn") { const n = Math.round(secs / 20); act(id, day, "tap-flip-card", subject, n); act(id, day, "tap-next-card", subject, Math.round(n * 0.9)); if (rnd() < 0.6) act(id, day, "tap-mark-learned", subject, Math.ceil(n / 5)); }
            if (s === "test-session") { act(id, day, "test-start", subject); if (rnd() < 0.8) act(id, day, rnd() < 0.85 ? "test-finish" : "test-time-up", subject); }
            if (s === "paper-viewer") { act(id, day, "paper-open-paper", subject); if (rnd() < 0.4) act(id, day, "paper-open-scheme", subject); if (rnd() < 0.5) act(id, day, "paper-search", subject, 1 + Math.floor(rnd() * 3)); }
            if (s === "notes") act(id, day, "tap-full-notes-next", subject, Math.ceil(secs / 90));
            if (rnd() < 0.15) act(id, day, pick(["tap-tab-test", "tap-tab-learn", "tap-open-feedback", "tap-open-leaderboard", "tap-open-bear", "tap-minutes-20", "tap-minutes-45", "tap-lb-board-friends", "tap-tool-pen", "tap-open-themes"]), "general");
            if (rnd() < 0.01) act(id, day, "js-error", "general");
          });
        }
      }

      // Account, sign-up answers and everything saved in the study state
      users[i].push("self_service", rnd() < 0.4 ? "google" : "email", rnd() < 0.9, lastActive ? iso(Math.min(now, lastActive + 3600000)) : null);
      const onboarded = rnd() < 0.86;
      const chosen = onboarded ? [...new Set([...mine, ...subjects.filter(() => rnd() < 0.15)])] : [];
      const progress = {};
      chosen.forEach((sub) => (O[sub] || []).forEach(([lo, cards]) => {
        if (rnd() > Math.min(0.9, activeDays / 40) * 0.6) return;
        const level = rnd() < 0.5 ? 0 : rnd() < 0.6 ? 1 : rnd() < 0.6 ? 2 : 3;
        progress[lo] = [level, level ? 0 : Math.floor(rnd() * (cards || 1))];
      }));
      const own = {}, crunch = {};
      if (rnd() < 0.25 * keen + 0.05) own[pick(chosen.length ? chosen : mine)] = [1 + Math.floor(rnd() * 30 * keen), Math.floor(rnd() * 10 * keen)];
      chosen.forEach((sub) => { if (rnd() < 0.18) crunch[sub] = [rnd() < 0.75, 10 * (1 + Math.floor(rnd() * 6))]; });
      const lastDay = lastActive ? M.localDay(lastActive) : null;
      const streak = lastActive ? (() => { const count = 1 + Math.floor(rnd() * 14 * keen); return [count, count + Math.floor(rnd() * 10 * keen), lastDay]; })() : null;
      study.push([id, iso(lastActive || joined), Math.floor(activeDays * keen), Math.floor(activeDays * rnd() * 1.5), onboarded ? pick(["5th", "6th", "6th", "6th", "ty"]) : null,
        chosen, chosen.filter(() => rnd() < 0.25), onboarded ? iso(joined + (rnd() < 0.8 ? 0 : Math.floor(rnd() * 5) * DAYMS)) : null, rnd() < 0.1 ? [pick(subjects)] : [],
        own, crunch, chosen.includes("english") ? [1 + Math.floor(rnd() * 4), Math.floor(rnd() * 12 * keen), Math.floor(rnd() * 6 * keen)] : null,
        rnd() < 0.15 ? pick(["dark", "mono"]) : null, streak, progress]);
      const testCount = Math.min(30, Math.floor(activeDays * keen * rnd()));
      for (let k = 0; k < testCount; k++) {
        const at = joined + rnd() * (Math.min(now, (lastActive || joined) + DAYMS) - joined);
        const minutes = pick([10, 20, 20, 30, 45]);
        const percent = Math.max(5, Math.min(100, Math.round(45 + keen * 35 + (rnd() - 0.5) * 40)));
        const cardsAsked = 4 + Math.floor(rnd() * 10);
        const examTotal = pick([0, 10, 20]);
        tests.push([id, Math.round(at), pick(chosen.length ? chosen : mine), minutes, Math.round(minutes * 60 * (0.4 + rnd() * 0.65)), percent,
          Math.round(cardsAsked * percent / 100), cardsAsked, Math.round(examTotal * percent / 100), examTotal]);
      }
      if (rnd() < 0.35) for (let d = 0; d < 40; d++) {
        if (rnd() > 0.25 * keen + 0.03) continue;
        const day = now - d * DAYMS;
        if (day < joined) continue;
        treehouse.push([id, M.localDay(day), pick(chosen.length ? chosen : mine), Math.round(rnd() * 120 * (1 + keen * 4)), iso(day)]);
      }
      if (activeDays) {
        const points = Object.values(progress).reduce((a, [l, n]) => a + (l ? 20 : n), 0);
        players.push([id, points, M.localDay(now - ((new Date(now).getDay() + 6) % 7) * DAYMS), Math.max(0, points - Math.floor(rnd() * 60 * keen)), rnd() < 0.85, GEAR.filter(() => rnd() < 0.12)]);
      }
      if (rnd() < 0.08) { const at = joined + rnd() * (now - joined); const done = rnd() < 0.7; feedback.push([id, done ? "addressed" : "open", iso(at), done ? iso(Math.min(now, at + rnd() * 3 * DAYMS)) : null, done && rnd() < 0.6 ? iso(now) : null, 20 + Math.floor(rnd() * 400)]); }
      PAPERS.forEach((f) => { if (rnd() < 0.05 * keen) ink.push([id, f, iso(joined + rnd() * (now - joined))]); });
    }
    for (let k = 0; k < 140; k++) {
      const a = `demo-${Math.floor(rnd() * 320)}`, b = `demo-${Math.floor(rnd() * 320)}`;
      if (a !== b && !friends.some((f) => (f[0] === a && f[1] === b) || (f[0] === b && f[1] === a))) friends.push([a, b, rnd() < 0.78, iso(now - rnd() * 60 * DAYMS)]);
    }
    plans.forEach((p) => p.push(p[2] === "active" || p[2] === "trialing" ? iso(now + rnd() * (p[2] === "trialing" ? 3 : 30) * DAYMS) : null));
    // Daily snapshots for the last 45 days, growing towards today's totals
    const total = (f) => study.reduce((a, r) => a + f(r), 0);
    const today = {
      students: study.length, onboarded: study.filter((r) => r[7]).length,
      cards: total((r) => Object.values(r[14]).reduce((a, [, n]) => a + n, 0)),
      topics: total((r) => Object.values(r[14]).filter(([l]) => l >= 1).length),
      mastered: total((r) => Object.values(r[14]).filter(([l]) => l >= 3).length),
      notes: total((r) => r[3]), own_cards: total((r) => Object.values(r[9]).reduce((a, [n]) => a + n, 0)),
      crunchers: study.filter((r) => Object.values(r[10]).some(([on]) => on)).length,
      streaks: study.filter((r) => r[13] && M.dayNum(M.localDay(now)) - M.dayNum(r[13][2]) <= 1).length,
      streak_days: total((r) => (r[13] && M.dayNum(M.localDay(now)) - M.dayNum(r[13][2]) <= 1 ? r[13][0] : 0)),
      tests_passed: total((r) => r[2]), points: players.reduce((a, p) => a + p[1], 0), players: players.length,
      public: players.filter((p) => p[4]).length, friendships: friends.filter((f) => f[2]).length,
      requests: friends.filter((f) => !f[2]).length, inked: ink.length,
      week_streaks: study.filter((r) => r[13] && M.dayNum(M.localDay(now)) - M.dayNum(r[13][2]) <= 1 && r[13][0] >= 7).length,
      best_streak: Math.max(0, ...study.map((r) => (r[13] ? r[13][1] : 0))),
      note_readers: study.filter((r) => r[3] > 0).length, own_makers: study.filter((r) => Object.keys(r[9]).length).length,
      hiders: study.filter((r) => r[8].length).length,
      cut_avg: (() => { const c = study.flatMap((r) => Object.values(r[10]).filter(([on]) => on).map(([, cut]) => cut)); return c.length ? c.reduce((a, b) => a + b, 0) / c.length : null; })(),
      english_picks: total((r) => (r[11] ? r[11][0] : 0)), quotes: total((r) => (r[11] ? r[11][1] : 0)), quotes_learned: total((r) => (r[11] ? r[11][2] : 0)),
      accounts: users.length, confirmed: users.filter((u) => u[5]).length,
      past_due: plans.filter((p) => p[2] === "past_due").length, cancelled: plans.filter((p) => p[2] === "canceled").length,
      dressed: players.filter((p) => p[5].length).length, inkers: new Set(ink.map((i) => i[0])).size,
      feedback_open: feedback.filter((f) => f[1] === "open").length,
    };
    const snapshots = [];
    for (let d = 44; d >= 0; d--) {
      const f = 1 - d / 70 + (rnd() - 0.5) * 0.02;
      // Rates and records don't scale with growth; counts do.
      const steady = new Set(["cut_avg", "best_streak"]);
      snapshots.push([M.localDay(now - d * DAYMS), Object.fromEntries(Object.entries(today).map(([k, v]) => [k, d && v != null && !steady.has(k) ? Math.round(v * f) : v]))]);
    }
    return {
      users, sessions, plans, study, tests, treehouse, players, friends, feedback, ink, snapshots,
      ...(() => {
        const CAPS = ["3 things examiners want in a Biology definition", "Crunch Mode: cut your course to what matters", "How I'd revise osmosis the night before", "Maths paper 1: the question that's always there", "POV: you finally get the Krebs cycle", "Leaving Cert in 6 months. Start here", "The Treehouse daily game is live", "Mock season survival kit"];
        const posts = [];
        for (let d = 85, k = 0; d > 0; d -= 3 + Math.floor(rnd() * 6), k++) {
          const t = new Date(now - d * DAYMS);
          t.setHours(17 + Math.floor(rnd() * 4), Math.floor(rnd() * 60));
          const views = Math.round(800 + rnd() * 9000);
          posts.push(["instagram", String(17890000 + k), rnd() < 0.7 ? "reel" : "carousel", t.toISOString(), `https://www.instagram.com/reel/demo${k}/`, CAPS[k % CAPS.length], views, Math.round(views * 0.7), Math.round(views * 0.05), Math.round(rnd() * 20), Math.round(rnd() * 30), Math.round(rnd() * 60)]);
        }
        const social = Array.from({ length: 60 }, (_, i) => ["instagram", M.localDay(now - (59 - i) * DAYMS), Math.round(380 + i * 4 + rnd() * 6)]).filter(() => rnd() < 0.8);
        return { posts, social, social_refreshed: { at: new Date(now - 120000).toISOString(), trigger: "open", summary: { account: "barebones.ie", posts: posts.length } } };
      })(),
      usage: [...usage].map(([k, v]) => [...k.split("|"), v]),
      events: [...events].map(([k, v]) => [...k.split("|"), v]),
    };
  }
})();
