# acc3 package input (pre-sliced)

## Subsections (from data.js; use these exactly in the package header line)

- `acc3-s1`: "Source documents, day books, the ledger and the trial balance (incl. computers and spreadsheets, 8.11)", code ACC3.1, syllabusRef "8.3.1, 8.11"
- `acc3-s2`: "Capital and revenue; VAT, PAYE and PRSI", code ACC3.2, syllabusRef "8.3.1, 8.11"

Which numbered items (§) go in which subsection:

| Subsection | Title | Items |
|---|---|---|
| `acc3-s1` | Source documents, day books, the ledger and the trial balance (incl. computers and spreadsheets, 8.11) | §1–§4 |
| `acc3-s2` | Capital and revenue; VAT, PAYE and PRSI | §5–§7 |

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
| K1 | Extract a trial balance | Two columns (debit, credit), totals agree |
| K6 | VAT, PAYE and PRSI ledger accounts | VAT account (sales, purchases, balance due/refundable); wages account with PAYE, PRSI and net pay; creditors in the balance sheet |

## Outline section

### acc3 — Accounting records and double entry [8.3.1, 8.11]

**SimpleStudy:** no matching unit (SimpleStudy starts at Final Accounts; double entry is assumed).
**Exam:** never a standalone question; double entry is tested through Q1 adjustments and ledger
parts of Q2–4 (depreciation, control accounts, suspense). The guidelines call it "an essential
foundation".

**§1 The purpose of accounting records and the steps in accounting**
- **Syllabus:** [8.3.1 I1] Purpose of accounting records. [8.3.1 I2] Steps in accounting.
  [8.3.1 C1] Be aware of the need for accounting records.
- **Cover:** why a business keeps records (profit, tax, control, decisions, users from acc1); the
  accounting cycle from document to final accounts. Assumed knowledge: Junior Cycle Business
  Studies bookkeeping (guidelines 5.7). Layout: a flow diagram of the cycle.

**§2 Source documents and day books (including the journal)**
- **Syllabus:** [8.3.1 I3] Source documents and day books (including journal). [8.3.1 C2] Know
  when source documents are sent and received. [8.3.1 C3] Understand the function of each day
  book.
- **Cover:** invoice, debit note and credit note (guidelines 5.3): who sends and who receives, on
  which transaction; the sales, purchases, sales returns and purchases returns day books and the
  general journal; cash/bank accounts and lodgement book / cheques journal. Layout: ruled day
  book columns with totals posted to the ledger.

**§3 Double entry, the ledger and the trial balance**
- **Syllabus:** [8.3.1 I4] Double-entry bookkeeping and the trial balance. [8.3.1 C4] Be able to
  show an understanding of double-entry bookkeeping and the purpose and limitations of the trial
  balance. [8.3.1 C19] Be able to interpret ledger entries and balances.
- **Cover:** debit and credit rules for assets, liabilities, capital, income and expenses;
  posting from day books to ledger accounts; balancing T-accounts; extracting a trial balance
  (K1); limitations (errors the trial balance does not reveal, forward to acc8); reading a ledger
  account and saying what each entry and balance means. Layout: T-accounts with date, details,
  folio and amount; trial balance with debit and credit columns.

**§4 Computers and spreadsheets in accounting (8.11)**
- **Syllabus:** [8.11 I1] The importance of information technology in the accounting
  environment, with particular emphasis on spreadsheet application in dealing with specific areas
  of the accounting syllabus. [8.11 C1] Have an adequate knowledge of the role of computers and
  information technology in a modern business. [8.11 C2] Be able to use computers to deal with
  specific areas of the syllabus.
- **Cover:** the role of computers and IT in a business's accounting; the spreadsheet as a tool:
  cells, formulas, totals, and where it applies in this course (depreciation schedules, ratio
  tables, cash budgets, break-even tables, final accounts layouts). Layout: a small spreadsheet
  table with formulas shown. The papers 2015–2026 never set this as a question, so keep it short
  and practical; give it at least 8 note blocks by one block per application area.

**§5 Capital and revenue**
- **Syllabus:** [8.3.1 I5] Distinction between capital and revenue. [8.3.1 C5] Understand and be
  able to make the distinction between capital and revenue items. [8.3.1 C6] Understand the
  effect of errors in recording capital and revenue items on the calculation of profit and
  consequently the balance sheet.
- **Cover:** capital versus revenue expenditure and receipts with examples (purchase of a vehicle
  versus its repairs; delivery and installation costs of an asset); effect of treating a capital
  item as revenue (profit understated, assets understated) and the reverse, shown in a before/after
  table of net profit and balance sheet totals. Assumed knowledge: §3; forward to acc5, acc8.

**§6 Value-added tax**
- **Syllabus:** [8.3.1 I6] Value-added tax and statutory deductions. [8.3.1 C7] Understand VAT
  and the basic principles of the appropriate standard.
- **Cover:** VAT as a tax on the final consumer collected by businesses; VAT on sales (output),
  VAT on purchases (input), the basic rules of SSAP 5 as the guidelines put it ("the basic rules
  of SSAP 5 VAT", guidelines 5.3); VAT in the day books and VAT account (K6); VAT is not an
  expense or income of the business. Rates are given in questions; do not state rates in the
  notes without a current source.

**§7 PAYE and PRSI**
- **Syllabus:** the statutory deductions named in 8.3.1 I6 (placed in §6); no new bullet.
- **Cover:** PAYE and PRSI as statutory deductions from employees' pay, and the employer's
  PRSI as an expense; wages account showing gross pay, deductions and net pay; amounts owed to
  Revenue as creditors in the balance sheet (K6). Entering VAT, PAYE and PRSI in ledger accounts
  is the syllabus bullet placed in acc4 §2; teach the VAT/PAYE/PRSI ledger accounts here and the
  accrual/prepayment/bad-debt accounts in acc4. Layout: wages ledger account and creditors line.

## Chief Examiner's Report paragraphs that mention this chapter's topics

Each paragraph is tagged [CER <year> <level>]. To tell which topic a "Question N" was, see /Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/acc-jobs/cer-question-topics.md. Matching is by keyword, so some paragraphs are about another chapter: use only those really about this one.

[CER 2018 HL and OL] 4 3.2 Show an understanding of terminology central to the syllabus In general, there was evidence of reasonably good levels of understanding of terminology central to the Accounting syllabus. At Higher level, this was evident in Question 2 (d) (i), where candidates demonstrated a clear understanding of the term depreciation, although some omitted ‘fixed assets’ from the definition. Question 2 (d) (ii) required candidates to distinguish between the straight line method of depreciation and the reducing balance method of depreciation. Good explanations were provided for each method, but the command word ‘distinguish’ required more than a simple definition of each, and significant numbers of candidates did not provide a comparison of the two methods. This was also evident in Question 9 (c) (i), as many candidates simply provided a definition of both contribution and profit when they were required to distinguish between them. In many cases, candidates had successfully calculated both contribution and profit in the previous parts of the question, but were then unable to distinguish between the two terms when asked to do so in this part. In Question 3 (b) (i), a majority of candidates failed to demonstrate a good understanding of the importance of keeping records of amounts taken out of the business as drawings. The importance of double-entry bookkeeping for a business was asked about in Question 3 (b) (ii). This is a fundamental concept of Accounting and yet most candidates were unable to provide good-quality answers. This was despite the fact that they had successfully applied the relevant procedures to the previous part of the question, which required the correct treatment of drawings as well as double-entry bookkeeping. This is a cause for concern regarding learning for understanding. Candidates’ answers to Question 6 (b) showed some evidence of a tendency to reproduce rote-learned information rather than applying their knowledge to the question asked, as a majority of candidates gave a list of the functions of the auditor rather than examining the role in relation to the protection of shareholders, as required in the question. Candidates struggled to provide high-quality responses when asked for the purpose of a suspense account in Question 5 (e). Answers were superficial in nature and lacked the detail required to earn full marks. At Ordinary level, in Question 5 (b), candidates displayed a limited level of understanding of the terms asked in the question, omitting essential elements of the explanations in responses. For debentures, a majority failed to mention that a fixed-rate interest applies to these loans. Tangible fixed assets were confused with intangible fixed assets and explanations were given for ordinary shares rather than ordinary dividend as required. However, a high level of understanding of terminology was evident in Question 8 (g), where candidates provided excellent explanations of fixed costs with relevant examples. A very small number failed to make the link between costs and the level of output.

[CER 2018 HL and OL] 5 questions at both Higher and Ordinary level. The ability to apply the accruals concept, the dual-aspect/double-entry concept, the prudence concept and the realisation concept was required throughout the examination paper. Differentiation between levels was achieved by having different levels of complexity and depth of treatment in the application of Accounting conventions, principles and concepts in the examination questions. At Higher level, in Question 1, Manufacturing Accounts, many candidates successfully applied the realisation concept through adjustment (ii) in dealing with goods sold on a sale or return basis. Answers were of a very high standard. Question 7 (a), Correction of Errors and Suspense Account, required an in depth knowledge of the double-entry system of bookkeeping, a fundamental accounting concept. Candidates demonstrated a reasonably good knowledge of this concept, but difficulties arose in the treatment of the car lift as a purchase of goods for resale rather than equipment. The treatment of VAT showed a major improvement on a previous question on this topic. In Question 8 (a) (iii), candidates showed excellent understanding regarding the valuation of stock but most were then unable to apply this knowledge to the concept of prudence as required in the question. Candidates at Ordinary level demonstrated a reasonably good level of ability with the accruals concept in Question 1, Final Accounts of a Sole Trader, in dealing with the adjustment for insurance. It was correctly entered in the profit and loss account, but consequently transferred the insurance to the balance sheet as a current asset and not linked to drawings as required. Many candidates struggled to deal with Control Accounts in Question 2, which required knowledge of double-entry bookkeeping. They were unable to identify which items should be included in a Control Account and frequently entered opening balances on the incorrect sides of the accounts. There were extremes in the standard of answers for Question 4, Tabular Statements, where candidates had to deal with both double-entry bookkeeping and the accruals concept. Well-prepared candidates had little difficulty in correctly completing the tabular statement. Other candidates were not able to produce work of sufficient merit to be awarded marks. Some simply transcribed the asset and liability balances given in the question, showing no appreciable level of understanding.

[CER 2018 HL and OL] 3.4 Present and prepare financial statements Throughout the examination paper there were many opportunities to demonstrate the ability to present and prepare financial statements at both Higher and Ordinary level. Candidates at Higher level showed very good presentation skills in Question 1, Manufacturing Account. The profit and loss account and balance sheets were particularly well done by the majority of candidates, but there were issues with the presentation of the Manufacturing Account itself. Headings within the account were incorrect or omitted and individual items were misplaced under the relevant headings. Some candidates subtracted costs rather than adding them, suggesting a lack of understanding in dealing with costs. Candidates demonstrated a thorough knowledge regarding the presentation of published accounts in Question 6 in accordance with the layout prescribed by the Companies Acts. Accounts were presented very clearly with appropriate workings shown separately. The notes to the accounts were handled very well and presented to a high standard, although some candidates struggled with the capital expenditure commitments note or omitted it altogether.

[CER 2011 OL] This question was well answered by those with a good understanding of double entry principles.

[CER 2011 OL] • The majority of candidates (68%) answered Question 1 in Section 1. The average percentage mark earned was 61%, which was slightly lower than in previous years. Candidates did not do as well on Departmental Accounts as on other types of final accounts. The remaining candidates opted for two 60 mark questions in Section 1. There was a wide range of responses for the 60 mark questions. Those who achieved high results demonstrated a good knowledge and understanding of double entry principles. However, it should be noted, that all questions in Section 1 require a thorough understanding of the principles of double entry.

[CER 2011 HL] • incorrect figure for purchases of raw materials due to the incorrect treatment of the invoice for goods in transit or completely omitting it from answers • omission of profit on the sale of machinery or incorrectly entered in Profit and Loss Account • incorrect depreciation on plant and machinery • debentures included in ‘Capital and Reserves’ • omission of closing stocks of raw materials and work in progress from the Balance Sheet • direct expenses and overhead expenses were misplaced • VAT was treated incorrectly as a liability • omission of Authorised Capital.

[CER 2011 HL] • ensure that students have a thorough understanding of the principles of double entry bookkeeping. This will improve results for all question types in Sections 1 and 2 of the examination paper.

[CER 2006 OL] This was the least popular question in this section, and in the entire paper, being attempted by 18% of candidates. The average mark gained was 41 marks or 68% of total marks, and the lowest return in the examination. The question was well answered by some who knew what they were required to do: many candidates taking it displayed a poor knowledge of double entry principles.

[CER 2006 HL] The areas that caused most difficulty and consequent loss of marks were: • incorrect figure for purchases as a result of payment for delivery van and goods in transit • incorrect write off for patents • incorrect figure for salaries and general expenses • incorrect depreciation on buildings and delivery vans • omission of loss on sale of delivery van or incorrect figure • incorrect figure for provision for bad debts • incorrect figure for mortgage interest and mortgage interest due • incorrect figure for discount • incorrect figure for delivery vans • incorrect figure for investment income and investment income due • incorrect figure for mortgage interest due • incorrect figure for VAT • incorrect revaluation reserve. 20 Question 2: Farm Accounts

[CER 2003 HL] • incorrect figure for purchases as a result of payment for the delivery van • incorrect figure for closing stock due to incorrect treatment of damaged stock • incorrect write off for patents • incorrect figure for insurance • incorrect depreciation on buildings • incorrect depreciation on delivery vans • omission of loss on sale of delivery vans • incorrect figure for provision for bad debts • incorrect figure for mortgage interest • incorrect figure for discount • incorrect figure for delivery vans • incorrect figure for investment income • incorrect figure for mortgage interest due • incorrect figure for VAT through incorrect treatment of VAT on new warehouse • incorrect revaluation reserve
