"""Build drafts/diagrams/gallery.html: all drawn notes diagrams, filterable by subject, with the blind
accuracy check verdict on the sampled ones and known flags (invented data, facts from memory, crude maps)."""
import json, os, html, collections

D = os.path.dirname(os.path.abspath(__file__))
P = f'{D}/../diagram-pilot'
jobs = json.load(open(f'{D}/manifest.json'))
res = json.load(open(f'{D}/check/results.json'))
FLAGS = {  # from the drawers' own reports; each needs a human decision before shipping
    'geo-population-migration-s3--172b931a': 'invented data: immigrant numbers made up',
    'geo-population-migration-s4--ad7aee44': 'invented data: per-country bar heights',
    'geo-graph-skills-s2--a8d43ae5': 'invented data: male/female split per age group',
    'ch10-s4--7c6424df': 'invented data: four middle months',
    'chem22-s2--45ec410a': 'from memory: fuel-cell half-equations not in the notes',
    'geo-option-atmosphere-ocean-s4--c78e25fa': 'from memory: surface wind names not in the notes',
    'chem7-s1--624eef79': 'from memory: most ionisation energies not in the notes',
    'chem12-s2--6977f71d': 'from memory: indicator colour-change ranges',
    'geo-option-atmosphere-ocean-s1--6a8069aa': 'from memory: layer heights (notes empty)',
    'bio35-s4--329f41b1': 'invented example sequence',
    'bio26-s3--4404e3bb': 'cue refers to an exam "graph Y" the drawer never saw',
    'geo-plate-tectonics-s3--d968dbf6': 'crude hand-plotted world map',
    'geo-region-continental-s1--e8970a03': 'crude hand-plotted map',
    'geo-region-european-s2--656f76a5': 'crude hand-plotted map',
    'geo-region-ireland-s2--867bdea2': 'crude hand-plotted map',
    'geo-option-atmosphere-ocean-s4--171fd86b': 'crude world map',
    'geo-option-atmosphere-ocean-s5--d79f8f1e': 'crude world map',
    'chem9-s3--d9856570': 'invented units: notes context was empty',
    'phy13-s1--ff280d1c': 'cue and notes disagree on block orientation; drawer followed the notes',
    'bio22-s4--cff8aac2': 'sixth step is not in the notes',
    'phy11-s1--b3fd271e': 'black can turns light in dark mode, and its colour is the point',
    'bio24-s2--de50b0cd': 'weak drawing: buttercup half-flower is a single crude petal',
}
css = open(f'{P}/diagram.css').read()
dark_vars = css.split('{.dg:not(.light){', 1)[1].split('}}', 1)[0]
cards = []
for j in sorted(jobs, key=lambda j: (j['subject'], j['id'])):
    svg = open(f'{D}/svg/{j["file"]}').read()
    r = res.get(j['id']); f = FLAGS.get(j['id'])
    if r: r = {**r, 'verdict': 'fixed' if 'FIXED' in r.get('adjudication', '') else r['final'], 'reason': r.get('adjudication', r['reason'])}
    tags = (f'<span class="v {r["verdict"]}">checked: {r["verdict"]}</span>' if r else '') + \
           (f'<span class="v flag">flag</span>' if f else '')
    notes = (f'<p class="why">{html.escape(r["reason"])}</p>' if r and r['verdict'] != 'pass' else '') + \
            (f'<p class="why">{html.escape(f)}</p>' if f else '')
    cards.append(f'''<article data-s="{j["subject"]}" data-c="{r["verdict"] if r else ''}" data-f="{1 if f else ''}">
  <header><div><h2>{html.escape(j["blockHeading"] or "")}</h2>
  <p class="sub">{j["subject"]} · {html.escape(j["subsection"] or "")} · <code>{j["id"]}</code></p></div><div>{tags}</div></header>
  {notes}<div class="dg">{svg}</div>
  <p class="cue">{html.escape(j["cue"])}</p>
</article>''')
subs = collections.Counter(j['subject'] for j in jobs)
btns = ''.join(f'<button data-k="s" data-v="{s}">{s} ({n})</button>' for s, n in sorted(subs.items()))
page = f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Notes diagrams: 333</title>
<style>
:root{{--bg:#f6f7f9;--card:#fff;--tx:#1f2328;--mu:#6b7280;--bd:#e3e6ea}}
@media (prefers-color-scheme:dark){{:root:not([data-theme=light]){{--bg:#111418;--card:#1a1f25;--tx:#e6e8eb;--mu:#9aa3ad;--bd:#2a3139}}}}
:root[data-theme=dark]{{--bg:#111418;--card:#1a1f25;--tx:#e6e8eb;--mu:#9aa3ad;--bd:#2a3139}}
body{{margin:0;background:var(--bg);color:var(--tx);font:15px/1.5 system-ui,-apple-system,sans-serif}}
main{{max-width:860px;margin:0 auto;padding:24px 16px 64px}}
h1{{font-size:24px;margin:0 0 4px}} .lead{{color:var(--mu);margin:0 0 14px}}
nav{{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 20px;position:sticky;top:0;background:var(--bg);padding:8px 0;z-index:1}}
button{{font:inherit;font-size:13px;padding:5px 10px;border-radius:8px;border:1px solid var(--bd);background:var(--card);color:var(--tx);cursor:pointer}}
button.on{{outline:2px solid #2f6fd6}}
article{{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:18px;margin:0 0 20px}}
header{{display:flex;gap:12px;justify-content:space-between;align-items:flex-start;margin-bottom:10px}}
h2{{font-size:17px;margin:0}} .sub{{margin:2px 0 0;color:var(--mu);font-size:13px}}
.v{{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;margin-left:4px;white-space:nowrap}}
.pass{{background:#d8f3e3;color:#17643a}} .minor{{background:#fdecc8;color:#7a4b00}} .wrong{{background:#f9d6d2;color:#8e1f13}} .fixed{{background:#d6e6fb;color:#1d4f91}} .flag{{background:#e7defa;color:#4b2a8c}}
.why{{font-size:13px;margin:0 0 8px;color:var(--mu)}}
.cue{{color:var(--mu);font-size:13px;border-top:1px solid var(--bd);padding-top:10px;margin:12px 0 0}}
{css}
:root[data-theme=dark] .dg{{{dark_vars}}}
:root[data-theme=light] .dg{{--ink:#1f2328;--soft:#eef2f6;--a1:#2f6fd6;--a2:#d9822b;--a3:#2e9e5b;--a4:#c0392b;--muted:#6b7280}}
</style></head><body><main>
<h1>Notes diagrams: 333 drawn</h1>
<p class="lead">A seeded random 333 of the 867 drawable "Diagram:" cues, drawn by Sonnet. All 333 were checked by a blind Sonnet checker, then I reviewed its flags:
11 were wrong (all now fixed, blue "fixed"); every minor was then opened by hand: 35 minor left, none a factual error. Purple "flag" marks known problems the drawers reported: invented data, facts from memory, crude maps.</p>
<nav><button data-k="" data-v="" class="on">All</button>{btns}
<button data-k="c" data-v="fixed">Fixed (11)</button><button data-k="c" data-v="minor">Minor</button><button data-k="f" data-v="1">Flagged ({len(FLAGS)})</button>
<button onclick="var r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'">Light / dark</button></nav>
{''.join(cards)}
</main><script>
document.querySelectorAll('nav button[data-k]').forEach(b=>b.onclick=()=>{{
 document.querySelectorAll('nav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 const k=b.dataset.k,v=b.dataset.v;
 document.querySelectorAll('article').forEach(a=>{{const d=a.dataset[k];
  a.hidden=k&&!(v==='any'?d:d===v);}});}});
</script></body></html>'''
open(f'{D}/gallery.html', 'w').write(page)
assert all(k in {j['id'] for j in jobs} for k in FLAGS), 'flag id not in manifest'
print(f'{D}/gallery.html', len(jobs), 'diagrams', round(len(page) / 1e6, 1), 'MB')
