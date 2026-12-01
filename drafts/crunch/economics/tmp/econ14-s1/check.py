import json,re,sys
D=sys.argv[1]
for s in ['econ14-s1','econ14-s2','econ14-s3']:
    t=open(f'{D}/points/{s}.txt').read()
    tgt=t.split('\nCANDIDATES')[0]
    tids=re.findall(r'^\[([^\]]+)\]',tgt,re.M)
    allids=set(re.findall(r'^\[([^\]]+)\]',t,re.M))
    j=json.load(open(f'{D}/point-links/{s}.json'))
    assert list(j)==tids,(s,set(tids)^set(j))
    n=c2=low=0
    for k,v in j.items():
        c2+=v['cost']==2
        for x in v['needs']:
            assert x['id'] in allids and x['id']!=k,(k,x['id'])
            assert len(x['why'].split())<=8,(k,x['why'])
            n+=1; low+=x['confidence']=='low'
    print(s,len(tids),n,c2,low)
