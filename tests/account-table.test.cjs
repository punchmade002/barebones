// Accounting tables (account-table.js): the format notes and Accounting model answers are written in.
//     node --test tests/account-table.test.cjs
const test = require("node:test");
const assert = require("node:assert/strict");
const { renderTable, formatText } = require("../account-table.js");

const LEDGER = `| Dr | € | Cr | € |
| Balance b/d | 32,500 | Balance b/d | 580 |
| Sales | 960 | Balance c/d | 33,528 |
| | --- | | --- |
| | **34,168** | | **34,168** |
| | === | | === |`;
const cellsOf = (html) => [...html.matchAll(/<(td|th)((?:\s[^>]*)?)>(.*?)<\/\1>/g)].map((m) => ({ tag: m[1], attrs: m[2], text: m[3] }));

test("the first row is the header and the credit side gets a divider", () => {
  const cells = cellsOf(renderTable(LEDGER.split("\n")));
  assert.deepEqual(cells.slice(0, 4).map((c) => [c.tag, c.text]), [["th", "Dr"], ["th", "€"], ["th", "Cr"], ["th", "€"]]);
  assert.match(cells[2].attrs, /\bcr\b/);
  assert.doesNotMatch(cells[0].attrs, /\bcr\b/);
});

test("rule rows draw lines under the cells above, in their columns only, and are not rows themselves", () => {
  const html = renderTable(LEDGER.split("\n"));
  assert.equal((html.match(/<tr>/g) || []).length, 4); // header + 3 body rows; the two rule rows vanish
  const sales = cellsOf(html).slice(8, 12);
  assert.deepEqual(sales.map((c) => /rule-single/.test(c.attrs)), [false, true, false, true]);
  const total = cellsOf(html).slice(12, 16);
  assert.deepEqual(total.map((c) => /rule-double/.test(c.attrs)), [false, true, false, true]);
  assert.equal(total[1].text, "<strong>34,168</strong>");
});

test("figure columns are right-aligned; label and working columns are not", () => {
  const html = renderTable(["| | Working | € |", "| Opening stock | (720 × 200) | 144,000 |", "| Less stock | (6,400) | (6,400) |", "| Margin | | 12.5% |"]);
  const head = cellsOf(html).slice(0, 3);
  assert.deepEqual(head.map((c) => /\bfig\b/.test(c.attrs)), [false, false, true]);
});

test("tabular statement entries with + and − signs are figures", () => {
  const html = renderTable(["| Transaction | Assets | Liabilities | Capital |", "| (i) Sold stock at a profit | −4,000 | | +1,000 |", "| | +5,000 | | |"]);
  assert.deepEqual(cellsOf(html).slice(0, 4).map((c) => /\bfig\b/.test(c.attrs)), [false, true, false, true]);
});

test("a markdown separator under the header only rules the header", () => {
  const html = renderTable(["| Month | Jan | Feb |", "|---|---|---|", "| Receipts | 1,000 | 2,000 |"]);
  assert.equal((html.match(/<tr>/g) || []).length, 2);
  assert.match(html, /<th scope="col" class="rule-single">Month<\/th>/);
});

test("model answers: tables need two or more pipe lines, other lines are paragraphs", () => {
  const p = (line) => `<p>${line}</p>`;
  const html = formatText(`W1 Workings\n${LEDGER}\n|v| = 3 m s⁻¹\nDone.`, p);
  assert.equal((html.match(/<table>/g) || []).length, 1);
  assert.ok(html.startsWith("<p>W1 Workings</p>"));
  assert.ok(html.endsWith("<p>|v| = 3 m s⁻¹</p><p>Done.</p>"), "a lone line starting with | stays text");
});

test("cell text is escaped", () => {
  assert.match(renderTable(["| a | b |", "| <img> | 1 |"]), /&lt;img&gt;/);
});
