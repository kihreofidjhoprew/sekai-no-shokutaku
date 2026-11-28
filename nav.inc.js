const SUBS=__SUBS__,SUB=__SUB__;
let SEL={t:'all'},OPN=new Set();
const dc=d=>(FLG[d.id]||[]).map(x=>x[0]);
const ctryOf=sb=>{const m=new Map();D.filter(d=>SUB[d.id]===sb).forEach(d=>(FLG[d.id]||[]).forEach(([c,n])=>{const o=m.get(c)||{c,n,k:0};o.k++;m.set(c,o)}));return[...m.values()].sort((a,b)=>a.n.localeCompare(b.n,'ja'))};
const cName=c=>{for(const d of D)for(const [x,n] of (FLG[d.id]||[]))if(x===c)return n;return c};
const inSel=d=>SEL.t==='all'||(SEL.t==='r'&&d.r===SEL.v)||(SEL.t==='s'&&SUB[d.id]===SEL.v)||(SEL.t==='c'&&dc(d).includes(SEL.v)&&SUB[d.id]===SEL.s)||(SEL.t==='g'&&inGen(d,SEL.v));
const isOn=(t,v,s)=>SEL.t===t&&SEL.v===v&&(t!=='c'||SEL.s===s);
const RIM={asia:'tomyum',mideast:'falafel',centralasia:'plov',europe:'margherita',africa:'tagine',namerica:'clamchowder',camerica:'tacos',samerica:'asado',oceania:'kokoda'};
function renderTabs(){
  let h=`<p class="nvh">地域・国から探す</p><button type="button" class="nv l0" data-t="all" aria-pressed="${SEL.t==='all'}"><span class="ic">🌏</span><span>すべての料理</span><small>${D.length}皿</small></button>`;
  for(const [k,v] of Object.entries(REG)){const op=OPN.has(k);
    h+=`<button type="button" class="nv l1" data-t="r" data-v="${k}" aria-pressed="${isOn('r',k)}" aria-expanded="${op}"><img class="ri" src="img/${RIM[k]}.jpg" alt="" width="40" height="40"><span>${v[0]}</span><small>${D.filter(d=>d.r===k).length}皿</small><i class="ar"></i></button>`;
    if(!op)continue;h+='<div class="nvg">';
    const cbtn=(o,sb)=>`<button type="button" class="nv l3" data-t="c" data-v="${o.c}" data-s="${sb}" aria-pressed="${isOn('c',o.c,sb)}"><img class="flag" src="${FD[o.c]}" alt="" height="16"><span>${o.n}</span><small>${o.k}皿</small></button>`;
    if(SUBS[k].length===1){for(const o of ctryOf(SUBS[k][0]))h+=cbtn(o,SUBS[k][0]);h+='</div>';continue}
    for(const sb of SUBS[k]){const os=OPN.has('s:'+sb);
      h+=`<button type="button" class="nv l2" data-t="s" data-v="${sb}" aria-pressed="${isOn('s',sb)}" aria-expanded="${os}"><span>${sb}</span><small>${D.filter(d=>SUB[d.id]===sb).length}皿</small><i class="ar"></i></button>`;
      if(os){h+='<div class="nvg">';for(const o of ctryOf(sb))h+=cbtn(o,sb);h+='</div>'}}
    h+='</div>'}
  tabs.innerHTML=h;
  const cr=document.getElementById('achips');
  if(SEL.t==='all'){cr.innerHTML='';return}
  const p=[];if(SEL.t==='g')p.push('ジャンル: '+GENRE(SEL.v));else if(SEL.t==='r')p.push(REG[SEL.v][0]);else{const sb=SEL.t==='s'?SEL.v:SEL.s,rk=Object.keys(SUBS).find(k=>SUBS[k].includes(sb));p.push(REG[rk][0]);if(SUBS[rk].length>1)p.push(sb);if(SEL.t==='c')p.push(cName(SEL.v))}
  cr.innerHTML=`<span class="crumb">${p.join(' <b>›</b> ')}</span><button type="button" class="achip" data-a="all">すべて表示 ×</button>`;
}
