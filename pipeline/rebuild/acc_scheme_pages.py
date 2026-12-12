"""Map each Accounting marking-scheme page to the question it answers, and cut the scheme text
per question for the scan and fill agents.

    python3 pipeline/rebuild/acc_scheme_pages.py [<year>-<level> ...]

Writes <DATA>/accounting/scheme/<year>-<level>.json  {"1": [3, 4, 5, 6, 7, 8, 9], ...} (1-based pages)
       <DATA>/accounting/scheme/<year>-<level>-q<N>.txt  that question's scheme text (empty if the
       PDF has no usable text layer: the 2022 schemes print glyph ids, so agents read the page PNGs)
       <DATA>/accounting/pages/<year>-<level>-scheme/p<NN>.png
A question heading is "Question 1", "Q1", "Q.1", "1." or the 2022 glyph-id form, and must be the
next number (Q1's (A)/(B) parts repeat 1). Pages after the last question's pages that hold the
annotation key or nothing are dropped.
"""
import json
import re
import sys
from pathlib import Path

import fitz

RAW = Path.home() / 'barebones/pipeline/_data/raw/accounting'
OUT = Path.home() / 'barebones/pipeline/_data/rebuild/accounting'
GLYPH_DIGIT = {chr(0x3EC + d): str(d) for d in range(10)}   # 2022: digits print as U+03EC..U+03F5
HEAD = re.compile(r'^\s*(?:Question|QUESTION|Q\.?|YƵĞƐƚŝŽŶ|Y)\s*\.?\s*([0-9ϬϭϮϯϰϱϲϳϴϵ])(?![0-9ϬϭϮϯϰϱϲϳϴϵ])|^\s*([1-9])\s*\.\s*$|^\s*([1-9])\.\s+[A-Z]')
# Headings the detector can't read: {paper: {page: question}}. 2022 OL Q4 prints only its title;
# 2020 OL Q8/Q9 print a bare number, which page numbers and marks also look like.
START = {'2022-ordinary': {10: 4}, '2023-higher': {14: 5}, '2020-ordinary': {16: 8, 17: 9}}   # 2023 HL Q5 prints "5 Interpretation of Accounts"
WEAK = re.compile(r'^\s*([1-9ϭϮϯϰϱϲϳϴϵ])\s*[.͘]\s*$')   # "ϯ͘" (2022 "3.")


def page_heading(page, expect):
    lines = [re.sub(r'[\x00-\x1f]', ' ', l).strip() for l in page.get_text().split('\n')]
    lines = [l for l in lines if l][:8]
    for k, l in enumerate(lines):
        m = HEAD.match(l)
        w = WEAK.match(l)
        if w and not m:
            raw = next(g for g in w.groups() if g)
            if int(GLYPH_DIGIT.get(raw, raw)) in expect:
                return int(GLYPH_DIGIT.get(raw, raw))
        if not m:
            continue
        raw = next(g for g in m.groups() if g)
        n = int(GLYPH_DIGIT.get(raw, raw))
        # a "Question N" heading may skip one whose heading is unreadable
        if n in expect or (l[:1] in 'QY' and max(expect) < n <= max(expect) + 1):
            return n
    return None


def usable(text):
    return sum(c.isascii() and c.isalpha() for c in text) > 0.5 * max(1, sum(c.isalpha() for c in text))


def split(paper):
    doc = fitz.open(RAW / f'{paper}-EV-scheme.pdf')
    pages, last, current = {}, 0, None
    for i, page in enumerate(doc):
        if i < 2:
            continue    # cover and the note to teachers
        n = START.get(paper, {}).get(i + 1) or page_heading(page, {last + 1, last} if last else {1})
        if n is not None:
            current, last = n, max(last, n)
        txt = ' '.join(page.get_text().split())
        if current is None or len(txt) < 40 or txt.startswith('Annotation') or 'Blank Page' in txt[:40]:
            if current == 9 and (len(txt) < 40 or 'Annotation' in txt[:80] or 'Blank Page' in txt[:40]):
                current = None   # trailing annotation key / blank pages
            continue
        pages.setdefault(current, []).append(i + 1)
    (OUT / 'scheme').mkdir(parents=True, exist_ok=True)
    img = OUT / 'pages' / f'{paper}-scheme'
    img.mkdir(parents=True, exist_ok=True)
    for n, pns in pages.items():
        text = '\n'.join(doc[p - 1].get_text() for p in pns)
        (OUT / 'scheme' / f'{paper}-q{n}.txt').write_text(text if usable(text) else '')
        for p in pns:
            target = img / f'p{p:02d}.png'
            if not target.exists():
                doc[p - 1].get_pixmap(dpi=110).save(target)
    (OUT / 'scheme' / f'{paper}.json').write_text(json.dumps({str(k): v for k, v in pages.items()}))
    return pages


if __name__ == '__main__':
    papers = sys.argv[1:] or [f'{y}-{l}' for y in range(2015, 2027) for l in ('higher', 'ordinary')]
    for paper in papers:
        p = split(paper)
        flag = '' if sorted(p) == list(range(1, 10)) else '  <-- CHECK'
        print(paper, ' '.join(f'q{k}:{v[0]}-{v[-1]}' for k, v in sorted(p.items())), flag)
