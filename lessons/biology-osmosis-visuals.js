// Drawn diagrams for the osmosis lesson (lessons/biology-osmosis.js), shown in Bear's chat by id (bear-chat.js
// visualHtml). Pre-drawn and checked, never made by the model. One symbol set across all of them, coloured by the
// theme through bear-chat.css (.bl-vis): water = blue dot, sugar = orange hexagon, dashed line = selectively
// permeable membrane, thick green = cell wall. Each entry has the picture and a line telling Bear what it shows.
(function () {
  "use strict";

  const W = (x, y, held = false) => `<circle class="w${held ? " held" : ""}" cx="${x}" cy="${y}" r="6"/>`;
  const S = (x, y, r = 9) => `<polygon class="s" points="${[0, 1, 2, 3, 4, 5].map((i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ")}"/>`;
  const T = (x, y, text, cls = "t", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  // A line with its head drawn as a triangle (no markers: their ids would clash between pictures).
  function A(x1, y1, x2, y2, cls = "arr", head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - head * Math.cos(a), by = y2 - head * Math.sin(a);
    const px = (head * 0.6) * Math.sin(a), py = (head * 0.6) * Math.cos(a);
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>` +
      `<polygon class="${cls}-h" points="${x2},${y2} ${(bx + px).toFixed(1)},${(by - py).toFixed(1)} ${(bx - px).toFixed(1)},${(by + py).toFixed(1)}"/>`;
  }
  // A water molecule on the move (bear-chat.css .trav): from (x1, y1) to (x2, y2), again and again.
  const M = (x1, y1, x2, y2, delay = 0, dur = 2.4) =>
    `<circle class="w trav" cx="${x1}" cy="${y1}" r="5" style="--dx:${x2 - x1}px;--dy:${y2 - y1}px;animation-delay:${delay}s;animation-duration:${dur}s"/>`;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

  // Ten places, 2 rows of 5, filled in order: w = water, s = sugar, h = water held by a sugar.
  function places(x0, y0, kinds) {
    return kinds.map((k, i) => {
      const x = x0 + (i % 5) * 26, y = y0 + Math.floor(i / 5) * 30;
      return (k === "s" ? S(x, y) : W(x, y, k === "h")).replace("/>", ` style="--i:${i}"/>`);
    }).join("");
  }
  const DILUTE = ["w", "w", "w", "w", "w", "w", "s", "w", "w", "w"]; // 9 water, 1 sugar
  const CONC = ["w", "s", "w", "s", "w", "s", "w", "w", "s", "w"]; // 6 water, 4 sugar
  // The same boxes with the water beside each sugar held: dilute 8 free, concentrated 3 free.
  const DILUTE_HELD = ["w", "w", "w", "w", "w", "w", "s", "h", "w", "w"];
  const CONC_HELD = ["h", "s", "h", "s", "w", "s", "w", "w", "s", "h"];

  const legend = (y, extra = "") => `<g>${W(22, y)}${T(32, y + 4, "water", "t m", "start")}${S(92, y)}${T(104, y + 4, "sugar", "t m", "start")}
    <line class="mem" x1="160" y1="${y - 8}" x2="160" y2="${y + 8}"/>${T(168, y + 4, "membrane", "t m", "start")}${extra}</g>`;

  // V1: the hook. Limp celery in cold water goes crisp; salted cucumber goes limp and wet.
  function celery(x, y, crisp) {
    const stalk = crisp ? `M${x},${y} L${x},${y - 78}` : `M${x},${y} C${x},${y - 40} ${x + 6},${y - 58} ${x + 34},${y - 62}`;
    const tip = crisp ? [x, y - 78] : [x + 34, y - 62];
    return `<path class="stalk" d="${stalk}"/>` +
      `<path class="leaf" d="M${tip[0]},${tip[1]} q-12,-10 -4,-22 q8,8 4,22 z M${tip[0]},${tip[1]} q12,-8 18,-2 q-8,10 -18,2 z"/>`;
  }
  function glass(x, y) {
    return `<rect class="water-fill" x="${x - 22}" y="${y - 40}" width="44" height="40" rx="3"/>` +
      `<path class="glass" d="M${x - 24},${y - 72} L${x - 22},${y + 2} H${x + 22} L${x + 24},${y - 72}"/>`;
  }
  function cucumber(x, y, limp) {
    const r = limp ? 22 : 25;
    let s = `<ellipse class="cuc-skin" cx="${x}" cy="${y}" rx="${r + 3}" ry="${limp ? 8 : 10}"/><ellipse class="cuc" cx="${x}" cy="${y - 2}" rx="${r}" ry="${limp ? 6 : 8}"/>`;
    if (!limp) for (const [dx, dy] of [[-10, -8], [4, -11], [12, -6], [-2, -5]]) s += `<rect class="salt" x="${x + dx}" y="${y + dy}" width="4" height="4"/>`;
    else for (const [n, [dx, dy]] of [[-30, 6], [-18, 9], [24, 7], [33, 5], [6, 10]].entries()) s += `<circle class="w bead" cx="${x + dx}" cy="${y + dy}" r="3.5" style="--i:${n}"/>`;
    return s;
  }
  const V1 = svg(320, 170, "Limp celery in cold water goes crisp; salted cucumber slices go limp and sit in water.", `
    ${T(80, 16, "Celery in cold water", "t")}
    ${glass(45, 128)}${celery(45, 116, false)}${A(80, 92, 108, 92, "arr-ink")}${glass(130, 128)}${celery(130, 116, true)}
    ${T(45, 150, "limp", "t m")}${T(130, 150, "an hour later: crisp", "t m")}
    ${T(250, 16, "Cucumber with salt", "t")}
    ${cucumber(250, 62, false)}${A(250, 80, 250, 98, "arr-ink")}${cucumber(250, 120, true)}
    ${T(250, 150, "limp, sitting in water", "t m")}`);

  // V2: the counting boxes.
  const V2 = svg(320, 132, "Two boxes the same size. Dilute: 9 water molecules and 1 sugar. Concentrated: 6 water molecules and 4 sugar.", `
    ${T(80, 16, "Dilute")}${T(240, 16, "Concentrated")}
    <rect class="box" x="10" y="26" width="140" height="70" rx="10"/><rect class="box" x="170" y="26" width="140" height="70" rx="10"/>
    ${places(28, 46, DILUTE)}${places(188, 46, CONC)}
    ${T(80, 114, "9 water, 1 sugar", "t m")}${T(240, 114, "6 water, 4 sugar", "t m")}`);

  // V3: the same two side by side with a membrane between. Frame 1: random crossings both ways; frame 2: water held
  // by sugar, free molecules counted, and the net flow.
  function V3(frame) {
    const held = frame === 2;
    const arrows = held
      ? `${A(140, 61, 180, 61, "arr big")}${A(180, 71, 142, 71, "arr")}`
      : `${A(142, 61, 178, 61, "arr")}${A(178, 71, 142, 71, "arr")}`;
    return svg(320, 168, held
      ? "Dilute and concentrated side by side with a membrane between. Sugar holds some water close: 8 free water molecules on the dilute side, 3 on the concentrated side. A big arrow shows more water crossing into the concentrated side than comes back."
      : "Dilute and concentrated side by side with a dashed membrane between. Water molecules cross both ways at random; sugar is too big to cross.", `
      ${T(85, 18, "Dilute")}${T(235, 18, "Concentrated")}
      <rect class="box" x="10" y="28" width="300" height="76" rx="10"/>
      <line class="mem" x1="160" y1="28" x2="160" y2="104"/>
      ${places(28, 50, held ? DILUTE_HELD : DILUTE)}${places(188, 50, held ? CONC_HELD : CONC)}
      ${arrows}
      ${held ? M(132, 61, 186, 61, 0) + M(132, 61, 186, 61, 0.6) + M(132, 61, 186, 61, 1.2) + M(132, 61, 186, 61, 1.8) + M(188, 71, 134, 71, 0.9)
        : M(132, 61, 186, 61, 0) + M(132, 61, 186, 61, 1.2) + M(188, 71, 134, 71, 0.6) + M(188, 71, 134, 71, 1.8)}
      ${held ? `${T(85, 124, "free water: 8", "t")}${T(235, 124, "free water: 3", "t")}`
        : `${T(160, 124, "water crosses both ways · sugar can't get through", "t m")}`}
      ${legend(148, held ? `${W(262, 148, true)}${T(272, 152, "held", "t m", "start")}` : "")}`);
  }

  // V4: a U-tube with a membrane across the bottom, at the start and an hour later.
  function utube(x0, lvlL, lvlR, after) {
    const L = x0, R = x0 + 96, w = 34, top = 30, base = 150;
    // After: the levels move from equal (70) to where they end, so the student sees it happen (bear-chat.css .rise, .fall).
    const fill = `<rect class="liq${after ? " fall" : ""}" x="${L}" y="${lvlL}" width="${w}" height="${base - lvlL}" style="--from:${((base - 70) / (base - lvlL)).toFixed(3)}"/>` +
      `<rect class="liq conc${after ? " rise" : ""}" x="${R}" y="${lvlR}" width="${w}" height="${base - lvlR}" style="--from:${((base - 70) / (base - lvlR)).toFixed(3)}"/>` +
      `<rect class="liq" x="${L}" y="${base}" width="${(R + w - L) / 2}" height="30"/>` +
      `<rect class="liq conc" x="${(L + R + w) / 2}" y="${base}" width="${(R + w - L) / 2}" height="30"/>`;
    const outline = `<path class="tube" d="M${L},${top} V${base + 30} H${R + w} V${top} M${L + w},${top} V${base} H${R} V${top}"/>`;
    const mid = (L + R + w) / 2;
    const glyphs = W(L + 10, base - 38) + S(L + 23, base - 18, 7) +
      S(R + 11, Math.max(lvlR, 70) + 22, 7) + W(R + 24, Math.max(lvlR, 70) + 40) + S(R + 22, base - 22, 7) + S(R + 12, base + 6, 7) + W(L + 30, base + 15) + W(R + 6, base + 22);
    return fill + glyphs + outline + `<line class="mem" x1="${mid}" y1="${base}" x2="${mid}" y2="${base + 30}"/>` +
      (after ? A(mid - 14, base + 15, mid + 16, base + 15, "arr big") + A(R + w + 10, lvlR + 2, R + w + 10, lvlR + 32, "arr-ink") +
        M(mid - 22, base + 9, mid + 22, base + 9, 0, 2) + M(mid - 22, base + 21, mid + 22, base + 21, 1, 2) : M(mid - 20, base + 9, mid + 20, base + 9, 0, 2.4) + M(mid + 20, base + 21, mid - 20, base + 21, 1.2, 2.4));
  }
  const V4 = svg(320, 230, "A U-tube with a membrane across the bottom: dilute on the left, concentrated sugar on the right. At the start the levels are equal; an hour later the concentrated side has risen, and the weight of the raised liquid pushes back.", `
    ${T(75, 16, "At the start")}${T(245, 16, "An hour later")}
    ${utube(8, 70, 70, false)}${utube(172, 96, 44, true)}
    ${T(25, 198, "dilute", "t m")}${T(121, 198, "concentrated", "t m")}${T(189, 198, "dilute", "t m")}${T(285, 198, "concentrated", "t m")}
    ${T(160, 222, "dashed: membrane · grey arrow: raised liquid pushes back", "t m")}`);

  // A plant cell outline: wall (green), then a dashed membrane and vacuole that depend on its state.
  function plantCell(x, y, w, h, state) {
    const wall = `<rect class="wall" x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>`;
    if (state === "plasmolysed") {
      const cx = x + w / 2, cy = y + h / 2, rx = w / 2 - 18, ry = h / 2 - 20;
      return `<rect class="gap" x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 6}" rx="6"/>${wall}<g class="shrink">` +
        `<path class="cyto mem-fill" d="M${cx - rx},${cy} C${cx - rx},${cy - ry - 6} ${cx + rx},${cy - ry + 4} ${cx + rx},${cy - 2} C${cx + rx + 2},${cy + ry} ${cx - rx + 4},${cy + ry + 4} ${cx - rx},${cy} Z"/>` +
        `<ellipse class="sap" cx="${cx}" cy="${cy}" rx="${rx - 10}" ry="${ry - 8}"/></g>`;
    }
    // Flaccid: the membrane is still against the wall, but the vacuole has shrunk and nothing presses outwards.
    const vin = state === "turgid" ? 11 : 22;
    return `${wall}<rect class="cyto mem-fill" x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" rx="5"/>` +
      `<rect class="sap${state === "turgid" ? " swell" : ""}" x="${x + vin}" y="${y + vin}" width="${w - 2 * vin}" height="${h - 2 * vin}" rx="${state === "turgid" ? 8 : 12}"/>`;
  }

  // V5: a cell is a bag of solution.
  const V5 = svg(320, 214, "A plant cell next to an outside solution with more sugar than the cell contents. The cell membrane is the bag; inside it the cytoplasm and vacuole sap are water with sugar dissolved in them, a solution. The cell wall outside the membrane lets everything through.", `
    <rect class="wall" x="14" y="20" width="160" height="128" rx="12"/><rect class="mesh" x="14" y="20" width="160" height="128" rx="12"/>
    <rect class="cyto mem-fill" x="22" y="28" width="144" height="112" rx="8"/>
    <rect class="sap" x="46" y="50" width="96" height="70" rx="12"/>
    ${W(34, 44)}${S(152, 46, 7)}${W(152, 128)}${W(70, 70)}${S(96, 76, 7)}${W(120, 70)}${W(84, 102)}${W(116, 100)}${S(34, 126, 7)}
    <rect class="box" x="200" y="20" width="110" height="128" rx="10"/>
    ${W(222, 44)}${W(252, 40)}${W(284, 48)}${S(236, 72, 7)}${S(268, 74, 7)}${S(220, 102, 7)}${W(250, 106)}${S(290, 100, 7)}${S(270, 128, 7)}${W(228, 132)}
    ${T(94, 168, "cell membrane = the bag", "t")}${T(94, 184, "inside: water + sugars + salts", "t m")}
    ${T(255, 168, "outside solution", "t")}${T(255, 184, "more sugar than inside", "t m")}
    ${T(160, 206, "green wall outside the membrane: lets everything through", "t m")}`);

  // V6: one plant cell in three solutions.
  const V6 = svg(320, 214, "The same plant cell three ways. Turgid: water in, vacuole full, membrane pressed against the wall. Flaccid: some water lost, soft. Plasmolysed: lots of water lost, the membrane has pulled away from the wall and the gap is filled with the outside solution.", `
    ${plantCell(10, 22, 92, 112, "turgid")}${plantCell(114, 22, 92, 112, "flaccid")}${plantCell(218, 22, 92, 112, "plasmolysed")}
    ${A(4, 60, 22, 60, "arr")}${A(4, 100, 22, 100, "arr")}
    ${A(286, 78, 314, 66, "arr")}${A(286, 92, 314, 104, "arr")}
    ${M(0, 60, 26, 60, 0, 1.8)}${M(0, 100, 26, 100, 0.9, 1.8)}${M(282, 80, 312, 67, 0.4, 1.8)}${M(282, 90, 312, 103, 1.3, 1.8)}
    ${T(56, 152, "Turgid")}${T(160, 152, "Flaccid")}${T(264, 152, "Plasmolysed")}
    ${T(56, 168, "gained water", "t m")}${T(160, 168, "lost some", "t m")}${T(264, 168, "lost lots", "t m")}
    <rect class="wall-key" x="8" y="186" width="16" height="8" rx="2"/>${T(28, 194, "wall", "t m", "start")}
    <line class="mem" x1="62" y1="190" x2="80" y2="190"/>${T(84, 194, "membrane", "t m", "start")}
    <rect class="sap" x="142" y="185" width="14" height="10" rx="3"/>${T(160, 194, "vacuole", "t m", "start")}
    <rect class="gap" x="208" y="185" width="14" height="10" rx="3"/>${T(226, 194, "outside solution", "t m", "start")}`);

  // V7: plant and animal cells in a more dilute and a more concentrated solution. Frame 1 hides the animal row.
  function animal(cx, cy, swollen) {
    if (swollen) {
      return `<circle class="cyto animal a-swell" cx="${cx}" cy="${cy}" r="30"/>` +
        `<path class="burst" d="M${cx + 22},${cy - 22} l7,-7 M${cx + 28},${cy - 12} l9,-3 M${cx + 14},${cy - 28} l3,-9"/>` +
        A(cx - 48, cy, cx - 32, cy, "arr") + A(cx, cy + 46, cx, cy + 32, "arr");
    }
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const a = (Math.PI * 2 * i) / 24, r = i % 2 ? 15 : 19;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `<polygon class="cyto animal a-shrink" points="${pts.join(" ")}"/>` + A(cx + 22, cy, cx + 40, cy, "arr") + A(cx, cy + 22, cx, cy + 38, "arr");
  }
  function V7(frame) {
    const shown = frame === 2;
    const hidden = (x) => `<rect class="hide" x="${x}" y="150" width="118" height="100" rx="10"/>${T(x + 59, 206, "?", "t q")}`;
    return svg(320, 262, shown
      ? "A grid. Plant cell in a more dilute solution: turgid, the wall pushes back. Plant cell in a more concentrated solution: plasmolysed. Animal cell in a more dilute solution: swells and may burst, no wall to push back. Animal cell in a more concentrated solution: shrinks."
      : "A grid. Plant cell in a more dilute solution: turgid. Plant cell in a more concentrated solution: plasmolysed. The animal cell row is hidden for you to predict.", `
      ${T(130, 16, "more dilute", "t")}${T(130, 30, "than the cell", "t m")}${T(258, 16, "more concentrated", "t")}${T(258, 30, "than the cell", "t m")}
      ${T(36, 86, "Plant", "t")}${T(36, 206, "Animal", "t")}${T(36, 220, "(no wall)", "t m")}
      ${plantCell(84, 40, 92, 84, "turgid")}${plantCell(212, 40, 92, 84, "plasmolysed")}
      ${T(130, 140, "turgid: wall pushes back", "t m")}${T(258, 140, "plasmolysed", "t m")}
      ${shown ? `${animal(130, 196, true)}${animal(258, 196, false)}${T(130, 256, "swells, may burst", "t m")}${T(258, 256, "shrinks", "t m")}`
        : hidden(71) + hidden(199)}`);
  }

  // V8: a bacterium on salted food.
  const V8 = svg(320, 196, "A bacterium on salted food. The salt has dissolved into a strong salt solution around it. Water leaves the bacterium by osmosis; its membrane has pulled away from its wall: plasmolysed.", `
    <rect class="food" x="0" y="150" width="320" height="46"/>${T(160, 178, "salted food", "t")}
    <rect class="gap" x="40" y="20" width="240" height="128" rx="18"/>
    <rect class="wall" x="96" y="56" width="128" height="58" rx="29"/>
    <rect class="cyto mem-fill" x="124" y="70" width="72" height="30" rx="15"/>
    ${[[56, 36], [70, 128], [262, 40], [250, 126], [160, 30], [100, 134], [214, 132], [54, 86], [276, 86]].map(([x, y]) => `<rect class="salt" x="${x}" y="${y}" width="6" height="6"/>`).join("")}
    ${A(150, 85, 150, 40, "arr")}${A(176, 85, 186, 134, "arr")}${A(130, 85, 70, 70, "arr")}
    ${M(150, 85, 150, 36, 0, 2)}${M(176, 85, 188, 138, 0.7, 2)}${M(130, 85, 66, 69, 1.4, 2)}
    ${T(160, 14, "strong salt solution: fewer free water molecules", "t m")}
    ${T(250, 82, "water", "t m")}${T(250, 96, "leaves", "t m")}`);

  // V9: the three ways across. Diffusion (any particle, many to few, no membrane needed), osmosis (water only, across
  // a membrane) and active transport (few to many, against the gradient, pumped by a carrier that uses ATP).
  // A moving sugar or ion (bear-chat.css .trav), like M() for water.
  const P = (kind, x1, y1, x2, y2, delay = 0, dur = 2.6) => {
    const style = `style="--dx:${x2 - x1}px;--dy:${y2 - y1}px;animation-delay:${delay}s;animation-duration:${dur}s"`;
    return kind === "ion" ? `<rect class="salt trav" x="${x1 - 4}" y="${y1 - 4}" width="8" height="8" ${style}/>`
      : S(x1, y1, 7).replace('class="s"', `class="s trav" ${style}`);
  };
  const ion = (x, y) => `<rect class="salt" x="${x - 4}" y="${y - 4}" width="8" height="8"/>`;
  const V9 = svg(320, 292, "Three ways across, one row each. Diffusion: sugar particles crowded on the left spread to the right, where there are few; no membrane, no energy. Osmosis: water crosses a dashed membrane from the side with more water to the side with less; the sugar stays put; no energy. Active transport: mineral ions are pumped across the membrane from the soil, where there are few, into a root hair cell that already has many, through a carrier protein marked with an energy bolt for ATP.", `
    ${T(10, 16, "Diffusion", "t", "start")}${T(310, 16, "many → few · no energy", "t m", "end")}
    <rect class="box" x="10" y="24" width="300" height="58" rx="10"/>
    ${[[28, 40], [52, 40], [76, 40], [100, 40], [40, 66], [64, 66], [88, 66]].map(([x, y]) => S(x, y, 7)).join("")}${S(238, 40, 7)}${S(284, 66, 7)}
    ${A(124, 53, 206, 53, "arr-ink")}${P("s", 112, 40, 250, 40, 0)}${P("s", 100, 66, 240, 66, 1.3)}

    ${T(10, 98, "Osmosis", "t", "start")}${T(310, 98, "water only · across a membrane · no energy", "t m", "end")}
    <rect class="box" x="10" y="106" width="300" height="58" rx="10"/><line class="mem" x1="160" y1="106" x2="160" y2="164"/>
    ${[[28, 122], [52, 122], [76, 122], [100, 122], [124, 122], [40, 148], [64, 148], [88, 148], [112, 148]].map(([x, y]) => W(x, y)).join("")}
    ${W(186, 122)}${S(212, 122, 7)}${W(240, 122)}${S(266, 122, 7)}${W(292, 122)}${S(198, 148, 7)}${W(226, 148)}${S(254, 148, 7)}${W(282, 148)}
    ${A(142, 135, 178, 135, "arr")}${M(134, 135, 188, 135, 0)}${M(134, 135, 188, 135, 1.2)}

    ${T(10, 180, "Active transport", "t", "start")}${T(310, 180, "few → many · uses energy (ATP)", "t m", "end")}
    <rect class="box" x="10" y="188" width="300" height="58" rx="10"/><line class="mem" x1="160" y1="188" x2="160" y2="246"/>
    ${ion(56, 204)}${ion(104, 230)}${[[190, 204], [222, 204], [256, 204], [290, 204], [206, 230], [240, 230], [274, 230]].map(([x, y]) => ion(x, y)).join("")}
    ${A(118, 217, 150, 217, "arr-ink")}${A(170, 217, 186, 217, "arr-ink")}
    <rect class="pump" x="151" y="208" width="18" height="18" rx="5"/><polygon class="atp" points="162,190 154,201 159,201 156,210 166,198 161,198"/>
    ${P("ion", 112, 217, 196, 217, 0.4, 2.2)}
    ${T(85, 262, "soil water: few ions", "t m")}${T(235, 262, "root hair cell: many", "t m")}
    <g>${W(22, 280)}${T(32, 284, "water", "t m", "start")}${S(84, 280)}${T(96, 284, "sugar", "t m", "start")}${ion(140, 280)}${T(150, 284, "ion", "t m", "start")}
    <line class="mem" x1="182" y1="272" x2="182" y2="288"/>${T(190, 284, "membrane", "t m", "start")}<rect class="pump" x="254" y="273" width="13" height="13" rx="4"/>${T(272, 284, "pump", "t m", "start")}</g>`);

  // Bear can't see the picture: its label is what he's told was shown (bear-chat.js shownNote).
  const pic = (html) => ({ html, desc: html.match(/aria-label="([^"]*)"/)[1] });
  window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, {
    "osmosis-V1": { 1: pic(V1) },
    "osmosis-V2": { 1: pic(V2) },
    "osmosis-V3": { 1: pic(V3(1)), 2: pic(V3(2)) },
    "osmosis-V4": { 1: pic(V4) },
    "osmosis-V5": { 1: pic(V5) },
    "osmosis-V6": { 1: pic(V6) },
    "osmosis-V7": { 1: pic(V7(1)), 2: pic(V7(2)) },
    "osmosis-V8": { 1: pic(V8) },
    "osmosis-V9": { 1: pic(V9) },
  });
})();
