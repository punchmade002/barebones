You are closing recall gaps in a Leaving Certificate Accounting study app: every point the notes teach must be tested by a flashcard, key term or question. A checker listed the must-cover items no card or question tests.

For each chapter you are given:
- the gap report: /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/recall-check/accounting/<chapter>.md (lines `- [<subsection>:<id>] <item, shortened> | why: ...`);
- the packages: /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/course-outlines/packages/accounting/<subsection>.md (section 1 "Must cover" holds the full item under its id; section 2 holds the checked facts and examples);
- the notes files: /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/content/accounting/<subsection>.json;
- the extra written questions: /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/testq-out/<chapter>.json (keyed by subsection; read only).
The checker saw every model answer cut to its first 400 characters, so some listed items are in fact tested further down a full model answer. Check the full answers in both files.

For every listed item, first read the full item in the package and the subsection's existing keyTerms, factCards and questions. If an existing card or question already tests it after all, skip it (say so in your reply). Otherwise add ONE flashcard to that subsection's `factCards` list, appended at the end:
{"term": "<the front: a specific cue that names exactly what to recall, up to about 12 words>", "definition": "<the back: the item's fact, from the package only, up to about 40 words>"}
- The front must cue only this fact, so a student knows what answer is wanted (e.g. "Effect on profit of using the cash basis instead of accruals", not "Accruals").
- Facts and figures only from the package (never invent; keep the package's wording of rules and formulas). An item the package marks "(assumed)" may be carded only if section 2 supports it; otherwise skip it and say so.
- No duplicate of an existing front. Plain text, no markdown, no "$".
- Change nothing else in the file: not the notes, not the order, not other cards.

Edit each JSON file with the Edit tool (append to the `factCards` list), then check every file you touched still parses (`python3 -c "import json,sys; json.load(open(sys.argv[1]))" <file>`).
Reply with just, per chapter: cards added, items skipped (with the id and a 6-word reason). Never commit; edit no other file.
