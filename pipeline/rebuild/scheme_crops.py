"""Crop each question's marking scheme out of the official scheme PDF, like crops.py does for the paper.

The app shows a question's scheme behind its Marking scheme button, as images of the SEC's own
scheme pages. A question starts at its heading at the left margin ("Question 7" in newer schemes,
a bare "7" in older ones) and runs to the next question's heading or the end of the scheme; the
front matter before Question 1 (marking notes, mark conversion tables) belongs to no question.

    python3 pipeline/rebuild/scheme_crops.py biology            # crop every year, then attach
    python3 pipeline/rebuild/scheme_crops.py biology attach     # only re-attach to the bank
    python3 pipeline/rebuild/scheme_crops.py biology map        # only rewrite the paper viewer's map

Writes   exam-images/<subject>/<year>/<level>-q<N>-ms-<k>.webp   (public, shown in the app)
         <DATA>/<subject>/scheme-crops.json                       (manifest; assemble.py reads it)
         exam-images/<subject>/scheme-map.json                     (where each paper page's question starts
                                                                   in its scheme, for the paper viewer)
and adds schemeImages[] to each matching question in <subject>-exam-questions.js.
Prints the questions in the bank that got no scheme crop, for review.
"""
import json
import re
import sys
from pathlib import Path

import fitz

sys.path.insert(0, str(Path(__file__).parent))
from crops import (CROP_ZOOM, DATA, GEO_BREAK, HIST_TITLES, PAD, ROOT,  # noqa: E402
                   content_box, footer_y, lines_of, rows_of)

# "Question 7", "QUESTION 7:", "QUESTION 10 : Answer any two"; not "Question 7 (continued)" or "Question 16 (a)"
# ("Question 13 - Answer any two", "Question 13.  Answer all parts" in PE; Chemistry 2014 HL misprints "QUSESTION 2")
HEADING = re.compile(r'^Qu[a-z]*tion\s+(?P<n>\d{1,2})\s*([:\-–.].*)?$', re.I)
BARE = re.compile(r'^(Q\s?)?(?P<n>\d{1,2})\.?(\s*\(a\))?$')     # "7", "7.", "Q7", "Q 7." (2004-07), or "7 (a)" opening a question in parts
# Maths heads every page of a question "Q7", "Q2 Model Solution – 25" or "P1 Q7" (2023 OL drops the
# Q for a few: a lone "3"), and restarts at Q1 for Paper 2. Its contents table lists "Question 1"
# lines, so "Question N" only counts in a scheme with no Q headings (2015).
PAPER_HEADING = {'maths': re.compile(r'^(?:P(?P<p>[12])\s+)?(?:Q(?=\d)|(?=\d{1,2}$))(?P<n>\d{1,2})(\s|$)')}
# Headings sit left of this (PE indents them to ~94pt); bare numbers likewise (up to ~105pt).
# Maths heads sit at ~63pt (78pt in 2022-23 Foundation) and its working is full of lone numbers from ~90pt in.
MARGIN = {'maths': 80}
SECTION = re.compile(r'^Section\s+[A-C]\b', re.I)         # a section banner ends the question above it
# So do the pages between one paper's marking notes and the next (Maths), and the coursework
# rubrics after the last question (PE)
# ("Marking" and "Scheme – Paper 2" can fall on separate lines; a paper's cover starts "Mathematics";
# the Irish bonus-marks table "Marcanna Breise" follows the questions)
BREAK = re.compile(r'^((Marking\s+)?Scheme\s*[–-]\s*Paper|Structure of the marking scheme|Summary of mark allocations'
                   r'|Detailed marking notes|Instructions$|Paper\s+[12]$|Mathematics$|Coimisiún na Scrúduithe Stáit'
                   r'|Marcanna Breise|(Leaving Certificate\s+)?Physical Activity Project|Performance Assessment)', re.I)
BLANK = re.compile(r'\s*BLANK\s+PAGE\s*', re.I)
# Running heads some years print at the top of every page ("Higher Level Biology Marking Scheme 2020")
HEAD = re.compile(r'Marking Scheme|Leaving Certificate', re.I)
HEAD_ZONE = 90
TOP_Y = 20
CONTENTS_HEADINGS = 5
# Questions printed side by side in one box share its crop (2015 HL sets Q3 and Q4 in two columns).
SHARED = {'biology': {'2015-higher-q4': '2015-higher-q3'}}


# Older schemes' footers ("ATAL Chemistry Marking Scheme 2011 / Page 8", "page 10 of 16") that
# crops.py's paper footer rule doesn't know
SCHEME_FOOT = re.compile(r'Marking Scheme|ATAL Chemistry|^Page\s+\d+|page\s+\d+\s+of\s+\d+', re.I)
FOOT_ZONE = 70


def scheme_footer(page, lines):
    ys = [b[1] for b, t in lines if b[1] > page.rect.height - FOOT_ZONE and SCHEME_FOOT.search(t)]
    return min([footer_y(page, lines)] + [y - 2 for y in ys])


# Geography numbers three ways (as the bank does, crops.py): Part One's twelve short questions sit
# in one two-column answer key, so they share a crop of it (number 0, key "partone"); Part Two's
# "Question 1"-"Question 12" are keyed 101-112 and the options "13."-"24." 113-124.
GEO_PART_ONE = re.compile(r'^PART ONE', re.I)
GEO_PART2 = re.compile(r'^(?:Question\s+(?P<n>\d{1,2})\s*([:\-–.].*)?|(?P<a>\d{1,2})A\.\s*.*)$', re.I)  # 2026 OL starts Q9 at "9A."
GEO_OPTION = re.compile(r'^(?P<n>1[3-9]|2[0-4])\.(\s.*)?$')
# Instruction banners, the options' shared descriptors, and the Geographical Investigation rubric
# and topic list after the last question end whatever question is open
GEO_STOP = re.compile(r'^(PART TWO|SECTION\s+\d|In \d{4} candidates|Questions\s+13\s*[-–]|The following annotations'
                      r'|Appendix\s+\d|Excessive GI material|Geographical Investigation|Coimisiún|Marcanna Breise)', re.I)
GEO_PART_TWO = 100


def find_geography(doc):
    questions, current, last = [], None, 0
    for pno, page in enumerate(doc):
        lines = lines_of(page)
        footer = scheme_footer(page, lines)
        head = [b[3] for b, t in lines if b[1] < HEAD_ZONE and HEAD.search(t)]
        cursor = max(head) + 2 if head else TOP_Y
        for (x0, y0, _, y1), text in lines:
            if y0 >= footer or y0 < cursor:
                continue
            number = None
            if GEO_PART_ONE.match(text) and x0 < 300 and not questions and current is None:
                number = 0
            elif ((GEO_STOP.match(text) or GEO_BREAK.match(text)) and x0 < 300
                  # 2019 prints "Questions 4 to 6 / Attempt ONE question" just under "Question 4"
                  and not (current and current['page'] == pno and y0 - current['y'] < 60)) \
                    or (current and current['number'] == 0 and GEO_PART2.match(text)):  # the paper's section banners too
                if current is not None:
                    current['segments'].append((pno, cursor, y0 - 3))
                    questions.append(current)
                    current = None
            if x0 < 110 and number is None:
                m = GEO_PART2.match(text) or GEO_OPTION.match(text)
                n = int(m.group('n') or m.group('a')) if m and m.groupdict().get('n') or (m and m.groupdict().get('a')) else 0
                if n and last < n <= last + 2:
                    number, last = GEO_PART_TWO + n, n
            if number is None:
                continue
            cut = max(min(b[1] for b, t in lines if t.strip() and b[1] < y1 and b[3] > y0) - 3, cursor)
            if current is not None:
                current['segments'].append((pno, cursor, cut))
                questions.append(current)
            current = {'number': number, 'paper': 0, 'segments': [], 'page': pno, 'y': y0}
            cursor = cut
        if current is not None:
            current['segments'].append((pno, cursor, footer))
    if current is not None:
        questions.append(current)
    return questions


# History (Later Modern block only, which always comes first): q1 is the documents-based question,
# then each topic block is one question, Ireland topic N -> q(1+N), Europe topic N -> q(7+N), as in
# crops.py. Headers are centred, so there is no margin rule; the Early Modern block ends the scan.
HIST_SECTION = re.compile(r'^Section\s*(\d)\s*(:|and\b)', re.I)
HIST_EARLY = re.compile(r'^Early Modern$', re.I)
# crops.py's topic header, but the title may follow on the same line ("Ireland: Topic 1 Ireland and the Union", 2006 OL)
HIST_SCHEME_TOPIC = re.compile(r'^(?:(?:Later|Early) Modern\s+)?(Ireland|Europe and the wider world)\s*:?\s*Topic\s*(\d)\b\s*(.*)$', re.I)


def find_history(doc, early=False):
    """Later Modern's questions, or with early=True Early Modern's: numbered alike, in the block after
    the "Early Modern" banner (or the whole of a scheme printed for Early Modern alone)."""
    found, current = {}, None
    skipping = early and any(HIST_EARLY.match(t) for page in doc for _, t in rows_of(page))

    def close(pno, y):
        nonlocal current
        if current is not None:
            current['segments'].append((pno, current.pop('cursor'), y))
            found[current['number']] = current    # a later block with the same number wins
            current = None

    for pno, page in enumerate(doc):
        rows = rows_of(page)
        footer = scheme_footer(page, rows)
        head = [b[3] for b, t in rows if b[1] < HEAD_ZONE and HEAD.search(t)]
        top = max(head) + 2 if head else TOP_Y
        if current is not None:
            current['cursor'] = top
        for i, ((x0, y0, _, _), text) in enumerate(rows):
            if y0 >= footer or y0 < top:
                continue
            if skipping:
                skipping = not HIST_EARLY.match(text)
                continue
            if HIST_EARLY.match(text) and found and not early:
                close(pno, y0 - 3)
                return sorted(found.values(), key=lambda q: q['number'])
            s, t = HIST_SECTION.match(text), HIST_SCHEME_TOPIC.match(text)
            if not (s or t):
                continue
            close(pno, y0 - 3)
            if s and s.group(1) == '1':
                number = 1
            elif t:
                europe, topic = t.group(1)[0] in 'Ee', int(t.group(2))
                title = (t.group(3) or (rows[i + 1][1] if i + 1 < len(rows) else '')).lower()
                titled = [n for (sec, name), n in HIST_TITLES.items()
                          if sec == ('EUR' if europe else 'IRL') and title.startswith(name.lower())]
                # The printed number wins (2016 OL repeats Topic 4's title under Topic 3); the title
                # only settles a number printed twice
                number = (7 if europe else 1) + topic
                if number in found and titled:
                    number = (7 if europe else 1) + titled[0]
            else:
                continue                         # a Section 2 / Section 3 banner only ends the block above
            current = {'number': number, 'paper': 0, 'segments': [], 'cursor': y0 - 3}
        if current is not None:
            current['segments'].append((pno, current['cursor'], footer))
    if current is not None:
        current.pop('cursor', None)
        found[current['number']] = current
    return sorted(found.values(), key=lambda q: q['number'])


# Home Economics numbers its questions afresh in each section: Section A "1."-"14.", Section B
# "Question 1"-"5" ("1."-"5." in older years), Section C's electives "1.(a)", "2.(a)"...; keyed a1,
# b3, c2 like the bank's sectiona/b/c ids. A "Section B" banner moves on a section (one of several
# on a page is a contents list, and doesn't), as does the numbering starting again at 1 where
# there's none; a restart after Section C (the practical coursework notes) ends the scan. Numbers
# sit at 28-81pt; sub-items from ~93pt. Papers and schemes alike.
SECTION_BANNER = re.compile(r'^Section\s+([ABC])$', re.I)
SECTION_HEAD = re.compile(r'^(?:Question\s+(?P<q>\d{1,2})\b|(?P<n>\d{1,2})\.)')
SECTION_MARGIN = 90
# What follows Section C's last question: Home Ec's Food Studies coursework scheme and examiners' appendix
SECTION_END = re.compile(r'^(Area of Practice|Appendix|Food Studies|Assignment\s+\d|LEAVING CERTIFICATE\s+\d{4}|Coimisiún)', re.I)


def find_sectioned(doc):
    pages = [lines_of(page) for page in doc]
    contents = [sum(bool(SECTION_BANNER.match(t)) for _, t in lines) > 1 for lines in pages]
    # With banners to go by, a "1." restarting the count is a list inside a question, except after
    # Section C; Section B's own first question is headed "1.", "1", or not at all, so a banner
    # opens its section's question 1 itself.
    banners = any(not c and any(SECTION_BANNER.match(t) for _, t in lines) for c, lines in zip(contents, pages))
    questions, current, section, last = [], None, 0, 0

    def start(pno, y, number):
        nonlocal current
        if current is not None:
            current['segments'].append((pno, cursor, y))
            questions.append(current)
        current = number and {'number': number, 'paper': 0, 'segments': []}

    for pno, (page, lines) in enumerate(zip(doc, pages)):
        footer = scheme_footer(page, lines)
        head = [b[3] for b, t in lines if b[1] < HEAD_ZONE and HEAD.search(t)]
        cursor = max(head) + 2 if head else TOP_Y
        for (x0, y0, _, _), text in lines:
            if y0 >= footer or y0 < cursor:
                continue
            if section == 2 and current is not None and SECTION_END.match(text):
                start(pno, y0 - 3, None)
                return questions
            banner = not contents[pno] and SECTION_BANNER.match(text)
            m = x0 < SECTION_MARGIN and SECTION_HEAD.match(text)
            n = m and int(m.group('q') or m.group('n'))
            if banner:
                section = 'abc'.index(banner.group(1).lower())
                start(pno, y0 - 3, f'{"abc"[section]}1')
                last, cursor = 1, y0 - 3
                continue
            if n == 1 and last >= 3 and (section == 2 or not banners):
                if section == 2:
                    start(pno, y0 - 3, None)
                    return questions
                section += 1
                last = 0
            if not n or not last < n <= last + 2:
                continue
            start(pno, y0 - 3, f'{"abc"[section]}{n}')
            last, cursor = n, y0 - 3
        if current is not None:
            current['segments'].append((pno, cursor, footer))
    if current is not None:
        questions.append(current)
    return questions


SECTIONED = {'home-economics'}

# Subjects whose questions' scheme pages come from the exam-bank scan (the scheme agents' schemePages), because
# their schemes' headings defeat find_questions: Economics' old Section B restarts at "1.", and several Physics
# schemes print no margin numbers the detector trusts. Second sittings are keyed q101+ (crops.VARIANT_OFFSET).
SCANNED = {'physics', 'economics', 'accounting'}


def scanned_pages(subject):
    """{bank key: [1-based scheme pages]} from the scheme scan results (later files win)."""
    pages = {}
    for f in sorted((DATA / subject).glob('old-run/*.jsonl')) + sorted((DATA / subject).glob('*.jsonl')):
        for line in f.read_text().splitlines():
            try:
                r = json.loads(line)
            except ValueError:
                continue
            res = r.get('result')
            if r.get('type') == 'result' and r.get('key', '').startswith('scheme:') and isinstance(res, dict) \
                    and res.get('schemePages'):
                pages[r['key'][7:]] = res['schemePages']
    return pages


def deferred_key(key):
    """A q101+ key from 2021 on is the deferred sitting; before then (Economics) it is the main paper's Section B."""
    year, _, q = key.split('-')
    return int(q[1:]) > 100 and int(year) >= 2021


# A scanned scheme's question start: "Question 12" anywhere on its line (current Economics centres it), or "Q1 ...",
# "7. This diagram ..." at the very left margin (old Economics runs the number into the text; lists sit further in)
QUESTION_WORD = re.compile(r'^Question\s+(?P<n>\d{1,2})\b', re.I)
INLINE = re.compile(r'^(?:Q\.?\s?(?P<q>\d{1,2})\b|(?P<n>\d{1,2})\.(?:\s|$))')


def printed_number(x0, text):
    m = QUESTION_WORD.match(text) or (x0 < 110 and (HEADING.match(text) or BARE.match(text)))
    if m:
        return int(m.group('n'))
    m = x0 < 60 and INLINE.match(text)
    return int(m.group('q') or m.group('n')) if m else None


def scanned_questions(doc, keys):
    """find_questions' shape from scanned pages: [(key, pages)]. A question starts at its printed number
    (n % 100) at the left margin of its first page, else the page top, and runs to the next question's start
    or the end of its own last page."""
    pages = [lines_of(page) for page in doc]

    def cursor(pno):
        head = [b[3] for b, t in pages[pno] if b[1] < HEAD_ZONE and HEAD.search(t) and not BREAK.match(t)]
        return max(head) + 2 if head else TOP_Y

    starts = []
    for key, pnos in keys:
        first, last = min(pnos) - 1, min(max(pnos), len(doc)) - 1
        n = int(key.rsplit('-q', 1)[1]) % 100
        ys = [b[1] for b, t in pages[first] if printed_number(b[0], t) == n]
        starts.append((first, ys[0] - 3 if ys else cursor(first), key, last))
    starts.sort()
    out = []
    for i, (first, y0, key, last) in enumerate(starts):
        nxt = starts[i + 1] if i + 1 < len(starts) else None
        end_p, end_y = (nxt[0], nxt[1]) if nxt and first <= nxt[0] <= last else (last, None)
        segments = []
        for pno in range(first, end_p + 1):
            top = y0 if pno == first else cursor(pno)
            bottom = end_y if pno == end_p and end_y is not None else scheme_footer(doc[pno], pages[pno])
            if bottom - top < 20:            # two questions with no findable start on one page: give both the page
                top, bottom = cursor(pno), scheme_footer(doc[pno], pages[pno])
            segments.append((pno, top, bottom))
        out.append({'number': int(key.rsplit('-q', 1)[1]), 'paper': 0, 'segments': segments, 'key': key})
    return out


def qkey_of(q):
    """A found question's key after year-level: q7, p2-q7 (Maths), partone (Geography), b3 (Home Ec)."""
    if isinstance(q['number'], str):
        return q['number']
    return 'partone' if q['number'] == 0 else f'p{q["paper"]}-q{q["number"]}' if q['paper'] else f'q{q["number"]}'


def find_questions(doc, subject='', early=False):
    """[{number, paper, segments: [(page_index, y0, y1)]}] in scheme order; paper is 0 unless the
    subject's scheme holds two papers."""
    if subject == 'geography':
        return find_geography(doc)
    if subject == 'history':
        return find_history(doc, early)
    if subject in SECTIONED:
        return find_sectioned(doc)
    pages = [lines_of(page) for page in doc]
    margin = MARGIN.get(subject, 110)
    heading = PAPER_HEADING.get(subject, HEADING)
    if not any(heading.match(t) and not t.isdigit() for lines in pages for b, t in lines if b[0] < margin):
        heading = HEADING
    # A page listing five or more headings is a contents or mark-summary table, not the questions
    counts = [sum(bool(heading.match(t)) and not t.isdigit() for b, t in lines if b[0] < margin) for lines in pages]
    contents = {pno for pno, n in enumerate(counts) if n >= CONTENTS_HEADINGS}
    headed = any(n for pno, n in enumerate(counts) if pno not in contents)
    questions, current, last, paper, run = [], None, 0, 1 if subject in PAPER_HEADING else 0, 1
    for pno, (page, lines) in enumerate(zip(doc, pages)):
        footer = scheme_footer(page, lines)
        head = [b[3] for b, t in lines if b[1] < HEAD_ZONE and HEAD.search(t) and not BREAK.match(t)]
        cursor = max(head) + 2 if head else TOP_Y
        if headed and pno in contents:
            if current is not None:
                questions.append(current)
                current = None
            continue
        for (x0, y0, _, y1), text in lines:
            if y0 >= footer or y0 < cursor:
                continue
            if (SECTION.match(text) or BREAK.match(text)) and x0 < 300 and current is not None:
                current['segments'].append((pno, cursor, y0 - 3))
                questions.append(current)
                current = None
                continue
            if x0 >= margin:
                continue
            m = (heading if headed else BARE).match(text)
            if m and not headed and not paper and int(m.group('n')) == 1 and last >= 5:
                questions, current, last = [], None, 0   # that run was the scheme's numbered notes
            if m and paper:
                printed = int(m.groupdict().get('p') or 0)
                if printed and printed != paper:
                    paper, last = printed, 0
                elif not printed and int(m.group('n')) == 1 and last >= 5:
                    run, last = run + 1, 0     # the next paper (or pass) starts again at Q1
                    paper = run
            # Only the next number in sequence counts (a lone "3" at the margin is otherwise a
            # mark total); one may be skipped, as 2015 HL prints no "4."
            if not m or not last < int(m.group('n')) <= last + 2:
                continue
            # cut above the whole row: a number can sit a little below the text beside it
            cut = max(min(b[1] for b, t in lines if t.strip() and b[1] < y1 and b[3] > y0) - 3, cursor)
            if current is not None:
                current['segments'].append((pno, cursor, cut))
                questions.append(current)
            last = int(m.group('n'))
            current = {'number': last, 'paper': paper, 'segments': []}
            cursor = cut
        if current is not None:
            current['segments'].append((pno, cursor, footer))
    if current is not None:
        questions.append(current)
    if paper and run == 4:
        # 2015 Maths goes through each paper twice: model solutions, then detailed marking notes.
        # Runs 1-2 are Paper 1 and 3-4 Paper 2; a question's notes join its solution.
        merged = {}
        for q in questions:
            q['paper'] = (q['paper'] + 1) // 2
            key = (q['paper'], q['number'])
            if key in merged:
                merged[key]['segments'] += q['segments']
            else:
                merged[key] = q
        questions = list(merged.values())
    return questions


def has_text(text):
    """False for a blank page, or one holding only its page number and running head."""
    text = re.sub(r'Page\s+\d+|ATAL Chemistry', '', HEAD.sub('', BLANK.sub('', text)))
    # Letters in any script: the 2022 Accounting schemes' text layer is glyph ids (ĂĐĐŽƵŶƚƐ), not ASCII.
    return re.search(r'[^\W\d_]{3}', text) is not None


def crop(subject, wanted):
    manifest = {}
    scanned = scanned_pages(subject) if subject in SCANNED else {}
    deferred_done = set()
    for pdf in sorted((ROOT / 'exam-papers' / subject).glob('*-marking-scheme*.pdf' if scanned else '*-marking-scheme.pdf')):
        year, level = pdf.name.split('-')[:2]
        if f'{year}-{level}' not in wanted or 'early-modern' in pdf.name:
            continue                     # a year the bank has no questions from, or History's other period
        doc = fitz.open(pdf)
        img_dir = ROOT / 'exam-images' / subject / year
        img_dir.mkdir(parents=True, exist_ok=True)
        deferred = 'deferred' in pdf.name
        for old in img_dir.glob(f'{level}-*-ms-*.webp'):
            # a rerun may cut a question into fewer pieces; a year's two sittings share the folder
            if not scanned or deferred_key(f'{year}-{level}-{old.name.split("-")[1]}') == deferred:
                old.unlink()
        if scanned:
            keys = [(k, v) for k, v in scanned.items() if k.startswith(f'{year}-{level}-') and deferred_key(k) == deferred]
            found = scanned_questions(doc, keys)
        else:
            found = find_questions(doc, subject)
        for q in found:
            qkey = qkey_of(q)
            images = []
            for pno, y0, y1 in q['segments']:
                page = doc[pno]
                box = content_box(page, y0, y1)
                if box is None or box.height < 2 * PAD + 14 or not has_text(page.get_text(clip=box)):
                    continue
                name = f'{level}-{qkey}-ms-{len(images) + 1}.webp'
                page.get_pixmap(matrix=fitz.Matrix(CROP_ZOOM, CROP_ZOOM), clip=box) \
                    .pil_save(img_dir / name, format='WEBP', quality=78, method=6)
                images.append(f'exam-images/{subject}/{year}/{name}')
            manifest[f'{year}-{level}-{qkey}'] = {
                'scheme': f'exam-papers/{subject}/{pdf.name}',
                'pages': sorted({p + 1 for p, _, _ in q['segments']}), 'images': images,
                **({'start': [q['segments'][0][0] + 1, round(q['segments'][0][1])]} if scanned else {})}
        print(f'{pdf.name:40} {sum(k.startswith(f"{year}-{level}-") for k in manifest):3} questions')
    path = DATA / subject / 'scheme-crops.json'
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(manifest, indent=1))
    return manifest


def scheme_key(subject, key):
    """The scheme-crops.json key that marks a crops.json or bank question key."""
    # Home Ec's bank ids: 2025-HI-sectionb-lipids-Q1 (or -B1) -> 2025-higher-b1
    if m := re.fullmatch(r'(\d{4})-(HI|OR)-section([abc])-.*-[A-Z](\d{1,2})', key):
        return f'{m[1]}-{"higher" if m[2] == "HI" else "ordinary"}-{m[3]}{m[4]}'
    key = SHARED.get(subject, {}).get(key, key)
    if subject == 'geography' and re.fullmatch(r'\d{4}-\w+-q([1-9]|1[0-2])', key):
        key = key.rsplit('-', 1)[0] + '-partone'    # Part One's short questions share its answer key
    return key


def scheme_for(paper, schemes):
    """The scheme the app opens beside a public paper (schemeForPaper in paper-archive.js): same year
    and level, and for History the one printed for the paper's period when they're separate."""
    year, level = paper.split('-')[:2]
    found = [f for f in schemes if f.startswith(f'{year}-{level}-') or f.startswith(f'{year}-common-')]
    period = re.search(r'(early|later)-modern', paper)
    # a deferred paper opens the deferred scheme, and the main paper the main one
    sitting = next((f for f in found if ('deferred' in f) == ('deferred' in paper)), None)
    return next((f for f in found if period and period.group(0) in f), sitting or (found[0] if found else None))


REAL_SHARE = 150    # points of a page: more than a question's last lines carried over


def page_question(parts):
    """The scheme start of the question a student meets on a page, from [(y0, share, start)]."""
    real = sorted(part for part in parts if part[1] >= REAL_SHARE)
    return real[0][2] if real else max(parts, key=lambda part: part[1])[2]


QUESTION_HEAD = re.compile(r'^Question\s+(\d{1,2})\b')


def paper_questions(subject, path):
    """{number: [(page_index, y0, y1)]} for a public paper outside the bank (crops.json covers the
    bank's, cut from the raw downloads), found by crops.py's own detector."""
    import crops
    if subject in SECTIONED:
        return {q['number']: q['segments'] for q in find_sectioned(fitz.open(path))}
    if subject == 'maths':
        # Foundation level heads each question "Question N" at the left margin
        doc = fitz.open(path)
        starts = [(int(m.group(1)), pno, b[1]) for pno, page in enumerate(doc)
                  for b, t in lines_of(page) if b[0] < 80 and (m := QUESTION_HEAD.match(t))]
        out = {}
        for i, (n, pno, y) in enumerate(starts):
            end_p, end_y = (starts[i + 1][1], starts[i + 1][2]) if i + 1 < len(starts) else (len(doc) - 1, doc[-1].rect.height)
            out[n] = [(p, y if p == pno else 0, end_y if p == end_p else doc[p].rect.height)
                      for p in range(pno, end_p + 1)]
        return out
    # crops.py reads raw downloads by key; point it at the public file for this one call
    raw_pdf, crops.SUBJECT = crops.paper_pdf, subject
    crops.paper_pdf = lambda _subject, key: Path(key.removesuffix('-P2'))
    try:
        found = crops.find_questions(str(path) + ('-P2' if 'part-two' in path.name else ''))
    finally:
        crops.paper_pdf = raw_pdf
    return {q['number']: q['segments'] for q in (found[1] if isinstance(found, tuple) else found)}


def page_map(subject):
    """{paper file: {scheme: file, at: [[scheme page, y] per paper page]}}: for each page of a public
    paper, where its question starts in its scheme (1-based page, PDF points from the top). A page's
    question is the first one down it with a real share of it (not the tail of the one before), else
    the one filling most of it. Pages before the first question point at it; pages with none after
    it (blank, end of paper) keep the question before."""
    from hashlib import md5
    from crops import paper_pdf
    folder = ROOT / 'exam-papers' / subject
    schemes = sorted(f.name for f in folder.glob('*-marking-scheme*.pdf' if subject in SCANNED else '*-marking-scheme.pdf'))
    crop_file = DATA / subject / 'scheme-crops.json'
    scanned = json.loads(crop_file.read_text()) if subject in SCANNED and crop_file.exists() else {}
    papers = sorted(f for f in folder.glob('*.pdf') if 'marking-scheme' not in f.name)
    public = {md5(f.read_bytes()).hexdigest(): f.name for f in papers}

    starts = {}       # (scheme file, early modern?) -> {question key: [scheme page, y]}

    def scheme_starts(name, early):
        if (name, early) not in starts and any(v['scheme'].endswith('/' + name) for v in scanned.values()):
            starts[name, early] = {k: v['start'] for k, v in scanned.items() if v['scheme'].endswith('/' + name)}
        if (name, early) not in starts:
            year, level = name.split('-')[:2]
            starts[name, early] = {}
            try:
                found = find_questions(fitz.open(folder / name), subject, early)
            except Exception as error:          # a scanned or malformed scheme maps nothing
                print(f'{name}: {error}')
                found = []
            for q in found:
                pno, y0, _ = q['segments'][0]
                starts[name, early].setdefault(f'{year}-{level}-{qkey_of(q)}', [pno + 1, round(y0)])
        return starts[name, early]

    # paper file -> page -> [(y0, share of the page, scheme start)]
    pages = {}

    def add(name, key, segments):
        scheme = scheme_for(name, schemes)
        start = scheme and scheme_starts(scheme, 'early-modern' in name).get(scheme_key(subject, key))
        for page, y0, y1 in segments if start else []:
            pages.setdefault(name, {}).setdefault(page, []).append((y0, y1 - y0, start))

    files = {}
    bank_crops = DATA / subject / 'crops.json'
    for key, q in (json.loads(bank_crops.read_text()) if bank_crops.exists() else {}).items():
        for seg in q['segments']:
            raw = seg.get('paper', q['paper'])
            if raw not in files:
                files[raw] = (f'{q["year"]}-{q["level"]}-paper-{"one" if raw == "P1" else "two"}.pdf'
                              if subject == 'maths'      # its crops are cut from the public files themselves
                              else public.get(md5(paper_pdf(subject, raw).read_bytes()).hexdigest()))
            if files[raw]:
                add(files[raw], key, [(seg['page'], seg['y0'], seg['y1'])])
    for path in papers:
        year, level = path.name.split('-')[:2]
        if path.name in pages or not scheme_for(path.name, schemes):
            continue
        try:
            found = paper_questions(subject, path)
        except Exception as error:
            print(f'{path.name}: {error}')
            continue
        for number, segments in found.items():
            key = (f'{year}-{level}-{number}' if isinstance(number, str) else f'{year}-{level}-p1-q{number}'
                   if subject == 'maths' else f'{year}-{level}-q{number}')
            add(path.name, key, [(p + 1, y0, y1) for p, y0, y1 in segments])

    out = {}
    for name, by_page in sorted(pages.items()):
        count = fitz.open(folder / name).page_count
        at = [page_question(by_page[n]) if n in by_page else None for n in range(1, count + 1)]
        first = next(i for i, a in enumerate(at) if a)
        for i in range(count):
            at[i] = at[i] or (at[first] if i < first else at[i - 1])
        out[name] = {'scheme': scheme_for(name, schemes), 'at': at}
    path = ROOT / 'exam-images' / subject / 'scheme-map.json'
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(out, separators=(',', ':')))
    unmapped = [f.name for f in papers if f.name not in out and scheme_for(f.name, schemes)]
    print(f'{path.relative_to(ROOT)}: {len(out)} papers' + (f'; no map: {" ".join(unmapped)}' if unmapped else ''))


def read_bank(subject):
    text = (ROOT / f'{subject}-exam-questions.js').read_text()
    head, sep, rest = text.partition('.concat(\n')
    return head + sep, json.loads(rest.rsplit('\n);', 1)[0])


def attach(subject, manifest):
    bank_path = ROOT / f'{subject}-exam-questions.js'
    head, bank = read_bank(subject)
    missing = []
    for q in bank:
        key = scheme_key(subject, q['id'].split('-pp-', 1)[1])
        images = manifest.get(key, {}).get('images')
        if images:
            q['schemeImages'] = images
        else:
            q.pop('schemeImages', None)
            missing.append(key)
    bank_path.write_text(head + json.dumps(bank, indent=1, ensure_ascii=False) + '\n);\n')
    print(f'{len(bank) - len(missing)}/{len(bank)} questions have scheme crops')
    if missing:
        print('no scheme crop:', ' '.join(missing))


if __name__ == '__main__':
    subject = sys.argv[1]
    if sys.argv[2:] == ['map']:
        page_map(subject)
    elif sys.argv[2:] == ['attach']:
        attach(subject, json.loads((DATA / subject / 'scheme-crops.json').read_text()))
    else:
        wanted = {'-'.join(scheme_key(subject, q['id'].split('-pp-', 1)[1]).split('-')[:2]) for q in read_bank(subject)[1]}
        attach(subject, crop(subject, wanted))
        page_map(subject)
