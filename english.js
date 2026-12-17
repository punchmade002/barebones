// English sections on /app/english/: Your course (picker, then key moments), Quotes (learner for the texts),
// Poetry (the same learner for the poets, with the poems to read) and Past questions.
// Loaded with the English subject pack (subject-packs.js) after english-course.js and english-bank.js.
// Draws into app.js's section panel and uses its globals (els, subjectSection, getCurrentUser, persist, escapeHtml).
(function () {
  const COURSE = window.ENGLISH_COURSE;
  const BANK = window.ENGLISH_BANK;
  const esc = (s) => escapeHtml(String(s ?? ""));
  const ui = { source: "", adding: false, practice: null, qTab: "single", mode: "", reading: "", sel: null, p1type: "", draft: null, editingCopy: false, matches: {}, tech: false, techAt: null, techGroup: "", picking: false, editing: false, courseView: "", mText: "", mMode: "" };
  // How many quotes to learn: 4 a poem (5 is ideal), 12 for the single text, 10 for each comparative text
  const TARGET = { poem: 4, poemIdeal: 5, "Single text": 12, Comparative: 10 };
  // Full poem text, where the poem is public domain (english-poems.js)
  const poemText = (srcId, title) => window.ENGLISH_POEMS?.[srcId]?.[title];
  // Technique map for a poem (english-techniques.js): positions and notes only, so it works on a pasted copy too
  const techFor = (srcId, title) => window.ENGLISH_TECHNIQUES?.[srcId]?.[title];

  // ── Quote checking ──────────────────────────
  // Words are compared without case or punctuation ("/" line breaks and dashes too); a one-letter slip in a
  // longer word counts as close, so a typo or an old spelling ("goe") doesn't fail a quote the student knows.
  const tokens = (s) => String(s).replace(/[’‘]/g, "'").split(/[^A-Za-z0-9']+/).map((w) => w.replace(/^'+|'+$/g, "")).filter(Boolean);
  const words = (s) => tokens(s).map((w) => w.toLowerCase());

  // ── Line fingerprints ───────────────────────
  // Poems still in copyright aren't stored. english-lines.js holds one fingerprint per line instead (a hash of
  // poet|poem|the line's words), so a line the student types or pastes can be confirmed word for word without
  // the app holding the poem. Lines under 3 words have no fingerprint: they'd be easy to guess back.
  const lineSet = (srcId, title) => window.ENGLISH_LINES?.[srcId]?.[title];
  const rawHash = async (key) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)))]
    .slice(0, 8).map((b) => b.toString(16).padStart(2, "0")).join("");
  const hashes = new Map();
  async function lineHash(srcId, title, line) {
    const key = `${srcId}|${title}|${words(line).join(" ")}`;
    if (!hashes.has(key)) hashes.set(key, await rawHash(key));
    return hashes.get(key);
  }
  // For each line: the official line number it matches, 0 if it matches none, null if it can't be checked
  async function matchLines(srcId, title, lines) {
    const set = lineSet(srcId, title)?.lines;
    return Promise.all(lines.map(async (l) => (!set || words(l).length < 3 ? null : set.indexOf(await lineHash(srcId, title, l)) + 1)));
  }

  // ── Photo scan ──────────────────────────────
  // The student photographs the poem in their own anthology. Tesseract.js reads it on the device (the photo
  // isn't uploaded), then every line is checked against the fingerprints, and OCR slips are repaired: a line
  // that doesn't match is retried without the line numbers books print in the margin, joined to the next line
  // (where the book wrapped it), and with each one-character change to one of its words. A change is kept only
  // if the line then matches an official line exactly, so a repair can't invent text the student doesn't have.
  const OCR_CHARS = "abcdefghijklmnopqrstuvwxyz0123456789'";
  function* edits(w) {
    for (let i = 0; i <= w.length; i++) {
      if (i < w.length) yield w.slice(0, i) + w.slice(i + 1);
      // A space splits two words the OCR ran together
      for (const c of i && i < w.length ? OCR_CHARS + " " : OCR_CHARS) yield w.slice(0, i) + c + w.slice(i);
      if (i < w.length) for (const c of OCR_CHARS) if (c !== w[i]) yield w.slice(0, i) + c + w.slice(i + 1);
    }
  }
  // Each word of a line with where it sits, so a repaired word goes back in with the line's own punctuation
  const spans = (line) => [...line.matchAll(/[A-Za-z0-9'’‘]+/g)].map((m) => {
    const lead = m[0].match(/^['’‘]*/)[0].length, w = m[0].slice(lead).replace(/['’‘]+$/, "");
    return { at: m.index + lead, len: w.length, w: w.replace(/[’‘]/g, "'").toLowerCase() };
  }).filter((x) => x.len);
  // The one-word fix that makes the line match an official one, or null
  async function repairLine(prefix, line, set) {
    const sp = spans(line), ws = sp.map((x) => x.w);
    const ok = async (v) => set.has(await rawHash(prefix + v.filter(Boolean).join(" ")));
    for (let k = 0; k < ws.length; k++) {
      const tries = [...new Set(edits(ws[k]))].map((e) => ({ e, to: k, v: [...ws.slice(0, k), e, ...ws.slice(k + 1)] }));
      // ...or a space the OCR added inside a word
      if (k + 1 < ws.length) tries.push({ e: ws[k] + ws[k + 1], to: k + 1, v: [...ws.slice(0, k), ws[k] + ws[k + 1], ...ws.slice(k + 2)] });
      const hit = tries[(await Promise.all(tries.map((t) => ok(t.v)))).indexOf(true)];
      if (!hit) continue;
      // Capital if the misread word had one, if it's "I", or if a digit stood at the start of the line (1 for I)
      const cap = /^[A-Z]/.test(line[sp[k].at]) || hit.e === "i" || (k === 0 && /^\d/.test(line[sp[k].at]));
      const word = cap && hit.e ? hit.e[0].toUpperCase() + hit.e.slice(1) : hit.e;
      return line.slice(0, sp[k].at) + word + line.slice(sp[hit.to].at + sp[hit.to].len);
    }
    return null;
  }
  // OCR text → the student's copy, repaired line by line, with page furniture (title, poet, page numbers) dropped
  async function repairLines(srcId, title, raw) {
    const all = String(raw).replace(/\r/g, "").split("\n").map((l) => l.replace(/\s+$/, ""));
    const official = lineSet(srcId, title)?.lines;
    const prefix = `${srcId}|${title}|`, set = new Set((official || []).filter(Boolean));
    const ok = async (l) => set.has(await rawHash(prefix + words(l).join(" ")));
    const furniture = new Set([title, poet(srcId)?.name].filter(Boolean).map((x) => words(x).join(" ")));
    const out = [];
    let fixed = 0;
    for (let i = 0; i < all.length; i++) {
      const l = all[i], n = words(l).length;
      if (!official || !n) { out.push({ l, hit: false }); continue; }
      if (n >= 3 && await ok(l)) { out.push({ l, hit: true }); continue; }
      if (!/[A-Za-z]{2}/.test(l) || furniture.has(words(l.replace(/\d+/g, "")).join(" "))) continue;
      if (n < 3) { out.push({ l, hit: false }); continue; }
      const bare = l.replace(/^(\s*)\d{1,3}\s+/, "$1").replace(/\s+\d{1,3}$/, "");
      let hit = bare !== l && await ok(bare) ? bare : null;
      const next = all[i + 1]?.trim();
      if (!hit && next && await ok(`${bare} ${next}`)) { hit = `${bare} ${next}`; i++; }
      // A leading "1" may be the book's line number or a misread "I", so the repair tries the line both ways
      hit ??= await repairLine(prefix, bare, set) ?? (bare !== l ? await repairLine(prefix, l, set) : null);
      if (hit) fixed++;
      out.push({ l: hit ?? l, hit: Boolean(hit) });
    }
    // Text before the first matched line or after the last (an introduction, a footnote) isn't the poem: keep only
    // as many lines there as the poem has left before or after that line, so an unrepaired first or last line stays
    const at = async (l) => official.indexOf(await rawHash(prefix + words(l).join(" "))) + 1;
    const hits = [];
    for (const [k, x] of out.entries()) if (x.hit) hits.push([k, await at(x.l)]);
    let kept = out;
    if (hits.length) {
      const [[fk, fi], [lk, li]] = [hits[0], hits[hits.length - 1]];
      const room = (from, step, n) => { const keep = new Set(); for (let k = from; k >= 0 && k < out.length && n > 0; k += step) { keep.add(k); if (out[k].l.trim()) n--; } return keep; };
      const before = room(fk - 1, -1, fi - 1), after = room(lk + 1, 1, official.length - li);
      kept = out.filter((x, k) => (k >= fk && k <= lk) || before.has(k) || after.has(k));
    }
    const checkable = kept.filter((x) => words(x.l).length >= 3);
    return { text: kept.map((x) => x.l).join("\n").replace(/^\n+|\s+$/g, ""), lines: kept.filter((x) => x.l.trim()).length,
      total: official ? checkable.length : 0, exact: checkable.filter((x) => x.hit).length, fixed };
  }

  function nearlySame(a, b) {
    if (a === b) return true;
    // Donne's old spellings: doubled letters and a final e (sunne / sun, goe / go, deare / dear)
    const old = (w) => w.replace(/(.)\1/g, "$1").replace(/e$/, "");
    if (old(a) === old(b)) return true;
    if (Math.min(a.length, b.length) < 3 || Math.abs(a.length - b.length) > 1) return false;
    // two neighbouring letters swapped (centre / center)
    const diff = [...a].flatMap((c, k) => (c === b[k] ? [] : [k]));
    if (a.length === b.length && diff.length === 2 && diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]]) return true;
    let i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return edits + (a.length - i) + (b.length - j) <= 1;
  }
  // Longest common subsequence over words, then walk it back to label each word of the quote
  function checkQuote(target, attempt) {
    const t = words(target), a = words(attempt);
    const L = Array.from({ length: t.length + 1 }, () => new Array(a.length + 1).fill(0));
    for (let i = t.length - 1; i >= 0; i--) for (let j = a.length - 1; j >= 0; j--) {
      L[i][j] = nearlySame(t[i], a[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
    const shown = tokens(target); // the quote's own capitals, for display
    const out = [], extra = [];
    let i = 0, j = 0;
    while (i < t.length) {
      if (j < a.length && nearlySame(t[i], a[j]) && L[i][j] === L[i + 1][j + 1] + 1) {
        out.push({ word: shown[i], status: t[i] === a[j] ? "ok" : "close", typed: a[j] }); i++; j++;
      } else if (j < a.length && L[i][j + 1] >= L[i + 1][j]) { extra.push(a[j]); j++; }
      else { out.push({ word: shown[i], status: "missed" }); i++; }
    }
    extra.push(...a.slice(j));
    return { words: out, extra, correct: t.length > 0 && extra.length === 0 && out.every((w) => w.status !== "missed") };
  }

  // ── Student's picks (user.english, synced with the rest of their study data) ──
  function mine() {
    const user = getCurrentUser();
    if (!user) return { poets: [], comparative: [], quotes: [], learned: {} };
    user.english = { single: "", poets: [], comparative: [], quotes: [], learned: {}, ...(user.english || {}) };
    return user.english;
  }
  const level = () => (getCurrentUser()?.onboarding?.levels?.english === "ordinary" ? "ordinary" : "higher");
  const poetsAtLevel = () => COURSE.poets.filter((p) => p[level()].length);
  const singleText = (id) => COURSE.singleTexts.find((t) => t.id === id);
  const poet = (id) => COURSE.poets.find((p) => p.id === id);
  const compText = (id) => COURSE.comparativeTexts.find((t) => t.id === id);
  const save = () => { persist(); redraw(); };
  function redraw() {
    if (!SECTIONS.has(subjectSection)) return;
    els.sectionPanel.innerHTML = html(subjectSection);
    els.sectionPanel.querySelector("[data-autofocus]")?.focus();
  }

  // Every quote source the student has picked, single text first
  function sources() {
    const m = mine();
    return [
      ...(singleText(m.single) ? [{ id: m.single, title: singleText(m.single).title, kind: "Single text" }] : []),
      ...m.poets.filter(poet).map((id) => ({ id, title: poet(id).name, kind: "Poet", poems: poet(id)[level()] })),
      ...m.comparative.filter((id) => compText(id) && id !== m.single).map((id) => ({ id, title: compText(id).title, kind: "Comparative" })),
    ];
  }
  const quotesFor = (id) => [...window.ENGLISH_QUOTES, ...mine().quotes].filter((q) => q.source === id);

  // When a poet came up on the HL paper, from english-bank.js
  const poetYears = (id) => [...new Set(BANK.poetry.filter((q) => q.poet === id).map((q) => q.year))].sort();

  // ── Your course ─────────────────────────────
  const chip = (pressed, onclick, label, meta = "") =>
    `<button type="button" class="exam-type-chip" aria-pressed="${pressed}" onclick="${onclick}">${esc(label)}${meta ? ` <span>${esc(meta)}</span>` : ""}</button>`;

  function courseHtml(lead = "") {
    const m = mine(), lvl = level();
    const texts = COURSE.singleTexts.filter((t) => t.levels.includes(lvl));
    const poets = poetsAtLevel();
    const chosenPoets = m.poets.filter((id) => poets.some((p) => p.id === id)).length;
    const poetHint = lvl === "higher"
      ? `${chosenPoets} picked. Since 2021, 5 of the 8 poets have come up each year, so 4 poets guarantees one of yours is on the paper.`
      : "At Ordinary Level you answer on one of the 36 prescribed poems, so pick the poets whose poems you've studied.";
    const groups = [["novel", "Novels and memoirs"], ["drama", "Drama"], ["film", "Film"]].map(([kind, label]) => `
      <p class="eng-group">${label}</p>
      <div class="exam-type-chips">${COURSE.comparativeTexts.filter((t) => t.kind === kind && t.id !== m.single).map((t) =>
        chip(m.comparative.includes(t.id), `English.toggle('comparative','${t.id}')`, t.title)).join("")}</div>`).join("");
    const shakespeare = ["othello", "macbeth"].some((id) => m.single === id || m.comparative.includes(id));
    const warn = lvl === "higher" && (m.single || m.comparative.length) && !shakespeare
      ? `<p class="eng-warn">At Higher Level you must answer on a Shakespeare play: Othello (single text or comparative) or Macbeth (comparative).</p>` : "";
    return `
      <div class="section-card eng eng-course">
        ${lead ? `<p class="eng-lead">${esc(lead)}</p>` : ""}
        <p class="field-hint">${COURSE.year} ${lvl === "higher" ? "Higher" : "Ordinary"} Level course. Change your level in your study plan.</p>
        <h2>Single text</h2>
        <p class="field-hint">Paper 2 Section I, 60 marks. Every prescribed text is on the paper with two questions.</p>
        <div class="exam-type-chips">${texts.map((t) => chip(m.single === t.id, `English.pick('${t.id}')`, t.title, t.author)).join("")}</div>
        <h2>Poets</h2>
        <p class="field-hint">${esc(poetHint)}</p>
        <div class="exam-type-chips">${poets.map((p) => {
          const ys = poetYears(p.id);
          const meta = lvl === "higher" ? (ys.length ? `${ys.length}×, last ${ys[ys.length - 1]}` : "new") : `${p.ordinary.length} poem${p.ordinary.length > 1 ? "s" : ""}`;
          return chip(m.poets.includes(p.id), `English.toggle('poets','${p.id}')`, p.name, meta);
        }).join("")}</div>
        <h2>Comparative texts</h2>
        <p class="field-hint">Paper 2 Section II, 70 marks. Pick the three your class studies (not your single text). Modes: ${esc(COURSE.modes[lvl].join(", "))}.</p>
        ${warn}${groups}
        <p class="eng-next">${ui.picking
          ? `<a class="button-primary" href="${location.pathname}#quotes" onclick="English.donePicking()">Learn quotes</a> <a class="button-secondary" href="${location.pathname}#poetry" onclick="English.donePicking()">Poetry</a> <a class="button-secondary" href="${location.pathname}#questions" onclick="English.donePicking()">Past questions</a>`
          : `<button type="button" class="button-primary" onclick="English.editing(false)"${picked() ? "" : " disabled"}>Done</button>`}</p>
      </div>`;
  }

  // Your course once picked: the texts and poets, an edit button, and the two things to learn
  const picked = () => { const m = mine(); return Boolean(m.single || m.poets.length || m.comparative.length); };
  function courseSection() {
    if (!picked() || ui.editing) return courseHtml();
    if (ui.courseView === "moments") return momentsHtml();
    const list = sources(), lvl = level();
    const row = (label, items) => (items.length ? `<div><dt>${label}</dt><dd>${items.map(esc).join(", ")}</dd></div>` : "");
    const by = (kind) => list.filter((s) => s.kind === kind).map((s) => s.title);
    const texts = list.filter((s) => s.kind !== "Poet"), poets = list.filter((s) => s.kind === "Poet");
    const progress = (l) => l.map(quoteProgress).reduce((a, p) => ({ done: a.done + p.done, target: a.target + p.target }), { done: 0, target: 0 });
    const q = progress(texts), qp = progress(poets);
    const nMoments = texts.reduce((n, s) => n + (window.ENGLISH_MOMENTS?.[s.id]?.length || 0), 0);
    return `
      <div class="section-card eng eng-course">
        <header class="eng-quotes-head"><div><h2>Your course</h2>
          <p class="field-hint">${COURSE.year} ${lvl === "higher" ? "Higher" : "Ordinary"} Level</p></div>
          <div class="eng-actions"><button type="button" class="button-secondary" onclick="English.editing(true)">Edit studied texts</button></div>
        </header>
        <dl class="eng-summary">${row("Single text", by("Single text"))}${row("Poets", by("Poet"))}${row("Comparative", by("Comparative"))}</dl>
        <div class="eng-options">
          <a class="eng-option" href="${location.pathname}#quotes"><strong>Learn quotes</strong>
            <span>${texts.length ? `${q.done} of ${q.target} recommended quotes learned` : "Pick a single or comparative text first"}</span></a>
          <a class="eng-option" href="${location.pathname}#poetry"><strong>Poetry</strong>
            <span>${poets.length ? `${qp.done} of ${qp.target} recommended poetry quotes learned` : "Pick your poets first"}</span></a>
          <button type="button" class="eng-option" onclick="English.courseView('moments')"${texts.length ? "" : " disabled"}><strong>Learn key moments</strong>
            <span>${texts.length ? `${nMoments} turning points in your texts, with chapter references` : "Pick a single or comparative text first"}</span></button>
        </div>
      </div>`;
  }

  // ── Quotes ──────────────────────────────────
  // Quotes holds the texts and Poetry the poets: the same learner, split so each has its own section
  function quotesHtml(section) {
    const poetry = section === "poetry";
    const list = sources().filter((s) => Boolean(s.poems) === poetry);
    if (!list.length || ui.picking) return emptyHtml(poetry ? "Pick your poets, and their poems and quotes show up here." : "Pick your texts, and their quotes show up here.");
    if (ui.source !== "overview" && !list.some((s) => s.id === ui.source)) ui.source = "overview";
    const src = list.find((s) => s.id === ui.source);
    // The wrapper keeps the panel grid from squashing the scrolling tab bar to nothing
    const tabs = `<div><div class="exam-views eng-tabs" role="tablist" aria-label="${poetry ? "Poets" : "Quote sources"}">${[{ id: "overview", title: "Overview" }, ...list].map((s) => `
      <button type="button" role="tab" class="exam-view ${s.id === ui.source ? "active" : ""}" aria-selected="${s.id === ui.source}" onclick="English.source('${s.id}')">${esc(s.title)}</button>`).join("")}</div></div>`;
    let body;
    if (!src) body = overviewHtml(list, poetry);
    else if (ui.practice) body = practiceHtml(src);
    else if (ui.adding) body = addFormHtml(src);
    else if (ui.reading) body = poemHtml(src);
    else body = quoteListHtml(src);
    return `${tabs}<div class="section-card eng">${body}</div>`;
  }

  // Progress against the recommended number of quotes, for every text and poet picked
  function quoteProgress(src) {
    const learned = mine().learned;
    const qs = quotesFor(src.id), done = qs.filter((q) => learned[q.id]).length;
    if (!src.poems) return { done, target: TARGET[src.kind], note: `${qs.length} saved` };
    const ready = src.poems.filter((t) => qs.filter((q) => q.work === t && learned[q.id]).length >= TARGET.poem).length;
    return { done, target: src.poems.length * TARGET.poem, note: `${ready} of ${src.poems.length} poems have ${TARGET.poem}+ learned` };
  }
  function overviewHtml(list, poetry) {
    const rows = list.map((src) => {
      const { done, target, note } = quoteProgress(src);
      const pct = Math.min(100, Math.round((done / target) * 100));
      return `
        <li><button type="button" class="eng-ov-row" onclick="English.source('${src.id}')">
          <span class="eng-ov-name"><strong>${esc(src.title)}</strong><span class="field-hint">${esc(src.kind)} · ${esc(note)}</span></span>
          <span class="eng-ov-count">${done} / ${target}</span>
          <span class="eng-ov-bar" aria-hidden="true"><span style="width:${pct}%"></span></span>
        </button></li>`;
    }).join("");
    return `
      <header class="eng-quotes-head"><div><h2>${poetry ? "Your poets" : "Your quotes"}</h2>
        <p class="field-hint">${poetry ? `Learn ${TARGET.poem} quotes for each poem (${TARGET.poemIdeal} is ideal).`
          : `Learn ${TARGET["Single text"]} quotes for your single text and ${TARGET.Comparative} for each comparative text.`}</p></div>
        <div class="eng-actions"><button type="button" class="button-secondary" onclick="English.editing(true); location.hash = 'course'">Edit studied texts</button></div>
      </header>
      <ul class="eng-ov">${rows}</ul>`;
  }

  function quoteListHtml(src) {
    const qs = quotesFor(src.id), learned = mine().learned;
    const done = qs.filter((q) => learned[q.id]).length;
    const head = `
      <header class="eng-quotes-head">
        <div><h2>${esc(src.title)}</h2><p class="field-hint">${src.poems
          ? `${done} learned. Aim for ${TARGET.poem} quotes a poem, ${TARGET.poemIdeal} is ideal.`
          : `${done} of ${TARGET[src.kind]} recommended quotes learned${qs.length ? `, ${qs.length} saved` : ""}.`}</p></div>
        <div class="eng-actions">
          ${qs.length ? `<button type="button" class="button-primary" onclick="English.practise()">Practise</button>` : ""}
          <button type="button" class="button-secondary" onclick="English.adding(true)">+ Add quote</button>
        </div>
      </header>`;
    const poems = !src.poems ? "" : `
      <p class="field-hint">Open a poem, then tap the first and last word of a quote to save it, word for word.</p>
      <div class="exam-type-chips">${src.poems.map((t, i) => `<button type="button" class="exam-type-chip" onclick="English.read(${i})">${esc(t)}</button>`).join("")}</div>`;
    // No starter quotes means the text is still in copyright (public-domain ones all have them)
    const locked = !window.ENGLISH_QUOTES.some((q) => q.source === src.id)
      ? `<p class="eng-copyright">Quotes can't be preloaded for ${esc(src.title)} because of copyright law. Add your own and we'll help you learn them.</p>` : "";
    if (!qs.length) return `${head}${locked}${poems}`;
    // Group by poem / scene, in the order the course lists them
    const order = src.poems || [];
    const works = [...new Set(qs.map((q) => q.work || ""))].sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
    return head + locked + poems + works.map((w) => `
      ${w ? `<h3 class="eng-work">${esc(w)}${src.poems ? (() => { const n = qs.filter((q) => q.work === w && learned[q.id]).length;
        return ` <span class="${n >= TARGET.poem ? "is-done" : ""}">${n} of ${TARGET.poem} learned${n >= TARGET.poemIdeal ? ", ideal" : ""}</span>`; })() : ""}</h3>` : ""}
      <ul class="eng-quote-list">${qs.filter((q) => (q.work || "") === w).map((q) => `
        <li class="${learned[q.id] ? "is-learned" : ""}">
          <blockquote>${esc(q.text)}</blockquote>
          <span class="chapter-row-meta">${learned[q.id] ? `<span class="chapter-row-done">Learned</span> · ` : ""}${esc(q.cue || "")}${q.own ? ` · <button type="button" class="own-card-action is-quiet" onclick="English.remove('${q.id}')">Delete</button>` : ""}</span>
        </li>`).join("")}</ul>`).join("");
  }

  const copyKey = () => `${ui.source}|${ui.reading}`;
  // The poem's lines: the public-domain text, else the copy the student pasted (kept in their account only)
  const readingLines = () => (poemText(ui.source, ui.reading)?.text ?? mine().texts?.[copyKey()] ?? "").split("\n");
  // Every word of the poem in order, keeping its punctuation, so a picked span is copied exactly
  const poemWords = (lines) => lines.flatMap((l, i) => l.trim().split(/\s+/).filter(Boolean).map((w) => ({ i, w })));
  const inSel = (k) => ui.sel && k >= ui.sel.a && k <= ui.sel.b;

  function poemHtml(src) {
    const poem = poemText(src.id, ui.reading), set = lineSet(src.id, ui.reading);
    const own = !poem && mine().texts?.[copyKey()];
    const tech = techFor(src.id, ui.reading);
    const note = poem ? esc(poem.source) : set?.url
      ? `Still in copyright, so it isn't stored here. ${esc(set.site)} has it free to read.`
      : "Still in copyright, and there's no free legal copy online. Use your anthology.";
    const head = `
      <header class="eng-quotes-head">
        <div><h2>${esc(ui.reading)}</h2><p class="field-hint">${note}</p></div>
        <div class="eng-actions">
          ${!poem && set?.url ? `<button type="button" class="button-secondary" onclick="English.openPoem()">Read it on ${esc(set.site)}</button>` : ""}
          ${tech && (poem || own) ? `<button type="button" class="${ui.tech ? "button-secondary" : "button-primary"}" onclick="English.techMode(${!ui.tech})">${ui.tech ? "Pick quotes" : "Techniques"}</button>` : ""}
          <button type="button" class="button-secondary" onclick="English.read(-1)">Back</button>
        </div>
      </header>`;
    if (!poem && (!own || ui.editingCopy)) return `${head}
      <form class="own-card-form" onsubmit="English.saveCopy(event)">
        <div class="eng-scan">
          <button type="button" class="button-primary" onclick="this.nextElementSibling.click()">Scan it from a photo</button>
          <input type="file" accept="image/*" multiple hidden onchange="English.scan(this)" />
          <p class="field-hint eng-scan-status" aria-live="polite">Photograph the poem in your anthology, flat and in good light, one photo per page. It's read on this device and the photo isn't uploaded.</p>
        </div>
        <label class="own-card-field">Your copy of the poem
          <textarea name="text" class="feedback-textarea eng-copy" rows="14" placeholder="Or paste or type the poem, one line per line">${esc(own || "")}</textarea>
        </label>
        <p class="field-hint">Saved to your account only.${set?.lines ? " Each line is checked against the official text." : ""}</p>
        <div class="study-controls">
          ${own ? `<button type="button" class="button-secondary" onclick="English.editCopy(false)">Cancel</button>` : ""}
          <button type="submit" class="button-primary">Save my copy</button>
        </div>
      </form>`;
    const lines = readingLines(), m = ui.matches[copyKey()] || [];
    const checked = m.filter((x) => x !== null), exact = checked.filter(Boolean).length;
    const mark = (i) => (poem || m[i] == null ? "" : m[i]
      ? `<span class="eng-line-mark is-exact" title="Word for word: line ${m[i]}">✓</span>`
      : `<span class="eng-line-mark is-off">Not exact</span>`);
    const checkNote = own && checked.length ? `<p class="eng-copy-check ${exact === checked.length ? "is-right" : ""}">${exact} of ${checked.length} lines match the official text word for word${exact < checked.length ? ". Fix the ones marked Not exact." : "."}</p>` : "";
    if (ui.tech && tech) return head + checkNote + techHtml(lines, m, Boolean(poem), tech, mark);
    return `${head}
      ${own && checked.length ? `<p class="eng-copy-check ${exact === checked.length ? "is-right" : ""}">${exact} of ${checked.length} lines match the official text word for word${exact < checked.length ? ". Fix the ones marked Not exact." : "."}</p>` : ""}
      <div class="eng-poem">${(() => {
        let k = 0; // running word index across the poem
        return lines.map((l, i) => {
          if (!l.trim()) return `<span class="eng-stanza-break"></span>`;
          const ws = l.trim().split(/\s+/).map((w) => { const n = k++;
            return `<button type="button" class="eng-word ${ui.sel && !ui.sel.done && n === ui.sel.a ? "is-start" : ""}" aria-pressed="${!!inSel(n)}" onclick="English.word(${n})">${esc(w)}</button>`; });
          return `<div class="eng-line"><span class="eng-indent">${l.match(/^\s*/)[0]}</span>${ws.join(" ")}${mark(i)}</div>`;
        }).join("");
      })()}</div>
      <div class="study-controls eng-poem-actions">
        ${own ? `<button type="button" class="button-secondary" onclick="English.editCopy(true)">Edit my copy</button>` : ""}
        <button type="button" class="button-primary" ${ui.sel?.done ? "" : "disabled"} onclick="English.quoteLines()">${!ui.sel ? "Tap the first word of a quote" : !ui.sel.done ? "Now tap its last word" : `Save ${ui.sel.b - ui.sel.a + 1} words as a quote`}</button>
      </div>`;
  }

  // ── Technique map ──────────────────────────
  // Every technique in the poem highlighted by group; tapping a phrase opens what it does under its line.
  // Notes are placed by official line number: counted on the stored text, or taken from the fingerprint
  // match on a pasted copy, so a line that doesn't match the official text gets no highlight.
  const GROUPS = { imagery: "Imagery and symbol", sound: "Sound", figurative: "Figurative language", structure: "Structure and form" };
  const lineRef = (x) => { const ls = [...new Set(x.at.map(([l]) => l))];
    return ls.length === 1 ? `line ${ls[0]}` : ls.every((l, k) => !k || l === ls[k - 1] + 1) ? `lines ${ls[0]}–${ls[ls.length - 1]}` : `lines ${ls.join(", ")}`; };
  const techCard = (x) => `
    <article class="eng-tech-card tech-${esc(x.group || "whole")}">
      <p class="eng-tech-label"><strong>${esc(x.technique)}</strong>${x.at ? `<span>${esc(GROUPS[x.group] || "")} · ${lineRef(x)}</span>` : ""}</p>
      <p>${esc(x.note)}</p>
    </article>`;
  function techHtml(lines, m, isPd, data, mark) {
    let n = 0;
    const official = lines.map((l, i) => (!l.trim() ? 0 : isPd ? ++n : m[i] || 0));
    const placed = new Set(official.filter(Boolean));
    const notes = data.notes.filter((x) => !ui.techGroup || x.group === ui.techGroup);
    // Positions count words as the fingerprints do, so each whitespace chunk of the line maps to a word range:
    // a dash or other punctuation on its own holds none, a hyphenated word holds two
    const ranges = (l) => { let c = 0; return l.trim().split(/\s+/).map((t) => { const n = words(t).length; c += n; return [c - n, c - 1]; }); };
    const coverer = (L, rs) => function covers(x, k) {
      const [s, e] = rs[k];
      // A chunk with no words (a lone dash) is inside a phrase when the chunks on both sides are
      if (e < s) return k > 0 && k < rs.length - 1 && covers(x, k - 1) && covers(x, k + 1);
      return x.at.some(([l, a, b]) => l === L && s <= b && e >= a);
    };
    const at = ui.techAt, open = at ? notes.filter((x) => coverer(official[at.i], ranges(lines[at.i]))(x, at.w)) : [];
    const count = (g) => data.notes.filter((x) => x.group === g).length;
    const chips = `<div class="exam-type-chips eng-tech-groups">${chip(!ui.techGroup, "English.techGroup('')", "All", String(data.notes.length))}${Object.entries(GROUPS)
      .filter(([g]) => count(g)).map(([g, label]) => chip(ui.techGroup === g, `English.techGroup('${g}')`, label, String(count(g))).replace("exam-type-chip", `exam-type-chip tech-${g}`)).join("")}</div>`;
    const body = lines.map((l, i) => {
      if (!l.trim()) return `<span class="eng-stanza-break"></span>`;
      const L = official[i], ws = l.trim().split(/\s+/), covers = coverer(L, ranges(l));
      const chunks = ws.map((w, k) => {
        const on = L ? notes.filter((x) => covers(x, k)) : [];
        const last = k === ws.length - 1;
        if (!on.length) return esc(w) + (last ? "" : " ");
        // The space goes inside the highlight when the next word is part of the same phrase, so it reads as one stroke
        const joined = !last && on.some((x) => covers(x, k + 1));
        return `<button type="button" class="eng-word eng-tech tech-${esc(on[0].group)}${on.length > 1 ? " is-multi" : ""}" title="${esc(on.map((x) => x.technique).join(" + "))}" aria-pressed="${on.some((x) => open.includes(x))}" onclick="English.techAt(${i},${k})">${esc(w)}${joined ? " " : ""}</button>${joined || last ? "" : " "}`;
      }).join("");
      const cards = at?.i === i && open.length
        ? `<div class="eng-tech-cards" aria-live="polite">${open.map(techCard).join("")}<button type="button" class="own-card-action is-quiet" onclick="English.techAt(-1)">Close</button></div>` : "";
      return `<div class="eng-line"><span class="eng-indent">${l.match(/^\s*/)[0]}</span>${chunks}${mark(i)}</div>${cards}`;
    }).join("");
    const unplaced = isPd ? [] : notes.filter((x) => !x.at.some(([l]) => placed.has(l)));
    return `
      <p class="field-hint">Tap a highlighted phrase to see what it does in the poem. Hover to see the technique.</p>
      ${chips}
      <div class="eng-poem is-tech">${body}</div>
      ${unplaced.length ? `<h3 class="eng-work">Not placed on your copy</h3>
        <p class="field-hint">These lines of your copy don't match the official text word for word, so their notes are listed here instead.</p>
        <div class="eng-tech-cards">${unplaced.map(techCard).join("")}</div>` : ""}
      ${data.whole.length ? `<h3 class="eng-work">The whole poem</h3><div class="eng-tech-cards">${data.whole.map(techCard).join("")}</div>` : ""}`;
  }

  function addFormHtml(src) {
    const d = ui.draft || {};
    const work = src.poems
      ? `<select name="work" class="feedback-textarea" required onchange="English.checkDraft(this.form)">${src.poems.map((p) => `<option ${p === d.work ? "selected" : ""}>${esc(p)}</option>`).join("")}</select>`
      : `<input name="work" class="feedback-textarea" maxlength="80" placeholder="${src.kind === "Single text" || src.kind === "Comparative" ? "Act 3, Chapter 5…" : ""}" />`;
    return `
      <form class="own-card-form" onsubmit="English.add(event)">
        <strong class="own-card-heading">New quote for ${esc(src.title)}</strong>
        <label class="own-card-field">${src.poems ? "Poem" : "Where it's from (optional)"} ${work}</label>
        <label class="own-card-field">Quote
          <textarea name="text" class="feedback-textarea" rows="3" maxlength="400" required data-autofocus placeholder="Use / for a line break" oninput="English.checkDraft(this.form)">${esc(d.text || "")}</textarea>
        </label>
        <p class="field-hint eng-draft-check" aria-live="polite"></p>
        <label class="own-card-field">Prompt to show when you practise (optional)
          <input name="cue" class="feedback-textarea" maxlength="120" placeholder="Who says it, or what it's about" />
        </label>
        <div class="study-controls">
          <button type="button" class="button-secondary" onclick="English.adding(false)">Cancel</button>
          <button type="submit" class="button-primary">Save quote</button>
        </div>
      </form>`;
  }

  function practiceHtml(src) {
    const p = ui.practice, q = p.queue[p.at];
    if (!q) return `
      <h2>Round done</h2>
      <p>You got ${p.right} of ${p.queue.length} word-perfect.</p>
      <div class="study-controls"><button type="button" class="button-primary" onclick="English.practise()">Go again</button>
      <button type="button" class="button-secondary" onclick="English.stop()">Back to quotes</button></div>`;
    const result = p.result;
    const marked = result ? `<p class="eng-diff">${result.words.map((w) =>
      w.status === "ok" ? esc(w.word) : w.status === "close" ? `<mark class="eng-close" title="You typed ${esc(w.typed)}">${esc(w.word)}</mark>` : `<mark class="eng-missed">${esc(w.word)}</mark>`).join(" ")}
      ${result.extra.length ? `<br><span class="field-hint">Extra words: <s>${esc(result.extra.join(" "))}</s></span>` : ""}</p>` : "";
    return `
      <header class="eng-practice-head">
        <span class="field-hint">${p.at + 1} of ${p.queue.length}</span>
        <button type="button" class="own-card-action is-quiet" onclick="English.stop()">Stop</button>
      </header>
      <p class="eng-cue"><strong>${esc(q.work || src.title)}</strong>${q.cue ? ` · ${esc(q.cue)}` : ""}</p>
      ${result ? `
        <p class="eng-verdict ${result.correct ? "is-right" : ""}">${verdict(result, p.revealed)}</p>
        ${p.revealed ? "" : marked}
        <blockquote class="eng-answer">${esc(q.text)}</blockquote>
        <div class="study-controls">
          ${result.correct ? "" : `<button type="button" class="button-secondary" onclick="English.retry()">Try again</button>`}
          <button type="button" class="button-primary" data-autofocus onclick="English.next()">Next</button>
        </div>` : `
        <form onsubmit="English.check(event)">
          <textarea name="attempt" class="feedback-textarea eng-attempt" rows="3" data-autofocus placeholder="Type the quote from memory" onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();this.form.requestSubmit();}"></textarea>
          <div class="study-controls">
            <button type="button" class="button-secondary" onclick="English.reveal()">Show me</button>
            <button type="submit" class="button-primary">Check</button>
          </div>
        </form>`}`;
  }

  function verdict(result, revealed) {
    if (revealed) return "Here it is. It comes back later in the round.";
    if (result.correct) return result.words.some((w) => w.status === "close") ? "Right, with a spelling slip (dotted). Marked learned." : "Word-perfect. Marked learned.";
    return result.words.some((w) => w.status === "missed") ? "Not quite. Missed words have a wavy line." : "Nearly: take out the extra words.";
  }

  // ── Past questions ──────────────────────────
  const yearsDesc = (a, b) => b.year - a.year;
  // Marks: the paper prints comparative marks inline, "(70)" or "(30)" + "(40)"; every single-text question is
  // 60 and every prescribed-poetry question 50 (the same on every HL paper since 2001)
  const marks = (n) => `<span class="eng-marks">${n} marks</span>`;
  const withMarks = (text, fixed) => esc(text).replace(/\((\d{2})\)/g, (_, n) => marks(n)).replace(/ \(b\) /g, "<br>(b) ") + (fixed ? ` ${marks(fixed)}` : "");
  const partsHtml = (parts, fixed) => parts.map((p) => `<p>${withMarks(p, fixed)}</p>`).join(`<p class="eng-or">or</p>`);
  // Paper 1: the composing titles (Section II); students pick one of seven, so they filter by type
  function paper1Html() {
    const years = [...BANK.paper1].sort(yearsDesc);
    const counts = {};
    years.forEach((y) => y.compositions.forEach((c) => { counts[c.type] = (counts[c.type] || 0) + 1; }));
    const keep = (type) => !ui.p1type || type === ui.p1type;
    const chips = `<div class="exam-type-chips">${chip(!ui.p1type, "English.p1type('')", "All")}${Object.entries(counts).sort((x, y) => y[1] - x[1])
      .map(([t, n]) => chip(ui.p1type === t, `English.p1type('${esc(t)}')`, t, String(n))).join("")}</div>`;
    return `<p class="field-hint">Composing: write one composition from seven titles, 100 marks.</p>${chips}<ol class="eng-qs">${years
      .filter((y) => y.compositions.some((c) => keep(c.type))).map((y) => qItem(y.year, `<p class="field-hint">Theme: ${esc(y.theme || "")}</p>${y.compositions
        .map((c, i) => (keep(c.type) ? `<h4 class="eng-comp-type">${esc(c.type)}</h4><p>${i + 1}. ${withMarks(c.q, 100)}</p>` : "")).join("")}`)).join("")}</ol>`;
  }
  const qItem = (year, body) => `<li><span class="eng-year">${year}</span><div class="eng-q">${body}</div></li>`;

  function questionsHtml() {
    if (ui.picking && ui.qTab !== "paper1") return courseHtml("Pick your texts and poets to see their past questions.");
    const m = mine(), lvl = level();
    const tabs = [["paper1", "Paper 1"], ["single", "Single text"], ["comparative", "Comparative"], ["poetry", "Poetry"]];
    const nav = `<div class="exam-views" role="tablist" aria-label="Exam sections">${tabs.map(([id, label]) => `
      <button type="button" role="tab" class="exam-view ${ui.qTab === id ? "active" : ""}" aria-selected="${ui.qTab === id}" onclick="English.qTab('${id}')">${label}</button>`).join("")}</div>`;
    const note = `<p class="field-hint">Every Higher Level Paper ${ui.qTab === "paper1" ? 1 : 2} question, 2001–2026${lvl === "ordinary" ? ". Ordinary Level questions are easier, but these are good practice." : "."}</p>`;
    let body = "";
    if (ui.qTab === "paper1") body = paper1Html();
    else if (ui.qTab === "single") {
      const t = singleText(m.single);
      if (!t) return nav + emptyHtml("Pick your single text to see its past questions.");
      const own = BANK.single.filter((q) => q.text === t.id).sort(yearsDesc);
      const others = BANK.single.filter((q) => q.text !== t.id && q.year >= 2023).sort(yearsDesc);
      body = `
        <h2>${esc(t.title)}</h2>
        ${own.length ? `<ol class="eng-qs">${own.map((q) => qItem(q.year, partsHtml(q.parts, 60))).join("")}</ol>`
          : `<p class="field-hint">${esc(t.title)} hasn't been on a Higher Level paper yet.</p>`}
        <h2>Recent questions on other texts</h2>
        <p class="field-hint">Since 2022 most single-text questions follow a template that works for any text. Practise them on ${esc(t.title)}.</p>
        <ol class="eng-qs">${others.map((q) => qItem(q.year, `<strong>${esc(q.title)}</strong>${partsHtml(q.parts, 60)}`)).join("")}</ol>`;
    } else if (ui.qTab === "comparative") {
      const modes = [...new Set([...COURSE.modes.higher, ...BANK.comparative.map((q) => q.mode)])];
      if (!modes.includes(ui.mode)) ui.mode = modes[0];
      const qs = BANK.comparative.filter((q) => q.mode === ui.mode).sort(yearsDesc);
      body = `
        <div class="exam-type-chips">${modes.map((md) => chip(ui.mode === md, `English.mode('${md}')`, md,
          COURSE.modes.higher.includes(md) ? "" : "not in 2027")).join("")}</div>
        <ol class="eng-qs">${qs.map((q) => qItem(q.year, partsHtml(q.parts))).join("")}</ol>`;
    } else {
      const picked = m.poets.filter(poet);
      if (!picked.length) return nav + emptyHtml("Pick your poets to see their past questions.");
      body = picked.map((id) => {
        const qs = BANK.poetry.filter((q) => q.poet === id).sort(yearsDesc);
        return `
          <h2>${esc(poet(id).name)}</h2>
          <p class="field-hint">${qs.length ? `On the paper ${qs.length} time${qs.length > 1 ? "s" : ""}: ${qs.map((q) => q.year).sort().join(", ")}.` : "Not on a Higher Level paper yet."}</p>
          <ol class="eng-qs">${qs.map((q) => qItem(q.year, `<p>${withMarks(q.q, 50)}</p>`)).join("")}</ol>`;
      }).join("");
    }
    return `${nav}<div class="section-card eng">${note}${body}</div>`;
  }

  // ── Key moments ─────────────────────────────
  // Turning points in each studied text (english-moments.js), in our own words with a chapter or scene
  // reference, tagged with the comparative modes they matter for
  function momentsHtml() {
    const list = sources().filter((s) => s.kind !== "Poet");
    if (!list.length || ui.picking) return emptyHtml("Pick your texts to see their key moments.");
    if (!list.some((s) => s.id === ui.mText)) ui.mText = list[0].id;
    const src = list.find((s) => s.id === ui.mText);
    const tabs = `<div><div class="exam-views eng-tabs" role="tablist" aria-label="Texts">${list.map((s) => `
      <button type="button" role="tab" class="exam-view ${s.id === ui.mText ? "active" : ""}" aria-selected="${s.id === ui.mText}" onclick="English.mText('${s.id}')">${esc(s.title)}</button>`).join("")}</div></div>`;
    const all = window.ENGLISH_MOMENTS?.[src.id];
    const back = `<p><button type="button" class="dash-text-button" onclick="English.courseView('')">← Your course</button></p>`;
    if (!all) return `${back}${tabs}<div class="section-card eng"><p class="eng-copyright">Key moments for ${esc(src.title)} aren't in the app yet.</p></div>`;
    const counts = Object.fromEntries(COURSE.modes.higher.map((m) => [m, all.filter((x) => x.modes.includes(m)).length]));
    const shown = all.filter((x) => !ui.mMode || x.modes.includes(ui.mMode));
    return `${back}${tabs}<div class="section-card eng">
      <p class="field-hint">The moments that shape the themes, cultural context and outlook of ${esc(src.title)}, in the order they happen. Learn what happens, where, and why it matters.</p>
      <div class="exam-type-chips">${chip(!ui.mMode, "English.mMode('')", "All", String(all.length))}${Object.entries(counts)
        .map(([m, n]) => chip(ui.mMode === m, `English.mMode('${esc(m)}')`, m, String(n))).join("")}</div>
      <ol class="eng-moments">${shown.map((x) => `<li>
        <p class="eng-moment-ref">${esc(x.work)}</p>
        <h3>${esc(x.title)}</h3>
        <p>${esc(x.what)}</p>
        <p class="eng-why"><strong>Why it matters.</strong> ${esc(x.why)}</p>
        <p class="eng-modes">${x.modes.map((m) => `<span>${esc(m)}</span>`).join("")}</p></li>`).join("")}</ol></div>`;
  }

  // Nothing picked yet: show the picker right here rather than sending the student to Your course
  const emptyHtml = (msg) => { ui.picking = true; return courseHtml(msg); };

  // ── Actions (called from inline handlers) ───
  const SECTIONS = new Set(["course", "quotes", "poetry", "questions"]);
  function html(section) {
    return section === "course" ? courseSection() : section === "quotes" || section === "poetry" ? quotesHtml(section) : questionsHtml();
  }
  function startPractice() {
    const learned = mine().learned;
    const qs = quotesFor(ui.source);
    // Not-yet-learned first, each group shuffled
    const shuffle = (a) => a.map((q) => [Math.random(), q]).sort((x, y) => x[0] - y[0]).map(([, q]) => q);
    ui.practice = { queue: [...shuffle(qs.filter((q) => !learned[q.id])), ...shuffle(qs.filter((q) => learned[q.id]))], at: 0, right: 0, result: null };
  }

  // Tesseract.js (on-device OCR), loaded the first time a student scans a photo; its progress goes to ocrSay
  let ocr = null, ocrSay = () => {};
  function loadOcr() {
    ocr ??= new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = "https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js";
      el.onload = () => resolve(window.Tesseract.createWorker("eng", 1, {
        logger: (m) => m.status === "recognizing text" && ocrSay(Math.round(m.progress * 100)),
      }));
      el.onerror = reject;
      document.head.append(el);
    }).catch((e) => { ocr = null; throw e; });
    return ocr;
  }
  // Phone photos are 12 megapixels or more; a page of text reads as well at 2000px and several times faster
  async function shrink(file) {
    const img = await createImageBitmap(file, { imageOrientation: "from-image" });
    const k = Math.min(1, 2000 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: Math.round(img.width * k), height: Math.round(img.height * k) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c;
  }

  window.English = {
    SECTIONS, html, checkQuote, matchLines, repairLines,
    async scan(input) {
      const files = [...input.files], form = input.closest("form");
      input.value = "";
      if (!files.length || !form) return;
      const status = form.querySelector(".eng-scan-status"), say = (t, cls = "") => { status.textContent = t; status.className = `field-hint eng-scan-status ${cls}`; };
      const button = form.querySelector(".eng-scan button");
      button.disabled = true;
      try {
        say("Getting the text reader ready (first time only)…");
        const worker = await loadOcr();
        let raw = "";
        for (const [n, f] of files.entries()) {
          const of = files.length > 1 ? ` photo ${n + 1} of ${files.length}` : " your photo";
          ocrSay = (pct) => say(`Reading${of}… ${pct}%`);
          say(`Reading${of}…`);
          raw += `${(await worker.recognize(await shrink(f))).data.text}\n`;
        }
        say("Checking each line against the official text…");
        const r = await repairLines(ui.source, ui.reading, raw);
        if (!r.lines) return say("Couldn't find any text in that photo. Try again flat on, in good light.", "is-off");
        form.text.value = r.text;
        say(r.total
          ? `Read ${r.lines} lines: ${r.exact} of ${r.total} match the official text word for word${r.fixed ? ` (${r.fixed} fixed automatically)` : ""}. ${r.exact < r.total ? "Check the rest against your book, then save." : "Save it to start."}`
          : `Read ${r.lines} lines. Check them against your book, then save.`, r.total && r.exact === r.total ? "is-right" : "");
      } catch (e) {
        console.error(e);
        say("Couldn't read that photo. Check you're online the first time, then try again flat on, in good light.", "is-off");
      } finally { button.disabled = false; ocrSay = () => {}; }
    },
    pick(id) { ui.editing = subjectSection === "course"; const m = mine(); m.single = m.single === id ? "" : id; m.comparative = m.comparative.filter((c) => c !== m.single); save(); },
    toggle(key, id) { ui.editing = subjectSection === "course"; const m = mine(); m[key] = m[key].includes(id) ? m[key].filter((x) => x !== id) : [...m[key], id]; save(); },
    p1type(t) { ui.p1type = t; redraw(); },
    mText(id) { ui.mText = id; ui.mMode = ""; redraw(); },
    mMode(m) { ui.mMode = m; redraw(); },
    donePicking() { ui.picking = false; redraw(); },
    editing(on) { ui.editing = on; ui.courseView = ""; redraw(); window.scrollTo?.(0, 0); },
    courseView(v) { ui.courseView = v; redraw(); window.scrollTo?.(0, 0); },
    source(id) { ui.source = id; ui.adding = false; ui.practice = null; ui.reading = ""; redraw(); },
    adding(on) { ui.adding = on; if (!on) ui.draft = null; redraw(); },
    read(i) {
      ui.reading = sources().find((x) => x.id === ui.source)?.poems?.[i] || ""; ui.sel = null; ui.editingCopy = false; ui.techAt = null;
      redraw(); window.scrollTo?.(0, 0);
      if (ui.reading && !poemText(ui.source, ui.reading)) English.recheck();
    },
    // Opens the licensed copy beside the app (that site doesn't allow being shown inside another page)
    openPoem() {
      const url = lineSet(ui.source, ui.reading)?.url, w = 520;
      if (url) window.open(url, "barebones-poem", window.innerWidth > 900 ? `popup,noopener,width=${w},height=${screen.availHeight},left=${screen.availWidth - w},top=0` : "noopener");
    },
    editCopy(on) { ui.editingCopy = on; redraw(); },
    techMode(on) { ui.tech = on; ui.techAt = null; ui.sel = null; redraw(); },
    techGroup(g) { ui.techGroup = g; ui.techAt = null; redraw(); },
    // Tapping the open phrase again closes it
    techAt(i, w) { ui.techAt = i < 0 || (ui.techAt?.i === i && ui.techAt?.w === w) ? null : { i, w }; redraw(); },
    saveCopy(event) {
      event.preventDefault();
      const text = String(new FormData(event.target).get("text") || "").replace(/\r/g, "").replace(/^\n+|\s+$/g, "");
      const m = mine();
      m.texts = { ...(m.texts || {}), [copyKey()]: text };
      if (!text) delete m.texts[copyKey()];
      ui.editingCopy = false; ui.sel = null;
      save(); English.recheck();
    },
    async recheck() {
      const key = copyKey(), text = mine().texts?.[key];
      if (!text) return;
      ui.matches[key] = await matchLines(ui.source, ui.reading, text.split("\n"));
      redraw();
    },
    // Live check under the quote box: each line of the quote, against the poem's fingerprints
    async checkDraft(form) {
      const out = form.querySelector(".eng-draft-check"), title = form.work?.value;
      if (!out || !title) return;
      const q = words(form.text.value);
      const say = (msg, right = false) => { out.textContent = msg; out.className = `field-hint eng-draft-check ${right ? "is-right" : ""}`; };
      if (!q.length) return say("");
      const key = `${ui.source}|${title}`, pd = poemText(ui.source, title)?.text, text = pd ?? mine().texts?.[key];
      if (!text) {
        // No text to look in: whole lines can still be checked against the fingerprints
        const parts = form.text.value.split(/\s*(?:\/|\n)\s*/).filter((p) => p.trim());
        const m = await matchLines(ui.source, title, parts);
        if (!lineSet(ui.source, title)?.lines) return say("");
        return m.every((x) => x > 0) ? say(`Word for word: line ${m.join(", ")} of the poem.`, true)
          : say("Can't confirm this yet. Paste your copy of the poem (open it from the poem list) to check part-lines.");
      }
      // Look for the quote's words, in order, in the poem; with the student's copy, only lines confirmed
      // against the official fingerprints count as word for word
      const lines = text.split("\n");
      const m = pd ? null : (ui.matches[key] ??= await matchLines(ui.source, title, lines));
      let n = 0;
      const nums = lines.map((l) => (l.trim() ? ++n : 0));
      const flat = lines.flatMap((l, i) => words(l).map((w) => ({ w, i })));
      let hit = null;
      for (let st = 0; st + q.length <= flat.length && !hit; st++) if (q.every((w, j) => flat[st + j].w === w)) hit = flat.slice(st, st + q.length);
      if (!hit) return say(`That isn't in ${pd ? "the poem" : "your copy"} word for word. Check the spelling, or tap it out from the poem.`);
      const ls = [...new Set(hit.map((h) => h.i))];
      if (m && ls.some((i) => m[i] === 0)) return say("It's in your copy, but that line of your copy doesn't match the official text.");
      const where = ls.map((i) => (m ? m[i] : nums[i])).filter(Boolean);
      say(`Word for word${where.length ? `: line ${where.join("–")}` : ""}.`, true);
    },
    // First tap marks the start, second tap the end (either order); a third tap starts again
    word(k) {
      ui.sel = !ui.sel || ui.sel.done ? { a: k, b: k, done: false } : { a: Math.min(ui.sel.a, k), b: Math.max(ui.sel.a, k), done: true };
      redraw();
    },
    quoteLines() {
      const picked = poemWords(readingLines()).slice(ui.sel.a, ui.sel.b + 1);
      const text = picked.map((p, n) => (n && p.i !== picked[n - 1].i ? " / " : n ? " " : "") + p.w).join("");
      ui.draft = { work: ui.reading, text };
      ui.adding = true; ui.reading = ""; ui.sel = null;
      redraw();
      English.checkDraft(els.sectionPanel.querySelector(".own-card-form"));
    },
    add(event) {
      event.preventDefault();
      const f = new FormData(event.target);
      const text = String(f.get("text") || "").trim();
      if (!text) return;
      mine().quotes.push({ id: `own-${Date.now().toString(36)}`, own: true, source: ui.source,
        work: String(f.get("work") || "").trim(), cue: String(f.get("cue") || "").trim(), text });
      ui.adding = false; ui.draft = null;
      save();
    },
    remove(id) {
      const m = mine();
      m.quotes = m.quotes.filter((q) => q.id !== id);
      delete m.learned[id];
      save();
    },
    practise() { startPractice(); redraw(); },
    stop() { ui.practice = null; redraw(); },
    check(event) {
      event.preventDefault();
      const p = ui.practice, q = p.queue[p.at];
      p.result = checkQuote(q.text, new FormData(event.target).get("attempt") || "");
      // A slip on a learned quote puts it back in the to-learn pile
      if (p.result.correct) { p.right++; mine().learned[q.id] = 1; } else delete mine().learned[q.id];
      persist();
      redraw();
    },
    reveal() {
      const p = ui.practice, q = p.queue[p.at];
      p.result = checkQuote(q.text, "");
      p.revealed = true;
      if (!q.requeued) p.queue.push({ ...q, requeued: true });
      redraw();
    },
    retry() { ui.practice.result = null; ui.practice.revealed = false; redraw(); },
    next() { const p = ui.practice; p.at++; p.result = null; p.revealed = false; redraw(); },
    qTab(id) { ui.qTab = id; redraw(); },
    mode(md) { ui.mode = md; redraw(); },
  };
})();
