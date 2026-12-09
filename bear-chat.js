(function () {
  "use strict";

  // Bear's chat window (BEAR.md step 2): a launcher on subject pages that have a knowledge map, opening a plain chat
  // panel that talks to the bear-chat Edge Function. Admins only until tokens and limits exist; app.js calls
  // BarebonesBear.setAccess(isAdmin) once it knows. The browser keeps the chat (sessionStorage) and sends it each time.
  // Local testing on the Claude subscription: run scripts/bear-sim/server.ts and open a subject page with ?bear=sim.

  const KB_SUBJECTS = { biology: "Biology" }; // subjects whose knowledge map is loaded (scripts/kb_import.py)
  const SIM_URL = "http://127.0.0.1:8788";
  const MAX_CHARS = 4000; // as the function
  const MAX_SENT = 20;
  const local = ["localhost", "127.0.0.1"].includes(location.hostname);
  // ?bear=sim turns the simulator on for the rest of this tab (links inside the app drop the query); ?bear=live turns
  // it off again.
  const bearParam = new URLSearchParams(location.search).get("bear");
  if (local && bearParam === "sim") sessionStorage.setItem("bb_bear_sim", "1");
  if (bearParam === "live") sessionStorage.removeItem("bb_bear_sim");
  const simMode = local && sessionStorage.getItem("bb_bear_sim") === "1";
  const subject = document.body.dataset.subject || "";
  const storeKey = `bb_bear_chat_${subject}`;

  // Fixed and hand-checked, never written by the model (BEAR.md Boundaries). Re-check every number before launch.
  // Checked on the services' own sites 2026-12-09: Childline call line, Samaritans, Pieta (call and text), Jigsaw.
  // Not yet confirmed there: Text About It (site down), Childline's text number, 112/999.
  const SUPPORT = [
    { name: "Emergency", detail: "If you're in danger or might hurt yourself now", call: "112", label: "112 or 999" },
    { name: "Text About It", detail: "Text HELLO, any time, free", text: "50808", textBody: "HELLO", label: "50808" },
    { name: "Childline", detail: "Under 18, any time, free", call: "1800666666", text: "50101", label: "1800 66 66 66 · text 50101" },
    { name: "Samaritans", detail: "Any time, free", call: "116123", label: "116 123" },
    { name: "Pieta", detail: "Self-harm or suicidal thoughts, any time", call: "1800247247", text: "51444", textBody: "HELP", label: "1800 247 247 · text HELP to 51444" },
    { name: "Jigsaw", detail: "Ongoing support for 12 to 25 year olds", href: "https://jigsaw.ie/", label: "jigsaw.ie" },
  ];
  // The card shows only when a student is really struggling: at once on these words, before any model call (so it
  // works with no tokens left and if Bear is down), or when Bear calls show_support_card. No button for it.
  // SERIOUS always shows it. JOKEY words are everyday teen hyperbole ("kms lol"), so they show it only when the
  // message has no joke markers; otherwise Bear judges from context.
  const SERIOUS = /suicid|unalive|sewer ?slide|kill(ing)? ?my ?self|end (it all|my life)|wish i (was|were) dead|better off (dead|without me)|self[- ]?harm|(hurt(ing)?|cut(ting)?|starv(e|ing)) my ?self|don'?t (want|wanna) (to )?(be here|be alive|live|exist)|no (point|reason) (in |to )?living|tired of living|can'?t go on|abus(ed|ing|ive)\b|being (hurt|abused)|not safe at home|scared to go home|\b(he|she|they|dad|mum|mom|ma|da|my \w+) (hits?|beats?|kicks?|punche?s) me\b|\braped\b|sexual(ly)? assault|\b(i('?ll| will|'?m going to|'?m gonna| want to| wanna| might)|thinking (of|about)) (take an? |taking an? )?overdos(e|ing)|\b(took|taken) an overdose|tak(e|ing) all my (pills|tablets)|make myself (sick|throw up)|nobody would care if i (was|were) gone/i;
  const JOKEY = /\bk[my]s\b|(want(ed)?|wanna) (to )?die\b|can'?t do this any ?more/i;
  const JOKE = /\b(lol|lmao|haha+|jk|xd)\b|\u{1F602}|\u{1F923}|\u{1F480}|of boredom|die laughing/iu;
  function distressed(text) {
    const s = text.replace(/[\u2018\u2019\u02BC]/g, "'").replace(/\s+/g, " "); // iPhones type curly apostrophes
    return SERIOUS.test(s) || (JOKEY.test(s) && !JOKE.test(s));
  }

  const ICON = {
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    send: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    fresh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>',
    shrink: '<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="m14 10 7-7"/><path d="m3 21 7-7"/>',
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const paragraphs = (text) => text.trim().split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");

  let launcher = null;
  let panel = null;
  let buddy = null;
  let busy = false;
  let gen = 0; // bumped by New chat and sign-out, so a reply still on its way doesn't land in the wrong chat
  let items = load(); // { role: "user" | "assistant" | "card", content? }
  let els = {};

  function load() {
    try {
      return JSON.parse(sessionStorage.getItem(storeKey) || "[]");
    } catch {
      return [];
    }
  }
  const save = () => sessionStorage.setItem(storeKey, JSON.stringify(items));

  const assets = new Map();
  function asset(url) {
    if (!assets.has(url)) {
      assets.set(url, new Promise((resolve, reject) => {
        const css = url.split("?")[0].endsWith(".css");
        const el = document.createElement(css ? "link" : "script");
        if (css) { el.rel = "stylesheet"; el.href = url; } else { el.src = url; }
        el.onload = resolve;
        el.onerror = () => { assets.delete(url); reject(new Error(`Could not load ${url}`)); };
        document.head.appendChild(el);
      }));
    }
    return assets.get(url);
  }

  function setAccess(admin) {
    const allowed = (Boolean(admin) || simMode) && Boolean(KB_SUBJECTS[subject]);
    if (allowed && !launcher) mount();
    if (!allowed && launcher) unmount();
  }

  async function mount() {
    launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "bear-launch";
    launcher.setAttribute("aria-haspopup", "dialog");
    launcher.innerHTML = `<span class="bear-launch-sprite" aria-hidden="true"></span><span>Ask Bear</span>`;
    launcher.addEventListener("click", open);
    try {
      await Promise.all([asset("./bear-chat.css?v=9"), asset("./mascot/bear/bear-mascot.js?v=2")]);
    } catch (error) {
      console.warn("Bear chat", error);
      launcher = null;
      return;
    }
    if (!launcher) return; // access was withdrawn while loading
    document.body.appendChild(launcher);
    if (window.BearMascot) new window.BearMascot(launcher.querySelector(".bear-launch-sprite"), { scale: 1, anim: "idle" });
  }

  function unmount() {
    close();
    gen++;
    items = [];
    sessionStorage.removeItem(storeKey); // the next person signed in on this tab mustn't see it
    phone.removeEventListener("change", sizeBuddy);
    panel?.remove();
    buddy?.destroy();
    launcher?.remove();
    launcher = panel = buddy = null;
  }

  function build() {
    panel = document.createElement("section");
    panel.className = "bear-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Chat with Bear");
    panel.innerHTML = `
      <header class="bear-head">
        <div class="bear-title">
          <h2>Bear</h2>
          <p>${esc(KB_SUBJECTS[subject])}${simMode ? " · local simulator" : " · admins only for now"}</p>
        </div>
        <button type="button" class="bear-icon-btn bear-full-btn" data-act="full"></button>
        <button type="button" class="bear-icon-btn" data-act="fresh" title="New chat" aria-label="Start a new chat">${svg("fresh")}</button>
        <button type="button" class="bear-icon-btn" data-act="close" title="Close" aria-label="Close chat">${svg("close")}</button>
      </header>
      <div class="bear-log"></div>
      <p class="sr-only" aria-live="polite" data-bear-say></p>
      <form class="bear-bar">
        <label class="sr-only" for="bearInput">Message Bear</label>
        <textarea id="bearInput" class="bear-input" rows="1" maxlength="${MAX_CHARS}" placeholder="Ask about ${esc(KB_SUBJECTS[subject])}…"></textarea>
        <button type="submit" class="bear-send" aria-label="Send">${svg("send")}</button>
      </form>`;
    document.body.appendChild(panel);
    els = {
      log: panel.querySelector(".bear-log"),
      form: panel.querySelector(".bear-bar"),
      input: panel.querySelector(".bear-input"),
      send: panel.querySelector(".bear-send"),
      say: panel.querySelector("[data-bear-say]"),
    };
    panel.addEventListener("click", (e) => {
      const act = e.target.closest("[data-act]")?.dataset.act;
      if (act === "close") close();
      if (act === "planner") { close(); window.openStudyPlanner?.(); }
      if (act === "full") setFull(!panel.classList.contains("is-full"));
      if (act === "fresh") { gen++; items = []; save(); render(); els.input.focus(); }
      // In-log buttons are rebuilt by render(), so focus goes back to the box or Escape and Tab get lost.
      if (act === "retry") { request(); els.input.focus(); }
      const starter = e.target.closest("[data-starter]");
      if (starter) { send(starter.dataset.starter); els.input.focus(); }
    });
    // A ticked checklist step is kept with the chat; no re-render, so focus stays on the box.
    panel.addEventListener("change", (e) => {
      const [at, k, i] = (e.target.dataset.tick || "").split(".").map(Number);
      const list = items[at]?.extras?.[k];
      if (!list || !Number.isInteger(i)) return;
      const done = new Set(list.done || []);
      e.target.checked ? done.add(i) : done.delete(i);
      list.done = [...done].sort((a, b) => a - b);
      save();
    });
    // Score chart: the hovered or focused point's value, date and test (also in the table under it).
    const tip = (e, show) => {
      const hit = e.target.closest?.("[data-tip]");
      if (!hit) return;
      const box = hit.closest(".bear-plot").querySelector(".bear-tip");
      box.hidden = !show;
      if (!show) return;
      box.textContent = hit.dataset.tip;
      const plot = hit.closest(".bear-plot").getBoundingClientRect(), r = hit.getBoundingClientRect();
      box.style.left = `${Math.min(Math.max(r.left + r.width / 2 - plot.left, 40), plot.width - 40)}px`;
      box.style.top = `${r.top - plot.top}px`;
    };
    for (const [type, show] of [["pointerover", true], ["focusin", true], ["pointerout", false], ["focusout", false]]) panel.addEventListener(type, (e) => tip(e, show));
    panel.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.stopPropagation(); close(); } }); // app.js would close the screen underneath
    els.form.addEventListener("submit", (e) => { e.preventDefault(); send(els.input.value); });
    els.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(els.input.value); }
    });
    els.input.addEventListener("input", grow);
    // Poked: he gets more indignant each time, in a speech bubble over his head.
    els.form.addEventListener("click", (e) => { const bear = e.target.closest(".bear-mascot"); if (bear) poked(bear); });
    setFull(localStorage.getItem("bb_bear_full") === "1");
    phone.addEventListener("change", sizeBuddy); // a rotated phone or a narrowed window
    render();
  }

  // Bigger in full screen, where there's room; phones are always full screen, so they keep the pocket size.
  const phone = matchMedia("(max-width: 640px)");
  function sizeBuddy() {
    if (!window.BearMascot) return;
    if (!panel) return; // signed out (unmount) while the media query fired
    const scale = panel.classList.contains("is-full") && !phone.matches ? 5 : 2.5;
    if (buddy?.scale === scale) return;
    buddy?.destroy();
    buddy = window.BearMascot.onChatBar({ bar: els.form, input: els.input, scale, label: "Poke Bear" });
    buddy.scale = scale;
    if (busy) buddy.thinking(); // the new bear keeps writing while an answer is on its way
  }

  const POKES = ["Hey!", "I'm working here.", "That's my ear.", "Do you poke your teachers too?", "Rude.",
    "I bruise easily, you know.", "Poke your notes instead. They need it more.", "Still here. Still a bear.",
    "One more and I'm putting Irish verbs on your plan.", "Fine. I'm ignoring you now."];
  let pokes = 0, pokeTimer = 0;
  function poked(bear) {
    const line = POKES[pokes++ % POKES.length];
    bear.querySelector(".bear-poke")?.remove();
    const bubble = document.createElement("span");
    // Past the middle of the bar the bubble opens to his left, so the panel edge can't clip it.
    bubble.className = `bear-poke${bear.offsetLeft + bear.offsetWidth / 2 > els.form.clientWidth / 2 ? " is-left" : ""}`;
    bubble.setAttribute("aria-hidden", "true"); // read out through the live region below instead
    bubble.textContent = line;
    bear.appendChild(bubble);
    els.say.textContent = `Bear: ${line}`;
    clearTimeout(pokeTimer);
    pokeTimer = setTimeout(() => bubble.remove(), 2600);
  }

  function setFull(on) {
    panel.classList.toggle("is-full", on);
    sizeBuddy();
    const btn = panel.querySelector(".bear-full-btn");
    btn.innerHTML = svg(on ? "shrink" : "expand");
    btn.title = on ? "Exit full screen" : "Full screen";
    btn.setAttribute("aria-label", btn.title);
    try { localStorage.setItem("bb_bear_full", on ? "1" : "0"); } catch { /* private mode */ }
    scrollDown();
  }

  function open() {
    if (!panel) build();
    panel.hidden = false;
    launcher.hidden = true;
    requestAnimationFrame(() => { panel.classList.add("is-open"); scrollDown(); els.input.focus(); });
  }

  function close() {
    if (!panel || panel.hidden) return;
    panel.classList.remove("is-open");
    panel.hidden = true;
    if (launcher) { launcher.hidden = false; launcher.focus(); }
  }

  function grow() {
    els.input.style.height = "auto";
    els.input.style.height = `${Math.min(els.input.scrollHeight, 160)}px`;
  }

  function supportCard() {
    const rows = SUPPORT.map((s) => {
      const actions = [
        s.call && `<a class="bear-support-act" href="tel:${s.call}">Call</a>`,
        s.text && `<a class="bear-support-act" href="sms:${s.text}${s.textBody ? `?&body=${encodeURIComponent(s.textBody)}` : ""}">Text</a>`,
        s.href && `<a class="bear-support-act" href="${s.href}" target="_blank" rel="noopener">Visit</a>`,
      ].filter(Boolean).join("");
      return `<li><div><strong>${esc(s.name)}</strong> <span class="bear-support-num">${esc(s.label)}</span><br><span class="bear-support-detail">${esc(s.detail)}</span></div><div class="bear-support-acts">${actions}</div></li>`;
    }).join("");
    return `<aside class="bear-support" aria-label="Support numbers"><h3>Talk to someone</h3>
      <p>You don't have to be in a crisis to use these. A parent, teacher or school counsellor can help too.</p><ul>${rows}</ul></aside>`;
  }

  // ── Checklists and charts (show_checklist / show_chart, Extra in bear.ts) ──
  // A checklist is Bear's text with tick boxes the student keeps; a chart is drawn here from the student's own saved
  // data each time the chat renders, so its numbers are never the model's.
  const okExtra = (e) => e?.type === "checklist" ? typeof e.title === "string" && Array.isArray(e.items) && e.items.every((i) => typeof i === "string")
    : e?.type === "chart" && ["scores", "week", "chapters"].includes(e.chart);
  const extrasHtml = (m, at) => (m.extras || []).filter(okExtra).map((e, k) => (e.type === "checklist" ? checklistHtml(e, at, k) : chartHtml(e.chart))).join("");

  // What Bear showed goes back to him in his own earlier turn, so "what's step 4?" next time has an answer.
  const shownNote = (extras) => (extras || []).filter(okExtra).map((e) => (e.type === "chart" ? `\n[Chart shown: ${e.chart}]`
    : `\n[Checklist shown: ${e.title}\n${e.items.map((t, i) => `${i + 1}. ${t}${(e.done || []).includes(i) ? " (ticked)" : ""}`).join("\n")}]`)).join("");

  function checklistHtml(e, at, k) {
    const done = new Set(e.done || []);
    return `<div class="bear-extra bear-list"><p class="bear-extra-title">${esc(e.title)}</p>${e.items.map((t, i) =>
      `<label><input type="checkbox" data-tick="${at}.${k}.${i}"${done.has(i) ? " checked" : ""}><span>${esc(t)}</span></label>`).join("")}</div>`;
  }

  // A meter list: one row per name, its bar against its own whole, and the figure in words.
  const meters = (title, rows, note = "") => `<div class="bear-extra bear-chart"><p class="bear-extra-title">${esc(title)}</p>${note}
    <div class="bear-meters${rows.length > 8 ? " is-long" : ""}">${rows.map((r) => `<div class="bear-meter">
      <span class="bear-meter-name">${esc(r.name)}</span>
      <span class="bear-meter-track"><span style="width:${Math.round(Math.min(1, r.total ? r.value / r.total : 0) * 100)}%"></span></span>
      <span class="bear-meter-figure">${esc(r.figure)}</span></div>`).join("")}</div></div>`;
  const emptyChart = (title, text) => `<div class="bear-extra bear-chart"><p class="bear-extra-title">${esc(title)}</p><p class="bear-extra-note">${esc(text)}</p></div>`;

  function chartHtml(kind) {
    const user = window.getCurrentUser?.();
    const course = typeof SUBJECTS !== "undefined" ? SUBJECTS.find((x) => x.id === subject) : null; // app.js
    const name = KB_SUBJECTS[subject];
    if (kind === "week") {
      const plan = user?.studyPlan, P = window.BarebonesPlan;
      if (!plan?.sessions?.length || !P) return emptyChart("This week", "No study plan yet. Ask me to set one up.");
      const by = {};
      for (const s of plan.sessions) {
        const r = by[s.subject] ||= { name: s.subjectTitle, value: 0, total: 0 };
        r.total += s.minutes;
        if (P.markOf(plan, s.id).done) r.value += s.minutes;
      }
      return meters("This week: minutes done", Object.values(by).map((r) => ({ ...r, figure: `${r.value} of ${r.total} min` })));
    }
    if (kind === "chapters") {
      if (!course || typeof subjectStats !== "function") return emptyChart(`${name} chapters`, "Chapter progress isn't available on this page.");
      const st = subjectStats(course, user);
      return meters(`${name}: ${st.pct}% of the cards learned`, st.chStats.filter((c) => c.total).map((c) => ({
        name: c.ch.title.replace(/^\d+\.\s*/, ""), value: c.earned, total: c.total, figure: `${c.earned}/${c.total}` })));
    }
    // scores: their test results in this subject, oldest first (a line needs two)
    const tests = (user?.testHistory || []).filter((t) => t.subjectId === subject && Number.isFinite(t.percent))
      .sort((a, b) => a.at - b.at).slice(-10);
    const title = `${name} test scores`;
    if (!tests.length) return emptyChart(title, `No ${name} tests yet. Try one from Tests.`);
    if (tests.length === 1) return emptyChart(title, `One test so far: ${tests[0].percent}%. Another one and I can show the trend.`);
    const day = (t) => new Date(t.at).toLocaleDateString("en-IE", { day: "numeric", month: "short" });
    const W = 300, H = 120, L = 28, R = 34, T = 10, B = 20;
    const x = (i) => L + (i * (W - L - R)) / (tests.length - 1), y = (v) => T + ((100 - v) * (H - T - B)) / 100;
    const last = tests.at(-1);
    return `<div class="bear-extra bear-chart"><p class="bear-extra-title">${esc(title)}</p>
      <div class="bear-plot"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${title}: ${tests.map((t) => `${t.percent}%`).join(", ")}`)}">
        ${[0, 50, 100].map((v) => `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="tick" x="${L - 6}" y="${y(v) + 3}" text-anchor="end">${v}</text>`).join("")}
        <polyline class="line" points="${tests.map((t, i) => `${x(i)},${y(t.percent)}`).join(" ")}"/>
        ${tests.map((t, i) => `<circle class="dot" cx="${x(i)}" cy="${y(t.percent)}" r="4"/>
          <circle class="hit" cx="${x(i)}" cy="${y(t.percent)}" r="12" tabindex="0" data-tip="${esc(`${t.percent}% · ${day(t)}${t.label ? ` · ${t.label}` : ""}`)}"/>`).join("")}
        <text class="end" x="${x(tests.length - 1) + 8}" y="${y(last.percent) + 4}">${last.percent}%</text>
        <text class="tick" x="${L}" y="${H - 4}">${esc(day(tests[0]))}</text>
        <text class="tick" x="${W - R}" y="${H - 4}" text-anchor="end">${esc(day(last))}</text>
      </svg><p class="bear-tip" hidden></p></div>
      <details class="bear-extra-table"><summary>As a table</summary><table><thead><tr><th>Date</th><th>Test</th><th>Score</th></tr></thead><tbody>
        ${tests.map((t) => `<tr><td>${esc(day(t))}</td><td>${esc(t.label || "Test")}</td><td>${t.percent}%</td></tr>`).join("")}</tbody></table></details></div>`;
  }

  function render(pending = false, error = "") {
    if (!panel) return;
    const html = items.map((m, at) => {
      if (m.role === "card") return supportCard();
      if (m.role === "user") return `<div class="bear-msg from-student">${paragraphs(m.content)}</div>`;
      return `<div class="bear-msg from-bear">${paragraphs(m.content)}</div>${extrasHtml(m, at)}${m.support ? supportCard() : ""}`;
    }).join("");
    const empty = items.length ? "" : `<div class="bear-empty"><p>Ask me anything on the ${esc(KB_SUBJECTS[subject])} course. I'll check the notes and past papers before I answer.</p>
      <div class="bear-starters">${["What's on my plan today?", "Explain osmosis simply", "What does the marking scheme want for enzymes?"]
        .map((s) => `<button type="button" class="bear-starter" data-starter="${esc(s)}">${esc(s)}</button>`).join("")}
        ${simMode && window.openStudyPlanner ? '<button type="button" class="bear-starter" data-act="planner">Change my study plan</button>' : ""}</div></div>`;
    const status = pending ? `<p class="bear-status">Bear is looking it up…</p>`
      : error ? `<p class="bear-status is-error">${esc(error)} <button type="button" data-act="retry">Try again</button></p>` : "";
    els.log.innerHTML = empty + html + status;
    els.send.disabled = busy;
    // The log is rebuilt each time, so screen readers hear only this, not the whole chat again.
    const last = items.at(-1);
    els.say.textContent = pending ? "Bear is looking it up." : error ? error
      : last?.role === "assistant" ? last.content + (last.support ? " Support numbers are shown below." : "")
      : last?.role === "card" ? "Support numbers are shown." : "";
    scrollDown();
  }
  const scrollDown = () => { if (els.log) els.log.scrollTop = els.log.scrollHeight; };

  // A card already shown for this text since the student's last message (pressed Enter while Bear was answering).
  const cardFor = (text) => items.slice(items.findLastIndex((x) => x.role === "user") + 1).some((x) => x.role === "card" && x.for === text);

  function send(raw) {
    const text = String(raw || "").trim();
    if (!text) return;
    if (busy) {
      // The card can't wait for the pending answer; the text stays in the box to send after.
      if (distressed(text) && !cardFor(text)) { items.push({ role: "card", for: text }); save(); render(true); }
      return;
    }
    if (text.length > MAX_CHARS) return render(false, `That's over ${MAX_CHARS} characters. Can you shorten it?`);
    items.push({ role: "user", content: text });
    if (distressed(text) && !cardFor(text)) items.push({ role: "card", for: text }); // the card comes first, before Bear answers
    save();
    els.input.value = "";
    grow();
    request();
  }

  async function request() {
    if (busy) return;
    busy = true;
    const mine = gen;
    buddy?.thinking();
    render(true);
    const messages = items.filter((m) => m.role === "user" || m.role === "assistant")
      .map(({ role, content, extras }) => ({ role, content: content + shownNote(extras) })).slice(-MAX_SENT);
    let error = "";
    try {
      const res = await fetch(simMode ? SIM_URL : endpoint(), {
        method: "POST",
        headers: await headers(),
        // The simulator has no database: it gets the study data here (live reads it from study_states).
        body: JSON.stringify({ subject, messages, ...(simMode && { progress: window.serializeStudyUser?.(window.getCurrentUser?.()) }) }),
        signal: AbortSignal.timeout(90_000),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw Object.assign(new Error(body.error || res.status), { status: res.status, code: body.error });
      if (mine === gen) {
        // A card already shown for this message (keyword check) isn't repeated.
        items.push({ role: "assistant", content: String(body.reply || ""), support: Boolean(body.support) && items.at(-1)?.role !== "card",
          extras: (Array.isArray(body.extras) ? body.extras : []).filter(okExtra).slice(0, 3) });
        save();
      }
    } catch (e) {
      error = e.status === 401 ? "Sign in to talk to Bear."
        : e.status === 403 ? "Bear is only open to admins for now."
        : e.name === "TimeoutError" ? "Bear took too long to answer."
        : simMode && !e.status ? "The local simulator isn't running (scripts/bear-sim/server.ts)."
        : simMode ? `The simulator hit an error (${e.code || e.status}). Its terminal says why.`
        // On this machine the live function usually isn't deployed: say how to test instead.
        : local && (!e.status || e.status === 404) ? "Bear isn't deployed yet. To try him here, add ?bear=sim to the address."
        : "Bear couldn't answer just now.";
    }
    busy = false;
    if (!launcher) return; // signed out while waiting
    buddy?.answered();
    render(false, mine === gen ? error : "");
  }

  function endpoint() {
    const base = String(window.BAREBONES_AUTH_CONFIG?.supabaseUrl || "").replace(/\/$/, "");
    return `${base}/functions/v1/bear-chat`;
  }

  async function headers() {
    const h = { "Content-Type": "application/json" };
    if (simMode) return h;
    const auth = window.BarebonesAuth;
    await auth?.ready?.();
    const token = auth?.getSession?.()?.access_token;
    if (token) h.Authorization = `Bearer ${token}`;
    const key = window.BAREBONES_AUTH_CONFIG?.supabasePublishableKey;
    if (key) h.apikey = key;
    return h;
  }

  window.BarebonesBear = { setAccess, simMode };
  if (simMode) setAccess(false);
})();
