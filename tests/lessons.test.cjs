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
  questionsPerBox: 5, // bear-chat.js okExtra drops a box with more
  answerChars: 500, // bear-chat.js questionsHtml maxlength; a box's answer has to fit
  marksPerBox: 12, // what fits in 500 characters at the Biology rate of about 3 marks a sentence; LESSONS.md §11
  noteChars: 1200, // bear-chat.js cuts the wrapped note here
  viewBoxWidth: 320,
};
const NOTE_WRAP = (title, id, note) => `[Lesson: ${title}, step ${id}. ${note} The app moves the lesson on, not you: don't start guided study or set other work.]`;
// BEAR.md's banned words and openers (the ones that can't be a literal use in a lesson).
const BANNED = /\b(delve|tapestry|testament|realm|intricate|intricacies|interplay|pivotal|crucial|robust|meticulous(ly)?|vibrant|multifaceted|nuanced|showcase|underscore|emphasise|foster|garner|bolster|enhance|leverage|seamless(ly)?|groundbreaking|renowned|comprehensive|empower|elevate|harness|embark|great question|certainly!|absolutely!|let's dive in|i hope this helps|happy studying|you've got this|in conclusion|in summary|it's worth noting|it's important to (note|remember))\b/i;

// Loads the registry and every lesson and visuals file into one sandbox, as the page would.
function load() {
  const window = {};
  const ctx = vm.createContext({ window, location: { hostname: "test" }, sessionStorage: { getItem: () => null } });
  vm.runInContext(read("lessons/index.js"), ctx, { filename: "lessons/index.js" });
  const LESSONS = window.BarebonesLessons.LESSONS;
  for (const l of Object.values(LESSONS)) for (const f of l.files) {
    const file = f.replace(/^\.\//, "").replace(/\?.*$/, "");
    vm.runInContext(read(file), ctx, { filename: file });
  }
  return { LESSONS, data: window.BEAR_LESSONS || {}, visuals: window.BEAR_VISUALS || {} };
}
const { LESSONS, data, visuals } = load();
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

test("there is at least one lesson, and every lesson file is in the registry (LESSONS.md §16)", () => {
  assert.ok(ids.length > 0);
  const files = fs.readdirSync(path.join(ROOT, "lessons")).filter((f) => f.endsWith(".js") && f !== "index.js");
  const listed = new Set(Object.values(LESSONS).flatMap((l) => l.files.map((f) => f.replace(/^\.\/lessons\//, "").replace(/\?.*$/, ""))));
  for (const f of files) assert.ok(listed.has(f), `lessons/${f} isn't listed in lessons/index.js`);
});

for (const id of ids) {
  const reg = LESSONS[id], lesson = data[id];

  test(`${id}: registry entry (LESSONS.md §16)`, () => {
    assert.match(id, /^[a-z]+(-[a-z0-9]+)+$/, "id is <subject>-<skill>");
    assert.ok(lesson, `lessons/${id}.js must set window.BEAR_LESSONS["${id}"]`);
    assert.equal(lesson.subject, reg.subject);
    assert.equal(lesson.title, reg.title, "the registry title and the lesson title match");
    assert.ok(id.startsWith(`${reg.subject}-`), "the id starts with the subject");
    assert.ok(Number.isFinite(reg.minutes) && reg.minutes > 0, "minutes is a number (a guess, said so)");
    const chapterFiles = fs.readdirSync(path.join(ROOT, "content", reg.subject)).filter((f) => f.startsWith(`${reg.chapter}-`));
    assert.ok(chapterFiles.length > 0, `chapter ${reg.chapter} has notes in content/${reg.subject}/`);
    for (const f of reg.files) {
      assert.match(f, /^\.\/lessons\/[a-z0-9-]+\.js\?v=\d+$/, `${f}: ./lessons/<name>.js?v=N`);
      assert.ok(fs.existsSync(path.join(ROOT, f.replace(/\?.*$/, ""))), `${f} exists`);
    }
    const names = reg.files.map((f) => f.replace(/^\.\/lessons\//, "").replace(/\?.*$/, ""));
    assert.ok(names.includes(`${id}.js`), `the files list lessons/${id}.js (the voice script loads it by id)`);
    const vis = names.indexOf(`${id}-visuals.js`);
    if (vis >= 0) assert.ok(vis < names.indexOf(`${id}.js`), "the visuals file comes before the lesson");
  });

  if (!lesson) continue;
  const steps = lesson.steps;

  test(`${id}: step ids, parts and flags (LESSONS.md §8)`, () => {
    const seen = new Set();
    for (const x of steps) {
      assert.match(x.id, /^[A-Za-z0-9-]{1,40}$/, `step id ${x.id}`);
      assert.ok(!seen.has(x.id), `step id ${x.id} is used twice (times and missed taps are kept by id)`);
      seen.add(x.id);
      assert.ok(typeof x.title === "string" && x.title.trim(), `${x.id} has a title (the stage heading)`);
      assert.ok(typeof x.say === "string" && x.say.trim(), `${x.id} has say text`);
      assert.ok(["next", "choice", "type", "questions"].includes(x.task?.type), `${x.id}: task type`);
    }
    // Two parts: the end message reads them as first and second half (bear-chat.js lessonEnd).
    assert.equal(Object.keys(lesson.parts || {}).sort().join(), "1,2", "parts names part 1 and part 2"); // (arrays from the sandbox aren't deepEqual to ours)
    const partOf = steps.map((x) => x.part || 1);
    assert.ok(partOf.every((p) => p === 1 || p === 2), "every step is in part 1 or 2");
    assert.ok(partOf.every((p, i) => i === 0 || p >= partOf[i - 1]), "part 1's steps all come before part 2's");
    const half = steps.filter((x) => x.milestone === "half");
    assert.equal(half.length, 1, "one halfway milestone");
    assert.equal(steps[partOf.lastIndexOf(1)].id, half[0].id, "the halfway step ends part 1");
    for (const x of steps.filter((s) => /^check-\d+$/.test(s.id))) assert.equal(x.unscored, true, `${x.id}: the opening check is never marked`);
  });

  test(`${id}: the redo round and the exam ending (LESSONS.md §5, §12)`, () => {
    const scored = steps.map((x, i) => [x, i]).filter(([x]) => x.task.type === "choice" && !x.unscored && x.task.options.some((o) => o.right));
    const redo = steps.map((x, i) => [x, i]).filter(([x]) => x.redo);
    if (scored.length) {
      assert.equal(redo.length, 1, "one step carries redo: true (missed taps come back before it)");
      assert.ok(scored.every(([, i]) => i < redo[0][1]), "no scored choice after the redo step (it could never come back)");
    }
    if (reg.minutes >= 30) {
      const exam = steps.find((x) => x.id === "exam");
      assert.ok(exam, "a lesson of 30+ minutes ends on a real exam question, step id 'exam'");
      assert.equal(exam.task.type, "questions");
      const last = steps.map((x) => x.task.type).lastIndexOf("questions");
      assert.equal(steps[last].id, "exam", "the exam is the last marked step");
      if (redo.length) assert.ok(redo[0][1] < steps.indexOf(exam), "the redo round comes before the exam");
      const marks = exam.task.questions.map((q) => Number((q.match(/\((\d+) marks?\)/) || [])[1]));
      assert.ok(marks.every(Number.isFinite), "each exam question says its marks, like (3 marks)");
      const total = Number((exam.task.note.match(/out of (\d+)/) || [])[1]);
      assert.equal(marks.reduce((a, b) => a + b, 0), total, "the exam note's 'out of N' is the questions' marks added up");
      assert.match(exam.task.title, new RegExp(`\\b${total} marks\\b`), "the exam box title gives the total");
      assert.ok(exam.img, "the exam shows the paper's own picture");
    }
  });

  test(`${id}: stage text: short taps, list lines only (LESSONS.md §7)`, () => {
    for (const x of steps) {
      const beats = beatsOf(x);
      assert.ok(beats.length <= LIMITS.beatsPerStep, `${x.id}: ${beats.length} taps (at most ${LIMITS.beatsPerStep}); split the step`);
      for (const [i, b] of beats.entries()) {
        assert.ok(words(b) <= LIMITS.beatWords, `${x.id} tap ${i + 1}: ${words(b)} words (at most ${LIMITS.beatWords}); a blank line starts a new tap`);
        const lines = b.split("\n");
        assert.ok(lines.slice(1).every((l) => /^(\d+\.|-)\s/.test(l)), `${x.id} tap ${i + 1}: a single line break is only for list lines ("1. " or "- "); use a blank line for a new tap`);
      }
    }
  });

  test(`${id}: choice steps (LESSONS.md §9)`, () => {
    const firstRight = [];
    for (const x of steps.filter((s) => s.task.type === "choice")) {
      const t = x.task, right = t.options.filter((o) => o.right).length;
      assert.equal(t.options.length, LIMITS.options, `${x.id}: ${LIMITS.options} options`);
      assert.ok(right <= 1, `${x.id}: one right option, or none for a prediction`);
      for (const o of t.options) {
        assert.ok(o.text?.trim() && o.reply?.trim(), `${x.id}: every option has text and a hand-written reply`);
        assert.ok(words(o.reply) <= LIMITS.replyWords, `${x.id}: a reply of ${words(o.reply)} words (at most ${LIMITS.replyWords})`);
      }
      if (!x.unscored && right) {
        // A redo shows "One you missed earlier. Second go:" instead of say, so the question must be in prompt.
        assert.ok(t.prompt?.trim(), `${x.id}: a scored choice has its question in task.prompt (a redo replaces say)`);
        firstRight.push(t.options.findIndex((o) => o.right));
      }
    }
    if (firstRight.length >= 4) {
      for (let p = 0; p < LIMITS.options; p++) {
        const n = firstRight.filter((i) => i === p).length;
        assert.ok(n <= Math.ceil(firstRight.length / 2), `the right answer is option ${p + 1} in ${n} of ${firstRight.length} scored choices; move some (no more than half in one place)`);
      }
    }
  });

  test(`${id}: typed and marked steps, and Bear's notes (LESSONS.md §10, §11)`, () => {
    for (const x of steps) {
      const t = x.task;
      if (t.type === "type") assert.ok(t.prompt?.trim() && t.note?.trim(), `${x.id}: a typed step has a prompt and a note`);
      if (t.type === "questions") {
        assert.ok(t.title?.trim() && t.note?.trim(), `${x.id}: a marked box has a title and a note`);
        assert.ok(t.questions.length >= 1 && t.questions.length <= LIMITS.questionsPerBox, `${x.id}: 1 to ${LIMITS.questionsPerBox} questions (the player drops a box with more)`);
        for (const q of t.questions) {
          const m = Number((q.match(/\((\d+) marks?\)/) || [])[1]);
          if (Number.isFinite(m)) assert.ok(m <= LIMITS.marksPerBox, `${x.id}: "${q.slice(0, 40)}…" is worth ${m} marks, more than fits in a ${LIMITS.answerChars}-character box; split it by part`);
        }
      }
      if (t.note) {
        const wrapped = NOTE_WRAP(lesson.title, x.id, t.note).length;
        assert.ok(wrapped <= LIMITS.noteChars, `${x.id}: the note is ${wrapped} characters with its wrapper; Bear is sent only the first ${LIMITS.noteChars}`);
      }
    }
  });

  test(`${id}: pictures and diagrams (LESSONS.md §13)`, () => {
    for (const x of steps) {
      if (x.visual) {
        assert.match(x.visual.id, /^[A-Za-z0-9-]{1,40}$/, `${x.id}: visual id (the player drops others)`);
        const frame = x.visual.frame ?? 1;
        assert.ok(Number.isInteger(frame), `${x.id}: frame is a whole number`);
        const v = visuals[x.visual.id]?.[frame];
        assert.ok(v, `${x.id}: visual ${x.visual.id} frame ${frame} exists`);
        assert.ok(v.desc?.trim().length >= 20, `${x.id}: ${x.visual.id} has an aria-label telling Bear what it shows`);
        assert.match(v.html, new RegExp(`viewBox="0 0 ${LIMITS.viewBoxWidth} \\d+"`), `${x.visual.id}: ${LIMITS.viewBoxWidth} wide`);
        assert.doesNotMatch(v.html, /<marker\b/, `${x.visual.id}: no <marker> (ids clash between pictures)`);
        assert.doesNotMatch(v.html, /\b(fill|stroke)="#|style="[^"]*\b(fill|stroke|color):/, `${x.visual.id}: colours come from the shared classes in bear-chat.css, not inline`);
      }
      if (x.img) {
        assert.ok(x.img.src.startsWith("./lessons/img/"), `${x.id}: pictures live in lessons/img/ (the player drops others)`);
        assert.ok(fs.existsSync(path.join(ROOT, x.img.src)), `${x.img.src} exists`);
        assert.ok(x.img.alt?.trim().length >= 20, `${x.id}: the picture's alt says what it shows (Bear is told only that)`);
      }
    }
  });

  test(`${id}: Bear's voice in the fixed text (LESSONS.md §7)`, () => {
    for (const [where, s] of texts(lesson)) {
      assert.doesNotMatch(s, /—/, `${where}: no em dashes`);
      const m = s.match(BANNED);
      assert.equal(m, null, `${where}: "${m?.[0]}" is on BEAR.md's banned list`);
    }
  });
}

test("the voice script splits stage text the way the player does (LESSONS.md §16)", () => {
  // A line with no clip only goes silent, so drift here would show up as a quiet lesson, not an error.
  const player = read("bear-chat.js"), voice = read("scripts/lesson-audio-texts.mjs");
  for (const piece of ["split(/\\n{2,}/)", "/(^|[.!:]\\s+)([^.!:]*\\?)\\s*$/", "0x811c9dc5", "0x01000193"]) {
    assert.ok(player.includes(piece) && voice.includes(piece), `both bear-chat.js and scripts/lesson-audio-texts.mjs contain ${piece}`);
  }
  assert.ok(player.includes("The app moves the lesson on, not you: don't start guided study or set other work.]") && player.includes("note.slice(0, 1200)"),
    "the note wrapper and its 1,200-character cut in bear-chat.js still match NOTE_WRAP and LIMITS.noteChars here");
  assert.ok(player.includes(`maxlength="${LIMITS.answerChars}"`) && player.includes(`e.questions.length <= ${LIMITS.questionsPerBox}`), "the box limits in bear-chat.js still match LIMITS here");
});
