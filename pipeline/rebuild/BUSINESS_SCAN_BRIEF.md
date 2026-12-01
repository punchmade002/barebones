# Business scan + scheme brief (one agent per paper section)

D = `/Users/gabrielwhelan/barebones/pipeline/_data/rebuild/business`. Read only the files named
here; edit nothing except your output file.

**Question keys.** Business numbering restarts in each section, so keys are offset:
`<year>-<level>-q1` … `q15` = Section 1 short question 1–15; `<year>-higher-q201` = Section 2,
the Applied Business Question (ABQ); `<year>-higher-q30N` = Section 3 Question N;
`<year>-ordinary-q20N` = Section 2 Question N. The number printed on the paper is the key's
number modulo 100.

For each question key you are given:

## 1. Scan (read the crop)
Inputs: `D/crops-png/<key>-1.png` (and `-2.png` if it exists) and `D/text/<key>.txt` (the PDF
text layer: use it to fix spelling, numbers and long passages).
- `cropOk`: true if the crop shows the whole question and nothing from another question;
  otherwise describe the problem in `cropIssues`.
- `attemptRule`: the question's own instruction, e.g. "Answer (A) and either (B) or (C)", or "".
  Section-level rules ("Answer eight questions") are not the question's.
- `context`: shared material that two or more parts depend on (the case study after "Read the
  information supplied…", a table of figures, a list of terms), transcribed faithfully from the
  text layer; tables as plain rows. "" if there is none. Do not repeat it in the parts.
- `parts`: split at the finest separately answerable level. Use the labels **exactly as
  printed**, joined: "(A)", "(B)(ii)", "(a)", "(i)". A question with no printed labels is one
  part with label "". Never invent a split: only bracketed letters or numerals printed on the
  paper are labels. Terms to expand ("VAT", "ECB"), list items, "Benefit 1/2" or "(i)/(ii)" printed
  only on answer lines are NOT parts; such a question is one part, label "". `text` = the part's task, plus any stem or data only
  that part uses; describe a chart or diagram briefly in [brackets] with its numbers. A
  match-the-columns or tick-the-box question is one part whose text holds the whole table.
- `type` (one or more of `short-answer`, `long-answer`, `calculation`, `diagram`): `long-answer`
  for parts worth 15 marks or more that ask to discuss, explain several points or evaluate;
  `calculation` where a figure must be worked out; `diagram` where a chart or diagram must be
  drawn (break-even chart, organisation chart, product life cycle).
- `diagramRelation`: `refers-to-figure`, `label-the-figure`, `draw-a-diagram` or `none`.
- `chapterId` (`chN`) and `loIds` (`chN-sM`): pick from `D/notes/INDEX.md` (read it once).
  Never use ch0 (the investigative study).
- `offSpec` + `offSpecReason`: every paper here is on the old (1997) syllabus and the notes
  follow the 2025 specification. `offSpec` = true only if the part's topic has no home in
  `D/notes/INDEX.md`. Give a one-line reason either way.

## 2. Scheme (read the marking scheme)
Input: `D/scheme/<year>-<level>/scheme.txt` (pages split by "===== PAGE n ====="). Find the
question: Section 1 appears as "Q1", "Question 1" or "1." near the start; Section 2/3 questions as
"Q4", "Question 4" or "QUESTION 4" (HL Section 3 uses the printed number, 1–8); the ABQ as
"ABQ", "Applied Business Question" or "Section 2". Many schemes give a short summary table of marks first
("3,2,2,2,1", "4m+3m+3m") and the **detailed answers** later (often headed "Support Notes" /
"Possible Responses", or the full question reprinted with sample answers). You must use the
detailed answers: grep `scheme.txt` for a distinctive word from each part's task (e.g. "Gearing",
"Consideration", "Mass production") and read the page where it appears with answer text. Open
`D/scheme/<year>-<level>/pNN.png` if the text is empty or scrambled.
Use exactly the scan's part labels. For each part: `marks`, `schemePoints` (every creditable
point or alternative as **content**, i.e. what a good answer says, short, in plain words; keep
figures, workings and diagram requirements). Never write mark structure as a point ("Explanation:
4m" belongs in `fullMarksRule`). Only if the scheme truly has no content for a part, leave
`schemePoints` [] and say why in `note`. and
`fullMarksRule` (e.g. "2 points × 5 marks (2+3)"). If marks are given only for a group of parts,
split them as the scheme implies and say so in `note`. `questionMarks` = the question total;
`schemePages` = the page numbers you used.

## Output
Write ONE JSON file (the path you are given), shaped:
```json
{"scan:2025-higher-q305": {"cropOk": true, "cropIssues": "", "attemptRule": "", "context": "...",
   "parts": [{"label": "(A)", "text": "...", "type": ["long-answer"], "diagramRelation": "none",
    "chapterId": "ch9", "loIds": ["ch9-s2"], "offSpec": false, "offSpecReason": "..."}]},
 "scheme:2025-higher-q305": {"schemePages": [30, 31], "questionMarks": 60, "note": "", "parts": [
   {"label": "(A)", "marks": 20, "schemePoints": ["..."], "fullMarksRule": "..."}]}}
```
Validate it with `python3 -c "import json;json.load(open('<path>'))"`. Reply in under 80 words:
questions done, part count, off-spec part count, any crop or scheme problems.
