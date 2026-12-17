// Shared helpers for the lesson-building scripts (next_lesson, evidence_bundle, check_evidence, series_bundle).
// Not a command. Reads the repo only; never writes.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const p = (...a) => path.join(root, ...a);

function fail(msg, code = 1) { console.error(msg); process.exit(code); }

// "maths/maths22" -> { subject, chapter }; "maths" -> { subject, chapter: null }
function parseTarget(arg) {
  if (!arg) return {};
  const [subject, chapter] = arg.split("/");
  return { subject, chapter: chapter || null };
}

function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

// The exam bank for a subject (same lookup as chapter_questions.cjs).
function loadBank(subject) {
  const ctx = { COURSE_DATA: { chapters: [] } }; ctx.window = ctx; vm.createContext(ctx);
  const own = p(`${subject}-exam-questions.js`), file = fs.existsSync(own) ? own : p("exam-questions-db.js");
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx);
  return (ctx.EXAM_QUESTIONS_DB || []).filter((q) => !q.subject || q.subject === subject);
}

function loadSkills(subject) {
  const f = p(`pipeline/requirements/${subject}/skills.json`);
  if (!fs.existsSync(f)) return null;
  const s = JSON.parse(fs.readFileSync(f, "utf8"));
  return Array.isArray(s) ? s : s.skills || Object.values(s);
}
function loadSkillTags(subject) {
  const f = p(`pipeline/requirements/${subject}/skill-tags.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}

// Subsections of a chapter for subjects with notes in content/<subject>/<chapter>-s<k>.json
function loadSubsections(subject, chapter) {
  const dir = p("content", subject);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => new RegExp(`^${chapter}-s\\d+\\.json$`).test(f))
    .sort((a, b) => parseInt(a.split("-s")[1]) - parseInt(b.split("-s")[1]))
    .map((f) => { const j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")); return { id: j.loId || f.replace(".json", ""), title: j.subsection, ref: j.syllabusRef }; });
}

// Every bank part tagged to a chapter, with what a reader needs: ids, level, marks, image paths.
// Maths: tagged by skill-tags.json (a skill of the chapter). Others: the part's notesRefs (<chapter>-s<k>) or topics.
// Parts marked offSpec are left out and counted.
function taggedParts(subject, chapter) {
  const bank = loadBank(subject), out = [], offSpec = [];
  const skills = loadSkills(subject), tags = loadSkillTags(subject);
  const chapterSkills = skills ? new Set(skills.filter((s) => s.chapter === chapter).map((s) => s.id)) : null;
  for (const q of bank) for (const part of q.parts || []) {
    const key = `${q.id}#${part.label}`;
    let tagged = [];
    if (tags && chapterSkills && chapterSkills.size) tagged = ((tags[key] || {}).skills || []).filter((s) => chapterSkills.has(s));
    else {
      const refs = (part.notesRefs || []).filter((r) => r.startsWith(chapter + "-"));
      if (refs.length) tagged = refs;
      else if ((part.topics || []).includes(chapter)) tagged = [chapter];
    }
    if (!tagged.length) continue;
    const rec = { key, qid: q.id, label: part.label, source: q.source, year: q.year, level: q.level, paper: q.paper,
      questionNumber: q.questionNumber, marks: part.marks, tags: tagged, questionImages: q.images || [], schemeImages: q.schemeImages || [], offSpec: !!part.offSpec };
    (rec.offSpec ? offSpec : out).push(rec);
  }
  const num = (r) => [r.year, r.level, r.paper || "", r.questionNumber || 0];
  out.sort((a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return a.key < b.key ? -1 : 1; });
  return { parts: out, offSpec };
}

// Keep only parts whose question is in one paper section (bank sectionId, e.g. hist-section1); no section keeps all.
function inSection(parts, bank, section) {
  if (!section) return parts;
  const sec = new Map(bank.map((q) => [q.id, q.sectionId]));
  return parts.filter((r) => sec.get(r.qid) === section);
}

function loadSeries(subject) {
  const f = p("drafts/lessons", subject, "series.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}

// A lesson's id: an explicit "id" in series.json, else <subject>-<series slug>-<n> (maths-statistics-1).
function lessonId(subject, chapter, l) { return l.id || `${subject}-${slug(chapter.series)}-${l.n}`; }
function testId(subject, chapter) { return `${subject}-${chapter.chapter}-test`; }

// Text of one LESSONS.md section by its number, "## 3. ..." up to the next "## ".
function lessonsSection(num) {
  const lines = fs.readFileSync(p("LESSONS.md"), "utf8").split("\n");
  const start = lines.findIndex((l) => l.startsWith(`## ${num}.`));
  if (start < 0) fail(`LESSONS.md has no section ${num}`);
  let end = lines.findIndex((l, i) => i > start && l.startsWith("## "));
  if (end < 0) end = lines.length;
  return lines.slice(start, end).join("\n").trimEnd();
}

function evidencePath(subject, chapter) { return p("drafts/lessons", subject, `${chapter}-evidence.md`); }
function buildDir(subject, id) { return p("drafts/lessons", subject, "_build", id); }
function rel(f) { return path.relative(root, f); }

module.exports = { root, p, fail, parseTarget, slug, loadBank, loadSkills, loadSkillTags, loadSubsections, taggedParts, inSection, loadSeries, lessonId, testId, lessonsSection, evidencePath, buildDir, rel };
