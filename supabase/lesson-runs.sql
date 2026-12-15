-- Bear lesson run tracker. Run this in the Supabase SQL editor after
-- schema.sql and feedback.sql (it uses public.is_admin()). Safe to re-run.
--
-- Every time a student moves through a Bear lesson, the browser records one
-- row per step visit: active time on the screen (tab visible, idle gaps over
-- 5 minutes left out), wall-clock time, how many paragraphs they tapped
-- through, and how the answer went (right / partly / not, a box score, the
-- option picked, how many questions they asked Bear). The student's typed
-- answer is never sent. Rows queue in the browser and arrive through
-- record_lesson_events(); admins read the totals with admin_lesson_stats()
-- (admin-stats/lessons.html).
--
-- payload accepted by record_lesson_events (one run, or several):
--   {"run": {"run_id": "<uuid>", "lesson_id": "maths-statistics-1", "lesson_v": "4",
--            "started_at": "...", "ended_at": null, "status": "open",
--            "short": false, "sim": false, "device": "desktop", "test": false},
--    "steps": [{"seq": 0, "step_id": "intro", "part": 1, "kind": "next", "attempt": 1,
--               "skipped": false, "shown_at": "...", "active_ms_to_answer": null,
--               "active_ms_after": 41000, "wall_ms": 45000, "beats": 3,
--               "outcome": null, "got": null, "of": null, "picked": null, "asks": 0}, ...]}
--   Also accepted: an array of those, {"runs": [...]}, the run's fields at the
--   top level instead of under "run", and "events" instead of "steps".
--   At most 30 runs and 60 steps per call: steps past the 60th are not saved
--   and are counted in the reply's "dropped", so send in batches of 60 or fewer.
--   Bad rows are skipped, never raised, so one odd row can't block the queue.

-- ── Tables ───────────────────────────────────────────────────────────────

create table if not exists public.lesson_runs (
  run_id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null check (lesson_id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  lesson_v text not null default '' check (lesson_v ~ '^[A-Za-z0-9._-]{0,20}$'),
  started_at timestamptz not null,
  ended_at timestamptz,
  status text not null default 'open' check (status in ('open', 'stopped', 'done')),
  short boolean not null default false,
  sim boolean not null default false,
  device text check (device is null or device in ('mobile', 'tablet', 'desktop')),
  test boolean not null default false,
  is_admin boolean not null default false,   -- stamped by the server from public.is_admin()
  excluded boolean not null default false,   -- set by an admin to leave a run out of the stats
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists lesson_runs_lesson_idx on public.lesson_runs (lesson_id, lesson_v);
create index if not exists lesson_runs_user_idx on public.lesson_runs (user_id);

create table if not exists public.lesson_steps (
  run_id uuid not null references public.lesson_runs(run_id) on delete cascade,
  seq integer not null check (seq between 0 and 999),
  step_id text not null check (step_id ~ '^[A-Za-z0-9._-]{1,60}$'),
  part text check (part is null or part ~ '^[A-Za-z0-9 ._-]{0,40}$'),
  kind text not null check (kind in ('next', 'choice', 'type', 'questions')),
  attempt smallint not null default 1 check (attempt between 1 and 9),
  skipped boolean not null default false,
  shown_at timestamptz,
  active_ms_to_answer integer check (active_ms_to_answer between 0 and 14400000),
  active_ms_after integer check (active_ms_after between 0 and 14400000),
  wall_ms integer check (wall_ms between 0 and 14400000),
  beats integer check (beats between 0 and 500),
  outcome text check (outcome is null or outcome in ('right', 'partly', 'not')),
  got numeric check (got between 0 and 1000),
  "of" numeric check ("of" between 0 and 1000),
  picked integer check (picked between -1 and 99),
  asks integer not null default 0 check (asks between 0 and 100),
  updated_at timestamptz not null default now(),
  primary key (run_id, seq)
);

create index if not exists lesson_steps_step_idx on public.lesson_steps (step_id);

alter table public.lesson_runs enable row level security;
alter table public.lesson_steps enable row level security;

drop policy if exists "Read own or admin lesson runs" on public.lesson_runs;
create policy "Read own or admin lesson runs"
  on public.lesson_runs for select
  to authenticated
  using ((select auth.uid()) = user_id or (select public.is_admin()));

drop policy if exists "Read own or admin lesson steps" on public.lesson_steps;
create policy "Read own or admin lesson steps"
  on public.lesson_steps for select
  to authenticated
  using (exists (
    select 1 from public.lesson_runs r
    where r.run_id = lesson_steps.run_id
      and ((select auth.uid()) = r.user_id or (select public.is_admin()))
  ));

-- Writes only go through record_lesson_events(), which checks and clamps.
revoke all on public.lesson_runs from anon, authenticated;
revoke all on public.lesson_steps from anon, authenticated;
grant select on public.lesson_runs to authenticated;
grant select on public.lesson_steps to authenticated;

-- ── Helpers (internal; not callable from the browser) ─────────────────────

-- A timestamp, or null when it isn't one. (The callers check the range.)
create or replace function public.lesson_ts(v text)
returns timestamptz
language plpgsql
immutable
set search_path = ''
as $$
declare
  t timestamptz;
begin
  if v is null or v = '' then
    return null;
  end if;
  begin
    t := v::timestamptz;
  exception when others then
    return null;
  end;
  return t;
end;
$$;

-- A whole number from JSON, or null when it isn't one.
create or replace function public.lesson_int(v text)
returns bigint
language plpgsql
immutable
set search_path = ''
as $$
begin
  if v is null or v !~ '^\s*-?[0-9]+(\.[0-9]+)?\s*$' then
    return null;
  end if;
  return round(v::numeric)::bigint;
exception when others then
  return null;
end;
$$;

-- Milliseconds: null when missing or negative, at most 4 hours.
create or replace function public.lesson_ms(v text)
returns integer
language sql
immutable
set search_path = ''
as $$
  select case
    when public.lesson_int(v) is null or public.lesson_int(v) < 0 then null
    else least(public.lesson_int(v), 14400000)::integer
  end;
$$;

-- true only for JSON true (or "true"/"1"); anything else is false.
create or replace function public.lesson_bool(v text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select coalesce(lower(btrim(v)) in ('true', 't', '1'), false);
$$;

-- Supabase's default privileges grant EXECUTE on new public functions to anon
-- and authenticated directly, so revoking from public alone isn't enough.
revoke all on function public.lesson_ts(text) from public, anon, authenticated;
revoke all on function public.lesson_bool(text) from public, anon, authenticated;
revoke all on function public.lesson_int(text) from public, anon, authenticated;
revoke all on function public.lesson_ms(text) from public, anon, authenticated;

-- ── Writing ──────────────────────────────────────────────────────────────

create or replace function public.record_lesson_events(payload jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_admin boolean;
  v_runs jsonb;
  v_item jsonb;
  v_run jsonb;
  v_steps jsonb;
  v_step jsonb;
  v_run_id uuid;
  v_owner uuid;
  v_started timestamptz;
  v_ended timestamptz;
  v_status text;
  v_lesson text;
  v_ver text;
  v_device text;
  v_seq bigint;
  v_kind text;
  v_step_id text;
  v_part text;
  v_shown timestamptz;
  v_outcome text;
  v_got numeric;
  v_of numeric;
  v_picked bigint;
  v_attempt bigint;
  v_runs_seen integer := 0;
  v_steps_seen integer := 0;
  v_ok_runs integer := 0;
  v_ok_steps integer := 0;
  v_skipped integer := 0;
  v_foreign integer := 0;
  v_dropped integer := 0;
  v_now timestamptz := now();
begin
  if v_uid is null then
    raise exception 'Sign in to record lesson runs.';
  end if;
  v_admin := coalesce(public.is_admin(), false);

  -- Normalise to an array of runs.
  if payload is null then
    return jsonb_build_object('runs', 0, 'steps', 0);
  elsif jsonb_typeof(payload) = 'array' then
    v_runs := payload;
  elsif jsonb_typeof(payload) = 'object' and jsonb_typeof(payload->'runs') = 'array' then
    v_runs := payload->'runs';
  elsif jsonb_typeof(payload) = 'object' then
    v_runs := jsonb_build_array(payload);
  else
    return jsonb_build_object('runs', 0, 'steps', 0);
  end if;

  for v_item in select value from jsonb_array_elements(v_runs) loop
    if jsonb_typeof(v_item) <> 'object' then
      v_skipped := v_skipped + 1;
      continue;
    end if;
    v_runs_seen := v_runs_seen + 1;
    v_run := case when jsonb_typeof(v_item->'run') = 'object' then v_item->'run' else v_item end;
    v_steps := case
      when jsonb_typeof(v_item->'steps') = 'array' then v_item->'steps'
      when jsonb_typeof(v_item->'events') = 'array' then v_item->'events'
      else '[]'::jsonb
    end;

    if v_runs_seen > 30 then
      v_dropped := v_dropped + 1 + jsonb_array_length(v_steps);
      continue;
    end if;

    -- The run record.
    begin
      v_run_id := (v_run->>'run_id')::uuid;
    exception when others then
      v_run_id := null;
    end;
    v_lesson := v_run->>'lesson_id';
    v_ver := coalesce(v_run->>'lesson_v', '');
    v_started := public.lesson_ts(v_run->>'started_at');
    v_ended := public.lesson_ts(v_run->>'ended_at');
    v_status := coalesce(v_run->>'status', 'open');
    v_device := v_run->>'device';

    if v_run_id is null
      or coalesce(v_lesson, '') !~ '^[a-z0-9][a-z0-9-]{0,79}$'
      or v_started is null
      or v_started > v_now + interval '5 minutes'
      or v_started < v_now - interval '30 days' then
      v_skipped := v_skipped + 1 + jsonb_array_length(v_steps);
      continue;
    end if;
    if v_ver !~ '^[A-Za-z0-9._-]{0,20}$' then
      v_ver := '';
    end if;
    if v_status not in ('open', 'stopped', 'done') then
      v_status := 'open';
    end if;
    if v_device is not null and v_device not in ('mobile', 'tablet', 'desktop') then
      v_device := null;
    end if;
    if v_ended is not null
      and (v_ended > v_now + interval '5 minutes' or v_ended < v_started) then
      v_ended := null;
    end if;

    -- A run belongs to whoever wrote it first.
    insert into public.lesson_runs as r
      (run_id, user_id, lesson_id, lesson_v, started_at, ended_at, status,
       short, sim, device, test, is_admin)
    values
      (v_run_id, v_uid, v_lesson, v_ver, v_started, v_ended, v_status,
       public.lesson_bool(v_run->>'short'),
       public.lesson_bool(v_run->>'sim'),
       v_device,
       public.lesson_bool(v_run->>'test'),
       v_admin)
    on conflict (run_id) do nothing;

    select r.user_id into v_owner from public.lesson_runs r where r.run_id = v_run_id;
    if v_owner is distinct from v_uid then
      v_foreign := v_foreign + 1;
      continue;
    end if;

    -- Resends are harmless: the furthest status wins (done > stopped > open),
    -- the latest end time is kept, short / test / sim only ever turn on.
    update public.lesson_runs r set
      status = case
        when array_position(array['open', 'stopped', 'done'], v_status)
           > array_position(array['open', 'stopped', 'done'], r.status) then v_status
        else r.status end,
      ended_at = case
        when v_ended is null then r.ended_at
        when r.ended_at is null then v_ended
        else greatest(r.ended_at, v_ended) end,
      short = r.short or public.lesson_bool(v_run->>'short'),
      test = r.test or public.lesson_bool(v_run->>'test'),
      sim = r.sim or public.lesson_bool(v_run->>'sim'),
      is_admin = r.is_admin or v_admin,
      updated_at = v_now
    where r.run_id = v_run_id;
    v_ok_runs := v_ok_runs + 1;

    -- Its step visits.
    for v_step in select value from jsonb_array_elements(v_steps) loop
      v_steps_seen := v_steps_seen + 1;
      if v_steps_seen > 60 then
        v_dropped := v_dropped + 1;
        continue;
      end if;
      if jsonb_typeof(v_step) <> 'object' then
        v_skipped := v_skipped + 1;
        continue;
      end if;
      v_seq := public.lesson_int(v_step->>'seq');
      v_kind := v_step->>'kind';
      v_step_id := v_step->>'step_id';
      v_part := v_step->>'part';
      v_attempt := coalesce(public.lesson_int(v_step->>'attempt'), 1);
      if v_seq is null or v_seq < 0 or v_seq > 999
        or coalesce(v_kind, '') not in ('next', 'choice', 'type', 'questions')
        or coalesce(v_step_id, '') !~ '^[A-Za-z0-9._-]{1,60}$'
        or v_attempt < 1 or v_attempt > 9 then
        v_skipped := v_skipped + 1;
        continue;
      end if;
      if v_part is not null and v_part !~ '^[A-Za-z0-9 ._-]{0,40}$' then
        v_part := null;
      end if;
      v_shown := public.lesson_ts(v_step->>'shown_at');
      if v_shown is not null
        and (v_shown > v_now + interval '5 minutes' or v_shown < v_now - interval '30 days') then
        v_shown := null;
      end if;
      v_outcome := v_step->>'outcome';
      if v_outcome is not null and v_outcome not in ('right', 'partly', 'not') then
        v_outcome := null;
      end if;
      v_of := public.lesson_int(v_step->>'of');
      v_got := case when (v_step->>'got') ~ '^\s*-?[0-9]+(\.[0-9]+)?\s*$'
                    then (v_step->>'got')::numeric end;
      if v_of is null or v_of <= 0 or v_of > 1000 then
        v_of := null;
        v_got := null;
      elsif v_got is not null then
        v_got := greatest(0, least(v_got, v_of));
      end if;
      v_picked := public.lesson_int(v_step->>'picked');
      if v_picked is not null and (v_picked < -1 or v_picked > 99) then
        v_picked := null;
      end if;

      begin
      insert into public.lesson_steps as s
        (run_id, seq, step_id, part, kind, attempt, skipped, shown_at,
         active_ms_to_answer, active_ms_after, wall_ms, beats,
         outcome, got, "of", picked, asks)
      values
        (v_run_id, v_seq::integer, v_step_id, v_part, v_kind, v_attempt::smallint,
         public.lesson_bool(v_step->>'skipped'), v_shown,
         public.lesson_ms(v_step->>'active_ms_to_answer'),
         public.lesson_ms(v_step->>'active_ms_after'),
         public.lesson_ms(v_step->>'wall_ms'),
         case when public.lesson_int(v_step->>'beats') is null then null
              else least(greatest(public.lesson_int(v_step->>'beats'), 0), 500)::integer end,
         v_outcome, v_got, v_of, v_picked::integer,
         coalesce(least(greatest(public.lesson_int(v_step->>'asks'), 0), 100), 0)::integer)
      on conflict (run_id, seq) do update set
        step_id = excluded.step_id,
        part = excluded.part,
        kind = excluded.kind,
        attempt = excluded.attempt,
        skipped = excluded.skipped,
        shown_at = excluded.shown_at,
        active_ms_to_answer = excluded.active_ms_to_answer,
        active_ms_after = excluded.active_ms_after,
        wall_ms = excluded.wall_ms,
        beats = excluded.beats,
        outcome = excluded.outcome,
        got = excluded.got,
        "of" = excluded."of",
        picked = excluded.picked,
        asks = excluded.asks,
        updated_at = v_now;
      v_ok_steps := v_ok_steps + 1;
      exception when others then
        -- A value the checks above missed: skip this row only, so it can't
        -- block the browser's queue for good.
        v_skipped := v_skipped + 1;
      end;
    end loop;
  end loop;

  return jsonb_build_object(
    'runs', v_ok_runs, 'steps', v_ok_steps,
    'skipped', v_skipped, 'foreign', v_foreign, 'dropped', v_dropped);
end;
$$;

-- ── Reading (admins only) ───────────────────────────────────────────────

-- One JSON object:
--   lessons: per lesson and version (lesson_v = null on the "all versions" row):
--            runs, finished, stopped, abandoned, in_progress, n_ended,
--            finish_rate (finished / n_ended), n_timed, and mean/median/p25/p75
--            active minutes of finished runs
--   steps:   per lesson, version and step (first attempts, skipped visits left out)
--   hidden:  per lesson, runs the admin / simulator switches are hiding
--   runs:    each lesson's 300 most recent runs in scope, excluded ones too
--            (so they can be put back)
-- Test runs and excluded runs are never counted. An open run counts as
-- in progress until it has had no update for 1 hour, then as abandoned.
create or replace function public.admin_lesson_stats(
  p_lesson text default null,
  include_admin boolean default false,
  include_sim boolean default false
)
returns jsonb
language plpgsql
security definer
set search_path = ''
stable
as $$
declare
  result jsonb;
begin
  if not public.is_admin() then
    raise exception 'Only admins can read lesson stats.';
  end if;

  with
  base as (
    select r.*,
      case
        when r.status = 'done' then 'finished'
        when r.status = 'stopped' then 'stopped'
        when r.updated_at < now() - interval '1 hour' then 'abandoned'
        else 'in_progress'
      end as state
    from public.lesson_runs r
    where not r.test
      and not r.excluded
      and (p_lesson is null or r.lesson_id = p_lesson)
  ),
  scoped as (
    select b.* from base b
    where (include_admin or not b.is_admin)
      and (include_sim or not b.sim)
  ),
  run_time as (
    select s.run_id,
      sum(coalesce(s.active_ms_to_answer, 0) + coalesce(s.active_ms_after, 0)) as active_ms,
      max(s.seq) filter (where not s.skipped) as last_seq,
      count(*) as visits
    from public.lesson_steps s
    join scoped r on r.run_id = s.run_id
    group by s.run_id
  ),
  lessons as (
    select
      r.lesson_id,
      case when grouping(r.lesson_v) = 1 then null else r.lesson_v end as lesson_v,
      count(*) as runs,
      count(*) filter (where r.state = 'finished') as finished,
      count(*) filter (where r.state = 'stopped') as stopped,
      count(*) filter (where r.state = 'abandoned') as abandoned,
      count(*) filter (where r.state = 'in_progress') as in_progress,
      count(*) filter (where r.state <> 'in_progress') as n_ended,
      round(count(*) filter (where r.state = 'finished')::numeric
        / nullif(count(*) filter (where r.state <> 'in_progress'), 0), 3) as finish_rate,
      count(*) filter (where r.short) as short_runs,
      count(t.active_ms) filter (where r.state = 'finished') as n_timed,
      round(avg(t.active_ms) filter (where r.state = 'finished') / 60000.0, 2) as mean_min,
      round((percentile_cont(0.5) within group (order by t.active_ms)
        filter (where r.state = 'finished'))::numeric / 60000.0, 2) as median_min,
      round((percentile_cont(0.25) within group (order by t.active_ms)
        filter (where r.state = 'finished'))::numeric / 60000.0, 2) as p25_min,
      round((percentile_cont(0.75) within group (order by t.active_ms)
        filter (where r.state = 'finished'))::numeric / 60000.0, 2) as p75_min,
      min(r.started_at) as first_run,
      max(r.started_at) as last_run
    from scoped r
    left join run_time t on t.run_id = r.run_id
    group by grouping sets ((r.lesson_id, r.lesson_v), (r.lesson_id))
  ),
  -- The first visit to each step in each run (redo-round visits left out).
  first_visits as (
    select distinct on (s.run_id, s.step_id)
      s.*, r.lesson_id, r.lesson_v
    from public.lesson_steps s
    join scoped r on r.run_id = s.run_id
    where s.attempt = 1
    order by s.run_id, s.step_id, s.seq
  ),
  -- Runs that ended (stopped, or abandoned) and the step they were last on.
  left_at as (
    select r.lesson_id, r.lesson_v, s.step_id, r.run_id
    from scoped r
    join run_time t on t.run_id = r.run_id
    join public.lesson_steps s on s.run_id = r.run_id and s.seq = t.last_seq
    where r.state in ('stopped', 'abandoned')
  ),
  steps as (
    select
      v.lesson_id,
      case when grouping(v.lesson_v) = 1 then null else v.lesson_v end as lesson_v,
      v.step_id,
      mode() within group (order by v.kind) as kind,
      mode() within group (order by v.part) as part,
      percentile_disc(0.5) within group (order by v.seq) as pos,
      count(*) filter (where not v.skipped) as n_reached,
      count(*) filter (where v.skipped) as n_skipped,
      count(v.active_ms_to_answer) filter (where not v.skipped) as n_answer_time,
      round(avg(v.active_ms_to_answer) filter (where not v.skipped) / 1000.0, 1) as mean_answer_s,
      round((percentile_cont(0.5) within group (order by v.active_ms_to_answer)
        filter (where not v.skipped))::numeric / 1000.0, 1) as median_answer_s,
      count(v.active_ms_after) filter (where not v.skipped) as n_after_time,
      round(avg(v.active_ms_after) filter (where not v.skipped) / 1000.0, 1) as mean_after_s,
      round((percentile_cont(0.5) within group (order by v.active_ms_after)
        filter (where not v.skipped))::numeric / 1000.0, 1) as median_after_s,
      count(*) filter (where not v.skipped and (v.active_ms_to_answer is not null or v.active_ms_after is not null)) as n_total_time,
      round(avg(coalesce(v.active_ms_to_answer, 0) + coalesce(v.active_ms_after, 0))
        filter (where not v.skipped and (v.active_ms_to_answer is not null or v.active_ms_after is not null)) / 1000.0, 1) as mean_total_s,
      round((percentile_cont(0.5) within group (order by coalesce(v.active_ms_to_answer, 0) + coalesce(v.active_ms_after, 0))
        filter (where not v.skipped and (v.active_ms_to_answer is not null or v.active_ms_after is not null)))::numeric / 1000.0, 1) as median_total_s,
      round(avg(v.wall_ms) filter (where not v.skipped) / 1000.0, 1) as mean_wall_s,
      round(avg(v.beats) filter (where not v.skipped), 2) as mean_beats,
      count(v.outcome) filter (where not v.skipped) as n_scored,
      count(*) filter (where not v.skipped and v.outcome = 'right') as n_right,
      count(*) filter (where not v.skipped and v.outcome = 'partly') as n_partly,
      count(*) filter (where not v.skipped and v.outcome = 'not') as n_not,
      count(v."of") filter (where not v.skipped) as n_boxes,
      round(avg(v.got) filter (where not v.skipped and v."of" is not null), 2) as mean_got,
      round(avg(v."of") filter (where not v.skipped and v."of" is not null), 2) as mean_of,
      round(avg(v.asks) filter (where not v.skipped), 3) as mean_asks,
      coalesce(sum(v.asks) filter (where not v.skipped), 0) as total_asks
    from first_visits v
    group by grouping sets ((v.lesson_id, v.lesson_v, v.step_id), (v.lesson_id, v.step_id))
  ),
  picks as (
    select lesson_id, lesson_v, step_id, jsonb_object_agg(picked::text, n) as picked
    from (
      select v.lesson_id,
        case when grouping(v.lesson_v) = 1 then null else v.lesson_v end as lesson_v,
        v.step_id, v.picked, count(*) as n
      from first_visits v
      where not v.skipped and v.picked is not null and v.kind = 'choice'
      group by grouping sets ((v.lesson_id, v.lesson_v, v.step_id, v.picked), (v.lesson_id, v.step_id, v.picked))
    ) p
    group by lesson_id, lesson_v, step_id
  ),
  lefts as (
    select l.lesson_id,
      case when grouping(l.lesson_v) = 1 then null else l.lesson_v end as lesson_v,
      l.step_id, count(*) as n_left
    from left_at l
    group by grouping sets ((l.lesson_id, l.lesson_v, l.step_id), (l.lesson_id, l.step_id))
  ),
  redo as (
    select r.lesson_id,
      case when grouping(r.lesson_v) = 1 then null else r.lesson_v end as lesson_v,
      s.step_id,
      count(*) as n_redo,
      count(s.outcome) as n_redo_scored,
      count(*) filter (where s.outcome = 'right') as n_redo_right
    from public.lesson_steps s
    join scoped r on r.run_id = s.run_id
    where s.attempt > 1 and not s.skipped
    group by grouping sets ((r.lesson_id, r.lesson_v, s.step_id), (r.lesson_id, s.step_id))
  ),
  hidden as (
    select b.lesson_id,
      count(*) filter (where not b.is_admin and not b.sim) as students,
      count(*) filter (where b.is_admin) as admin,
      count(*) filter (where b.sim) as sim
    from base b
    group by b.lesson_id
  ),
  recent as (
    select r.run_id, r.lesson_id, r.lesson_v, r.started_at, r.ended_at, r.status, st.state,
      r.short, r.sim, r.device, r.is_admin, r.excluded,
      round(t.active_ms / 60000.0, 2) as active_min, t.visits
    from public.lesson_runs r
    left join lateral (
      select sum(coalesce(s.active_ms_to_answer, 0) + coalesce(s.active_ms_after, 0)) as active_ms,
        count(*) as visits
      from public.lesson_steps s where s.run_id = r.run_id
    ) t on true
    cross join lateral (
      select case
        when r.status = 'done' then 'finished'
        when r.status = 'stopped' then 'stopped'
        when r.updated_at < now() - interval '1 hour' then 'abandoned'
        else 'in_progress' end as state
    ) st
    where not r.test
      and (p_lesson is null or r.lesson_id = p_lesson)
      and (include_admin or not r.is_admin)
      and (include_sim or not r.sim)
  ),
  recent_capped as (
    select x.*, row_number() over (partition by x.lesson_id order by x.started_at desc) as nth
    from recent x
  )
  select jsonb_build_object(
    'generated_at', now(),
    'lessons', coalesce((select jsonb_agg(to_jsonb(l) order by l.lesson_id, l.lesson_v nulls first) from lessons l), '[]'::jsonb),
    'steps', coalesce((
      select jsonb_agg(
        to_jsonb(s)
        || jsonb_build_object(
          'picked', p.picked,
          'n_left', coalesce(lf.n_left, 0),
          'n_redo', coalesce(rd.n_redo, 0),
          'n_redo_scored', coalesce(rd.n_redo_scored, 0),
          'n_redo_right', coalesce(rd.n_redo_right, 0))
        order by s.lesson_id, s.lesson_v nulls first, s.pos, s.step_id)
      from steps s
      left join picks p on p.lesson_id = s.lesson_id and p.step_id = s.step_id
        and p.lesson_v is not distinct from s.lesson_v
      left join lefts lf on lf.lesson_id = s.lesson_id and lf.step_id = s.step_id
        and lf.lesson_v is not distinct from s.lesson_v
      left join redo rd on rd.lesson_id = s.lesson_id and rd.step_id = s.step_id
        and rd.lesson_v is not distinct from s.lesson_v
    ), '[]'::jsonb),
    'hidden', coalesce((select jsonb_agg(to_jsonb(h) order by h.lesson_id) from hidden h), '[]'::jsonb),
    'runs', coalesce((select jsonb_agg(to_jsonb(x) - 'nth' order by x.started_at desc) from recent_capped x where x.nth <= 300), '[]'::jsonb)
  ) into result;

  return result;
end;
$$;

-- Leave one run out of the stats (or put it back). Returns false when the
-- run doesn't exist.
create or replace function public.admin_exclude_lesson_run(run_id uuid, excluded boolean)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can exclude lesson runs.';
  end if;
  update public.lesson_runs r
    set excluded = coalesce(admin_exclude_lesson_run.excluded, false)
    where r.run_id = admin_exclude_lesson_run.run_id;
  return found;
end;
$$;

revoke all on function public.record_lesson_events(jsonb) from public, anon;
revoke all on function public.admin_lesson_stats(text, boolean, boolean) from public, anon;
revoke all on function public.admin_exclude_lesson_run(uuid, boolean) from public, anon;
grant execute on function public.record_lesson_events(jsonb) to authenticated;
grant execute on function public.admin_lesson_stats(text, boolean, boolean) to authenticated;
grant execute on function public.admin_exclude_lesson_run(uuid, boolean) to authenticated;
