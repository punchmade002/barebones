"""Trace the dotted wordmark PNG into vector dots and lay two copies on a 100 x 50 mm sticker."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'design_handoff_barebones_landing/assets/logo-wordmark.png'
OUT = ROOT / 'design_handoff_barebones_landing/assets/sticker-2x1.svg'

W, H = 100, 50        # sticker size, mm
LOGO_W = 86           # wordmark width, mm
GAP = 7               # space between the two wordmarks, mm
CORNER = 3            # sticker corner radius, mm
ORANGE = '#fa4c06'

alpha = np.array(Image.open(SRC).convert('RGBA'))[:, :, 3] > 128
labels, n = ndimage.label(alpha)
boxes = ndimage.find_objects(labels)
dots = [(s[1].start, s[0].start, s[1].stop - s[1].start, s[0].stop - s[0].start) for s in boxes]

# Each dot should be a lone square-ish blob; merged dots would mean the trace is wrong.
sizes = [w for _, _, w, _ in dots] + [h for _, _, _, h in dots]
assert max(sizes) < 1.5 * np.median(sizes), f'dots merged: sizes {min(sizes)}..{max(sizes)}'

x0 = min(x for x, _, _, _ in dots)
y0 = min(y for _, y, _, _ in dots)
src_w = max(x + w for x, _, w, _ in dots) - x0
src_h = max(y + h for _, y, _, h in dots) - y0
scale = LOGO_W / src_w
logo_h = src_h * scale
dot = float(np.median(sizes)) * scale
rx = dot * 0.13       # same corner rounding as the PNG dots

pad_x = (W - LOGO_W) / 2
pad_y = (H - 2 * logo_h - GAP) / 2
assert pad_y > 3, f'too little top/bottom padding: {pad_y:.1f} mm'

rects = ''.join(
    f'<rect x="{(x - x0) * scale:.3f}" y="{(y - y0) * scale:.3f}" '
    f'width="{w * scale:.3f}" height="{h * scale:.3f}" rx="{rx:.3f}"/>'
    for x, y, w, h in dots
)
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{W}mm" height="{H}mm" viewBox="0 0 {W} {H}">
  <title>barebones sticker, {W} x {H} mm</title>
  <defs><g id="wordmark" fill="{ORANGE}">{rects}</g></defs>
  <rect id="sticker" width="{W}" height="{H}" rx="{CORNER}" fill="#ffffff" stroke="#bbbbbb" stroke-width="0.2"/>
  <use xlink:href="#wordmark" href="#wordmark" x="{pad_x:.3f}" y="{pad_y:.3f}"/>
  <use xlink:href="#wordmark" href="#wordmark" x="{pad_x:.3f}" y="{pad_y + logo_h + GAP:.3f}"/>
</svg>
'''
OUT.write_text(svg)

# Print PDF: page is exactly the sticker, no cut line drawn (the printer's die cut does the edge and corners).
from reportlab.lib.colors import HexColor
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

pdf = canvas.Canvas(str(OUT.with_suffix('.pdf')), pagesize=(W * mm, H * mm))
pdf.setTitle(f'barebones sticker, {W} x {H} mm')
pdf.setFillColor(HexColor(ORANGE))
for top in (pad_y, pad_y + logo_h + GAP):
    for x, y, w, h in dots:
        px, py, pw, ph = pad_x + (x - x0) * scale, top + (y - y0) * scale, w * scale, h * scale
        pdf.roundRect(px * mm, (H - py - ph) * mm, pw * mm, ph * mm, rx * mm, stroke=0, fill=1)  # PDF y runs upward
pdf.save()
print(f'{n} dots, wordmark {LOGO_W} x {logo_h:.1f} mm, side padding {pad_x:.1f} mm, '
      f'top/bottom padding {pad_y:.1f} mm, gap {GAP} mm -> {OUT.relative_to(ROOT)}', file=sys.stderr)
