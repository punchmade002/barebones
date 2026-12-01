# Economics scan + scheme brief (one agent per paper section)

D = `/Users/gabrielwhelan/barebones/pipeline/_data/rebuild/economics`. Read only the files named
here; edit nothing except your output file.

For each question key you are given (e.g. `2025-higher-q12`):

## 1. Scan (read the crop)
Inputs: `D/crops-png/<key>-1.png` (and `-2.png`, `-3.png`, ... if they exist) and `D/text/<key>.txt`
(the PDF text layer: use it to fix spelling and numbers, and for long passages).
- `cropOk`: true if the crop shows the whole question and nothing from another question;
  otherwise describe the problem in `cropIssues`.
- `attemptRule`: the question's own instruction, e.g. "Answer either (b) or (c)", or "".
- `parts`: split at the finest separately answerable level. Use the labels **exactly as printed**
  ("(a)", "(b)(ii)", "(c)(iii)"); never invent a split. `text` = a faithful transcription including
  any stem or data the part depends on; describe a chart, table or diagram briefly in [brackets]
  with its numbers. Answer-box captions such as "Comment on trend:" belong in the part's text.
- `type` (one or more of `short-answer`, `long-answer`, `calculation`, `diagram`): `long-answer`
  for parts worth 10 marks or more that ask to discuss, explain several points or evaluate;
  `calculation` where a number must be worked out; `diagram` where a diagram must be drawn.
- `diagramRelation`: `refers-to-figure`, `label-the-figure`, `draw-a-diagram` or `none`.
- `chapterId` (`econN`) and `loIds` (`econN-sM`): pick from `D/notes/INDEX.md` (read it once).
- `offSpec` + `offSpecReason`: papers from 2021 on are set on the current specification, so
  their parts are on-spec. For 2015–2020 papers (old course), `offSpec` = true only if the part's
  topic has no home in `D/notes/INDEX.md`. Usually off-spec: indifference curves and utility
  theory; theories of rent, interest and profit in detail; cross-price elasticity and price
  elasticity of supply; population theory; the history of economic thought or a named economist's
  ideas as the topic itself. Give a one-line reason either way.

## 2. Scheme (read the marking scheme)
Input: `D/scheme/<year>-<level>/scheme.txt` (pages split by "===== PAGE n ====="). Grep for the
question (e.g. "Question 12", "QUESTION 12", "Q12"), read only those pages. In 2015–2020 papers
Section B restarts at Question 1, so keys q101–q108 are Section B Questions 1–8 (q1–q9 are
Section A): find the Section B part of the scheme first. Open
`D/scheme/<year>-<level>/pNN.png` if the text is empty or scrambled.
Use exactly the scan's part labels. For each part: `marks`, `schemePoints` (every creditable
point or alternative, short, in plain words; keep figures and diagram requirements) and
`fullMarksRule` (e.g. "3 points × 5 marks (2+3)"). If marks are given only for a group of parts,
split them as the scheme implies and say so in `note`. `questionMarks` = the question total;
`schemePages` = the page numbers you used.

## Output
Write ONE JSON file (the path you are given), shaped:
```json
{"scan:2025-higher-q12": {"cropOk": true, "cropIssues": "", "attemptRule": "", "parts": [
   {"label": "(a)(i)", "text": "...", "type": ["short-answer"], "diagramRelation": "refers-to-figure",
    "chapterId": "econ16", "loIds": ["econ16-s2"], "offSpec": false, "offSpecReason": "..."}]},
 "scheme:2025-higher-q12": {"schemePages": [20, 21], "questionMarks": 75, "note": "", "parts": [
   {"label": "(a)(i)", "marks": 10, "schemePoints": ["..."], "fullMarksRule": "..."}]}}
```
Validate it with `python3 -c "import json;json.load(open('<path>'))"`. Reply in under 80 words:
questions done, part count, off-spec part count, any crop problems.
