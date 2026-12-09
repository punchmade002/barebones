// Bear's chat logic with no HTTP in it, so tests/bear-chat.test.ts can drive it against PGlite and a fake model.
// index.ts wires it to Supabase and the Claude API.

export type Row = { id: string; kind: string; title: string; body: string; total?: number };
export type Rpc = (fn: string, args: Record<string, unknown>) => Promise<Row[]>;
export type Block = { type: string; [key: string]: unknown };
export type Msg = { role: "user" | "assistant"; content: string | Block[] };
export type ModelReply = { content: Block[]; stop_reason: string; usage?: Record<string, unknown> };
export type CallModel = (messages: Msg[], lastStep: boolean) => Promise<ModelReply>;
// minutes: Crunch study time for a full first pass (40 words a minute); level: the lowest written-paper % at which any
// of its points is needed (lower = worth more); cram: [level, minutes] per point, lowest level first. Absent for
// subsections with no Crunch points.
export type CourseMap = {
  chapters: { id: string; title: string; subsections: { id: string; title: string; minutes?: number; level?: number | null; cram?: [number, number][] }[] }[];
};
export type StudyData = {
  progressByOutcome?: Record<string, number>;
  learnedByOutcome?: Record<string, string[]>;
  viewedNotesByChapter?: Record<string, boolean>;
  testHistory?: { at?: number; subjectId?: string; label?: string; percent?: number }[];
  onboarding?: { levels?: Record<string, string> } | null;
  // planner.js answers and plan-week.js's week; only the parts Bear reads are typed
  planIntake?: { now?: Record<string, number>; goal?: Record<string, number>; outline?: { bySubject?: { id: string; title: string; minutes: number }[] } } | null;
  studyPlan?: {
    from: string; to: string;
    sessions: { id: string; date: string; subjectTitle: string; title: string; minutes: number; kind: string; when?: string }[];
    marks?: Record<string, { done?: string; skipped?: boolean; moved?: string }>; // plan-week.js setMark
    last?: { done: number; planned: number } | null;
  } | null;
};

// Today in Ireland, where the students are (the function runs on UTC).
export const irishToday = (now = new Date()) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Dublin" }).format(now);

// The student's goals and this week's sessions with what's done and missed, so Bear can answer "what should I do?"
// from the plan and ask about missed sessions (BEAR.md "Missed sessions"). Status rules as plan-week.js statusOf.
export function planText(data: StudyData, today = irishToday()): string {
  const intake = data.planIntake, plan = data.studyPlan;
  if (!intake?.outline?.bySubject?.length) return "No study plan yet: they haven't done the planner questions.";
  const grade = (id: string, n?: number) => (n ? `${data.onboarding?.levels?.[id] === "ordinary" ? "O" : "H"}${n}` : "not sure");
  const lines = ["Goals (now, goal, minutes a week): " + intake.outline.bySubject
    .map((s) => `${s.title} ${grade(s.id, intake.now?.[s.id])} to ${grade(s.id, intake.goal?.[s.id])}, ${s.minutes}`).join("; ")];
  if (!plan?.sessions?.length) return lines.join("\n");
  const status = (s: (typeof plan.sessions)[number]) => {
    const m = plan.marks?.[s.id] || {};
    if (m.done) return "done";
    if (m.skipped) return "skipped";
    const day = m.moved || s.date;
    return day < today ? "MISSED" : m.moved ? (day === today ? "catch-up today" : `moved to ${day}`) : day === today ? "today" : "";
  };
  const done = plan.sessions.filter((s) => plan.marks?.[s.id]?.done).length;
  const missed = plan.sessions.filter((s) => status(s) === "MISSED").length;
  lines.push(`This week's plan, ${plan.from} to ${plan.to}; today is ${today}. ${done} of ${plan.sessions.length} done` +
    `${missed ? `, ${missed} missed and not yet picked (do today or skip, on the home screen)` : ""}.` +
    `${plan.last ? ` Last week: ${plan.last.done} of ${plan.last.planned} done.` : ""}`);
  const byDate: Record<string, string[]> = {};
  for (const s of plan.sessions) {
    const st = status(s);
    (byDate[s.date] ||= []).push(`${s.subjectTitle}: ${s.title}, ${s.minutes}m${s.when ? `, ${s.when.toLowerCase()}` : ""}${st ? ` [${st}]` : ""}`);
  }
  for (const [date, list] of Object.entries(byDate)) lines.push(`${date} ${new Date(`${date}T12:00:00Z`).toUTCString().slice(0, 3)}: ${list.join("; ")}`);
  return lines.join("\n");
}

export const MODEL = "claude-haiku-5-5"; // the bear-sim simulator (scripts/bear-sim) uses this too
const KINDS = ["note", "flashcard", "practice", "exam", "mcq", "exam-guide"];
const MAX_TOOL_CHARS = 12000; // about 3k tokens per lookup: a whole chapter would be tens of thousands
export const MAX_STEPS = 5; // model calls per student message; the last one may not use tools
export const REFUSED = "I can't help with that one. Ask me something about your course?";
export const LOST = "I lost the thread looking that up. Ask me again, a bit more specific?";

const kindsProp = {
  type: "array",
  items: { type: "string", enum: KINDS },
  description: "Only these kinds: note, flashcard, practice (written question + model answer), exam (past-paper part with " +
    "marks, scheme and model answer), mcq (quick check), exam-guide (exam-day tips).",
};

// Order and wording are fixed: any change here re-writes the prompt cache.
export const TOOLS = [
  {
    name: "search",
    description: "Keyword search over this subject's notes, flashcards, practice questions, quick checks, past exam parts and " +
      "exam tips. Use 2 to 4 key terms (e.g. 'osmosis visking investigation'), never the student's whole sentence. " +
      "Returns the best matches, each with its id.",
    input_schema: {
      type: "object",
      properties: {
        keywords: { type: "string" },
        kinds: { ...kindsProp, description: kindsProp.description + " Leave out to search everything." },
        old_course: { type: "boolean", description: "Include past-paper parts that are off the current course. Only if the student asks." },
      },
      required: ["keywords"],
      additionalProperties: false,
    },
  },
  {
    name: "get_section",
    description: "Everything filed under one id: a chapter (bio13) or subsection (bio13-s3) from the course map, or a point " +
      "or chunk id from a result. Returns notes only unless you pass kinds. Long sections come in pages: call again with skip.",
    input_schema: {
      type: "object",
      properties: {
        id: { type: "string" },
        kinds: { ...kindsProp, description: kindsProp.description + " Default: note." },
        skip: { type: "integer", minimum: 0 },
      },
      required: ["id"],
      additionalProperties: false,
    },
  },
  {
    name: "get_progress",
    description: "This student's record in this subject: per subsection a level from 0 to 3 (each passed test adds 1), " +
      "flashcards learned, which chapters' notes they've opened, and their last tests. Check it before suggesting what to " +
      "study. Any number you tell the student about their progress must come from here.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "show_support_card",
    description: "Show the app's support card: fixed, checked Irish helplines (emergency, text and phone lines). Use it " +
      "only when a student is really struggling: first, before anything else, if they mention self-harm, suicide, abuse " +
      "or being in danger, and when distress or low mood goes beyond ordinary exam stress. Not for exam nerves, a bad " +
      "day or jokes ('kms lol'). Never write phone numbers yourself: this card has them.",
    input_schema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "show_checklist",
    description: "Show a checklist the student can tick off in the chat: steps they'll actually do, in order (a revision " +
      "routine, how to answer a question type, what to bring to an exam). Not for facts or explanations. The steps go " +
      "here instead of in your reply; one line of reply to introduce it is enough.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Short, e.g. 'Tonight: enzymes'." },
        items: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 10, description: "One action each, under 140 characters." },
      },
      required: ["title", "items"],
      additionalProperties: false,
    },
  },
  {
    name: "show_chart",
    description: "Show one of the app's charts in the chat, drawn from the student's own saved data (never numbers you " +
      "write): 'scores' = their test results in this subject over time; 'week' = this week's plan, minutes done against " +
      "planned per subject; 'chapters' = how far they are through each chapter of this subject. Use it when they ask how " +
      "they're doing or how their week is going. Call get_progress too if you'll talk about the numbers.",
    input_schema: {
      type: "object",
      properties: { chart: { type: "string", enum: ["scores", "week", "chapters"] } },
      required: ["chart"],
      additionalProperties: false,
    },
  },
  {
    name: "plan_cram",
    description: "Fit chapters or subsections into the time a student actually has (a test tomorrow, one free hour): the " +
      "parts worth the most marks first, time kept back for recall and exam questions, and what to drop. Use it whenever " +
      "their time is less than the full study time, instead of telling them how long it 'takes'.",
    input_schema: {
      type: "object",
      properties: {
        ids: { type: "array", items: { type: "string" }, description: "Chapter or subsection ids from the course map." },
        minutes: { type: "integer", minimum: 10, maximum: 1440, description: "The time they have, in minutes." },
      },
      required: ["ids", "minutes"],
      additionalProperties: false,
    },
  },
];

// What the chat window draws under Bear's reply: a checklist he wrote, or a chart the browser draws from the student's
// own data (bear-chat.js), so the numbers are never the model's. readExtra checks the tool input; the simulator reuses it.
export type Extra = { type: "checklist"; title: string; items: string[] } | { type: "chart"; chart: "scores" | "week" | "chapters" };
export const MAX_EXTRAS = 3; // per reply
export function readExtra(name: string, input: Record<string, unknown>): Extra | null {
  const text = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);
  if (name === "show_checklist") {
    const items = (Array.isArray(input.items) ? input.items : []).map((i) => text(i, 140)).filter(Boolean).slice(0, 10);
    if (items.length < 2) throw new Error("a checklist needs at least two items");
    return { type: "checklist", title: text(input.title, 80) || "Checklist", items };
  }
  if (name === "show_chart") {
    const chart = String(input.chart);
    if (chart !== "scores" && chart !== "week" && chart !== "chapters") throw new Error("chart must be scores, week or chapters");
    return { type: "chart", chart };
  }
  return null;
}

// A cram plan, in code so the time adds up: the points worth the most marks (lowest "needed from", Crunch) across
// everything asked for, until the time runs out, with about a third kept for recall and exam questions (LEARNING.md 5
// and 35: testing beats rereading). Points come from the map's cram pairs; a map without them falls back to whole
// subsections.
export function planCram(map: CourseMap, ids: string[], minutes: number): string {
  const want = new Set(ids);
  const subs = map.chapters.flatMap((ch) => ch.subsections.filter((s) => want.has(ch.id) || want.has(s.id)));
  if (!subs.length) return "None of those ids are in the course map. Use chapter or subsection ids from it.";
  const points = subs.flatMap((s) => (s.cram?.length ? s.cram : s.minutes ? [[s.level ?? 100, s.minutes]] : [])
    .map(([level, min]) => ({ s, level, min })));
  const full = Math.round(points.reduce((t, p) => t + p.min, 0));
  const practice = Math.max(10, Math.round(minutes / 3 / 5) * 5);
  if (full <= minutes - practice) {
    return `Time: ${minutes} min. All of it fits (${full} min for a full first pass), with ${minutes - full} min left for ` +
      "recall and past exam questions. Take it in course order; no need to cut anything.";
  }
  let left = minutes - practice, top = 0;
  const got = new Map<string, number>();
  for (const p of points.sort((x, y) => x.level - y.level)) {
    if (p.min > left) break; // in value order: stop at the first that doesn't fit, so the cut-off below holds
    left -= p.min;
    top = p.level;
    got.set(p.s.id, (got.get(p.s.id) || 0) + p.min);
  }
  const round = (n: number) => Math.max(1, Math.round(n));
  const byValue = [...subs].filter((s) => got.has(s.id))
    .sort((x, y) => (x.level ?? 101) - (y.level ?? 101));
  const total = (s: (typeof subs)[number]) => (s.cram?.length ? s.cram.reduce((t, [, m]) => t + m, 0) : s.minutes || 0);
  const out = [
    `Time: ${minutes} min. A full first pass would be ${full} min, so this is a cram of the points worth most marks.`,
    byValue.length
      ? `Learn, in this order (${round(minutes - practice - left)} min), only the points marked most important in each (Crunch):\n` +
        byValue.map((s) => `${s.id} ${s.title}: ${round(got.get(s.id)!)} of ${round(total(s))} min`).join("\n")
      : "Not even one point fits: spend it all on recall of what they already know.",
    `That covers every point in these chapters needed to aim for about ${Math.round(top)}% on the paper.`,
    `Then ${Math.round(practice + left)} min: notes closed, write out what they remember of each, check, and one past exam question on the top topic.`,
  ];
  const dropped = subs.filter((s) => !got.has(s.id) && total(s));
  if (dropped.length) out.push(`Left out entirely (worth fewer marks): ${dropped.map((s) => `${s.id} ${s.title}`).join("; ")}`);
  return out.join("\n");
}

export function formatRows(rows: Row[], skip = 0): string {
  if (!rows.length) return "Nothing found.";
  let out = "";
  let shown = 0;
  for (const r of rows) {
    const piece = `[${r.id}] ${r.kind}: ${r.title}\n${r.body}\n\n`;
    if (shown && out.length + piece.length > MAX_TOOL_CHARS) break;
    out += piece.slice(0, MAX_TOOL_CHARS);
    shown++;
  }
  out = out.trimEnd();
  const paged = rows[0].total !== undefined;
  const rest = (paged ? rows[0].total! - skip : rows.length) - shown;
  if (rest <= 0) return out;
  return out + (paged ? `\n\n(${rest} more: call again with skip=${skip + shown})` : `\n\n(${rest} more matches cut for length: narrow the keywords)`);
}

export async function runTool(
  name: string,
  input: Record<string, unknown>,
  ctx: { subject: string; rpc: Rpc; progress: () => Promise<string>; support?: () => void; map?: CourseMap; show?: (e: Extra) => boolean },
): Promise<string> {
  const kinds = Array.isArray(input.kinds) ? input.kinds.filter((k) => KINDS.includes(k as string)) : [];
  if (name === "search") {
    const q = String(input.keywords ?? "").slice(0, 200);
    if (!q.trim()) throw new Error("keywords is empty");
    return formatRows(await ctx.rpc("kb_search", { q, subj: ctx.subject, kinds: kinds.length ? kinds : null, n: 8, old_course: input.old_course === true }));
  }
  if (name === "get_section") {
    const ref = String(input.id ?? "");
    if (!/^[\w.-]{1,120}$/.test(ref)) throw new Error("id must be an id from the course map or a result");
    const skip = Math.max(0, Math.floor(Number(input.skip) || 0));
    return formatRows(await ctx.rpc("kb_section", { ref, subj: ctx.subject, kinds: kinds.length ? kinds : ["note"], skip, old_course: false }), skip);
  }
  if (name === "get_progress") return await ctx.progress();
  const extra = readExtra(name, input);
  if (extra) {
    if (ctx.show && !ctx.show(extra)) return `Not shown: ${MAX_EXTRAS} per reply at most.`;
    return extra.type === "checklist"
      ? "The checklist is showing in the chat with tick boxes. Don't write its steps again; a line to introduce it is enough."
      : "The chart is showing in the chat. Don't read all its numbers out; say what stands out, if anything.";
  }
  if (name === "plan_cram") {
    const ids = Array.isArray(input.ids) ? input.ids.map(String).filter((id) => /^[\w.-]{1,120}$/.test(id)).slice(0, 40) : [];
    const minutes = Math.round(Number(input.minutes));
    if (!ids.length || !(minutes >= 10 && minutes <= 1440)) throw new Error("ids (course map ids) and minutes (10 to 1440) are needed");
    if (!ctx.map) throw new Error("the course map isn't loaded");
    return planCram(ctx.map, ids, minutes);
  }
  if (name === "show_support_card") {
    ctx.support?.();
    return "The support card is showing in the chat (it may sit above or below your reply, so don't say where). Don't repeat its numbers.";
  }
  throw new Error(`no tool called ${name}`);
}

// shortcut: chapter/subsection levels only; per-point scores arrive with step 3 (Mastery).
export function progressText(data: StudyData | null, map: CourseMap, subject: string): string {
  if (!data) return "No saved progress: this student hasn't studied while signed in.";
  const levels = data.progressByOutcome || {};
  const learned = data.learnedByOutcome || {};
  const viewed = data.viewedNotesByChapter || {};
  const lines = ["Per subsection: L = level 0-3 (each passed test adds 1), cards = flashcards learned. Subsections not listed are untouched."];
  for (const ch of map.chapters) {
    const subs = ch.subsections.flatMap((s) => {
      const level = levels[s.id] || 0;
      const cards = (learned[s.id] || []).length;
      return level || cards ? [`${s.id} L${level}${cards ? ` ${cards} cards` : ""}`] : [];
    });
    lines.push(`${ch.id} ${ch.title}: notes ${viewed[ch.id] ? "opened" : "not opened"}; ${subs.length ? subs.join(", ") : "nothing tested"}`);
  }
  const tests = (data.testHistory || []).filter((t) => t.subjectId === subject).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 5);
  lines.push(tests.length
    ? "Last tests: " + tests.map((t) => `${new Date(t.at || 0).toISOString().slice(0, 10)} ${t.label || "test"} ${t.percent ?? "?"}%`).join("; ")
    : "No tests taken in this subject.");
  lines.push(planText(data));
  return lines.join("\n");
}

// A refused exchange is left out of what the model sees (it tends to keep refusing); the chat window still shows it.
// Only Bear's refusal and the student message just before it go, so the turns still alternate. null when nothing
// usable is left, or the last message isn't the student's.
export function dropRefused<T extends { role: string; content: unknown }>(msgs: T[]): T[] | null {
  const refused = (m?: T) => m?.role === "assistant" && m.content === REFUSED;
  const kept = msgs.filter((m, i) => !refused(m) && !(m.role === "user" && refused(msgs[i + 1])));
  while (kept.length && kept[0].role !== "user") kept.shift(); // the API wants a student message first
  return kept.length && kept[kept.length - 1].role === "user" ? kept : null;
}

const textOf = (content: Block[]) => content.filter((b) => b.type === "text").map((b) => b.text as string).join("").trim();

// One student message: call the model, run any tools it asks for, repeat until it answers.
export async function runChat(history: Msg[], callModel: CallModel, tool: (name: string, input: Record<string, unknown>) => Promise<string>) {
  const messages = [...history];
  const usage: Record<string, number> = {};
  for (let step = 1; ; step++) {
    const res = await callModel(messages, step === MAX_STEPS);
    for (const [k, v] of Object.entries(res.usage || {})) if (typeof v === "number") usage[k] = (usage[k] || 0) + v;
    if (res.stop_reason === "refusal") return { reply: REFUSED, usage, steps: step };
    if (res.stop_reason !== "tool_use" || step >= MAX_STEPS) return { reply: textOf(res.content) || LOST, usage, steps: step };
    // The whole reply goes back, thinking blocks included: the API checks they come back unchanged.
    messages.push({ role: "assistant", content: res.content });
    const calls = res.content.filter((b) => b.type === "tool_use");
    // Every result in one user message, failures included, so parallel calls keep working.
    messages.push({
      role: "user",
      content: await Promise.all(calls.map(async (b) => {
        try {
          return { type: "tool_result", tool_use_id: b.id, content: await tool(b.name as string, (b.input || {}) as Record<string, unknown>) };
        } catch (e) {
          return { type: "tool_result", tool_use_id: b.id, content: String((e as Error)?.message || e), is_error: true };
        }
      })),
    });
  }
}
