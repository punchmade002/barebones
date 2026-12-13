# Diagram audit brief

You audit the study notes of an Irish Leaving Certificate study app to find where a drawn
diagram is needed. You are NOT drawing anything. Read only your input file and this brief.

## Input
A JSON array, one row per notes subsection:
- `id`, `title`, `headings` (the block headings of the notes, in order)
- `existingDiagrams` (optional): text cues for diagrams the notes already ask for, in order (index 0, 1, ...)
- `examDrawParts` (optional): real past-paper parts tagged "draw a diagram" that test this subsection,
  as "Year Level Qn (part): model answer snippet". This is hard evidence that students must draw it.

## What to decide, per subsection
1. **add / exam** — a diagram students must be able to draw or label in the exam that no existing cue covers.
   Evidence: an `examDrawParts` entry whose drawing is not covered by any `existingDiagrams` cue, OR a
   standard Leaving Cert "draw a labelled diagram" item the headings clearly cover (a landform, a piece of
   apparatus, a standard graph or model such as a break-even chart, population pyramid, demographic
   transition model, supply and demand). Be strict: say which evidence.
2. **add / teach** — a picture that would clearly teach the content better than words, though the exam does
   not ask for a drawing: a spatial structure, a multi-stage process or cycle, a relationship between two
   quantities, a location or map pattern, a mechanism. NOT for lists, definitions, opinions, case-study
   facts, legal rights, narrative history, or anything a table or bullet list shows just as well.
   At most 2 per subsection. "Nice to have" does not count.
3. **drop** — an existing cue that should not be a drawing (it is really a table or list) or duplicates
   another cue in the same subsection. Give its index.

One diagram can serve several needs: merge rather than list near-duplicates. Most subsections need
nothing added; leave those out entirely. History in particular: only maps, timelines or structures that
truly teach better as pictures.

## Output
Write ONE file with the Write tool, at the output path you were given: a JSON array containing ONLY
subsections where you add or drop something:

[{"id":"geo-rivers-s3","add":[{"kind":"exam","what":"Davis cycle: youth, maturity, old-age valley profiles","why":"2019 HL Q2(b) draw; no cue"}],"drop":[]}]

- `what`: at most 15 words, what the diagram shows.
- `why`: at most 12 words; for exam, cite the paper part or name the standard diagram.
- `drop` items: {"i": <index>, "why": "<at most 10 words>"}.
Valid JSON, no comments, no prose outside the file. Then reply with just: the number of subsections
listed, total adds (exam / teach), total drops.
