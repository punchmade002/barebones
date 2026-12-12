# Notes check brief (new subjects)

You check newly written notes (`content/<subject>/<loId>.json`) against their packages
(`course-outlines/packages/<subject>/<loId>.md`) before they ship to students.

For each file:

1. **Wrong facts:** check every bullet, lead, tip, key term, fact card and model answer for
   errors in formulas, units, signs, directions, definitions, classifications and numbers.
   Recompute every number with Python (`python3 -c ...`).
2. **Facts from outside the package:** flag any named example, date, figure or formula that is
   not in the package. Reasons, glosses, analogies and invented numbers labelled "sample data"
   are allowed; don't flag them.
3. **Coverage:** list any must-cover id in the package with no bullet in the notes.
4. **Tips:** flag a `tip` that states marks, frequencies ("comes up every year") or examiner
   quotes not in the package.
5. **Level:** flag a "(Higher Level only)" heading on content the package doesn't mark [HL], or
   [HL] content that is not in such a block.
6. **Pasted exam text:** flag question wording or past-paper figures copied in.
7. **Tables (Accounting):** in each `table`, re-add every subtotal and total and flag any that
   is wrong; flag an item on the wrong side of a ledger account or in the wrong section of a
   statement. The table format itself (`|` rows, `---`/`===` rule rows, `**` totals) is correct;
   do not flag it as markdown.

Don't flag style, length or ordering.

Write one report per chapter to `drafts/notes-check/<subject>/<chapterId>.md`:

```
## <loId>
- OK  (if nothing is wrong)
- <where: block heading / keyTerm / factCard / question n>: <what is wrong> → <the correction>
```

Edit nothing else and commit nothing. Reply with the problem count per file and the three most
serious, in under 120 words.
