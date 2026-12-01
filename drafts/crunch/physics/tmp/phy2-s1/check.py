import json,re,sys
D=sys.argv[1]
for s in ['phy2-s1','phy19-s3']:
    txt=open(f'{D}/points/{s}.txt').read()
    tgt=txt.split('\nCANDIDATES')[0]
    tids=re.findall(r'^\[([^\]]+)\]',tgt,re.M)
    allids=set(re.findall(r'^\[([^\]]+)\]',txt,re.M))
    j=json.load(open(f'{D}/point-links/{s}.json'))
    ok=list(j.keys())==tids and len(set(tids))==len(tids)
    bad=[(k,n['id']) for k,v in j.items() for n in v['needs'] if n['id'] not in allids or n['id']==k]
    links=sum(len(v['needs']) for v in j.values())
    c2=sum(v['cost']==2 for v in j.values())
    low=sum(n['confidence']=='low' for v in j.values() for n in v['needs'])
    print(s,len(tids),ok,bad,links,c2,low)
