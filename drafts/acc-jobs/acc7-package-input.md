# acc7 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc7-s1`: "Debtors and creditors control accounts", code ACC7.1, syllabusRef "8.3.3"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc7-s1` | Debtors and creditors control accounts | §1–§6 |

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
| K8 | Debtors and creditors control accounts | Control account in T-form with opening balances, totals from the books of first entry, contra, closing balances; schedule of debtors/creditors |

## Outline section

### acc7 — Control accounts [8.3.3]

**SimpleStudy:** unit 6 "Control Accounts" (same name).
**Exam:** H 2016 Q2, 2019 Q2, 2021 Q4, 2023 Q3, 2025 Q2, 2026 Q4; O 2016 Q2, 2018 Q2, 2023 Q4,
2025 Q2. Control accounts also appear inside Incomplete Records (O 2015 Q7, 2020 Q7, 2024 Q7).

**§1 The functions of control accounts**
- **Syllabus:** [8.3.3 I1] The functions of control accounts. [8.3.3 C1] Understand the need for
  control and the importance of information relating to debtors and creditors being available
  quickly and easily, particularly as a business expands.
- **Cover:** a control account as a total account (total debtors, total creditors), an
  independent check on the accuracy of the individual accounts in the debtors and creditors
  ledgers (guidelines 5.5); growth makes totals more useful. Assumed knowledge: acc3 §2–§3,
  individual debtor and creditor accounts.

**§2 Where the information comes from**
- **Syllabus:** [8.3.3 C2] Be clear about where information for control accounts comes from.
- **Cover:** totals come from the books of first entry and the nominal ledger (sales day book,
  sales returns, cash book, journal), not from adding or analysing individual debtors' accounts
  (guidelines 5.5); table "item, source book, side of the control account".

**§3 Entries in the control accounts; credit sales and credit purchases**
- **Syllabus:** [8.3.3 C3] Be able to make entries in debtors and creditors control accounts from
  given information. [8.3.3 C4] Be able to find credit sales and credit purchases through control
  accounts.
- **Cover:** the debtors control account entries (opening balance, credit sales, cash received,
  discount allowed, returns inwards, bad debts, closing balance) and the creditors control account
  (mirror); the missing figure as the balancing item, giving credit sales or credit purchases
  (K8). Layout: T-account with opening and closing balances.

**§4 Opening and closing debit and credit balances**
- **Syllabus:** [8.3.3 C5] Understand how debtor and creditor control accounts may have both
  opening and closing debit and credit balances and how these arise.
- **Cover:** a credit balance in the debtors control account (overpayment, returns after payment)
  and a debit balance in the creditors control account (overpayment to a supplier); how to place
  them on the correct side at the start and end; presenting both on the balance sheet. Layout:
  control account with both debit and credit balances shown.

**§5 Contra entries**
- **Syllabus:** [8.3.3 C6] Understand contra entries: how they arise and how to enter relevant
  information into the accounts.
- **Cover:** one party who is both debtor and creditor, set-off of balances; entry in both control
  accounts (debtors control credit, creditors control debit) and in the individual ledger
  accounts. Layout: the two control accounts side by side with the contra entry.

**§6 Reconciling total debtors or creditors with the control account [HL]**
- **Syllabus:** [8.3.3 C7] [HL] Be able to reconcile total debtors or creditors with control
  account balances.
- **Cover:** schedule of debtors (or creditors) total versus control account balance; differences
  caused by errors in individual accounts or in totals; corrected schedule and corrected control
  account that agree. Layout: reconciliation statement "Balance per schedule ... adjustments ...
  balance per control account".

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 5 questions at both Higher and Ordinary level. The ability to apply the accruals concept, the dual-aspect/double-entry concept, the prudence concept and the realisation concept was required throughout the examination paper. Differentiation between levels was achieved by having different levels of complexity and depth of treatment in the application of Accounting conventions, principles and concepts in the examination questions. At Higher level, in Question 1, Manufacturing Accounts, many candidates successfully applied the realisation concept through adjustment (ii) in dealing with goods sold on a sale or return basis. Answers were of a very high standard. Question 7 (a), Correction of Errors and Suspense Account, required an in depth knowledge of the double-entry system of bookkeeping, a fundamental accounting concept. Candidates demonstrated a reasonably good knowledge of this concept, but difficulties arose in the treatment of the car lift as a purchase of goods for resale rather than equipment. The treatment of VAT showed a major improvement on a previous question on this topic. In Question 8 (a) (iii), candidates showed excellent understanding regarding the valuation of stock but most were then unable to apply this knowledge to the concept of prudence as required in the question. Candidates at Ordinary level demonstrated a reasonably good level of ability with the accruals concept in Question 1, Final Accounts of a Sole Trader, in dealing with the adjustment for insurance. It was correctly entered in the profit and loss account, but consequently transferred the insurance to the balance sheet as a current asset and not linked to drawings as required. Many candidates struggled to deal with Control Accounts in Question 2, which required knowledge of double-entry bookkeeping. They were unable to identify which items should be included in a Control Account and frequently entered opening balances on the incorrect sides of the accounts. There were extremes in the standard of answers for Question 4, Tabular Statements, where candidates had to deal with both double-entry bookkeeping and the accruals concept. Well-prepared candidates had little difficulty in correctly completing the tabular statement. Other candidates were not able to produce work of sufficient merit to be awarded marks. Some simply transcribed the asset and liability balances given in the question, showing no appreciable level of understanding.

[CER 2018 OL] 12 Rank Average Rank order in Attempt rate order by mark, out of Question average mark Topic (% attempts) attempt question total as % rate (and as %) Final Accounts of a Sole 1 75 2 78 (65%) 1 Trader Debtors and Creditors 2 20 5 33 (55%) 8 Control Accounts Bank Reconciliation 3 20 5 38 (63%) 7 Statement 4 9 7 33 (55%) 8 Tabular Statement 5 80 1 56 (56%) 4 Interpretation of Accounts 6 80 1 73 (73%) 2 Cash Flow Statement 7 18 6 48 (48%) 6 Accounts of a Service Firm 8 56 3 61 (76%) 3 Marginal Costing 9 44 4 57 (71%) 5 Cash Budgeting Table 12: attempt rate and average mark for each question, Ordinary Level Accounting

[CER 2011 OL] Table 3: Attempt frequency and average marks per question Average Average Ranking % Popularity Percentage Question Marks Topic Mark of Uptake Ranking Mark Earned Marks Earned Financial Section 1 Accounting Departmental 1 120 68% 3 73 61% 4 Accounts Debtors and Creditors 2 60 21% 7 38 63% 3 Control Accounts Depreciation and 3 60 Revaluation 14% 8 40 67% 2 of Fixed Assets Farm 4 60 11% 9 33 55% 7 Accounts Financial Section 2 Accounting Interpretation 5 100 85% 2 59 59% 5 of Accounts Club 6 100 30% 6 58 58% 6 Accounts Cash Flow 7 100 88% 1 78 78% 1 Statement Management Section 3 Accounting Absorption 8 80 60% 4 47 59% 5 Costing Cash 9 80 39% 5 50 63% 3 Budgeting

[CER 2011 OL] Question 2: Debtors and Creditors Control Accounts (60 marks) Attempt Frequency: 21% Average Mark: 38 (63%)

[CER 2011 OL] • opening balances on the incorrect side • discount allowed, received and disallowed were confused; discount disallowed was entered in both the debtors and creditors control accounts • confusing bills payable accepted, and bills receivable issued • incorrect treatment of the contra item.

[CER 2011 HL] This question was the least popular of the 60 mark questions. The average mark achieved was the same as the mark achieved in Question 1. The high average mark indicates that the majority of candidates who attempted this question had a very good understanding of Control Accounts. A significant number of candidates gained marks in excess of 50 whilst many earned full marks. The adjusted control account was a better source of marks than the adjusted schedule of debtors. Some candidates failed to enter labels to their figures in both the control account and schedule, consequently losing marks.

[CER 2011 HL] • reversal of entries in the control account • adding instead of subtracting items in the schedule • some items treated as debit and credit • incorrect figure for interest • incorrect treatment of cash sales • restocking charge incorrectly treated or incorrect figure entered • incorrect figure for the bad debt recoverable • incorrect final balance in the adjusted schedule of debtors.

[CER 2011 HL] Part (c) was either poorly answered or omitted by many candidates. However, a number of better performing candidates did gain full marks by clearly explaining the importance of control accounts. A significant number of candidates were unable to state which books of first entry are used in the production of Debtors Control Accounts.

[CER 2006 OL] This question was by far the least popular of the 100 mark questions and second last in the overall popularity list, with an attempt rate of 20%. The overall return was also on the low side with an average mark of 69, or 69% of total marks, the second lowest return of all the questions in the paper. Some candidates omitted the control accounts.

[CER 2006 OL] Part (a) was generally well answered with full marks being often achieved. However, some candidates included cash sales in the control account and included them again when computing total sales. The same type of error was seen in the computation of total purchases. In part (b), a frequent error was the treatment of commission received as an expense and rent paid as a gain. Another common error was the omission of expenses due €610 on 1st January, 2005 and

[CER 2003 HL] The order of popularity in answering and percentage marks and rankings per question were as follows in the sample 20 returns: Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Accounts of Sole Trader 54% 4 76% 1 2 (60 marks) Published Accounts 15% 9 63% 9 3 (60 marks) Debtors Control Account 41% 6 75% 3 4 (60 marks) Revaluation of Fixed 34% 7 70% 6 Assets Section 2 (100) Financial Accounting 5 (100 marks) Interpretation of Accounts 51% 5 64% 8 6 (100 marks) Service Company 63% 3 71% 5 Accounts 7 (100 marks) Incomplete Records 85% 1 76% 2 Section 3 (80) Management Accounting 8 (80 marks) FIFO and Product Costing 26% 8 66% 7 9 (80 marks) Flexible Budgeting 70% 2 74% 4

[CER 2003 HL] This question was the most popular of the 60 mark questions and sixth in the overall popularity list with an uptake of 41%. The average mark gained was 45 or 75% of total marks. It was the third best answered question overall. The higher scoring candidates gained marks in the high fifties and a sizeable number gained full marks. The adjusted Debtors’ Ledger control account was a more regular source of marks than the adjusted Schedule of Debtors.

[CER 2003 HL] • reversal of entries in the control account • adding instead of subtracting in the schedule • incorrect figure for interest • incorrect treatment of dishonoured cheque • incorrect treatment of cash sales • restocking charge incorrectly treated or use of incorrect figure • incorrect final balance

[CER 2000 OL] Question 6: Bank Reconciliation Statement and Control Accounts This was fifth in the popularity list and least popular of the 100 mark questions with an uptake of 48%. The average mark gained was 66 or 66% of total marks. In general the question was well answered and candidates received a good return for their work. The adjusted bank account was in general well answered with some candidates gaining full marks.

[CER 2000 OL] The control accounts were a mixture of well answered accurate presentations by some and hit or miss attempts by others. In general, most candidates received a fair return for their efforts. The better prepared candidates gained very high marks but many of the others either reversed entries within the accounts or treated debtor entries as creditor entries.

[CER 2000 HL] Question 4: Creditors’ Control Account This question was the second most popular of the 60 mark questions and seventh in the overall popularity list with an uptake of 42%. The average mark gained was 45 or 75% of total marks. It was the second best answered question overall. The higher scoring candidates gained marks in the high fifties and a sizeable number gained full marks. The adjusted control account was a better source of marks than the adjusted schedule of creditors.

[CER 2000 HL] The areas that caused most difficulty and consequently caused loss of marks were: • reversal of entries in the control account • adding instead of subtracting in the schedule • incorrect figure for interest • incorrect treatment of cash purchases • restocking charge incorrectly treated or use of incorrect figure • incorrect final balance
