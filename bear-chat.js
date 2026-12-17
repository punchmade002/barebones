(function () {
  "use strict";

  // Bear's chat window (BEAR.md step 2): a launcher on subject pages that have a knowledge map, opening a plain chat
  // panel that talks to the bear-chat Edge Function. Admins only until tokens and limits exist; app.js calls
  // BarebonesBear.setAccess(isAdmin) once it knows. The browser keeps the chat (sessionStorage) and sends it each time.
  // Local testing on the Claude subscription: run scripts/bear-sim/server.ts and open a subject page with ?bear=sim.

  const KB_SUBJECTS = { biology: "Biology" }; // subjects whose knowledge map is loaded (scripts/kb_import.py)
  // A subject with Bear lessons but no notes to search yet (maths) gets Bear for its lessons only: no free chat
  // (scripts/kb_import.py --lesson-only builds its course map).
  const LESSON_SUBJECTS = { maths: "Maths" };
  const SIM_URL = "http://127.0.0.1:8788";
  const MAX_CHARS = 4000; // as the function
  const MAX_SENT = 20;
  const desktop = location.protocol === "barebones:"; // the Mac app (desktop/BarebonesApp.swift): Bear always on the subscription simulator
  const local = desktop || ["localhost", "127.0.0.1"].includes(location.hostname);
  // ?bear=sim turns the simulator on for the rest of this tab (links inside the app drop the query); ?bear=live turns
  // it off again.
  const bearParam = new URLSearchParams(location.search).get("bear");
  if (local && bearParam === "sim") sessionStorage.setItem("bb_bear_sim", "1");
  if (bearParam === "live") sessionStorage.removeItem("bb_bear_sim");
  const simMode = desktop || (local && sessionStorage.getItem("bb_bear_sim") === "1");
  const subject = document.body.dataset.subject || "";
  const LESSON_ONLY = !KB_SUBJECTS[subject] && Boolean(LESSON_SUBJECTS[subject]);
  const SUBJECT_NAME = KB_SUBJECTS[subject] || LESSON_SUBJECTS[subject] || "";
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
    back: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
    send: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    fresh: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/>',
    shrink: '<path d="M4 14h6v6"/><path d="M20 10h-6V4"/><path d="m14 10 7-7"/><path d="m3 21 7-7"/>',
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const paragraphs = (text) => text.trim().split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>")}</p>`).join(""); // **bold** from the marker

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
    const allowed = (Boolean(admin) || simMode) && Boolean(SUBJECT_NAME);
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
      await Promise.all([asset("./bear-chat.css?v=47"), asset("./mascot/bear/bear-mascot.js?v=2")]);
    } catch (error) {
      console.warn("Bear chat", error);
      launcher = null;
      return;
    }
    if (!launcher) return; // access was withdrawn while loading
    document.body.appendChild(launcher);
    document.body.classList.add("bear-on"); // the exam view's "Mark my answers" shows (app.js examCropAnswersHtml)
    if (window.BearMascot) new window.BearMascot(launcher.querySelector(".bear-launch-sprite"), { scale: 1, anim: "idle" });
    renderGuide(); // a guided session carries on after a reload
    if (lesson) lessonAssets(lesson.id).then(() => render()).catch(() => {}); // and so does a lesson (its pictures)
    track("resume", lesson?.run); // and its run's timing
    startFromLink();
  }
  // ?lesson=<id> (the home page's Today block, the subject page's Lesson tile): open Bear and start it, or carry on
  // with it if it's already under way. The query goes, so a reload after the lesson doesn't start it again.
  function startFromLink() {
    const url = new URL(location.href), id = url.searchParams.get("lesson");
    if (!id) return;
    url.searchParams.delete("lesson");
    history.replaceState(history.state, "", url.pathname + url.search + url.hash);
    if (LESSONS[id]?.subject !== subject) return;
    open();
    if (lesson?.id === id) return setFull(true); // carrying on: the lesson's full-screen view, as when it started
    if ((items.length || guide || lesson) && !confirm(lesson ? "Stop your current lesson and start this one?" : "Start the lesson? Your chat with Bear will be cleared.")) return;
    lessonStart(id);
  }

  function unmount() {
    thinking(false);
    close();
    gen++;
    items = [];
    sessionStorage.removeItem(storeKey); // the next person signed in on this tab mustn't see it
    phone.removeEventListener("change", sizeBuddy);
    coachBuddy?.destroy?.();
    pill?.remove();
    pill = coachBuddy = null;
    clearInterval(ticker);
    ticker = null;
    document.body.classList.remove("bear-guiding", "bear-lesson");
    leaveBtn?.remove();
    stopAsk?.remove();
    stopBuddy?.destroy?.();
    leaveBtn = stopAsk = stopBuddy = null;
    for (const b of mileBears) b.destroy?.(); // their timers outlive the panel
    mileBears = [];
    dropStageBear();
    panel?.remove();
    buddy?.destroy();
    launcher?.remove();
    launcher = panel = buddy = null;
    // The next person on this tab doesn't get this lesson.
    guide = null;
    saveGuide();
    track("endRun", "stopped");
    lesson = null;
    saveLesson();
    afterTest = false;
    queued = [];
    document.body.classList.remove("bear-on");
    document.body.style.removeProperty("--coach-room");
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
          <p>${esc(SUBJECT_NAME)}${simMode ? " · local simulator" : " · admins only for now"}</p>
        </div>
        <button type="button" class="bear-icon-btn bear-full-btn" data-act="full"></button>
        <button type="button" class="bear-icon-btn" data-act="fresh" title="New chat" aria-label="Start a new chat">${svg("fresh")}</button>
        <button type="button" class="bear-icon-btn" data-act="close" title="Close" aria-label="Close chat">${svg("close")}</button>
      </header>
      <div class="bear-guide-slot"></div>
      <div class="bear-log"></div>
      <p class="sr-only" aria-live="polite" data-bear-say></p>
      <form class="bear-bar">
        <label class="sr-only" for="bearInput">Message Bear</label>
        <textarea id="bearInput" class="bear-input" rows="1" maxlength="${MAX_CHARS}" placeholder="${LESSON_ONLY ? "Ask about this step…" : `Ask about ${esc(SUBJECT_NAME)}…`}"></textarea>
        <button type="submit" class="bear-send" aria-label="Send">${svg("send")}</button>
      </form>`;
    document.body.appendChild(panel);
    els = {
      slot: panel.querySelector(".bear-guide-slot"),
      log: Object.assign(panel.querySelector(".bear-log"), { tabIndex: -1 }), // focus's fallback on the stage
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
      if (act === "fresh") { gen++; items = []; queued = []; voiceStop(); track("endRun", "stopped"); lesson = null; dropStageBear(); panel.classList.remove("bl-asking"); saveLesson(); save(); render(false); focusIn(); } // nothing old sent into it
      if (act === "lesson-next") lessonNext();
      if (act === "lesson-beat") lessonBeat();
      if (act === "voice") voiceButton();
      if (act === "unfold") { showLessonChat = true; render(); }
      if (act === "lesson-check") lessonCheck();
      if (act === "lesson-ask") { panel.classList.toggle("bl-asking"); render(); (panel.classList.contains("bl-asking") ? els.input : els.log.querySelector(".ls-ask"))?.focus(); }
      if (act === "lesson-stop" && confirm("Stop the lesson? You can start it again from a new chat.")) lessonEnd(false);
      const begin = e.target.closest("[data-lesson-start]");
      if (begin) lessonStart(begin.dataset.lessonStart);
      const mode = e.target.closest("[data-lesson-mode]");
      if (mode) lessonStart(mode.dataset.lessonId, mode.dataset.lessonMode);
      const pick = e.target.closest("[data-choice]");
      if (pick) lessonPick(...pick.dataset.choice.split(".").map(Number));
      // In-log buttons are rebuilt by render(), so focus goes back to the box or Escape and Tab get lost.
      if (act === "retry" && lessonFailed) { const id = lessonFailed; lessonFailed = ""; lessonStart(id); } // the lesson files, not a chat turn
      else if (act === "retry") { request(); focusIn(); }
      const qmark = e.target.closest("[data-qmark]");
      if (qmark) sendAnswers(...qmark.dataset.qmark.split(".").map(Number));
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
    // A question box's answer is kept with the chat as it's typed, so a reload or re-render doesn't lose it.
    panel.addEventListener("input", (e) => {
      if (e.target.classList.contains("ls-answer") && lesson) { lesson.draft = e.target.value; saveLesson(); return; } // kept through re-renders and reloads
      const [at, k, i] = (e.target.dataset.qa || "").split(".").map(Number);
      const box = items[at]?.extras?.[k];
      if (box?.type !== "questions" || !Number.isInteger(i) || box.sent) return;
      (box.answers ||= [])[i] = e.target.value;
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
    els.input.dataset.ph = els.input.placeholder;
    // Poked: he gets more indignant each time, in a speech bubble over his head.
    els.form.addEventListener("click", (e) => { const bear = e.target.closest(".bear-mascot"); if (bear) poked(bear); });
    setFull(Boolean(guide));
    phone.addEventListener("change", sizeBuddy); // a rotated phone or a narrowed window
    render();
  }

  // Bigger in full screen, where there's room; phones are always full screen, so they keep the pocket size.
  const phone = matchMedia("(max-width: 640px)");
  function sizeBuddy() {
    if (!window.BearMascot) return;
    if (!panel) return; // signed out (unmount) while the media query fired
    const scale = panel.classList.contains("is-full") && !phone.matches ? 4 : 2;
    // His own strip above the bar (bear-chat.css --bear-room): the chat ends above it, so he never covers any text.
    panel.style.setProperty("--bear-room", `${32 * scale + 6}px`); // 32 sprite pixels stand above the bar (bear-mascot.js GROUND)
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
    scrollDown();
  }

  // The chat bar is hidden while a lesson is on the stage, so focus goes to the stage's own control instead.
  function focusIn() {
    if (!panel) return;
    const staged = panel.classList.contains("bl-staged") && !panel.classList.contains("bl-asking");
    (staged ? els.log.querySelector(".ls-answer, .bear-q-box:not([readonly]), .ls-go, .bl-option:not([disabled]), .ls-ask") || els.log : els.input).focus({ preventScroll: true });
  }

  function open() {
    if (!panel) build();
    panel.hidden = false;
    launcher.hidden = true;
    track("visibilityChanged"); // the lesson's clock runs again
    renderGuide();
    requestAnimationFrame(() => { panel.classList.add("is-open"); scrollDown(); focusIn(); });
  }

  function close() {
    voiceStop();
    if (!panel || panel.hidden) return;
    panel.classList.remove("is-open");
    panel.hidden = true;
    track("visibilityChanged"); // and stops while the panel is shut
    if (launcher) { launcher.hidden = false; launcher.focus(); }
    renderGuide();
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
  const ID = /^[a-z0-9-]{1,40}$/;
  const okStep = (x) => x && ["read", "recall", "cards", "exam", "example", "test"].includes(x.kind) && typeof x.text === "string" &&
    typeof x.title === "string" && ID.test(x.chapter) && (x.outcome == null || ID.test(x.outcome)) &&
    (x.outcomes == null || (Array.isArray(x.outcomes) && x.outcomes.every((o) => ID.test(o)))) && Number.isFinite(x.minutes);
  const okExtra = (e) => e?.type === "checklist" ? typeof e.title === "string" && Array.isArray(e.items) && e.items.every((i) => typeof i === "string")
    : e?.type === "questions" ? typeof e.title === "string" && (e.marking == null || typeof e.marking === "string") && Array.isArray(e.questions) && e.questions.length > 0 &&
      e.questions.length <= 5 && e.questions.every((q) => typeof q === "string")
    : e?.type === "chart" ? ["scores", "week", "chapters"].includes(e.chart)
    : e?.type === "visual" ? /^[A-Za-z0-9-]{1,40}$/.test(e.id) && Number.isInteger(e.frame)
    : e?.type === "img" ? typeof e.src === "string" && e.src.startsWith("./lessons/img/") && typeof e.alt === "string"
    : e?.type === "choices" ? Array.isArray(e.options) && e.options.length > 0 && e.options.every((o) => typeof o === "string")
    : e?.type === "lessonmode" ? LESSONS[e.id]?.subject === subject
    : e?.type === "guide" ? typeof e.title === "string" && Array.isArray(e.steps) && e.steps.length > 0 && e.steps.length <= 60 && e.steps.every(okStep)
    : e?.type === "guide_review" && ID.test(e.chapter) && ID.test(e.outcome) && typeof e.title === "string" &&
      Array.isArray(e.points) && e.points.every((x) => typeof x === "string");
  const extrasHtml = (m, at) => (m.extras || []).map((e, k) => !okExtra(e) ? "" : e.type === "checklist" ? checklistHtml(e, at, k)
    : e.type === "questions" ? questionsHtml(e, at, k)
    : e.type === "chart" ? chartHtml(e.chart)
    : e.type === "visual" ? visualHtml(e)
    : e.type === "img" ? `<figure class="bl-img"><img src="${esc(e.src)}" alt="${esc(e.alt)}" loading="lazy">${e.caption ? `<figcaption>${esc(e.caption)}</figcaption>` : ""}</figure>`
    : e.type === "choices" ? choicesHtml(e, at, k)
    : e.type === "lessonmode" ? modesHtml(e)
    : e.type === "guide" ? `<div class="bear-extra"><p class="bear-extra-title">Guided study: ${esc(e.title)}</p><p class="bear-extra-note">${e.steps.length} steps. I'll take you to each one; press Done to move on.</p></div>`
    : `<p class="bear-extra-note bear-added">Added next: ${esc(e.points.join("; "))}${e.example ? ", then a worked example" : ""}.</p>`).join("");

  // What Bear showed goes back to him in his own earlier turn, so "what's step 4?" next time has an answer.
  const shownNote = (extras, replied = false) => (extras || []).filter(okExtra).map((e) => e.type === "chart" ? `\n[Chart shown: ${e.chart}]`
    : e.type === "visual" ? `\n[Diagram shown: ${window.BEAR_VISUALS?.[e.id]?.[e.frame]?.desc || e.id}]`
    : e.type === "img" ? `\n[Exam picture shown: ${e.alt}]`
    : e.type === "choices" ? `\n[Options shown: ${e.options.join(" / ")}]`
    : e.type === "checklist" ? `\n[Checklist shown: ${e.title}\n${e.items.map((t, i) => `${i + 1}. ${t}${(e.done || []).includes(i) ? " (ticked)" : ""}`).join("\n")}]`
    : e.type === "questions" ? `${e.marking ? `\n[Marking shown: ${e.marking}]` : ""}\n[Question boxes shown: ${e.title}\n${e.questions.map((q, i) => `${i + 1}. ${q}`).join("\n")}${e.sent || replied ? "" : "\n(not answered yet)"}]`
    : e.type === "lessonmode" ? ""
    : e.type === "guide" ? `\n[Guided study started: ${e.title}, ${e.steps.length} steps]`
    : `\n[Review added for ${e.outcome}: ${e.points.join("; ")}]`).join("");

  // ── Guided study (start_guided_study / guide_review, bear.ts guideSteps) ──
  // One step at a time: the card in the chat (or the pill when it's closed) takes the student to the place in the app,
  // and Done moves on and goes to the next place. Kept for the tab, so it survives a reload.
  const guideKey = `bb_bear_guide_${subject}`;
  let guide = (() => {
    try {
      const g = JSON.parse(sessionStorage.getItem(guideKey) || "null");
      return g && okExtra({ ...g, type: "guide" }) && Number.isInteger(g.at) && g.at >= 0 && g.at < g.steps.length &&
        Number.isFinite(g.startedAt) && Number.isFinite(g.stepAt) ? g : null;
    } catch { return null; }
  })();
  let pill = null;
  const saveGuide = () => (guide ? sessionStorage.setItem(guideKey, JSON.stringify(guide)) : sessionStorage.removeItem(guideKey));
  const step = () => guide?.steps[guide.at];
  // The lesson clock: total time, and time on this step against its minutes (the coach card and the chat's card).
  const mmss = (ms) => { const t = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };
  let ticker = null;
  function tick() {
    if (!guide) return;
    const now = Date.now(), on = now - guide.stepAt;
    for (const el of document.querySelectorAll("[data-clock=lesson]")) el.textContent = mmss(now - guide.startedAt);
    for (const el of document.querySelectorAll("[data-clock=step]")) el.textContent = mmss(on);
    for (const el of document.querySelectorAll("[data-clock-step]")) el.classList.toggle("is-over", on > step().minutes * 60_000);
  }

  function guideHtml(inCoach) {
    const x = step();
    const back = { read: "Back to notes", cards: "Back to cards", exam: "Back to question", test: "Start the test" }[x.kind];
    return `<div class="bear-guide-head">
        <span class="bear-guide-clock">Lesson <b data-clock="lesson">0:00</b><span aria-hidden="true"> · </span><span data-clock-step>this step <b data-clock="step">0:00</b> of ${Math.round(x.minutes)}:00</span></span>
      </div>
      <p class="bear-guide-count">Step ${guide.at + 1} of ${guide.steps.length}</p>
      <p class="bear-guide-text">${esc(x.text)}</p>
      <div class="bear-guide-actions">
        ${x.kind === "exam" && x.question ? `<button type="button" class="bear-guide-done" data-guide="mark">Mark it</button>` : ""}
        ${x.kind === "test" ? "" : `<button type="button" class="${x.kind === "exam" && x.question ? "bear-guide-link" : "bear-guide-done"}" data-guide="done" data-at="${guide.at}">Done</button>`}
        ${back && (inCoach || x.kind !== "test") ? `<button type="button" class="bear-guide-link" data-guide="go">${back}</button>` : ""}
        ${inCoach ? '<button type="button" class="bear-guide-link" data-guide="ask">Ask Bear</button>' : ""}
      </div>`;
  }

  // Bear stays on screen through the lesson: in the chat, the card sits at the top; with the chat closed (reading notes,
  // doing cards), he's in the coach card beside them, saying exactly what to do.
  let coachBuddy = null, said = "";
  function renderGuide() {
    // Lesson mode: the app pared down to what the step needs, with Back as the one way out (bear-chat.css body.bear-lesson).
    const inLesson = Boolean(guide && launcher);
    document.body.classList.toggle("bear-lesson", inLesson);
    // Bear sets the size: a lesson is full screen, a quick question a window. The button still toggles in between.
    if (panel && inLesson !== wasLesson) setFull(inLesson);
    wasLesson = inLesson;
    if (inLesson && !leaveBtn) {
      leaveBtn = document.createElement("button");
      leaveBtn.type = "button";
      leaveBtn.className = "bear-lesson-back";
      leaveBtn.setAttribute("aria-label", "Back, leave the lesson");
      leaveBtn.innerHTML = `${svg("back")}<span>Back</span>`;
      leaveBtn.addEventListener("click", askStop);
      document.body.appendChild(leaveBtn);
    }
    if (!inLesson) {
      leaveBtn?.remove();
      leaveBtn = null;
      if (stopAsk?.open) stopAsk.close();
    }
    if (els?.slot) { if (guide) els.slot.innerHTML = `<div class="bear-guide" role="region" aria-label="Your lesson">${guideHtml(false)}</div>`; else paintLessonBar(); }
    const showCoach = Boolean(guide && launcher && (!panel || panel.hidden));
    document.body.classList.toggle("bear-guiding", showCoach);
    if (guide && !ticker) ticker = setInterval(tick, 1000);
    if (!guide && ticker) { clearInterval(ticker); ticker = null; }
    if (!showCoach) {
      document.body.style.removeProperty("--coach-room");
      coachBuddy?.destroy?.();
      pill?.remove();
      pill = coachBuddy = null;
      said = "";
      return;
    }
    if (!pill) {
      pill = document.createElement("aside");
      pill.className = "bear-coach";
      pill.setAttribute("aria-label", "Your lesson with Bear");
      pill.innerHTML = `<span class="bear-coach-sprite" aria-hidden="true"></span><div class="bear-guide bear-coach-card"></div>
        <p class="sr-only" aria-live="polite" data-coach-say></p>`;
      document.body.appendChild(pill);
      if (window.BearMascot) coachBuddy = new window.BearMascot(pill.querySelector(".bear-coach-sprite"), { scale: 1.6, anim: "idle" });
    }
    pill.querySelector(".bear-coach-card").innerHTML = guideHtml(true);
    if (said !== step().text) pill.querySelector("[data-coach-say]").textContent = said = step().text; // read out once per step
    tick();
    // Room under the page and the notes to scroll their last lines clear of the card (bear-chat.css --coach-room).
    document.body.style.setProperty("--coach-room", `${pill.offsetHeight + 24}px`);
  }

  // Back asks first: a lesson stopped by a stray tap is a lesson lost.
  let leaveBtn = null, stopAsk = null, stopBuddy = null, wasLesson = false;
  // Escape on the question means Keep going: the dialog cancels itself, but app.js and the paper viewer mustn't also
  // close what's under it. Capture on window runs before theirs; no preventDefault, so the dialog still closes.
  addEventListener("keydown", (e) => { if (e.key === "Escape" && stopAsk?.open) e.stopPropagation(); }, true);
  function askStop() {
    if (!guide) return;
    if (!stopAsk) {
      stopAsk = document.createElement("dialog");
      stopAsk.className = "bear-stop";
      stopAsk.setAttribute("aria-labelledby", "bearStopTitle");
      stopAsk.setAttribute("aria-describedby", "bearStopLeft");
      stopAsk.innerHTML = `<span class="bear-stop-sprite" aria-hidden="true"></span>
        <h2 id="bearStopTitle">Are you sure you want to stop now?</h2>
        <p id="bearStopLeft"></p>
        <div class="bear-stop-actions">
          <button type="button" class="bear-guide-done" data-stop="keep" autofocus>Keep going</button>
          <button type="button" class="bear-guide-link" data-stop="stop">Stop the lesson</button>
        </div>`;
      document.body.appendChild(stopAsk);
      if (window.BearMascot) stopBuddy = new window.BearMascot(stopAsk.querySelector(".bear-stop-sprite"), { scale: 1.6, anim: "sad" });
      stopAsk.addEventListener("click", (e) => {
        const act = e.target.closest("[data-stop]")?.dataset.stop;
        if (act === "keep" || e.target === stopAsk) stopAsk.close(); // a tap on the backdrop keeps going too
        if (act === "stop") { stopAsk.close(); stopLesson(); }
      });
    }
    const left = guide.steps.length - guide.at;
    stopAsk.querySelector("#bearStopLeft").textContent = `You're on step ${guide.at + 1} of ${guide.steps.length}${left > 1 ? `, ${left - 1} to go after this one` : ", the last one"}.`;
    stopAsk.showModal();
  }
  function stopLesson() {
    guide = null;
    saveGuide();
    document.querySelectorAll(".bear-picked").forEach((g) => g.classList.remove("bear-picked"));
    window.closeFullNotes?.();
    renderGuide();
    (panel && !panel.hidden ? els.input : launcher)?.focus(); // Back, which had focus, is gone
  }

  function startGuide(e) {
    if (lesson) lessonEnd(false); // one at a time
    const now = Date.now();
    guide = { title: e.title, steps: e.steps, at: 0, startedAt: now, stepAt: now };
    saveGuide();
    renderGuide();
    // No choices to make: a moment to read Bear's line, then he takes them to the first place.
    const mine = guide;
    setTimeout(() => { if (guide === mine && mine.at === 0) goStep(step()); }, 1500);
  }

  function insertReview(e) {
    if (!guide) return;
    const add = [{ kind: "read", chapter: e.chapter, outcome: e.outcome, title: e.title, minutes: 3,
      text: `Go back over these in the ${e.title} notes: ${e.points.join("; ")}.` }];
    if (e.example) add.push({ kind: "example", chapter: e.chapter, outcome: e.outcome, title: e.title, minutes: 5,
      text: `A worked example on ${e.title}, then one like it for you to try.` });
    guide.steps.splice(guide.at + 1, 0, ...add);
    saveGuide();
    renderGuide();
  }

  // Bear's course map names a subsection bio13-s1; the app's outcome for it is bio13-s1-core. Exact match first.
  function appOutcome(chapter, sub) {
    const los = (typeof SUBJECTS !== "undefined" ? SUBJECTS.find((c) => c.id === subject) : null)
      ?.chapters.find((c) => c.id === chapter)?.learningOutcomes || [];
    return (los.find((lo) => lo.id === sub) || los.find((lo) => lo.id.startsWith(`${sub}-`)))?.id || sub;
  }

  // Takes the student to the step's place. App functions are app.js globals (classic scripts share them).
  function goStep(x) {
    if (x.kind === "recall" || x.kind === "example") {
      window.closeFullNotes?.();
      open();
      if (x.kind === "example") send(`Show me a worked example on ${x.title}.`, guideNote(), true);
      else {
        // Bear asks specific questions on what they just read (system-prompt.txt), once per step: never "everything you remember".
        // Asked = his question boxes are in the chat after the request; a lost request (New chat, reload) asks again.
        const ask = `Quiz me on ${x.title}.`;
        const i = items.findLastIndex((m) => m.role === "user" && m.content === ask);
        const arrived = i >= 0 && items.slice(i + 1).some((m) => m.extras?.some((e) => e.type === "questions"));
        if (!arrived && !(busy && i >= 0 && i === items.length - 1)) { // not while that very ask is on its way
          send(ask, { note: `[Guided study, step ${guide.at + 1} of ${guide.steps.length}: recall on ${x.title} (${x.outcome}). ` +
            "Ask your recall questions now; don't mark anything yet.]" }, true);
        }
        els.input.focus();
      }
      return;
    }
    close();
    window.closeFullNotes?.();
    if (x.kind === "test") {
      const chapterOf = (o) => guide.steps.find((y) => y.outcome === o)?.chapter || x.chapter;
      return window.startOutcomeTest?.((x.outcomes || []).map((o) => appOutcome(chapterOf(o), o)), x.minutes);
    }
    const hash = { read: "#notes", cards: "#flashcards", exam: "#exam" }[x.kind];
    const then = () => {
      if (x.kind === "read") window.openChapterNotes?.(x.chapter, appOutcome(x.chapter, x.outcome));
      if (x.kind === "cards") window.openOutcomeFromOverview?.(x.chapter, appOutcome(x.chapter, x.outcome));
      if (x.kind === "exam") { window.setExamView?.("chapter"); window.selectChapterFromOverview?.(x.chapter); pickExam(); }
    };
    if (location.hash === hash) then();
    else { addEventListener("hashchange", () => setTimeout(then), { once: true }); location.hash = hash; }
  }

  // Bear picks the question: the first one the chapter view shows (already filtered to their level), highlighted.
  function pickExam(tries = 0) {
    const body = document.querySelector('[id^="exam-body-"]');
    if (!body) { if (tries < 50) setTimeout(() => pickExam(tries + 1), 200); return; } // the exam bank may still be loading
    const group = body.closest(".exam-group") || body;
    document.querySelectorAll(".bear-picked").forEach((g) => g.classList.remove("bear-picked"));
    group.classList.add("bear-picked");
    const x = step();
    if (x?.kind === "exam") { // marked against this question's own scheme (markExam), and Bear is told which it is
      x.question = body.id.slice("exam-body-".length);
      saveGuide();
      renderGuide(); // its Mark it button
    }
    pickedAt = Date.now();
    group.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  // The exam view is drawn again when its answer spaces arrive: put the highlight back (and the scroll, if just picked).
  let pickedAt = 0;
  document.addEventListener("bb:exam-rendered", () => {
    const id = guide && step()?.kind === "exam" && step().question;
    const group = id && document.getElementById(`exam-body-${id}`)?.closest(".exam-group");
    if (!group) return;
    group.classList.add("bear-picked");
    if (Date.now() - pickedAt < 4000) group.scrollIntoView({ block: "start" });
  });

  function advance() {
    if (!guide) return;
    if (step().kind === "test" || guide.at + 1 >= guide.steps.length) {
      guide = null;
      saveGuide();
      items.push({ role: "assistant", content: "That's the session done. Want me to plan the next one?" });
      save();
      open();
      render();
      return;
    }
    guide.at++;
    guide.stepAt = Date.now();
    saveGuide();
    renderGuide();
    goStep(step()); // Bear takes them to the next place, the end test included
  }

  // Marking during a lesson keeps the lesson's tag, so guide_review can add steps (bear.ts GUIDE_TAG).
  const GUIDE_TAG_NOTE = "[Guided study, step: marking the exam question]";
  // What Bear is told about where the student is, on each message they send during guided study.
  function guideNote() {
    const x = step();
    if (!x) return null;
    const where = `[Guided study, step ${guide.at + 1} of ${guide.steps.length}: ${x.text}`;
    if (x.kind === "recall") return { note: `${where} Recall on ${x.title} (${x.outcome}); their answers come from your question boxes. If this message is answers, mark them; otherwise just answer it.]` };
    if (x.kind === "exam") return { note: `${where} The question is ${x.question || "the first in the chapter's exam view"}.]` };
    return { note: `${where}]` };
  }

  // The end test's score comes back here (app.js saveTestResult); Bear says what it means once the test screen closes.
  let afterTest = false;
  document.addEventListener("bb:test-saved", (e) => {
    if (!guide || step()?.kind !== "test" || !e.detail?.guided || !launcher) return;
    const studied = [...new Set(guide.steps.filter((x) => x.outcome).map((x) => x.title))];
    const percent = Number(e.detail.percent) || 0;
    const took = Math.round((Date.now() - guide.startedAt) / 60000);
    guide = null;
    saveGuide();
    renderGuide();
    afterTest = true;
    send(`I got ${percent}% on the end test.`, { note: `[Guided study finished after ${took} min. End test on ${studied.join(", ")}: ${percent}%. ` +
      "Tell them in a few lines how much of what they set out to learn that is, what to go back over, and offer to plan the next session.]" }, true);
  });
  // "New test" closes the screen and opens another straight after: only reopen if no test is showing then.
  document.addEventListener("bb:test-closed", () => setTimeout(() => {
    if (afterTest && launcher && !document.body.classList.contains("test-open")) { afterTest = false; open(); }
  }));

  // Bear marks a past-paper question the student typed on (app.js examAnswersFor), on Sonnet, against its own scheme.
  async function markExam(id) {
    if (!launcher) return;
    // The answer spaces and the question have to be loaded to read what was typed (Mark it can come after a reload);
    // Bear looks busy meanwhile, so the button doesn't seem dead.
    open();
    if (!busy) render(true);
    await Promise.all([window.loadExamAreas?.(subject),
      window.examPackReady && !window.examPackReady(subject) ? window.requestExamPack?.(subject) : null]);
    const q = window.examAnswersFor?.(id);
    if (!launcher) return;
    if (!q) return render(busy, busy ? "" : "That question couldn't be loaded just now. Try Mark it again in a moment.");
    const filled = q.answers.filter((a) => a.text.trim()).map((a) => ({ label: a.label, text: a.text.trim().replace(/\s+/g, " ") }));
    if (!filled.length) return render(false, "Type your answers into the spaces on the paper first, then press Mark it.");
    const { texts, cut } = shareOut(filled, MAX_CHARS - 60 - `Mark my answers to ${q.source}.`.length);
    const body = filled.map((a, i) => `\n${a.label}: ${texts[i]}`).join("");
    send(`Mark my answers to ${q.source}.${body}`, {
      note: `[Marking: exam question ${q.id} (${q.source}), ${q.total} marks. get_section with id "${q.id}" and kinds ["exam"] ` +
        "gives every part's marking scheme. " + (q.byArea ? "The spaces are numbered in the order printed on the paper, part by part: match them to the parts in that order. " : "") +
        `Give the marks for each part and the total out of ${q.total}, and say exactly what lost each mark, in the marking scheme's words.` +
        (cut.length ? ` ${cut.join(", ")} ${cut.length === 1 ? "was" : "were"} too long for one message and end at "…": mark what's there, don't take marks off for the missing end, and tell them it was cut.` : "") + "]" +
        (guide ? ` ${GUIDE_TAG_NOTE}` : ""),
      mark: true,
    }, true);
  }
  // Every answer gets a fair share of one message: short ones whole, the long ones cut to what's left, never dropped.
  function shareOut(answers, budget) {
    let left = budget - answers.reduce((t, a) => t + a.label.length + 3, 0), n = answers.length;
    const texts = [], cut = [];
    for (const i of [...answers.keys()].sort((a, b) => answers[a].text.length - answers[b].text.length)) {
      const share = Math.max(40, Math.floor(left / n--)), text = answers[i].text;
      texts[i] = text.length <= share ? text : `${text.slice(0, share - 1)}…`;
      if (texts[i] !== text) cut.push(answers[i].label);
      left -= texts[i].length;
    }
    return { texts, cut };
  }
  document.addEventListener("click", (e) => {
    const id = e.target.closest?.("[data-mark-exam]")?.dataset.markExam;
    if (id) markExam(id);
  });

  document.addEventListener("click", (e) => {
    const act = e.target.closest?.("[data-guide]")?.dataset.guide;
    if (!act || !guide) return;
    if (act === "go") goStep(step());
    // The Done pressed must be this step's: a double-click can't skip the next one.
    // The Done pressed must be this step's, and not a double-click's second click (it lands on the next step's Done).
    if (act === "done" && e.detail <= 1 && Number(e.target.closest("[data-at]")?.dataset.at) === guide.at) advance();
    if (act === "mark" && step().question) markExam(step().question);
    if (act === "ask") step()?.kind === "recall" ? goStep(step()) : open(); // a recall step (after a reload) still gets its questions
  });

  // ── Lessons (lessons/*.js, drafts/lessons/) ──
  // Bear's teaching is written in the lesson file and shown at once, with its pictures; the model only answers what the
  // student types at a step and marks the lesson's boxes (on Sonnet), told the step's aim and model answer. One step at
  // a time: Carry on moves on. Kept for the tab, so a reload carries on. Starts from a chip in an empty chat.
  const LESSONS = window.BarebonesLessons?.LESSONS || {}; // lessons/index.js
  const lessonKey = `bb_bear_lesson_${subject}`;
  let lesson = (() => {
    try {
      const l = JSON.parse(sessionStorage.getItem(lessonKey) || "null");
      return l && LESSONS[l.id] && Number.isInteger(l.at) && Number.isFinite(l.startedAt)
        ? { xp: 0, streak: 0, best: 0, right: 0, asked: 0, missed: [], ...l } : null; // a lesson from before the rewards
    } catch { return null; }
  })();
  const saveLesson = () => (lesson ? sessionStorage.setItem(lessonKey, JSON.stringify(lesson)) : sessionStorage.removeItem(lessonKey));
  // The voice clips' list is optional: a lesson without it (or offline) is just silent.
  const lessonAssets = (id) => Promise.all([...LESSONS[id].files.map(asset), LESSONS[id].audio && asset(LESSONS[id].audio).catch(() => {})]);
  const lessonData = () => (lesson ? window.BEAR_LESSONS?.[lesson.id] : null);
  const lessonStep = () => lessonData()?.steps[lesson.at];
  // Run tracker (lesson-tracker.js): active time on each step and how each answer went, for real timings per lesson
  // and to show a question that's too hard or unclear. Never the typed answer. A tracker fault mustn't touch the
  // lesson, so every call goes through track(); a lesson from before the tracker (no run) isn't tracked.
  const tracker = (() => {
    try {
      return window.BarebonesLessonTracker?.startLessonTracker({
        send: (payload) => window.BarebonesAuth.recordLessonEvents(payload), // throws when not there: the queue waits
        // Hidden or closing: a request the browser finishes after the page is gone (false when it can't start one).
        sendKeepalive: (payload) => Boolean(window.BarebonesAuth?.recordLessonEventsKeepalive?.(payload)),
        getUserId: () => window.BarebonesAuth?.getSession?.()?.user?.id || null,
        // Active only while the lesson is on screen: the tab shown and Bear's panel open (closing it leaves the lesson set).
        isVisible: () => document.visibilityState === "visible" && Boolean(panel) && !panel.hidden,
      }) || null;
    } catch { return null; }
  })();
  function track(fn, ...args) { try { if (tracker && lesson?.run) return tracker[fn](...args); } catch { /* never the lesson's problem */ } }
  const trackStep = (x, attempt = 1) => ({ stepId: x.id, part: x.part || 1, kind: x.task.type, attempt });

  // A step's words as the stage shows them: paragraphs one at a time, and a choice step's closing question moved into
  // the card. The voice reads the same split, so what's heard is what's on screen.
  function stageText(x, content) {
    const beats = content.trim().split(/\n{2,}/);
    const qm = x.task.type === "choice" && !x.task.prompt ? beats.at(-1).match(/(^|[.!:]\s+)([^.!:]*\?)\s*$/) : null;
    if (qm) { const rest = beats.at(-1).slice(0, qm.index + qm[1].length).trim(); if (rest) beats[beats.length - 1] = rest; else beats.pop(); }
    return { beats, ask: qm ? qm[2] : "" };
  }

  // ── Bear's voice (trial) ── Recorded clips of the lesson's fixed text (scripts/lesson_audio.py, Phonon 31m), filed
  // by a key of the exact text: a line with no clip, such as Bear's live replies, is simply silent.
  const VOICE_KEY = "bb_bear_voice";
  let voiceAudio = null, voiceQueue = [], voiceLines = [], voiceBlocked = false;
  // FNV-1a over UTF-16 code units, as audioKey() in scripts/lesson-audio-texts.mjs.
  function audioKey(text) {
    let h = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, "0");
  }
  const voiceClips = () => (lesson ? window.BEAR_AUDIO?.[lesson.id] : null);
  function voiceName() {
    const a = voiceClips(), ids = a ? Object.keys(a.voices) : [];
    if (!ids.length) return null;
    const v = localStorage.getItem(VOICE_KEY);
    return v === "off" ? "off" : ids.includes(v) ? v : ids[0];
  }
  function voiceStop() {
    voiceQueue = [];
    voiceAudio?.pause();
    voiceBlocked = false;
    paintVoice();
  }
  // Say these lines in order, cutting off whatever was playing.
  function say(lines) {
    voiceLines = lines.filter(Boolean);
    voiceStop();
    const a = voiceClips(), v = voiceName();
    if (!a || !v || v === "off") return;
    voiceQueue = voiceLines.map((t) => audioKey(t.trim())).filter((k) => a.clips[k]?.[v]).map((k) => `./lessons/audio/${lesson.id}/${v}/${k}.mp3`);
    voiceNext();
  }
  function voiceNext() {
    const src = voiceQueue.shift();
    if (!src) return paintVoice();
    if (!voiceAudio) {
      voiceAudio = new Audio();
      voiceAudio.addEventListener("ended", voiceNext);
      voiceAudio.addEventListener("error", voiceNext);
      voiceAudio.addEventListener("pause", paintVoice);
      voiceAudio.addEventListener("playing", paintVoice);
    }
    voiceAudio.src = src;
    // Browsers refuse sound until the page has been tapped (a lesson opened from a link): the button offers it instead.
    // Only NotAllowedError is that refusal: a clip cut off by the next one (AbortError) or a bad file (the error event) isn't.
    voiceAudio.play().catch((e) => { if (e.name !== "NotAllowedError") return; voiceQueue = []; voiceBlocked = true; paintVoice(); });
  }
  // What the stage just put up: the newest paragraph, then the question once the last paragraph is out.
  function voiceStep() {
    const x = lessonStep();
    if (!x) return;
    const item = items.find((m, i) => i >= lesson.from && m.step);
    const { beats, ask } = stageText(x, item?.content ?? x.say), t = x.task;
    const shown = Math.min(lesson.beat ?? 0, beats.length - 1);
    const task = t.type === "questions" ? t.questions : t.type === "next" ? [] : [t.prompt || ask];
    say([beats[shown], ...(shown >= beats.length - 1 ? task : [])]);
  }
  function voiceButton() {
    const ids = Object.keys(voiceClips()?.voices || {}), v = voiceName();
    if (voiceBlocked) { voiceBlocked = false; return say(voiceLines); } // the tap the browser wanted
    const next = v === "off" ? ids[0] : ids[ids.indexOf(v) + 1] || "off";
    localStorage.setItem(VOICE_KEY, next);
    say(voiceLines); // again, in the new voice (or silence)
  }
  function paintVoice() {
    const b = els?.slot?.querySelector(".bl-voice"), a = voiceClips(), v = voiceName();
    if (!b) return;
    b.hidden = !a || !v;
    if (b.hidden) return;
    const name = v === "off" ? "Voice off" : voiceBlocked ? "Tap to hear Bear" : a.voices[v];
    b.querySelector("span").textContent = name;
    b.classList.toggle("is-off", v === "off");
    b.classList.toggle("is-blocked", voiceBlocked);
    b.classList.toggle("is-speaking", Boolean(voiceAudio && !voiceAudio.paused && v !== "off"));
    b.setAttribute("aria-label", voiceBlocked ? "Play Bear's voice" : `Bear's voice: ${name}. Change voice`);
  }

  // A refresher needs every marked round and the exam to say which steps teach each question (LESSONS.md, the refresher).
  function canRefresh(id) {
    const qs = (window.BEAR_LESSONS?.[id]?.steps || []).filter((x) => x.task?.type === "questions");
    return LESSONS[id]?.kind !== "test" && qs.length > 0
      && qs.every((x) => Array.isArray(x.task.teaches) && x.task.teaches.length === x.task.questions.length);
  }
  const modesHtml = (e) => `<div class="bear-extra bl-modes">
      <button type="button" class="bl-mode" data-lesson-mode="full" data-lesson-id="${esc(e.id)}"><b>Full lesson</b><span>Everything from the start${LESSONS[e.id].minutes ? `, about ${Number(LESSONS[e.id].minutes)} minutes` : ""}.</span></button>
      <button type="button" class="bl-mode" data-lesson-mode="refresh" data-lesson-id="${esc(e.id)}"><b>Refresher</b><span>The marked questions first. I teach only what you miss.</span></button></div>`;

  // mode: "full" or "refresh"; none yet, Bear asks first (in the chat, before the lesson's own screen).
  async function lessonStart(id, mode) {
    if (!LESSONS[id] || busy) return;
    try { await lessonAssets(id); } catch { lessonFailed = id; return render(false, "The lesson couldn't load."); }
    lessonFailed = "";
    if (guide) { guide = null; saveGuide(); renderGuide(); } // one at a time; its exit settles before full screen goes on
    dropStageBear();
    panel?.classList.remove("bl-asking");
    gen++;
    queued = [];
    const title = LESSONS[id].title.toLowerCase();
    if (!mode && canRefresh(id)) {
      if (lesson) { track("endRun", "stopped"); voiceStop(); lesson = null; saveLesson(); } // a lesson under way stops here
      showLessonChat = false;
      items = [{ role: "user", content: `Start the ${title} lesson.` },
        { role: "assistant", content: "Before we start: the whole lesson, or a refresher?\n\nPick the refresher if you know some of this already. You go straight to the marked questions, and I teach only the parts you get wrong. Have your copybook and a pen ready either way.", extras: [{ type: "lessonmode", id }] }];
      save();
      setFull(false);
      render();
      return els.log.querySelector(".bl-mode")?.focus();
    }
    const refresh = mode === "refresh" && canRefresh(id);
    items = [{ role: "user", content: `Start the ${title} ${refresh ? "refresher" : "lesson"}.` }]; // the chat opens on a student turn
    const now = Date.now();
    showLessonChat = false;
    let run = null; // a lesson already under way is closed as stopped first
    try { run = tracker?.startRun({ lessonId: id, lessonV: window.BarebonesLessonTracker.lessonVersion(id, LESSONS[id].files), sim: simMode, refresh }) || null; } catch { /* untracked */ }
    lesson = { id, at: 0, wait: "next", startedAt: now, stepAt: now, times: {}, xp: 0, streak: 0, best: 0, right: 0, asked: 0, missed: [], run };
    if (refresh) { // the marked rounds and the exam, in order; the steps behind a missed question join after its round
      lesson.mode = "refresh";
      lesson.queue = window.BEAR_LESSONS[id].steps.flatMap((x, n) => (x.task.type === "questions" ? [n] : []));
      lesson.qi = 0;
      lesson.at = lesson.queue[0];
    }
    seenN = 0; // all of it is new
    setFull(true);
    lessonShow();
    focusIn(); // the stage's Continue: the chat bar it would otherwise go to is hidden
  }

  // Bear's lines for the step, its picture and what the student does next.
  function lessonShow() {
    const x = lessonStep(), t = x.task, extras = [], redo = lesson.back != null;
    lesson.from = items.length; // the stage shows this step's items only
    lesson.beat = 0; // its paragraphs come one at a time
    lesson.answerAt = null;
    const again = lesson.mode === "refresh" && lesson.queue.slice(0, lesson.qi).includes(lesson.at); // its second go
    track("showStep", trackStep(x, redo || again ? 2 : 1));
    if (x.milestone && !redo) items.push({ role: "mile", kind: x.milestone, ...lessonStats() });
    if (x.visual) extras.push({ type: "visual", id: x.visual.id, frame: x.visual.frame || 1 });
    if (x.img) extras.push({ type: "img", ...x.img });
    if (t.type === "choice") extras.push({ type: "choices", title: t.prompt || "", options: t.options.map((o) => o.text), step: x.id, answer: x.unscored ? -1 : t.options.findIndex((o) => o.right) }); // the opening check is never marked
    // A refresher skips the teaching, so a round's own lines ("use the rule you just learned", "Round 2") don't fit.
    const round = lesson.mode === "refresh" && /^round/.test(x.id)
      ? lesson.queue.slice(0, lesson.qi + 1).filter((i) => /^round/.test(lessonData().steps[i].id)).length : 0;
    if (t.type === "questions") extras.push({ type: "questions", title: round ? `Round ${round}` : t.title, questions: t.questions, lesson: x.id });
    const say = round ? `Marked round ${round}. Notes closed: answer what you can. I'll mark it, then teach only the parts you miss.` : x.say;
    items.push({ role: "assistant", content: redo ? "One you missed earlier. Second go:"
      : again ? `That one slipped again, so here it is once more.\n\n${say}` : say, extras, step: true });
    if (t.type === "type") items.push({ role: "assistant", content: t.prompt }); // the question after the picture
    lesson.wait = { next: "next", choice: "choice", type: "type", questions: "boxes" }[t.type];
    save();
    saveLesson();
    render();
    els.log.scrollTop = 0; // a new step starts at the top of the stage
    voiceStep();
    if (x.milestone && !redo) confetti();
  }

  // A tapped option gets its own written reply, no model call.
  function lessonPick(at, k, i) {
    const box = items[at]?.extras?.[k], x = lessonStep();
    if (busy || !lesson || box?.type !== "choices" || box.picked != null || box.step !== x?.id) return;
    const o = x.task.options[i];
    if (!o) return;
    box.picked = i;
    // A prediction with no right option gets no verdict; a miss comes back before the exam question (Duolingo's review).
    const verdict = box.answer >= 0 ? (i === box.answer ? "right" : "not") : null;
    const real = x.task.options.findIndex((opt) => opt.right); // an unscored check still has a right option: record it
    track("pick", i, verdict ?? (real >= 0 ? (i === real ? "right" : "not") : null));
    if (verdict === "not" && lesson.back == null) lesson.missed.push(x.id);
    const xp = award(verdict, lesson.back != null ? 5 : 10);
    lesson.answerAt = items.length;
    items.push({ role: "user", content: o.text }, { role: "assistant", content: o.reply, ...(verdict && { verdict }) });
    lesson.wait = "next";
    fxKey = `${at}.${k}`;
    save();
    saveLesson();
    render();
    fxKey = "";
    els.log.querySelector(".ls-feedback")?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
    say([o.reply]);
    celebrate(verdict, xp);
  }

  function lessonNext() {
    if (!lesson || busy || lesson.wait !== "next") return;
    if (!lessonStep()) return lessonAssets(lesson.id).then(() => render(), () => render(false, "The lesson couldn't load. Check your connection."));
    const now = Date.now(), x = lessonStep();
    track("leaveStep");
    lesson.times[x.id] = (lesson.times[x.id] || 0) + (now - lesson.stepAt);
    lesson.stepAt = now;
    const steps = lessonData().steps, missed = (lesson.missed || []).map((id) => steps.findIndex((s) => s.id === id)).filter((n) => n >= 0);
    if (lesson.mode === "refresh") {
      if (x.task.type === "questions") { // teach what this round missed (all of its steps when the marking can't be read)
        const miss = lesson.marked?.at === lesson.at && lesson.marked.missed ? lesson.marked.missed : x.task.questions.map((_, i) => i);
        const ids = new Set(miss.flatMap((i) => x.task.teaches?.[i] || []));
        // A step taught earlier in this refresher comes back for a second go; one still to come isn't added twice.
        const ahead = lesson.queue.slice(lesson.qi + 1);
        lesson.queue.splice(lesson.qi + 1, 0, ...steps.flatMap((s, n) => (ids.has(s.id) && !ahead.includes(n) ? [n] : [])));
        lesson.marked = null;
      }
      lesson.qi++;
      if (lesson.qi >= lesson.queue.length) return lessonEnd(true);
      lesson.at = lesson.queue[lesson.qi];
      return lessonShow();
    }
    if (lesson.back != null) { // in the redo round
      lesson.redo.shift();
      if (lesson.redo.length) lesson.at = lesson.redo[0];
      else { lesson.at = lesson.back; lesson.back = null; lesson.redo = null; lesson.missed = []; }
    } else {
      let n = lesson.at + 1;
      if (steps[n]?.redo && missed.length) { // the ones they missed, once more, before the exam question
        lesson.back = n;
        lesson.redo = missed;
        lesson.at = missed[0];
      } else lesson.at = n;
    }
    if (lesson.at >= steps.length) return lessonEnd(true);
    lessonShow();
  }

  // Done: how long it took, overall and per half (time on each step, a break included, is in the console).
  function lessonEnd(done) {
    if (!lesson) return;
    track("endRun", done ? "done" : "stopped");
    if (done) {
      const steps = lessonData().steps, mins = (ms) => { const m = Math.max(1, Math.round(ms / 60000)); return `${m} minute${m === 1 ? "" : "s"}`; };
      const part = (p) => steps.filter((x) => x.part === p).reduce((t, x) => t + (lesson.times[x.id] || 0), 0);
      console.table(Object.fromEntries(steps.map((x) => [x.id, { seconds: Math.round((lesson.times[x.id] || 0) / 1000) }])));
      items.push({ role: "mile", kind: "end", next: window.BarebonesLessons?.next?.(lesson.id) || null, ...lessonStats() },
        { role: "assistant", content: lesson.mode === "refresh" ? `That's the refresher done: ${mins(Date.now() - lesson.startedAt)} in all.`
          : `That's the ${LESSONS[lesson.id]?.kind === "test" ? "test" : "lesson"} done: ${mins(Date.now() - lesson.startedAt)} in all (first half ${mins(part(1))}, second half ${mins(part(2))}).` });
    } else {
      items.push({ role: "assistant", content: "Lesson stopped." });
    }
    voiceStop();
    lesson = null;
    dropStageBear();
    panel?.classList.remove("bl-asking");
    saveLesson();
    save();
    render();
    if (done) confetti();
  }

  // What Bear is told at a step: its aim and model answer when they're answering it, otherwise to keep it short.
  function lessonNote(answering) {
    const x = lessonStep();
    if (!x) return "";
    const where = `[Lesson: ${lessonData().title}, step ${x.id}.`;
    return answering && x.task.note ? `${where} ${x.task.note} The app moves the lesson on, not you: don't start guided study or set other work.]`
      : `${where} They're asking about this step: answer briefly, then they carry on.]`;
  }

  // The bar stays put between renders, so the fill slides and the numbers count up (Duolingo's close / progress / XP row).
  const FLAME = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-4 2-5 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>';
  function paintLessonBar(bump = false) {
    const slot = els?.slot, d = lessonData();
    if (!slot) return;
    if (!lesson || !d) { slot.innerHTML = ""; return; } // also clears a finished guided-study card
    let head = slot.querySelector(".bl-head");
    if (!head) {
      slot.innerHTML = `<div class="bear-guide bl-head" role="region" aria-label="Your lesson"><div class="bl-bar">
        <button type="button" class="bl-x" data-act="lesson-stop" aria-label="Stop the lesson"><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
        <span class="bl-progress" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="100"><span class="bl-fill"></span></span>
        <span class="bl-streak" hidden title="Right answers in a row">${FLAME}<b></b></span>
        <span class="bl-xp" title="XP this lesson"><b>0</b> <small>XP</small></span>
        <button type="button" class="bl-voice" data-act="voice" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path class="bl-voice-box" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path class="bl-voice-on" d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/><path class="bl-voice-x" d="M16 9.5l5 5M21 9.5l-5 5"/></svg><span></span></button></div>
        <p class="bl-sub"></p></div>`;
      head = slot.querySelector(".bl-head");
    }
    const parts = Math.max(...d.steps.map((x) => x.part || 1));
    // In the redo round the bar holds where the lesson left off.
    const pct = lesson.mode === "refresh" ? Math.round((lesson.qi + (lesson.wait === "next" ? 1 : 0)) / lesson.queue.length * 100)
      : Math.round((lesson.back != null ? lesson.back : lesson.at + (lesson.wait === "next" ? 1 : 0)) / d.steps.length * 100);
    const fill = head.querySelector(".bl-fill"), bar = head.querySelector(".bl-progress");
    if (fill.style.width !== `${pct}%`) { fill.style.width = `${pct}%`; restart(fill, "is-moving"); }
    bar.setAttribute("aria-valuenow", pct);
    fill.classList.toggle("on-fire", lesson.streak >= 3);
    const streak = head.querySelector(".bl-streak"), was = Number(streak.querySelector("b").textContent) || 0;
    streak.hidden = lesson.streak < 2;
    streak.querySelector("b").textContent = lesson.streak;
    if (lesson.streak >= 2 && lesson.streak > was) restart(streak, "is-pop");
    countTo(head.querySelector(".bl-xp b"), lesson.xp);
    if (bump) restart(head.querySelector(".bl-xp"), "is-pop");
    head.querySelector(".bl-sub").innerHTML = `${esc(d.title)} · part ${d.steps[lesson.back ?? lesson.at]?.part || 1} of ${parts} · <b data-clock="bl">${mmss(Date.now() - lesson.startedAt)}</b>`;
    paintVoice();
  }
  // Play a one-shot animation class again.
  function restart(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function countTo(el, to) {
    if (!el) return;
    const from = Number(el.textContent) || 0;
    if (from === to || calm()) { el.textContent = to; return; }
    const t0 = performance.now(), ms = 600;
    const tick = (t) => { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  // ── Rewards: XP for answering, a streak for right ones in a row, nothing taken away for a miss ──
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let fxKey = "", cheerTimer = 0, seenN = null, mileBears = [], lessonFailed = "", showLessonChat = false;
  // exact: XP already scaled to the marks they got (marked boxes), so a "nearly" isn't halved again.
  function award(verdict, xp, exact = false) {
    if (!lesson || !verdict) return 0;
    lesson.asked++;
    const got = exact ? xp : verdict === "right" ? xp : verdict === "partly" ? Math.round(xp / 2) : 0;
    lesson.xp += got;
    lesson.right += verdict === "right" ? 1 : verdict === "partly" ? 0.5 : 0;
    const at = lessonStep()?.id; // per step, for a chapter test's score by lesson
    if (at) (lesson.score ||= {})[at] = verdict === "right" ? 1 : verdict === "partly" ? 0.5 : 0;
    if (verdict === "right") { lesson.streak++; lesson.best = Math.max(lesson.best, lesson.streak); }
    else if (verdict === "not") lesson.streak = 0;
    return got;
  }
  // A chapter test (LESSONS.md §19) scores each lesson it tests: [lesson id, marks got, questions].
  const byLesson = () => {
    const t = {};
    for (const x of lessonData()?.steps || []) for (const l of x.lessons || []) {
      const r = (t[l] ||= [l, 0, 0]);
      r[1] += lesson.score?.[x.id] || 0;
      r[2]++;
    }
    return Object.values(t);
  };
  const lessonStats = () => ({ xp: lesson.xp, acc: lesson.asked ? Math.round((lesson.right / lesson.asked) * 100) : 100,
    ...(LESSONS[lesson.id]?.kind === "test" && { test: true, byLesson: byLesson() }),
    best: lesson.best, mins: Math.max(1, Math.round((Date.now() - lesson.startedAt) / 60000)) });
  // After the render: the badge just drawn gets the sparks and the +XP; Bear claps.
  function celebrate(verdict, xp) {
    paintLessonBar(xp > 0);
    if (verdict !== "right" && verdict !== "partly") return;
    if (verdict === "right") {
      navigator.vibrate?.(30);
      buddy?.bear?.play("clap");
      stageBear?.play("clap");
      clearTimeout(cheerTimer);
      cheerTimer = setTimeout(() => { buddy?.bear?.play("idle"); stageBear?.play("idle"); }, 1600);
      restart(panel?.querySelector(".bear-mascot"), "bl-hop");
    }
    const badge = [...(els.log?.querySelectorAll(".bl-verdict") || [])].at(-1);
    if (calm() || !badge) return;
    const r = badge.getBoundingClientRect();
    if (xp) burst("bl-float", 1, () => ({ left: `${r.right + 24}px`, top: `${r.top}px` }), `+${xp} XP`);
    if (verdict === "right") burst("bl-spark", 16, (n) => {
      const a = (n / 16) * Math.PI * 2, d = 40 + Math.random() * 40;
      return { left: `${r.left + 14}px`, top: `${r.top + r.height / 2}px`, "--dx": `${Math.cos(a) * d}px`, "--dy": `${Math.sin(a) * d}px`, "--r": `${Math.random() * 360}deg` };
    });
  }
  const SPARK = ["var(--accent)", "var(--success)", "#f59e0b", "#3b82f6", "#ec4899"];
  function burst(cls, count, place, text = "", life = 1100) {
    for (let n = 0; n < count; n++) {
      const el = document.createElement("div");
      el.className = cls;
      el.setAttribute("aria-hidden", "true");
      if (text) el.textContent = text; else el.style.background = SPARK[n % SPARK.length];
      for (const [k, v] of Object.entries(place(n))) el.style.setProperty(k, v);
      document.body.append(el);
      setTimeout(() => el.remove(), life + 2600);
    }
  }
  function confetti() {
    if (calm()) return;
    burst("bl-confetti", 80, () => ({ left: `${Math.random() * 100}vw`, "--dx": `${(Math.random() - 0.5) * 160}px`, "--r": `${(Math.random() - 0.5) * 1080}deg`,
      "--t2": `${1.4 + Math.random() * 1.2}s`, "animation-delay": `${Math.random() * 0.5}s` }), "", 300);
  }
  const PRAISE = { right: ["Nice one!", "Spot on!", "Exactly!", "That's it!"], partly: ["Nearly there"], not: ["Not yet"] };
  const MARK = { right: "M5 10.5l3.2 3.2L15 7", partly: "M5.5 10h9", not: "M6.5 6.5l7 7M13.5 6.5l-7 7" };
  const verdictHtml = (v, at) => !PRAISE[v] ? "" : `<span class="bl-verdict is-${v}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${MARK[v]}" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${PRAISE[v][at % PRAISE[v].length]}</span>`;
  const scoreHtml = (sc) => `<div class="bl-score" role="img" aria-label="${Number(sc.got)} out of ${Number(sc.of)}"><svg class="bl-ring" viewBox="0 0 74 74" aria-hidden="true"><circle class="bg" cx="37" cy="37" r="30"/><circle class="fg" cx="37" cy="37" r="30" style="--off:${(188.5 * (1 - sc.got / sc.of)).toFixed(1)}"/></svg>
    <span class="bl-score-num"><b data-count="${Number(sc.got)}">${Number(sc.got)}</b><small>/${Number(sc.of)}</small></span></div>`;
  const mileHtml = (m) => `<div class="bl-mile" role="status"><div class="bl-mile-bear" aria-hidden="true"></div><h3>${m.kind === "end" ? (m.test ? "Test complete!" : "Lesson complete!") : "Halfway there!"}</h3>
    <div class="bl-stats"><div class="bl-stat xp"><span>Total XP</span><b data-count="${Number(m.xp)}">${Number(m.xp)}</b></div>
    <div class="bl-stat acc"><span>Accuracy</span><b>${Number(m.acc)}%</b></div>
    <div class="bl-stat time"><span>${m.kind === "end" ? "Minutes" : "Best run"}</span><b>${Number(m.kind === "end" ? m.mins : m.best)}</b></div></div>
    ${m.kind === "end" && m.best > 1 ? `<p class="bl-mile-note">Best run: ${Number(m.best)} right in a row.</p>` : ""}
    ${m.kind === "end" && m.test ? `<ul class="bl-scores">${(m.byLesson || []).filter(([l]) => LESSONS[l]).map(([l, got, of]) => `<li><span>${esc(LESSONS[l].title)}</span><b>${Number(got)} / ${Number(of)}</b>${got / of < 0.8 ? `<button type="button" class="ls-go" data-lesson-start="${esc(l)}">Go over this lesson</button>` : ""}</li>`).join("")}</ul>` : ""}
    ${m.kind === "end" && LESSONS[m.next] ? `<button type="button" class="ls-go bl-next" data-lesson-start="${esc(m.next)}">Next: ${LESSONS[m.next].kind === "test" ? "" : "lesson "}${esc(LESSONS[m.next].title)}</button>` : ""}</div>`;
  // ── The lesson stage: during a lesson the chat log gives way to one step at a time ──
  // A heading, then Bear's paragraphs one tap at a time (the picture after the first), then the question in its own
  // card, then Bear's feedback under it, then Continue. Earlier steps stay in the chat history the model sees, not on screen.
  let stageSeen = {}, stageBear = null, stageBearEl = null;
  function stageHtml(pending, error) {
    const d = lessonData(), x = lessonStep(), t = x.task;
    let from = lesson.from ?? items.findLastIndex((m) => m.step); // a lesson saved before the stage
    if (from > 0 && items[from - 1]?.role === "mile" && lesson.from == null) from--;
    const mileAt = items[from]?.role === "mile" ? from : -1;
    const stepAt = items.findIndex((m, i) => i >= from && m.step);
    const step = items[stepAt] || { content: x.say, extras: [] };
    const promptAt = t.type === "type" && items[stepAt + 1]?.role === "assistant" && !items[stepAt + 1].step ? stepAt + 1 : -1;
    const ansAt = lesson.answerAt ?? -1;
    const replyAt = ansAt >= 0 ? items.findIndex((m, i) => i > ansAt && m.role === "assistant") : -1;
    const reply = items[replyAt];
    const { beats, ask } = stageText(x, step.content); // a choice step's closing question moves into the card
    const redo = lesson.back != null;
    const shown = Math.min(lesson.beat ?? beats.length - 1, beats.length - 1);
    const done = shown >= beats.length - 1;
    // What's new since the last render arrives with motion; the rest stays still.
    const key = `${lesson.at}.${lesson.from}.${lesson.back ?? ""}`;
    const fresh = { step: stageSeen.key !== key, beat: stageSeen.key === key && shown > stageSeen.shown,
      task: done && !(stageSeen.key === key && stageSeen.done), fb: Boolean(reply) && !(stageSeen.key === key && stageSeen.fb) };
    stageSeen = { key, shown, done, fb: Boolean(reply) };
    if (done && t.type !== "next") track("taskShown"); // the question is up: the reading before it ends here (first call wins)
    const inCls = (on) => (on ? " ls-in" : "");

    const part = x.part || 1, partName = d.parts?.[part];
    const head = `<header class="ls-head${inCls(fresh.step)}"><div class="ls-bear" aria-hidden="true"></div><div class="ls-titles">
      <p class="ls-kicker">${redo ? "Review" : lesson.mode === "refresh" ? (x.task.type === "questions" ? "Refresher" : lesson.queue.slice(0, lesson.qi).includes(lesson.at) ? "Refresher · second go" : "Refresher · what you missed") : `Part ${part}${partName ? ` · ${esc(partName)}` : ""}`}</p>
      <h2 class="ls-title">${esc(x.title || d.title)}</h2></div></header>`;
    const pics = extrasHtml({ extras: (step.extras || []).filter((e) => e.type === "visual" || e.type === "img") }, stepAt);
    const body = (beats.length ? "" : pics ? `<div class="ls-pic${inCls(fresh.step)}">${pics}</div>` : "") + beats.slice(0, shown + 1).map((b, i) => `<div class="ls-beat${i < shown ? " is-read" : ""}${inCls(fresh.step ? i === 0 : fresh.beat && i === shown)}">${paragraphs(b)}</div>${i === 0 && pics ? `<div class="ls-pic${inCls(fresh.step)}">${pics}</div>` : ""}`).join("");

    let task = "";
    if (done && t.type !== "next") {
      const k = (step.extras || []).findIndex((e) => e.type === (t.type === "choice" ? "choices" : "questions"));
      const inner = t.type === "choice" && k >= 0 ? `${ask ? `<p class="ls-q">${esc(ask)}</p>` : ""}${choicesHtml(step.extras[k], stepAt, k)}`
        : t.type === "questions" && k >= 0 ? questionsHtml(step.extras[k], stepAt, k)
        : `<p class="ls-q">${esc(items[promptAt]?.content || t.prompt || "")}</p>${ansAt >= 0
          ? `<div class="ls-mine"><span>Your answer</span>${paragraphs(items[ansAt].content)}</div>`
          : `<label class="sr-only" for="lsAnswer">Your answer</label><textarea id="lsAnswer" class="ls-answer" rows="3" maxlength="${MAX_CHARS}" placeholder="Type your answer">${esc(lesson.draft || "")}</textarea>
            <button type="button" class="ls-check" data-act="lesson-check"${busy ? " disabled" : ""}>Check</button>`}`;
      task = `<section class="ls-task${inCls(fresh.task)}" aria-label="Your turn"><p class="ls-your">Your turn</p>${inner}</section>`;
    }
    const fb = reply ? `<section class="ls-feedback is-${reply.verdict || "info"}${inCls(fresh.fb)}">${reply.score ? scoreHtml(reply.score) : ""}${reply.verdict ? verdictHtml(reply.verdict, replyAt) : ""}
      <div class="ls-fb-text">${paragraphs(reply.content)}</div>${extrasHtml(reply, replyAt)}</section>${reply.support ? supportCard() : ""}` : "";
    // Anything else said at this step: questions asked from Ask Bear, and his answers.
    const skip = new Set([mileAt, stepAt, promptAt, ansAt, replyAt]);
    const aside = items.map((m, i) => i < from || skip.has(i) ? "" : m.role === "card" ? supportCard()
      : m.role === "user" ? `<div class="bear-msg from-student">${paragraphs(m.content)}</div>`
      : m.role === "assistant" ? `<div class="bear-msg from-bear">${paragraphs(m.content)}</div>${extrasHtml(m, i)}${m.support ? supportCard() : ""}` : "").join("");
    const stuck = lesson.wait === "answer" && !busy && !pending && !error && lastTurn() === "user";
    const status = pending ? `<p class="bear-status is-thinking"><span class="bear-pencil" aria-hidden="true">✎</span><span data-think>${THINKING[thinkAt]}</span></p>`
      : error ? `<p class="bear-status is-error">${esc(error)} <button type="button" data-act="retry">Try again</button></p>`
      : stuck ? `<p class="bear-status is-error">Bear didn't get to answer that. <button type="button" data-act="retry">Try again</button></p>` : "";
    const go = !done ? `<button type="button" class="ls-go" data-act="lesson-beat">Continue</button>`
      : lesson.wait === "next" && !pending && !error ? `<button type="button" class="ls-go${inCls(fresh.fb || (fresh.task && t.type === "next"))}" data-act="lesson-next">${esc(t.label || "Continue")}</button>` : "";
    const asking = panel.classList.contains("bl-asking");
    return `<div class="ls">${mileAt >= 0 ? (fresh.step ? `<div class="bl-new">${mileHtml(items[mileAt])}</div>` : mileHtml(items[mileAt])) : ""}${head}<div class="ls-body">${body}</div>${task}${fb}${aside}${status}
      <div class="ls-foot">${go}<button type="button" class="ls-ask" data-act="lesson-ask" aria-expanded="${asking}">${asking ? "Hide the question box" : "Ask Bear a question"}</button></div></div>`;
  }
  // Bear stands by the heading. The same sprite is moved in after each render, so his animation doesn't restart.
  function placeStageBear() {
    const slot = els.log.querySelector(".ls-bear");
    if (!slot || !window.BearMascot) return;
    if (!stageBearEl) {
      stageBearEl = document.createElement("div");
      stageBearEl.className = "ls-bear";
      stageBearEl.setAttribute("aria-hidden", "true");
      stageBear = new window.BearMascot(stageBearEl, { scale: 1.5, anim: "idle" });
    }
    slot.replaceWith(stageBearEl);
  }
  function dropStageBear() { stageBear?.destroy?.(); stageBear = stageBearEl = null; stageSeen = {}; }
  // The answer box at a typed step: the only way to answer it (the chat bar asks Bear about the step instead).
  function lessonCheck() {
    const box = els.log.querySelector(".ls-answer"), text = box?.value.trim() || "";
    if (!lesson || busy || lesson.wait !== "type") return;
    if (!text) return box?.focus();
    lesson.wait = "answer";
    lesson.answerAt = items.length;
    lesson.draft = "";
    track("answered"); // the time to answer stops at Check, not when the marking comes back
    saveLesson();
    send(text, { note: lessonNote(true) }, true); // auto: leaves the chat bar alone
  }
  function lessonBeat() {
    if (!lesson) return;
    lesson.beat = (lesson.beat ?? 0) + 1;
    track("beat");
    saveLesson();
    render();
    voiceStep();
    const smooth = calm() ? "auto" : "smooth";
    (els.log.querySelector(".ls-task.ls-in") || [...els.log.querySelectorAll(".ls-beat")].at(-1))?.scrollIntoView({ block: "nearest", behavior: smooth });
  }

  const REFRESH_ASK = " Refresher: start with [missed: 1, 3] (boxes not fully right, from 1) or [missed: none].";
  // Which questions (0-based) a refresher round missed: Bear's [missed: …] tag; else his "2. Wrong" lines; else, for one
  // question, its score. null when it can't be told, and then the round's steps are all taught.
  function missedOf(tag, reply, n, score) {
    // His marking lines first: the tag is a summary he sometimes miscounts (said 1, 3, 4 for (d) and (f) wrong).
    if (n === 1 && score) return score.got === score.of ? [] : [0]; // one box: its lines are mark points
    const said = new Map();
    for (const [, q, v] of reply.matchAll(/^[\s*_]*(\d{1,2})[.):][\s*_]*(right|correct|partly|partially|wrong|not yet|incorrect)\b/gim)) {
      if (!said.has(Number(q))) said.set(Number(q), /^(right|correct)$/i.test(v));
    }
    if (n === 1 && said.size) return [...said.values()].every(Boolean) ? [] : [0];
    if (said.size) return [...Array(n).keys()].filter((i) => said.get(i + 1) !== true);
    // Exam parts he labels (iii), (iv) or (c), (d): one per box, in order, each with a mark or a verdict.
    const parts = new Map();
    for (const [, label, rest] of reply.matchAll(/^[\s*_]*\(([a-h]|[ivx]{1,4})\)[\s*_]*([^\n]*)/gim)) {
      const m = rest.match(/(\d+)\s*\/\s*(\d+)/), v = rest.match(/\b(right|correct|partly|partially|wrong|not yet|incorrect)\b/i);
      if (!parts.has(label.toLowerCase()) && (m || v)) parts.set(label.toLowerCase(), m ? Number(m[1]) === Number(m[2]) : /^(right|correct)$/i.test(v[1]));
    }
    if (parts.size === n) return [...parts.values()].flatMap((ok, i) => (ok ? [] : [i]));
    if (tag != null) {
      if (/\bnone\b/i.test(tag)) return [];
      const qs = (tag.match(/\d+/g) || []).map(Number);
      // A number past the last box means he counted part labels, e.g. (iv) as 4: can't trust it.
      if (qs.length && qs.every((q) => q >= 1 && q <= n)) return [...new Set(qs)].map((q) => q - 1);
    }
    return null;
  }

  // The biggest got/of in Bear's marking is the total (the parts come first, out of less).
  function bestScore(text) {
    let best = null;
    for (const [, g, o] of text.matchAll(/(\d{1,3})\s*\/\s*(\d{1,3})\b/g)) {
      const got = Number(g), of = Number(o);
      if (of > 0 && got <= of && (!best || of > best.of)) best = { got, of };
    }
    return best;
  }

  setInterval(() => {
    if (lesson) for (const el of document.querySelectorAll("[data-clock=bl]")) el.textContent = mmss(Date.now() - lesson.startedAt);
  }, 1000);

  function visualHtml(e) {
    const v = window.BEAR_VISUALS?.[e.id]?.[e.frame];
    return v ? `<figure class="bl-vis">${v.html}</figure>` : ""; // drawn in the lesson's own file, not by the model
  }
  // Picked and right: green. Picked and wrong: red, and the right one is outlined. No right answer (a prediction): orange.
  const optClass = (e, i) => e.picked == null ? "" : !(e.answer >= 0) ? (e.picked === i ? " is-picked" : "")
    : i === e.answer ? (e.picked === i ? " is-right" : " is-answer") : e.picked === i ? " is-wrong" : "";
  function choicesHtml(e, at, k) {
    return `<div class="bear-extra bl-choices">${e.title ? `<p class="bear-extra-title">${esc(e.title)}</p>` : ""}<div class="bl-options">${e.options.map((o, i) =>
      `<button type="button" class="bl-option${optClass(e, i)}${fxKey === `${at}.${k}` ? " fx" : ""}" data-choice="${at}.${k}.${i}"${e.picked != null ? " disabled" : ""}>${esc(o)}${e.picked != null && i === e.answer ? '<span class="bl-tick" aria-label="right answer">✓</span>' : ""}</button>`).join("")}</div></div>`;
  }

  // Bear's questions (ask_questions), a box under each; Mark my answers sends them numbered, on Sonnet (mark: true).
  function questionsHtml(e, at, k) {
    const a = e.answers || [];
    return `<div class="bear-extra bear-qs">${e.marking ? `<div class="bear-q-marking">${paragraphs(e.marking)}</div>` : ""}<p class="bear-extra-title">${esc(e.title)}</p><ol>${e.questions.map((q, i) =>
      `<li><label for="bearQ${at}-${k}-${i}">${esc(q)}</label><textarea id="bearQ${at}-${k}-${i}" class="bear-q-box" rows="2" maxlength="500"
        data-qa="${at}.${k}.${i}"${e.sent ? " readonly" : ""} placeholder="${e.sent ? "Left blank" : "Your answer"}">${esc(a[i] || "")}</textarea></li>`).join("")}</ol>
      ${e.sent ? '<p class="bear-extra-note">Sent for marking.</p>'
        : `<button type="button" class="bear-guide-done bear-q-send" data-qmark="${at}.${k}">Mark my answers</button>`}</div>`;
  }
  function sendAnswers(at, k) {
    const box = items[at]?.extras?.[k];
    if (box?.type !== "questions" || box.sent || busy) return;
    const a = box.answers || [];
    if (!a.some((x) => x?.trim())) return panel.querySelector(`[data-qa="${at}.${k}.0"]`)?.focus();
    const text = box.questions.map((q, i) => `${i + 1}. ${q}\n${a[i]?.trim() || "(left blank)"}`).join("\n\n");
    if (text.length > MAX_CHARS) return render(false, `That's over ${MAX_CHARS} characters. Can you shorten an answer?`); // 5 × (200 + 500) fits
    const g = guide ? guideNote() : box.lesson && lesson ? { note: lessonNote(true) } : null;
    if (box.lesson && lesson) { lesson.wait = "answer"; lesson.answerAt = items.length; track("answered"); }
    box.sent = true;
    save();
    saveLesson();
    let note = `${g?.note ? `${g.note} ` : ""}[Their answers to your question boxes "${box.title}": mark each one.]`;
    // A refresher round asks which questions to teach. When that won't fit the 1,200 characters, his "2. Wrong" lines
    // (or, for one question, the score) tell instead.
    if (box.lesson && lesson?.mode === "refresh" && note.length + REFRESH_ASK.length <= 1200) note += REFRESH_ASK;
    send(text, { note, mark: true }, true); // auto: leaves the chat bar alone
    els.input.focus(); // the button that had focus is gone
  }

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

  // What Bear's doing while an answer is on its way: a line from the Leaving Cert every couple of seconds, from a
  // random start so it isn't the same opener each time. Screen readers hear one plain line, not each change.
  const THINKING = [
    "Consulting the marking scheme…", "Reading the question twice…", "Underlining the command word…",
    "Flicking through past papers…", "Checking the Chief Examiner's report…", "Counting up the marks…",
    "Sharpening the HB pencil…", "Highlighting the key terms…", "Drawing a labelled diagram…",
    "Peeking at the log tables…", "Asking the superintendent for more paper…", "Filling in the answer book…",
    "Writing it out in full sentences…", "Making a mind map…", "Shuffling the flashcards…",
    "Revising in the study hall…", "Working out the H1 answer…", "Showing all the workings…",
    "Leaving a line between answers…", "Doing the sums for the CAO points…",
  ];
  let thinkAt = 0, thinkTimer = 0;
  function thinking(on) {
    if (!on) { clearInterval(thinkTimer); thinkTimer = 0; return; }
    if (thinkTimer) return;
    thinkAt = Math.floor(Math.random() * THINKING.length);
    thinkTimer = setInterval(() => {
      const line = els.log?.querySelector("[data-think]");
      if (!line) return thinking(false);
      thinkAt = (thinkAt + 1) % THINKING.length;
      line.textContent = THINKING[thinkAt];
    }, 2400);
  }

  const lastTurn = () => items.findLast((m) => m.role === "user" || m.role === "assistant")?.role; // a support card isn't a turn

  // pending defaults to busy: a re-render mid-request (Continue, the question box) keeps the thinking line.
  function render(pending = busy, error = "") {
    if (!panel) return;
    thinking(pending); // first, so the opening line is the random one
    els.form.hidden = LESSON_ONLY && !lesson; // no free chat where Bear has no notes to search
    const fresh = Math.min(seenN ?? items.length, items.length); // new since the last render: they arrive with motion
    seenN = items.length;
    // After a lesson, its whole chat would be a wall of text above the end card: it folds away behind one button.
    const endAt = items.findLastIndex((m) => m.role === "mile" && m.kind === "end");
    const folded = !lesson && endAt > 0 && !showLessonChat;
    const html = items.map((m, at) => {
      if (folded && at < endAt) return at === 0 ? `<button type="button" class="bl-unfold" data-act="unfold">Show the lesson's chat</button>` : "";
      const h = m.role === "card" ? supportCard() : m.role === "mile" ? mileHtml(m)
        : m.role === "user" ? `<div class="bear-msg from-student">${paragraphs(m.content)}</div>`
        : `${m.score ? scoreHtml(m.score) : ""}${m.verdict ? verdictHtml(m.verdict, at) : ""}<div class="bear-msg from-bear${m.step ? " bl-step" : ""}">${paragraphs(m.content)}</div>${extrasHtml(m, at)}${m.support ? supportCard() : ""}`;
      return at >= fresh ? `<div class="bl-new">${h}</div>` : h;
    }).join("");
    const empty = items.length ? "" : `<div class="bear-empty"><p>${LESSON_ONLY ? `In ${esc(SUBJECT_NAME)}, I take you through lessons for now. Pick one to start.` : `Ask me anything on the ${esc(SUBJECT_NAME)} course. I'll check the notes and past papers before I answer.`}</p>
      <div class="bear-starters">${Object.entries(LESSONS).filter(([, l]) => l.subject === subject)
        .map(([id, l]) => `<button type="button" class="bear-starter bl-start" data-lesson-start="${esc(id)}">${l.kind === "test" ? "" : "Lesson: "}${esc(l.title)}</button>`).join("")}${LESSON_ONLY ? "" : ["What's on my plan today?", "Explain osmosis simply", "What does the marking scheme want for enzymes?"]
        .map((s) => `<button type="button" class="bear-starter" data-starter="${esc(s)}">${esc(s)}</button>`).join("")}
        ${simMode && window.openStudyPlanner ? '<button type="button" class="bear-starter" data-act="planner">Change my study plan</button>' : ""}</div></div>`;
    const status = pending ? `<p class="bear-status is-thinking"><span class="bear-pencil" aria-hidden="true">✎</span><span data-think>${THINKING[thinkAt]}</span></p>`
      : error ? `<p class="bear-status is-error">${esc(error)} <button type="button" data-act="retry">Try again</button></p>`
      // A reload while Bear was answering a lesson step: nothing came back, so offer to send it again.
      : lesson?.wait === "answer" && !busy && lastTurn() === "user" ? `<p class="bear-status is-error">Bear didn't get to answer that. <button type="button" data-act="retry">Try again</button></p>` : "";
    const next = lesson?.wait === "next" && lessonData() && !pending && !error
      ? `<div class="bl-next"><button type="button" class="bear-guide-done" data-act="lesson-next">${esc(lessonStep()?.task.label || "Carry on")}</button></div>` : "";
    for (const b of mileBears) b.destroy?.();
    const staged = Boolean(lesson && lessonData() && lessonStep());
    panel.classList.toggle("bl-staged", staged);
    const had = document.activeElement, hadIn = els.log.contains(had), hadId = hadIn && had.tagName === "TEXTAREA" ? had.id : "";
    const sel = hadId ? [had.selectionStart, had.selectionEnd] : null;
    els.log.innerHTML = staged ? stageHtml(pending, error) : empty + html + status + next;
    if (staged) placeStageBear();
    // The focused control was rebuilt: keep focus (and the cursor) in the panel, so Tab and Escape still work there.
    if (hadIn && !els.log.contains(document.activeElement)) {
      const box = hadId && document.getElementById(hadId);
      if (box && !box.readOnly) { box.focus({ preventScroll: true }); box.setSelectionRange(...sel); }
      else if (staged) focusIn();
    }
    mileBears = [...els.log.querySelectorAll(".bl-mile-bear")].map((el) => window.BearMascot ? new window.BearMascot(el, { scale: 2, anim: "clap" }) : null).filter(Boolean);
    for (const el of els.log.querySelectorAll(".bl-new [data-count]")) { el.textContent = "0"; setTimeout(() => countTo(el, Number(el.dataset.count)), 450); }
    if (els.input.dataset.ph) els.input.placeholder = staged ? "Ask Bear about this step…" : els.input.dataset.ph; // answers go in the stage's box
    els.send.disabled = busy;
    // The log is rebuilt each time, so screen readers hear only this, not the whole chat again.
    const last = items.at(-1);
    // On the stage, what just appeared: the new paragraph, the question card or Bear's feedback.
    const fbIn = staged && els.log.querySelector(".ls-feedback.ls-in"), newIn = staged && els.log.querySelector(".ls-task.ls-in, .ls-beat.ls-in");
    if (staged && !pending && !error && (fbIn || newIn)) els.say.textContent = (fbIn || newIn).textContent.replace(/\s+/g, " ").trim();
    else els.say.textContent = pending ? "Bear is looking it up." : error ? error
      : last?.role === "assistant" ? last.content + (last.extras || []).filter(okExtra).map((e) => e.type !== "questions" ? ""
        : ` ${e.marking || ""} ${e.title}: ${e.questions.map((q, n) => `${n + 1}. ${q}`).join(" ")}${e.sent ? "" : " Answer boxes are below."}`).join("")
        + (last.support ? " Support numbers are shown below." : "")
      : last?.role === "card" ? "Support numbers are shown." : "";
    renderGuide();
    if (!staged) scrollDown(); // the stage scrolls itself: to the top of a new step, or to what just appeared
  }
  const scrollDown = () => { if (els.log) els.log.scrollTop = els.log.scrollHeight; };

  // A card already shown for this text since the student's last message (pressed Enter while Bear was answering).
  const cardFor = (text) => items.slice(items.findLastIndex((x) => x.role === "user") + 1).some((x) => x.role === "card" && x.for === text);

  // Messages the lesson sends for the student (a worked example, the end test's score, marking) wait for a pending reply.
  let queued = [];
  function send(raw, extra = guide ? guideNote() : lesson ? { note: lessonNote(false) } : null, auto = false) {
    const text = String(raw || "").trim();
    if (!text || !launcher) return;
    if (!panel) { build(); panel.hidden = true; } // the end test's score can arrive before the chat was opened on this page
    if (busy && auto) { queued.push([text, extra]); return; }
    if (extra?.note) extra = { ...extra, note: extra.note.slice(0, 1200) }; // within the server's allowance (bear.ts NOTE_ALLOWANCE)
    if (busy) {
      // The card can't wait for the pending answer; the text stays in the box to send after.
      if (distressed(text) && !cardFor(text)) { items.push({ role: "card", for: text }); save(); render(true); }
      return;
    }
    // An answer Bear never marked (a failed request or a reload) goes first, or the next reply would be taken as its marking.
    if (!auto && lesson?.wait === "answer" && lastTurn() === "user") {
      if (distressed(text) && !cardFor(text)) { items.push({ role: "card", for: text }); save(); }
      return render(false, "Bear hasn't marked your answer yet. Press Try again first.");
    }
    if (text.length > MAX_CHARS) return render(false, `That's over ${MAX_CHARS} characters. Can you shorten it?`);
    items.push({ role: "user", content: text, ...(extra?.note && { note: extra.note }), ...(extra?.mark && { mark: true }) });
    if (lesson && !auto) track("ask"); // a question from Ask Bear (counted, never its text)
    if (distressed(text) && !cardFor(text)) items.push({ role: "card", for: text }); // the card comes first, before Bear answers
    save();
    if (!auto) { els.input.value = ""; grow(); } // a message sent for them leaves what they're typing alone
    request();
  }

  async function request() {
    if (busy) return;
    busy = true;
    const mine = gen;
    buddy?.thinking();
    render(true);
    const turns = [];
    for (const m of items.filter((m) => m.role === "user" || m.role === "assistant")
      .map(({ role, content, extras, note }, n, all) => ({ role, content: content + shownNote(extras, n < all.length - 1) + (note ? `\n${note}` : "") }))) {
      if (turns.at(-1)?.role === m.role) turns.at(-1).content += `\n\n${m.content}`;
      else turns.push(m);
    }
    const messages = turns.slice(-MAX_SENT);
    while (messages[0]?.role === "assistant") messages.shift();
    // Marking what they wrote goes to Sonnet (bear.ts MARK_MODEL); everything else stays on Haiku.
    const mark = items.findLast((m) => m.role === "user")?.mark === true;
    let error = "", reward = null;
    try {
      const res = await fetch(simMode ? SIM_URL : endpoint(), {
        method: "POST",
        headers: await headers(),
        // The simulator has no database: it gets the study data here (live reads it from study_states).
        body: JSON.stringify({ subject, messages, ...(mark && { mark: true }), ...(simMode && { progress: window.serializeStudyUser?.(window.getCurrentUser?.()) }) }),
        signal: AbortSignal.timeout(90_000),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw Object.assign(new Error(body.error || res.status), { status: res.status, code: body.error });
      if (mine === gen) {
        // A lesson reply opens with Bear's verdict tag (system-prompt.txt LESSONS): it becomes a badge, and the XP.
        let reply = String(body.reply || ""), verdict = null, score = null;
        const missTag = reply.match(/\[missed:\s*([^\]]*)\]/i); // a refresher round: which questions to teach
        if (missTag) reply = reply.replace(missTag[0], "").trim();
        // He sometimes puts the per-question marking in a box of follow-up questions instead of the reply.
        const markText = [reply, ...(Array.isArray(body.extras) ? body.extras : []).map((e) => (typeof e?.marking === "string" ? e.marking : ""))].join("\n");
        const tag = reply.match(/^\s*\[(right|partly|not yet)\]\s*/i);
        if (tag) { reply = reply.slice(tag[0].length); verdict = { right: "right", partly: "partly", "not yet": "not" }[tag[1].toLowerCase()]; }
        if (lesson?.wait === "answer") {
          if (mark && (score = bestScore(reply))) verdict = score.got / score.of >= 0.9 ? "right" : score.got / score.of >= 0.4 ? "partly" : "not"; // a lost mark is "nearly"
          track("outcome", { outcome: verdict, got: score?.got ?? null, of: score?.of ?? null }); // before an unscored step hides it
          const x = lessonStep();
          if (mark && lesson.mode === "refresh" && x?.task.type === "questions") lesson.marked = { at: lesson.at, missed: missedOf(missTag?.[1] ?? null, markText, x.task.questions.length, score) };
          if (x?.unscored) verdict = score = null; // "a guess is fine": no badge, and the streak can't break
          reward = { verdict, xp: award(verdict, score ? score.got * (x?.id === "exam" ? 2 : 1) * 2 : x?.task.type === "questions" ? 20 : 15, Boolean(score)) };
        } else verdict = null; // a side question: no badge
        // A card already shown for this message (keyword check) isn't repeated.
        items.push({ role: "assistant", content: reply, ...(verdict && { verdict }), ...(score && { score }), support: Boolean(body.support) && items.at(-1)?.role !== "card",
          // the same thing shown twice in one reply (Bear repeating a call) is drawn once
          extras: (Array.isArray(body.extras) ? body.extras : []).filter(okExtra)
            .filter((e, i, all) => all.findIndex((x) => JSON.stringify(x) === JSON.stringify(e)) === i).slice(0, 3) });
        save();
        if (lesson?.wait === "answer") { lesson.wait = "next"; saveLesson(); } // Bear has answered the step: Carry on
        for (const e of items.at(-1).extras) {
          if (e.type === "guide") startGuide(e);
          if (e.type === "guide_review") insertReview(e);
        }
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
    if (reward) {
      // A long marking reply would leave the ring and badge above the fold: bring the top of the reply up first.
      (els.log?.querySelector(".ls-feedback") || els.log?.querySelector(".bl-new .bl-score, .bl-new .bl-verdict"))?.scrollIntoView({ block: "start" });
      celebrate(reward.verdict, reward.xp);
    }
    // Next queued message only after a reply: after an error the student's Try again comes first.
    if (!error && queued.length) { const [text, extra] = queued.shift(); send(text, extra, true); }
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
