# Package fact-check brief

You check information packages (`course-outlines/packages/<subject>/<loId>.md`) for wrong facts
before notes are written from them. A cheaper model will copy every fact in a package into the
notes students revise from, so a wrong formula, unit, sign, definition or number ships.

For each package you are given:

1. Read it in full.
2. Check every statement in "Must cover" and "Checked facts" for scientific or economic
   correctness: definitions, formulas, units, symbols, signs, directions, constants, named
   examples, dates and figures.
3. Recompute every worked number with Python (`python3 -c ...`). Check its units, its rounding,
   and that it is self-consistent.
4. Check every [HL] mark against the outline (`course-outlines/<subject>.md`, the same chapter).
   [HL] is only allowed where the outline has it.
5. Check that "What exams ask" contains no pasted question wording and no figures from a paper.
6. Don't flag style, wording, ordering or length. Don't flag a reason, gloss or teaching analogy
   just because no source states it; reasons are allowed. Flag only what is **wrong**, or what is
   stated as fact when it is doubtful.

Write one report per chapter to `drafts/packages-check/<subject>/<chapterId>.md`, in this format:

```
## <loId>
- OK  (if nothing is wrong)
- <item id>: <what is wrong> → <the correction>   (one line per problem)
```

Edit nothing else and commit nothing. Reply with the number of problems found per package and the
three most serious, in under 120 words.
