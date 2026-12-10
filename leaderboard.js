// Points leaderboard, friends and the bear's accessories, in the profile menu. Schema: supabase/leaderboard.sql.
// app.js calls init() once, sendPoints() after each study save, and showBoard() / showBear() when a pane opens.
(function () {
  // Pixel accessories, drawn over Bear's first idle frame (40×40, mascot/bear/bear-mascot.js) at (x, y).
  // One per slot; `at` is the all-time points that unlock it. "a" is Bear's own outline colour.
  const ACCESSORIES = [
    { id: "flower", name: "Flower", slot: "ear", at: 10, x: 27, y: 3,
      px: [".p.", "pyp", ".p."], col: { p: "#ff8fb1", y: "#ffd84a" } },
    { id: "beanie", name: "Beanie", slot: "head", at: 50, x: 14, y: 1,
      px: [".....aaa.....", "....awwwa....", "..aaarrraaa..", ".arrrrrrrrra.", ".arrrrrrrrra.", "akkkkkkkkkkka", "akkkkkkkkkkka", ".aaaaaaaaaaa."],
      col: { r: "#3f6fd8", k: "#2c4fa3", w: "#f6f1e7" } },
    { id: "shades", name: "Shades", slot: "face", at: 100, x: 14, y: 10,
      px: [".aaaaaaaaaaaa.", "aaSssa..aSssaa", ".asssa..asssa.", "..aaa....aaa.."], col: { s: "#1c1c2a", S: "#6b7fa8" } },
    { id: "medal", name: "Medal", slot: "chest", at: 250, x: 17, y: 22,
      px: [".r.r.", "..r..", ".aaa.", "aGgga", "aggga", ".aaa."], col: { r: "#d8343a", g: "#f2b53a", G: "#fff2b0" } },
    { id: "grad-cap", name: "Grad cap", slot: "head", at: 500, x: 11, y: 2,
      px: [".aaaaaaaaaaaaaaaaa.", "ammmmmmmmgmmmmmmmma", ".aaaammmmmmmmmaaa.g", "....ammmmmmmmma...g", "....ammmmmmmmma..gg", "....aaaaaaaaaaa...."],
      col: { m: "#262636", g: "#f2c14e" } },
    { id: "crown", name: "Crown", slot: "head", at: 1000, x: 15, y: 1,
      px: [".a...a...a.", "aya.aya.aya", "ayyayyyayya", "ayyyyyyyyya", "ayryybyyrya", "aaaaaaaaaaa"],
      col: { y: "#f5c542", r: "#e0393e", b: "#3a7be0" } },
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

  function accessoryRects(item) {
    return item.px.flatMap((row, dy) => [...row].map((ch, dx) => ch === "." ? "" :
      `<rect x="${item.x + dx}" y="${item.y + dy}" width="1" height="1" fill="${ch === "a" ? OUTLINE : item.col[ch]}"/>`)).join("");
  }

  // Just the accessory, cropped to its own pixels (the picker buttons)
  function accessorySvg(item) {
    const w = item.px[0].length, h = item.px.length;
    const s = Math.min(6, 36 / w, 24 / h); // fits a 36×24 box, small ones drawn bigger
    return `<svg viewBox="${item.x} ${item.y} ${w} ${h}" width="${w * s}" height="${h * s}" shape-rendering="crispEdges" aria-hidden="true">${accessoryRects(item)}</svg>`;
  }

  // Bear sitting still with his accessories on. The sprite script loads the first time a bear is drawn.
  async function drawBear(el, items, scale) {
    await loadAsset("./mascot/bear/bear-mascot.js?v=2");
    el.textContent = "";
    const bear = new window.BearMascot(el, { scale, anim: "idle" });
    bear.still("idle", 0);
    const worn = (items || []).map((id) => BY_ID[id]).filter(Boolean);
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.innerHTML = worn.map(accessoryRects).join("");
    bear.svg.appendChild(g);
    if (worn.length) bear.svg.setAttribute("aria-label", `Bear wearing ${worn.map((a) => a.name.toLowerCase()).join(" and ")}`);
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
        <div class="lb-bear" data-bear="${i}"></div>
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

  // ── Your bear ─────────────────────────────────
  async function showBear() {
    const status = $("bearStatus");
    status.textContent = "";
    $("bearPublic").checked = mine.is_public !== false;
    renderBear();
    try {
      await sendPoints();
      const data = await auth.rpc("points_leaderboard", { board: "all" });
      if (data?.me) mine = { accessories: data.me.accessories || [], is_public: data.me.is_public };
      $("bearPublic").checked = mine.is_public !== false;
      renderBear();
    } catch (e) {
      console.error(e);
      status.textContent = missing(e) ? failText(e) : "";
      status.dataset.tone = "error";
    }
  }

  function renderBear() {
    const points = getPoints();
    const unlockPoints = unlocksAll() ? Infinity : points;
    drawBear($("bearPreview"), mine.accessories, 3).catch(console.error);
    const next = ACCESSORIES.find((a) => a.at > unlockPoints);
    $("bearHint").textContent = `You’ve learned ${plural(points, "point")}.` +
      (next ? ` ${plural(next.at - points, "more point")} to unlock the ${next.name.toLowerCase()}.` : unlocksAll() ? " Admin: everything’s unlocked." : " Everything’s unlocked.");
    $("bearItems").innerHTML = ACCESSORIES.map((a) => {
      const locked = unlockPoints < a.at;
      const on = mine.accessories.includes(a.id);
      return `<button class="bear-item${on ? " is-on" : ""}" type="button" data-item="${a.id}" aria-pressed="${on}" ${locked ? "disabled" : ""}>
        ${accessorySvg(a)}<span>${a.name}</span>${locked ? `<small>${a.at.toLocaleString()} pts</small>` : ""}</button>`;
    }).join("");
  }

  async function saveBear(next) {
    const before = mine;
    mine = next;
    renderBear();
    const status = $("bearStatus");
    status.textContent = "";
    try {
      await auth.rpc("set_bear", { items: next.accessories, show_public: next.is_public });
    } catch (e) {
      console.error(e);
      mine = before;
      renderBear();
      $("bearPublic").checked = mine.is_public !== false;
      status.textContent = missing(e) ? failText(e) : `Couldn’t save. ${e.message}`;
      status.dataset.tone = "error";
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
    $("bearItems").addEventListener("click", (event) => {
      const b = event.target.closest("[data-item]");
      if (!b || b.disabled) return;
      const item = BY_ID[b.dataset.item];
      const worn = mine.accessories.filter((id) => BY_ID[id] && BY_ID[id].slot !== item.slot);
      saveBear({ ...mine, accessories: mine.accessories.includes(item.id) ? worn : worn.concat(item.id) });
    });
    $("bearPublic").addEventListener("change", (event) => saveBear({ ...mine, is_public: event.target.checked }));
  }

  window.BarebonesLeaderboard = { init, sendPoints, showBoard: () => showBoard(), showBear, ACCESSORIES };
})();
