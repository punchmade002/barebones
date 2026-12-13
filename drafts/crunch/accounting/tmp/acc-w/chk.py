import json,re,sys
for s in sys.argv[1:]:
    t=open(f'points/{s}.txt').read().split('\n')
    ids=[];tg=[];tgt=True
    for l in t:
        if l.startswith('CANDIDATES'):tgt=False
        m=re.match(r'\[(\S+?)\] ',l)
        if m:
            ids.append(m[1])
            if tgt:tg.append(m[1])
    d=json.load(open(f'point-links/{s}.json'))
    assert list(d)==tg,(s,set(tg)^set(d))
    n=c2=lo=0
    for k,v in d.items():
        for x in v['needs']:
            assert x['id'] in ids and x['id']!=k,(k,x['id']);n+=1;lo+=x['confidence']=='low'
        c2+=v['cost']==2
    print(s,len(d),n,c2,lo)
