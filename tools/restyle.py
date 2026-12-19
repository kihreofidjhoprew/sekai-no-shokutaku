"""work_out/restyle/*.json の {id: bg} を data.json に反映する(見出し4本を確認)。"""
import json, glob, re, sys
j = json.load(open('data.json'))
D = {d['id']: d for d in j['D']}
n = 0
for f in sorted(glob.glob('work_out/restyle/*.json')):
    for k, bg in json.load(open(f)).items():
        P = bg.split('\n\n')
        assert len(P) == 4 and all(re.match(r'^## .+\n.+', p, re.S) for p in P), k
        D[k]['bg'] = bg; n += 1
json.dump(j, open('data.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('反映', n)
