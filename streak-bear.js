// Bear brings the login streak (login-streak.js): the first time the dashboard shows each day, he walks in
// along the top of the dashboard cards and claps while a big pixel heart with the number of days in a row
// pops up in the middle of the screen, then walks off. The heart on the dashboard
// header calls him back. Bear's sprite (mascot/bear/bear-mascot.js) loads only when he's needed.
(function () {
  const SEEN_KEY = "bb-streak-bear"; // the last day Bear brought the heart on this device

  // 15×13 heart; the digits sit inside its widest part, below the dip in the top edge
  const HEART = [
    "..###.....###..",
    ".#####...#####.",
    "#######.#######",
    "###############",
    "###############",
    "###############",
    ".#############.",
    "..###########..",
    "...#########...",
    "....#######....",
    ".....#####.....",
    "......###......",
    ".......#.......",
  ];
  const DIGITS = {
    0: ["###", "#.#", "#.#", "#.#", "###"], 1: [".#.", "##.", ".#.", ".#.", "###"],
    2: ["###", "..#", "###", "#..", "###"], 3: ["###", "..#", ".##", "..#", "###"],
    4: ["#.#", "#.#", "###", "..#", "..#"], 5: ["###", "#..", "###", "..#", "###"],
    6: ["###", "#..", "###", "#.#", "###"], 7: ["###", "..#", ".#.", ".#.", ".#."],
    8: ["###", "#.#", "###", "#.#", "###"], 9: ["###", "#.#", "###", "..#", "###"],
  };
  const COLORS = { edge: "#7A1A12", fill: "#E8352B", shine: "#FF9E8F", digit: "#FFFFFF" };

  // The heart as crisp SVG squares: a dark edge, a shine top left, and the count in white
  function heartSvg(count, label) {
    const on = (x, y) => HEART[y]?.[x] === "#";
    const text = String(Math.min(count, 999));
    const width = text.length * 4 - 1;
    const left = Math.floor((15 - width) / 2);
    // A lone digit's middle column runs into the dark dip at row 3, so it sits a row lower;
    // two digits straddle the dip, and three are too wide for row 8
    const top = text.length === 1 ? 4 : 3;
    const digit = (x, y) => {
      const col = x - left;
      if (y < top || y > top + 4 || col < 0 || col >= width || col % 4 === 3) return false;
      return DIGITS[text[Math.floor(col / 4)]][y - top][col % 4] === "#";
    };
    let rects = "";
    HEART.forEach((row, y) => [...row].forEach((_, x) => {
      if (!on(x, y)) return;
      const edge = !on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1);
      const shine = (x === 2 && y === 1) || (x === 1 && y === 2) || (x === 2 && y === 2);
      const color = digit(x, y) ? COLORS.digit : edge ? COLORS.edge : shine ? COLORS.shine : COLORS.fill;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`;
    }));
    return `<svg class="streak-heart" viewBox="0 0 15 13" shape-rendering="crispEdges" role="img" aria-label="${label}">${rects}</svg>`;
  }

  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const SPEED = 230;  // px a second, about his walk cycle's stride at scale 4
  const FEET = 128;   // his feet are on row 32 of the 40-row sprite, ×4
  const HOLD = 4000;  // how long the heart stays up unless it's tapped
  let showing = null;

  const GROUNDS = [".dash-subject-grid", ".dash-block", ".dash-subjects"];

  // The UI he walks along: the first dashboard block whose top edge is on screen, else the screen's bottom
  function groundElement() {
    for (const selector of GROUNDS) {
      const el = document.querySelector(selector);
      const r = el?.getBoundingClientRect();
      if (r && r.top > FEET + 20 && r.top < window.innerHeight - 40 && r.width > 300) return { el, selector };
    }
    return null;
  }

  // Keep his track on that edge every frame: the page settles as fonts and data load, and the
  // dashboard re-renders (a new element of the same kind takes over)
  function followGround(track, floor) {
    const step = () => {
      if (!track.isConnected) return;
      if (!floor.el.isConnected) floor.el = document.querySelector(floor.selector) || floor.el;
      track.style.top = `${floor.el.getBoundingClientRect().top + window.scrollY - FEET}px`;
      requestAnimationFrame(step);
    };
    step();
  }

  function walk(el, from, to) {
    const duration = reducedMotion() ? 0 : (Math.abs(to - from) / SPEED) * 1000;
    return el.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }],
      { duration, easing: "linear", fill: "forwards" }).finished;
  }

  // Bear walks in along the UI from the right, claps while the heart pops up in the middle of the screen,
  // and carries on off the left. Nothing covers the page, so it keeps working the whole time.
  async function show(streak, count) {
    if (showing || !count) return;
    const best = streak.best > count ? `Your best is ${streak.best}.` : count > 1 ? "That's your best yet!" : "Come back tomorrow to make it 2.";
    const floor = groundElement();
    const track = document.createElement("div");
    track.className = `streak-bear-track${floor ? "" : " is-bottom"}`;
    track.innerHTML = `<div class="streak-bear-walker"><div class="streak-bear-sprite"></div></div>`;
    const gift = document.createElement("div");
    gift.className = "streak-bear-gift";
    gift.setAttribute("role", "status");
    gift.innerHTML = `
      <button class="streak-bear-heart" type="button" aria-label="Thanks, Bear">${heartSvg(count, `${count} days in a row`)}</button>
      <p class="streak-bear-say"><strong>${count === 1 ? "Day 1!" : `${count} days in a row!`}</strong> ${best}</p>`;
    showing = track;
    document.body.append(track, gift);
    if (floor) followGround(track, floor);

    let bear = null;
    try {
      await loadAsset("./mascot/bear/bear-mascot.js?v=2");
      bear = new window.BearMascot(track.querySelector(".streak-bear-sprite"), { scale: 4, anim: "walk", flip: true });
    } catch (error) {
      console.error(error); // no Bear, but the heart still comes
    }

    const walker = track.querySelector(".streak-bear-walker");
    const width = track.clientWidth;
    const stop = Math.max(0, Math.min(width - 160, (floor ? floor.el.getBoundingClientRect().left + floor.el.offsetWidth / 2 : width / 2) - 80));
    await walk(walker, width + 10, stop);
    bear?.play("clap");
    gift.classList.add("is-up");

    // Off he goes after HOLD, or as soon as the heart is tapped
    await new Promise((resolve) => {
      const timer = setTimeout(resolve, HOLD);
      gift.querySelector(".streak-bear-heart").addEventListener("click", () => { clearTimeout(timer); resolve(); }, { once: true });
    });
    gift.classList.remove("is-up");
    gift.classList.add("is-gone");
    bear?.play("walk");
    await walk(walker, stop, -170);
    bear?.destroy();
    track.remove();
    gift.remove();
    showing = null;
  }

  // From renderDashboard: once a day per device, and never over onboarding or the planner
  function maybeShow(streak, today) {
    const count = window.BarebonesStreak.current(streak, today);
    if (!count || localStorage.getItem(SEEN_KEY) === today || document.querySelector(".ob-screen")) return;
    localStorage.setItem(SEEN_KEY, today);
    show(streak, count);
  }

  window.BarebonesStreakBear = { heartSvg, show, maybeShow };
})();
