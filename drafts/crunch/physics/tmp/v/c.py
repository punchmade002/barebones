import json,re,sys
for s in ["phy1-s5","phy17-s2"]:
    t=open(f"points/{s}.txt").read()
    ids=re.findall(r"^\[([^\]]+)\]",t,re.M)
    tg=[];sec=None
    for l in t.splitlines():
        if l.startswith("TARGET"):sec="T"
        elif l.startswith("CANDIDATES"):sec="C"
        m=re.match(r"\[([^\]]+)\]",l)
        if m and sec=="T":tg.append(m[1])
    d=json.load(open(f"point-links/{s}.json"))
    bad=[n["id"] for v in d.values() for n in v["needs"] if n["id"] not in ids]
    self=[k for k,v in d.items() if any(n["id"]==k for n in v["needs"])]
    print(s,len(tg),list(d)==tg,len(d),sum(len(v["needs"]) for v in d.values()),sum(v["cost"]==2 for v in d.values()),sum(n["confidence"]=="low" for v in d.values() for n in v["needs"]),bad,self)
