-- Points leaderboard, friends and bear accessories. Run this in the Supabase SQL editor after
-- schema.sql and usage.sql (friends see each other's minutes from public.usage_time). Safe to re-run.
--
-- Points learned = the cards counted in "% of your course learned" (computeUserProgress in app.js).
-- The browser sends its total through record_points(), so, like the Treehouse board, a determined
-- cheat could post any number up to 100000; the board is for fun, not prizes.
--
-- Two public boards: this week (points gained since Monday, Irish time) and all time. Anyone can read
-- the top ten usernames, points and bear accessories; a student who turns "Show me on the public
-- leaderboard" off is left out of both. Friends (request, then accept) see each other's points and
-- minutes in the app this week whether or not they are public.

create table if not exists public.leaderboard_players (
  user_id uuid primary key references auth.users(id) on delete cascade,
  points integer not null default 0 check (points between 0 and 100000),
  week date,                       -- the Monday week_start belongs to; null until points are first sent
  week_start integer not null default 0,
  is_public boolean not null default true,
  accessories text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table if not exists public.friendships (
  requester uuid not null references auth.users(id) on delete cascade,
  addressee uuid not null references auth.users(id) on delete cascade,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);
create index if not exists friendships_addressee on public.friendships (addressee);

alter table public.leaderboard_players enable row level security;
alter table public.friendships enable row level security;
-- No browser policies: reads and writes go through the functions below.
revoke all on public.leaderboard_players from anon, authenticated;
revoke all on public.friendships from anon, authenticated;

create or replace function public.leaderboard_week()
returns date
language sql
stable
set search_path = ''
as $$ select date_trunc('week', now() at time zone 'Europe/Dublin')::date $$;

-- total: the student's points learned right now. The first total of a week becomes that week's start,
-- so the weekly board counts only what was learned since Monday (and nobody joins it with their history).
create or replace function public.record_points(total integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  wk date := public.leaderboard_week();
begin
  if uid is null then
    raise exception 'Sign in to save your points';
  end if;
  total := least(greatest(coalesce(total, 0), 0), 100000);
  insert into public.leaderboard_players as l (user_id, points, week, week_start)
  values (uid, total, wk, total)
  on conflict (user_id) do update set
    week_start = case when l.week = wk then l.week_start
                      when l.week is null then excluded.points
                      else l.points end,      -- last week's final total
    week = wk,
    points = excluded.points,
    updated_at = now();
end;
$$;

-- items: the accessory ids the bear wears (leaderboard.js has the list and the points each unlocks at).
create or replace function public.set_bear(items text[], show_public boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then
    raise exception 'Sign in to dress your bear';
  end if;
  -- shortcut: unlock points are only checked in the browser; a cheat gets a crown early, nothing more.
  if items is null or coalesce(array_length(items, 1), 0) > 6
     or exists (select 1 from unnest(items) i where i !~ '^[a-z-]{1,20}$') then
    raise exception 'Those accessories aren''t allowed';
  end if;
  insert into public.leaderboard_players as l (user_id, accessories, is_public)
  values (uid, items, coalesce(show_public, true))
  on conflict (user_id) do update set
    accessories = excluded.accessories,
    is_public = excluded.is_public,
    updated_at = now();
end;
$$;

-- board: 'week' or 'all'. Top ten public players, plus your own row (place is null while you're hidden).
create or replace function public.points_leaderboard(board text)
returns jsonb
language sql
security definer
set search_path = ''
stable
as $$
  with scored as (
    select l.user_id, p.username, l.accessories, l.is_public,
           case when board = 'all' then l.points
                when l.week = public.leaderboard_week() then greatest(l.points - l.week_start, 0)
                else 0 end as score
    from public.leaderboard_players l
    join public.profiles p on p.id = l.user_id
  ),
  ranked as (
    select *, rank() over (order by score desc) as place
    from scored where is_public and score > 0
  )
  select jsonb_build_object(
    'top', coalesce((
      select jsonb_agg(jsonb_build_object('place', place, 'username', username, 'points', score, 'accessories', accessories)
                       order by place, username)
      from (select * from ranked order by place, username limit 10) t
    ), '[]'::jsonb),
    'me', (select jsonb_build_object(
              'place', (select r.place from ranked r where r.user_id = s.user_id),
              'username', s.username, 'points', s.score, 'is_public', s.is_public, 'accessories', s.accessories)
           from scored s where s.user_id = (select auth.uid()))
  );
$$;

-- Ask someone by username. If they had already asked you, this accepts it.
-- Returns 'sent', 'accepted' or 'already' (asked before, or already friends).
create or replace function public.friend_request(friend_name text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
  fid uuid;
begin
  if uid is null then
    raise exception 'Sign in to add friends';
  end if;
  select id into fid from public.profiles where username = lower(trim(friend_name));
  if fid is null then
    raise exception 'No one has that username';
  end if;
  if fid = uid then
    raise exception 'That''s your own username';
  end if;
  update public.friendships set accepted = true
  where requester = fid and addressee = uid and not accepted;
  if found then
    return 'accepted';
  end if;
  if exists (select 1 from public.friendships
             where (requester = fid and addressee = uid) or (requester = uid and addressee = fid)) then
    return 'already';
  end if;
  if (select count(*) from public.friendships where requester = uid and not accepted) >= 50 then
    raise exception 'You have 50 requests waiting. Wait for some to be answered first';
  end if;
  insert into public.friendships (requester, addressee) values (uid, fid);
  return 'sent';
end;
$$;

-- Unfriend, cancel your request, or decline theirs.
create or replace function public.friend_remove(friend_name text)
returns void
language sql
security definer
set search_path = ''
as $$
  delete from public.friendships f
  using public.profiles p
  where p.username = lower(trim(friend_name))
    and (select auth.uid()) is not null
    and ((f.requester = (select auth.uid()) and f.addressee = p.id)
      or (f.requester = p.id and f.addressee = (select auth.uid())));
$$;

-- friends: you and everyone who accepted, with points, points this week and minutes in the app this week.
-- incoming / outgoing: usernames of requests waiting for an answer.
create or replace function public.my_friends()
returns jsonb
language sql
security definer
set search_path = ''
stable
as $$
  with me as (select (select auth.uid()) as uid, public.leaderboard_week() as wk),
  links as (
    select case when f.requester = me.uid then f.addressee else f.requester end as fid,
           f.accepted, f.requester = me.uid as outgoing
    from public.friendships f, me
    where me.uid in (f.requester, f.addressee)
  ),
  circle as (
    select fid from links where accepted
    union select uid from me where uid is not null
  )
  select jsonb_build_object(
    'friends', coalesce((
      select jsonb_agg(jsonb_build_object(
               'username', p.username,
               'me', c.fid = me.uid,
               'points', coalesce(l.points, 0),
               'week_points', case when l.week = me.wk then greatest(l.points - l.week_start, 0) else 0 end,
               'minutes', (select coalesce(sum(u.seconds), 0) / 60 from public.usage_time u
                           where u.user_id = c.fid and u.day >= me.wk),
               'accessories', coalesce(l.accessories, '{}'))
             order by case when l.week = me.wk then l.points - l.week_start else 0 end desc, p.username)
      from circle c cross join me
      join public.profiles p on p.id = c.fid
      left join public.leaderboard_players l on l.user_id = c.fid
    ), '[]'::jsonb),
    'incoming', coalesce((select jsonb_agg(p.username order by p.username) from links k
                          join public.profiles p on p.id = k.fid where not k.accepted and not k.outgoing), '[]'::jsonb),
    'outgoing', coalesce((select jsonb_agg(p.username order by p.username) from links k
                          join public.profiles p on p.id = k.fid where not k.accepted and k.outgoing), '[]'::jsonb)
  );
$$;

revoke all on function public.leaderboard_week() from public;
revoke all on function public.record_points(integer) from public;
revoke all on function public.set_bear(text[], boolean) from public;
revoke all on function public.points_leaderboard(text) from public;
revoke all on function public.friend_request(text) from public;
revoke all on function public.friend_remove(text) from public;
revoke all on function public.my_friends() from public;
grant execute on function public.leaderboard_week() to anon, authenticated;
grant execute on function public.record_points(integer) to authenticated;
grant execute on function public.set_bear(text[], boolean) to authenticated;
grant execute on function public.points_leaderboard(text) to anon, authenticated;
grant execute on function public.friend_request(text) to authenticated;
grant execute on function public.friend_remove(text) to authenticated;
grant execute on function public.my_friends() to authenticated;
