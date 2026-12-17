-- Treehouse answer judge (supabase/functions/treehouse-judge). Run this in the Supabase SQL editor after treehouse.sql.
-- Safe to re-run. Only the edge function (service role) touches these tables; the browser never does.
--
-- treehouse_verdicts: one verdict per question and tidied answer, shared by every player, so the model is asked
--   about each new answer once and everyone gets the same ruling. source 'admin' marks a ruling you set by hand
--   (update the row; the function never overwrites an existing verdict).
-- treehouse_answers: each player's first right answer to each question each day, for crowd rarity.
-- treehouse_judge_calls: model calls per player per day, and per day overall (player = '*'), to cap cost.

create table if not exists public.treehouse_verdicts (
  question text not null check (char_length(question) <= 300),
  answer_key text not null check (char_length(answer_key) between 1 and 80),
  valid boolean not null,
  name text not null check (char_length(name) between 1 and 80),
  tier smallint not null check (tier between 1 and 4),
  source text not null check (source in ('list', 'model', 'admin')),
  player text,
  created_at timestamptz not null default now(),
  primary key (question, answer_key)
);

create table if not exists public.treehouse_answers (
  day date not null,
  question text not null,
  player text not null check (char_length(player) between 8 and 40),
  name_key text not null,
  created_at timestamptz not null default now(),
  primary key (day, question, player)
);
create index if not exists treehouse_answers_count on public.treehouse_answers (day, question, name_key);

create table if not exists public.treehouse_judge_calls (
  day date not null,
  player text not null,
  calls integer not null default 0,
  primary key (day, player)
);

alter table public.treehouse_verdicts enable row level security;
alter table public.treehouse_answers enable row level security;
alter table public.treehouse_judge_calls enable row level security;
revoke all on public.treehouse_verdicts, public.treehouse_answers, public.treehouse_judge_calls from anon, authenticated;

-- One model call from the player's and the day's allowance. False when either is used up.
create or replace function public.treehouse_take_call(play_day date, play_player text, per_player integer, per_day integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  used integer;
begin
  insert into public.treehouse_judge_calls (day, player, calls) values (play_day, '*', 0) on conflict do nothing;
  select calls into used from public.treehouse_judge_calls where day = play_day and player = '*' for update;
  if used >= per_day then return false; end if;
  insert into public.treehouse_judge_calls (day, player, calls) values (play_day, play_player, 0) on conflict do nothing;
  select calls into used from public.treehouse_judge_calls where day = play_day and player = play_player for update;
  if used >= per_player then return false; end if;
  update public.treehouse_judge_calls set calls = calls + 1 where day = play_day and player in ('*', play_player);
  return true;
end;
$$;

-- Counts a player's first right answer to a question today, and says how many other players answered it and
-- how many of them gave the same thing.
create or replace function public.treehouse_record(play_day date, play_question text, play_player text, play_name_key text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  mine text;
begin
  insert into public.treehouse_answers (day, question, player, name_key)
  values (play_day, play_question, play_player, play_name_key)
  on conflict (day, question, player) do nothing;
  select name_key into mine from public.treehouse_answers where day = play_day and question = play_question and player = play_player;
  return jsonb_build_object(
    'others', (select count(*) from public.treehouse_answers where day = play_day and question = play_question and player <> play_player),
    'same', (select count(*) from public.treehouse_answers where day = play_day and question = play_question and player <> play_player and name_key = mine)
  );
end;
$$;

revoke all on function public.treehouse_take_call(date, text, integer, integer) from public, anon, authenticated;
revoke all on function public.treehouse_record(date, text, text, text) from public, anon, authenticated;
grant execute on function public.treehouse_take_call(date, text, integer, integer) to service_role;
grant execute on function public.treehouse_record(date, text, text, text) to service_role;

-- Make the API see the new tables and functions straight away.
notify pgrst, 'reload schema';
