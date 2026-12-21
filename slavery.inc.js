// 世界の奴隷ごはんの特集ページ(slavery.html)を作る。gen.js から読み込む。
module.exports=({D,FLG,SITE,BASE,abs,esc,jsonld,flagH,fs,path,OUT})=>{
const SEC=[
 ['kitchen','作ったのは、奴隷にされた人々','主人の食卓のために料理を作りながら、自分たちは捨てられた部位や残りものを工夫して食べるしかなかった人々がいました。いまでは国を代表する料理になったものもあります。誕生の物語には、確かな記録がないものも含まれます。',
  ['soupjoumou','anticuchos','feijoada','bobotie']],
 ['seeds','船で海を渡った、アフリカの食材と知恵','アフリカから連れてこられた人々は、オクラやアキー、プランテン、米づくりの知識、つぶしてこねる食べ方を、大西洋の向こうへ持ち込みました。それがアメリカ大陸やカリブ海の料理の土台になっています。',
  ['hoppinjohn','gumbo','jambalaya','ackee','mofongo','mangu','moqueca','calulu','cachupa']],
 ['freedom','自由をかちとった人々の味','山に逃れて自分たちの共同体をつくった人々、立ち上がって独立をかちとった人々。その暮らしの中から生まれ、受け継がれてきた料理です。',
  ['jerk','griot']]
];
const by=Object.fromEntries(D.map(d=>[d.id,d]));
for(const s of SEC)for(const id of s[3])if(!by[id])throw new Error('slavery: no dish '+id);
const ids=SEC.flatMap(s=>s[3]);
const OVR={feijoada:'奴隷にされた人々が、主人の食べない豚の耳や足を豆と煮込んだのが始まり、という話が有名ですが、確かな証拠はなく、いまは別の説が有力とされています。'};
const line=d=>{if(OVR[d.id])return OVR[d.id];const ss=d.bg.replace(/^## .+$/gm,'').replace(/\n/g,'').split('。').filter(s=>s.length>=16);const t=[/奴隷/,/連れて来られ|連れてこられ/,/マルーン|逃げ|独立/].map(r=>ss.find(x=>r.test(x))).find(Boolean)||ss[0];return t+'。'};
const card=d=>`<a class="xc" href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="${esc(d.n)}の写真" width="600" height="600" loading="lazy"><div class="xt"><span class="xco">${flagH(d.id)}${esc(d.c)}</span><h3>${esc(d.n)}</h3><p class="xd">${esc(d.d)}</p><p class="xl">${esc(line(d))}</p><span class="xb">作り方を見る →</span></div></a>`;
const ttl=`世界の奴隷ごはん${ids.length}選|奴隷にされた人々が生み、守った料理 - ${SITE}`;
const dsc=`ハイチのスープ・ジュムー、ペルーのアンティクーチョ、アメリカ南部のガンボ、ジャマイカのジャークチキンまで。奴隷貿易と奴隷制の歴史の中で、奴隷にされた人々が生み、守ってきた${ids.length}皿を、作り方と由来つきで紹介します。`;
const ld={'@context':'https://schema.org','@type':'ItemList',name:'世界の奴隷ごはん',itemListElement:ids.map((id,i)=>({'@type':'ListItem',position:i+1,name:by[id].n,url:abs('dishes/'+id+'.html')}))};
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ttl}</title><meta name="description" content="${dsc}">
${BASE?`<link rel="canonical" href="${abs('slavery.html')}">`:''}
<meta property="og:type" content="article"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${ttl}"><meta property="og:description" content="${dsc}">${BASE?`<meta property="og:image" content="${abs('img/soupjoumou.jpg')}">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
${jsonld(ld)}
<style>
.xhero{background:linear-gradient(90deg,rgba(18,12,8,.82) 0%,rgba(18,12,8,.62) 55%,rgba(18,12,8,.45) 100%),url(img/hist/jerk.jpg) center/cover #3a2a1e;color:#f4eee4;margin:0 calc(50% - 50vw);padding:clamp(32px,5vw,64px) max(5vw,16px)}
.xhero .in{max-width:1080px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:clamp(20px,4vw,48px);align-items:center}
.xhero .kick{display:inline-block;font-size:13px;font-weight:700;border:1px solid rgba(244,238,228,.6);border-radius:3px;padding:2px 10px;margin-bottom:12px}
.xhero .in>div:first-child{container-type:inline-size;min-width:0}.xhero h1{color:#fff;font-size:clamp(22px,8.6cqi,46px);margin:0 0 16px;white-space:nowrap;text-shadow:0 2px 6px rgba(0,0,0,.4)}.xhero p{text-shadow:0 1px 3px rgba(0,0,0,.5)}
.xhero p{margin:0 0 10px;line-height:1.9;max-width:34em}
.xhero .pics{display:grid;grid-template-columns:1fr 1fr;gap:10px}.xhero .pics img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:4px;display:block}
.xnav{display:flex;flex-wrap:wrap;gap:8px;margin:24px 0 8px}.xnav a{padding:6px 14px;border:1px solid var(--line);border-radius:3px;background:var(--card);text-decoration:none;font-weight:700;font-size:14px}
.xsec{margin:36px 0 8px;scroll-margin-top:80px}.xsec>h2{font-size:clamp(24px,3vw,32px);margin:0 0 6px;padding-bottom:10px;border-bottom:1px solid var(--line)}.xsec>p{color:var(--mute);margin:10px 0 18px;max-width:46em}
.xg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px}
.xc{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:6px;overflow:hidden;text-decoration:none;color:inherit}
.xc:hover{border-color:#c9b8a4}.xc:hover h3{color:var(--red)}
.xc img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;display:block}
.xt{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}
.xco{font-size:13px;color:var(--mute)}.xco .flag{height:13px;width:auto;margin-right:5px;vertical-align:-2px;border-radius:2px}
.xt h3{font-size:21px;margin:0;font-family:"Dela Gothic One",sans-serif;font-weight:400}
.xd{margin:0;font-size:14px;line-height:1.75}
.xl{margin:4px 0 0;font-size:13.5px;line-height:1.75;padding:8px 10px;background:#ece6dc;border-left:3px solid #b08a3e;border-radius:2px}
.xb{margin-top:auto;padding-top:8px;font-weight:700;font-size:14px;color:var(--red)}
.xend{margin:40px 0 8px;padding:20px;background:var(--card);border:1px solid var(--line);border-radius:6px}
@media(max-width:700px){.xhero .in{grid-template-columns:1fr}.xhero .pics{grid-template-columns:repeat(4,1fr)}}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › <a href="features.html">特集</a> › 世界の奴隷ごはん</p>
<section class="xhero"><div class="in"><div><span class="kick">歴史の特集</span><h1>世界の奴隷ごはん</h1>
<p>やあ、社会の奴隷くん達！ 今日も働いているかい？ 満員電車に揺られ、上司の顔色をうかがい、昼ごはんはコンビニのおにぎり。わかる、わかるよ。</p>
<p>でも、ちょっとだけ時計の針を戻してみよう。16世紀から19世紀にかけて、1000万人をこえるアフリカの人々が、本物の奴隷として大西洋を渡る船に乗せられた。給料なし、有給なし、辞表も出せない。砂糖やコーヒーの農園で働かされた彼らは、主人が捨てた豚の足や、故郷から持ち込んだ豆や野菜で、自分たちの料理をつくり、守り、子や孫へと伝えていった。</p>
<p>その料理がいま、ハイチやブラジルやアメリカ南部で「国の味」と呼ばれている。というわけで今夜は、残業帰りの胃袋に、歴史のずっしり重い${ids.length}皿をどうぞ。読み終わるころには、明日の満員電車がほんの少しだけ、ありがたく思えるかもしれない。</p></div>
<div class="pics">${['soupjoumou','hoppinjohn','jerk','moqueca'].map(id=>`<img src="img/${id}.jpg" alt="${esc(by[id].n)}" width="300" height="300">`).join('')}</div></div></section>
<nav class="xnav" aria-label="特集の目次">${SEC.map(s=>`<a href="#${s[0]}">${s[1]}(${s[3].length})</a>`).join('')}</nav>
${SEC.map(s=>`<section class="xsec" id="${s[0]}"><h2>${s[1]}</h2><p>${s[2]}</p><div class="xg">${s[3].map(id=>card(by[id])).join('')}</div></section>`).join('\n')}
<div class="xend"><b>ほかの国の料理も見る</b><p style="margin:6px 0 0">${D.length}皿の料理は、<a href="index.html#area">世界地図</a>や<a href="list.html">料理一覧</a>から探せます。</p></div>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="christmas.html">クリスマス特集</a> | <a href="newyear.html">世界の正月料理</a> | <a href="slavery.html">世界の奴隷ごはん</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'slavery.html'),html);
return ids;
};
