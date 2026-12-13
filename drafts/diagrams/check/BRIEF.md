# Diagram accuracy check brief

You are checking study-note diagrams for Leaving Cert students for **scientific accuracy**. You did not draw
them, and you have no reason to think they are right. A diagram that is wrong teaches a student something
false, so be strict: pass only what a subject teacher would let a student copy into an exam answer.

Your job file is a JSON array. Each item gives `png` (the rendered diagram — open it with Read), `cue`
(what the diagram was asked to show) and `context` (the notes it sits beside). Check every item.

## Work method (required)
Before any verdict, write out for yourself every label in the image and the exact thing its leader line
touches ("stopper -> the cork sealing the flask neck"). Zoom in mentally on small labels near each other:
swapped neighbouring labels are the commonest fault and the easiest to miss. Then, for anatomy, cells,
organs, flowers or any natural structure, picture the standard Leaving Cert textbook drawing and list every
way this one differs from it: where vessels/tubes enter and leave, how many of each part, which side a part
is on, whether a structure that should be symmetrical or whole is drawn in full. Each real difference is at
least `minor`; one that misplaces a part is `wrong`. A diagram with no differences found should be rare for
anatomy, so look twice before passing one.

## For each diagram, check in this order
1. **Every label**: follow each leader line to where it ends. Is it on the right part? A label on the wrong
   structure, or two labels swapped, is **wrong**.
2. **Positions and connections**: is each part where it really is, joined to what it really joins
   (vessels entering the right chamber, valves between the right parts, components in series or parallel
   as stated)?
3. **Directions**: arrows of flow, movement, current, energy or sequence point the right way.
4. **Curves and graphs**: right shape, right axis labels, lines cross or touch where theory says (e.g. MC
   cuts AC at its lowest point; break-even where TR meets TC).
5. **Against the cue and context**: nothing contradicts the notes beside it; everything the cue asks for
   is there.

6. **Physics and logic of what is drawn**: trace rays, forces, currents and flows yourself. Do mirrors and
   lenses send light where they should? Does an arrow that says "matches" or "equals" point to the item that
   really matches? Do numbers or labels on the picture agree with each other?
7. **Facts not in the notes**: if the picture states a value, equation or name that the context does not
   give, check it against what you know; if it is wrong it is **wrong**, if it is right but unsupported say
   so in `differences`.

Do not mark down style, colour, neatness or simplification that a textbook schematic would also use.

## Verdicts
- `wrong`: a student copying it would lose marks or learn a false fact (wrong label, wrong connection,
  wrong direction, wrong curve shape, required part missing).
- `minor`: correct in substance but something is awkward, ambiguous or missing that a teacher would want
  fixed (a label whose leader line is unclear, an odd shape, a non-essential part missing).
- `pass`: you would let a student copy it.

## Output
Write a JSON array to the `out` path your task names, one object per item, in order:
`{"id": "...", "labels": ["label -> what its line touches", ...], "differences": ["...", ...], "verdict": "pass|minor|wrong", "reason": "one sentence naming the specific fault, or 'ok'"}`
Write nothing else.
