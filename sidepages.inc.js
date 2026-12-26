// 料理ページ・辞典・特集ページの左右の余白に出すメニュー(dishes/side.js を作る)。gen.js から読み込む。
module.exports=({D,REG,fs,path,OUT})=>{
const all=D.map(d=>[d.id,d.n,d.c]);
const newest=[...D].sort((x,y)=>(y.no||0)-(x.no||0)).slice(0,5).map(d=>d.id);
const regs=Object.keys(REG).map(k=>[k,REG[k][0],D.filter(d=>d.r===k).length]).filter(r=>r[2]>0);
const js=`(function(){
var A=${JSON.stringify(all)},NEW=${JSON.stringify(newest)},REG=${JSON.stringify(regs)};
var by={};A.forEach(function(a){by[a[0]]=a});
function go(){
if(document.getElementById('sidel'))return;
var now=new Date(),mo=now.getMonth()+1,dd=now.getDate();
var XM=(mo===11&&dd>=15)||(mo===12&&dd<=25),NY=(mo===12)||(mo<=2);
var here=location.pathname.split('/').pop();
var RIM={asia:'tomyum',mideast:'falafel',centralasia:'plov',europe:'margherita',africa:'tagine',namerica:'clamchowder',camerica:'tacos',samerica:'asado',oceania:'kokoda'};
function rli(h,t,x,k){return '<li><a class="rg" href="'+h+'"><img class="rgi" src="'+RIM[k]+'.jpg" alt="" width="40" height="40" loading="lazy"><b>'+t+'</b><small>'+x+'</small><i class="rga"></i></a></li>'}
function li(h,t,x){return '<li><a href="'+h+'"'+(h===here?' aria-current="page"':'')+'>'+t+(x?'<small>'+x+'</small>':'')+'</a></li>'}
var L=document.createElement('nav');L.id='sidel';L.className='side-col';L.setAttribute('aria-label','サイドメニュー');
L.innerHTML='<p class="sh2">特集</p><ul>'+li('features.html','特集一覧')+(XM?li('christmas.html','世界のクリスマス料理'):'')+(NY?li('newyear.html','世界の正月料理'):'')+li('slavery.html','世界の奴隷ごはん')+li('glossary.html','食材・スパイス辞典')+'</ul>'
+'<p class="sh2">探す</p><ul>'+li('index.html#area','地図から探す')+li('index.html#genre','ジャンルから探す')+li('index.html#pick','人気ランキング')+li('index.html#rank','激辛・30分の料理')+li('index.html#new','新着の料理')+li('list.html','料理一覧')+'</ul>'
+'<p class="sh2">地域・国から探す</p><ul class="sreg">'+'<li><a class="rg" href="list.html"><span class="rgi rgall">🌏</span><b>すべての料理</b><small>'+A.length+'皿</small></a></li>'+REG.map(function(r){return rli('list.html?st='+encodeURIComponent(JSON.stringify({sel:{t:'r',v:r[0]},opn:[r[0]]})),r[1],r[2]+'皿',r[0])}).join('')+'</ul>';
function item(id){var a=by[id];if(!a)return '';return '<li><a href="'+a[0]+'.html"><img src="img/'+a[0]+'.jpg" alt="" width="56" height="56" loading="lazy"><span><b>'+a[1]+'</b><small>'+a[2]+'</small></span></a></li>'}
function ban(h,id,t){return '<a class="sban" href="'+h+'"><img src="img/'+id+'.jpg" alt="" width="200" height="200" loading="lazy"><span>'+t+'</span></a>'}
var today=A[Math.floor(Date.now()/864e5)%A.length][0];
var R=document.createElement('aside');R.id='sider';R.className='side-col';R.setAttribute('aria-label','新着と特集');
R.innerHTML=(XM?ban('christmas.html','stollen','世界のクリスマス料理'):'')+(NY?ban('newyear.html','osechi','世界の正月料理'):'')
+'<p class="sh2">新着の料理</p><ul class="snew">'+NEW.map(item).join('')+'</ul>'
+'<p class="sh2">今日の一皿</p><ul class="snew">'+item(today)+'</ul>';
var RL=document.createElement('div');RL.className='side-rail';RL.id='raill';RL.appendChild(L);
var RR=document.createElement('div');RR.className='side-rail';RR.id='railr';
var W=document.createElement('div');W.className='side-stack';W.appendChild(R);RR.appendChild(W);
document.body.classList.add('inner-side');document.body.appendChild(RL);document.body.appendChild(RR);
// 「この記事を書いた人」は、左右メニューが出る広い画面では右メニューの下へ移す
var AU=document.querySelector('.lay>.auth'),AL=AU&&AU.parentNode,amq=matchMedia('(min-width:1600px)');
function amv(){if(!AU)return;if(amq.matches){if(AU.parentNode!==W){W.appendChild(AU);AL.classList.add('noauth')}}else if(AU.parentNode!==AL){AL.appendChild(AU);AL.classList.remove('noauth')}}
amv();if(AU)amq.addEventListener?amq.addEventListener('change',function(){amv();place()}):amq.addListener(function(){amv();place()});
function place(){
 var hd=document.querySelector('body>header');var y0=(hd?hd.getBoundingClientRect().bottom+scrollY:0)+24;
 var ft=document.querySelector('footer');var y1=(ft?ft.getBoundingClientRect().top+scrollY:document.documentElement.scrollHeight)-16;
 [[RL,L],[RR,W]].forEach(function(p){p[0].style.top=y0+'px';p[0].style.height=Math.max(0,y1-y0)+'px';
  var top=Math.min(80,innerHeight-p[1].offsetHeight-16);p[1].style.top=top+'px'});
}
addEventListener('resize',place);
if(window.ResizeObserver){var ro=new ResizeObserver(place);ro.observe(document.body);ro.observe(L);ro.observe(W)}
place();
// 食材・スパイス辞典では「分類から探す」を左メニューへ移し、本文を広く使う
if(here==='glossary.html'){var ga=document.querySelector('.lay>aside.side'),lay=ga&&ga.parentNode,mq=matchMedia('(min-width:1600px)');
 if(ga){var slot=document.createElement('div');slot.id='gside';var rg=L.querySelector('.sreg'),rh=rg&&rg.previousElementSibling;
  function mv(){if(mq.matches){if(ga.parentNode!==slot){slot.appendChild(ga);L.appendChild(slot);lay.classList.add('nolside');if(rg){rg.style.display='none';rh.style.display='none'}}}
   else if(ga.parentNode!==lay){lay.insertBefore(ga,lay.firstChild);lay.classList.remove('nolside');if(slot.parentNode)slot.parentNode.removeChild(slot);if(rg){rg.style.display='';rh.style.display=''}}place()}
  mv();mq.addEventListener?mq.addEventListener('change',mv):mq.addListener(mv)}}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();`;
fs.writeFileSync(path.join(OUT,'dishes','side.js'),js);
};
