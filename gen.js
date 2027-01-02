global.SV=Date.now().toString(36);
// 静的サイト生成: node gen.js <出力先> [BASE_URL]
const fs=require('fs'),path=require('path');
const OUT=process.argv[2]||'out', BASE=(process.argv[3]||'').replace(/\/$/,'');
const {REG,D,CR}=JSON.parse(fs.readFileSync(path.join(__dirname,'data.json'),'utf8'));
const SITE='旅するキッチン';
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jsonld=o=>`<script type="application/ld+json">${JSON.stringify(o).replace(/</g,'\\u003c')}</script>`;
const abs=p=>BASE?BASE+'/'+p:'';
const spice=s=>s?`<span class="pep" role="img" aria-label="辛さ${s}">${'🌶️'.repeat(s)}</span>`:'';
const tox=d=>d.p?`<span class="tox" role="img" aria-label="毒あり" title="毒あり・下ごしらえに注意">☠️</span>`:'';
const MAN=new Set(fs.existsSync(path.join(__dirname,'imgs.json'))?JSON.parse(fs.readFileSync(path.join(__dirname,'imgs.json'),'utf8')):[]);
const SLK=JSON.parse(fs.readFileSync(path.join(__dirname,'slides.json'),'utf8'));
const ICONS=JSON.parse(fs.readFileSync(path.join(__dirname,'icons.json'),'utf8'));
const ICOL={x:'var(--ink)',line:'#06C755',fb:'#0866FF',ig:'url(#igg)'};
const ICO=k=>`<svg class="si" viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">${k==='ig'?'<defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".6" stop-color="#D62976"/><stop offset=".85" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs>':''}<path fill="${ICOL[k]}" d="${ICONS[k]}"/></svg>`;
const GTAG='<script async src="https://www.googletagmanager.com/gtag/js?id=G-5ZT4GEY1HC"></script>\n<script>\n  window.dataLayer = window.dataLayer || [];\n  function gtag(){dataLayer.push(arguments);}\n  gtag(\'js\', new Date());\n  gtag(\'config\', \'G-5ZT4GEY1HC\');\n</script>';
{const _w0=fs.writeFileSync;fs.writeFileSync=(f,c,...a)=>_w0(f,(typeof c==='string'&&String(f).endsWith('.html')&&!c.includes('G-5ZT4GEY1HC'))?c.replace(/<head>/i,m=>m+'\n'+GTAG):c,...a)}
const IMGREF=process.argv[3]?true:false;
// 特集ページ(クリスマス・奴隷ごはん・正月・特集記事)に閲覧数を数えて表示する。特集一覧とトップの特集カードにも閲覧数を出す
{const FPV_CSS='<style>.fpv{display:inline-block;margin:0 0 12px;padding:3px 12px;border-radius:999px;font-size:13px;font-weight:700;background:rgba(255,255,255,.14);border:1px solid rgba(244,238,228,.55);color:#f4eee4;text-shadow:none}.fpvc{display:inline-block;align-self:flex-start;padding:2px 10px;border-radius:999px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.14);border:1px solid rgba(244,238,228,.55);color:#f4eee4;text-shadow:none}.ftac .fpvc{background:var(--card);border-color:var(--line);color:var(--mute);margin-top:2px}</style>';
 const FPV_PAGE=id=>`<script>(async()=>{const h=document.querySelector('main h1');if(!h)return;const id=${JSON.stringify(id)};let inc='1';try{const k='fpv:'+id+':'+new Date().toISOString().slice(0,10);if(localStorage.getItem(k))inc='0';else localStorage.setItem(k,'1')}catch(e){}try{const r=await fetch('/count.php?kind=f&id='+encodeURIComponent(id)+'&inc='+inc,{cache:'no-store'});if(!r.ok)return;const j=await r.json();if(typeof j.n==='number'&&j.n>0){const s=document.createElement('div');s.innerHTML='<span class="fpv">'+j.n.toLocaleString('ja-JP')+' PV</span>';h.insertAdjacentElement('afterend',s)}}catch(e){}})();</script>`;
 const FPV_LIST=`<script>(async()=>{try{const r=await fetch('/rank.php?kind=f&n=50',{cache:'no-store'});if(!r.ok)return;const j=await r.json();const m={};for(const x of j)m[x.id]=x.n;document.querySelectorAll('a.ftb,a.ftac').forEach(a=>{const id=(a.getAttribute('href')||'').replace(/^.*\\//,'').replace(/\\.html.*$/,'');const n=m[id];if(!n)return;const s=document.createElement('span');s.className='fpvc';s.textContent=n.toLocaleString('ja-JP')+' PV';const t=a.querySelector('h2,h3,b');if(t)t.insertAdjacentElement('afterend',s)})}catch(e){}})();</script>`;
 const _wf=fs.writeFileSync;fs.writeFileSync=(f,c,...a)=>{if(typeof c==='string'&&String(f).endsWith('.html')&&!String(f).includes(path.sep+'dishes'+path.sep)){const b=path.basename(String(f),'.html');
  if(/^(christmas|slavery|newyear)$/.test(b)||/^a-/.test(b))c=c.replace('</head>',FPV_CSS+'</head>').replace(/<\/body>/i,FPV_PAGE(b)+'</body>');
  else if(b==='features'||b==='index')c=c.replace('</head>',FPV_CSS+'</head>').replace(/<\/body>/i,FPV_LIST+'</body>');}
  return _wf(f,c,...a)}}
if(IMGREF){const _w=fs.writeFileSync;fs.writeFileSync=(f,c,...a)=>_w(f,typeof c==='string'?(P=>c.split('\u0001IMG/').join(P).split('\\u0001IMG/').join(P))(String(f).includes(path.sep+'dishes'+path.sep)?'../img/':'img/'):c,...a)}
const _DU={};const DU=(p)=>IMGREF?'\u0001IMG/'+p:_DU[p]||(_DU[p]=`data:${p.endsWith('.png')?'image/png':'image/jpeg'};base64,`+fs.readFileSync(path.join(__dirname,'img',p)).toString('base64'));
const FD=()=>Object.fromEntries(fs.readdirSync(path.join(__dirname,'img','flags')).filter(f=>f.endsWith('.png')).map(f=>[f.slice(0,-4),DU('flags/'+f)]));
const HAS=(...p)=>fs.existsSync(path.join(__dirname,'img',...p))||MAN.has(p.join('/'));
const H=fs.existsSync(path.join(__dirname,'hist.json'))?JSON.parse(fs.readFileSync(path.join(__dirname,'hist.json'),'utf8')):{};
const FCR=Object.fromEntries(Object.entries(fs.existsSync(path.join(__dirname,'flagcred.json'))?JSON.parse(fs.readFileSync(path.join(__dirname,'flagcred.json'),'utf8')):{}).filter(([k,v])=>v&&v.f));
const FLG=JSON.parse(fs.readFileSync(path.join(__dirname,'flags2.json'),'utf8'));
const flagH=(id,pre)=>(FLG[id]||[]).map(([c,n])=>`<img class="flag" src="${DU('flags/'+c+'.png')}" alt="${n}の国旗" title="${n}" height="18">`).join('');
const licUrl=l=>{const m=/^CC (BY(?:-SA)?) ([\d.]+)/i.exec(l||'');if(m)return`https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/deed.ja`;if(/^CC0/i.test(l||''))return'https://creativecommons.org/publicdomain/zero/1.0/deed.ja';if(/GFDL/i.test(l||''))return'https://www.gnu.org/licenses/fdl-1.3.html';return''};
const licH=l=>licUrl(l)?`<a href="${licUrl(l)}">${esc(l)}</a>`:esc(l);
const fileUrl=f=>`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}`;
const INL=fs.existsSync(path.join(__dirname,'inl.json'))?JSON.parse(fs.readFileSync(path.join(__dirname,'inl.json'),'utf8')):{};
const hookOf=d=>{if(!d.x)return d.d;const ss=d.x.match(/[^。！？]+[。！？]/g)||[d.x];let t=ss[0];if(t.length<28&&ss[1])t+=ss[1];return t};
D.forEach(d=>{d.k=hookOf(d)});
const bgP=t=>{const m=t.match(/^## (.+)\n([\s\S]*)$/);return m?`<h3 class="tt">${esc(m[1])}</h3><p>${esc(m[2])}</p>`:`<p>${esc(t)}</p>`};
const inlFig=(id,k,pre)=>{const x=INL[id+'-'+k];if(!x||!HAS('inl',id+'-'+k+'.jpg'))return'';return`<figure class="inl"><img src="${DU('inl/'+id+'-'+k+'.jpg')}" alt="${esc(x.cap)}" width="960" height="540" loading="lazy"><figcaption>${esc(x.cap)}</figcaption></figure>`};
const GL=JSON.parse(fs.readFileSync(path.join(__dirname,'glossary.json'),'utf8'));
const GLI=JSON.parse(fs.readFileSync(path.join(__dirname,'glimg.json'),'utf8'));
const glFor=name=>GL.filter(g=>g.m.some(m=>name.includes(m)));
const glLink=(name,pre)=>glFor(name).map(g=>` <a class="gl" href="${pre}glossary.html#g-${g.id}" title="${esc(g.n)}の解説">解説</a>`).join('');
const cred=Object.fromEntries(CR.map(c=>[c.id,c]));
fs.mkdirSync(path.join(OUT,'dishes'),{recursive:true});
fs.mkdirSync(path.join(OUT,'img','flags'),{recursive:true});
if(fs.existsSync(path.join(__dirname,'img','flags')))for(const f of fs.readdirSync(path.join(__dirname,'img','flags')))fs.copyFileSync(path.join(__dirname,'img','flags',f),path.join(OUT,'img','flags',f));
if(fs.existsSync(path.join(__dirname,'img')))for(const f of fs.readdirSync(path.join(__dirname,'img')))if(f.endsWith('.jpg'))fs.copyFileSync(path.join(__dirname,'img',f),path.join(OUT,'img',f));
for(const sub of ['inl','gl'])if(HAS(sub)){fs.mkdirSync(path.join(OUT,'img',sub),{recursive:true});for(const f of fs.readdirSync(path.join(__dirname,'img',sub)))fs.copyFileSync(path.join(__dirname,'img',sub,f),path.join(OUT,'img',sub,f))}
if(HAS('hist')){fs.mkdirSync(path.join(OUT,'img','hist'),{recursive:true});for(const f of fs.readdirSync(path.join(__dirname,'img','hist')))fs.copyFileSync(path.join(__dirname,'img','hist',f),path.join(OUT,'img','hist',f))}

/* ---------- 料理ページ ---------- */
const css=`.tox{margin-left:4px}.toxw{margin:28px 0;padding:16px 20px;border:2px solid #b3261e;border-radius:16px;background:light-dark(#fdecea,#3a1513)}.toxw b{color:light-dark(#b3261e,#ff8a80);font-size:18px}.toxw p{margin:8px 0 0;line-height:1.9}
:root{color-scheme:light dark;--bg:light-dark(#fff,#17110e);--ink:light-dark(#1c1410,#f4ece4);--mute:light-dark(#6b5d55,#b5a69b);--red:light-dark(#c8321f,#8f2216);--sun:light-dark(#f2b632,#d39a1c);--card:light-dark(#fbf7f2,#221a16);--line:light-dark(#ece3da,#3a2e27)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.75 "Zen Kaku Gothic New",system-ui,sans-serif;overflow-x:clip}
a{color:inherit}h1,h2,.logo{font-family:"Dela Gothic One",sans-serif;font-weight:400;line-height:1.15;text-wrap:balance;margin:0}
.wrap{max-width:1100px;margin:0 auto;padding:0 max(5vw,16px)}.lay{display:grid;grid-template-columns:minmax(0,1fr);gap:28px}.auth{background:#fff;border:1px solid var(--line,#eee);border-radius:16px;padding:20px;text-align:center;align-self:start}.auth img{width:120px;height:120px;border-radius:50%;display:block;margin:0 auto 10px;border:1px solid var(--line,#eee)}.auth .al{font-size:12px;color:var(--mute,#777);margin:0}.auth .an{font-size:18px;font-weight:700;margin:2px 0 10px}.auth .ab{font-size:13.5px;line-height:1.8;text-align:left;margin:0}@media(min-width:1000px){.lay{grid-template-columns:minmax(0,1fr) 250px;gap:36px}.auth{position:sticky;top:20px;margin-top:12px}}
header{background:var(--red);color:#fff;padding:14px 0}header .wrap{display:flex;flex-wrap:wrap;gap:8px 20px;justify-content:space-between;align-items:center}
header a{color:#fff;text-decoration:none}.logo{font-size:20px}header nav a{padding:10px 10px;display:inline-block}
.crumb{font-size:14px;color:var(--mute);margin:18px 0 0}.crumb a{color:var(--mute)}
.hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(20px,4vw,48px);align-items:center;margin:20px 0 32px}
.ph{margin:0}.ph figcaption{font-size:12px;color:var(--mute);text-align:center;margin-top:8px}.ph img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:18px;display:block;box-shadow:0 10px 28px rgba(0,0,0,.14)}
h1{font-size:clamp(32px,5vw,50px);margin:6px 0 10px}.where{color:var(--mute)}.flags{display:inline-flex;gap:6px;vertical-align:-4px;margin-right:8px}.flags img{height:22px;width:auto;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}.rel .flag{height:14px;width:auto;border-radius:2px;margin-right:4px;vertical-align:-2px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}.chili{color:var(--red)}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0;padding:0;list-style:none}.facts li{padding:4px 12px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:14px}
.cols{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(20px,4vw,48px);align-items:start}
h2{font-size:clamp(24px,3vw,30px);margin:0 0 12px}section{margin:0 0 36px}
.subx,.tipx,.memox{margin:18px 0 0;padding:14px 18px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.subx h3,.tipx h3,.memox h3{font-size:16px;margin:0 0 8px}.subx ul,.tipx ul{margin:0;padding:0 0 0 1.2em;line-height:1.8;font-size:15px}.subx li{margin:0 0 6px}.subx li span{display:block}.subx li small{display:block;color:var(--mute);font-size:13px}.tipx{border-left:5px solid var(--sun)}.memox{border-left:5px solid var(--red)}.memox p{margin:0;line-height:1.9}
.ing{width:100%;border-collapse:collapse;font-size:15px}.ing td{padding:7px 0;border-bottom:1px solid var(--line);vertical-align:top}.ing td:last-child{text-align:right;padding-left:12px;width:34%}.gl{font-size:12px;padding:1px 8px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--red);white-space:nowrap;margin-left:4px}.ing th{text-align:left;padding:14px 0 4px;font-size:14px;color:var(--red)}
.steps{margin:0;padding:0;list-style:none;counter-reset:st}.steps li{counter-increment:st;position:relative;padding:0 0 14px 44px}.steps li::before{content:counter(st);position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;font-size:14px;font-weight:700}
.story{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:clamp(18px,3vw,32px);max-width:820px}.story figure{margin:0 0 22px}.story img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:12px;display:block}.story figcaption{font-size:14px;margin-top:6px}.story small{color:var(--mute);font-size:12px}.tale{max-width:none}.inl{margin:6px 0 26px}.inl img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:12px;display:block}.inl figcaption{font-size:14px;margin-top:6px}.inl small{display:block;color:var(--mute);font-size:12px}.tale p{margin:0 0 1.1em;font-size:17px;line-height:1.95}.tale p:last-child{margin-bottom:0}

.share{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}.sh{box-sizing:border-box;min-height:56px;display:flex;align-items:center;gap:12px;padding:0 18px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink)!important;font-family:inherit;font-weight:700;font-size:15px;line-height:1.2;text-decoration:none;cursor:pointer;transition:transform .12s,border-color .12s,box-shadow .12s}.sh .si{flex:none;width:28px;height:28px}.sh span{flex:1;text-align:left}.sh:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(0,0,0,.08)}.sh:focus-visible{outline:3px solid var(--red);outline-offset:2px}.sh-x:hover{border-color:var(--ink)}.sh-line:hover{border-color:#06C755}.sh-fb:hover{border-color:#0866FF}.sh-ig:hover{border-color:#D62976}
.rel{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(160px,100%),1fr));gap:14px}.rel a{text-decoration:none;display:block}.rel a>img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block}.rel span{display:block;margin-top:6px;font-weight:700}
.pn{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:18px}
.note{font-size:13px;color:var(--mute)}.pcred{font-size:11px;line-height:1.6;color:var(--mute);opacity:.7;border-top:1px solid var(--line);padding-top:14px;margin-top:28px}.pcred h2{font-size:11px;font-family:inherit;font-weight:700;color:inherit;margin:0 0 4px}.pcred ul{margin:0 0 6px;padding:0;list-style:none}.pcred li{margin-bottom:2px}.pcred li b{font-weight:400}.pcred p{margin:0}.pcred a{color:inherit;text-decoration-color:color-mix(in srgb,currentColor 40%,transparent)}
footer{background:var(--red);color:#fff;padding:28px 0;margin-top:40px}footer a{color:#fff}
@media(max-width:700px){.hero,.cols{grid-template-columns:1fr}.hero img{max-width:320px;margin:auto}}`;
fs.writeFileSync(path.join(OUT,'dishes','dish.css'),css+'\n'+fs.readFileSync(path.join(__dirname,'bright.inc.css'),'utf8'));

const head=(title,desc,url,img)=>`<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="max-image-preview:large">
${BASE?`<link rel="canonical" href="${url}">`:''}
<meta property="og:type" content="article">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${BASE?`<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">`:''}
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">`;


// 関連する料理: 同じ特集・同じ国・同じ地域・同じジャンル・共通の材料で点数をつけて上位6皿を選ぶ
const REL=(()=>{
  const grp={};
  for(const f of ['xmas.inc.js','newyear.inc.js','slavery.inc.js']){
    const t=fs.readFileSync(path.join(__dirname,f),'utf8');let k=0;
    for(const m of t.matchAll(/\[((?:\s*'[a-z0-9]+'\s*,?)+)\]/g)){k++;for(const id of m[1].match(/[a-z0-9]+/g)){(grp[id]=grp[id]||new Set()).add(f+k);(grp[id]).add(f)}}
  }
  const tags=d=>{const t=new Set(grp[d.id]||[]);const s=(d.n||'')+(d.d||'')+(d.sd||'')+(d.st||'');
    if(/正月|新年|年越し|大みそか|元日/.test(s))t.add('newyear.inc.js');if(/クリスマス/.test(s))t.add('xmas.inc.js');if(/奴隷/.test(s))t.add('slavery.inc.js');return t};
  const ing=d=>new Set((d.i||[]).flatMap(x=>x.split(/[・、\/()()]/)).map(x=>x.trim()).filter(x=>x.length>=2));
  const fl=d=>new Set((FLG[d.id]||[]).map(x=>x[0]));
  const P=D.map(d=>({d,t:tags(d),i:ing(d),f:fl(d),g:new Set(d.g||[])}));
  const out={};
  for(const a of P){
    const sc=[];
    for(const b of P){ if(a===b)continue;
      let s=0;
      for(const x of a.t) if(b.t.has(x)) s+= x.endsWith('.js')?6:4;
      for(const x of a.f) if(b.f.has(x)){s+=5;break}
      if(a.d.sb&&a.d.sb===b.d.sb)s+=3; else if(a.d.r===b.d.r)s+=1;
      for(const x of a.g) if(b.g.has(x)) s+=2;
      for(const x of a.i) if(b.i.has(x)) s+=1.5;
      if(s>0)sc.push([s,b.d]);
    }
    sc.sort((x,y)=>y[0]-x[0]||(x[1].id<y[1].id?-1:1));
    out[a.d.id]=sc.slice(0,6).map(x=>x[1]);
  }
  return out;
})();
D.forEach((d,i)=>{
  const url=abs(`dishes/${d.id}.html`), img=abs(`img/${d.id}.jpg`);
  const title=d.st?`${d.n}の作り方|${d.st}`:`${d.n}の作り方と歴史|${d.c}の本格レシピ - ${SITE}`;
  const desc=d.sd||(d.st?`${d.x||d.d} ${d.n}の材料と作り方(${d.sv})と、知られざる歴史の小話を写真付きで紹介します。`:`${d.c}の${d.n}を本格レシピで。${d.d} 材料と分量(${d.sv})、作り方の手順、料理の歴史と背景を写真付きで紹介します。`).slice(0,160);
  const ingRows=d.ing.map(x=>Array.isArray(x)?`<tr><td>${esc(x[0])}${glLink(x[0],'../')}</td><td>${esc(x[1])}</td></tr>`:`<tr><th colspan="2">${esc(x)}</th></tr>`).join('');
  const rel=REL[d.id];
  const prev=D[(i-1+D.length)%D.length],next=D[(i+1)%D.length];
  const c=cred[d.id];
  const shareText=encodeURIComponent(`${d.n}(${d.c})の本格レシピと歴史|${SITE}`);
  const shareUrl=encodeURIComponent(url);
  const tmm=(d.tm||'').split('(')[0],th=(tmm.match(/(\d+)時間/)||[])[1],tmi=(tmm.match(/(\d+)分/)||[])[1];
  const ld={'@context':'https://schema.org','@type':'Recipe',name:d.n,description:d.d,recipeCuisine:d.c,recipeCategory:d.g&&d.g.includes('sweet')?'デザート・お菓子':'メイン料理',
    ...((th||tmi)?{totalTime:'PT'+(th?th+'H':'')+(tmi?tmi+'M':'')}:{}),...(d.ad?{datePublished:d.ad}:{}),...(d.up?{dateModified:d.up}:{}),
    keywords:[d.n,d.c,REG[d.r][0],'本格レシピ','作り方','歴史'].join(','),recipeYield:d.sv,
    recipeIngredient:d.ing.filter(Array.isArray).map(x=>`${x[0]} ${x[1]}`),
    recipeInstructions:d.h.map((t,k)=>({'@type':'HowToStep',position:k+1,text:t})),
    author:{'@type':'Person',name:'異国飯おじさん'},inLanguage:'ja'};
  if(BASE){ld.image=[img,`${BASE}/rx43-${d.id}.jpg`,`${BASE}/rx169-${d.id}.jpg`];ld.url=url}
  const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[
    {'@type':'ListItem',position:1,name:SITE,...(BASE?{item:abs('')}:{})},
    {'@type':'ListItem',position:2,name:REG[d.r][0],...(BASE?{item:abs('#list')}:{})},
    {'@type':'ListItem',position:3,name:d.n}]};
  const html=`${head(title,desc,url,img)}
<link rel="stylesheet" href="dish.css?v=${SV}">
${jsonld(ld)}
${jsonld(crumbs)}
</head>
<body>
<header><div class="wrap"><a class="logo" href="../index.html">${SITE}</a><nav><a href="../list.html">料理一覧</a><a href="../glossary.html">食材・スパイス辞典</a><a href="../features.html">特集</a></nav></div></header>
<main class="wrap">
<p class="crumb"><a href="../index.html">${SITE}</a> › <a href="../index.html#list">${esc(REG[d.r][0])}</a> › ${esc(d.n)}</p>
<div class="lay"><article>
<div class="hero">
<figure class="ph"><img src="../img/${d.id}.jpg" fetchpriority="high" alt="${esc(d.c)}の料理「${esc(d.n)}」の${d.ai?'イメージ画像':'写真'}" width="600" height="600">${d.ai?'<figcaption style="font-size:.75rem;color:#777;text-align:right;margin-top:4px">イメージ画像(AI生成)</figcaption>':''}</figure>
<div>
<div class="where"><span class="flags">${flagH(d.id,"../")}</span>${esc(d.c)}・${esc(REG[d.r][0])}</div>
<h1>${esc(d.n)}の作り方</h1>
<p>${esc(d.d)}</p>
<ul class="facts"><li>${esc(d.sv)}</li><li>調理 ${esc(d.tm)}</li>${d.s||d.p?`<li class="chili">${spice(d.s)}${tox(d)}</li>`:''}<li class="pv" id="pv" data-id="${d.id}" hidden></li></ul>
</div>
</div>
<section class="hist"><h2>${esc(d.n)}の歴史と背景</h2><div class="story">${H[d.id]&&HAS('hist',d.id+'.jpg')?`<figure><img src="${DU('hist/'+d.id+'.jpg')}" alt="${esc(H[d.id].cap)}" width="960" height="540" loading="lazy"><figcaption>${esc(H[d.id].cap)}</figcaption></figure>`:''}<div class="tale">${d.bg.split(/\n\n/).map((t,k)=>{const m=t.match(/^## (.+)\n([\s\S]*)$/);return m?`<h3 class="tt" id="t${k+1}">${esc(m[1])}</h3>${inlFig(d.id,k+1,'../')}<p>${esc(m[2])}</p>`:bgP(t)+inlFig(d.id,k+1,'../')}).join('')}</div></div></section>
${d.p&&d.pw?`<aside class="toxw" role="note"><b>☠️ 毒に注意</b><p>${esc(d.pw)}</p></aside>`:''}
<div class="cols">
<section><h2>材料(${esc(d.sv)})</h2><table class="ing">${ingRows}</table>${(d.sub&&d.sub.length)?`<div class="subx"><h3>手に入りにくい材料は、これで代用</h3><ul>${d.sub.map(s=>`<li><b>${esc(s[0])}</b><span>代用:${esc(s[1])}</span>${s[2]?`<small>買える場所:${esc(s[2])}</small>`:''}</li>`).join('')}</ul></div>`:''}</section>
<section><h2>作り方</h2><ol class="steps">${d.h.map(t=>`<li>${esc(t)}</li>`).join('')}</ol>${(d.tips&&d.tips.length)?`<div class="tipx"><h3>うまく作るコツと、つまずきやすいところ</h3><ul>${d.tips.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}${d.memo?`<div class="memox"><h3>作ってみたメモ</h3><p>${esc(d.memo)}</p></div>`:''}</section>
</div>
<section><h2>この料理をシェアする</h2><div class="share">
<a class="sh sh-x" href="https://twitter.com/intent/tweet?text=${shareText}${BASE?`&url=${shareUrl}`:''}" target="_blank" rel="noopener">${ICO('x')}<span>Xでポスト</span></a>
${BASE?`<a class="sh sh-line" href="https://social-plugins.line.me/lineit/share?url=${shareUrl}" target="_blank" rel="noopener">${ICO('line')}<span>LINEで送る</span></a>
<a class="sh sh-fb" href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener">${ICO('fb')}<span>Facebookでシェア</span></a>
<a class="sh sh-ig" href="https://www.instagram.com/" data-url="${esc(url)}" data-title="${esc(d.n)}" role="button">${ICO('ig')}<span>インスタに貼る</span></a>`:''}
</div></section>
</article><aside class="auth" aria-label="この記事を書いた人"><img src="/author.jpg" alt="異国飯おじさんの似顔絵" width="120" height="120" loading="lazy"><p class="al">この記事を書いた人</p><p class="an">異国飯おじさん</p><p class="ab">輸入食料品店めぐりと、見たことのない料理を食べるのが楽しみなおじさん。国内で手に入る材料で、本場の味にどこまで近づけられるか、今日も台所で世界の料理を作り続ける。最近は南アジア料理に熱中気味。</p></aside></div>
<section data-nosnippet><h2>${esc(d.n)}と一緒に読みたい料理</h2><div class="rel">${rel.map(x=>`<a href="${x.id}.html"><img src="../img/th/${x.id}.jpg" alt="${esc(x.n)}の写真" loading="lazy" width="240" height="240"><span>${esc(x.n)}</span><small>${flagH(x.id,'../')}${esc(x.c)}</small></a>`).join('')}</div></section>
<nav class="pn"><a href="${prev.id}.html">← ${esc(prev.n)}</a><a href="${next.id}.html">${esc(next.n)} →</a></nav>
<section class="pcred"><h2>写真のクレジット</h2><ul>${c?'':(d.ai?'<li><b>料理の写真</b>:生成AIで作ったイメージ画像です。実際の料理とは盛り付けや見た目が異なる場合があります。</li>':'<li><b>料理の写真</b>:サイト運営者が用意した画像</li>')}${[c?[ '料理の写真',c,'正方形に切り抜き']:null,H[d.id]&&HAS('hist',d.id+'.jpg')?[H[d.id].cap,H[d.id],'切り抜き']:null,...[1,2,3,4].map(k=>INL[d.id+'-'+k]&&HAS('inl',d.id+'-'+k+'.jpg')?[INL[d.id+'-'+k].cap,INL[d.id+'-'+k],'切り抜き']:null)].filter(Boolean).map(([t,x,m])=>x.own?`<li><b>${esc(t)}</b>:サイト運営者が生成AIで作ったイメージ画像</li>`:`<li><b>${esc(t)}</b>:${esc(x.art||'作者不明')} / ${licH(x.lic)} / <a href="${fileUrl(x.f)}">Wikimedia Commons</a>(${m})</li>`).join('')}</ul><p>レシピは現地の伝統的な作り方をもとに独自にまとめたものです。分量や時間は目安です。<a href="../credits.html">サイト内の画像の著作権表示一覧</a></p></section>
</main>
<footer><div class="wrap"><a href="../index.html">${SITE}</a> | <a href="../glossary.html">食材・スパイス辞典</a> | <a href="../credits.html">画像の著作権表示</a> | 世界各地の料理${D.length}皿を、本格レシピと歴史で紹介しています。</div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
(async()=>{const el=document.getElementById('pv');if(!el)return;const id=el.dataset.id;
  let inc='1';try{const k='pv:'+id+':'+new Date().toISOString().slice(0,10);if(localStorage.getItem(k))inc='0';else localStorage.setItem(k,'1')}catch(e){}
  try{const r=await fetch('/count.php?id='+encodeURIComponent(id)+'&inc='+inc,{cache:'no-store'});if(!r.ok)return;const j=await r.json();
    if(typeof j.n==='number'&&j.n>0){el.textContent=j.n.toLocaleString('ja-JP')+' PV';el.hidden=false}}catch(e){}})();
document.querySelectorAll('.sh-ig').forEach(b=>b.addEventListener('click',async ev=>{ev.preventDefault();
  const url=b.dataset.url,t=document.getElementById('toast');
  const say=m=>{t.textContent=m;t.classList.add('on');clearTimeout(say.k);say.k=setTimeout(()=>t.classList.remove('on'),3500)};
  if(navigator.share){try{await navigator.share({title:b.dataset.title,url});return}catch(e){if(e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);say('リンクをコピーしました。インスタのストーリーズやプロフィールに貼り付けてください')}
  catch(e){prompt('このリンクをコピーして、インスタに貼り付けてください',url)}
}));
</script>
<script src="side.js?v=${SV}" defer></script>
</body>
</html>`;
  fs.writeFileSync(path.join(OUT,'dishes',`${d.id}.html`),html);
});

/* ---------- トップページ ---------- */
let s=fs.readFileSync(path.join(__dirname,'index.src.html'),'utf8');
const R=(a,b)=>{if(!s.includes(a))throw new Error('missing: '+a.slice(0,60));s=s.replace(a,b)};
{const J=o=>JSON.stringify(o).replace(/</g,'\\u003c');
 const keys=['id','n','c','r','s','d','k','i','b','t','v','vc','sb','g','ad','no','p'];
 const rc=Object.fromEntries(D.map(d=>[d.id,{sv:d.sv,tm:d.tm,ing:d.ing,h:d.h}]));
 const n0=s.length;
 s=s.replace(/const RC=\{[\s\S]*?\};\n/,()=>'const RC='+J(rc)+';\n');
 s=s.replace(/const D=\[[\s\S]*?\n\];\n/,()=>'const D='+J(D.map(d=>Object.fromEntries(keys.filter(k=>k in d).map(k=>[k,d[k]]))))+';\n');
 s=s.replace(/const CR=\[[\s\S]*?\];\n/,()=>'const CR='+J(CR)+';\n');
 s=s.replace('<span class="sub">～52皿～</span>','<span class="sub"></span>');
}

const ttl=`${SITE}|世界の料理の本格レシピと、知られざる面白小話`;
const dsc=`フォー、パエリア、ビリヤニ、インジェラ、モレ・ポブラーノまで。アジア・中東・ヨーロッパ・アフリカ・アメリカ大陸・オセアニアの料理を、材料と分量つきの本格レシピ、作り方、歴史と背景とともに写真で紹介する料理図鑑です。`;
const itemList={'@context':'https://schema.org','@type':'ItemList',name:'世界の料理',itemListElement:D.map((d,k)=>({'@type':'ListItem',position:k+1,name:d.n,...(BASE?{url:abs(`dishes/${d.id}.html`)}:{})}))};
const site={'@context':'https://schema.org','@type':'WebSite',name:SITE,alternateName:['旅するキッチン(タビスルキッチン)','Tabisuru Kitchen'],inLanguage:'ja',description:dsc,...(BASE?{url:abs('')}:{})};
R('<title>旅するキッチン</title>',`<title>${ttl}</title>
<meta name="description" content="${dsc}">
${BASE?`<link rel="canonical" href="${abs('')}">`:''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${ttl}">
<meta property="og:description" content="${dsc}">
${BASE?`<meta property="og:url" content="${abs('')}">
<meta property="og:image" content="${abs('og-home.jpg')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">`:''}
<meta property="og:locale" content="ja_JP">
<meta name="twitter:card" content="summary_large_image">
${jsonld(site)}
${jsonld(itemList)}`);
const cardTpl=d=>`<a class="card" href="dishes/${d.id}.html" data-id="${d.id}"><div class="pic"><img src="img/${d.id}.jpg" alt="${esc(d.n)}の写真" loading="lazy" width="600" height="600"></div><h3>${esc(d.n)}</h3><div class="meta"><span>${flagH(d.id,"")}${esc(d.c)}</span><span class="chili">${spice(d.s)}${tox(d)}</span></div><div class="meta"><span>調理 ${esc(d.tm)}</span></div><p>${esc(d.k)}</p></a>`;
R('<div class="grid" id="grid"></div>',`<div class="grid" id="grid">${D.map(cardTpl).join('')}</div>`);
R('`<button class="card" type="button" data-id="${d.id}">','`<a class="card" href="dishes/${d.id}.html" data-id="${d.id}">');
R('<p>${d.d}</p></button>`','<p>${d.k||d.d}</p></a>`');
R("grid.addEventListener('click',e=>{const b=e.target.closest('.card');if(b)open(b.dataset.id)});","");
R('<button class="ghost" id="dNext" type="button">次の皿 →</button></div>','<button class="ghost" id="dNext" type="button">次の皿 →</button><a class="ghost" id="dPage" href="#" style="display:inline-flex;align-items:center;text-decoration:none">この料理のページ・シェア</a></div>');
R("$('dTime').textContent=","$('dPage').href='dishes/'+d.id+'.html';$('dTime').textContent=");
R('.card{background:var(--card);','.card{color:inherit;text-decoration:none;background:var(--card);');
R('      <strong>歴史・背景</strong>\n      <p class="bg" id="dBg"></p>\n','');
R('<strong>材料</strong> <span class="count" id="dSv"></span>','<strong>歴史・背景</strong>\n      <p class="bg" id="dBg" style="margin-bottom:18px"></p>\n      <strong>材料</strong> <span class="count" id="dSv"></span>');
const HI={};for(const [k,v] of Object.entries(H))if(HAS('hist',k+'.jpg'))HI[k]=v;
R('<p class="bg" id="dBg" style="margin-bottom:18px"></p>','<figure class="hfig" id="dHf" hidden><img id="dHi" alt=""><figcaption id="dHc"></figcaption></figure>\n      <p class="bg" id="dBg" style="margin-bottom:18px"></p>');
R('<p id="tdBg" style="font-size:15px;opacity:.85;margin:0"></p>','<p id="tdBg" style="font-size:15px;opacity:.85;margin:0"></p>\n      <figure class="hfig" id="tdHf" hidden><img id="tdHi" alt=""><figcaption id="tdHc"></figcaption></figure>');
R('.steps{','.hfig{margin:8px 0 0}.hfig img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:12px;display:block}.hfig figcaption{font-size:13px;margin-top:4px;opacity:.85}.hfig figcaption small{display:block;font-size:11px;opacity:.8}\n.steps{');
R("D.forEach(d=>{const r=RC[d.id];","const HI={};\nconst setH=(pre,d)=>{const h=HI[d.id],f=document.getElementById(pre+'Hf');if(!h){f.hidden=true;return}f.hidden=false;const im=document.getElementById(pre+'Hi');im.src='img/hist/'+d.id+'.jpg';im.alt=h.cap;const c=document.getElementById(pre+'Hc');c.textContent=h.cap;};\nD.forEach(d=>{const r=RC[d.id];");
R("$('dBg').textContent=d.bg;","$('dBg').textContent=d.bg;setH('d',d);");
R("$('tdBg').textContent=td.bg;","$('tdBg').textContent=td.bg;setH('td',td);");
R('meta"><span>${d.c}</span>','meta"><span>${fl(d)}${d.c}</span>');
R("$('dWhere').textContent=where(d);","$('dWhere').innerHTML=fl(d)+where(d);");
R("$('tdWhere').textContent=[where(td)","$('tdWhere').innerHTML=fl(td)+[where(td)");
R("const setH=","const FD="+JSON.stringify(FD())+";\nconst FLG="+JSON.stringify(FLG)+";\nconst fl=d=>(FLG[d.id]||[]).map(([c,n])=>`<img class=\"flag\" src=\"${FD[c]}\" alt=\"${n}の国旗\" title=\"${n}\" height=\"18\">`).join('');\nconst setH=");
R('.steps{','.flag{height:16px;width:auto;border-radius:2px;margin-right:6px;vertical-align:-3px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}#dWhere .flag,#tdWhere .flag{height:22px;vertical-align:-5px}\n.steps{');
R('.card img,.dlg .pic img','.card .pic img,.dlg .pic img');
R('<a href="#top">ページの先頭へ</a>','<a href="credits.html">画像の著作権表示</a> <a href="#top">ページの先頭へ</a>');
R('<details class="credits" id="credits"><summary>写真のクレジットとライセンス</summary><ol id="credList"></ol></details>','<p class="note" id="credits">このサイトの写真は Wikimedia Commons などのクリエイティブ・コモンズ・ライセンスの画像を使用しています。<a href="credits.html">サイト内のすべての画像の著作権表示・ライセンス一覧はこちら</a></p>');
R("document.getElementById('credList').innerHTML=","if(document.getElementById('credList'))document.getElementById('credList').innerHTML=");
R('<div id="tdPic"></div>','<div><div id="tdPic"></div><p class="cr" id="tdCr"></p></div>');
R("$('dPic').innerHTML=svg(d);","$('dPic').innerHTML=svg(d)+crH(d);");
R("$('tdPic').innerHTML=svg(td);","$('tdPic').innerHTML=svg(td);$('tdCr').innerHTML=crH(td);");
R("const setH=","const licU=l=>{const m=/^CC (BY(?:-SA)?) ([\\d.]+)/i.exec(l||'');if(m)return`https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/deed.ja`;if(/^CC0/i.test(l||''))return'https://creativecommons.org/publicdomain/zero/1.0/deed.ja';return''};\nconst crH=d=>{const c=CR.find(x=>x.id===d.id);if(!c)return'';const u=licU(c.lic);return`<p class=\"cr\">写真:${esc(c.art||'作者不明')} / ${u?`<a href=\"${u}\">${esc(c.lic)}</a>`:esc(c.lic)} / <a href=\"https://commons.wikimedia.org/wiki/File:${encodeURIComponent(c.f)}\">Wikimedia Commons</a>(正方形に切り抜き)</p>`};\nconst setH=");
R('.steps{','.cr{font-size:12px;opacity:.75;margin:8px 12px 0;text-align:center}.cr a{color:inherit}.dlg .pic .cr{padding:0 12px 14px}\n.steps{');
{
const row=(id,c,src,kind)=>{const d=D.find(x=>x.id===id);return`<tr><td>${src?`<img src="${src}" alt="" width="96" height="96" loading="lazy">`:''}</td><td><a href="dishes/${id}.html">${esc(d.n)}</a>${c.cap?`<br><small>${esc(c.cap)}</small>`:''}</td><td>${c.own?'サイト運営者が生成AIで作成':`<a href="${fileUrl(c.f)}">${esc(c.f.replace(/_/g,' '))}</a>`}</td><td>${esc(c.art||'作者不明')}</td><td>${licH(c.lic)}</td><td>${kind==='hist'?'16:9に切り抜き・縮小':'正方形に切り抜き・縮小'}</td></tr>`};
const head2=`<thead><tr><th>画像</th><th>料理</th><th>元の作品(Wikimedia Commons)</th><th>作者</th><th>ライセンス</th><th>改変</th></tr></thead>`;
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>画像の著作権表示 - ${SITE}</title><meta name="description" content="${SITE}で使用している写真の作者、出典、ライセンスの一覧です。">
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
<style>table.cl{width:100%;border-collapse:collapse;font-size:14px}.cl th,.cl td{text-align:left;padding:8px 10px 8px 0;border-bottom:1px solid var(--line);vertical-align:top}.cl td:nth-child(3){overflow-wrap:anywhere}.cl img{border-radius:6px;object-fit:cover;display:block}.scroll{overflow-x:auto}</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a></nav></div></header>
<main class="wrap">
<h1 style="font-size:clamp(28px,4vw,40px);margin:28px 0 12px">画像の著作権表示</h1>
<p>このサイトの料理写真と、歴史・背景の写真は、Wikimedia Commonsで公開されている画像を、それぞれのライセンスの条件に従って使用しています。著作権は各作者に帰属します。サイトでの表示にあたり、切り抜きと縮小を行っています。</p>
<p>CC BY / CC BY-SA の画像は作者名の表示を条件に利用できます。CC BY-SA の画像を改変したもの(切り抜いた画像)は、同じ CC BY-SA ライセンスで提供されます。パブリックドメイン・CC0 の画像は著作権の制約なく利用できるものですが、出典として作者名を記載しています。</p>
<section><h2>料理の写真(${D.length}点)</h2><div class="scroll"><table class="cl">${head2}<tbody>${D.map(d=>cred[d.id]&&row(d.id,cred[d.id],`img/${d.id}.jpg`,'dish')).filter(Boolean).join('')}</tbody></table></div></section>
<section><h2>歴史・背景の写真(${Object.keys(HI).length}点)</h2><div class="scroll"><table class="cl">${head2}<tbody>${D.filter(d=>HI[d.id]).map(d=>row(d.id,HI[d.id],null,'hist')).join('')}</tbody></table></div></section>
${Object.keys(INL).length?`<section><h2>本文中の写真</h2><div class="scroll"><table class="cl">${head2}<tbody>${D.flatMap(d=>[1,2,3,4].filter(k=>INL[d.id+'-'+k]&&HAS('inl',d.id+'-'+k+'.jpg')).map(k=>row(d.id,INL[d.id+'-'+k],null,'hist'))).join('')}</tbody></table></div></section>`:''}<section><h2>食材・スパイス辞典の写真(${Object.keys(GLI).length}点)</h2><div class="scroll"><table class="cl"><thead><tr><th>画像</th><th>食材</th><th>元の作品(Wikimedia Commons)</th><th>作者</th><th>ライセンス</th><th>改変</th></tr></thead><tbody>${GL.filter(g=>GLI[g.id]).map(g=>{const c=GLI[g.id];return`<tr><td></td><td><a href="glossary.html#g-${g.id}">${esc(g.n)}</a></td><td><a href="${fileUrl(c.f)}">${esc(c.f.replace(/_/g,' '))}</a></td><td>${esc(c.art||'作者不明')}</td><td>${licH(c.lic)}</td><td>正方形に切り抜き・縮小</td></tr>`}).join('')}</tbody></table></div></section><section><h2>国旗の画像</h2><p>国旗の画像は、運営者が用意した国旗素材を縮小して使用しています。${Object.keys(FCR).length?'次の国旗はWikimedia Commonsの画像を縮小して使用しています。':''}</p>${Object.keys(FCR).length?`<ul>${Object.entries(FCR).map(([k,c])=>`<li>${esc(c.n||k)}:<a href="${fileUrl(c.f)}">${esc(c.f.replace(/_/g,' '))}</a> / ${esc(c.art||'作者不明')} / ${licH(c.lic)}</li>`).join('')}</ul>`:''}</section>
<section><h2>文章とレシピ</h2><p>料理の説明、歴史・背景、レシピの文章は、${SITE}が独自に作成したものです。</p></section>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'credits.html'),html);
}
s=s.replace(/const BG=\{[\s\S]*?\};\n/,()=>'const BG='+JSON.stringify(Object.fromEntries(D.map(d=>[d.id,d.bg]))).replace(/</g,'\\u003c')+';\n');
R('<p class="bg" id="dBg" style="margin-bottom:18px"></p>','<div class="bg" id="dBg" style="margin-bottom:18px"></div>');
R("$('dBg').textContent=d.bg;","$('dBg').innerHTML=d.bg.split(/\\n\\n/).map(t=>'<p>'+esc(t)+'</p>').join('');");
R("$('tdBg').textContent=td.bg;","$('tdBg').textContent=td.bg.split(/\\n\\n/)[0].replace(/^## .+\\n/,'');");
R('.steps{','#dBg p{margin:0 0 .9em;line-height:1.9}#dBg p:first-child{font-weight:700;font-size:17px}#dBg p:last-child{margin:0}\n.steps{');
{const IN={};for(const [k,v] of Object.entries(INL))if(HAS('inl',k+'.jpg'))IN[k]=v;
R("$('dBg').innerHTML=d.bg.split(/\\n\\n/).map(t=>'<p>'+esc(t)+'</p>').join('');","$('dBg').innerHTML=d.bg.split(/\\n\\n/).map((t,k)=>'<p>'+esc(t)+'</p>'+inF(d.id,k+1)).join('');");
R("$('dBg').innerHTML=d.bg.split(/\\n\\n/).map((t,k)=>'<p>'+esc(t)+'</p>'+inF(d.id,k+1)).join('');","$('dBg').innerHTML=d.bg.split(/\\n\\n/).map((t,k)=>{const m=t.match(/^## (.+)\\n([\\s\\S]*)$/);return m?'<h3 class=\"tt\">'+esc(m[1])+'</h3>'+inF(d.id,k+1)+'<p>'+esc(m[2])+'</p>':'<p>'+esc(t)+'</p>'+inF(d.id,k+1)}).join('');");
R("const setH=","const IN={};\nconst inF=(id,k)=>{const x=IN[id+'-'+k];if(!x)return'';return'<figure class=\"hfig\"><img src=\"img/inl/'+id+'-'+k+'.jpg\" alt=\"'+esc(x.cap)+'\" loading=\"lazy\"><figcaption>'+esc(x.cap)+'</figcaption></figure>'};\nconst setH=");
R('#dBg p{','#dBg .hfig{margin:4px 0 16px}#dBg p{');}
R('<div class="links"><a href="#list">料理一覧</a>','<div class="links"><a href="#list">料理一覧</a><a href="glossary.html">食材・スパイス辞典</a>');
R('<a href="credits.html">画像の著作権表示</a> <a href="#top">','<a href="glossary.html">食材・スパイス辞典</a> <a href="credits.html">画像の著作権表示</a> <a href="#top">');
R("Array.isArray(x)?`<tr><td>${x[0]}</td>","Array.isArray(x)?`<tr><td>${x[0]}${glL(x[0])}</td>");
R("const setH=","const GLM="+JSON.stringify(GL.map(g=>[g.id,g.n,g.m])).replace(/</g,'\\u003c')+";\nconst glL=n=>GLM.filter(g=>g[2].some(m=>n.includes(m))).map(g=>` <a class=\"gl\" href=\"glossary.html#g-${g[0]}\" title=\"${g[1]}の解説\">解説</a>`).join('');\nconst setH=");
R('.steps{','.gl{font-size:12px;padding:1px 8px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--red);white-space:nowrap;margin-left:4px}\n.steps{');
{
const CATS=['スパイス','スパイスミックス','ハーブ','唐辛子','調味料・ソース','乳製品・油脂','穀物・豆・粉','野菜・果物・木の実','肉・魚・加工品','パン・その他'];
const use=Object.fromEntries(GL.map(g=>[g.id,D.filter(d=>d.ing.some(x=>Array.isArray(x)&&g.m.some(m=>x[0].includes(m))))]));
const card=g=>{const im=GLI[g.id];return`<article class="gcard" id="g-${g.id}" data-c="${esc(g.c)}" data-t="${esc([g.n,g.o,g.d,g.j,...use[g.id].map(d=>d.n)].join(' ').toLowerCase())}"><div class="gtop">${im?`<img class="gimg" src="${DU('gl/'+g.id+'.jpg')}" alt="${esc(g.n)}の写真" width="480" height="480" loading="lazy">`:''}<div class="gti"><div class="gh"><h2>${esc(g.n)}</h2><span class="tag">${esc(g.c)}</span></div><p class="orig">${esc(g.o)}</p></div></div><p>${esc(g.d)}</p><div class="jp"><b>日本での入手・代用</b><p>${esc(g.j)}</p></div><div class="uses"><b>使う料理</b>${use[g.id].map(d=>`<a href="dishes/${d.id}.html">${flagH(d.id,'')}${esc(d.n)}</a>`).join('')}</div>${im?`<p class="gcr">写真:${esc(im.art||'作者不明')} / ${licH(im.lic)} / <a href="${fileUrl(im.f)}">Wikimedia Commons</a>(切り抜き)</p>`:''}</article>`};
const GLJS=fs.readFileSync(path.join(__dirname,'glossary.inc.js'),'utf8').replace('__GC__',JSON.stringify(CATS.map(c=>{const gs=GL.filter(g=>g.c===c).sort((a,b)=>a.n.localeCompare(b.n,'ja'));const ig=gs.find(g=>GLI[g.id]);return[c,ig?DU('gl/'+ig.id+'.jpg'):'',gs.map(g=>[g.id,g.n])]}).filter(x=>x[2].length)).replace(/</g,'\\u003c'));
const ttl2=`食材・スパイス辞典|世界の料理に出てくる${GL.length}の食材 - ${SITE}`;
const dsc2='ベルベレ、ラス・エル・ハヌート、ケチャップマニス、ガランガル、ジャミードなど、世界の料理に出てくる珍しい食材とスパイスを解説。日本での入手方法や代用品、使う料理もまとめています。';
const glLd={'@context':'https://schema.org','@type':'DefinedTermSet',name:'食材・スパイス辞典',inLanguage:'ja',hasDefinedTerm:GL.map(g=>({'@type':'DefinedTerm',name:g.n,alternateName:g.o,description:g.d}))};
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ttl2}</title><meta name="description" content="${dsc2}">
${BASE?`<link rel="canonical" href="${abs('glossary.html')}">`:''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${ttl2}"><meta property="og:description" content="${dsc2}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
${jsonld(glLd)}
<style>
.ghero{padding:28px 0 8px}.ghero h1{font-size:clamp(32px,5vw,48px);margin:0 0 10px}
.tools{padding:12px 0;border-bottom:1px solid var(--line);margin-bottom:20px}
.tools input{width:100%;max-width:520px;height:48px;border-radius:999px;border:2px solid var(--line);padding:0 20px;font:inherit;font-size:16px;background:var(--card);color:var(--ink)}
${fs.readFileSync(path.join(__dirname,'nav.inc.css'),'utf8')}
.side{position:static;max-height:none;overflow:visible}.gsec{margin-bottom:28px}.gmain .ggrid{grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr))}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.chips button{min-height:40px;padding:0 14px;border-radius:999px;border:2px solid var(--line);background:transparent;color:inherit;font:inherit;font-size:14px;cursor:pointer}.chips button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.idx{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:14px;margin:0 0 24px}.idx a{color:var(--mute)}
.ggrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr));gap:18px}
.gcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:20px 22px;scroll-margin-top:150px}
.gcard:target{outline:3px solid var(--sun)}
.gh{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}.gh h2{font-size:24px;margin:0}
.tag{font-size:12px;padding:2px 10px;border-radius:999px;background:var(--red);color:#fff;white-space:nowrap}
.orig{color:var(--mute);font-size:14px;margin:2px 0 8px}.gcard p{margin:0 0 10px}
.jp{background:var(--bg);border-radius:10px;padding:10px 14px;margin:10px 0;font-size:15px}.jp p{margin:4px 0 0}
.uses{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:14px}.uses b{margin-right:4px}.uses a{text-decoration:none;padding:3px 10px;border-radius:999px;border:1px solid var(--line);display:inline-flex;align-items:center}
.uses .flag{height:12px;width:auto;margin-right:5px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}
.gtop{display:flex;gap:16px;align-items:center;margin-bottom:10px}.gimg{width:112px;height:112px;border-radius:12px;object-fit:cover;flex:none;display:block}.gti{flex:1}.gcr{font-size:11px;color:var(--mute);opacity:.75;margin:12px 0 0!important}.gcr a{color:inherit}.gimg{cursor:zoom-in;transition:transform .15s}.gimg:hover{transform:scale(1.04)}#zoom{border:0;border-radius:18px;padding:0;background:var(--bg);color:var(--ink);max-width:min(560px,94vw);width:100%;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4)}#zoom::backdrop{background:rgba(0,0,0,.7)}#zoom img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;display:block}#zoom p{margin:0;padding:12px 18px 16px;display:flex;flex-direction:column;gap:4px}#zoom p b{font-size:18px}#zoom small{font-size:12px;color:var(--mute)}#zoom small a{color:inherit}.zx{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:24px;line-height:1;cursor:pointer}@media(max-width:500px){.gimg{width:76px;height:76px}.gtop{gap:12px}.gh h2{font-size:21px}}.none{color:var(--mute);padding:30px 0}@media(max-width:700px){.tools{position:static}.gcard{scroll-margin-top:16px}}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="glossary.html">食材・スパイス辞典</a><a href="features.html">特集</a></nav></div></header>
<main class="wrap">
<div class="ghero"><h1>食材・スパイス辞典</h1><p>レシピに出てくる、日本ではなじみの薄い食材やスパイス${GL.length}種を解説しています。どんな味や香りか、日本ではどこで手に入るか、手に入らないときに何で代用するか、そしてどの料理に使うかがわかります。</p></div>
<div class="tools"><input id="q" type="search" placeholder="食材名・料理名・国名で探す(例:唐辛子、モロッコ)" aria-label="食材を検索"></div>
<div class="lay"><aside class="side"><div class="tabs" id="gtabs" role="navigation" aria-label="分類から探す"></div></aside><div class="gmain" id="gmain">
<p class="achips" id="gcrumb"></p>
${CATS.map(c=>{const gs=GL.filter(g=>g.c===c);return gs.length?`<section class="gsec" data-c="${c}"><h2 style="font-size:clamp(24px,3vw,30px);margin:8px 0 14px">${c}</h2><div class="ggrid">${gs.map(card).join('')}</div></section>`:''}).join('')}
<p class="none" id="none" hidden>該当する食材が見つかりませんでした。</p>
</div></div>
<dialog id="zoom" aria-label="写真の拡大表示"><button type="button" class="zx" aria-label="閉じる">×</button><img id="zimg" alt=""><p id="zcap"></p></dialog>
<p class="note">解説は、各料理のレシピに合わせて独自にまとめたものです。入手先は時期や地域によって変わります。</p>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script>
{
${GLJS}
const z=document.getElementById('zoom'),zi=document.getElementById('zimg'),zc=document.getElementById('zcap');
document.addEventListener('click',e=>{const im=e.target.closest('.gimg');if(im){const card=im.closest('.gcard');zi.src=im.src;zi.alt=im.alt;const cr=card.querySelector('.gcr');zc.innerHTML='<b>'+card.querySelector('h2').textContent+'</b>'+(cr?'<small>'+cr.innerHTML+'</small>':'');z.showModal();return}if(e.target===z||e.target.closest('.zx'))z.close()});
}
</script>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'glossary.html'),html);
}
R("$('dPic').innerHTML=svg(d)+crH(d);","$('dPic').innerHTML=svg(d);$('dCr').innerHTML=crAll(d);");
R("$('tdPic').innerHTML=svg(td);$('tdCr').innerHTML=crH(td);","$('tdPic').innerHTML=svg(td);$('tdCr').innerHTML=crAll(td);");
R('<div><div id="tdPic"></div><p class="cr" id="tdCr"></p></div>','<div id="tdPic"></div>');
R('<button class="ghost" id="tdOpen" type="button" style="border-color:rgba(0,0,0,.25)">作り方を見る</button>\n      </div>','<button class="ghost" id="tdOpen" type="button" style="border-color:rgba(0,0,0,.25)">作り方を見る</button>\n      </div>\n      <div class="pcr" id="tdCr"></div>');
R('<div class="row"><button class="ghost" id="dPrev"','<div class="pcr" id="dCr"></div>\n      <div class="row"><button class="ghost" id="dPrev"');
R("const setH=","const crLine=(t,x,m)=>{const u=licU(x.lic);return'<li><b>'+esc(t)+'</b>:'+esc(x.art||'作者不明')+' / '+(u?'<a href=\"'+u+'\">'+esc(x.lic)+'</a>':esc(x.lic))+' / <a href=\"https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(x.f)+'\">Wikimedia Commons</a>('+m+')</li>'};\nconst crAll=d=>{const c=CR.find(x=>x.id===d.id),L=[];if(c)L.push(crLine('料理の写真',c,'正方形に切り抜き'));if(HI[d.id])L.push(crLine(HI[d.id].cap,HI[d.id],'切り抜き'));[1,2,3,4].forEach(k=>{const x=IN[d.id+'-'+k];if(x)L.push(crLine(x.cap,x,'切り抜き'))});return L.length?'<b class=\"pcrh\">写真のクレジット</b><ul>'+L.join('')+'</ul>':''};\nconst setH=");
R('.steps{','.pcr{font-size:11px;line-height:1.6;color:var(--mute);opacity:.7;margin-top:18px;border-top:1px solid var(--line);padding-top:10px}.pcr ul{margin:2px 0 0;padding:0;list-style:none}.pcr li{margin-bottom:2px}.pcr li b{font-weight:400}.pcr a{color:inherit;text-decoration-color:color-mix(in srgb,currentColor 40%,transparent)}.pcrh{font-size:11px}.today .pcr{color:inherit;opacity:.6;border-color:rgba(0,0,0,.15)}\n.steps{');
R('.steps{','.hero h1{white-space:nowrap;max-width:none;font-size:clamp(14px,4.4vw,52px)}.hero h1 .sub{margin-right:.5em}\n.steps{');
{
const SL=[...Object.entries(HI).map(([k,v])=>['img/hist/'+k+'.jpg',v])].map(([src,v])=>[src,v.cap,v.art||'作者不明',v.lic]);
R('<header class="band hero" id="top">\n  <div class="wrap">','<header class="band hero" id="top">\n  <div class="slides" aria-hidden="true"><div class="sl on"></div><div class="sl"></div></div>\n  <div class="wrap">');

R('.hero{background:var(--red);color:#fff;padding-bottom:0}','.hero{background:var(--red);color:#fff;padding-bottom:0;position:relative;isolation:isolate}.hero>.wrap,.hero>.table{position:relative;z-index:1}.slides{position:absolute;inset:0;z-index:0;overflow:hidden}.sl{position:absolute;inset:0;background-size:cover;background-position:center;opacity:0;transition:opacity 1.8s ease;transform:scale(1.04)}.sl.on{opacity:1;animation:kb 22s ease-out forwards}@keyframes kb{from{transform:scale(1.08)}to{transform:scale(1)}}.slides::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(25,10,6,.82) 0%,rgba(25,10,6,.6) 45%,rgba(25,10,6,.28) 100%),linear-gradient(0deg,rgba(150,35,20,.55) 0%,rgba(150,35,20,0) 40%)}.hero h1,.hero .lead{text-shadow:0 2px 12px rgba(0,0,0,.45)}.slcr{font-size:11px;opacity:.75;margin:14px 0 0;min-height:1.6em;max-width:60em}.slcr a{color:inherit}@media(prefers-reduced-motion:reduce){.sl{transition:none}.sl.on{animation:none}}');
R("renderTabs();render();renderToday();","renderTabs();render();renderToday();\n{const SL="+JSON.stringify(SL).replace(/</g,'\\u003c')+";for(let i=SL.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[SL[i],SL[j]]=[SL[j],SL[i]]}\nconst ls=document.querySelectorAll('.sl'),cr=document.getElementById('slcr'),cp=document.getElementById('slcap');let k=0,cur=0;\nconst show=n=>{const [src,cap,art,lic]=SL[n%SL.length];const im=new Image();im.onload=()=>{const nx=ls[1-cur];nx.style.backgroundImage='url(\"'+src+'\")';nx.classList.remove('on');void nx.offsetWidth;nx.classList.add('on');ls[cur].classList.remove('on');cur=1-cur;const u=licU(lic);cr.innerHTML='背景写真「'+esc(cap)+'」:'+esc(art)+' / '+(u?'<a href=\"'+u+'\">'+esc(lic)+'</a>':esc(lic))+'(Wikimedia Commons)';cp.textContent='背景写真:'+cap};im.src=src};\nif(SL.length){show(0);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!document.hidden)show(++k)},20000)}}");
}
R('\n  <div class="table" id="tableSvg" aria-hidden="true"></div>','');
R("const tbl=document.getElementById('tableSvg');","");
s=s.replace("tbl.innerHTML=pick.map(id=>`<img src=\"img/${id}.jpg\" alt=\"\">`).join('');","");
R('.after-hero{padding-top:calc(6% + 32px)}','.after-hero{padding-top:clamp(28px,4vw,56px)}');
R('.after-hero{padding-top:calc(10% + 24px)}','.after-hero{padding-top:28px}');
R('.hero{background:var(--red);color:#fff;padding-bottom:0;','.hero{background:var(--red);color:#fff;padding-bottom:clamp(20px,2.5vw,36px);');
s=s.replace(/<p class="lead">[^<]*<\/p>/,'<p class="lead"><strong class="upd">毎日3皿ずつ追加更新中!</strong></p>');
s=s.replace('\n</footer>','\n  <div class="wrap"><p class="slcr" id="slcr"></p></div>\n</footer>');
R('.steps{','.upd{display:inline-flex;align-items:center;gap:8px;background:var(--sun);color:#1c1410;padding:4px 14px 4px 6px;line-height:1.3;border-radius:999px;margin-bottom:8px;text-shadow:none;font-size:clamp(17px,2vw,22px);font-weight:900;letter-spacing:.04em;box-shadow:0 0 0 2px rgba(255,255,255,.3),0 4px 12px rgba(0,0,0,.22)}.upd::before{content:"NEW";background:#c8321f;color:#fff;font-size:.62em;font-weight:900;padding:2px 8px;border-radius:999px;letter-spacing:.08em;animation:updp 1.6s ease-in-out infinite}@keyframes updp{50%{transform:scale(1.12)}}@media(prefers-reduced-motion:reduce){.upd::before{animation:none}}footer .slcr{margin:16px 0 0;opacity:.7}\n.steps{');
R('    </form>\n  </div>','    </form>\n    <p class="slcap" id="slcap"></p>\n  </div>');
R('.steps{','.slcap{font-size:clamp(14px,1.4vw,16px);font-weight:700;opacity:.92;margin:14px 0 0;min-height:1.6em;text-shadow:0 1px 4px rgba(0,0,0,.6)}\n.steps{');
{
const SUBS={asia:['東アジア','東南アジア','南アジア'],mideast:['中東'],centralasia:['中央アジア諸国','コーカサス'],europe:['北ヨーロッパ','西ヨーロッパ','南ヨーロッパ','東ヨーロッパ'],africa:['北アフリカ','西アフリカ','中部アフリカ','東アフリカ','南部アフリカ'],namerica:['北アメリカ'],camerica:['メキシコ','中米','カリブ海'],samerica:['南アメリカ'],oceania:['オーストラリア・NZ','太平洋の島々']};
const SUB=Object.fromEntries(D.map(d=>[d.id,d.sb]));
s=s.replace(/const REG=\{[^\n]*?\};/,()=>'const REG='+JSON.stringify(REG)+';');
for(const d of D){if(!SUB[d.id])throw new Error('nosub '+d.id);if(!SUBS[d.r].includes(SUB[d.id]))throw new Error('badsub '+d.id)}
R('    <div class="tabs" id="tabs" role="group" aria-label="地域で絞り込む"></div>\n    <div class="grid" id="grid">','    <div class="lay"><aside class="side"><div class="tabs" id="tabs" role="group" aria-label="地域と国で絞り込む"></div></aside><div class="lmain"><div class="achips" id="achips"></div><div class="grid" id="grid">');
s=s.replace(/(<div class="grid" id="grid">[\s\S]*?<\/div>)(\s*<p class="note">)/,(m,a,b)=>a+'</div></div>'+b);
R("function renderTabs(){\n  const items=[['all','すべて',D.length],...Object.entries(REG).map(([k,v])=>[k,v[0],D.filter(d=>d.r===k).length])];\n  tabs.innerHTML=items.map(([k,l,n])=>`<button class=\"tab\" type=\"button\" data-r=\"${k}\" aria-pressed=\"${k===region}\">${l}<small>${n}</small></button>`).join('');\n}",fs.readFileSync(path.join(__dirname,"nav.inc.js"),"utf8").replace("__SUBS__",JSON.stringify(SUBS)).replace("__SUB__",JSON.stringify(SUB)));
R("return D.filter(d=>(region==='all'||d.r===region)&&","return D.filter(d=>inSel(d)&&");
R("tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;region=b.dataset.r;renderTabs();render()});","tabs.addEventListener('click',e=>{const b=e.target.closest('.nv');if(!b)return;const {t,v,s}=b.dataset;if(t==='r'||t==='s'){const key=t==='r'?v:'s:'+v;if(isOn(t,v)&&OPN.has(key))OPN.delete(key);else OPN.add(key)}SEL=t==='all'?{t}:{t,v,s};renderTabs();render()});\ndocument.getElementById('achips').addEventListener('click',e=>{if(e.target.closest('[data-a=all]')){SEL={t:'all'};renderTabs();render()}});");
R('.steps{',fs.readFileSync(path.join(__dirname,'nav.inc.css'),'utf8')+'.steps{');
}

const TALES=[];for(const d of D){if(!d.bg.startsWith('## '))continue;d.bg.split(/\n\n/).forEach((t,k)=>{if(k===0)return;const m=t.match(/^## (.+)\n([\s\S]*)$/);if(!m)return;const ss=m[2].match(/[^。！？]+[。！？]/g)||[m[2]];let p='';for(const x of ss){p+=x;if(p.length>=90)break}const im=INL[d.id+'-'+(k+1)]&&HAS('inl',d.id+'-'+(k+1)+'.jpg');TALES.push({id:d.id,n:d.n,c:d.c,t:m[1],p,a:'t'+(k+1),im:im?'img/inl/'+d.id+'-'+(k+1)+'.jpg':'img/'+d.id+'.jpg',u:'dishes/'+d.id+'.html'})})}
const taleDay=Math.floor((Date.now()+9*3600e3)/864e5);
const taleHTML=(T,i)=>{const L=T.length,a=T[i%L],o=[1,2,3].map(j=>T[(i+j*37)%L]);return`<a class="tl-main" href="${a.u}#${a.a}"><div class="tl-img"><img src="${a.im}" alt="${esc(a.t)}" width="640" height="400" loading="lazy"></div><div class="tl-body"><span class="tl-lab">今日の小話</span><span class="tl-dish">${esc(a.n)}(${esc(a.c)})</span><h3>${esc(a.t)}</h3><p>${esc(a.p)}</p><em>続きを読む →</em></div></a><div class="tl-more"><b>ほかの小話も読む</b>${o.map(x=>`<a href="${x.u}#${x.a}"><img src="${x.im}" alt="" width="88" height="88" loading="lazy"><span class="tm-t"><span>${esc(x.n)}</span>${esc(x.t)}</span></a>`).join('')}</div>`};
R('<section class="band after-hero" id="list">',fs.readFileSync(path.join(__dirname,'home.inc.html'),'utf8').replace('<!--TALE-->',()=>taleHTML(TALES,taleDay)).replace('<!--LATEST-->',()=>{const b=require('./latest.inc.js');return `<section class="band hm" id="latest"><div class="wrap"><div class="hh"><h2>最新の特集</h2><a class="more" href="features.html">特集一覧へ →</a></div><a class="ftb" href="${b.h}"><div class="tx" style="background-image:linear-gradient(90deg,rgba(18,12,8,.82),rgba(18,12,8,.6)),url(${b.bgimg});background-color:${b.col}"><span class="kick">${b.kick}</span><h3>${b.t}</h3><p>${b.p}</p><span class="go">${b.go} →</span></div><div class="pics">${b.picsrc.map(u=>`<img src="${u}" alt="" width="300" height="300" loading="lazy">`).join('')}</div></a></div></section>`})+'<section class="band" id="list">');
R('    <p class="slcap" id="slcap"></p>','    <div class="kw" id="kw"><span>人気の食材</span>'+['ココナッツミルク','ライム','ヨーグルト','ひよこ豆','羊肉','クミン','パクチー','チーズ'].map(w=>`<button type="button">${w}</button>`).join('')+'</div>\n    <p class="slcap" id="slcap"></p>');
R('<div class="links"><a href="#list">料理一覧</a><a href="glossary.html">食材・スパイス辞典</a><a href="#today">今日の一皿</a></div>','<div class="links"><a href="#area">地域</a><a href="#genre">ジャンル</a><a href="#pick">ランキング</a><a href="#list">料理一覧</a><a href="glossary.html">食材・スパイス辞典</a></div>');
R('.steps{',fs.readFileSync(path.join(__dirname,'home.inc.css'),'utf8')+'.steps{');
R('renderTabs();render();renderToday();',fs.readFileSync(path.join(__dirname,'home.inc.js'),'utf8').replace('__TALES__',()=>JSON.stringify(TALES).replace(/</g,'\\u003c')).replace('__WM__',()=>fs.readFileSync(path.join(__dirname,'worldmap.json'),'utf8')).replace('__EN__',()=>fs.readFileSync(path.join(__dirname,'endonyms.json'),'utf8')).replace('__JM__',()=>fs.readFileSync(path.join(__dirname,'japanmap.json'),'utf8')).replace('__PF__',()=>fs.readFileSync(path.join(__dirname,'pref.json'),'utf8'))+'\nrenderTabs();render();renderToday();');
R("$('tdOpen').onclick=()=>open(td.id);","$('tdOpen').onclick=()=>{location.href='dishes/'+td.id+'.html'};");
{const a="grid.innerHTML=L.length?L.map(",b="別の言葉で探してみてください。</div>`;";
if(!s.includes(a)||!s.includes(b))throw new Error('list render not found');
s=s.replace("function render(){","const PAGE=24;let SHOWN=PAGE;\nconst moreEl=(()=>{const m=document.createElement('div');m.className='pager';m.innerHTML='<button type=\"button\" id=\"moreBtn\"></button><p id=\"moreInfo\"></p>';grid.after(m);return m})();\nconst moreIO=null;\nfunction loadMore(){SHOWN+=PAGE;render(true)}\nmoreEl.querySelector('#moreBtn').addEventListener('click',loadMore);\nfunction render(keep){if(keep!==true)SHOWN=PAGE;")
.replace(a,"grid.innerHTML=L.length?L.slice(0,SHOWN).map(")
.replace(b,b+"\n  {const n=L.length,v=Math.min(SHOWN,n);moreEl.hidden=v>=n;moreEl.querySelector('#moreBtn').textContent=`さらに表示(残り${n-v}皿)`;moreEl.querySelector('#moreInfo').textContent=`${n}皿中 ${v}皿を表示中`;if(moreIO){moreIO.disconnect();if(v<n)moreIO.observe(moreEl)}}");
s=s.replace('</style>','.pager{text-align:center;margin:26px 0 8px}.pager[hidden]{display:none}#moreBtn{min-height:48px;padding:10px 28px;border-radius:999px;border:2px solid var(--red);background:transparent;color:var(--red);font:inherit;font-weight:700;cursor:pointer}#moreBtn:hover{background:var(--red);color:#fff}#moreInfo{color:var(--mute);font-size:13px;margin:8px 0 0}\n</style>');}
if(!s.includes('<h1><span class="sub">'))throw new Error('h1 not found');
s=s.replace('    <h1><span class="sub">',()=>'    <section class="fx" id="fx" aria-roledescription="カルーセル" aria-label="おすすめ"><div class="ftr"></div><button type="button" class="fnav fprev" aria-label="前へ">‹</button><button type="button" class="fnav fnext" aria-label="次へ">›</button><div class="fdots"></div></section>\n    <h1><span class="sub">');
if(s.split('renderTabs();render();renderToday();').length!==2)throw new Error('feature anchor');
s=s.replace('renderTabs();render();renderToday();',()=>fs.readFileSync(path.join(__dirname,'feature.inc.js'),'utf8')+'\n'+fs.readFileSync(path.join(__dirname,'side.inc.js'),'utf8')+'\nrenderTabs();render();renderToday();');
s=s.replace('<a href="#area">地域</a>','<a href="features.html">特集</a><a href="#area">地域</a>');
s=s.replace('</head>',()=>'<style>'+fs.readFileSync(path.join(__dirname,'bright.inc.css'),'utf8')+'</style>\n</head>');
require('./sidepages.inc.js')({D,REG,fs,path,OUT});
const XM_IDS=require('./xmas.inc.js')({D,FLG,SITE,BASE,abs,esc,jsonld,flagH,fs,path,OUT});
const NY_IDS=require('./newyear.inc.js')({D,FLG,SITE,BASE,abs,esc,jsonld,flagH,fs,path,OUT});
const SL_IDS=require('./slavery.inc.js')({D,FLG,SITE,BASE,abs,esc,jsonld,flagH,fs,path,OUT});
const ART=require('./articles.inc.js')({D,SITE,BASE,abs,esc,jsonld,fs,path,OUT});
require('./ranking.inc.js')({D,REG,SITE,BASE,abs,esc,fs,path,OUT,DU,FLG});
require('./pages.inc.js')({D,SITE,BASE,abs,fs,path,OUT});
require('./features.inc.js')({D,SITE,BASE,abs,esc,jsonld,fs,path,OUT,XM_IDS,NY_IDS,SL_IDS,GLN:GL.length,ART});
s=s.replace(/href="#list">料理一覧</g,'href="list.html">料理一覧<');
{
// 料理一覧だけのページ(list.html)
let L=s.replace('<body>','<body class="listpage">');
L=L.replace(/<title>[^<]*<\/title>/,()=>`<title>料理一覧|地域・国から探す世界の料理 - ${SITE}</title>`);
L=L.replace(/<meta name="description" content="[^"]*">/,()=>`<meta name="description" content="アジア、中東、ヨーロッパ、アフリカ、アメリカ大陸、オセアニアの料理を、地域と国から絞り込んで探せる一覧です。">`);
L=L.replace(/<link rel="canonical" href="[^"]*">/,()=>`<link rel="canonical" href="${abs('list.html')}">`);
L=L.replace(/<meta property="og:url" content="[^"]*">/,()=>`<meta property="og:url" content="${abs('list.html')}">`);
L=L.replace(/href="#list"/g,'href="list.html"').replace(/href="#(area|genre|pick|rank|new|read|top)"/g,'href="index.html#$1"');
fs.writeFileSync(path.join(OUT,'list.html'),L);
}
fs.writeFileSync(path.join(OUT,'index.html'),s);

if(BASE){
  const urls=['','list.html','features.html','ranking.html','quick.html','about.html','contact.html','privacy.html','disclaimer.html','christmas.html','slavery.html','newyear.html','glossary.html','credits.html',...ART.map(a=>a.file),...D.map(d=>`dishes/${d.id}.html`)];
  fs.writeFileSync(path.join(OUT,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map(u=>{const dd=D.find(x=>u==='dishes/'+x.id+'.html');const lm=dd?([dd.ad,dd.up].filter(Boolean).sort().pop()||new Date().toISOString().slice(0,10)):new Date().toISOString().slice(0,10);return`<url><loc>${abs(u)}</loc><lastmod>${lm}</lastmod>${dd?`<image:image><image:loc>${BASE}/${dd.id}.jpg</image:loc></image:image>`:''}</url>`}).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT,'robots.txt'),`User-agent: *\nAllow: /\nDisallow: /count.php\nDisallow: /rank.php\nDisallow: /contact.php\nSitemap: ${abs('sitemap.xml')}\n`);
}
console.log('done',OUT,BASE||'(no base)');
