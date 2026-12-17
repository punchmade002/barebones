// Check a chapter's evidence file against the exam bank (COST_PLAYBOOK.md stage C1). Read-only unless --merge.
//   node scripts/check_evidence.cjs <subject>/<chapter> [--merge] [--file <path>] [--section <sectionId>]
// --section: only that paper section's parts are expected (same flag as evidence_bundle.cjs), so skipped parts are not missing.
//   node scripts/check_evidence.cjs --self-test
// Checks: every tagged part is present once (no extras); each part's marks line equals the bank's; scale and every other
// field is filled (no <fill>, no UNREADABLE); each image is listed once, and every image of the chapter is listed.
// Warns (does not fail) when the top of a scale differs from the part's marks.
// --merge first joins _build/<chapter>/evidence-out-*.md (the Haiku outputs) into drafts/lessons/<subject>/<chapter>-evidence.md,
// with a script-made summary table on top, then checks the result.
const fs = require("fs"), path = require("path"), assert = require("assert");
const L = require("./_lesson_lib.cjs");
const FIELDS = ["question", "scale", "scheme", "model answer", "lost marks"];

// Pure: evidence text -> { questions: [{qid, images: []}], parts: Map(key -> {marks, fields, raw}) , dupes: [] }
function parseEvidence(text) {
  const parts = new Map(), dupes = [], images = [];
  let cur = null;
  for (const line of text.split("\n")) {
    let m;
    if ((m = line.match(/^### (.+?)\s*$/))) {
      if (parts.has(m[1])) dupes.push(m[1]);
      cur = { key: m[1], marks: null, fields: {} }; if (!parts.has(m[1])) parts.set(m[1], cur);
    } else if (/^## /.test(line)) cur = null;
    else if (/^- (question|scheme) images:/.test(line)) { line.replace(/^- [a-z]+ images:/, "").split(",").map((x) => x.trim()).filter((x) => x && x !== "none").forEach((x) => images.push(x)); }
    else if (cur && (m = line.match(/^- ([a-z ]+?):\s*(.*)$/))) { if (m[1] === "marks") cur.marks = parseInt(m[2]); else cur.fields[m[1]] = m[2].trim(); }
    else if (cur && /^\s+\S/.test(line) && cur.last) cur.fields[cur.last] += " " + line.trim();
    if (cur && line.startsWith("- ")) cur.last = (line.match(/^- ([a-z ]+?):/) || [])[1];
  }
  return { parts, dupes, images };
}

// Pure: compare against expected parts [{key, marks, questionImages, schemeImages}] -> { errors, warnings }
function checkAgainst(expected, ev) {
  const errors = [], warnings = [], want = new Set(expected.map((r) => r.key));
  for (const d of ev.dupes) errors.push(`part listed twice: ${d}`);
  for (const r of expected) {
    const got = ev.parts.get(r.key);
    if (!got) { errors.push(`missing part: ${r.key}`); continue; }
    if (got.marks !== r.marks) errors.push(`${r.key}: marks ${got.marks} but the bank says ${r.marks}`);
    for (const f of FIELDS) {
      const v = got.fields[f];
      if (!v || /<fill>/.test(v)) errors.push(`${r.key}: "${f}" is empty`);
      else if (/UNREADABLE/.test(v)) errors.push(`${r.key}: "${f}" says UNREADABLE (image needs a human)`);
    }
    const sc = (got.fields.scale || "").match(/(\d+)\s*[A-Za-z]{0,2}\s*\(([\d,\s.]+)\)/), pts = (got.fields.scale || "").match(/(\d+)\s*marks?\b/i);
    if (sc) { const top = Math.max(...sc[2].split(",").map((x) => parseFloat(x))); if (top !== r.marks) warnings.push(`${r.key}: scale tops out at ${top}, part is ${r.marks} marks`); }
    else if (got.fields.scale && !pts && !/point/i.test(got.fields.scale) && !/UNREAD|<fill>/.test(got.fields.scale)) warnings.push(`${r.key}: scale "${got.fields.scale.slice(0, 40)}" is not in the form 10C (0, 4, 6, 10) or "point marking"`);
  }
  for (const k of ev.parts.keys()) if (!want.has(k)) errors.push(`part not tagged to this chapter: ${k}`);
  const seen = {}; ev.images.forEach((i) => (seen[i] = (seen[i] || 0) + 1));
  for (const [i, n] of Object.entries(seen)) if (n > 1) errors.push(`image listed ${n} times: ${i}`);
  const all = new Set(expected.flatMap((r) => [...r.questionImages, ...r.schemeImages]));
  for (const i of all) if (!seen[i]) errors.push(`image never listed: ${i}`);
  for (const i of Object.keys(seen)) if (!all.has(i)) errors.push(`image not from this chapter's parts: ${i}`);
  return { errors, warnings };
}

function summaryTable(expected, ev) {
  const rows = expected.map((r) => { const g = ev.parts.get(r.key); return `| ${r.key} | ${r.year} | ${r.level === "higher" ? "HL" : "OL"} | ${r.marks} | ${(g && g.fields.scale) || ""} |`; });
  return `| part | year | level | marks | scale |\n|---|---|---|---|---|\n${rows.join("\n")}`;
}

function merge(subject, chapter, expected) {
  const dir = L.buildDir(subject, chapter);
  const outs = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^evidence-out-\d+\.md$/.test(f)).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/))) : [];
  if (!outs.length) L.fail(`no ${L.rel(dir)}/evidence-out-<k>.md files to merge. The Haiku readers write them from evidence-bundle-<k>.md.`);
  const body = outs.map((f) => fs.readFileSync(path.join(dir, f), "utf8").replace(/^# Evidence batch.*\n/, "").trim()).join("\n\n");
  const ev = parseEvidence(body);
  return `# Chapter evidence: ${subject}/${chapter}\n\nRead from the exam images by Haiku (each image once). Summary table made by script from the bank; later stages read this file, not the images.\n\n## Summary\n\n${summaryTable(expected, ev)}\n\n## Parts\n\n${body}\n`;
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--self-test")) return selfTest();
  const fi = args.indexOf("--file"), si = args.indexOf("--section"), section = si >= 0 ? args[si + 1] : null;
  const { subject, chapter } = L.parseTarget(args.find((a, i) => !a.startsWith("--") && !["--file", "--section"].includes(args[i - 1])));
  if (!subject || !chapter) L.fail("usage: node scripts/check_evidence.cjs <subject>/<chapter> [--merge] [--file <path>]");
  const expected = L.inSection(L.taggedParts(subject, chapter).parts, L.loadBank(subject), section);
  if (!expected.length) L.fail(`no on-spec parts are tagged to ${subject}/${chapter}${section ? ` in section ${section}` : ""}`);
  const file = fi >= 0 ? path.resolve(args[fi + 1]) : L.evidencePath(subject, chapter);
  if (args.includes("--merge")) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, merge(subject, chapter, expected)); console.log(`merged into ${L.rel(file)}`); }
  if (!fs.existsSync(file)) L.fail(`${L.rel(file)} does not exist. Run the Haiku readers, then add --merge.`);
  const ev = parseEvidence(fs.readFileSync(file, "utf8")), { errors, warnings } = checkAgainst(expected, ev);
  warnings.forEach((w) => console.log(`warning: ${w}`));
  if (errors.length) { errors.slice(0, 40).forEach((e) => console.log(`error: ${e}`)); if (errors.length > 40) console.log(`... and ${errors.length - 40} more`); L.fail(`evidence check FAILED: ${errors.length} error(s), ${warnings.length} warning(s) in ${L.rel(file)}`); }
  console.log(`evidence ok: ${expected.length} parts, ${expected.reduce((t, r) => t + r.marks, 0)} marks, ${warnings.length} warning(s) in ${L.rel(file)}`);
}

function selfTest() {
  const exp = [{ key: "q1#(a)", marks: 10, questionImages: ["a.webp"], schemeImages: ["m.webp"] }, { key: "q1#(b)", marks: 5, questionImages: ["a.webp"], schemeImages: ["m.webp"] }];
  const block = (b, scale, marks) => `### q1#(${b})\n- marks: ${marks}\n- levels: HL\n- question: Find x\n- scale: ${scale}\n- scheme: S1\n  continues\n- model answer: 4\n- lost marks: none stated\n`;
  const good = `## Q q1\n- question images: a.webp\n- scheme images: m.webp\n\n${block("a", "10C (0, 4, 6, 10)", 10)}\n${block("b", "point marking, 5 marks", 5)}`;
  let r = checkAgainst(exp, parseEvidence(good));
  assert.deepStrictEqual(r.errors, []); assert.deepStrictEqual(r.warnings, []);
  assert.ok(parseEvidence(good).parts.get("q1#(a)").fields.scheme.includes("continues"), "continuation lines join");
  r = checkAgainst(exp, parseEvidence(good.replace("### q1#(b)", "### q1#(z)")));
  assert.ok(r.errors.some((e) => e === "missing part: q1#(b)") && r.errors.some((e) => /not tagged/.test(e)));
  r = checkAgainst(exp, parseEvidence(good.replace("marks: 5", "marks: 6")));
  assert.ok(r.errors.some((e) => /marks 6 but the bank says 5/.test(e)));
  r = checkAgainst(exp, parseEvidence(good.replace("- scale: 10C (0, 4, 6, 10)", "- scale: <fill>")));
  assert.ok(r.errors.some((e) => /"scale" is empty/.test(e)));
  r = checkAgainst(exp, parseEvidence(good.replace("- question: Find x", "- question: UNREADABLE: a.webp")));
  assert.ok(r.errors.some((e) => /UNREADABLE/.test(e)));
  r = checkAgainst(exp, parseEvidence(good + "\n## Q q9\n- question images: a.webp\n- scheme images: none\n"));
  assert.ok(r.errors.some((e) => /image listed 2 times: a\.webp/.test(e)));
  r = checkAgainst(exp, parseEvidence(good.replace("m.webp", "n.webp")));
  assert.ok(r.errors.some((e) => /never listed: m\.webp/.test(e)) && r.errors.some((e) => /not from this chapter/.test(e)));
  r = checkAgainst(exp, parseEvidence(good.replace("10C (0, 4, 6, 10)", "10C (0, 4, 6, 8)")));
  assert.ok(r.warnings.some((w) => /tops out at 8/.test(w)) && !r.errors.length);
  const essay = { key: "q6#(a)", qid: "q6", marks: 100, questionImages: ["e.webp"], schemeImages: [] };
  const bank = [{ id: "q1", sectionId: "s1" }, { id: "q6", sectionId: "s2" }];
  r = checkAgainst(L.inSection([...exp.map((x) => ({ ...x, qid: "q1" })), essay], bank, "s1"), parseEvidence(good));
  assert.deepStrictEqual(r.errors, [], "--section: a skipped section's parts and images are not counted as missing");
  r = checkAgainst([...exp, essay], parseEvidence(good));
  assert.ok(r.errors.includes("missing part: q6#(a)"), "without --section they are");
  console.log("self-test ok");
}
main();
