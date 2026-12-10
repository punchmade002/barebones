// Bear brings the login streak (login-streak.js): the first time the dashboard shows each day, he walks in,
// claps, and holds up a pixel heart with the number of days in a row on it. The heart on the dashboard
// header calls him back. Bear's sprite (mascot/bear/bear-mascot.js) loads only when he's needed.
(function () {
  const SEEN_KEY = "bb-streak-bear"; // the last day Bear brought the heart on this device

  // 15×13 heart; the digits sit on rows 3-7, inside its widest part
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
    const digit = (x, y) => {
      const col = x - left;
      if (y < 3 || y > 7 || col < 0 || col >= width || col % 4 === 3) return false;
      return DIGITS[text[Math.floor(col / 4)]][y - 3][col % 4] === "#";
    };
    let rects = "";
    HEART.forEach((row, y) => [...row].forEach((_, x) => {
      if (!on(x, y)) return;
      const edge = !on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1);
      const shine = (x === 2 && y === 1) || (x === 1 && y === 2) || (x === 2 && y === 2);
      const color = edge ? COLORS.edge : digit(x, y) ? COLORS.digit : shine ? COLORS.shine : COLORS.fill;
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`;
    }));
    return `<svg class="streak-heart" viewBox="0 0 15 13" shape-rendering="crispEdges" role="img" aria-label="${label}">${rects}</svg>`;
  }

  const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, reducedMotion() ? 0 : ms));
  let showing = null;

  async function show(streak, count) {
    if (showing || !count) return;
    const best = streak.best > count ? `Your best is ${streak.best}.` : count > 1 ? "That's your best yet!" : "Come back tomorrow to make it 2.";
    const root = document.createElement("div");
    root.className = "streak-bear";
    root.setAttribute("role", "dialog");
    root.setAttribute("aria-label", "Your streak");
    root.innerHTML = `
      <div class="streak-bear-stage">
        <div class="streak-bear-gift">
          ${heartSvg(count, `${count} days in a row`)}
          <p class="streak-bear-say"><strong>${count === 1 ? "Day 1!" : `${count} days in a row!`}</strong> ${best}</p>
          <button class="streak-bear-ok" type="button">Thanks, Bear</button>
        </div>
        <div class="streak-bear-walker"><div class="streak-bear-sprite"></div></div>
      </div>`;
    showing = root;
    document.body.appendChild(root);

    let bear = null;
    try {
      await loadAsset("./mascot/bear/bear-mascot.js?v=2");
      bear = new window.BearMascot(root.querySelector(".streak-bear-sprite"), { scale: 4, anim: "walk", flip: true });
    } catch (error) {
      console.error(error); // no Bear, but the heart still comes
    }

    const walker = root.querySelector(".streak-bear-walker");
    requestAnimationFrame(() => root.classList.add("is-in"));
    await wait(1800); // walking in (layout.css .streak-bear-walker transition)
    bear?.play("clap");
    root.classList.add("is-giving");
    root.querySelector(".streak-bear-ok").focus({ preventScroll: true });

    const close = async () => {
      if (root.classList.contains("is-leaving")) return;
      root.classList.add("is-leaving");
      bear?.setFlip(false);
      bear?.play("walk");
      walker.classList.add("is-off");
      await wait(1600);
      bear?.destroy();
      root.remove();
      showing = null;
    };
    root.querySelector(".streak-bear-ok").addEventListener("click", close);
    root.addEventListener("click", (event) => { if (event.target === root) close(); });
    root.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });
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
