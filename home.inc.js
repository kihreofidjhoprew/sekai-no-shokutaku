{
const GEN=[['noodle','麺','pho'],['rice','ご飯もの','paella'],['stew','スープ・煮込み','borscht'],['dough','包む・粉もの・パン','momo'],['meat','肉料理','jerk'],['fish','魚介','ceviche'],['veg','豆・野菜','falafel'],['sweet','チーズ・甘いもの','pavlova']];
const GM={};for(const g of GEN)GM[g[0]]=D.filter(d=>(d.g||[]).includes(g[0])).map(d=>d.id);
window.GENRE=k=>GEN.find(g=>g[0]===k)[1];window.inGen=(d,k)=>GM[k].includes(d.id);
const RIMG={asia:'tomyum',mideast:'falafel',centralasia:'plov',europe:'margherita',africa:'tagine',namerica:'clamchowder',camerica:'tacos',samerica:'asado',oceania:'kokoda'};
const toList=()=>document.getElementById('list').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
{const T=__TALES__;const i=Math.floor((Date.now()+9*3600e3)/864e5);const L=T.length,a=T[i%L],o=[1,2,3].map(k=>T[(i+k*37)%L]);const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const el=document.getElementById('tl');if(el&&L)el.innerHTML=`<a class="tl-main" href="${a.u}#${a.a}"><div class="tl-img"><img src="${a.im}" alt="${e(a.t)}" width="640" height="400"></div><div class="tl-body"><span class="tl-lab">今日の小話</span><span class="tl-dish">${e(a.n)}(${e(a.c)})</span><h3>${e(a.t)}</h3><p>${e(a.p)}</p><em>続きを読む →</em></div></a><div class="tl-more"><b>ほかの小話も読む</b>${o.map(x=>`<a href="${x.u}#${x.a}"><img src="${x.im}" alt="" width="88" height="88" loading="lazy"><span class="tm-t"><span>${e(x.n)}</span>${e(x.t)}</span></a>`).join('')}</div>`}
const img=(d,w)=>`<img src="img/${d.id}.jpg" alt="${d.n}の写真" loading="lazy" width="${w}" height="${w}">`;
const mini=d=>`<a class="hc" href="dishes/${d.id}.html" data-id="${d.id}"><div class="hp">${img(d,400)}<span class="rg">${REG[d.r][0]}</span></div><h3>${d.n}</h3><div class="meta"><span>${fl(d)}${d.c}</span><span>${d.tm}</span></div></a>`;
let seed=Math.floor(Date.now()/864e5);
const RK0=[...D].sort((a,b)=>(b.ad||'').localeCompare(a.ad||'')||0);
const rp1=(rk,el,ok)=>{const by=Object.fromEntries(D.map(d=>[d.id,d]));const seen=new Set();const L=[];for(const r of rk){const d=by[r.id];if(d&&ok(d)&&!seen.has(d.id)){seen.add(d.id);L.push([d,r.n])}if(L.length>=10)break}for(const d of RK0){if(L.length>=10)break;if(ok(d)&&!seen.has(d.id)){seen.add(d.id);L.push([d,0])}}
el=document.getElementById(el);if(!el)return;el.innerHTML=L.map(([d,n],i)=>`<a class="hc big" href="dishes/${d.id}.html" data-id="${d.id}"><div class="hp">${img(d,600)}<span class="rkn rn${i+1}">${i+1}</span><span class="rg">${REG[d.r][0]}</span></div><h3>${d.n}</h3><div class="meta"><span>${fl(d)}${d.c}</span><span class="chili">${spice(d.s)}</span>${n?`<span class="pvn">${n.toLocaleString('ja-JP')} PV</span>`:''}</div><p>${d.k||d.d}</p></a>`).join('')};
const isJP=d=>/^日本/.test(d.c);
const rp=rk=>{rp1(rk,'pk',isJP);rp1(rk,'pkw',d=>!isJP(d))};
rp([]);fetch('/rank.php?n=50',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(j=>{if(Array.isArray(j)&&j.length)rp(j)}).catch(()=>{});
document.getElementById('gn').innerHTML=GEN.map(([k,l,p])=>`<button type="button" class="gt" data-g="${k}"><img src="img/${p}.jpg" alt="" loading="lazy" width="300" height="300"><span><b>${l}</b><small>${GM[k].length}皿</small></span></button>`).join('');
document.getElementById('ar6').innerHTML=Object.entries(REG).map(([k,v])=>{const ds=D.filter(d=>d.r===k),cs=[...new Set(ds.flatMap(d=>(FLG[d.id]||[]).map(x=>x[1])))];return`<button type="button" class="rc" data-r="${k}"><div class="rp"><img src="img/${RIMG[k]}.jpg" alt="" loading="lazy" width="500" height="500"><b>${v[0]}</b></div><div class="rt"><span>${cs.length}か国・${ds.length}皿</span><small>${cs.slice(0,5).join('、')}${cs.length>5?' ほか':''}</small></div></button>`}).join('');
const row=(d,i,x)=>`<li><a href="dishes/${d.id}.html" data-id="${d.id}"><span class="no">${i+1}</span><img src="img/${d.id}.jpg" alt="" loading="lazy" width="120" height="120"><span class="rn"><b>${d.n}</b><small>${fl(d)}${d.c}</small></span><span class="rx">${x(d)}</span></a></li>`;
const hot=[...D].sort((a,b)=>b.s-a.s||D.indexOf(a)-D.indexOf(b)).slice(0,5);
{const _rh=document.getElementById('rkHot');if(_rh)_rh.innerHTML=hot.map((d,i)=>row(d,i,d=>`<span class="chili">${spice(d.s)}${tox(d)}</span>`)).join('')};
const q=D.filter(d=>d.tm==='約30分').slice(0,5);
document.getElementById('rkQuick').innerHTML=q.map((d,i)=>row(d,i,d=>d.tm).replace(/<span class="no">\d+<\/span>/,'')).join('');
document.getElementById('nw').innerHTML=[...D].sort((x,y)=>(y.no||0)-(x.no||0)).slice(0,6).map(d=>`<a class="nc" href="dishes/${d.id}.html" data-id="${d.id}">${img(d,240)}<span><span class="rg2">${REG[d.r][0]}・${d.c}</span><b>${d.n}</b><small>${d.k||d.d}</small></span></a>`).join('');
document.querySelector('main').addEventListener('click',e=>{
  const g=e.target.closest('.gt');if(g){SEL={t:'g',v:g.dataset.g};query='';qi.value='';renderTabs();render();toList();return}
  const r=e.target.closest('.rc');if(r){SEL={t:'r',v:r.dataset.r};OPN.add(r.dataset.r);query='';qi.value='';renderTabs();render();toList()}
});
document.getElementById('kw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;qi.value=b.textContent;query=b.textContent;SEL={t:'all'};renderTabs();render();toList()});
}

{
const WM=__WM__;
const RCOL={asia:'#e4572e',mideast:'#e09f1f',centralasia:'#8e6bbf',europe:'#4f7cac',africa:'#9a6b3c',namerica:'#2f8f5b',camerica:'#d4508f',samerica:'#7a9a2a',oceania:'#1fa3b3'};
const CT={};
for(const d of D)for(const [c,n] of (FLG[d.id]||[])){(CT[c]=CT[c]||{n,ds:[],r:d.r}).ds.push(d)}
const NS='http://www.w3.org/2000/svg',mk=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
const svg=mk('svg',{viewBox:`0 0 ${WM.w} ${WM.h}`,role:'img','aria-label':'料理のある国を示した世界地図'});
const land=mk('g',{}),pins=mk('g',{});svg.append(land,pins);
for(const p of WM.paths){const ct=CT[p.a];const e=mk('path',{d:p.d,class:'lc'+(ct?' on':'')});
  if(ct){e.dataset.c=p.a;e.style.fill=RCOL[ct.r];const t=mk('title',{});t.textContent=`${ct.n}(${ct.ds.length}皿)`;e.append(t)}
  land.append(e)}
const order=Object.keys(CT).filter(c=>WM.cent[c]).sort((a,b)=>CT[b].ds.length-CT[a].ds.length);
const PIN={};
for(const c of order){const ct=CT[c],[x,y]=WM.cent[c];
  const g=mk('g',{class:'pin',tabindex:'0',role:'button','aria-label':`${ct.n}の料理 ${ct.ds.length}皿`});g.dataset.c=c;
  const ci=mk('circle',{cx:x,cy:y,fill:RCOL[ct.r]});ci.dataset.b=3.2+1.6*Math.sqrt(ct.ds.length);
  const t=mk('title',{});t.textContent=`${ct.n}(${ct.ds.length}皿)`;g.append(ci,t);pins.append(g);PIN[c]=g}
document.getElementById('wmap').append(svg);
let vb=[0,0,WM.w,WM.h];
const sizePins=()=>{const k=vb[2]/WM.w;for(const c of pins.querySelectorAll('circle'))c.setAttribute('r',(c.dataset.b*Math.max(k,.28)).toFixed(2))};
const MINW=55;
const clampVB=v=>{let[x,y,w,h]=v;w=Math.max(MINW,Math.min(WM.w,w));h=w*WM.h/WM.w;x=Math.max(0,Math.min(x,WM.w-w));y=Math.max(0,Math.min(y,WM.h-h));return[x,y,w,h]};
const setVB=v=>{vb=clampVB(v);svg.setAttribute('viewBox',vb.map(n=>n.toFixed(2)).join(' '));sizePins();
  const bi=document.getElementById('wIn'),bo=document.getElementById('wOut');if(bi){bi.disabled=vb[2]<=MINW+.5;bo.disabled=vb[2]>=WM.w-.5}};
const anim=to=>{to=clampVB(to);const fr=[...vb],t0=performance.now(),T=matchMedia('(prefers-reduced-motion:reduce)').matches?0:450;
  const st=n=>{const k=T?Math.min(1,(n-t0)/T):1,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;setVB(fr.map((v,i)=>v+(to[i]-v)*e));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const fit=r=>{if(r==='all')return[0,0,WM.w,WM.h];
  const pts=Object.keys(CT).filter(c=>CT[c].r===r&&WM.cent[c]).map(c=>WM.cent[c]);
  let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
  let w=Math.max(x1-x0,80)+90,h=Math.max(y1-y0,40)+70;const R=WM.w/WM.h;if(w/h>R)h=w/R;else w=h*R;
  let x=(x0+x1)/2-w/2,y=(y0+y1)/2-h/2;x=Math.max(0,Math.min(x,WM.w-w));y=Math.max(0,Math.min(y,WM.h-h));return[x,y,Math.min(w,WM.w),Math.min(h,WM.h)]};
const wz=document.getElementById('wz');
wz.innerHTML=`<button type="button" data-z="all" aria-pressed="true">世界全体</button>`+Object.entries(REG).map(([k,v])=>`<button type="button" data-z="${k}" aria-pressed="false"><i style="background:${RCOL[k]}"></i>${v[0]}</button>`).join('');
wz.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(wmap.classList.contains('jp'))empty();wz.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));anim(fit(b.dataset.z))};
const EN=__EN__;
const loc=c=>{if(EN[c])return EN[c];try{return new Intl.DisplayNames(['en'],{type:'region'}).of(c.toUpperCase())}catch(_){return''}};
const wcard=document.getElementById('wcard'),wlist=document.getElementById('wlist');
wlist.addEventListener('click',e=>{if(e.target.closest('.wlx')){e.preventDefault();wlist.hidden=true}});
const empty=()=>{typeof jpHide==='function'&&jpHide();svg.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));
  wcard.className='wcard wce';wcard.innerHTML=`<div class="wpe"><b>${Object.keys(CT).length}</b> の国と地域から <b>${D.length}</b> 皿<br>地図の印をクリックすると、その国の料理が出ます。</div>`;
  wlist.hidden=true;wlist.innerHTML=''};
const show=c=>{const ct=CT[c];if(!ct)return;if(c!=='jp')jpHide();
  svg.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));
  PIN[c]&&PIN[c].classList.add('sel');svg.querySelectorAll(`path[data-c="${c}"]`).forEach(e=>e.classList.add('sel'));
  const ln=loc(c);
  wcard.className='wcard';
  wcard.innerHTML=`${FD[c]?`<img class="wcf" src="${FD[c]}" alt="${ct.n}の国旗">`:''}<div class="wcn"><b>${ct.n}</b>${ln&&ln!==ct.n?`<span dir="auto">${esc(ln)}</span>`:''}</div><button type="button" class="wx" aria-label="選択を解除">×</button>`;
  wlist.hidden=false;
  wlist.innerHTML=`<button type="button" class="wlx" aria-label="料理の一覧を閉じる" title="閉じる">×</button><div class="wlh"><b>${ct.n}の料理</b><small>${ct.ds.length}皿</small></div><div class="wls">${ct.ds.map(d=>`<a class="wpi" href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" loading="lazy" width="112" height="112"><span><b>${d.n}</b><small>${d.k||d.d}</small><em><span class="chili">${spice(d.s)}</span>${d.tm}</em></span></a>`).join('')}</div>`;
  wlist.querySelector('.wls').scrollTop=0;
  wcard.querySelector('.wx').onclick=empty;
  if(c==='jp'){jpShow()}
  if(matchMedia('(max-width:900px)').matches)wcard.scrollIntoView({behavior:'smooth',block:'nearest'})};
const wmap=document.getElementById('wmap');
/* 日本を選んだときの都道府県地図 */
const JM=__JM__,PF=__PF__;
const PN=['北海道','青森','岩手','宮城','秋田','山形','福島','茨城','栃木','群馬','埼玉','千葉','東京','神奈川','新潟','富山','石川','福井','山梨','長野','岐阜','静岡','愛知','三重','滋賀','京都','大阪','兵庫','奈良','和歌山','鳥取','島根','岡山','広島','山口','徳島','香川','愛媛','高知','福岡','佐賀','長崎','熊本','大分','宮崎','鹿児島','沖縄'];
const pname=id=>PN[+id-1]+(id==='01'?'':id==='13'?'都':(id==='26'||id==='27')?'府':'県');
let jsv=null,jpOn=false,jsel=null;
const jdish=()=>(CT.jp?CT.jp.ds:[]);
const jcount=()=>{const m={};for(const d of jdish())for(const p of (PF[d.id]||[]))(m[p]=m[p]||[]).push(d);return m};
const jlist=(f)=>{const ds=jdish(),m=jcount();const sel=f==null?ds:f==='all'?ds.filter(d=>!(PF[d.id]||[]).length):(m[f]||[]);
  const chips=`<div class="jchips"><button type="button" data-f="" aria-pressed="${f==null}">すべて</button>${Object.keys(m).sort().map(k=>`<button type="button" data-f="${k}" aria-pressed="${f===k}">${PN[+k-1]}</button>`).join('')}${ds.some(d=>!(PF[d.id]||[]).length)?`<button type="button" data-f="all" aria-pressed="${f==='all'}">全国</button>`:''}</div>`;
  const ttl=f==null?'日本の料理':f==='all'?'全国で食べられる料理':`${pname(f)}の料理`;
  wlist.hidden=false;
  wlist.innerHTML=`<button type="button" class="wlx" aria-label="料理の一覧を閉じる" title="閉じる">×</button><div class="wlh"><b>${ttl}</b></div>${chips}<div class="wls">${sel.length?sel.map(d=>`<a class="wpi" href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" loading="lazy" width="112" height="112"><span><b>${d.n}</b><small>${d.k||d.d}</small><em><span class="chili">${spice(d.s)}</span>${d.tm}</em></span></a>`).join(''):`<p class="jnone">${pname(f)}の料理はまだありません。</p>`}</div>`;
  wlist.querySelector('.jchips').onclick=e=>{const b=e.target.closest('button');if(!b)return;jpick(b.dataset.f||null)};
  wlist.querySelector('.wls').scrollTop=0};
const jpick=f=>{jsel=f;if(jsv)jsv.querySelectorAll('.pf').forEach(e=>e.classList.toggle('sel',e.dataset.p===f));jlist(f)};
const jbuild=()=>{const m=jcount();
  jsv=mk('svg',{class:'jsv',viewBox:`0 0 ${JM.w} ${JM.h}`,role:'img','aria-label':'都道府県ごとの日本地図'});
  const b=JM.box;jsv.append(mk('rect',{x:b[0],y:b[1],width:b[2],height:b[3],class:'jbox',rx:6}));
  const gp=mk('g',{}),gn=mk('g',{});jsv.append(gp,gn);
  for(const p of JM.p){const n=(m[p.id]||[]).length;const e=mk('path',n?{d:p.d,class:'pf on',tabindex:'0',role:'button','aria-label':`${pname(p.id)}の料理`}:{d:p.d,class:'pf'});e.dataset.p=p.id;
    const t=mk('title',{});t.textContent=pname(p.id);e.append(t);gp.append(e);
  }
  const bk=document.createElement('button');bk.type='button';bk.className='jback';bk.textContent='← 世界地図に戻る';bk.onclick=()=>{empty();wz.querySelector('[data-z=all]').click()};
  const cr=document.createElement('small');cr.className='jcr';cr.textContent='地図：国土地理院「地球地図日本」を加工して作成';
  wmap.append(jsv,bk,cr);
  jsv.addEventListener('click',e=>{const t=e.target.closest('.pf.on');if(!t)return;jpick(t.dataset.p===jsel?null:t.dataset.p)});
  jsv.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.pf.on');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();jpick(t.dataset.p)}})};
const jpShow=()=>{if(!jsv)jbuild();jpOn=true;wmap.classList.add('jp');jpick(null)};
const jpHide=()=>{if(!jpOn)return;jpOn=false;wmap.classList.remove('jp')};

const toSvg=(cx,cy)=>{const r=svg.getBoundingClientRect();return[vb[0]+(cx-r.left)/r.width*vb[2],vb[1]+(cy-r.top)/r.height*vb[3]]};
const zoomAt=(k,cx,cy,smooth)=>{const[px,py]=cx==null?[vb[0]+vb[2]/2,vb[1]+vb[3]/2]:toSvg(cx,cy);const w=vb[2]*k,h=vb[3]*k;
  const r=cx==null?[.5,.5]:[(px-vb[0])/vb[2],(py-vb[1])/vb[3]];const t=[px-r[0]*w,py-r[1]*h,w,h];
  wz.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));smooth?anim(t):setVB(t)};
svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(e.deltaY*(e.deltaMode?0.05:0.0015)),e.clientX,e.clientY)},{passive:false});
document.getElementById('wIn').onclick=()=>zoomAt(.6,null,null,true);
document.getElementById('wOut').onclick=()=>zoomAt(1/.6,null,null,true);
document.getElementById('wRs').onclick=()=>{wz.querySelector('[data-z=all]').click()};
const P=new Map();let moved=0,pinch=null,last=null;
svg.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;
  if(P.size===2){const[a,b]=[...P.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),vb:[...vb]};for(const id of P.keys())try{svg.setPointerCapture(id)}catch(_){}}else last=[e.clientX,e.clientY];wmap.classList.add('drag')});
svg.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);const r=svg.getBoundingClientRect();
  if(P.size>=2&&pinch){const[a,b]=[...P.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    const k=pinch.d/d,w=pinch.vb[2]*k,h=pinch.vb[3]*k;const fx=(mx-r.left)/r.width,fy=(my-r.top)/r.height;
    const px=pinch.vb[0]+fx*pinch.vb[2],py=pinch.vb[1]+fy*pinch.vb[3];setVB([px-fx*w,py-fy*h,w,h]);moved=99;return}
  if(!last)return;const dx=e.clientX-last[0],dy=e.clientY-last[1];moved+=Math.abs(dx)+Math.abs(dy);last=[e.clientX,e.clientY];
  if(moved>4){if(!svg.hasPointerCapture(e.pointerId))svg.setPointerCapture(e.pointerId);setVB([vb[0]-dx/r.width*vb[2],vb[1]-dy/r.height*vb[3],vb[2],vb[3]])}});
const up=e=>{P.delete(e.pointerId);if(P.size<2)pinch=null;if(P.size===1){last=[...P.values()][0]}else if(!P.size){last=null;wmap.classList.remove('drag')}};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
svg.addEventListener('dblclick',e=>{e.preventDefault();zoomAt(.5,e.clientX,e.clientY,true)});
svg.addEventListener('click',e=>{if(moved>4)return;const t=e.target.closest('[data-c]');if(t)show(t.dataset.c)});
svg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.c){e.preventDefault();show(e.target.dataset.c)}});
empty();sizePins();
}
