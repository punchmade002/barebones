import json, glob, os, collections, sys
A = os.path.dirname(os.path.abspath(__file__))
ins = {os.path.basename(f): json.load(open(f)) for f in glob.glob(f'{A}/in/*.json')}
existing = {r['id']: len(r.get('existingDiagrams', [])) for rows in ins.values() for r in rows}
draws = {r['id']: len(r.get('examDrawParts', [])) for rows in ins.values() for r in rows}
known = set(existing)
tot = collections.defaultdict(collections.Counter)
allrows, missing, bad = [], [], []
for name in sorted(ins):
    subj = name.rsplit('-', 1)[0]
    p = f'{A}/out/{name}'
    if not os.path.exists(p): missing.append(name); continue
    try: rows = json.load(open(p))
    except Exception as e: bad.append(f'{name}: {e}'); continue
    tot[subj]['existing'] += sum(existing[r['id']] for r in ins[name])
    for r in rows:
        if r.get('id') not in known: bad.append(f'{name}: unknown id {r.get("id")}'); continue
        for a in r.get('add', []):
            tot[subj][a.get('kind', '?')] += 1
            allrows.append((subj, r['id'], a.get('kind'), a.get('what', ''), a.get('why', '')))
        for d in r.get('drop', []):
            tot[subj]['drop'] += 1
            allrows.append((subj, r['id'], 'drop', f'cue #{d.get("i")}', d.get('why', '')))
print('missing:', missing, '\nbad:', bad)
g = collections.Counter()
print(f'{"subject":16}{"existing":>9}{"+exam":>7}{"+teach":>7}{"-drop":>7}{"total":>7}')
for s, c in sorted(tot.items()):
    t = c['existing'] + c['exam'] + c['teach'] - c['drop']; g.update(c); g['total'] += t
    print(f'{s:16}{c["existing"]:>9}{c["exam"]:>7}{c["teach"]:>7}{c["drop"]:>7}{t:>7}')
print(f'{"ALL":16}{g["existing"]:>9}{g["exam"]:>7}{g["teach"]:>7}{g["drop"]:>7}{g["total"]:>7}')
json.dump(allrows, open(f'{A}/merged.json', 'w'), ensure_ascii=False, indent=0)
