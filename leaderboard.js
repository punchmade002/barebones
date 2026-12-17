// Points leaderboard, friends and the bear's accessories, in the profile menu. Schema: supabase/leaderboard.sql.
// app.js calls init() once, sendPoints() after each study save, and showBoard() / showBear() when a pane opens.
(function () {
  // Pixel accessories, drawn over Bear's first idle frame (40×40, mascot/bear/bear-mascot.js) at (x, y).
  // One per slot; `at` is the all-time points that unlock it. "a" is Bear's own outline colour.
  // `side` is the same accessory side-on, placed on climb frame 0 (px defaults to the front drawing).
  const ACCESSORIES = [
    { id: "flower", name: "Flower", slot: "ear", at: 10, x: 27, y: 3,
      px: [".p.", "pyp", ".p."], col: { p: "#ff8fb1", y: "#ffd84a" },
      side: { x: 21, y: 7 } }, // on his front ear
    { id: "beanie", name: "Beanie", slot: "head", at: 50, x: 14, y: 1,
      px: [".....aaa.....", "....awwwa....", "..aaarrraaa..", ".arrrrrrrrra.", ".arrrrrrrrra.", "akkkkkkkkkkka", "akkkkkkkkkkka", ".aaaaaaaaaaa."],
      col: { r: "#3f6fd8", k: "#2c4fa3", w: "#f6f1e7" },
      side: { x: 12, y: 5, px: [".....aaa....", "....awwwa...", "..aaaawaaa..", ".arrrrrrrra.", "arrrrrrrrrra", "arrrrrrrrrra", "akkkkkkkkkka", "akkkkkkkkkka", ".aaaaaaaaaa."] } },
    { id: "shades", name: "Shades", slot: "face", at: 100, x: 14, y: 10,
      px: [".aaaaaaaaaaaa.", "aaSssa..aSssaa", ".asssa..asssa.", "..aaa....aaa.."], col: { s: "#1c1c2a", S: "#6b7fa8" },
      side: { x: 13, y: 15, px: [".....aaaaa", "aaaaaaSssa", ".....asssa", "......aaa."] } }, // one lens, arm back to his ear
    { id: "medal", name: "Medal", slot: "chest", at: 250, x: 17, y: 22,
      px: [".r.r.", "..r..", ".aaa.", "aGgga", "aggga", ".aaa."], col: { r: "#d8343a", g: "#f2b53a", G: "#fff2b0" },
      side: { x: 26, y: 24, px: [".rr.", "aGga", "agga", "agga", ".aa."] } }, // turned three-quarters on his belly, ribbon under his arm
    { id: "grad-cap", name: "Grad cap", slot: "head", at: 500, x: 11, y: 2,
      px: [".aaaaaaaaaaaaaaaaa.", "ammmmmmmmgmmmmmmmma", ".aaaammmmmmmmmaaa.g", "....ammmmmmmmma...g", "....ammmmmmmmma..gg", "....aaaaaaaaaaa...."],
      col: { m: "#262636", g: "#f2c14e" },
      side: { x: 9, y: 7 } },
    { id: "crown", name: "Crown", slot: "head", at: 1000, x: 15, y: 1,
      px: [".a...a...a.", "aya.aya.aya", "ayyayyyayya", "ayyyyyyyyya", "ayryybyyrya", "aaaaaaaaaaa"],
      col: { y: "#f5c542", r: "#e0393e", b: "#3a7be0" },
      side: { x: 13, y: 6 } },
  ];
  const BY_ID = Object.fromEntries(ACCESSORIES.map((a) => [a.id, a]));
  const OUTLINE = "#24140f";

  let auth = null;
  let getPoints = () => 0;
  let unlocksAll = () => false; // admins can try every accessory; their real points still go on the board
  let lastSent = null;
  let board = "week";
  let mine = { accessories: [], is_public: true }; // your bear, from the board's `me` row
  let request = 0;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const plural = (n, word) => `${n.toLocaleString()} ${word}${n === 1 ? "" : "s"}`;
  const ordinal = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  const missing = (e) => /record_points|points_leaderboard|my_friends|friend_|set_bear|schema cache|does not exist/i.test(e?.message || "");
  const failText = (e) => missing(e)
    ? "The leaderboard isn’t switched on yet. Run supabase/leaderboard.sql in the Supabase SQL editor."
    : `Couldn’t load it. ${esc(e?.message || "")}`;

  // view: the accessory itself (front) or item.side
  function accessoryRects(item, view = item) {
    const px = view.px || item.px;
    return px.flatMap((row, dy) => [...row].map((ch, dx) => ch === "." ? "" :
      `<rect x="${view.x + dx}" y="${view.y + dy}" width="1" height="1" fill="${ch === "a" ? OUTLINE : item.col[ch]}"/>`)).join("");
  }

  // Just the accessory, cropped to its own pixels (the picker buttons)
  function accessorySvg(item) {
    const w = item.px[0].length, h = item.px.length;
    const s = Math.min(6, 36 / w, 24 / h); // fits a 36×24 box, small ones drawn bigger
    return `<svg viewBox="${item.x} ${item.y} ${w} ${h}" width="${w * s}" height="${h * s}" shape-rendering="crispEdges" aria-hidden="true">${accessoryRects(item)}</svg>`;
  }

  // Where the outfit sits on each frame: rows down per frame (missing = 0) from where it was drawn. Front poses
  // are measured against idle frame 0; side-on climbing poses use each accessory's side art, measured against
  // climb frame 0. A pose not listed (walk, sleep…) hides the outfit rather than float it in the wrong place.
  const POSES = {
    idle: [0, 0, 0, 1, 1, 0, 0, 0],
    wave: [],
    surprise: [0, -3, -2, -1, 0, 0],
    cheer: [0, -2, -2, 0],
  };
  const SIDE_POSES = {
    climb: [0, 0, -5, -5],
    climbjoy: [0, 0],
    climbcheer: [0, -1, -2, -1],
  };

  function fitOutfit(bear, anim, i) {
    const view = anim in SIDE_POSES ? "side" : anim in POSES ? "front" : "";
    const dy = view ? ((view === "side" ? SIDE_POSES : POSES)[anim][i] || 0) : 0;
    bear.outfit.querySelectorAll("[data-view]").forEach((g) => {
      g.style.display = g.dataset.view === view ? "" : "none";
      g.setAttribute("transform", `translate(0 ${dy})`);
    });
  }

  // Put accessories on any BearMascot (the treehouse, the Treehouse game). The first call hooks the sprite's
  // frame switch so the outfit follows him through every pose, whoever is animating him.
  function dress(bear, items) {
    if (!bear.outfit) {
      bear.outfit = document.createElementNS("http://www.w3.org/2000/svg", "g");
      bear.svg.appendChild(bear.outfit); // after every frame, so it's drawn on top
      const show = bear._show;
      bear._show = function (anim, i) { show.call(this, anim, i); this.frame = [anim, i]; fitOutfit(this, anim, i); };
      bear.frame = Object.keys(bear.groups).flatMap((anim) => bear.groups[anim].map((g, i) => g === bear.current && [anim, i])).find(Boolean) || ["idle", 0];
    }
    const worn = (items || []).map((id) => BY_ID[id]).filter(Boolean);
    bear.outfit.innerHTML = worn.map((a) => `<g data-view="front">${accessoryRects(a)}</g><g data-view="side">${accessoryRects(a, a.side)}</g>`).join("");
    fitOutfit(bear, bear.frame[0], bear.frame[1]);
  }

  // Hold one frame (what daily.html's showFrame does; not every sprite build has BearMascot.still)
  function showFrame(bear, anim, i) {
    clearInterval(bear.timer);
    bear.anim = null;
    bear._show(anim, i);
  }

  // Bear sitting still with his accessories on. The sprite script loads the first time a bear is drawn.
  async function drawBear(el, items, scale) {
    await loadAsset("./mascot/bear/bear-mascot.js?v=2");
    el.textContent = "";
    const bear = new window.BearMascot(el, { scale, anim: "idle" });
    dress(bear, items);
    showFrame(bear, "idle", 0);
    const worn = (items || []).filter((id) => BY_ID[id]);
    if (worn.length) bear.svg.setAttribute("aria-label", `Bear wearing ${worn.map((id) => BY_ID[id].name.toLowerCase()).join(" and ")}`);
    return bear;
  }

  // ── Bear at home: a full-screen pixel treehouse, in the Treehouse game's sunset colours ──
  // Drawn in sprite pixels around a 116×112 focus box; the sky and ground run far past it so any screen shape is filled.
  function houseSvg(focusHeight) {
    let seed = 11;
    const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const out = ['<g aria-hidden="true">'];
    const r = (col, x, y, w, h, extra = "") => out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}"${extra}/>`);
    const blob = (col, cx, cy, rad) => {
      for (let y = -rad; y <= rad; y++) { const hw = Math.round(Math.sqrt(rad * rad - y * y)); r(col, cx - hw, cy + y, hw * 2 + 1, 1); }
    };
    const leaves = (cx, cy, rad) => {
      blob("#1f3319", cx, cy + 1, rad);
      blob("#2f4a22", cx, cy, rad - 1);
      blob("#4a6a2a", cx - Math.round(rad * 0.3), cy - Math.round(rad * 0.3), Math.max(1, rad - 4));
      for (let y = -rad + 2; y < rad - 1; y++) {
        const hw = Math.round(Math.sqrt(rad * rad - y * y));
        if (R() < 0.8) r(y < 0 ? "#e0903a" : "#b0702e", cx - hw, cy + y, 1, 1);
      }
      for (let k = 0; k < rad; k++) if (R() < 0.5) r("#1f3319", cx - rad + 2 + Math.floor(R() * (2 * rad - 3)), cy - rad + 3 + Math.floor(R() * (2 * rad - 4)), 1, 1);
    };
    const anim = (cls, dur) => ` class="${cls}" style="animation-duration:${dur.toFixed(1)}s;animation-delay:-${(R() * dur).toFixed(1)}s"`;

    // Sky, stars and drifting clouds
    const SKY = ["#140c24", "#1d1130", "#2b1630", "#4a1d3c", "#7a2843", "#b23a3f", "#e0562f", "#fa7a2a", "#fda042", "#ffc46a"];
    r(SKY[0], -400, -400, 960, 362);
    SKY.forEach((col, i) => r(col, -400, -40 + i * 14, 960, i === SKY.length - 1 ? 40 : 15)); // the last band runs down behind the hills
    for (let i = 0; i < 40; i++) r(R() < 0.3 ? "#ffd27a" : "#fff0b8", Math.floor(-200 + R() * 560), Math.floor(-200 + R() * 200), 1, 1, anim("bh-twinkle", 2 + R() * 3));
    for (let i = 0; i < 4; i++) {
      const x = -260 + Math.floor(R() * 120), y = 8 + i * 17, w = 14 + Math.floor(R() * 12);
      out.push(`<g${anim("bh-cloud", 70 + R() * 50)}>`);
      r("#e0562f", x, y + 2, w, 2); r("#fda042", x + 2, y, w - 4, 3); r("#ffc46a", x + 5, y - 1, w - 11, 2);
      out.push("</g>");
    }
    // Hills
    [[-30, 118, 34], [40, 126, 38], [150, 120, 40], [230, 124, 36], [-110, 124, 40]].forEach(([x, y, rad]) => blob("#7a2843", x, y, rad));
    // Tree behind the house
    leaves(46, 34, 13); leaves(116, 30, 14); leaves(80, 16, 15); leaves(36, 62, 9); leaves(126, 62, 10);
    r("#3e2016", 71, 78, 18, 50); r("#7a4a28", 72, 78, 16, 50); r("#b0602e", 72, 78, 3, 50);
    for (let y = 86; y < 126; y += 5) r("#3e2016", 78 + (y % 3), y, 1, 3);
    for (let i = 0; i < 11; i++) { r("#4e2a1a", 60 + i, 84 + i, 2, 1); r("#4e2a1a", 98 - i, 84 + i, 2, 1); }
    r("#7a4a28", 48, 84, 1, 30); r("#7a4a28", 54, 84, 1, 30);
    for (let y = 86; y < 114; y += 4) r("#a8703c", 48, y, 7, 1);
    // Ground
    r("#5c2236", -400, 112, 960, 400); r("#8a3340", -400, 112, 960, 1);
    // Platform and walls
    r("#3e2016", 38, 80, 84, 4); r("#a8703c", 38, 80, 84, 2); r("#d4925a", 38, 80, 84, 1);
    for (let x = 41; x < 122; x += 6) r("#3e2016", x, 81, 1, 1);
    r("#3e2016", 46, 38, 68, 42);
    for (let y = 39; y < 80; y++) r((y - 39) % 3 === 0 ? "#7a4a28" : "#a8703c", 47, y, 66, 1);
    r("#c48850", 47, 39, 2, 41);
    // The front is cut away: Bear's room
    r("#3e2016", 52, 39, 56, 37);
    for (let y = 40; y < 74; y++) r((y - 40) % 4 === 3 ? "#a8703c" : "#c48850", 53, y, 54, 1);
    out.push(`<g opacity="0.14" class="bh-glow">`); blob("#ffd27a", 80, 56, 22); out.push("</g>");
    r("#5a3320", 53, 74, 54, 2);
    r("#c23504", 62, 74, 36, 1); r("#fa4c06", 62, 73, 36, 1);
    for (let x = 63; x < 98; x += 3) r("#fdd0b0", x, 73, 1, 1);
    // Window with the night sky
    r("#3e2016", 56, 45, 11, 10); r("#2b1630", 57, 46, 9, 8); r("#4a1d3c", 57, 50, 9, 4);
    r("#fff0b8", 58, 47, 1, 1, anim("bh-twinkle", 3)); r("#ffe9b0", 63, 47, 2, 2);
    r("#3e2016", 61, 46, 1, 8); r("#3e2016", 57, 50, 9, 1); r("#d4925a", 55, 55, 13, 1);
    // Study timetable on the wall, a lamp, books and a mug of cocoa
    r("#24140f", 92, 44, 7, 9); r("#fff0e6", 93, 45, 5, 7); r("#fa4c06", 94, 46, 3, 1); r("#7a2003", 94, 48, 3, 1); r("#7a2003", 94, 50, 2, 1);
    r("#24140f", 102, 40, 1, 7); r("#24140f", 100, 47, 5, 2); r("#fa4c06", 101, 47, 3, 1); r("#ffd27a", 101, 49, 3, 1);
    out.push(`<g opacity="0.22" class="bh-glow">`); blob("#ffd27a", 102, 51, 6); out.push("</g>");
    r("#24140f", 55, 70, 11, 4); r("#3f6fd8", 56, 71, 9, 2); r("#f6f1e7", 64, 71, 1, 2);
    r("#24140f", 56, 67, 9, 4); r("#d8343a", 57, 68, 7, 2); r("#f6f1e7", 63, 68, 1, 2);
    r("#24140f", 57, 64, 7, 4); r("#f2b53a", 58, 65, 5, 2); r("#f6f1e7", 62, 65, 1, 2);
    r("#24140f", 93, 68, 5, 6); r("#f6f1e7", 94, 69, 3, 4); r("#fa4c06", 94, 70, 3, 1);
    r("#24140f", 98, 69, 2, 1); r("#24140f", 99, 70, 1, 2); r("#24140f", 98, 72, 2, 1);
    [[95, 66], [96, 64], [95, 62]].forEach(([x, y], i) => r("#f6f1e7", x, y, 1, 1, ` class="bh-steam" style="animation-delay:-${i * 0.7}s"`));
    out.push(`</g><g class="bh-bear" tabindex="0" role="button" aria-label="Say hi to the bear"></g><g aria-hidden="true">`);
    // Fairy lights along the top of the room
    const LIGHTS = ["#ffd27a", "#ff8fb1", "#7fd1ff", "#b7f07a"];
    for (let x = 53; x < 107; x++) {
      const y = 41 + Math.round(1.6 * Math.sin(((x - 53) / 53) * Math.PI));
      r("#3e2016", x, y, 1, 1);
      if ((x - 55) % 5 === 0) r(LIGHTS[((x - 55) / 5) % 4], x, y + 1, 1, 1, anim("bh-twinkle", 1.6 + R() * 1.5));
    }
    // Roof and flag
    for (let k = 0; 78 - k * 4 >= 4; k++) {
      const rw = 78 - k * 4, rx = 80 - rw / 2, y = 37 - k;
      r("#3e2016", rx - 1, y, rw + 2, 1); r("#7a2e22", rx, y, rw, 1); r("#c4543a", rx, y, rw / 2, 1);
    }
    r("#3e2016", 80, 7, 1, 12); r("#fa4c06", 81, 7, 6, 2); r("#fa4c06", 81, 9, 4, 2); r("#ff8a4a", 81, 7, 6, 1);
    // Leaves in front, and a few falling
    leaves(42, 84, 6); leaves(119, 86, 7);
    for (let i = 0; i < 6; i++) r(R() < 0.5 ? "#e0903a" : "#b0702e", Math.floor(20 + R() * 120), 10, 2, 1, anim("bh-leaf", 9 + R() * 6));
    out.push("</g>");
    return `<svg class="bh-scene" viewBox="22 4 116 ${focusHeight}" preserveAspectRatio="xMidYMid meet" shape-rendering="crispEdges">${out.join("")}</svg>`;
  }
  const HOUSE_BEAR = { x: 60, y: 42 }; // sprite row 32 (his feet) on the rug at y 74

  // Tap reactions, in turn; dress() keeps the outfit on through each frame
  const REACTIONS = [
    { anim: "wave", frames: 16 },
    { anim: "cheer", frames: 12 },
    { anim: "surprise", frames: 6, hold: 500 },
  ];

  // Text drawn tiny on a canvas with every pixel snapped fully on or off, then scaled up crisp by CSS,
  // so it's as blocky as the sprites. Wraps at about 12 characters a line.
  function pixelText(text) {
    const lines = text.split(" ").reduce((ls, w) => {
      const last = ls[ls.length - 1];
      if (last && (last + " " + w).length <= 12) ls[ls.length - 1] = `${last} ${w}`; else ls.push(w);
      return ls;
    }, []);
    const c = document.createElement("canvas"), ctx = c.getContext("2d"), font = "bold 10px sans-serif", lh = 10;
    ctx.font = font;
    c.width = Math.ceil(Math.max(...lines.map((l) => ctx.measureText(l).width))) + 2;
    c.height = lines.length * lh + 2;
    ctx.font = font; ctx.fillStyle = "#fff"; ctx.textBaseline = "top"; ctx.textAlign = "center";
    lines.forEach((l, i) => ctx.fillText(l, c.width / 2, 1 + i * lh));
    const img = ctx.getImageData(0, 0, c.width, c.height);
    for (let i = 3; i < img.data.length; i += 4) img.data[i] = img.data[i] > 100 ? 255 : 0;
    ctx.putImageData(img, 0, 0);
    c.setAttribute("aria-hidden", "true");
    return c;
  }

  let house = null; // the open treehouse: { el, bear, own, close }

  // own: your bear, with the accessory picker; otherwise name + detail say whose it is
  // party: the Poetry easter egg (five fast taps on the section title): rave lights, Bear dancing, a banner
  async function openHouse({ own = false, name = "", items = [], detail = "", party = "" }) {
    house?.close();
    const back = document.activeElement;
    const title = own ? "Your treehouse" : `${esc(name)}’s treehouse`;
    const el = document.createElement("div");
    el.className = party ? "bear-house is-party" : "bear-house";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", party || (own ? "Your treehouse" : `${name}’s treehouse`));
    el.innerHTML = party ? `${houseSvg(112)}
      <div class="bh-rave" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <h1 class="bh-party-title"><span class="sr-only">${esc(party)}</span></h1>
      <button class="bear-house-close" type="button" aria-label="Close">×</button>` : `${houseSvg(own ? 136 : 112)}
      <div class="bear-house-panel">
        <strong>${title}</strong><span data-bh-detail>${esc(detail)}</span>
        ${own ? `<div class="bh-items" data-bh-items aria-label="Accessories"></div>
        <label class="bh-public"><input type="checkbox" data-bh-public /> Show me on the public leaderboard</label>
        <p class="bh-status" data-bh-status role="status" aria-live="polite"></p>` : ""}
      </div>
      <button class="bear-house-close" type="button" aria-label="Close the treehouse">×</button>`;
    if (party) el.querySelector(".bh-party-title").prepend(pixelText(party.toUpperCase()));
    document.body.appendChild(el);
    const me = { el, bear: null, own, close };
    house = me;
    let timer = null;
    let turn = 0;
    let busy = false;

    // Party: every reaction back to back, forever, a little faster than a tap reaction
    function dance(k = 0) {
      const r = REACTIONS[k % REACTIONS.length], n = me.bear.groups[r.anim].length;
      let i = 0;
      const step = () => {
        if (i >= r.frames) return dance(k + 1);
        showFrame(me.bear, r.anim, i % n);
        i++;
        timer = setTimeout(step, 95);
      };
      step();
    }
    // He's chilling: idle frame 6 is frame 0 with his eyes shut, so the outfit stays put while he blinks
    function blink() {
      showFrame(me.bear, "idle", 6);
      timer = setTimeout(() => { showFrame(me.bear, "idle", 0); timer = setTimeout(blink, 2500 + Math.random() * 3500); }, 170);
    }
    function react() {
      if (!me.bear || busy) return;
      busy = true;
      clearTimeout(timer);
      const r = REACTIONS[turn++ % REACTIONS.length];
      const n = me.bear.groups[r.anim].length;
      let i = 0;
      const step = () => {
        if (i < r.frames) {
          showFrame(me.bear, r.anim, i % n);
          i++;
          timer = setTimeout(step, 125);
          return;
        }
        timer = setTimeout(() => {
          showFrame(me.bear, "idle", 0);
          busy = false;
          timer = setTimeout(blink, 2500);
        }, r.hold || 0);
      };
      step();
    }
    function onKey(event) {
      if (event.key === "Escape") return close();
      if ((event.key === "Enter" || event.key === " ") && event.target.closest?.(".bh-bear")) { event.preventDefault(); return react(); }
      if (event.key !== "Tab") return;
      const stops = [...el.querySelectorAll("button:not(:disabled), input, .bh-bear")];
      const at = stops.indexOf(document.activeElement);
      if (at === -1 || (event.shiftKey && at === 0) || (!event.shiftKey && at === stops.length - 1)) {
        event.preventDefault();
        stops[event.shiftKey ? stops.length - 1 : 0].focus();
      }
    }
    function close() {
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey, true);
      el.remove();
      if (house === me) house = null;
      back?.focus?.();
    }
    // Clicks stay out of the page behind: the profile menu closes on outside clicks
    el.addEventListener("click", (event) => {
      event.stopPropagation();
      if (event.target.closest(".bear-house-close")) return close();
      if (event.target.closest(".bh-bear") && !party) return react();
      const item = event.target.closest("[data-item]");
      if (item && !item.disabled) wear(item.dataset.item);
    });
    el.addEventListener("change", (event) => {
      if (event.target.matches("[data-bh-public]")) saveBear({ ...mine, is_public: event.target.checked });
    });
    document.addEventListener("keydown", onKey, true);
    el.querySelector(".bear-house-close").focus();
    if (own) renderPicker();
    const bear = await drawBear(el.querySelector(".bh-bear"), own ? mine.accessories : items, 1);
    if (house !== me) return;
    me.bear = bear;
    bear.svg.setAttribute("x", HOUSE_BEAR.x);
    bear.svg.setAttribute("y", HOUSE_BEAR.y);
    if (own) dress(bear, mine.accessories); // in case the board's answer came in while the sprite loaded
    if (party) return dance();
    timer = setTimeout(blink, 1800);
  }

  function sendPoints() {
    const total = getPoints();
    if (!auth || !Number.isFinite(total) || total === lastSent) return Promise.resolve();
    lastSent = total;
    return auth.rpc("record_points", { total }).catch((e) => {
      if (!missing(e)) lastSent = null; // try again next save, unless the schema isn't there at all
      console.warn("Could not save leaderboard points", e);
    });
  }

  // ── Boards ────────────────────────────────────
  async function showBoard(which = board) {
    board = which;
    document.querySelectorAll("[data-lb-board]").forEach((b) => {
      b.classList.toggle("active", b.dataset.lbBoard === which);
      b.setAttribute("aria-selected", String(b.dataset.lbBoard === which));
    });
    const list = $("leaderboardList");
    const ticket = ++request;
    list.innerHTML = `<p class="inbox-empty">Loading…</p>`;
    try {
      await sendPoints(); // so your own row is current
      const data = await auth.rpc(which === "friends" ? "my_friends" : "points_leaderboard", which === "friends" ? {} : { board: which });
      if (ticket !== request) return;
      if (which === "friends") renderFriends(list, data);
      else renderBoard(list, data, which);
    } catch (e) {
      if (ticket !== request) return;
      console.error(e);
      list.innerHTML = `<p class="inbox-empty">${failText(e)}</p>`;
    }
  }

  function renderBoard(list, data, which) {
    const top = data?.top || [];
    const me = data?.me;
    if (me) mine = { accessories: me.accessories || [], is_public: me.is_public };
    const unit = (n) => plural(n, "point");
    const podium = [top[1], top[0], top[2]].map((p, i) => p ? `
      <li class="lb-step lb-step-${p.place}" ${p.place === 1 ? 'aria-current="true"' : ""}>
        <button class="lb-bear" type="button" data-bear="${i}" aria-label="Visit ${esc(p.username)}’s treehouse"></button>
        <div class="lb-block" aria-label="${ordinal(p.place)} place">${p.place}</div>
        <span class="lb-name">${esc(p.username)}</span>
        <span class="lb-pts">${unit(p.points)}</span>
      </li>` : `<li class="lb-step lb-step-empty" aria-hidden="true"><div class="lb-block"></div></li>`).join("");
    const rest = top.slice(3).map((p) => `
      <li class="lb-row${me?.username === p.username ? " is-me" : ""}">
        <span class="lb-place">${p.place}</span><span class="lb-row-name">${esc(p.username)}</span><span class="lb-row-pts">${p.points.toLocaleString()}</span>
      </li>`).join("");
    const when = which === "week" ? " this week" : "";
    const meLine = !me ? "Sign in and learn some cards to get on the board."
      : !me.is_public ? "You’re hidden from the public board. Change it in Your bear."
      : me.place ? `You’re ${ordinal(me.place)} with ${unit(me.points)}${when}.`
      : which === "week" ? "No points yet this week. Learn a card to get on the board." : "Learn a card to get on the board.";
    list.innerHTML = top.length
      ? `<ol class="lb-podium" aria-label="Top three">${podium}</ol>${rest ? `<ol class="lb-rows">${rest}</ol>` : ""}<p class="lb-me">${meLine}</p>`
      : `<p class="inbox-empty">${which === "week" ? "No one has learned anything yet this week. Be first." : "No points yet. Be first."}</p><p class="lb-me">${meLine}</p>`;
    const order = [top[1], top[0], top[2]];
    list.querySelectorAll("[data-bear]").forEach((el) => {
      const p = order[el.dataset.bear];
      drawBear(el, p.accessories, p.place === 1 ? 2.4 : 2).catch(console.error);
      el.addEventListener("click", () => openHouse({ name: p.username, items: p.accessories,
        detail: `${ordinal(p.place)} ${which === "week" ? "this week" : "of all time"} · ${unit(p.points)}` }).catch(console.error));
    });
  }

  function renderFriends(list, data) {
    const friends = data?.friends || [];
    const incoming = data?.incoming || [];
    const outgoing = data?.outgoing || [];
    const requests = incoming.map((name) => `
      <li class="lb-row lb-request">
        <span class="lb-row-name">${esc(name)}</span>
        <button class="button-primary lb-small" type="button" data-accept="${esc(name)}">Accept</button>
        <button class="button-secondary lb-small" type="button" data-remove="${esc(name)}">Decline</button>
      </li>`).join("");
    const rows = friends.map((f, i) => `
      <li class="lb-row lb-friend${f.me ? " is-me" : ""}">
        <span class="lb-place">${i + 1}</span>
        <span class="lb-row-name">${esc(f.username)}${f.me ? " (you)" : ""}
          <small>${plural(f.week_points, "point")} this week · ${plural(f.minutes, "min")} in the app</small></span>
        <span class="lb-row-pts" title="All-time points">${f.points.toLocaleString()}</span>
        ${f.me ? "<span></span>" : `<button class="lb-x" type="button" data-unfriend="${esc(f.username)}" aria-label="Remove ${esc(f.username)}">×</button>`}
      </li>`).join("");
    const waiting = outgoing.map((name) =>
      `<span class="lb-chip">${esc(name)} <button class="lb-x" type="button" data-remove="${esc(name)}" aria-label="Cancel request to ${esc(name)}">×</button></span>`).join("");
    list.innerHTML = `
      <form class="lb-add" data-friend-form>
        <input name="friend" class="feedback-textarea lb-input" placeholder="Friend’s username" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" aria-label="Friend’s username" required />
        <button class="button-primary lb-small" type="submit">Add</button>
      </form>
      <p class="feedback-status" data-friend-status role="status" aria-live="polite"></p>
      ${requests ? `<p class="lb-section">Friend requests</p><ul class="lb-rows">${requests}</ul>` : ""}
      ${friends.length > 1 ? `<p class="lb-section">This week</p>` : ""}
      <ol class="lb-rows">${rows}</ol>
      ${friends.length < 2 ? `<p class="lb-me">Add friends by username. Once they accept, you’ll see each other’s points and time in the app.</p>` : ""}
      ${waiting ? `<p class="lb-section">Waiting for them to accept</p><div class="lb-chips">${waiting}</div>` : ""}`;
  }

  async function friendAction(fn, name, okText) {
    const status = document.querySelector("[data-friend-status]");
    try {
      const result = await auth.rpc(fn, { friend_name: name });
      await showBoard("friends");
      const text = typeof okText === "function" ? okText(result) : okText;
      const fresh = document.querySelector("[data-friend-status]");
      if (fresh && text) { fresh.textContent = text; fresh.dataset.tone = "success"; }
    } catch (e) {
      console.error(e);
      if (status) { status.textContent = missing(e) ? failText(e) : e.message; status.dataset.tone = "error"; }
    }
  }

  // ── Your bear: the treehouse with the accessory picker ──
  async function showBear() {
    openHouse({ own: true }).catch(console.error);
    try {
      await sendPoints();
      const data = await auth.rpc("points_leaderboard", { board: "all" });
      if (data?.me) mine = { accessories: data.me.accessories || [], is_public: data.me.is_public };
      renderPicker();
    } catch (e) {
      console.error(e);
      setStatus(missing(e) ? failText(e) : "");
    }
  }

  function setStatus(text) {
    const status = house?.el.querySelector("[data-bh-status]");
    if (status) status.textContent = text;
  }

  function renderPicker() {
    if (!house?.own) return;
    const el = house.el;
    const points = getPoints();
    const unlockPoints = unlocksAll() ? Infinity : points;
    const next = ACCESSORIES.find((a) => a.at > unlockPoints);
    el.querySelector("[data-bh-detail]").textContent = `${plural(points, "point")} learned · ` +
      (next ? `${plural(next.at - points, "more point")} to unlock the ${next.name.toLowerCase()}` : unlocksAll() ? "admin: everything’s unlocked" : "everything’s unlocked");
    el.querySelector("[data-bh-items]").innerHTML = ACCESSORIES.map((a) => {
      const locked = unlockPoints < a.at;
      const on = mine.accessories.includes(a.id);
      return `<button class="bh-item${on ? " is-on" : ""}" type="button" data-item="${a.id}" aria-pressed="${on}" ${locked ? "disabled" : ""}>
        ${accessorySvg(a)}<span>${a.name}</span>${locked ? `<small>${a.at.toLocaleString()}</small>` : ""}</button>`;
    }).join("");
    el.querySelector("[data-bh-public]").checked = mine.is_public !== false;
    if (house.bear) dress(house.bear, mine.accessories);
  }

  // One accessory per slot: a beanie replaces a crown; wearing it again takes it off
  function wear(id) {
    const item = BY_ID[id];
    const others = mine.accessories.filter((x) => BY_ID[x] && BY_ID[x].slot !== item.slot);
    saveBear({ ...mine, accessories: mine.accessories.includes(id) ? others : others.concat(id) });
  }

  async function saveBear(next) {
    const before = mine;
    mine = next;
    renderPicker();
    setStatus("");
    try {
      await auth.rpc("set_bear", { items: next.accessories, show_public: next.is_public });
    } catch (e) {
      console.error(e);
      mine = before;
      renderPicker();
      setStatus(missing(e) ? failText(e) : `Couldn’t save. ${e.message}`);
    }
  }

  function init(options) {
    auth = options.auth;
    getPoints = options.getPoints;
    unlocksAll = options.unlocksAll || unlocksAll;
    document.querySelectorAll("[data-lb-board]").forEach((b) => b.addEventListener("click", () => showBoard(b.dataset.lbBoard)));
    const list = $("leaderboardList");
    list.addEventListener("submit", (event) => {
      if (!event.target.matches("[data-friend-form]")) return;
      event.preventDefault();
      const name = event.target.friend.value.trim();
      if (name) friendAction("friend_request", name, (r) => ({ sent: `Request sent to ${name}.`, accepted: `You and ${name} are friends now.`, already: `You’ve already asked ${name}.` })[r]);
    });
    list.addEventListener("click", (event) => {
      const b = event.target.closest("button");
      if (!b) return;
      if (b.dataset.accept) friendAction("friend_request", b.dataset.accept, `You and ${b.dataset.accept} are friends now.`);
      else if (b.dataset.remove) friendAction("friend_remove", b.dataset.remove, "");
      else if (b.dataset.unfriend && confirm(`Remove ${b.dataset.unfriend} from your friends?`)) friendAction("friend_remove", b.dataset.unfriend, "");
    });
  }

  window.BarebonesLeaderboard = { init, sendPoints, showBoard: () => showBoard(), showBear, dress, ACCESSORIES,
    party: (banner) => openHouse({ party: banner }).catch(console.error) };
})();
