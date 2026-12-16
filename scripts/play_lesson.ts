// Scripted play-through PLAN for a Bear lesson (LESSONS.md §17.3, COST_PLAYBOOK stage 13).
//
//   deno run -A scripts/play_lesson.ts <lesson-id> [--json] [--file lessons/x.js ...]
//   deno run -A scripts/play_lesson.ts --self-test
//
// Driving a browser needs Playwright (not installed, and no new dependencies), so this prints the plan instead:
// every tap, the answer to give, and which answers to get wrong on purpose. The browser pass (real mouse taps, phone
// width 390x844, light and dark, at http://localhost:<port>/app/<subject>/?lesson=<id>&bear=sim) follows the plan.
// Answers for typed steps and boxes are the "Model:" text in the step's note; where a note has none, the plan says so
// (marked "author": a person picks the answer from the note).
import { createContext, runInContext } from "node:vm";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const WRONG_TYPED = "I don't know";

type Opt = { text: string; right?: boolean; reply?: string };
type Step = { id: string; title?: string; part?: number; say?: string; unscored?: boolean; redo?: boolean; milestone?: string;
  visual?: { id: string; frame?: number }; img?: unknown; task?: { type: string; prompt?: string; options?: Opt[]; questions?: string[]; note?: string; title?: string; label?: string; teaches?: string[][] } };
type Row = { n: number; id: string; part?: number; kind: string; taps: number; visual?: string; flags: string[]; give?: string; wrong?: boolean; why?: string; replays?: string[] };

// Bear's taps: stageText in bear-chat.js splits `say` on blank lines; a choice with no prompt moves its closing question out.
export function taps(s: Step): number {
  const beats = (s.say || "").trim().split(/\n{2,}/).filter(Boolean);
  return Math.max(beats.length, 1);
}

// The model answer written in a note: after "Model:" / "Model answer(s):" up to the next sentence of instruction.
export function modelOf(note = ""): string | null {
  const m = note.match(/Model(?: answers?)?[:.]\s*([\s\S]*?)(?:[.;]?\s+If\s|[.;]?\s+Accept\b|$)/);
  return m ? m[1].trim().replace(/\s+/g, " ").slice(0, 300) : null;
}

export function plan(steps: Step[]): Row[] {
  const rows: Row[] = [];
  let choices = 0, typed = 0;
  const missed: string[] = [];
  steps.forEach((s, i) => {
    const t = s.task, flags = [s.unscored && "unscored", s.milestone && `milestone:${s.milestone}`, s.redo && "redo", s.img && "img"].filter(Boolean) as string[];
    const row: Row = { n: i + 1, id: s.id, part: s.part, kind: t?.type || "say-only", taps: taps(s), visual: s.visual ? `${s.visual.id}#${s.visual.frame || 1}` : undefined, flags };
    if (s.redo) row.replays = [...missed];
    if (t?.type === "choice" && t.options) {
      const right = t.options.findIndex((o) => o.right), scored = !s.unscored && right >= 0;
      let pick = right >= 0 ? right : 0;
      if (scored) { choices++; if (choices === 1 || choices % 5 === 0) { pick = t.options.findIndex((o) => !o.right); row.wrong = true; missed.push(s.id); } }
      row.give = `option ${pick + 1}: ${t.options[pick].text}`;
      row.why = scored ? (row.wrong ? "wrong on purpose: comes back in the redo round" : "right") : "unscored";
    } else if (t?.type === "type") {
      const scored = !s.unscored; if (scored) typed++;
      row.wrong = scored && typed === 2 || s.id === "exam";
      const model = modelOf(t.note);
      row.give = row.wrong ? WRONG_TYPED : model || "author: read the note";
      row.why = row.wrong ? "wrong on purpose: Bear should say [not yet] and not replay it" : model ? "model from the note" : "no Model: in the note";
      if (!model && !row.wrong) row.why += " (author)";
    } else if (t?.type === "questions") {
      const exam = s.id === "exam" || /^exam/.test(s.id);
      row.wrong = exam;
      const model = modelOf(t.note), n = t.questions?.length || 0;
      row.give = exam ? `${n} box(es): a one-line weak answer in each (Sonnet should mark low)` : `${n} box(es): ${model || "author: read the note"}`;
      row.why = exam ? "wrong on purpose: exam round" : model ? "model from the note" : "no Model: in the note (author)";
    } else if (t?.type === "next") row.give = `tap "${t.label || "Continue"}"`;
    rows.push(row);
  });
  return rows;
}

// The refresher run (LESSONS.md §23): the marked rounds and the exam in lesson order. Miss question 1 of the first
// round and give weak exam answers; the steps those questions link to (task.teaches) should play, nothing else.
// Null when some questions step has no teaches: then the player offers no refresher.
export function refresher(steps: Step[]): string[] | null {
  const boxes = steps.filter((s) => s.task?.type === "questions");
  if (!boxes.length || boxes.some((s) => !Array.isArray(s.task?.teaches) || s.task!.teaches!.length !== (s.task!.questions?.length || 0))) return null;
  const order = (ids: string[]) => steps.map((s) => s.id).filter((id) => ids.includes(id)).join(", ") || "nothing (no links)";
  return boxes.map((s, k) => {
    const t = s.task!.teaches!;
    if (s.id === "exam") return `${s.id}: weak answers in every box -> then plays ${order(t.flat())}; then the end card`;
    if (k === 0) return `${s.id}: question 1 wrong, the rest right -> then plays ${order(t[0] || [])}, then moves on`;
    return `${s.id}: every question right -> no re-teaching, moves on`;
  });
}

export function render(id: string, rows: Row[], steps: Step[]): string {
  const out = [`Play-through plan: ${id} (${rows.length} steps)`,
    "Setup: deno run -A scripts/bear-sim/server.ts ; open /app/<subject>/?lesson=" + id + "&bear=sim at 390x844, light then dark. Use real mouse taps, not .click().",
    "Check on every step: every tap shown, each diagram frame drawn, no console errors."];
  for (const r of rows) {
    out.push(`${String(r.n).padStart(2)}. ${r.id} [part ${r.part ?? "?"}] ${r.kind}, ${r.taps} tap(s)${r.visual ? `, visual ${r.visual}` : ""}${r.flags.length ? ` (${r.flags.join(", ")})` : ""}`);
    if (r.replays) out.push(`      redo round replays: ${r.replays.length ? r.replays.join(", ") : "nothing (no missed taps)"}`);
    if (r.give) out.push(`      give: ${r.give}${r.why ? `  -- ${r.why}` : ""}`);
  }
  const wrong = rows.filter((r) => r.wrong).map((r) => r.id);
  out.push(`Wrong on purpose: ${wrong.join(", ") || "none"}. Then check the end card.`);
  const rf = refresher(steps);
  if (!rf) out.push("Refresher: none (not every questions step has teaches, so Bear should not offer the choice).");
  else out.push("Refresher run (a second run: pick Refresher on Bear's screen before the stage opens):", ...rf.map((l) => "  " + l),
    "  never plays: the hook, the checks, half, before, close or any unscored step.");
  return out.join("\n");
}

function loadSteps(id: string | null, files: string[]): { id: string; steps: Step[] } {
  const window: Record<string, any> = {};
  const ctx = createContext({ window, location: { hostname: "test" }, sessionStorage: { getItem: () => null } });
  const run = (f: string) => runInContext(readFileSync(join(ROOT, f), "utf8"), ctx, { filename: f });
  if (!files.length) {
    run("lessons/index.js");
    const l = window.BarebonesLessons.LESSONS[id!];
    if (!l) throw new Error(`lesson "${id}" is not in lessons/index.js (wire it first, or pass --file)`);
    files = l.files.map((f: string) => f.replace(/^\.\//, "").replace(/\?.*$/, ""));
  }
  for (const f of files) run(f);
  const key = id && window.BEAR_LESSONS?.[id] ? id : Object.keys(window.BEAR_LESSONS || {})[0];
  if (!key) throw new Error("no lesson found in the files");
  return { id: key, steps: window.BEAR_LESSONS[key].steps };
}

function selfTest() {
  const steps: Step[] = [
    { id: "intro", part: 1, say: "a\n\nb", task: { type: "next", label: "Go" } },
    { id: "c1", part: 1, say: "x", task: { type: "choice", prompt: "?", options: [{ text: "A" }, { text: "B", right: true }, { text: "C" }] } },
    { id: "c2", part: 1, say: "x", task: { type: "choice", prompt: "?", options: [{ text: "A", right: true }, { text: "B" }, { text: "C" }] } },
    { id: "t1", part: 1, say: "x", task: { type: "type", prompt: "?", note: "Model: 22. If they say 52, correct." } },
    { id: "t2", part: 1, say: "x", task: { type: "type", prompt: "?", note: "Model: 5" } },
    { id: "before", part: 2, say: "x", redo: true, task: { type: "next" } },
    { id: "exam", part: 2, say: "x", task: { type: "questions", title: "E", questions: ["q"], note: "Model answers. 3.", teaches: [["t2", "c1"]] } },
  ];
  const r = plan(steps);
  const rf = refresher(steps);
  if (rf?.length !== 1 || !rf[0].includes("plays c1, t2")) throw new Error("self-test failed (refresher): " + JSON.stringify(rf));
  if (refresher([{ id: "round-1", task: { type: "questions", questions: ["q"] } }]) !== null) throw new Error("self-test failed: no teaches, no refresher");
  if (r[0].taps !== 2 || !r[1].wrong || r[2].wrong || r[3].give !== "22" || !r[4].wrong || r[5].replays?.join() !== "c1" || !r[6].wrong) throw new Error("self-test failed: " + JSON.stringify(r));
  console.log("self-test ok");
}

if (import.meta.main) {
  const a = Deno.args;
  if (a.includes("--self-test")) selfTest();
  else {
    const files: string[] = [];
    for (let i = 0; i < a.length; i++) if (a[i] === "--file") files.push(a[++i]);
    const id = a.find((x, i) => !x.startsWith("--") && a[i - 1] !== "--file") || null;
    if (!id && !files.length) { console.error("usage: play_lesson.ts <lesson-id> [--json] [--file f.js]"); Deno.exit(2); }
    try {
      const { id: lid, steps } = loadSteps(id, files), rows = plan(steps);
      console.log(a.includes("--json") ? JSON.stringify({ id: lid, steps: rows }, null, 1) : render(lid, rows, steps));
    } catch (e) { console.error((e as Error).message); Deno.exit(1); }
  }
}
