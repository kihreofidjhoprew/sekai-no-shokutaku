// 自分で書く特集記事(articles/*.md)を記事ページ a-<名前>.html にする。gen.js から読み込む。
// 記事は Pages CMS (app.pagescms.org) で書く。設定は .pages.yml(tools/pagescms.py が作る)。
module.exports=({D,SITE,BASE,abs,esc,jsonld,fs,path,OUT})=>{
const DIR=path.join(__dirname,'articles'),IMG=path.join(DIR,'img');
if(!fs.existsSync(DIR))return[];
const by=Object.fromEntries(D.map(d=>[d.id,d]));

// --- 前置き(YAML)の簡単な読み取り ---
const unq=v=>{v=v.trim();if(/^".*"$/.test(v))return v.slice(1,-1).replace(/\\"/g,'"').replace(/\\n/g,'\n');if(/^'.*'$/.test(v))return v.slice(1,-1).replace(/''/g,"'");
  if(v==='true')return true;if(v==='false')return false;if(v==='null'||v==='~'||v==='')return '';return v};
function front(src){
  const m=src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!m)return[{},src];
  const L=m[1].split(/\r?\n/),o={};
  for(let i=0;i<L.length;i++){const k=L[i].match(/^([A-Za-z0-9_-]+):\s?(.*)$/);if(!k)continue;let [,key,v]=k;
    if(/^[|>][-+]?\s*$/.test(v)){const fold=v[0]==='>';const b=[];while(i+1<L.length&&(/^\s+/.test(L[i+1])||L[i+1]==='')){b.push(L[++i].replace(/^ {2}/,''))}
      o[key]=(fold?b.join(' '):b.join('\n')).replace(/\s+$/,'');continue}
    if(v.trim()===''&&i+1<L.length&&/^\s*-\s/.test(L[i+1])){const a=[];while(i+1<L.length&&/^\s*-\s/.test(L[i+1]))a.push(unq(L[++i].replace(/^\s*-\s/,'')));o[key]=a;continue}
    if(/^\[.*\]$/.test(v.trim())){o[key]=v.trim().slice(1,-1).split(',').map(unq).filter(x=>x!=='');continue}
    o[key]=unq(v)}
  return[o,m[2]]}

// --- 画像の置き場所: /articles/img/x.jpg → art-x.jpg ---
const used=new Set();
const imgp=s=>{if(!s)return'';const mm=String(s).match(/(?:^|\/)articles\/img\/(.+)$/);if(!mm)return s;const f=decodeURIComponent(mm[1]);used.add(f);return 'art-'+f.replace(/\//g,'-')};

// --- Markdown の簡単な変換 ---
const inl=s=>s
  .replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g,(_,a,u)=>`<img src="${imgp(u)}" alt="${a}" loading="lazy">`)
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(_,t,u)=>`<a href="${u}"${/^https?:/.test(u)?' target="_blank" rel="noopener"':''}>${t}</a>`)
  .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_]+)__/g,'<strong>$1</strong>')
  .replace(/(^|[^*])\*([^*\s][^*]*)\*/g,'$1<em>$2</em>')
  .replace(/~~([^~]+)~~/g,'<s>$1</s>').replace(/`([^`]+)`/g,'<code>$1</code>')
  .replace(/(<img[^>]*src=")([^"]+)/g,(_,a,u)=>a+imgp(u))
  .replace(/ {2,}\n|\\\n/g,'<br>').replace(/\n/g,'<br>');
function md(src){
  const L=src.replace(/\r/g,'').split('\n'),out=[];let i=0;
  while(i<L.length){const l=L[i];
    if(!l.trim()){i++;continue}
    let h=l.match(/^(#{1,4})\s+(.*)$/);if(h){const n=Math.min(4,h[1].length+1);out.push(`<h${n}>${inl(h[2])}</h${n}>`);i++;continue}
    if(/^(\*\s*\*\s*\*|-{3,}|_{3,})\s*$/.test(l)){out.push('<hr>');i++;continue}
    if(/^>\s?/.test(l)){const b=[];while(i<L.length&&/^>\s?/.test(L[i]))b.push(L[i++].replace(/^>\s?/,''));out.push(`<blockquote>${md(b.join('\n'))}</blockquote>`);continue}
    if(/^\s*([-*+]|\d+\.)\s+/.test(l)){const ol=/^\s*\d+\./.test(l),it=[];while(i<L.length&&/^\s*([-*+]|\d+\.)\s+/.test(L[i]))it.push(L[i++].replace(/^\s*([-*+]|\d+\.)\s+/,''));
      out.push(`<${ol?'ol':'ul'}>${it.map(x=>`<li>${inl(x)}</li>`).join('')}</${ol?'ol':'ul'}>`);continue}
    if(/^\s*<(p|div|figure|table|ul|ol|h\d|blockquote|iframe|img)\b/i.test(l)){const b=[];while(i<L.length&&L[i].trim())b.push(L[i++]);out.push(b.join('\n').replace(/(<img[^>]*src=")([^"]+)/g,(_,a,u)=>a+imgp(u)));continue}
    const b=[];while(i<L.length&&L[i].trim()&&!/^(#{1,4}\s|>|\s*([-*+]|\d+\.)\s)/.test(L[i]))b.push(L[i++]);
    const t=b.join('\n');
    if(/^!\[[^\]]*\]\([^)]+\)$/.test(t.trim())){const mm=t.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)/);if(/\.(jpe?g|png|gif|webp|heic|heif|avif|bmp|tiff?)$/i.test(mm[1].trim()))mm[1]='';out.push(`<figure><img src="${imgp(mm[2])}" alt="${mm[1]}" loading="lazy">${mm[1]?`<figcaption>${mm[1]}</figcaption>`:''}</figure>`)}
    else out.push(`<p>${inl(t)}</p>`)}
  return out.join('\n')}

// --- 記事を読む ---
const A=[];
for(const f of fs.readdirSync(DIR).filter(f=>/\.md$/i.test(f)).sort()){
  const [fm,body]=front(fs.readFileSync(path.join(DIR,f),'utf8'));
  if(fm.draft===true||!fm.title)continue;
  const stem=f.replace(/\.md$/i,'').toLowerCase().replace(/[^a-z0-9-]+/g,'-').replace(/^-+|-+$/g,'')||'article';
  const dm=String(fm.date||f).match(/(\d{4})-(\d{2})-(\d{2})/);
  A.push({id:stem,file:'a-'+stem+'.html',title:String(fm.title),desc:String(fm.description||''),date:dm?`${dm[1]}-${dm[2]}-${dm[3]}`:'',
    cover:fm.cover||'',dishes:(Array.isArray(fm.dishes)?fm.dishes:fm.dishes?[fm.dishes]:[]).filter(x=>by[x]),body})}
A.sort((a,b)=>b.date.localeCompare(a.date)||b.id.localeCompare(a.id));

const fmtd=s=>{const m=s.match(/(\d{4})-(\d{2})-(\d{2})/);return m?`${+m[1]}年${+m[2]}月${+m[3]}日`:''};
for(const a of A){
  a.coverSrc=a.cover?imgp(a.cover):(a.dishes[0]?`img/hist/${a.dishes[0]}.jpg`:'');
  const bodyH=md(a.body);
  const ttl=`${a.title} - ${SITE}`,dsc=(a.desc||a.body.replace(/[#>*_`!\[\]()\-]/g,'').replace(/\s+/g,' ').slice(0,110));
  const ld={'@context':'https://schema.org','@type':'Article',headline:a.title,datePublished:a.date||undefined,description:dsc,
    image:a.coverSrc&&BASE?abs(a.coverSrc):undefined,author:{'@type':'Person',name:'異国飯おじさん'},publisher:{'@type':'Organization',name:SITE}};
  const dishes=a.dishes.map(id=>by[id]).map(d=>`<a class="arc" href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" width="96" height="96" loading="lazy"><span><b>${esc(d.n)}</b><small>${esc(d.c)}</small><em>${esc(d.d||'')}</em></span></a>`).join('');
  const html=`<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(ttl)}</title><meta name="description" content="${esc(dsc)}">
${BASE?`<link rel="canonical" href="${abs(a.file)}">`:''}
<meta property="og:type" content="article"><meta property="og:site_name" content="${SITE}"><meta property="og:title" content="${esc(a.title)}"><meta property="og:description" content="${esc(dsc)}">${a.coverSrc&&BASE?`<meta property="og:image" content="${abs(a.coverSrc)}"><meta name="twitter:card" content="summary_large_image">`:''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Zen+Kaku+Gothic+New:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="dishes/dish.css?v=${SV}">
${jsonld(ld)}
<style>
.arh{position:relative;margin:6px 0 26px;border-radius:6px;overflow:hidden;background:#3a2b20;min-height:240px;display:flex;align-items:flex-end}
.arh>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.arh::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(18,12,8,0) 25%,rgba(18,12,8,.78))}
.arh .in{position:relative;z-index:1;padding:clamp(18px,3vw,34px);color:#f4eee4;text-shadow:0 1px 4px rgba(0,0,0,.5)}
.arh h1{color:#fff;font-size:clamp(24px,3.4vw,38px);margin:0 0 8px;line-height:1.35}
.arh p{margin:0;font-size:15px;line-height:1.8}
.arh time{display:block;font-size:12.5px;opacity:.85;margin-bottom:6px}
.arh.noimg{min-height:0;background:var(--card);border:1px solid var(--line)}.arh.noimg::after{display:none}.arh.noimg .in{color:var(--ink);text-shadow:none}.arh.noimg h1{color:var(--ink)}
.arb{max-width:760px;margin:0 auto;font-size:16.5px;line-height:2}
.arb h2{font-size:clamp(20px,2.4vw,26px);margin:34px 0 10px;padding-bottom:6px;border-bottom:1px solid var(--line)}
.arb h3{font-size:19px;margin:26px 0 8px}.arb h4{font-size:17px;margin:20px 0 6px}
.arb p{margin:0 0 1.2em}.arb img{max-width:100%;height:auto;border-radius:6px;display:block;margin:8px auto}
.arb figure{margin:18px 0}.arb figcaption{text-align:center;color:var(--mute);font-size:13px;margin-top:4px}
.arb blockquote{margin:16px 0;padding:8px 16px;border-left:4px solid var(--line);color:var(--mute)}
.arb a{color:var(--red)}
.ard{max-width:760px;margin:36px auto 0}.ard h2{font-size:20px;margin:0 0 12px}
.arc{display:flex;gap:12px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:6px;padding:10px;margin-bottom:10px;text-decoration:none;color:inherit}
.arc img{width:84px;height:84px;object-fit:cover;border-radius:4px;flex:none}
.arc span{display:flex;flex-direction:column;min-width:0}.arc b{font-size:16px}.arc small{color:var(--mute);font-size:12.5px}
.arc em{font-style:normal;font-size:13px;color:var(--mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px}
.arc:hover b{color:var(--red)}
.arl{max-width:1100px;margin:0 auto}.lay{display:grid;grid-template-columns:minmax(0,1fr);gap:28px}.auth{background:#fff;border:1px solid var(--line,#eee);border-radius:16px;padding:20px;text-align:center;align-self:start}.auth img{width:120px;height:120px;border-radius:50%;display:block;margin:0 auto 10px;border:1px solid var(--line,#eee)}.auth .al{font-size:12px;color:var(--mute,#777);margin:0}.auth .an{font-size:18px;font-weight:700;margin:2px 0 10px}.auth .ab{font-size:13.5px;line-height:1.8;text-align:left;margin:0}@media(min-width:1000px){.arl{max-width:1100px;margin:0 auto}.lay{grid-template-columns:minmax(0,1fr) 250px;gap:36px}.auth{position:sticky;top:20px;margin-top:12px}}
.arn{max-width:760px;margin:30px auto 0;text-align:center}.arb .shout{margin:26px 0;padding:22px 24px;background:linear-gradient(135deg,#1c120b,#3a1a0e);border-left:6px solid #e0392b;border-radius:6px;box-shadow:0 6px 18px rgba(0,0,0,.18)}.arb .shout p{margin:0;font-family:"Dela Gothic One",sans-serif;font-weight:400;font-size:clamp(19px,2.3vw,25px);line-height:1.7;letter-spacing:.03em;color:#ffd75e;text-shadow:2px 2px 0 #b3261e,0 0 14px rgba(255,120,40,.45);transform:skewX(-5deg)}.arb .shout.big{text-align:center;border-left:0;border:3px solid #ffd75e}.arb .shout.big p{font-size:clamp(24px,3.4vw,36px);line-height:1.45}.arn a{color:var(--red);font-weight:700}
</style>
</head><body>
<header><div class="wrap"><a class="logo" href="index.html">${SITE}</a><nav><a href="list.html">料理一覧</a><a href="features.html">特集</a><a href="glossary.html">食材・スパイス辞典</a></nav></div></header>
<main class="wrap">
<p class="crumb" style="font-size:13px;margin:14px 0"><a href="index.html">${SITE}</a> › <a href="features.html">特集</a> › ${esc(a.title)}</p>
<div class="arh${a.coverSrc?'':' noimg'}">${a.coverSrc?`<img src="${a.coverSrc}" alt="">`:''}<div class="in">${a.date?`<time datetime="${a.date}">${fmtd(a.date)}</time>`:''}<h1>${esc(a.title)}</h1>${a.desc?`<p>${esc(a.desc)}</p>`:''}</div></div>
<div class="lay arl"><div><article class="arb">${bodyH}</article>
${dishes?`<section class="ard"><h2>この特集で紹介した料理</h2>${dishes}</section>`:''}</div><aside class="auth" aria-label="この記事を書いた人"><img src="/author.jpg" alt="異国飯おじさんの似顔絵" width="120" height="120" loading="lazy"><p class="al">この記事を書いた人</p><p class="an">異国飯おじさん</p><p class="ab">輸入食料品店めぐりと、見たことのない料理を食べるのが楽しみなおじさん。国内で手に入る材料で、本場の味にどこまで近づけられるか、今日も台所で世界の料理を作り続ける。最近は南アジア料理に熱中気味。</p></aside></div>
<p class="arn"><a href="features.html">← 特集一覧へ</a></p>
</main>
<footer><div class="wrap"><a href="index.html">${SITE}</a> | <a href="features.html">特集</a> | <a href="credits.html">画像の著作権表示</a></div></footer>
<script src="dishes/side.js?v=${SV}" defer></script>
</body></html>`;
  fs.writeFileSync(path.join(OUT,a.file),html)}

// 使われている画像を out/ 直下へ art-<名前> でコピー(サイズ調整は tools/artimg.py)
for(const f of used){const p=path.join(IMG,f);if(fs.existsSync(p))fs.copyFileSync(p,path.join(OUT,'art-'+f.replace(/\//g,'-')));else console.warn('記事の画像がありません:',f)}
return A};
