// Builds the one file an agent reads for a lesson stage (COST_PLAYBOOK.md §1, stages 2 and 7).
//   node scripts/lesson_bundle.cjs <lesson-id> [outline]   -> drafts/lessons/<subject>/_build/<id>/bundle-outline.md  (stage 2: the outline writer)
//   node scripts/lesson_bundle.cjs <lesson-id> --build     -> .../bundle-build.md                                     (stage 7: the lesson-file writer)
// Fixed order, so the start of every bundle is the same across lessons and the prompt cache is reused:
//   1 rules (LESSONS.md sections, cut by heading)  2 the chapter's evidence  3 the template lesson  4 this lesson's material.
// Flags: --stdout (print, write nothing)  --max-kb N (size cap, default 150)  --topics a,b (subsection ids, non-maths)
//        --template <lesson-id>  --strict (a missing input that is usually allowed is an error, not a warning)  --self-test
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const L = require("./lib_lesson_outline.cjs");
const { abs, exists, read, readJSON, kb, fail, LIMITS } = L;

// The outline format an outline writer must follow. scripts/check_outline.cjs and lesson_skeleton.cjs read exactly this.
const OUTLINE_FORMAT = `## Outline format (machine-checked: scripts/check_outline.cjs; the step list also feeds scripts/lesson_skeleton.cjs)
The outline is ONE markdown file, under ${LIMITS.outlineKB} KB. Write it once, in one go. Keep prose short; no review logs (they go in <id>-log.md).
Use these level-2 headings, in this order, with these words at the start of the heading:
  ## Decisions carried over            (LESSONS.md §2 part 1: what carried over, what changed and why)
  ## Length: the honest count          (part 2: a table of the steps with minutes and kind; teaching minutes against testing minutes, both said to be guesses)
  ## Visuals                           (part 3: a table of ids: \`<prefix>-V1\`, \`<prefix>-V2\`..., frames, which step, what it shows; no picture prints its step's answer)
  ## The steps                         (part 4; the format is below)
  ## The 15-minute version / ## The 5-minute version   (part 5, each with its teaching and testing minutes, "not built")
  ## Fix rule, by kind of mistake      (part 6)
  ## Misconceptions targeted           (part 7: each with its source and its refutation)
  ## Analogies, and facts not in the sources   (part 8: listed for the user, LESSONS.md §4)
  ## Ids used                          (part 9: skill ids, paper parts, files, each checked to exist)
  ## Content errors and gaps found     (part 10)
  ## Open decisions                    (part 11)
Under "## The steps", "### Part 1: <name>" and "### Part 2: <name>" headings may be used (the \`half\` step ends Part 1). Each step is ONE header line, then its detail:
  **\`<id>\` <Title>** (<N> min, <kind>, <task type>, [unscored|redo: true|milestone: "half"], [\`<prefix>-V<n>\` f<frame>])
  - <id>: intro, check-1.., A0 A1.. (a letter per teaching block, B4b for an inserted step), round-1.., half, before, exam, close (LESSONS.md §5). Unique.
  - <kind>: teaching, check, practice, exam or feedback (§6). Teaching must be at least half the minutes. <N> follows §6's rates: 0.5 for a next or choice step, 1 for a type step, 2 for a box of questions; a real exam part is 0.5 a mark (say "at 0.5 a mark").
  - <task type>: one of next, choice, type, questions (written as the word "typed" for type).
  Then, as bullets under the header:
  - Tap 1: "<text>" ... one bullet per tap (at most ${LIMITS.beatsPerStep} taps, at most ${LIMITS.beatWords} words a tap; aim for 40). The steps' taps are the Bear's fixed text; write them in full or leave them out and say "taps at build".
  - Prompt: "<the question, to LESSONS.md §7 Ask directly>"        (type, choice and questions steps)
  - Model: <the model answer, written first>
  - Reply: "<text>"  one bullet per wrong choice option (at most ${LIMITS.replyWords} words); a choice has exactly ${LIMITS.options} options
  - Note: "<what Bear is told: aim, model answer, traps>"  (at most about ${LIMITS.noteChars - 160} characters, since the player cuts the note as sent at ${LIMITS.noteChars}; a box of two or more questions about 90 fewer, for the refresher's line, LESSONS.md §23)
  - Source: <notes block, scheme line, or paper part>
  - Teaches: 1: A1, A2; 2: B3   (round-N and exam only: per question, in order, the teaching steps whose text teaches what its model answer needs; usually 1-3, at most 4; in lesson order; never intro, check-N, A0, half, before, close, round-N, exam or an unscored step; together the rounds and the exam lead back to every important teaching step, LESSONS.md §23)
  Check steps (check-1..) may be bullets instead: "- **\`check-1\`** (<what it checks>)": the checker counts them as 0.5 minute choice steps, unscored.
  A part from a real paper is written "2025 OL Q6(b), 10 marks"; no question may be worth more than ${LIMITS.marksPerQuestion} marks. The \`exam\` step names the scheme image path, \`exam-images/...\`, which must exist.`;

function rulesFor(mode, md) {
  const R = (n, f, t) => L.rule(md, n, f, t);
  if (mode === "outline") return [
    R(2, /^\*\*The outline's parts\*\*/, /^\*\*Critique\*\*/), R(4), R(5), R(6), R(7), R(9), R(12), R(23), OUTLINE_FORMAT,
  ];
  return [7, 8, 9, 10, 11, 12, 13, 23].map((n) => R(n));
}

// ---- pieces of this lesson's material ----
const mdBlock = (title, body) => `### ${title}\n${body.replace(/\s+$/, "")}\n`;
const jsonBlock = (title, obj) => mdBlock(title, "```json\n" + JSON.stringify(obj) + "\n```");

// Step blocks of a lesson file: each starts at `    { id: "x"` (4 spaces) and runs to the next one or to `  ];`.
// When the series entry names its ending parts (a list of "<qid>#<part>" keys), keep the evidence's head and summary
// table and only those questions' "## Q" blocks: a chapter whose parts all carry every tag (History) is too big otherwise.
function evidenceFor(text, ending) {
  if (!Array.isArray(ending) || !ending.length) return text;
  const qids = new Set(ending.map((k) => k.split("#")[0]));
  const blocks = text.split(/\n(?=## )/);
  return blocks.filter((b) => !b.startsWith("## Q ") || qids.has(b.slice(5).split(/\s/)[0])).join("\n");
}

function stepBlocks(src) {
  const lines = src.split("\n"), starts = [];
  lines.forEach((t, i) => { const m = /^ {4}\{ id: "([^"]+)"/.exec(t); if (m) starts.push([i, m[1]]); });
  const end = lines.findIndex((t, i) => i > (starts[0]?.[0] ?? 0) && /^ {2}\];/.test(t));
  return starts.map(([i, id], k) => ({ id, text: lines.slice(i, k + 1 < starts.length ? starts[k + 1][0] : end < 0 ? lines.length : end).join("\n").replace(/\s+$/, "") }));
}
const FRAME = /^(intro|check-\d+|half|before|exam|close)$/;

function templateMaterial(id, subject, forced, mode, warn) {
  const t = L.templateFor(id, subject, forced, mode === "outline" ? (k) => exists(`drafts/lessons/${k.split("-")[0]}/${k}-outline.md`) : undefined);
  if (!t) { warn("no built lesson to use as a template"); return "(no template lesson: this is the first lesson built)\n"; }
  const tsub = t.id.split("-")[0];
  let out = `Template lesson: \`${t.id}\`${t.crossSubject ? " (another subject's: this subject has no built lesson yet, so copy the shape, not the content)" : " (the last built lesson of this subject)"}.\n\n`;
  if (mode === "outline") {
    const f = `drafts/lessons/${tsub}/${t.id}-outline.md`;
    if (!exists(f)) { warn(`template outline ${f} is missing`); return out + "(its outline file is missing)\n"; }
    const o = read(f), po = L.parseOutline(o), len = L.sectionByHeading(o, /^Length\b/i);
    out += `Step table of \`${f}\` (headers only; the full outline is not included):\n\n` + po.steps.map((s) => "- " + s.header.slice(0, 260)).join("\n") + "\n";
    if (len) out += "\nIts time table:\n\n" + len.split("\n").filter((l) => /^\|/.test(l)).join("\n") + "\n";
    return out;
  }
  const f = `lessons/${t.id}.js`;
  if (!exists(f)) return out + "(its file is missing)\n";
  const src = read(f), blocks = stepBlocks(src).filter((b) => FRAME.test(b.id));
  out += "Frame steps (intro, checks, half, before, exam, close), as built; copy their shape, not their words:\n\n```js\n" + blocks.map((b) => b.text.length > 2600 ? b.text.slice(0, 2600) + " …" : b.text).join("\n") + "\n```\n";
  const vf = `lessons/${t.id}-visuals.js`;
  if (exists(vf)) {
    const lines = read(vf).split("\n"), pick = [];
    let n = 0;
    for (const l of lines) { pick.push(l); n += l.length + 1; if (n > 3600 && /^\s*\},?\s*$/.test(l)) break; if (n > 6000) break; }
    out += `\nVisuals API example (the start of \`${vf}\`: helpers, then the first picture):\n\n\`\`\`js\n${pick.join("\n")}\n\`\`\`\n`;
  }
  return out;
}

// The maths skill material (there are no notes for maths): the skills.json record, the skill pack, the learn whiteboard entry.
function mathsMaterial(subject, ids, warn) {
  const sk = readJSON(`pipeline/requirements/${subject}/skills.json`), list = Array.isArray(sk) ? sk : sk.skills, by = Object.fromEntries(list.map((s) => [s.id, s]));
  let out = "";
  const learnFiles = exists(`pipeline/requirements/${subject}/learn/out`) ? fs.readdirSync(abs(`pipeline/requirements/${subject}/learn/out`)).filter((f) => /\.json$/.test(f)) : [];
  const learn = {};
  for (const f of learnFiles) { try { for (const e of readJSON(`pipeline/requirements/${subject}/learn/out/${f}`)) if (e.skill) learn[e.skill] = { file: f, e }; } catch (e) { /* skip */ } }
  for (const id of ids) {
    if (!by[id]) { warn(`skill ${id} is not in skills.json`); continue; }
    out += jsonBlock(`Skill \`${id}\` (skills.json)`, by[id]);
    for (const suf of ["", ".more"]) {
      const f = `${subject}-skills/${id}${suf}.js`;
      if (exists(f)) { const m = /=\s*(\{[\s\S]*\})\s*;?\s*$/.exec(read(f).trim()); out += mdBlock(`Skill pack \`${f}\``, "```json\n" + (m ? JSON.stringify(JSON.parse(m[1])) : read(f)) + "\n```"); }
    }
    if (learn[id]) out += jsonBlock(`Learn whiteboard \`${learn[id].file}\` for \`${id}\``, learn[id].e);
  }
  return out;
}

// The notes blocks and point-MCQ distractors of non-maths subjects, for the lesson's subsections.
function notesMaterial(subject, chapter, topics, warn) {
  const dir = `content/${subject}`;
  if (!exists(dir)) { warn(`${dir} has no notes`); return ""; }
  let files = fs.readdirSync(abs(dir)).filter((f) => f.startsWith(`${chapter}-s`) && f.endsWith(".json")).sort();
  if (topics.length) files = files.filter((f) => topics.includes(f.replace(/\.json$/, "")));
  else warn(`no topics for ${chapter}: using every subsection of the chapter (${files.length} files); pass --topics ${chapter}-s1,...`);
  let out = "";
  const ids = [];
  for (const f of files) { const j = readJSON(`${dir}/${f}`); ids.push(j.loId); out += jsonBlock(`Notes \`${dir}/${f}\``, j); }
  const mf = `${subject}-point-mcqs.js`;
  if (exists(mf)) {
    const window = {}; vm.runInContext(read(mf), vm.createContext({ window }));
    const all = window.POINT_MCQS?.[subject] || {}, pick = {};
    for (const [k, v] of Object.entries(all)) if (ids.some((i) => k.startsWith(i + "."))) pick[k] = { q: v.q, a: v.a, d: v.d };
    out += jsonBlock(`Point MCQs for these subsections (${Object.keys(pick).length}; the \`d\` lists are the wrong answers students pick, the source of misconceptions)`, pick);
  } else warn(`${mf} is missing`);
  return out;
}

// Which exam parts the bank tags to these skills (maths: skill-tags.json), for "the ids it may use".
function taggedParts(subject, skills) {
  const f = `pipeline/requirements/${subject}/skill-tags.json`;
  if (!exists(f)) return null;
  const tags = readJSON(f), hit = Object.entries(tags).filter(([, v]) => (v.skills || []).some((s) => skills.includes(s)));
  return hit.map(([k, v]) => `${k}${v.primary ? ` (${v.primary})` : ""}`);
}

function build(id, mode, opts) {
  const warns = [], warn = (m) => { if (opts.strict) fail(m); warns.push(m); };
  const info = L.resolveLesson(id);
  if (!info.reg && !info.lesson) fail(`${id}: not in lessons/index.js and not in drafts/lessons/${info.subject}/series.json, so its chapter is unknown`);
  const { subject, chapter } = info;
  const lessonsMd = read("LESSONS.md");
  const parts = [];
  parts.push(`# Bundle: ${mode} stage for \`${id}\`\n\nEverything this stage needs is below, in a fixed order: 1 rules, 2 chapter evidence, 3 template lesson, 4 this lesson. Read nothing else.\n`);
  parts.push(`# PART 1: RULES (LESSONS.md, cut by heading)\n\n${rulesFor(mode, lessonsMd).join("\n\n")}\n`);

  // 2 evidence
  const ef = `drafts/lessons/${subject}/${chapter}-evidence.md`;
  parts.push(`# PART 2: CHAPTER EVIDENCE (\`${ef}\`)\n`);
  if (mode === "outline") {
    if (exists(ef)) parts.push(evidenceFor(read(ef), info.lesson && info.lesson.ending) + "\n");
    else { warn(`${ef} does not exist yet (stage C1 writes it)`); parts.push("(missing: the chapter's evidence file has not been written; do not invent exam parts or scheme marks)\n"); }
  } else parts.push("(not repeated: the agreed outline names the exam part, its marks and its scheme wording)\n");

  // 3 template
  parts.push(`# PART 3: TEMPLATE\n\n${templateMaterial(id, subject, opts.template, mode, warn)}`);

  // 4 this lesson
  parts.push(`# PART 4: THIS LESSON, \`${id}\`\n`);
  const reg = info.reg;
  parts.push(mdBlock("Where it sits", `Subject ${subject}, chapter ${chapter || "unknown"}` + (info.series ? `, ${info.series.series} lesson ${info.lesson.n} of ${info.series.lessons.length} (\`${info.seriesFile}\`).` : ".") + (reg ? ` Registry title: ${reg.title}.` : "")));
  let skills = [];
  if (info.lesson) {
    skills = [...info.lesson.skills, ...(info.lesson.continues || [])];
    parts.push(jsonBlock("Series entry", info.lesson));
    const earlier = info.series.lessons.filter((l) => l.n < info.lesson.n).map((l) => l.title);
    if (earlier.length) parts.push(mdBlock("Earlier lessons of this chapter (do not re-teach)", earlier.map((t, i) => `${i + 1}. ${t}`).join("\n")));
  } else warn(`no series entry for ${id}: topics come from --topics`);
  if (mode === "outline") {
    const topics = opts.topics.length ? opts.topics : (info.lesson?.subsections || info.lesson?.topics || []);
    const material = subject === "maths" || !exists(`content/${subject}`) ? mathsMaterial(subject, skills, warn) : notesMaterial(subject, chapter, topics, warn);
    parts.push(`## Notes and skill material for this lesson's topics\n\n${material}`);
    const tp = skills.length ? taggedParts(subject, skills) : null;
    const idsMay = [];
    if (skills.length) idsMay.push(`- Skill ids this lesson may name: ${skills.map((s) => "`" + s + "`").join(", ")}.`);
    if (tp) idsMay.push(`- Exam parts the bank tags to these skills (${tp.length}; \`id#part (primary skill)\`; choose one on-spec, different from the worked example):\n  ${tp.slice(0, 80).join("; ")}${tp.length > 80 ? `; … ${tp.length - 80} more` : ""}`);
    idsMay.push(`- Visual ids: use a new prefix \`<topic>-V<n>\`; check \`lessons/*-visuals.js\` for clashes.`);
    parts.push(mdBlock("The ids it may use", idsMay.join("\n")));
    parts.push(mdBlock("Your output", `Write \`drafts/lessons/${subject}/${id}-outline.md\` once, to the outline format above, under ${LIMITS.outlineKB} KB. Report teaching minutes against testing minutes, and say they are guesses.`));
  } else {
    const of = `drafts/lessons/${subject}/${id}-outline.md`;
    if (!exists(of)) fail(`${of} does not exist: build mode needs the agreed outline`);
    const o = read(of), steps = L.sectionByHeading(o, /^The steps\b/i), vis = L.sectionByHeading(o, /^Visuals\b/i);
    if (!steps) fail(`${of} has no "## The steps" section`);
    parts.push(`## The agreed outline: its step section\n\n${steps}\n`);
    if (vis) parts.push(`## The agreed outline: its visuals list\n\n${vis}\n`);
    // The sections the steps lean on: the exam (a step only says See "The exam"), the branches,
    // the fix rule and the misconceptions, plus any section a step names with See "...". Without the exam section the
    // writer guesses the exam question and its marks (found by the Statistics 1 replay, 2026-12-15).
    const named = [...steps.matchAll(/\bSee "([^"]+)"/g)].map((m) => m[1].toLowerCase());
    const wanted = (h) => /^(The exam|Branches|Fix rule|Misconceptions)\b/i.test(h) || named.some((n) => h.toLowerCase().startsWith(n));
    const seen = new Set();
    for (const h of L.headingsOf(o).filter((x) => x.level === 2 && wanted(x.text) && !/^(The steps|Visuals)\b/i.test(x.text))) {
      if (seen.has(h.text)) continue;
      seen.add(h.text);
      const lines = o.split("\n"), end = L.headingsOf(o).find((x) => x.line > h.line && x.level <= 2);
      parts.push(`## The agreed outline: ${h.text}\n\n${lines.slice(h.line + 1, end ? end.line : lines.length).join("\n").trim()}\n`);
    }
    if (!seen.size || ![...seen].some((t) => /^The exam\b/i.test(t))) warn(`${of} has no "## The exam" section: the exam step's facts and marks are not in the bundle`);
    const tf = "tests/lessons.test.cjs", tsrc = read(tf), lim = /const LIMITS = \{[\s\S]*?\n\};/.exec(tsrc), note = /const NOTE_SENT = [\s\S]*?\n {2}\(x\.task\.type[^\n]*;/.exec(tsrc);
    parts.push(mdBlock(`The limits \`${tf}\` enforces`, "```js\n" + (lim ? lim[0] : "(LIMITS block not found)") + "\n" + (note ? note[0] : "") + "\n```"));
    parts.push(mdBlock("Your output", `Fill \`drafts/lessons/${subject}/_build/${id}/skeleton.js\` (made by \`node scripts/lesson_skeleton.cjs ${id}\`) into \`lessons/${id}.js\`: every string, and every empty \`teaches\` list from the outline's Teaches lines (where the outline has none, work them out from the steps' text under LESSONS.md §23); no step added, removed or renamed. The visuals go in \`lessons/${id}-visuals.js\`. The workflow runs the tests; you have no shell.`));
  }
  const text = parts.join("\n").replace(/\n{3,}/g, "\n\n");
  return { text, warns, subject };
}

function run(argv) {
  const opts = { stdout: false, maxKB: 150, topics: [], template: null, strict: false };
  const pos = [];
  let mode = "outline";
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--build") mode = "build"; else if (a === "--stdout") opts.stdout = true; else if (a === "--strict") opts.strict = true;
    else if (a === "--max-kb") opts.maxKB = Number(argv[++i]); else if (a === "--topics") opts.topics = argv[++i].split(",").filter(Boolean);
    else if (a === "--template") opts.template = argv[++i]; else if (a.startsWith("--")) fail(`unknown flag ${a}`); else pos.push(a);
  }
  const id = pos[0];
  if (!id) fail("usage: node scripts/lesson_bundle.cjs <lesson-id> [outline|--build] [--stdout] [--max-kb N] [--topics a,b] [--template id] [--strict]");
  if (pos[1]) { if (!/^(outline|build)$/.test(pos[1])) fail(`stage must be outline or build, not ${pos[1]}`); mode = pos[1]; }
  const { text, warns, subject } = build(id, mode, opts);
  for (const w of warns) console.error(`warning: ${w}`);
  const size = Buffer.byteLength(text) / 1024;
  if (size > opts.maxKB) fail(`the ${mode} bundle for ${id} is ${size.toFixed(1)} KB, over the ${opts.maxKB} KB cap (--max-kb); trim --topics or the inputs`);
  if (opts.stdout) { process.stdout.write(text); return; }
  const dir = `drafts/lessons/${subject}/_build/${id}`;
  fs.mkdirSync(abs(dir), { recursive: true });
  const file = `${dir}/bundle-${mode}.md`;
  fs.writeFileSync(abs(file), text);
  console.log(`${file}: ${size.toFixed(1)} KB, about ${Math.round(Buffer.byteLength(text) / 4000)}k tokens${warns.length ? `, ${warns.length} warning(s)` : ""}`);
}

function selfTest() {
  // section cutting
  const md = "## 1. A\nx\n## 2. B\nintro\n**Keep**\nk1\n**Drop**\nd1\n## 3. C\nz";
  assert.strictEqual(L.rule(md, 2, /^\*\*Keep\*\*/, /^\*\*Drop\*\*/), "## 2. (part)\n**Keep**\nk1");
  assert.ok(L.rule(md, 1).includes("x") && !L.rule(md, 1).includes("intro"));
  // step blocks
  const src = '  const steps = [\n    { id: "intro", a: 1,\n      b: 2 },\n    { id: "A1", x: 1 },\n  ];\n';
  assert.deepStrictEqual(stepBlocks(src).map((b) => b.id), ["intro", "A1"]);
  assert.ok(stepBlocks(src)[0].text.includes("b: 2") && !stepBlocks(src)[0].text.includes("A1"));
  // the real thing: a Statistics 2 outline bundle builds and keeps its fixed order
  const { text } = build("maths-statistics-2", "outline", { strict: false, topics: [], template: null });
  const at = ["# PART 1: RULES", "# PART 2: CHAPTER EVIDENCE", "# PART 3: TEMPLATE", "# PART 4: THIS LESSON"].map((h) => text.indexOf(h));
  assert.ok(at.every((n, i) => n >= 0 && (i === 0 || n > at[i - 1])), "the four parts come in the fixed order");
  assert.ok(text.includes("stat-grouped-mean"), "the lesson's skill material is in part 4");
  assert.ok(text.includes("## 23. The refresher") && /Teaches: 1:/.test(text), "the refresher rules and the Teaches line are in the outline bundle");
  assert.ok(!/\boptional\b/.test(OUTLINE_FORMAT), "no optional steps in the outline format");
  // evidence cut to the ending's questions
  const ev = "# E\n\n## Summary\n| t |\n\n## Parts\n\n## Q q1  (x)\n### q1#1(a)\n\n## Q q2  (y)\n### q2#1(a)\n";
  const cut = evidenceFor(ev, ["q2#1(a)"]);
  assert.ok(cut.includes("## Summary") && cut.includes("## Q q2") && !cut.includes("## Q q1"), "only the ending's questions are kept");
  assert.strictEqual(evidenceFor(ev, "open: none"), ev, "no part list keeps the whole file");
  console.log("self-test ok");
}

if (require.main === module) { if (process.argv.includes("--self-test")) selfTest(); else run(process.argv.slice(2)); }
module.exports = { stepBlocks, OUTLINE_FORMAT };
