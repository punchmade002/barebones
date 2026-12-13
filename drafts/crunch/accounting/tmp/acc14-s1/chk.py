import json,re,sys
for s in ['acc14-s1','acc15-s1','acc15-s2']:
    t=open(f'points/{s}.txt').read()
    tg=t.split('CANDIDATES')[0]
    tids=re.findall(r'^\[([^\]]+)\]',tg,re.M)
    allids=set(re.findall(r'^\[([^\]]+)\]',t,re.M))
    d=json.load(open(f'point-links/{s}.json'))
    ok=list(d)==tids
    bad=[n['id'] for v in d.values() for n in v['needs'] if n['id'] not in allids]
    selfl=[k for k,v in d.items() for n in v['needs'] if n['id']==k]
    L=sum(len(v['needs']) for v in d.values())
    c2=sum(v['cost']==2 for v in d.values())
    lo=sum(n['confidence']=='low' for v in d.values() for n in v['needs'])
    print(s,len(tids),ok,bad,selfl,L,c2,lo)
