// Drawn diagrams for Statistics 1, types of data and averages (lessons/maths-statistics-1.js), shown in Bear's chat by
// id (bear-chat.js visualHtml). Pre-drawn and checked, never made by the model. One model of the mean all the way
// through (the total, shared out equally) and one of the median (the ordered row, with the middle marked). Colours
// come from bear-chat.css's .stat-* classes: a value is a sand block or dot, the median and anything picked out is
// dark orange, the mean is a teal dashed level line, a struck-out idea has a red line. Every coloured mark also
// prints its words, so colour never carries the meaning alone. No picture prints the answer to its own step's
// question. Each entry has the picture and a line telling Bear what it shows.
(function () {
  "use strict";

  const T = (x, y, text, cls = "t", anchor = "middle") => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${text}</text>`;
  // A line with its head drawn as a triangle (no markers: their ids would clash between pictures). Grey: the blue
  // arrow means water moving, which only the osmosis lesson draws.
  function A(x1, y1, x2, y2, cls = "arr-ink", head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - head * Math.cos(a), by = y2 - head * Math.sin(a);
    const px = (head * 0.6) * Math.sin(a), py = (head * 0.6) * Math.cos(a);
    return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>` +
      `<polygon class="${cls}-h" points="${x2},${y2} ${(bx + px).toFixed(1)},${(by - py).toFixed(1)} ${(bx - px).toFixed(1)},${(by + py).toFixed(1)}"/>`;
  }
  // Anything on the move (bear-chat.css .trav): drawn at its start, it slides by (dx, dy), fades, and goes again.
  // The still drawing underneath always carries the meaning, because reduced motion hides moving pieces.
  // A label on a plate of the card's colour, drawn after the moving blocks so they pass under it, never over it.
  const P = (x, y, text, cls = "t m", anchor = "middle") => {
    const w = text.length * (cls.includes("stat-hi-t") ? 7 : 6.2) + 8, x0 = anchor === "start" ? x - 4 : x - w / 2;
    return `<rect class="stat-plate" x="${x0}" y="${y - 12}" width="${w}" height="17" rx="3"/>${T(x, y, text, cls, anchor)}`;
  };
  const M = (inner, dx, dy, delay = 0, dur = 2.4) =>
    `<g class="trav" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${delay}s;animation-duration:${dur}s">${inner}</g>`;
  const svg = (w, h, label, body) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${body}</svg>`;

  // A value block: a rounded box with its number (12px text sits 4 below the middle).
  const blk = (x, y, w, h, label, cls = "stat-val", tcls = "t") =>
    `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>${T(x + w / 2, y + h / 2 + 4, label, tcls)}`;
  // A square bracket from x1 to x2 along y, its ends turned by d (d > 0: ends point up, for a bracket under things).
  const BR = (x1, x2, y, d = 5) => `<path class="stat-brace" d="M${x1},${y - d} V${y} H${x2} V${y - d}"/>`;
  // A struck-out phrase: a thin red line through the middle of 12px text, thin enough to read the words under it.
  const strike = (x1, x2, baseline) => `<line class="stat-x" x1="${x1}" y1="${baseline - 4}" x2="${x2}" y2="${baseline - 3.5}"/>`;

  // V1: the mean as a share-out. Five families with 0, 1, 2, 2 and 3 children, one block per child.
  // f1 (A0, the hook): the mean is a ?. f2 (B1): the total shared out, and a level line at 1.6. No block is cut.
  const KIDS = [0, 1, 2, 2, 3];
  const colX = (i) => 14 + i * 56; // each column 44 wide; centres 36, 92, 148, 204, 260
  const BASE = 134, UNIT = 24; // a block is 22 tall with a 2 gap, so 1 child = 24
  const child = (x, y) => `<rect class="stat-val" x="${x}" y="${y}" width="44" height="22" rx="4"/>${T(x + 22, y + 17, "child", "t m")}`;
  const childTop = (k) => BASE - (k + 1) * UNIT + 2; // the k-th block up (0 is the bottom one)
  function V1(frame) {
    const cols = KIDS.map((n, i) => {
      let s = "";
      for (let k = 0; k < n; k++) s += child(colX(i), childTop(k));
      return s + T(colX(i) + 22, BASE + 18, String(n));
    }).join("");
    const ground = `<line class="stat-axis" x1="8" y1="${BASE + 1}" x2="${frame === 1 ? 284 : 292}" y2="${BASE + 1}"/>`;
    if (frame === 1) {
      return svg(320, 180, "Children in five families, drawn as five columns of blocks, one block per child, each block labelled child. The columns hold 0, 1, 2, 2 and 3 blocks, with the number printed under each column. Beside them the mean is shown only as a big question mark.", `
        ${T(150, 18, "Children in five families")}
        ${cols}${ground}
        ${T(302, 72, "mean", "t m")}${T(302, 104, "?", "t q")}
        ${T(148, 170, "children in each family", "t m")}`);
    }
    const level = BASE - 1.6 * UNIT; // 95.6, drawn behind the blocks so it never runs through a label
    return svg(320, 188, "The same five families, 0, 1, 2, 2 and 3 children, one block per child: 0 + 1 + 2 + 2 + 3 = 8 children in total, 8 children ÷ 5 families. A teal dashed level line runs across all five columns at a height of 1.6 blocks, labelled mean = 1.6. No block is cut into parts. Under it: no family has 1.6 children.", `
      ${T(160, 18, "0 + 1 + 2 + 2 + 3 = 8 children")}
      ${T(160, 36, "8 children ÷ 5 families", "t m")}
      <line class="stat-mean" x1="10" y1="${level}" x2="292" y2="${level}"/>
      ${cols}${ground}
      ${T(14, level - 6, "mean = 1.6", "t stat-mean-t", "start")}
      ${T(160, 178, "no family has 1.6 children", "t m")}`);
  }

  // V2 (A1): numbers or labels. Two piles of variable cards; a shirt No. 9 sits with the labels.
  const card = (x, y, label, w = 124) => `<rect class="stat-card" x="${x}" y="${y}" width="${w}" height="26" rx="6"/>${T(x + w / 2, y + 17, label)}`;
  const shirt = (x, y) => `<path class="stat-val" d="M${x - 4},${y - 8} L${x - 11},${y - 4} L${x - 8},${y + 1} L${x - 6},${y} V${y + 9} H${x + 6} V${y} L${x + 8},${y + 1} L${x + 11},${y - 4} L${x + 4},${y - 8} Q${x},${y - 4} ${x - 4},${y - 8} Z"/>`;
  const V2 = svg(320, 212, "Variable cards sorted into two piles. Left pile, numerical: you can add it up or average it, holding the cards number of goals and height. Right pile, categorical: a label, holding the cards eye colour and county, and a card with a shirt numbered 9, No. 9, with the note: a number used as a name.", `
    <rect class="box" x="8" y="8" width="148" height="196" rx="12"/><rect class="box" x="164" y="8" width="148" height="196" rx="12"/>
    ${T(82, 30, "numerical")}${T(82, 46, "you can add it up", "t m")}${T(82, 60, "or average it", "t m")}
    ${T(238, 30, "categorical")}${T(238, 46, "a label", "t m")}
    ${card(20, 76, "number of goals")}${card(20, 112, "height")}
    ${card(176, 76, "eye colour")}${card(176, 112, "county")}
    <rect class="stat-card" x="176" y="148" width="124" height="26" rx="6"/>${shirt(200, 160)}${T(250, 165, "No. 9")}
    ${T(238, 192, "a number used as a name", "t m")}`);

  // V3 (A2): two kinds of label. S, M, L in order along an arrow; red, blue, green in a loose heap.
  const chip = (x, y, w, h, label) => `<rect class="stat-card" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${T(x + w / 2, y + h / 2 + 4, label)}`;
  const V3 = svg(320, 152, "Two kinds of label. Left: the sizes S, M and L, drawn growing, in order along an arrow, labelled ordinal: the labels have an order. Right: the colours red, blue and green in a loose heap, labelled nominal: no order.", `
    ${T(160, 16, "Two kinds of label")}
    <line class="stat-guide" x1="160" y1="30" x2="160" y2="142"/>
    ${chip(22, 62, 26, 26, "S")}${chip(64, 56, 32, 32, "M")}${chip(110, 50, 38, 38, "L")}
    ${A(16, 102, 150, 102)}
    ${T(82, 126, "ordinal")}${T(82, 142, "the labels have an order", "t m")}
    ${chip(178, 58, 44, 24, "red")}${chip(250, 44, 48, 24, "blue")}${chip(214, 84, 56, 24, "green")}
    ${T(238, 126, "nominal")}${T(238, 142, "no order", "t m")}`);

  // V4: separate values or any value in a range. f1 (A3): goals as separate dots, a ruler zoomed from 164 to 165 cm,
  // and shoe sizes. f2 (A4): the exam's tick-box layout for height, ticked, with its explanation line.
  const dot = (x, y, cls = "stat-val", r = 7) => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
  function V4(frame) {
    if (frame === 1) {
      const rx = (v) => 172 + (v - 164) * 132; // the ruler: 164 cm at x 172, 165 cm at x 304
      let ticks = "";
      for (let i = 0; i <= 10; i++) ticks += `<line class="stat-axis" x1="${(172 + i * 13.2).toFixed(1)}" y1="56" x2="${(172 + i * 13.2).toFixed(1)}" y2="${i % 10 ? 61 : 68}"/>`;
      return svg(320, 240, "Separate values or any value in a range. Left, discrete: goals scored drawn as four separate dots 0, 1, 2 and 3 with gaps between, labelled separate values you could list (usually counted). Right, continuous: a ruler zoomed in from 164 cm to 165 cm, with 164.3 and 164.37 marked on it, labelled any value in a range (usually measured). Below, shoe sizes 5, 5.5 and 6 drawn as separate dots with nothing between them, labelled discrete, even with half sizes.", `
        ${T(82, 18, "discrete")}${T(238, 18, "continuous")}
        ${T(82, 32, "goals scored", "t m")}${T(238, 32, "height in cm", "t m")}
        <line class="stat-guide" x1="160" y1="10" x2="160" y2="136"/>
        ${[0, 1, 2, 3].map((g) => dot(32 + g * 30, 62) + T(32 + g * 30, 86, String(g))).join("")}
        <rect class="box" x="172" y="56" width="132" height="12" rx="2"/>${ticks}
        <line class="stat-ring" x1="${rx(164.3).toFixed(1)}" y1="51" x2="${rx(164.3).toFixed(1)}" y2="70"/>${T(rx(164.3).toFixed(1), 48, "164.3", "t m")}
        <line class="stat-ring" x1="${rx(164.37).toFixed(1)}" y1="54" x2="${rx(164.37).toFixed(1)}" y2="73"/>${T(rx(164.37).toFixed(1), 86, "164.37", "t m")}
        ${T(172, 82, "164", "t m")}${T(304, 82, "165", "t m")}
        ${T(82, 106, "separate values", "t m")}${T(82, 120, "you could list", "t m")}${T(82, 134, "(usually counted)", "t m")}
        ${T(238, 106, "any value in a range", "t m")}${T(238, 120, "(usually measured)", "t m")}
        <line class="stat-guide" x1="8" y1="148" x2="312" y2="148"/>
        ${T(160, 168, "shoe sizes")}
        ${dot(110, 186)}${dot(160, 186)}${dot(210, 186)}
        ${T(110, 210, "5")}${T(160, 210, "5.5")}${T(210, 210, "6")}
        ${T(160, 230, "discrete, even with half sizes", "t m")}`);
    }
    const rows = ["Categorical nominal", "Categorical ordinal", "Numerical discrete", "Numerical continuous"];
    return svg(320, 214, "The exam's tick-box layout for the variable height: four rows, categorical nominal, categorical ordinal, numerical discrete and numerical continuous, each with a box. The box for numerical continuous is ticked. Under it, Explain your choice, with the explanation: an infinity of values between any two consecutive whole numbers (it is measured).", `
      ${T(16, 20, "height: tick one box", "t", "start")}
      ${rows.map((r, i) => `<rect class="stat-card" x="16" y="${30 + i * 28}" width="288" height="24" rx="5"/>${T(28, 46 + i * 28, r, "t", "start")}` +
        `<rect class="stat-card" x="274" y="${34 + i * 28}" width="16" height="16" rx="2"/>`).join("")}
      <path class="stat-ring" d="M277,126 L282,132 L292,118"/>
      ${T(16, 164, "Explain your choice:", "t", "start")}
      ${T(16, 184, "an infinity of values between any two", "t m", "start")}
      ${T(16, 198, "consecutive whole numbers (it is measured)", "t m", "start")}
      <line class="stat-guide" x1="16" y1="204" x2="304" y2="204"/>`);
  }

  // V5 (A5, optional): one value or two. One column of heights for 4 students; two columns, kept in pairs.
  const cell = (x, y, w, label, cls = "t m") => `<rect class="stat-card" x="${x}" y="${y}" width="${w}" height="20" rx="0"/>${T(x + w / 2, y + 14, label, cls)}`;
  const HEIGHTS = [152, 160, 171, 148], SPANS = [150, 163, 170, 146];
  const V5 = svg(320, 200, "One value or two, for the same 4 students A to D. Left: a one-column table, height (152, 160, 171, 148 cm), labelled univariate: one value each. Right: a two-column table, height and arm span, each row bracketed as a pair, labelled bivariate: two values each, kept in pairs.", `
    ${T(160, 16, "the same 4 students, A to D", "t m")}
    ${cell(44, 30, 80, "height", "t")}
    ${HEIGHTS.map((h, i) => T(32, 64 + i * 20, "ABCD"[i], "t m") + cell(44, 50 + i * 20, 80, String(h))).join("")}
    ${cell(172, 30, 60, "height", "t")}${cell(232, 30, 60, "arm span", "t")}
    ${HEIGHTS.map((h, i) => T(160, 64 + i * 20, "ABCD"[i], "t m") + cell(172, 50 + i * 20, 60, String(h)) + cell(232, 50 + i * 20, 60, String(SPANS[i]))).join("")}
    ${HEIGHTS.map((_, i) => `<path class="stat-brace" d="M297,${53 + i * 20} H302 V${67 + i * 20} H297"/>`).join("")}
    ${T(84, 156, "univariate")}${T(84, 172, "one value each", "t m")}
    ${T(232, 156, "bivariate")}${T(232, 172, "two values each,", "t m")}${T(232, 186, "kept in pairs", "t m")}`);

  // V6: the ordered row. The values as given (top) slide into order (bottom); both rows are drawn still too.
  // f1 (B2): 7 values, the 4th is the median. f2 (B3): 6 values, the median is halfway between the 3rd and 4th.
  function ordered(vals, w, gap, x0, topY, rowY, midAt) {
    const sorted = vals.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const to = []; sorted.forEach(([, i], k) => { to[i] = k; });
    const xs = (k) => x0 + k * (w + gap);
    let s = vals.map((v, i) => blk(xs(i), topY, w, 28, String(v))).join("");
    s += sorted.map(([v], k) => blk(xs(k), rowY, w, 28, String(v), midAt.includes(k) ? "stat-mid" : "stat-val")).join("");
    s += vals.map((v, i) => M(blk(xs(i), topY, w, 28, String(v), midAt.includes(to[i]) ? "stat-mid" : "stat-val"), xs(to[i]) - xs(i), rowY - topY, 0.15 * i, 3)).join("");
    return { s, xs };
  }
  function V6(frame) {
    const head = `${T(20, 14, "as given", "t m", "start")}${A(40, 58, 40, 86)}`, inOrder = P(52, 76, "in order", "t m", "start");
    if (frame === 1) {
      const { s, xs } = ordered([9, 3, 7, 4, 7, 6, 5], 32, 8, 20, 22, 94, [3]);
      return svg(320, 180, "The ordered row. Seven value blocks as given, 9, 3, 7, 4, 7, 6, 5, slide into order below: 3, 4, 5, 6, 7, 7, 9. Both 7s are kept, labelled a repeat counts every time. The 4th block, 6, is marked in orange, labelled median = 6, with 3 before it and 3 after it. Under it: position (7 + 1) ÷ 2 = 4th.", `
        ${head}${s}${inOrder}
        ${P(216, 80, "a repeat counts every time")}${BR(xs(4), xs(6) - 8, 85, -4)}
        ${BR(xs(0), xs(2) + 32, 130)}${BR(xs(4), xs(6) + 32, 130)}
        ${T(76, 146, "3 before it", "t m")}${T(156, 146, "median = 6", "t stat-hi-t")}${T(236, 146, "3 after it", "t m")}
        ${T(160, 170, "position (7 + 1) ÷ 2 = 4th", "t m")}`);
    }
    const { s, xs } = ordered([4, 10, 7, 2, 9, 6], 36, 10, 27, 22, 94, []);
    return svg(320, 190, "The ordered row with an even count. Six value blocks as given, 4, 10, 7, 2, 9, 6, slide into order below: 2, 4, 6, 7, 9, 10. Position (6 + 1) ÷ 2 = 3.5: halfway between the 3rd and 4th. The 3rd and 4th blocks, 6 and 7, are bracketed, and an orange line between them is labelled median, with (6 + 7) ÷ 2 = 6.5.", `
      ${head}${s}${inOrder}
      <line class="stat-mid" x1="160" y1="88" x2="160" y2="128"/>${P(160, 82, "median", "t stat-hi-t")}
      ${BR(xs(2), xs(3) + 36, 130)}
      ${T(160, 146, "(6 + 7) ÷ 2 = 6.5", "t stat-hi-t")}
      ${T(160, 166, "position (6 + 1) ÷ 2 = 3.5:", "t m")}${T(160, 180, "halfway between the 3rd and 4th", "t m")}`);
  }

  // V7: the mode. f1 (B4): 2, 6, 2, 9, 2, 6 as dots over a number line, the 2 column ringed, and the key to the
  // three averages. f2 (B5): a tally of favourite subjects (Maths 4, English 6, Art 3), the longest ringed, and mean
  // and median struck out.
  function V7(frame) {
    if (frame === 1) {
      const nx = (v) => 16 + v * 16;
      let axis = `<line class="stat-axis" x1="10" y1="84" x2="182" y2="84"/>`;
      for (let v = 0; v <= 10; v++) axis += `<line class="stat-axis" x1="${nx(v)}" y1="84" x2="${nx(v)}" y2="88"/>${T(nx(v), 102, String(v), "t m")}`;
      const dots = [[2, 3], [6, 2], [9, 1]].map(([v, n]) => Array.from({ length: n }, (_, k) => dot(nx(v), 73 - 14 * k, "stat-val", 6)).join("")).join("");
      return svg(320, 154, "The mode. The values 2, 6, 2, 9, 2, 6 stacked as dots over a number line from 0 to 10: three dots at 2, two at 6, one at 9. The column at 2 is ringed in orange, labelled mode = 2 (the value). Beside it: 2 appears 3 times, and 3 is how often, not the mode. A key across the bottom: mean: share out, median: middle, mode: most common.", `
        ${axis}${dots}
        <rect class="stat-ring" x="${nx(2) - 11}" y="36" width="22" height="45" rx="11"/>
        ${T(14, 24, "mode = 2 (the value)", "t stat-hi-t", "start")}
        ${T(198, 52, "2 appears 3 times:", "t m", "start")}${T(198, 66, "3 is how often,", "t m", "start")}${T(198, 80, "not the mode", "t m", "start")}
        <rect class="box" x="8" y="118" width="304" height="26" rx="8"/>
        ${T(160, 135, "mean: share out · median: middle · mode: most common", "t m")}`);
    }
    // One tally: groups of five drawn as four strokes and a slash across, then single strokes.
    function tally(x, cy, n) {
      let s = "", px = x;
      for (let g = 0; g < Math.floor(n / 5); g++) {
        for (let k = 0; k < 4; k++) s += `<line class="stat-tally" x1="${px + k * 7}" y1="${cy - 9}" x2="${px + k * 7}" y2="${cy + 9}"/>`;
        s += `<line class="stat-tally" x1="${px - 4}" y1="${cy + 6}" x2="${px + 25}" y2="${cy - 6}"/>`;
        px += 38;
      }
      for (let k = 0; k < n % 5; k++) s += `<line class="stat-tally" x1="${px + k * 7}" y1="${cy - 9}" x2="${px + k * 7}" y2="${cy + 9}"/>`;
      return s;
    }
    const subj = [["Maths", 4], ["English", 6], ["Art", 3]];
    return svg(320, 148, "Which average fits labels. A tally of favourite subjects: Maths 4 strokes, English 6 (a gate of five and one more), Art 3. The English row, the longest tally, is ringed in orange, labelled mode = English (not 6): the mode is the subject, not its count. Beside it, mean of subjects? and median of subjects? are struck through in red: you can't add or order these labels.", `
      ${T(16, 18, "Favourite subject", "t", "start")}
      ${subj.map(([name, n], i) => T(18, 48 + i * 28, name, "t", "start") + tally(80, 44 + i * 28, n)).join("")}
      <rect class="stat-ring" x="10" y="58" width="140" height="28" rx="8"/>
      ${T(14, 134, "mode = English (not 6)", "t stat-hi-t", "start")}
      ${T(246, 46, "mean of subjects?")}${strike(189, 303, 46)}
      ${T(246, 72, "median of subjects?")}${strike(182, 310, 72)}
      ${T(246, 102, "you can't add or", "t m")}${T(246, 116, "order these labels", "t m")}`);
  }

  // V14 (B4b): the range. 4, 8, 15, 5, 13 on a number line, the smallest and largest ringed, one number between.
  const rx14 = (v) => 22 + (v - 3) * 21; // the line runs from 3 to 16
  let axis14 = `<line class="stat-axis" x1="14" y1="98" x2="303" y2="98"/>`;
  for (let v = 3; v <= 16; v++) axis14 += `<line class="stat-axis" x1="${rx14(v)}" y1="98" x2="${rx14(v)}" y2="102"/>`;
  const V14 = svg(320, 158, "The range. The values 4, 8, 15, 5 and 13 as dots on a number line. The smallest, 4, and the largest, 15, are ringed in orange, and a bracket between them is labelled range = 15 − 4 = 11. Below, 4 to 15 is struck through in red: one number, not an interval.", `
    ${T(160, 16, "values: 4, 8, 15, 5, 13", "t m")}
    ${T((rx14(4) + rx14(15)) / 2, 36, "range = 15 − 4 = 11", "t stat-hi-t")}${BR(rx14(4), rx14(15), 44, -6)}
    ${axis14}
    ${[4, 5, 8, 13, 15].map((v) => dot(rx14(v), 84, "stat-val", 6) + T(rx14(v), 70, String(v))).join("")}
    <circle class="stat-ring" cx="${rx14(4)}" cy="84" r="10"/><circle class="stat-ring" cx="${rx14(15)}" cy="84" r="10"/>
    ${T(rx14(4), 118, "smallest", "t m")}${T(rx14(15), 118, "largest", "t m")}
    ${T(70, 146, "4 to 15")}${strike(44, 96, 146)}
    ${T(108, 146, "one number, not an interval", "t m", "start")}`);

  // V8 (B6): what a median means. 11 figures from shortest to tallest, the 6th marked median, 5 either side, and the
  // rule sentence word for word.
  function fig(cx, h, cls) {
    const top = 124 - h;
    return `<circle class="${cls}" cx="${cx}" cy="${top + 6}" r="6"/><rect class="${cls}" x="${cx - 8}" y="${top + 14}" width="16" height="${h - 14}" rx="6"/>`;
  }
  const figX = (i) => 30 + i * 26;
  const V8 = svg(320, 204, "What a median means. 11 figures stand in a line from shortest to tallest. The 6th is marked in orange by a line labelled median. The 5 to its left are bracketed: 5 before it (shorter). The 5 to its right: 5 after it (taller). Under it, the rule: The median is the middle of the ordered list: as many values come before it as after it.", `
    <line class="stat-mid" x1="${figX(5)}" y1="22" x2="${figX(5)}" y2="124"/>${T(figX(5), 16, "median", "t stat-hi-t")}
    ${Array.from({ length: 11 }, (_, i) => fig(figX(i), 46 + 4 * i, i === 5 ? "stat-mid" : "stat-val")).join("")}
    <line class="stat-axis" x1="10" y1="124" x2="310" y2="124"/>
    ${BR(figX(0) - 8, figX(4) + 8, 134)}${BR(figX(6) - 8, figX(10) + 8, 134)}
    ${T((figX(0) + figX(4)) / 2, 150, "5 before it (shorter)", "t m")}${T((figX(6) + figX(10)) / 2, 150, "5 after it (taller)", "t m")}
    ${T(160, 176, "The median is the middle of the ordered list:")}
    ${T(160, 192, "as many values come before it as after it.")}`);

  // V11 (E1): working back from a mean. Four numbers levelled at their mean 15 make a total of 4 × 15 = 60; three
  // known numbers 10, 12, 20 stack to 42; the dashed fourth fills the rest, 60 − 42 = 18.
  const U = 2.2, FLOOR = 168; // 1 unit = 2.2 px
  const bar = (x, w, from, n, label, cls = "stat-val", tcls = "t m") => {
    const h = n * U, y = FLOOR - from * U - h;
    return `<rect class="${cls}" x="${x}" y="${y.toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="2"/>${T(x + w / 2, (y + h / 2 + 4).toFixed(1), label, tcls)}`;
  };
  const V11 = svg(320, 212, "Working back from a mean. Left: the four numbers shared out equally, four bars of 15 each, under a teal dashed line labelled mean = 15, with the words shared out: each 15. An arrow leads to a tower of the four 15s stacked: 4 × 15 = 60 in total. Right: a second tower as tall, made of the three known numbers 10, 12 and 20 stacked, 10 + 12 + 20 = 42, topped by a dashed block with a question mark: ? = 60 − 42 = 18.", `
    ${[10, 30, 50, 70].map((x) => bar(x, 16, 0, 15, "15")).join("")}
    <line class="stat-mean" x1="4" y1="${FLOOR - 15 * U}" x2="92" y2="${FLOOR - 15 * U}"/>${T(48, FLOOR - 15 * U - 8, "mean = 15", "t stat-mean-t")}
    ${T(48, 186, "shared out:", "t m")}${T(48, 200, "each 15", "t m")}
    ${A(96, 156, 118, 156)}
    ${[0, 15, 30, 45].map((f) => bar(124, 40, f, 15, "15", "stat-val", "t")).join("")}
    ${T(144, 186, "4 × 15 = 60", "t m")}${T(144, 200, "in total", "t m")}
    <line class="stat-guide" x1="164" y1="${FLOOR - 60 * U}" x2="230" y2="${FLOOR - 60 * U}"/>
    ${bar(230, 40, 0, 10, "10")}${bar(230, 40, 10, 12, "12")}${bar(230, 40, 22, 20, "20", "stat-val", "t")}${bar(230, 40, 42, 18, "?", "hide", "t")}
    ${T(144, FLOOR - 60 * U - 8, "60", "t")}${T(250, FLOOR - 60 * U - 8, "60", "t")}
    ${T(250, 186, "10 + 12 + 20 = 42", "t m")}${T(250, 202, "? = 60 − 42 = 18")}`);

  // V15 (E1b): finding a list from its averages. Five boxes, smallest to largest, filled one fact at a time: the
  // median 8 into the 3rd, the mode 10 into the 4th and 5th, the given 3 into the 1st, and the 2nd last from the total.
  const bx = (i) => 20 + i * 58; // boxes 48 wide; centres 44, 102, 160, 218, 276
  const LIST = [3, 4, 8, 10, 10];
  // Each number drops in from 32 above its place in its box (a moving copy, clear of the text above), in the fill order: 8, then the 10s, then 3, then 4.
  const chipN = (i) => blk(bx(i) + 9, 46, 30, 24, String(LIST[i]), i === 2 ? "stat-mid" : "stat-val");
  const fillDelay = (i) => ({ 2: 0, 3: 0.7, 4: 0.7, 0: 1.4, 1: 2.1 })[i];
  const V15 = svg(320, 252, "Finding a list from its averages. Five boxes in a row, 1st to 5th, smallest to largest. The facts: median 8, mode 10, mean 7, smallest 3. They fill in this order: 8 drops into the 3rd box (median: the 3rd of 5); two 10s drop into the 4th and 5th (mode 10: at least twice, and above 8); 3 sits in the 1st (given); the 2nd fills last from the total: total = 5 × 7 = 35, so 35 − 3 − 8 − 10 − 10 = 4. The list: 3, 4, 8, 10, 10.", `
    ${T(160, 18, "Five whole numbers, smallest to largest")}
    ${T(160, 36, "median 8 · mode 10 · mean 7 · smallest 3", "t m")}
    ${LIST.map((_, i) => `<rect class="${i === 2 ? "stat-mid" : "stat-card"}" x="${bx(i)}" y="72" width="48" height="36" rx="6"/>`).join("")}
    ${LIST.map((n, i) => T(bx(i) + 24, 95, String(n))).join("")}
    ${LIST.map((_, i) => M(chipN(i), 0, 32, fillDelay(i), 3.2)).join("")}
    ${["1st", "2nd", "3rd", "4th", "5th"].map((p, i) => T(bx(i) + 24, 124, p, "t m")).join("")}
    ${BR(bx(3), bx(4) + 48, 136, 4)}
    ${T(bx(0) + 24, 152, "given", "t m")}${T(bx(1) + 24, 152, "from total", "t m")}${T(bx(2) + 24, 152, "median", "t stat-hi-t")}${T((bx(3) + bx(4) + 48) / 2, 152, "mode", "t m")}
    ${T(16, 178, "1. median 8: the 3rd of 5", "t m", "start")}
    ${T(16, 194, "2. mode 10: at least twice, and above 8", "t m", "start")}
    ${T(16, 210, "3. smallest 3: given", "t m", "start")}
    ${T(16, 226, "4. total = 5 × 7 = 35,", "t m", "start")}
    ${T(30, 242, "so 35 − 3 − 8 − 10 − 10 = 4", "t m", "start")}`);

  // Bear can't see the picture: its label is what he's told was shown (bear-chat.js shownNote).
  const pic = (html) => ({ html, desc: html.match(/aria-label="([^"]*)"/)[1] });
  window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, {
    "stat1-V1": { 1: pic(V1(1)), 2: pic(V1(2)) },
    "stat1-V2": { 1: pic(V2) },
    "stat1-V3": { 1: pic(V3) },
    "stat1-V4": { 1: pic(V4(1)), 2: pic(V4(2)) },
    "stat1-V5": { 1: pic(V5) },
    "stat1-V6": { 1: pic(V6(1)), 2: pic(V6(2)) },
    "stat1-V7": { 1: pic(V7(1)), 2: pic(V7(2)) },
    "stat1-V14": { 1: pic(V14) },
    "stat1-V8": { 1: pic(V8) },
    "stat1-V11": { 1: pic(V11) },
    "stat1-V15": { 1: pic(V15) },
  });
})();
