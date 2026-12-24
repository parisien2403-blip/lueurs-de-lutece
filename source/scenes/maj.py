import json,sys
p='/home/claude/game/src/meta.json'; m=json.load(open(p))
for n in sys.argv[1:]:
    o=json.load(open(f'out/{n}.json')); m.setdefault(n,{k:None for k in m['opint']}); a=m[n]; print(n,'anciens',sorted(a),'nouveaux',sorted(o))
    for k in a:
        if k in o: a[k]=o[k]
    if n.startswith(('gare_','quai_')) or n=='seine': a['groups']=[]
json.dump(m,open(p,'w'),ensure_ascii=False,separators=(',',':'))
