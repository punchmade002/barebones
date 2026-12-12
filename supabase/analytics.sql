-- Expanded user stats. Run in the Supabase SQL editor after usage.sql (it uses
-- public.is_admin() from feedback.sql). Safe to re-run.
--
-- Adds visits (sessions) on top of usage_time, and one admin-only export that
-- the stats dashboard (admin-stats/index.html, never deployed) reads.
--
-- A visit is a run of active time with no gap over 30 minutes. The browser
-- keeps its running total and re-sends it; the server keeps the largest value,
-- so re-sending is harmless.

create table if not exists public.usage_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  started_at timestamptz not null,
  ended_at timestamptz not null,
  seconds integer not null default 0 check (seconds >= 0 and seconds <= 43200),
  device text not null default 'desktop' check (device in ('mobile', 'tablet', 'desktop')),
  screens text[] not null default '{}'
);

create index if not exists usage_sessions_started_idx on public.usage_sessions (started_at);
create index if not exists usage_sessions_user_idx on public.usage_sessions (user_id);

alter table public.usage_sessions enable row level security;
revoke all on public.usage_sessions from anon, authenticated;

-- Revenue: the run-rate chart needs to know when each paid plan started and
-- what it is worth per month. The Stripe webhook that writes entitlements
-- should set mrr_cents: the monthly price, or an annual price / 12 (1299 for
-- Scholar monthly). Trials count as 0 until they convert.
alter table public.entitlements add column if not exists created_at timestamptz not null default now();
alter table public.entitlements add column if not exists mrr_cents integer check (mrr_cents is null or mrr_cents >= 0);

-- Actions: how many times each student did each thing (opened a screen, flipped a card, searched,
-- toggled Crunch...) per day and subject. Counts only: never what they typed or looked at.
-- usage-tracker.js batches them in the browser and sends them through record_events about once a minute.
create table if not exists public.usage_events (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  event text not null check (event ~ '^[a-z0-9-]{1,40}$'),
  subject text not null check (subject ~ '^[a-z0-9-]{1,40}$'),
  count integer not null default 0 check (count >= 0 and count <= 20000),
  updated_at timestamptz not null default now(),
  primary key (user_id, day, event, subject)
);
create index if not exists usage_events_day_idx on public.usage_events (day);
create index if not exists usage_events_updated_idx on public.usage_events (updated_at);
alter table public.usage_events enable row level security;
revoke all on public.usage_events from anon, authenticated;

-- entries: [{"day":"2026-12-12","event":"card-flip","subject":"biology","count":14}, ...]
create or replace function public.record_events(entries jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  author_id uuid := auth.uid();
  entry jsonb;
  entry_day date;
  entry_count integer;
begin
  if author_id is null then
    raise exception 'Sign in to record events.';
  end if;
  if entries is null or jsonb_typeof(entries) <> 'array' then
    return;
  end if;
  if jsonb_array_length(entries) > 200 then
    raise exception 'Too many event entries in one call.';
  end if;
  for entry in select value from jsonb_array_elements(entries) loop
    begin
      entry_day := (entry->>'day')::date;
      entry_count := floor((entry->>'count')::numeric)::integer;
    exception when others then
      continue;
    end;
    if entry_day is null
      or entry_day > (now() at time zone 'utc')::date + 1
      or entry_day < (now() at time zone 'utc')::date - 30
      or entry_count is null or entry_count <= 0
      or coalesce(entry->>'event', '') !~ '^[a-z0-9-]{1,40}$'
      or coalesce(entry->>'subject', '') !~ '^[a-z0-9-]{1,40}$' then
      continue;
    end if;
    -- At most 300 different actions per student per day, so a bad client can't fill the table.
    if not exists (select 1 from public.usage_events e where e.user_id = author_id and e.day = entry_day and e.event = entry->>'event' and e.subject = entry->>'subject')
      and (select count(*) from public.usage_events e where e.user_id = author_id and e.day = entry_day) >= 300 then
      continue;
    end if;
    -- Nobody does one thing more than a few thousand times a day; the cap keeps a bad client from inflating totals.
    insert into public.usage_events (user_id, day, event, subject, count)
    values (author_id, entry_day, entry->>'event', entry->>'subject', least(entry_count, 2000))
    on conflict (user_id, day, event, subject) do update
      set count = least(public.usage_events.count + excluded.count, 20000),
          updated_at = now();
  end loop;
end;
$$;

-- Who is studying right now, for the dashboard's live view (polled every 20 seconds while open).
-- A visit counts as live if the browser reported it in the last 3 minutes (it reports about once a minute).
create or replace function public.admin_live()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can read analytics.';
  end if;
  return jsonb_build_object(
    'now', now(),
    -- [user, username, visit start, last report, seconds, device, screens, subject now, screen now]
    'online', coalesce((select jsonb_agg(jsonb_build_array(s.user_id, p.username, s.started_at, s.ended_at, s.seconds, s.device, s.screens, cur.subject, cur.screen) order by s.ended_at desc)
      from public.usage_sessions s
      join public.profiles p on p.id = s.user_id
      left join lateral (select t.subject, t.screen from public.usage_time t where t.user_id = s.user_id order by t.updated_at desc limit 1) cur on true
      where s.ended_at > now() - interval '3 minutes'), '[]'),
    -- Visits in the last 24 hours: [user, start, last report, seconds, device]
    'recent', coalesce((select jsonb_agg(jsonb_build_array(user_id, started_at, ended_at, seconds, device))
      from public.usage_sessions where ended_at > now() - interval '24 hours'), '[]'),
    -- Actions reported in the last hour: [user, event, subject, count today, last report]
    'actions', coalesce((select jsonb_agg(jsonb_build_array(user_id, event, subject, count, updated_at) order by updated_at desc)
      from public.usage_events where updated_at > now() - interval '1 hour'), '[]'),
    'signups', coalesce((select jsonb_agg(jsonb_build_array(id, username, created_at)) from public.profiles where created_at > now() - interval '24 hours'), '[]')
  );
end;
$$;

-- Instagram: the account's own posts and follower count, copied by the instagram-sync edge function
-- (supabase/functions/instagram-sync) when the dashboard opens or Refresh is pressed. Only that
-- function writes here, with the service role; the dashboard reads them through admin_analytics().
create table if not exists public.social_posts (
  network text not null default 'instagram' check (network in ('instagram', 'tiktok')),
  post_id text not null,
  kind text,
  published_at timestamptz,
  url text,
  caption text,
  views integer, reach integer, likes integer, comments integer, shares integer, saves integer,
  updated_at timestamptz not null default now(),
  primary key (network, post_id)
);
create table if not exists public.social_daily (
  network text not null check (network in ('instagram', 'tiktok')),
  day date not null,
  followers integer not null check (followers >= 0),
  primary key (network, day)
);
create table if not exists public.social_refreshes (
  at timestamptz primary key default now(),
  trigger text not null,
  summary jsonb not null default '{}'::jsonb
);
-- The Instagram token, renewed by the function before its 60 days run out. Never readable from a browser.
create table if not exists public.social_tokens (
  network text primary key,
  token text not null,
  seed_hash text,
  expires_at timestamptz,
  refreshed_at timestamptz not null default now()
);
alter table public.social_posts enable row level security;
alter table public.social_daily enable row level security;
alter table public.social_refreshes enable row level security;
alter table public.social_tokens enable row level security;
revoke all on public.social_posts, public.social_daily, public.social_refreshes, public.social_tokens from anon, authenticated;

-- sessions: [{"id":"<uuid>","start":<ms>,"last":<ms>,"seconds":312,"device":"mobile","screens":["learn","test"]}, ...]
create or replace function public.record_sessions(sessions jsonb)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  author_id uuid := auth.uid();
  s jsonb;
  s_id uuid;
  s_start timestamptz;
  s_end timestamptz;
  s_seconds integer;
  s_device text;
  s_screens text[];
begin
  if author_id is null then
    raise exception 'Sign in to record usage.';
  end if;
  if sessions is null or jsonb_typeof(sessions) <> 'array' then
    return;
  end if;
  if jsonb_array_length(sessions) > 50 then
    raise exception 'Too many sessions in one call.';
  end if;

  for s in select value from jsonb_array_elements(sessions) loop
    begin
      s_id := (s->>'id')::uuid;
      s_start := to_timestamp((s->>'start')::numeric / 1000);
      s_end := to_timestamp((s->>'last')::numeric / 1000);
      s_seconds := least(floor((s->>'seconds')::numeric)::integer, 43200);
      s_screens := array(
        select distinct x from jsonb_array_elements_text(coalesce(s->'screens', '[]'::jsonb)) x
        where x ~ '^[a-z0-9-]{1,40}$' limit 20
      );
    exception when others then
      continue;
    end;
    if s_id is null or s_seconds is null or s_seconds <= 0
      or s_end < s_start
      or s_end > now() + interval '1 day'
      or s_start < now() - interval '30 days' then
      continue;
    end if;
    s_device := case when s->>'device' in ('mobile', 'tablet', 'desktop') then s->>'device' else 'desktop' end;

    insert into public.usage_sessions (id, user_id, started_at, ended_at, seconds, device, screens)
    values (s_id, author_id, s_start, s_end, s_seconds, s_device, s_screens)
    on conflict (id) do update
      set ended_at = greatest(public.usage_sessions.ended_at, excluded.ended_at),
          seconds = greatest(public.usage_sessions.seconds, excluded.seconds),
          screens = array(select distinct unnest(public.usage_sessions.screens || excluded.screens))
      -- Someone else's session id is left alone.
      where public.usage_sessions.user_id = author_id;
  end loop;
end;
$$;

-- Reading students' saved study state (study_states.data): students write that JSON
-- themselves, so every value goes through these before use. Junk becomes null, never an error.
create or replace function public.analytics_num(v jsonb)
returns numeric
language sql
immutable
as $$ select case when jsonb_typeof(v) = 'number' then (v #>> '{}')::numeric end $$;

create or replace function public.analytics_len(v jsonb)
returns integer
language sql
immutable
as $$ select case jsonb_typeof(v) when 'array' then jsonb_array_length(v)
  when 'object' then (select count(*)::integer from jsonb_object_keys(v)) else 0 end $$;

create or replace function public.analytics_obj(v jsonb)
returns jsonb
language sql
immutable
as $$ select case when jsonb_typeof(v) = 'object' then v else '{}'::jsonb end $$;

-- One row a day of totals that have no history of their own (cards learned, streaks,
-- friends, points...), so the dashboard can chart them over time. Written by
-- analytics_snapshot(): every time the dashboard loads, and daily by pg_cron if it's on.
create table if not exists public.analytics_daily (
  day date primary key,
  data jsonb not null default '{}'::jsonb,
  at timestamptz not null default now()
);
alter table public.analytics_daily enable row level security;
revoke all on public.analytics_daily from anon, authenticated;

create or replace function public.analytics_snapshot()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  today date := (now() at time zone 'Europe/Dublin')::date;
  snap jsonb;
begin
  select jsonb_build_object(
    'students', count(*),
    'onboarded', count(*) filter (where s.data->'onboarding' ? 'completedAt'),
    'cards', coalesce(sum((select coalesce(sum(public.analytics_len(v)), 0) from jsonb_each(public.analytics_obj(s.data->'learnedByOutcome')) l(k, v) where k ~ '^[a-z0-9-]{1,60}$')), 0),
    'topics', coalesce(sum((select count(*) from jsonb_each(public.analytics_obj(s.data->'progressByOutcome')) p(k, v) where k ~ '^[a-z0-9-]{1,60}$' and public.analytics_num(v) >= 1)), 0),
    'mastered', coalesce(sum((select count(*) from jsonb_each(public.analytics_obj(s.data->'progressByOutcome')) p(k, v) where k ~ '^[a-z0-9-]{1,60}$' and public.analytics_num(v) >= 3)), 0),
    'notes', coalesce(sum(public.analytics_len(s.data->'viewedNotesByChapter')), 0),
    'own_cards', coalesce(sum((select coalesce(sum(public.analytics_len(v)), 0) from jsonb_each(public.analytics_obj(s.data->'ownCards')) o(k, v))), 0),
    'crunchers', count(*) filter (where exists (select 1 from jsonb_each(public.analytics_obj(s.data->'crunch')) c(k, v) where v->'on' = 'true'::jsonb)),
    -- A streak is alive if the student opened the app today or yesterday.
    'streaks', count(*) filter (where s.data->'loginStreak'->>'last' ~ '^\d{4}-\d{2}-\d{2}$' and s.data->'loginStreak'->>'last' >= to_char(today - 1, 'YYYY-MM-DD')),
    'streak_days', coalesce(sum(public.analytics_num(s.data->'loginStreak'->'count')) filter (where s.data->'loginStreak'->>'last' ~ '^\d{4}-\d{2}-\d{2}$' and s.data->'loginStreak'->>'last' >= to_char(today - 1, 'YYYY-MM-DD')), 0),
    'week_streaks', count(*) filter (where s.data->'loginStreak'->>'last' ~ '^\d{4}-\d{2}-\d{2}$' and s.data->'loginStreak'->>'last' >= to_char(today - 1, 'YYYY-MM-DD') and public.analytics_num(s.data->'loginStreak'->'count') >= 7),
    'best_streak', coalesce(max(public.analytics_num(s.data->'loginStreak'->'best')), 0),
    'tests_passed', coalesce(sum(public.analytics_num(s.data->'testsCompleted')), 0),
    'note_readers', count(*) filter (where public.analytics_len(s.data->'viewedNotesByChapter') > 0),
    'own_makers', count(*) filter (where exists (select 1 from jsonb_each(public.analytics_obj(s.data->'ownCards')) o(k, v) where public.analytics_len(v) > 0)),
    'hiders', count(*) filter (where public.analytics_len(s.data->'disabledSubjects') > 0),
    'cut_avg', (select avg(public.analytics_num(v->'cut')) from public.study_states s2, jsonb_each(public.analytics_obj(s2.data->'crunch')) c(k, v) where v->'on' = 'true'::jsonb),
    'english_picks', coalesce(sum(case when jsonb_typeof(s.data->'english') = 'object' then
        (case when coalesce(s.data->'english'->>'single', '') <> '' then 1 else 0 end) + public.analytics_len(s.data->'english'->'poets') + public.analytics_len(s.data->'english'->'comparative') end), 0),
    'quotes', coalesce(sum(case when jsonb_typeof(s.data->'english') = 'object' then public.analytics_len(s.data->'english'->'quotes') end), 0),
    'quotes_learned', coalesce(sum(case when jsonb_typeof(s.data->'english') = 'object' then public.analytics_len(s.data->'english'->'learned') end), 0)
  ) into snap
  from public.study_states s;

  snap := snap || (select jsonb_build_object(
    'accounts', count(*),
    'confirmed', count(*) filter (where a.email_confirmed_at is not null)
  ) from public.profiles p left join auth.users a on a.id = p.id);
  snap := snap || (select jsonb_build_object(
    'past_due', count(*) filter (where status = 'past_due'),
    'cancelled', count(*) filter (where status in ('canceled', 'expired'))
  ) from public.entitlements);

  if to_regclass('public.leaderboard_players') is not null then
    snap := snap || (select jsonb_build_object('points', coalesce(sum(points), 0), 'players', count(*), 'public', count(*) filter (where is_public),
      'dressed', count(*) filter (where cardinality(accessories) > 0)) from public.leaderboard_players);
  end if;
  if to_regclass('public.friendships') is not null then
    snap := snap || (select jsonb_build_object('friendships', count(*) filter (where accepted), 'requests', count(*) filter (where not accepted)) from public.friendships);
  end if;
  if to_regclass('public.paper_ink') is not null then
    snap := snap || (select jsonb_build_object('inked', count(*), 'inkers', count(distinct user_id)) from public.paper_ink);
  end if;
  if to_regclass('public.feedback') is not null then
    snap := snap || (select jsonb_build_object('feedback_open', count(*) filter (where status = 'open')) from public.feedback);
  end if;

  insert into public.analytics_daily (day, data, at) values (today, snap, now())
  on conflict (day) do update set data = excluded.data, at = excluded.at;
end;
$$;

-- Everything the dashboard needs in one call, as compact arrays. No message text,
-- emails, quotes or ink: counts, ids and dates only.
--   users:     [id, username, joined_at, account_origin, sign_in_provider, email_confirmed, last_sign_in_at]
--   usage:     [user_id, day, subject, screen, seconds]
--   sessions:  [user_id, started_at, seconds, device, screens]
--   plans:     [user_id, product_key, status, created_at, updated_at, mrr_cents, current_period_end]
--   study:     [user_id, saved_at, tests_passed, notes_viewed, year, subjects, ordinary_subjects,
--               onboarded_at, hidden_subjects, own_cards {subject: [cards, learned]},
--               crunch {subject: [on, cut]}, english [picks, quotes, quotes_learned], theme,
--               streak [count, best, last_day], progress {outcome: [level, cards_learned]}]
--   tests:     [user_id, at_ms, subject, minutes, used_seconds, percent, cards_right, cards, exam_marks, exam_total]
--   treehouse: [user_id, day, subject, score, played_at]
--   players:   [user_id, points, week, week_start_points, is_public, accessories]
--   friends:   [requester, addressee, accepted, created_at]
--   feedback:  [user_id, status, created_at, addressed_at, reply_seen_at, message_length]
--   ink:       [user_id, paper_file, updated_at]
--   events:    [user_id, day, event, subject, count] (last 400 days)
--   posts:     [network, post_id, kind, published_at, url, caption (280 chars), views, reach, likes, comments, shares, saves]
--   social:    [network, day, followers]
--   social_refreshed: the latest Instagram sync {at, trigger, summary}
--   snapshots: [day, {totals}]
-- Tables from other run-once files (treehouse, leaderboard, paper ink) come back empty if not created yet.
-- shortcut: returns raw rows and the dashboard aggregates them; fine to ~200k
-- usage rows, past that move the sums into SQL.
create or replace function public.admin_analytics()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  result jsonb;
  id_ok constant text := '^[a-z0-9-]{1,60}$';
begin
  if not public.is_admin() then
    raise exception 'Only admins can read analytics.';
  end if;

  -- A snapshot that fails must never stop the dashboard loading.
  begin
    perform public.analytics_snapshot();
  exception when others then
    raise warning 'analytics_snapshot failed: %', sqlerrm;
  end;

  result := jsonb_build_object(
    'generated_at', now(),
    'users', coalesce((select jsonb_agg(jsonb_build_array(p.id, p.username, p.created_at, p.account_origin,
        a.raw_app_meta_data->>'provider', a.email_confirmed_at is not null, a.last_sign_in_at))
      from public.profiles p left join auth.users a on a.id = p.id), '[]'),
    'usage', coalesce((select jsonb_agg(jsonb_build_array(t.user_id, t.day, t.subject, t.screen, t.seconds)) from public.usage_time t), '[]'),
    'sessions', coalesce((select jsonb_agg(jsonb_build_array(s.user_id, s.started_at, s.seconds, s.device, s.screens)) from public.usage_sessions s), '[]'),
    'plans', coalesce((select jsonb_agg(jsonb_build_array(e.user_id, e.product_key, e.status, e.created_at, e.updated_at, e.mrr_cents, e.current_period_end)) from public.entitlements e), '[]'),
    'study', coalesce((select jsonb_agg(jsonb_build_array(
        s.user_id, s.updated_at,
        public.analytics_num(d->'testsCompleted'),
        public.analytics_len(d->'viewedNotesByChapter'),
        case when d->'onboarding'->>'year' in ('ty', '5th', '6th') then d->'onboarding'->>'year' end,
        (select coalesce(jsonb_agg(x), '[]') from jsonb_array_elements_text(case when jsonb_typeof(d->'onboarding'->'subjects') = 'array' then d->'onboarding'->'subjects' else '[]' end) x where x ~ id_ok),
        (select coalesce(jsonb_agg(k), '[]') from jsonb_each_text(public.analytics_obj(d->'onboarding'->'levels')) l(k, v) where v = 'ordinary' and k ~ id_ok),
        case when jsonb_typeof(d->'onboarding'->'completedAt') in ('string', 'number') then d->'onboarding'->'completedAt' end,
        (select coalesce(jsonb_agg(x), '[]') from jsonb_array_elements_text(case when jsonb_typeof(d->'disabledSubjects') = 'array' then d->'disabledSubjects' else '[]' end) x where x ~ id_ok),
        (select coalesce(jsonb_object_agg(k, jsonb_build_array(public.analytics_len(v),
            (select count(*) from jsonb_array_elements(case when jsonb_typeof(v) = 'array' then v else '[]' end) c where c->'learned' = 'true'::jsonb))), '{}')
          from jsonb_each(public.analytics_obj(d->'ownCards')) o(k, v) where k ~ id_ok),
        (select coalesce(jsonb_object_agg(k, jsonb_build_array(v->'on' = 'true'::jsonb, public.analytics_num(v->'cut'))), '{}')
          from jsonb_each(public.analytics_obj(d->'crunch')) c(k, v) where k ~ id_ok and jsonb_typeof(v) = 'object'),
        case when jsonb_typeof(d->'english') = 'object' then jsonb_build_array(
          (case when coalesce(d->'english'->>'single', '') <> '' then 1 else 0 end) + public.analytics_len(d->'english'->'poets') + public.analytics_len(d->'english'->'comparative'),
          public.analytics_len(d->'english'->'quotes'), public.analytics_len(d->'english'->'learned')) end,
        case when d->>'theme' ~ id_ok then d->>'theme' end,
        case when jsonb_typeof(d->'loginStreak') = 'object' then jsonb_build_array(
          public.analytics_num(d->'loginStreak'->'count'), public.analytics_num(d->'loginStreak'->'best'),
          case when d->'loginStreak'->>'last' ~ '^\d{4}-\d{2}-\d{2}$' then d->'loginStreak'->>'last' end) end,
        (select coalesce(jsonb_object_agg(k, jsonb_build_array(
            coalesce(public.analytics_num(public.analytics_obj(d->'progressByOutcome')->k), 0),
            public.analytics_len(public.analytics_obj(d->'learnedByOutcome')->k))), '{}')
          from (select jsonb_object_keys(public.analytics_obj(d->'progressByOutcome')) k
                union select jsonb_object_keys(public.analytics_obj(d->'learnedByOutcome'))) keys
          where k ~ id_ok)
      )) from public.study_states s, lateral (select s.data d) x), '[]'),
    'tests', coalesce((select jsonb_agg(jsonb_build_array(s.user_id, public.analytics_num(e->'at'),
        case when e->>'subjectId' ~ id_ok then e->>'subjectId' end,
        public.analytics_num(e->'minutes'), public.analytics_num(e->'usedSeconds'), public.analytics_num(e->'percent'),
        public.analytics_num(e->'flashcards'->'correct'), public.analytics_num(e->'flashcards'->'count'),
        public.analytics_num(e->'exam'->'earned'), public.analytics_num(e->'exam'->'total')))
      from public.study_states s,
        jsonb_array_elements(case when jsonb_typeof(s.data->'testHistory') = 'array' then s.data->'testHistory' else '[]' end) e
      where jsonb_typeof(e) = 'object' and public.analytics_num(e->'at') is not null), '[]')
  );

  -- Actions from the last 400 days: [user, day, event, subject, count]
  result := result || jsonb_build_object('events', coalesce((select jsonb_agg(jsonb_build_array(user_id, day, event, subject, count))
    from public.usage_events where day > current_date - 400), '[]'));

  if to_regclass('public.social_posts') is not null then
    result := result || jsonb_build_object(
      'posts', coalesce((select jsonb_agg(jsonb_build_array(p.network, p.post_id, p.kind, p.published_at, p.url, left(p.caption, 280), p.views, p.reach, p.likes, p.comments, p.shares, p.saves) order by p.published_at)
        from public.social_posts p where p.published_at is not null), '[]'),
      'social', coalesce((select jsonb_agg(jsonb_build_array(d.network, d.day, d.followers) order by d.day) from public.social_daily d), '[]'),
      'social_refreshed', (select jsonb_build_object('at', r.at, 'trigger', r.trigger, 'summary', r.summary) from public.social_refreshes r order by r.at desc limit 1));
  end if;

  if to_regclass('public.analytics_daily') is not null then
    result := result || jsonb_build_object('snapshots', coalesce((select jsonb_agg(jsonb_build_array(day, data) order by day) from public.analytics_daily), '[]'));
  end if;

  if to_regclass('public.treehouse_scores') is not null then
    result := result || jsonb_build_object('treehouse', coalesce((select jsonb_agg(jsonb_build_array(user_id, day, subject, score, created_at)) from public.treehouse_scores), '[]'));
  end if;
  if to_regclass('public.leaderboard_players') is not null then
    result := result || jsonb_build_object('players', coalesce((select jsonb_agg(jsonb_build_array(user_id, points, week, week_start, is_public, accessories)) from public.leaderboard_players), '[]'));
  end if;
  if to_regclass('public.friendships') is not null then
    result := result || jsonb_build_object('friends', coalesce((select jsonb_agg(jsonb_build_array(requester, addressee, accepted, created_at)) from public.friendships), '[]'));
  end if;
  if to_regclass('public.feedback') is not null then
    result := result || jsonb_build_object('feedback', coalesce((select jsonb_agg(jsonb_build_array(user_id, status, created_at, addressed_at, reply_seen_at, char_length(message))) from public.feedback), '[]'));
  end if;
  if to_regclass('public.paper_ink') is not null then
    result := result || jsonb_build_object('ink', coalesce((select jsonb_agg(jsonb_build_array(user_id, file, updated_at)) from public.paper_ink), '[]'));
  end if;
  return result;
end;
$$;

-- Daily snapshot near the end of the Irish day (22:55 UTC is 22:55 or 23:55 in Dublin), if pg_cron
-- is switched on (Database → Extensions → pg_cron). Without it, snapshots are taken whenever the
-- dashboard loads, and days nobody opens it are left as gaps.
do $$
begin
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.schedule('analytics-snapshot', '55 22 * * *', 'select public.analytics_snapshot()');
  end if;
end;
$$;

revoke all on function public.record_sessions(jsonb) from public;
revoke all on function public.record_events(jsonb) from public;
revoke all on function public.admin_live() from public;
grant execute on function public.record_events(jsonb) to authenticated;
grant execute on function public.admin_live() to authenticated;
revoke all on function public.admin_analytics() from public;
grant execute on function public.record_sessions(jsonb) to authenticated;
grant execute on function public.admin_analytics() to authenticated;
revoke all on function public.analytics_snapshot() from public, anon, authenticated;
