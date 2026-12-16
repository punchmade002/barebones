#!/usr/bin/env node
// One command per stage of a lesson build (COST_PLAYBOOK §1), for the chat that orchestrates it. It runs every script
// step of the stage in order, prints a few lines per step (the tail of a failure, never a whole log), and ends with
// NEXT: the one thing to do next, with the exact prompt for any agent. The orchestrating chat needs no other reading:
// not LESSONS.md, not the playbook, not the bundles. Fewer, smaller turns in that chat is the saving.
//   node scripts/lesson_phase.cjs <lesson-id> <phase> [--allow A1,B3]
//   node scripts/lesson_phase.cjs --self-test
// Phases, in order (gates are where the chat stops and asks the user):
//   outline-prep   bundle for the outline                      -> lesson-planner writes the outline
//   outline-check  outline checks                              -> lesson-checker reviews; lesson-planner fixes; GATE
//   build-prep     build bundle, skeleton, snapshot            -> two lesson-writers, in parallel
//   build-check    tests, extra checks, plain text, preview    -> lesson-checker reviews; lesson-writer fixes
//   fix-check      only the named steps changed, tests again   -> wire
//   wire           registry, versions, pages, whole test suite -> play-through; GATE; voice
const { execFileSync } = require("node:child_process");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const ROOT = path.join(__dirname, "..");
const subjectOf = (id) => id.split("-")[0];
const dir = (id) => `drafts/lessons/${subjectOf(id)}/_build/${id}`;
const abs = (rel) => path.join(ROOT, rel);

// The steps of each phase: [label, command, args]. "{id}" is filled in; "{allow}" is the --allow list.
const PHASES = {
  "outline-prep": [["bundle", "node", ["scripts/lesson_bundle.cjs", "{id}"]]],
  "outline-check": [["outline checks", "node", ["scripts/check_outline.cjs", "{id}"]]],
  "build-prep": [
    ["bundle", "node", ["scripts/lesson_bundle.cjs", "{id}", "--build"]],
    ["skeleton", "node", ["scripts/lesson_skeleton.cjs", "{id}"]],
  ],
  "build-check": [
    ["lesson tests", "deno", ["test", "-A", "tests/lessons.test.cjs"]],
    ["extra checks", "node", ["scripts/check_lesson_extra.cjs", "{id}"]],
    ["plain text", "node", ["scripts/lesson_text.cjs", "{id}"]],
    ["preview", "node", ["scripts/make_preview.cjs", "{id}"]],
    ["snapshot", "node", ["scripts/diff_steps.cjs", "{id}", "--save"]],
  ],
  "fix-check": [
    ["changed steps", "node", ["scripts/diff_steps.cjs", "{id}", "--allow", "{allow}"]],
    ["lesson tests", "deno", ["test", "-A", "tests/lessons.test.cjs"]],
    ["extra checks", "node", ["scripts/check_lesson_extra.cjs", "{id}"]],
  ],
  wire: [
    ["wiring", "node", ["scripts/wire_lesson.cjs", "{id}", "--write"]],
    ["subject pages", "deno", ["run", "-A", "scripts/build_subject_pages.ts"]],
    ["whole suite", "deno", ["test", "-A", "tests/"]],
  ],
};

// The marking-scheme images of the exam question a lesson ends with: the bank id named in the outline's "The exam"
// section, looked up in the exam bank. Empty if either is missing; the review then goes without the image.
function schemeImages(id) {
  try {
    const sub = subjectOf(id), o = fs.readFileSync(abs(`drafts/lessons/${sub}/${id}-outline.md`), "utf8");
    const sec = /^## The exam\b[\s\S]*?(?=^## )/m.exec(o + "\n## ");
    const qid = sec && new RegExp(`\\b${sub}-pp-[a-z0-9-]+`).exec(sec[0]);
    if (!qid) return [];
    const bank = require("./_lesson_lib.cjs").loadBank(sub), q = (Array.isArray(bank) ? bank : Object.values(bank)).find((x) => x.id === qid[0]);
    return ((q && q.schemeImages) || []).map(abs);
  } catch { return []; }
}

// What the chat does after each phase. Agent prompts are fixed text: the chat passes them on unchanged.
function next(phase, id) {
  const d = abs(dir(id)), sub = subjectOf(id), draft = `drafts/lessons/${sub}`;
  const only = "Read nothing else. Do not re-read your output.";
  switch (phase) {
    case "outline-prep": return [
      `agent lesson-planner: "Write the outline for \`${id}\`. Read exactly one file, in your first turn: ${d}/bundle-outline.md. Write one file, in one Write call: ${abs(draft)}/${id}-outline.md, in the outline format the bundle gives, under 40 KB. ${only} Reply: done <path>."`,
      `then: node scripts/lesson_phase.cjs ${id} outline-check`,
    ];
    case "outline-check": return [
      `agent lesson-checker: "Review the outline of \`${id}\`. Read exactly two files, in your first turn: ${abs(draft)}/${id}-outline.md and ${abs("drafts/lessons/REVIEW_CHECKLIST.md")}. Answer every checklist question. Write one file: ${d}/outline-review.json, one finding per line, each marked "to": "writer" or "to": "user" as the checklist says. ${only} Reply: done <path> <findings to writer> <findings to user>."`,
      `if it reports findings to the writer, agent lesson-planner: "Fix the outline of \`${id}\`. Read ${d}/outline-review.json and ${abs(draft)}/${id}-outline.md. Act only on findings marked \"to\": \"writer\": edit the steps they name, one Edit per step. Leave every finding marked \"to\": \"user\" alone. ${only} Reply: done <steps edited>."`,
      `then: node scripts/lesson_phase.cjs ${id} outline-check   (once more, checks only; no second review)`,
      `GATE: show the user the outline's step list, its "Open decisions for you" section and every finding marked "to": "user" (grep '"to": "user"' ${dir(id)}/outline-review.json); ask them to agree the outline. On yes: node scripts/lesson_phase.cjs ${id} build-prep`,
    ];
    case "build-prep": return [
      `two agents, in one message, in parallel:`,
      `agent lesson-writer: "Write the lesson file for \`${id}\`. Read exactly two files, both in your first turn, in parallel: ${d}/bundle-build.md and ${d}/skeleton.js. Write one file, in one Write call: ${abs("lessons")}/${id}.js: the skeleton with every empty string, and every empty teaches list (from the outline's Teaches lines, or where it has none worked out from the steps' text, LESSONS.md §23), filled in from the agreed outline's steps (bundle PART 4), following the rules in bundle PART 1 exactly. Keep every step id, title, part, task type and flag; add, remove and rename no step. ${only} Reply: done <path>."`,
      `agent lesson-writer: "Write the visuals for \`${id}\`. Read exactly one file, in your first turn: ${d}/bundle-build.md. Write two files, one Write call each: (1) ${abs("lessons")}/${id}-visuals.js: every picture in the bundle's Visuals list (PART 4), every frame, as pre-drawn inline SVG in the shape of the Visuals API example (PART 3), ending with the pic helper and window.BEAR_VISUALS = Object.assign(window.BEAR_VISUALS || {}, { "<id>": { 1: pic(...) } }) under exactly the ids and frame numbers listed; each aria-label describes the picture in full. (2) ${d}/visuals.css: any new classes your pictures use, scoped under .bl-vis, light and html[data-theme=\\"dark\\"] dark. Follow bundle section 13: about 320 wide, every coloured thing also carries printed text, and no picture prints the answer to its own step's question. ${only} Reply: done <path> <path>."`,
      `then: if ${dir(id)}/visuals.css has rules, append them to bear-chat.css (one Bash cat >>), then: node scripts/lesson_phase.cjs ${id} build-check`,
    ];
    case "build-check": { const ms = schemeImages(id); return [
      `on a failed step above: send the failing lines to the agent that wrote that file (SendMessage; a new lesson-writer only if it cannot be resumed): "These checks failed: <paste only the failing lines>. Edit only the steps they name in ${abs("lessons")}/${id}.js or ${id}-visuals.js, one Edit per step. Change nothing else. Reply: done <steps edited>." then run build-check again. Two failures in a row: stop and tell the user.`,
      `when all pass, agent lesson-checker: "Review the built lesson \`${id}\`. Read these files, all in your first turn, in parallel: ${d}/lesson-text.md, ${abs("drafts/lessons/REVIEW_CHECKLIST.md")}${ms.length ? ", and the exam question's marking scheme, opened once: " + ms.join(", ") : ""}. Answer every checklist question, doing every sum and worked line yourself${ms.length ? ", and compare the exam step and the worked examples with the scheme" : ""}. Write one file: ${d}/build-review.json, one finding per line with its step id, each marked "to": "writer" or "to": "user" as the checklist says. ${only} Reply: done <path> <step ids to writer> <step ids to user>."`,
      `if it reports findings to the writer: send them to the agent that wrote that file (SendMessage to the lesson or the visuals writer from build-prep; a new lesson-writer only if neither can be resumed): "The review found these problems: <paste only the findings marked \"to\": \"writer\">. Edit only the steps or pictures they name, one Edit each. Change nothing else. Reply: done <steps and pictures edited>."`,
      `then: node scripts/lesson_phase.cjs ${id} fix-check --allow <the step ids edited, and the steps that use an edited picture>   (no findings to the writer: go straight to wire)`,
    ]; }
    case "fix-check": return [`then: node scripts/lesson_phase.cjs ${id} wire`];
    case "wire": return [
      `play-through plan: deno run -A scripts/play_lesson.ts ${id}   (browser preview with the Bear simulator; save screenshots, do not read them back)`,
      `GATE: ask the user to play the lesson and sign it off; show them every finding marked "to": "user" (grep '"to": "user"' ${dir(id)}/build-review.json). Each round of their changes is one lesson-writer edit of the named steps, then fix-check and wire again.`,
      `after sign-off: uv run --with ptts python scripts/lesson_audio.py ${id} Imogen, then log the cost (scripts/lesson_cost.py --log).`,
    ];
  }
}

// Run one step. Success: its last `keep` lines. Failure: its last 25 lines. Colour codes are stripped.
function run(label, cmd, args, keep = 2) {
  const clean = (s) => String(s || "").replace(/\x1b\[[0-9;]*m/g, "").trimEnd();
  const tail = (s, n) => clean(s).split("\n").filter((l) => l.trim()).slice(-n).map((l) => "    " + l.slice(0, 220)).join("\n");
  try {
    const out = execFileSync(cmd, args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 * 1024 * 1024 });
    return { ok: true, text: `ok   ${label}\n${tail(out, keep)}` };
  } catch (e) {
    return { ok: false, text: `FAIL ${label}  (${cmd} ${args.join(" ")})\n${tail(`${e.stdout || ""}\n${e.stderr || e.message}`, 25)}` };
  }
}

function main(argv) {
  const pos = argv.filter((a) => !a.startsWith("--")), ai = argv.indexOf("--allow");
  const allow = ai >= 0 ? argv[ai + 1] : "";
  const [id, phase] = ai >= 0 ? pos.filter((p) => p !== allow) : pos;
  if (!id || !PHASES[phase]) { console.error(`usage: node scripts/lesson_phase.cjs <lesson-id> <${Object.keys(PHASES).join("|")}> [--allow A1,B3]`); process.exit(2); }
  if (phase === "fix-check" && !allow) { console.error("fix-check needs --allow <step ids the fix was meant to change>"); process.exit(2); }
  console.log(`${id}: ${phase}`);
  let failed = false;
  for (const [label, cmd, args] of PHASES[phase]) {
    const r = run(label, cmd, args.map((a) => a.replace("{id}", id).replace("{allow}", allow)));
    console.log(r.text);
    if (!r.ok) { failed = true; if (phase !== "build-check") break; } // build-check runs every check, so one fix sees them all
  }
  if (failed && phase !== "build-check") { console.log("NEXT: fix what failed above, then run this phase again."); process.exit(1); }
  console.log("NEXT:\n" + next(phase, id).map((l) => "  " + l).join("\n"));
  process.exit(failed ? 1 : 0);
}

function selfTest() {
  for (const p of Object.keys(PHASES)) {
    const n = next(p, "maths-x-1");
    assert.ok(Array.isArray(n) && n.length, `${p} has a next action`);
    assert.ok(!n.join("\n").includes("undefined"), `${p}: no unfilled text`);
    for (const [, , args] of PHASES[p]) for (const a of args) if (a.startsWith("scripts/") || a.startsWith("tests/lessons")) assert.ok(fs.existsSync(abs(a)), `${a} exists`);
  }
  assert.match(next("build-prep", "maths-x-1").join("\n"), /_build\/maths-x-1\/bundle-build\.md/);
  assert.deepEqual(schemeImages("maths-x-1"), [], "no outline: no scheme images, and no throw");
  const ok = run("echo", "node", ["-e", "console.log('a\\nb\\nc')"]);
  assert.ok(ok.ok && ok.text.endsWith("    b\n    c"), ok.text);
  const bad = run("boom", "node", ["-e", "console.error('why'); process.exit(3)"]);
  assert.ok(!bad.ok && bad.text.includes("why") && bad.text.startsWith("FAIL boom"), bad.text);
  console.log("self-test ok");
}

if (require.main === module) {
  if (process.argv[2] === "--self-test") selfTest(); else main(process.argv.slice(2));
}
