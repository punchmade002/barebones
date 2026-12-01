import json,re,sys
for s in ['phy9-s2','phy19-s2']:
    txt=open(f'points/{s}.txt').read()
    secs=re.split(r'\n(?=CANDIDATES)',txt)
    tg=re.findall(r'^\[([^\]]+)\]',secs[0],re.M)
    allids=set(re.findall(r'^\[([^\]]+)\]',txt,re.M))
    d=json.load(open(f'point-links/{s}.json'))
    assert list(d)==tg,(set(tg)^set(d))
    n=sum(len(v['needs']) for v in d.values())
    bad=[(k,x['id']) for k,v in d.items() for x in v['needs'] if x['id'] not in allids or x['id']==k]
    print(s,len(d),n,sum(v['cost']==2 for v in d.values()),sum(x['confidence']=='low' for v in d.values() for x in v['needs']),bad)
