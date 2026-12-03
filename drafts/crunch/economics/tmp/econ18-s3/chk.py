import json,re,sys
for s in ['s3','s4','s5']:
    t=open(f'points/econ18-{s}.txt').read()
    ids=set(re.findall(r'^\[([^\]]+)\]',t,re.M))
    tg=[];sec=None
    for l in t.split('\n'):
        if l.startswith('TARGET'):sec='T'
        elif l.startswith('CANDIDATES'):sec='C'
        m=re.match(r'\[([^\]]+)\]',l)
        if m and sec=='T':tg.append(m.group(1))
    raw=open(f'point-links/econ18-{s}.json').read()
    d=json.loads(raw)
    dup=len(re.findall(r'^"econ',raw,re.M))
    bad=[n['id'] for v in d.values() for n in v['needs'] if n['id'] not in ids]
    selfl=[k for k,v in d.items() if any(n['id']==k for n in v['needs'])]
    print(s,len(tg),dup,set(tg)==set(d),bad,selfl,sum(len(v['needs']) for v in d.values()),sum(v['cost']==2 for v in d.values()),sum(n['confidence']=='low' for v in d.values() for n in v['needs']))
