// Shared helpers for scripts/lesson_bundle.cjs, check_outline.cjs and lesson_skeleton.cjs: finding a lesson's subject,
// chapter and series entry, cutting markdown by heading, and reading an outline's step list. No dependencies.
// The outline format these read is written out in OUTLINE_FORMAT (lesson_bundle.cjs puts it in every outline bundle).
const fs = require("fs"), path = require("path"), vm = require("vm");

const ROOT = path.join(__dirname, "..");
const abs = (p) => path.join(ROOT, p);
const exists = (p) => fs.existsSync(abs(p));
const read = (p) => fs.readFileSync(abs(p), "utf8");
const readJSON = (p) => JSON.parse(read(p));
const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(1);
const fail = (msg) => { console.error(`error: ${msg}`); process.exit(1); };

// The numbers LESSONS.md gives (§7, §11); tests/lessons.test.cjs has the same ones. Change them there and here together.
const LIMITS = { beatWords: 60, beatsPerStep: 6, replyWords: 60, options: 3, questionsPerBox: 5, marksPerQuestion: 12, noteChars: 1200, outlineKB: 40, teachingShare: 0.5 };
// LESSONS.md §6's rates, minutes per step by task type, and per exam mark.
const RATE = { next: 0.5, choice: 0.5, type: 1, questions: 2, perMark: 0.5 };
const words = (s) => s.replace(/\*\*/g, "").trim().split(/\s+/).filter(Boolean).length;

// The step-id grammar of LESSONS.md §5: intro, check-N, a letter per teaching block (A0, A1, B4b), round-N, half, before, exam, close.
const STEP_ID = String.raw`intro|check-\d+|[A-Z]\d+b?|round-\d+|half|before|exam|close`;

// ---- the registry (lessons/index.js), read the way tests/lessons.test.cjs does ----
function registry() {
  const window = {}, ctx = vm.createContext({ window, location: { hostname: "test" }, sessionStorage: { getItem: () => null } });
  vm.runInContext(read("lessons/index.js"), ctx, { filename: "lessons/index.js" });
  return window.BarebonesLessons.LESSONS; // insertion order is registry order
}

// Everything known about a lesson id: subject, chapter, series entry (if the subject has a series.json), registry entry.
function resolveLesson(id) {
  const subject = id.split("-")[0], out = { id, subject, reg: null, series: null, chapter: null, lesson: null, seriesFile: null };
  try { out.reg = registry()[id] || null; } catch (e) { /* no registry: fine */ }
  const sf = `drafts/lessons/${subject}/series.json`;
  if (exists(sf)) {
    out.seriesFile = sf;
    const plan = readJSON(sf);
    for (const c of plan.chapters) for (const l of c.lessons) {
      if (`${subject}-${c.series.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${l.n}` === id) Object.assign(out, { series: c, lesson: l, chapter: c.chapter });
    }
  }
  if (!out.chapter && out.reg) out.chapter = out.reg.chapter;
  return out;
}

// The template: the last built lesson of the subject (registry order), not a chapter test, not this lesson. If the
// subject has none, the last built lesson of any subject, marked crossSubject.
function templateFor(id, subject, forced, ok = () => true) {
  const reg = registry(), ids = Object.keys(reg).filter((k) => k !== id && reg[k].kind !== "test" && ok(k));
  if (forced) { if (!reg[forced]) fail(`--template ${forced} is not in lessons/index.js`); return { id: forced, crossSubject: reg[forced].subject !== subject }; }
  const same = ids.filter((k) => reg[k].subject === subject);
  if (same.length) return { id: same[same.length - 1], crossSubject: false };
  return ids.length ? { id: ids[ids.length - 1], crossSubject: true } : null;
}

// ---- markdown by heading ----
const headingsOf = (md) => md.split("\n").map((t, i) => { const m = /^(#{1,6})\s+(.*?)\s*$/.exec(t); return m && { level: m[1].length, text: m[2], line: i }; }).filter(Boolean);
// The section whose heading matches re (first match), up to the next heading of the same or a higher level. Returns the text with its heading, or null.
function sectionByHeading(md, re) {
  const lines = md.split("\n"), hs = headingsOf(md), h = hs.find((x) => re.test(x.text));
  if (!h) return null;
  const next = hs.find((x) => x.line > h.line && x.level <= h.level);
  return lines.slice(h.line, next ? next.line : lines.length).join("\n").replace(/\s+$/, "");
}
// LESSONS.md section by number ("## 7. Writing for the stage"), optionally cut between two lines that match re.
function rule(md, num, from, to) {
  const t = sectionByHeading(md, new RegExp(`^${num}\\. `));
  if (!t) fail(`LESSONS.md has no section ${num}`);
  if (!from) return t;
  const lines = t.split("\n"), a = lines.findIndex((l) => from.test(l));
  if (a < 0) fail(`LESSONS.md §${num} has no line matching ${from}`);
  let b = to ? lines.findIndex((l, i) => i > a && to.test(l)) : -1;
  if (b < 0) b = lines.length;
  return `## ${num}. (part)\n` + lines.slice(a, b).join("\n").replace(/\s+$/, "");
}

// ---- reading an outline ----
// A step header is a line starting `**`id` Title** (N min, kind, task, ...)`, or `- **`check-N`** (...)`. The
// parenthesis may wrap over a few lines. A step's block runs to the next header or heading.
function parseOutline(md) {
  const lines = md.split("\n"), hs = headingsOf(md);
  const stepsH = hs.find((h) => h.level === 2 && /^The steps\b/i.test(h.text));
  const res = { headings: hs, steps: [], stepsStart: stepsH ? stepsH.line : -1, stepsEnd: -1, parts: {} };
  if (!stepsH) return res;
  const endH = hs.find((h) => h.line > stepsH.line && h.level <= 2);
  res.stepsEnd = endH ? endH.line : lines.length;
  const head = new RegExp("^(?:- )?\\*\\*`(" + STEP_ID + ")`([^*]*)\\*\\*\\s*(.*)$");
  const starts = [];
  for (let i = res.stepsStart + 1; i < res.stepsEnd; i++) { const m = head.exec(lines[i]); if (m) starts.push({ i, m }); }
  for (const h of hs) { const m = /^Part (\d):\s*(.*)$/.exec(h.text); if (m && h.line > res.stepsStart && h.line < res.stepsEnd) res.parts[m[1]] = m[2].replace(/`/g, "").replace(/^./, (c) => c.toUpperCase()); }
  starts.forEach(({ i, m }, k) => {
    // header text: the rest of the line, plus wrapped lines until the parenthesis closes
    let rest = m[3], j = i;
    const open = (s) => (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length;
    while (/^\(/.test(rest.trim()) && open(rest) > 0 && j < i + 6 && lines[j + 1] && !/^\s*$/.test(lines[j + 1])) rest += " " + lines[++j].trim();
    const stop = Math.min(res.stepsEnd, k + 1 < starts.length ? starts[k + 1].i : Infinity, ...hs.filter((h) => h.line > i).map((h) => h.line));
    const id = m[1], title = m[2].trim(), hdr = rest;
    const mins = /([\d.]+)\s*min/.exec(hdr), kind = /\b(teaching|practice|check|exam|feedback)\b/.exec(hdr);
    const s = {
      id, title, line: i + 1, header: `${id} ${title} ${hdr}`.trim(), block: lines.slice(j + 1, stop).join("\n"),
      minutes: mins ? Number(mins[1]) : null, minutesStated: !!mins, kind: kind ? kind[1] : null, hasParen: /^\(/.test(hdr.trim()),
      unscored: /\bunscored\b/.test(hdr) || /^check-/.test(id), redo: /redo: true/.test(hdr),
      milestone: /milestone/.test(hdr) || id === "half", teaches: teachesOf(lines.slice(j + 1, stop).join("\n")),
      visuals: [...hdr.matchAll(/`([a-z0-9]+-V\d+[a-z]?)`(?:\s*f(\d+))?/g)].map((v) => ({ id: v[1], frame: v[2] ? Number(v[2]) : null })),
    };
    s.taskType = taskTypeOf(s);
    if (!s.kind) s.kind = /^check-/.test(id) ? "check" : /^(half|close)$/.test(id) ? "other" : null;
    if (s.minutes == null && /^check-/.test(id)) s.minutes = RATE.choice;
    res.steps.push(s);
  });
  return res;
}
// A marked round's or the exam's "- Teaches:" bullet (LESSONS.md §23), as one list of step ids per question:
// "- Teaches: 1: A1, A2; 2: B3" -> [["A1", "A2"], ["B3"]]. Null when the step has no such line.
function teachesOf(block) {
  const m = /^\s*-\s*Teaches:\s*(.+)$/m.exec(block);
  if (!m) return null;
  return m[1].replace(/`/g, "").split(";").map((part) => part.replace(/^\s*(?:Q\s*)?\d+\s*[:.)]\s*/i, "").split(/[,\s]+/).map((x) => x.trim()).filter((x) => new RegExp(`^(?:${STEP_ID})$`).test(x))).filter((l, i, all) => l.length || i < all.length - 1);
}
// The task type from the header: fixed by id for the frame steps, otherwise from the words choice / typed / questions / next.
function taskTypeOf(s) {
  const h = s.header;
  if (/^(round-\d+|exam)$/.test(s.id)) return "questions";
  if (/^check-/.test(s.id)) return "choice";
  if (/^(intro|half|before)$/.test(s.id)) return "next";
  const c = h.search(/\bchoice\b/i), t = h.search(/\btyped?\b|\btype step\b/i); // the first one named wins
  if (c >= 0 && (t < 0 || c < t)) return "choice";
  if (t >= 0) return "type";
  if (/\b(questions|box)\b/i.test(h)) return "questions";
  if (/\bnext\b/i.test(h)) return "next";
  return null;
}
// Minutes at LESSONS.md §6's rates for a step with no mark count.
const rateMinutes = (s) => (s.taskType ? RATE[s.taskType] : null);

// The outline's 11 parts (LESSONS.md §2), as the heading text each must have, in order.
const REQUIRED_SECTIONS = [
  ["Decisions carried over", /^Decisions carried over\b/i],
  ["Length: the honest count (time table)", /^Length\b|time table/i],
  ["Visuals", /^Visuals\b/i],
  ["The steps", /^The steps\b/i],
  ["The 15-minute version", /^The 15-minute version\b/i],
  ["The 5-minute version", /^The 5-minute version\b/i],
  ["Fix rule, by kind of mistake", /^Fix rule\b/i],
  ["Misconceptions targeted", /^Misconceptions\b/i],
  ["Analogies, and facts not in the sources", /^Analogies\b/i],
  ["Ids used", /^Ids used\b/i],
  ["Content errors and gaps found", /^Content errors\b/i],
  ["Open decisions", /^Open decisions\b/i],
];

module.exports = { ROOT, abs, exists, read, readJSON, kb, fail, LIMITS, RATE, words, STEP_ID, registry, resolveLesson, templateFor, headingsOf, sectionByHeading, rule, parseOutline, teachesOf, taskTypeOf, rateMinutes, REQUIRED_SECTIONS };
