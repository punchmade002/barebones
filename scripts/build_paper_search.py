#!/usr/bin/env python3
"""Write the text of every paper in a subject's Exam papers archive, so students can search it.

Reads exam-papers/<subject>/papers.js (scripts/build_exam_papers.py) and runs pdftotext on each
PDF it lists, writing

  exam-papers/<subject>/text.json   {"<file>": ["page 1 text", "page 2 text", ...], ...}
                                    one line per printed line, blank lines and runs of spaces dropped

paper-archive.js fetches it the first time a student searches that subject's papers. Scanned
papers with no text layer come out as empty pages and simply never match.

    python3 scripts/build_paper_search.py biology
    python3 scripts/build_paper_search.py all

Needs pdftotext (brew install poppler).
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAPERS = ROOT / "exam-papers"


def page_texts(pdf: Path) -> list[str]:
    # -layout keeps each question part's label, "(a)" or "(ii)", at the start of its own line,
    # which is how paper-archive.js finds the whole part around a match
    out = subprocess.run(["pdftotext", "-layout", "-enc", "UTF-8", str(pdf), "-"],
                         capture_output=True, text=True, check=False).stdout
    pages = out.split("\f")[:-1] or [out]
    return [clean_page(p) for p in pages]


# Page furniture that would otherwise end up inside a question part
FOOTER = re.compile(r"^(Leaving Certi?ficate|Page \d+ of \d+$|This question continues|\d{1,3}$)", re.I)


def clean_page(page: str) -> str:
    page = re.sub(r"(\w)-\n\s*(\w)", r"\1\2", page)  # "sustain-" / "able" over a line end
    page = re.sub(r"[\ue000-\uf8ff]", " ", page)       # symbol-font bullets and ticks show as boxes
    lines = (re.sub(r"[ \t]+", " ", line).strip() for line in page.split("\n"))
    return "\n".join(line for line in lines if line and not FOOTER.match(line))


assert clean_page("  (a)   Explain   sustain-\n      able\n\n\n  (b)  Next\uf0d8\n Page 2 of 8\nLeaving Certificate 2026 29") \
    == "(a) Explain sustainable\n(b) Next"


def build(subject: str) -> None:
    listing = (PAPERS / subject / "papers.js").read_text()
    papers = json.loads(listing[listing.index("= [") + 2:].rstrip().rstrip(";"))
    text = {}
    for paper in papers:
        pdf = ROOT / paper["file"]
        if pdf.exists():
            text[paper["file"]] = page_texts(pdf)
    out = PAPERS / subject / "text.json"
    out.write_text(json.dumps(text, ensure_ascii=False, separators=(",", ":")))
    empty = sum(1 for pages in text.values() if not "".join(pages))
    print(f"{subject}: {len(text)} papers, {out.stat().st_size // 1024} KB, {empty} with no text layer")


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    subjects = sorted(p.parent.name for p in PAPERS.glob("*/papers.js")) if sys.argv[1] == "all" else [sys.argv[1]]
    for subject in subjects:
        build(subject)


if __name__ == "__main__":
    main()
