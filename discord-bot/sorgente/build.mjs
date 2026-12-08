// Costruisce worker.js: inserisce la wiki e sostituisce le emoji standard con quelle del server.
import fs from 'fs';
const ids=JSON.parse(fs.readFileSync('/tmp/bot/emoji-ids.json','utf8')); // {nome:id}
const MAP={'🧩':'pluginista','📚':'pl_wiki','📖':'pl_wiki','❔':'pl_domanda','❓':'pl_domanda','🔎':'pl_cerca','🔍':'pl_cerca','👤':'pl_profilo','🔐':'pl_sicurezza','🛡️':'pl_staff','🛡':'pl_staff','🚨':'pl_truffa','🎫':'pl_ticket','🟢':'pl_online','🔴':'pl_offline','🔗':'pl_link','🌐':'pl_sito','🤖':'pl_bot','📝':'pl_modello','💶':'pl_pagamenti','✅':'pl_ok','⛔':'pl_no','⚠️':'pl_avviso','⚠':'pl_avviso','🚧':'pl_avviso','➡️':'pl_avanti','⬅️':'pl_indietro','⛏️':'pl_minecraft','⛏':'pl_minecraft','🛠️':'pl_servizi','🛠':'pl_servizi','🤝':'pl_collab','⭐':'pl_stella','🏅':'pl_badge','⚖️':'pl_sanzioni','⚖':'pl_sanzioni','🚩':'pl_segnala','🙋':'pl_presa','👋':'pl_benvenuto','💬':'pl_discord','📮':'pl_contatti','📧':'pl_contatti','🆓':'pl_gratis','📅':'pl_calendario','🏷️':'pl_tag','📶':'pl_stato','📜':'pl_regole','🔒':'pl_lucchetto','📌':'pl_tag','🔁':'pl_modello'};
const wiki=fs.readFileSync('/tmp/repo/discord-assets/wiki.json','utf8').trim();
let s=fs.readFileSync('/tmp/bot/template.js','utf8').replace('__WIKI__',()=>wiki);
const keys=Object.keys(MAP).sort((a,b)=>b.length-a.length);
let n=0;
for(const k of keys){const name=MAP[k];if(!ids[name])throw new Error('manca id per '+name);const tok=`<:${name}:${ids[name]}>`;const parts=s.split(k);n+=parts.length-1;s=parts.join(tok);}
s=s.split('<:pl_'+'').join('<:pl_');
fs.writeFileSync('/tmp/bot/worker.js',s);
fs.writeFileSync('/tmp/bot/worker.mjs',s.replace("import { DurableObject } from 'cloudflare:workers';",'class DurableObject{constructor(s,e){}}'));
console.log('sostituzioni',n,'byte',s.length);
