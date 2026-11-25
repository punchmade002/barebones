(function () {
  "use strict";

  // First-run tour of a subject page. The questionnaire's last step (onboarding.js) stores the
  // chosen subject in sessionStorage.bb_tour and opens /app/<subject>/; here each section tile is
  // spotlit in turn, then opened on a real chapter (a card flipped, a test started) to show it in use.
  // Uses app.js / dashboard.js globals: PAGE_SUBJECT, PAGE_SUBJECT_DATA, getCurrentUser, sectionsFor,
  // sectionLabel, isAacSection, iconHtml, CRUNCH_FILES, isLocalTourPreview.

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const shown = (el) => el && el.getClientRects().length > 0;
  const click = (el) => el && el.click();
  // The first selector that matches, in the order given (a comma selector would go by document order)
  const first = (...selectors) => () => selectors.map((sel) => document.querySelector(sel)).find(shown);

  async function waitFor(find, timeout = 8000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      const el = typeof find === "string" ? document.querySelector(find) : find();
      if (shown(el)) return el;
      await wait(100);
    }
    return null;
  }

  // A chapter about a third of the way in: past the course's introductory chapters, early enough to be familiar.
  const pick = (list) => list[Math.floor(list.length / 3)];
  const openSection = async (id) => {
    if (location.hash.slice(1) !== id) location.hash = id;
    await wait(250);
  };

  // What each section is (`tile`) and what using it looks like (`inside`). `open` gets the section to a
  // real example and returns the element to spotlight; `play` then uses it; `leave` tidies up after.
  const SECTIONS = {
    guide: {
      tile: "How the paper is laid out: every section, its marks, and how long to spend on it.",
      inside: "Your exam day, question by question: when to start each one so you finish on time.",
      open: () => waitFor(first("#examBreakdownContent .bd-day", "#examBreakdownContent .bd-head")),
    },
    aac: {
      tile: "Your coursework, broken into stages, with what to hand in for each.",
      inside: "Each stage of your coursework with what the examiners look for. Work through it in order.",
      open: () => waitFor(first("#examBreakdownContent .aac-brief", "#examBreakdownContent .bd-head")),
    },
    flashcards: {
      tile: "Bite-size cards for every topic on the course, chapter by chapter.",
      inside: "Answer it in your head, then tap Reveal. Mark it learned and your progress bar fills up.",
      async open() {
        await waitFor("#subjectOverview details");
        const chapters = [...document.querySelectorAll("#subjectOverview details")]
          .filter((d) => !/(^|\s)0\/0(\s|$)/.test(d.querySelector("summary")?.innerText || ""));
        click(pick(chapters)?.querySelector(".chapter-subs button"));
        return waitFor("#flashcardStudy");
      },
      play: async () => { await wait(1600); click(document.querySelector("#flipCard")); },
    },
    notes: {
      tile: "Clear notes for every subsection, written to the syllabus.",
      inside: "Read a subsection here, then lock it in with its flashcards.",
      async open() {
        await waitFor("#sectionPanel .chapter-fold");
        click(pick([...document.querySelectorAll("#sectionPanel .chapter-fold")])?.querySelector(".chapter-subs button"));
        return waitFor("#fullNotesScreen:not(.hidden) .full-notes-card");
      },
      leave: () => shown(document.querySelector("#closeFullNotes")) && click(document.querySelector("#closeFullNotes")),
    },
    tests: {
      tile: "Timed tests that mix flashcards with real exam questions.",
      inside: "A real 10 minute test on one chapter. Answer, finish, and see your score. This one won't be saved.",
      async open() {
        click(await waitFor("#testContainer .test-start"));
        return waitFor("#testScreen:not(.hidden) .test-run");
      },
      async leave() {
        click(document.querySelector('#testScreen [data-test-action="quit"]'));
        click(await waitFor('#testScreen [data-test-action="quit-confirm"]', 1500));
      },
    },
    exam: {
      tile: "Every past exam question, sorted by chapter.",
      inside: "Try the question yourself, then check it against the marking scheme's answer.",
      async open() {
        await waitFor("#subjectOverview button.overview-chapter-row");
        const rows = [...document.querySelectorAll("#subjectOverview button.overview-chapter-row")]
          .filter((row) => !row.getAttribute("onclick")?.includes("'own'") && !/(^|\s)0 questions/.test(row.innerText));
        click(pick(rows));
        const header = await waitFor("#examContainer .exam-group-header");
        if (header && header.getAttribute("aria-expanded") === "false") click(header);
        return waitFor("#examContainer .exam-group");
      },
      // Then narrow the spotlight to the first part and open its answer
      play: async () => {
        await wait(1800);
        const btn = document.querySelector("#examContainer .exam-toggle-btn");
        click(btn);
        return btn?.closest(".exam-part");
      },
    },
    crunch: {
      tile: "Short on time? Crunch cuts the course down to what you need for your target grade.",
      inside: "Pick the grade you're aiming for and see exactly how much of the course that takes.",
      open: () => waitFor("#sectionPanel .crunch-setup"),
    },
    skills: {
      tile: "Step-by-step lessons on the core maths skills, each built from a real exam question.",
    },
  };

  function buildSteps() {
    const ids = sectionsFor(PAGE_SUBJECT);
    if (CRUNCH_FILES[PAGE_SUBJECT]) ids.push("crunch");
    if (PAGE_SUBJECT === "maths") ids.unshift("skills");
    return ids.map((id) => ({
      id,
      def: SECTIONS[isAacSection(id) ? "aac" : id],
      label: id === "skills" ? "Skills" : id === "crunch" ? "Crunch Mode" : sectionLabel(PAGE_SUBJECT, id),
      icon: isAacSection(id) ? "aac" : id,
      // Crunch only becomes a tile once it's set up; before that it's the offer bar on the subject page
      tile: id === "skills" ? first('.section-tile[href="maths-skill.html"]')
        : first(`.section-tile[href$="#${id}"]`, ...(id === "crunch" ? [".crunch-bar"] : [])),
    })).filter((s) => s.def);
  }

  function run() {
    const subject = PAGE_SUBJECT_DATA.title;
    const steps = buildSteps();
    let target = null; // the spotlit element; null dims the whole page
    let busy = false;
    let cleanup = null;

    const root = document.createElement("div");
    root.className = "tour";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-modal", "true");
    root.setAttribute("aria-labelledby", "tourTitle");
    root.innerHTML = `
      <div class="tour-catch"></div>
      <div class="tour-hole" aria-hidden="true"></div>
      <div class="tour-card">
        <div class="tour-card-top">
          <span class="tour-count" aria-live="polite"></span>
          <button type="button" class="tour-skip" data-tour-skip>Skip tour</button>
        </div>
        <h2 id="tourTitle" class="tour-title"></h2>
        <p class="tour-body"></p>
        <div class="tour-foot">
          <ol class="tour-rail" aria-hidden="true">${steps.map((s) => `<li>${iconHtml(s.icon)}</li>`).join("")}</ol>
          <button type="button" class="ob-next tour-next" data-tour-next><span></span>
            <svg class="ob-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>`;
    document.body.appendChild(root);
    document.body.classList.add("tour-open");
    const hole = root.querySelector(".tour-hole");
    const card = root.querySelector(".tour-card");
    const nextBtn = root.querySelector("[data-tour-next]");

    // Follow the target every frame: sections scroll, load and resize under the spotlight.
    let frame = 0;
    (function track() {
      const pad = 8;
      const r = target && shown(target) ? target.getBoundingClientRect() : null;
      const box = r
        ? { top: Math.max(r.top - pad, 8), left: r.left - pad, bottom: Math.min(r.bottom + pad, innerHeight - 8), right: r.right + pad }
        : { top: innerHeight / 2, left: innerWidth / 2, bottom: innerHeight / 2, right: innerWidth / 2 };
      Object.assign(hole.style, {
        transform: `translate(${box.left}px, ${box.top}px)`,
        width: `${Math.max(box.right - box.left, 0)}px`,
        height: `${Math.max(box.bottom - box.top, 0)}px`,
      });
      // Card below the spotlight, else above, else docked at the bottom over it (phones, tall targets)
      const h = card.offsetHeight;
      const gap = 14;
      let top;
      if (!r) top = (innerHeight - h) / 2;
      else if (innerWidth < 640) top = innerHeight - h - 12;
      else if (box.bottom + gap + h < innerHeight - 8) top = box.bottom + gap;
      else if (box.top - gap - h > 8) top = box.top - gap - h;
      else top = innerHeight - h - 16;
      const w = card.offsetWidth;
      const left = r && innerWidth >= 640 ? Math.min(Math.max(box.left, 16), innerWidth - w - 16) : (innerWidth - w) / 2;
      card.style.transform = `translate(${Math.round(left)}px, ${Math.round(top)}px)`;
      frame = requestAnimationFrame(track);
    })();

    function spotlight(el) {
      target = el || null;
      root.classList.add("is-moving");
      setTimeout(() => root.classList.remove("is-moving"), 450);
      if (el) el.scrollIntoView({ block: el.offsetHeight > innerHeight * 0.55 ? "start" : "center", behavior: reducedMotion() ? "auto" : "smooth" });
    }

    function show({ el, count, title, body, next, stepIndex }) {
      spotlight(el);
      root.querySelector(".tour-count").textContent = count;
      root.querySelector(".tour-title").innerHTML = title;
      root.querySelector(".tour-body").textContent = body;
      nextBtn.querySelector("span").textContent = next;
      root.querySelectorAll(".tour-rail li").forEach((li, i) => {
        li.classList.toggle("is-done", stepIndex !== undefined && i < stepIndex);
        li.classList.toggle("is-current", i === stepIndex);
      });
      card.classList.remove("is-in");
      void card.offsetWidth;
      card.classList.add("is-in");
      nextBtn.focus({ preventScroll: true });
    }

    // intro → (tile → inside) per section → outro
    const script = [
      () => show({ count: "Quick tour", title: `Welcome to <em>${subject}</em>.`, body: `Every subject has the same few sections. Here's what each one does, using real ${subject} material.`, next: "Let's go" }),
    ];
    steps.forEach((s, i) => {
      const count = `${i + 1} of ${steps.length}`;
      script.push(async () => {
        await openSection("");
        show({ el: await waitFor(s.tile, 4000), count, title: s.label, body: s.def.tile, next: s.def.open ? "Show me" : "Next", stepIndex: i });
      });
      if (s.def.open) {
        script.push(async () => {
          nextBtn.disabled = true;
          root.querySelector(".tour-body").textContent = "Opening…";
          await openSection(s.id);
          const el = await s.def.open();
          nextBtn.disabled = false;
          show({ el, count, title: `${s.label} <em>in use</em>`, body: s.def.inside, next: i === steps.length - 1 ? "Finish" : "Next", stepIndex: i });
          cleanup = s.def.leave || null;
          const then = await s.def.play?.();
          if (then) spotlight(then);
        });
      }
    });
    script.push(async () => {
      await openSection("");
      root.classList.add("is-last");
      show({ count: "Done", title: "You're <em>ready.</em>", body: "Pick any section to start. Your progress saves as you go, and every subject works the same way.", next: "Start studying", stepIndex: steps.length });
    });

    let at = -1;
    async function advance() {
      if (busy) return;
      busy = true;
      try {
        if (cleanup) await cleanup();
        cleanup = null;
        at += 1;
        if (at >= script.length) return end();
        await script[at]();
      } catch (error) {
        console.error("Tour step failed", error);
      } finally {
        busy = false;
      }
    }

    async function end() {
      if (cleanup) await cleanup();
      cancelAnimationFrame(frame);
      sessionStorage.removeItem("bb_tour");
      document.removeEventListener("keydown", onKey, true);
      document.body.classList.remove("tour-open");
      root.classList.add("is-exiting");
      setTimeout(() => root.remove(), reducedMotion() ? 0 : 320);
    }

    function onKey(event) {
      if (event.key === "Escape") { event.preventDefault(); end(); }
      // Keep keyboard focus inside the tour card
      if (event.key === "Tab" && !card.contains(document.activeElement)) { event.preventDefault(); nextBtn.focus(); }
    }

    nextBtn.addEventListener("click", advance);
    root.querySelector("[data-tour-skip]").addEventListener("click", end);
    document.addEventListener("keydown", onKey, true);
    advance();
  }

  // Demo only: back to the sign-up screen with a fresh tab state
  function addRestart() {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tour-restart";
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>Restart demo`;
    btn.addEventListener("click", () => {
      sessionStorage.removeItem("bb_tour");
      sessionStorage.removeItem("bb_tour_user");
      location.href = "/app.html?preview=tour";
    });
    document.body.appendChild(btn);
  }

  async function start() {
    if (typeof isLocalTourPreview !== "undefined" && isLocalTourPreview) addRestart();
    if (!PAGE_SUBJECT || sessionStorage.getItem("bb_tour") !== PAGE_SUBJECT) return;
    // Real accounts restore their session asynchronously; the tour needs the signed-in page.
    if (!(await waitFor(() => getCurrentUser() && document.querySelector(".section-tile"), 15000))) return;
    run();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
