/* Accounting-style tables (ledger accounts, final accounts, budgets) for notes and model answers.
   Loaded by app.html before app.js, and required by build scripts that render notes themselves.

   The format is pipe rows, one per line; the first row is the header:

     | Debtors Control Account | € | | € |
     | Balance b/d | 32,500 | Balance b/d | 580 |
     | Sales | 960 | Balance c/d | 33,528 |
     | | --- | | --- |
     | | **34,168** | | **34,168** |
     | | === | | === |

   - A rule row (every filled cell is --- or ===) draws a single or double line under the cells
     above it, in those columns only, as accounts underline a figure. A markdown separator under
     the header (|---|---|) just rules the header.
   - A header cell that starts with "Cr" opens the credit side: a divider runs down its left edge.
   - A column whose cells are mostly figures is right-aligned. **bold** works in any cell.
   In model answers (formatText), a table is a run of two or more lines that each start and end
   with "|"; other lines are paragraphs. */
(function (root) {
  const esc = (s) => String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const plain = (s) => String(s).replace(/\*\*/g, "").trim();
  const RULE = /^(?::?-{3,}:?|={3,})$/;
  // 1,200  (6,400)  -350  +5,000  €3.50  12.5%  2.1 : 1  1.45 times  0.8:1, and x / xxx in a blank layout
  const FIGURE = /^(?:\(?[-–−+]?\s?[€£$]?\s?\d[\d,]*(?:\.\d+)?\s?(?:%|times|:\s?1)?\)?|x+)$/;
  const isRow = (line) => /^\|.*\|$/.test(line.trim()) && line.trim().length > 1;
  const cellsOf = (line) => line.trim().slice(1, -1).split("|").map((c) => c.trim());

  function renderTable(lines, label) {
    const rows = [];
    for (const line of lines) {
      const cells = cellsOf(line);
      if (cells.some(Boolean) && cells.every((c) => !c || RULE.test(c))) {
        const above = rows[rows.length - 1];
        if (above) cells.forEach((c, i) => { if (c) above.rules[i] = c[0] === "=" ? "double" : "single"; });
        continue;
      }
      rows.push({ cells, rules: [] });
    }
    if (!rows.length) return "";
    const width = Math.max(...rows.map((r) => r.cells.length));
    const [head, ...body] = rows;
    const figures = Array.from({ length: width }, (_, i) => {
      const filled = body.map((r) => plain(r.cells[i] || "")).filter(Boolean);
      return filled.length > 0 && filled.filter((v) => FIGURE.test(v)).length * 2 > filled.length;
    });
    const credit = head.cells.map((c, i) => i > 0 && /^cr\b/i.test(plain(c)));
    const cell = (tag, row, i) => {
      const cls = [figures[i] && "fig", credit[i] && "cr", row.rules[i] && `rule-${row.rules[i]}`].filter(Boolean);
      const scope = tag === "th" ? ' scope="col"' : "";
      return `<${tag}${scope}${cls.length ? ` class="${cls.join(" ")}"` : ""}>${inline(row.cells[i] || "")}</${tag}>`;
    };
    const tr = (tag, row) => `<tr>${Array.from({ length: width }, (_, i) => cell(tag, row, i)).join("")}</tr>`;
    const name = label || plain(head.cells.find((c) => plain(c)) || "") || "Table";
    return `<div class="acct-table" role="region" tabindex="0" aria-label="${esc(name)}"><table>`
      + `<thead>${tr("th", head)}</thead><tbody>${body.map((r) => tr("td", r)).join("")}</tbody></table></div>`;
  }

  // Text with tables among its lines: tables as above, every other non-blank line through `paragraph`.
  function formatText(text, paragraph) {
    const lines = String(text || "").split(/\n/);
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      let j = i;
      while (j < lines.length && isRow(lines[j])) j++;
      if (j - i >= 2) { out.push(renderTable(lines.slice(i, j))); i = j - 1; continue; }
      if (lines[i].trim()) out.push(paragraph(lines[i].trim()));
    }
    return out.join("");
  }

  const api = { renderTable, formatText };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.AccountTable = api;
})(typeof window !== "undefined" ? window : globalThis);
