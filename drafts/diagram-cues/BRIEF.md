# Diagram cue brief

You write "Diagram:" cues for the study notes of an Irish Leaving Certificate study app. A cue is a
one-bullet instruction that tells the student (and later an illustrator) what to draw and label.
Read only this brief and your input file. Write one output file.

## Input
- `styleExamples`: existing cues from the same subject. Match their style.
- `subsections[]`, each with:
  - `newDiagrams[]`: the diagrams to write cues for (`what`, plus an audit note citing the paper).
  - `examDrawParts`: real past-paper parts asking for the drawing, with the model answer. Take the labels
    from these model answers and from the notes; they show what the marking scheme rewards.
  - `blocks[]`: the subsection's note blocks by index, heading `h`; the best-matching blocks also show
    their lead `b` and the start of their `points`.

## Each cue
- Starts with `Diagram: `, says what to draw in a few words, then `Labels: ` and the labels as a list.
- For a graph: each axis with its quantity and unit, each line or curve and its label, and the key
  point(s) (e.g. break-even point, optimum). For apparatus: every piece named, and what to measure.
- Under 50 words. List labels; do not describe the layout in prose.
- Only facts the notes or the model answers support. Never invent a value or a label.
- Plain Unicode (H₂O, CO₂, °C, €). Never `$` or LaTeX. No paper years or question numbers in the cue.
- `block`: the index of the block whose heading the diagram belongs with. The cue is appended as that
  block's last point.
- If `newDiagrams` asks for a chart drawn from data the exam gives (a bar chart of sales, employment
  and so on), write a cue for drawing that kind of chart correctly: title, axes and units, scale, bars
  or points, key.

## Output
Write ONE file with the Write tool, at the output path you were given: a JSON array with exactly one
object per `newDiagrams` item, in input order:

[{"id":"ch10-s2","block":3,"cue":"Diagram: a break-even chart. Labels: Output (units) on the horizontal axis, Costs and revenue (€) on the vertical axis, fixed cost line, total cost line, total revenue line, break-even point, profit area, loss area, margin of safety."}]

If a new diagram is already fully covered by a cue in the shown points, use
{"id": "...", "skip": "<at most 10 words why>"} instead. Valid JSON only. Then reply with just:
cues written, skips.
