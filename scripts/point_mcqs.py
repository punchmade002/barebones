"""Near-miss multiple-choice questions for the top 10% of Crunch points (temporary first pass).

Each subject's note points are ranked by their Crunch level (<subject>-crunch.js: the written-paper % at
which a point is first needed; lower = more valuable). The lowest-level 10% by count get one question each:
a stem that cues the point, the right answer, and three wrong answers built from the right one with the same
structure and length but changed facts. Test mode asks these first (test-builder.js).

    python3 scripts/point_mcqs.py <subject> package   # drafts/point-mcqs/<subject>/in/NNN.txt
    python3 scripts/point_mcqs.py <subject> merge     # check out/NNN.json, write <subject>-point-mcqs.js

Subjects in FLOOR_SUBJECTS also get at least FLOOR questions per subsection (its most valuable points), so
every subsection can open a test with three good questions (LEARNING.md article 21).

    python3 scripts/point_mcqs.py --self-test

shortcut: 10% only for now; raise SHARE (and regenerate) to grow towards the whole course.
shortcut: subjects built before 2026-12-09 aren't in FLOOR_SUBJECTS. Adding one re-runs `package`, which renumbers
the in/ packages against the existing out/ files; for those catch-ups, package only the new floor points.
"""
import json
import math
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from crunch_points import items  # noqa: E402  (same item ids and text as Crunch)

ROOT = Path(__file__).resolve().parent.parent
SHARE = 0.10
PER_PACKAGE = 25
FLOOR = 3
FLOOR_SUBJECTS = {"accounting"}  # new subjects from 2026-12-09 on; the add-content-subject skill adds each one here


def levels(subject):
    src = (ROOT / f"{subject}-crunch.js").read_text()
    return json.loads(src[src.index("] = ") + 4:].rstrip().rstrip(";"))["levels"]


def skipped(subject):
    """Ids a writer or verifier marked skip (no fair question): the floor moves past them."""
    out = ROOT / "drafts" / "point-mcqs" / subject / "out"
    return {i for f in out.glob("*.json") for i, q in json.loads(f.read_text()).items() if q.get("skip")}


def top_points(subject, lvls=None, floor=None, skip=None):
    """[(item_id, level)] for the top SHARE of points, plus each subsection's best `floor` not skipped, most valuable first."""
    lvls = levels(subject) if lvls is None else lvls
    floor = (FLOOR if subject in FLOOR_SUBJECTS else 0) if floor is None else floor
    skip = skipped(subject) if skip is None else skip
    ranked = sorted(((lv[0], lv[1], f"{sid}.{k}") for sid, pts in lvls.items() for k, lv in pts.items()))
    keep = set(ranked[: math.ceil(len(ranked) * SHARE)])
    for sid in lvls:
        keep.update([r for r in ranked if r[2].startswith(sid + ".") and r[2] not in skip][:floor])
    return [(i, lvl) for lvl, _, i in sorted(keep)]


def self_test():
    lv = {"a-s1": {str(k): [k, 0] for k in range(20)}, "a-s2": {"0": [90, 0], "1": [95, 0], "2": [99, 0], "3": [99, 1]}}
    assert [i for i, _ in top_points("x", lv, 0, set())] == ["a-s1.0", "a-s1.1", "a-s1.2"], "10% of 24 points is 3"
    got = [i for i, _ in top_points("x", lv, 3, set())]
    assert got == ["a-s1.0", "a-s1.1", "a-s1.2", "a-s2.0", "a-s2.1", "a-s2.2"], got  # s2's best three join
    got = [i for i, _ in top_points("x", lv, 3, {"a-s2.1"})]
    assert got[3:] == ["a-s2.0", "a-s2.2", "a-s2.3"], got  # a skipped point hands its floor place to the next one
    print("point_mcqs self-test: OK")


def chapters(subject):
    return {p.stem: json.loads(p.read_text())["chapterId"] for p in (ROOT / "content" / subject).glob("*.json")}


def package(subject):
    all_items = items(subject)
    text = {i: (sid, t, h) for sid, (_, rows) in all_items.items() for i, t, h in rows}
    blocks = {}  # block heading per item, for context
    for p in (ROOT / "content" / subject).glob("*.json"):
        for bi, b in enumerate(json.loads(p.read_text())["notes"]):
            blocks[f"{p.stem}.{bi}"] = b.get("h", "")
    picked = [i for i, _ in top_points(subject) if i in text]
    picked.sort(key=lambda i: [int(x) if x.isdigit() else x for x in re.split(r"(\d+)", i)])  # note order, so a package shares context
    out = ROOT / "drafts" / "point-mcqs" / subject
    (out / "in").mkdir(parents=True, exist_ok=True)
    (out / "out").mkdir(parents=True, exist_ok=True)
    for n in range(0, len(picked), PER_PACKAGE):
        lines = []
        for i in picked[n:n + PER_PACKAGE]:
            sid, t, _ = text[i]
            block = i.rsplit(".", 1)[0]
            siblings = [x for x in all_items[sid][1] if x[0].startswith(block + ".") and x[0] != i]
            lines += [f"ID {i}", f"TOPIC {all_items[sid][0]} > {blocks.get(block, '')}", f"POINT {t}"]
            lines += [f"NEARBY {s[1]}" for s in siblings[:4]]
            lines.append("")
        (out / "in" / f"{n // PER_PACKAGE:03d}.txt").write_text("\n".join(lines))
    print(f"{subject}: {len(picked)} points in {-(-len(picked) // PER_PACKAGE)} packages -> {out / 'in'}")


def words(s):
    return len(s.split())


def check(q):
    """Problems with one generated question."""
    errs = []
    if not isinstance(q.get("q"), str) or len(q["q"]) < 10:
        errs.append("no stem")
    a, d = q.get("a", ""), q.get("d", [])
    if not isinstance(d, list) or len(d) != 3 or not all(isinstance(x, str) and x.strip() for x in d):
        return errs + ["need 3 distractors"]
    norm = lambda s: re.sub(r"[^\w+−=<>×÷]+", " ", s.lower()).strip()  # keep maths signs: (1 − x) ≠ (1 + x)
    if len({norm(x) for x in [a, *d]}) < 4:
        errs.append("duplicate option")
    for x in d:  # same structure: lengths stay close, so length doesn't give the answer away
        if not 0.6 <= words(x) / max(1, words(a)) <= 1.6:
            errs.append(f"length off: {words(x)} vs {words(a)} words")
    return errs


def merge(subject):
    all_items = items(subject)
    hashes = {i: h for _, rows in all_items.values() for i, _, h in rows}
    chap = chapters(subject)
    lv = dict(top_points(subject))
    out = ROOT / "drafts" / "point-mcqs" / subject
    bank, problems, skipped = {}, [], set()
    for f in sorted((out / "out").glob("*.json")):
        for i, q in json.loads(f.read_text()).items():
            if q.get("skip"):  # framing with no testable fact
                skipped.add(i)
                continue
            if i not in lv:
                problems.append(f"{f.name} {i}: not a top point")
                continue
            errs = check(q)
            if errs:
                problems.append(f"{f.name} {i}: {'; '.join(errs)}")
                continue
            sid = i.split(".")[0]
            bank[i] = {"c": chap[sid], "o": f"{sid}-core", "lv": lv[i], "h": hashes[i], "q": q["q"].strip(), "a": q["a"].strip(), "d": [x.strip() for x in q["d"]]}
    missing = [i for i in lv if i in hashes and i not in bank and i not in skipped]
    (out / "problems.txt").write_text("\n".join(problems + [f"missing {i}" for i in missing]) + "\n")
    js = (f"// Generated by scripts/point_mcqs.py. Do not edit by hand.\n"
          f"// Near-miss multiple-choice questions for the top {int(SHARE * 100)}% of Crunch points"
          f"{f' and at least {FLOOR} per subsection' if subject in FLOOR_SUBJECTS else ''}; Test mode asks these first.\n"
          f'(window.POINT_MCQS = window.POINT_MCQS || {{}})["{subject}"] = {json.dumps(bank, ensure_ascii=False, separators=(",", ":"))};\n')
    (ROOT / f"{subject}-point-mcqs.js").write_text(js)
    print(f"{subject}: {len(bank)} questions, {len(skipped)} skipped, {len(problems)} rejected, {len(missing)} missing (see {out / 'problems.txt'})")


def check_package(subject, n):
    """Problems in one agent output, printed for the agent to fix. Writes nothing (agents run this in parallel)."""
    out = ROOT / "drafts" / "point-mcqs" / subject
    ids = re.findall(r"^ID (\S+)$", (out / "in" / f"{n}.txt").read_text(), re.M)
    try:
        result = json.loads((out / "out" / f"{n}.json").read_text())
    except (OSError, ValueError) as e:
        print(f"cannot read out/{n}.json: {e}")
        return
    errs = [f"missing {i}" for i in ids if i not in result] + [f"extra {i}" for i in result if i not in ids]
    errs += [f"{i}: {e}" for i, q in result.items() if not q.get("skip") for e in check(q)]
    print("\n".join(errs) if errs else f"OK: {len(ids)} ids, {sum(1 for q in result.values() if q.get('skip'))} skipped")


if __name__ == "__main__":
    if sys.argv[1:] == ["--self-test"]:
        self_test()
    elif sys.argv[2] == "check":
        check_package(sys.argv[1], sys.argv[3])
    else:
        {"package": package, "merge": merge}[sys.argv[2]](sys.argv[1])
