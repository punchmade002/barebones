// Build the chapter-evidence bundles for the Haiku image reader (COST_PLAYBOOK.md stage C1). Dry run by default.
//   node scripts/evidence_bundle.cjs <subject>/<chapter> [--batch 8] [--section <sectionId>] [--write]
//   node scripts/evidence_bundle.cjs --self-test
// Gathers every on-spec part tagged to the chapter: paper, year, level, marks, question and scheme image paths.
// Parts of one question stay in one batch (so each image is listed once). Writes, with --write, to
//   drafts/lessons/<subject>/_build/<chapter>/evidence-bundle-<k>.md   (one per Haiku agent; it writes evidence-out-<k>.md)
//   drafts/lessons/<subject>/_build/<chapter>/evidence-parts.json      (the expected list check_evidence.cjs compares against)
// Then check_evidence.cjs <subject>/<chapter> --merge joins the outputs into <chapter>-evidence.md and checks them.
const fs = require("fs"), path = require("path"), assert = require("assert");
const L = require("./_lesson_lib.cjs");

const INSTRUCTIONS = (outRel) => `# Evidence reader brief (Haiku)

You read exam images and write down what they say. You do not teach, review or judge.
- Read ALL the images listed below in ONE turn (parallel Read calls), then write ONE file with one Write call:
  \`${outRel}\`. At most 3 turns. Do not reopen an image.
- Copy each question block below (its "## Q" heading, the two image lines, and its part blocks) into the file and fill
  every <fill> field. Keep the headings, the image lines and the "marks:" and "levels:" lines exactly as given. Do not add, drop or reorder parts. Do not list an image twice.
- Fields:
  - \`question:\` the part's question, in the paper's words (formulas in plain text; "[diagram: ...]" in a few words for a picture).
  - \`scale:\` how the scheme marks it, as the scheme writes it, e.g. "10C (0, 4, 6, 10)" or "5B (0, 2, 5)" or
    "point marking, 1 mark each, 5 points". The top of the scale must equal the part's marks.
  - \`scheme:\` what earns each mark or level, and any "accept"/"-1" penalty lines, in the scheme's own words, briefly.
  - \`model answer:\` the scheme's answer or worked solution, with the final value(s).
  - \`lost marks:\` the common ways marks are lost that the scheme or notes mention ("none stated" if none).
- If an image is unreadable, write "UNREADABLE: <image path>" in the field. Never guess a number.
`;

const TEMPLATE_PART = (r) => `### ${r.key}
- marks: ${r.marks}
- levels: ${r.level === "higher" ? "HL" : r.level === "ordinary" ? "OL" : r.level} (${r.year} ${r.paper || ""} Q${r.questionNumber})
- tags: ${r.tags.join(", ")}
- question: <fill>
- scale: <fill>
- scheme: <fill>
- model answer: <fill>
- lost marks: <fill>
`;

// Group parts by question, pack whole questions into batches of about `size` parts.
function batches(parts, size) {
  const byQ = new Map();
  for (const r of parts) { if (!byQ.has(r.qid)) byQ.set(r.qid, []); byQ.get(r.qid).push(r); }
  const out = []; let cur = [], n = 0;
  for (const qs of byQ.values()) {
    if (n && n + qs.length > size) { out.push(cur); cur = []; n = 0; }
    cur.push(qs); n += qs.length;
  }
  if (cur.length) out.push(cur);
  return out; // array of batches, each an array of questions (arrays of parts)
}

function renderBatch(subject, chapter, k, qgroups) {
  const outRel = `drafts/lessons/${subject}/_build/${chapter}/evidence-out-${k}.md`;
  let s = INSTRUCTIONS(outRel) + `\n## Parts to read (batch ${k})\n\nWrite the file starting with the line "# Evidence batch ${k}".\n`;
  for (const qs of qgroups) {
    const q = qs[0];
    s += `\n## Q ${q.qid}  (${q.source})\n- question images: ${q.questionImages.join(", ") || "none"}\n- scheme images: ${q.schemeImages.join(", ") || "none"}\n\n`;
    s += qs.map(TEMPLATE_PART).join("\n");
  }
  return s;
}

function plan(subject, chapter, size, section) {
  const t = L.taggedParts(subject, chapter), offSpec = t.offSpec, parts = L.inSection(t.parts, L.loadBank(subject), section);
  if (section && !parts.length) L.fail(`no parts of ${subject}/${chapter} are in section ${section} (the bank's sectionId, e.g. hist-section1).`);
  if (!parts.length) L.fail(`no on-spec parts are tagged to ${subject}/${chapter}. Check the chapter id (maths: a chapter in pipeline/requirements/maths/skills.json; others: the notesRefs prefix, e.g. bio25).`);
  return { parts, offSpec, groups: batches(parts, size) };
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) return selfTest();
  const write = args.includes("--write");
  const bi = args.indexOf("--batch"), size = bi >= 0 ? parseInt(args[bi + 1]) : 8;
  const si = args.indexOf("--section"), section = si >= 0 ? args[si + 1] : null;
  const { subject, chapter } = L.parseTarget(args.find((a, i) => !a.startsWith("--") && !["--batch", "--section"].includes(args[i - 1])));
  if (!subject || !chapter) L.fail("usage: node scripts/evidence_bundle.cjs <subject>/<chapter> [--batch 8] [--write]");
  const { parts, offSpec, groups } = plan(subject, chapter, size, section);
  const dir = L.buildDir(subject, chapter), imgs = new Set();
  const missing = [];
  parts.forEach((r) => [...r.questionImages, ...r.schemeImages].forEach((i) => { imgs.add(i); if (!fs.existsSync(L.p(i)) && !missing.includes(i)) missing.push(i); }));
  const byLevel = parts.reduce((a, r) => (a[r.level] = (a[r.level] || 0) + 1, a), {});
  const noScheme = [...new Set(parts.filter((r) => !r.schemeImages.length).map((r) => r.qid))];
  console.log(`${subject}/${chapter}${section ? ` (section ${section})` : ""}: ${parts.length} tagged parts (${Object.entries(byLevel).map(([k, v]) => `${k} ${v}`).join(", ")}), ${parts.reduce((t, r) => t + (r.marks || 0), 0)} marks, ${imgs.size} images, ${groups.length} batch(es) of about ${size} parts; ${offSpec.length} off-spec part(s) left out`);
  if (missing.length) console.log(`WARNING: ${missing.length} image file(s) not on disk, e.g. ${missing[0]}`);
  if (noScheme.length) console.log(`WARNING: ${noScheme.length} question(s) with no scheme image: ${noScheme.slice(0, 3).join(", ")}`);
  groups.forEach((g, i) => {
    const text = renderBatch(subject, chapter, i + 1, g), n = g.reduce((t, q) => t + q.length, 0);
    const file = path.join(dir, `evidence-bundle-${i + 1}.md`);
    console.log(`  batch ${i + 1}: ${g.length} question(s), ${n} part(s), ${text.length} bytes -> ${L.rel(file)}`);
    if (write) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(file, text); }
  });
  if (write) {
    fs.writeFileSync(path.join(dir, "evidence-parts.json"), JSON.stringify({ subject, chapter, section, parts, offSpecCount: offSpec.length }, null, 1));
    console.log(`wrote ${groups.length} bundle(s) and ${L.rel(path.join(dir, "evidence-parts.json"))}`);
  } else console.log("dry run: nothing written (add --write)");
}

function selfTest() {
  const mk = (qid, label) => ({ key: `${qid}#${label}`, qid, label, marks: 5, level: "higher", year: 2020, paper: "P2", questionNumber: 1, tags: ["t"], questionImages: ["a.webp"], schemeImages: ["b.webp"], source: qid });
  const parts = [mk("q1", "(a)"), mk("q1", "(b)"), mk("q2", "(a)"), mk("q2", "(b)"), mk("q3", "(a)")];
  const g = batches(parts, 3);
  assert.deepStrictEqual(g.map((b) => b.map((q) => q.length)), [[2], [2, 1]], "whole questions stay together");
  const text = renderBatch("x", "c1", 1, g[1]);
  assert.ok(text.includes("### q2#(a)") && text.includes("### q3#(a)") && text.includes("evidence-out-1.md"));
  assert.strictEqual((text.match(/question images: a\.webp/g) || []).length, 2, "images are listed once per question, not per part");
  assert.strictEqual(batches([], 8).length, 0);
  const bank = [{ id: "q1", sectionId: "s1" }, { id: "q2", sectionId: "s2" }, { id: "q3", sectionId: "s1" }];
  assert.deepStrictEqual(L.inSection(parts, bank, "s1").map((r) => r.key), ["q1#(a)", "q1#(b)", "q3#(a)"], "--section keeps that section's parts only");
  assert.strictEqual(L.inSection(parts, bank, null).length, 5, "no --section keeps every part");
  console.log("self-test ok");
}
main();
