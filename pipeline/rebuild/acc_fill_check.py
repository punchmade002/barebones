"""Check Accounting exam-bank answers against the marking scheme, by script.

    python3 pipeline/rebuild/acc_fill_check.py <fill.json> [...]

A fill file is one question as the writer wrote it:
  {"key": "2025-higher-q8", "questionMarks": 80, "attemptRule": "", "parts": [
     {"label": "(a)", "marks": 15, "type": ["calculation"], "loIds": ["acc25-s1"], "model": "..."}]}
Flags, per question:
  table     a table in a model that doesn't add up (scripts/check_account_tables.py)
  missing   more than 1 in 10 of the scheme's figures (3+ significant digits; mark brackets, years
            and page numbers left out) appear in no model: the answer skipped a step or a part
  unsourced a model figure of 4+ significant digits that is in neither the paper, the scheme nor a
            working line of the same answer (a typo or a made-up number)
  marks     part marks that don't add up to questionMarks (unless (A)/(B) or other alternatives)
Exit status 1 when any question is flagged. Writes nothing.
"""
import json
import warnings
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'scripts'))
from check_account_tables import check_table, runs  # noqa: E402

JOBS = Path.home() / 'barebones/pipeline/_data/rebuild/accounting/jobs'
# A figure may carry a unit straight after it ("9.89c", "15.96years", "5%").
NUM = re.compile(r'(?<![\w.])\(?-?€?\d{1,3}(?:,\d{3})+(?:\.\d+)?\)?|(?<![\w.,])\(?-?€?\d+(?:\.\d+)?\)?(?![\d,])')


def value(token: str) -> float | None:
    t = token.strip('()€').replace(',', '').replace('€', '')
    try:
        return round(abs(float(t)), 2)
    except ValueError:
        return None


def figures(text: str) -> set[float]:
    return {v for v in (value(m.group()) for m in NUM.finditer(text)) if v is not None}


def significant(v: float, digits: int = 4) -> bool:
    return len(re.sub(r'\D', '', f'{v:g}').strip('0')) >= digits


def derivable(v: float, known: set[float]) -> bool:
    """v = a + b or a - b for two figures printed on the paper or the scheme (a subtotal left unshown)."""
    return any(round(abs(v - a), 2) in known or round(v + a, 2) in known for a in known)


# A unit word straight after a figure ("8.77cent", "120 employees", "2.24 times"); x is multiplication.
UNIT = re.compile(r'(?<=\d)\s?(?!x\b)[A-Za-z]+\b')
TOKEN = re.compile(r'\((?:€?\d[\d,]*(?:\.\d+)?)\)|€?\d[\d,]*(?:\.\d+)?%?|[-+−×÷*/x()]')
# The arithmetic just before an "=" (digits, operators, brackets), and the figure after it.
LHS = re.compile(r'[\d(][\d,.%()\s+\-−×÷*/x€]*$')
RHS = re.compile(r'\s*(\(?)€?(-?\d[\d,]*(?:\.(\d+))?)\)?(%?)')


warnings.filterwarnings('ignore', category=SyntaxWarning)   # '2(3)' in eval


def evaluate(expr: str) -> float | None:
    """'103,000 × 12 ÷ 2' -> 618000; '(369,500 - 127,500) ÷ 184,500'; '10% × 220,000'; '5,000 + (17,000)' (a
    bracketed lone figure is negative). None when it isn't plain arithmetic with an operator."""
    out, ops = [], 0
    for t in TOKEN.findall(expr.replace(' ', ' ')):
        if out and out[-1][-1:].isdigit() and t[0].isdigit():
            return None                  # "4/12 2022": a date or label, not arithmetic
        if re.fullmatch(r'\(€?\d[\d,]*(?:\.\d+)?\)', t):
            out.append(f"(-{t.strip('()€').replace(',', '')})")
        elif t[-1:] == '%':
            out.append(f"({t[:-1].lstrip('€').replace(',', '')}/100)")
        elif t[0].isdigit() or t[0] == '€':
            out.append(t.lstrip('€').replace(',', ''))
        else:
            ops += t not in '()'
            out.append({'×': '*', 'x': '*', '÷': '/', '−': '-'}.get(t, t))
    if not ops:
        return None
    try:
        return float(eval(''.join(out), {'__builtins__': {}}))
    except (SyntaxError, ZeroDivisionError, TypeError):
        return None


def agrees(result: float, stated: float, decimals: int, percent: bool) -> bool:
    """Equal to the stated figure's last printed digit (12,149.3 -> 12,150; 1 ÷ 2.24 -> 44.64%). A result is
    shown ×100 only as a percentage or as cents (a figure printed with decimals: 0.2211 -> 22.11c)."""
    tol = 10 ** -decimals
    candidates = [result, -result] + ([result * 100, -result * 100] if percent or decimals else [])
    return any(abs(c - stated) <= tol for c in candidates)


def workings(text: str, trusted: set[float] = frozenset()) -> tuple[list[str], set[float]]:
    """Check every 'expr = figure' and 'figure (expr)' in an answer. Returns (bad workings, accepted figures):
    each checked result, and the inputs of a working whose result is itself trusted (on the paper or scheme)."""
    bad, good = [], set()
    for line in UNIT.sub('', text).splitlines():
        if line.lstrip().startswith('|'):
            continue
        for m in re.finditer('=', line):
            lhs = LHS.search(line[:m.start()].rstrip())
            rhs = RHS.match(line, m.end())
            if not lhs or not rhs:
                continue
            result = evaluate(lhs.group())
            if result is None:
                continue
            neg, digits, dec, pct = rhs.groups()
            stated = float(digits.replace(',', '')) * (-1 if neg else 1)
            if agrees(result, stated, len(dec or ''), bool(pct)):
                good.add(round(abs(stated), 2))
                if round(abs(stated), 2) in trusted:
                    good |= figures(lhs.group())
            else:
                bad.append(f'"{lhs.group().strip()} = {rhs.group().strip()}" works out at {result:,.4g}')
        for m in re.finditer(r'\(([^()]*(?:\([^()]*\)[^()]*)*)\)', line):
            inner = m.group(1)
            before, after = line[:m.start()].rstrip(), line[m.end():].lstrip()
            if '=' in inner or after[:1] in ('=', '÷', '×', '*', '/') or before[-1:] in '+-−×÷*/x':
                continue                 # part of an "a × (b - c) = d" working, checked above
            if not re.search(r'\d%?\s*[-+−×÷*/x]\s*\(?€?\d', inner) or re.search(r'[A-Za-z]{2}', inner):
                continue
            result = evaluate(inner)
            near = [value(n.group()) for n in NUM.finditer(line[:m.start()])][-3:]
            if result is None or not near:
                continue
            if not any(v is not None and agrees(result, v, 2, True) for v in near):
                bad.append(f'"({inner})" works out at {result:,.4g}, not a figure just before it')
    return bad, good


def check(fill: dict) -> list[str]:
    key = fill['key']
    paper = (JOBS / f'{key}-paper.txt').read_text()
    scheme = (JOBS / f'{key}-scheme.txt').read_text()
    flags = []
    models = '\n'.join(p.get('model', '') for p in fill['parts'])
    for p in fill['parts']:
        for i, run in enumerate(runs(p.get('model', ''))):
            flags += [f'table {p["label"]}#{i + 1}: {f}' for f in check_table(run, f'{key} {p["label"]}')]
    have = figures(models)
    # Every substantial scheme figure: drop page lines, mark brackets "[15]"/"(30)" and years first.
    body = re.sub(r'===== PAGE \d+ =====|\[\s*\d+\s*\]|\(\s*\d{1,3}\s*\)|\b(?:19|20)\d\d\b', ' ', scheme)
    wanted = {v for v in figures(body) if significant(v, 3)}
    miss = sorted(wanted - have)
    if miss and len(miss) > 0.1 * len(wanted):
        flags.append(f'missing {len(miss)} of {len(wanted)} scheme figures: ' + ', '.join(f'{v:,g}' for v in miss[:15]))
    if miss:
        print(f'{key} note: scheme figures in no answer: ' + ', '.join(f'{v:,g}' for v in miss[:25]))
    sources = figures(paper) | figures(scheme)
    for p in fill['parts']:
        own = p.get('model', '')
        bad, checked = workings(own, sources)
        flags += [f'working {p["label"]}: {b}' for b in bad]
        # Sourced: on the paper or scheme, the checked result of a working, in a table that adds up,
        # or one step (a ± b) from paper/scheme figures.
        tabled = set().union(*[figures('\n'.join(r)) for r in runs(own)]) if runs(own) else set()
        for v in sorted(figures(own) - sources - checked - tabled):
            if significant(v) and not derivable(v, sources):
                flags.append(f'unsourced {p["label"]} {v:,g}')
    total = sum(p.get('marks', 0) for p in fill['parts'])
    alternatives = any(re.fullmatch(r'\([A-Z]\)', p['label']) for p in fill['parts'])
    if not alternatives and fill.get('questionMarks') and total != fill['questionMarks']:
        flags.append(f'marks parts add to {total}, question is {fill["questionMarks"]}')
    return flags


def self_test() -> None:
    assert value('(1,380)') == 1380 and value('€36.40') == 36.4
    assert figures('Debtors 34,500 less (1,380) = 33,120; 5%') == {34500.0, 1380.0, 33120.0, 5.0}
    assert significant(36.4, 3) and not significant(15.0, 3)
    assert figures('DPS 9.89c, P/E 15.96years') == {9.89, 15.96}
    assert derivable(1135000, {1885000, 750000}) and not derivable(1135001, {1885000, 750000})
    assert evaluate('103,000 × 12 ÷ 2') == 618000 and evaluate('5,000 + (17,000)') == -12000
    assert abs(evaluate('(369,500 - 127,500) ÷ 184,500') - 1.3116) < 1e-3 and evaluate('10% × 220,000') == 22000
    assert workings('W4 ROCE: 246,000 ÷ 1,885,000 × 100 = 13.05%')[0] == []
    assert workings('W4 ROCE: 246,000 ÷ 1,885,000 × 100 = 13.50%')[0] != []
    assert workings('Sales 103,000 × 12 ÷ 2 = 618,900')[0] != [] and workings('Sales 61.8 × 100 = 6,180')[0] == []
    assert workings('Sales 103,000 × 12 ÷ 2 = 6,180')[0] != [] and workings('VAT 102,150 × 13.5 ÷ 113.5 = 12,150')[0] == []
    assert workings('Payout 1 ÷ 2.24 = 44.64%')[0] == [] and workings('EPS 199,000 ÷ 900,000 = 22.11c')[0] == []
    assert workings('P/E: 160 cent ÷ 22.11 cent = 7.24 years')[0] == []
    assert workings('Interest of 28,000 (7% × 400,000) is paid')[0] == []
    assert workings('Interest of 28,500 (7% × 400,000) is paid')[0] != []
    assert workings('Gearing: 39.79% (750,000 ÷ 1,885,000)')[0] == []
    assert workings('EPS: (41,000 − 9,000) ÷ 365,000 = 8.77c')[0] == []
    assert workings('Interest 4/12 2022 = 1,750')[0] == []


if __name__ == '__main__':
    self_test()
    bad = 0
    for arg in sys.argv[1:]:
        fill = json.loads(Path(arg).read_text())
        flags = check(fill)
        bad += bool(flags)
        print(f'{fill["key"]}: ' + ('OK' if not flags else f'{len(flags)} flag(s)\n  ' + '\n  '.join(flags)))
    sys.exit(1 if bad else 0)
