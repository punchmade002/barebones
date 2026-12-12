#!/usr/bin/env python3
"""Re-add every Accounting table and flag totals that don't add up (the Haiku checkers misjudge sums).

Reads pipe tables (the account-table.js format) from:
  - package files (course-outlines/packages/accounting/*.md): tables inside ```table fences;
  - notes files (content/accounting/*.json): each block's `table` and table runs in question models;
  - exam bank JSON / JS answer text passed on the command line (any "| ... |" runs).

A rule row (--- or ===) closes a column: the figure under it (same column, or the next column
right on the row below or the row above, as vertical statements place subtotals) must equal the
figures above since the last rule, added (brackets negative), or the first less the rest.
Ledger accounts (a header cell starting "Cr"): the double-ruled totals on each side must agree.
It also flags notes bullets/tips over 50 words and blocks over 8 points.

    python3 scripts/check_account_tables.py                 # every accounting package and notes file
    python3 scripts/check_account_tables.py FILE [FILE...]  # just these

Flags are for a person to look at: a layout this doesn't understand shows as "can't place total".
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULE = re.compile(r"^(?::?-{3,}:?|={3,})$")
UNIT_ROW = re.compile(r"\bprice\b|\brate\b|\bper (?:unit|kg|g|gram|litre|hour|tonne|item|metre|square|machine|labour|direct)", re.I)
NUM = re.compile(r"^\(?[-–−+]?\s?[€£$]?\s?\d[\d,]*(?:\.\d+)?\)?$")


def cells(row: str) -> list[str]:
    return [c.strip().replace("**", "") for c in row.strip()[1:-1].split("|")]


def figure(text: str) -> float | None:
    t = text.replace(" ", "")
    if not t or not NUM.match(t):
        return None
    neg = t.startswith("(") or t[:1] in "-–−"
    v = float(re.sub(r"[^\d.]", "", t))
    return -v if neg else v


def is_rule(cs: list[str]) -> bool:
    filled = [c for c in cs if c]
    return bool(filled) and all(RULE.match(c) for c in filled)


def suffix_match(items: list[float], total: float) -> int | None:
    """Index where a run of items ending at the last one adds (or nets) to total, else None."""
    for k in range(len(items)):
        part = items[k:]
        ways = {round(sum(part), 2), round(part[0] - sum(part[1:]), 2), round(sum(abs(x) for x in part), 2),
                round(abs(part[0]) - sum(abs(x) for x in part[1:]), 2)}
        if round(total, 2) in ways or round(abs(total), 2) in {abs(w) for w in ways}:
            return k
    return None


def check_table(lines: list[str], where: str) -> list[str]:
    rows = [cells(r) for r in lines]
    if len(rows) < 3:
        return []
    flags = []
    width = len(rows[0])
    acc: list[list[float]] = [[] for _ in range(width)]
    spare: list[list[float]] = [[] for _ in range(width)]
    cr = next((i for i, c in enumerate(rows[0]) if c.lower().startswith("cr")), None)
    for i, cs in enumerate(rows[1:], start=1):
        if not is_rule(cs):
            if UNIT_ROW.search(cs[0]):
                continue  # a price or rate per unit multiplies the row above; it is never added
            for c, v in enumerate(cs[:width]):
                f = figure(v)
                if f is not None:
                    acc[c].append(f)
            continue
        below = next((r for r in rows[i + 1:] if not is_rule(r)), None)
        above = rows[i - 1]
        double_totals = {}
        for c, v in enumerate(cs[:width]):
            if not RULE.match(v or "x"):
                continue
            items, acc[c] = acc[c], []
            if not items:
                continue
            if len(items) == 1 and figure(above[c]) == items[0]:
                # A rule straight under a lone total underlines it (=== under the final figure).
                if v.startswith("="):
                    double_totals[c] = items[0]
                continue
            cands = []
            if below:
                cands += [figure(below[c]) if c < len(below) else None,
                          figure(below[c + 1]) if c + 1 < len(below) else None]
            cands.append(figure(above[c + 1]) if c + 1 < len(above) else None)
            if cr is None and below:
                # Statements carry a subtotal into any column further right (working capital into
                # the net-assets column), so take the first figure right of c on the row below.
                cands += [figure(x) for x in below[c + 2:]]
            total = next((t for t in cands if t is not None), None)
            if total is None:
                flags.append(f"{where}: row {i + 1} col {c + 1}: can't place the total for {fmt(items)}")
                continue
            # Any suffix: a section's figures may follow an earlier section's total in the same column
            # (current assets under the fixed-assets total) with no rule between them.
            matched = suffix_match(items, total)
            if matched is None and spare[c] and suffix_match(spare[c] + items, total) is not None:
                # Figures left above an earlier section's subtotal (patents above the tangible-assets
                # subtotal) may belong to this total further down.
                matched = 0
            spare[c] = items[:matched] if matched else []
            if matched is None:
                flags.append(f"{where}: row {i + 1} col {c + 1}: total {total:,.2f} but the figures above give "
                             f"{sum(items):,.2f} ({fmt(items)})")
            if v.startswith("=") and total is not None:
                double_totals[c] = total
        if cr is not None and double_totals:
            left = [t for c, t in double_totals.items() if c < cr]
            right = [t for c, t in double_totals.items() if c >= cr]
            if left and right and abs(left[-1]) != abs(right[-1]):
                flags.append(f"{where}: row {i + 1}: Dr total {left[-1]:,.2f} ≠ Cr total {right[-1]:,.2f}")
    return flags


def fmt(items: list[float]) -> str:
    return " + ".join(f"{x:,.0f}" if x == int(x) else f"{x:,.2f}" for x in items)


def runs(text: str) -> list[list[str]]:
    out, cur = [], []
    for line in text.split("\n") + [""]:
        if re.fullmatch(r"\s*\|.*\|\s*", line):
            cur.append(line)
        else:
            if len(cur) > 1:
                out.append(cur)
            cur = []
    return out


def check_file(path: Path) -> list[str]:
    name = path.name
    text = path.read_text()
    flags: list[str] = []
    if path.suffix == ".md":
        for k, body in enumerate(re.findall(r"```table\n(.*?)```", text, re.S), start=1):
            for t in runs(body):
                flags += check_table(t, f"{name} table {k}")
        return flags
    if path.suffix == ".json":
        data = json.loads(text)
        for b, block in enumerate(data.get("notes", []) if isinstance(data, dict) else []):
            h = block.get("h", f"block {b}")
            if block.get("table"):
                flags += check_table(block["table"].split("\n"), f"{name} [{h}]")
            pts = block.get("points", [])
            if len(pts) > 8:
                flags.append(f"{name} [{h}]: {len(pts)} points (max 8)")
            for p in pts + ([block["tip"]] if block.get("tip") else []):
                if len(p.split()) > 50:
                    flags.append(f"{name} [{h}]: {len(p.split())} words (max 50): {p[:60]}…")
        items = data.get("questions", []) if isinstance(data, dict) else data if isinstance(data, list) else []
        for q, item in enumerate(items):
            model = item.get("model") or item.get("answer") or ""
            for t in runs(model):
                flags += check_table(t, f"{name} question {q + 1}")
        return flags
    for t in runs(text.replace("\\n", "\n")):
        flags += check_table(t, name)
    return flags


def self_test() -> None:
    good = ["| Dr | € | Cr | € |", "| Bank | 13,000 | P&L | 12,000 |", "| | | Balance c/d | 1,000 |",
            "| | --- | | --- |", "| | 13,000 | | 13,000 |", "| | === | | === |"]
    assert check_table(good, "t") == [], check_table(good, "t")
    bad = [r.replace("| 1,000 |", "| 1,500 |") for r in good]
    assert any("total 13,000" in f for f in check_table(bad, "t")), check_table(bad, "t")
    pat = ["| | Cost | Dep | € |", "| Patents | | | 50 |", "| Land | 900 | 100 | 800 |", "| Vans | 300 | 100 | 200 |",
           "| | --- | --- | --- |", "| | 1,200 | 200 | 1,000 |", "| Investments | | | 70 |", "| | | | --- |",
           "| | | | 1,120 |", "| | | | === |"]
    assert check_table(pat, "t") == [], check_table(pat, "t")
    assert check_table([r.replace("1,120", "1,100") for r in pat], "t"), "a wrong fixed-assets total must flag"
    vert = ["| | € | € |", "| Opening stock | 40,000 | |", "| Purchases | 300,000 | |", "| | --- | |",
            "| | 340,000 | |", "| Less closing stock | (50,000) | |", "| | --- | |", "| Cost of sales | | 290,000 |"]
    assert check_table(vert, "v") == [], check_table(vert, "v")
    bs = ["| | Cost € | Dep € | NBV € |", "| Premises | 490,000 | | 490,000 |", "| Van | 21,000 | 5,250 | 15,750 |",
          "| | --- | --- | --- |", "| | 511,000 | 5,250 | 505,750 |", "| Stock | 13,200 | | |", "| Bank | 17,600 | | |",
          "| | --- | | |", "| | 30,800 | | |", "| Less creditors | (5,700) | | |", "| | --- | | |",
          "| Working capital | | | 25,100 |", "| | | | --- |", "| **Net assets** | | | **530,850** |", "| | | | === |"]
    assert check_table(bs, "bs") == [], check_table(bs, "bs")
    buy = ["| | Mat A | Mat B |", "| Purchases (kg) | 1,000 | 2,000 |", "| Purchase price per kg | 5 | 6 |",
           "| Purchases (€) | 5,000 | 12,000 |", "| Rates | 100 | 100 |", "| | --- | --- |", "| | 5,100 | 12,100 |"]
    assert check_table(buy[:1] + buy[3:], "buy") == [] and check_table(buy[:1] + [buy[2]] + buy[3:], "buy") == []
    assert check_table([r.replace("25,100", "25,000").replace("530,850", "530,750") for r in bs], "bs")


if __name__ == "__main__":
    self_test()
    args = [Path(a) for a in sys.argv[1:]]
    if not args:
        args = sorted((ROOT / "course-outlines/packages/accounting").glob("*.md")) + \
               sorted((ROOT / "content/accounting").glob("*.json"))
    found = []
    for p in args:
        found += check_file(p)
    print("\n".join(found) if found else f"OK: {len(args)} file(s), every table adds up")
    sys.exit(1 if found else 0)
