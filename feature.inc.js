{
const fx=document.getElementById('fx');
if(fx){
const by=Object.fromEntries(D.map(d=>[d.id,d]));
const newest=[...D].sort((x,y)=>(y.no||0)-(x.no||0))[0];
const hot=[...D].sort((a,b)=>b.s-a.s||D.indexOf(a)-D.indexOf(b));
const quick=D.filter(d=>d.tm==='約30分');
const pick=(L,ex)=>L.find(d=>!ex.includes(d.id))||L[0];
const used=[newest.id];
const h1=pick(hot,used);used.push(h1.id);
const q1=pick(quick,used);used.push(q1.id);
const day=Math.floor(Date.now()/864e5);
const pool=D.filter(d=>!used.includes(d.id));
const today=pool[day%pool.length];used.push(today.id);
const nC=new Set(D.flatMap(d=>(FLG[d.id]||[]).map(x=>x[1]))).size;
const now=new Date(),mo=now.getMonth()+1,dd=now.getDate();
const XM=(mo===11&&dd>=15)||(mo===12&&dd<=25);
const NY=(mo===12)||(mo<=2);
const S=[
 {k:'pop',tag:'いま読まれている料理',d:pick(D,used),t:null,href:null,btn:'レシピを見る'},
 {k:'art',tag:'おじさんの台所から',d:newest,t:'簡単！新しい！本格ビリヤニ！',x:'疲れている日でも、本格ビリヤニが食べたい。炊飯器を使って、手軽に本格的なビリヤニを作りました。',href:'a-2026-12-13-134731.html',img:'img/art-biryani.jpg',bgimg:'img/art-biryani-bg.jpg',btn:'記事を読む'},
 {k:'sl2',tag:'歴史の特集',d:h1,t:'世界の奴隷ごはん２',x:'料理の腕で自由を買った人たち。髪に米を隠して海を渡った女性、駅でフライドチキンを売った女性たち、マカロニで自由を勝ち取った料理人。料理の腕ひとつで未来を切りひらいた4つの物語。',href:'a-2026-12-26-slavery2.html',img:'img/art-sl2-top.jpg',bgimg:'img/art-sl2-topbg.jpg',btn:'記事を読む'},
 {k:'quick',tag:'平日の夜に',d:q1,t:'30分で作れる世界の料理',x:`「${q1.n}」など、帰ってからでも作れる手早い料理を集めました。`,href:'#rank',btn:'一覧を見る'},
 {k:'map',tag:'地図から探す',d:by.plov||D[0],t:`${nC}の国と地域、${D.length}皿`,x:'世界地図の国をクリックすると、その国の料理が出てきます。',href:'#area',btn:'地図を開く'}
];
if(NY&&by.jiaozi)S.unshift({k:'ny',tag:'年末年始の特集',bg:'jiaozi',d:by.osechi||by.jiaozi,t:'世界の正月料理',x:'おせち、韓国のトックク、中国の水餃子、オランダの揚げ菓子オリボーレン、ギリシャの硬貨入りケーキまで。新年に食べる15皿を集めました。',href:'newyear.html',btn:'特集を見る'});
if(XM&&by.stollen)S.unshift({k:'xmas',tag:'12月の特集',bg:'stollen',d:by.stollen,t:'世界のクリスマス料理',x:'シュトーレンやパネットーネ、フィリピンのレチョン、ウクライナのクティアまで。クリスマスの食卓に並ぶ22皿を集めました。',href:'christmas.html',btn:'特集を見る'});
{const pi=S.findIndex(s=>s.k==='pop');if(pi>0)S.unshift(S.splice(pi,1)[0]);}
const pickIds=a=>a.map(id=>by[id]).filter(Boolean);
const ALT={ny:pickIds(['osechi','jiaozi','tteokguk','banhchung','oliebollen','vasilopita','olivier','sabzipolo']),xmas:pickIds(['stollen','panettone','buchedenoel','lechon','kutia','pavlova','tamales']),hot:hot.slice(0,5),quick:quick.slice(0,5),map:pickIds(['plov','pho','tagine','margherita','tacos','asado','kokoda','falafel'])};
for(const s of S)if(ALT[s.k]&&ALT[s.k].length>1)s.alt=ALT[s.k];
const pics=(s,i)=>{if(s.img)return `<img class="on" style="object-position:center 0%" src="${s.img}" alt="${s.t}の写真" width="600" height="600"${i?' loading="lazy"':''}>`;const L=s.alt||[s.d];return L.map((d,k)=>`<img class="${k?'':'on'}" src="img/${d.id}.jpg" alt="${d.n}の写真" width="600" height="600"${i||k?' loading="lazy"':''}>`).join('')+(s.alt?`<span class="fcap">${s.alt[0].n}<small>${s.alt[0].c}</small></span>`:'')};
const slide=(s,i)=>{const d=s.d,href=s.href||`dishes/${d.id}.html`;return `<a class="fs fs-${s.k}" href="${href}" data-i="${i}" aria-roledescription="スライド" aria-label="${i+1} / ${S.length}"><div class="ft" style="background-image:linear-gradient(90deg,rgba(18,12,8,.78),rgba(18,12,8,.55)),url(${s.bgimg||`img/hist/${(s.bg||d.id)}.jpg`})"><span class="ftag">${s.tag}</span><h2>${s.t||d.n}</h2><p class="fc">${s.t?'':`${fl(d)}${d.c}`}</p><p class="fd">${s.x||d.d}</p><span class="fb">${s.btn} →</span></div><div class="fp">${pics(s,i)}</div></a>`};
const track=fx.querySelector('.ftr'),dots=fx.querySelector('.fdots');
const draw=()=>{track.innerHTML=S.map(slide).join('');dots.innerHTML=S.map((s,i)=>`<button type="button" aria-label="${i+1}枚目へ" data-i="${i}"></button>`).join('')};
draw();
// 人気ランキング1位が取れたら1枚目に反映
const pk=document.getElementById('pk');
const PI=S.findIndex(s=>s.k==='pop');
const syncPop=()=>{const a=pk&&pk.querySelector('a[data-id]');if(a&&by[a.dataset.id]&&S[PI].d.id!==a.dataset.id){S[PI].d=by[a.dataset.id];const el=track.children[PI];if(el)el.outerHTML=slide(S[PI],PI);}};
if(pk){syncPop();new MutationObserver(syncPop).observe(pk,{childList:true})}
let cur=0;
const go=(i,smooth=true)=>{cur=(i+S.length)%S.length;const el=track.children[cur];if(!el)return;track.scrollTo({left:el.offsetLeft-(track.clientWidth-el.clientWidth)/2,behavior:smooth&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'auto'});mark()};
const mark=()=>[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',i===cur?'true':'false'));
let st;track.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const c=track.scrollLeft+track.clientWidth/2;let best=0,bd=1e9;[...track.children].forEach((el,i)=>{const m=Math.abs(el.offsetLeft+el.clientWidth/2-c);if(m<bd){bd=m;best=i}});cur=best;mark()},80)},{passive:true});
fx.querySelector('.fprev').onclick=()=>{go(cur-1);hold()};
fx.querySelector('.fnext').onclick=()=>{go(cur+1);hold()};
dots.onclick=e=>{const b=e.target.closest('button');if(b){go(+b.dataset.i);hold()}};
let timer,paused=false;
const tick=()=>{clearInterval(timer);timer=setInterval(()=>{if(!paused&&!document.hidden)go(cur+1)},5500)};
const hold=()=>{tick()};
fx.addEventListener('mouseenter',()=>paused=true);fx.addEventListener('mouseleave',()=>paused=false);
fx.addEventListener('focusin',()=>paused=true);fx.addEventListener('focusout',()=>paused=false);
track.addEventListener('touchstart',()=>{paused=true},{passive:true});track.addEventListener('touchend',()=>{setTimeout(()=>paused=false,4000)},{passive:true});
addEventListener('resize',()=>go(cur,false));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(document.hidden)return;[...track.children].forEach((el,i)=>{const s=S[i];if(!s||!s.alt)return;const im=el.querySelectorAll('.fp img');const n=im.length;let c=[...im].findIndex(x=>x.classList.contains('on'));im[c].classList.remove('on');c=(c+1)%n;im[c].classList.add('on');const cap=el.querySelector('.fcap');if(cap)cap.innerHTML=s.alt[c].n+'<small>'+s.alt[c].c+'</small>'})},4000);
requestAnimationFrame(()=>go(Math.min(1,S.length-1),false));
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)tick();
}
}
