setTimeout(()=>{
// 広い画面で左右の余白に出すメニュー(左)と新着・特集(右)
if(document.getElementById('sidel'))return;
const by=Object.fromEntries(D.map(d=>[d.id,d]));
const mo=new Date().getMonth()+1,dd=new Date().getDate();
const XM=(mo===11&&dd>=15)||(mo===12&&dd<=25),NY=(mo===12)||(mo<=2);
const L=document.createElement('nav');L.id='sidel';L.className='side-col';L.setAttribute('aria-label','サイドメニュー');
L.innerHTML=`<p class="sh2">特集</p><ul>${XM?'<li><a href="christmas.html">世界のクリスマス料理</a></li>':''}${NY?'<li><a href="newyear.html">世界の正月料理</a></li>':''}<li><a href="glossary.html">食材・スパイス辞典</a></li></ul>
<p class="sh2">探す</p><ul><li><a href="#area">地図から探す</a></li><li><a href="#genre">ジャンルから探す</a></li><li><a href="#pick">人気ランキング</a></li><li><a href="#rank">激辛・30分の料理</a></li><li><a href="#new">新着の料理</a></li><li><a href="#list">料理一覧</a></li></ul>
<p class="sh2">地域・国から探す</p><div id="sideTabs"></div>`;
const newest=[...D].sort((x,y)=>(y.no||0)-(x.no||0)).slice(0,5);
const R=document.createElement('aside');R.id='sider';R.className='side-col';R.setAttribute('aria-label','新着と特集');
const ban=(h,id,t)=>`<a class="sban" href="${h}"><img src="img/${id}.jpg" alt="" width="200" height="200" loading="lazy"><span>${t}</span></a>`;
R.innerHTML=`${XM?ban('christmas.html','stollen','世界のクリスマス料理'):''}${NY?ban('newyear.html','osechi','世界の正月料理'):''}
<p class="sh2">新着の料理</p><ul class="snew">${newest.map(d=>`<li><a href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" width="56" height="56" loading="lazy"><span><b>${d.n}</b><small>${d.c}</small></span></a></li>`).join('')}</ul>
<p class="sh2">今日の一皿</p><ul class="snew">${(()=>{const d=D[Math.floor(Date.now()/864e5)%D.length];return `<li><a href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" width="56" height="56" loading="lazy"><span><b>${d.n}</b><small>${d.c}</small></span></a></li>`})()}</ul>`;
document.body.append(L,R);
const aside=document.querySelector('#list .lay > aside.side'),lay=aside&&aside.parentNode,slot=document.getElementById('sideTabs');
const mq=matchMedia('(min-width:1680px)');
const moveTabs=()=>{if(!aside)return;if(mq.matches){if(aside.parentNode!==slot){slot.append(aside);lay.classList.add('nolside')}}else if(aside.parentNode!==lay){lay.prepend(aside);lay.classList.remove('nolside')}};
mq.addEventListener('change',moveTabs);moveTabs();
const tb=document.getElementById('tabs');
if(tb)tb.addEventListener('click',e=>{if(!mq.matches||!e.target.closest('.nv'))return;const l=document.getElementById('list');if(l.getBoundingClientRect().top>innerHeight*.5||l.getBoundingClientRect().bottom<0)setTimeout(()=>l.scrollIntoView({behavior:'smooth'}),50)});
const fx=document.getElementById('fx');
const place=()=>{const top=fx?Math.max(16,fx.getBoundingClientRect().bottom+16):16;L.style.top=R.style.top=top+'px';L.style.maxHeight=R.style.maxHeight=(innerHeight-top-16)+'px'};
let tk=false;addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{place();tk=false})}},{passive:true});
addEventListener('resize',place);place();
},0);
