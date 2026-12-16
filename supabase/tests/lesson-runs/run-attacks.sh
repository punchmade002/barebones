#!/bin/bash
# Real test of supabase/lesson-runs.sql in a throwaway Postgres 16 container.
# Stubs Supabase's auth schema (auth.users, auth.uid() from a session setting,
# roles anon/authenticated), loads feedback.sql's admins + is_admin() part,
# loads lesson-runs.sql twice (re-run safety), then runs assertions as the
# real browser role. Exits non-zero on the first failed assertion.
set -euo pipefail
export PATH=/opt/homebrew/bin:$PATH
REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
NAME=lesson-runs-sqltest-attacks
IMAGE=postgres:16-alpine

docker rm -f "$NAME" >/dev/null 2>&1 || true
trap 'docker rm -f "$NAME" >/dev/null 2>&1 || true' EXIT
docker run -d --name "$NAME" -e POSTGRES_PASSWORD=x "$IMAGE" >/dev/null
for i in $(seq 1 60); do
  docker exec "$NAME" pg_isready -U postgres -q 2>/dev/null && break
  sleep 1
done
sleep 1

psql() { docker exec -i "$NAME" psql -U postgres -X -q -v ON_ERROR_STOP=1 "$@"; }

echo "== stubs"
psql <<'SQL'
create role anon nologin;
create role authenticated nologin;
grant usage on schema public to anon, authenticated;
create schema auth;
grant usage on schema auth to anon, authenticated;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
$$;
grant execute on function auth.uid() to anon, authenticated;
-- Like Supabase: new functions in public are executable by anon and authenticated directly.
alter default privileges in schema public grant execute on functions to anon, authenticated;
-- Supabase also grants ALL on new public tables to anon and authenticated.
alter default privileges in schema public grant all on tables to anon, authenticated;
insert into auth.users values
  ('aaaaaaaa-0000-0000-0000-000000000001'),  -- student A
  ('bbbbbbbb-0000-0000-0000-000000000002'),  -- student B
  ('cccccccc-0000-0000-0000-000000000003'),  -- student C
  ('dddddddd-0000-0000-0000-000000000004'),  -- admin D
  ('eeeeeeee-0000-0000-0000-00000000000e'),  -- students E-J (attacks)
  ('ffffffff-0000-0000-0000-00000000000f'),
  ('99999999-0000-0000-0000-000000000009'),
  ('88888888-0000-0000-0000-000000000008'),
  ('77777777-0000-0000-0000-000000000007'),
  ('66666666-0000-0000-0000-000000000006');
SQL

echo "== feedback.sql admins + is_admin()"
sed -n '1,35p' "$REPO/supabase/feedback.sql" | psql
psql -c "insert into public.admins (user_id) values ('dddddddd-0000-0000-0000-000000000004')"

echo "== lesson-runs.sql (twice)"
psql < "$REPO/supabase/lesson-runs.sql"
psql < "$REPO/supabase/lesson-runs.sql"

echo "== real client payloads (lesson-tracker.js driven in node)"
node "$(dirname "$0")/lr/real-client.cjs" "$(dirname "$0")/lr/payloads.json" "$(dirname "$0")/lr/ring.json"
docker cp "$(dirname "$0")/lr/payloads.json" "$NAME":/tmp/payloads.json

echo "== tests"
psql -o /dev/null <<'SQL'
-- as(uid): become the browser role signed in as uid (null = signed out).
create function public.t_as(uid text) returns void language sql as $$
  select set_config('request.jwt.claim.sub', coalesce(uid, ''), false);
$$;
grant execute on function public.t_as(text) to anon, authenticated;
create function public.t_ok(cond boolean, what text) returns void language plpgsql as $$
begin
  if cond is not true then raise exception 'FAIL: %', what; end if;
  raise notice 'ok  %', what;
end $$;
grant execute on function public.t_ok(boolean, text) to anon, authenticated;
-- A step visit.
create function public.t_step(seq int, step_id text, kind text, ans int, aft int,
  outcome text default null, picked int default null, asks int default 0,
  got numeric default null, "of" numeric default null, attempt int default 1, skipped boolean default false)
returns jsonb language sql as $$
  select jsonb_build_object('seq', seq, 'step_id', step_id, 'part', 1, 'kind', kind,
    'attempt', attempt, 'skipped', skipped, 'shown_at', (now() - interval '20 minutes')::text,
    'active_ms_to_answer', ans, 'active_ms_after', aft, 'wall_ms', coalesce(ans, 0) + aft + 1000,
    'beats', 2, 'outcome', outcome, 'got', got, 'of', "of", 'picked', picked, 'asks', asks)
$$;
grant execute on function public.t_step(int, text, text, int, int, text, int, int, numeric, numeric, int, boolean) to authenticated;
create function public.t_run(run_id text, status text, lesson text default 'maths-statistics-1',
  v text default '4', sim boolean default false, test boolean default false, started interval default '30 minutes')
returns jsonb language sql as $$
  select jsonb_build_object('run_id', run_id, 'lesson_id', lesson, 'lesson_v', v,
    'started_at', (now() - started)::text,
    'ended_at', case when status = 'open' then null else (now() - interval '1 minute')::text end,
    'status', status, 'refresh', false, 'sim', sim, 'device', 'desktop', 'test', test)
$$;
grant execute on function public.t_run(text, text, text, text, boolean, boolean, interval) to authenticated;
SQL

# Query output is thrown away; the NOTICE lines (stderr) are the test log.
psql -o /dev/null <<'SQL'
\set A '''aaaaaaaa-0000-0000-0000-000000000001'''
\set B '''bbbbbbbb-0000-0000-0000-000000000002'''
\set C '''cccccccc-0000-0000-0000-000000000003'''
\set D '''dddddddd-0000-0000-0000-000000000004'''
\set RA '''11111111-1111-4111-8111-111111111111'''
\set RB '''22222222-2222-4222-8222-222222222222'''
\set RC '''33333333-3333-4333-8333-333333333333'''
\set RD '''44444444-4444-4444-8444-444444444444'''
\set RS '''55555555-5555-4555-8555-555555555555'''
\set RT '''66666666-6666-4666-8666-666666666666'''
\set RX '''77777777-7777-4777-8777-777777777777'''
\set RR '''12121212-1212-4212-8212-121212121212'''

set role authenticated;

-- 1. Student A: run RA, three steps, as {run, steps}.
select public.t_as(:A);
select public.t_ok((r->>'runs')::int = 1 and (r->>'steps')::int = 3, '1 A records run + 3 steps: ' || r::text)
from (select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RA, 'open'),
  'steps', jsonb_build_array(
    public.t_step(0, 'intro', 'next', null, 60000),
    public.t_step(1, 'check-1', 'choice', 20000, 5000, 'right', 1),
    public.t_step(2, 'A1', 'type', 90000, 10000, 'partly', null, 2, 3, 5)))) as r) x;

-- 2. Resend the same thing: still one run, three steps.
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RA, 'open'),
  'steps', jsonb_build_array(
    public.t_step(0, 'intro', 'next', null, 60000),
    public.t_step(1, 'check-1', 'choice', 20000, 5000, 'right', 1),
    public.t_step(2, 'A1', 'type', 90000, 10000, 'partly', null, 2, 3, 5))));
select public.t_ok((select count(*) from public.lesson_steps where run_id = :RA) = 3, '2 resend keeps 3 steps');

-- 3. Finish it (array-of-runs shape, "events" key, run fields at top level), then a late "open" resend.
select public.record_lesson_events(jsonb_build_array(
  public.t_run(:RA, 'done') || jsonb_build_object('events', jsonb_build_array(
    public.t_step(3, 'A1', 'type', 30000, 5000, 'right', null, 0, 5, 5, 2)))));
select public.record_lesson_events(jsonb_build_object('runs', jsonb_build_array(jsonb_build_object(
  'run', public.t_run(:RA, 'open'), 'steps', '[]'::jsonb))));
select public.t_ok(status = 'done' and ended_at is not null, '3 done beats a later open resend')
from public.lesson_runs where run_id = :RA;
select public.t_ok((select count(*) from public.lesson_steps where run_id = :RA) = 4, '3 redo visit added (4 steps)');

-- 4. Student B tries to write into A's run.
select public.t_as(:B);
select public.t_ok((r->>'foreign')::int = 1 and (r->>'steps')::int = 0, '4 B is refused A''s run: ' || r::text)
from (select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RA, 'stopped'),
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 1), public.t_step(9, 'X', 'next', null, 1)))) as r) x;
-- B can't even see A's rows.
select public.t_ok((select count(*) from public.lesson_runs where run_id = :RA) = 0, '4 B cannot read A''s run (RLS)');
select public.t_ok((select count(*) from public.lesson_steps where run_id = :RA) = 0, '4 B cannot read A''s steps (RLS)');

-- 5. B: a run left open on step B1 (becomes abandoned once it's an hour stale).
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RB, 'open'),
  'steps', jsonb_build_array(
    public.t_step(0, 'intro', 'next', null, 30000),
    public.t_step(1, 'check-1', 'choice', 40000, 2000, 'not', 0, 1),
    public.t_step(2, 'A1', 'type', 200000, 3000, 'not', null, 0, 0, 5))));

-- 5b. B's run gets a skipped visit after A1: "ended here" must stay on A1.
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RB, 'open'),
  'steps', jsonb_build_array(public.t_step(3, 'A2', 'next', null, 0, null, null, 0, null, null, 1, true))));

-- 5c. The refresher flag, once sent, sticks (a later resend without it doesn't turn it off). On its own lesson, so RA stays a full run.
select public.t_as(:A);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(:RR, 'done', 'maths-refresh-sticky') || '{"refresh":true}'::jsonb, 'steps', '[]'::jsonb));
select public.record_lesson_events(jsonb_build_object('run', public.t_run(:RR, 'done', 'maths-refresh-sticky'), 'steps', '[]'::jsonb));
select public.t_ok(refresh, '5c refresh turned on stays on') from public.lesson_runs where run_id = :RR;
select public.t_as(:B);

-- 6. C: a run in progress right now (not counted as left), and a test run (never counted).
select public.t_as(:C);
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RC, 'open'),
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 50000))));
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RT, 'done', 'maths-statistics-1', '4', false, true),
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 999999))));
-- and a simulator run
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RS, 'done', 'maths-statistics-1', '4', true),
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 70000))));

-- 7. Admin D: own run is stamped is_admin.
select public.t_as(:D);
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RD, 'done', 'maths-statistics-1', '3'),
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 10000))));
select public.t_ok(is_admin, '7 admin run stamped is_admin') from public.lesson_runs where run_id = :RD;

-- 8. Clamps (as A).
select public.t_as(:A);
select public.t_ok((r->>'skipped')::int = 2 and (r->>'runs')::int = 0, '8 run 40 days old / bad uuid skipped: ' || r::text)
from (select public.record_lesson_events(jsonb_build_array(
  public.t_run('88888888-8888-4888-8888-888888888888', 'done', 'maths-statistics-1', '4', false, false, '40 days'),
  public.t_run('not-a-uuid', 'done'))) as r) x;
select public.t_ok((r->>'runs')::int = 1 and (r->>'skipped')::int = 0, '8 run from a clock 2 h fast is kept, not skipped: ' || r::text)
from (select public.record_lesson_events(
  public.t_run('99999999-9999-4999-8999-999999999999', 'done', 'maths-clock', '4', false, false, '-2 hours')) as r) x;
select public.t_ok((r->>'skipped')::int = 1, '8 bad lesson id skipped')
from (select public.record_lesson_events(public.t_run('99999999-9999-4999-8999-999999999998', 'done', 'Maths; drop table')) as r) x;
select public.t_ok((r->>'steps')::int = 60 and (r->>'dropped')::int = 10, '8 70 steps -> 60 saved, 10 dropped: ' || r::text)
from (select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RX, 'stopped', 'biology-osmosis', '14'),
  'steps', (select jsonb_agg(public.t_step(i, 'S' || i, 'next', null, 1000)) from generate_series(0, 69) i))) as r) x;
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(:RX, 'stopped', 'biology-osmosis', '14') || '{"refresh":"x","sim":"yes please"}'::jsonb,
  'steps', jsonb_build_array(
    public.t_step(100, 'neg', 'type', -5, 18000000, 'wrong', 7, 500, 9, 5),
    public.t_step(101, '<script>', 'next', null, 1),
    public.t_step(102, 'badkind', 'video', null, 1),
    public.t_step(103, 'strs', 'type', null, 1) || '{"got":"abc","of":"5","skipped":"x","beats":"lots","shown_at":"2001-01-01"}'::jsonb,
    public.t_step(1000, 'bigseq', 'next', null, 1))));
reset role;
select public.t_ok(active_ms_to_answer is null and wall_ms = 1500000 and active_ms_after = 1500000 and outcome is null
  and got = 5 and "of" = 5 and picked = 7 and asks = 100, '8 negative ms -> null, 5h wall -> 25 min (shown 20 min ago + 5), active cut to wall, bad outcome -> null, got capped at of, asks capped')
from public.lesson_steps where run_id = :RX and seq = 100;
select public.t_ok(started_at <= now() and started_at > now() - interval '1 minute' and ended_at is null,
  '8 the fast-clock run starts now (and its end, before that, is dropped)')
from public.lesson_runs where run_id = '99999999-9999-4999-8999-999999999999';
select public.t_ok(got is null and "of" = 5 and skipped = false and beats is null and shown_at is null, '8 junk got/skipped/beats/old shown_at -> null/false')
from public.lesson_steps where run_id = :RX and seq = 103;
select public.t_ok((select count(*) from public.lesson_steps where run_id = :RX and seq in (101, 102, 1000)) = 0, '8 bad step id / kind / seq skipped');
select public.t_ok(not refresh and not sim, '8 junk booleans read as false') from public.lesson_runs where run_id = :RX;
select public.t_ok(user_id = 'aaaaaaaa-0000-0000-0000-000000000001'::uuid and status = 'done', '4 A''s run still A''s and done')
from public.lesson_runs where run_id = :RA;
-- Age B's run so it counts as abandoned (judged by its last activity, not by when the server heard from it).
update public.lesson_runs set started_at = started_at - interval '2 hours' where run_id = :RB;
update public.lesson_steps set shown_at = shown_at - interval '2 hours' where run_id = :RB;
set role authenticated;

-- 9. Signed out / anon / direct writes.
select public.t_as(null);
do $$ begin
  perform public.record_lesson_events('[]'::jsonb);
  raise exception 'FAIL: signed-out call accepted';
exception when others then
  if sqlerrm like 'FAIL%' then raise; end if;
  raise notice 'ok  9 signed-out call refused (%)', sqlerrm;
end $$;
select public.t_as(:A);
do $$ begin
  insert into public.lesson_runs (run_id, user_id, lesson_id, started_at)
  values (gen_random_uuid(), auth.uid(), 'x', now());
  raise exception 'FAIL: direct insert accepted';
exception when insufficient_privilege then
  raise notice 'ok  9 direct insert refused';
end $$;
do $$ begin
  update public.lesson_runs set excluded = true;
  raise exception 'FAIL: direct update accepted';
exception when insufficient_privilege then
  raise notice 'ok  9 direct update refused';
end $$;
reset role;
set role anon;
do $$ begin
  perform public.record_lesson_events('[]'::jsonb);
  raise exception 'FAIL: anon call accepted';
exception when insufficient_privilege then
  raise notice 'ok  9 anon has no execute on record_lesson_events';
end $$;
do $$ begin
  perform public.lesson_int('5');
  raise exception 'FAIL: anon can call a helper';
exception when insufficient_privilege then
  raise notice 'ok  9 anon cannot call the helpers';
end $$;
reset role;
set role authenticated;
do $$ begin
  perform public.lesson_int('5');
  raise exception 'FAIL: authenticated can call a helper';
exception when insufficient_privilege then
  raise notice 'ok  9 authenticated cannot call the helpers directly';
end $$;

-- 10. Stats: non-admin refused.
select public.t_as(:A);
do $$ begin
  perform public.admin_lesson_stats();
  raise exception 'FAIL: student read stats';
exception when others then
  if sqlerrm like 'FAIL%' then raise; end if;
  raise notice 'ok  10 student refused stats (%)', sqlerrm;
end $$;
do $$ begin
  perform public.admin_exclude_lesson_run('11111111-1111-4111-8111-111111111111', true);
  raise exception 'FAIL: student excluded a run';
exception when others then
  if sqlerrm like 'FAIL%' then raise; end if;
  raise notice 'ok  10 student refused exclude (%)', sqlerrm;
end $$;

-- 11. Stats as admin.
select public.t_as(:D);
create temp table s as select public.admin_lesson_stats('maths-statistics-1') as j;
-- Students only: RA (done), RB (abandoned), RC (in progress). Not RT (test), RS (sim), RD (admin).
select public.t_ok((l->>'runs')::int = 3 and (l->>'finished')::int = 1 and (l->>'abandoned')::int = 1
  and (l->>'in_progress')::int = 1 and (l->>'n_timed')::int = 1 and (l->>'refresh_n_timed')::int = 0
  and (l->>'refresh_runs')::int = 0 and (l->>'n_users')::int = 3 and (l->>'first_runs')::int = 3 and (l->>'replay_runs')::int = 0,
  '11 v4 runs 3 (3 students, no replays), finished 1, abandoned 1, in progress 1; RA is the one timed full run, no refreshers: ' || l::text)
from s, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '4';
select public.t_ok((l->>'finish_rate')::numeric = 0.5 and (l->>'n_ended')::int = 2, '11 finish_rate 0.5 of 2 ended runs (in-progress left out)')
from s, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '4';
-- RA total active: 60000 + 25000 + 100000 + 35000 = 220000 ms = 3.67 min
select public.t_ok((l->>'median_min')::numeric = 3.67 and (l->>'mean_min')::numeric = 3.67 and l->>'refresh_mean_min' is null,
  '11 full-run minutes = 3.67 (sum of all visits incl. redo); no refresher minutes')
from s, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '4';
select public.t_ok(not exists (select 1 from s, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '3'), '11 admin-only version 3 hidden by default');
select public.t_ok((h->>'admin')::int = 1 and (h->>'sim')::int = 1 and (h->>'students')::int = 3, '11 hidden counts admin 1, sim 1, students 3: ' || h::text)
from s, jsonb_array_elements(j->'hidden') h where h->>'lesson_id' = 'maths-statistics-1';
-- check-1 (v4): A right (picked 1), B not (picked 0); first attempts only.
select public.t_ok((st->>'n_reached')::int = 2 and (st->>'n_scored')::int = 2 and (st->>'n_right')::int = 1
  and (st->>'n_not')::int = 1 and (st->'picked'->>'0')::int = 1 and (st->'picked'->>'1')::int = 1
  and (st->>'median_answer_s')::numeric = 30.0 and (st->>'mean_asks')::numeric = 0.5,
  '11 check-1: reached 2, right 1, not 1, picks {0:1,1:1}, median answer 30s, asks 0.5: ' || st::text)
from s, jsonb_array_elements(j->'steps') st where st->>'lesson_v' = '4' and st->>'step_id' = 'check-1';
-- A1 (v4): first attempts A partly (3/5), B not (0/5); A's redo (right 5/5) only in n_redo.
select public.t_ok((st->>'n_scored')::int = 2 and (st->>'n_partly')::int = 1 and (st->>'n_right')::int = 0
  and (st->>'mean_got')::numeric = 1.5 and (st->>'mean_of')::numeric = 5 and (st->>'n_redo')::int = 1
  and (st->>'n_redo_right')::int = 1 and (st->>'n_left')::int = 1 and (st->>'n_left_first')::int = 1
  and (st->>'mean_frac')::numeric = 0.3,
  '11 A1: first tries only (partly 1, not 1, got 1.5/5), redo 1 right, 1 left here: ' || st::text)
from s, jsonb_array_elements(j->'steps') st where st->>'lesson_v' = '4' and st->>'step_id' = 'A1';
-- intro: RC in progress is not "left".
select public.t_ok((st->>'n_left')::int = 0 and (st->>'n_reached')::int = 3 and st->>'median_answer_s' is null
  and (st->>'n_open')::int = 1 and (st->>'n_after_time')::int = 2 and (st->>'n_users')::int = 3,
  '11 intro: reached 3, in-progress run not counted as left, no answer time for next steps, its open visit in no time: ' || st::text)
from s, jsonb_array_elements(j->'steps') st where st->>'lesson_v' = '4' and st->>'step_id' = 'intro';
select public.t_ok(not exists (select 1 from s, jsonb_array_elements(j->'runs') r where r->>'run_id' = '66666666-6666-4666-8666-666666666666'), '11 test run never listed');
-- With the switches on.
create temp table s2 as select public.admin_lesson_stats('maths-statistics-1', true, true) as j;
select public.t_ok((l->>'runs')::int = 4, '11 include_sim adds the sim run to v4 (4)') from s2, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '4';
select public.t_ok((l->>'runs')::int = 1, '11 include_admin shows admin v3 run') from s2, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '3';
select public.t_ok((l->>'runs')::int = 5, '11 all-versions row with switches on = 5') from s2, jsonb_array_elements(j->'lessons') l where l->>'lesson_id' = 'maths-statistics-1' and l->>'lesson_v' is null;
-- All lessons at once.
select public.t_ok(jsonb_array_length(j->'lessons') >= 3, '11 p_lesson null returns every lesson')
from (select public.admin_lesson_stats() as j) x;

-- 12. Exclude RB: only RB changes, then put it back.
select public.t_ok(public.admin_exclude_lesson_run('22222222-2222-4222-8222-222222222222', true), '12 exclude returns true');
select public.t_ok(public.admin_exclude_lesson_run('00000000-0000-4000-8000-000000000000', true) = false, '12 unknown run returns false');
reset role;
select public.t_ok((select count(*) from public.lesson_runs where excluded) = 1, '12 exactly one run excluded');
set role authenticated;
select public.t_as(:D);
select public.t_ok((l->>'runs')::int = 2 and (l->>'abandoned')::int = 0, '12 excluded run left out of stats')
from (select public.admin_lesson_stats('maths-statistics-1') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '4';
select public.t_ok(exists (select 1 from (select public.admin_lesson_stats('maths-statistics-1') as j) x, jsonb_array_elements(j->'runs') r
  where r->>'run_id' = '22222222-2222-4222-8222-222222222222' and (r->>'excluded')::boolean), '12 excluded run still listed (to undo)');
select public.admin_exclude_lesson_run('22222222-2222-4222-8222-222222222222', false);
reset role;
select public.t_ok((select count(*) from public.lesson_runs where excluded) = 0, '12 put back');

-- 12b. A lesson whose only run is excluded still lists that run, so it can be put back.
select public.admin_exclude_lesson_run('77777777-7777-4777-8777-777777777777', true);
select public.t_ok(
  not exists (select 1 from (select public.admin_lesson_stats() as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_id' = 'biology-osmosis')
  and exists (select 1 from (select public.admin_lesson_stats() as j) x, jsonb_array_elements(j->'runs') r
    where r->>'lesson_id' = 'biology-osmosis' and (r->>'excluded')::boolean),
  '12b all-excluded lesson: no stats row, run still listed');
select public.admin_exclude_lesson_run('77777777-7777-4777-8777-777777777777', false);

-- 14. The real client's payloads (lesson-tracker.js), sent as student A.
\set payloads `cat /tmp/payloads.json`
select public.t_as(:A);
select public.record_lesson_events(p) from jsonb_array_elements(:'payloads'::jsonb) p;
reset role;
select public.t_ok(status = 'done' and refresh and sim and device = 'mobile' and lesson_v = '5' and user_id = 'aaaaaaaa-0000-0000-0000-000000000001'::uuid,
  '14 real client run: done, refresh, sim, mobile, v5')
from public.lesson_runs where run_id = 'abcdef00-0000-4000-8000-000000000001';
select public.t_ok((select count(*) from public.lesson_steps where run_id = 'abcdef00-0000-4000-8000-000000000001') = 5
  and (select count(*) from public.lesson_steps where run_id = 'abcdef00-0000-4000-8000-000000000001' and skipped) = 1
  and (select count(*) from public.lesson_steps where run_id = 'abcdef00-0000-4000-8000-000000000001' and attempt = 2) = 1,
  '14 real client steps: 5 visits, 1 skipped, 1 redo');
select public.t_ok(picked = 2 and outcome = 'right' and active_ms_to_answer = 12000 and active_ms_after = 3000,
  '14 real client choice step: picked 2, right, 12 s to answer, 3 s after')
from public.lesson_steps where run_id = 'abcdef00-0000-4000-8000-000000000001' and step_id = 'check-1';
select public.t_ok(got = 3 and "of" = 5 and outcome = 'partly' and asks = 1 and active_ms_to_answer = 90000,
  '14 real client typed step: 3/5 partly, 1 ask, 90 s to answer')
from public.lesson_steps where run_id = 'abcdef00-0000-4000-8000-000000000001' and step_id = 'A1' and attempt = 1;
set role authenticated;
select public.t_as(:D);
select public.t_ok((l->>'runs')::int = 1 and (l->>'first_runs')::int = 0 and (l->>'finished')::int = 0
  and (l->>'refresh_runs')::int = 1 and (l->>'refresh_finished')::int = 1 and (l->>'refresh_users')::int = 1,
  '14 real client run in stats (simulator switch on), v5: a finished refresher, no full first run: ' || l::text)
from (select public.admin_lesson_stats('maths-statistics-1', false, true) as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '5';
select public.t_ok(not exists (select 1 from (select public.admin_lesson_stats('maths-statistics-1', false, true) as j) x,
  jsonb_array_elements(j->'steps') st where st->>'lesson_v' = '5'),
  '14 real client refresher feeds no step rows');
reset role;

-- 13. Deleting a user deletes their runs and steps.
delete from auth.users where id = 'cccccccc-0000-0000-0000-000000000003';
select public.t_ok((select count(*) from public.lesson_steps where run_id in ('33333333-3333-4333-8333-333333333333', '55555555-5555-4555-8555-555555555555')) = 0, '13 cascade on user delete');
SQL

echo "== attacks"
psql -o /dev/null < "$(dirname "$0")/lr/attacks.sql"
echo "ALL PASSED"
