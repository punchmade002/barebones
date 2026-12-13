# acc6 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc6-s1`: "Bank reconciliation", code ACC6.1, syllabusRef "8.3.2"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc6-s1` | Bank reconciliation | §1–§5 |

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
| K7 | Bank reconciliation | Updated cash book (bank account) with balancing figure, then reconciliation statement from the bank statement balance to the cash book balance |

## Outline section

### acc6 — Bank reconciliation statements [8.3.2]

**SimpleStudy:** no matching unit.
**Exam:** O 2015 Q3, 2018 Q3, 2022 Q3, 2024 Q3. Higher Level: no standalone question; bank
reconciliation items appear as adjustments in Q1 (for example H 2022 Q1A "credit transfer received",
"cheque not presented").

**§1 What a bank reconciliation is and why differences arise**
- **Syllabus:** [8.3.2 I1] What is it and why is it prepared? [8.3.2 C1] Understand how differences
  in bank information and business information arise and hence the need for bank reconciliation
  statements.
- **Cover:** the bank statement (the bank's record) versus the bank account in the cash book (the
  firm's record); reasons for differences: timing and omissions. Useful to anyone with a current
  account (guidelines 5.4). Assumed knowledge: acc3 §2–§3, cash book and lodgement book/cheques
  journal.

**§2 Comparing the bank statement and the bank account**
- **Syllabus:** [8.3.2 I2] The comparison of bank statement and bank account to identify
  discrepancies. [8.3.2 C2] Be able to compare bank statement and bank account.
- **Cover:** tick-off method: bank statement debit column against cheques journal credits; credit
  column against lodgements; unticked entries explain the difference (guidelines 5.4); the
  categories: outstanding (unpresented) cheques, lodgements not yet credited, items on the
  statement not in the books, errors. Layout: two-column list of unticked items.

**§3 Bringing the bank account up to date; errors by the bank and by the business**
- **Syllabus:** [8.3.2 I3] The bringing of the bank account up to date. [8.3.2 C3] Be able to
  enter missing information into each. [8.3.2 C4] Be able to deal with errors made by bank and by
  business.
- **Cover:** items on the statement not recorded by the firm: interest, bank charges, cheque
  book, standing orders, direct debits, credit transfers, dishonoured cheques, direct payments
  into the account, dividends and interest received; adjusting the cash book for them and for the
  firm's own errors of addition, subtraction, omission or wrong entry; bank errors dealt with in
  the reconciliation statement, not the cash book. Layout: updated bank account (K7) with the
  corrected balance.

**§4 Preparing the bank reconciliation statement**
- **Syllabus:** [8.3.2 I4] The preparation of the bank reconciliation statement. [8.3.2 C5] Be
  able to prepare a bank reconciliation statement.
- **Cover:** the statement contains only items not yet recorded by the bank: unpresented cheques,
  lodgements not credited, bank errors (guidelines 5.4); start from the bank statement balance and
  end at the updated cash book balance (or the reverse); overdraft versus credit balance
  (adjust the sign). Layout: statement "Balance per bank statement ... add/less ... balance per
  cash book" (K7); checked by agreeing the final figure with §3.

**§5 What the reconciliation reveals [HL]**
- **Syllabus:** [8.3.2 C6] [HL] Show an understanding of the information revealed by this
  process.
- **Cover:** what the reconciliation tells a business (true cash position, errors, unrecorded
  charges, delayed cheques, possible fraud, the cash balance to show in the balance sheet);
  written comment on the figures. The syllabus prints this as "(HE)"; see Appendix A.

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 3.1 Recall and demonstrate a knowledge of syllabus content Candidates at both levels were required to show recall and demonstrate a knowledge of syllabus content over a range of questions. For example, opportunities for this were provided in Question 5 (a) at both Higher and Ordinary level. This part of the question was very well handled indicating a very high standard and quality of knowledge of accounting ratios across the full cohort of candidates. There was evidence to show that the majority of candidates had learned the required formulas for calculating the accounting ratios. At Higher level, Question 5 (a) (i) required candidates to calculate cash purchases. While the majority of candidates knew the correct formula for the period of credit received from trade creditors, some struggled with the further work necessary to complete the calculation and were unable to calculate the figure for total purchases, which was ultimately used to find the cash purchases. When questions have numerical answers, the inclusion of appropriate units and symbols – such as percentages symbols, units of time, and so on – demonstrates that candidates know what the figures represent rather than simply recalling the formulas. A small number of candidates failed to include these with the figures. At Ordinary level, there was good evidence of recall and knowledge of most formulas in Question 5 (a). However, in Question 5 (c) some candidates confused the current ratio with the acid test ratio, showing that they did not know that the closing stock figure was required for the correct calculation of the acid test ratio. In Question 3, a majority of candidates demonstrated very good knowledge of bank reconciliation by correctly completing the adjusted bank account but then failed to fully adjust the bank statement as they could not identify the correct opening balance for the statement. Candidates provided very high quality responses for the benefits of preparing cash budgets in Question 9 (c), showing excellent knowledge of syllabus content.

[CER 2018 HL and OL] 7 4. What can current and future students and their teachers learn from this? During the learning: • Accounting should be studied for understanding. There are several synoptic topics in this subject such as depreciation, revaluation, bad debts and bank reconciliation. Teachers should provide opportunities for students to apply the knowledge and skills acquired in a wide variety of contexts across the entire Accounting syllabus. • Teachers should provide opportunities for students to practise analysing data with emphasis on decision-making and communication of conclusions arrived at as a result of analysis. • Students should get into the habit of showing all supporting work as this allows them to check back for errors and mistakes and helps to ensure accuracy.

[CER 2018 OL] 12 Rank Average Rank order in Attempt rate order by mark, out of Question average mark Topic (% attempts) attempt question total as % rate (and as %) Final Accounts of a Sole 1 75 2 78 (65%) 1 Trader Debtors and Creditors 2 20 5 33 (55%) 8 Control Accounts Bank Reconciliation 3 20 5 38 (63%) 7 Statement 4 9 7 33 (55%) 8 Tabular Statement 5 80 1 56 (56%) 4 Interpretation of Accounts 6 80 1 73 (73%) 2 Cash Flow Statement 7 18 6 48 (48%) 6 Accounts of a Service Firm 8 56 3 61 (76%) 3 Marginal Costing 9 44 4 57 (71%) 5 Cash Budgeting Table 12: attempt rate and average mark for each question, Ordinary Level Accounting

[CER 2006 OL] Question Topic % Uptake Popularity % Earned Ranking Section 1 (120) Financial Accounting 1 (120 marks) Departmental Accounts 68% 3 74% 3 2 (60 marks) Depreciation/Revaluation 18% 9 68% 9 3 (60 marks) Service Firm Accounts 21% 7 73% 5 4 (60 marks) Bank Reconciliation 23% 6 70% 7 • Section 2 Financial Accounting (200) 5 (100 marks) Interpretation of Accounts 84% 1 74% 4 6 (100 marks) Incomplete Records 20% 8 69% 8 7 (100 marks) Cash Flow Statement 81% 2 77% 1 Section 3 (80) Management Accounting 8 (80 marks) Cost Vol. Profit (Marginal) 63% 4 76% 2 9 (80 marks) Cash Budgeting 39% 5 71% 6

[CER 2006 OL] The adjusted bank account (a) was well answered with some candidates gaining full marks. The bank reconciliation statement was not as well answered, as some candidates had difficulty selecting the correct entries to be included in this statement. The candidates who did not perform well either ignored this statement, or were so confused in their answers that they merited very few marks. A sizeable number merely reproduced both the bank account and the bank statement and made a few adjustments.

[CER 2003 OL] The bank reconciliation statement was not as well answered, as some candidates had difficulty selecting the correct entries for the reconciliation statement. The poorer performing candidates either ignored this statement, or were so confused in their answer that they merited very few marks. A sizeable number merely reproduced both the bank account and the bank statement and made a few adjustments. The better prepared candidates had little difficulty with this section.

[CER 2003 OL] Most common mistakes were in dealing with: • interest received • dishonoured cheque • error €240 on 26th March.

[CER 2003 HL] • reversal of entries in the control account • adding instead of subtracting in the schedule • incorrect figure for interest • incorrect treatment of dishonoured cheque • incorrect treatment of cash sales • restocking charge incorrectly treated or use of incorrect figure • incorrect final balance

[CER 2000 OL] Question 6: Bank Reconciliation Statement and Control Accounts This was fifth in the popularity list and least popular of the 100 mark questions with an uptake of 48%. The average mark gained was 66 or 66% of total marks. In general the question was well answered and candidates received a good return for their work. The adjusted bank account was in general well answered with some candidates gaining full marks.

[CER 2000 OL] The bank reconciliation statement was not as well answered as some candidates had difficulty selecting the entries for the reconciliation statement. The less well prepared candidates either ignored this statement or were so confused that they merited very few marks. A sizeable number merely reproduced both the bank account and the bank statement and made a few adjustments. The better prepared candidates had little difficulty with this section.

[CER 2000 OL] Most common mistakes were in dealing with: • interest received • dishonoured cheque • error £310 on 28th May.
