"""Free local checks on every drawn diagram (drafts/diagrams/svg) against drafts/diagrams/manifest.json.

Checks: file exists; valid XML; root has viewBox and role/aria-label; only theme classes, no inline colours,
<style>, <script>, <marker> or external refs; every label the cue lists appears in the SVG text; text
anchors inside the viewBox. Usage: python3 drafts/diagrams/validate.py [ids...]  -> writes validate.json
"""
import json, os, re, sys, xml.etree.ElementTree as ET

D = os.path.dirname(os.path.abspath(__file__))
ALLOWED = set('ln thin lead dash fl a1 a2 a3 a4 f1 f2 f3 f4 s1 s2 s3 s4 solid sm b mu'.split())
NS = '{http://www.w3.org/2000/svg}'

def labels_of(cue):
    m = re.search(r'Labels?:?\s*(.*)$', cue, re.I | re.S) or re.search(r'\bLabel(?:led)?\b\s*(?:the|each)?\s*(.*)$', cue, re.I | re.S)
    if not m: return []
    out = []
    for part in re.split(r'[;,]|\band\b', m.group(1)):
        part = re.sub(r'\(.*?\)', '', part).strip(' .:\'"“”')
        part = re.sub(r'^(the|a|an|each|its|their)\s+', '', part, flags=re.I)
        if 2 < len(part) <= 40 and not re.search(r'\d{2,}', part): out.append(part.lower())
    return out

def norm(s): return re.sub(r'[^a-z0-9₀-₉⁰-⁹]+', ' ', s.lower()).strip()

def check(job):
    p = f'{D}/svg/{job["file"]}'
    if not os.path.exists(p): return ['missing']
    src = open(p).read(); probs = []
    try: root = ET.fromstring(src)
    except ET.ParseError as e: return [f'invalid XML: {e}']
    vb = root.get('viewBox')
    if not vb: probs.append('no viewBox')
    if not root.get('aria-label'): probs.append('no aria-label')
    if re.search(r'<(style|script|marker|image|foreignObject)\b', src): probs.append('forbidden element')
    if re.search(r'\b(fill|stroke)\s*[:=]\s*["\']?\s*(#|rgb|[a-z]+\b)(?<!none)', src.replace('fill="none"', '').replace("fill:none", '')):
        probs.append('inline colour')
    bad = {c for el in root.iter() for c in (el.get('class') or '').split() if c not in ALLOWED}
    if bad: probs.append('unknown class ' + ' '.join(sorted(bad)))
    texts = [el for el in root.iter() if el.tag in ('text', f'{NS}text')]
    words = set(norm(' '.join(''.join(t.itertext()) for t in texts)).split())
    stop = {'on', 'the', 'axis', 'horizontal', 'vertical', 'line', 'with', 'each', 'labelled', 'label', 'shown', 'showing', 'draw'}
    def found(l):
        need = [w for w in norm(l).split() if len(w) > 3 and w not in stop]
        return all(w in words or w.rstrip('s') in {x.rstrip('s') for x in words} for w in need)
    missing = [l for l in labels_of(job['cue']) if not found(l)]
    if missing: probs.append('labels not found: ' + '; '.join(missing[:6]))
    if vb:
        x0, y0, w, h = map(float, vb.split())
        for t in texts:
            try: x, y = float(t.get('x', 0)), float(t.get('y', 0))
            except ValueError: continue
            if t.get('transform'): continue
            if not (x0 - 2 <= x <= x0 + w + 2 and y0 <= y <= y0 + h + 2): probs.append('text outside viewBox'); break
    return probs

if __name__ == '__main__':
    jobs = json.load(open(f'{D}/manifest.json'))
    if sys.argv[1:]: jobs = [j for j in jobs if j['id'] in sys.argv[1:]]
    res = {j['id']: check(j) for j in jobs}
    json.dump(res, open(f'{D}/validate.json', 'w'), indent=1)
    drawn = sum(1 for v in res.values() if v != ['missing'])
    clean = sum(1 for v in res.values() if not v)
    print(f'{drawn}/{len(res)} drawn, {clean} clean')
    from collections import Counter
    print(Counter(p.split(':')[0] for v in res.values() for p in v if p != 'missing'))
