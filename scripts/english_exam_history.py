"""Build pipeline/exam-info/english-history.json: what came up on every HL English paper.

Reads exam-papers/english/<year>-higher-paper-{one,two}.pdf (via pdftotext -layout) and records, per year:
Paper 1 theme, the three texts, Question B tasks and the seven composition titles; Paper 2 single
texts (with their questions), comparative modes, the unseen poet and the prescribed poets (with their
questions). Tasks are tagged by keyword and summed into frequency tables.

Run: python3 scripts/english_exam_history.py
"""
import json, string, re, subprocess
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAPERS = ROOT / "exam-papers" / "english"
OUT = ROOT / "pipeline" / "exam-info" / "english-history.json"
BANK = ROOT / "english-bank.js"

POETS = ["Bishop", "Keats", "Larkin", "Longley", "Donne", "Mahon", "Rich", "Montague", "Frost",
         "Chuilleanáin", "Hardy", "Boland", "Dickinson", "Wordsworth", "Kavanagh", "Eliot", "Smith",
         "Plath", "Yeats", "Hopkins", "Heaney", "Kennelly", "Durcan", "Meehan", "Shakespeare",
         "Walcott", "Kinsella", "Bly", "Morgan", "Lawrence", "Hughes", "Sexton", "Ó Searcaigh"]
MODES = ["THEME OR ISSUE", "CULTURAL CONTEXT", "SOCIAL SETTING", "GENERAL VISION AND VIEWPOINT", "LITERARY GENRE"]

# Tag rules: first match wins, so the most specific come first.
QB = [("speech/talk", r"\b(speech|talk|address|presentation|toast|eulogy|homily)\b"),
      ("podcast/radio/TV script", r"\b(podcast|radio|broadcast|television|tv|vlog|script|voice-?over)\b"),
      ("letter/email", r"\b(letter|e-?mail)\b"),
      ("article", r"\b(article|feature|column|opinion piece|editorial)\b"),
      ("blog/online post", r"\b(blog|online|post|website|web page|social media)\b"),
      ("diary/reflection", r"\b(diary|journal|personal reflection)\b"),
      ("report/proposal", r"\b(report|proposal|submission|guide|brochure|leaflet|review|advertisement)\b"),
      ("introduction", r"\b(introduc\w*|foreword|preface)\b"),
      ("dialogue/interview", r"\b(dialogue|conversation|interview)\b")]
COMP = [("short story", r"short story|story|narrative"),
        ("personal essay", r"personal essay|personal account|personal reflection|reflective essay"),
        ("descriptive essay", r"descriptive"),
        ("speech/talk", r"\b(speech|talk|address|podcast|radio)\b"),
        ("feature article", r"\b(article|feature|blog|opinion piece|guide)\b"),
        ("discursive essay", r"discursive|essay|argument|persuasive|debate"),
        ("dialogue/drama", r"dialogue|dramatic"),
        ("letter", r"\bletter\b")]
# Several can apply to one poetry question.
POETRY = [("imagery", r"imagery|image"), ("language/style", r"language|style|word|diction|technique"),
          ("themes/concerns", r"theme|concern|explor|subject matter|insight"),
          ("tone/mood/feeling", r"\btone|mood|feeling|emotion"),
          ("personal response", r"your (reasons|feelings)|personal response|do you|speak to you|liking|appeal to you|impact .* on you"),
          ("sound/form", r"sound|music|rhythm|form|structure|read aloud")]


def pdf_text(path, strip_furniture=False):
    if not path.exists():
        return ""
    t = subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True, check=True).stdout
    # page furniture would otherwise land inside question text
    if strip_furniture:
        t = re.sub(r"^\s*(Leaving Certificate Examination,? \d{4}.*|English\s*[–-]\s*Higher Level\s*[–-]\s*Paper \d.*|Page \d+ of \d+|\d{4}\. M\.?\d+.*|Blank Page)\s*$", "", t, flags=re.M)
    return re.sub(r"\n\s*\n", "\n", t)


def between(t, start, end):
    m = re.search(start, t)
    if not m:
        return ""
    rest = t[m.end():]
    e = re.search(end, rest)
    return rest[: e.start()] if e else rest


def cap(s):
    return s[:1].upper() + s[1:]


def squash(s):
    return re.sub(r"\s+", " ", s).strip()


def task(s):
    # tag the instruction ("Write a ..."), not the quoted stimulus, which often mentions "story"
    m = re.search(r"\b(?:write|draft|compose)\b([^.]{0,120})", s, re.I)
    return m.group(1) if m else s


def tag(s, rules, multi=False):
    s = re.sub(r"on your (leaving certificate english )?course|you have studied|that you studied", "", s.lower())
    hits = [k for k, r in rules if re.search(r, s)]
    return hits if multi else (hits[0] if hits else "other")


def year_record(y):
    p1 = pdf_text(PAPERS / f"{y}-higher-paper-one.pdf")
    p2 = pdf_text(PAPERS / f"{y}-higher-paper-two.pdf", strip_furniture=True)
    r = {}
    m = re.search(r"general theme of\s+([^.•]+?)\.?\s*(?:\n\s*•|\n\s*Candidates|\.)", p1, re.I)
    r["theme"] = squash(m.group(1)).strip(" ‘’'\"“”.").title() if m else None
    r["texts"] = [squash(t) for t in re.findall(r"^\s*TEXT [123]\s*[–-]?\s*(.*)$", p1, re.M)][:3]
    r["questionB"] = [{"type": tag(task(b), QB), "q": squash(b)} for b in re.findall(
        r"^\s*QUESTION B\b[^\n]*\n([\s\S]*?)(?=^\s*TEXT [123]|^\s*SECTION II|^\s*Page \d|^\s*Leaving Cert)", p1, re.M)]
    comp = between(p1, r"SECTION II\s+COMPOSING\s+\(", r"Copyright notice|Blank Page")
    # the last title runs into the page footer and acknowledgements; cut it there
    junk = r"\s*(?:Page \d+ of \d+|BLANK PAGE|Leaving Certificate (?:Examination|–)|There is no examination material|Acknowledg|Copyright notice|This document will not).*"
    r["compositions"] = [{"type": cap(tag(task(c), COMP)), "q": re.sub(junk, "", squash(c), flags=re.I)}
                         for c in re.split(r"^\s*[1-7]\.\s", comp, flags=re.M)[1:8]]
    # Section I per text: its title, Question A's parts (marks stay inline, "(15)") and Question B
    sec1 = between(pdf_text(PAPERS / f"{y}-higher-paper-one.pdf", strip_furniture=True),
                   r"COMPREHENDING\s*\(\d+ [Mm]arks\)", r"COMPOSING\s*\(\d+ [Mm]arks\)")
    # Split on each Question A (a text's heading can be part of an image, as in 2008); the text's title is
    # the last TEXT heading before it, and its Question B runs to the next heading or Question A
    heads = list(re.finditer(r"^\s*TEXT ([1-4]|I{1,3}|IV)\b\s*(?:[–-]\s*(\S.*))?$", sec1, re.M))
    qas = list(re.finditer(r"(?im)^\s*QUESTION A\s*(?:[–-].*)?$", sec1))
    r["paper1"] = []
    for i, a in enumerate(qas):
        seg = sec1[a.end(): qas[i + 1].start() if i + 1 < len(qas) else None]
        nxt = re.search(r"^\s*TEXT ([1-4]|I{1,3}|IV)\b\s*(?:[–-]\s*\S.*)?$", seg, re.M)
        seg = seg[: nxt.start()] if nxt else seg
        qa = squash(re.split(r"(?im)^\s*QUESTION B\s*(?:[–-].*)?$", seg)[0])
        qb = squash(between(seg, r"(?im)^\s*QUESTION B\s*(?:[–-].*)?$", r"(?!)"))
        # Newer papers put Question B's marks in its heading ("QUESTION B – 50 Marks"), older ones at the end "(50)"
        hb = re.search(r"(?im)^\s*QUESTION B\s*[–-]\s*(\d+)\s*marks", seg)
        if hb and not re.search(r"\(\d{2}\)\s*$", qb): qb += f" ({hb.group(1)})"
        title = [h for h in heads if h.start() < a.start()]
        t = squash(title[-1].group(2) or "") if title else ""
        r["paper1"].append({"title": string.capwords(t.lower()) if t.isupper() else t,
                            "qa": [p.strip() for p in re.split(r"(?=\((?:i|ii|iii|iv)\)\s)", qa) if p.strip()],
                            "qb": qb, "qbType": tag(task(qb), QB)})

    single = between(p2, r"SECTION I\s+THE SINGLE TEXT", r"SECTION II\s+THE COMPARATIVE")
    heads = list(re.finditer(r"^\s*[A-F]\s{2,}([A-Z][A-Z’'.,:!? ]{3,})\s*[–-]\s*(.+)$", single, re.M))
    r["singleTexts"] = [{"title": squash(h.group(1)).title(), "author": squash(h.group(2)),
                         "q": squash(single[h.end(): heads[i + 1].start() if i + 1 < len(heads) else None])}
                        for i, h in enumerate(heads)]
    compar = between(p2, r"SECTION II\s+THE COMPARATIVE STUDY", r"SECTION III")
    heads = sorted((h for m in MODES for h in re.finditer(r"^\s*[A-D]?\s*(?:THE\s+)?(" + m + r")\s*$", compar, re.M)),
                   key=lambda h: h.start())
    r["comparative"] = [{"mode": h.group(1).title().replace(" Or ", " or ").replace(" And ", " and "), "q": squash(compar[h.end(): heads[i + 1].start() if i + 1 < len(heads) else None])}
                        for i, h in enumerate(heads)]
    r["modes"] = [c["mode"] for c in r["comparative"]]
    unseen = between(p2, r"UNSEEN POEM", r"PRESCRIBED POETRY")
    m = re.search(r"poem by ([A-Z][^\s,.]*(?: [A-Z][^\s,.]*)*)", unseen)
    r["unseenPoet"] = m.group(1) if m else None
    pres = between(p2, r"PRESCRIBED POETRY", r"Copyright notice|Blank Page")
    r["poetry"] = []
    for q in re.split(r"^\s*[1-6]\.\s", pres, flags=re.M)[1:]:
        q = squash(q)
        hit = sorted((p for p in POETS if re.search(r"\b" + p + r"\b", q)), key=q.find)
        r["poetry"].append({"poet": hit[0] if hit else None, "angles": tag(q, POETRY, multi=True), "q": q})
    return r


def main():
    years = {y: year_record(y) for y in range(2001, 2027) if (PAPERS / f"{y}-higher-paper-two.pdf").exists()}
    for y, r in years.items():  # layout drift shows up as a missing count
        assert len(r["compositions"]) >= 6, (y, "compositions")
        assert len(r["poetry"]) >= 4 and all(p["poet"] for p in r["poetry"]), (y, "poets")
        assert y < 2002 or len(r["questionB"]) == 3, (y, "questionB")
        assert y < 2002 or len(r["modes"]) >= 2, (y, "modes")
        assert len(r["paper1"]) >= 3 and all(len(t["qa"]) >= 2 and len(t["qb"]) > 40 for t in r["paper1"]), (y, "paper 1", [(len(t["qa"]), len(t["qb"])) for t in r["paper1"]])

    poets = defaultdict(list)
    for y, r in years.items():
        for p in r["poetry"]:
            poets[p["poet"]].append(y)
    count = lambda key, f: Counter(x for r in years.values() for x in f(r[key])).most_common()
    summary = {
        "poets": {p: ys for p, ys in sorted(poets.items(), key=lambda kv: (-len(kv[1]), -max(kv[1])))},
        "modes": count("modes", lambda ms: ms),
        "questionB": count("questionB", lambda qs: [q["type"] for q in qs]),
        "compositions": count("compositions", lambda cs: [c["type"] for c in cs]),
        "poetryAngles": count("poetry", lambda ps: [a for p in ps for a in p["angles"]]),
        "singleTexts": count("singleTexts", lambda ts: [t["title"] for t in ts]),
    }
    OUT.write_text(json.dumps({"level": "higher", "summary": summary, "years": years}, ensure_ascii=False, indent=1) + "\n")
    # The app's Paper 2 question bank: just the questions, keyed so english.js can match the student's picks
    key = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower().replace("’", "")).strip("-")
    bank = {
        "single": [{"year": y, "text": key(t["title"]), "title": t["title"], "parts": re.split(r"\s+OR\s+", t["q"])}
                   for y, r in years.items() for t in r["singleTexts"]],
        "comparative": [{"year": y, "mode": c["mode"], "parts": re.split(r"\s+OR\s+", c["q"])}
                        for y, r in years.items() for c in r["comparative"]],
        "poetry": [{"year": y, "poet": key(p["poet"]), "q": p["q"]} for y, r in years.items() for p in r["poetry"]],
        "unseen": {y: r["unseenPoet"] for y, r in years.items() if r["unseenPoet"]},
        "paper1": [{"year": y, "theme": r["theme"], "texts": r["paper1"], "compositions": r["compositions"]} for y, r in years.items()],
    }
    BANK.write_text("// Generated by scripts/english_exam_history.py from the HL papers in exam-papers/english. Don't edit.\n"
                    f"window.ENGLISH_BANK = {json.dumps(bank, ensure_ascii=False)};\n")
    print(f"wrote {OUT.relative_to(ROOT)} and {BANK.relative_to(ROOT)}: {len(years)} years")


if __name__ == "__main__":
    main()
