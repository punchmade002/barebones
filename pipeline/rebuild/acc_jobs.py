"""Write one job per Accounting past-paper question for the fill agents.

    python3 pipeline/rebuild/acc_jobs.py [<year>-<level> ...]

For each question <DATA>/accounting/jobs/ gets:
  <key>.md          what to read (this file names the others, and the page images)
  <key>-paper.txt   the question's pages, `pdftotext -layout` (columns kept)
  <key>-scheme.txt  its marking-scheme pages, the same way
The 2022 schemes print glyph ids instead of text (no ToUnicode map); GLYPHS decodes digits,
punctuation and lower-case letters, enough for figures, and the job says to read the images for words.
Run crops.py and acc_scheme_pages.py first.
"""
import json
import subprocess
import sys
from pathlib import Path

DATA = Path.home() / 'barebones/pipeline/_data/rebuild/accounting'
RAW = Path.home() / 'barebones/pipeline/_data/raw/accounting'

# 2022 schemes: glyph -> character, read off known words ("the", "Question", "x100", "€40,000").
GLYPHS = {**{chr(0x03EC + d): str(d) for d in range(10)},
          '͕': ',', '͘': '.', '΀': '[', '΁': ']', ';': '(', 'Ϳ': ')', 'й': '%', 'с': '=', 'н': '+', 'Ͳ': '-',
          'Φ': '€', 'ͬ': '/', '͗': ':',
          **dict(zip('ĂďĐĚĞĨŐŚŝũŬůŵŶŽƉƋƌƐƚƵǀǁǆǇ', 'abcdefghijklmnopqrstuvwxy')),
          'd': 'T', '/': 'I', 'W': 'P', 'Y': 'Q', '>': 'L', 't': 'W'}
GLYPH_YEARS = {'2022'}


def layout(pdf, pages):
    return '\n'.join(f'===== PAGE {p} =====\n' + subprocess.run(
        ['pdftotext', '-layout', '-f', str(p), '-l', str(p), str(pdf), '-'],
        capture_output=True, text=True, check=True).stdout for p in pages)


def decode(text):
    return ''.join(GLYPHS.get(c, c) for c in text)


def main(papers):
    crops = json.loads((DATA / 'crops.json').read_text())
    jobs = DATA / 'jobs'
    jobs.mkdir(exist_ok=True)
    for paper in papers:
        year, level = paper.split('-')
        pages = json.loads((DATA / 'scheme' / f'{paper}.json').read_text())
        for key, c in sorted(crops.items(), key=lambda kv: kv[1]['number']):
            if not key.startswith(paper + '-q'):
                continue
            n = c['number']
            qpages = sorted({s['page'] for s in c['segments']})
            spages = pages[str(n)]
            (jobs / f'{key}-paper.txt').write_text(layout(RAW / f'{paper}-EV-papers.pdf', qpages))
            scheme = layout(RAW / f'{paper}-EV-scheme.pdf', spages)
            glyphs = year in GLYPH_YEARS
            (jobs / f'{key}-scheme.txt').write_text(decode(scheme) if glyphs else scheme)
            img = lambda folder, ps: ', '.join(f'{DATA}/pages/{folder}/p{p:02d}.png' for p in ps)
            lines = [f'# {key}: {year} {level} Question {n} (Section {c["section"]})', '',
                     f'- The question (its pages as text, columns kept; it starts at the line "{n}." and ends before '
                     f'"{n + 1}."): {jobs}/{key}-paper.txt',
                     f'- The same pages as images, for any table the text garbles: {img(paper, qpages)}',
                     f'- Its marking scheme as text: {jobs}/{key}-scheme.txt',
                     f'- The scheme pages as images: {img(paper + "-scheme", spages)}']
            if glyphs:
                lines.append('- This scheme\'s text was decoded from a broken font: its figures are right, but '
                             'capital letters and some words are garbled. Read the scheme images for the words.')
            (jobs / f'{key}.md').write_text('\n'.join(lines) + '\n')
    print(len(list(jobs.glob('*.md'))), 'job files')


if __name__ == '__main__':
    assert decode('ΦϰϬ͕ϬϬϬ ǆϭϬϬ dŚĞ YƵĞƐƚŝŽŶ') == '€40,000 x100 The Question'
    main(sys.argv[1:] or [f'{y}-{lv}' for y in range(2015, 2027) for lv in ('higher', 'ordinary')])
