/* ───────── PIN zámek: chrání před zvědavci, data samotná nešifruje ───────── */
const pinHash=(t,s)=>{let a=0xdeadbeef,b=0x41c6ce57;for(let k=0;k<400;k++)for(const c of s+t+k){const n=c.charCodeAt(0);a=Math.imul(a^n,2654435761);b=Math.imul(b^n,1597334677)}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const FKEY='viktoruv-zapisnik.pokusy';let locked=false,hidAt=0;
function pinPad(title,sub,len,{cancel,extra}={}){return new Promise(res=>{
  let L=$('#lock');if(!L){L=document.createElement('div');L.id='lock';L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');document.body.append(L)}
  let v='';const done=x=>{removeEventListener('keydown',kd);L.remove();res(x)};
  L.innerHTML=`<div class="lkc"><svg class="lkl" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO.VER}"/></svg><h2>${title}</h2><p class="hint" id="lks" role="status">${sub}</p><div class="lkd" aria-hidden="true">${'<i></i>'.repeat(len)}</div><div class="lkp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-n="${n}">${n}</button>`).join('')}<span>${cancel?'<button data-c class="sm">Zrušit</button>':''}</span><button data-n="0">0</button><button data-b class="sm" aria-label="Smazat číslici">⌫</button></div>${extra?`<button class="lke" data-e>${extra}</button>`:''}</div>`;
  const dr=()=>$$('.lkd i',L).forEach((i,n)=>i.className=n<v.length?'on':''),add=n=>{if(v.length>=len)return;v+=n;Snd.p('tap',{v:.6});Snd.vib(10);dr();if(v.length===len)setTimeout(()=>done(v),140)};
  const kd=e=>{if(/^\d$/.test(e.key))add(e.key);else if(e.key==='Backspace'){v=v.slice(0,-1);dr()}else if(e.key==='Escape'&&cancel)done(null)};addEventListener('keydown',kd);
  L.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.n)add(b.dataset.n);else if('b'in b.dataset){v=v.slice(0,-1);dr()}else if('c'in b.dataset)done(null);else if('e'in b.dataset)done('extra')};
  $('[data-n]',L).focus({preventScroll:true})})}
const fails=()=>{try{return JSON.parse(localStorage.getItem(FKEY))||{n:0,u:0}}catch(e){return{n:0,u:0}}},setFails=f=>{try{localStorage.setItem(FKEY,JSON.stringify(f))}catch(e){}};
/* Ověří PIN. Po 5 chybách přidává čekání, záložní kód PIN vypne. */
async function pinCheck(title,cancel){
  let sub='Zadej čtyřmístný PIN.',rec=false;
  for(;;){
    const f=fails(),w=f.u-Date.now();
    if(w>0&&w<6e5){await new Promise(r=>{const L=$('#lock')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'lock'}));const i=setInterval(dr,500);function dr(){const s=Math.ceil((fails().u-Date.now())/1000);if(s<=0){clearInterval(i);r();return}L.innerHTML=`<div class="lkc"><h2>Moc pokusů</h2><p class="hint">Zkus to za ${s} s.</p></div>`}dr()})}
    const v=await pinPad(rec?'Záložní kód':title,rec?'Zadej osmimístný kód, který jsi dostal při nastavení PINu.':sub,rec?8:4,{cancel:cancel||rec,extra:rec?'':'Zapomněl jsem PIN'});
    if(v==='extra'){rec=true;continue}if(v===null){if(rec){rec=false;continue}return false}
    if(pinHash(v,S.pin.s)===(rec?S.pin.r:S.pin.h)){setFails({n:0,u:0});if(rec){S.pin=null;persist();toast('PIN je vypnutý. Nový si nastavíš ve Statistikách.')}return true}
    const n=f.n+1;setFails({n,u:n>=5?Date.now()+Math.min(300,30*(n-4))*1000:0});sub='Špatný PIN, zkus to znovu.';Snd.p('err');Snd.vib([40,40,40]);if(rec)toast('Kód nesedí.')}
}
async function lockApp(){if(!S.pin||locked)return false;locked=true;const sh=$('#shell');sh.classList.add('cov');sh.inert=true;document.body.classList.remove('cov');await pinCheck('Viktorův zápisník');locked=false;sh.classList.remove('cov');sh.inert=!!$('#reveal');return true}
async function pinSet(){
  const a=await pinPad('Nový PIN','Vyber si čtyři číslice.',4,{cancel:true});if(a===null)return;
  const b=await pinPad('Ještě jednou','Zopakuj PIN pro kontrolu.',4,{cancel:true});if(b===null)return;if(a!==b){toast('PINy se neshodují. Zkus to znovu.');return}
  const R=crypto.getRandomValues(new Uint32Array(1))[0],rc=String(R%1e8).padStart(8,'0'),s=uid();S.pin={h:pinHash(a,s),s,r:pinHash(rc,s)};persist();setFails({n:0,u:0});
  const d=$('#dlg');d.innerHTML=`<div><h2 id="dlgT">PIN je nastavený</h2><p style="margin-bottom:6px">Opiš si záložní kód. Když PIN zapomeneš, jen tímhle kódem se do zápisníku dostaneš.</p><p class="rcode">${rc.slice(0,4)} ${rc.slice(4)}</p><button class="btn pri">Mám ho zapsaný</button></div>`;d.hidden=false;$('button',d).focus();d.onkeydown=null;d.onclick=e=>{if(e.target.closest('button')){d.hidden=true;d.onclick=null;if(tab==='stats')renderStats()}};Snd.p('save')
}
async function pinBtn(k){if(S.pin&&!await pinCheck('Nejdřív současný PIN',true))return;if(k==='off'){if(S.pin){S.pin=null;persist();toast('PIN je vypnutý.')}}else await pinSet();renderStats()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();IDB.put();if(S.pin)document.body.classList.add('cov')}else{if(S.pin&&!locked&&Date.now()-hidAt>60000)lockApp();else document.body.classList.remove('cov')}});
addEventListener('pagehide',()=>IDB.put());
/* Přehled plné edice. Sám se ukáže jednou po každé větší verzi, znovu ze Statistik. */
const NEWS=[['🪶','Showdown','Polštářová bitva pro osm, sólo nebo duo','show'],['🔮','Hádej kdo','Věštírna uhodne, na koho myslíš. Nebo hádej ty','guess'],['💡','Rádce','Co napsat, kam na rande, jak ji pozvat k sobě','rad'],['🎴','Balíčky, cesta a sady','Odhalení vzácných karet, odměny za hraní a kompletní sady','road'],['🖼️','Galerie u karty','Až 4 další fotky, prohlížení přes celou obrazovku a sdílení','card'],['📤','Posílání karet','Jednu kartu pošleš do počítače a zpátky. Import ukáže náhled: sloučit, nahradit, nebo nechat obě','home'],['⛶','Celá obrazovka','Tlačítko vpravo nahoře v Herně. Hry se teď vejdou bez posouvání','game'],['🎭','Reálné i SVG postavy','Přepínač v Herně. Na kartě nastavíš model, povahu a hlášky','game'],['📝','Recenze pro obě strany','Ohodnoťte večer každý zvlášť. Uvidíš shodu, rozsudek a co chtěla jinak','log'],['🌙','Noční výdrž','Nová hra: let srdce nočním městem, tři noci a horečka','night'],['💞','Main holka','Živý pokoj, nálady, scény, SMS duel a relaxace','main'],['🍾','Flaška','Švihni prstem, vyber sázku a zahřej teploměr','flaska'],['🎡','Ruleta na večer','Kolo štěstí, Veto, Boost a VIP plán do deníku','ruleta'],['🔥','Deník výkonů, rozpad a preference','V detailu každé karty','card'],['⚔️','Souboj archivu','Tvoje karty proti sobě, 1v1 i 3v3','arena'],['⚽','Stolní fotbálek','Do pěti gólů, tři obtížnosti','foos'],['🏆','Trofeje','Osmnáct odznaků za zápisník i hry','tro'],['🆚','Porovnání 1v1 a Co dneska?','Na úvodní stránce zápisníku','vs'],['🔒','PIN a zálohy','Ve Statistikách','stats']];
function news(force){
  if(!force&&S.seen===VER)return;S.seen=VER;persist();
  openPanel(`<p class="hint" style="margin-bottom:14px">Všechno je odemčené. Ťukni a rovnou tě tam vezmu.</p><div class="list">${NEWS.map(n=>`<button class="li gi" data-nw="${n[3]}"><span class="ge">${n[0]}</span><span><b>${n[1]}</b><small>${n[2]}</small></span><span></span></button>`).join('')}</div>`,'Co je nového');
  $$('[data-nw]').forEach(b=>b.onclick=()=>{const k=b.dataset.nw;closeSheet();if(k==='card'){const p=ownCards()[0]||S.profiles[0];if(!p){go('new');return}openSheet(p.id);$('#logb')?.scrollIntoView({block:'center'})}else if(k==='vs')openVs();else if(k==='plan')openDate();else if(k==='rad')openRadce();else if(k==='stats'||k==='log'||k==='game'||k==='home')go(k);else{if(k==='arena')amode='own';go('game');gGo(k)}});
}
function welcome(){
  if(S.ack)return;const d=$('#dlg'),sh=[$('#views'),$('nav')],end=()=>{S.ack=Date.now();persist();d.hidden=true;d.onclick=null;sh.forEach(x=>x.inert=false)};sh.forEach(x=>x.inert=true);
  d.innerHTML='<div><h2 id="dlgT">Zamknout zápisník?</h2><p>Můžeš si nastavit čtyřmístný PIN, ať ti sem nikdo nekouká. Jde to kdykoli změnit ve Statistikách. Zápisník je jen pro dospělé (18+).</p><div class="finish" style="margin:0"><button class="btn pri" id="wpin">Nastavit PIN</button><button class="btn" id="wok">Teď ne</button></div></div>';
  d.hidden=false;$('#wpin').focus();d.onclick=d.onkeydown=null;$('#wok').onclick=()=>{end();news()};$('#wpin').onclick=async()=>{end();await pinSet();news()};
}

