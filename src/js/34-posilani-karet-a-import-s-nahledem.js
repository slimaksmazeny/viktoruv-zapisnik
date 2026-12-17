/* ───────── Posílání karet a import s náhledem ───────── */
const slug=n=>norm(n).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'karta';
const nKar=n=>`${n} ${plural(n)}`;
/* Stav před posledním importem: týden se dá vrátit, smazání karty nebo zápisníku ho zahodí */
let UNDO=null;
const undoSet=o=>{UNDO=o;try{if(IDB.ok){const t=IDB.db.transaction('kv','readwrite').objectStore('kv');o?t.put(JSON.stringify(o),'undo'):t.delete('undo')}}catch(e){}};
const undoLoad=()=>{try{if(!IDB.ok)return;const q=IDB.db.transaction('kv').objectStore('kv').get('undo');q.onsuccess=()=>{try{const o=JSON.parse(q.result);if(o?.s&&Date.now()-o.at<6048e5)UNDO=o;else if(o)undoSet(null);if(UNDO&&tab==='stats')renderStats()}catch(e){}}}catch(e){}};
async function undoImport(){if(!UNDO)return;if(!await ask('Vrátit stav před importem?','Změny, které jsi udělal od importu, zmizí.','Vrátit zpět',false))return;const pin=S.pin,a=S.ack,n=S.seen;hydrate(JSON.parse(UNDO.s));S.pin=pin;S.ack=a;S.seen=n;undoSet(null);editing=null;fixCrown();persist();applyTheme();Snd.vol();go('stats');Snd.p('ok');toast('Zápisník je zpátky ve stavu před importem.')}
/* Verze pro kamaráda: bez deníku, poznámek, intimního hodnocení a preferencí */
const shareCard=(p,o)=>{const c=structuredClone(p);if(!o.photo&&c.photo){c.photo=null;c.noPhoto=true}if(!o.gal){c.gal=[];c.noGal=true}if(!o.priv){c.log=[];c.notes='';c.pos=[];c.top='';delete c.isub;delete c.stats.INT;c.gm.note='';c.gm.hl='';c.pub=true}return c};
let exSel=new Set,exO={priv:true,photo:true,gal:true};
function openExport(ids){
  const L=S.profiles.filter(p=>!p.demo||ids?.includes(p.id));exSel=new Set(ids||[]);exO={priv:true,photo:true,gal:true};
  if(!L.length){toast('Nejdřív si vytvoř kartu.');go('new');return}
  openPanel(`${L.length>1?`<p class="l" style="margin-top:0">Které karty</p><div class="chips" id="exl">${L.map(p=>`<button class="chip exc" data-ex="${p.id}" aria-pressed="${exSel.has(p.id)}"><img alt="" src="${portraitSrc(p)}">${esc(p.name)}</button>`).join('')}</div>`:''}
   <p class="l">Pro koho to je</p><div class="seg" style="margin:0"><button data-exp="1" aria-pressed="true">💻 Pro sebe, všechno</button><button data-exp="0" aria-pressed="false">🤝 Pro kamaráda</button></div><p class="hint" id="exh" style="margin-top:7px"></p>
   <label class="set" style="padding:12px 0"><span>Přidat fotku<small>Bez ní se použije kreslený portrét</small></span><input type="checkbox" id="exf" checked></label>
   <label class="set" style="padding:12px 0" id="exgl"><span>Přidat galerii<small id="exgn"></small></span><input type="checkbox" id="exg" checked></label>
   <div class="finish" style="margin-top:6px"><button class="btn pri seal" id="exs">Odeslat do jiného zařízení</button><button class="btn" id="exd">Stáhnout soubor</button><button class="btn" id="ext">Zkopírovat jako text</button></div><div id="exo" style="margin-top:10px"></div>
   <div class="box"><h2>Jak ji dostat do počítače</h2><ol class="iol"><li>Pošli si soubor přes Quick Share, mail, Disk nebo kabel.</li><li>Na počítači otevři tenhle zápisník ve svém prohlížeči.</li><li>Přetáhni soubor kamkoli do okna, nebo v Zápisníku ťukni na Importovat.</li></ol><p class="hint">Soubor není zašifrovaný. Komu ho pošleš, ten si ho přečte.</p></div>`,'Poslat kartu');
  const up=()=>{const n=exSel.size,gn=S.profiles.filter(p=>exSel.has(p.id)).reduce((a,p)=>a+p.gal.length,0);$('#exgl').hidden=!gn;$('#exgn').textContent=`Počet fotek: ${gn}`;$('#exg').checked=exO.gal;$('#exh').textContent=exO.priv?'Celá karta včetně deníku, recenzí a poznámek.':'Bez deníku, recenzí, poznámek, preferencí a intimního hodnocení. Galerie je vypnutá, můžeš ji zapnout.';['exs','exd','ext'].forEach(i=>$('#'+i).disabled=!n);$('#exo').innerHTML=''};
  const obj=()=>({app:'viktoruv-zapisnik',kind:'card',version:3,exportedAt:new Date().toISOString(),profiles:S.profiles.filter(p=>exSel.has(p.id)).map(p=>shareCard(p,exO))}),nm=()=>{const a=S.profiles.filter(p=>exSel.has(p.id));return a.length===1?'karta-'+slug(a[0].name):`karty-${a.length}-viktoruv-zapisnik`};
  const save=async()=>{const R=await saveBlob(new Blob([JSON.stringify(obj())],{type:'application/json'}),nm()+'.json');if(R==='file'){Snd.p('save');toast('Soubor je stažený. Teď ho pošli do druhého zařízení.')}else if(R==='no')toast('Soubor tu nejde uložit. Zkopíruj kartu jako text.')};
  $$('[data-ex]').forEach(b=>b.onclick=()=>{const i=b.dataset.ex;exSel.has(i)?exSel.delete(i):exSel.add(i);b.setAttribute('aria-pressed',exSel.has(i));up()});
  $$('[data-exp]').forEach(b=>b.onclick=()=>{exO.priv=exO.gal=b.dataset.exp==='1';$$('[data-exp]').forEach(c=>c.setAttribute('aria-pressed',c===b));up()});$('#exf').onchange=e=>exO.photo=e.target.checked;$('#exg').onchange=e=>exO.gal=e.target.checked;
  $('#exd').onclick=save;
  $('#exs').onclick=async()=>{const f=new File([JSON.stringify(obj())],nm()+'.txt',{type:'text/plain'});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:'Karta ze zápisníku'});Snd.p('ok');return}catch(e){if(e.name==='AbortError')return}}await save()};
  $('#ext').onclick=async()=>{const P=await packText(obj());const cp=async i=>{if(await copyText(P[i])){Snd.p('pop');toast(P.length>1?`Část ${i+1} z ${P.length} je ve schránce.`:'Karta je ve schránce. Vlož ji na druhém zařízení do okna Importovat.');return true}$('#exo').innerHTML='<p class="hint">Schránka je zablokovaná. Označ text a zkopíruj ho ručně.</p><textarea class="field" readonly style="min-height:90px"></textarea>';$('#exo textarea').value=P.join('\n');$('#exo textarea').select();return false};
    if(P.length===1)return cp(0);$('#exo').innerHTML=`<p class="hint">Text je dlouhý, má ${P.length} části. Zkopíruj postupně všechny.</p><div class="chips" style="margin-top:8px">${P.map((_,i)=>`<button class="chip" data-xp="${i}">Část ${i+1}</button>`).join('')}</div>`;$$('[data-xp]').forEach(b=>b.onclick=async()=>{if(await cp(+b.dataset.xp))b.setAttribute('aria-pressed','true')})};
  up();
}
const impErr=e=>{Snd.p('err');toast(e instanceof SyntaxError||e instanceof TypeError||e.name==='InvalidCharacterError'?'Soubor nebo text je poškozený, nebo není ze zápisníku.':e.message)};
async function importText(t){try{openImport(await parseBackup(t))}catch(e){impErr(e)}}
async function importFile(f){if(f.size>6e7){toast('Soubor je moc velký, to nebude karta ani záloha.');return}await importText(await f.text())}
const importJSON=importFile;
/* Vstup: soubor, schránka, nebo vložený text */
function askImport(){
  openPanel(`<label class="drop" id="idz"><b>Vybrat soubor</b><span>Kartu nebo celou zálohu. Na počítači ho sem můžeš i přetáhnout.</span><input type="file" id="imf" accept=".json,.txt,application/json,text/plain"></label>
   <button class="btn" id="imc" style="margin-top:12px">Vložit ze schránky</button><label class="l" for="imt">Nebo vlož text</label><textarea class="field" id="imt" style="min-height:110px;font:400 13px/1.45 var(--mono)" spellcheck="false" autocapitalize="off" placeholder="VZ2:…"></textarea><button class="btn pri" id="img" style="margin-top:10px">Pokračovat</button><p class="hint" style="margin-top:12px">Nic se neuloží hned. Nejdřív uvidíš, co je uvnitř.</p>`,'Importovat');
  $('#imf').onchange=e=>e.target.files[0]&&importFile(e.target.files[0]);$('#img').onclick=()=>$('#imt').value.trim()?importText($('#imt').value):toast('Nejdřív vlož text.');
  $('#imc').onclick=async()=>{try{const t=await navigator.clipboard.readText();if(!t.trim())throw 0;$('#imt').value=t;importText(t)}catch(e){toast('Schránka je prázdná nebo zablokovaná. Vlož text ručně do pole.');$('#imt').focus()}};
}
/* Náhled: co je uvnitř a co s tím */
function openImport(r){
  if(!Array.isArray(r?.profiles))throw Error('Tohle není karta ani záloha zápisníku.');
  const card=r.kind==='card',all=r.profiles.map(x=>[clean(x),x]).filter(x=>x[0]),bad=r.profiles.length-all.length,fresh=!ownCards().length;if(!all.length&&(card||r.profiles.length))throw Error('Není tu žádná použitelná karta. Každá musí mít jméno a věk aspoň 18.');
  if(card)all.forEach(([p])=>{if(p.demo){p.demo=false;p.id=uid()}});
  const L=all.filter(([p])=>!p.demo),me=new Map(S.profiles.map(p=>[p.id,p])),sel=new Set(L.map(x=>x[0].id)),hit=L.filter(([p])=>me.has(p.id)).length,when=r.exportedAt&&!isNaN(new Date(r.exportedAt))?new Date(r.exportedAt).toLocaleDateString('cs-CZ',{day:'numeric',month:'long',year:'numeric'}):'';
  let mode='merge',game=!!r.game,set=fresh&&!!r.settings;
  const stat=p=>{const e=me.get(p.id);if(!e)return S.profiles.some(q=>!q.demo&&norm(q.name)===norm(p.name))?['Nová, stejné jméno už máš','']:['Nová','hi'];return p.updatedAt>e.updatedAt?['Novější než tvoje','hi']:p.updatedAt<e.updatedAt?['Tvoje je novější','lo']:['Stejná verze','']};
  const M=card?[['merge','Sloučit','U karty, kterou už máš, zůstane novější verze a deníky se spojí.'],['replace','Nahradit','Tvoje verze stejné karty se přepíše tou ze souboru, včetně deníku.'],['both','Nechat obě','Karta se přidá jako další kopie, tvoje zůstane beze změny.']]:[['merge','Sloučit','Nic se nesmaže. Přidají se chybějící karty, u stejných zůstane novější verze a deníky se spojí. Karty, které jsi tu mezitím smazal, se vrátí.'],['replace','Nahradit vše','Všechno, co je v zápisníku teď, se smaže a nahradí obsahem zálohy. PIN zůstane.']];
  const draw=()=>{const ex=mode==='replace'&&!card,lost=ex?ownCards().filter(p=>!sel.has(p.id)).length:0;
    openPanel(`<p class="sub" style="margin-bottom:12px">${card?L.length>1?'Soubor s kartami':'Soubor s kartou':'Celá záloha'}${when?' · '+when:''}</p>
    ${!card||hit?`<p class="l" style="margin-top:0">Co s tím</p><div class="seg" style="margin:0">${M.map(m=>`<button data-im="${m[0]}" aria-pressed="${m[0]===mode}">${m[1]}</button>`).join('')}</div><p class="hint" style="margin-top:8px">${M.find(m=>m[0]===mode)[2]}</p>`:''}
    ${L.length?`<p class="l">${card&&L.length===1?'Karta':`Karty (${sel.size} z ${L.length})`}</p><div class="list">${L.map(([p,x])=>{const t=stat(p);return`<label class="li iml"><img alt="" src="${portraitSrc(p)}"><span><b>${esc(p.name)}, ${p.age}</b><small class="${t[1]}">${t[0]}</small><small>OVR ${calcOVR(p.stats)}${p.log.length?` · deník ${p.log.length}`:''}${x.noPhoto?' · bez fotky':p.photo?' · s fotkou':''}${p.gal.length?` · galerie ${p.gal.length}`:''}</small></span><input type="checkbox" data-ic="${p.id}" ${sel.has(p.id)?'checked':''} aria-label="Importovat kartu ${esc(p.name)}"></label>`}).join('')}</div>`:'<p class="hint" style="margin-top:12px">V záloze nejsou žádné vlastní karty.</p>'}
    ${bad?`<p class="hint" style="margin-top:8px">Přeskočeno: ${bad}. Chybí jméno nebo věk aspoň 18.</p>`:''}
    ${r.game?`<label class="set"><span>Herna<small>${mode==='replace'?'Mince, album, rekordy a trofeje ze zálohy':'Vezme se vyšší počet mincí, hvězd a rekordů'}</small></span><input type="checkbox" id="imgm" ${game?'checked':''}></label>`:''}${r.settings?`<label class="set"><span>Nastavení<small>Zvuk, motiv a řazení</small></span><input type="checkbox" id="imst" ${set?'checked':''}></label>`:''}
    ${lost?`<p class="errmsg" style="margin-top:12px">Smaže se ${nKar(lost)}, ${lost===1?'která v záloze není nebo není vybraná':'které v záloze nejsou nebo nejsou vybrané'}.</p>`:''}
    <button class="btn ${ex?'bad':'pri seal'}" id="imgo" style="margin-top:16px" ${sel.size||!card&&(game||set||ex)?'':'disabled'}>${ex?'Nahradit celý zápisník':card?`${hit&&mode!=='both'?mode==='replace'?'Nahradit':'Sloučit':'Přidat'} ${sel.size===1?'kartu':nKar(sel.size)}`:'Sloučit zálohu'}</button><p class="hint" style="text-align:center;margin-top:8px">Týden to půjde vrátit ve Statistikách.</p>`,'Co je uvnitř');
    const s=$('#sheet');$$('[data-im]').forEach(b=>b.onclick=()=>{mode=b.dataset.im;if(!card)set=mode==='replace'?!!r.settings:fresh&&!!r.settings;keep()});$$('[data-ic]').forEach(c=>c.onchange=()=>{c.checked?sel.add(c.dataset.ic):sel.delete(c.dataset.ic);keep()});if($('#imgm'))$('#imgm').onchange=e=>{game=e.target.checked;keep()};if($('#imst'))$('#imst').onchange=e=>{set=e.target.checked;keep()};
    $('#imgo').onclick=async()=>{if(ex&&!await ask('Opravdu nahradit celý zápisník?',`Teď tu máš ${nKar(ownCards().length)}. Po nahrazení jich bude ${sel.size}.`,'Nahradit'))return;applyImport(r,{card,mode,game,set,all,sel});};function keep(){const y=s.scrollTop;draw();$('#sheet').scrollTop=y}};
  draw();
}
/* Soubor bez galerie (nebo ze starší verze) tu stávající nesmaže */
const keepGal=(p,x,e)=>{if((x.noGal||!Array.isArray(x.gal))&&e?.gal?.length)p.gal=[...e.gal]};
/* Stejná karta ze dvou zařízení: vyhrává novější, deníky se spojí, recenze s hodnocením obou stran má přednost */
function mergeCard(e,p,x){const nw=p.updatedAt>e.updatedAt,k=structuredClone(nw?p:e),o=nw?e:p;if(nw&&!p.photo&&e.photo&&x.noPhoto)k.photo=e.photo;if(nw)keepGal(k,x,e);
  if(x.pub&&nw){k.notes=k.notes||e.notes;k.pos=e.pos;k.top=e.top;k.isub=e.isub;k.stats.INT=e.stats.INT;k.est=e.est;k.gm=e.gm}
  const m=new Map(k.log.map(l=>[l.id,l]));for(const l of o.log){const c=m.get(l.id);if(!c||!c.r?.p&&l.r?.p)m.set(l.id,l)}k.log=[...m.values()];return[clean(k),nw]}
function applyImport(r,{card,mode,game,set,all,sel}){
  undoSet({at:Date.now(),s:JSON.stringify(S)});const fresh=!ownCards().length,m=new Map(S.profiles.map(p=>[p.id,p])),ser=()=>new Set([...m.values()].filter(p=>!p.demo).map(p=>p.serial));let add=0,upd=0,same=0,seq=S.seq;const pick=all.filter(([p])=>sel.has(p.id));if(!card&&mode==='merge'&&!m.size)all.forEach(([p])=>p.demo&&m.set(p.id,p));
  const put=p=>{if(!p.serial||ser().has(p.serial))p.serial=seq=Math.max(seq,...ser(),0)+1;m.set(p.id,p);add++};
  if(!card&&mode==='replace'){
    const old=new Map(m);m.clear();for(const[p,x]of all){if(!p.demo&&!sel.has(p.id))continue;if(x.noPhoto&&!p.photo&&old.get(p.id)?.photo)p.photo=old.get(p.id).photo;keepGal(p,x,old.get(p.id));m.set(p.id,p);if(!p.demo)add++}
    S.crownId=r.crownId||null;S.vip=!!r.vip||S.vip;S.profiles=[...m.values()];seq=0;if(r.game&&game)S.game=cleanGame(r.game);else for(const[id,p]of old)if(!m.has(id))bury(p);
  }else{
    for(const[p,x]of pick){const e=m.get(p.id);if(!e)put(p);else if(mode==='both'){p.id=uid();p.serial=0;p.createdAt=Date.now();put(p)}else if(mode==='replace'){if(x.noPhoto&&!p.photo)p.photo=e.photo;keepGal(p,x,e);p.serial=e.serial;m.set(p.id,p);upd++}else{const[k,nw]=mergeCard(e,p,x);k.serial=e.serial;const ch=JSON.stringify(k.log)!==JSON.stringify(e.log);m.set(p.id,k);nw||ch?upd++:same++}}
    S.profiles=[...m.values()];if(!card){if(r.crownId&&(fresh||!S.crownId))S.crownId=r.crownId;if(r.vip)S.vip=true;
    if(r.game&&game){const g=cleanGame(r.game),o=S.game;if(!fresh||o.xp>g.xp){g.coins=Math.max(g.coins,o.coins);g.xp=Math.max(g.xp,o.xp);g.lg=Math.max(g.lg,o.lg);for(const q of['have','st','hi'])for(const k in o[q])g[q][k]=Math.max(g[q][k]||0,o[q][k]);for(const k in o.rec){const a=g.rec[k]=g.rec[k]||{};for(const z in o.rec[k])a[z]=Math.max(a[z]||0,o.rec[k][z])}g.fp=Object.fromEntries(['base','gold','crown'].map(k=>[k,Math.max(g.fp[k]||0,o.fp[k]||0)]).filter(x=>x[1]));g.set={...g.set,...o.set};g.pity=Math.max(g.pity,o.pity);if(o.sm){g.s0=Math.max(0,g.xp-(o.xp-o.s0));g.sm=o.sm;g.sc=o.sc}for(const k of['day','q','gift','streak','mode','mc'])g[k]=o[k];if(o.main)g.main=o.main;g.tr={...g.tr,...o.tr};if(o.deck?.length)g.deck=o.deck}S.game=g}}
  }
  if(!card&&set&&r.settings)S.settings=cleanSet(r.settings);S.seq=Math.max(seq,0,...S.profiles.map(p=>p.serial));editing=null;fixCrown();
  if(!persist()){const u=UNDO;hydrate(JSON.parse(u.s));undoSet(null);persist();closeSheet();toast('Nevešlo se to do paměti prohlížeče. Nic se nezměnilo.');return}
  applyTheme();Snd.vol();closeSheet();src='own';Snd.p('ok');const one1=card&&pick.length===1&&S.profiles.find(p=>p.id===pick[0][0].id);go(card?'home':'stats');if(one1)openSheet(one1.id);
  const T=[add&&`${mode==='replace'&&!card?'Obnoveno':'Přidáno'}: ${add}`,upd&&`aktualizováno: ${upd}`,same&&`beze změny: ${same}`].filter(Boolean).join(', ');toast(T?T[0].toUpperCase()+T.slice(1)+'.':'Hotovo.');
}
/* Počítač: soubor jde přetáhnout kamkoli do okna, text vložit přes Ctrl+V */
{const hasF=e=>[...(e.dataTransfer?.types||[])].includes('Files'),can=()=>!locked&&$('#dlg').hidden;let n=0;const off=()=>{n=0;document.body.classList.remove('dropping')};
addEventListener('dragenter',e=>{if(hasF(e)&&can()){n++;document.body.classList.add('dropping')}});addEventListener('dragleave',e=>{if(hasF(e)&&--n<=0)off()});addEventListener('dragover',e=>{if(hasF(e))e.preventDefault()});
addEventListener('drop',e=>{if(!hasF(e))return;e.preventDefault();off();if(!can())return;const f=[...e.dataTransfer.files].find(f=>/\.(json|txt)$/i.test(f.name));f?importFile(f):toast('Přetáhni soubor karty nebo zálohy (.json nebo .txt).')});
addEventListener('paste',e=>{if(!can()||e.target.closest?.('input,textarea'))return;const t=e.clipboardData?.getData('text')||'';if(/^\s*VZ2:/.test(t)||/^\s*\{"app":"viktoruv-zapisnik"/.test(t)){e.preventDefault();importText(t)}})}
function bindBackup(){
  const o=$('#bkp'),ph=$('#bph');
  $('#bcp').onclick=async()=>{const b=$('#bcp');b.disabled=true;const P=await backupText(ph?ph.checked:true);b.disabled=false;const full=!ph||ph.checked,got=new Set;
    const cp=async i=>{if(!await copyText(P[i])){o.innerHTML=`<p class="hint">Schránka je zablokovaná. Označ text, zkopíruj ho ručně a ulož.</p><textarea class="field" readonly style="min-height:90px"></textarea>`;const t=$('textarea',o);t.value=P.join('\n');t.focus();t.select();return false}got.add(i);Snd.p('pop');return true};
    if(P.length===1){if(await cp(0)){if(full)backupDone('Celá záloha je ve schránce. Vlož ji třeba do poznámek nebo do mailu.');else{Snd.p('ok');toast('Záloha bez fotek je ve schránce. Vlož ji třeba do poznámek.')}}return}
    o.innerHTML=`<p class="hint">Záloha je velká, takže má ${P.length} ${P.length<5?'části':'částí'}. Zkopíruj každou a vlož je pod sebe do jedné poznámky.</p><div class="chips" style="margin-top:8px">${P.map((_,i)=>`<button class="chip" data-pt2="${i}">Část ${i+1} z ${P.length}</button>`).join('')}</div>`;
    $$('[data-pt2]',o).forEach(x=>x.onclick=async()=>{if(await cp(+x.dataset.pt2)){x.setAttribute('aria-pressed','true');toast(`Část ${+x.dataset.pt2+1} je ve schránce. Vlož ji do poznámky.`);if(got.size===P.length&&full)setTimeout(()=>backupDone('Všechny části zkopírované.'),1600)}})};
  $('#bin').onclick=async()=>{const t=$('#btx').value;if(!t.trim()){toast('Nejdřív do pole vlož text zálohy.');return}importText(t)};
}

