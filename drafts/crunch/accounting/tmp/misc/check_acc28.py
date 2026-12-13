import json, re, sys
out = '/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/crunch/accounting/misc-out/acc28.json'
src = '/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/drafts/crunch/accounting/misc/acc28.txt'
objs = json.load(open(out))
text = open(src).read()
points = set(re.findall(r'^\[(acc28-[^\]]+)\]', text, re.M))
traps = re.findall(r'^(T\d+) ', text, re.M)
assert [o['trap'] for o in objs] == traps, 'trap mismatch'
bad = [p for o in objs for p in o['points'] if p not in points]
assert not bad, bad
for o in objs:
    assert len(o['text'].split()) <= 25 and len(o['fix'].split()) <= 30, o['trap']
print('traps', len(objs), 'empty', sum(1 for o in objs if not o['points']))
