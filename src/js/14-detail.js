/* ───────── Detail ───────── */
let openId=null,lastFocus=null;
const fixCrown=()=>{if(!S.profiles.some(p=>p.id===S.crownId))S.crownId=null};
const topList=()=>[...base()].sort((a,b)=>calcOVR(b.stats)-calcOVR(a.stats)||a.createdAt-b.createdAt);
const crowned=()=>base().find(p=>p.id===S.crownId)||topList()[0];
function closeSheet(){const s=$('#sheet');if(s.hidden)return;s.hidden=true;s.innerHTML='';openId=null;$('#views').inert=false;$('nav').inert=false;lastFocus?.isConnected&&lastFocus.focus({preventScroll:true})}
function openSheet(id){
  const p=S.profiles.find(x=>x.id===id);if(!p)return;
  const s=$('#sheet');if(s.hidden)lastFocus=document.activeElement;openId=id;
  const meta=[['Věk',p.age+' let'],['Narozeniny',bd(p.birth)&&`${new Date(p.birth+'T12:00').toLocaleDateString('cs-CZ',{day:'numeric',month:'long',year:'numeric'})} (${inDays(daysTo(bd(p.birth)))})`],['Status',p.status],['Znamení',p.zodiac],['Vzhled',p.looks.join(', ')],['Město',p.city],['Seznámení',p.origin],['Jazyk lásky',p.love],['Drink / jídlo',p.drink],['Ideální rande',p.date],['Pozor na',p.icks],['Zapsáno',new Date(p.createdAt).toLocaleDateString('cs-CZ')]].filter(x=>x[1]);
  const tags=(l,c)=>`<div class="tags">${l.map(x=>`<span class="tag ${c}">${esc(x)}</span>`).join('')}</div>`, isC=S.crownId===p.id;
  s.innerHTML=`<div class="bar0"><span class="sub">SPIS VZ-${String(p.serial).padStart(4,'0')}</span><button class="iconbtn" data-a="close" aria-label="Zavřít detail"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <div class="big">${cardSVG(p)}</div>
  <div class="box" id="galv" style="margin-top:0">${galHead(p)}${galGrid(p)}${p.gal.length?`<button class="btn" data-gs style="margin-top:10px">Sdílet ${p.gal.length===1?'fotku':'celou galerii'}</button>`:''}</div>
  <button class="btn pri" data-a="png" style="margin-top:14px">Stáhnout kartu jako PNG</button>
  <button class="btn" data-a="send" style="margin-top:8px">Poslat kartu do počítače nebo mobilu</button>
  <label class="set" style="padding:12px 2px"><span>Skrýt INT v obrázku<small>Intimní hodnocení zůstane jen v zápisníku.</small></span><input type="checkbox" data-set="hideInt" ${S.settings.hideInt?'checked':''}></label>
  <div class="box"><h2>Hodnocení</h2><div style="margin-top:8px">${STATS.map(x=>bar(ico(x.k)+x.n,p.stats[x.k],p.stats[x.k])+(x.k==='INT'?`<details class="isub"><summary>Rozpad výkonu</summary><div>${ISUB.map(q=>bar(q.n,p.isub[q.k],p.isub[q.k])).join('')}</div></details>`:'')).join('')}</div>${p.est.length?`<p class="est">Zatím jen odhad z ostatních hodnot: ${p.est.map(k=>STATS.find(x=>x.k===k).n).join(', ')}. Nastavíš v úpravě karty.</p>`:''}${p.pos.length?`<p class="l">Preference</p><div class="tags" style="margin:0">${[p.top,...p.pos.filter(x=>x!==p.top)].filter(Boolean).map(x=>`<span class="tag p">${esc(x)}</span>`).join('')}</div>`:''}</div>
  ${logBox(p)}
  <div class="box"><h2>Spis</h2><dl style="margin-top:12px">${meta.map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div>
  ${p.vibes.length?`<div class="box"><h2>Vibe</h2>${tags(p.vibes,'')}</div>`:''}
  ${p.green.length||p.red.length?`<div class="box">${p.green.length?`<h2>Green flags</h2>${tags(p.green,'g')}`:''}${p.red.length?`<h2 ${p.green.length?'style="margin-top:16px"':''}>Red flags</h2>${tags(p.red,'r')}`:''}</div>`:''}
  ${p.notes?`<div class="box"><h2>Příběh a poznámky</h2><p class="notes">${esc(p.notes)}</p></div>`:''}
  <div class="acts"><button class="btn w" data-a="crown">${isC?'Sesadit z trůnu':'Korunovat jako Crown Jewel'}</button><button class="btn w" data-a="vs1">Porovnat s jinou kartou</button><button class="btn" data-a="edit">Upravit</button><button class="btn bad" data-a="del">Smazat</button></div>`;
  bindGal(p);s.hidden=false;s.scrollTop=0;$('#views').inert=true;$('nav').inert=true;$('[data-a=close]',s).focus({preventScroll:true});
}
const bar=(n,v,w,c)=>`<div class="bar"><span>${n}</span><span class="t"><i style="width:${w/(c?1:.99)}%${c?';background:'+c:''}"></i></span><b>${v}</b></div>`;
$('#sheet').addEventListener('click',async e=>{
  const a=e.target.closest('[data-a]')?.dataset.a,p=S.profiles.find(x=>x.id===openId),lg=e.target.closest('[data-log]');if(a==='close'){closeSheet();return}if(lg&&p){openLog(p,lg.dataset.log);return}if(a==='rv'&&p){openReview(p.id);return}if(!a||!p)return;
  if(a==='png')downloadPNG(p);
  if(a==='send')openExport([p.id]);
  if(a==='vs1')openVs(p.id);
  if(a==='crown'){const was=S.crownId===p.id;S.crownId=was?null:p.id;persist();openSheet(p.id);Snd.p(was?'off':'crown');toast(was?'Trůn je zase volný.':`${p.name} nosí korunu.`);if(tab==='log')renderLog()}
  if(a==='edit'){editing=structuredClone(p);editing.ptab=p.photo?'up':'svg';go('new')}
  if(a==='del'&&await ask(`Smazat kartu ${p.name}?`,'Karta i celý spis zmizí z tohoto zařízení. Nejde to vrátit.')){undoSet(null);bury(p);S.profiles=S.profiles.filter(x=>x.id!==p.id);fixCrown();persist();go(tab);Snd.p('del');toast('Karta smazána.')}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openId&&!lbClose&&$('#dlg').hidden)closeSheet()});
document.addEventListener('change',e=>{const k=e.target.dataset?.set;if(!k)return;
  if(k==='theme')S.settings.theme=e.target.checked?'light':'dark';else S.settings[k]=e.target.checked;applyTheme();Snd.vol();persist()});
$('#views').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.open)openSheet(D.open);
  else if(D.src){src=D.src;renderHome()}
  else if(D.lay){S.settings.layout=D.lay;persist();renderResults()}
  else if(tab==='home'&&D.f){filt=D.f;renderResults()}
  else if(D.a==='cleardemo')clearDemo();
  else if(D.a==='new'){editing=null;go('new')}
  else if(D.a==='resetf'){q='';filt='all';renderHome()}
  else if(D.a==='export')exportJSON();
  else if(D.a==='import')$('#imp').click();
  else if(D.a==='askimp')askImport();
  else if(D.a==='rad')openRadce();
  else if(D.a==='sendc')openExport();
  else if(D.a==='undo')undoImport();
  else if(D.a==='wipe')wipe();
  else if(D.pin)pinBtn(D.pin);
  else if(D.a==='vs')openVs();
  else if(D.a==='news')news(true);
  else if(D.a==='hall')openHall();
  else if(D.a==='plan')openDate();
});

