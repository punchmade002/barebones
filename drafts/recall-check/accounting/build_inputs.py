"""Build one recall-check input per Accounting chapter: must-cover items + everything that tests them."""
import json, glob, re, os, collections
W = '/Users/gabrielwhelan/barebones/.claude/worktrees/accounting-build/'
P, C, O = W + 'course-outlines/packages/accounting/', W + 'content/accounting/', W + 'drafts/recall-check/accounting/in/'
subs = collections.defaultdict(list)
for f in glob.glob(C + 'acc*-s*.json'):
    sid = os.path.basename(f)[:-5]; subs[sid.split('-')[0]].append(sid)
extra = {}
for f in glob.glob(W + 'drafts/acc-jobs/testq-out/*.json'):
    extra.update(json.load(open(f)))
sizes = {}
for ch, sids in subs.items():
    out = [f'CHAPTER {ch}\n']
    for sid in sorted(sids, key=lambda s: int(s.split('-s')[1])):
        md = open(P + sid + '.md').read(); d = json.load(open(C + sid + '.json'))
        must = re.search(r'^#{2,3} 1\. Must cover\n(.*?)(?=^#{2,3} 2)', md, re.S | re.M).group(1)
        items = [l[6:] for l in must.splitlines() if l.startswith('- [ ] ')]
        out.append(f'=== {sid}\nMUST-COVER ITEMS\n' + '\n'.join(f'[{sid}:{i.split(" ",1)[0]}] {i.split(" ",1)[1]}' for i in items))
        tests = [f'KT {k["term"]} = {k["definition"]}' for k in d.get('keyTerms', [])]
        tests += [f'FC {c.get("front") or c.get("term")} = {c.get("back") or c.get("definition")}' for c in d.get('factCards', [])]
        tests += [f'Q {q["prompt"]} || MODEL: {q["model"]}' for q in d.get('questions', []) + extra.get(sid, [])]
        out.append('TESTERS (key terms KT, flashcards FC, questions Q)\n' + '\n'.join(tests) + '\n')
    t = '\n'.join(out); open(O + ch + '.txt', 'w').write(t); sizes[ch] = len(t) // 1000
print(sorted(sizes.items(), key=lambda x: -x[1])[:6], sum(sizes.values()), 'KB')
