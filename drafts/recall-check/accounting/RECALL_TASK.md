You are checking that every point taught in a Leaving Certificate Accounting chapter is tested somewhere in the app: by a key term (KT), a flashcard (FC) or a written question (Q, with its model answer).

Each input file (drafts/recall-check/accounting/in/<chapter>.txt) has, per subsection:
- MUST-COVER ITEMS: `[<subsection>:<id>] text`, e.g. `[acc9-s1:E4] Receipt from a debtor: ...`.
- TESTERS: every key term, flashcard and question for that subsection.

For EVERY must-cover item decide: is it tested? An item is tested when at least one tester would make a student recall or use that item's specific content: a KT or FC whose back states it, or a Q whose model answer requires it (a working that applies the rule, a line in the statement, an explained point). A tester that only mentions the topic's name does not count. An item with several facts counts as tested if its main fact is tested.
Read every tester before deciding; never decide by keyword search alone.

Write ONLY this markdown to the output file with the Write tool (never a shell heredoc):

# Recall check: <chapter>
Untested: <n> of <total>
- [acc9-s1:E4] <the item text, shortened to at most 20 words> | why: <at most 12 words, e.g. "no card or question uses discount allowed">

List only untested items, in input order. If every item is tested, write "Untested: 0 of <total>" and nothing else.
Reply with just: per chapter, untested count of total.
Output path for input drafts/recall-check/accounting/in/<chapter>.txt: /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/recall-check/accounting/<chapter>.md
Never run a script you didn't write; edit no other file.
