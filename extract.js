const fs=require('fs');
const s=fs.readFileSync('index.src.html','utf8');
const js=s.match(/<script>\n\{([\s\S]*?)<\/script>\s*<\/body>/)[1];
const get=n=>{const m=js.match(new RegExp('const '+n+'=([\\s\\S]*?);\\n(?:const|D\\.forEach|\\{const|/\\*)'));return eval('('+m[1]+')')};
const REG=get('REG'),RC=get('RC'),BG=get('BG'),D=get('D'),CR=get('CR');
D.forEach(d=>{const r=RC[d.id];Object.assign(d,{tm:r.tm,h:r.h,sv:r.sv,ing:r.ing,bg:BG[d.id]})});
const ord=Object.keys(REG);D.sort((x,y)=>ord.indexOf(x.r)-ord.indexOf(y.r));
fs.writeFileSync('data.json',JSON.stringify({REG,D,CR},null,0));
console.log(D.length,D[0].id,D[0].ing.length);
