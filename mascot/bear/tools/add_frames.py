"""Draw the Promise and missed-session frames and add them to the bear sprite sheet.

Rebuilds rows 8+ from the original rows 0-7, so running it twice gives the same sheet.
Writes bear-sheet.png, bear-sheet@4x.png, bear-sheet.json, the new gifs, and the new
entries of FRAMES / FPS / LABELS in bear-mascot.js (old entries untouched: for some
frames the JS holds pixels the PNG crops). The clap poses come from clap.json, drawn
by hand for the Promise mockup.
    python3 mascot/bear/tools/add_frames.py
"""
import json
import re
import sys
from pathlib import Path
from PIL import Image

D = Path(__file__).resolve().parent.parent
CLAP = json.load(open(Path(__file__).with_name("clap.json")))
OUTLINE = (36, 20, 15)
BASE_ROWS = 8
sheet = Image.open(D / "bear-sheet.png").convert("RGBA")
base = sheet.crop((0, 0, 640, BASE_ROWS * 40))
IDLE = base.crop((0, 40, 40, 80))

DARK, FUR, WHITE, BLUSH, BROW = (20, 20, 42), (154, 100, 63), (255, 255, 255), (240, 128, 120), (36, 20, 15)
TEAR, TONGUE, SNOUT = (150, 205, 255), (240, 110, 120), (226, 191, 147)
A = 255


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def grid():
    return {(x, y): IDLE.getpixel((x, y))[:3] for x in range(40) for y in range(40) if IDLE.getpixel((x, y))[3]}


def clear_eyes(p):
    for x in range(14, 28):
        for y in range(9, 14):
            if p.get((x, y)) == DARK:
                p[(x, y)] = FUR


def frown(p):
    p[(20, 17)] = SNOUT
    for x, y in ((19, 17), (20, 16), (21, 17)):
        p[(x, y)] = BROW


# ---- Promise screen: pleading eyes, three stages (glints baked in) ----
def plead(stage):
    p = grid(); clear_eyes(p)
    w, h, top = [(3, 3, 10), (4, 4, 9), (4, 5, 9)][stage]
    lefts = [(15, 23), (15, 22), (15, 22)][stage]
    for ex in lefts:
        for x in range(ex, ex + w):
            for y in range(top, top + h):
                p[(x, y)] = DARK
        p[(ex, top)] = WHITE
        if stage >= 1:
            p[(ex + 1, top)] = WHITE; p[(ex, top + 1)] = WHITE
            p[(ex + w - 1, top + h - 2)] = WHITE
        else:
            p[(ex + w - 1, top + h - 1)] = WHITE
        if stage == 2:
            p[(ex + 2, top + 2)] = WHITE
            for x in range(ex, ex + w):
                p[(x, top + h - 1)] = TEAR if x != ex else DARK
            p[(ex + 1, top + h)] = WHITE
    if stage == 0:                     # raised inner brows; the bigger eyes need none
        p[(18, 8)] = BROW; p[(22, 8)] = BROW
    by = 13 if stage == 0 else 14
    for x in (13, 14, 26, 27):
        p[(x, by)] = BLUSH
    return p


# ---- happy claps: the mockup's 2 s loop at 8 fps. Paws together on frames 1, 3, 5 (with sparks), a hop on 10-12 ----
def clap_frames():
    apart = {(x, y): hexrgb(c) for x, y, c in CLAP["apart"]}
    together = {(x, y): hexrgb(c) for x, y, c in CLAP["together"]}
    for x, y in CLAP["sparks"]:
        together[(x, y)] = WHITE
    hop = {10: 1, 11: 2, 12: 1}
    out = []
    for i in range(16):
        f = together if i in (1, 3, 5) else apart
        dy = hop.get(i, 0)
        out.append({(x, y - dy): c for (x, y), c in f.items()})
    return out


# ---- missed sessions ----
def sad():
    p = grid(); clear_eyes(p)
    for ex in (16, 24):
        p[(ex, 12)] = DARK; p[(ex, 13)] = DARK
    for x, y in ((15, 10), (16, 9), (17, 9), (23, 9), (24, 9), (25, 10)):
        p[(x, y)] = BROW
    frown(p)
    return p


def cry(k):
    """Big wet eyes; two tears run down out of step with each other (4 frames)."""
    p = grid(); clear_eyes(p)
    for ex in (15, 23):
        for x in range(ex, ex + 3):
            for y in range(10, 13):
                p[(x, y)] = DARK
        p[(ex, 10)] = WHITE
        for x in range(ex, ex + 3):
            p[(x, 13)] = TEAR
    p[(18, 8)] = BROW; p[(22, 8)] = BROW
    frown(p)
    p[(18, 17)] = BROW; p[(22, 17)] = BROW
    for x, off in ((15, k), (25, (k + 2) % 4)):
        if off < 3:                    # a tear one row lower would cut the jaw outline
            p[(x, 14 + off)] = TEAR; p[(x, 15 + off)] = TEAR
    return p


def dead():
    p = grid(); clear_eyes(p)
    for ex in (15, 23):
        for x, y in ((ex, 10), (ex + 2, 10), (ex + 1, 11), (ex, 12), (ex + 2, 12)):
            p[(x, y)] = DARK
    p[(20, 17)] = SNOUT
    for x in (19, 20, 21):
        p[(x, 17)] = BROW
    p[(21, 18)] = TONGUE; p[(22, 18)] = TONGUE
    return p


def ko():
    """The dead frame turned a quarter-turn anticlockwise (head left), lying on the ground row.
    Sunk 2 rows so the head rests on row 32 too; the arm under him is cut flat with an outline."""
    q = {(y, -x): c for (x, y), c in dead().items()}
    xs = [x for x, _ in q]; ys = [y for _, y in q]
    dx = (40 - (max(xs) - min(xs) + 1)) // 2 - min(xs)
    dy = 32 - max(ys) + 2
    out = {(x + dx, y + dy): c for (x, y), c in q.items()}
    for x in {x for x, y in out if y > 32}:
        out[(x, 32)] = OUTLINE
    return {k: c for k, c in out.items() if k[1] <= 32}


def ghost():
    """The dead frame drained of colour and faded out at the bottom, with a halo. RGBA."""
    p = {}
    for (x, y), (r, g, b) in dead().items():
        v = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255          # CSS grayscale(1)
        v = min(1, max(0, (v * 1.75 - 0.5) * 0.75 + 0.5))         # brightness(1.75) contrast(0.75)
        t = (y + 0.5) / 40                                          # mask: solid to 55%, gone by 96%
        a = 0.85 * min(1, max(0, (0.96 - t) / 0.41))
        # four alpha steps keep the frame data small; a 2x2 ordered dither between steps hides the bands
        a4 = a * 4
        a = (int(a4) + (a4 - int(a4) > (0.125, 0.625, 0.875, 0.375)[(y % 2) * 2 + x % 2])) / 4
        if a > 0:
            n = round(v * 255)
            p[(x, y)] = (n, n, round(min(255, n * 1.04)), round(a * 255))
    HALO, HL = (255, 207, 90, 255), (255, 236, 170, 255)
    for x in range(16, 24):
        p[(x, 1)] = HALO; p[(x, 3)] = HALO
    for x in (14, 15, 24, 25):
        p[(x, 2)] = HALO
    p[(17, 1)] = HL; p[(18, 1)] = HL
    return p


# ---- props (not bear poses) ----
def cloud(k):
    """A rain cloud, 6 frames: three drops falling a third of a cycle apart."""
    rows = ["....aaaa..........", "...abbbba..aaa....", "..abbbbbbaabbba...", ".abbbbbbbbbbbbbaa.",
            "abbbbbbbbbbbbbbbba", "abccbbbbbbbbbbccba", ".acccccccccccccca.", "..aaaaaaaaaaaaaa.."]
    col = {"a": "#6b6862", "b": "#c9c6bf", "c": "#a8a49c"}
    ox, oy = 11, 4
    p = {(ox + x, oy + y): hexrgb(col[ch]) for y, r in enumerate(rows) for x, ch in enumerate(r) if ch != "."}
    for i, x in enumerate((4, 9, 14)):
        ph = ((k + 2 * i) % 6) / 6
        if ph > 0.8:
            continue
        y = 9 + round(ph * 6)
        p[(ox + x, oy + y)] = TEAR; p[(ox + x, oy + y + 1)] = TEAR
    return p


def tomb():
    """Headstone with RIP, grass on the ground row."""
    p = {}
    OUT, STONE, SHADE, LIGHT, GRASS, GRASS2 = "#4d4a45", "#b9b5ad", "#9a968e", "#d6d2ca", "#5f8f3a", "#76a84a"
    for y in range(2, 22):
        for x in range(2, 20):
            inset = {2: 4, 3: 2, 4: 1, 5: 1}.get(y, 0)
            if inset <= x - 2 and x <= 19 - inset:
                p[(x, y)] = STONE
    for (x, y) in list(p):
        if any((x + dx, y + dy) not in p for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            p[(x, y)] = OUT
    for y in range(4, 21):
        if p.get((18, y)) == STONE: p[(18, y)] = SHADE
        if p.get((3, y)) == STONE: p[(3, y)] = LIGHT
    font = {"R": ["11.", "1.1", "11.", "1.1", "1.1"], "I": ["111", ".1.", ".1.", ".1.", "111"], "P": ["11.", "1.1", "11.", "1..", "1.."]}
    for i, ch in enumerate("RIP"):
        for y, row in enumerate(font[ch]):
            for x, v in enumerate(row):
                if v == "1": p[(6 + i * 4 + x, 8 + y)] = OUT
    for x in range(5, 17): p[(x, 15)] = SHADE
    for x in range(22):
        p[(x, 22)] = GRASS2 if x % 3 else GRASS; p[(x, 23)] = GRASS
    for x in (1, 5, 9, 14, 18, 20): p[(x, 21)] = GRASS2
    ox, oy = 9, 32 - 23                                     # grass bottom on the ground row
    return {(x + ox, y + oy): hexrgb(c) for (x, y), c in p.items()}


NEW = [  # name, frames, fps, extra json keys, label
    ("plead", [plead(i) for i in range(3)], 8, {"loop": False, "note": "Promise hold: show frame 0, 1, 2 as the hold fills"}, "Bear looking up, pleading"),
    ("clap", clap_frames(), 8, {}, "Bear clapping"),
    ("sad", [sad()], 1, {}, "Bear looking sad"),
    ("cry", [cry(k) for k in range(4)], 3, {}, "Bear crying"),
    ("dead", [dead()], 1, {}, "Bear with crosses for eyes"),
    ("ko", [ko()], 1, {}, "Bear lying flat on his side"),
    ("ghost", [ghost()], 1, {"note": "semi-transparent: draw it floating up from 'ko'"}, "Bear\u2019s ghost with a halo"),
    ("cloud", [cloud(k) for k in range(6)], 8, {"prop": True}, "A small rain cloud"),
    ("tomb", [tomb()], 1, {"prop": True}, "A headstone reading RIP"),
]

for name, frames, *_ in NEW:
    for f in frames:
        bad = [(x, y) for (x, y) in f if not (0 <= x < 40 and 0 <= y < 40)]
        assert not bad, (name, bad[:3])
        if name not in ("clap", "cloud"):            # clap hops and the cloud floats; everything else stands on row 32
            assert max(y for _, y in f) == 32, (name, max(y for _, y in f))

# ---- the sheet ----
rows = BASE_ROWS + len(NEW)
out = Image.new("RGBA", (640, rows * 40), (0, 0, 0, 0))
out.paste(base, (0, 0))
for r, (name, frames, *_) in enumerate(NEW, start=BASE_ROWS):
    for i, f in enumerate(frames):
        for (x, y), c in f.items():
            out.putpixel((i * 40 + x, r * 40 + y), c if len(c) == 4 else c + (A,))
out.save(D / "bear-sheet.png", optimize=True)
out.resize((2560, rows * 160), Image.NEAREST).save(D / "bear-sheet@4x.png", optimize=True)

meta = json.load(open(D / "bear-sheet.json"))
anims = {k: v for k, v in meta["animations"].items() if v["row"] < BASE_ROWS}
for r, (name, frames, fps, extra, _) in enumerate(NEW, start=BASE_ROWS):
    anims[name] = {"row": r, "frames": len(frames), "fps": fps, **extra}
meta["animations"] = anims
json.dump(meta, open(D / "bear-sheet.json", "w"), indent=2)
open(D / "bear-sheet.json", "a").write("\n")


# ---- frame data for bear-mascot.js, in the format the old frames use ----
def enc(f):
    runs, order = {}, []
    for y in range(40):
        x = 0
        while x < 40:
            c = f.get((x, y))
            if c is None:
                x += 1; continue
            n = 1
            while f.get((x + n, y)) == c:
                n += 1
            key = "#%02x%02x%02x" % c[:3] + ("" if len(c) == 3 or c[3] == 255 else "%02x" % c[3])
            if key not in runs:
                runs[key] = []; order.append(key)
            runs[key].append(f"M{x} {y}h{n}v1h-{n}z")
            x += n
    return [[k, "".join(runs[k])] for k in order]


js_path = D / "bear-mascot.js"
js = open(js_path).read()
m = re.search(r"var FRAMES = (\{.*?\});\n", js)
FR = {k: v for k, v in json.loads(m.group(1)).items() if k in anims and anims[k]["row"] < BASE_ROWS}
for name, frames, *_ in NEW:
    FR[name] = [enc(f) for f in frames]
js = js[:m.start(1)] + json.dumps(FR, separators=(",", ":")) + js[m.end(1):]
m = re.search(r"var FPS = (\{.*?\});", js)
fps = {k: v for k, v in json.loads(m.group(1)).items() if anims.get(k, {}).get("row", 99) < BASE_ROWS}
fps.update({name: f for name, _, f, *_ in NEW})
js = js[:m.start(1)] + json.dumps(fps).replace('": ', '": ') + js[m.end(1):]
m = re.search(r"  var LABELS = \{\n(.*?)\n  \};", js, re.S)
body = m.group(1).split("\n    // new frames")[0].rstrip()   # drop what an earlier run added
if not body.endswith(","):
    body += ","
body += "\n    // new frames (Promise screen, missed sessions)\n    " + ",\n    ".join(
    f"{n}: '{lab}'" for n, _, _, _, lab in NEW)
js = js[:m.start(1)] + body + js[m.end(1):]
open(js_path, "w").write(js)

# ---- gif previews at 4x, like the existing ones ----
for name, frames, fps_, extra, _ in NEW:
    imgs = []
    for f in frames:
        im = Image.new("RGBA", (40, 40), (0, 0, 0, 0))
        for (x, y), c in f.items():
            im.putpixel((x, y), c if len(c) == 4 else c + (A,))
        imgs.append(im.resize((160, 160), Image.NEAREST))
    # GIF has 1-bit transparency: the ghost's faded pixels become solid or clear
    imgs[0].save(D / "gifs" / f"bear-{name}.gif", save_all=True, append_images=imgs[1:],
                 duration=round(1000 / fps_), loop=0, disposal=2, optimize=False)
print("rows", rows, "size", out.size, "new", [n for n, *_ in NEW])
