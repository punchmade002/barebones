"""Find the answer areas (ruled lines, answer boxes) in cropped exam-question images, so the app can lay a text box
over each one and the student types onto the paper (bear-chat.js / app.js exam view).

    python3 scripts/exam_answer_areas.py biology            # writes exam-images/biology/answer-areas.json
    python3 scripts/exam_answer_areas.py biology --show 2015/higher-q7-1.webp   # draws the areas to the scratch file
    python3 scripts/exam_answer_areas.py --self-test

Each image: {"ar": height / width, "a": [areas]}. An area is {x, y, w, h, lh} in fractions of the image (lh: the gap
between ruled lines, so typed text sits on them), in reading order. Only lines with blank paper around them count: table rules have text between them and graph grids
have lines across them, and both are left alone. Marking-scheme images (*-ms-*) are skipped.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
DARK = 140          # grey level below which a pixel is ink
MIN_LINE = 0.10     # a rule is at least this share of the image width
GAP = 4             # dashes or underscores up to this many pixels apart are one line
BLANK = 0.004       # ink share at most this, for the paper between rules to count as empty
LABEL = 0.3         # a row's label ("Name:", "1.", "X:") sits in the first part of the row


def runs(row, min_len):
    """[x0, x1) of each horizontal stretch of ink in a row, joining gaps up to GAP."""
    xs = np.flatnonzero(row)
    if not len(xs):
        return []
    out, start, prev = [], xs[0], xs[0]
    for x in xs[1:]:
        if x - prev > GAP + 1:
            if prev + 1 - start >= min_len:
                out.append((start, prev + 1))
            start = x
        prev = x
    if prev + 1 - start >= min_len:
        out.append((start, prev + 1))
    return out


def find_lines(ink):
    """Horizontal rules as (y, x0, x1), a thick rule (several rows) counted once at its lowest row."""
    h, w = ink.shape
    lines = []
    for y in range(h):
        for x0, x1 in runs(ink[y], int(w * MIN_LINE)):
            # a run this long that is mostly one row thick is a rule, not text (text rows are broken up)
            if ink[y, x0:x1].mean() < 0.9:
                continue
            for ln in lines:
                if y - ln[0] <= 3 and abs(ln[1] - x0) < 6 and abs(ln[2] - x1) < 6:
                    ln[0] = y
                    break
            else:
                lines.append([y, x0, x1])
    return [tuple(ln) for ln in lines]


def blank(ink, y0, y1, x0, x1, pad=3):
    """The paper between two rules is empty: no text, nothing drawn (the rules' own edges and box sides left out)."""
    part = ink[y0 + pad:y1 - pad, x0 + 6:x1 - 6]
    return part.size == 0 or part.mean() <= BLANK


def row_kind(ink, y0, y1, x0, x1, w):
    """What a ruled row holds: ("blank",), ("label", where writing starts) for "Name:", "1.", "X:" in its first part,
    ("margin",) for a part label just left of the box ("(b)"), or ("stem",) for question text running from the margin
    into the row (no writing goes there)."""
    inside = ink[y0 + 3:y1 - 3, x0 + 6:x0 + int(LABEL * (x1 - x0))]
    outside = ink[y0 + 3:y1 - 3, max(0, x0 - int(0.12 * w)):max(0, x0 - 4)]
    has_in = inside.size and inside.mean() > BLANK
    has_out = outside.size and outside.mean() > BLANK
    if has_in and has_out:
        return ("stem",)
    if has_in:
        return ("label", x0 + 6 + int(np.flatnonzero(inside.any(axis=0))[-1]) + 1 + 6)
    return ("margin",) if has_out else ("blank",)


def touches(ink, y, x0, x1):
    """A rule whose ends run into other ink is part of a drawing (a label's leader line, a diagram), not an answer line."""
    h, w = ink.shape
    ends = (ink[max(0, y - 3):y + 4, max(0, x0 - 5):max(0, x0 - 1)], ink[max(0, y - 3):y + 4, min(w, x1 + 1):min(w, x1 + 5)],
            # or something meets its last pixels from above or below
            ink[max(0, y - 7):max(0, y - 2), x0:x0 + 4], ink[y + 3:y + 8, x0:x0 + 4],
            ink[max(0, y - 7):max(0, y - 2), max(0, x1 - 4):x1], ink[y + 3:y + 8, max(0, x1 - 4):x1])
    return any(e.size and e.any() for e in ends)


def crossed(ink, y0, y1, x0, x1):
    """A line running down through an area (a table's cells, a graph grid), past where row labels sit; a box's two
    sides don't count."""
    part = ink[y0:y1, x0 + int(LABEL * (x1 - x0)):x1 - 6]
    if part.shape[0] < 8:
        return False
    return bool((part.mean(axis=0) > 0.8).any())


def areas(path):
    im = Image.open(path).convert("L")
    w, h = im.size
    ink = np.asarray(im) < DARK
    lines = sorted(find_lines(ink))
    one = round(0.032 * w)  # one handwritten line's height on these crops (about 1.3 printed lines)
    used, out = set(), []
    for i, (y, x0, x1) in enumerate(lines):
        if i in used:
            continue
        group = [i]
        # rules below this one, the same width, with empty paper between: one ruled area (a box's top and bottom too)
        # Ruled lines are evenly spaced, at most about two handwritten lines apart.
        for j in range(i + 1, len(lines)):
            yj, a0, a1 = lines[j]
            ly = lines[group[-1]][0]
            gap = yj - ly
            if gap > 2 * one:
                break
            even = len(group) < 2 or abs(gap - (ly - lines[group[-2]][0])) <= 0.35 * gap
            if abs(a0 - x0) < 10 and abs(a1 - x1) < 10 and gap >= 0.5 * one and even and \
                    blank(ink, ly, yj, x0 + int(LABEL * (x1 - x0)), x1):
                group.append(j)
        ys = [lines[k][0] for k in group]
        if len(group) > 1:
            if crossed(ink, ys[0], ys[-1], x0, x1):
                continue
            used.update(group)
            # A labelled row starts an answer ("1." "2.", "Name:" "Function:"); blank rows under it carry it on; a row
            # the question's own text runs into is skipped.
            gap = int(np.median(np.diff(ys)))
            margin = ink[max(0, ys[0] - gap):ys[0] - 2, max(0, x0 - int(0.12 * w)):max(0, x0 - 4)]
            if margin.size and margin.mean() > BLANK and row_kind(ink, ys[0], ys[1], x0, x1, w)[0] == "margin":
                # Older papers: a line per answer with its "(i)" "(ii)" in the margin, written on, not a ruled box.
                for y in ys:
                    out.append({"x": x0, "y": y - gap, "w": x1 - x0, "h": gap, "lh": float(gap)})
                continue
            cur = None
            for a, b in zip(ys, ys[1:]):
                kind = row_kind(ink, a, b, x0, x1, w)
                if kind[0] == "blank" and cur:
                    cur["h"] = b - cur["y"]
                    continue
                if cur:
                    out.append(cur)
                cur = None
                if kind[0] == "stem":
                    continue
                left = kind[1] if kind[0] == "label" else x0
                if x1 - left > 0.05 * w:
                    cur = {"x": left, "y": a, "w": x1 - left, "h": b - a, "lh": float(b - a)}
            if cur:
                out.append(cur)
            continue
        # a single rule: the writing goes on it, so the paper just above it must be empty
        top = y - 2
        while top > max(0, y - one) and not ink[top, x0 + 4:x1 - 4].any():
            top -= 1
        if y - top < 0.6 * one:
            continue  # text or a table cell sits on it: not an answer line
        if touches(ink, y, x0, x1):
            continue
        # The bottom of a drawing box: its sides rise from the rule's ends. You can't type a diagram, so it's left alone.
        # Its top, likewise, with the sides going down.
        if any(side.size and (side[:, x0:x0 + 4].all(axis=0).any() or side[:, x1 - 4:x1].all(axis=0).any())
               for side in (ink[max(0, y - one):y - 2], ink[y + 3:y + one])):
            continue
        # A table's top rule: cell lines run down from it inside its ends (text under a rule is no sign: the next
        # question often starts just below an answer line).
        below = ink[y + 3:y + max(4, one // 2), x0 + 6:x1 - 6]
        if below.size and below.all(axis=0).any():
            continue
        used.add(i)
        top = max(0, y - one)  # a rule near the crop's top edge gets what room there is
        out.append({"x": x0, "y": top, "w": x1 - x0, "h": y - top, "lh": float(y - top)})
    out.sort(key=lambda a: (a["y"], a["x"]))
    return [{k: round(float(v) / (w if k in ("x", "w") else h), 4) for k, v in a.items()} for a in out]


def show(path, found, dest):
    from PIL import ImageDraw
    im = Image.open(path).convert("RGB")
    w, h = im.size
    d = ImageDraw.Draw(im, "RGBA")
    for n, a in enumerate(found, 1):
        box = [a["x"] * w, a["y"] * h, (a["x"] + a["w"]) * w, (a["y"] + a["h"]) * h]
        d.rectangle(box, outline=(250, 76, 6, 255), width=3, fill=(250, 76, 6, 40))
        d.text((box[0] + 4, box[1] + 2), str(n), fill=(250, 76, 6, 255))
    im.save(dest)
    print(f"{len(found)} areas -> {dest}")


def self_test():
    # A synthetic crop: question text, a single answer rule, a ruled box of three gaps, and a table (text between rules).
    a = np.full((820, 1000), 255, np.uint8)
    a[40:52, 100:400] = 0; a[40:52, 100:400:3] = 255          # "text"
    a[120, 100:900] = 0                                         # a single answer rule
    a[200, 100:900] = 0; a[240, 100:900] = 0; a[280, 100:900] = 0; a[320, 100:900] = 0  # a ruled area
    a[200:321, 100] = 0; a[200:321, 899] = 0                    # its box sides
    for y in (400, 440, 480):                                   # a table: text in the rows, cell lines down
        a[y, 100:900] = 0
    for x in (100, 500, 899):
        a[400:481, x] = 0
    a[700, 100:900] = 0; a[790, 100:900] = 0; a[700:791, 100] = 0; a[700:791, 899] = 0  # a drawing box: too tall to rule
    a[540, 60:300] = 0; a[541, 60:300] = 0; a[530:552, 300] = 0                # a leader line into a drawing
    a[415:425, 150:300] = 0; a[455:465, 150:300] = 0
    p = Path("/tmp/_exam_areas_test.png")
    Image.fromarray(a).save(p)
    got = areas(p)
    assert len(got) == 2, got
    assert got[0]["y"] < 0.2 and got[0]["h"] > 0.03, got[0]                      # the single rule, with room above it
    assert abs(got[1]["y"] - 200 / 820) < 0.01 and abs(got[1]["h"] - 120 / 820) < 0.01, got[1]
    assert abs(got[1]["lh"] - 40 / 820) < 0.01, got[1]
    print("self-test ok")


def main(argv):
    if argv[:1] == ["--self-test"]:
        return self_test()
    subject = argv[0]
    base = ROOT / "exam-images" / subject
    if "--show" in argv:
        rel = argv[argv.index("--show") + 1]
        dest = Path(argv[argv.index("--out") + 1]) if "--out" in argv else Path("/tmp") / f"areas-{Path(rel).stem}.png"
        return show(base / rel, areas(base / rel), dest)
    found = {}
    for path in sorted(base.rglob("*.webp")):
        if "-ms-" in path.name:
            continue
        got = areas(path)
        if got:
            w, h = Image.open(path).size
            found[path.relative_to(ROOT).as_posix()] = {"ar": round(h / w, 4), "a": got}
    dest = base / "answer-areas.json"
    dest.write_text(json.dumps(found, separators=(",", ":")))
    print(f"{subject}: {len(found)} images with answer areas, {sum(len(v["a"]) for v in found.values())} areas -> {dest.relative_to(ROOT)}")


if __name__ == "__main__":
    main(sys.argv[1:])
