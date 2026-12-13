#!/bin/sh
# Render one SVG to PNG with headless Chrome, on a white page with the light-theme diagram colours.
# Usage: drafts/diagram-pilot/render.sh drafts/diagram-pilot/svg/01-x.svg  -> drafts/diagram-pilot/png/01-x.png
set -e
D=$(cd "$(dirname "$0")" && pwd); S=$(cd "$(dirname "$1")" && pwd)/$(basename "$1"); N=$(basename "$1" .svg)
T="$D/png/$N.html"
printf '<!doctype html><meta charset=utf-8><link rel=stylesheet href="../diagram.css"><body style="margin:0;background:#fff"><div class="dg light" style="width:760px;padding:20px">%s</div>' "$(cat "$S")" > "$T"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=800,700 --screenshot="$D/png/$N.png" "file://$T" >/dev/null 2>&1
rm -f "$T"; echo "$D/png/$N.png"
