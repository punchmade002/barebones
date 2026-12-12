-- Treehouse daily game leaderboard. Run this in the Supabase SQL editor after schema.sql.
-- Safe to re-run.
--
-- One score per account per subject per day (Irish date): every subject can be played once a day.
-- All subjects share one board a day; each row is one climb and says which subject it was.
-- Boards are public: anyone can read the top five usernames, subjects and scores for a day.
-- Scores are computed in the browser, so a determined cheat could post any score from 0 to 600;
-- the checks below only keep it to one plausible score per account per day.

create table if not exists public.treehouse_scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  subject text not null check (char_length(subject) between 1 and 40),
  score integer not null check (score between 0 and 600),   -- five answers at 120 at most
  created_at timestamptz not null default now(),
  primary key (user_id, day, subject)
);

-- Before 2026-12-08 it was one score per account per day: widen the key to include the subject.
do $$
begin
  if (select array_length(conkey, 1) from pg_constraint
      where conrelid = 'public.treehouse_scores'::regclass and contype = 'p') = 2 then
    alter table public.treehouse_scores drop constraint treehouse_scores_pkey;
    alter table public.treehouse_scores add primary key (user_id, day, subject);
  end if;
end $$;

drop index if exists public.treehouse_scores_board;  -- was per subject
create index if not exists treehouse_scores_day on public.treehouse_scores (day, score desc);

alter table public.treehouse_scores enable row level security;
-- No browser policies: reads and writes go through the functions below.
revoke all on public.treehouse_scores from anon, authenticated;

create or replace function public.submit_treehouse_score(play_day date, play_subject text, play_score integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  today date := (now() at time zone 'Europe/Dublin')::date;
begin
  if uid is null then
    raise exception 'Sign in to save your score';
  end if;
  -- Yesterday is allowed for a climb that started before midnight.
  if play_day not between today - 1 and today then
    raise exception 'That day''s game is closed';
  end if;
  insert into public.treehouse_scores (user_id, day, subject, score)
  values (uid, play_day, play_subject, play_score)
  on conflict (user_id, day, subject) do nothing;
  return found;
end;
$$;

-- play_subject is unused now (one board for every subject); kept so older pages still call this.
create or replace function public.treehouse_leaderboard(play_day date, play_subject text, guest_score integer default null)
returns jsonb
language sql
security definer
set search_path = ''
stable
as $$
  with board as (
    select s.user_id, p.username, s.subject, s.score, s.created_at,
           rank() over (order by s.score desc) as place
    from public.treehouse_scores s
    join public.profiles p on p.id = s.user_id
    where s.day = play_day
  )
  select jsonb_build_object(
    'top', coalesce((
      select jsonb_agg(jsonb_build_object('place', place, 'username', username, 'subject', subject, 'score', score) order by place, created_at)
      from (select * from board order by place, created_at limit 5) t
    ), '[]'::jsonb),
    'players', (select count(*) from board),
    -- your best climb today
    'me', (select jsonb_build_object('place', place, 'username', username, 'subject', subject, 'score', score)
           from board where user_id = (select auth.uid()) order by place, created_at limit 1),
    'guest_place', case when guest_score is null then null
                        else (select count(*) + 1 from board where score > guest_score) end
  );
$$;

revoke all on function public.submit_treehouse_score(date, text, integer) from public;
revoke all on function public.treehouse_leaderboard(date, text, integer) from public;
grant execute on function public.submit_treehouse_score(date, text, integer) to authenticated;
grant execute on function public.treehouse_leaderboard(date, text, integer) to anon, authenticated;
