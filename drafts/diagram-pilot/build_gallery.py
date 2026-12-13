"""Build drafts/diagram-pilot/gallery.html: every pilot SVG beside its cue, light/dark toggle."""
import json, os, html

D = os.path.dirname(os.path.abspath(__file__))
jobs = json.load(open(f'{D}/jobs-a.json')) + json.load(open(f'{D}/jobs-b.json'))
css = open(f'{D}/diagram.css').read()
# The page's own toggle overrides the system theme: .light forces light, .dark forces dark.
dark_vars = css.split('{.dg:not(.light){', 1)[1].split('}}', 1)[0]
cards = []
for j in jobs:
    p = f'{D}/svg/{j["file"]}'
    svg = open(p).read() if os.path.exists(p) else '<p class="missing">Not drawn.</p>'
    cards.append(f'''<article>
  <header><span class="n">{j["n"]:02d}</span><div><h2>{html.escape(j["blockHeading"] or "")}</h2>
  <p class="sub">{html.escape(j["subsection"] or "")} · <code>{j["file"][3:-4]}</code></p></div></header>
  <div class="dg">{svg}</div>
  <p class="cue">{html.escape(j["cue"])}</p>
</article>''')
page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Diagram Pilot</title>
<style>
:root{{--bg:#f6f7f9;--card:#fff;--tx:#1f2328;--mu:#6b7280;--bd:#e3e6ea}}
@media (prefers-color-scheme:dark){{:root:not([data-theme=light]){{--bg:#111418;--card:#1a1f25;--tx:#e6e8eb;--mu:#9aa3ad;--bd:#2a3139}}}}
:root[data-theme=dark]{{--bg:#111418;--card:#1a1f25;--tx:#e6e8eb;--mu:#9aa3ad;--bd:#2a3139}}
body{{margin:0;background:var(--bg);color:var(--tx);font:15px/1.5 system-ui,-apple-system,sans-serif}}
main{{max-width:860px;margin:0 auto;padding:24px 16px 64px}}
h1{{font-size:24px;margin:0 0 4px}} .lead{{color:var(--mu);margin:0 0 20px}}
button{{font:inherit;padding:6px 12px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--tx);cursor:pointer}}
article{{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:18px;margin:0 0 20px}}
header{{display:flex;gap:12px;align-items:flex-start;margin-bottom:10px}}
.n{{font-weight:700;color:var(--mu);font-variant-numeric:tabular-nums;padding-top:2px}}
h2{{font-size:17px;margin:0}} .sub{{margin:2px 0 0;color:var(--mu);font-size:13px}}
.cue{{color:var(--mu);font-size:13px;border-top:1px solid var(--bd);padding-top:10px;margin:12px 0 0}}
.missing{{color:var(--mu)}}
{css}
:root[data-theme=dark] .dg{{{dark_vars}}}
:root[data-theme=light] .dg{{--ink:#1f2328;--soft:#eef2f6;--a1:#2f6fd6;--a2:#d9822b;--a3:#2e9e5b;--a4:#c0392b;--muted:#6b7280}}
</style></head><body><main>
<h1>Diagram pilot</h1>
<p class="lead">Ten notes diagrams drawn by Sonnet from their "Diagram:" cues, one of each kind. The cue sits under each picture.</p>
<p><button onclick="var r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'">Toggle light / dark</button></p>
{''.join(cards)}
</main></body></html>'''
open(f'{D}/gallery.html', 'w').write(page)
print(f'{D}/gallery.html', sum(1 for j in jobs if os.path.exists(f'{D}/svg/{j["file"]}')), 'of', len(jobs), 'drawn')
