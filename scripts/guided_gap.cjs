// Guided before solo (LEARNING.md article 13): for each subsection, which kinds of question (calculation,
// diagram, experiment, long-answer, short-answer) do its past-paper parts ask that none of its practice
// questions models? Exam kinds come from the bank's scan tags; practice kinds are guessed from wording.
//
//   node scripts/guided_gap.cjs <subject...>            # one summary line per subject
//   node scripts/guided_gap.cjs --gaps <subject>        # "<loId> <kind> <exam parts>" per missing kind
//   node scripts/guided_gap.cjs --self-test
const fs = require("fs"), vm = require("vm"), path = require("path"), assert = require("assert");
const repo = path.resolve(__dirname, "..");
const args = process.argv.slice(2), listGaps = args.includes("--gaps");
const subjects = args.filter(a => !a.startsWith("--"));

// shortcut: a practice question's kind is guessed from its wording, so it over-reports gaps a little; tag
// practice questions with their kind when they're written if this ever drives more than a top-up.
function kindOf(q) {
  const t = (q.prompt || "").toLowerCase(), m = q.marks || 0;
  const k = new Set();
  if (/\bcalculat|\bwork out\b|\bfind the (value|mass|speed|number)|\bdetermine the value|\bhow (much|many)\b.*\d/.test(t)) k.add("calculation");
  if (/\bdraw|\bsketch|\blabel|\bdiagram|\bgraph\b/.test(t)) k.add("diagram");
  if (/\bexperiment|\binvestigat|\bdescribe how (you|to)\b.*(test|measure|show)/.test(t)) k.add("experiment");
  if (m >= 15 || /\bdiscuss|\bevaluate|\bto what extent|\bassess\b|\bessay/.test(t)) k.add("long-answer");
  if (!k.size || /\bstate|\bname|\bdefine|\bgive (one|two|three)|\blist/.test(t)) k.add("short-answer");
  return k;
}

if (args.includes("--self-test")) {
  assert.deepEqual([...kindOf({ prompt: "Calculate the speed of the car.", marks: 6 })], ["calculation"]);
  assert.ok(kindOf({ prompt: "Draw a labelled diagram of the heart.", marks: 9 }).has("diagram"));
  assert.ok(kindOf({ prompt: "Discuss the causes of inflation.", marks: 20 }).has("long-answer"));
  assert.deepEqual([...kindOf({ prompt: "Name two enzymes.", marks: 4 })], ["short-answer"]);
  console.log("guided_gap self-test: OK");
  process.exit(0);
}

for (const s of subjects) {
  const ctx = { window: {}, console: { log() {}, warn() {}, error() {} } };
  ctx.window = ctx; vm.createContext(ctx);
  const load = f => { const p = path.join(repo, f); if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8").replace(/^(const|let) /gm, "var "), ctx, { filename: f }); };
  ["data.js", `${s}-notes.js`, `${s}-test-questions.js`, `${s}-exam-questions.js`].forEach(load);

  const practice = {}; // loId -> Set(kind)
  const add = (lo, q) => { (practice[lo] ||= new Set()); kindOf(q).forEach(k => practice[lo].add(k)); };
  for (const c of ctx.COURSE_DATA.chapters.filter(c => (c.subject || "business") === s))
    for (const o of c.learningOutcomes || []) for (const q of o.questions || []) add(o.id, q);

  const refsFile = path.join(repo, "content/crunch", `${s}-exam-refs.json`);
  const refs = fs.existsSync(refsFile) ? JSON.parse(fs.readFileSync(refsFile, "utf8")) : {}; // Home Ec keeps its tags here
  const exam = {}; // loId -> {kind: parts}
  for (const q of (ctx.EXAM_QUESTIONS_DB || []).filter(q => q.subject === s))
    for (const p of q.parts || []) {
      if (p.offSpec) continue;
      const los = (p.notesRefs && p.notesRefs.length) ? p.notesRefs : ((refs[q.id] || {})[p.label || ""] || []);
      for (const lo of los) for (const k of p.type || []) {
        (exam[lo] ||= {}); exam[lo][k] = (exam[lo][k] || 0) + 1;
      }
    }

  const gaps = {}; let subs = 0, subsWithGap = 0, missing = 0;
  for (const [lo, kinds] of Object.entries(exam)) {
    subs++;
    const miss = Object.keys(kinds).filter(k => !(practice[lo] || new Set()).has(k));
    if (miss.length) { subsWithGap++; missing += miss.length; miss.forEach(k => gaps[k] = (gaps[k] || 0) + 1); }
  }
  if (listGaps) for (const [lo, kinds] of Object.entries(exam))
    for (const k of Object.keys(kinds)) if (!(practice[lo] || new Set()).has(k)) console.log(lo, k, kinds[k]);
  if (!Object.keys(exam).length) console.error(`${s}: no exam parts tagged to subsections with a type; tag the bank first`);
  const noPractice = Object.keys(exam).filter(lo => !practice[lo]).length;
  if (!listGaps) console.log(JSON.stringify({ subject: s, subsectionsInBank: subs, withGap: subsWithGap, noPracticeAtAll: noPractice, questionsToWrite: missing, byKind: gaps }));
}
