import { DurableObject } from 'cloudflare:workers';
// Pluginista · bot ufficiale (Cloudflare Worker).
// Comandi e pulsanti: Discord chiama questo URL a ogni comando o clic.
// Stato online, attività "Sta guardando Pluginista" e messaggi di benvenuto: un Durable Object
// (classe Gateway, binding GATEWAY) tiene aperta la connessione al Gateway di Discord.
// Variabili in Cloudflare (Settings > Variables and Secrets):
//   DISCORD_PUBLIC_KEY  testo   chiave pubblica dell'app (Developer Portal > General Information)
//   APPLICATION_ID      testo   Application ID dell'app
//   BOT_TOKEN           segreto token del bot (Developer Portal > Bot > Reset Token)
//   SETUP_KEY           segreto una parola a caso, serve solo per /setup
//   SITE_URL            testo   facoltativo, default https://pluginista.it
const WIKI = {
 "index": {
  "color": 1149519,
  "title": "<:pl_wiki:1579907931875573831> Wiki di Pluginista",
  "description": "Tutte le risposte su sito, account, sicurezza, pagamenti e server, divise in **11 capitoli**.\nPremi un pulsante qui sotto per saltare al capitolo. In fondo a ogni capitolo trovi i pulsanti per tornare qui o andare avanti.\n\n<:pluginista:1579907862442942575> **1.** Pluginista in breve · 7 domande\n<:pl_profilo:1579907960241393804> **2.** Account e registrazione · 8 domande\n<:pl_sicurezza:1579908107578900660> **3.** Sicurezza dell'account · 7 domande\n<:pl_cerca:1579907950972240022> **4.** Cercare un professionista · 6 domande\n<:pl_servizi:1579908203133673534> **5.** Offrire i tuoi servizi · 8 domande\n<:pl_minecraft:1579908174713069758> **6.** Verifica Minecraft · 6 domande\n<:pl_collab:1579908212457734145> **7.** Collaborazioni e recensioni · 6 domande\n<:pl_pagamenti:1579908097743528008> **8.** Pagamenti e truffe · 7 domande\n<:pl_sanzioni:1579908241436188884> **9.** Segnalazioni, sanzioni e ricorsi · 6 domande\n<:pl_discord:1579908281437261885> **10.** Il server Discord · 8 domande\n<:pl_contatti:1579908291843326134> **11.** Contatti e supporto · 4 domande\n\nNon trovi la tua risposta? Apri un ticket in <#1579494773155430480>.",
  "footer": {
   "text": "Pluginista · Lo staff non chiede mai soldi"
  }
 },
 "embeds": [
  {
   "color": 1149519,
   "title": "<:pluginista:1579907862442942575> 1 · Pluginista in breve",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Che cos'è Pluginista?",
     "value": "Un sito italiano che mette in contatto chi ha un server Minecraft con professionisti tecnici: **Pluginner** e **Developer**."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Di quali lavori si occupa?",
     "value": "Solo lavori tecnici: plugin, sviluppo, configurazione di server e network. **Build e grafiche non sono trattate**, né sul sito né qui."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Chi sono i Pluginner?",
     "value": "Chi installa, configura e combina plugin esistenti per far funzionare un server."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Chi sono i Developer?",
     "value": "Chi scrive codice su misura: plugin nuovi, modifiche, integrazioni e sistemi personalizzati."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Il sito è gratuito?",
     "value": "Sì. Cercare, pubblicare un'inserzione e inviare richieste non costa nulla. Nessuno può farti pagare per essere approvato prima o per avere un badge."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Pluginista è un sito ufficiale di Minecraft?",
     "value": "No. Pluginista non è affiliato a Mojang o Microsoft. Minecraft e i suoi marchi appartengono ai rispettivi titolari."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Quando apre il sito?",
     "value": "Le registrazioni apriranno con il lancio ufficiale. Data e novità arrivano solo in <#1579490142220066990>."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 1 di 11"
   }
  },
  {
   "color": 1149519,
   "title": "<:pl_profilo:1579907960241393804> 2 · Account e registrazione",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Come mi registro?",
     "value": "Dalla pagina **Registrazione** del sito, quando saranno aperte. Ti servono un'email valida e una password sicura."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> C'è un'età minima?",
     "value": "Sì: servono almeno **14 anni**, sia sul sito sia su questo server."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Non mi arriva l'email di conferma",
     "value": "Controlla spam e promozioni e aspetta qualche minuto. Dalla dashboard puoi chiederne una nuova. Le email ufficiali arrivano solo da indirizzi **@pluginista.it**."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Ho dimenticato la password",
     "value": "Usa **Recupera password** nella pagina di accesso: ricevi un link per sceglierne una nuova."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso cambiare email o password?",
     "value": "Sì, dalla sezione **Sicurezza** della dashboard. Per confermare ti viene chiesta la password attuale."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso cambiare nickname?",
     "value": "Sì, dalla dashboard. Se hai verificato Minecraft e cambi nome nel gioco, puoi riverificarlo (vedi il capitolo Verifica Minecraft)."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso avere più account?",
     "value": "No: un account a persona. Gli account multipli usati per recensioni o per aggirare un ban vengono controllati e possono essere bloccati."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Voglio cancellare il mio account o i miei dati",
     "value": "Scrivi a **privacy@pluginista.it** dall'email del tuo account."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 2 di 11"
   }
  },
  {
   "color": 15779402,
   "title": "<:pl_sicurezza:1579908107578900660> 3 · Sicurezza dell'account",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Come proteggo il mio account?",
     "value": "Usa una password lunga e solo tua, attiva la **verifica in due passaggi** e non condividere mai codici."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cos'è la verifica in due passaggi?",
     "value": "Oltre alla password ti chiede un codice da un'app autenticatore. La attivi da **Dashboard → Sicurezza**, insieme ai codici di recupero."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cosa sono le passkey?",
     "value": "Un modo più comodo per accedere con impronta, volto o PIN del dispositivo. Si aggiungono dopo aver attivato la verifica in due passaggi."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Ho perso il telefono con l'app autenticatore",
     "value": "Accedi con uno dei **codici di recupero** che hai salvato. Se non li hai, apri un ticket in <#1579494773155430480>."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Penso che qualcuno sia entrato nel mio account",
     "value": "Cambia subito la password e usa **Esci da tutte le sessioni** nella dashboard, poi apri un ticket."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Qualcuno mi chiede un codice ricevuto via email",
     "value": "È una truffa. Nessuno dello staff ti chiederà mai password, codici o link ricevuti."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Il sito mi fa una verifica prima di accedere",
     "value": "È un controllo automatico contro i bot, senza CAPTCHA. Aspetta qualche secondo e riprova."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 3 di 11"
   }
  },
  {
   "color": 1149519,
   "title": "<:pl_cerca:1579907950972240022> 4 · Cercare un professionista",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Come trovo un professionista?",
     "value": "Apri **Cerca** sul sito: filtra per ruolo, tipo di servizio e disponibilità, poi confronta profili, portfolio e recensioni."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come capisco se è affidabile?",
     "value": "Guarda recensioni, collaborazioni completate, portfolio e badge. Le esperienze scritte dal professionista sono autodichiarate e non verificate da Pluginista."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come lo contatto?",
     "value": "Dal suo profilo: usa i contatti pubblici oppure invia una **richiesta di collaborazione** (serve l'email verificata)."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cosa scrivo nella richiesta?",
     "value": "Cosa ti serve, versione del server, tempi e budget. Più sei preciso, più è facile ricevere una risposta."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso cercare anche qui su Discord?",
     "value": "Sì: apri un post in <#1579494884862066770> seguendo il modello fissato."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cosa vuol dire Gratis o A pagamento?",
     "value": "È dichiarato dal professionista. Il compenso lo concordate tra voi."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 4 di 11"
   }
  },
  {
   "color": 1149519,
   "title": "<:pl_servizi:1579908203133673534> 5 · Offrire i tuoi servizi",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Come creo la mia inserzione?",
     "value": "Dalla dashboard apri **Inserzione**, scegli il ruolo (Pluginner o Developer), descrivi cosa offri e aggiungi tag, portfolio e contatti."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Perché la mia inserzione non è pubblica?",
     "value": "Ogni inserzione viene controllata dallo staff prima di essere pubblicata. Nel frattempo puoi salvarla come bozza."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Quanto ci vuole per l'approvazione?",
     "value": "Dipende da quante inserzioni ci sono in coda. **Nessuno può farti saltare la coda**, nemmeno pagando."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cosa posso mettere nel portfolio?",
     "value": "Solo progetti tuoi o che hai il permesso di mostrare. Mai password, chiavi API o dati dei clienti."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come gestisco le richieste?",
     "value": "Dalla dashboard le accetti o le rifiuti, e confermi quando il lavoro è completato."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cos'è il badge Highly Rated?",
     "value": "Un riconoscimento assegnato solo dagli amministratori. Non si chiede, non si compra e non dà privilegi."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso offrire build o grafiche?",
     "value": "No: sono accettati solo servizi tecnici."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso farmi pubblicità qui?",
     "value": "Sì, ma solo in <#1579494904965632191> con il tag giusto, un post ogni 2 ore."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 5 di 11"
   }
  },
  {
   "color": 1149519,
   "title": "<:pl_minecraft:1579908174713069758> 6 · Verifica Minecraft",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> A cosa serve?",
     "value": "Collega il tuo account Minecraft Java al profilo: compaiono badge e skin, e gli altri sanno che il nickname è davvero tuo."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> È obbligatoria?",
     "value": "No, è facoltativa ed è separata dalla verifica dell'email."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come si fa?",
     "value": "1. Crea il codice dalla dashboard (serve l'email verificata).\n2. Entra nel server Minecraft di Pluginista.\n3. In chat scrivi `/verify IL_TUO_CODICE` e torna sul sito."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Funziona con Bedrock?",
     "value": "No: serve un account **Java** ufficiale."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Ho cambiato nickname in gioco",
     "value": "In dashboard, alla riga **Nickname MC**, scegli **Nickname cambiato? Riverificalo qui** e ripeti il comando con un nuovo codice."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Il codice non funziona",
     "value": "Controlla di averlo copiato tutto e che non sia scaduto. Se continua, creane uno nuovo e, se serve, apri un ticket."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 6 di 11"
   }
  },
  {
   "color": 1149519,
   "title": "<:pl_collab:1579908212457734145> 7 · Collaborazioni e recensioni",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Come funziona una collaborazione?",
     "value": "Invii una richiesta, il professionista la accetta, vi accordate su tempi, dettagli e compenso. A lavoro finito si segna come completata."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Pluginista ha una chat?",
     "value": "No: per parlare usate i contatti pubblici del profilo. Accettazione e completamento si registrano nella dashboard."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Quando posso lasciare una recensione?",
     "value": "Solo dopo che la collaborazione è stata completata."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Perché la mia recensione non conta ancora?",
     "value": "Le nuove recensioni restano per un periodo in maturazione, o in verifica se sembrano sospette. In quel tempo non incidono sulla media."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso chiedere o scambiare recensioni?",
     "value": "No: recensioni false, scambi di voti e pressioni sono vietati e vengono rimosse."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Ho ricevuto una recensione ingiusta",
     "value": "Segnalala dal profilo spiegando il motivo: lo staff la esamina."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 7 di 11"
   }
  },
  {
   "color": 15026253,
   "title": "<:pl_pagamenti:1579908097743528008> 8 · Pagamenti e truffe",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Pluginista gestisce i pagamenti?",
     "value": "**No.** Pluginista non gestisce pagamenti né chat e non garantisce consegna o rimborsi. Gli accordi sono tra te e il professionista."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come pago in sicurezza?",
     "value": "Chiedi lavori precedenti, leggi le recensioni, metti per scritto cosa è incluso e preferisci pagamenti **a tappe**. Pagare in anticipo uno sconosciuto è a tuo rischio."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Sono minorenne",
     "value": "Non pagare nessuno senza l'aiuto di un adulto e non dare mai i dati di carte o conti."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Mi hanno offerto di saltare la coda a pagamento",
     "value": "È una truffa. Lo staff non vende salti di coda, approvazioni o badge."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Qualcuno dello staff mi ha scritto in privato",
     "value": "Lo staff **non scrive mai per primo** in privato. Controlla in <#1579490142220066991> e segnalalo."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come segnalo una truffa?",
     "value": "Apri un ticket in <#1579494773155430480> oppure usa **Segnala una truffa** nella pagina Canali ufficiali del sito, anche senza account. Aggiungi screenshot, nome utente e dove ti ha contattato."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Quali sono i canali ufficiali?",
     "value": "Il sito **pluginista.it**, questo server Discord e le email **@pluginista.it**. L'elenco completo è nella pagina **Canali ufficiali** del sito."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 8 di 11"
   }
  },
  {
   "color": 15779402,
   "title": "<:pl_sanzioni:1579908241436188884> 9 · Segnalazioni, sanzioni e ricorsi",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Come segnalo un profilo o un contenuto?",
     "value": "Dalla pagina del profilo usa **Segnala**, scegli il contenuto e spiega il problema in modo preciso."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cosa succede dopo?",
     "value": "Lo staff esamina la segnalazione e può chiedere una modifica, nascondere un contenuto, mettere in pausa un'inserzione o limitare un account."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Che sanzioni esistono?",
     "value": "Avvertimento, sospensione a tempo o ban. Il motivo ti viene sempre comunicato."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso contestare una sanzione?",
     "value": "Sì, con un **ricorso entro 30 giorni** dalla pagina di accesso o dalla dashboard. Lo decide un amministratore diverso da chi ha sanzionato."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Sono stato sanzionato su Discord",
     "value": "Apri un ticket in <#1579494773155430480> spiegando cosa è successo."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Ho trovato un problema di sicurezza nel sito",
     "value": "Segui la pagina **Sicurezza** del sito e non inviare dati personali di altri."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 9 di 11"
   }
  },
  {
   "color": 5793266,
   "title": "<:pl_discord:1579908281437261885> 10 · Il server Discord",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Da dove comincio?",
     "value": "Leggi <#1579490142220066989> e le <#1579490423276310690>. Le novità ufficiali sono in <#1579490142220066990>."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come cerco un professionista qui?",
     "value": "Apri un post in <#1579494884862066770> seguendo il modello fissato, con il tag **Pluginner** o **Developer**. Quando hai trovato, aggiungi **<:pl_ok:1579908116995121224> Trovato**."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come offro i miei servizi qui?",
     "value": "Apri un post in <#1579494904965632191> con il tag **Pluginner** o **Developer**, seguendo il modello fissato."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Perché posso pubblicare un post ogni 2 ore?",
     "value": "Per evitare spam e dare spazio a tutti."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Dove posso chiacchierare?",
     "value": "In <#1579490142698209391>."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Perché non posso scrivere in alcuni canali?",
     "value": "Sono canali informativi: li aggiorna solo lo staff."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Come divento moderatore?",
     "value": "Lo staff è scelto dagli amministratori. Se cerchiamo moderatori, lo annunciamo in <#1579490142220066990>."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso invitare altre persone?",
     "value": "Sì, usa il pulsante **Invita** del server."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 10 di 11"
   }
  },
  {
   "color": 1149519,
   "title": "<:pl_contatti:1579908291843326134> 11 · Contatti e supporto",
   "fields": [
    {
     "name": "<:pl_domanda:1579907941329277030> Non ho trovato la mia risposta",
     "value": "Apri un ticket in <#1579494773155430480>: si crea un canale privato che vedete solo tu e lo staff."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Posso scrivere un'email?",
     "value": "Sì: **support@pluginista.it** per il supporto, **privacy@pluginista.it** per i dati personali."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Cosa scrivo nel ticket?",
     "value": "Il problema in un unico messaggio, il tuo nome utente sul sito ed eventuali screenshot. Mai password o codici."
    },
    {
     "name": "<:pl_domanda:1579907941329277030> Quanto ci mette lo staff a rispondere?",
     "value": "Rispondiamo appena possibile. Non aprire più ticket per lo stesso problema."
    }
   ],
   "footer": {
    "text": "Wiki Pluginista · capitolo 11 di 11"
   }
  }
 ],
 "chapters": [
  {
   "emoji": "<:pluginista:1579907862442942575>",
   "label": "1. Pluginista in breve"
  },
  {
   "emoji": "<:pl_profilo:1579907960241393804>",
   "label": "2. Account e registrazione"
  },
  {
   "emoji": "<:pl_sicurezza:1579908107578900660>",
   "label": "3. Sicurezza dell'account"
  },
  {
   "emoji": "<:pl_cerca:1579907950972240022>",
   "label": "4. Cercare un professionista"
  },
  {
   "emoji": "<:pl_servizi:1579908203133673534>",
   "label": "5. Offrire i tuoi servizi"
  },
  {
   "emoji": "<:pl_minecraft:1579908174713069758>",
   "label": "6. Verifica Minecraft"
  },
  {
   "emoji": "<:pl_collab:1579908212457734145>",
   "label": "7. Collaborazioni e recensioni"
  },
  {
   "emoji": "<:pl_pagamenti:1579908097743528008>",
   "label": "8. Pagamenti e truffe"
  },
  {
   "emoji": "<:pl_sanzioni:1579908241436188884>",
   "label": "9. Segnalazioni, sanzioni e ricorsi"
  },
  {
   "emoji": "<:pl_discord:1579908281437261885>",
   "label": "10. Il server Discord"
  },
  {
   "emoji": "<:pl_contatti:1579908291843326134>",
   "label": "11. Contatti e supporto"
  }
 ]
};
const GUILD = '1579490141641113661';
const CH = { generale:'1579490142698209391', benvenuto:'1579490142220066989', wiki:'1579494788233691277', ticket:'1579494773155430480', staff:'1579494802402058250', cerco:'1579494884862066770', offro:'1579494904965632191', verifica:'1579490142220066991', regole:'1579490423276310690', annunci:'1579490142220066990' };
const WIKI_PANEL='1579903898666274827';
const STAFF_ROLE_NAMES = ['Admin','Moderatori'];
const IMG = 'https://raw.githubusercontent.com/XxTh3CreepxX/XxTh3CreepxX/2f3bfefb907a79fab9176849c8ef3c1f0ac45035/discord-assets/';
const ICON = IMG+'icon512.png';
const GREEN=0x118a4f, GOLD=0xf0c64a, RED=0xe5484d, DARK=0x2b2d31;
const API='https://discord.com/api/v10';
const EPH=64;
const AUTHOR={name:'Pluginista',icon_url:ICON};
const FOOT=t=>({text:'Pluginista · '+t,icon_url:ICON});

// ---------- utilità ----------
const json=o=>new Response(JSON.stringify(o),{headers:{'Content-Type':'application/json'}});
const site=env=>(env.SITE_URL||'https://pluginista.it').replace(/\/+$/,'');
function hex(s){const b=new Uint8Array(s.length/2);for(let i=0;i<b.length;i++)b[i]=parseInt(s.substr(i*2,2),16);return b;}
async function verifySig(req,body,env){
  const sig=req.headers.get('X-Signature-Ed25519'),ts=req.headers.get('X-Signature-Timestamp');
  if(!sig||!ts||!/^[0-9a-f]{128}$/i.test(sig))return false;
  const key=await crypto.subtle.importKey('raw',hex(env.DISCORD_PUBLIC_KEY),{name:'Ed25519'},false,['verify']);
  return crypto.subtle.verify('Ed25519',key,hex(sig),new TextEncoder().encode(ts+body));
}
const reply=(data,ephemeral=true)=>json({type:4,data:ephemeral?{...data,flags:EPH}:data});
const update=data=>json({type:7,data});
const em=x=>{const m=/^<:(\w+):(\d+)>$/.exec(x);return m?{name:m[1],id:m[2]}:{name:x};};
const linkBtn=(label,url,emoji)=>({type:2,style:5,label,url,...(emoji?{emoji:em(emoji)}:{})});
const row=(...c)=>({type:1,components:c});
const opt=(it,name)=>(it.data.options||[]).find(o=>o.name===name)?.value;
const cut=(s,n)=>(s=String(s??''),s.length>n?s.slice(0,n-1)+'…':s);
const clean=s=>String(s??'').replace(/@(everyone|here)/g,'@​$1').replace(/<@&?\d+>/g,'[menzione]');
const roleName=r=>r==='DEVELOPER'?'Developer':r==='PLUGINNER'?'Pluginner':r;
const stars=r=>r==null?'Nessun voto':'★'.repeat(Math.round(r))+'☆'.repeat(5-Math.round(r))+` **${r.toFixed(1).replace('.',',')}**`;
const head=p=>p.minecraftVerified&&p.minecraftUuid?`https://mc-heads.net/avatar/${p.minecraftUuid}/128`:ICON;
async function editOriginal(env,token,data){
  return fetch(`${API}/webhooks/${env.APPLICATION_ID}/${token}/messages/@original`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
}
async function bot(env,path,method='GET',body){
  return fetch(API+path,{method,headers:{'Authorization':'Bot '+env.BOT_TOKEN,'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined});
}
async function siteJson(env,path,ms=2500){
  const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),ms);
  try{const r=await fetch(site(env)+path,{signal:ctl.signal,headers:{'Accept':'application/json','User-Agent':'PluginistaDiscordBot/1.0'}});
    const ct=r.headers.get('content-type')||'';if(!ct.includes('application/json'))return {offline:true,status:r.status};
    return {ok:r.ok,status:r.status,data:await r.json()};}
  catch(e){return {offline:true,error:String(e)}}finally{clearTimeout(t)}
}
const offlineEmbed=env=>({author:AUTHOR,color:GOLD,title:'<:pl_avviso:1579908136524054648> Il sito non è ancora online',description:`Questa funzione legge i dati in tempo reale da **${site(env).replace('https://','')}**, che non è ancora pubblicato.\nTorna appena lo annunciamo in <#${CH.annunci}>!`,image:{url:IMG+'bot-stato-ko.png'},footer:FOOT('dati in tempo reale')});

// ---------- staff ----------
let staffCache=null;
async function staffRoleIds(env){
  if(staffCache&&Date.now()-staffCache.t<600000)return staffCache.ids;
  const r=await bot(env,`/guilds/${GUILD}/roles`);if(!r.ok)return staffCache?.ids||[];
  const roles=await r.json();const ids=roles.filter(x=>STAFF_ROLE_NAMES.includes(x.name)).map(x=>({id:x.id,name:x.name}));
  staffCache={t:Date.now(),ids};return ids;
}
async function staffCard(env,userId,member,user){
  const ids=await staffRoleIds(env);
  const roles=member?.roles||[];const has=ids.filter(r=>roles.includes(r.id));
  const name=member?.nick||user?.global_name||user?.username||'utente';
  if(has.length) return {embeds:[{author:AUTHOR,color:GREEN,title:'<:pl_ok:1579908116995121224> È dello staff ufficiale',description:`<@${userId}> ha il ruolo **${has.map(r=>r.name).join(', ')}** su questo server.\n\nAnche lo staff vero **non ti chiederà mai soldi**, password o codici, e non scrive per primo in privato.`,thumbnail:{url:user?.avatar?`https://cdn.discordapp.com/avatars/${userId}/${user.avatar}.png?size=128`:ICON},image:{url:IMG+'bot-staff-ok.png'},footer:FOOT('verifica staff')}]};
  return {embeds:[{author:AUTHOR,color:RED,title:'<:pl_no:1579908126688415965> NON è dello staff',description:`**${cut(clean(name),60)}** (<@${userId}>) **non** ha ruoli dello staff su questo server.\n\nSe dice di essere dello staff di Pluginista, ti chiede soldi o vende "salti di coda", è una truffa: non pagare e segnalalo.`,thumbnail:{url:user?.avatar?`https://cdn.discordapp.com/avatars/${userId}/${user.avatar}.png?size=128`:ICON},image:{url:IMG+'bot-staff-no.png'},footer:FOOT('verifica staff')}],components:[row({type:2,style:4,custom_id:'scam:open',label:'Segnala una truffa',emoji:em('<:pl_truffa:1579907999164534864>')},linkBtn('Come riconoscere lo staff',`https://discord.com/channels/${GUILD}/${CH.verifica}`,'<:pl_staff:1579907978725818541>'))]};
}
async function isStaff(env,member){const ids=await staffRoleIds(env);return (member?.roles||[]).some(r=>ids.some(x=>x.id===r));}

// ---------- wiki ----------
const PAGES=[WIKI.index,...WIKI.embeds];
// Capitoli a colonne (campi affiancati) invece di un elenco fitto: più spazio tra le emoji.
const chapterFields=()=>WIKI.chapters.map((c,k)=>({name:`${c.emoji} ${c.label.replace(/^\d+\.\s*/,'')}`,value:`Capitolo ${k+1} · ${WIKI.embeds[k].fields.length} domande`,inline:true}));
const wikiIndex=()=>({...WIKI.index,description:'Tutte le risposte su sito, account, sicurezza, pagamenti e server, divise in **'+WIKI.chapters.length+' capitoli**.\nUsa le frecce o il menu qui sotto per cambiare pagina.',fields:chapterFields()});
function wikiPage(i){
  i=Math.max(0,Math.min(PAGES.length-1,i));
  const e=i===0?wikiIndex():JSON.parse(JSON.stringify(PAGES[i]));
  e.footer=FOOT(`wiki · pagina ${i+1} di ${PAGES.length}`);e.author=AUTHOR;
  return {embeds:[e],components:[
    row({type:3,custom_id:'wiki:sel',placeholder:'Vai a un capitolo…',options:[{label:'Indice',value:'0',emoji:em('<:pl_wiki:1579907931875573831>'),default:i===0},...WIKI.chapters.map((c,k)=>({label:c.label,value:String(k+1),emoji:em(c.emoji),default:i===k+1}))]}),
    row({type:2,style:2,custom_id:'wiki:home',emoji:em('<:pl_wiki:1579907931875573831>'),label:'Indice',disabled:i===0},{type:2,style:1,custom_id:'wiki:prev:'+(i-1),emoji:em('<:pl_indietro:1579908155973046332>'),label:'Indietro',disabled:i===0},{type:2,style:1,custom_id:'wiki:next:'+(i+1),emoji:em('<:pl_avanti:1579908146611359774>'),label:'Avanti',disabled:i===PAGES.length-1},linkBtn('Apri un ticket',`https://discord.com/channels/${GUILD}/${CH.ticket}`,'<:pl_ticket:1579908008547197068>'))]};
}

// ---------- ricerca ----------
const PER=4;
function encSearch(s){return ['s',s.i,s.role[0],s.service==='Tutti'?'T':s.service==='Gratuito'?'G':'P',s.av?1:0,cut(s.q,50).replace(/\|/g,' ')].join('|');}
function decSearch(id){const [,i,r,sv,av,...q]=id.split('|');return {i:+i||0,role:r==='D'?'DEVELOPER':r==='P'?'PLUGINNER':'Tutti',service:sv==='G'?'Gratuito':sv==='P'?'A pagamento':'Tutti',av:av==='1',q:q.join('|')};}
async function searchView(env,s){
  const off=Math.floor(s.i/12)*12;
  const p=new URLSearchParams({q:s.q,role:s.role,service:s.service,excludeUnavailable:String(s.av),offset:String(off)});
  const r=await siteJson(env,'/api/directory?'+p);
  if(r.offline)return {embeds:[offlineEmbed(env)],components:[]};
  if(!r.ok)return {embeds:[{author:AUTHOR,color:RED,title:'Ricerca non disponibile',description:cut(r.data?.error||'Riprova tra poco.',300),footer:FOOT('ricerca')}],components:[]};
  const {items=[],total=0,usingDemoData}=r.data;
  const filt=[s.role!=='Tutti'?roleName(s.role):null,s.service!=='Tutti'?s.service:null,s.av?'solo disponibili':null,s.q?`"${cut(s.q,40)}"`:null].filter(Boolean).join(' · ')||'tutti i professionisti';
  const head0={author:AUTHOR,color:GREEN,title:`<:pl_cerca:1579907950972240022> ${total} risultat${total===1?'o':'i'}`,description:`Filtri: ${filt}${usingDemoData?'\n*Dati dimostrativi: il sito non ha ancora professionisti reali.*':''}`,image:{url:IMG+'bot-cerca.png'}};
  if(!total)return {embeds:[{...head0,description:head0.description+'\n\nNessun professionista trovato. Prova con meno filtri o apri un post in <#'+CH.cerco+'>.'}],components:[row(linkBtn('Apri la ricerca sul sito',site(env)+'/cerca','<:pl_sito:1579908067582279760>'))]};
  const local=s.i-off;const slice=items.slice(local,local+PER);
  const cards=slice.map(pr=>({color:pr.boosted?GOLD:GREEN,author:{name:`${cut(pr.displayName,40)} · ${roleName(pr.role)}`,icon_url:head(pr),url:site(env)+'/profilo/'+encodeURIComponent(pr.username)},
    description:[stars(pr.rating)+` · ${pr.reviewCount} recension${pr.reviewCount===1?'e':'i'} · ${pr.collaborations} collaborazion${pr.collaborations===1?'e':'i'}`,
      `${pr.availability==='AVAILABLE'&&!pr.underReview?'<:pl_online:1579908025727193218> Disponibile':'<:pl_offline:1579908047122210988> Non disponibile'} · ${pr.compensationType==='VOLUNTEER'?'<:pl_gratis:1579908301146300528> Gratis':'<:pl_pagamenti:1579908097743528008> A pagamento'}${pr.minecraftVerified?' · <:pl_minecraft:1579908174713069758> Minecraft verificato':''}`,
      (pr.badges||[]).length?'<:pl_badge:1579908232011587735> '+pr.badges.map(b=>b.name).join(', '):null,
      (pr.tags||[]).length?'`'+pr.tags.slice(0,6).map(t=>cut(t,20)).join('` `')+'`':null].filter(Boolean).join('\n'),
    thumbnail:{url:head(pr)}}));
  cards[cards.length-1].footer=FOOT(`risultati ${s.i+1}-${s.i+slice.length} di ${total} · in tempo reale`);
  const prev={...s,i:Math.max(0,s.i-PER)},next={...s,i:s.i+PER};
  return {embeds:[head0,...cards],components:[
    row({type:2,style:1,custom_id:encSearch(prev),emoji:em('<:pl_indietro:1579908155973046332>'),label:'Indietro',disabled:s.i===0},{type:2,style:1,custom_id:encSearch(next),emoji:em('<:pl_avanti:1579908146611359774>'),label:'Avanti',disabled:s.i+PER>=total},linkBtn('Apri sul sito',site(env)+'/cerca?'+new URLSearchParams({q:s.q}),'<:pl_sito:1579908067582279760>')),
    row(...slice.slice(0,4).map(pr=>linkBtn(cut('Profilo di '+pr.displayName,80),site(env)+'/profilo/'+encodeURIComponent(pr.username),'<:pl_profilo:1579907960241393804>')))]};
}
async function profileView(env,name){
  const r=await siteJson(env,'/api/directory?'+new URLSearchParams({q:name,role:'Tutti',service:'Tutti',excludeUnavailable:'false',offset:'0'}));
  if(r.offline)return {embeds:[offlineEmbed(env)]};
  if(!r.ok)return {embeds:[{author:AUTHOR,color:RED,title:'Profilo non disponibile',description:'Riprova tra poco.'}]};
  const items=r.data.items||[];const n=name.trim().toLowerCase();
  const pr=items.find(x=>x.usernameNormalized===n||x.username.toLowerCase()===n||x.displayName.toLowerCase()===n);
  if(!pr)return {embeds:[{author:AUTHOR,color:GOLD,title:'<:pl_cerca:1579907950972240022> Profilo non trovato',description:`Nessun professionista pubblicato con il nome **${cut(clean(name),40)}**.`+(items.length?'\nForse cercavi: '+items.slice(0,5).map(x=>`**${cut(x.displayName,30)}**`).join(', '):''),footer:FOOT('profili')}]};
  const url=site(env)+'/profilo/'+encodeURIComponent(pr.username);
  return {embeds:[{author:AUTHOR,color:pr.boosted?GOLD:GREEN,title:`${cut(pr.displayName,60)}`,url,description:`**${roleName(pr.role)}**${pr.isAdmin?' · <:pl_staff:1579907978725818541> Staff Pluginista':''}${pr.minecraftVerified?' · <:pl_minecraft:1579908174713069758> Minecraft verificato':''}`,
    thumbnail:{url:head(pr)},
    fields:[{name:'<:pl_stella:1579908222846767254> Valutazione',value:stars(pr.rating)+`\n${pr.reviewCount} recension${pr.reviewCount===1?'e':'i'}`,inline:true},{name:'<:pl_collab:1579908212457734145> Collaborazioni',value:`**${pr.collaborations}** completate`,inline:true},{name:'<:pl_calendario:1579908320049766461> Disponibilità',value:pr.availability==='AVAILABLE'&&!pr.underReview?'<:pl_online:1579908025727193218> Disponibile':'<:pl_offline:1579908047122210988> Non disponibile',inline:true},
      {name:'<:pl_pagamenti:1579908097743528008> Compenso',value:pr.compensationType==='VOLUNTEER'?'Gratis':'A pagamento',inline:true},{name:'<:pl_badge:1579908232011587735> Badge',value:(pr.badges||[]).length?pr.badges.map(b=>b.name).join('\n'):'Nessuno',inline:true},
      {name:'<:pl_tag:1579908329139081298> Competenze',value:(pr.tags||[]).length?'`'+pr.tags.slice(0,12).map(t=>cut(t,24)).join('` `')+'`':'Non indicate',inline:false}],
    footer:FOOT('dati in tempo reale dal sito')}],
    components:[row(linkBtn('Apri il profilo e invia una richiesta',url,'<:pl_sito:1579908067582279760>'),linkBtn('Pagare in sicurezza',site(env)+'/canali-ufficiali','<:pl_staff:1579907978725818541>'))]};
}

// ---------- contenuti statici ----------
const TEMPLATES={
 cerco:'Cosa mi serve: \nTipo: plugin / sviluppo / configurazione server / network\nVersione e piattaforma: es. Paper 1.21, Velocity\nDettagli tecnici: \nBudget: cifra in € oppure da concordare\nScadenza: \nCome contattarmi: risposte nel post / messaggio privato',
 offro:'Servizio offerto: \nTipo: plugin / sviluppo / configurazione server / network\nCompetenze e tecnologie: es. Java, Paper, Velocity, MySQL\nEsperienza: \nPortfolio: link GitHub o esempi di lavori\nPrezzi indicativi: \nTempi medi: \nProfilo Pluginista: link (se ce l\'hai)\nCome contattarmi: risposte nel post / messaggio privato'};
function templateView(kind){
  const c=kind==='offro';
  return {embeds:[{author:AUTHOR,color:GREEN,title:c?'<:pl_servizi:1579908203133673534> Modello per offrire servizi':'<:pl_cerca:1579907950972240022> Modello per cercare un professionista',description:`Copia il testo qui sotto, compilalo e incollalo in un nuovo post di <#${c?CH.offro:CH.cerco}>. Scegli il tag **Pluginner** o **Developer**.\n\`\`\`\n${TEMPLATES[c?'offro':'cerco']}\n\`\`\``+(c?'':'\nQuando hai trovato chi cercavi, aggiungi il tag **<:pl_ok:1579908116995121224> Trovato**.'),image:{url:IMG+(c?'offro.png':'cerco.png')},footer:FOOT('solo lavori tecnici: niente build né grafiche')}],
   components:[row(linkBtn(c?'Vai a offro-servizi':'Vai a cerco-professionista',`https://discord.com/channels/${GUILD}/${c?CH.offro:CH.cerco}`,c?'<:pl_servizi:1579908203133673534>':'<:pl_cerca:1579907950972240022>'),{type:2,style:2,custom_id:'tpl:'+(c?'cerco':'offro'),label:c?'Modello per cercare':'Modello per offrire',emoji:em('<:pl_modello:1579908088180248607>')})]};
}
const safetyView=env=>({embeds:[{author:AUTHOR,color:GOLD,title:'<:pl_staff:1579907978725818541> Pagare in sicurezza',description:'Pluginista **non gestisce pagamenti né chat**: gli accordi sono tra te e il professionista. Segui questi consigli:',fields:[
  {name:'1️⃣ Controlla chi hai davanti',value:'Guarda recensioni, collaborazioni completate, portfolio e badge sul profilo del sito.'},
  {name:'2️⃣ Metti tutto per scritto',value:'Cosa è incluso, tempi, prezzo, revisioni e cosa succede se il lavoro non va bene.'},
  {name:'3️⃣ Paga a tappe',value:'Mai tutto in anticipo a uno sconosciuto. Meglio un acconto e il resto a consegna.'},
  {name:'4️⃣ Non dare accessi inutili',value:'Niente password del tuo account, codici o accesso completo al server se non serve.'},
  {name:'5️⃣ Sei minorenne?',value:'Non pagare nessuno senza l\'aiuto di un adulto.'},
  {name:'<:pl_segnala:1579908252014219344> Campanelli d\'allarme',value:'Fretta, prezzi troppo bassi, richieste di pagare con gift card o crypto, "staff" che vende salti di coda o badge.'}],
  image:{url:IMG+'verifica-staff.png'},footer:FOOT('lo staff non chiede mai soldi')}],components:[row({type:2,style:4,custom_id:'scam:open',label:'Segnala una truffa',emoji:em('<:pl_truffa:1579907999164534864>')},linkBtn('Canali ufficiali',site(env)+'/canali-ufficiali','<:pl_link:1579908057637326969>'))]});
const officialView=env=>({embeds:[{author:AUTHOR,color:GREEN,title:'<:pl_link:1579908057637326969> Canali ufficiali di Pluginista',description:'Solo questi sono nostri. Tutto il resto, anche se usa il nome o il logo Pluginista, **non è ufficiale**.',fields:[
  {name:'<:pl_sito:1579908067582279760> Sito',value:site(env).replace('https://','')},{name:'<:pl_discord:1579908281437261885> Discord',value:'Questo server (invito: discord.gg/63azd8FHTb)'},{name:'<:pl_contatti:1579908291843326134> Email',value:'support@pluginista.it · privacy@pluginista.it\nSolo dal dominio @pluginista.it, mai da Gmail o altri.'},
  {name:'<:pl_staff:1579907978725818541> Ricorda',value:'Lo staff non chiede mai soldi, non vende salti di coda o badge e non scrive per primo in privato.'}],image:{url:IMG+'verifica-staff.png'},footer:FOOT('canali ufficiali')}],components:[row(linkBtn('Pagina Canali ufficiali',site(env)+'/canali-ufficiali','<:pl_sito:1579908067582279760>'),{type:2,style:2,custom_id:'staff:how',label:'Verifica uno staff',emoji:em('<:pl_staff:1579907978725818541>')})]});
const linksView=env=>({embeds:[{author:AUTHOR,color:GREEN,title:'<:pl_sito:1579908067582279760> Collegamenti rapidi',description:'Le pagine più utili del sito Pluginista.',image:{url:IMG+'benvenuto.png'},footer:FOOT('collegamenti')}],components:[
  row(linkBtn('Cerca professionisti',site(env)+'/cerca','<:pl_cerca:1579907950972240022>'),linkBtn('Come funziona',site(env)+'/come-funziona','<:pl_domanda:1579907941329277030>'),linkBtn('Registrati',site(env)+'/registrazione','<:pl_profilo:1579907960241393804>')),
  row(linkBtn('Regole',site(env)+'/regole','<:pl_regole:1579908348713640056>'),linkBtn('Canali ufficiali',site(env)+'/canali-ufficiali','<:pl_staff:1579907978725818541>'),linkBtn('Privacy',site(env)+'/privacy','<:pl_lucchetto:1579908369865637970>'),linkBtn('Termini',site(env)+'/termini','📄'))]});
const COMMANDS=[
 ['cerca','<:pl_cerca:1579907950972240022>','Cerca pluginner e developer sul sito, in tempo reale'],['profilo','<:pl_profilo:1579907960241393804>','Mostra la scheda di un professionista del sito'],
 ['verifica-staff','<:pl_staff:1579907978725818541>','Controlla se una persona è davvero dello staff'],['segnala-truffa','<:pl_truffa:1579907999164534864>','Segnala una truffa o un finto staff'],
 ['stato','<:pl_stato:1579908338353832097>','Controlla se il sito è online'],['wiki','<:pl_wiki:1579907931875573831>','Sfoglia le domande frequenti'],['modello','<:pl_modello:1579908088180248607>','Il modello per i post di cerco e offro'],
 ['sicurezza','<:pl_pagamenti:1579908097743528008>','Consigli per pagare in sicurezza'],['canali-ufficiali','<:pl_link:1579908057637326969>','I soli canali ufficiali di Pluginista'],['link','<:pl_sito:1579908067582279760>','Collegamenti rapidi al sito'],['comandi','<:pl_bot:1579908077552017408>','Questo elenco']];
const helpView=()=>({embeds:[{author:AUTHOR,color:GREEN,title:'<:pl_bot:1579908077552017408> Comandi del bot Pluginista',description:'Scrivi **/** nella chat e scegli un comando. Le risposte le vedi solo tu.',fields:[...COMMANDS.map(([n,e,d])=>({name:`${e} /${n}`,value:d,inline:true})),{name:'<:pl_staff:1579907978725818541> Verifica staff',value:'Tasto destro su un utente → *App*',inline:true},{name:'<:pl_segnala:1579908252014219344> Segnala allo staff',value:'Tasto destro su un messaggio → *App*',inline:true}],image:{url:IMG+'bot-comandi.png'},footer:FOOT('bot ufficiale')}]});

// ---------- segnalazioni ----------
const scamModal=()=>({type:9,data:{custom_id:'scam:submit',title:'Segnala una truffa',components:[
  row({type:4,custom_id:'who',label:'Chi è? (nome utente, link o numero)',style:1,max_length:120,required:true}),
  row({type:4,custom_id:'where',label:'Dove ti ha contattato?',style:1,max_length:100,required:true,placeholder:'Es. Discord in privato, Telegram, Instagram'}),
  row({type:4,custom_id:'what',label:'Cosa è successo?',style:2,max_length:1000,required:true,placeholder:'Cosa ti ha chiesto, quanto, quando. Non scrivere password o codici.'}),
  row({type:4,custom_id:'paid',label:'Hai già pagato? Quanto?',style:1,max_length:60,required:false})]}});
const val=(it,id)=>{for(const r of it.data.components||[])for(const c of r.components||[])if(c.custom_id===id)return c.value;return '';};
async function postStaff(env,embed,components){
  const r=await bot(env,`/channels/${CH.staff}/messages`,'POST',{embeds:[embed],components,allowed_mentions:{parse:[]}});return r.ok;
}
const staffButtons=()=>[row({type:2,style:1,custom_id:'rep:take',label:'Presa in carico',emoji:em('<:pl_presa:1579908261287829596>')},{type:2,style:3,custom_id:'rep:done',label:'Risolta',emoji:em('<:pl_ok:1579908116995121224>')})];

// ---------- comandi ----------
async function onCommand(it,env,ctx){
  const n=it.data.name;const user=it.member?.user||it.user;
  if(it.data.type===2){ // menu utente
    const id=it.data.target_id;return reply(await staffCard(env,id,it.data.resolved?.members?.[id],it.data.resolved?.users?.[id]));
  }
  if(it.data.type===3){ // menu messaggio
    const m=it.data.resolved?.messages?.[it.data.target_id];
    return json({type:9,data:{custom_id:`msgrep:${it.channel_id}:${it.data.target_id}:${m?.author?.id||'0'}`,title:'Segnala allo staff',components:[row({type:4,custom_id:'why',label:'Perché lo segnali?',style:2,max_length:500,required:true})]}});
  }
  switch(n){
    case 'comandi': return reply(helpView());
    case 'wiki': return reply(wikiPage(0));
    case 'modello': return reply(templateView(opt(it,'tipo')||'cerco'));
    case 'sicurezza': return reply(safetyView(env));
    case 'canali-ufficiali': return reply(officialView(env));
    case 'link': return reply(linksView(env));
    case 'segnala-truffa': return json(scamModal());
    case 'verifica-staff': {const id=opt(it,'utente');return reply(await staffCard(env,id,it.data.resolved?.members?.[id],it.data.resolved?.users?.[id]));}
    case 'stato': {
      ctx.waitUntil((async()=>{const t0=Date.now();const r=await siteJson(env,'/api/health',4000);const ms=Date.now()-t0;
        const ok=r.ok&&r.data?.status==='ok';
        const e=r.offline?offlineEmbed(env):{author:AUTHOR,color:ok?GREEN:RED,title:ok?'<:pl_online:1579908025727193218> Sito online':'<:pl_offline:1579908047122210988> Sito con problemi',description:ok?'Il sito e il database rispondono correttamente.':'Il sito risponde ma qualcosa non va. Lo staff è già al lavoro: riprova tra qualche minuto.',
          fields:[{name:'⏱️ Tempo di risposta',value:`${ms} ms`,inline:true},{name:'🗄️ Database',value:r.data?.checks?.database==='ok'?'OK':'Non disponibile',inline:true},{name:'🕒 Controllato',value:`<t:${Math.floor(Date.now()/1000)}:R>`,inline:true}],
          image:{url:IMG+(ok?'bot-stato-ok.png':'bot-stato-ko.png')},footer:FOOT('stato in tempo reale')};
        await editOriginal(env,it.token,{embeds:[e],components:[row(linkBtn('Apri il sito',site(env),'<:pl_sito:1579908067582279760>'))]});})());
      return json({type:5,data:{flags:EPH}});
    }
    case 'cerca': {
      const s={i:0,q:String(opt(it,'testo')||'').slice(0,80),role:opt(it,'ruolo')||'Tutti',service:opt(it,'compenso')||'Tutti',av:!!opt(it,'solo_disponibili')};
      ctx.waitUntil((async()=>{await editOriginal(env,it.token,await searchView(env,s));})());
      return json({type:5,data:{flags:EPH}});
    }
    case 'profilo': {
      const name=String(opt(it,'nome')||'');
      ctx.waitUntil((async()=>{await editOriginal(env,it.token,await profileView(env,name));})());
      return json({type:5,data:{flags:EPH}});
    }
  }
  return reply({content:'Comando non riconosciuto. Usa **/comandi**.'});
}
async function onAutocomplete(it,env){
  const focused=(it.data.options||[]).find(o=>o.focused);const q=String(focused?.value||'').trim();
  if(!q)return json({type:8,data:{choices:[]}});
  const r=await siteJson(env,'/api/directory?'+new URLSearchParams({q,role:'Tutti',service:'Tutti',excludeUnavailable:'false',offset:'0'}),1800);
  const items=r.ok?(r.data.items||[]):[];
  return json({type:8,data:{choices:items.slice(0,25).map(x=>({name:cut(`${x.displayName} · ${roleName(x.role)}`,100),value:cut(x.username,100)}))}});
}
async function onComponent(it,env,ctx){
  const id=it.data.custom_id;const user=it.member?.user||it.user;
  if(id==='wiki:open')return reply(wikiPage(0));
  if(id==='wiki:sel')return update(wikiPage(parseInt(it.data.values[0],10)||0));
  if(id==='wiki:home')return update(wikiPage(0));
  if(/^wiki:(prev|next):\d+$/.test(id))return update(wikiPage(parseInt(id.split(':')[2],10)));
  if(id.startsWith('tpl:'))return update(templateView(id.slice(4)));
  if(id==='scam:open')return json(scamModal());
  if(id==='staff:how')return reply({embeds:[{author:AUTHOR,color:GREEN,title:'<:pl_staff:1579907978725818541> Come verificare uno staff',description:'Scrivi **/verifica-staff** e scegli la persona, oppure fai **tasto destro** sul suo nome → *App* → *Verifica staff*.',footer:FOOT('verifica staff')}]});
  if(id.startsWith('s|')){
    const s=decSearch(id);
    ctx.waitUntil((async()=>{await editOriginal(env,it.token,await searchView(env,s));})());
    return json({type:6});
  }
  if(id==='rep:take'||id==='rep:done'){
    if(!(await isStaff(env,it.member)))return reply({content:'Solo lo staff può gestire le segnalazioni.'});
    const e={...it.message.embeds[0]};const done=id==='rep:done';
    e.color=done?GREEN:GOLD;e.fields=[...(e.fields||[]).filter(f=>f.name!=='<:pl_tag:1579908329139081298> Stato'),{name:'<:pl_tag:1579908329139081298> Stato',value:done?`<:pl_ok:1579908116995121224> Risolta da <@${user.id}> <t:${Math.floor(Date.now()/1000)}:R>`:`<:pl_presa:1579908261287829596> Presa in carico da <@${user.id}> <t:${Math.floor(Date.now()/1000)}:R>`}];
    return update({embeds:[e],components:done?[]:[row({type:2,style:3,custom_id:'rep:done',label:'Risolta',emoji:em('<:pl_ok:1579908116995121224>')})],allowed_mentions:{parse:[]}});
  }
  return reply({content:'Questo pulsante non è più attivo.'});
}
async function onModal(it,env){
  const user=it.member?.user||it.user;const id=it.data.custom_id;
  if(id==='scam:submit'){
    const ok=await postStaff(env,{author:{name:'Nuova segnalazione di truffa',icon_url:ICON},color:RED,
      fields:[{name:'<:pl_profilo:1579907960241393804> Segnalato',value:cut(clean(val(it,'who')),1000)||'-'},{name:'📍 Dove',value:cut(clean(val(it,'where')),1000)||'-'},{name:'<:pl_modello:1579908088180248607> Cosa è successo',value:cut(clean(val(it,'what')),1000)||'-'},{name:'<:pl_pagamenti:1579908097743528008> Ha pagato',value:cut(clean(val(it,'paid')),200)||'Non indicato'},{name:'<:pl_presa:1579908261287829596> Da',value:`<@${user.id}> (${cut(user.username,40)})`}],
      timestamp:new Date().toISOString(),footer:FOOT('segnalazione dal bot')},staffButtons());
    return reply({embeds:[{author:AUTHOR,color:ok?GREEN:RED,title:ok?'<:pl_ok:1579908116995121224> Segnalazione inviata allo staff':'<:pl_avviso:1579908136524054648> Segnalazione non inviata',description:ok?'Grazie! Lo staff la controlla il prima possibile.\n\n**Non rispondere** a chi ti ha chiesto soldi e non pagare nulla. Se hai già pagato, conserva gli screenshot e parlane con un adulto se sei minorenne.':'Qualcosa è andato storto. Apri un ticket in <#'+CH.ticket+'> o scrivi a support@pluginista.it.',image:{url:IMG+'segnala-truffe.png'},footer:FOOT('lo staff non chiede mai soldi')}],components:[row(linkBtn('Segnala anche sul sito',site(env)+'/canali-ufficiali','<:pl_sito:1579908067582279760>'))]});
  }
  if(id.startsWith('msgrep:')){
    const [,ch,msg,author]=id.split(':');
    const ok=await postStaff(env,{author:{name:'Messaggio segnalato',icon_url:ICON},color:GOLD,description:`[Vai al messaggio](https://discord.com/channels/${GUILD}/${ch}/${msg}) in <#${ch}>`,
      fields:[{name:'✍️ Autore',value:author!=='0'?`<@${author}>`:'Sconosciuto',inline:true},{name:'<:pl_presa:1579908261287829596> Segnalato da',value:`<@${user.id}>`,inline:true},{name:'<:pl_domanda:1579907941329277030> Motivo',value:cut(clean(val(it,'why')),1000)||'-'}],timestamp:new Date().toISOString(),footer:FOOT('segnalazione dal bot')},staffButtons());
    return reply({content:ok?'<:pl_ok:1579908116995121224> Grazie, lo staff è stato avvisato.':'<:pl_avviso:1579908136524054648> Non sono riuscito ad avvisare lo staff. Apri un ticket in <#'+CH.ticket+'>.'});
  }
  return reply({content:'Modulo non riconosciuto.'});
}

// ---------- registrazione comandi e pannello ----------
const SLASH=[
 {name:'comandi',description:'Elenco dei comandi del bot Pluginista'},
 {name:'wiki',description:'Sfoglia le domande frequenti di Pluginista'},
 {name:'cerca',description:'Cerca pluginner e developer sul sito Pluginista',options:[
   {type:3,name:'testo',description:'Cosa cerchi (es. economia, velocity, mysql)',max_length:80},
   {type:3,name:'ruolo',description:'Pluginner o Developer',choices:[{name:'Tutti',value:'Tutti'},{name:'Developer',value:'DEVELOPER'},{name:'Pluginner',value:'PLUGINNER'}]},
   {type:3,name:'compenso',description:'Gratis o a pagamento',choices:[{name:'Tutti',value:'Tutti'},{name:'Gratis',value:'Gratuito'},{name:'A pagamento',value:'A pagamento'}]},
   {type:5,name:'solo_disponibili',description:'Mostra solo chi è disponibile ora'}]},
 {name:'profilo',description:'Mostra la scheda di un professionista del sito',options:[{type:3,name:'nome',description:'Nome utente sul sito',required:true,autocomplete:true,max_length:60}]},
 {name:'verifica-staff',description:'Controlla se una persona è davvero dello staff di Pluginista',options:[{type:6,name:'utente',description:'La persona da controllare',required:true}]},
 {name:'segnala-truffa',description:'Segnala allo staff una truffa o un finto staff'},
 {name:'stato',description:'Controlla se il sito Pluginista è online'},
 {name:'modello',description:'Il modello da copiare per i post nei forum',options:[{type:3,name:'tipo',description:'Cerchi o offri?',required:true,choices:[{name:'Cerco un professionista',value:'cerco'},{name:'Offro i miei servizi',value:'offro'}]}]},
 {name:'sicurezza',description:'Consigli per pagare in sicurezza'},
 {name:'canali-ufficiali',description:'I soli canali ufficiali di Pluginista'},
 {name:'link',description:'Collegamenti rapidi al sito Pluginista'},
 {name:'Verifica staff',type:2},
 {name:'Segnala allo staff',type:3}];
async function setup(env){
  const out=[];
  let r=await bot(env,`/applications/${env.APPLICATION_ID}/guilds/${GUILD}/commands`,'PUT',SLASH);out.push('Comandi: '+r.status+(r.ok?' OK':' '+(await r.text()).slice(0,300)));
  const panel={embeds:[{...WIKI.index,author:AUTHOR,description:'Tutte le risposte su sito, account, sicurezza, pagamenti e server, in **'+WIKI.chapters.length+' capitoli**.\n\nPremi **<:pl_wiki:1579907931875573831> Sfoglia la wiki**: si apre una copia solo per te, con le frecce e il menu dei capitoli.\nNon trovi la tua risposta? Apri un ticket in <#'+CH.ticket+'>.',fields:chapterFields(),image:{url:IMG+'faq.png'},footer:FOOT('wiki')}],
    components:[row({type:2,style:3,custom_id:'wiki:open',emoji:em('<:pl_wiki:1579907931875573831>'),label:'Sfoglia la wiki'},{type:2,style:2,custom_id:'scam:open',emoji:em('<:pl_truffa:1579907999164534864>'),label:'Segnala una truffa'},linkBtn('Apri un ticket',`https://discord.com/channels/${GUILD}/${CH.ticket}`,'<:pl_ticket:1579908008547197068>'))]};
  // Il pannello fissato esiste già: lo aggiorno. Se è stato cancellato ne pubblico uno nuovo.
  r=await bot(env,`/channels/${CH.wiki}/messages/${WIKI_PANEL}`,'PATCH',panel);
  if(r.status===404)r=await bot(env,`/channels/${CH.wiki}/messages`,'POST',panel);
  const j=await r.json().catch(()=>({}));out.push('Pannello wiki: '+r.status+(r.ok?' OK id '+j.id:' '+JSON.stringify(j).slice(0,300)));
  return out.join('\n');
}

// ---------- messaggi fissi dei canali (pubblicati dal bot, aggiornabili con /canali) ----------
const BANNER=n=>({color:GREEN,image:{url:IMG+n+'.png'}});
const CHANNEL_POSTS={
  regole:{ch:CH.regole,embeds:[BANNER('regole'),{color:GREEN,title:'<:pl_regole:1579908348713640056> Regolamento del server',description:'Restando nel server accetti queste regole. Lo staff può avvisare, silenziare o espellere chi non le rispetta.',fields:[
    {name:'<:pl_profilo:1579907960241393804> 1 · Età minima',value:'Il server è riservato a chi ha almeno **14 anni**.'},
    {name:'<:pl_collab:1579908212457734145> 2 · Rispetto',value:'Vietati insulti, discriminazioni, minacce, contenuti sessuali o violenti.'},
    {name:'<:pl_no:1579908126688415965> 3 · Niente spam',value:`Vietati spam, flood, pubblicità non richiesta e link sospetti. I servizi si propongono solo in <#${CH.offro}>.`},
    {name:'<:pl_pagamenti:1579908097743528008> 4 · Pagamenti',value:'Pluginista **non gestisce pagamenti né chat** tra utenti. Pagare in anticipo a sconosciuti è a tuo rischio: preferisci acconti e lavori a tappe.'},
    {name:'<:pl_staff:1579907978725818541> 5 · Riconosci lo staff',value:`Lo staff non chiede mai soldi, non vende salti di coda o badge e non ti scrive per primo in privato. Chi lo fa è un truffatore: segnalalo in <#${CH.ticket}>.`},
    {name:'<:pl_servizi:1579908203133673534> 6 · Solo lavori tecnici',value:'Qui si parla di plugin, sviluppo, configurazione server e network. Build e grafiche non sono trattate.'},
    {name:'<:pl_lucchetto:1579908369865637970> 7 · Privacy',value:'Non pubblicare dati personali tuoi o di altri: indirizzi, numeri di telefono, password, documenti.'},
    {name:'<:pl_regole:1579908348713640056> 8 · Regole di Discord',value:'Valgono anche i [Termini di servizio](https://discord.com/terms) e le [Linee guida della community](https://discord.com/guidelines) di Discord.'}],
    footer:FOOT('lo staff non chiede mai soldi')}]},
  benvenuto:{ch:CH.benvenuto,embeds:[BANNER('benvenuto'),{color:GREEN,title:'<:pl_benvenuto:1579908270712291328> Benvenuto nella community ufficiale di Pluginista',description:'Pluginista mette in contatto chi ha bisogno di un lavoro tecnico su Minecraft con professionisti affidabili: **pluginner, developer, configurazione server e network**.\n\nQui puoi chiedere aiuto, trovare un professionista o proporre i tuoi servizi.',fields:[
    {name:'<:pl_wiki:1579907931875573831> Da dove iniziare',value:`**1.** Leggi le <#${CH.regole}>\n**2.** Scopri come riconoscere lo staff in <#${CH.verifica}>\n**3.** Segui le novità in <#${CH.annunci}>`},
    {name:'<:pl_discord:1579908281437261885> Community',value:`<#${CH.generale}> chiacchiere libere\n<#${CH.cerco}> cerca un professionista\n<#${CH.offro}> proponi i tuoi servizi`,inline:true},
    {name:'<:pl_ticket:1579908008547197068> Supporto',value:`<#${CH.wiki}> domande veloci\n<#${CH.ticket}> supporto privato\nsupport@pluginista.it`,inline:true}],
    footer:FOOT('lo staff non chiede mai soldi')}]},
  annunci:{ch:CH.annunci,embeds:[BANNER('annunci'),{color:GREEN,title:'📢 Questo è l\'unico canale ufficiale di Pluginista',description:'Lo staff **non chiede mai soldi**, **non vende salti di coda** e **non scrive per primo in privato**.',fields:[
    {name:'<:pl_contatti:1579908291843326134> Supporto',value:'support@pluginista.it',inline:true},
    {name:'<:pl_truffa:1579907999164534864> Segnala una truffa',value:`Apri un ticket in <#${CH.ticket}> oppure scrivi a support@pluginista.it`,inline:true},
    {name:'<:pl_stato:1579908338353832097> Resta aggiornato',value:'Le novità ufficiali arrivano solo in questo canale. Messaggi che dicono di parlare a nome di Pluginista altrove vanno verificati qui.'}],
    footer:FOOT('lo staff non chiede mai soldi')}]},
  verifica:{ch:CH.verifica,embeds:[{...BANNER('verifica-staff'),color:GOLD},{color:GOLD,title:'<:pl_staff:1579907978725818541> Come riconoscere lo staff vero',description:'Le truffe partono quasi sempre da finti account dello staff. Prima di fidarti di qualcuno controlla questi punti.',fields:[
    {name:'<:pl_ok:1579908116995121224> Lo staff vero',value:'• Ha il ruolo **Admin** (verde) o **Moderatori** (giallo) in questo server\n• Compare nella lista membri sotto quei ruoli\n• Risponde nei canali pubblici o nei ticket',inline:true},
    {name:'<:pl_no:1579908126688415965> Lo staff non fa mai',value:'• Chiedere soldi, ricariche, gift card o crypto\n• Vendere salti di coda, verifiche o badge\n• Scriverti per primo in privato\n• Chiederti password o codici',inline:true},
    {name:'<:pl_cerca:1579907950972240022> Come controllare',value:'Clicca sul nome della persona e guarda i suoi ruoli in questo server. Un nome come "Pluginista Staff" non basta: conta solo il ruolo. Oppure usa **/verifica-staff**.'},
    {name:'<:pl_truffa:1579907999164534864> Hai un dubbio?',value:`Non pagare nulla. Apri un ticket in <#${CH.ticket}> oppure scrivi a support@pluginista.it.`}],
    footer:FOOT('lo staff non chiede mai soldi')}]},
};
async function publishChannels(env){
  const me=await (await bot(env,'/users/@me')).json();
  const out=[];
  for(const [k,p] of Object.entries(CHANNEL_POSTS)){
    const list=await (await bot(env,`/channels/${p.ch}/messages?limit=20`)).json().catch(()=>[]);
    const mine=Array.isArray(list)?list.find(m=>m.author?.id===me.id&&m.embeds?.length===2&&m.embeds[1]?.title===p.embeds[1].title):null;
    const body={embeds:p.embeds,allowed_mentions:{parse:[]}};
    const r=mine?await bot(env,`/channels/${p.ch}/messages/${mine.id}`,'PATCH',body):await bot(env,`/channels/${p.ch}/messages`,'POST',body);
    const j=await r.json().catch(()=>({}));
    out.push(`${k}: ${r.status} ${mine?'aggiornato':'pubblicato'}${r.ok?' id '+j.id:' '+JSON.stringify(j).slice(0,200)}`);
  }
  return out.join('\n');
}

// ---------- Gateway: presenza online + benvenuto ----------
const GW_URL='https://gateway.discord.gg/?v=10&encoding=json';
const INTENTS=1|2; // GUILDS + GUILD_MEMBERS (Server Members Intent attivo nel Developer Portal)
const PRESENCE={since:null,afk:false,status:'online',activities:[{name:'https://pluginista.it',type:3}]};
function welcomeMessage(m){
  const u=m.user;
  const avatar=u.avatar?`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=128`:`https://cdn.discordapp.com/embed/avatars/${Number((BigInt(u.id)>>22n)%6n)}.png`;
  return {content:`<@${u.id}>`,allowed_mentions:{users:[u.id]},embeds:[{color:GREEN,author:AUTHOR,
    title:`<:pl_benvenuto:1579908270712291328> Benvenuto su Pluginista, ${cut(clean(u.global_name||u.username),60)}!`,
    description:`Leggi le <#${CH.regole}>, trova risposte in <#${CH.wiki}> e per aiuto apri un ticket in <#${CH.ticket}>.`,
    thumbnail:{url:avatar},footer:FOOT('benvenuto')}]};
}
export class Gateway extends DurableObject {
  constructor(state,env){super(state,env);this.state=state;this.env=env;this.ws=null;this.hb=null;this.acked=true;this.lastAck=0;this.seq=null;this.session=null;this.resumeUrl=null;this.connecting=false;}
  async fetch(req){await this.ensure();return new Response(JSON.stringify({connesso:!!this.ws,ultimoBattito:this.lastAck?new Date(this.lastAck).toISOString():null}),{headers:{'Content-Type':'application/json'}});}
  async alarm(){await this.ensure();}
  async ensure(){
    await this.state.storage.setAlarm(Date.now()+60000);
    const stale=this.ws&&this.lastAck&&Date.now()-this.lastAck>150000;
    if(stale){try{this.ws.close(4000,'stale')}catch{}this.ws=null;}
    if(!this.ws&&!this.connecting)await this.connect();
  }
  async connect(){
    this.connecting=true;
    try{
      if(!this.session){const s=await this.state.storage.get(['session','seq','resumeUrl']);this.session=s.get('session')||null;this.seq=s.get('seq')??null;this.resumeUrl=s.get('resumeUrl')||null;}
      const base=this.session&&this.resumeUrl?this.resumeUrl.replace('wss://','https://')+'/?v=10&encoding=json':GW_URL;
      const r=await fetch(base,{headers:{Upgrade:'websocket'}});
      const ws=r.webSocket;if(!ws)throw new Error('upgrade fallito '+r.status);
      ws.accept();this.ws=ws;this.lastAck=Date.now();
      ws.addEventListener('message',e=>this.onMsg(e.data).catch(err=>console.log('gw msg',String(err))));
      ws.addEventListener('close',e=>{console.log('gw close',e.code);if(this.ws===ws)this.drop(e.code);});
      ws.addEventListener('error',()=>{if(this.ws===ws)this.drop(0);});
    }catch(e){console.log('gw connect',String(e));this.ws=null;}
    finally{this.connecting=false;}
  }
  drop(code){
    clearInterval(this.hb);this.hb=null;this.ws=null;
    if([4004,4010,4011,4012,4013,4014].includes(code)){console.log('gw chiusura definitiva',code);return;}
    if([4007,4009].includes(code))this.forget();
    setTimeout(()=>this.ensure().catch(()=>{}),5000);
  }
  forget(){this.session=null;this.seq=null;this.resumeUrl=null;this.state.storage.delete(['session','seq','resumeUrl']);}
  send(o){try{this.ws&&this.ws.send(JSON.stringify(o));}catch{}}
  async onMsg(raw){
    const p=JSON.parse(raw);
    if(p.s!=null){this.seq=p.s;}
    if(p.op===10){
      clearInterval(this.hb);this.acked=true;
      this.hb=setInterval(()=>{if(!this.acked){try{this.ws.close(4000,'no ack')}catch{}return;}this.acked=false;this.send({op:1,d:this.seq});},p.d.heartbeat_interval);
      if(this.session)this.send({op:6,d:{token:this.env.BOT_TOKEN,session_id:this.session,seq:this.seq}});
      else this.send({op:2,d:{token:this.env.BOT_TOKEN,intents:INTENTS,properties:{os:'linux',browser:'pluginista',device:'pluginista'},presence:PRESENCE}});
    }else if(p.op===11){this.acked=true;this.lastAck=Date.now();this.state.storage.put('seq',this.seq);}
    else if(p.op===1){this.send({op:1,d:this.seq});}
    else if(p.op===7){try{this.ws.close(4000,'reconnect')}catch{}}
    else if(p.op===9){if(!p.d)this.forget();setTimeout(()=>{try{this.ws&&this.ws.close(4000,'invalid')}catch{}},2000);}
    else if(p.op===0){
      if(p.t==='READY'){this.session=p.d.session_id;this.resumeUrl=p.d.resume_gateway_url;await this.state.storage.put({session:this.session,resumeUrl:this.resumeUrl,seq:this.seq});}
      else if(p.t==='RESUMED'){this.send({op:3,d:PRESENCE});}
      else if(p.t==='GUILD_MEMBER_ADD'&&p.d.guild_id===GUILD&&!p.d.user?.bot){
        const r=await bot(this.env,`/channels/${CH.benvenuto}/messages`,'POST',welcomeMessage(p.d));
        if(!r.ok)console.log('benvenuto',r.status,(await r.text()).slice(0,200));
      }
    }
  }
}
const gateway=env=>env.GATEWAY.get(env.GATEWAY.idFromName('pluginista'));

export default {
  async fetch(req,env,ctx){
    const url=new URL(req.url);
    if(req.method==='GET'&&url.pathname==='/setup'){
      if(!env.SETUP_KEY||url.searchParams.get('key')!==env.SETUP_KEY)return new Response('Chiave non valida',{status:403});
      return new Response(await setup(env),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if(req.method==='GET'&&url.pathname==='/canali'){
      if(!env.SETUP_KEY||url.searchParams.get('key')!==env.SETUP_KEY)return new Response('Chiave non valida',{status:403});
      return new Response(await publishChannels(env),{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if(req.method==='GET'&&url.pathname==='/gateway'){
      if(!env.SETUP_KEY||url.searchParams.get('key')!==env.SETUP_KEY)return new Response('Chiave non valida',{status:403});
      if(!env.GATEWAY)return new Response('Manca il binding Durable Object GATEWAY',{status:500});
      return gateway(env).fetch('https://gateway/stato');
    }
    if(req.method!=='POST')return new Response('Pluginista bot attivo');
    const body=await req.text();
    if(!(await verifySig(req,body,env)))return new Response('bad signature',{status:401});
    const it=JSON.parse(body);
    try{
      if(it.type===1)return json({type:1});
      if(it.guild_id&&it.guild_id!==GUILD)return reply({content:'Questo bot funziona solo nel server ufficiale di Pluginista.'});
      if(it.type===2)return await onCommand(it,env,ctx);
      if(it.type===3)return await onComponent(it,env,ctx);
      if(it.type===4)return await onAutocomplete(it,env);
      if(it.type===5)return await onModal(it,env);
    }catch(e){console.log('errore',String(e));return reply({content:'Si è verificato un errore. Riprova tra poco o apri un ticket.'});}
    return reply({content:'Interazione non supportata.'});
  },
  async scheduled(ev,env,ctx){if(env.GATEWAY)ctx.waitUntil(gateway(env).fetch('https://gateway/stato'));}
};
