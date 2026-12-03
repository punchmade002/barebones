import json,re
t=open('points/phy11-s2.txt').read()
ids=set(re.findall(r'^\[([^\]]+)\]',t,re.M))
tg=[re.match(r'\[([^\]]+)\]',l).group(1) for l in t.split('CANDIDATES')[0].splitlines() if l.startswith('[')]
d=json.load(open('point-links/phy11-s2.json'))
assert list(d)==tg,(set(tg)^set(d))
n=lo=c2=0
for k,v in d.items():
    c2+=v['cost']==2
    for x in v['needs']:
        n+=1;lo+=x['confidence']=='low';assert x['id'] in ids and x['id']!=k,x
print(len(d),n,c2,lo)
