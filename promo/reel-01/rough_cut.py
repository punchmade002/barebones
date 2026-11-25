"""Rough cut of reel 01: the face take, trimmed, with site b-roll popping up and burned captions.

    python3 promo/reel-01/rough_cut.py ~/Downloads/IMG_0875.mov
Writes promo/reel-01/rough_cut.mp4 (1080x1920). Needs internet for the Archivo web font.
Cut points and caption timings come from a whisper word-level transcript of IMG_0875.mov;
a new take needs new SEGMENTS/CAPTIONS.
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).parent
CLIPS = HERE / 'clips'

# Source (start, end) kept from the take. Cut: pauses, "but it doesn't have to be", "So sign up while it's still free and".
SEGMENTS = [(0.00, 2.55), (2.70, 5.62), (7.25, 11.75), (12.00, 15.92), (17.84, 21.17)]

# (source start, source end, text); *word* = accent colour.
CAPTIONS = [
    (2.78, 3.47, 'Most of the time'), (3.47, 4.38, 'you spend studying'), (4.38, 5.62, 'is completely *wasted*'),
    (7.32, 7.63, 'I built a site'), (7.63, 8.44, 'that finds you'), (8.44, 10.13, 'the *20%* of the course'),
    (10.13, 10.91, 'that gets you *80%*'), (10.91, 11.75, 'of the marks'),
    (12.10, 12.43, 'Best bit is,'), (12.43, 13.70, "it's completely *free*"), (13.70, 14.44, 'if you sign up'),
    (14.44, 15.92, 'before next Friday'),
    (17.78, 19.18, 'Send this to your friend'), (19.18, 20.12, "who's still *flexing*"), (20.12, 21.17, 'how long they study for'),
]
HOOK = "The Leaving Cert doesn't have to *ruin your life*"

# (clip, clip start, source start, source end): b-roll card over the chest.
BROLL = [('wall', 0.2, 2.70, 5.62), ('crunch', 3.4, 7.25, 9.68), ('crunchnotes', 3.6, 9.68, 11.75),
         ('landing', 0.3, 12.00, 15.92)]

CARD_W, CARD_X, CARD_Y = 605, 237, 740  # keeps eyes clear; bottom edge only dips into the caption zone with UI, not text


def out_t(src):
    """Map a source timestamp to the cut's timeline."""
    acc = 0.0
    for a, b in SEGMENTS:
        if src <= b:
            return acc + max(0.0, src - a)
        acc += b - a
    return acc


def html(text, kind):
    words = ''.join(f'<em>{w[1:-1]}</em> ' if w.startswith('*') and w.endswith('*') else f'{w} '
                    for w in text.replace('*ruin your life*', '*ruin* *your* *life*').split())
    top = 250 if kind == 'hook' else 560
    size = 92 if kind == 'hook' else 64
    return f"""<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&display=swap" rel="stylesheet">
<style>html,body{{margin:0;background:transparent}}
.c{{position:absolute;left:90px;right:150px;top:{top}px;display:flex;justify-content:center;text-align:center}}
span{{font:900 {size}px/1.02 Archivo;font-stretch:{'75%' if kind == 'hook' else '90%'};text-transform:uppercase;letter-spacing:-.01em;
color:#1A1916;background:#EDEBE6;padding:.08em .22em;box-decoration-break:clone;-webkit-box-decoration-break:clone;border-radius:6px}}
em{{font-style:normal;color:#fa4c06}}</style><div class="c"><span>{words.strip()}</span></div>"""


def render_text(tmp):
    pngs = []
    with sync_playwright() as p:
        page = p.chromium.launch().new_page(viewport={'width': 1080, 'height': 1920})
        items = [(0.0, SEGMENTS[0][1], HOOK, 'hook')] + [(a, b, t, 'cap') for a, b, t in CAPTIONS]
        for i, (a, b, text, kind) in enumerate(items):
            page.set_content(html(text, kind))
            page.wait_for_function('document.fonts.status === "loaded"')
            f = tmp / f'cap{i:02d}.png'
            page.screenshot(path=str(f), omit_background=True)
            pngs.append((f, out_t(a), out_t(b) if kind == 'cap' else out_t(b) - 0.001))
    return pngs


def main(take):
    tmp = Path(tempfile.mkdtemp())
    pngs = render_text(tmp)
    inputs = ['-i', take]
    f = []
    # Face: cut + concat, un-mirror the front camera, fill 1080x1920.
    for i, (a, b) in enumerate(SEGMENTS):
        f.append(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS[v{i}]')
        f.append(f'[0:a:1]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b - a - 0.03}:d=0.03[a{i}]')
    n = len(SEGMENTS)
    f.append(''.join(f'[v{i}][a{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=1[fv][fa]')
    f.append('[fv]hflip,scale=1080:1920,format=yuv420p[base]')
    last, k, prev_end = 'base', 1, -1
    for clip, c0, s0, s1 in BROLL:
        t0, t1 = out_t(s0), out_t(s1)
        pop = 0 if abs(t0 - prev_end) < 0.05 else 1  # back-to-back clips hard-cut; only a fresh card pops in
        prev_end = t1
        inputs += ['-ss', str(c0), '-t', f'{t1 - t0:.3f}', '-i', str(CLIPS / f'{clip}.mp4')]
        f.append(f'[{k}:v]scale={CARD_W}:-2,pad=iw+12:ih+12:6:6:color=0x1A1916,format=yuva420p,'
                 + ('fade=t=in:st=0:d=0.15:alpha=1,' if pop else '') + f'setpts=PTS-STARTPTS+{t0:.3f}/TB[b{k}]')
        f.append(f"[{last}][b{k}]overlay=x={CARD_X - 6}:y='{CARD_Y - 6}+{140 * pop}*max(0,1-(t-{t0:.3f})/0.18)':eval=frame:"
                 f"enable='between(t,{t0:.3f},{t1:.3f})'[o{k}]")
        last, k = f'o{k}', k + 1
    for png, t0, t1 in pngs:
        inputs += ['-i', str(png)]
        f.append(f"[{last}][{k}:v]overlay=0:0:enable='between(t,{t0:.3f},{t1:.3f})'[o{k}]")
        last, k = f'o{k}', k + 1
    f.append('[fa]volume=7dB,alimiter=limit=0.84:level=false[aout]')
    out = HERE / 'rough_cut.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(f),
                    '-map', f'[{last}]', '-map', '[aout]', '-r', '30', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
                    '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(out)], check=True)
    shutil.rmtree(tmp)
    print(f'wrote {out}')


if __name__ == '__main__':
    main(sys.argv[1])
