{
const GEN=[['noodle','麺','pho'],['rice','ご飯もの','paella'],['stew','スープ・煮込み','borscht'],['dough','包む・粉もの・パン','momo'],['meat','肉料理','jerk'],['fish','魚介','ceviche'],['veg','豆・野菜','falafel'],['sweet','チーズ・甘いもの','pavlova']];
const GM={};for(const g of GEN)GM[g[0]]=D.filter(d=>(d.g||[]).includes(g[0])).map(d=>d.id);
window.GENRE=k=>GEN.find(g=>g[0]===k)[1];window.inGen=(d,k)=>GM[k].includes(d.id);
const RIMG={asia:'tomyum',mideast:'plov',europe:'margherita',africa:'tagine',america:'tacos',oceania:'kokoda'};
const toList=()=>document.getElementById('list').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const img=(d,w)=>`<img src="img/${d.id}.jpg" alt="${d.n}の写真" loading="lazy" width="${w}" height="${w}">`;
const mini=d=>`<a class="hc" href="dishes/${d.id}.html" data-id="${d.id}"><div class="hp">${img(d,400)}<span class="rg">${REG[d.r][0]}</span></div><h3>${d.n}</h3><div class="meta"><span>${fl(d)}${d.c}</span><span>${d.tm}</span></div></a>`;
let seed=Math.floor(Date.now()/864e5);
const pick3=()=>{let r=seed*9301+49297;const a=[...D];for(let i=a.length-1;i>0;i--){r=(r*9301+49297)%233280;const j=Math.floor(r/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,3)};
const rp=()=>{document.getElementById('pk').innerHTML=pick3().map(d=>`<a class="hc big" href="dishes/${d.id}.html" data-id="${d.id}"><div class="hp">${img(d,600)}<span class="rg">${REG[d.r][0]}</span></div><h3>${d.n}</h3><div class="meta"><span>${fl(d)}${d.c}</span><span class="chili">${spice(d.s)}</span></div><p>${d.d}</p></a>`).join('')};
rp();document.getElementById('pkNext').onclick=()=>{seed++;rp()};
document.getElementById('gn').innerHTML=GEN.map(([k,l,p])=>`<button type="button" class="gt" data-g="${k}"><img src="img/${p}.jpg" alt="" loading="lazy" width="300" height="300"><span><b>${l}</b><small>${GM[k].length}皿</small></span></button>`).join('');
document.getElementById('ar6').innerHTML=Object.entries(REG).map(([k,v])=>{const ds=D.filter(d=>d.r===k),cs=[...new Set(ds.flatMap(d=>(FLG[d.id]||[]).map(x=>x[1])))];return`<button type="button" class="rc" data-r="${k}"><div class="rp"><img src="img/${RIMG[k]}.jpg" alt="" loading="lazy" width="500" height="500"><b>${v[0]}</b></div><div class="rt"><span>${cs.length}か国・${ds.length}皿</span><small>${cs.slice(0,5).join('、')}${cs.length>5?' ほか':''}</small></div></button>`}).join('');
const row=(d,i,x)=>`<li><a href="dishes/${d.id}.html" data-id="${d.id}"><span class="no">${i+1}</span><img src="img/${d.id}.jpg" alt="" loading="lazy" width="120" height="120"><span class="rn"><b>${d.n}</b><small>${fl(d)}${d.c}</small></span><span class="rx">${x(d)}</span></a></li>`;
const hot=[...D].sort((a,b)=>b.s-a.s||D.indexOf(a)-D.indexOf(b)).slice(0,5);
document.getElementById('rkHot').innerHTML=hot.map((d,i)=>row(d,i,d=>`<span class="chili">${spice(d.s)}</span>`)).join('');
const q=D.filter(d=>d.tm==='約30分').slice(0,5);
document.getElementById('rkQuick').innerHTML=q.map((d,i)=>row(d,i,d=>d.tm)).join('');
document.getElementById('nw').innerHTML=[...D].sort((x,y)=>(y.no||0)-(x.no||0)).slice(0,6).map(d=>`<a class="nc" href="dishes/${d.id}.html" data-id="${d.id}">${img(d,240)}<span><span class="rg2">${REG[d.r][0]}・${d.c}</span><b>${d.n}</b><small>${d.d}</small></span></a>`).join('');
document.querySelector('main').addEventListener('click',e=>{
  const g=e.target.closest('.gt');if(g){SEL={t:'g',v:g.dataset.g};query='';qi.value='';renderTabs();render();toList();return}
  const r=e.target.closest('.rc');if(r){SEL={t:'r',v:r.dataset.r};OPN.add(r.dataset.r);query='';qi.value='';renderTabs();render();toList()}
});
document.getElementById('kw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;qi.value=b.textContent;query=b.textContent;SEL={t:'all'};renderTabs();render();toList()});
}

{
const WM=__WM__;
const RCOL={asia:'#e4572e',mideast:'#e09f1f',europe:'#4f7cac',africa:'#9a6b3c',america:'#3c9d6b',oceania:'#1fa3b3'};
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
const setVB=v=>{vb=v;svg.setAttribute('viewBox',v.map(n=>n.toFixed(1)).join(' '));sizePins()};
const anim=to=>{const fr=[...vb],t0=performance.now(),T=matchMedia('(prefers-reduced-motion:reduce)').matches?0:450;
  const st=n=>{const k=T?Math.min(1,(n-t0)/T):1,e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;setVB(fr.map((v,i)=>v+(to[i]-v)*e));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const fit=r=>{if(r==='all')return[0,0,WM.w,WM.h];
  const pts=Object.keys(CT).filter(c=>CT[c].r===r&&WM.cent[c]).map(c=>WM.cent[c]);
  let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
  let w=Math.max(x1-x0,80)+90,h=Math.max(y1-y0,40)+70;const R=WM.w/WM.h;if(w/h>R)h=w/R;else w=h*R;
  let x=(x0+x1)/2-w/2,y=(y0+y1)/2-h/2;x=Math.max(0,Math.min(x,WM.w-w));y=Math.max(0,Math.min(y,WM.h-h));return[x,y,Math.min(w,WM.w),Math.min(h,WM.h)]};
const wz=document.getElementById('wz');
wz.innerHTML=`<button type="button" data-z="all" aria-pressed="true">世界全体</button>`+Object.entries(REG).map(([k,v])=>`<button type="button" data-z="${k}" aria-pressed="false"><i style="background:${RCOL[k]}"></i>${v[0]}</button>`).join('');
wz.onclick=e=>{const b=e.target.closest('button');if(!b)return;wz.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));anim(fit(b.dataset.z))};
const panel=document.getElementById('wpanel');
const empty=()=>{panel.innerHTML=`<div class="wpe"><b>${Object.keys(CT).length}</b> の国と地域から <b>${D.length}</b> 皿<br>地図の印をクリックすると、その国の料理がここに出ます。</div>`};
const show=c=>{const ct=CT[c];if(!ct)return;
  svg.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));
  PIN[c]&&PIN[c].classList.add('sel');svg.querySelectorAll(`path[data-c="${c}"]`).forEach(e=>e.classList.add('sel'));
  panel.innerHTML=`<div class="wph">${FD[c]?`<img src="${FD[c]}" alt="${ct.n}の国旗">`:''}<b>${ct.n}</b><small>${ct.ds.length}皿</small></div><div class="wpl">${ct.ds.map(d=>`<a class="wpi" href="dishes/${d.id}.html"><img src="img/${d.id}.jpg" alt="" loading="lazy" width="112" height="112"><span><b>${d.n}</b><small>${d.d}</small></span></a>`).join('')}</div>`;
  if(matchMedia('(max-width:900px)').matches)panel.scrollIntoView({behavior:'smooth',block:'nearest'})};
svg.addEventListener('click',e=>{const t=e.target.closest('[data-c]');if(t)show(t.dataset.c)});
svg.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.c){e.preventDefault();show(e.target.dataset.c)}});
empty();sizePins();
}
