import { PGlite } from "npm:@electric-sql/pglite@0.2";
// Runs supabase/treehouse-judge.sql (twice: it must be safe to re-run) in an in-memory Postgres.
const S = new URL("../supabase/", import.meta.url).pathname;

Deno.test("treehouse judge SQL: call allowance per player and per day, crowd counts", async () => {
  const db = new PGlite();
  await db.exec(`create role anon; create role authenticated; create role service_role;`);
  for (let i = 0; i < 2; i++) await db.exec(await Deno.readTextFile(S + "treehouse-judge.sql"));
  const ok = (c: boolean, m: string) => { if (!c) throw new Error(m); };
  // deno-lint-ignore no-explicit-any
  const one = async (sql: string) => Object.values((await db.query<any>(sql)).rows[0])[0] as any;

  const take = (player: string) => one(`select public.treehouse_take_call('2026-12-16', '${player}', 2, 3)`);
  ok(await take("player-aaaa") && await take("player-aaaa"), "two calls allowed");
  ok(!(await take("player-aaaa")), "a third call for the same player is refused");
  ok(await take("player-bbbb"), "another player still has calls");
  ok(!(await take("player-cccc")), "the day's allowance (3) is used up");
  ok(await one(`select calls from public.treehouse_judge_calls where day='2026-12-16' and player='*'`) === 3, "the day's count is 3");

  // deno-lint-ignore no-explicit-any
  const same = (r: any, s: number, o: number) => Number(r.same) === s && Number(r.others) === o;
  const record = (player: string, nameKey: string) =>
    one(`select public.treehouse_record('2026-12-16', 'Name a famous painter.', '${player}', '${nameKey}')`);
  ok(same(await record("player-aaaa", "monet"), 0, 0), "first player: nobody else yet");
  ok(same(await record("player-bbbb", "monet"), 1, 1), "second player said the same");
  ok(same(await record("player-cccc", "manet"), 0, 2), "third said something else");
  ok(same(await record("player-aaaa", "manet"), 1, 2), "a player's first answer is the one that counts");

  await db.exec(`insert into public.treehouse_verdicts (question, answer_key, valid, name, tier, source) values ('q', 'k', true, 'K', 2, 'model')`);
  let dup = false;
  try { await db.exec(`insert into public.treehouse_verdicts (question, answer_key, valid, name, tier, source) values ('q', 'k', false, 'K', 2, 'model')`); } catch { dup = true; }
  ok(dup, "one verdict per question and answer");
});
