# Technique notes: brief for writers

The Poetry section of the English app (english.js) has a technique map: every poetic technique in a poem is
highlighted, and a student taps it to read what it does in this poem. Students are Leaving Cert (17–18), Higher
and Ordinary Level. Your job: write the notes for the poems you're given.

Model file: `drafts/techniques/yeats/the-wild-swans-at-coole.json`. Read it first and match its standard.

## Source file

`drafts/techniques/<poet-id>/<poem-slug>.json` (slug: title in lower case, non-letters → hyphens, e.g.
`the-sunne-rising.json`):

```json
{
  "poet": "donne",
  "poem": "The Sunne Rising",                       // exactly as in english-poems.js
  "whole": [{ "technique": "Form and rhyme", "note": "..." }],
  "notes": [{ "technique": "Apostrophe", "group": "figurative", "at": [[1, "Busie old foole"]], "note": "..." }]
}
```

`at` anchors: `[line, "phrase"]`. Line = non-blank lines counted from 1. The phrase is the exact words of that
line (case and punctuation ignored, and dashes aren't words, so leave them out), the shortest span that shows the
technique. One line per anchor: a technique
spanning lines gets one anchor per line. A device repeated through the poem can be one note with several anchors.

Print a poem with its line numbers:

```bash
node -e 'global.window={};require("./english-poems.js");let n=0;window.ENGLISH_POEMS["donne"]["The Flea"].text.split("\n").forEach(l=>console.log(l.trim()?String(++n).padStart(2):"  ",l))'
```

## What to write

- **Coverage.** Mark every technique a good teacher would annotate for the exam. Roughly one note for every 1.5–2
  lines: 10–14 for a sonnet, 18–25 for a 30-line poem, 35–40 for an 80-line one. Don't pad with trivial ones.
- **group** is one of:
  - `imagery`: imagery, symbolism, setting, colour
  - `sound`: alliteration, assonance, sibilance, onomatopoeia, rhyme or rhythm at a particular spot
  - `figurative`: metaphor, simile, personification, conceit, hyperbole, paradox, pun, apostrophe, oxymoron, allusion
  - `structure`: repetition, refrain, enjambment, caesura, contrast, juxtaposition, rhetorical question, volta or
    turning point, direct address, tone shift, irony, closing couplet
- **note**: 1–3 short sentences in plain English. Say what these words do in this poem and how that links to
  its feeling or theme. Never define the technique in general ("Alliteration is the repetition of..."), and never
  use empty praise ("effective", "vivid", "powerful") without saying why.
- **whole**: 2–4 notes on the poem as a whole: form, rhyme and metre; structure or volta; tone.
- **Accuracy over everything.** Only facts you're sure of. No invented biography, dates or sources. If you aren't
  sure a label is right (assonance vs alliteration, metaphor vs personification), pick the one you can defend or
  leave the note out. Name the technique correctly: alliteration is repeated starting consonant sounds; assonance
  is repeated vowel sounds; sibilance is repeated s sounds.
- Refer to a single word in quotes if you need to, but don't quote phrases: the highlight already shows them.
- Plain words. Write for a tired 17-year-old, not an examiner.

## Check

```bash
node scripts/english_techniques.cjs --check drafts/techniques/<poet>/<slug>.json
```

Fix until it prints OK. Run it only with `--check`: without it, the script rewrites a shared file.

## Poems in copyright (only when your task says so)

Their text must never be written inside `~/barebones`. Work in the scratch folder your task names:

0. If the poem has no line fingerprints yet (`node -e 'global.window={};require("./english-lines.js");console.log(!!window.ENGLISH_LINES["<poet>"]?.["<poem>"]?.lines)'` prints false), make them first:
   - Find two copies of the poem on **different sites** (search, e.g. `https://html.duckduckgo.com/html/?q=<poet>+<poem>+poem`).
     Prefer the poet's estate or publisher, Poetry Foundation, Poets.org, Poetry Archive, Irish Times; then poem sites
     (allpoetry, poemhunter, etc.) and school notes. Skip analysis pages that only quote parts.
   - Write `{ "poet", "poem", "copies": [{ "url", "lines": ["every line, in order", ...] }, { ... }] }` in your
     scratch folder: every non-blank line of the whole poem, copied exactly, no title, author or credits. Add a third
     copy if two disagree.
   - Run `node scripts/english_techniques.cjs --fingerprint <file>`. It accepts the poem only when two copies from
     different sites have the same words on every line, records the fingerprints and deletes the file. If it reports
     differing lines, re-copy those from both pages; if the copies really differ (an edition difference), find a
     third copy and include all three. Never guess or fix a line from memory.
   - Only when your task says a poem has a single copy online: give one copy and `"single": true`. Read the
     dictionary list (below) with extra care, since nothing else checks the copy.
   - It then lists words not in the dictionary. Names and dialect are fine; a real typo means both copies share
     it: find a copy without it and report it (the fingerprint must be fixed).
1. Read the poem from the copy you fingerprinted (or the licensed page your task gives).
2. Write a working file there: `{ "poet", "poem", "lines": { "1": "line text", ... }, "whole": [...], "notes": [...] }`,
   with every line you anchor to, exactly as the licensed copy has it, and phrases in `at` as above.
3. Run `node scripts/english_techniques.cjs --resolve <working file>`. It checks each line against the official
   fingerprint, refuses any note that quotes 4+ words of the poem in a row, writes a positions-only source into
   `drafts/techniques/` and deletes the working file. Fix and rerun until it succeeds.
4. When you've finished, delete everything you wrote in the scratch folder (notes, helper scripts, any copy of the
   text). The only thing left behind should be the positions-only sources in `drafts/techniques/`.
5. Never paste the poem's text into your final report.
