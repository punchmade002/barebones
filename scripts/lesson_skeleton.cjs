// Writes the step skeleton of a lesson file (COST_PLAYBOOK.md §1, stage 7): every step's id, title, part, task type and
// flags from the agreed outline, with every string left empty, in the shape of the subject's last built lesson. The
// lesson writer fills the strings; it adds, removes and renames no step.
//   node scripts/lesson_skeleton.cjs <lesson-id> [--file outline.md] [--template <lesson-id>] [--stdout] [--write] | --self-test
// Writes drafts/lessons/<subject>/_build/<id>/skeleton.js. --write instead writes lessons/<id>.js, and refuses if that file exists.
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const L = require("./lib_lesson_outline.cjs");
const { stepBlocks } = require("./lesson_bundle.cjs");

const q = (s) => JSON.stringify(s);
// Frame steps' fixed titles and button labels (LESSONS.md §5, §12), overridden by the template lesson's own where it has them.
const FIXED = { intro: { label: "Go" }, half: { title: "Halfway", label: "Start the second half" }, before: { title: "Habits for the paper", label: "I'm ready" }, exam: { title: "A real exam question" } };

// What the template lesson does for a frame step: its title and next-button label, read from its source text.
function templateFrame(id) {
  const t = L.templateFor(id, id.split("-")[0], null);
  const out = { template: t, frame: {}, headerComment: null, partNames: null };
  if (!t || !L.exists(`lessons/${t.id}.js`)) return out;
  const src = L.read(`lessons/${t.id}.js`);
  for (const b of stepBlocks(src)) {
    const title = /\btitle: ("(?:[^"\\]|\\.)*")/.exec(b.text), label = /\blabel: ("(?:[^"\\]|\\.)*")/.exec(b.text);
    out.frame[b.id] = { title: title && JSON.parse(title[1]), label: label && JSON.parse(label[1]) };
  }
  const pn = /parts: (\{[^}]*\})/.exec(src);
  if (pn) { try { out.partNames = vm.runInNewContext("(" + pn[1] + ")"); } catch (e) { /* ignore */ } }
  return out;
}

function skeleton(id, md, opts = {}) {
  const info = opts.info || L.resolveLesson(id), o = L.parseOutline(md), steps = o.steps;
  if (!steps.length) L.fail(`no steps found under "## The steps" in the outline for ${id}`);
  const ids = steps.map((s) => s.id);
  if (new Set(ids).size !== ids.length) L.fail(`the outline has a step id used twice: ${ids.filter((x, i) => ids.indexOf(x) !== i).join(", ")}`);
  const halfAt = ids.indexOf("half");
  if (halfAt < 0) L.fail("the outline has no `half` step: a lesson has two parts, split by it");
  const tf = opts.template === undefined ? templateFrame(id) : opts.template;
  const partName = (n) => o.parts[n] || tf.partNames?.[n] || "";
  const title = info.reg?.title || info.lesson?.title || id;
  // the exam picture, if the outline names one: a `file.webp` in the exam step's header or in "The exam" section
  const examStep = steps.find((s) => s.id === "exam");
  const examSec = L.sectionByHeading(md, /^The exam\b/i) || "";
  const img = examStep && /`([\w.-]+\.webp)`/.exec(examStep.header + "\n" + examSec);
  let rightPos = 0;
  const lines = [];
  let part = 1, lastGroup = null;
  steps.forEach((s, i) => {
    part = i <= halfAt ? 1 : 2;
    const group = `Part ${part}`;
    if (group !== lastGroup) { lines.push(`    // ── ${group}: ${partName(part)} ──`); lastGroup = group; }
    const fr = { ...(FIXED[s.id] || {}), ...Object.fromEntries(Object.entries(tf.frame[s.id] || {}).filter(([k, v]) => v && (k !== "title" || /^(half|before|exam)$/.test(s.id)))) };
    const check = /^check-(\d+)$/.exec(s.id);
    let t = s.title || fr.title || (s.id === "intro" ? title.replace(/^[^:]*:\s*/, "") : "");
    if (check) t = `Quick check ${check[1]} of ${steps.filter((x) => /^check-/.test(x.id)).length}`;
    if (/^round-(\d+)$/.test(s.id) && !s.title) t = `Marked round ${s.id.split("-")[1]}`;
    const f = [`id: ${q(s.id)}`, `title: ${q(t)}`];
    if (s.unscored) f.push("unscored: true");
    if (s.milestone) f.push('milestone: "half"');
    if (s.redo) f.push("redo: true");
    f.push(`part: ${part}`, 'say: ""');
    if (s.id === "exam" && img) f.push("img: IMG");
    if (s.visuals.length) f.push(`visual: { id: ${q(s.visuals[0].id)}${s.visuals[0].frame ? `, frame: ${s.visuals[0].frame}` : ""} }`);
    let task, multi = false;
    const type = s.taskType || "type";
    const todo = s.taskType ? "" : " // TODO: the outline does not say this step's task type; set it";
    if (type === "next") {
      task = `task: { type: "next", label: ${q(fr.label || "Continue")} }`;
    } else if (type === "choice") {
      const k = rightPos++ % 3;
      multi = true;
      task = `task: { type: "choice", prompt: "", options: [\n` +
        [0, 1, 2].map((n) => `        { text: ""${n === k ? ", right: true" : ""}, reply: "" },`).join("\n") + `\n      ] }`;
    } else if (type === "questions") {
      // The question count: "N questions" in the outline, else its Teaches line's count, else 1 for the exam and 5 for a round.
      const stated = Number((/(\d+) questions/.exec(s.header + " " + s.block) || [])[1]) || 0;
      const n = Math.min(L.LIMITS.questionsPerBox, stated || (s.teaches && s.teaches.length) || (s.id === "exam" ? 1 : 5));
      multi = true;
      const bt = s.id === "exam" ? "" : `Round ${(/^round-(\d+)$/.exec(s.id) || [])[1] || ""}`.trim();
      // teaches (LESSONS.md §23): one list of step ids per question, from the outline's "- Teaches:" line when it has
      // one for every question, otherwise an empty list per question for the writer to fill.
      const tl = s.teaches && s.teaches.length === n ? s.teaches : Array(n).fill([]);
      task = `task: { type: "questions", teaches: [${tl.map((l) => `[${l.map(q).join(", ")}]`).join(", ")}], title: ${q(bt)}, questions: [${Array(n).fill('""').join(", ")}],\n        note: "" }`;
    } else {
      multi = true;
      task = `task: { type: "type", prompt: "",\n        note: "" }`;
    }
    if (multi) lines.push(`    { ${f.join(", ")},\n      ${task} },${todo}`); else lines.push(`    { ${f.join(", ")}, ${task} },${todo}`);
  });
  const partsObj = `{ 1: ${q(partName(1))}, 2: ${q(partName(2))} }`;
  const head = [
    `// Lesson file skeleton for ${id}, from drafts/lessons/${info.subject}/${id}-outline.md (scripts/lesson_skeleton.cjs). Every step the outline lists is here, with its id,`,
    `// title, part, task type and flags; fill every "" (say, prompt, options' text and reply, questions, note), keep every id, add and remove no step.`,
    `// Each questions step's teaches (LESSONS.md §23): one list per question of the teaching steps its model answer needs (1-3, at most 4, in lesson order; never intro,`,
    `// check-N, A0, half, before, close, round-N, exam or an unscored step). Fill every empty [] from the outline's "Teaches:" line;`,
    `// where the outline has none, work them out from the steps' text under LESSONS.md §23.`,
    `// Template: ${tf.template ? `lessons/${tf.template.id}.js${tf.template.crossSubject ? " (another subject's)" : ""}` : "none"}. Registry entry for lessons/index.js (LESSONS.md §16), not written by this script:`,
    `//   ${q(id)}: { subject: ${q(info.subject)}, title: ${q(title)}, chapter: ${q(info.chapter || "")}, minutes: <guess>, files: ["./lessons/${id}-visuals.js?v=1", "./lessons/${id}.js?v=1"], audio: "./lessons/audio/${id}/manifest.js?v=1" },`,
    `// Choice steps: exactly 3 options, one right: true (it sits in a different position in turn; keep no more than half in one place, §9).`,
  ];
  const body = [
    "(function () {", '  "use strict";', "",
    ...(img ? [`  const IMG = { src: "./lessons/img/${img[1]}", alt: "", caption: "" };`, ""] : []),
    "  const steps = [", ...lines, "  ];", "",
    "  window.BEAR_LESSONS = Object.assign(window.BEAR_LESSONS || {}, {",
    `    ${q(id)}: { subject: ${q(info.subject)}, title: ${q(title)}, parts: ${partsObj}, steps },`,
    "  });", "})();", "",
  ];
  return { text: head.join("\n") + "\n" + body.join("\n"), steps };
}

function run(argv) {
  const opts = { file: null, template: null, stdout: false, write: false }, pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--file") opts.file = argv[++i]; else if (a === "--stdout") opts.stdout = true; else if (a === "--write") opts.write = true;
    else if (a === "--template") opts.template = argv[++i]; else if (a.startsWith("--")) L.fail(`unknown flag ${a}`); else pos.push(a);
  }
  const id = pos[0];
  if (!id) L.fail("usage: node scripts/lesson_skeleton.cjs <lesson-id> [--file outline.md] [--stdout] [--write]");
  const info = L.resolveLesson(id), file = opts.file || `drafts/lessons/${info.subject}/${id}-outline.md`;
  if (!L.exists(file)) L.fail(`${file} does not exist: the skeleton is made from the agreed outline`);
  const r = skeleton(id, L.read(file), { info });
  if (opts.stdout) { process.stdout.write(r.text); return; }
  const out = opts.write ? `lessons/${id}.js` : `drafts/lessons/${info.subject}/_build/${id}/skeleton.js`;
  if (opts.write && L.exists(out)) L.fail(`${out} already exists; --write never overwrites a lesson file`);
  fs.mkdirSync(path.dirname(L.abs(out)), { recursive: true });
  fs.writeFileSync(L.abs(out), r.text);
  console.log(`${out}: ${r.steps.length} steps (${r.steps.map((s) => s.id).join(" ")}), ${L.kb(r.text)} KB`);
}

// Loads the skeleton the way the tests do and returns the steps.
const load = (text, id) => { const window = {}; vm.runInContext(text, vm.createContext({ window })); return window.BEAR_LESSONS[id]; };

function selfTest() {
  const md = [
    "# t", "## The steps", "### Part 1: First part", "",
    "**`intro`** (0.5 min, teaching, next)", "- **`check-1`** (x)", "- **`check-2`** (y)",
    "**`A0` Hook** (1 min, teaching, unscored typed, `t-V1` f1)", "**`A1` Pick** (0.5 min, teaching, choice, `t-V2`)", "**`A2` Pick two** (0.5 min, teaching, choice)",
    "**`round-1` Marked round 1** (2 min, practice, Sonnet; 4 questions)", "- Teaches: 1: A1; 2: A1, A2; 3: `A2`; 4: A1", "**`half`** (0.5 min, `milestone: \"half\"`)",
    "### Part 2: Second part", "**`before` Habits** (0.5 min, teaching, `redo: true`, next)", "**`exam` A real exam question** (5 min, exam, img `t-2025.webp`)", "- Teaches: 1: A1; 2: A1, A2", "**`close` Back** (1 min, unscored typed)", "## Visuals", "",
  ].join("\n");
  const tmpl = { template: null, frame: {}, partNames: null };
  const r = skeleton("maths-selftest-1", md, { info: { subject: "maths", chapter: "maths99", reg: null, lesson: { title: "Self test" } }, template: tmpl });
  const lesson = load(r.text, "maths-selftest-1");
  assert.deepStrictEqual([...lesson.steps.map((s) => s.id)], L.parseOutline(md).steps.map((s) => s.id), "ids match the outline's, in order");
  const by = Object.fromEntries(lesson.steps.map((s) => [s.id, s]));
  assert.strictEqual(by.intro.task.label, "Go");
  assert.ok(!("short" in by.intro.task) && lesson.steps.every((s) => !("optional" in s)), "no short button, no optional flag (LESSONS.md §23)");
  assert.ok(by["check-1"].unscored && by["check-1"].task.type === "choice" && by["check-1"].task.options.length === 3);
  assert.ok(by.A0.unscored && by.A0.task.type === "type" && by.A0.visual.id === "t-V1" && by.A0.visual.frame === 1);
  assert.ok(by.half.milestone === "half" && by.before.redo);
  assert.deepStrictEqual(JSON.parse(JSON.stringify(by["round-1"].task.teaches)), [["A1"], ["A1", "A2"], ["A2"], ["A1"]], "teaches copied from the outline's Teaches line");
  assert.deepStrictEqual(JSON.parse(JSON.stringify(by.exam.task.teaches)), [["A1"], ["A1", "A2"]]);
  const bare = load(skeleton("maths-selftest-1", md.replace(/\n- Teaches:[^\n]*/g, ""), { info: { subject: "maths", chapter: "maths99", reg: null, lesson: { title: "Self test" } }, template: tmpl }).text, "maths-selftest-1");
  const bx = Object.fromEntries(bare.steps.map((s) => [s.id, s]));
  assert.deepStrictEqual(JSON.parse(JSON.stringify([bx["round-1"].task.teaches, bx.exam.task.teaches])), [[[], [], [], []], [[]]], "no Teaches line: an empty list per question");
  assert.deepStrictEqual([...lesson.steps.map((s) => s.part)], [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2], "the half step ends part 1");
  assert.strictEqual(by["round-1"].task.questions.length, 4);
  assert.strictEqual(by.exam.task.questions.length, 2, "a Teaches line sets the exam's question count");
  assert.strictEqual(by.exam.img.src, "./lessons/img/t-2025.webp");
  const pos = lesson.steps.filter((s) => s.task.type === "choice").map((s) => s.task.options.findIndex((o) => o.right));
  assert.ok(pos.every((p, i) => i === 0 || p !== pos[i - 1]), "the right option moves from step to step");
  assert.deepStrictEqual([...Object.values(lesson.parts)], ["First part", "Second part"]);
  console.log("self-test ok");
}

if (require.main === module) { if (process.argv.includes("--self-test")) selfTest(); else run(process.argv.slice(2)); }
module.exports = { skeleton };
