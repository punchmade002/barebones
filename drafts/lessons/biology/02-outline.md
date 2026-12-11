# Biology example lesson, stage 2: outline (osmosis)

Status: DRAFT for the user to agree. Outline level only; Bear's words and full question wording come in stage 3.
Made by three independent designs (misconception-first, worked-example-and-fade, exam-led), each judged by a
learning scientist and an LC Biology teacher, then merged (workflow wf_b45a703e-da6, 2026-12-10).

Hand-checked after the merge (2026-12-10): 2026 HL Q16(c) = 30 marks, on-spec, filed under bio16; 2022 HL Q5(c)
and 2024 HL Q5(b) are the true/false items described; all 14 point-MCQ ids and the 5 flashcard prompt terms exist;
the 2016 HL Q14(c)(i) scheme image shows 6 lines of 3 = **18 marks** (the bank stores (c)(i)2 as 3, a data error);
the bio25-s1 notes tip "plasmolysis happens only in plant cells" contradicts bio25-s2 (microbes are plasmolysed).

## Decisions (user, 2026-12-11)
1. **Timing: fewer, bigger rounds.** The ~10 marked rounds become 5, each one `ask_questions` call:
   - **R1 Opening check** (step 1, 3 boxes). Unchanged.
   - **R2 Compare + direction** (after steps 2-3 are taught): the "than" comparison and the reversed-direction
     3-part sentence, with the membrane folded into the sentence's third part. 2 boxes.
   - **R3 Cell with a wall** (after steps 4-5): 2026 Q16(c)(iv) partly finished, how to restore plasmolysed
     cells, a plant whose cells go flaccid. 3 boxes.
   - **R4 Cell without a wall + application + solo** (after steps 6 and 8): animal cell in water, in concentrated
     sugar, the preservation prompt, then the two solo boxes (the four-in-five gate). 5 boxes.
   - **R5 The 2021 paper** (24 marks), then marking and fixes.
   Cost of this: the teaching chunks between marked rounds are bigger than article 8's "a question after each
   small step". Bear can still ask quick questions in chat between rounds, but only the rounds are marked.
   About 5 Sonnet marking calls per lesson, plus one per fix.
2. **Application: food preservation**, mechanism only, coursework guard written into the step.
3. **Wording: the scheme's "more/less concentrated than the cell"** is what students write; hypotonic,
   hypertonic and isotonic are named once as translations and not tested.
4. **Weak diffusion: fix, then decide.** Fix on the spot; if the check passes, carry on and end on 2016
   (18 marks); if it fails, the session becomes a diffusion lesson and osmosis moves to next time.
5. **Extra papers:** 2026 HL Q16(c) is the guided practice (cell pictures); 2023 HL Q16(a) stays out of
   lessons until the coursework is handed in (26 Feb 2027).

The step-by-step outline below predates these decisions: where it differs, the decisions win.

## Approach
This builds on the "worked" design, because it had the strongest article scores. The lesson works back from the 2021 HL Q17(d) scheme, which pays for eight 3-mark lines: turgid; turgor pressure or cell wall; "B has more solute than A"; osmosis named; high to low *water* concentration; across the selectively permeable membrane, or from inside the cell to outside; place in water; kills microbes or longer shelf life. Bear teaches the chain compare → direction → consequence one link at a time and warns about each link's traps before its check (art. 18). Help fades from worked example to partly finished to solo (art. 9). Each guided step rehearses a line of the ending (art. 13), and the guided items use the 2026 HL Q16(c) crop for picture practice. Every wrong answer anywhere, including on the paper, gets the settled fix.

## 35-minute outline
Every check below is an `ask_questions` round marked on Sonnet. **Fix rule**, applied to every wrong answer:
- Say what was wrong and why.
- Re-teach in 2-3 lines aimed at that mistake.
- Ask ONE check question worded differently.
- If that check also fails, use `guide_review` (see Needs: it cannot run outside a guided study yet).

A slip in exam wording (art. 16) follows the same rule: the re-teach is the scheme wording, and a check question still follows.

**1. Opening check** | 3 min
- **Purpose:** check prerequisites and prior knowledge before any teaching (arts 15, 21, 25).
- **Method:** three boxes, one idea each, not scored (diagnostic only, so they don't count toward art. 12's four in five):
  - Q1, solute and water: more solute means lower water concentration (based on `bio25-s1.0.6`).
  - Q2, plant vs animal: which of the two has a cell wall (based on `bio7-s3.9.1` / `bio7-s3.0.2`). The vacuole is taught in step 4.
  - Q3, a probe on a cell case in words: the cell contents are more dilute than the solution outside. Which way does water move, and why? (arts 10, 21)
  - Then `show_checklist` with the moves as ticks (arts 25, 34). Bear names the ending only as "a real 24-mark exam question, marked against the scheme". He does not name the paper, because the student can open the crops.
- **Where the four prerequisites are checked:**
  - Solute vs water concentration: Q1.
  - Plant vs animal cell: Q2.
  - Diffusion: Q3's reasoning, plus a follow-up box if Q3 gets the direction wrong.
  - Selectively permeable membrane: the first question in step 3.
- **Branches:**
  - Q1 wrong: fixed first, before anything else (art. 15).
  - Q2 wrong: fix rule.
  - Q3 wrong on direction: one diffusion box (based on `bio25-s1.1.0`) to find the root cause. **[DECISION 3]** covers what happens if diffusion is the gap.
  - Q3 right but says "high to low concentration" without "water": an exam-wording flag, dealt with in step 3.
  - **Fast track**, if all three are right with a water-concentration reason: steps 2-3 drop the explanations and keep the trap warnings and the checks. The checks in steps 2, 3 and 5 then act as art. 21's three quick questions. A miss in any of them restarts normal teaching from that step. Bear skips teaching, never a check.

**2. Link 1: compare** | 2 min
- **Purpose:**
  - More solute means lower water concentration.
  - The comparison is written with "than" (the 2021 (d)(iii) scheme pays "more solute / more concentrated (than A)").
  - When the two sides are equal, water still crosses both ways; there is just no net movement.
  - **[DECISION 2]** decides whether hypotonic, hypertonic and isotonic are taught or only named once.
- **Method:**
  - Trap first (art. 18): say what it is "compared with" (bio25-s1 notes[3] tip).
  - One small step, then a question (art. 8).
  - Confront "no water crosses when equal" if it comes up (`bio25-s1.3.0` distractors 1 and 3).
- **Check:** one box. Two solutions, X and Y, are a single pair with no numbers and no series. Which has the higher water concentration? Write it as a "than" comparison.
- **Branches:** fix rule. If "than" is missing, the student is told the 3 marks it would lose, given the wording, and asked one new check.

**3. Link 2: direction (the 9-mark sentence)** | 3 min
- **Purpose:** the three scheme chunks: name it osmosis; water moves from high to low water concentration; across a selectively permeable membrane, or from inside the cell to outside.
- **Method:**
  - Micro-question first on what the membrane lets through: water yes, solute no (based on `bio7-s3.0.3`). This is the fourth prerequisite.
  - Traps warned before the check (art. 18):
    - Unqualified "high to low concentration" (bio25-s1 notes[2] tip).
    - "Active, needs ATP" (`bio25-s1.2.1` distractor 1).
    - "The solute moves" (`bio25-s1.2.1` distractors 2 and 3).
    - "Fully permeable" (`bio25-s1.2.0` distractors 2 and 3).
  - Bear thinks the sentence through aloud on a **cell** case, not a U-tube: water leaves a cell whose contents are more dilute than the outside (art. 9).
- **Check:** one box with the direction reversed (water entering a cell). The student writes the full sentence, which tests transfer rather than copying.
- **Branches:**
  - Direction backwards is a misconception (`bio25-s1.2.0` distractors 1 and 3): confront it (art. 16), then the fix rule.
  - A missing chunk is exam technique: name the lost 3 marks, give the wording, ask one new check.

**4. Walled cell in water: turgid** | 2 min
- **Purpose:**
  - Water enters the vacuole and the contents press on the wall (turgor pressure). The wall resists, so the cell doesn't burst.
  - It stays turgid by "taking in as much water as it loses, by osmosis", which is two 3-mark lines in 2016 (c)(i)2.
  - "Vacuole" is never marked wrong, because the 2026 (c)(iv) scheme accepts it.
- **Method:**
  - Traps first:
    - Plant cells don't burst (bio25-s1 notes[3] and bio25-s2 notes[3] tips).
    - The water goes into the vacuole, not the chloroplasts (`bio25-s1.3.3` distractors 1 and 3), and the pressure is turgor pressure, not root pressure (`bio25-s1.3.3` distractors 2 and 3).
    - A turgid cell has *gained* water (the SEC's false statement in 2024 HL Q5(b)).
  - The student opens the 2026 HL Q16 crop on the subject page, and Bear points to the turgid cell. **[DECISION 4]**
  - The scheme crop `ms-3` stays hidden, because it prints the answers (art. 31).
- **Check (partly finished, the first fade):** 2026 Q16(c)(iv). Bear gives "Named structure: cell wall" and the student writes how it keeps the cell's shape. Help goes nudge, then hint, then one step, never the answer.
- **Branches:** fix rule.

**5. Walled cell in a concentrated solution** | 2.5 min
- **Purpose:**
  - Water leaves, the cell becomes flaccid, and a plant with many flaccid cells wilts. Wilting is not plasmolysis alone (bio25-s2 notes[3] tip).
  - Plasmolysed: the membrane pulls away from the wall, and the gap fills with outside solution because the wall is fully permeable.
  - It is reversed by placing the cells in water.
- **Method:**
  - Bear models 2026 Q16(c)(i) from picture A ("lost water by osmosis / membrane moved away from the cell wall") as a worked example (arts 9, 35).
  - Trap first: plasmolysis happens only in cells with walls.
- **Check:** two boxes:
  - (a) How would you restore plasmolysed cells, and why does that work? (rehearses 2021 (d)(v))
  - (b) What happens to a plant whose cells go flaccid? (rehearses 2016 (c)(i)3)
- **Branches:** fix rule.

**6. Cell without a wall** | 1.5 min
- **Purpose:**
  - In water it swells and may burst *because it has no cell wall*. Only 2016 (c)(i)4 pays the "why".
  - In a concentrated solution it shrinks.
  - Haemolysis and crenation are named at most, never taught.
- **Method:**
  - Traps first: "explain" needs the reason (exam-info `sections/0/questionTypes/4/traps/0`). The animal cell shrinks rather than bursts in concentrated sugar (the SEC's false statement in 2022 HL Q5(c)).
  - Confront "no vacuole to store the water" (`bio25-s1.3.1` distractors 2 and 3).
- **Check:** two short boxes: an animal cell in pure water (what happens and why); an animal cell in concentrated sugar (what happens).
- **Branches:** fix rule.

**7. Solo, mixed** | 2 min
- **Purpose:** independent practice for the ending's hardest lines (art. 13).
- **Method:** no hints, and never the answer (art. 31). Two boxes:
  - (a) Backwards: cells in solution X look plasmolysed and cells in Y look turgid. How does X differ from Y? Answer with "than". (rehearses 2021 (d)(iii))
  - (b) Name the process for the X cells and describe it. (rehearses the 9 marks of (d)(iv))
  - Bear uses X and Y, not A and B, so the student isn't primed with the wrong letters.
- **Check:** each box marked. The art. 12 gate counts all scored checks from steps 2-7 (about 10 boxes).
- **Branches:**
  - About 4 in 5 or better: the 2021 ending.
  - Below that: re-teach the weakest link with the fix rule, and switch to the 2016 ending.

**8. One application: food preservation** | 1.5 min | **[DECISION 1]**
- **Purpose:** what the 2021 (d)(vi) scheme pays for: lots of salt or sugar draws water out of microbes by osmosis, so they can't grow or they die, and the food keeps longer.
- **Method:**
  - Microbes have walls, so they are plasmolysed, not burst (bio25-s2 notes[0] point 4). Confront `bio7-s3.0.2` distractors 2 and 3 (animal cells have walls / bacteria don't).
  - Traps first: salt doesn't "poison" microbes or "remove oxygen"; drying is not osmosis (bio25-s2 notes[0] tip); vinegar works mainly through acidity (bio25-s2 notes[1] tip).
  - Mechanism only. No strengths, no comparisons, no method, no measurement, and nothing from bio25-s2 notes[2].
- **Check:** the written prompt from flashcard bio25 "Osmotic preservation".
- **Branches:** fix rule, and the coursework branch.

**9. Before the paper** | 0.5 min
- **Purpose:** warn about this question's traps (art. 18).
- **Method:** tick through the checklist:
  - the three osmosis chunks;
  - "than" in comparisons;
  - one word when asked to "name" (exam-info `sections/0/questionTypes/0/traps/1`);
  - a reason for every "explain";
  - **the letters trap:** in the practice paper A was the plasmolysed cell. Before writing, read which picture shows which.
- **Check:** none.
- **Branches:** none.

**10. Ending** | 12 min
- **Purpose:** a real exam question at 0.5 min per mark.
- **Method:**
  - `biology-pp-2021-higher-q17` (d)(i)-(vi), 24 marks, pinned to those parts and typed onto the paper.
  - Notes and Bear's help are off, and the scheme toggles are hidden (see Needs).
- **Check:** Mark it.
- **Branches:** "just tell me" gets the hint ladder only, never the answer.
- **Where each part was rehearsed:**

| Part | Steps |
|---|---|
| (d)(i) | 4 |
| (d)(ii) | 4 |
| (d)(iii) | 2 and 7a |
| (d)(iv) | 3 and 7b |
| (d)(v) | 5a |
| (d)(vi) | 8 |

**11. Marking and fixes** | 3.5 min
- **Purpose:** treat mistakes as information (arts 14, 17).
- **Method:**
  - Sonnet marks part by part, out of 24, and each lost line is mapped to its step.
  - **Every** lost line gets the fix rule. Misses that share one root cause get one combined fix and one check (art. 19).
  - The 3.5 minutes cover up to two separate fixes; a third comes out of the slack.
- **Check:** each fix's check question.
- **Branches:** if the student pushes back on a correct mark, Bear holds it (art. 33).

**12. Close** | 0.5 min
- **Method:** compare with the opening check (art. 22) and suggest a spaced re-check in a few days (art. 6).

**Branches that apply at any step:**
- **Coursework:** if the student mentions their investigation, asks "how would I test this", or pastes data, Bear says once that SEC rules stop him helping to design, plan or analyse it, sends them to their teacher, and resumes.
- **Distress:** stop the lesson (art. 28).
- **Pushback on a correct fact:** Bear holds it (art. 33).

## Time budget
3 + 2 + 3 + 2 + 2.5 + 1.5 + 2 + 1.5 + 0.5 + 12 + 3.5 + 0.5 = **34**, plus **1 min of slack** = **35**.

| Part | Minutes |
|---|---|
| Opening and teaching (steps 1-9) | 18 |
| Paper and marking | 15.5 |
| Close | 0.5 |
| Slack | 1 |

- **Marking rounds:** there are 9 marked rounds before the paper (step 3 has two), about 1.9 minutes each including teaching. The 0.5 min/mark pace is from biology-exam-info.js.
- **When fixes run past the slack, things give way in this order:**
  1. Step 7 drops to box (b) only. The solo fade is kept.
  2. The ending switches to `biology-pp-2016-higher-q14` (c)(i)1-4. That is **18 marks on the scheme** (the bank and the brief say 15, because the bank has (c)(i)2 wrong at 3 marks): 9 minutes plus 2.5 of feedback, so 11.5 instead of 15.5, which frees 4.
- **All four 2016 lines are rehearsed:** turgor and "as much water as they lose / by osmosis" in step 4, wilting in step 5, bursts plus "no cell wall" in step 6.
- **Fast track:** saves about 2 minutes. They go to marking feedback; see [DECISION 4].
- **Realism:** this is tight. A student who needs three or more fixes lands nearer 37 minutes. That is the route the step-7 gate sends to 2016.

## 15-minute version
1. **Opening check (2.5 min):** the same three boxes. Diffusion gets a follow-up only if Q3 gets the direction wrong.
2. **Compare and direction (4 min):** traps first, then two checks: a "than" comparison, and the reversed-direction 3-chunk sentence. The membrane is taught in one line and checked through the sentence's third chunk.
3. **Wall vs no wall (4 min):**
   - Teaching: turgid (with "as much in as out"), plasmolysed and its reversal, bursts plus why, and shrinks.
   - Two checks: (a) a walled cell in concentrated solution: what happens and how to restore it; (b) an animal cell in pure water: what happens and why.
4. **Short ending, picked by the system (4 min):** three written flashcard test prompts, each marked against its card, then feedback: bio25 "Osmosis", "Plasmolysis" and "Turgid". All three were taught in this version.
5. **Close (0.5 min):** say what was left out (the application and the exam question) and that it comes next time.

Total: 2.5 + 4 + 4 + 4 + 0.5 = **15**.

**Failed-basic branch:** if a basic still fails after its fix, the lesson becomes that basic (art. 15). The ending is then that point's MCQ stem asked as a written question and marked against its answer: `bio25-s1.0.6` for solute and water, or `bio25-s1.1.0` plus flashcard "Diffusion" for diffusion.

## 5-minute version
1. **Check (1.5 min):** two boxes. Q1 is solute vs water concentration. Q2 is the direction-plus-reason probe. The wall and the membrane are not checked, because this version never reaches cells; Bear says so out loud.
2. **One move (2 min), chosen by the result:**
   - **A (Q1 wrong):** fix the root cause (art. 15).
   - **B (Q1 right, the sentence short of full marks):** Bear models the 3-chunk sentence with the "high to low concentration" trap, then one reversed-direction check.
   - **C (both full):** water crosses both ways, and net flow stops when the concentrations are equal. Bear confronts "no water crosses" (`bio25-s1.3.0` distractors 1 and 3), then one check.
3. **Written exit (1.5 min), marked, with a one-line next step:**
   - **A:** the `bio25-s1.0.6` stem in its own wording, which differs from the opening's.
   - **B:** flashcard prompt bio25 "Osmosis" ("Define osmosis.").
   - **C:** the `bio25-s1.2.3` stem (what stops the net flow).

Total: 1.5 + 2 + 1.5 = **5**. There is no slack: a second error pushes the close past 5 minutes.

It is worth doing on its own because the sentence in path B earns 6 of the 9 marks in 2021 (d)(iv). Path A fixes the root cause of most osmosis errors.

## Misconceptions targeted
Distractors are numbered 1-3, in the order of each item's `d` array. Every row maps to a step.

| Misconception | Source | Step |
|---|---|---|
| A concentrated solution has more water, the same water, or none | `bio25-s1.0.6` distractors 1, 2, 3 | 1 |
| Diffusion goes from low to high | `bio25-s1.1.0` distractors 2, 3 | 1 (follow-up) |
| No water crosses at equal concentrations | `bio25-s1.3.0` distractors 1, 3 | 2; 5-minute version path C |
| Hypotonic and hypertonic swapped | `bio25-s1.3.0` distractors 2, 3 | 2, only if labels are taught [DECISION 2] |
| "Hypertonic" without saying compared with what | bio25-s1 notes[3] tip | 2 |
| Water moves towards higher water concentration | `bio25-s1.2.0` distractors 1, 3 | 3 |
| The membrane is fully permeable | `bio25-s1.2.0` distractors 2, 3; `bio7-s3.0.3` distractors 1, 3 | 3 |
| Osmosis is active and needs ATP; the solute moves | `bio25-s1.2.1` distractor 1; distractors 2, 3 | 3 |
| Net flow stops because the solute crosses, or the membrane is saturated | `bio25-s1.2.3` distractors 1, 2 | 5-minute version path C |
| "High to low concentration" without "water" | bio25-s1 notes[2] tip | 3 |
| Water goes into the chloroplasts; "root pressure" | `bio25-s1.3.3` distractors 1, 3; 2, 3 | 4 |
| Plant cells burst in water | bio25-s1 notes[3] and bio25-s2 notes[3] tips | 4 |
| A turgid cell has lost water | SEC false statement, `biology-pp-2024-higher-q5` (b) | 4 |
| The cell wall is selectively permeable | `bio7-s3.0.0` distractors 1, 2 | 5 (the gap fills) |
| Wilting is plasmolysis alone | bio25-s2 notes[3] tip | 5 |
| Animal cells burst because they have no vacuole | `bio25-s1.3.1` distractors 2, 3 (source only; its answer is haemolysis) | 6 |
| An animal cell bursts in concentrated sugar | SEC false statement, `biology-pp-2022-higher-q5` (c) | 6 |
| Red blood cells are "plasmolysed" | `bio25-s1.3.2` distractors 2, 3 (source only) | 5 trap |
| Animal cells have walls / bacteria don't | `bio7-s3.0.2` distractors 2, 3 | 8 |
| Salt poisons microbes or removes oxygen; drying is osmosis | bio25-s2 notes[0] tip | 8 |
| Pickling in vinegar works by osmosis | bio25-s2 notes[1] tip | 8 |
| A description where one word is asked; no reason with "explain" | exam-info `sections/0/questionTypes/0/traps/1`, `sections/0/questionTypes/4/traps/0` | 6, 9 |
| Swapping A and B between papers | 2026 Q16(c) has A plasmolysed, B turgid; 2021 Q17(d) has A turgid, B plasmolysed (scheme images) | 9 |

**Deliberately not confronted:**
- "Solute pulls / attracts water": the notes say "attract" and the "Osmotic preservation" card says "draws water out".
- "Vacuole keeps it turgid": the 2026 (c)(iv) scheme accepts it.

The repo has no Chief Examiner traps specific to osmosis. The exam-info traps are generic.

## Needs that don't exist yet
**Lesson engine and Bear's tools**
- **A skill-lesson builder:** `guideSteps` (bear.ts:285) only builds read, recall, cards, exam and test steps. It has no check, teach, worked or partly-finished steps, and no skipping.
- **Short lessons:** `start_guided_study` has a 10-minute minimum (bear.ts:191). The end test is dropped under 20 minutes (bear.ts:297). `EXAM_MIN` is fixed at 10.
- **`guide_review` outside a guided study:** it throws (bear.ts:469). Until that changes, the fix rule's fallback is a notes pointer plus the switch to the 2016 ending.
- **Pinning an exam item by id and part range:**
  - `pickExam` (bear-chat.js:540) takes the first question in the chapter view, and 2021 Q17 is filed under bio33.
  - Marking must total 24 (or 18), not the whole question.
  - The crop `higher-q17-2` also shows (c) and (d)(vii).
  - 2026 Q16 is filed under bio16.
- **Hiding the schemes:** `.exam-toggle-btn` is missing from lesson mode's hide list (bear-chat.css:407-409), so the student can open the scheme first. `ms-3` must not be shown during steps 4-5.
- **Locking notes and chat during the ending:** unconfirmed. Lesson mode keeps the notes on screen.
- **Showing items in chat:** a crop or a single part can't be shown in chat. MCQs can't be shown in chat either: `start_test` and `start_diagnostic` are in BEAR.md only.
- **Picking items below chapter level:** the system can't pick point MCQ stems or flashcard prompts by point or term, which the short endings need.
- **Unscored diagnostic boxes:** there is no flag to stop the opening check counting toward art. 12.
- **Spaced re-check:** scheduling it needs `write_plan`, which isn't built.

**Content and data**
- **Hand-check 2026 HL Q16(c)** before it is used. It is not on the hand-checked list.
- **Bank mark error:** 2016 Q14(c)(i)2 is stored at 3 marks; the scheme gives it two 3-mark lines.
- **Notes contradiction:** bio25-s1 notes[3] tip says "plasmolysis happens only in plant cells", which contradicts bio25-s2 notes[0] (microbes plasmolysed).
- **Answer areas:** `exam-images/biology/answer-areas.json` has no entries for 2016 Q14, 2021 Q17 or 2023 Q16 (judges' finding; not re-checked).
- **Art. 35:** neither app.js nor bear-chat.js has a file or camera input, so students can't photograph handwritten answers. There are no drawn diagrams either; the 2026 crop is the stopgap.

**Rules and cost**
- **A Biology coursework guard in Bear's prompt** that overrides BEAR.md:592-594 ("helps structure coursework"). Also limit `get_section` to bio25-s1 notes[0-3] and bio25-s2 notes[0,1,3].
- **Cost:** about 10 Sonnet marking calls per 35-minute lesson.

## Ids used (all confirmed in the repo this pass)
**Exam questions** (all offSpec false and legacy, with scheme images on disk):

| Id | Parts | Marks | Use |
|---|---|---|---|
| `biology-pp-2021-higher-q17` (chapter bio33) | (d)(i)-(vi) | 3+3+3+9+3+3 = 24 (`ms-2` read) | Ending |
| `biology-pp-2016-higher-q14` (bio25) | (c)(i)1-4 | Bank 3+3+3+6 = 15; scheme 18 (`ms-2` read) | Fallback ending |
| `biology-pp-2023-higher-q16` (bio25) | (a)(i)-(vii) | 3+3+3+6+3+3+6+3 = 30 | Only under [DECISION 4] |
| `biology-pp-2026-higher-q16` (bio16) | (c)(iv) in step 4, (c)(i) in step 5 | (c) totals 30 (`ms-3` read) | Guided practice |
| `biology-pp-2022-higher-q5` | (c) | True/false | Misconception source only |
| `biology-pp-2024-higher-q5` | (b) | True/false | Misconception source only |

**Excluded under the coursework guard** (each cites bio25-s3): `biology-pp-2015-higher-q5`, `biology-pp-2017-higher-q9` (b)(iii), `biology-pp-2019-higher-q7` (b)(iv), `biology-pp-2025-higher-q9` (b).

**Point MCQs** (biology-point-mcqs.js):
- **Used:** `bio25-s1.0.6`, `bio25-s1.1.0`, `bio25-s1.2.0`, `bio25-s1.2.1`, `bio25-s1.2.3`, `bio25-s1.3.0`, `bio25-s1.3.3`, `bio7-s3.0.0`, `bio7-s3.0.2`, `bio7-s3.0.3`, `bio7-s3.9.1`.
- **Sources only:** `bio25-s1.2.2`, `bio25-s1.3.1`, `bio25-s1.3.2`.
- **Not used:** `bio25-s1.4.0` (active transport), `bio7-s3.0.1`. There are no bio25-s2 MCQs.

**Flashcard test prompts** (bio25):
- **Used:** "Osmosis", "Plasmolysis", "Turgid", "Osmotic preservation", "Diffusion".
- **Excluded:** "Haemolysis", "Crenation", "Active transport", "Carrier protein", "Sodium–potassium pump", "Visking (dialysis) tubing", "Osmometer", "Sucrose", "Molar concentration (M)", "Control (osmosis)", "Percentage change in mass".

**Test questions:** biology-test-questions.js has no bio25 key.

**Spare practice item:** bio25-s2.json questions[0] (jam, 6 marks, no id).

## Open decisions for the user
1. **The one application (step 8).**
   - **Food preservation:** the 2021 (d)(vi) line needs it, and 2026 (c)(vii) asks it too. It is also the subject of the live 2027 Investigation.
   - **Wilting / turgor in plants:** further from the coursework, and 2016 (c)(i)3 pays it. But (d)(vi) would then go unrehearsed (art. 13), so the default ending would have to become 2016.
   - **I'd lean to preservation, at mechanism depth only, with the guard written into the step.** Wilting is already checked in step 5 as a consequence.
2. **Tonicity words or scheme wording (step 2).**
   - **Teach hypotonic, hypertonic and isotonic:** the notes, the flashcards, `bio25-s1.3.0` and the 2021 model answer use them. This costs about 1 minute and adds the swap trap.
   - **Teach only "more/less concentrated than the cell":** the 2021, 2016 and 2026 schemes pay this wording, not the labels.
   - **I'd lean to the scheme wording as what the student writes, with the labels named once as a translation and not checked.**
3. **When the diffusion follow-up fails (step 1).**
   - **(a) Fix it on the spot, carry on with osmosis, and drop to the 2016 ending to pay back the time.**
   - **(b) Make the session a diffusion lesson** (art. 15) and move osmosis to the next session.
   - **(c) Hand it to `guide_review`,** which can't run outside a guided study yet.
   - **I'd lean to (a) if the fix's check passes, and (b) if it fails.** Building osmosis on top of a missing diffusion idea goes against art. 12.
4. **Extra past-paper material (steps 4-5 and the ending).**
   - **2023 HL Q16(a):** reading where the graph crosses 0% mass change, the isotonic point. It is the Investigation's own data type, and those 9 marks are untaught. It could stay out of lessons, or be used as a fast-track or repeat ending marked against the scheme only. Teaching the graph-reading would add about 2 minutes and sits closest to the coursework.
   - **2026 Q16(c):** used here as the guided twin. That gives picture practice, but it spends an unseen paper and needs hand-checking. The alternative is to make it a future ending (on-skill, with no mass data) and use Bear-written cases with no pictures for practice.
   - **I'd lean to keeping 2023 out of lessons until the coursework is submitted, and keeping 2026 as the twin.** The 2021 paper's first two marks depend on reading pictures. Repeat sittings would use 2016.

## How the three approaches compared
- Every design scored 7 from both judges, so there was no outright winner. Summed article scores separated them:

| Design | Science judge | Teacher judge |
|---|---|---|
| Worked | 21 | 21 |
| Exam | 17 | 19 |
| Misconception | 15 | 19 |

- **Misconception (predict first):** strong at confronting wrong ideas, but its design broke art. 18 because students met the traps before the warnings. It also tested a claim of knowing with only one item and cited six distractors that don't exist.
- **Worked:** the best warnings and fading (5/5 on arts 18 and 9), but its short endings were true/false and MCQ items, its opening skipped diffusion and the membrane, and it gave 2026 Q16(c) as 27 marks when it is 30.
- **Exam:** praised for tallying the scheme lines, for the 2026 twin and for catching that 2016 is really 18 marks. But the science judge found its time didn't fit, it dropped the check question after wording errors, it missed the A/B swap, and it counted 12 guided marks as 15.
- **This merge:** keeps worked's warnings and fading. It adds exam's scheme lines, twin and reversed-direction check, and misconception's P2-first rule, SEC false statements and part-to-step map. It also fixes the fix rule, art. 21, the opening check and the short endings.

