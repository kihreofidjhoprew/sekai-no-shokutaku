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
