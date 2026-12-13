#!/bin/sh
# Render one SVG to PNG with headless Chrome (light theme). Safe to run in parallel.
# Usage: drafts/diagram-pilot/render.sh <file.svg>   -> prints the PNG path (in $RENDER_DIR, default scratchpad)
# Exits non-zero if no fresh PNG was produced, so a stale image is never mistaken for the new one.
set -e
D=$(cd "$(dirname "$0")" && pwd)
S=$(cd "$(dirname "$1")" && pwd)/$(basename "$1"); N=$(basename "$1" .svg)
OUT=${RENDER_DIR:-/private/tmp/claude-501/s/948783870012/scratchpad/renders}; mkdir -p "$OUT"
PNG="$OUT/$N.png"; rm -f "$PNG"
# Window height from the viewBox, drawn 720px wide inside 20px padding.
H=$(python3 -c "import re,sys;m=re.search(r'viewBox=\"\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)',open(sys.argv[1]).read());print(int(float(m.group(2))*720/float(m.group(1)))+60 if m else 760)" "$S")
TMP=$(mktemp -d); T="$TMP/$N.html"
printf '<!doctype html><meta charset=utf-8><link rel=stylesheet href="file://%s/diagram.css"><body style="margin:0;background:#fff"><div class="dg light" style="width:720px;padding:20px">%s</div>' "$D" "$(cat "$S")" > "$T"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --user-data-dir="$TMP/profile" --window-size=760,"$H" --screenshot="$PNG" "file://$T" >/dev/null 2>&1 || true
rm -rf "$TMP"
[ -s "$PNG" ] || { echo "render failed: $1" >&2; exit 1; }
echo "$PNG"
