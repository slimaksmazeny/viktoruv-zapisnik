/* ───────── Statistiky a data ───────── */
function renderStats(){
  const L=base(),n=L.length,avg=f=>n?Math.round(L.reduce((a,p)=>a+f(p),0)/n):0,tk=['crown','elite','gold','silver','bronze'],cnt=Object.fromEntries(tk.map(k=>[k,L.filter(p=>tierKey(calcOVR(p.stats))===k).length])),mx=Math.max(1,...Object.values(cnt)),col={crown:'#D4AF37',elite:'#2A9A72',gold:'#E0BD62',silver:'#9AA6B2',bronze:'#B87B50'};
  $('#v-stats').innerHTML=`<header class="top"><div><h1>STATISTIKY A DATA</h1><p class="sub">Všechno zůstává v tomto telefonu</p></div></header>
  <div class="box"><div class="nums"><div><b>${n}</b><span>${plural(n)}</span></div><div><b>${n?avg(p=>calcOVR(p.stats)):'–'}</b><span>průměrné OVR</span></div><div><b>${n?Math.max(...L.map(p=>calcOVR(p.stats))):'–'}</b><span>nejvyšší OVR</span></div></div></div>
  ${n?`<div class="box"><h2>Průměr podle kategorií</h2><div style="margin-top:8px">${STATS.map(s=>{const a=avg(p=>p.stats[s.k]);return bar(ico(s.k)+s.n,a,a)}).join('')}</div></div>
  <div class="box"><h2>Rozložení karet</h2><div style="margin-top:8px">${tk.map(k=>bar(TIERS[k].n,cnt[k],cnt[k]/mx*100,col[k])).join('')}</div></div>`:''}
  <div class="box"><h2>Síň slávy</h2><p class="hint" style="margin:4px 0 12px">Crown Jewel, pódium a nejlepší v každé kategorii.</p><button class="btn" data-a="hall">Otevřít Síň slávy</button></div>
  <div class="box"><h2>Nastavení</h2><div style="margin-top:4px">
   <label class="set"><span>Editorial Light<small>Světlý vzhled aplikace</small></span><input type="checkbox" data-set="theme" ${S.settings.theme==='light'?'checked':''}></label>
   <label class="set"><span>Zvuky<small>Na iPhonu musí být vypnutý tichý režim</small></span><input type="checkbox" data-set="sound" ${S.settings.sound?'checked':''}></label>
   <div class="set" style="cursor:default"><label for="vol">Hlasitost</label><input type="range" id="vol" min="0" max="100" step="5" value="${S.settings.vol}" style="--p:${S.settings.vol}%;width:170px;border:0;background:none;border-radius:0"></div>
   ${navigator.vibrate?`<label class="set"><span>Vibrace<small>Krátké ťuknutí při nárazech a gólech</small></span><input type="checkbox" data-set="vib" ${S.settings.vib?'checked':''}></label>`:''}
   <label class="set"><span>Skrýt INT v PNG<small>V obrázku bude místo čísla ••. Štítek s preferencí se nestahuje nikdy</small></span><input type="checkbox" data-set="hideInt" ${S.settings.hideInt?'checked':''}></label></div></div>
  <div class="box"><h2>Verze ${VER}</h2><p class="hint" style="margin-top:4px">Všechny funkce jsou odemčené.${Snd.ready?'':' Zvuky se ještě načítají.'}</p><button class="btn" data-a="news" style="margin-top:12px">Co je nového</button></div>
  <div class="box"><h2>Zámek PIN</h2><p class="hint" style="margin:4px 0 12px">${S.pin?'Zapnutý. Zápisník se zamkne při spuštění a po minutě mimo aplikaci.':'Vypnutý. Se zámkem se aplikace při spuštění zeptá na čtyři číslice.'}</p><div class="row"><button class="btn ${S.pin?'':'pri'}" data-pin="set">${S.pin?'Změnit PIN':'Nastavit PIN'}</button>${S.pin?'<button class="btn bad" data-pin="off">Vypnout</button>':''}</div></div>
  <div class="box"><h2>Záloha do souboru</h2><p class="hint">Data jsou jen v tomhle prohlížeči. Smažou se spolu s jeho daty, proto si zálohu ukládej i jinam. Při importu si vybereš, jestli ji sloučit, nebo vším nahradit. ${S.backupAt?`Poslední záloha: ${new Date(S.backupAt).toLocaleDateString('cs-CZ')}.`:'Zatím žádnou nemáš.'}</p><div class="finish" style="margin-top:14px"><button class="btn pri" data-a="export">Exportovat zálohu (.JSON)</button><button class="btn" data-a="import">Importovat zálohu nebo kartu</button>${UNDO?`<button class="btn" data-a="undo">Vrátit stav před importem (${new Date(UNDO.at).toLocaleString('cs-CZ',{day:'numeric',month:'numeric',hour:'numeric',minute:'2-digit'})})</button>`:''}<button class="btn" data-a="sendc">Poslat jen vybrané karty</button><input type="file" id="imp" accept=".json,.txt,application/json,text/plain" aria-label="Soubor zálohy nebo karty" hidden></div></div>
  <div class="box" id="bkt"><h2>Záloha přes schránku</h2><p class="hint" style="margin-top:4px">Když nejde uložit soubor. Text vlož do poznámek nebo si ho pošli. Záloha není zašifrovaná.</p>${S.profiles.some(p=>p.photo||p.gal.length)?'<label class="set" style="padding:10px 0"><span>Přidat i fotky a galerie<small>Záloha pak bude ve více částech</small></span><input type="checkbox" id="bph" checked></label>':'<div style="height:12px"></div>'}<button class="btn pri" id="bcp">Zkopírovat kompletní zálohu do schránky</button><div id="bkp" style="margin-top:10px"></div>
   <label class="l" for="btx">Vložit zálohu z textu</label><textarea class="field" id="btx" style="min-height:90px;font:400 13px/1.45 var(--mono)" spellcheck="false" autocapitalize="off" placeholder="Sem vlož text zálohy, klidně všechny části najednou"></textarea><button class="btn" id="bin" style="margin-top:10px">Pokračovat na náhled</button></div>
  <div class="box"><h2>Mazání</h2><div class="finish" style="margin-top:12px">${S.profiles.some(p=>p.demo)?'<button class="btn" data-a="cleardemo">Vymazat ukázková data</button>':''}<button class="btn bad" data-a="wipe">Smazat celý zápisník</button></div></div>`;
  $('#vol').oninput=e=>{const v=S.settings.vol=+e.target.value;e.target.style.setProperty('--p',v+'%');Snd.vol();Snd.p('pop')};$('#vol').onchange=persist;
  bindBackup();
  $('#imp').onchange=e=>{const f=e.target.files[0];e.target.value='';f&&importFile(f)};
}
async function wipe(){if(await ask('Smazat celý zápisník?','Zmizí všechny karty, fotky i poznámky. Bez zálohy je nepůjde obnovit.','Smazat vše')){undoSet(null);S.profiles.forEach(bury);S.profiles=[];S.crownId=null;S.seq=0;editing=null;clearDraft();persist();renderStats();toast('Zápisník je prázdný.')}}
function applyTheme(){try{window.ViktorNative?.bars(S.settings.theme==='light')}catch(e){}document.documentElement.dataset.theme=S.settings.theme;$('meta[name=theme-color]').content=S.settings.theme==='light'?'#F5F3EE':'#08080A'}

const DUP=20,MAXLV=5;
const PACKS={base:{n:'Základní',c:100,w:{crown:3,elite:10,gold:22,silver:30,bronze:35},d:'3 karty'},gold:{n:'Zlatý',c:250,w:{crown:8,elite:24,gold:68,silver:0,bronze:0},d:'3 karty, samé zlaté a lepší'},crown:{n:'Korunní',c:600,w:{crown:35,elite:65,gold:0,silver:0,bronze:0},d:'3 karty Elite a Crown Jewel'}};
const QUESTS=[['cook','Dokonči 2 recepty',2],['arena','Vyhraj v aréně',1],['pack','Otevři balíček',1],['date','Domluv rande',1],['mem','Dohraj pexeso',1],['bed','Nevzbuď sousedy 2×',2],['star','Získej 5 hvězd',5],['kick','Vyhraj zápas v Zóně 90',1],['main','Postarej se 3× o svou Main',3],['foos','Vyhraj ve fotbálku',1]];
const today=()=>{const d=new Date;return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
const numMap=(m,re,max)=>{const o={};if(m&&typeof m==='object')for(const k in m)if(re.test(k)){const n=Math.round(Number(m[k]));if(n>0)o[k]=Math.min(n,max)}return o};
function cleanGame(g){
  const o={coins:200,have:{},mode:'svg',xp:0,st:{},hi:{},rec:{},tr:{},main:null,lg:1,day:0,q:{},gift:0,streak:0,sm:0,s0:0,sc:0,pity:0,fp:{},set:{}};
  if(g&&typeof g==='object'){const N=(v,m)=>clamp(Math.round(Number(v))||0,0,m);
    o.coins=N(g.coins,999999);for(const k in g.have||{})if(FIC[k])o.have[k]=clamp(N(g.have[k],MAXLV),1,MAXLV);
    if(['svg','mix','own'].includes(g.mode))o.mode=g.mode;o.mc=!!g.mc;o.xp=N(g.xp,1e7);o.st=numMap(g.st,/^\w+:\w+$/,3);o.hi=numMap(g.hi,/^\w+:\w+$/,1e6);
    for(const id in g.rec||{})if(/^[\w-]{1,40}$/.test(id))o.rec[id]=numMap(g.rec[id],/^(cook|bed|arena|night)$/,1e6);
    o.lg=clamp(N(g.lg,999),1,999);o.day=N(g.day,1e9);o.q=numMap(g.q,/^\w+$/,99);o.gift=N(g.gift,1e9);o.streak=N(g.streak,9999);o.sm=N(g.sm,999999);o.s0=Math.min(o.xp,N(g.s0,1e7));o.sc=N(g.sc,99);o.pity=N(g.pity,99);o.fp=numMap(g.fp,/^(base|gold|crown)$/,99);o.set=numMap(g.set,/^\w+$/,9e15);o.deck=arr(g.deck).slice(0,15);o.main=cleanMain(g.main);o.tr=numMap(g.tr,/^\w+$/,9e15);o.fm=['4-4-2','4-3-3','5-3-2'].includes(g.fm)?g.fm:'4-4-2'}
  if(!Object.keys(o.have).length){const by=t=>ROSTER.filter(p=>tierKey(calcOVR(p.stats))===t);[...by('gold').slice(0,1),...by('silver').slice(0,2),...by('bronze').slice(0,2)].forEach(p=>o.have[p.id]=1)}
  return o;
}
const shuf=a=>{a=[...a];for(let i=a.length;i--;){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ri=(a,b)=>a+Math.random()*(b-a),one=a=>a[Math.floor(Math.random()*a.length)];
const ownCards=()=>S.profiles.filter(p=>!p.demo);
/* Opakovaná karta zvedá úroveň, každá úroveň přidá +1 ke všem hodnotám */
const boost=p=>{const l=S.game.have[p.id]||1;return l<2?p:{...p,lv:l,stats:Object.fromEntries(STATS.map(s=>[s.k,Math.min(99,p.stats[s.k]+l-1)]))}};
const owned=()=>ROSTER.filter(p=>S.game.have[p.id]).map(boost);
/* Dokud si režim nevybere, hrají s vlastními kartami obě skupiny */
const gMode=()=>S.game.mode==='svg'&&!S.game.mc&&ownCards().length?'mix':S.game.mode;
function roster(){const m=gMode(),f=owned(),o=ownCards();return m==='svg'||!o.length?f:m==='own'?o:[...o,...f]}
function addCard(p){const h=S.game.have,l=h[p.id]||0;if(!l){h[p.id]=1;return'new'}if(l<MAXLV){h[p.id]=l+1;return'up'}S.game.coins+=DUP;return'max'}
const lvlOf=x=>Math.floor(Math.sqrt(x/60))+1,lvlAt=l=>(l-1)**2*60;
const quests=()=>{const d=today();if(S.game.day!==d){S.game.day=d;S.game.q={}}const R=rng(d);return[...QUESTS].map(q=>[R(),q]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1])};
function bumpQ(k,n=1){for(const[id,t,g]of quests())if(id===k&&(S.game.q[id]||0)<g){S.game.q[id]=Math.min(g,(S.game.q[id]||0)+n);if(S.game.q[id]===g){S.game.coins+=60;setTimeout(()=>Snd.p('quest'),900);setTimeout(()=>toast(`Úkol splněn: ${t}. +60 🪙`),500)}}}
const recUp=(id,k,v,add)=>{const r=S.game.rec[id]=S.game.rec[id]||{};r[k]=add?(r[k]||0)+v:Math.max(r[k]||0,v)};
const stars=(n,c='')=>`<span class="stars ${c}" role="img" aria-label="${n} ze 3 hvězd">${[0,1,2].map(i=>`<i class="${i<n?'on':''}" style="--d:${i}">★</i>`).join('')}</span>`;

