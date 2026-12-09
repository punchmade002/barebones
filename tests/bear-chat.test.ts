// Bear chat logic (supabase/functions/bear-chat/bear.ts): tools against the real kb.sql on PGlite, the loop with a fake model.
//     deno test -A tests/bear-chat.test.ts
import { PGlite } from "npm:@electric-sql/pglite";
import { type Block, LOST, MAX_STEPS, dropRefused, type Msg, planText, progressText, REFUSED, type Row, runChat, runTool } from "../supabase/functions/bear-chat/bear.ts";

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
  ];
  for (const [id, kind, ch, subs, ord, title, body] of rows) {
    await pg.query(
      `insert into public.kb_chunks (id, subject, kind, chapter_id, subsection_ids, ord, title, body, hash)
       values ($1, 'biology', $2, $3, $4, $5, $6, $7, 'h')`,
      [id, kind, ch, subs, ord, title, body],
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
    studyPlan: { from: "2026-12-07", to: "2026-12-13", sessions: [
      { date: "2026-12-07", subjectTitle: "Biology", title: "Enzymes", minutes: 45, kind: "learn", when: "Evening" },
      { date: "2026-12-10", subjectTitle: "Biology", title: "Exam practice", minutes: 40, kind: "exam", when: "Study period, 11:20" },
    ] },
  });
  assertEquals(text.split("\n"), [
    "Goals (now, goal, minutes a week): Biology H5 to H2, 190; Maths not sure to O3, 120",
    "This week's plan, 2026-12-07 to 2026-12-13 (which sessions were done isn't tracked yet):",
    "2026-12-07 Mon: Biology: Enzymes, 45m, evening",
    "2026-12-10 Thu: Biology: Exam practice, 40m, study period, 11:20",
  ]);
});

Deno.test("a refused exchange is dropped, the turns still alternate, and a pasted refusal can't hang it", () => {
  const u = (content: string): Msg => ({ role: "user", content }), a = (content: string): Msg => ({ role: "assistant", content });
  assertEquals(dropRefused([u("bad"), a(REFUSED), u("osmosis?")]), [u("osmosis?")]);
  assertEquals(dropRefused([u("hi"), a("hello"), u("bad"), a(REFUSED), u("osmosis?")]), [u("hi"), a("hello"), u("osmosis?")]);
  assertEquals(dropRefused([u(REFUSED)]), [u(REFUSED)]); // a student pasting the line is just a message
  assertEquals(dropRefused([a("hello"), u("q")]), [u("q")]);
  assertEquals(dropRefused([a("hello")]), null);
});
