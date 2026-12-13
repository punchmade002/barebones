# acc12 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc12-s1`: "Company profit and loss account: interest, tax and dividends", code ACC12.1, syllabusRef "8.5.2"
- `acc12-s2`: "Company balance sheet and revaluation", code ACC12.2, syllabusRef "8.5.2"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc12-s1` | Company profit and loss account: interest, tax and dividends | §1–§3 |
| `acc12-s2` | Company balance sheet and revaluation | §4–§5 |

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
| K13 | Company profit and loss account, appropriation and balance sheet (internal) | P&L to net profit, interest, tax, dividends, transfers to reserves, retained profit; vertical balance sheet with share capital, reserves, loan capital |
| K14 | Revaluation of assets (company) | Revaluation account or revaluation reserve entry; adjusted asset account and depreciation on the new value; reserve in the balance sheet |

## Outline section

### acc12 — Final accounts of a limited company [8.5.2]

**SimpleStudy:** unit 1 "Final Accounts".
**Exam:** Q1 company (A) or (B) in most years: H 2015, 2016, 2018, 2019, 2021B, 2022A/B, 2023B,
2024A/B, 2025B, 2026A/B; O Q1 or Q1B in 2016, 2017, 2019, 2020, 2021B, 2022A, 2023B, 2024 Q1B,
2025A, 2026B; "Company Profit and Loss" standalone O 2016 Q3, 2020 Q2, 2024 Q4. Revaluation also
in H 2019 Q3 and 2022 Q4.

**§1 Legal requirements to produce company accounts**
- **Syllabus:** [8.5.2 C1] Be aware of the legal requirements to produce company accounts.
- **Cover:** a company is required to prepare, file and in some cases publish final accounts;
  directors' responsibility; internal accounts versus published accounts (acc13). Assumed
  knowledge: acc11. At Ordinary Level, keep it to a short statement.

**§2 The company profit and loss account and the layout of headings**
- **Syllabus:** [8.5.2 I3] The preparation of company (internal) financial statements. The layout
  of the accounts, with special reference to the grouping of items in the financial statements.
  [8.5.2 C2] Be able, at appropriate levels of ability, to prepare trading, profit and loss
  accounts for limited companies and present them in an acceptable format. [8.5.2 C4] Be able to
  see and understand the relationship between the various headings in financial statements.
- **Cover:** trading account, then profit and loss account with expenses grouped (administration,
  selling and distribution, financial), gains, operating profit, debenture and mortgage
  interest, profit before tax, tax, profit after tax; appropriation (dividends, transfers to
  reserves) to retained profit carried to the balance sheet (K13); how a heading in one statement
  feeds another (retained profit to reserves; tax charge to creditors; depreciation to fixed
  assets). Layout: vertical P&L and appropriation account with the grouping.

**§3 Dividends and taxation**
- **Syllabus:** [8.5.2 I2] The accounting procedure for the treatment of dividends and taxation.
- **Cover:** corporation tax computed from given data (a percentage of profit or a given amount)
  charged to the P&L and shown as a current liability; dividends on preference and ordinary shares
  (paid, proposed, interim and final); proposed dividend as a current liability; dividend per share
  from issued shares (forward to acc22). Layout: appropriation account and balance sheet extract.

**§4 The company balance sheet in vertical format**
- **Syllabus:** [8.5.2 C3] Be able, at appropriate levels of ability, to prepare balance sheets
  for limited companies and present them in vertical format for internal purposes.
- **Cover:** fixed assets (cost / acc dep / NBV), current assets, current liabilities (including
  tax and proposed dividend), net current assets, long-term liabilities (debentures, loans), net
  assets, financed by share capital, reserves, retained profit (K13). Layout: vertical internal
  balance sheet. Q1 may carry a short related theory element (guidelines 5.8).

**§5 Revaluation of assets in a company**
- **Syllabus:** [8.5.2 I1] The accounting procedure for the revaluation of assets.
- **Cover:** upward revaluation of land and buildings: asset account increased, revaluation
  reserve credited (a capital reserve, not distributable as profit); depreciation on the new
  value after revaluation; balance sheet before and after (K14). Layout: asset and revaluation
  reserve accounts; balance sheet extract. Assumed knowledge: acc5 §5.

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 4 3.2 Show an understanding of terminology central to the syllabus In general, there was evidence of reasonably good levels of understanding of terminology central to the Accounting syllabus. At Higher level, this was evident in Question 2 (d) (i), where candidates demonstrated a clear understanding of the term depreciation, although some omitted ‘fixed assets’ from the definition. Question 2 (d) (ii) required candidates to distinguish between the straight line method of depreciation and the reducing balance method of depreciation. Good explanations were provided for each method, but the command word ‘distinguish’ required more than a simple definition of each, and significant numbers of candidates did not provide a comparison of the two methods. This was also evident in Question 9 (c) (i), as many candidates simply provided a definition of both contribution and profit when they were required to distinguish between them. In many cases, candidates had successfully calculated both contribution and profit in the previous parts of the question, but were then unable to distinguish between the two terms when asked to do so in this part. In Question 3 (b) (i), a majority of candidates failed to demonstrate a good understanding of the importance of keeping records of amounts taken out of the business as drawings. The importance of double-entry bookkeeping for a business was asked about in Question 3 (b) (ii). This is a fundamental concept of Accounting and yet most candidates were unable to provide good-quality answers. This was despite the fact that they had successfully applied the relevant procedures to the previous part of the question, which required the correct treatment of drawings as well as double-entry bookkeeping. This is a cause for concern regarding learning for understanding. Candidates’ answers to Question 6 (b) showed some evidence of a tendency to reproduce rote-learned information rather than applying their knowledge to the question asked, as a majority of candidates gave a list of the functions of the auditor rather than examining the role in relation to the protection of shareholders, as required in the question. Candidates struggled to provide high-quality responses when asked for the purpose of a suspense account in Question 5 (e). Answers were superficial in nature and lacked the detail required to earn full marks. At Ordinary level, in Question 5 (b), candidates displayed a limited level of understanding of the terms asked in the question, omitting essential elements of the explanations in responses. For debentures, a majority failed to mention that a fixed-rate interest applies to these loans. Tangible fixed assets were confused with intangible fixed assets and explanations were given for ordinary shares rather than ordinary dividend as required. However, a high level of understanding of terminology was evident in Question 8 (g), where candidates provided excellent explanations of fixed costs with relevant examples. A very small number failed to make the link between costs and the level of output.

[CER 2011 OL] Question 1: Departmental Final Accounts of a Limited Company (120 marks) Attempt Frequency: 68% Average Mark: 73 (61%)

[CER 2011 OL] • a number of candidates did not appear to be familiar with the layout of Departmental Final Accounts and omitted either the total column or the department columns • incorrect figures for advertising, and omission of advertising prepaid • omission of debenture interest in the Profit and Loss Account, and omission of interest due in the Balance Sheet • expenses were apportioned using the incorrect basis • the Administration and Selling & Distribution headings were omitted by many candidates.

[CER 2011 OL] • in part (b), many candidates had great difficulty in explaining Ordinary Dividend, making no reference to either profit or ordinary shareholders; the explanation of Capital Employed also caused difficulty for some candidates; the majority of candidates referred to the amount invested in the business but not the components of Capital Employed • in part (c), some candidates confused the acid test ratio with the current ratio; a number of candidates stated that the ratio shows that for every €1 the company owes it has liquid assets of €1.76, but did not develop the point, as required • in part (d), candidates generally compared the Return on Capital Employed for the two years, as required, but made no reference to the return compared with risk free investments.

[CER 2011 HL] • patent write off was incorrect • incorrect figure for sales due to incorrect treatment of sale or return • incorrect figure for closing stock of finished goods as a result of sale or return • provision for bad debts omitted from the Profit and Loss Account • omission of bad debt written off • incorrect figure for selling expenses due and suspense items • incorrect debenture interest and incorrect accrual • incorrect debtors and creditors figures • incorrect revaluation figure.

[CER 2011 HL] • incorrect sequence of entries in the Profit and Loss Account • incorrect figures for cost of sales as a result of not including the patent write off • incorrect figures for distribution costs and administrative expenses • incorrect figures for patents amortisation and depreciation of buildings • incorrect figures for debenture interest and investment income.

[CER 2011 HL] • not multiplying average stock by 2 when calculating opening stock • not adjusting earnings with preference dividend when calculating earnings per ordinary share • using total dividend rather than ordinary dividend when calculating dividend yield • not adjusting earnings with preference dividend when calculating dividend per share • incorrectly using earnings per share (EPS) rather than dividend per share (DPS) to calculate the period to recover value of one share.

[CER 2011 HL] • whether the firm was profitable/unprofitable • whether the firm was liquid or had a liquidity problem • trends over the two years • the sector (construction) and its current difficulties; prospects for the industry • gearing and interest cover • dividend cover.

[CER 2006 OL] • omission of debenture interest in the Profit and Loss Account and omission of interest due in the

[CER 2006 OL] • incorrect calculation of interim dividends • incorrect proposed dividends • incorrect general reserve at 31 Dec. • incorrect profit and loss balance on 31 Dec. • omission of authorised capital in balance sheet. • omission of taxation in balance sheet.

[CER 2006 OL] • omission of depreciation • omission of the words increase or decrease in the reconciliation statement • inclusion of dividends due and taxation due rather than amounts paid • cash flows entered under incorrect heading • incorrect increase in cash.

[CER 2006 HL] When marks were lost, they were lost for the following reasons: • omission of depreciation or incorrect depreciation • incorrect figure for profit on sale of machinery or omission of this item • omission of the word ‘increase’ in the reconciliation statement • inclusion of dividends due and taxation due rather than amounts paid • omission or misplacement of Government Securities • entering of cash flows under incorrect heading • incorrect decrease in cash 21 • incorrect net debt €67,800.

[CER 2006 HL] When marks were lost it was mostly as a result of: • incorrect sequence of entries in the Profit and Loss Account • incorrect figure for cost of sales • incorrect order and figures for distribution costs and administrative costs • incorrect figure for patents amortised and depreciation • incorrect figures for dividends paid and dividends proposed • incorrect figures for debenture interest and investment income.

[CER 2006 HL] When marks were lost it was mostly as a result of: • not deducting credit sales from overall sales when calculating cash sales • not adjusting earnings with preference dividend when calculating earnings per ordinary share • using incorrect dividend per share when calculating the period to recoup the market price • use of incorrect ordinary dividend when calculating dividend yield--some students used total dividend.

[CER 2006 HL] Part (b) of this question was not as well answered as part (a). Candidates displayed a good ability to provide relevant figures but were unable to provide adequate comment on these figures. Not enough information was extracted by many candidates from the given accounts and vital information was omitted, particularly by less well prepared candidates, such as: • trends • sector 23 • market value of share • gearing and interest cover • return to shareholders • dividends and dividend cover.

[CER 2006 HL] The areas that caused most difficulty, with consequent loss of marks, were: • incorrect revaluation reserve figure • incorrect depreciation on land and buildings • omission of goodwill • incorrect charge for insurance • omission of insurance prepayment at 31/12/2005 • incorrect transfer to profit and loss and current liability for rent received • incorrect interim dividend and incorrect entry in share capital account • failure to arrive at the correct final figures for bank and profit and loss.

[CER 2003 OL] When marks were lost, they were lost for the following reasons: • incorrect calculation of interim dividends • incorrect proposed dividends • incorrect general reserve at 31/12/2002

[CER 2003 OL] When marks were lost, they were lost for the following reasons: • omission of depreciation. • omission of the words increase or decrease in the reconciliation statement. • incorrect cash inflow from operating activities. • including 2002 dividends due and taxation due rather than amounts paid. • cash flows entered under incorrect heading. • incorrect increase in cash.

[CER 2003 HL] • incorrect sequence of entries in the profit and loss account Accounting - Chief Examiner’s Report 14 • incorrect figures for administrative costs and cost of sales • incorrect figures for distribution costs • incorrect figures for patent and depreciation • incorrect figures for dividends paid and dividends proposed • incorrect figures for debenture interest and investment income • omission of part (b) or poor attempts. Limited understanding of this area

[CER 2003 HL] • not deducting credit sales from overall sales when calculating cash sales • not adjusting earnings with preference dividend when calculating earnings per ordinary share • not adjusting earnings with preference dividend when calculating dividend cover • use of incorrect ordinary dividend when calculating dividend yield. Some students used total dividend

[CER 2003 HL] Part (b) (Advice on purchasing shares) of this question was not as well answered as part (a). Candidates displayed a good ability to provide relevant figures but were unable to provide adequate comment on these figures. Not enough information was extracted by many candidates from the given accounts and vital information was omitted, particularly by less well prepared candidates, such as: • trends • sector • market value of share • gearing and interest cover • return to shareholders • dividends and dividend cover

[CER 2003 HL] • incorrect drawings figures deducted from expenses • incorrect figures for equipment and investments • omission of goodwill or incorrect figure used • dividends incorrectly treated as income instead of capital introduced • incorrect figure for interest • omission of interest due • incorrect treatment of rates prepaid on 1/1/2002 • incorrect drawings figure • incorrect capital - €320,000 instead of €350,000

[CER 2000 OL] Question 3: Profit and Loss and Balance Sheet of a Limited Company This question was attempted by only 11% of the candidates. The average mark gained was 42 or 70% of total marks. In general the question was well answered particularly by those candidates who changed from higher to ordinary level. It was generally attempted by the better prepared candidates within the group who had opted not to do question 1.

[CER 2000 OL] When marks were lost, they were lost for the following reasons: • incorrect interim dividends • incorrect proposed dividends • incorrect reserve at 31/12/1999 • incorrect Profit and Loss balance on 31/12/1999 • omission of authorised capital in Balance Sheet • omission of taxation in Balance Sheet

[CER 2000 OL] Part (b) in general was not as well answered as part (a). Many candidates had difficulty explaining preference dividend and return on capital employed. However both debentures 2006/2008 and shareholders funds did not present much difficulty.

[CER 2000 OL] When marks were lost, they were lost for the following reasons: • omission of depreciation • incorrect cash inflow from operating activities • including 1999 dividends due and taxation due rather than amounts paid • cash flows entered under incorrect heading • incorrect decrease in cash

[CER 2000 HL] Question 1: Final Accounts of a Limited Company This question was fourth in the popularity list with an uptake of 50%. It was, however, the best answered question, with many candidates scoring over 110 marks. The average mark for this question was 92 marks or 77% of total marks. In most cases work was presented neatly and workings clearly shown. Weaker answers, without workings, lost marks but nevertheless fared better than in the other questions.

[CER 2000 HL] The areas that caused most difficulty and consequent loss of marks were: • incorrect figure for purchases as a result of delivery van: • incorrect figure for general expenses due to ESB bill • incorrect figure for closing stock due to net realisable value • incorrect write off for patents • incorrect depreciation on buildings • incorrect depreciation on delivery vans • omission of loss on sale of delivery vans • incorrect figure for provision for bad debts • incorrect ordinary dividend • incorrect debtors due to bad debt • incorrect figure for creditors due to error in bank account • incorrect figure for bank • incorrect revaluation reserve

[CER 2000 HL] When marks were lost it was mostly as a result of: • not adjusting profit with interest figure when calculating interest cover. • not adjusting earnings with preference dividend £24,000 when calculating earnings per ordinary share • incorrect ordinary dividend when calculating dividend yield. Some students used total dividend

[CER 2000 HL] When marks were lost it was mostly as a result of: • incorrect purchases and sales • incorrect drawings figures deducted from expenses • incorrect figures for furniture, investments and bank • omission of goodwill • dividends incorrectly treated as income instead of capital introduced • incorrect figure for interest • omission of interest due • incorrect treatment of insurance prepaid on 1/1/1999
