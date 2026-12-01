# Physics scan + scheme brief (one agent per paper section)

D = `/Users/gabrielwhelan/barebones/pipeline/_data/rebuild/physics`. Read only the files named
here; edit nothing except your output file.

For each question key you are given (e.g. `2025-higher-q7`):

## 1. Scan (read the crop)
Inputs: `D/crops-png/<key>-1.png` (and `-2.png`, `-3.png` if they exist) and `D/text/<key>.txt`
(the PDF text layer: use it only to fix spelling and numbers).
- `cropOk`: true if the crop shows the whole question and nothing from another question;
  otherwise describe the problem in `cropIssues`.
- `attemptRule`: the question's own instruction, e.g. "Answer any eight of the following parts",
  "Answer either part (a) or part (b)", "Answer any two of (a), (b), (c), (d)", or "".
- `parts`: split at the finest separately answerable level. Use the labels **exactly as printed**
  ("(a)", "(b)(ii)", "(iv)"); never invent a split. `text` = a faithful transcription including
  any stem the part depends on; describe a figure, table or graph briefly in [brackets] with its
  numbers.
- `type` (one or more of `short-answer`, `long-answer`, `calculation`, `diagram`, `experiment`).
  Section A questions are mandatory experiments: tag their parts `experiment` (plus
  `calculation` or `diagram` where true).
- `diagramRelation`: `refers-to-figure`, `label-the-figure`, `draw-a-diagram` or `none`.
- `chapterId` (`phyN`) and `loIds` (`phyN-sM`): pick from `D/notes/INDEX.md` (read it once).
- `offSpec` + `offSpecReason`: these papers were set on the previous syllabus. `offSpec` = true
  only if the part's topic is **not** on the 2025 specification. Not on it:
  moments, levers, couples and equilibrium; simple harmonic motion (the pendulum survives only as
  a way to measure g); Boyle's law; sound intensity, decibels and the ear; stationary waves in
  pipes, the resonance tube and the speed of sound in air; overtones and quality of a note;
  curved mirrors and the mirror formula; the power of a lens and lenses in contact; colour
  addition; the spectrometer; the gold-leaf electroscope; capacitors; conduction in solutions,
  gases and a vacuum; the Wheatstone and metre bridge; the potentiometer; ring and radial circuits,
  bonding and plug wiring; forces between currents and the definition of the ampere;
  self-induction and inductors; the relay, loudspeaker, moving-coil galvanometer (and converting
  it to a meter), induction coil, induction motor, rectifiers and smoothing, the photodiode,
  the transistor as an amplifier or inverter, and logic gates.
  Everything else is on-spec (including particle physics, the standard model, annihilation,
  mass defect, the DC motor, a.c. generators, transformers, the LED and the transistor as a
  switch). Give a one-line reason either way.

## 2. Scheme (read the marking scheme)
Input: `D/scheme/<year>-<level>/scheme.txt` (pages split by "===== PAGE n ====="). Grep for the
question (e.g. "Question 7", "QUESTION 7", "7."), read only those pages; open
`D/scheme/<year>-<level>/pNN.png` if the text is empty or scrambled.
Use exactly the scan's part labels. For each part: `marks`, `schemePoints` (every creditable
point or alternative, short) and `fullMarksRule` (e.g. "any 2 × 3 marks"). If marks are given
only for a group of parts, split them as the scheme implies and say so in `note`.
`questionMarks` = the question total; `schemePages` = the page numbers you used.

## Output
Write ONE JSON file (the path you are given), shaped:
```json
{"scan:2025-higher-q7": {"cropOk": true, "cropIssues": "", "attemptRule": "", "parts": [
   {"label": "(i)", "text": "...", "type": ["short-answer"], "diagramRelation": "none",
    "chapterId": "phy12", "loIds": ["phy12-s1"], "offSpec": false, "offSpecReason": "..."}]},
 "scheme:2025-higher-q7": {"schemePages": [7], "questionMarks": 56, "note": "", "parts": [
   {"label": "(i)", "marks": 6, "schemePoints": ["..."], "fullMarksRule": "..."}]}}
```
Validate it with `python3 -c "import json;json.load(open('<path>'))"`. Reply in under 80 words:
questions done, part count, off-spec part count, any crop problems.
