#!/usr/bin/env python3
"""公開するファイルの一覧(publish_filesのfiles引数)を作る。
使い方: node gen.js out && python3 tools/publish_list.py > /tmp/files.json
out/ のHTML全部 + last-added.json の皿の画像 + 新しい国旗 + _src/ のソース一式。"""
import json,os,glob
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
R=os.getcwd()
f=[]
for p in sorted(glob.glob('out/*.html')+glob.glob('out/dishes/*')):f.append({'as':p[4:],'path':f'{R}/{p}'})
ids=json.load(open('last-added.json')) if os.path.exists('last-added.json') else []
F=json.load(open('flags2.json'))
for i in ids:
    for p in [f'img/{i}.jpg',f'img/hist/{i}.jpg',f'img/inl/{i}-1.jpg',f'img/inl/{i}-2.jpg']+[f'img/flags/{c}.png' for c,_ in F.get(i,[])]:
        if os.path.exists(p):f.append({'as':p,'path':f'{R}/{p}'})
SRC=['gen.js','index.src.html','data.json','hist.json','inl.json','glossary.json','glimg.json','flags2.json','flagcred.json','imgs.json','nav.inc.js','nav.inc.css','home.inc.js','home.inc.css','home.inc.html','RUNBOOK.md','tools/crop.py','tools/ingest.py','tools/publish_list.py','tools/fetch_src.txt']
for p in SRC:
    if os.path.exists(p):f.append({'as':'build/'+p+('.txt' if p.endswith('.py') else ''),'path':f'{R}/{p}'})
seen=set();f=[x for x in f if not (x['as'] in seen or seen.add(x['as']))]
print(json.dumps(f,ensure_ascii=False))
