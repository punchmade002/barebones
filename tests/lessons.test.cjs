// Checks every Bear lesson (lessons/index.js and the files it lists) against LESSONS.md: the limits the player in
// bear-chat.js enforces without telling anyone (it drops a bad box, picture or note silently), and the writing rules
// the lessons share. A section number in a failure message points at the rule in LESSONS.md.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

// The numbers LESSONS.md gives. Change them there and here together.
const LIMITS = {
  beatWords: 60, // words in one tap (osmosis's longest is 56); LESSONS.md §7
  beatsPerStep: 6,
  replyWords: 60, // a hand-written choice reply
  options: 3,
  questionsPerBox: 5, // more and okExtra drops the box from Bear's history and the chat view (the stage still shows it)
  answerChars: 500, // bear-chat.js questionsHtml maxlength: each question's answer box
  marksPerQuestion: 12, // proposed: what fits in 500 characters at the Biology rate of about 3 marks a sentence; LESSONS.md §11
  noteChars: 1200, // bear-chat.js send() cuts the note it sends here
  viewBoxWidth: 320,
};
// What bear-chat.js sends as the note: lessonNote(true), plus sendAnswers()'s marking line for a box of questions.
const NOTE_SENT = (title, x) => `[Lesson: ${title}, step ${x.id}. ${x.task.note} The app moves the lesson on, not you: don't start guided study or set other work.]` +
  (x.task.type === "questions" ? ` [Their answers to your question boxes "${x.task.title}": mark each one.]` : "");
// BEAR.md's banned words and openers (the ones that can't be a literal use in a lesson).
const BANNED = /\b(delve|tapestry|testament|realm|intricate|intricacies|interplay|pivotal|crucial|robust|meticulous(ly)?|vibrant|multifaceted|nuanced|showcase|underscore|emphasise|foster|garner|bolster|enhance|leverage|seamless(ly)?|groundbreaking|renowned|comprehensive|empower|elevate|harness|embark|great question|certainly!|absolutely!|let's dive in|i hope this helps|happy studying|you've got this|in conclusion|in summary|it's worth noting|it's important to (note|remember)|sounds impossible|here's (the|a) twist|here's something|the secret|magic(al)?)\b|\b(certainly|absolutely)!/i;

const sandbox = () => { const window = {}; return [window, vm.createContext({ window, location: { hostname: "test" }, sessionStorage: { getItem: () => null } })]; };
// The registry, then each lesson's own files in a sandbox of its own, as bear-chat.js loads only that lesson's files.
// owners records which lessons set each visual id: the page keeps every script it loaded, so a clash overwrites.
function load() {
  const [reg, regCtx] = sandbox();
  vm.runInContext(read("lessons/index.js"), regCtx, { filename: "lessons/index.js" });
  const LESSONS = reg.BarebonesLessons.LESSONS, data = {}, visualsOf = {}, owners = {};
  assert.equal(reg.BarebonesLessons.next("biology-dna-rna"), "biology-genetic-code", "the end card offers the chapter's next lesson");
  assert.equal(reg.BarebonesLessons.next("biology-genetic-code"), "biology-bio10-test", "the chapter's last lesson offers its chapter test");
  assert.equal(reg.BarebonesLessons.next("biology-bio10-test"), null, "the chapter test is last in its chapter");
  for (const [id, l] of Object.entries(LESSONS)) {
    const [window, ctx] = sandbox();
    for (const f of l.files) {
      const file = f.replace(/^\.\//, "").replace(/\?.*$/, "");
      vm.runInContext(read(file), ctx, { filename: file });
    }
    data[id] = window.BEAR_LESSONS?.[id];
    visualsOf[id] = window.BEAR_VISUALS || {};
    for (const k of Object.keys(visualsOf[id])) (owners[k] ||= []).push(id);
  }
  return { LESSONS, data, visualsOf, owners };
}
const { LESSONS, data, visualsOf, owners } = load();

// Collects failures so a test reports all its problems at once, not just the first; call done() last.
function soft() {
  const fails = [];
  const a = new Proxy(assert, { get: (o, k) => (...args) => { try { o[k](...args); } catch (e) { fails.push(e.message.split("\n")[0]); } } });
  return [a, () => assert.equal(fails.length, 0, `${fails.length} problem(s):\n${fails.join("\n")}`)];
}
// A past-paper reference as notes and titles write it: "2026 HL Q16(c)(iv)", "2021 Higher Level, Q17(d)".
const paperRefs = (s) => [...s.matchAll(/\b(20\d\d) (H|O)(?:L|igher Level|rdinary Level),? (?:Q|Question )(\d+)(?:\(([a-z])\)|([A-Z]))?/g)]
  .map((m) => ({ q: `${m[1]} ${m[2]}L Q${m[3]}`, part: (m[4] || m[5] || "").toLowerCase() }));
const ids = Object.keys(LESSONS);

const words = (s) => s.replace(/\*\*/g, "").trim().split(/\s+/).filter(Boolean).length;
const beatsOf = (x) => x.say.trim().split(/\n{2,}/);
// Everything a student reads in a lesson, with where it is, for the style checks.
function texts(lesson) {
  const out = [[`${lesson.title} title`, lesson.title]];
  for (const x of lesson.steps) {
    const t = x.task;
    out.push([`${x.id} title`, x.title || ""], [`${x.id} say`, x.say]);
    if (t.prompt) out.push([`${x.id} prompt`, t.prompt]);
    if (t.label) out.push([`${x.id} label`, t.label]);
    if (t.title) out.push([`${x.id} box title`, t.title]);
    for (const q of t.questions || []) out.push([`${x.id} question`, q]);
    for (const [i, o] of (t.options || []).entries()) out.push([`${x.id} option ${i + 1}`, o.text], [`${x.id} reply ${i + 1}`, o.reply]);
  }
  return out;
}

test("no two lessons set the same visual id (LESSONS.md §13)", () => {
  for (const [k, o] of Object.entries(owners)) assert.equal(o.length, 1, `visual ${k} is set by ${o.join(" and ")}; prefix ids with the lesson's topic`);
});

test("there is at least one lesson, and every lesson file is in the registry (LESSONS.md §16)", () => {
  assert.ok(ids.length > 0);
  const files = fs.readdirSync(path.join(ROOT, "lessons")).filter((f) => f.endsWith(".js") && f !== "index.js");
  const listed = new Set(Object.values(LESSONS).flatMap((l) => l.files.map((f) => f.replace(/^\.\/lessons\//, "").replace(/\?.*$/, ""))));
  for (const f of files) assert.ok(listed.has(f), `lessons/${f} isn't listed in lessons/index.js`);
});

for (const id of ids) {
  const reg = LESSONS[id], lesson = data[id];

  test(`${id}: registry entry (LESSONS.md §16)`, () => {
    const [a, done] = soft();
    a.match(id, /^[a-z]+(-[a-z0-9]+)+$/, "id is <subject>-<skill>");
    assert.ok(lesson, `lessons/${id}.js must set window.BEAR_LESSONS["${id}"]`);
    a.equal(lesson.subject, reg.subject);
    a.equal(lesson.title, reg.title, "the registry title and the lesson title match");
    a.ok(id.startsWith(`${reg.subject}-`), "the id starts with the subject");
    a.ok(Number.isFinite(reg.minutes) && reg.minutes > 0, "minutes is a number (a guess, said so)");
    if (fs.existsSync(path.join(ROOT, "content", reg.subject))) {
      const chapterFiles = fs.readdirSync(path.join(ROOT, "content", reg.subject)).filter((f) => f.startsWith(`${reg.chapter}-`));
      a.ok(chapterFiles.length > 0, `chapter ${reg.chapter} has notes in content/${reg.subject}/`);
    } else { // maths has no content/ notes: its chapters are in the skills map
      const sk = JSON.parse(read(`pipeline/requirements/${reg.subject}/skills.json`)), list = Array.isArray(sk) ? sk : sk.skills || Object.values(sk);
      a.ok(list.some((x) => x.chapter === reg.chapter), `chapter ${reg.chapter} is in pipeline/requirements/${reg.subject}/skills.json`);
    }
    for (const f of reg.files) {
      a.match(f, /^\.\/lessons\/[a-z0-9-]+\.js\?v=\d+$/, `${f}: ./lessons/<name>.js?v=N`);
      a.ok(fs.existsSync(path.join(ROOT, f.replace(/\?.*$/, ""))), `${f} exists`);
    }
    const names = reg.files.map((f) => f.replace(/^\.\/lessons\//, "").replace(/\?.*$/, ""));
    a.ok(names.includes(`${id}.js`), `the files list lessons/${id}.js (the voice script loads it by id)`);
    const vis = names.indexOf(`${id}-visuals.js`);
    if (vis >= 0) a.ok(vis < names.indexOf(`${id}.js`), "the visuals file comes before the lesson");
    done();
  });

  if (!lesson) continue;
  const steps = lesson.steps, visuals = visualsOf[id], isTest = reg.kind === "test";

  test(`${id}: step ids, parts and flags (LESSONS.md §8)`, () => {
    const [a, done] = soft();
    const seen = new Set();
    for (const x of steps) {
      a.match(x.id, /^[A-Za-z0-9-]{1,40}$/, `step id ${x.id}`);
      a.ok(!seen.has(x.id), `step id ${x.id} is used twice (times and missed taps are kept by id)`);
      seen.add(x.id);
      a.ok(typeof x.title === "string" && x.title.trim(), `${x.id} has a title (the stage heading)`);
      a.ok(typeof x.say === "string" && x.say.trim(), `${x.id} has say text`);
      a.ok(["next", "choice", "type", "questions"].includes(x.task?.type), `${x.id}: task type`);
    }
    // Two parts: the end message reads them as first and second half (bear-chat.js lessonEnd).
    a.equal(Object.keys(lesson.parts || {}).sort().join(), "1,2", "parts names part 1 and part 2"); // (arrays from the sandbox aren't deepEqual to ours)
    const partOf = steps.map((x) => x.part);
    a.ok(partOf.every((p) => p === 1 || p === 2), "every step sets part: 1 or 2 (lessonEnd counts each part's steps by x.part)");
    a.ok(partOf.every((p, i) => i === 0 || p >= partOf[i - 1]), "part 1's steps all come before part 2's");
    const half = steps.filter((x) => x.milestone === "half");
    a.equal(half.length, 1, "one halfway milestone");
    a.equal(steps[partOf.lastIndexOf(1)].id, half[0].id, "the halfway step ends part 1");
    for (const x of steps.filter((s) => /^check-\d+$/.test(s.id))) a.equal(x.unscored, true, `${x.id}: the opening check is never marked`);
    // Short mode is gone (user, 2026-12-16): no step is optional and no next task offers the button.
    for (const x of steps) a.ok(!("optional" in x) && !("short" in x.task), `${x.id}: no optional flag or short-on-time button`);
    done();
  });

  test(`${id}: refresher links: each marked question names the steps that teach it`, () => {
    if (isTest) return; // a chapter test is all questions: nothing to refresh
    const [a, done] = soft();
    const at = new Map(steps.map((x, i) => [x.id, i]));
    const frame = /^(intro|check-\d+|A0|half|before|close)$/;
    const ask = (fs.readFileSync(path.join(__dirname, "..", "bear-chat.js"), "utf8").match(/const REFRESH_ASK = "([^"]+)"/) || [])[1];
    a.ok(ask, "bear-chat.js still defines REFRESH_ASK");
    for (const x of steps.filter((s) => s.task.type === "questions")) {
      const t = x.task.teaches;
      a.ok(Array.isArray(t) && t.length === x.task.questions.length, `${x.id}: teaches has one list per question`);
      (t || []).forEach((ids, q) => {
        a.ok(Array.isArray(ids) && ids.length >= 1 && ids.length <= 4, `${x.id} question ${q + 1}: 1 to 4 teaching steps`);
        for (const sid of ids || []) {
          const s = steps[at.get(sid)];
          a.ok(s && !frame.test(sid) && s.task.type !== "questions" && !s.unscored, `${x.id} question ${q + 1}: ${sid} is a teaching step of this lesson`);
        }
        a.ok((ids || []).every((sid, i, all) => i === 0 || at.get(sid) > at.get(all[i - 1])), `${x.id} question ${q + 1}: steps in lesson order`);
      });
      // the player can tell which question was missed: Bear's [missed: …] fits in the note, or one question's score says it
      if (ask) a.ok(x.task.questions.length === 1 || NOTE_SENT(lesson.title, x).length + ask.length <= LIMITS.noteChars,
        `${x.id}: room in the note for the refresher's [missed: …] request (${NOTE_SENT(lesson.title, x).length} + ${ask.length} > ${LIMITS.noteChars})`);
    }
    done();
  });

  test(`${id}: the redo round and the exam ending (LESSONS.md §5, §12)`, () => {
    const [a, done] = soft();
    const scored = steps.map((x, i) => [x, i]).filter(([x]) => x.task.type === "choice" && !x.unscored && x.task.options.some((o) => o.right));
    const redo = steps.map((x, i) => [x, i]).filter(([x]) => x.redo);
    if (isTest) a.equal(redo.length, 0, "a chapter test has no redo round (LESSONS.md §19)");
    else if (scored.length) {
      a.equal(redo.length, 1, "one step carries redo: true (missed taps come back before it)");
      a.ok(redo.length === 1 && scored.every(([, i]) => i < redo[0][1]), "no scored choice after the redo step (it could never come back)");
    }
    if (reg.minutes >= 30 || isTest) {
      const exam = steps.find((x) => x.id === "exam");
      assert.ok(exam, "a lesson of 30+ minutes ends on a real exam question, step id 'exam'");
      a.equal(exam.task.type, "questions");
      const last = steps.map((x) => x.task.type).lastIndexOf("questions");
      a.equal(steps[last].id, "exam", "the exam is the last marked step");
      if (redo.length) a.ok(redo[0][1] < steps.indexOf(exam), "the redo round comes before the exam");
      const marks = exam.task.questions.map((q) => Number((q.match(/\((\d+) marks?\)/) || [])[1]));
      a.ok(marks.every(Number.isFinite), "each exam question says its marks, like (3 marks)");
      const total = Number((exam.task.note.match(/out of (\d+)/) || [])[1]);
      a.equal(marks.reduce((sum, m) => sum + m, 0), total, "the exam note's 'out of N' is the questions' marks added up");
      a.match(exam.task.title, new RegExp(`\\b${total} marks\\b`), "the exam box title gives the total");
    }
    done();
  });

  if (isTest) test(`${id}: nothing taught, everything tested (LESSONS.md §19)`, () => {
    const [a, done] = soft();
    const own = Object.entries(LESSONS).filter(([n, l]) => l.chapter === reg.chapter && l.subject === reg.subject && l.kind !== "test").map(([n]) => n);
    const subsections = fs.readdirSync(path.join(ROOT, "content", reg.subject)).filter((f) => f.startsWith(`${reg.chapter}-`) && f.endsWith(".json"))
      .map((f) => JSON.parse(read(`content/${reg.subject}/${f}`))).filter((d) => !/^investigation/i.test(d.subsection)).map((d) => d.loId); // practicals left out (§1)
    const asked = steps.filter((x) => x.task.type !== "next"), tested = new Set(asked.flatMap((x) => x.outcomes || []));
    const lessonText = new Set(own.flatMap((n) => (data[n]?.steps || []).flatMap((x) => [x.task.prompt, ...(x.task.questions || [])]).filter(Boolean).map((q) => q.trim())));
    for (const x of steps) {
      a.ok(!x.unscored && !x.optional && !x.redo, `${x.id}: no unscored, optional or redo steps in a test`);
      if (x.task.type === "next") { a.ok(["intro", "half"].includes(x.id), `${x.id}: the only next steps are intro and half (nothing is taught)`); continue; }
      a.ok(x.lessons?.length && x.lessons.every((l) => own.includes(l)), `${x.id}: lessons names the chapter's lesson(s) that teach it`);
      a.ok(x.outcomes?.length && x.outcomes.every((o) => subsections.includes(o)), `${x.id}: outcomes lists the chapter subsection(s) it tests`);
      for (const q of [x.task.prompt, ...(x.task.questions || [])].filter(Boolean)) a.ok(!lessonText.has(q.trim()), `${x.id}: "${q.slice(0, 50)}…" is a lesson's own question; ask a new case`);
      if (x.task.type === "choice") for (const o of x.task.options.filter((o) => !o.right))
        a.ok(x.lessons?.some((l) => o.reply.includes(LESSONS[l]?.title)), `${x.id}: a wrong reply gives the answer and names the lesson that teaches it ("This is in ${LESSONS[x.lessons?.[0]]?.title}.")`);
    }
    const ref = paperRefs(steps.find((x) => x.id === "exam")?.task.title || "")[0];
    if (ref) for (const n of own) for (const x of data[n]?.steps || []) {
      const t = x.task, txt = [x.say, t.prompt, t.note, t.title, ...(t.questions || [])].filter(Boolean).join(" ");
      a.ok(!paperRefs(txt).some((r) => r.q === ref.q && (!r.part || !ref.part || r.part === ref.part)), `the exam, ${ref.q}${ref.part ? `(${ref.part})` : ""}, is already used in ${n} ${x.id}`);
    }
    for (const o of subsections) a.ok(tested.has(o), `${o} is never tested`);
    for (const l of own) a.ok(asked.filter((x) => x.lessons?.includes(l)).length >= 2, `${l} is tested at least twice`);
    a.ok(steps.filter((x) => x.task.type === "questions").length <= 2, "at most two Sonnet-marked boxes: the exam and one other");
    if (own.length > 1) {
      const order = asked.map((x) => x.lessons[0]), switches = order.filter((l, i) => i && l !== order[i - 1]).length;
      a.ok(switches >= own.length * 2, `the questions are mixed, not in lesson order (${switches} switches between lessons)`);
    }
    done();
  });

  test(`${id}: stage text: short taps, list lines only (LESSONS.md §7)`, () => {
    const [a, done] = soft();
    for (const x of steps) {
      const beats = beatsOf(x);
      a.ok(beats.length <= LIMITS.beatsPerStep, `${x.id}: ${beats.length} taps (at most ${LIMITS.beatsPerStep}); split the step`);
      for (const [i, b] of beats.entries()) {
        a.ok(words(b) <= LIMITS.beatWords, `${x.id} tap ${i + 1}: ${words(b)} words (at most ${LIMITS.beatWords}); a blank line starts a new tap`);
        const lines = b.split("\n");
        a.ok(lines.slice(1).every((l) => /^(\d+\.|-)\s/.test(l)), `${x.id} tap ${i + 1}: a single line break is only for list lines ("1. " or "- "); use a blank line for a new tap`);
      }
    }
    done();
  });

  test(`${id}: choice steps (LESSONS.md §9)`, () => {
    const [a, done] = soft();
    const firstRight = [];
    for (const x of steps.filter((s) => s.task.type === "choice")) {
      const t = x.task, right = t.options.filter((o) => o.right).length;
      a.equal(t.options.length, LIMITS.options, `${x.id}: ${LIMITS.options} options`);
      a.ok(right <= 1, `${x.id}: one right option, or none for a prediction`);
      for (const o of t.options) {
        a.ok(o.text?.trim() && o.reply?.trim(), `${x.id}: every option has text and a hand-written reply`);
        a.ok(words(o.reply) <= LIMITS.replyWords, `${x.id}: a reply of ${words(o.reply)} words (at most ${LIMITS.replyWords})`);
      }
      if (!x.unscored && right) {
        // A redo shows "One you missed earlier. Second go:" instead of say, so the question must be in prompt.
        a.ok(t.prompt?.trim(), `${x.id}: a scored choice has its question in task.prompt (a redo replaces say)`);
        firstRight.push(t.options.findIndex((o) => o.right));
      }
    }
    if (firstRight.length >= 4) {
      for (let p = 0; p < LIMITS.options; p++) {
        const n = firstRight.filter((i) => i === p).length;
        a.ok(n * 2 <= firstRight.length, `the right answer is option ${p + 1} in ${n} of ${firstRight.length} scored choices; move some (no more than half in one place)`);
      }
    }
    done();
  });

  test(`${id}: typed and marked steps, and Bear's notes (LESSONS.md §10, §11)`, () => {
    const [a, done] = soft();
    for (const x of steps) {
      const t = x.task;
      if (t.type === "type") a.ok(t.prompt?.trim() && t.note?.trim(), `${x.id}: a typed step has a prompt and a note`);
      if (t.type === "questions") {
        a.ok(t.title?.trim() && t.note?.trim(), `${x.id}: a marked box has a title and a note`);
        a.ok(t.questions.length >= 1 && t.questions.length <= LIMITS.questionsPerBox && t.questions.every((q) => typeof q === "string"), `${x.id}: 1 to ${LIMITS.questionsPerBox} questions, plain strings (more and Bear's history drops the box)`);
        for (const q of t.questions) {
          const m = Number((q.match(/\((\d+) marks?\)/) || [])[1]);
          if (Number.isFinite(m)) a.ok(m <= LIMITS.marksPerQuestion, `${x.id}: "${q.slice(0, 40)}…" is worth ${m} marks, more than fits in one ${LIMITS.answerChars}-character answer box; split it by part`);
        }
      }
      if (t.note) {
        const sent = NOTE_SENT(lesson.title, x).length;
        a.ok(sent <= LIMITS.noteChars, `${x.id}: the note is ${sent} characters as sent (with its wrapper${t.type === "questions" ? " and marking line" : ""}); Bear gets only the first ${LIMITS.noteChars}`);
      }
    }
    done();
  });

  test(`${id}: pictures and diagrams (LESSONS.md §13)`, () => {
    const [a, done] = soft();
    for (const x of steps) {
      if (x.visual) {
        a.match(x.visual.id, /^[A-Za-z0-9-]{1,40}$/, `${x.id}: visual id (the player drops others)`);
        const frame = x.visual.frame ?? 1;
        a.ok(Number.isInteger(frame), `${x.id}: frame is a whole number`);
        const v = visuals[x.visual.id]?.[frame];
        a.ok(v, `${x.id}: visual ${x.visual.id} frame ${frame} exists`);
        a.ok(v.desc?.trim().length >= 20, `${x.id}: ${x.visual.id} has an aria-label telling Bear what it shows`);
        a.match(v.html, new RegExp(`viewBox="0 0 ${LIMITS.viewBoxWidth} \\d+"`), `${x.visual.id}: ${LIMITS.viewBoxWidth} wide`);
        a.doesNotMatch(v.html, /<marker\b/, `${x.visual.id}: no <marker> (ids clash between pictures)`);
        a.doesNotMatch(v.html, /\b(fill|stroke)="#|style="[^"]*\b(fill|stroke|color):/, `${x.visual.id}: colours come from the shared classes in bear-chat.css, not inline`);
      }
      if (x.img) {
        a.ok(x.img.src.startsWith("./lessons/img/"), `${x.id}: pictures live in lessons/img/ (the player drops others)`);
        a.ok(fs.existsSync(path.join(ROOT, x.img.src)), `${x.img.src} exists`);
        a.ok(x.img.alt?.trim().length >= 20, `${x.id}: the picture's alt says what it shows (Bear is told only that)`);
      }
    }
    done();
  });

  test(`${id}: the exam's own question isn't worked earlier (LESSONS.md §5, §12)`, () => {
    const [a, done] = soft();
    const exam = steps.find((x) => x.id === "exam");
    if (!exam) return;
    const ref = paperRefs(exam.task.title)[0];
    assert.ok(ref, `the exam box title names its paper, like "2021 Higher Level, Q17(d): 12 marks"`);
    const same = (r) => r.q === ref.q && (!r.part || !ref.part || r.part === ref.part);
    for (const x of steps) {
      if (x === exam) continue;
      const t = x.task, txt = [x.say, t.prompt, t.note, t.title, ...(t.questions || []), x.img?.caption].filter(Boolean).join(" ");
      a.ok(!paperRefs(txt).some(same), `${x.id} uses ${ref.q}${ref.part ? `(${ref.part})` : ""}, the exam's own part; the worked example is a different case`);
      if (exam.img && x.img) a.notEqual(x.img.src, exam.img.src, `${x.id} shows the exam's picture before the exam`);
    }
    done();
  });

  test(`${id}: Bear's voice in the fixed text (LESSONS.md §7)`, () => {
    const [a, done] = soft();
    for (const [where, s] of texts(lesson)) {
      a.doesNotMatch(s, /—/, `${where}: no em dashes`);
      const m = s.match(BANNED);
      a.equal(m, null, `${where}: "${m?.[0]}" is on BEAR.md's banned list`);
    }
    done();
  });
}

test("every lesson question is asked directly (LESSONS.md §7, Ask directly)", () => {
  // What a script can see of the rule. The cover test and the model test are still a reader's job.
  const INDIRECT = /\b(how could|why might|what do you think|why do you think|can you|back to the start|as before|the one above|which mark, and why)\b|\bdecides?\b|,? and why\?$/i;
  // A maths answer's length is its form, said as an instruction: "Give a whole number", "Give the five numbers",
  // "correct to 2 decimal places", "Write the equation". (Not any mention of a number: "Find the number of…" doesn't say it.)
  const LENGTH = /\b(lines?|sentences?|words?)\b|\(\d+ marks?\)|\bFinish\b|\bStart it\b|\bGive (a|an|the|your|each|both|one)\b[^.?!]*\b(whole numbers?|fractions?|decimals?|numbers?|values?|list|group|totals?|answers?|equations?)\b|\bcorrect to \d+ decimal places?\b|\bWrite (the|an|one) equation\b/i;
  const [a, done] = soft();
  for (const [id, L] of Object.entries(data)) {
    for (const x of L?.steps || []) {
      if (x.id === "exam") continue; // a real paper's printed wording
      const t = x.task, qs = [];
      if (t.prompt) qs.push([`${x.id} prompt`, t.prompt, t.type === "type"]);
      (t.questions || []).forEach((q, i) => qs.push([`${x.id} question ${i + 1}`, q, true]));
      if (t.type === "choice" && !t.prompt) { const m = x.say.match(/(^|[.!:]\s+)([^.!:]*\?)\s*$/); if (m) qs.push([`${x.id} question in say`, m[2], false]); }
      for (const [where, q, written] of qs) {
        const last = q.trim().split("\n")[0].trim();
        const m = last.match(INDIRECT);
        a.equal(m, null, `${id} ${where}: "${m?.[0]}" is indirect; ask it directly`);
        a.doesNotMatch(q.trim(), /(…|\.\.\.)$/, `${id} ${where}: a bare half-sentence; put a sentence to finish in quotes after "Finish this:"`);
        if (written) a.match(q, LENGTH, `${id} ${where}: say how long the answer is ("in one line", "two sentences")`);
      }
    }
  }
  done();
});

test("the voice script splits stage text the way the player does (LESSONS.md §16)", () => {
  // A line with no clip only goes silent, so drift here would show up as a quiet lesson, not an error.
  const player = read("bear-chat.js"), voice = read("scripts/lesson-audio-texts.mjs");
  for (const piece of ["split(/\\n{2,}/)", "/(^|[.!:]\\s+)([^.!:]*\\?)\\s*$/", "0x811c9dc5", "0x01000193"]) {
    assert.ok(player.includes(piece) && voice.includes(piece), `both bear-chat.js and scripts/lesson-audio-texts.mjs contain ${piece}`);
  }
  assert.ok(player.includes('[Their answers to your question boxes "${box.title}": mark each one.]'), "the marking line in bear-chat.js sendAnswers changed; update NOTE_SENT");
  assert.ok(player.includes("The app moves the lesson on, not you: don't start guided study or set other work.]") && player.includes("note.slice(0, 1200)"),
    "the note wrapper and its 1,200-character cut in bear-chat.js still match NOTE_WRAP and LIMITS.noteChars here");
  assert.ok(player.includes(`maxlength="${LIMITS.answerChars}"`) && player.includes(`e.questions.length <= ${LIMITS.questionsPerBox}`), "the box limits in bear-chat.js still match LIMITS here");
});

// The refresher's reader of Bear's marking (bear-chat.js missedOf): which questions to teach.
test("refresher: which questions were missed, from Bear's tag, his numbered lines, or one question's score", () => {
  const src = fs.readFileSync(path.join(__dirname, "..", "bear-chat.js"), "utf8");
  const body = src.match(/\n  function missedOf\(tag, reply, n, score\) \{[\s\S]*?\n  \}\n/);
  assert.ok(body, "bear-chat.js still has missedOf");
  const missedOf = new Function(`${body[0]}; return missedOf;`)();
  assert.deepEqual(missedOf(" 2, 4", "", 5, null), [1, 3]);
  assert.deepEqual(missedOf("none", "", 5, null), []);
  assert.deepEqual(missedOf(" 2, 2", "", 5, null), [1], "repeats dropped");
  assert.equal(missedOf(" 2, 9", "", 5, null), null, "a box past the last: the tag isn't trusted");
  const lines = "3/5\n\n1. Right. Numerical continuous.\n2. Wrong. 25 ÷ 5 is 5.\n**3.** Right.\n4. Partly: the value, not how often.\n5. Right.\n\nTotal: 3/5";
  assert.deepEqual(missedOf(null, lines, 5, { got: 3, of: 5 }), [1, 3]);
  assert.deepEqual(missedOf(null, "1. Right.\n2. Right.", 3, null), [2], "a question with no line is taught");
  assert.deepEqual(missedOf(null, "Well done, all of it.", 1, { got: 10, of: 10 }), []);
  assert.deepEqual(missedOf(null, "Three of four items.", 1, { got: 7, of: 10 }), [0]);
  assert.deepEqual(missedOf(null, "1. Right.\n2. Wrong.", 1, { got: 7, of: 10 }), [0], "one question: numbered lines are mark points");
  assert.deepEqual(missedOf(null, "1. Right.\n2. Wrong.", 1, null), [0]);
  assert.deepEqual(missedOf(null, "1. Right.\n2. Right.", 1, null), []);
  assert.deepEqual(missedOf(" 4", "(iii) 3/3. Right wording.\n\n(iv) 0/9. The process is osmosis.", 2, { got: 3, of: 12 }), [1], "part label (iv) sent as 4: read the labelled lines");
  assert.deepEqual(missedOf(null, "(c) Ribosome: 3/3.\n(d) 0/3. tRNA.\n(e) Codons: 3/3.\n(f) 0/3.\n(g) 2/2.", 5, { got: 8, of: 14 }), [1, 3]);
  assert.deepEqual(missedOf(null, "(a) Right.\n(b) Not yet: wrong level.", 2, null), [1]);
  assert.equal(missedOf(null, "(a) 3/3.", 2, null), null, "a part with no line: can't tell");
  assert.deepEqual(missedOf(" 1, 3, 4", "(c) Ribosome: 3/3.\n(d) mRNA earns nothing. B is the tRNA, the molecule that carries the amino acid and has the anticodon. 0/3.\n(e) Codons: 3/3.\n(f) You copied the mRNA. The gene is the DNA that the mRNA was made from, so pair each base: C to G, U to A, A to T. CUA GUA ACA becomes GAT CAT TGT. No part marks, so 0/3.\n(g) It folds into its shape: 2/2.\n\nTotal: 8/14.", 5, { got: 8, of: 14 }), [1, 3], "his lines beat a miscounted tag");
  assert.deepEqual(missedOf(" 1", "Question 1 is partly right. Question 2 is right.", 2, null), [0], "prose only: the tag");
  assert.equal(missedOf(null, "Some right, some not.", 5, { got: 3, of: 5 }), null, "can't tell: the player teaches the whole round");
});
