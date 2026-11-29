const q=document.getElementById('q'),gt=document.getElementById('gtabs'),gc=document.getElementById('gcrumb');
const GC=__GC__;
let SEL={t:'all'},OPN=new Set();
const on=(t,v)=>SEL.t===t&&SEL.v===v;
function tabs(){
 let h=`<p class="nvh">分類から探す</p><button type="button" class="nv l0" data-t="all" aria-pressed="${SEL.t==='all'}"><span class="ic">🧂</span><span>すべての食材</span><small>${GC.reduce((a,x)=>a+x[2].length,0)}種</small></button>`;
 for(const [c,im,items] of GC){const op=OPN.has(c);
  h+=`<button type="button" class="nv l1" data-t="c" data-v="${c}" aria-pressed="${on('c',c)}" aria-expanded="${op}">${im?`<img class="ri" src="${im}" alt="" width="40" height="40" loading="lazy">`:'<span class="ic">🥄</span>'}<span>${c}</span><small>${items.length}種</small><i class="ar"></i></button>`;
  if(op){h+='<div class="nvg">';for(const [id,n] of items)h+=`<button type="button" class="nv l3" data-t="i" data-v="${id}" data-c="${c}" aria-pressed="${on('i',id)}"><span>${n}</span></button>`;h+='</div>'}}
 gt.innerHTML=h;
 if(SEL.t==='all'){gc.innerHTML='';return}
 const nm=SEL.t==='c'?SEL.v:SEL.c+'<b>›</b>'+((GC.find(x=>x[0]===SEL.c)||[0,0,[]])[2].find(x=>x[0]===SEL.v)||['',''])[1];
 gc.innerHTML=`<span class="crumb">${nm}</span><button type="button" class="achip" id="gclr">× すべての食材に戻す</button>`}
function f(){const t=q.value.trim().toLowerCase();let n=0;
 document.querySelectorAll('.gcard').forEach(c=>{const ok=(SEL.t==='all'||(SEL.t==='c'&&c.dataset.c===SEL.v)||(SEL.t==='i'&&c.id==='g-'+SEL.v))&&(!t||c.dataset.t.includes(t));c.hidden=!ok;if(ok)n++});
 document.querySelectorAll('.gsec').forEach(s=>{s.hidden=![...s.querySelectorAll('.gcard')].some(c=>!c.hidden)});
 document.getElementById('none').hidden=n>0;}
q.addEventListener('input',f);
gt.addEventListener('click',e=>{const b=e.target.closest('.nv');if(!b)return;const {t,v,c}=b.dataset;
 if(t==='c'){if(on('c',v)&&OPN.has(v))OPN.delete(v);else OPN.add(v)}
 SEL=t==='all'?{t}:t==='i'?{t,v,c}:{t,v};tabs();f();
 const m=document.getElementById('gmain');if(m.getBoundingClientRect().top<0)m.scrollIntoView({behavior:'smooth'})});
gc.addEventListener('click',e=>{if(e.target.id==='gclr'){SEL={t:'all'};tabs();f()}});
tabs();
