# Wording check brief (one year, one level)

Check the wording of 9 Leaving Certificate Accounting model answers against the official marking
schemes. Figures are already checked by a script; you check words and layout lines.

For each key your prompt names, read:
- the answer: /Users/gabrielwhelan/barebones/pipeline/_data/rebuild/accounting/fill/<key>.json
  (parts[].label, parts[].marks, parts[].model)
- the scheme text: /Users/gabrielwhelan/barebones/pipeline/_data/rebuild/accounting/jobs/<key>-scheme.txt
- the question text if you need it: /Users/gabrielwhelan/barebones/pipeline/_data/rebuild/accounting/jobs/<key>-paper.txt

For every part that has explanation, comment, advice or definition text (not tables or
workings), check:
1. Every heading or point the scheme awards marks for is covered (each heading the scheme lists,
   and each figure the scheme quotes under it).
2. Nothing contradicts the scheme.
3. Each point applies to this question's figures, not generic text.
4. The part answers what the question asks (right number of points, right audience).

For accounts and statements, check that every account, statement and every line the scheme
awards a mark to ([n] after it) is present by name, including subtotal lines. Untitled tables:
flag if the scheme gives a title. Also flag: the same figure twice on one row; "===" under a
figure that is not a final total; a total in a different column from the scheme's; a scheme line
moved into a working; a statement that stops before its final total; a label added only to make
columns add; lines in a different order from the scheme's. Do NOT flag small wording differences
in titles or labels that mean the same thing, "outflow" for a negative cash-flow figure the scheme
calls "inflow", part marks that follow the printed paper where the scheme differs, a journal
without a totals row, or which column a "Financed by" figure sits in when the statement adds up
and ends on its double-ruled total in the right-hand column (column positions read from scheme
text spacing are not reliable). Where the scheme text is garbled, say "unreadable" rather than guess.

Write the report to the path your prompt names: one line per problem: key, part, which check
(1-4 or "line"), what the answer says, what the scheme says (with its line), and the fix. Then
one line per key: "<key>: N problems". Say only what you saw.

Reply in under 80 words: total problems and which keys.
