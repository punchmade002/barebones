# acc9 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc9-s1`: "The effect of transactions on the balance sheet", code ACC9.1, syllabusRef "8.3.1, 8.5"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc9-s1` | The effect of transactions on the balance sheet | §1–§5 |

## Outline rules (header of course-outlines/accounting.md)
(instructions for the content model)

- **Status: APPROVED by the user 2026-12-11** (IDs and the four Appendix B answers); **expanded
  2026-12-11** into full items. Accounting has no chapters in the app yet. The chapter and
  subsection IDs below are fixed. **Once approved they are permanent**: past exam questions,
  flashcards, test questions and Crunch points key on them. Notes writers work from the numbered
  items below (Syllabus / Cover / Settings), in the shape of `course-outlines/economics.md`. This
  file says **what** to cover; `course-outlines/NOTES_STANDARD.md` says **how** to write it.
- **The syllabus:** NCCA *Leaving Certificate Accounting Syllabus*, Ordinary and Higher Levels,
  introduced September 1995, first examined 1997. curriculumonline.ie (checked 2026-12-11) lists
  it "for examination to June 2029"; a new specification comes in no earlier than September 2027
  for fifth years. So this syllabus is the course for **June 2027** and every SEC paper from 2010
  to 2026 was set on it. PDF: `pipeline/resources/accounting/spec-syllabus.pdf`; text:
  `pipeline/_data/papers-text/accounting-spec.txt`. **Do not use the new specification**
  (`SC-Accounting-Spec-EN-INT.pdf`) or its "Applied Accounting" additional assessment component.
- **The teacher guidelines:** NCCA *Leaving Certificate Accounting: Draft Guidelines for
  Teachers*, `pipeline/resources/accounting/assessment-guidelines.pdf` (text:
  `pipeline/_data/papers-text/accounting-guidelines.txt`). They set the depth for each syllabus
  section. Rules from them that the notes must keep: **FIFO only** for stock-issue calculations;
  cash flow statements grouped under **FRS 1** headings; published accounts in the vertical
  **Format 1**; balance sheets for internal use in vertical format. Removed from the old syllabus
  and **not on this course**: partnerships, branch accounts, joint ventures, consignments, bills
  of exchange, sinking funds, self-balancing ledgers, share-issue accounts, purchase and sale of a
  business. None of these may appear as content.
- **Level rules.** The syllabus marks Higher Level-only items with "(HL)" (also printed "(H.L.)",
  "(HE)", "(HI..)" in the scanned PDF). **[HL]** is written only where the syllabus marks it. Whole
  HL sections: 8.2 Regulatory framework and 8.5.3 Annual reports of plcs (every item of acc2 and
  acc13 is [HL]). Otherwise the difference is depth: Higher Level has "a deeper treatment" and
  "greater proficiency in skills, applications and analysis" (spec 7.4). Write Ordinary Level
  content first, then the Higher Level depth, and tag [HL] items so the app can hide them.
- **Terminology.** SEC papers and schemes up to 2026 use "Trading, Profit and Loss Account",
  "Balance Sheet", "stock", "debtors", "creditors", "provision for bad debts". Notes use the SEC's
  terms.
- **Assessment.** One written paper per level, 400 marks, 3 hours, 100% of the grade; no
  coursework. Higher and Ordinary have the same layout:

  | Section | Questions | Choice | Marks |
  |---|---|---|---|
  | 1 Financial Accounting | Q1 (120; (A) or (B) from 2021) and Q2–4 (60 each) | Q1 alone, or any two of Q2–4 | 120 |
  | 2 Financial Accounting | Q5–7 (100 each) | two (one in 2021–22) | 200 |
  | 3 Management Accounting | Q8–9 (80 each) | one | 80 |

  Q5 has been Interpretation of Accounts every year 2015–2026 at both levels; Q6 at Ordinary
  Level has been a Cash Flow Statement every year.
- **References.** The syllabus does not number its bullets. This outline numbers them in printed
  order within each list: **[8.3.1 I4]** = section 8.3.1, "The student is introduced to", fourth
  bullet; **[8.3.1 C12]** = "On completion the student should", twelfth bullet. Sub-bullets
  (8.1, 8.2, 8.9, 8.10) belong to the bullet above them, except in 8.10, whose cost classes, CVP
  and budgeting lines are numbered I4–I17 in printed order (I1–I3 are the first three bullets).
  This is an app convention, not the SEC's; keep it stable. Each of the 218 bullets sits in
  exactly one numbered item; where another chapter uses the same material the item says "applies"
  without a bracketed reference.
- **Chapters** are `acc1`–`acc28`, in syllabus order (8.1 → 8.10, with 8.11 folded into acc3).
  Subsection IDs are `acc<n>-s<m>`; each groups numbered items (§) so that it carries at least 8
  note blocks (see "Subsections in the app" at the end).
- **What each numbered item contains:**
  - **Syllabus**: the bullets placed here, close to the syllabus wording. This is the required
    scope; every part must be covered.
  - **Cover**: what the notes must contain, including the assumed knowledge it rests on and, for
    every computational item, the layout a student must produce. K codes refer to the list below.
  - **Settings**: examples the syllabus itself names ("such as"); omitted where it names none.
  - **SimpleStudy** and **Exam** lines sit once under each chapter heading. SimpleStudy is
    structure and naming only (never copy its prose). Exam lines list questions 2015–2026 from a
    title scan of the papers (H = Higher, O = Ordinary; Q1 (A)/(B) shown as Q1A/Q1B).
- **Worked-example rule.** Every K code becomes a worked example with a table in the notes.
  Use original figures. Show classification, calculation, entry/location, balancing check and
  final presentation (SimpleStudy pack guidance).

**Not on the course (never teach):** partnerships, branch accounts, joint ventures, consignments, bills of exchange, sinking funds, self-balancing ledgers, share-issue accounts, purchase and sale of a business.

## K codes this chapter uses (calculation and layout the student must produce)

| Code | Calculation | Layout |
|---|---|---|
| K11 | Tabular statement | Columns for each balance sheet heading, one row per transaction, effect shown as assets = liabilities + capital, totals row |

## Outline section

### acc9 — Tabular statements [8.3.1, 8.5]

**SimpleStudy:** unit 15 "Tabular Statements" (same name).
**Exam:** H 2015 Q3, 2017 Q7, 2019 Q4, 2021 Q2, 2023 Q4, 2025 Q7; O 2016 Q4, 2018 Q4, 2020 Q3,
2022 Q4, 2025 Q3. No syllabus heading: the exam uses tabular statements to test double entry and the
balance sheet.

**§1 The layout and logic of a tabular statement**
- **Syllabus:** no syllabus heading and no new bullet. Applies the double-entry and balance sheet
  bullets placed in acc3 §3, acc10 §2 and acc12 §4.
- **Cover:** the balance sheet in columns; one row per transaction; each transaction changes at
  least two headings so that assets = liabilities + capital stays true; opening balances in the first
  row and closing balances in the last row. Layout (K11): columns for each balance sheet heading
  (fixed assets, stock, debtors, bank, creditors, capital, and for companies share capital,
  reserves, loans), one row per transaction, effect on assets = liabilities + capital, totals row.
  Assumed knowledge: acc3 §3 and acc10 §2.

**§2 Everyday transactions and their effects**
- **Syllabus:** applies the bullets placed in acc3 and acc4; no new bullet.
- **Cover:** purchases and sales on credit and for cash, payments to creditors, receipts from
  debtors, returns, drawings, capital introduced, purchase and sale of fixed assets with profit or
  loss on sale, bad debts; the effect of each on assets, liabilities and capital, with the profit
  effect stated.

**§3 Adjustments: depreciation, bad debts, accruals and revaluation**
- **Syllabus:** applies the bullets placed in acc4 and acc5; no new bullet.
- **Cover:** depreciation charge, increase or decrease in provision for bad debts, accrued and
  prepaid expenses, revaluation of an asset (reserve or capital); each shown as a row.

**§4 Company transactions: reserves, dividends, tax, loans and shares**
- **Syllabus:** applies the company bullets placed in acc11 and acc12; no new bullet.
- **Cover:** issue of shares at par or at a premium (payable in full), issue of debentures,
  transfer to reserves, dividend declared and paid, corporation tax provided; effect on the
  balance sheet headings.

**§5 Profit and loss, and common mistakes**
- **Syllabus:** applies the bullets placed above; no new bullet.
- **Cover:** how a transaction changes profit (and therefore capital) versus only moving between
  assets or liabilities; checking that totals balance after each row; common errors (using the
  wrong sign for a liability, forgetting the profit effect of a sale, double counting).

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 5 questions at both Higher and Ordinary level. The ability to apply the accruals concept, the dual-aspect/double-entry concept, the prudence concept and the realisation concept was required throughout the examination paper. Differentiation between levels was achieved by having different levels of complexity and depth of treatment in the application of Accounting conventions, principles and concepts in the examination questions. At Higher level, in Question 1, Manufacturing Accounts, many candidates successfully applied the realisation concept through adjustment (ii) in dealing with goods sold on a sale or return basis. Answers were of a very high standard. Question 7 (a), Correction of Errors and Suspense Account, required an in depth knowledge of the double-entry system of bookkeeping, a fundamental accounting concept. Candidates demonstrated a reasonably good knowledge of this concept, but difficulties arose in the treatment of the car lift as a purchase of goods for resale rather than equipment. The treatment of VAT showed a major improvement on a previous question on this topic. In Question 8 (a) (iii), candidates showed excellent understanding regarding the valuation of stock but most were then unable to apply this knowledge to the concept of prudence as required in the question. Candidates at Ordinary level demonstrated a reasonably good level of ability with the accruals concept in Question 1, Final Accounts of a Sole Trader, in dealing with the adjustment for insurance. It was correctly entered in the profit and loss account, but consequently transferred the insurance to the balance sheet as a current asset and not linked to drawings as required. Many candidates struggled to deal with Control Accounts in Question 2, which required knowledge of double-entry bookkeeping. They were unable to identify which items should be included in a Control Account and frequently entered opening balances on the incorrect sides of the accounts. There were extremes in the standard of answers for Question 4, Tabular Statements, where candidates had to deal with both double-entry bookkeeping and the accruals concept. Well-prepared candidates had little difficulty in correctly completing the tabular statement. Other candidates were not able to produce work of sufficient merit to be awarded marks. Some simply transcribed the asset and liability balances given in the question, showing no appreciable level of understanding.

[CER 2018 OL] 12 Rank Average Rank order in Attempt rate order by mark, out of Question average mark Topic (% attempts) attempt question total as % rate (and as %) Final Accounts of a Sole 1 75 2 78 (65%) 1 Trader Debtors and Creditors 2 20 5 33 (55%) 8 Control Accounts Bank Reconciliation 3 20 5 38 (63%) 7 Statement 4 9 7 33 (55%) 8 Tabular Statement 5 80 1 56 (56%) 4 Interpretation of Accounts 6 80 1 73 (73%) 2 Cash Flow Statement 7 18 6 48 (48%) 6 Accounts of a Service Firm 8 56 3 61 (76%) 3 Marginal Costing 9 44 4 57 (71%) 5 Cash Budgeting Table 12: attempt rate and average mark for each question, Ordinary Level Accounting

[CER 2011 HL] Tabular 7 100 65% 2 69 69% 5 Statement Management Section 3 Accounting Marginal 8 80 50% 5 59 74% 2 Costing

[CER 2006 HL] Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Sole Trader Final Accounts 60% 3 80% 1 2 (60 marks) Farm Accounts 36% 8 75% 4 3 (60 marks) Cash Flow Statement 37% 7 72% 8 4 (60 marks) Published Accounts 8% 9 68% 9 Section 2 (200) Financial Accounting 5 (100 marks) Interpretation of Accounts 50% 5 73% 6 6 (100 marks) Tabular Statement 82% 1 78% 2 7 (100 marks) Correction of Errors 67% 2 75% 5 Section 3 (80) Management Accounting 8 (80 marks) Marginal and Absorption 48% 6 73% 7 9 (80 marks) Flexible Budgeting 58% 4 76% 3

[CER 2006 HL] Half of all candidates attempted the Incomplete Records question (Q5) while over four out of five candidates took the Tabular Statement question (Q6). Correction of Errors (Q7) was more popular than Question 5.

[CER 2000 OL] Question 4: Recording on a Tabular Statement This was the least popular of the sixty mark questions with an attempt rate of 6%. The average mark gained was 44 or 73% of total marks. In general the question was well answered and proved to be the second most rewarding of all the questions. It was generally attempted by the better prepared candidates within the group who had opted not to take question 1 and who had possibly changed from higher to ordinary level. The lower scoring candidates simply produced ledger accounts.
