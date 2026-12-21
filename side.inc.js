setTimeout(()=>{
// 広い画面で左右の余白に出すメニュー(左)と新着・特集(右)
if(document.getElementById('sidel'))return;
const by=Object.fromEntries(D.map(d=>[d.id,d]));
const mo=new Date().getMonth()+1,dd=new Date().getDate();
const XM=(mo===11&&dd>=15)||(mo===12&&dd<=25),NY=(mo===12)||(mo<=2);
const L=document.createElement('nav');L.id='sidel';L.className='side-col';L.setAttribute('aria-label','サイドメニュー');
L.innerHTML=`<p class="sh2">特集</p><ul><li><a href="features.html">特集一覧</a></li>${XM?'<li><a href="christmas.html">世界のクリスマス料理</a></li>':''}${NY?'<li><a href="newyear.html">世界の正月料理</a></li>':''}<li><a href="slavery.html">世界の奴隷ごはん</a></li><li><a href="glossary.html">食材・スパイス辞典</a></li></ul>
<p class="sh2">探す</p><ul><li><a href="#area">地図から探す</a></li><li><a href="#genre">ジャンルから探す</a></li><li><a href="#pick">人気ランキング</a></li><li><a href="#rank">激辛・30分の料理</a></li><li><a href="#new">新着の料理</a></li><li><a href="list.html">料理一覧</a></li></ul>
<p class="sh2">地域・国から探す</p><div id="sideTabs"></div>`;
const newest=[...D].sort((x,y)=>(y.no||0)-(x.no||0)).slice(0,5);
const R=document.createElement('aside');R.id='sider';R.className='side-col';R.setAttribute('aria-label','新着と特集');
const ban=(h,id,t)=>`<a class="sban" href="${h}"><img src="img/${id}.jpg" alt="" width="200" height="200" loading="lazy"><span>${t}</span></a>`;
R.innerHTML=`${XM?ban('christmas.html','stollen','世界のクリスマス料理'):''}${NY?ban('newyear.html','osechi','世界の正月料理'):''}
<p class="sh2">新着の料理</p><ul class="snew">${newest.map(d=>`<li><a href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" width="56" height="56" loading="lazy"><span><b>${d.n}</b><small>${d.c}</small></span></a></li>`).join('')}</ul>
<p class="sh2">今日の一皿</p><ul class="snew">${(()=>{const d=D[Math.floor(Date.now()/864e5)%D.length];return `<li><a href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" width="56" height="56" loading="lazy"><span><b>${d.n}</b><small>${d.c}</small></span></a></li>`})()}</ul>`;
const RL=document.createElement('div');RL.className='side-rail';RL.id='raill';const RR=document.createElement('div');RR.className='side-rail';RR.id='railr';RL.append(L);RR.append(R);document.body.append(RL,RR);
if(document.body.classList.contains('listpage'))L.querySelectorAll('a[href^="#"]').forEach(x=>x.setAttribute('href','index.html'+x.getAttribute('href')));
const aside=document.querySelector('#list .lay > aside.side'),lay=aside&&aside.parentNode,slot=document.getElementById('sideTabs');
const mq=matchMedia('(min-width:1680px)');
const moveTabs=()=>{if(!aside)return;if(mq.matches){if(aside.parentNode!==slot){slot.append(aside);lay.classList.add('nolside')}}else if(aside.parentNode!==lay){lay.prepend(aside);lay.classList.remove('nolside')}};
mq.addEventListener('change',moveTabs);moveTabs();
const isList=document.body.classList.contains('listpage');
{const q=new URLSearchParams(location.search);let st=null;try{st=JSON.parse(q.get('st')||'null')}catch(e){}
 const rq=q.get('r');if(!st&&rq)st={sel:{t:'r',v:rq},opn:[rq]};
 if(st&&st.sel&&isList){SEL=st.sel;OPN=new Set(st.opn||[]);renderTabs();render()}}
// トップページでは、左メニューで地域・国を選ぶと料理一覧ページへ移る
if(!isList)L.addEventListener('click',e=>{const b=e.target.closest('#sideTabs .nv');if(!b)return;e.preventDefault();e.stopPropagation();
 const {t,v,s}=b.dataset;const o=new Set(OPN);if(t==='r'||t==='s'){const key=t==='r'?v:'s:'+v;if(isOn(t,v)&&o.has(key))o.delete(key);else o.add(key)}
 const sel=t==='all'?{t}:{t,v,s};location.href='list.html'+(t==='all'?'':'?st='+encodeURIComponent(JSON.stringify({sel,opn:[...o]})))},true);
const tb=document.getElementById('tabs');
if(tb)tb.addEventListener('click',e=>{if(!mq.matches||!e.target.closest('.nv'))return;const l=document.getElementById('list');if(l.getBoundingClientRect().top>innerHeight*.5||l.getBoundingClientRect().bottom<0)setTimeout(()=>l.scrollIntoView({behavior:'smooth'}),50)});
const fx=document.getElementById('fx');
const place=()=>{
 const hb=document.querySelector('header.hero');const y0=(fx&&fx.offsetParent?fx.getBoundingClientRect().bottom:(hb?hb.getBoundingClientRect().bottom:0))+scrollY+16;
 const ft=document.querySelector('footer');const y1=(ft?ft.getBoundingClientRect().top+scrollY:document.documentElement.scrollHeight)-16;
 for(const [rail,col] of [[RL,L],[RR,R]]){rail.style.top=y0+'px';rail.style.height=Math.max(0,y1-y0)+'px';
  // 画面より高いときは、下端が見えるところで止まる(内側ではスクロールしない)
  col.style.top=Math.min(16,innerHeight-col.offsetHeight-16)+'px'}
};
addEventListener('resize',place);
if(window.ResizeObserver){const ro=new ResizeObserver(()=>place());ro.observe(document.body);ro.observe(L);ro.observe(R)}
place();
},0);
