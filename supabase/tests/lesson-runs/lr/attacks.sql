-- Attack and edge cases, as students with a valid session and as anon.
-- X1-X3 are the original checks; X4-X17 were NOTE lines recording the old
-- behaviour and are now assertions of the fixed behaviour; X18+ are new.
create function public.t_note(what text) returns void language plpgsql as $$
begin raise notice 'NOTE %', what; end $$;
grant execute on function public.t_note(text) to anon, authenticated;

\set A '''aaaaaaaa-0000-0000-0000-000000000001'''
\set B '''bbbbbbbb-0000-0000-0000-000000000002'''
\set D '''dddddddd-0000-0000-0000-000000000004'''
\set E '''eeeeeeee-0000-0000-0000-00000000000e'''
\set F '''ffffffff-0000-0000-0000-00000000000f'''
\set G '''99999999-0000-0000-0000-000000000009'''
\set H '''88888888-0000-0000-0000-000000000008'''
\set I '''77777777-0000-0000-0000-000000000007'''
\set J '''66666666-0000-0000-0000-000000000006'''

-- X1. anon (anon key, no session) cannot call any lesson RPC.
reset role;
set role anon;
do $$ begin perform public.admin_lesson_stats(); raise exception 'FAIL: anon stats';
exception when insufficient_privilege then raise notice 'ok  X1 anon cannot call admin_lesson_stats'; end $$;
do $$ begin perform public.admin_exclude_lesson_run(gen_random_uuid(), true); raise exception 'FAIL: anon exclude';
exception when insufficient_privilege then raise notice 'ok  X1 anon cannot call admin_exclude_lesson_run'; end $$;
do $$ begin perform public.admin_exclude_lesson_user('0123456789', true); raise exception 'FAIL: anon exclude user';
exception when insufficient_privilege then raise notice 'ok  X1 anon cannot call admin_exclude_lesson_user'; end $$;
do $$ begin perform 1 from public.lesson_runs; raise exception 'FAIL: anon select';
exception when insufficient_privilege then raise notice 'ok  X1 anon cannot select lesson_runs'; end $$;
do $$ begin perform 1 from public.lesson_excluded_users; raise exception 'FAIL: anon select excluded users';
exception when insufficient_privilege then raise notice 'ok  X1 anon cannot select lesson_excluded_users'; end $$;
reset role;
set role authenticated;

-- X2. A student cannot set excluded / is_admin / user_id through the payload.
select public.t_as(:A);
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run('a0000000-0000-4000-8000-000000000001', 'done', 'maths-attack')
         || '{"excluded":true,"is_admin":true,"user_id":"bbbbbbbb-0000-0000-0000-000000000002"}'::jsonb,
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 60000))));
reset role;
select public.t_ok(not excluded and not is_admin and user_id = 'aaaaaaaa-0000-0000-0000-000000000001'::uuid,
  'X2 payload excluded/is_admin/user_id ignored') from public.lesson_runs where run_id = 'a0000000-0000-4000-8000-000000000001';
set role authenticated;

-- X3. A student can't delete or update rows directly, nor touch the excluded-accounts list.
select public.t_as(:A);
do $$ begin delete from public.lesson_steps; raise exception 'FAIL: delete';
exception when insufficient_privilege then raise notice 'ok  X3 direct delete refused'; end $$;
do $$ begin update public.lesson_steps set outcome = 'right'; raise exception 'FAIL: update';
exception when insufficient_privilege then raise notice 'ok  X3 direct step update refused'; end $$;
do $$ begin delete from public.lesson_excluded_users; raise exception 'FAIL: delete excluded users';
exception when insufficient_privilege then raise notice 'ok  X3 student cannot touch lesson_excluded_users'; end $$;
do $$ begin perform public.admin_exclude_lesson_user('0123456789', false); raise exception 'FAIL: student exclude user';
exception when others then
  if sqlerrm like 'FAIL%' then raise; end if;
  raise notice 'ok  X3 student refused admin_exclude_lesson_user (%)', sqlerrm;
end $$;

-- X4. Flood: student E, 100 calls of 30 fresh finished runs each: 60 new runs a day, the rest capped.
select public.t_as(:E);
do $$
declare i int; r jsonb; total int := 0; capped int := 0;
begin
  for i in 1..100 loop
    select public.record_lesson_events(jsonb_build_object('runs', (
      select jsonb_agg(jsonb_build_object(
        'run', public.t_run(gen_random_uuid()::text, 'done', 'maths-attack', '1'),
        'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 14400000) || jsonb_build_object('active_ms_to_answer', 14400000))))
      from generate_series(1, 30)))) into r;
    total := total + (r->>'runs')::int;
    capped := capped + (r->>'capped')::int;
  end loop;
  perform public.t_ok(total = 60 and capped = 2940, format('X4 flood: %s runs kept, %s capped (60 new runs per 24 h)', total, capped));
end $$;
-- Resending a run that already exists isn't a new run: still accepted past the cap.
select public.t_ok((r->>'runs')::int = 1 and (r->>'capped')::int = 0, 'X4 a resend of an existing run is not capped: ' || r::text)
from (select public.record_lesson_events(jsonb_build_object('run', public.t_run(
  (select run_id::text from public.lesson_runs where user_id = auth.uid() limit 1), 'done', 'maths-attack', '1'))) as r) x;

-- X5. The flood can't poison the stats: one student, one first run; the rest are replays.
select public.t_as(:D);
select public.t_ok((l->>'runs')::int = 60 and (l->>'first_runs')::int = 1 and (l->>'replay_runs')::int = 59
  and (l->>'n_users')::int = 1 and (l->>'n_timed')::int = 1 and (l->>'finished')::int = 1,
  'X5 maths-attack v1 after the flood: 60 runs, 1 student, 1 first run, 59 replays: ' || l::text)
from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
-- Each flood step: 4 h + 4 h claimed, wall 4 h claimed, shown 20 min ago: wall cut to 25 min, active cut to fit.
select public.t_ok((l->>'mean_min')::numeric = 25.00, 'X5 the one timed run has 25.00 active min (cut to its wall time): ' || (l->>'mean_min'))
from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
-- The runs carry a user handle, and one call excludes the account.
select public.t_ok(count(distinct r->>'user_ref') = 1 and count(*) = 60, 'X5 all 60 flood runs listed under one user_ref')
from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'runs') r where r->>'lesson_v' = '1';
select public.t_ok(public.admin_exclude_lesson_user(left(md5('eeeeeeee-0000-0000-0000-00000000000e'), 10), true) = 1, 'X5 admin_exclude_lesson_user matches 1 account');
select public.t_ok(not exists (select 1 from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1')
  and (select bool_and((r->>'user_excluded')::boolean) from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'runs') r where r->>'lesson_v' = '1'),
  'X5 excluded account: out of the stats, its runs still listed (user_excluded) so it can be put back');
select public.t_ok(public.admin_exclude_lesson_user('zzzz', true) = 0 and public.admin_exclude_lesson_user('0000000000', true) = 0, 'X5 bad or unknown user_ref matches 0');
select public.admin_exclude_lesson_user(left(md5('eeeeeeee-0000-0000-0000-00000000000e'), 10), false);
select public.t_ok(exists (select 1 from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1'), 'X5 account put back');

-- X6. One run, 1000 visits of 4 h + 4 h each: visits past seq 299 aren't kept, and a run whose active time is
-- longer than the run itself isn't timed.
select public.t_as(:A);
do $$
declare i int;
begin
  for i in 0..16 loop
    perform public.record_lesson_events(jsonb_build_object(
      'run', public.t_run('a0000000-0000-4000-8000-0000000000f6', 'done', 'maths-attack', '2'),
      'steps', (select jsonb_agg(public.t_step(s, 'S' || s, 'type', 14400000, 14400000, 'not')) from generate_series(i * 60, least(i * 60 + 59, 999)) s)));
  end loop;
end $$;
select public.t_as(:D);
select public.t_ok((r->>'visits')::int = 300 and not (r->>'plausible')::boolean, 'X6 1000-visit run: 300 kept (seq 0-299), flagged implausible: visits='
  || (r->>'visits') || ' active_min=' || (r->>'active_min'))
from (select public.admin_lesson_stats('maths-attack', true) as j) x, jsonb_array_elements(j->'runs') r where r->>'run_id' = 'a0000000-0000-4000-8000-0000000000f6';
select public.t_ok((l->>'n_timed')::int = 0 and (l->>'n_incomplete')::int = 1 and l->>'mean_min' is null, 'X6 that run is not timed (n_incomplete 1): ' || l::text)
from (select public.admin_lesson_stats('maths-attack') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '2';

-- X7. Active time larger than wall time is cut to the wall time.
select public.t_as(:A);
select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run('a0000000-0000-4000-8000-0000000000f7', 'done', 'maths-attack', '3', false, false, '2 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'intro', 'next', null, 3600000) || '{"wall_ms": 1000}'::jsonb)));
reset role;
select public.t_ok(active_ms_after = 1000 and wall_ms = 1000, 'X7 step claiming 1 h active in 1 s of wall time: stored active_ms_after=' || active_ms_after)
from public.lesson_steps where run_id = 'a0000000-0000-4000-8000-0000000000f7';
set role authenticated;

-- X8. Same student replays a lesson: only the first run feeds the rates; the replay is counted apart.
select public.t_as(:B);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-replay', '1', false, false, '40 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'q', 'choice', 60000, 1000, 'not', 0))));
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-replay', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'q', 'choice', 5000, 1000, 'right', 1))));
select public.t_as(:D);
select public.t_ok((l->>'runs')::int = 2 and (l->>'replay_runs')::int = 1 and (l->>'n_timed')::int = 1 and (l->>'replay_n_timed')::int = 1
  and (l->>'n_users')::int = 1, 'X8 one student, two runs: 1 first run timed, 1 replay counted apart: ' || l::text)
from (select public.admin_lesson_stats('maths-replay') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
select public.t_ok((s->>'n_scored')::int = 1 and (s->>'n_not')::int = 1 and (s->>'n_right')::int = 0,
  'X8 step q first try: only the first run (not right): ' || s::text)
from (select public.admin_lesson_stats('maths-replay') as j) x, jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1';

-- X9. A "done" first run with no steps counts as finished but not timed, and as ended with no steps.
select public.t_as(:F);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-empty', '1'), 'steps', '[]'::jsonb));
select public.t_as(:G);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-empty', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000))));
select public.t_as(:D);
select public.t_ok((l->>'finished')::int = 2 and (l->>'n_timed')::int = 1 and (l->>'n_incomplete')::int = 1 and (l->>'n_no_steps')::int = 1,
  'X9 empty done run: finished 2, timed 1, incomplete 1, no steps 1: ' || l::text)
from (select public.admin_lesson_stats('maths-empty') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';

-- X10. A lesson id that isn't in lessons/index.js is accepted (by design: the server has no lesson catalogue).
select public.t_as(:B);
select public.t_note('X10 lesson id not in registry accepted: ' || (public.record_lesson_events(jsonb_build_object(
  'run', public.t_run(gen_random_uuid()::text, 'done', 'zz-not-a-lesson', 'x'), 'steps', '[]'::jsonb))->>'runs'));

-- X11. Full then refresher, one student: the full run has the headline minutes, the refresher (revision after the
-- lesson) still gives refresher minutes, as it's the student's first timed refresher.
select public.t_as(:F);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-refresh', '1', false, false, '50 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 600000))));
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-refresh', '1', false, false, '20 minutes') || '{"refresh":true}'::jsonb,
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000))));
select public.t_as(:D);
select public.t_ok((l->>'mean_min')::numeric = 10.00 and (l->>'n_timed')::int = 1 and (l->>'refresh_mean_min')::numeric = 1.00
  and (l->>'refresh_n_timed')::int = 1 and (l->>'refresh_runs')::int = 1 and (l->>'refresh_users')::int = 1
  and (l->>'first_runs')::int = 1 and (l->>'replay_runs')::int = 0 and (l->>'runs')::int = 2,
  'X11 full (10 min) then refresher (1 min): full mean 10.00 (n 1), refresher mean 1.00 (n 1), 1 refresher: ' || l::text)
from (select public.admin_lesson_stats('maths-refresh') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';

-- X12. A payload far over the caps isn't walked: only the first 30 runs are read.
select public.t_as(:A);
do $$
declare t0 timestamptz; ms numeric; r jsonb; big jsonb;
begin
  big := (select jsonb_agg(jsonb_build_object('run_id', 'x')) from generate_series(1, 200000));
  t0 := clock_timestamp();
  r := public.record_lesson_events(big);
  ms := round(extract(epoch from clock_timestamp() - t0) * 1000);
  perform public.t_ok((r->>'dropped')::int = 199970 and (r->>'skipped')::int = 30, format('X12 200k junk runs: 30 read, 199970 dropped unread: %s', r));
  raise notice 'NOTE X12 the call took % ms (measured, this container)', ms;
end $$;

-- X13. Timestamp words: 'now' / 'epoch' / 'infinity' are not timestamps.
select public.t_ok((public.record_lesson_events(public.t_run(gen_random_uuid()::text, 'open', 'maths-attack') || '{"started_at":"now"}'::jsonb)->>'skipped')::int = 1
  and (public.record_lesson_events(public.t_run(gen_random_uuid()::text, 'open', 'maths-attack') || '{"started_at":"epoch"}'::jsonb)->>'skipped')::int = 1
  and (public.record_lesson_events(public.t_run(gen_random_uuid()::text, 'open', 'maths-attack') || '{"started_at":"infinity"}'::jsonb)->>'skipped')::int = 1,
  'X13 started_at now / epoch / infinity all refused');

-- X14. A step seq gap (lost visits): the finished run isn't timed.
select public.record_lesson_events(jsonb_build_object('run', public.t_run('a0000000-0000-4000-8000-0000000000e1', 'done', 'maths-gap', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000), public.t_step(5, 'f', 'next', null, 60000))));
select public.t_as(:D);
select public.t_ok((l->>'n_timed')::int = 0 and (l->>'n_incomplete')::int = 1 and l->>'mean_min' is null,
  'X14 finished run with seq 0 and 5 only: not timed, incomplete 1: ' || l::text)
from (select public.admin_lesson_stats('maths-gap') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';

-- X15. "Time after answering" leaves out unanswered visits; those have their own column.
select public.t_as(:F);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-after', '1'),
  'steps', jsonb_build_array(public.t_step(0, 't', 'type', 30000, 10000, 'right'))));
select public.t_as(:G);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'stopped', 'maths-after', '1'),
  'steps', jsonb_build_array(public.t_step(0, 't', 'type', null, 200000))));
select public.t_as(:D);
select public.t_ok((s->>'n_after_time')::int = 1 and (s->>'mean_after_s')::numeric = 10.0 and (s->>'n_answer_time')::int = 1
  and (s->>'n_unanswered')::int = 1 and (s->>'mean_unanswered_s')::numeric = 200.0 and (s->>'n_left')::int = 1,
  'X15 answered (30 s + 10 s after) + unanswered (200 s): after 10.0 s (n 1), unanswered 200.0 s (n 1): ' || s::text)
from (select public.admin_lesson_stats('maths-after') as j) x, jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1';

-- X16. Drop-off: an ended run with no steps is counted on its own; leaving in the redo round is n_left_redo.
select public.t_as(:H);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'stopped', 'maths-drop', '1'), 'steps', '[]'::jsonb));
select public.t_as(:I);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'stopped', 'maths-drop', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'type', 1000, 1000, 'not'), public.t_step(1, 'b', 'next', null, 1000),
    public.t_step(2, 'a', 'type', null, 5000, null, null, 0, null, null, 2))));
select public.t_as(:J);
select public.record_lesson_events(jsonb_build_object('run', public.t_run(gen_random_uuid()::text, 'done', 'maths-drop', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'type', 1000, 1000, 'right'), public.t_step(1, 'b', 'next', null, 1000))));
select public.t_as(:D);
select public.t_ok((l->>'stopped')::int = 2 and (l->>'n_ended')::int = 3 and (l->>'n_no_steps')::int = 1
  and (select (s->>'n_left')::int = 1 and (s->>'n_left_first')::int = 0 and (s->>'n_left_redo')::int = 1 and (s->>'n_reached')::int = 2
       from jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1' and s->>'step_id' = 'a'),
  'X16 drop-off: stopped 2, ended 3, 1 with no steps; step a: left 1 (in the redo round), reached 2: ' || l::text)
from (select public.admin_lesson_stats('maths-drop') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';

-- X17. A device clock 10 minutes fast: kept (start set to now) with no sent_at; corrected exactly with sent_at.
select public.t_as(:B);
select public.t_ok((r->>'runs')::int = 1 and (r->>'steps')::int = 1, 'X17 started_at now+10 min, no sent_at: kept: ' || r::text)
from (select public.record_lesson_events(jsonb_build_object(
  'run', public.t_run('b0000000-0000-4000-8000-000000000017', 'done', 'maths-skew', '1', false, false, '-10 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 1000)))) as r) x;
select public.record_lesson_events(jsonb_build_object(
  'sent_at', (now() + interval '10 minutes')::text,
  'runs', jsonb_build_array(jsonb_build_object(
    'run', public.t_run('b0000000-0000-4000-8000-000000000018', 'done', 'maths-skew', '1', false, false, '-5 minutes'),
    'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 1000) || jsonb_build_object('shown_at', (now() + interval '6 minutes')::text))))));
reset role;
select public.t_ok(abs(extract(epoch from r.started_at - (now() - interval '5 minutes'))) < 2
  and abs(extract(epoch from s.shown_at - (now() - interval '4 minutes'))) < 2,
  'X17 with sent_at 10 min fast: start and shown_at moved back 10 min (within 2 s of the true times)')
from public.lesson_runs r join public.lesson_steps s on s.run_id = r.run_id where r.run_id = 'b0000000-0000-4000-8000-000000000018';
set role authenticated;

-- X18. A stale copy of a step (less wall time) doesn't replace the newer one.
select public.t_as(:B);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('b0000000-0000-4000-8000-000000000019', 'open', 'maths-stale', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'type', 3000, 2000, 'right'))));
select public.t_ok((r->>'stale')::int = 1 and (r->>'steps')::int = 0, 'X18 older snapshot reported stale: ' || r::text)
from (select public.record_lesson_events(jsonb_build_object('run', public.t_run('b0000000-0000-4000-8000-000000000019', 'open', 'maths-stale', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'type', null, 1000)))) as r) x;
reset role;
select public.t_ok(outcome = 'right' and active_ms_to_answer = 3000 and wall_ms = 6000, 'X18 stored step keeps the newer copy')
from public.lesson_steps where run_id = 'b0000000-0000-4000-8000-000000000019' and seq = 0;
set role authenticated;

-- X19. Abandoned is judged by last activity: a run heard from just now whose last step ended 2 h ago is abandoned;
-- a run that started 3 h ago with a step still going 10 min ago is in progress.
select public.t_as(:F);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('f0000000-0000-4000-8000-000000000019', 'open', 'maths-activity', '1', false, false, '3 hours'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000) || jsonb_build_object('shown_at', (now() - interval '2 hours 5 minutes')::text))));
select public.t_as(:G);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('90000000-0000-4000-8000-000000000019', 'open', 'maths-activity', '1', false, false, '3 hours'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000) || jsonb_build_object('shown_at', (now() - interval '10 minutes')::text))));
select public.t_as(:D);
select public.t_ok((l->>'abandoned')::int = 1 and (l->>'in_progress')::int = 1, 'X19 abandoned 1, in progress 1 (by last activity): ' || l::text)
from (select public.admin_lesson_stats('maths-activity') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
reset role;

-- X20. An abandoned run's last visit (unanswered) counts as left without an answer, not as "still on it";
-- an in-progress run's last visit is still on it and in no time.
set role authenticated;
select public.t_as(:H);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('80000000-0000-4000-8000-000000000020', 'open', 'maths-abandon', '1', false, false, '3 hours'),
  'steps', jsonb_build_array(
    public.t_step(0, 'a', 'next', null, 30000) || jsonb_build_object('shown_at', (now() - interval '2 hours 10 minutes')::text),
    public.t_step(1, 'q', 'type', null, 90000) || jsonb_build_object('shown_at', (now() - interval '2 hours')::text))));
select public.t_as(:I);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('70000000-0000-4000-8000-000000000020', 'open', 'maths-abandon', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 30000), public.t_step(1, 'q', 'type', null, 40000))));
select public.t_as(:D);
select public.t_ok((s->>'n_reached')::int = 2 and (s->>'n_open')::int = 1 and (s->>'n_unanswered')::int = 1
  and (s->>'mean_unanswered_s')::numeric = 90.0 and (s->>'n_left_first')::int = 1,
  'X20 step q: reached 2, 1 still on it (in progress), 1 left unanswered (abandoned, 90 s), 1 stopped here: ' || s::text)
from (select public.admin_lesson_stats('maths-abandon') as j) x, jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1' and s->>'step_id' = 'q';
reset role;

-- X21. A student who stops once and finishes in a later run is timed on the finished run (first TIMED run), while
-- first-try rates stay on their first run.
set role authenticated;
select public.t_as(:J);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('60000000-0000-4000-8000-000000000021', 'stopped', 'maths-comeback', '1', false, false, '50 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 20000), public.t_step(1, 'q', 'choice', 9000, 1000, 'not', 0))));
select public.record_lesson_events(jsonb_build_object('run', public.t_run('60000000-0000-4000-8000-000000000121', 'done', 'maths-comeback', '1', false, false, '20 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000), public.t_step(1, 'q', 'choice', 30000, 30000, 'right', 1))));
select public.t_as(:D);
select public.t_ok((l->>'first_runs')::int = 1 and (l->>'stopped')::int = 1 and (l->>'replay_runs')::int = 1
  and (l->>'n_timed')::int = 1 and (l->>'mean_min')::numeric = 2.00 and (l->>'replay_n_timed')::int = 0,
  'X21 stop then finish: first run stopped, the finished later run is timed (2.00 min), not a timed replay: ' || l::text)
from (select public.admin_lesson_stats('maths-comeback') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
select public.t_ok((s->>'n_scored')::int = 1 and (s->>'n_not')::int = 1,
  'X21 step q first try is the first run (not): ' || s::text)
from (select public.admin_lesson_stats('maths-comeback') as j) x, jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1' and s->>'step_id' = 'q';
reset role;

-- X22. Reading / answering / feedback: the question-up time is stored, clamped to the time to answer, null on a
-- 'next' step, and the lesson's mean minutes split three ways.
set role authenticated;
select public.t_as(:I); -- E is the flooder from X4, past the 24 h cap
select public.record_lesson_events(jsonb_build_object('run', public.t_run('e0000000-0000-4000-8000-000000000022', 'done', 'maths-split', '1'),
  'steps', jsonb_build_array(
    public.t_step(0, 'a', 'next', null, 60000) || '{"active_ms_to_task": 5000}'::jsonb,
    public.t_step(1, 'q', 'choice', 50000, 10000, 'right', 1) || '{"active_ms_to_task": 20000}'::jsonb,
    public.t_step(2, 't', 'type', 15000, 30000, 'right') || '{"active_ms_to_task": 999999}'::jsonb)));
reset role; -- the table itself is read as the owner (students can't select from it)
select public.t_note('X22 rows: ' || (select string_agg(seq || '=' || coalesce(active_ms_to_task::text,'null') || '/' || coalesce(active_ms_to_answer::text,'null'), ' ' order by seq) from public.lesson_steps where run_id = 'e0000000-0000-4000-8000-000000000022')
  || ' reply ' || coalesce((select count(*)::text from public.lesson_runs where run_id = 'e0000000-0000-4000-8000-000000000022'), '?'));
select public.t_ok(
  (select active_ms_to_task from public.lesson_steps where run_id = 'e0000000-0000-4000-8000-000000000022' and seq = 0) is null
  and (select active_ms_to_task from public.lesson_steps where run_id = 'e0000000-0000-4000-8000-000000000022' and seq = 1) = 20000
  and (select active_ms_to_task from public.lesson_steps where run_id = 'e0000000-0000-4000-8000-000000000022' and seq = 2) = 15000,
  'X22 stored: next -> null, 20000 kept, 999999 clamped to the 15000 to answer');
set role authenticated;
select public.t_as(:D);
-- read 60 + 20 + 15 = 95 s; answering 30 + 0 = 30 s; feedback 10 + 30 = 40 s; total 165 s
select public.t_ok((l->>'mean_min')::numeric = 2.75 and (l->>'mean_read_min')::numeric = 1.58
  and (l->>'mean_answer_min')::numeric = 0.50 and (l->>'mean_feedback_min')::numeric = 0.67,
  'X22 split: 2.75 min = reading 1.58 + answering 0.50 + feedback 0.67: ' || l::text)
from (select public.admin_lesson_stats('maths-split') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
select public.t_ok((s->>'median_read_s')::numeric = 20.0 and (s->>'median_question_s')::numeric = 30.0 and (s->>'n_question_time')::int = 1,
  'X22 step q: 20 s reading, 30 s on the question: ' || s::text)
from (select public.admin_lesson_stats('maths-split') as j) x, jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1' and s->>'step_id' = 'q';
reset role;

-- X23. Refresher then full, one student: the finished refresher is their first run and first timed run, so the full
-- run after it is a replay (they've seen the questions) and stays out of the headline minutes.
set role authenticated;
select public.t_as(:H);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('80000000-0000-4000-8000-000000000023', 'done', 'maths-refreshfull', '1', false, false, '50 minutes') || '{"refresh":true}'::jsonb,
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 60000))));
select public.record_lesson_events(jsonb_build_object('run', public.t_run('80000000-0000-4000-8000-000000000123', 'done', 'maths-refreshfull', '1', false, false, '20 minutes'),
  'steps', jsonb_build_array(public.t_step(0, 'a', 'next', null, 300000))));
select public.t_as(:D);
select public.t_ok((l->>'refresh_n_timed')::int = 1 and (l->>'n_timed')::int = 0 and l->>'mean_min' is null
  and (l->>'first_runs')::int = 0 and (l->>'replay_runs')::int = 1
  and (l->>'replay_n_timed')::int = 1 and (l->>'replay_median_min')::numeric = 5.00,
  'X23 refresher then full: refresher timed 1, full timed 0, the full run is a replay (5.00): ' || l::text)
from (select public.admin_lesson_stats('maths-refreshfull') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
reset role;

-- X24. A refresher never feeds a step: G's refresher, stopped on A1 after getting it wrong, adds no A1 row (not its
-- right rate, times or "left here"); J's full first run does.
set role authenticated;
select public.t_as(:G);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('80000000-0000-4000-8000-000000000024', 'stopped', 'maths-refresh-steps', '1') || '{"refresh":true}'::jsonb,
  'steps', jsonb_build_array(public.t_step(0, 'A1', 'type', 40000, 5000, 'not', null, 0, 0, 5))));
select public.t_as(:D);
select public.t_ok(not exists (select 1 from (select public.admin_lesson_stats('maths-refresh-steps') as j) x, jsonb_array_elements(j->'steps') s
  where s->>'step_id' = 'A1' and (s->>'n_reached')::int > 0),
  'X24 refresher (A1 not, left there): no A1 step row');
select public.t_as(:J);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('80000000-0000-4000-8000-000000000124', 'done', 'maths-refresh-steps', '1'),
  'steps', jsonb_build_array(public.t_step(0, 'A1', 'type', 30000, 5000, 'right', null, 0, 5, 5))));
select public.t_as(:D);
select public.t_ok((s->>'n_reached')::int = 1 and (s->>'n_right')::int = 1 and (s->>'n_not')::int = 0
  and (s->>'n_left')::int = 0 and (s->>'n_users')::int = 1 and (s->>'median_answer_s')::numeric = 30.0,
  'X24 full first run feeds A1 (reached 1, right 1), the refresher adds nothing (not 0, left 0): ' || s::text)
from (select public.admin_lesson_stats('maths-refresh-steps') as j) x, jsonb_array_elements(j->'steps') s where s->>'lesson_v' = '1' and s->>'step_id' = 'A1';
select public.t_ok((l->>'runs')::int = 2 and (l->>'refresh_runs')::int = 1 and (l->>'first_runs')::int = 1,
  'X24 the refresher is stored (runs 2, refresh_runs 1, first_runs 1), so the missing A1 data is the filter: ' || l::text)
from (select public.admin_lesson_stats('maths-refresh-steps') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
select public.t_ok(exists (select 1 from (select public.admin_lesson_stats('maths-refresh') as j) x, jsonb_array_elements(j->'runs') r
    where (r->>'refresh')::boolean and not (r->>'replay')::boolean)
  and exists (select 1 from (select public.admin_lesson_stats('maths-refreshfull') as j) x, jsonb_array_elements(j->'runs') r
    where not (r->>'refresh')::boolean and (r->>'replay')::boolean),
  'X24 run list: a refresher is never marked replay; a full run after a refresher is');
reset role;

-- X25. A refresher that teaches A1 twice (after round 1, then again after the exam, as the player's second pass does)
-- is timed: every visit is stored even though A1 repeats, and its minutes are the sum of all four visits.
set role authenticated;
select public.t_as(:G);
select public.record_lesson_events(jsonb_build_object('run', public.t_run('80000000-0000-4000-8000-000000000025', 'done', 'maths-refresh-twice', '1') || '{"refresh":true}'::jsonb,
  'steps', jsonb_build_array(
    public.t_step(0, 'round-1', 'questions', 60000, 30000, 'partly', null, 0, 3, 5),
    public.t_step(1, 'A1', 'type', 30000, 10000, 'right'),
    public.t_step(2, 'exam', 'questions', 60000, 30000, 'partly', null, 0, 6, 10),
    public.t_step(3, 'A1', 'type', 20000, 10000, 'right', null, 0, null, null, 2))));
select public.t_as(:D);
select public.t_ok((l->>'refresh_runs')::int = 1 and (l->>'refresh_finished')::int = 1 and (l->>'refresh_n_timed')::int = 1
  and (l->>'refresh_median_min')::numeric = 4.17 and coalesce((l->>'n_timed')::int, 0) = 0,
  'X25 refresher with A1 taught twice is timed: 4.17 min from all four visits, no full minutes: ' || l::text)
from (select public.admin_lesson_stats('maths-refresh-twice') as j) x, jsonb_array_elements(j->'lessons') l where l->>'lesson_v' = '1';
reset role;
