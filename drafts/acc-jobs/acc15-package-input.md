# acc15 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc15-s1`: "Stock valuation and its effect on profit", code ACC15.1, syllabusRef "8.6.2"
- `acc15-s2`: "Mark-up, margin and stock turnover", code ACC15.2, syllabusRef "8.6.2"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc15-s1` | Stock valuation and its effect on profit | §1–§3 |
| `acc15-s2` | Mark-up, margin and stock turnover | §4–§6 |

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
| K17 | Stock valuation and closing stock adjustment | Stock at the lower of cost and net realisable value item by item; adjustment table from stock-take date to balance sheet date |
| K18 | Mark-up, margin, stock turnover | Table: cost, profit, sales; formulas with mark-up on cost and margin on selling price; stock turnover = cost of sales / average stock |

## Outline section

### acc15 — Stock: valuation, mark-up and margin [8.6.2]

**SimpleStudy:** unit 13 "Costing - Job, Product, Stock Valuation and Overhead Apportionment"
(stock valuation as part of costing); mark-up and margin not a separate unit.
**Exam:** H 2015 Q8, 2018 Q8, 2021 Q8, 2024 Q8 (stock valuation); mark-up, margin and stock
turnover inside Incomplete Records (acc20) and Interpretation of Accounts (acc22) questions;
O: only inside Q1 and Incomplete Records.

**§1 How stock is valued**
- **Syllabus:** [8.6.2 I1] Valuation of stock and the basic principles of the appropriate
  standard. [8.6.2 C1] Know how stock should be valued.
- **Cover:** stock at the lower of cost and net realisable value; applying it item by item; what
  cost includes (purchase price, costs bringing it to its location); net realisable value defined;
  the valuation is confined to the basic principles of the appropriate standard (guidelines 5.11).
  Layout (K17): table "item, cost, NRV, value used".

**§2 The effect of stock valuation on profit**
- **Syllabus:** [8.6.2 I2] Effects of valuation of stock on profit. [8.6.2 C2] Understand the
  effect of stock valuation on profit.
- **Cover:** closing stock overvalued overstates gross and net profit (and next year's opening
  stock effect reverses it); incorrect valuation affects tax liability, the firm's standing for
  borrowing, share price, and any ratio using stock, current assets or net profit (guidelines
  5.11). Layout: before and after table of gross profit, net profit, stock in the balance sheet.

**§3 Adjusting closing stock after the trial balance date**
- **Syllabus:** [8.6.2 C5] Be able to adjust closing stock for purchases, sales or returns (after
  the trial balance date).
- **Cover:** stock-take at a date other than the balance sheet date; adjust for purchases, sales
  (at cost, not selling price) and returns between the two dates, to get stock at the year end
  (K17). Layout: adjustment table "stock per stock-take, add, less, stock at year end".

**§4 Mark-up and margin**
- **Syllabus:** [8.6.2 I3] Mark-up and margin. [8.6.2 C3] Be able to calculate mark-up and
  margin.
- **Cover:** mark-up as profit on cost, margin as profit on selling price; converting one to the
  other; a mark-up out of line with the industry norm is a cause for investigation (guidelines
  5.11). Layout (K18): table cost / profit / selling price with percentages.

**§5 Calculating sales and cost of sales using mark-up and margin**
- **Syllabus:** [8.6.2 C4] Be able to calculate sales and cost of sales using mark-up and margin.
- **Cover:** from sales and a margin to cost of sales and from cost of sales and a mark-up to sales;
  gross profit; preparing a trading account with missing figures filled. Layout (K18): trading
  account extract.

**§6 Stock turnover and its link with mark-up and margin**
- **Syllabus:** [8.6.2 I4] Stock turnover. [8.6.2 C6] Understand the importance of stock turnover.
  [8.6.2 C7] Appreciate the link between mark-up or margin and stock turnover.
- **Cover:** stock turnover as the number of times a business trades its goods in a year; the higher
  the better; a high turnover tends to go with a low profit margin and a low turnover with a high
  margin; margins come under pressure in recession (guidelines 5.11). Layout (K18): cost of sales /
  average stock, with days.

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 5 questions at both Higher and Ordinary level. The ability to apply the accruals concept, the dual-aspect/double-entry concept, the prudence concept and the realisation concept was required throughout the examination paper. Differentiation between levels was achieved by having different levels of complexity and depth of treatment in the application of Accounting conventions, principles and concepts in the examination questions. At Higher level, in Question 1, Manufacturing Accounts, many candidates successfully applied the realisation concept through adjustment (ii) in dealing with goods sold on a sale or return basis. Answers were of a very high standard. Question 7 (a), Correction of Errors and Suspense Account, required an in depth knowledge of the double-entry system of bookkeeping, a fundamental accounting concept. Candidates demonstrated a reasonably good knowledge of this concept, but difficulties arose in the treatment of the car lift as a purchase of goods for resale rather than equipment. The treatment of VAT showed a major improvement on a previous question on this topic. In Question 8 (a) (iii), candidates showed excellent understanding regarding the valuation of stock but most were then unable to apply this knowledge to the concept of prudence as required in the question. Candidates at Ordinary level demonstrated a reasonably good level of ability with the accruals concept in Question 1, Final Accounts of a Sole Trader, in dealing with the adjustment for insurance. It was correctly entered in the profit and loss account, but consequently transferred the insurance to the balance sheet as a current asset and not linked to drawings as required. Many candidates struggled to deal with Control Accounts in Question 2, which required knowledge of double-entry bookkeeping. They were unable to identify which items should be included in a Control Account and frequently entered opening balances on the incorrect sides of the accounts. There were extremes in the standard of answers for Question 4, Tabular Statements, where candidates had to deal with both double-entry bookkeeping and the accruals concept. Well-prepared candidates had little difficulty in correctly completing the tabular statement. Other candidates were not able to produce work of sufficient merit to be awarded marks. Some simply transcribed the asset and liability balances given in the question, showing no appreciable level of understanding.

[CER 2018 HL] Rank Average Rank order in Attempt rate order by mark, out of Question average mark Topic (% attempts) attempt question total as % rate (and as %) 1 63.6 2 89 (74%) 1 Manufacturing Account Depreciation of Fixed 2 30.8 7 43 (72%) 2 Assets 3 29.6 8 37 (62%) 3 Incomplete Records 4 10.5 9 21 (35%) 9 Service Firm 5 67.1 1 61 (61%) 4 Interpretation of Accounts 6 62.8 3 54 (54%) 6 Published Accounts Correction of Errors and 7 62.6 4 58 (58% 5 Suspense Account Stock Valuation and 8 54.6 5 48 (60%) 7 Product Costing 9 35.4 6 42 (53%) 8 Flexible Budgeting Table 11: attempt rate and average mark for each question, Higher Level Accounting

[CER 2011 OL] • in part (a), the standard of answering was good, but the label was often missing from the answer e.g. monetary amounts missing the € symbol • parts (b) and (c) were badly answered. Candidates had difficulties calculating the direct labour figure and the factory overheads • part (d) was well answered by those candidates who correctly answered part (b) • the majority of candidates were able to apply the mark-up correctly • in part (e), the theory element of the question was poorly answered or ignored completely • the concept of Absorption Costing and the technical terms associated with it appeared to be challenging for Ordinary Level candidates.

[CER 2006 OL] Part (b) in general was not as well answered as part (a). Many candidates had difficulty explaining intangible assets and capital employed. However, both debentures 2007/2009 and rate of stock turnover presented less difficulty.

[CER 2003 OL] Part (a) was well answered, apart from the acid test ratio, where many candidates incorrectly used current assets. The less well prepared candidates also had difficulty with the percentage mark-up on cost and the calculation of the opening stock figure.

[CER 2003 OL] Part (b) in general was not as well answered as part (a). Many candidates had difficulty explaining intangible assets and capital employed. However, both debentures 2007/2009 and rate of stock turnover presented less difficulty.

[CER 2003 OL] When marks were lost, they were lost for the following reasons: • not knowing break-even point formula in part (b). • not showing contribution in marginal costing statements. • wrongly using variable costs instead of contribution in part (d). • little knowledge of how to arrive at margin of safety either in units or in sales revenue. All sorts of irrelevant data were used instead of correct figures.

[CER 2003 HL] The trading account part was well answered and when marks were lost it was generally because of incorrect gross profit. Accounting - Chief Examiner’s Report 17 In respect of part (b), pricing of Job 999 was well answered by most candidates and many gained full marks in this section. The miscalculation of selling price using a mark up of 25% was a common error.

[CER 2000 OL] Part (a) was well answered apart from the acid test ratio, where many candidates incorrectly used current assets. The less well prepared candidates also had difficulty with the stock turnover and the calculation of the purchases figure.

[CER 2000 OL] When marks were lost, they were lost for the following reasons: • not knowing break-even formula in part (b) • not showing contribution in marginal costing statements. • wrongly using variable costs instead of contribution in part (d) • little knowledge of how to arrive at margin of safety either in units or in sales revenue. All sorts of irrelevant data were used

[CER 2000 HL] The areas that caused most difficulty and consequent loss of marks were: • incorrect figure for purchases as a result of delivery van: • incorrect figure for general expenses due to ESB bill • incorrect figure for closing stock due to net realisable value • incorrect write off for patents • incorrect depreciation on buildings • incorrect depreciation on delivery vans • omission of loss on sale of delivery vans • incorrect figure for provision for bad debts • incorrect ordinary dividend • incorrect debtors due to bad debt • incorrect figure for creditors due to error in bank account • incorrect figure for bank • incorrect revaluation reserve

[CER 2000 HL] 10 Question 8: Stock Valuation and Product Costing This question was third in the popularity list with an attempt rate of 51%. The average mark gained was 56 or 70% of total marks. In general part (a) was poorly answered. Those candidates who approached the question properly by first calculating the closing stock in units and then ascertained the stock value had little difficulty in gaining full marks. However many candidates tried to value the stock without first ascertaining the number of units and consequently lost some marks because of either not understanding FIFO or not applying it accurately. The trading account part was well answered and when marks were lost it was generally because of incorrect gross profit. The pricing of Job no 655 was well answered by most candidates and many gained full marks in this section. The miscalculation of selling price using 20% margin was a common error. Candidates produced varied answers to the theory part of this question. Generally the reasons for product costing were somewhat vague.
