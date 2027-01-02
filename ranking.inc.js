// 人気閲覧ランキング TOP50 のページ(ranking.html)を作る。gen.js から読み込む。
// 全料理のカードを書き出しておき、ページを開いたときに rank.php の閲覧数で並べ替えて上位50皿を表示する。
module.exports=({D,REG,SITE,BASE,abs,esc,fs,path,OUT,DU,FLG})=>{
const fl=d=>(FLG[d.id]||[]).map(([c,n])=>`<img class="flag" src="${DU('flags/'+c+'.png')}" alt="${n}の国旗" height="16">`).join('');
const card=d=>`<a class="tkc" href="dishes/${d.id}.html" data-id="${d.id}" hidden><div class="tkp"><img src="img/${d.id}.jpg" alt="${esc(d.n)}の写真" width="400" height="400" loading="lazy"><span class="tkn"></span><span class="tkg">${REG[d.r][0]}</span></div><h2>${esc(d.n)}</h2><div class="tkm"><span>${fl(d)}${esc(d.c)}</span><span class="pv"></span></div><p>${esc(d.k||d.d)}</p></a>`;
const ttl=`人気ランキング 日本・世界TOP50|よく読まれている料理 - ${SITE}`;
const dsc=`${SITE}でいま読まれている料理のランキングを、日本の郷土料理と世界の料理に分けて上位50皿ずつ紹介します。閲覧数の多い順に、本格レシピと歴史の小話を紹介します。`;
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ttl}</title><meta name="description" content="${dsc}">
${BASE?`<link rel="canonical" href="${abs('ranking.html')}">`:''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${ttl}"><meta property="og:description" content="${dsc}">${BASE?`<meta property="og:image" content="${abs('img/cachupa.jpg')}">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
<style>
.rkh h1{font-size:clamp(28px,4vw,40px);margin:8px 0 6px}.rkh p{color:var(--mute);margin:0 0 24px}
.rgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px 18px;margin-bottom:40px}
.tkc{display:block;text-decoration:none;color:inherit}.tkc[hidden]{display:none}
.tkc .tkp{position:relative;border-radius:10px;overflow:hidden;aspect-ratio:4/3;background:var(--peach)}
.tkc .tkp img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}
.tkc:hover .tkp img{transform:scale(1.04)}
.tkc .tkn{position:absolute;left:10px;top:10px;min-width:30px;height:30px;padding:0 6px;border-radius:4px;background:#5b4a3c;color:#fff;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center}
.tkc.r1 .tkn{background:#c9a227}.tkc.r2 .tkn{background:#9aa3ad}.tkc.r3 .tkn{background:#b0703c}
.tkc .tkg{position:absolute;left:10px;bottom:10px;background:rgba(30,22,16,.7);color:#fff;font-size:12px;padding:2px 10px;border-radius:20px}
.tkc h2{font-size:17px;margin:10px 0 4px;line-height:1.4}.tkc:hover h2{color:var(--red)}
.tkc .tkm{display:flex;justify-content:space-between;gap:6px;font-size:13px;color:var(--mute)}.tkc .tkm .flag{vertical-align:-2px;margin-right:4px}
.tkc p{font-size:13.5px;line-height:1.75;color:var(--mute);margin:6px 0 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.rnote{font-size:13px;color:var(--mute);margin:-10px 0 30px}
.rks{scroll-margin-top:12px;font-family:"Dela Gothic One",sans-serif;font-size:clamp(20px,5.6vw,30px);margin:10px 0 18px;white-space:nowrap}
.rkj{display:flex;gap:18px;margin:-6px 0 26px}.rkj a{font-weight:700;color:var(--red)}
.tkc .tkm span:last-child{white-space:nowrap;flex:none}
@media(max-width:1100px){.rgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:640px){.rgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.tkc h2{font-size:15px}.tkc p{display:none}}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › 人気ランキング</p>
<div class="rkh"><h1>人気ランキング</h1><p>いま読まれている料理を、日本と世界に分けて50位まで紹介します。気になったらそのままレシピへ。</p></div>
<nav class="rkj"><a href="#jp">日本 TOP50</a><a href="#world">世界 TOP50</a></nav>
<h2 class="rks" id="jp">人気ランキング 日本 TOP50</h2>
<div class="rgrid" id="rgrid-jp">${D.filter(d=>/^日本/.test(d.c)).map(card).join('')}</div>
<h2 class="rks" id="world">人気ランキング 世界 TOP50</h2>
<div class="rgrid" id="rgrid-w">${D.filter(d=>!/^日本/.test(d.c)).map(card).join('')}</div>
<p class="rnote">順位は、このサイトで料理ページが読まれた回数(PV)をもとにしています。</p>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="features.html">特集</a> | <a href="list.html">料理一覧</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script>
(()=>{const G=['rgrid-jp','rgrid-w'].map(id=>{const g=document.getElementById(id);const by={};g.querySelectorAll('.tkc').forEach(a=>by[a.dataset.id]=a);return[g,by]});
const show=rk=>G.forEach(([g,by])=>{const seen=new Set();const L=[];for(const r of rk){const a=by[r.id];if(a&&!seen.has(r.id)){seen.add(r.id);L.push([a,r.n])}if(L.length>=50)break}
for(const id in by){if(L.length>=50)break;if(!seen.has(id)){seen.add(id);L.push([by[id],0])}}
L.forEach(([a,n],i)=>{a.querySelector('.tkn').textContent=i+1;if(i<3)a.classList.add('r'+(i+1));a.querySelector('.pv').textContent=n?n.toLocaleString('ja-JP')+' PV':'';a.hidden=false;g.appendChild(a)})});
const go=()=>{const h=location.hash&&document.getElementById(location.hash.slice(1));if(h)h.scrollIntoView()};
fetch('/rank.php?n=400',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(j=>{show(Array.isArray(j)?j:[]);go()}).catch(()=>{show([]);go()});})();
</script>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'ranking.html'),html);
const mins=d=>{if(/時間/.test(d.tm)||/[(（]/.test(d.tm))return 99;const m=d.tm.match(/(\d+)分/);return m?+m[1]:99};
const QD=D.filter(d=>mins(d)<=30).sort((a,b)=>mins(a)-mins(b)||(b.no||0)-(a.no||0));
const qcard=d=>`<a class="tkc" href="dishes/${d.id}.html" data-id="${d.id}"><div class="tkp"><img src="img/${d.id}.jpg" alt="${esc(d.n)}の写真" width="400" height="400" loading="lazy"><span class="tkg">${REG[d.r][0]}</span></div><h2>${esc(d.n)}</h2><div class="tkm"><span>${fl(d)}${esc(d.c)}</span><span>${esc(d.tm)}</span></div><p>${esc(d.k||d.d)}</p></a>`;
const qttl=`30分で作れる世界の料理|手早い本格レシピ - ${SITE}`;
const qdsc=`調理時間30分以内で作れる世界の料理を集めました。トムヤムクンやナシゴレンなど、平日の夜でも作れる本格レシピと歴史の小話を紹介します。`;
const qhtml=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${qttl}</title><meta name="description" content="${qdsc}">
${BASE?`<link rel="canonical" href="${abs('quick.html')}">`:''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${qttl}"><meta property="og:description" content="${qdsc}">${BASE?`<meta property="og:image" content="${abs('img/cachupa.jpg')}">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
<style>
.rkh h1{font-size:clamp(28px,4vw,40px);margin:8px 0 6px}.rkh p{color:var(--mute);margin:0 0 24px}
.rgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:22px 18px;margin-bottom:40px}
.tkc{display:block;text-decoration:none;color:inherit}.tkc[hidden]{display:none}
.tkc .tkp{position:relative;border-radius:10px;overflow:hidden;aspect-ratio:4/3;background:var(--peach)}
.tkc .tkp img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .3s}
.tkc:hover .tkp img{transform:scale(1.04)}
.tkc .tkn{position:absolute;left:10px;top:10px;min-width:30px;height:30px;padding:0 6px;border-radius:4px;background:#5b4a3c;color:#fff;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center}
.tkc.r1 .tkn{background:#c9a227}.tkc.r2 .tkn{background:#9aa3ad}.tkc.r3 .tkn{background:#b0703c}
.tkc .tkg{position:absolute;left:10px;bottom:10px;background:rgba(30,22,16,.7);color:#fff;font-size:12px;padding:2px 10px;border-radius:20px}
.tkc h2{font-size:17px;margin:10px 0 4px;line-height:1.4}.tkc:hover h2{color:var(--red)}
.tkc .tkm{display:flex;justify-content:space-between;gap:6px;font-size:13px;color:var(--mute)}.tkc .tkm .flag{vertical-align:-2px;margin-right:4px}
.tkc p{font-size:13.5px;line-height:1.75;color:var(--mute);margin:6px 0 0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.rnote{font-size:13px;color:var(--mute);margin:-10px 0 30px}
.tkc .tkm span:last-child{white-space:nowrap;flex:none}
@media(max-width:1100px){.rgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:640px){.rgrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}.tkc h2{font-size:15px}.tkc p{display:none}}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › 30分で作れる料理</p>
<div class="rkh"><h1>30分で作れる世界の料理</h1><p>平日の夜でも作れる、調理時間30分以内の料理${QD.length}皿。気になったらそのままレシピへ。</p></div>
<div class="rgrid" id="rgrid">${QD.map(qcard).join('')}</div>
<p class="rnote">調理時間は目安です。材料を水に浸す時間などは含みません。</p>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="features.html">特集</a> | <a href="list.html">料理一覧</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'quick.html'),qhtml);

};
