"""Draws the bear's climbing and cheering frames and adds them to bear-mascot.js and the sprite sheets.

Run from this folder:  python3 make_frames.py [--preview out.png]
Frames are built from the existing sprite (head, palette) plus outlined limb strokes, so they match his style.
"""
import json, re, sys
from PIL import Image

PAL = {'a': '#24140f', 'b': '#9a643f', 'c': '#c98d79', 'd': '#14142a', 'e': '#2a1a14', 'f': '#e2bf93',
       'g': '#6e4328', 'h': '#ff7a1c', 'i': '#c94a0c', 'j': '#ffb04a', 'w': '#fff6d6'}
INV = {v: k for k, v in PAL.items()}
SIZE = 40
SHIFT = 5          # px the paws, then the body, then the feet move per climb cycle (daily.html moves him SHIFT px per loop)
sheet = Image.open('bear-sheet.png').convert('RGBA')


def cell(row, col):
    g = [['.'] * SIZE for _ in range(SIZE)]
    for y in range(SIZE):
        for x in range(SIZE):
            p = sheet.getpixel((col * SIZE + x, row * SIZE + y))
            if p[3]:
                g[y][x] = INV.get('#%02x%02x%02x' % p[:3], 'b')
    return g


def blank():
    return [['.'] * SIZE for _ in range(SIZE)]


def stamp(g, art, x0, y0):
    for y, line in enumerate(art):
        for x, ch in enumerate(line):
            if ch != '.' and 0 <= y0 + y < SIZE and 0 <= x0 + x < SIZE:
                g[y0 + y][x0 + x] = ch


def limb(g, pts, end=None, pad=None):
    """Thick outlined stroke through pts, with an optional paw/fist blob at the end."""
    mask = set()
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        n = max(abs(x2 - x1), abs(y2 - y1), 1)
        for i in range(n + 1):
            cx, cy = round(x1 + (x2 - x1) * i / n), round(y1 + (y2 - y1) * i / n)
            for dx in (0, 1):
                for dy in (0, 1):
                    mask.add((cx + dx, cy + dy))
    if end:
        ex, ey = pts[-1]
        for dx in range(-1, end - 1):
            for dy in range(-1, end - 1):
                mask.add((ex + dx, ey + dy))
    ring = {(x + dx, y + dy) for x, y in mask for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))} - mask
    for x, y in ring:
        if 0 <= x < SIZE and 0 <= y < SIZE:
            g[y][x] = 'a'
    for x, y in mask:
        if 0 <= x < SIZE and 0 <= y < SIZE:
            g[y][x] = 'g'
    for x, y in pad or []:
        g[y][x] = 'c'


# ------------------------------------------------------------------ climb (side view, hugging a trunk on his right)
walk = cell(0, 0)
HEAD = [''.join(walk[y][25:39]).replace('h', 'b').replace('i', 'b').replace('j', 'b') for y in range(9, 20)]
HEAD[6] = HEAD[6][:6] + 'b' + HEAD[6][7:]   # tidy the eye shine
BODY = [
    "....ahhhhhhhhhha..",
    "...ahhihhihhhhia..",
    "..aabiiiiiiiiiba..",
    ".abbbbbbbbbbbbffa.",
    ".abbbbbbbbbbbfffba",
    "abbbbbbbbbbbbffffa",
    "abjbbbbbbbbbbffffa",
    "abhbbbbbbbbbbffffa",
    "abjbbbbbbbbbbffffa",
    "abbbbbbbbbbbbffffa",
    ".abbbbbbbbbbbfffba",
    ".abbbbbbbbbbbbffba",
    "..abbbbbbbbbbbbba.",
    "...abbbbbbbbbbba..",
    "....aaaaaaaaaaa...",
]
TRUNK = 33         # first column of the trunk, in sprite pixels


def eye(g, x, y, happy):
    if happy:
        g[y][x] = 'b'; g[y][x - 1] = 'd'; g[y - 1][x] = 'd'; g[y][x + 1] = 'd'
    else:
        g[y][x] = 'd'


def climber(body_y, paw_y, foot_y, happy=False, free_arm=None, sparkle=False):
    """body_y: head top row. paw_y / foot_y: rows where the paws and feet grip the trunk."""
    g = blank()
    hx, bx = 15, 15
    # far arm and leg, behind him
    limb(g, [(bx + 11, body_y + 12), (TRUNK - 3, body_y + 6), (TRUNK - 2, paw_y - 1)], end=3)
    limb(g, [(bx + 6, body_y + 22), (bx + 10, foot_y - 4), (TRUNK - 2, foot_y - 1)], end=3)
    stamp(g, BODY, bx, body_y + 10)
    stamp(g, HEAD, hx, body_y)
    eye(g, hx + 6, body_y + 7, happy)
    # near leg: hip -> knee sticking out -> foot on the trunk
    knee = (bx + 4, min(foot_y - 2, body_y + 25)) if foot_y - body_y < 30 else (bx + 8, body_y + 27)
    limb(g, [(bx + 6, body_y + 20), knee, (TRUNK - 2, foot_y)], end=3, pad=[(TRUNK, foot_y), (TRUNK, foot_y + 1)])
    if free_arm:   # one paw off the trunk, fist pumping
        limb(g, [(bx + 6, body_y + 13)] + free_arm, end=4)
    else:
        limb(g, [(bx + 10, body_y + 15), (TRUNK - 4, body_y + 9), (TRUNK - 3, paw_y + 2), (TRUNK - 2, paw_y)], end=3, pad=[(TRUNK, paw_y), (TRUNK, paw_y + 1)])
    if sparkle:
        sparkles(g, [(6, body_y + 2), (10, body_y - 3), (3, body_y + 9)])
    return g


def sparkles(g, pts):
    for x, y in pts:
        for dx, dy in ((0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)):
            if 0 <= x + dx < SIZE and 0 <= y + dy < SIZE and g[y + dy][x + dx] == '.':
                g[y + dy][x + dx] = 'j' if (dx or dy) else 'w'


B = 9   # head top row at rest
climb = [
    climber(B, B + 3, B + 23),                          # holding on
    climber(B, B + 3 - SHIFT, B + 23),                  # arms reach up first
    climber(B - SHIFT, B + 3 - SHIFT, B + 23),          # body slides up after them
    climber(B - SHIFT, B + 3 - SHIFT, B + 23 - SHIFT),  # then the legs pull up
]
climbjoy = [climber(B, B + 3, B + 23, happy=True), climber(B, B + 3, B + 23, happy=True, sparkle=True)]
climbcheer = [
    climber(B, B + 3, B + 23, happy=True, free_arm=[(14, B + 12), (12, B + 8)]),
    climber(B, B + 3, B + 23, happy=True, free_arm=[(14, B + 10), (13, B + 4)], sparkle=True),
    climber(B, B + 3, B + 23, happy=True, free_arm=[(14, B + 10), (13, B + 3)], sparkle=True),
    climber(B, B + 3, B + 23, happy=True, free_arm=[(14, B + 12), (12, B + 7)]),
]

# ------------------------------------------------------------------ cheer (front view fist pump, from the wave pose)
def cheerer(fist, hop, happy=True, sparkle=False):
    base = cell(5, 2)
    g = blank()
    for y in range(SIZE):              # drop the waving arm, keep the body
        for x in range(SIZE):
            ch = base[y][x]
            if ch == '.' or (x >= 30 and y < 24) or (x >= 28 and 9 < y < 19 and ch in 'gac'):
                continue
            g[y][x] = ch
    for y in range(18, 24):            # close up his right side where the arm was
        for x in range(28, 33):
            if g[y][x] == 'g':
                g[y][x] = 'b'
    g[18][28] = 'a'; g[19][28] = 'h'; g[20][28] = 'h'; g[19][29] = 'a'; g[20][29] = 'a'; g[21][29] = 'a'
    for y in range(22, 24):
        g[y][30] = 'a'
    if happy:
        for ex in (16, 24):
            g[11][ex] = 'b'; g[12][ex] = 'b'
            g[12][ex - 1] = 'd'; g[11][ex] = 'd'; g[12][ex + 1] = 'd'
        g[17][19] = 'e'; g[17][20] = 'c'; g[17][21] = 'e'   # open grin under the nose
    limb(g, [(27, 21)] + fist, end=4)
    fx, fy = fist[-1]
    g[fy - 1][fx - 1] = 'b'; g[fy - 1][fx] = 'b'   # knuckle highlight
    if sparkle:
        sparkles(g, [(fx + 4, fy - 3), (7, 9), (fx - 6, fy - 4)])
    if hop:
        g = g[hop:] + [['.'] * SIZE for _ in range(hop)]
    return g


cheer = [
    cheerer([(31, 18), (31, 15)], 0),
    cheerer([(31, 16), (31, 9)], 2, sparkle=True),
    cheerer([(31, 16), (31, 8)], 2, sparkle=True),
    cheerer([(31, 18), (31, 14)], 0),
]

NEW = {'climb': (climb, 14), 'climbjoy': (climbjoy, 4), 'climbcheer': (climbcheer, 8), 'cheer': (cheer, 8)}
LABEL = {'climb': 'Bear climbing a tree', 'climbjoy': 'Bear holding the tree, beaming',
         'climbcheer': 'Bear hanging on with one paw, punching the air', 'cheer': 'Bear punching the air'}


def to_paths(g):
    runs = {}
    for y in range(SIZE):
        x = 0
        while x < SIZE:
            ch = g[y][x]
            if ch == '.':
                x += 1; continue
            n = 1
            while x + n < SIZE and g[y][x + n] == ch:
                n += 1
            runs.setdefault(PAL[ch], []).append('M%d %dh%dv1h-%dz' % (x, y, n, n))
            x += n
    return [[col, ''.join(d)] for col, d in runs.items()]


def write_js():
    src = open('bear-mascot.js').read()
    m = re.search(r'var FRAMES = (\{.*?\});\n', src, re.S)
    frames = json.loads(m.group(1))
    for name, (fr, _) in NEW.items():
        frames[name] = [to_paths(g) for g in fr]
    src = src[:m.start(1)] + json.dumps(frames, separators=(',', ':')) + src[m.end(1):]
    m = re.search(r'var FPS = (\{.*?\});', src)
    fps = json.loads(m.group(1))
    fps.update({k: v[1] for k, v in NEW.items()})
    src = src[:m.start(1)] + json.dumps(fps) + src[m.end(1):]
    for k, v in LABEL.items():
        if "%s: '" % k not in src:
            src = src.replace("surprise: 'Bear jumping in surprise'", "surprise: 'Bear jumping in surprise',\n    %s: '%s'" % (k, v), 1)
    open('bear-mascot.js', 'w').write(src)


def write_sheets():
    meta = json.load(open('bear-sheet.json'))
    rows = max(a['row'] for a in meta['animations'].values()) + 1
    for name in NEW:
        if name not in meta['animations']:
            meta['animations'][name] = {'row': rows, 'frames': len(NEW[name][0]), 'fps': NEW[name][1]}
            rows += 1
    old = Image.open('bear-sheet.png').convert('RGBA')
    out = Image.new('RGBA', (max(old.width, 16 * SIZE), rows * SIZE))
    out.paste(old.crop((0, 0, old.width, min(old.height, 8 * SIZE))), (0, 0))
    for name, (fr, _) in NEW.items():
        r = meta['animations'][name]['row']
        for i, g in enumerate(fr):
            for y in range(SIZE):
                for x in range(SIZE):
                    if g[y][x] != '.':
                        out.putpixel((i * SIZE + x, r * SIZE + y), Image.new('RGB', (1, 1), PAL[g[y][x]]).getpixel((0, 0)) + (255,))
    out.save('bear-sheet.png')
    out.resize((out.width * 4, out.height * 4), Image.NEAREST).save('bear-sheet@4x.png')
    json.dump(meta, open('bear-sheet.json', 'w'), indent=2)


def preview(path):
    order = list(NEW)
    img = Image.new('RGBA', (8 * SIZE * 6, len(order) * SIZE * 6), (60, 40, 50, 255))
    for r, name in enumerate(order):
        for i, g in enumerate(NEW[name][0]):
            tile = Image.new('RGBA', (SIZE, SIZE), (250, 160, 90, 255))
            if name.startswith('climb'):
                for y in range(SIZE):
                    for x in range(TRUNK, SIZE):
                        tile.putpixel((x, y), (107, 58, 34, 255))
            for y in range(SIZE):
                for x in range(SIZE):
                    if g[y][x] != '.':
                        h = PAL[g[y][x]]
                        tile.putpixel((x, y), (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16), 255))
            img.paste(tile.resize((SIZE * 6 - 6, SIZE * 6 - 6), Image.NEAREST), (i * SIZE * 6, r * SIZE * 6))
    img.save(path)


if __name__ == '__main__':
    if '--preview' in sys.argv:
        preview(sys.argv[sys.argv.index('--preview') + 1])
    else:
        write_js(); write_sheets()
        print('added', ', '.join(NEW))
