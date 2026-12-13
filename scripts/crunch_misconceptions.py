"""Merge and check the misconception map for one subject (PHASES.md phase 3b step 3).

    python3 scripts/crunch_misconceptions.py accounting

Reads drafts/crunch/<subject>/misc-out/*.json (one Haiku job output per chapter: a list of
{trap, kind, points, text, fix, source}) and writes content/crunch/<subject>-misconceptions.json,
a list of {kind, points, text, fix, source}. Point ids must exist in content/crunch/<subject>-points.json.
Exits 1 if any entry is bad; entries with no points are listed for review but kept out of the output.
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def problems(entry, point_ids):
    errs = []
    if entry.get("kind") not in ("misconception", "exam-error"):
        errs.append(f"bad kind {entry.get('kind')!r}")
    for key in ("text", "fix", "source"):
        if not str(entry.get(key, "")).strip():
            errs.append(f"empty {key}")
    if "CER" not in str(entry.get("source", "")):
        errs.append("source has no CER citation")
    errs += [f"unknown point {p}" for p in entry.get("points", []) if p not in point_ids]
    return errs


def main(subject):
    point_ids = set(json.loads((ROOT / "content" / "crunch" / f"{subject}-points.json").read_text()))
    out, bad, empty = [], [], []
    for f in sorted((ROOT / "drafts" / "crunch" / subject / "misc-out").glob("*.json")):
        for entry in json.loads(f.read_text()):
            where = f"{f.stem} {entry.get('trap')}"
            errs = problems(entry, point_ids)
            if errs:
                bad.append(f"{where}: {'; '.join(errs)}")
            elif not entry.get("points"):
                empty.append(where)
            else:
                out.append({k: entry[k] for k in ("kind", "points", "text", "fix", "source")})
    for line in bad + [f"{w}: no points (review)" for w in empty]:
        print(line)
    if bad:
        return 1
    dest = ROOT / "content" / "crunch" / f"{subject}-misconceptions.json"
    dest.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    kinds = sum(e["kind"] == "misconception" for e in out)
    print(f"wrote {dest.relative_to(ROOT)}: {len(out)} entries ({kinds} misconception, {len(out) - kinds} exam-error), {len(empty)} left out with no points")
    return 0


if __name__ == "__main__":
    assert not problems({"kind": "exam-error", "points": ["x"], "text": "t", "fix": "f", "source": "CER 2018 HL"}, {"x"})
    assert problems({"kind": "trap", "points": ["y"], "text": "", "fix": "f", "source": "own"}, {"x"})
    sys.exit(main(sys.argv[1]))
