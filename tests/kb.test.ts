// Bear's knowledge map SQL (supabase/kb.sql), run on PGlite (Postgres in WebAssembly).
//     deno test -A tests/kb.test.ts
import { PGlite } from "npm:@electric-sql/pglite";

const assert = (ok: unknown, msg: string) => { if (!ok) throw new Error(msg); };

async function db() {
  const pg = new PGlite();
  await pg.exec("create role anon; create role authenticated; create role service_role;");
  await pg.exec(Deno.readTextFileSync(new URL("../supabase/kb.sql", import.meta.url)));
  const rows = [
    ["bio13-s1.0", "note", "bio13", ["bio13-s1"], ["bio13-s1.0.b", "bio13-s1.0.0"], 0, "Enzymes as catalysts: what enzymes do",
      "Enzymes are biological catalysts. They speed up reactions without being used up."],
    // Says "enzyme" many times but never "catalyst": must rank below the chunk with both words.
    ["bio13-s3.0", "note", "bio13", ["bio13-s3"], ["bio13-s3.0.b"], 1000, "Investigation: rate of enzyme activity",
      "Enzyme enzyme enzyme. The enzyme rate depends on the enzyme and the enzyme substrate."],
    ["bio13-s1.k0", "flashcard", "bio13", ["bio13-s1"], [], 500, "Catalyst", "A substance that speeds up a reaction."],
    ["biology-guide.1", "exam-guide", null, [], [], 300000, "Question 1: timing", "About 25 minutes for 50 marks."],
    // Filed under chapter bio8 but also tagged to a bio13 subsection.
    ["biology-pp-2019-higher-q7.b", "exam", "bio8", ["bio8-s1", "bio13-s1"], [], 100000, "2019 Higher Q7 (b)",
      "Q: Name the catalyst in this reaction."],
    ["biology-pp-2016-higher-q5.a", "exam", "bio13", ["bio13-s1"], [], 100100, "2016 Higher Q5 (a) (old course)",
      "Not on the current course.\nQ: Describe how a catalyst is immobilised.", { offSpec: true }],
  ];
  for (const [id, kind, ch, subs, pts, ord, title, body, meta] of rows) {
    await pg.query(
      `insert into public.kb_chunks (id, subject, kind, chapter_id, subsection_ids, point_ids, ord, title, body, meta, hash)
       values ($1, 'biology', $2, $3, $4, $5, $6, $7, $8, $9, 'h')`,
      [id, kind, ch, subs, pts, ord, title, body, meta ?? {}],
    );
  }
  return pg;
}

Deno.test("search puts chunks with every word first, then any word", async () => {
  const pg = await db();
  const r = await pg.query<{ id: string }>(`select id from public.kb_search('enzyme catalyst', 'biology')`);
  const ids = r.rows.map((x) => x.id);
  assert(ids[0] === "bio13-s1.0", `all-words chunk first, got ${ids}`);
  assert(ids.includes("bio13-s3.0") && ids.includes("bio13-s1.k0"), `any-word chunks still found, got ${ids}`);
  const neg = await pg.query<{ id: string }>(`select id from public.kb_search('catalyst -enzyme', 'biology', array['note', 'flashcard'])`);
  assert(neg.rows.length === 2, `"-word" is ignored, not turned into "or not word": ${neg.rows.map((x) => x.id)}`);
  const none = await pg.query(`select id from public.kb_search('the', 'biology')`);
  assert(none.rows.length === 0, "a stopword-only query finds nothing rather than failing");
});

Deno.test("old-course exam parts are hidden unless asked for", async () => {
  const pg = await db();
  const ids = async (sql: string) => (await pg.query<{ id: string }>(sql)).rows.map((x) => x.id);
  const hidden = await ids(`select id from public.kb_search('immobilised', 'biology')`);
  assert(hidden.length === 0, `old course hidden by default: ${hidden}`);
  const shown = await ids(`select id from public.kb_search('immobilised', 'biology', null, 8, true)`);
  assert(shown.length === 1, "old course shown when asked");
  const section = await ids(`select id from public.kb_section('bio13-s1', 'biology', array['exam'])`);
  assert(JSON.stringify(section) === JSON.stringify(["biology-pp-2019-higher-q7.b"]), `section hides old course: ${section}`);
});

Deno.test("search filters by kind and subject", async () => {
  const pg = await db();
  const r = await pg.query<{ kind: string }>(`select kind from public.kb_search('enzyme catalyst', 'biology', array['flashcard'])`);
  assert(r.rows.length === 1 && r.rows[0].kind === "flashcard", "only flashcards");
  const other = await pg.query(`select id from public.kb_search('enzyme', 'chemistry')`);
  assert(other.rows.length === 0, "other subjects see nothing");
});

Deno.test("section finds by chapter, subsection, point or id, in note order", async () => {
  const pg = await db();
  const ids = async (ref: string) =>
    (await pg.query<{ id: string }>(`select id from public.kb_section($1, 'biology')`, [ref])).rows.map((x) => x.id);
  assert(JSON.stringify(await ids("bio13")) === JSON.stringify(["bio13-s1.0", "bio13-s3.0", "bio13-s1.k0", "biology-pp-2019-higher-q7.b"]),
    `notes first, then flashcards, then exam parts tagged to the chapter: ${await ids("bio13")}`);
  const paged = await pg.query<{ id: string }>(`select id from public.kb_section('bio13', 'biology', null, 2)`);
  assert(paged.rows[0].id === "bio13-s1.k0", "skip pages through");
  const t = await pg.query<{ total: number }>(`select total from public.kb_section('bio13', 'biology', array['note'])`);
  assert(t.rows.length === 2 && t.rows[0].total === 2, "total counts every match");
  assert(JSON.stringify(await ids("bio13-s1")) === JSON.stringify(["bio13-s1.0", "bio13-s1.k0", "biology-pp-2019-higher-q7.b"]), "subsection");
  assert(JSON.stringify(await ids("bio13-s1.0.0")) === JSON.stringify(["bio13-s1.0"]), "point id finds its block");
});

Deno.test("prune deletes what the import dropped, and refuses to empty a subject", async () => {
  const pg = await db();
  const n = await pg.query<{ n: number }>(`select public.kb_prune('biology', array['bio13-s1.0', 'bio13-s1.k0']) as n`);
  assert(n.rows[0].n === 4, "four stale chunks removed");
  let refused = false;
  try { await pg.query(`select public.kb_prune('biology', '{}')`); } catch { refused = true; }
  assert(refused, "empty keep list refused");
});
