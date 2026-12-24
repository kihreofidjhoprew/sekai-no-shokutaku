#!/usr/bin/env python3
"""new/*.json(1皿1ファイル)を検証し、サイトのデータに取り込む。
使い方: python3 tools/ingest.py [--dry]
各JSONの形式は RUNBOOK.md の「新しい料理のデータ形式」を参照。
画像は事前に次の場所へ置くこと:
  img/<id>.jpg (600x600)  img/hist/<id>.jpg (960x540)  img/inl/<id>-1.jpg, img/inl/<id>-2.jpg (960x540)
  新しい国の国旗: img/flags/<iso>.png (高さ72)"""
import json,os,sys,glob,re,datetime
from PIL import Image
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dry='--dry' in sys.argv
data=json.load(open('data.json'));H=json.load(open('hist.json'));I=json.load(open('inl.json'))
F=json.load(open('flags2.json'));FC=json.load(open('flagcred.json')) if os.path.exists('flagcred.json') else {}
MAN=set(json.load(open('imgs.json')))
SUBS={'asia':['東アジア','東南アジア','南アジア'],'mideast':['中東'],'centralasia':['中央アジア諸国','コーカサス'],'europe':['北ヨーロッパ','西ヨーロッパ','南ヨーロッパ','東ヨーロッパ'],'africa':['北アフリカ','西アフリカ','中部アフリカ','東アフリカ','南部アフリカ'],'namerica':['北アメリカ'],'camerica':['メキシコ','中米','カリブ海'],'samerica':['南アメリカ'],'oceania':['オーストラリア・NZ','太平洋の島々']}
GEN=['noodle','rice','stew','dough','meat','fish','veg','sweet']
LIC=re.compile(r'^(CC BY(-SA)? [\d.]+( [A-Za-z]+)?|CC0( 1\.0)?|Public domain|PD.*)$',re.I)
ids={d['id'] for d in data['D']};names={d['n'] for d in data['D']}
known_flags={c for v in F.values() for c,_ in v}
files=sorted(glob.glob('new/*.json'));errs=[];new=[]
today=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%Y-%m-%d')
def img_ok(p,size):
    if not os.path.exists(p):return f'画像がない: {p}'
    s=Image.open(p).size
    return None if s==size else f'画像サイズ違い {p}: {s} (期待 {size})'
def cred_ok(c,where):
    e=[]
    for k in ('f','lic','art'):
        if not isinstance(c.get(k),str):e.append(f'{where}: {k} がない')
    if c.get('lic') and (not LIC.match(c['lic']) or re.search(r'NC|ND',c['lic'])):e.append(f"{where}: 使えないライセンス {c['lic']}")
    return e
for fp in files:
    x=json.load(open(fp));i=x.get('id','?');E=[]
    for k,t in [('id',str),('n',str),('c',str),('r',str),('sb',str),('g',list),('s',int),('d',str),('i',list),('tm',str),('sv',str),('h',list),('ing',list),('bg',str),('flags',list),('photo',dict),('hist',dict),('inl1',dict),('inl2',dict)]:
        if not isinstance(x.get(k),t):E.append(f'{k} がない/型違い')
    if E:errs+=[f'{fp}: '+e for e in E];continue
    if not re.fullmatch(r'[a-z0-9]+',i):E.append('idは半角英小文字と数字のみ')
    if i in ids:E.append('既に掲載済みのid')
    if x['n'] in names:E.append('既に掲載済みの料理名')
    if x['r'] not in SUBS:E.append('rが不正')
    elif x['sb'] not in SUBS[x['r']]:E.append(f"sbは {SUBS[x['r']]} のどれか")
    if not x['g'] or any(g not in GEN for g in x['g']):E.append(f'gは {GEN} から1つ以上')
    if x['s'] not in (0,1,2,3):E.append('sは0〜3')
    P=x['bg'].split('\n\n');T=all(re.match(r'^## .+\n.+',q,re.S) for q in P)
    if T and len(P)!=4:E.append('見出しつきのbgは「## 見出し」で始まる4段落')
    if T and not x.get('st'):E.append('st(検索結果のタイトル用のひと言)がありません')
    if not T and (len(P)!=3 or any(q.startswith('## ') for q in P)):E.append('bgは「## 見出し」つき4段落(新形式)か、見出しなし3段落')
    NI=4 if T else 2
    for k in range(3,NI+1):
        if not isinstance(x.get(f'inl{k}'),dict):E.append(f'見出しつき4段落には inl{k} の写真が必要')
    if len(x['h'])<4:E.append('作り方hは4手順以上')
    if not any(isinstance(r,list) and len(r)==2 for r in x['ing']):E.append('ingに[材料名,分量]がない')
    for c,n in x['flags']:
        if c not in known_flags and not os.path.exists(f'img/flags/{c}.png'):E.append(f'国旗画像がない: img/flags/{c}.png')
        if c not in known_flags and c not in FC and not x.get('flagcred',{}).get(c):E.append(f'新しい国旗 {c} のクレジット(flagcred)がない')
        cr=x.get('flagcred',{}).get(c)
        if cr and not cr.get('own'):E+=cred_ok(cr,f'flagcred.{c}')
    if not x.get('ai'):E+=cred_ok(x['photo'],'photo')
    for k in ['hist']+[f'inl{n}' for n in range(1,NI+1) if isinstance(x.get(f'inl{n}'),dict)]:
        E+=cred_ok(x[k],k)
        if not isinstance(x[k].get('cap'),str) or not x[k]['cap']:E.append(f'{k}: cap(写真の説明)がない')
    for p,s in [(f'img/{i}.jpg',(600,600)),(f'img/hist/{i}.jpg',(960,540))]+[(f'img/inl/{i}-{n}.jpg',(960,540)) for n in range(1,NI+1)]:
        m=img_ok(p,s)
        if m:E.append(m)
    used=[x[k]['f'] for k in ['photo','hist']+[f'inl{n}' for n in range(1,NI+1)] if isinstance(x.get(k),dict)]
    if x.get('x') and len(x['x'])>100:E.append('Xの投稿文 x は100字以内')
    if x.get('p') and not (isinstance(x.get('pw'),str) and len(x['pw'])>=30):E.append('毒のある料理(p)には注意書き pw(30字以上)が必要')
    if len(set(used))<len(used):E.append('同じ写真を2回使っている')
    if E:errs+=[f'{fp}: '+e for e in E];continue
    ids.add(i);names.add(x['n']);new.append(x)
if errs:
    print('エラー:');print('\n'.join(errs));sys.exit(1)
print('OK',len(new),'皿:',', '.join(x['n'] for x in new))
if dry:sys.exit()
for x in new:
    i=x['id']
    d={k:x[k] for k in ('id','n','c','r','sb','g','s','d','i','tm','sv','h','ing','bg')}
    if x.get('p'):d['p']=1;d['pw']=x['pw']
    if x.get('x'):d['x']=x['x']
    for k in ('sub','tips','memo'):
        if x.get(k):d[k]=x[k]
    if x.get('st'):d['st']=x['st']
    if x.get('sd'):d['sd']=x['sd']
    d.update(b='#e9c98d',t=[],v='bowl',vc='#f3efe6',ad=x.get('ad',today),no=max(e.get('no',0) for e in data['D'])+1)
    data['D'].append(d)
    if x.get('ai'):d['ai']=1
    else:data['CR'].append({'id':i,**{k:x['photo'][k] for k in ('f','lic','art')}})
    H[i]={k:x['hist'][k] for k in ('cap','f','lic','art')}
    for n in range(1,5):
        if isinstance(x.get(f'inl{n}'),dict):I[f'{i}-{n}']={k:x[f'inl{n}'][k] for k in ('cap','f','lic','art')}
    F[i]=x['flags']
    for c,cr in x.get('flagcred',{}).items():FC[c]=cr
    for p in [f'{i}.jpg',f'hist/{i}.jpg']+[f'inl/{i}-{n}.jpg' for n in range(1,5) if isinstance(x.get(f'inl{n}'),dict)]+[f'flags/{c}.png' for c,_ in x['flags']]:MAN.add(p)
json.dump(data,open('data.json','w'),ensure_ascii=False);json.dump(H,open('hist.json','w'),ensure_ascii=False);json.dump(I,open('inl.json','w'),ensure_ascii=False)
json.dump(F,open('flags2.json','w'),ensure_ascii=False);json.dump(FC,open('flagcred.json','w'),ensure_ascii=False);json.dump(sorted(MAN),open('imgs.json','w'))
json.dump([x['id'] for x in new],open('last-added.json','w'))
os.makedirs('new/done',exist_ok=True)
for fp in files:os.replace(fp,os.path.join('new/done',os.path.basename(fp)))
print('取り込み完了。合計',len(data['D']),'皿')
os.system(sys.executable+' '+os.path.join(os.path.dirname(os.path.abspath(__file__)),'pagescms.py'))
