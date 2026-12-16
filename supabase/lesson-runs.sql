-- Bear lesson run tracker. Run this in the Supabase SQL editor after
-- schema.sql and feedback.sql (it uses public.is_admin()). Safe to re-run.
--
-- Every time a student moves through a Bear lesson, the browser records one
-- row per step visit: active time on the screen (tab visible; an idle gap
-- with no tap or key press counts for at most 5 minutes), wall-clock time,
-- how many paragraphs they tapped through, and how the answer went (right /
-- partly / not, a box score, the option picked, how many questions they asked
-- Bear). The student's typed answer is never sent. Rows queue in the browser
-- and arrive through record_lesson_events(); admins read the totals with
-- admin_lesson_stats() (admin-stats/lessons.html).
--
-- payload accepted by record_lesson_events (one run, or several):
--   {"sent_at": "<the browser's clock when it sent this>",
--    "runs": [{"run": {"run_id": "<uuid>", "lesson_id": "maths-statistics-1", "lesson_v": "4",
--            "started_at": "...", "ended_at": null, "status": "open",
--            "refresh": false, "sim": false, "device": "desktop", "test": false},
--    "steps": [{"seq": 0, "step_id": "intro", "part": 1, "kind": "next", "attempt": 1,
--               "skipped": false, "shown_at": "...", "active_ms_to_answer": null,
--               "active_ms_after": 41000, "wall_ms": 45000, "beats": 3,
--               "outcome": null, "got": null, "of": null, "picked": null, "asks": 0}, ...]}]}
--   Also accepted: an array of runs, a single {run, steps}, the run's fields at
--   the top level instead of under "run", and "events" instead of "steps".
--   sent_at lets the server correct a device clock that is fast or slow: every
--   timestamp is moved by (server now - sent_at). Without it, a time in the
--   future is set to now.
--   At most 30 runs and 60 steps per call: the rest is not read, and is
--   counted in the reply's "dropped", so send in batches of 60 or fewer.
--   Bad rows are skipped, never raised, so one odd row can't block the queue.
--   One account may start at most 60 new runs in 24 hours (admins aren't
--   limited); runs past that are refused and counted in the reply's "capped".
--   An older copy of a step (less wall time than the stored one) doesn't
--   replace it, so a stale resend can't undo a newer one ("stale").

-- ── Tables ───────────────────────────────────────────────────────────────

create table if not exists public.lesson_runs (
  run_id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null check (lesson_id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  lesson_v text not null default '' check (lesson_v ~ '^[A-Za-z0-9._-]{0,20}$'),
  started_at timestamptz not null,
  ended_at timestamptz,
  status text not null default 'open' check (status in ('open', 'stopped', 'done')),
  refresh boolean not null default false,   -- a refresher run: marked rounds and exam, then only the steps behind missed questions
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
-- The 24-hour cap on new runs counts by this.
create index if not exists lesson_runs_user_created_idx on public.lesson_runs (user_id, created_at);

create table if not exists public.lesson_steps (
  run_id uuid not null references public.lesson_runs(run_id) on delete cascade,
  seq integer not null check (seq between 0 and 999),
  step_id text not null check (step_id ~ '^[A-Za-z0-9._-]{1,60}$'),
  part text check (part is null or part ~ '^[A-Za-z0-9 ._-]{0,40}$'),
  kind text not null check (kind in ('next', 'choice', 'type', 'questions')),
  attempt smallint not null default 1 check (attempt between 1 and 9),
  skipped boolean not null default false,
  shown_at timestamptz,
  -- active ms from the step showing to its question ("Your turn") coming up: the reading before it. Null on 'next'.
  active_ms_to_task integer check (active_ms_to_task between 0 and 14400000),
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
-- Added after the first draft: a table made by an earlier run of this file gets it here.
alter table public.lesson_steps add column if not exists active_ms_to_task integer
  check (active_ms_to_task between 0 and 14400000);

-- Accounts an admin has left out of the stats (all their runs, past and future).
create table if not exists public.lesson_excluded_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.lesson_runs enable row level security;
alter table public.lesson_steps enable row level security;
alter table public.lesson_excluded_users enable row level security;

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
revoke all on public.lesson_excluded_users from anon, authenticated;
grant select on public.lesson_runs to authenticated;
grant select on public.lesson_steps to authenticated;

-- ── Helpers (internal; not callable from the browser) ─────────────────────

-- An ISO-8601 timestamp ("2026-12-15T10:00:00.000Z", or with a space for the
-- T), or null when it isn't one. Words like 'now' are refused. Stable, not
-- immutable: text to timestamptz depends on the TimeZone setting.
create or replace function public.lesson_ts(v text)
returns timestamptz
language plpgsql
stable
set search_path = ''
as $$
declare
  t timestamptz;
begin
  if v is null or v !~ '^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}' then
    return null;
  end if;
  begin
    t := v::timestamptz;
  exception when others then
    return null;
  end;
  if not isfinite(t) then
    return null;
  end if;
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
  c_max_runs constant integer := 30;
  c_max_steps constant integer := 60;
  -- Policy values, chosen rather than measured:
  -- the highest visit number kept: about 10 times the longest lesson (28 steps
  -- in lessons/index.js on 2026-12-15), which leaves room for the redo round
  -- and skipped steps;
  c_max_seq constant integer := 299;
  -- how many new runs one (non-admin) account may start in 24 hours.
  c_runs_per_day constant integer := 60;
  c_slack constant interval := interval '5 minutes';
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
  v_wall bigint;
  v_wall_cap bigint;
  v_ans bigint;
  v_task bigint;
  v_aft bigint;
  v_sent timestamptz;
  v_shift interval := interval '0';
  v_n_runs integer;
  v_n_steps integer;
  v_take integer;
  v_recent integer;
  v_rc integer;
  v_steps_seen integer := 0;
  v_ok_runs integer := 0;
  v_ok_steps integer := 0;
  v_skipped integer := 0;
  v_foreign integer := 0;
  v_dropped integer := 0;
  v_capped integer := 0;
  v_stale integer := 0;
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

  -- The browser's clock at send time: how far it is from this server's.
  if jsonb_typeof(payload) = 'object' then
    v_sent := public.lesson_ts(payload->>'sent_at');
    if v_sent is not null then
      v_shift := v_now - v_sent;
    end if;
  end if;

  -- Only the first 30 runs are read; the rest aren't walked at all.
  v_n_runs := jsonb_array_length(v_runs);
  if v_n_runs > c_max_runs then
    v_dropped := v_dropped + (v_n_runs - c_max_runs);
  end if;

  for i in 0 .. least(v_n_runs, c_max_runs) - 1 loop
    v_item := v_runs->i;
    if jsonb_typeof(v_item) is distinct from 'object' then
      v_skipped := v_skipped + 1;
      continue;
    end if;
    v_run := case when jsonb_typeof(v_item->'run') = 'object' then v_item->'run' else v_item end;
    v_steps := case
      when jsonb_typeof(v_item->'steps') = 'array' then v_item->'steps'
      when jsonb_typeof(v_item->'events') = 'array' then v_item->'events'
      else '[]'::jsonb
    end;
    v_n_steps := jsonb_array_length(v_steps);

    -- The run record.
    begin
      v_run_id := (v_run->>'run_id')::uuid;
    exception when others then
      v_run_id := null;
    end;
    v_lesson := v_run->>'lesson_id';
    v_ver := coalesce(v_run->>'lesson_v', '');
    v_started := public.lesson_ts(v_run->>'started_at') + v_shift;
    v_ended := public.lesson_ts(v_run->>'ended_at') + v_shift;
    v_status := coalesce(v_run->>'status', 'open');
    v_device := v_run->>'device';

    -- A clock still ahead after the correction (or an old browser with no
    -- sent_at): the time is set to now rather than the run lost.
    if v_started > v_now then
      v_started := v_now;
    end if;
    if v_ended > v_now then
      v_ended := v_now;
    end if;

    if v_run_id is null
      or coalesce(v_lesson, '') !~ '^[a-z0-9][a-z0-9-]{0,79}$'
      or v_started is null
      or v_started < v_now - interval '30 days' then
      v_skipped := v_skipped + 1 + v_n_steps;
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
    if v_ended is not null and v_ended < v_started then
      v_ended := null;
    end if;

    -- A new run: within the account's 24-hour allowance. A run belongs to
    -- whoever wrote it first.
    select r.user_id into v_owner from public.lesson_runs r where r.run_id = v_run_id;
    if not found then
      if not v_admin then
        if v_recent is null then
          select count(*) into v_recent from public.lesson_runs r
          where r.user_id = v_uid and r.created_at > v_now - interval '24 hours';
        end if;
        if v_recent >= c_runs_per_day then
          v_capped := v_capped + 1;
          continue;
        end if;
      end if;
      insert into public.lesson_runs as r
        (run_id, user_id, lesson_id, lesson_v, started_at, ended_at, status,
         refresh, sim, device, test, is_admin)
      values
        (v_run_id, v_uid, v_lesson, v_ver, v_started, v_ended, v_status,
         public.lesson_bool(v_run->>'refresh'),
         public.lesson_bool(v_run->>'sim'),
         v_device,
         public.lesson_bool(v_run->>'test'),
         v_admin)
      on conflict (run_id) do nothing;
      get diagnostics v_rc = row_count;
      v_recent := coalesce(v_recent, 0) + v_rc;
      select r.user_id into v_owner from public.lesson_runs r where r.run_id = v_run_id;
    end if;
    if v_owner is distinct from v_uid then
      v_foreign := v_foreign + 1;
      continue;
    end if;

    -- Resends are harmless: the furthest status wins (done > stopped > open),
    -- the latest end time is kept, refresh / test / sim only ever turn on.
    update public.lesson_runs r set
      status = case
        when array_position(array['open', 'stopped', 'done'], v_status)
           > array_position(array['open', 'stopped', 'done'], r.status) then v_status
        else r.status end,
      ended_at = case
        when v_ended is null then r.ended_at
        when r.ended_at is null then v_ended
        else greatest(r.ended_at, v_ended) end,
      refresh = r.refresh or public.lesson_bool(v_run->>'refresh'),
      test = r.test or public.lesson_bool(v_run->>'test'),
      sim = r.sim or public.lesson_bool(v_run->>'sim'),
      is_admin = r.is_admin or v_admin,
      updated_at = v_now
    where r.run_id = v_run_id;
    v_ok_runs := v_ok_runs + 1;

    -- Its step visits: at most 60 in the whole call; the rest aren't walked.
    v_take := greatest(0, least(v_n_steps, c_max_steps - v_steps_seen));
    v_dropped := v_dropped + (v_n_steps - v_take);
    for j in 0 .. v_take - 1 loop
      v_steps_seen := v_steps_seen + 1;
      v_step := v_steps->j;
      if jsonb_typeof(v_step) is distinct from 'object' then
        v_skipped := v_skipped + 1;
        continue;
      end if;
      v_seq := public.lesson_int(v_step->>'seq');
      v_kind := v_step->>'kind';
      v_step_id := v_step->>'step_id';
      v_part := v_step->>'part';
      v_attempt := coalesce(public.lesson_int(v_step->>'attempt'), 1);
      if v_seq is null or v_seq < 0 or v_seq > c_max_seq
        or coalesce(v_kind, '') not in ('next', 'choice', 'type', 'questions')
        or coalesce(v_step_id, '') !~ '^[A-Za-z0-9._-]{1,60}$'
        or v_attempt < 1 or v_attempt > 9 then
        v_skipped := v_skipped + 1;
        continue;
      end if;
      if v_part is not null and v_part !~ '^[A-Za-z0-9 ._-]{0,40}$' then
        v_part := null;
      end if;
      v_shown := public.lesson_ts(v_step->>'shown_at') + v_shift;
      if v_shown > v_now then
        v_shown := v_now;
      end if;
      if v_shown < v_now - interval '30 days' then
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

      -- Wall time can't be longer than the time since the step was shown (or
      -- since the run began), give or take 5 minutes. Active time is part of
      -- wall time (the browser counts it inside the visit), so both active
      -- figures are cut to fit inside it; with no wall time, there's none.
      v_wall := public.lesson_ms(v_step->>'wall_ms');
      v_ans := public.lesson_ms(v_step->>'active_ms_to_answer');
      v_task := public.lesson_ms(v_step->>'active_ms_to_task');
      v_aft := public.lesson_ms(v_step->>'active_ms_after');
      v_wall_cap := greatest(0, floor(extract(epoch from (v_now + c_slack - coalesce(v_shown, v_started))) * 1000))::bigint;
      if v_wall > v_wall_cap then
        v_wall := v_wall_cap;
      end if;
      if v_wall is null then
        v_ans := null;
        v_aft := null;
        v_task := null;
      else
        if v_ans > v_wall then
          v_ans := v_wall;
        end if;
        if v_aft > v_wall - coalesce(v_ans, 0) then
          v_aft := v_wall - coalesce(v_ans, 0);
        end if;
        -- the question comes up before it's answered (or, unanswered, within the visit)
        if v_task > coalesce(v_ans, v_wall) then
          v_task := coalesce(v_ans, v_wall);
        end if;
      end if;
      if v_kind = 'next' then
        v_task := null;
      end if;

      begin
      insert into public.lesson_steps as s
        (run_id, seq, step_id, part, kind, attempt, skipped, shown_at,
         active_ms_to_task, active_ms_to_answer, active_ms_after, wall_ms, beats,
         outcome, got, "of", picked, asks)
      values
        (v_run_id, v_seq::integer, v_step_id, v_part, v_kind, v_attempt::smallint,
         public.lesson_bool(v_step->>'skipped'), v_shown,
         v_task::integer, v_ans::integer, v_aft::integer, v_wall::integer,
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
        active_ms_to_task = excluded.active_ms_to_task,
        active_ms_to_answer = excluded.active_ms_to_answer,
        active_ms_after = excluded.active_ms_after,
        wall_ms = excluded.wall_ms,
        beats = excluded.beats,
        outcome = excluded.outcome,
        got = excluded.got,
        "of" = excluded."of",
        picked = excluded.picked,
        asks = excluded.asks,
        updated_at = v_now
      -- wall time only grows within a visit (reloads included): a copy with
      -- less is older than the one stored, and is left out.
      where coalesce(excluded.wall_ms, 0) >= coalesce(s.wall_ms, 0);
      get diagnostics v_rc = row_count;
      if v_rc > 0 then
        v_ok_steps := v_ok_steps + 1;
      else
        v_stale := v_stale + 1;
      end if;
      exception when others then
        -- A value the checks above missed: skip this row only, so it can't
        -- block the browser's queue for good.
        v_skipped := v_skipped + 1;
      end;
    end loop;
  end loop;

  return jsonb_build_object(
    'runs', v_ok_runs, 'steps', v_ok_steps,
    'skipped', v_skipped, 'foreign', v_foreign, 'dropped', v_dropped,
    'capped', v_capped, 'stale', v_stale);
end;
$$;

-- ── Reading (admins only) ───────────────────────────────────────────────

-- One JSON object. There are two kinds of run: a full lesson, and a
-- refresher (the student picks it on a screen before the lesson: it plays only
-- the marked rounds and the exam, then re-teaches only the steps behind the
-- questions they missed). A refresher sees a small part of the lesson, picked
-- by what the student got wrong, so it is kept apart from everything else.
--
-- Full-lesson counts are on each student's FIRST run of the lesson (of that
-- version; on the pooled row, of any version), and only when that run is a
-- full one. "First" means first of either kind: a student whose first run was
-- a refresher has already seen the questions, so their later full runs are
-- replays. A student who replays counts once, so their faster, better-informed
-- replay doesn't pull the times and first-try rates. Full replays are counted
-- on their own (replay_runs, replay_*).
--   lessons: per lesson and version (lesson_v = null on the "all versions" row):
--            runs (every run, both kinds), n_users (every student, both
--            kinds), replay_runs (full runs that aren't the student's first
--            run), first_runs (first runs that are full); of those:
--            finished, stopped, abandoned, in_progress, n_ended, finish_rate,
--            n_no_steps (ended with no step stored), n_incomplete (finished
--            but a visit is missing or the active time is longer than the run,
--            so not timed). Full minutes are on each student's FIRST TIMED run
--            (complete and finished) of either kind, used only when it is a
--            full run, so stopping once and finishing in a later run still
--            counts, and a full run after a finished refresher doesn't:
--            n_timed, mean/median/p25/p75 active, median/mean wall, and
--            mean_min split into reading, answering and feedback
--            (mean_read/answer/feedback_min); later timed full runs by the
--            same student (replay_n_timed, replay_median_min).
--            Refreshers on their own: refresh_runs (every refresher),
--            refresh_users (students who took one), refresh_finished, and
--            minutes from each student's FIRST TIMED REFRESHER, whatever full
--            runs came before it (a refresher is often revision after the
--            full lesson): refresh_n_timed, refresh_mean/median/p25/p75_min.
--   steps:   per lesson, version and step: first attempts of first runs that
--            are full. A refresher never feeds a step (not its right rate,
--            times, or "left here" counts).
--            Time to answer from every answered visit, split into reading
--            before the question comes up (median_read_s) and time on the
--            question itself (n/mean/median_question_s); time after answering
--            (time on screen for "next" steps) and total only from visits that
--            were left and answered; visits left without an answer on their
--            own (n_unanswered, *_unanswered_s; an abandoned run's last visit
--            counts there when it has no answer); a visit still open (the last
--            one of a run in progress, n_open) is in n_reached but in no time.
--            n_left = ended runs (stopped or abandoned) whose last visit was
--            this step: n_left_first on a first attempt, n_left_redo in the
--            redo round.
--   hidden:  per lesson, runs the admin / simulator switches are hiding
--   runs:    each lesson's 300 most recent runs in scope, excluded ones too
--            (so they can be put back), with a 10-character user handle
--            (user_ref) and whether each is a refresher (refresh)
-- Test runs, excluded runs and excluded accounts are never counted. An open
-- run counts as in progress until its last activity (the end of its latest
-- step visit) is an hour old, then as abandoned.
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
  run_steps as (
    select s.run_id,
      count(*) as visits,
      max(s.seq) as max_seq,
      max(s.seq) filter (where not s.skipped) as last_seq,
      sum(coalesce(s.active_ms_to_answer, 0) + coalesce(s.active_ms_after, 0)) as active_ms,
      -- the same time in three parts: reading (a 'next' step, or a question step before its question comes up),
      -- answering (question up to submit; an unanswered question's time after it came up), feedback (after submit,
      -- Bear's marking wait included)
      sum(case
        when s.kind = 'next' then coalesce(s.active_ms_after, 0)
        when s.active_ms_to_answer is not null then coalesce(s.active_ms_to_task, 0)
        else coalesce(s.active_ms_to_task, coalesce(s.active_ms_after, 0)) end) as read_ms,
      sum(case
        when s.kind = 'next' then 0
        when s.active_ms_to_answer is not null then s.active_ms_to_answer - coalesce(s.active_ms_to_task, 0)
        else coalesce(s.active_ms_after, 0) - coalesce(s.active_ms_to_task, coalesce(s.active_ms_after, 0)) end) as answer_ms,
      sum(case when s.kind <> 'next' and s.active_ms_to_answer is not null then coalesce(s.active_ms_after, 0) else 0 end) as feedback_ms,
      sum(coalesce(s.wall_ms, 0)) as wall_ms,
      max(s.shown_at + coalesce(s.wall_ms, 0) * interval '1 millisecond') as last_seen
    from public.lesson_steps s
    join public.lesson_runs r on r.run_id = s.run_id
    where not r.test and (p_lesson is null or r.lesson_id = p_lesson)
    group by s.run_id
  ),
  -- Every run, with its per-run flags worked out once.
  allx as (
    select r.run_id, r.user_id, r.lesson_id, r.lesson_v, r.started_at, r.ended_at, r.status,
      r.refresh, r.sim, r.device, r.is_admin, r.excluded,
      t.visits, t.max_seq, t.last_seq, t.active_ms, t.wall_ms, t.read_ms, t.answer_ms, t.feedback_ms,
      left(md5(r.user_id::text), 10) as user_ref,
      exists (select 1 from public.lesson_excluded_users u where u.user_id = r.user_id) as user_excluded,
      case
        when r.status = 'done' then 'finished'
        when r.status = 'stopped' then 'stopped'
        when greatest(r.started_at, r.ended_at, t.last_seen) < now() - interval '1 hour' then 'abandoned'
        else 'in_progress'
      end as state,
      -- every visit arrived: the browser numbers them 0, 1, 2... with no gaps
      coalesce(t.visits = t.max_seq + 1, false) as complete,
      -- the active time fits inside the run's own length (with 5 minutes' slack)
      (r.ended_at is null
        or coalesce(t.active_ms, 0) <= extract(epoch from (r.ended_at - r.started_at)) * 1000 + 300000) as plausible
    from public.lesson_runs r
    left join run_steps t on t.run_id = r.run_id
    where not r.test and (p_lesson is null or r.lesson_id = p_lesson)
  ),
  scoped as (
    select x.*,
      (x.state = 'finished' and x.complete and x.plausible) as timed,
      row_number() over (partition by x.user_id, x.lesson_id, x.lesson_v order by x.started_at, x.run_id) = 1 as first_v,
      row_number() over (partition by x.user_id, x.lesson_id order by x.started_at, x.run_id) = 1 as first_all,
      -- each student's first timed run: a student who stopped once and came back later (a new run, as a lesson isn't
      -- restored across tabs) is timed on the run they finished. Refresher or full, it's their first: a full run after
      -- a finished refresher is a replay (they've seen the questions).
      row_number() over (partition by x.user_id, x.lesson_id, x.lesson_v, (x.state = 'finished' and x.complete and x.plausible)
        order by x.started_at, x.run_id) = 1 as first_timed_v,
      row_number() over (partition by x.user_id, x.lesson_id, (x.state = 'finished' and x.complete and x.plausible)
        order by x.started_at, x.run_id) = 1 as first_timed_all,
      -- each student's first timed refresher, whatever came before it (often revision after the full lesson)
      row_number() over (partition by x.user_id, x.lesson_id, x.lesson_v, x.refresh, (x.state = 'finished' and x.complete and x.plausible)
        order by x.started_at, x.run_id) = 1 as first_timed_kind_v,
      row_number() over (partition by x.user_id, x.lesson_id, x.refresh, (x.state = 'finished' and x.complete and x.plausible)
        order by x.started_at, x.run_id) = 1 as first_timed_kind_all
    from allx x
    where not x.excluded and not x.user_excluded
      and (include_admin or not x.is_admin)
      and (include_sim or not x.sim)
  ),
  -- Each run twice: once for its version's row, once for the lesson's pooled row.
  rx as (
    select s.*, g.pooled,
      case when g.pooled then null else s.lesson_v end as lv,
      case when g.pooled then s.first_all else s.first_v end as is_first,
      s.timed and case when g.pooled then s.first_timed_all else s.first_timed_v end as is_ft,
      s.refresh and s.timed and case when g.pooled then s.first_timed_kind_all else s.first_timed_kind_v end as is_rft
    from scoped s
    cross join (values (false), (true)) as g(pooled)
  ),
  lessons as (
    select
      r.lesson_id,
      r.lv as lesson_v,
      count(*) as runs,
      count(*) filter (where not r.is_first and not r.refresh) as replay_runs,
      count(distinct r.user_id) as n_users,
      -- full runs that are the student's first run of either kind
      count(*) filter (where r.is_first and not r.refresh) as first_runs,
      count(*) filter (where r.is_first and not r.refresh and r.state = 'finished') as finished,
      count(*) filter (where r.is_first and not r.refresh and r.state = 'stopped') as stopped,
      count(*) filter (where r.is_first and not r.refresh and r.state = 'abandoned') as abandoned,
      count(*) filter (where r.is_first and not r.refresh and r.state = 'in_progress') as in_progress,
      count(*) filter (where r.is_first and not r.refresh and r.state <> 'in_progress') as n_ended,
      round(count(*) filter (where r.is_first and not r.refresh and r.state = 'finished')::numeric
        / nullif(count(*) filter (where r.is_first and not r.refresh and r.state <> 'in_progress'), 0), 3) as finish_rate,
      count(*) filter (where r.is_first and not r.refresh and r.state <> 'in_progress' and r.visits is null) as n_no_steps,
      count(*) filter (where r.is_first and not r.refresh and r.state = 'finished' and not r.timed) as n_incomplete,
      -- full runs that are the student's first timed run of either kind
      count(*) filter (where r.is_ft and not r.refresh) as n_timed,
      round(avg(r.active_ms) filter (where r.is_ft and not r.refresh) / 60000.0, 2) as mean_min,
      round((percentile_cont(0.5) within group (order by r.active_ms)
        filter (where r.is_ft and not r.refresh))::numeric / 60000.0, 2) as median_min,
      round((percentile_cont(0.25) within group (order by r.active_ms)
        filter (where r.is_ft and not r.refresh))::numeric / 60000.0, 2) as p25_min,
      round((percentile_cont(0.75) within group (order by r.active_ms)
        filter (where r.is_ft and not r.refresh))::numeric / 60000.0, 2) as p75_min,
      round(avg(r.wall_ms) filter (where r.is_ft and not r.refresh) / 60000.0, 2) as mean_wall_min,
      round((percentile_cont(0.5) within group (order by r.wall_ms)
        filter (where r.is_ft and not r.refresh))::numeric / 60000.0, 2) as median_wall_min,
      -- mean_min split three ways (means, so the three add up to it)
      round(avg(r.read_ms) filter (where r.is_ft and not r.refresh) / 60000.0, 2) as mean_read_min,
      round(avg(r.answer_ms) filter (where r.is_ft and not r.refresh) / 60000.0, 2) as mean_answer_min,
      round(avg(r.feedback_ms) filter (where r.is_ft and not r.refresh) / 60000.0, 2) as mean_feedback_min,
      -- later timed full runs by the same student (replays)
      count(*) filter (where r.timed and not r.is_ft and not r.refresh) as replay_n_timed,
      round((percentile_cont(0.5) within group (order by r.active_ms)
        filter (where r.timed and not r.is_ft and not r.refresh))::numeric / 60000.0, 2) as replay_median_min,
      -- refreshers: every one, and minutes from each student's first timed refresher
      count(*) filter (where r.refresh) as refresh_runs,
      count(distinct r.user_id) filter (where r.refresh) as refresh_users,
      count(*) filter (where r.refresh and r.state = 'finished') as refresh_finished,
      count(*) filter (where r.is_rft) as refresh_n_timed,
      round(avg(r.active_ms) filter (where r.is_rft) / 60000.0, 2) as refresh_mean_min,
      round((percentile_cont(0.5) within group (order by r.active_ms)
        filter (where r.is_rft))::numeric / 60000.0, 2) as refresh_median_min,
      round((percentile_cont(0.25) within group (order by r.active_ms)
        filter (where r.is_rft))::numeric / 60000.0, 2) as refresh_p25_min,
      round((percentile_cont(0.75) within group (order by r.active_ms)
        filter (where r.is_rft))::numeric / 60000.0, 2) as refresh_p75_min,
      min(r.started_at) as first_run,
      max(r.started_at) as last_run
    from rx r
    group by r.lesson_id, r.lv, r.pooled
  ),
  -- Step visits of first runs that are full (a refresher never feeds a step). A
  -- visit is closed (its times are final) unless it's the last one stored for a
  -- run that hasn't ended: that one may be the copy the browser sends of the
  -- step still on screen.
  visits as (
    select s.*, r.lesson_id, r.lv, r.pooled, r.user_id, r.state,
      (s.seq < r.max_seq or s.skipped or r.status in ('done', 'stopped')) as closed
    from public.lesson_steps s
    join rx r on r.run_id = s.run_id
    where r.is_first and not r.refresh
  ),
  -- The first visit to each step in each run (redo-round visits left out).
  first_visits as (
    select distinct on (v.run_id, v.pooled, v.step_id)
      v.*,
      (not v.skipped and v.closed and v.active_ms_after is not null
        and (v.kind = 'next' or v.active_ms_to_answer is not null)) as after_ok,
      -- left without an answer: a closed visit, or the last visit of an abandoned run (the tab closed on it; its
      -- time is up to the last copy the browser sent, which is its time before leaving)
      (not v.skipped and (v.closed or v.state = 'abandoned') and v.kind <> 'next' and v.active_ms_to_answer is null) as unanswered
    from visits v
    where v.attempt = 1
    order by v.run_id, v.pooled, v.step_id, v.seq
  ),
  steps as (
    select
      v.lesson_id,
      v.lv as lesson_v,
      v.step_id,
      mode() within group (order by v.kind) as kind,
      mode() within group (order by v.part) as part,
      percentile_disc(0.5) within group (order by v.seq) as pos,
      count(*) filter (where not v.skipped) as n_reached,
      count(distinct v.user_id) filter (where not v.skipped) as n_users,
      count(*) filter (where v.skipped) as n_skipped,
      count(*) filter (where not v.skipped and not v.closed and v.state = 'in_progress') as n_open,
      count(v.active_ms_to_answer) filter (where not v.skipped) as n_answer_time,
      round(avg(v.active_ms_to_answer) filter (where not v.skipped) / 1000.0, 1) as mean_answer_s,
      round((percentile_cont(0.5) within group (order by v.active_ms_to_answer)
        filter (where not v.skipped))::numeric / 1000.0, 1) as median_answer_s,
      -- reading before the question, and the question itself (up to submit), for answered visits
      round((percentile_cont(0.5) within group (order by v.active_ms_to_task)
        filter (where not v.skipped and v.active_ms_to_answer is not null))::numeric / 1000.0, 1) as median_read_s,
      count(*) filter (where not v.skipped and v.active_ms_to_answer is not null and v.active_ms_to_task is not null) as n_question_time,
      round(avg(v.active_ms_to_answer - v.active_ms_to_task)
        filter (where not v.skipped and v.active_ms_to_task is not null) / 1000.0, 1) as mean_question_s,
      round((percentile_cont(0.5) within group (order by v.active_ms_to_answer - v.active_ms_to_task)
        filter (where not v.skipped and v.active_ms_to_task is not null))::numeric / 1000.0, 1) as median_question_s,
      count(*) filter (where v.after_ok) as n_after_time,
      round(avg(v.active_ms_after) filter (where v.after_ok) / 1000.0, 1) as mean_after_s,
      round((percentile_cont(0.5) within group (order by v.active_ms_after)
        filter (where v.after_ok))::numeric / 1000.0, 1) as median_after_s,
      count(*) filter (where v.after_ok) as n_total_time,
      round(avg(coalesce(v.active_ms_to_answer, 0) + v.active_ms_after) filter (where v.after_ok) / 1000.0, 1) as mean_total_s,
      round((percentile_cont(0.5) within group (order by coalesce(v.active_ms_to_answer, 0) + v.active_ms_after)
        filter (where v.after_ok))::numeric / 1000.0, 1) as median_total_s,
      count(*) filter (where v.unanswered) as n_unanswered,
      round(avg(coalesce(v.active_ms_after, 0)) filter (where v.unanswered) / 1000.0, 1) as mean_unanswered_s,
      round((percentile_cont(0.5) within group (order by coalesce(v.active_ms_after, 0))
        filter (where v.unanswered))::numeric / 1000.0, 1) as median_unanswered_s,
      round(avg(v.wall_ms) filter (where not v.skipped and v.closed) / 1000.0, 1) as mean_wall_s,
      round(avg(v.beats) filter (where not v.skipped and v.closed), 2) as mean_beats,
      count(v.outcome) filter (where not v.skipped) as n_scored,
      count(*) filter (where not v.skipped and v.outcome = 'right') as n_right,
      count(*) filter (where not v.skipped and v.outcome = 'partly') as n_partly,
      count(*) filter (where not v.skipped and v.outcome = 'not') as n_not,
      count(v."of") filter (where not v.skipped) as n_boxes,
      round(avg(v.got) filter (where not v.skipped and v."of" is not null), 2) as mean_got,
      round(avg(v."of") filter (where not v.skipped and v."of" is not null), 2) as mean_of,
      -- the mean of each visit's got/of (Bear's total can be out of a different number between visits)
      round(avg(v.got / v."of") filter (where not v.skipped and v."of" is not null and v.got is not null), 3) as mean_frac,
      round(avg(v.asks) filter (where not v.skipped), 3) as mean_asks,
      coalesce(sum(v.asks) filter (where not v.skipped), 0) as total_asks
    from first_visits v
    group by v.lesson_id, v.lv, v.pooled, v.step_id
  ),
  picks as (
    select lesson_id, lv, step_id, jsonb_object_agg(picked::text, n) as picked
    from (
      select v.lesson_id, v.lv, v.pooled, v.step_id, v.picked, count(*) as n
      from first_visits v
      where not v.skipped and v.picked is not null and v.kind = 'choice'
      group by v.lesson_id, v.lv, v.pooled, v.step_id, v.picked
    ) p
    group by lesson_id, lv, pooled, step_id
  ),
  -- Full first runs that ended (stopped, or abandoned) and the visit they were last on.
  lefts as (
    select r.lesson_id, r.lv, s.step_id,
      count(*) as n_left,
      count(*) filter (where s.attempt = 1) as n_left_first,
      count(*) filter (where s.attempt > 1) as n_left_redo
    from rx r
    join public.lesson_steps s on s.run_id = r.run_id and s.seq = r.last_seq
    where r.is_first and not r.refresh and r.state in ('stopped', 'abandoned')
    group by r.lesson_id, r.lv, r.pooled, s.step_id
  ),
  redo as (
    select v.lesson_id, v.lv, v.step_id,
      count(*) as n_redo,
      count(v.outcome) as n_redo_scored,
      count(*) filter (where v.outcome = 'right') as n_redo_right
    from visits v
    where v.attempt > 1 and not v.skipped
    group by v.lesson_id, v.lv, v.pooled, v.step_id
  ),
  hidden as (
    select x.lesson_id,
      count(*) filter (where not x.is_admin and not x.sim) as students,
      count(*) filter (where x.is_admin) as admin,
      count(*) filter (where x.sim) as sim
    from allx x
    where not x.excluded and not x.user_excluded
    group by x.lesson_id
  ),
  recent as (
    select x.run_id, x.lesson_id, x.lesson_v, x.started_at, x.ended_at, x.status, x.state,
      x.refresh, x.sim, x.device, x.is_admin, x.excluded, x.user_ref, x.user_excluded,
      x.complete, x.plausible,
      case when sc.run_id is null then null else not sc.first_v and not x.refresh end as replay,
      round(x.active_ms / 60000.0, 2) as active_min,
      round(x.wall_ms / 60000.0, 2) as wall_min,
      coalesce(x.visits, 0) as visits,
      row_number() over (partition by x.lesson_id order by x.started_at desc) as nth
    from allx x
    left join scoped sc on sc.run_id = x.run_id
    where (include_admin or not x.is_admin)
      and (include_sim or not x.sim)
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
          'n_left_first', coalesce(lf.n_left_first, 0),
          'n_left_redo', coalesce(lf.n_left_redo, 0),
          'n_redo', coalesce(rd.n_redo, 0),
          'n_redo_scored', coalesce(rd.n_redo_scored, 0),
          'n_redo_right', coalesce(rd.n_redo_right, 0))
        order by s.lesson_id, s.lesson_v nulls first, s.pos, s.step_id)
      from steps s
      left join picks p on p.lesson_id = s.lesson_id and p.step_id = s.step_id
        and p.lv is not distinct from s.lesson_v
      left join lefts lf on lf.lesson_id = s.lesson_id and lf.step_id = s.step_id
        and lf.lv is not distinct from s.lesson_v
      left join redo rd on rd.lesson_id = s.lesson_id and rd.step_id = s.step_id
        and rd.lv is not distinct from s.lesson_v
    ), '[]'::jsonb),
    'hidden', coalesce((select jsonb_agg(to_jsonb(h) order by h.lesson_id) from hidden h), '[]'::jsonb),
    'runs', coalesce((select jsonb_agg(to_jsonb(x) - 'nth' order by x.started_at desc) from recent x where x.nth <= 300), '[]'::jsonb)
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

-- Leave every run of one account out of the stats, now and from then on (or
-- put them back). p_user_ref is the user_ref admin_lesson_stats() lists with
-- each run. Returns how many accounts it matched (0 or 1).
create or replace function public.admin_exclude_lesson_user(p_user_ref text, p_excluded boolean)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_users uuid[];
begin
  if not public.is_admin() then
    raise exception 'Only admins can exclude lesson runs.';
  end if;
  if coalesce(p_user_ref, '') !~ '^[0-9a-f]{10}$' then
    return 0;
  end if;
  select array_agg(distinct r.user_id) into v_users
  from public.lesson_runs r
  where left(md5(r.user_id::text), 10) = p_user_ref;
  if v_users is null then
    return 0;
  end if;
  if coalesce(p_excluded, false) then
    insert into public.lesson_excluded_users (user_id)
    select unnest(v_users)
    on conflict (user_id) do nothing;
  else
    delete from public.lesson_excluded_users u where u.user_id = any (v_users);
  end if;
  return cardinality(v_users);
end;
$$;

revoke all on function public.record_lesson_events(jsonb) from public, anon;
revoke all on function public.admin_lesson_stats(text, boolean, boolean) from public, anon;
revoke all on function public.admin_exclude_lesson_run(uuid, boolean) from public, anon;
revoke all on function public.admin_exclude_lesson_user(text, boolean) from public, anon;
grant execute on function public.record_lesson_events(jsonb) to authenticated;
grant execute on function public.admin_lesson_stats(text, boolean, boolean) to authenticated;
grant execute on function public.admin_exclude_lesson_run(uuid, boolean) to authenticated;
grant execute on function public.admin_exclude_lesson_user(text, boolean) to authenticated;
