/* ───────── Zápisník ───────── */
/* Vlastní karty a ukázky se nikdy nemíchají. Bez vlastních karet se ukazují ukázky. */
let q='',filt='all',src=null;
const base=()=>{const o=S.profiles.filter(p=>!p.demo);return o.length?o:S.profiles};
const shown=()=>S.profiles.filter(p=>!!p.demo===(src==='demo'));
const FILTERS={all:['Vše',()=>true],crown:['Crown Jewel 90+',p=>calcOVR(p.stats)>=90],act:['Aktivní',p=>p.status===STATUS[0]],wif:['Wife Material',p=>p.role==='WIF'],red:['Red Flags',p=>p.role==='RED'||p.red.length>0]};
function renderHome(){
  const v=$('#v-home'),no=S.profiles.filter(p=>!p.demo).length,nd=S.profiles.length-no;if(!nd)src='own';else if(!src)src=no?'own':'demo';const n=shown().length;
  const soon=S.profiles.map(p=>[p,bd(p.birth)]).filter(x=>x[1]&&x[0].status!==STATUS[4]).map(([p,b])=>[p,daysTo(b),b]).filter(x=>x[1]<=14).sort((a,b)=>a[1]-b[1]);
  v.innerHTML=`<header class="top"><div><h1>VIKTORŮV ZÁPISNÍK <span>// ARCHIV</span></h1><p class="sub">OSOBNÍ ARCHIV // FUT EDICE</p></div><span class="badge">${n} ${plural(n)}</span></header>
  ${S.vip?`<div class="vip"><svg viewBox="-40 -30 80 50"><path d="${CROWN}" fill="currentColor"/></svg><span>ODEMČENO: Edice Dedek67 // Tajný režim Viktorova Zápisníku</span></div>`:''}
  ${soon.map(([p,n,b])=>`<button class="vip" style="width:100%;text-align:left" data-open="${p.id}"><span>🎂 ${esc(p.name)} má ${inDays(n)} narozeniny (${ageOf(b)+(n?1:0)})</span></button>`).join('')}
  ${unsaved()?`<div class="demo" style="margin:0 0 14px"><span>Bez zálohy: ${unsaved()} ${plural(unsaved())}. Ulož si ji, ať o nic nepřijdeš.</span><button data-a="export" style="color:var(--goldInk)">Zálohovat</button></div>`:''}
  <input class="field" id="q" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Hledat v zápisníku" placeholder="Jméno, město, znamení, poznámka…" value="${esc(q)}">
  ${nd?`<div class="seg" style="margin-top:10px"><button data-src="own" aria-pressed="${src==='own'}">Moje karty (${no})</button><button data-src="demo" aria-pressed="${src==='demo'}">Ukázkové (${nd})</button></div>`:''}
  <div class="quad">${[['plan','🌆','Co dneska?',S.profiles.length>1],['vs','🆚','Porovnat',S.profiles.length>1],['sendc','📤','Poslat',no],['askimp','📥','Import',1]].map(b=>`<button class="btn" data-a="${b[0]}" ${b[3]?'':'disabled'}><span>${b[1]}</span>${b[2]}</button>`).join('')}</div>
  <div class="tools"><select class="field" id="sort" aria-label="Řazení"><option value="ovr">Nejvyšší OVR</option><option value="new">Nejnovější</option><option value="abc">Abecedně</option></select>
  <button class="iconbtn" data-lay="grid" aria-label="Mřížka karet">${I.grid}</button><button class="iconbtn" data-lay="list" aria-label="Kompaktní seznam">${I.list}</button></div>
  <div class="chips scrollx" id="filters">${Object.entries(FILTERS).map(([k,f])=>`<button class="chip" data-f="${k}" aria-pressed="${filt===k}">${f[0]}</button>`).join('')}</div>
  <div id="results" style="margin-top:18px"></div>`;
  $('#sort').value=S.settings.sort;
  $('#q').oninput=e=>{q=e.target.value;if(q.trim().toLowerCase()==='dedek67'){q='';secret();return}renderResults()};
  $('#sort').onchange=e=>{S.settings.sort=e.target.value;persist();renderResults()};
  renderResults();
}
function renderResults(){
  const nq=norm(q.trim()),s=S.settings;
  $$('[data-lay]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lay===s.layout));
  $$('#filters .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filt));
  let L=shown().filter(FILTERS[filt][1]).filter(p=>!nq||norm([p.name,p.city,p.zodiac,p.origin,...p.green,...p.red,...p.vibes,p.notes,ROLES[p.role]].join(' ')).includes(nq));
  L.sort(s.sort==='ovr'?(a,b)=>calcOVR(b.stats)-calcOVR(a.stats):s.sort==='new'?(a,b)=>b.createdAt-a.createdAt:(a,b)=>a.name.localeCompare(b.name,'cs'));
  const demo=src==='demo'&&S.profiles.some(p=>p.demo)?`<div class="demo"><span>Ukázkové profily jsou smyšlené.</span><button data-a="cleardemo">Vymazat ukázková data</button></div>`:'';
  $('#results').innerHTML=(!shown().length?`<div class="empty"><h2>Zápisník je prázdný</h2><p>Vyplň první spis a odhal její kartu.</p><button class="btn pri" data-a="new">Vytvořit první kartu</button></div>`
   :!L.length?`<div class="empty"><h2>Nic tu není</h2><p>Zkus jiné slovo nebo zruš filtr.</p><button class="btn" data-a="resetf">Zobrazit všechny karty</button></div>`
   :s.layout==='grid'?`<div class="grid">${L.map(p=>`<button data-open="${p.id}">${cardSVG(p)}</button>`).join('')}</div>`
   :`<div class="list">${L.map(p=>`<button class="li" data-open="${p.id}"><img alt="" src="${portraitSrc(p)}"><span><b>${esc(p.name)}, ${p.age}</b><small>${esc([ROLES[p.role],p.city].filter(Boolean).join(' · '))}</small><small>${esc(p.status)}</small></span>${ovrBox(p)}</button>`).join('')}</div>`)+demo;
}
async function clearDemo(){if(await ask('Vymazat ukázková data?','Smažou se jen čtyři smyšlené profily. Tvoje vlastní karty zůstanou.','Vymazat')){S.profiles=S.profiles.filter(p=>!p.demo);src='own';fixCrown();persist();go(tab);toast('Ukázková data jsou pryč.')}}
function secret(){
  const was=S.vip;
  S.vip=true;persist();Snd.secret();renderHome();$('#v-home').scrollTop=0;
  const c=document.createElement('canvas');c.id='fx';document.body.append(c);
  if(!REDUCED){const f=makeFX(c);[0,250,550].forEach((t,i)=>setTimeout(()=>f.burst(110,['#D4AF37','#F6E4AE','#B8901F','#fff'],innerWidth*[.5,.25,.75][i],innerHeight*.35),t));setTimeout(()=>{f.stop();c.remove()},5200)}else c.remove();
  toast(was?'Edice Dedek67 už je odemčená.':'ODEMČENO: Edice Dedek67.');
}

