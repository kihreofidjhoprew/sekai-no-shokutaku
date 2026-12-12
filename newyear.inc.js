// 世界の正月料理の特集ページ(newyear.html)を作る。gen.js から読み込む。
module.exports=({D,FLG,SITE,BASE,abs,esc,jsonld,flagH,fs,path,OUT})=>{
const SEC=[
 ['jan1','1月1日の年越しと元日','大みそかの夜に家族で囲む料理や、元日に切り分ける運だめしのケーキ。年が変わる瞬間を、それぞれの国のごちそうで迎えます。',
  ['osechi','oliebollen','vasilopita','olivier','banitsa','sarmale','tourtiere']],
 ['lunar','旧正月(春節・ソルラル・テト・ツァガーン・サル)','東アジアや東南アジアでは、月の暦で迎える旧正月がいちばん大きな祝日です。1月下旬から2月にかけて、家族が集まり、何十個、何百個と包む料理があります。',
  ['jiaozi','tteokguk','gosari','banhchung','buuz']],
 ['spring','春に迎える新年','イランや中央アジアのノウルーズ、ベンガル暦の正月のように、春の訪れを新しい年の始まりとして祝う地域もあります。',
  ['sabzipolo','qutab','shorsheilish']]
];
const by=Object.fromEntries(D.map(d=>[d.id,d]));
for(const s of SEC)for(const id of s[3])if(!by[id])throw new Error('newyear: no dish '+id);
const ids=SEC.flatMap(s=>s[3]);
const line=d=>{const ss=d.bg.replace(/\n/g,'').split('。').filter(s=>s.length>=16);const t=ss.find(x=>/正月|新年|年越し|大みそか|大晦日|元日|ノウルーズ|ノヴルーズ|テト|春節/.test(x))||ss[0];return t+'。'};
const card=d=>`<a class="xc" href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="${esc(d.n)}の写真" width="600" height="600" loading="lazy"><div class="xt"><span class="xco">${flagH(d.id)}${esc(d.c)}</span><h3>${esc(d.n)}</h3><p class="xd">${esc(d.d)}</p><p class="xl">${esc(line(d))}</p><span class="xb">作り方を見る →</span></div></a>`;
const ttl=`世界の正月料理${ids.length}選|年越し・旧正月・春の新年のごちそう - ${SITE}`;
const dsc=`日本のおせち、韓国のトックク、中国の水餃子、ベトナムのバインチュン、オランダのオリボーレン、ギリシャのヴァシロピタ、イランのサブズィ・ポロまで。世界の新年に食べる${ids.length}皿を、作り方と由来つきで紹介します。`;
const ld={'@context':'https://schema.org','@type':'ItemList',name:'世界の正月料理',itemListElement:ids.map((id,i)=>({'@type':'ListItem',position:i+1,name:by[id].n,url:abs('dishes/'+id+'.html')}))};
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ttl}</title><meta name="description" content="${dsc}">
${BASE?`<link rel="canonical" href="${abs('newyear.html')}">`:''}
<meta property="og:type" content="article"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${ttl}"><meta property="og:description" content="${dsc}">${BASE?`<meta property="og:image" content="${abs('img/jiaozi.jpg')}">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
${jsonld(ld)}
<style>
.xhero{background:linear-gradient(90deg,rgba(18,12,8,.82) 0%,rgba(18,12,8,.62) 55%,rgba(18,12,8,.45) 100%),url(img/hist/jiaozi.jpg) center/cover #2b3a55;color:#f4eee4;margin:0 calc(50% - 50vw);padding:clamp(32px,5vw,64px) max(5vw,16px)}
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
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a><a href="christmas.html">クリスマス特集</a><a href="newyear.html">正月料理</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › <a href="features.html">特集</a> › 世界の正月料理</p>
<section class="xhero"><div class="in"><div><span class="kick">年末年始の特集</span><h1>世界の正月料理</h1>
<p>年が変わる日は、世界でひとつではありません。1月1日の真夜中に花火を上げる国、月の暦で春節を祝う国、春分の日に新しい年を迎える国。それぞれの台所で、新しい一年の幸せを願う料理が作られます。</p>
<p>このサイトで紹介している料理の中から、新年の食卓に並ぶ${ids.length}皿を集めました。</p></div>
<div class="pics">${['osechi','jiaozi','oliebollen','vasilopita'].map(id=>`<img src="img/${id}.jpg" alt="${esc(by[id].n)}" width="300" height="300">`).join('')}</div></div></section>
<nav class="xnav" aria-label="特集の目次">${SEC.map(s=>`<a href="#${s[0]}">${s[1]}(${s[3].length})</a>`).join('')}</nav>
${SEC.map(s=>`<section class="xsec" id="${s[0]}"><h2>${s[1]}</h2><p>${s[2]}</p><div class="xg">${s[3].map(id=>card(by[id])).join('')}</div></section>`).join('\n')}
<div class="xend"><b>ほかの国の料理も見る</b><p style="margin:6px 0 0">${D.length}皿の料理は、<a href="index.html#area">世界地図</a>や<a href="list.html">料理一覧</a>から探せます。</p></div>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="christmas.html">クリスマス特集</a> | <a href="newyear.html">世界の正月料理</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'newyear.html'),html);
return ids;
};
