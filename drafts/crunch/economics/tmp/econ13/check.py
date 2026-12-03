import json,re,sys
for s in ['s1','s2','s3']:
    t=open(f'points/econ13-{s}.txt').read()
    ids=re.findall(r'^\[([^\]]+)\]',t,re.M)
    tg=[];sec=None
    for l in t.splitlines():
        if l.startswith('TARGET'):sec='T'
        elif l.startswith('CANDIDATES'):sec='C'
        m=re.match(r'\[([^\]]+)\]',l)
        if m and sec=='T':tg.append(m.group(1))
    d=json.load(open(f'point-links/econ13-{s}.json'))
    print(s,'missing',set(tg)-set(d),'extra',set(d)-set(tg),'order',list(d)==tg)
    bad=[(k,n['id']) for k,v in d.items() for n in v['needs'] if n['id'] not in ids or n['id']==k]
    L=[n for v in d.values() for n in v['needs']]
    print(len(d),len(L),sum(v['cost']==2 for v in d.values()),sum(n['confidence']=='low' for n in L),'bad',bad)
