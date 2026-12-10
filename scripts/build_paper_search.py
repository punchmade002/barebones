#!/usr/bin/env python3
"""Write the text of every paper in a subject's Exam papers archive, so students can search it.

Reads exam-papers/<subject>/papers.js (scripts/build_exam_papers.py) and runs pdftotext on each
PDF it lists, writing

  exam-papers/<subject>/text.json   {"<file>": ["page 1 text", "page 2 text", ...], ...}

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
    out = subprocess.run(["pdftotext", "-enc", "UTF-8", str(pdf), "-"],
                         capture_output=True, text=True, check=False).stdout
    # pdftotext ends each page with a form feed; join words split over a line end ("sustain-\nable")
    pages = out.split("\f")[:-1] or [out]
    # Private-use characters are symbol-font bullets and ticks that show as boxes in a browser
    return [re.sub(r"\s+", " ", re.sub(r"(\w)-\n(\w)|[\ue000-\uf8ff]", lambda m: m.group(1) + m.group(2) if m.group(1) else " ", p)).strip()
            for p in pages]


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
