import { PGlite } from "npm:@electric-sql/pglite@0.2";
// Runs supabase/treehouse.sql in an in-memory Postgres; auth.uid() reads a session setting so tests can switch user.
const S = new URL("../supabase/", import.meta.url).pathname;

Deno.test("treehouse leaderboard: one score a day, one board for every subject, your place", async () => {
  const db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users (id uuid primary key default gen_random_uuid(), email text,
      email_confirmed_at timestamptz, created_at timestamptz default now(), raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;`);
  for (const f of ["schema.sql", "signup-fixes.sql", "treehouse.sql", "treehouse.sql"]) await db.exec(await Deno.readTextFile(S + f));
  const ok = (c: boolean, m: string) => { if (!c) throw new Error(m); };
  const fails = async (sql: string) => { try { await db.exec(sql); return false; } catch { return true; } };
  const today = (await db.query<any>(`select ((now() at time zone 'Europe/Dublin')::date)::text as d`)).rows[0].d;

  const ids: string[] = [];
  for (let n = 0; n < 8; n++) {
    await db.exec(`insert into auth.users (email, raw_user_meta_data) values ('u${n}@x.ie', '{"username":"user${n}"}')`);
    ids.push((await db.query<any>(`select id from public.profiles where username='user${n}'`)).rows[0].id);
  }
  const as = (uid: string) => db.exec(`select set_config('test.uid', '${uid}', false)`);
  const submit = async (subject: string, score: number, day = today) =>
    (await db.query<any>(`select public.submit_treehouse_score('${day}', '${subject}', ${score}) as saved`)).rows[0].saved;
  const board = async (subject: string, guest: number | null = null) =>
    (await db.query<any>(`select public.treehouse_leaderboard('${today}', '${subject}', ${guest ?? "null"}) as b`)).rows[0].b;

  await as("");
  ok(await fails(`select public.submit_treehouse_score('${today}', 'Biology', 100)`), "guests can't post scores");

  const scores = [300, 120, 480, 90, 600, 250, 410];
  const subjects = ["Biology", "Maths", "Biology", "Biology", "Maths", "French", "Biology"];
  for (let n = 0; n < scores.length; n++) { await as(ids[n]); ok(await submit(subjects[n], scores[n]) === true, `user${n} saved`); }
  await as(ids[0]);
  ok(await submit("Biology", 600) === false, "a second Biology score the same day is ignored");
  ok(await fails(`select public.submit_treehouse_score('${today}'::date - 2, 'Biology', 100)`), "old days are closed");
  ok(await fails(`select public.submit_treehouse_score('${today}'::date + 1, 'Biology', 100)`), "future days are closed");
  await as(ids[7]);
  ok(await fails(`select public.submit_treehouse_score('${today}', 'Biology', 601)`), "over 600 rejected");

  await as(ids[3]); // 90 points, last of seven
  const b = await board("Biology");
  ok(JSON.stringify(b.top.map((r: any) => r.score)) === "[600,480,410,300,250]", "top five, highest first: " + JSON.stringify(b.top));
  ok(b.top[0].username === "user4" && b.top[0].place === 1 && b.top[0].subject === "Maths", "names, places and subjects");
  ok(b.players === 7, "seven players across all subjects");
  ok(b.me.place === 7 && b.me.score === 90 && b.me.username === "user3" && b.me.subject === "Biology", "your own place: " + JSON.stringify(b.me));
  ok(JSON.stringify(await board("Maths")) === JSON.stringify(b), "the subject asked for doesn't matter: one board");

  // every subject once a day: user3 also climbs French; their best climb is their place
  await as(ids[3]);
  ok(await submit("French", 440) === true, "a different subject the same day is saved");
  ok(await submit("French", 600) === false, "but only once");
  const b2 = await board("Biology");
  ok(b2.players === 8 && b2.me.place === 3 && b2.me.subject === "French" && b2.me.score === 440, "best climb counts: " + JSON.stringify(b2.me));
  ok(b2.top[2].username === "user3" && b2.top[2].subject === "French", "the climb shows on the board with its subject");

  await as("");
  const g = await board("Biology", 400);
  ok(g.me === null && g.guest_place === 5, "a guest's 400 would be 5th: " + JSON.stringify(g));
  await db.exec(`grant usage on schema public to anon`);
  await db.exec(`set role anon`);
  ok(await fails(`select * from public.treehouse_scores`), "browsers can't read the raw table (user ids stay private)");
  await db.exec(`reset role`);
});

Deno.test("treehouse migration: an old one-score-a-day table keeps its scores and opens up every subject", async () => {
  const db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users (id uuid primary key default gen_random_uuid(), email text,
      email_confirmed_at timestamptz, created_at timestamptz default now(), raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;`);
  for (const f of ["schema.sql", "signup-fixes.sql"]) await db.exec(await Deno.readTextFile(S + f));
  // the table as it was before 2026-12-08
  await db.exec(`create table public.treehouse_scores (user_id uuid not null references auth.users(id) on delete cascade,
    day date not null, subject text not null, score integer not null, created_at timestamptz not null default now(),
    primary key (user_id, day))`);
  await db.exec(`insert into auth.users (email, raw_user_meta_data) values ('old@x.ie', '{"username":"old"}')`);
  const id = (await db.query<any>(`select id from public.profiles where username='old'`)).rows[0].id;
  const today = (await db.query<any>(`select ((now() at time zone 'Europe/Dublin')::date)::text as d`)).rows[0].d;
  await db.exec(`insert into public.treehouse_scores (user_id, day, subject, score) values ('${id}', '${today}', 'Biology', 200)`);
  await db.exec(await Deno.readTextFile(S + "treehouse.sql"));
  await db.exec(`select set_config('test.uid', '${id}', false)`);
  const save = async (s: string, n: number) => (await db.query<any>(`select public.submit_treehouse_score('${today}', '${s}', ${n}) as v`)).rows[0].v;
  if (await save("Biology", 300) !== false) throw new Error("the old Biology score still blocks a second Biology climb");
  if (await save("Maths", 300) !== true) throw new Error("a second subject is allowed after the migration");
  const b = (await db.query<any>(`select public.treehouse_leaderboard('${today}', '', null) as b`)).rows[0].b;
  if (b.players !== 2 || b.me.score !== 300) throw new Error("both climbs on the board, best one is mine: " + JSON.stringify(b));
});
