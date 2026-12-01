import json,re,sys
b='.'
for s in ['econ10-s2','econ11-s1','econ11-s2']:
    txt=open(f'points/{s}.txt').read()
    ids=re.findall(r'^\[([^\]]+)\]',txt,re.M)
    tgt=[]
    sec=None
    for l in txt.split('\n'):
        if l.startswith('TARGET'): sec='t'
        elif l.startswith('CANDIDATES'): sec='c'
        m=re.match(r'\[([^\]]+)\]',l)
        if m and sec=='t': tgt.append(m.group(1))
    d=json.load(open(f'point-links/{s}.json'))
    ok=list(d)==tgt and all(n['id'] in ids and n['id']!=k for k,v in d.items() for n in v['needs'])
    links=sum(len(v['needs']) for v in d.values())
    print(s,ok,len(d),links,sum(v['cost']==2 for v in d.values()),sum(n['confidence']=='low' for v in d.values() for n in v['needs']))
