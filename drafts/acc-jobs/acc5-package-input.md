# acc5 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc5-s1`: "Depreciation methods and the ledger accounts", code ACC5.1, syllabusRef "8.3.1"
- `acc5-s2`: "Disposals, additions and revaluation", code ACC5.2, syllabusRef "8.3.1"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc5-s1` | Depreciation methods and the ledger accounts | §1–§3 |
| `acc5-s2` | Disposals, additions and revaluation | §4–§5 |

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
| K4 | Depreciation, straight line and diminishing value | Asset account at cost, provision for depreciation account, P&L charge; balance sheet with cost / accumulated depreciation / net book value columns |
| K5 | Disposal of and additions to fixed assets | Disposal account, asset and provision accounts, profit/loss on disposal to the P&L |

## Outline section

### acc5 — Depreciation and revaluation of fixed assets [8.3.1]

**SimpleStudy:** unit 9 "Depreciation and Revaluation of Fixed Assets" (same name).
**Exam:** H 2015 Q2, 2017 Q3, 2018 Q2, 2019 Q3, 2021 Q3 (revaluation, depreciation after
revaluation), 2022 Q4, 2024 Q4, 2025 Q3; O 2017 Q2, 2019 Q3, 2021 Q4, 2023 Q3. Depreciation is
also a Q1 adjustment in most papers.

**§1 What depreciation is: wear and tear and obsolescence**
- **Syllabus:** [8.3.1 I8] Depreciation and appreciation. [8.3.1 C10] Understand depreciation and
  the basic principles of the appropriate standard. [8.3.1 C11] Understand wear and tear and
  obsolescence.
- **Cover:** depreciation as the spreading of an asset's cost over its useful life; causes (wear
  and tear, obsolescence, passage of time); the basic principles of the appropriate standard; why
  land is not depreciated; appreciation introduced here and treated in §5. Assumed knowledge: acc3
  §5 (fixed assets are capital items), acc1 accruals concept.

**§2 The two methods: straight line and diminishing value**
- **Syllabus:** [8.3.1 C12] Understand two methods of depreciation: straight line and diminishing
  value.
- **Cover:** straight line (equal amount each year on cost, with scrap value where given);
  diminishing value (a fixed percentage of the net book value each year, called the diminishing
  balance in the guidelines); when each suits; policy of full year in year of purchase or
  proportion of a year from date of purchase as the question states.

**§3 Calculating depreciation and the ledger accounts**
- **Syllabus:** [8.3.1 C20] Be able to calculate depreciation.
- **Cover:** calculation for several assets bought at different dates (K4); asset account at cost,
  provision for depreciation account (the SEC's accumulated provision), depreciation charge to the
  P&L; balance sheet with cost, accumulated depreciation and net book value columns. Layout:
  asset account, provision account, P&L extract, vertical balance sheet extract (fixed assets).

**§4 Disposal of and additions to fixed assets**
- **Syllabus:** [8.3.1 C18] Be able to deal with disposal of and additions to assets, making
  appropriate entries in accounts to record each.
- **Cover:** purchase of an additional asset during the year; disposal by sale or scrapping or
  insurance claim; disposal account with cost, accumulated depreciation to date of sale and
  proceeds, giving a profit or loss on disposal (K5); depreciation on the disposed asset up to the
  date of disposal. Layout: disposal account in T-form, then updated asset and provision accounts.

**§5 Revaluation of fixed assets upwards**
- **Syllabus:** [8.3.1 C17] Realise that some assets can be revalued upwards.
- **Cover:** appreciation of assets such as land and buildings; the increase recorded in a
  revaluation reserve (company) or capital (sole trader); depreciation recalculated from the date
  of revaluation on the new value (as worded in H 2021 Q3); balance sheet effect. Layout: asset
  account entries, revaluation reserve, balance sheet before and after. The company treatment is
  in acc12 §5.

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 4 3.2 Show an understanding of terminology central to the syllabus In general, there was evidence of reasonably good levels of understanding of terminology central to the Accounting syllabus. At Higher level, this was evident in Question 2 (d) (i), where candidates demonstrated a clear understanding of the term depreciation, although some omitted ‘fixed assets’ from the definition. Question 2 (d) (ii) required candidates to distinguish between the straight line method of depreciation and the reducing balance method of depreciation. Good explanations were provided for each method, but the command word ‘distinguish’ required more than a simple definition of each, and significant numbers of candidates did not provide a comparison of the two methods. This was also evident in Question 9 (c) (i), as many candidates simply provided a definition of both contribution and profit when they were required to distinguish between them. In many cases, candidates had successfully calculated both contribution and profit in the previous parts of the question, but were then unable to distinguish between the two terms when asked to do so in this part. In Question 3 (b) (i), a majority of candidates failed to demonstrate a good understanding of the importance of keeping records of amounts taken out of the business as drawings. The importance of double-entry bookkeeping for a business was asked about in Question 3 (b) (ii). This is a fundamental concept of Accounting and yet most candidates were unable to provide good-quality answers. This was despite the fact that they had successfully applied the relevant procedures to the previous part of the question, which required the correct treatment of drawings as well as double-entry bookkeeping. This is a cause for concern regarding learning for understanding. Candidates’ answers to Question 6 (b) showed some evidence of a tendency to reproduce rote-learned information rather than applying their knowledge to the question asked, as a majority of candidates gave a list of the functions of the auditor rather than examining the role in relation to the protection of shareholders, as required in the question. Candidates struggled to provide high-quality responses when asked for the purpose of a suspense account in Question 5 (e). Answers were superficial in nature and lacked the detail required to earn full marks. At Ordinary level, in Question 5 (b), candidates displayed a limited level of understanding of the terms asked in the question, omitting essential elements of the explanations in responses. For debentures, a majority failed to mention that a fixed-rate interest applies to these loans. Tangible fixed assets were confused with intangible fixed assets and explanations were given for ordinary shares rather than ordinary dividend as required. However, a high level of understanding of terminology was evident in Question 8 (g), where candidates provided excellent explanations of fixed costs with relevant examples. A very small number failed to make the link between costs and the level of output.

[CER 2018 HL and OL] 7 4. What can current and future students and their teachers learn from this? During the learning: • Accounting should be studied for understanding. There are several synoptic topics in this subject such as depreciation, revaluation, bad debts and bank reconciliation. Teachers should provide opportunities for students to apply the knowledge and skills acquired in a wide variety of contexts across the entire Accounting syllabus. • Teachers should provide opportunities for students to practise analysing data with emphasis on decision-making and communication of conclusions arrived at as a result of analysis. • Students should get into the habit of showing all supporting work as this allows them to check back for errors and mistakes and helps to ensure accuracy.

[CER 2018 HL] Rank Average Rank order in Attempt rate order by mark, out of Question average mark Topic (% attempts) attempt question total as % rate (and as %) 1 63.6 2 89 (74%) 1 Manufacturing Account Depreciation of Fixed 2 30.8 7 43 (72%) 2 Assets 3 29.6 8 37 (62%) 3 Incomplete Records 4 10.5 9 21 (35%) 9 Service Firm 5 67.1 1 61 (61%) 4 Interpretation of Accounts 6 62.8 3 54 (54%) 6 Published Accounts Correction of Errors and 7 62.6 4 58 (58% 5 Suspense Account Stock Valuation and 8 54.6 5 48 (60%) 7 Product Costing 9 35.4 6 42 (53%) 8 Flexible Budgeting Table 11: attempt rate and average mark for each question, Higher Level Accounting

[CER 2011 OL] Table 3: Attempt frequency and average marks per question Average Average Ranking % Popularity Percentage Question Marks Topic Mark of Uptake Ranking Mark Earned Marks Earned Financial Section 1 Accounting Departmental 1 120 68% 3 73 61% 4 Accounts Debtors and Creditors 2 60 21% 7 38 63% 3 Control Accounts Depreciation and 3 60 Revaluation 14% 8 40 67% 2 of Fixed Assets Farm 4 60 11% 9 33 55% 7 Accounts Financial Section 2 Accounting Interpretation 5 100 85% 2 59 59% 5 of Accounts Club 6 100 30% 6 58 58% 6 Accounts Cash Flow 7 100 88% 1 78 78% 1 Statement Management Section 3 Accounting Absorption 8 80 60% 4 47 59% 5 Costing Cash 9 80 39% 5 50 63% 3 Budgeting

[CER 2011 OL] 7 Question 3: Depreciation and Revaluation of Fixed Assets (60 marks) Attempt Frequency: 14% Average Mark: 40 (67%)

[CER 2011 OL] • a number of candidates omitted the dates in all accounts • the Buildings Account was generally well done but candidates used the word purchases instead of bank and omitted the revaluation; the word building was used instead of disposal in the details column; a number of candidates completed the account for one year only • there was a complete reversal of entries in the Provision for Depreciation Account, even though the Buildings Account was completed correctly; the depreciation charge to the Profit and Loss Account was incorrect in some cases, and the revaluation and disposal were omitted • there was a complete reversal of entries in the Buildings Disposal Account; candidates used the word balance instead of profit and loss; the buildings figure €240,000 was omitted by some candidates • some candidates omitted the Revaluation Reserve Account.

[CER 2011 OL] • omission of the words increase or decrease in the reconciliation statement • the figure for depreciation was incorrect or omitted • the figure for taxation given by candidates was €38,000, rather than the amount actually paid, €23,000 • the issuing of shares was subtracted rather than added • the debentures were added instead of subtracted.

[CER 2011 HL] • patent write off was incorrect • incorrect figure for sales due to incorrect treatment of sale or return • incorrect figure for closing stock of finished goods as a result of sale or return • provision for bad debts omitted from the Profit and Loss Account • omission of bad debt written off • incorrect figure for selling expenses due and suspense items • incorrect debenture interest and incorrect accrual • incorrect debtors and creditors figures • incorrect revaluation figure.

[CER 2011 HL] • incorrect figure for purchases of raw materials due to the incorrect treatment of the invoice for goods in transit or completely omitting it from answers • omission of profit on the sale of machinery or incorrectly entered in Profit and Loss Account • incorrect depreciation on plant and machinery • debentures included in ‘Capital and Reserves’ • omission of closing stocks of raw materials and work in progress from the Balance Sheet • direct expenses and overhead expenses were misplaced • VAT was treated incorrectly as a liability • omission of Authorised Capital.

[CER 2011 HL] • incorrect sequence of entries in the Profit and Loss Account • incorrect figures for cost of sales as a result of not including the patent write off • incorrect figures for distribution costs and administrative expenses • incorrect figures for patents amortisation and depreciation of buildings • incorrect figures for debenture interest and investment income.

[CER 2011 HL] • omission of government investment or incorrect figure in part (a) • omission of loan and loan interest due or incorrect figures in part (a) • subscriptions due on 1/1/2010 incorrectly treated as a liability • incorrect profit from the bar as debtors and creditors were not included • incorrectly treating prize bonds as an expense • failure to include wages prepaid in sundry expenses • life membership written off treated incorrectly as an expense • incorrect investment interest and incorrect loan interest in the Income and Expenditure account • omission of the loss on disposal of equipment • incorrect depreciation • omission of prepayments and accruals from the Balance Sheet • subscriptions prepaid on 31/12/2011 incorrectly treated as a current asset.

[CER 2011 HL] • incorrect revaluation reserve figure • omission of goodwill or incorrect figure • incorrect provision for bad debts figure • failure to record the profit on the sale of the vehicle • incorrect treatment of rent and advertising • failure to arrive at the correct final figures on 31/12/2010 • the Stock Account and Profit and Loss Account were not adjusted in August for goods returned • incorrect figures for Share Capital and Share Premium in December • incorrect depreciation on buildings • incorrect entries for rent and advertising in the Profit and Loss Account in December • omission of expenses due at 31/12/2010 • omission of the rent receivable prepayment at 31/12/2010.

[CER 2011 HL] • incorrect calculation of contribution per unit and use of figure in break-even point • commission, 5% of sales, incorrectly included in fixed costs • failure to include the 5% commission for new sales figure when calculating the new contribution • incorrect variable cost used to calculate new profit at the new selling price of €11 in part (c) • failure to round up units • failure to show labels with answers e.g. omitting the word units • sloped straight line instead of steps sketched in the graph • failure to label both axes in the graph.

[CER 2006 OL] Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Departmental Accounts 68% 3 74% 3 2 (60 marks) Depreciation/Revaluation 18% 9 68% 9 3 (60 marks) Service Firm Accounts 21% 7 73% 5 4 (60 marks) Bank Reconciliation 23% 6 70% 7 • Section 2 Financial Accounting (200) 5 (100 marks) Interpretation of Accounts 84% 1 74% 4 6 (100 marks) Incomplete Records 20% 8 69% 8 7 (100 marks) Cash Flow Statement 81% 2 77% 1 Section 3 (80) Management Accounting 8 (80 marks) Cost Vol. Profit (Marginal) 63% 4 76% 2 9 (80 marks) Cash Budgeting 39% 5 71% 6

[CER 2006 OL] • total reversal of entries in the respective accounts • omission of a revaluation account • omission of revaluation entries in Buildings and Provision Accounts • preparation of accounts for only one year • non-recognition of profit on disposal • incorrect depreciation in 2005.

[CER 2006 OL] • omission of depreciation • omission of the words increase or decrease in the reconciliation statement • inclusion of dividends due and taxation due rather than amounts paid • cash flows entered under incorrect heading • incorrect increase in cash.

[CER 2006 HL] The areas that caused most difficulty and consequent loss of marks were: • incorrect figure for purchases as a result of payment for delivery van and goods in transit • incorrect write off for patents • incorrect figure for salaries and general expenses • incorrect depreciation on buildings and delivery vans • omission of loss on sale of delivery van or incorrect figure • incorrect figure for provision for bad debts • incorrect figure for mortgage interest and mortgage interest due • incorrect figure for discount • incorrect figure for delivery vans • incorrect figure for investment income and investment income due • incorrect figure for mortgage interest due • incorrect figure for VAT • incorrect revaluation reserve. 20 Question 2: Farm Accounts

[CER 2006 HL] When marks were lost, they were lost for the following reasons: • omission of depreciation or incorrect depreciation • incorrect figure for profit on sale of machinery or omission of this item • omission of the word ‘increase’ in the reconciliation statement • inclusion of dividends due and taxation due rather than amounts paid • omission or misplacement of Government Securities • entering of cash flows under incorrect heading • incorrect decrease in cash 21 • incorrect net debt €67,800.

[CER 2006 HL] When marks were lost it was mostly as a result of: • incorrect sequence of entries in the Profit and Loss Account • incorrect figure for cost of sales • incorrect order and figures for distribution costs and administrative costs • incorrect figure for patents amortised and depreciation • incorrect figures for dividends paid and dividends proposed • incorrect figures for debenture interest and investment income.

[CER 2006 HL] The areas that caused most difficulty, with consequent loss of marks, were: • incorrect revaluation reserve figure • incorrect depreciation on land and buildings • omission of goodwill • incorrect charge for insurance • omission of insurance prepayment at 31/12/2005 • incorrect transfer to profit and loss and current liability for rent received • incorrect interim dividend and incorrect entry in share capital account • failure to arrive at the correct final figures for bank and profit and loss.

[CER 2003 OL] When marks were lost, they were lost for the following reasons: • failure to apportion carriage, wages and salaries • returns in and returns out were confused • incorrect figure for advertising prepaid • incorrect figure for interest as well as failure to provide for interest due • incorrect treatment of provision for bad debts • incorrect treatment of drawings • incorrect figure for depreciation on office equipment • commission and discount incorrectly treated as expenses • term loan incorrectly treated as part of capital

[CER 2003 OL] When marks were lost, they were lost for the following reasons: • omission of depreciation. • omission of the words increase or decrease in the reconciliation statement. • incorrect cash inflow from operating activities. • including 2002 dividends due and taxation due rather than amounts paid. • cash flows entered under incorrect heading. • incorrect increase in cash.

[CER 2003 HL] The order of popularity in answering and percentage marks and rankings per question were as follows in the sample 20 returns: Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Accounts of Sole Trader 54% 4 76% 1 2 (60 marks) Published Accounts 15% 9 63% 9 3 (60 marks) Debtors Control Account 41% 6 75% 3 4 (60 marks) Revaluation of Fixed 34% 7 70% 6 Assets Section 2 (100) Financial Accounting 5 (100 marks) Interpretation of Accounts 51% 5 64% 8 6 (100 marks) Service Company 63% 3 71% 5 Accounts 7 (100 marks) Incomplete Records 85% 1 76% 2 Section 3 (80) Management Accounting 8 (80 marks) FIFO and Product Costing 26% 8 66% 7 9 (80 marks) Flexible Budgeting 70% 2 74% 4

[CER 2003 HL] • incorrect figure for purchases as a result of payment for the delivery van • incorrect figure for closing stock due to incorrect treatment of damaged stock • incorrect write off for patents • incorrect figure for insurance • incorrect depreciation on buildings • incorrect depreciation on delivery vans • omission of loss on sale of delivery vans • incorrect figure for provision for bad debts • incorrect figure for mortgage interest • incorrect figure for discount • incorrect figure for delivery vans • incorrect figure for investment income • incorrect figure for mortgage interest due • incorrect figure for VAT through incorrect treatment of VAT on new warehouse • incorrect revaluation reserve

[CER 2003 HL] • incorrect sequence of entries in the profit and loss account Accounting - Chief Examiner’s Report 14 • incorrect figures for administrative costs and cost of sales • incorrect figures for distribution costs • incorrect figures for patent and depreciation • incorrect figures for dividends paid and dividends proposed • incorrect figures for debenture interest and investment income • omission of part (b) or poor attempts. Limited understanding of this area

[CER 2003 HL] • incorrect opening balance in provision for depreciation account • incorrect transfer from buildings account to disposal account • incorrect depreciation charged to profit & loss account • incorrect transfers from buildings and provision accounts to revaluation reserve account • omission of transfers from revaluation account to revenue reserve account • omission of revenue reserve account

[CER 2003 HL] Accounting - Chief Examiner’s Report 16 • incorrect figure for customers fees • incorrect profit from shop • incorrect figure for light & heat • loan interest either omitted or incorrect figure used • incorrect depreciation • incorrect figure for bank • incorrect revaluation reserve • omission of prepayments and accruals

[CER 2003 HL] The steady decline in the numbers taking this subject since 1991 has continued this year, with an overall reduction of 371 (-5.2%), the vast majority of these at Ordinary Level. The performance of the diminishing band of candidates at Higher Level has continued to improve, resulting in the best ever results this year. If the average marks earned in the most popular combination of questions, viz. questions 1, 6, 7 and 9 are combined, they would total 297 marks, or almost a B2 Grade.

[CER 2000 OL] When marks were lost, they were lost for the following reasons: • failure to apportion carriage, wages and salaries • returns in and returns out were confused • incorrect figure for advertising due • incorrect figure for interest as well as failure to provide for interest due • incorrect treatment of provision for bad debts • incorrect treatment of drawings • incorrect figure for depreciation on office equipment. • commission received and discount received incorrectly treated as expenses • term loan incorrectly treated as part of capital 2 Question 2: Club Accounts This was seventh in the popularity list, but the most popular of the sixty mark questions with an uptake of 22%. The average mark gained was 41 or 68% of total marks. In general the question was well answered apart from part (c) which was often not attempted.

[CER 2000 OL] In the income and expenditure account, marks were lost through: • failure to adjust general expenses, particularly expenses due on 1 January 1999 • incorrect bar profit because of omission of creditors and payments to creditors when calculating purchases • incorrect depreciation figure for equipment • confusion of subscriptions due and prepaid

[CER 2000 OL] When marks were lost, they were lost for the following reasons: • omission of depreciation • incorrect cash inflow from operating activities • including 1999 dividends due and taxation due rather than amounts paid • cash flows entered under incorrect heading • incorrect decrease in cash

[CER 2000 HL] The areas that caused most difficulty and consequent loss of marks were: • incorrect figure for purchases as a result of delivery van: • incorrect figure for general expenses due to ESB bill • incorrect figure for closing stock due to net realisable value • incorrect write off for patents • incorrect depreciation on buildings • incorrect depreciation on delivery vans • omission of loss on sale of delivery vans • incorrect figure for provision for bad debts • incorrect ordinary dividend • incorrect debtors due to bad debt • incorrect figure for creditors due to error in bank account • incorrect figure for bank • incorrect revaluation reserve

[CER 2000 HL] The areas that caused most difficulty resulting in loss of marks were: • incorrect figure for medical insurance scheme • incorrect figure for income from private patients • omission of loss on disposal of equipment • incorrect figure for cost of medicines • interest due either omitted or incorrect figure used • omission of amount due from private patients • incorrect figure for bank

[CER 2000 HL] When marks were lost it was mostly as a result of: • incorrect sequence of entries in the Profit and Loss Account • incorrect figures for distribution costs and cost of sales • incorrect figures for patents, depreciation and revaluation reserve • omission of part (b) or poor attempts. Little understanding of term “audit”

[CER 2000 HL] Question 9: Cash Budgeting This question was fifth in the popularity list with an uptake of 46%. The average mark gained was 48 or 60% of total marks. There were many variations in the presentation of the budget but generally it was well answered. The budgeted income statement posed difficulties for all except the high scoring candidates. Most candidates had little difficulty with the sales figures but only the better prepared candidates produced the correct purchases figures. When marks were lost it was mostly as a result of: • omission of opening cash balance and incorrect closing cash balance • incorrect loan repayment and interest • incorrect monthly rent • incorrect opening and closing stocks • incorrect rates, interest and depreciation.
