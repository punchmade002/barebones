// Bundle the inputs for the Opus series-plan stage (COST_PLAYBOOK.md stage C2). Dry run by default.
//   node scripts/series_bundle.cjs <subject>/<chapter> [--example <chapter>] [--write]
//   node scripts/series_bundle.cjs --self-test
// Fixed order (for caching): brief, LESSONS.md rules (§3, §21), the agreed-format example chapter from series.json,
// then this chapter's material: skills (maths) or subsections (others) with prerequisites, levels and tagged-part counts,
// and the chapter evidence's summary table. Writes, with --write, drafts/lessons/<subject>/_build/<chapter>/series-bundle.md.
const fs = require("fs"), path = require("path"), assert = require("assert");
const L = require("./_lesson_lib.cjs");

const BRIEF = (subject, chapter) => `# Series plan brief (Opus, \`lesson-planner\`)

Plan the lesson series for ${subject}/${chapter}. Read only this bundle; do not explore the repo. At most 3 turns.
- Output 1: the chapter's entry for \`drafts/lessons/${subject}/series.json\`, in exactly the format of the example chapter
  below (\`chapter\`, \`series\`, \`lessons[]\` with \`n\`, \`title\`, \`skills\` (or the subsection ids for a non-maths subject),
  optional \`continues\`, optional \`why\`). Add it with Edit; never regenerate the file.
- Output 2: the matching section of \`drafts/lessons/${subject}/series.md\`: per lesson, the exam part chosen from the evidence
  (its key from the summary table), and why the order is basic first (§3).
- Every skill/subsection is taught exactly once; no lesson needs one taught later. Use the prerequisites listed below.
- Then run \`node scripts/check_lesson_series.cjs ${subject}\` (maths) and report its last line. The user agrees the plan (§2 gate).
`;

function table(rows, head) { return `| ${head.join(" | ")} |\n|${head.map(() => "---").join("|")}|\n${rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}`; }

function countBy(parts) {
  const c = {};
  for (const r of parts) for (const t of r.tags) { const o = (c[t] ||= { H: 0, O: 0, marks: 0 }); o[r.level === "higher" ? "H" : "O"]++; o.marks += r.marks || 0; }
  return c;
}

function chapterMaterial(subject, chapter, parts) {
  const counts = countBy(parts), skills = L.loadSkills(subject);
  if (skills && skills.some((s) => s.chapter === chapter)) {
    const inCh = skills.filter((s) => s.chapter === chapter), by = Object.fromEntries(skills.map((s) => [s.id, s]));
    const series = L.loadSeries(subject), planned = new Set(series ? series.chapters.map((c) => c.chapter) : []);
    const rows = inCh.map((s) => {
      const pre = (s.prereqs || []).map((p) => (by[p] && by[p].chapter === chapter ? `${p} (this chapter)` : `${p} (${by[p] ? by[p].chapter : "?"}${by[p] && planned.has(by[p].chapter) ? ", planned" : ""})`));
      const c = counts[s.id] || { H: 0, O: 0, marks: 0 };
      return [s.id, s.level, s.syllabus || "", (s.title || "").replace(/\|/g, "/"), pre.join(", ") || "none", `${c.H}/${c.O}`, c.marks];
    });
    return `## This chapter's skills (${inCh.length})\n\nChapter ${chapter}. "Tagged parts" is HL/OL past-paper parts tagged to the skill (primary or secondary); marks are their total.\n\n${table(rows, ["skill", "level", "syllabus", "title", "prerequisites", "HL/OL parts", "marks"])}\n`;
  }
  const subs = L.loadSubsections(subject, chapter);
  if (!subs.length) L.fail(`${subject}/${chapter}: found neither skills (pipeline/requirements/${subject}/skills.json) nor notes (content/${subject}/${chapter}-s*.json)`);
  const rows = subs.map((s) => { const c = counts[s.id] || { H: 0, O: 0, marks: 0 }; return [s.id, s.ref || "", s.title || "", `${c.H}/${c.O}`, c.marks]; });
  return `## This chapter's subsections (${subs.length})\n\nChapter ${chapter}, from content/${subject}/${chapter}-s*.json. No prerequisite map exists for this subject: order by the notes. Parts tagged by their \`notesRefs\`; Higher/Ordinary counts are HL/OL.\n\n${table(rows, ["subsection", "syllabus", "title", "HL/OL parts", "marks"])}\n`;
}

function evidenceSummary(subject, chapter, parts) {
  const f = L.evidencePath(subject, chapter);
  if (fs.existsSync(f)) {
    const t = fs.readFileSync(f, "utf8"), m = t.match(/## Summary\n([\s\S]*?)\n## /);
    if (m) return `## Evidence summary (from ${L.rel(f)}; check_evidence.cjs it first)\n${m[1].trimEnd()}\n`;
  }
  const rows = parts.map((r) => [r.key, r.year, r.level === "higher" ? "HL" : "OL", r.marks, r.tags.join(", ")]);
  return `## Evidence summary: the evidence file is MISSING, so this is the bank's list only (no scales yet)\n\nRun evidence_bundle.cjs, the Haiku readers and check_evidence.cjs before relying on it.\n\n${table(rows, ["part", "year", "level", "marks", "tags"])}\n`;
}

function exampleChapter(subject, target, want) {
  const series = L.loadSeries(subject);
  if (!series) return `## Format example\n\n${subject} has no series.json yet. Use the format of drafts/lessons/maths/series.json:\n\n\`\`\`json\n${JSON.stringify({ chapter: "<id>", series: "<name>", lessons: [{ n: 1, title: "...", skills: ["<skill or subsection id>"] }, { n: 2, title: "...", skills: ["..."], continues: ["<id started earlier>"], why: "..." }] }, null, 2)}\n\`\`\`\n`;
  const c = series.chapters.find((x) => x.chapter === (want || "")) || series.chapters.find((x) => x.chapter !== target);
  if (!c) L.fail("no example chapter to show in series.json");
  return `## Format example: the agreed chapter ${c.chapter} from series.json\n\nFile note: ${series._note || "none"}\n\nprereqOverrides (agreed, fixed at source later): ${JSON.stringify(series.prereqOverrides || {})}\n\n\`\`\`json\n${JSON.stringify(c, null, 2)}\n\`\`\`\n`;
}

function build(subject, chapter, example) {
  const { parts } = L.taggedParts(subject, chapter);
  return [BRIEF(subject, chapter), "## Rules: LESSONS.md\n\n" + L.lessonsSection(3), L.lessonsSection(21), exampleChapter(subject, chapter, example), chapterMaterial(subject, chapter, parts), evidenceSummary(subject, chapter, parts)].join("\n\n---\n\n");
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) return selfTest();
  const ei = args.indexOf("--example");
  const { subject, chapter } = L.parseTarget(args.find((a, i) => !a.startsWith("--") && args[i - 1] !== "--example"));
  if (!subject || !chapter) L.fail("usage: node scripts/series_bundle.cjs <subject>/<chapter> [--example <chapter>] [--write]");
  const text = build(subject, chapter, ei >= 0 ? args[ei + 1] : null);
  const file = path.join(L.buildDir(subject, chapter), "series-bundle.md");
  console.log(`${subject}/${chapter}: series bundle ${text.length} bytes (about ${Math.round(text.length / 4)} tokens) -> ${L.rel(file)}`);
  if (text.length > 60000) console.log("WARNING: over 60 KB; trim before giving it to Opus");
  if (args.includes("--write")) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); console.log("written"); } else console.log("dry run: nothing written (add --write)");
}

function selfTest() {
  const t = table([["a", 1], ["b", 2]], ["x", "y"]);
  assert.strictEqual(t, "| x | y |\n|---|---|\n| a | 1 |\n| b | 2 |");
  const c = countBy([{ tags: ["s1", "s2"], level: "higher", marks: 5 }, { tags: ["s1"], level: "ordinary", marks: 10 }]);
  assert.deepStrictEqual(c.s1, { H: 1, O: 1, marks: 15 }); assert.deepStrictEqual(c.s2, { H: 1, O: 0, marks: 5 });
  assert.ok(L.lessonsSection(3).startsWith("## 3.") && !L.lessonsSection(3).includes("## 4."));
  assert.ok(BRIEF("m", "c").includes("drafts/lessons/m/series.json"));
  console.log("self-test ok");
}
main();
