import { PGlite } from "npm:@electric-sql/pglite@0.2";
// Runs the Supabase SQL files in an in-memory Postgres with a stub auth schema.
const S = new URL("../supabase/", import.meta.url).pathname;
Deno.test("hardening.sql abuse limits", async () => {
  const db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users (id uuid primary key default gen_random_uuid(), email text,
      email_confirmed_at timestamptz, created_at timestamptz default now(), raw_user_meta_data jsonb);
    create function auth.uid() returns uuid language sql as $$ select null::uuid $$;`);
  for (const f of ["schema.sql", "signup-fixes.sql", "paper-ink.sql", "hardening.sql", "hardening.sql"])
    await db.exec(await Deno.readTextFile(S + f));
  const ok = (c: boolean, m: string) => { if (!c) throw new Error(m); };
  const fails = async (sql: string) => { try { await db.exec(sql); return false; } catch { return true; } };

  await db.exec(`insert into auth.users (email, raw_user_meta_data) values ('a@x.ie', '{"username":"alice","account_origin":"admin"}')`);
  const p = await db.query<any>(`select id, account_origin from public.profiles where username='alice'`);
  ok(p.rows[0].account_origin === "self_service", "admin origin from sign-up becomes self_service");
  const uid = p.rows[0].id;
  await db.exec(`insert into auth.users (email, raw_user_meta_data) values ('b@x.ie', '{"username":"bob","account_origin":"legacy_migration"}')`);
  ok((await db.query<any>(`select account_origin from public.profiles where username='bob'`)).rows[0].account_origin === "legacy_migration", "legacy_migration still accepted");

  const rnd = (mb: number) => `(select jsonb_build_object('s', string_agg(md5(random()::text), '')) from generate_series(1, ${Math.round(mb * 1e6 / 32)}))`;
  ok(await fails(`update public.study_states set data = ${rnd(2.5)} where user_id='${uid}'`), "study state over 2 MB rejected");
  ok(!(await fails(`update public.study_states set data = ${rnd(0.5)} where user_id='${uid}'`)), "study state of 0.5 MB saves");

  ok(await fails(`insert into public.paper_ink (user_id, file) values ('${uid}', 'junk/anything')`), "bogus paper path rejected");
  await db.exec(`insert into public.paper_ink (user_id, file) select '${uid}', 'exam-papers/biology/p' || g || '.pdf' from generate_series(1, 500) g`);
  ok(await fails(`insert into public.paper_ink (user_id, file) values ('${uid}', 'exam-papers/biology/p501.pdf')`), "501st paper rejected");
  ok(!(await fails(`insert into public.paper_ink (user_id, file, data) values ('${uid}', 'exam-papers/biology/p1.pdf', '{"a":1}')
    on conflict (user_id, file) do update set data = excluded.data`)), "upsert of an existing paper still works at the cap");

  await db.exec(`insert into auth.users (email, raw_user_meta_data) values ('c@x.ie', '{"username":"carol"}')`);
  const c = (await db.query<any>(`select id from public.profiles where username='carol'`)).rows[0].id;
  let saved = 0, blocked = false;
  for (let i = 0; i < 16 && !blocked; i++) {
    blocked = await fails(`insert into public.paper_ink (user_id, file, data) values ('${c}', 'exam-papers/maths/big${i}.pdf', ${rnd(1.9)})`);
    if (!blocked) saved++;
  }
  ok(blocked && saved >= 12 && saved <= 13, `25 MB total cap hit after ${saved} x 1.9 MB papers`);
});
