-- Bear's knowledge map (BEAR.md). Run this in the Supabase SQL editor. Safe to re-run.
--
-- kb_chunks holds every piece of course content Bear can read: note blocks, flashcards,
-- practice questions, exam question parts (with scheme and model answer), point-MCQs and
-- exam-guide tips, organised subject -> chapter -> subsection -> point. kb_maps holds one
-- condensed course map per subject, which goes in Bear's prompt.
-- scripts/kb_import.py fills both from the app's content. Only the server reads them
-- (the bear-chat Edge Function, with the service role); browsers get no access.

create table if not exists public.kb_chunks (
  id text primary key,
  subject text not null check (subject ~ '^[a-z0-9-]{1,40}$'),
  kind text not null check (kind in
    ('note', 'flashcard', 'practice', 'exam', 'mcq', 'exam-guide', 'strategy', 'app')),
  chapter_id text,
  subsection_ids text[] not null default '{}',
  point_ids text[] not null default '{}',
  ord integer not null default 0,
  title text not null default '',
  body text not null,
  meta jsonb not null default '{}'::jsonb,
  hash text not null,
  -- Titles weigh more than body text when ranking keyword matches.
  fts tsvector generated always as (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', body), 'B')
  ) stored
);

create index if not exists kb_chunks_fts_idx on public.kb_chunks using gin (fts);
create index if not exists kb_chunks_subject_chapter_idx on public.kb_chunks (subject, chapter_id);
create index if not exists kb_chunks_subsections_idx on public.kb_chunks using gin (subsection_ids);
create index if not exists kb_chunks_points_idx on public.kb_chunks using gin (point_ids);

create table if not exists public.kb_maps (
  subject text primary key check (subject ~ '^[a-z0-9-]{1,40}$'),
  map jsonb not null,
  prompt text not null
);

alter table public.kb_chunks enable row level security;
alter table public.kb_maps enable row level security;
-- No policies: only the service role (which bypasses RLS) reads or writes.
revoke all on public.kb_chunks from anon, authenticated;
revoke all on public.kb_maps from anon, authenticated;
grant select, insert, update, delete on public.kb_chunks, public.kb_maps to service_role;

-- Signatures changed while this was being built; drop old versions so a re-run doesn't leave overloads.
drop function if exists public.kb_search(text, text, text[], integer);
drop function if exists public.kb_section(text, text, text[]);

-- Keyword search. Chunks containing every search word come first, then chunks with
-- any of them, so a long, vague question still finds something. Past-paper parts that
-- are off the current course are left out unless old_course is true.
create or replace function public.kb_search(
  q text,
  subj text,
  kinds text[] default null,
  n integer default 8,
  old_course boolean default false
)
returns table (id text, kind text, chapter_id text, subsection_ids text[], point_ids text[],
               title text, body text, meta jsonb, rank real)
language sql
stable
set search_path = ''
as $$
  -- Excluded words ("-word") are dropped: in the any-word query they would become
  -- "or not word", which matches almost everything. Bear searches for things, not around them.
  with cleaned as (
    select websearch_to_tsquery('english', regexp_replace(coalesce(q, ''), '(^|\s)-\S*', '\1', 'g')) as all_words
  ), query as (
    -- websearch_to_tsquery joins words with &; swapping to | matches any of them.
    select all_words, replace(all_words::text, ' & ', ' | ')::tsquery as any_word from cleaned
  )
  select c.id, c.kind, c.chapter_id, c.subsection_ids, c.point_ids, c.title, c.body, c.meta,
         -- Normalisation 32 keeps ts_rank_cd below 1, so the +1 for matching every word always wins.
         (ts_rank_cd(c.fts, query.any_word, 32) + case when c.fts @@ query.all_words then 1 else 0 end)::real
  from public.kb_chunks c, query
  where c.subject = subj
    and (kinds is null or c.kind = any(kinds))
    and (old_course or not coalesce((c.meta->>'offSpec')::boolean, false))
    and c.fts @@ query.any_word
  order by 9 desc, c.id
  limit least(greatest(coalesce(n, 8), 1), 30);
$$;

-- Everything filed under one id: a chapter (bio13), a subsection (bio13-s3), a point
-- (bio13-s3.2.4) or a chunk id. Notes first in note order, then flashcards, practice,
-- quick checks and exam parts. A chapter with every kind runs to hundreds of rows, so
-- at most 200 come back and `total` says how many matched: pass kinds to narrow it, or
-- page with skip. An exam part tagged to several chapters shows under each of them.
create or replace function public.kb_section(
  ref text,
  subj text,
  kinds text[] default null,
  skip integer default 0,
  old_course boolean default false
)
returns table (id text, kind text, chapter_id text, subsection_ids text[], point_ids text[],
               title text, body text, meta jsonb, total integer)
language sql
stable
set search_path = ''
as $$
  select c.id, c.kind, c.chapter_id, c.subsection_ids, c.point_ids, c.title, c.body, c.meta,
         (count(*) over ())::integer
  from public.kb_chunks c
  where c.subject = subj
    and (kinds is null or c.kind = any(kinds))
    and (old_course or not coalesce((c.meta->>'offSpec')::boolean, false))
    and (c.id = ref or c.chapter_id = ref or ref = any(c.subsection_ids) or ref = any(c.point_ids)
         -- chapter ids have no LIKE wildcards, and 'bio1-s%' doesn't match 'bio13-s1'
         or exists (select 1 from unnest(c.subsection_ids) s where s like ref || '-s%')
         -- a whole exam question: its parts are <question id>.a.i, .b ... (Bear marks typed answers against them)
         or (c.kind = 'exam' and starts_with(c.id, ref || '.')))
  order by array_position(array['note', 'flashcard', 'practice', 'mcq', 'exam', 'exam-guide', 'strategy', 'app'], c.kind),
           c.ord, c.id
  offset greatest(coalesce(skip, 0), 0)
  limit 200;
$$;

-- After an import, delete the subject's chunks the import no longer produced.
create or replace function public.kb_prune(subj text, keep text[])
returns integer
language plpgsql
set search_path = ''
as $$
declare
  removed integer;
begin
  if keep is null or cardinality(keep) = 0 then
    raise exception 'kb_prune: refusing to delete every chunk of %', subj;
  end if;
  delete from public.kb_chunks c where c.subject = subj and not (c.id = any(keep));
  get diagnostics removed = row_count;
  return removed;
end;
$$;

revoke all on function public.kb_search(text, text, text[], integer, boolean) from public, anon, authenticated;
revoke all on function public.kb_section(text, text, text[], integer, boolean) from public, anon, authenticated;
revoke all on function public.kb_prune(text, text[]) from public, anon, authenticated;
grant execute on function public.kb_search(text, text, text[], integer, boolean) to service_role;
grant execute on function public.kb_section(text, text, text[], integer, boolean) to service_role;
grant execute on function public.kb_prune(text, text[]) to service_role;
