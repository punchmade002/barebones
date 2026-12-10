// Bear chat logic (supabase/functions/bear-chat/bear.ts): tools against the real kb.sql on PGlite, the loop with a fake model.
//     deno test -A tests/bear-chat.test.ts
import { PGlite } from "npm:@electric-sql/pglite";
import { type Block, LOST, MAX_STEPS, dropRefused, guideSteps, irishToday, type Msg, planCram, planText, readExtra, progressText, REFUSED, type Row, runChat, runTool } from "../supabase/functions/bear-chat/bear.ts";

const assert = (ok: unknown, msg: string) => { if (!ok) throw new Error(msg); };
const assertEquals = (a: unknown, b: unknown) => assert(JSON.stringify(a) === JSON.stringify(b), `${JSON.stringify(a)}\n!==\n${JSON.stringify(b)}`);

async function kb() {
  const pg = new PGlite();
  await pg.exec("create role anon; create role authenticated; create role service_role;");
  await pg.exec(Deno.readTextFileSync(new URL("../supabase/kb.sql", import.meta.url)));
  const rows: [string, string, string, string[], number, string, string][] = [
    ["bio13-s1.0", "note", "bio13", ["bio13-s1"], 0, "Enzymes as catalysts", "Enzymes are biological catalysts."],
    ["bio13-s1.1", "note", "bio13", ["bio13-s1"], 1, "Active site", "The substrate fits the active site."],
    ["bio13-s1.k0", "flashcard", "bio13", ["bio13-s1"], 500, "Catalyst", "A substance that speeds up a reaction."],
    ["biology-pp-2015-higher-q7.a.i", "exam", "bio13", ["bio13-s1"], 0, "2015 Higher Q7 (a)(i)", "Marking scheme: DNA and protein"],
    ["biology-pp-2015-higher-q7.b", "exam", "bio13", ["bio13-s1"], 1, "2015 Higher Q7 (b)", "Marking scheme: salt clumps the DNA"],
    ["biology-pp-2015-higher-q70.a", "exam", "bio13", ["bio13-s1"], 2, "Not this one", "Marking scheme: other"],
    ["biology-pp-2015-higher-q7.c", "exam", "bio13", ["bio13-s1"], 3, "2015 Higher Q7 (c)", "Off the course now"],
  ];
  for (const [id, kind, ch, subs, ord, title, body] of rows) {
    await pg.query(
      `insert into public.kb_chunks (id, subject, kind, chapter_id, subsection_ids, ord, title, body, hash, meta)
       values ($1, 'biology', $2, $3, $4, $5, $6, $7, 'h', $8)`,
      [id, kind, ch, subs, ord, title, body, { offSpec: id.endsWith("q7.c") }],
    );
  }
  // Named arguments, the way PostgREST calls /rpc/<fn>.
  return (fn: string, args: Record<string, unknown>) => {
    const keys = Object.keys(args);
    return pg.query<Row>(`select * from public.${fn}(${keys.map((k, i) => `${k} => $${i + 1}`).join(", ")})`, keys.map((k) => args[k]))
      .then((r) => r.rows);
  };
}

Deno.test("search and get_section return chunks with ids; get_section defaults to notes", async () => {
  const rpc = await kb();
  const ctx = { subject: "biology", rpc, progress: () => Promise.resolve("") };
  const found = await runTool("search", { keywords: "catalyst" }, ctx);
  assert(found.includes("[bio13-s1.0] note: Enzymes as catalysts") && found.includes("[bio13-s1.k0] flashcard"), found);
  const section = await runTool("get_section", { id: "bio13" }, ctx);
  assert(section.includes("bio13-s1.0") && section.includes("bio13-s1.1") && !section.includes("flashcard"), section);
  const cards = await runTool("get_section", { id: "bio13-s1", kinds: ["flashcard", "bogus"] }, ctx);
  assert(cards.startsWith("[bio13-s1.k0]"), cards);
  const paged = await runTool("get_section", { id: "bio13", skip: 1 }, ctx);
  assert(paged.startsWith("[bio13-s1.1]"), paged);
  assert(await runTool("search", { keywords: "photosynthesis" }, ctx) === "Nothing found.", "no match says so");
  let shown = false;
  await runTool("show_support_card", {}, { ...ctx, support: () => shown = true });
  assert(shown, "the support tool raises the flag the app shows the card on");
  // A whole exam question by its id (Bear marking typed answers): every part, and not q70's.
  const q = await runTool("get_section", { id: "biology-pp-2015-higher-q7", kinds: ["exam"] }, ctx);
  assert(q.includes("q7.a.i") && q.includes("q7.b]") && q.includes("q7.c]") && !q.includes("q70"), q);
  assert(!(await runTool("get_section", { id: "bio13", kinds: ["exam"] }, ctx)).includes("q7.c]"), "a chapter leaves off-course parts out");
  let threw = false;
  await runTool("get_section", { id: "x'; drop table" }, ctx).catch(() => threw = true);
  assert(threw, "odd ids are refused before they reach SQL");
});

Deno.test("progress lists levels, cards, notes opened and this subject's tests, newest first", () => {
  const map = { chapters: [{ id: "bio13", title: "13. Enzymes", subsections: [{ id: "bio13-s1", title: "A" }, { id: "bio13-s2", title: "B" }] }] };
  const text = progressText({
    progressByOutcome: { "bio13-s1": 2 },
    learnedByOutcome: { "bio13-s1": ["c1", "c2"] },
    viewedNotesByChapter: { bio13: true },
    testHistory: [
      { at: Date.UTC(2026, 10, 1), subjectId: "biology", label: "Old", percent: 40 },
      { at: Date.UTC(2026, 11, 1), subjectId: "biology", label: "New", percent: 80 },
      { at: Date.UTC(2026, 11, 2), subjectId: "chemistry", label: "Chem", percent: 10 },
    ],
  }, map, "biology");
  assert(text.includes("bio13 13. Enzymes: notes opened; bio13-s1 L2 2 cards"), text);
  assert(!text.includes("bio13-s2"), "untouched subsections left out");
  assert(text.includes("2026-12-01 New 80%; 2026-11-01 Old 40%") && !text.includes("Chem"), text);
  assert(progressText(null, map, "biology").startsWith("No saved progress"), "no row");
});

const user: Msg[] = [{ role: "user", content: "what's a catalyst" }];

Deno.test("loop runs tools, sends every result back in one message, then answers", async () => {
  const seen: Msg[][] = [];
  const replies = [
    { stop_reason: "tool_use", content: [
      { type: "thinking", thinking: "", signature: "s" },
      { type: "tool_use", id: "a", name: "search", input: { keywords: "catalyst" } },
      { type: "tool_use", id: "b", name: "nope", input: {} },
    ], usage: { input_tokens: 10, cache_read_input_tokens: 5 } },
    { stop_reason: "end_turn", content: [{ type: "text", text: "Speeds a reaction up, isn't used up." }], usage: { input_tokens: 3 } },
  ];
  const out = await runChat(user, (m) => { seen.push(structuredClone(m)); return Promise.resolve(replies.shift()!); },
    (name) => name === "search" ? Promise.resolve("[x] note") : Promise.reject(new Error("no tool called nope")));
  assert(out.reply === "Speeds a reaction up, isn't used up." && out.steps === 2, JSON.stringify(out));
  assert(out.usage.input_tokens === 13 && out.usage.cache_read_input_tokens === 5, JSON.stringify(out.usage));
  const second = seen[1];
  assert((second[1].content as Block[])[0].type === "thinking", "assistant turn goes back whole");
  const results = second[2].content as Block[];
  assert(results.length === 2 && results[0].content === "[x] note" && results[1].is_error === true, JSON.stringify(results));
  assert(user.length === 1, "caller's history isn't mutated");
});

Deno.test("text beside a tool that shows something stays in the reply; text beside a lookup doesn't", async () => {
  const replies = [
    { stop_reason: "tool_use", content: [{ type: "text", text: "Let me check the notes." },
      { type: "tool_use", id: "a", name: "get_section", input: { id: "c1-s1" } }] },
    { stop_reason: "tool_use", content: [{ type: "text", text: "Q2 is wrong: evidence supports an idea, it never proves it." },
      { type: "tool_use", id: "b", name: "ask_questions", input: { questions: ["Can a theory be proven?"] } }] },
    { stop_reason: "end_turn", content: [{ type: "text", text: "Try the check below." }] },
  ];
  const out = await runChat(user, () => Promise.resolve(replies.shift()!), () => Promise.resolve("ok"));
  assertEquals(out.reply, "Q2 is wrong: evidence supports an idea, it never proves it.\n\nTry the check below.");
  const quiet = [
    { stop_reason: "tool_use", content: [{ type: "text", text: "Marked above." }, { type: "tool_use", id: "c", name: "show_chart", input: { chart: "week" } }] },
    { stop_reason: "end_turn", content: [] },
  ];
  assertEquals((await runChat(user, () => Promise.resolve(quiet.shift()!), () => Promise.resolve("ok"))).reply, "Marked above."); // no closing text is fine
  // A shown tool that failed or was refused doesn't keep its turn's text: the student never saw what it introduced.
  const failed = [
    { stop_reason: "tool_use", content: [{ type: "text", text: "Here's your checklist." }, { type: "tool_use", id: "d", name: "show_checklist", input: {} }] },
    { stop_reason: "end_turn", content: [{ type: "text", text: "Sorry, try again." }] },
  ];
  assertEquals((await runChat(user, () => Promise.resolve(failed.shift()!), () => Promise.reject(new Error("bad input")))).reply, "Sorry, try again.");
});

Deno.test("last step forbids tools; refusals and empty replies get fixed text", async () => {
  const lastFlags: boolean[] = [];
  const looping = await runChat(user, (_m, last) => {
    lastFlags.push(last);
    return Promise.resolve({ stop_reason: "tool_use", content: [{ type: "tool_use", id: "t", name: "search", input: {} }] });
  }, () => Promise.resolve(""));
  assert(lastFlags.length === MAX_STEPS && lastFlags.at(-1) === true && lastFlags.filter(Boolean).length === 1, String(lastFlags));
  assert(looping.reply === LOST, looping.reply);
  const refused = await runChat(user, () => Promise.resolve({ stop_reason: "refusal", content: [] }), () => Promise.resolve(""));
  assert(refused.reply === REFUSED, refused.reply);
});

Deno.test("Bear reads the goals and the week from the planner", () => {
  assertEquals(planText({}), "No study plan yet: they haven't done the planner questions.");
  const text = planText({
    onboarding: { levels: { maths: "ordinary" } },
    planIntake: { now: { biology: 5 }, goal: { biology: 2, maths: 3 },
      outline: { bySubject: [{ id: "biology", title: "Biology", minutes: 190 }, { id: "maths", title: "Maths", minutes: 120 }] } },
    studyPlan: { from: "2026-12-07", to: "2026-12-13", marks: { b: { done: "2026-12-07" }, c: { moved: "2026-12-09" } }, last: { done: 5, planned: 8 }, sessions: [
      { id: "a", date: "2026-12-07", subjectTitle: "Biology", title: "Enzymes", minutes: 45, kind: "learn", when: "Evening" },
      { id: "b", date: "2026-12-07", subjectTitle: "Maths", title: "Algebra", minutes: 45, kind: "learn", when: "Evening" },
      { id: "c", date: "2026-12-08", subjectTitle: "Maths", title: "Calculus", minutes: 30, kind: "learn" },
      { id: "d", date: "2026-12-10", subjectTitle: "Biology", title: "Exam practice", minutes: 40, kind: "exam", when: "Study period, 11:20" },
    ] },
  }, "2026-12-09");
  assertEquals(text.split("\n"), [
    "Goals (now, goal, minutes a week): Biology H5 to H2, 190; Maths not sure to O3, 120",
    "This week's plan, 2026-12-07 to 2026-12-13; today is 2026-12-09. 1 of 4 done, 1 missed and not yet picked (do today or skip, on the home screen). Last week: 5 of 8 done.",
    "2026-12-07 Mon: Biology: Enzymes, 45m, evening [MISSED]; Maths: Algebra, 45m, evening [done]",
    "2026-12-08 Tue: Maths: Calculus, 30m [catch-up today]",
    "2026-12-10 Thu: Biology: Exam practice, 40m, study period, 11:20",
  ]);
  assertEquals(irishToday(new Date("2026-12-09T23:30:00Z")), "2026-12-09"); // Dublin is UTC in winter
  assertEquals(irishToday(new Date("2026-06-09T23:30:00Z")), "2026-06-10"); // and UTC+1 in summer
});

Deno.test("a refused exchange is dropped, the turns still alternate, and a pasted refusal can't hang it", () => {
  const u = (content: string): Msg => ({ role: "user", content }), a = (content: string): Msg => ({ role: "assistant", content });
  assertEquals(dropRefused([u("bad"), a(REFUSED), u("osmosis?")]), [u("osmosis?")]);
  assertEquals(dropRefused([u("hi"), a("hello"), u("bad"), a(REFUSED), u("osmosis?")]), [u("hi"), a("hello"), u("osmosis?")]);
  assertEquals(dropRefused([u(REFUSED)]), [u(REFUSED)]); // a student pasting the line is just a message
  assertEquals(dropRefused([a("hello"), u("q")]), [u("q")]);
  assertEquals(dropRefused([a("hello")]), null);
});

Deno.test("a cram plan fits the time: the most valuable points across everything, time kept for recall", () => {
  const map = { chapters: [
    { id: "c1", title: "Cells", subsections: [
      { id: "c1-s1", title: "Membranes", minutes: 40, level: 30, cram: [[30, 20], [60, 20]] as [number, number][] },
      { id: "c1-s2", title: "Organelles", minutes: 60, level: 80, cram: [[80, 60]] as [number, number][] },
      { id: "c1-s3", title: "Acronyms" },
    ] },
    { id: "c2", title: "Enzymes", subsections: [{ id: "c2-s1", title: "Active site", minutes: 30, level: 10, cram: [[10, 15], [45, 15]] as [number, number][] }] },
  ] };
  const text = planCram(map, ["c1", "c2"], 90); // 30 kept for recall, 60 to learn
  assert(text.includes("A full first pass would be 130 min"), text);
  assert(text.indexOf("c2-s1 Active site: 30 of 30 min") < text.indexOf("c1-s1 Membranes: 20 of 40 min"), `value order: ${text}`);
  assert(text.includes("aim for about 45%"), `cut-off: ${text}`);
  assert(/Then 40 min: notes closed/.test(text), `30 recall + 10 unspent: ${text}`);
  assert(/Left out entirely[^]*c1-s2/.test(text), text);
  assert(planCram(map, ["c2"], 120).includes("All of it fits"), "plenty of time: no cram");
  assert(planCram(map, ["nope"], 60).startsWith("None of those ids"), "unknown ids");
});

Deno.test("checklists and charts are checked, capped, and drawn by the app", async () => {
  assertEquals(readExtra("show_checklist", { title: "  Tonight\n", items: ["Read notes", " ", "Flashcards", 7] }),
    { type: "checklist", title: "Tonight", items: ["Read notes", "Flashcards", "7"] });
  // Question boxes: trimmed, capped at 5 questions of 200 characters, and at least one.
  const qs = readExtra("ask_questions", { questions: ["  What is an enzyme?\n", "", "x".repeat(300), "a", "b", "c", "d"] });
  assertEquals(qs, { type: "questions", title: "Your answers", questions: ["What is an enzyme?", "x".repeat(200), "a", "b", "c"] });
  assertEquals(readExtra("ask_questions", { questions: ["Why?"], marking: "  Q1 right.\n\n\n\nQ2:   wrong,  it's never proven.\n" }),
    { type: "questions", title: "Your answers", questions: ["Why?"], marking: "Q1 right.\n\nQ2: wrong, it's never proven." });
  let noQs = false;
  try { readExtra("ask_questions", { questions: [" "] }); } catch { noQs = true; }
  assert(noQs, "no questions is refused");
  let threw = false;
  try { readExtra("show_checklist", { title: "x", items: ["only one"] }); } catch { threw = true; }
  assert(threw, "a one-item checklist is refused");
  threw = false;
  try { readExtra("show_chart", { chart: "pie" }); } catch { threw = true; }
  assert(threw, "only the app's three charts");
  assertEquals(readExtra("search", { keywords: "x" }), null);
  const shown: unknown[] = [];
  const ctx = { subject: "biology", rpc: () => Promise.resolve([]), progress: () => Promise.resolve(""), show: (e: unknown) => shown.length < 3 && Boolean(shown.push(e)) };
  for (let i = 0; i < 3; i++) await runTool("show_chart", { chart: "week" }, ctx);
  assertEquals(shown.length, 3);
  let refusedFourth = "";
  try { await runTool("show_chart", { chart: "week" }, ctx); } catch (e) { refusedFourth = String((e as Error).message); }
  assert(refusedFourth.startsWith("Not shown"), "the 4th is refused to Bear, as an error so its text isn't kept");
});

Deno.test("guided study: read, recall, cards per subsection, an exam question per chapter, then an end test", () => {
  const map = { chapters: [
    { id: "c1", title: "Cells", subsections: [
      { id: "c1-s1", title: "Membranes", minutes: 40, level: 30, cram: [[30, 20], [60, 20]] as [number, number][] },
      { id: "c1-s2", title: "Organelles", minutes: 60, level: 80, cram: [[80, 60]] as [number, number][] },
    ] },
    { id: "c2", title: "Enzymes", subsections: [{ id: "c2-s1", title: "Active site", minutes: 30, level: 10, cram: [[10, 15], [45, 15]] as [number, number][] }] },
  ] };
  const g = guideSteps(map, ["c2", "c1"]);
  if (typeof g === "string") throw new Error(g);
  assertEquals(g.steps.map((s) => `${s.kind}:${s.outcome || s.chapter}`), [
    "read:c2-s1", "recall:c2-s1", "cards:c2-s1", "exam:c2", // asked for c2 first
    "read:c1-s1", "recall:c1-s1", "cards:c1-s1", "read:c1-s2", "recall:c1-s2", "cards:c1-s2", "exam:c1", "test:c2",
  ]);
  assertEquals(g.steps.at(-1)!.outcomes, ["c2-s1", "c1-s1", "c1-s2"]);
  // A whole chapter starts at its first subsection, whatever its marks: 60 min is 9 for the end test and 51 left, all
  // of c1-s1 (40 + 7 recall and cards) fits, c1-s2 (67) doesn't, and c2's high-value point isn't jumped to.
  const learn = guideSteps(map, ["c1", "c2"], 60);
  if (typeof learn === "string") throw new Error(learn);
  assertEquals(learn.steps.map((s) => `${s.kind}:${s.outcome || s.chapter}:${s.minutes}`), [
    "read:c1-s1:40", "recall:c1-s1:3", "cards:c1-s1:4", "test:c1:9",
  ]);
  // Subsections named one by one keep the most-marks-first cut. 51 left: c2-s1's first point (15 + 7 recall and
  // cards), c1-s1's (20 + 7), then c2-s1's second (15) doesn't fit in the 2 left. No room for an exam question.
  const cram = guideSteps(map, ["c1-s1", "c1-s2", "c2-s1"], 60);
  if (typeof cram === "string") throw new Error(cram);
  assertEquals(cram.steps.map((s) => `${s.kind}:${s.outcome || s.chapter}:${s.minutes}`), [
    "read:c1-s1:20", "recall:c1-s1:3", "cards:c1-s1:4", "read:c2-s1:15", "recall:c2-s1:3", "cards:c2-s1:4", "test:c1:9",
  ]);
  assert(cram.title.includes("about 58 min"), cram.title);
  assert(cram.steps[0].text.includes("for 20 min"), "a cram says how long to read for");
  // The first subsection longer than the time still starts the lesson: it reads as far as the time goes.
  const short = guideSteps(map, ["c1"], 30); // 5 for the test, 25 left: 18 reading, 3 recall, 4 cards
  if (typeof short === "string") throw new Error(short);
  assertEquals(short.steps.map((s) => `${s.kind}:${s.outcome || s.chapter}:${s.minutes}`), ["read:c1-s1:18", "recall:c1-s1:3", "cards:c1-s1:4", "test:c1:5"]);
  const lots = guideSteps(map, ["c2"], 120); // 30 + 7 + 10 test = 47, so the full notes and an exam question fit
  if (typeof lots === "string") throw new Error(lots);
  assertEquals(lots.steps.map((s) => s.kind), ["read", "recall", "cards", "exam", "test"]);
  assert(lots.steps[0].text.includes("top to bottom"), "nothing cut: the whole subsection");
  assert(typeof guideSteps(map, ["nope"]) === "string", "unknown ids");
  // Interleaved ids still study a chapter in one go, with one exam question.
  const mixed = guideSteps(map, ["c1-s1", "c2-s1", "c1-s2"]);
  if (typeof mixed === "string") throw new Error(mixed);
  assertEquals(mixed.steps.filter((s) => s.kind === "exam").map((s) => s.chapter), ["c1", "c2"]);
  // A course too big for one lesson is cut at a whole subsection, and what's left is named.
  const big = { chapters: Array.from({ length: 8 }, (_, c) => ({ id: `k${c}`, title: `K${c}`,
    subsections: Array.from({ length: 3 }, (_, i) => ({ id: `k${c}-s${i}`, title: `S${i}`, minutes: 5 })) })) };
  const cut = guideSteps(big, ["k0", "k1", "k2", "k3", "k4", "k5", "k6", "k7"]);
  if (typeof cut === "string") throw new Error(cut);
  assert(cut.steps.length <= 40 && cut.dropped.length > 0, `${cut.steps.length} steps`);
  const lastTaught = cut.steps.at(-2)!;
  assert(lastTaught.kind === "exam" || lastTaught.kind === "cards", `ends on a whole subsection: ${lastTaught.kind}`);
  assertEquals(cut.steps.at(-1)!.outcomes!.length, new Set(cut.steps.filter((s) => s.kind === "read").map((s) => s.outcome)).size);
  // Rounded step minutes never add up past their time.
  for (const m of [17, 23, 31, 44, 59, 75]) {
    const g2 = guideSteps(map, ["c1", "c2"], m);
    if (typeof g2 !== "string") {
      assert(g2.steps.reduce((t, s) => t + s.minutes, 0) <= m, `${m} min`);
      // a cram step's text says the minutes it has
      for (const s of g2.steps) if (/for \d+ min/.test(s.text)) assert(s.text.includes(`for ${s.minutes} min`), s.text);
    }
  }
  const r = readExtra("guide_review", { outcome: "c1-s2", points: ["ribosomes"], example: true }, map);
  assertEquals(r, { type: "guide_review", chapter: "c1", outcome: "c1-s2", title: "Organelles", points: ["ribosomes"], example: true });
});
