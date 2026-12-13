"""Insert the Haiku-written Diagram: cues (drafts/diagram-cues/out/*.json) into content/<subject>/<id>.json.

Each cue becomes the last point of its block. Inserted as text after the block's last point so the
hand-formatted parts of the files stay untouched; the parsed result is checked against the expected dict.
Usage: python3 drafts/diagram-cues/apply.py [--dry]
"""
import json, glob, os, re, sys, copy

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.dirname(os.path.abspath(__file__))
dry = '--dry' in sys.argv

expected = {}  # package input: (id) -> number of newDiagrams
for p in glob.glob(f'{HERE}/in/*.json'):
    for it in json.load(open(p))['subsections']:
        expected[it['id']] = expected.get(it['id'], 0) + len(it['newDiagrams'])

cues, skips, problems = {}, [], []
for p in sorted(glob.glob(f'{HERE}/out/*.json')):
    for r in json.load(open(p)):
        if 'skip' in r: skips.append((r['id'], r['skip'])); continue
        c = r.get('cue', '').strip()
        words = len(c.split())
        if not c.startswith('Diagram: '): problems.append(f'{r["id"]}: no Diagram: prefix')
        elif '$' in c or '\\' in c: problems.append(f'{r["id"]}: $ or backslash')
        elif words > 65: problems.append(f'{r["id"]}: {words} words')
        cues.setdefault(r['id'], []).append((r['block'], c))
got = {k: len(v) for k, v in cues.items()}
for k, n in expected.items():
    s = sum(1 for i, _ in skips if i == k)
    if got.get(k, 0) + s != n: problems.append(f'{k}: expected {n}, got {got.get(k, 0)} cues + {s} skips')

applied = 0
for sid, items in sorted(cues.items()):
    path = glob.glob(f'{ROOT}/content/*/{sid}.json')
    if len(path) != 1: problems.append(f'{sid}: file not found'); continue
    path = path[0]
    text = open(path).read()
    data = json.loads(text)
    want = copy.deepcopy(data)
    for block, cue in items:
        if not (0 <= block < len(data['notes'])): problems.append(f'{sid}: block {block} out of range'); break
        b = want['notes'][block]
        if cue in (b.get('points') or []): continue  # already applied
        pts = data['notes'][block].get('points') or []
        cur_pts = json.loads(text)['notes'][block].get('points') or []
        if not cur_pts: problems.append(f'{sid}: block {block} has no points'); break
        last = cur_pts[-1]
        if not isinstance(last, str): problems.append(f'{sid}: block {block} last point not a string'); break
        h_pos = text.find(json.dumps(want['notes'][block]['h'], ensure_ascii=False))
        enc = [json.dumps(last, ensure_ascii=a) for a in (False, True)]
        pos = next((text.find(e, max(h_pos, 0)) for e in enc if text.find(e, max(h_pos, 0)) >= 0), -1)
        if pos < 0: problems.append(f'{sid}: cannot find last point of block {block}'); break
        e = next(e for e in enc if text.startswith(e, pos))
        line_start = text.rfind('\n', 0, pos) + 1
        indent = re.match(r'\s*', text[line_start:pos]).group(0)
        end = pos + len(e)
        text = text[:end] + ',\n' + indent + json.dumps(cue, ensure_ascii=False) + text[end:]
        b.setdefault('points', []).append(cue)
        applied += 1
    else:
        if json.loads(text) != want: problems.append(f'{sid}: result does not match expected'); continue
        if not dry: open(path, 'w').write(text)

print(f'applied {applied} cues, {len(skips)} skips, {len(problems)} problems' + (' (dry run)' if dry else ''))
for s in skips: print('  skip', *s)
for p in problems: print('  PROBLEM', p)
