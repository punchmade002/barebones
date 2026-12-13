import json, re, sys

BASE = '/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/crunch/accounting'
CHAPTERS = ['acc1', 'acc2']

for ch in CHAPTERS:
    src = open(f'{BASE}/misc/{ch}.txt', encoding='utf-8').read()
    traps = re.findall(r'^(T\d+) \[([^\]]+)\] `(exam-error|misconception)`', src, re.M)
    points = set(re.findall(r'^\[([^\]]+)\]', src, re.M))
    out = json.load(open(f'{BASE}/misc-out/{ch}.json', encoding='utf-8'))
    empty = 0
    problems = []
    if len(out) != len(traps):
        problems.append(f'count {len(out)} vs traps {len(traps)}')
    for obj, (tid, sub, kind) in zip(out, traps):
        if obj.get('trap') != tid:
            problems.append(f'order {obj.get("trap")} vs {tid}')
        if obj.get('kind') != kind:
            problems.append(f'{tid} kind {obj.get("kind")} vs {kind}')
        if not obj.get('points'):
            empty += 1
        if not (0 <= len(obj['points']) <= 3):
            problems.append(f'{tid} point count {len(obj["points"])}')
        for p in obj['points']:
            if p not in points:
                problems.append(f'{tid} invalid point {p}')
        if len(obj['text'].split()) > 25:
            problems.append(f'{tid} text words {len(obj["text"].split())}')
        if len(obj['fix'].split()) > 30:
            problems.append(f'{tid} fix words {len(obj["fix"].split())}')
        if not obj.get('source'):
            problems.append(f'{tid} no source')
    print(ch, 'traps', len(traps), 'empty_points', empty, 'problems', problems)
