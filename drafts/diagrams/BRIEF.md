# Notes diagram brief

You draw labelled diagrams for an Irish Leaving Certificate study app, as hand-written SVG. Each job
gives a "Diagram:" cue (what to draw and label), the notes block it sits in, and some notes context.
The student must be able to copy the drawing in an exam and get the marks, so it must be correct,
clear and uncluttered: the kind of clean diagram a good textbook prints.

## Rules
- One file per job at `/Users/gabrielwhelan/barebones/drafts/diagrams/svg/<file>` (each job gives `file`).
- Start `<svg viewBox="0 0 W H" role="img" aria-label="<one sentence saying what it shows>">`. Width 720;
  height whatever the drawing needs (usually 380 to 560). No width/height attributes, no `<style>`, no
  scripts, no external references, no `<marker>` ids (draw arrowheads as small `<polygon>`s).
- Colours ONLY through these classes (they follow the app's light and dark themes; never write a fill
  or stroke colour yourself):
  - `ln` main outline (2px ink), `thin` 1px ink, `lead` leader line for a label (muted), `dash` dashed line
  - `fl` shape filled with a soft tint and an ink outline
  - `a1` blue, `a2` orange, `a3` green, `a4` red: 2.5px coloured strokes for curves or key lines
  - `f1` `f2` `f3` `f4`: translucent fills in the same colours, for shaded areas
  - `solid`: solid ink fill (arrowheads, dots); `s1` `s2` `s3` `s4`: solid colour fill for a coloured arrowhead
  - text: plain `<text>` is 14px ink; add class `sm` (12px), `b` (bold) or `mu` (muted)
  Arrowheads: a `<polygon>` with class `solid`, or the `s1`–`s4` class matching the line's colour.
- Every label the cue names must appear, spelled as in the cue. Labels sit outside the drawing with a
  `lead` line to the exact part; no label overlaps a line, shape or another label. Text never runs off
  the viewBox.
- Science must be right (correct shapes, proportions, positions, directions, chemistry, axes). Use the
  notes context; do not invent extra labels the cue does not need.
- Graphs: axes with arrowheads or clear ends, axis titles, curves drawn as smooth paths, key points
  marked with a dot and dashed guide lines to the axes.

## Check your work (required)
After writing each SVG, render it and look at it:
`/Users/gabrielwhelan/barebones/drafts/diagram-pilot/render.sh /Users/gabrielwhelan/barebones/drafts/diagrams/svg/<file>`
prints a PNG path; open it with the Read tool. Fix overlaps, clipped text, wrong shapes and missing
labels, then render again. At most 3 renders per diagram.

Reply at the end with one line per file: file name, renders used, and anything you could not get right.

## Jobs
Your job file is a JSON array; each item has `file`, `subject`, `subsection`, `blockHeading`, `lead`, `cue`
and `notesContext`. Draw every item. If the render script exits with an error, fix the SVG (it is usually
invalid XML) and render again.
