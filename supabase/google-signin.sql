-- Google sign-in. Run once in the Supabase SQL editor, after hardening.sql. Safe to re-run.
--
-- Google sends no username, and the sign-up trigger used to reject any account
-- without one, so every Google sign-up would have failed. Now an account with no
-- username gets a temporary one ('user-' + its id, 37 characters). That is longer
-- than the 24 a person can type, so nobody can pick it, and the app reads it as
-- "still needs a username" and asks for one once, through choose_username().

-- Same as hardening.sql, except a missing username gets the temporary one.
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

  if coalesce(requested_username, '') = '' then
    requested_username := 'user-' || replace(new.id::text, '-', '');
  elsif requested_username !~ '^[a-z0-9_-]{3,24}$' then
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

-- Swaps the signed-in student's temporary username for one they chose.
-- Only works while the username is still the temporary one, so it can't be used
-- to rename an account. A taken name fails with unique_violation (23505).
create or replace function public.choose_username(new_username text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  candidate text := lower(trim(new_username));
begin
  if candidate !~ '^[a-z0-9_-]{3,24}$' then
    raise exception 'Username must be 3-24 characters using letters, numbers, _ or -';
  end if;

  update public.profiles
  set username = candidate
  where id = auth.uid()
    and length(username) > 24;

  if not found then
    raise exception 'This account already has a username.';
  end if;
end;
$$;

revoke all on function public.choose_username(text) from public, anon;
grant execute on function public.choose_username(text) to authenticated;

notify pgrst, 'reload schema';
