-- Abuse limits. Run this once in the Supabase SQL editor, after schema.sql,
-- signup-fixes.sql and paper-ink.sql. Safe to re-run.
--
--   1. Saved study progress is capped at 2 MB per student.
--   2. Paper markup only saves against real archive PDFs, and one student can
--      keep at most 500 marked-up papers / 25 MB in total.
--   3. Sign-up can no longer label an account 'admin'.
--
-- The caps are far above normal use; they stop a script filling the database.
-- When a save hits a cap it fails and the browser keeps its local copy.
-- "not valid" means existing rows are not re-checked, only new writes.

-- 1. Study progress size
alter table public.study_states drop constraint if exists study_states_data_size;
alter table public.study_states add constraint study_states_data_size
  check (pg_column_size(data) <= 2000000) not valid;

-- 2. Paper markup: real paper paths only, plus a per-student quota
alter table public.paper_ink drop constraint if exists paper_ink_file_path;
alter table public.paper_ink add constraint paper_ink_file_path
  check (file ~ '^exam-papers/[a-z-]+/[A-Za-z0-9._-]+\.pdf$') not valid;

-- shortcut: two saves landing at the same instant can both pass the check and
-- overshoot by one paper; fine for a flood guard, use a lock if it must be exact.
create or replace function public.paper_ink_quota()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  other_papers integer;
  other_bytes bigint;
begin
  select count(*), coalesce(sum(pg_column_size(data)), 0)
    into other_papers, other_bytes
    from public.paper_ink
    where user_id = new.user_id and file <> new.file;

  if other_papers >= 500 then
    raise exception 'You can keep markup on up to 500 papers. Clear one to mark up another.';
  end if;
  if other_bytes + pg_column_size(new.data) > 25000000 then
    raise exception 'Your saved paper markup is full (25 MB). Clear markup on old papers to make room.';
  end if;
  return new;
end;
$$;

drop trigger if exists paper_ink_quota on public.paper_ink;
create trigger paper_ink_quota
  before insert or update on public.paper_ink
  for each row execute function public.paper_ink_quota();

-- 3. Same as signup-fixes.sql, except 'admin' is no longer accepted from the
-- browser. Real admin rights still come only from public.admins.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_username text;
  requested_origin text;
begin
  requested_username := lower(trim(new.raw_user_meta_data ->> 'username'));
  requested_origin := coalesce(new.raw_user_meta_data ->> 'account_origin', 'self_service');

  if requested_username !~ '^[a-z0-9_-]{3,24}$' then
    raise exception 'Username must be 3-24 characters using letters, numbers, _ or -';
  end if;

  if requested_origin not in ('self_service', 'legacy_migration') then
    requested_origin := 'self_service';
  end if;

  delete from auth.users u
  using public.profiles p
  where p.id = u.id
    and p.username = requested_username
    and u.id <> new.id
    and u.email_confirmed_at is null
    and u.created_at < now() - interval '24 hours';

  insert into public.profiles (id, username, account_origin)
  values (new.id, requested_username, requested_origin);

  insert into public.study_states (user_id, data)
  values (new.id, '{}'::jsonb);

  if new.email is not null and trim(new.email) <> '' then
    insert into public.mailing_list (user_id, email, account_origin, created_at)
    values (
      new.id,
      lower(trim(new.email)),
      requested_origin,
      coalesce(new.created_at, now())
    )
    on conflict (user_id) do update
      set email = excluded.email,
          account_origin = excluded.account_origin;
  end if;

  return new;
end;
$$;
