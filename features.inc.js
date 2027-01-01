// 特集をまとめたページ(features.html)を作る。gen.js から読み込む。
module.exports=({D,SITE,BASE,abs,esc,jsonld,fs,path,OUT,XM_IDS,NY_IDS,SL_IDS=[],GLN,ART=[]})=>{
const by=Object.fromEntries(D.map(d=>[d.id,d]));
const pic=ids=>ids.filter(id=>by[id]).slice(0,4).map(id=>`<img src="img/${id}.jpg" alt="${esc(by[id].n)}" width="300" height="300" loading="lazy">`).join('');
const BIG=[
 require('./latest.inc.js'),
 {h:'christmas.html',bg:'stollen',kick:'12月の特集',t:'世界のクリスマス料理',n:XM_IDS.length+'皿',
  p:'シュトーレンやパネットーネのような冬のお菓子、ウクライナや北欧のイブの食卓、真夏の南半球やフィリピンのごちそうまで。世界のクリスマスに並ぶ料理を集めました。',
  pics:['stollen','panettone','lechon','kutia'],col:'#2f4a37'},
 {h:'slavery.html',bg:'jerk',kick:'歴史の特集',t:'世界の奴隷ごはん',n:SL_IDS.length+'皿',
  p:'ハイチのスープ・ジュムー、アメリカ南部のガンボ、ジャマイカのジャークチキン。奴隷貿易と奴隷制の歴史の中で、奴隷にされた人々が生み、守ってきた料理を集めました。',
  pics:['soupjoumou','hoppinjohn','jerk','moqueca'],col:'#3a2a1e'},
 {h:'newyear.html',bg:'jiaozi',kick:'年末年始の特集',t:'世界の正月料理',n:NY_IDS.length+'皿',
  p:'日本のおせち、韓国のトックク、中国の水餃子、オランダのオリボーレン、ギリシャの硬貨入りケーキ。1月1日の新年と旧正月、春分の新年に食べる料理を紹介します。',
  pics:['osechi','tteokguk','jiaozi','oliebollen'],col:'#2b3a55'}
];
// 特集記事(articles/)も、特集と同じ大きなカードで並べる。すでに上にあるものは出さない。新しい順で、既存の特集の後ろに続ける
{const have=new Set(BIG.map(b=>b.h));
 const ai=a=>{const out=[];const cov=String(a.cover||'').split('/').pop();for(const m of String(a.body||'').matchAll(/\/?articles\/img\/([^)\s"']+\.(?:jpe?g|webp))/gi)){const f=decodeURIComponent(m[1]);if(f===cov||out.includes(f))continue;out.push(f);if(out.length>=4)break}
   const src=out.map(f=>'art-'+f.replace(/\//g,'-'));for(const id of a.dishes||[]){if(src.length>=4)break;src.push(`img/${id}.jpg`)}return src};
 for(const a of ART){if(have.has(a.file))continue;const pics=ai(a);if(pics.length<4&&a.coverSrc)while(pics.length<4)pics.push(a.coverSrc);
  BIG.push({h:a.file,bgimg:a.coverSrc||'',kick:'特集記事',t:a.title,go:'記事を読む',p:String(a.desc||'').replace(/\s*\n\s*/g,''),picsrc:pics.slice(0,4),col:'#3a2a1e'})}}
const SMALL=[
 ['glossary.html','biryani','食材・スパイス辞典',`${GLN}語`,'レシピに出てくる見慣れない食材やスパイスを、写真つきで解説しています。'],
 ['index.html#pick','pho','人気ランキング','','よく読まれている料理を順位で紹介します。'],
 ['quick.html','tomyum','30分で作れる料理','','平日の夜でも作れる、手早い料理をまとめました。'],
 ['index.html#new','chickenrice','新着の料理','','毎日少しずつ追加している料理を、新しい順に紹介します。'],
 ['list.html','tagine','料理一覧',`${D.length}皿`,'地域や国から、すべての料理を探せます。']
];
const ttl=`特集一覧|世界のクリスマス料理・奴隷ごはん・正月料理ほか - ${SITE}`;
const dsc=`世界のクリスマス料理、世界の奴隷ごはん、世界の正月料理など、季節やテーマごとに世界の料理をまとめた特集の一覧です。`;
const ld={'@context':'https://schema.org','@type':'ItemList',name:'特集',itemListElement:BIG.map((b,i)=>({'@type':'ListItem',position:i+1,name:b.t,url:abs(b.h)}))};
const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ttl}</title><meta name="description" content="${dsc}">
${BASE?`<link rel="canonical" href="${abs('features.html')}">`:''}
<meta property="og:type" content="website"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${ttl}"><meta property="og:description" content="${dsc}">${BASE?`<meta property="og:image" content="${abs('img/stollen.jpg')}">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
${jsonld(ld)}
<style>
.fth h1{font-size:clamp(28px,4vw,40px);margin:8px 0 6px}.fth p{color:var(--mute);margin:0 0 24px}
.ftb{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:0;margin:0 0 22px;border-radius:6px;overflow:hidden;text-decoration:none;color:#f4eee4;border:1px solid var(--line)}
.ftb .tx{padding:clamp(22px,3vw,40px);background-size:cover;background-position:center;display:flex;flex-direction:column;gap:10px;justify-content:center;text-shadow:0 1px 3px rgba(0,0,0,.5)}
.ftb .kick{align-self:flex-start;font-size:12.5px;font-weight:700;border:1px solid rgba(244,238,228,.6);border-radius:3px;padding:2px 10px}
.ftb h2{color:#fff;font-size:clamp(24px,3vw,34px);margin:0}
.ftb p{margin:0;line-height:1.9;font-size:15px}
.ftb .go{align-self:flex-start;margin-top:6px;background:#f4eee4;color:#2b211a;font-weight:700;font-size:14px;padding:8px 16px;border-radius:3px;text-shadow:none}
.ftb .pics{display:grid;grid-template-columns:1fr 1fr}.ftb .pics img{width:100%;height:100%;aspect-ratio:1;object-fit:cover;display:block}
.ftb:hover .go{background:#fff;color:var(--red)}
.fs2{margin:40px 0 0}.fs2>h2{font-size:24px;margin:0 0 14px;padding-bottom:8px;border-bottom:1px solid var(--line)}
.ftg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:16px}
.ftc{display:flex;gap:14px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:12px;text-decoration:none;color:inherit}
.ftc img{width:84px;height:84px;object-fit:cover;border-radius:4px;flex:none}
.ftc b{display:block;font-size:16px;margin-bottom:4px}.ftc small{color:var(--mute);font-weight:700;margin-left:6px;white-space:nowrap}.ftc span{font-size:13.5px;line-height:1.7;color:var(--mute)}
.ftc:hover{border-color:#c9b8a4}.ftc:hover b{color:var(--red)}
.fta{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:16px}
.ftac{display:flex;flex-direction:column;background:var(--card);border:1px solid var(--line);border-radius:6px;overflow:hidden;text-decoration:none;color:inherit}
.ftac img,.ftac i{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:var(--peach)}
.ftac span{display:flex;flex-direction:column;gap:4px;padding:12px 14px 14px}.ftac time{color:var(--mute);font-size:12px}
.ftac b{font-size:17px;line-height:1.45}.ftac small{color:var(--mute);font-size:13.5px;line-height:1.7}
.ftac:hover b{color:var(--red)}
@media(max-width:760px){.ftb{grid-template-columns:1fr}.ftb .pics{grid-template-columns:repeat(4,1fr);order:-1}}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › 特集</p>
<div class="fth"><h1>特集</h1><p>季節の行事やテーマごとに、世界の料理をまとめています。</p></div>
${BIG.map(b=>`<a class="ftb" href="${b.h}"><div class="tx" style="background-image:linear-gradient(90deg,rgba(18,12,8,.82),rgba(18,12,8,.6)),url(${b.bgimg||`img/hist/${b.bg}.jpg`});background-color:${b.col}"><span class="kick">${b.kick}</span><h2>${b.t}</h2><p>${b.p}</p><span class="go">${b.go||b.n+'を見る'} →</span></div><div class="pics">${b.picsrc?b.picsrc.map(u=>`<img src="${u}" alt="" width="300" height="300" loading="lazy">`).join(''):pic(b.pics)}</div></a>`).join('\n')}
<section class="fs2"><h2>テーマから探す</h2><div class="ftg">${SMALL.map(s=>`<a class="ftc" href="${s[0]}"><img src="img/${s[1]}.jpg" alt="" width="84" height="84" loading="lazy"><div><b>${s[2]}${s[3]?`<small>${s[3]}</small>`:''}</b><span>${s[4]}</span></div></a>`).join('')}</div></section>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="features.html">特集</a> | <a href="christmas.html">クリスマス特集</a> | <a href="newyear.html">世界の正月料理</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
fs.writeFileSync(path.join(OUT,'features.html'),html);
// 一番下のメニューの「特集」欄に使う一覧(flatten.py が読む)
fs.writeFileSync(path.join(OUT,'_fnav.json'),JSON.stringify(BIG.map(b=>({h:b.h,t:String(b.t).split(/[ 　]/)[0]}))));
};
