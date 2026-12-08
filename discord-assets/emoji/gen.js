const { chromium } = require('playwright');
const L = require('/tmp/gen/node_modules/@iconify-json/lucide/icons.json');
const ico=(n,s,c,sw)=>{if(!L.icons[n])throw new Error('icona mancante '+n);return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${L.icons[n].body.replace(/currentColor/g,c)}</svg>`};
const mark=(id,fill)=>`<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><defs><mask id="${id}"><rect width="100" height="100" fill="#fff"/><circle cx="14" cy="57" r="10" fill="#000"/></mask></defs><g mask="url(#${id})" fill="${fill}" transform="translate(-1.5 1.5)"><rect x="14" y="28" width="58" height="58" rx="12"/><circle cx="43" cy="21" r="11.5"/><rect x="36" y="24" width="14" height="8"/><circle cx="79" cy="57" r="11.5"/><rect x="68" y="50" width="8" height="14"/></g></svg>`;
const T={g:['#34d17f','#118a4f'],o:['#f6d365','#b8860b'],r:['#ff7a7a','#c0392b'],b:['#7c8cff','#4752c4'],n:['#4a524e','#1f2422']};
const set=JSON.parse(require('fs').readFileSync('/tmp/emo/set.json','utf8'));
(async()=>{const br=await chromium.launch();const pg=await br.newPage({deviceScaleFactor:1});
for(const [name,icon,t] of set){const [a,d]=T[t];
 const inner=icon==='LOGO'?`<div style="width:84px;height:84px">${mark('m','#fff')}</div>`:ico(icon,74,'#fff',2.4);
 await pg.setContent(`<style>*{margin:0}body{background:transparent}</style><div id=e style="width:128px;height:128px;border-radius:30px;background:linear-gradient(150deg,${a},${d});display:grid;place-items:center;box-shadow:inset 0 2px 0 rgb(255 255 255/.3)">${inner}</div>`);
 await pg.locator('#e').screenshot({path:`/tmp/emo/out/${name}.png`,omitBackground:true});}
await br.close();})();
