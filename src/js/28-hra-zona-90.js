/* ── Zóna 90: taktický karetní fotbal. 8 kol, 3 zóny, góly po 4. a 8. kole ── */
const COST=[1,1,2,2,2,3,3,3,4,4,5,5,6,7,8],POSN={GK:'Brankářka',DF:'Obránkyně',MF:'Záložnice',FW:'Útočnice'};
const KS={
 zak:['🧤','Zákrok','+2 za každou soupeřku v zóně.'],zed:['🧱','Zeď','+1 za každou spoluhráčku v zóně.'],oso:['🔒','Osobka','Při příchodu: nejsilnější soupeřka v zóně má -2 a nezíská žádná posílení.'],fau:['🟨','Faul','Při příchodu: žlutá nejsilnější soupeřce v zóně. Dvě žluté jsou červená a síla 0.'],
 pri:['🎯','Přihrávka','Při příchodu: spoluhráčky v zóně mají natrvalo +1.'],tem:['🎼','Tempo','+1 spoluhráčkám v obou ostatních zónách.'],pre:['🔁','Přesun','Jednou za zápas ji můžeš zdarma přesunout do jiné zóny.'],
 bre:['⚡','Brejk','Při příchodu: +3, když soupeř v tomhle kole hrál do stejné zóny.'],hve:['🌟','Hvězda večera','+4 ve 4. a 8. kole.'],zad:['','Bez schopnosti','Spoléhá na čistou sílu (+1).']};
const FORM={'4-4-2':['MF','Záložnice +1'],'4-3-3':['FW','Útočnice +1'],'5-3-2':['DF','Obránkyně a brankářka +1']};
const PERK=[['📣','Kotel','Všechny karty +1',(c)=>1],['🚩','Ofsajd','Útočnice -2',c=>c.pos==='FW'?-2:0],['👶','Akademie','Karty za 1 a 2 mají +2',c=>c.cost<3?2:0],['🥂','VIP lóže','Karty za 5 a víc mají +2',c=>c.cost>4?2:0],['🏠','Beton','Obrana a brankářka +2',c=>c.pos==='DF'||c.pos==='GK'?2:0],['↔️','Úzká lajna','Vejdou se jen 2 karty',null],['🌱','Hladký trávník','Bez zvláštního efektu',null],['🎩','Dirigentky','Záložnice +2',c=>c.pos==='MF'?2:0]];
const TAC={pres:['🔋','Vysoký presink','Každé kolo +1 energie'],star:['👑','Všechno na ni','Tvoje nejsilnější karta má +5'],bus:['🚌','Autobus','Obrana a brankářka +2'],tiki:['🕸️','Tiki-taka','Zóna se 3 a víc tvými kartami má +4'],dlou:['🚀','Dlouhý míč','Útočnice +2'],cers:['🧃','Čerstvé síly','Hned si lízni 2 karty'],lev:['🪙','Levné posily','Karty za 1 až 3 mají +1'],krid:['🪽','Po křídlech','Krajní zóny +3']};
const ZN=['Levé křídlo','Střed','Pravé křídlo'];
const trophies=()=>S.game.hi['kick:tr']||0;
function kTeam(L,ids){
  const base=[...new Map([...L,...owned(),...[...ROSTER].sort((a,b)=>calcOVR(a.stats)-calcOVR(b.stats))].map(p=>[p.id,p])).values()];
  const pk=(ids||[]).map(i=>L.find(p=>p.id===i)).filter(Boolean),rest=[...L].filter(p=>!pk.includes(p)).sort((a,b)=>calcOVR(b.stats)-calcOVR(a.stats));
  return[...new Map([...pk,...rest,...base].map(p=>[p.id,p])).values()].slice(0,15);
}
function kCards(T){
  const s=[...T].sort((a,b)=>calcOVR(a.stats)-calcOVR(b.stats)),gk=[...T].sort((a,b)=>(b.stats.VZT-calcOVR(b.stats))-(a.stats.VZT-calcOVR(a.stats)))[0];
  return s.map((p,i)=>{const d=k=>p.stats[k]-calcOVR(p.stats),m=[['FW',d('VZH')+4],['MF',Math.max(d('KOM'),d('KUC')-4)],['DF',Math.max(d('POD'),d('VZT'))-1]].sort((a,b)=>b[1]-a[1])[0][0],pos=p===gk?'GK':m;
    const h=[...p.name].reduce((a,c)=>a+c.codePointAt(0),p.age||0),sk=pos==='GK'?'zak':{DF:['zed','oso','fau'],MF:['pri','tem','pre'],FW:['bre','hve','pre']}[pos][h%3],k=COST[i]===1&&h%2&&pos!=='GK'?'zad':sk;
    return{id:p.id,p,pos,cost:COST[i],base:COST[i]*2+Math.max(0,Math.round((calcOVR(p.stats)-50)/18))+(k==='zad'?1:0),sk:k,perm:0,yel:0,mk:null,z:-1,mv:false,up:false}});
}
/* Síla karty v aktuálním stavu */
function kPow(M,s,c){
  if(c.yel>1)return 0;let v=c.base+c.perm;const me=M.z[c.z][s],op=M.z[c.z][1-s],on=q=>q.yel<2&&q.up;let b=0;const pf=PERK[M.pk[c.z]][3];
  if(pf)b+=pf(c);const f=FORM[M.fm[s]][0];if(f===c.pos||f==='DF'&&c.pos==='GK')b++;
  if(c.up){if(c.sk==='zak')b+=2*op.filter(q=>q.up).length;if(c.sk==='zed')b+=me.filter(q=>q!==c).length;if(c.sk==='hve'&&M.r%4===0)b+=4}
  M.z.forEach((z,i)=>{if(i!==c.z)b+=z[s].filter(q=>q.sk==='tem'&&on(q)).length});
  const t=M.tc[s];if(t==='bus'&&(c.pos==='DF'||c.pos==='GK'))b+=2;if(t==='dlou'&&c.pos==='FW')b+=2;if(t==='lev'&&c.cost<4)b++;if(t==='star'&&M.star[s]===c)b+=5;
  const mk=c.mk&&c.mk.z===c.z&&c.mk.yel<2;if(mk)b=Math.min(0,b)-2;
  return Math.max(0,v+b);
}
function kSum(M,s,i){const t=M.tc[s];return M.z[i][s].reduce((a,c)=>a+kPow(M,s,c),0)+(t==='tiki'&&M.z[i][s].length>2?4:0)+(t==='krid'&&i!==1&&M.z[i][s].length?3:0)}
const kCap=(M,i)=>PERK[M.pk[i]][1]==='Úzká lajna'?2:4;
const kStar=(M,s)=>{M.star[s]=M.z.flatMap(z=>z[s]).filter(c=>c.yel<2).sort((a,b)=>b.base+b.perm-a.base-a.perm)[0]};
const kTile=(c,v,x='')=>`<span class="kt p${c.pos} ${c.yel>1?'red':''}" ${x}><img alt="" draggable="false" src="${gSrc(c.p)}"><b class="kc">${c.cost}</b><b class="kp">${v}</b><em>${KS[c.sk][0]}</em>${c.yel===1?'<i class="yl"></i>':''}${c.mk&&c.mk.z===c.z&&c.z>=0?'<i class="klk">🔒</i>':''}<small>${esc(c.p.name)}</small></span>`;
const kInfo=c=>`<b>${esc(c.p.name)}</b> · ${POSN[c.pos]} · cena ${c.cost} · síla ${c.base+c.perm}<br>${KS[c.sk][0]} <b>${KS[c.sk][1]}:</b> ${KS[c.sk][2]}`;

function gKick(){
  const L=roster();let fm=S.game.fm||'4-4-2',ed=false,ids=(S.game.deck||[]).filter(i=>L.some(p=>p.id===i)),info=null;
  const d=()=>{const T=kTeam(L,ids),C=kCards(T),tr=trophies(),y=V().scrollTop;
    V().innerHTML=gHead('Zóna 90','Taktický karetní fotbal')+`<div class="spot kban"><div><b class="ktr">🏆 ${tr}</b><p class="hint">${tr<60?'Okresní přebor':tr<160?'Divize':tr<320?'Druhá liga':tr<560?'První liga':'Liga mistryň'}</p></div><div><b class="ktr">${S.game.hi['kick:w']||0}</b><p class="hint">výher</p></div><div><b class="ktr">${S.game.hi['kick:g']||0}</b><p class="hint">gólů</p></div></div>
    <p class="l">Rozestavení</p><div class="seg">${Object.entries(FORM).map(([k,f])=>`<button data-fm="${k}" aria-pressed="${k===fm}"><span style="font:600 17px/1.2 var(--num)">${k}</span><br><small style="font-size:11.5px;font-weight:500">${f[1]}</small></button>`).join('')}</div>
    ${ed?`<div class="box"><h2>Vyber až 15 karet (${ids.length})</h2><p class="hint" style="margin:4px 0 12px">Zbytek se doplní automaticky.</p><div class="grid g3 pickg">${[...L].sort((a,b)=>calcOVR(b.stats)-calcOVR(a.stats)).map(p=>`<button data-dk="${p.id}" aria-pressed="${ids.includes(p.id)}">${cardSVG(p,{still:true})}</button>`).join('')}</div></div>`
    :`<div class="box"><div class="row" style="justify-content:space-between;align-items:center"><h2>Sestava</h2>${L.length>15?'<button class="chip" id="ked">Upravit</button>':''}</div><p class="hint" style="margin:4px 0 10px">Cena a síla se řídí pořadím podle OVR. Ťukni na kartu a uvidíš schopnost.</p><div class="kdeck">${C.map((c,i)=>`<button data-inf="${i}">${kTile(c,c.base)}</button>`).join('')}</div><p class="kinf" id="kinf" role="status">${info!==null?kInfo(C[info]):L.length<15?`Máš ${L.length} karet, zbytek jsou hostující hráčky.`:''}</p></div>`}
    <div class="box"><h2>Pravidla</h2><ul class="warn"><li>Hraje se na 8 kol. V každém máš tolik energie, kolikáté je kolo.</li><li>Kartu přetáhni do zóny, nebo na ni ťukni a pak ťukni na zónu. Obě strany odkrývají naráz.</li><li>Po 4. a 8. kole dostaneš gól za každou zónu, kde máš vyšší součet síly.</li><li>O poločase si vybereš taktiku na druhou půlku.</li><li>Hecovačka zdvojnásobí trofeje i mince, výhru i ztrátu.</li></ul></div>
    <div class="stk"><button class="btn pri seal" id="kgo">${ed?'Uložit sestavu':'Výkop!'}</button></div>`;
    V().scrollTop=y;
    $$('[data-fm]').forEach(b=>b.onclick=()=>{fm=S.game.fm=b.dataset.fm;persist();d()});$$('[data-inf]').forEach(b=>b.onclick=()=>{info=+b.dataset.inf;$('#kinf').innerHTML=kInfo(C[info])});
    $$('[data-dk]').forEach(b=>b.onclick=()=>{const i=b.dataset.dk;ids=ids.includes(i)?ids.filter(x=>x!==i):ids.length<15?[...ids,i]:ids;d()});if($('#ked'))$('#ked').onclick=()=>{ed=true;ids=T.filter(p=>L.includes(p)).map(p=>p.id);d();V().scrollTop=0};
    $('#kgo').onclick=()=>{if(ed){S.game.deck=ids;persist();ed=false;info=null;d();V().scrollTop=0}else kPlay(T,fm)}};d();
}
function kPlay(T,fm){
  gEnd();const tr=trophies(),skill=clamp(.35+tr/700,.35,1),tgt=56+Math.min(30,tr/14);
  const E=shuf([...ROSTER].sort((a,b)=>Math.abs(calcOVR(a.stats)-tgt)-Math.abs(calcOVR(b.stats)-tgt)).slice(0,20)).slice(0,15);
  const M={r:0,z:[0,1,2].map(()=>[[],[]]),pk:shuf(PERK.map((_,i)=>i)).slice(0,3),fm:[fm,one(Object.keys(FORM))],tc:[null,null],star:[null,null],g:[0,0],en:[0,0],pen:[0,0],h:[[],[]],d:[[],[]],sub:[[],[]]};
  [T,E].forEach((t,s)=>{const C=shuf(kCards(t)),lo=C.filter(c=>c.cost<=2).slice(0,2),rest=C.filter(c=>!lo.includes(c)),sub=rest.filter(c=>c.pos!=='GK'&&c.cost>2).slice(0,4);M.sub[s]=sub;M.d[s]=rest.filter(c=>!sub.includes(c));M.h[s]=[...lo,M.d[s].pop()]});
  const foeN=one(['FC Panelák','Sokol Ghosting','Dynamo Instagram','SK Bývalá','Slavoj Pozdní odpověď','TJ Tinderova Lhota','Baník Drama']);
  let sel=null,pend=[],busy=true,rush=1,over=false,rr=1;
  V().innerHTML=`<div class="khd"><button class="iconbtn" id="kq" aria-label="Vzdát zápas"><svg viewBox="0 0 24 24"><path d="M6 21V4h11l-2 4 2 4H6"/></svg></button><div class="ksc"><span>Ty</span><b id="kg">0 : 0</b><span>${foeN}</span></div><button class="iconbtn" id="kr" aria-label="Hecovačka, zdvojnásobit sázku">2×</button></div><div class="kpips">${[1,2,3,4,5,6,7,8].map(i=>`<i id="pp${i}">${i%4?i:'⚽'}</i>`).join('')}</div>
  <div class="pitch" id="pt"><div class="grass"></div><div class="gol t"></div><div class="gol b"></div><div class="kzs">${[0,1,2].map(i=>`<div class="kz" data-z="${i}" role="button" tabindex="0" aria-label="${ZN[i]}"><div class="ksl en" id="e${i}"></div><div class="mid"><b class="pw1" id="q${i}">0</b><button class="pf" data-pf="${i}" aria-label="${PERK[M.pk[i]][1]}: ${PERK[M.pk[i]][2]}">${PERK[M.pk[i]][0]}<small>${PERK[M.pk[i]][1]}</small></button><b class="pw0" id="w${i}">0</b></div><div class="ksl me" id="m${i}"></div></div>`).join('')}</div><div id="kfx"></div><p class="acall" id="ac"></p></div>
  <p class="kinf" id="kinf" role="status"></p><div class="khand" id="hd"></div><div class="row"><span class="ken" id="ke"></span><button class="btn pri" id="kd" style="flex:1">Hotovo</button></div>`;
  V().scrollTop=0;
  const crw=Snd.loop('crowd',.9);Snd.p('wst',{d:.35});
  const fx=GC($('#kfx'),358,352,'Efekty zápasu');fx.cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';let balls=[];
  fx.loop((dt,t)=>{const x=fx.x;balls=balls.filter(b=>{b.t+=dt/b.d;const k=Math.min(1,b.t),e=1-(1-k)**2,X=b.a[0]+(b.b[0]-b.a[0])*e,Y=b.a[1]+(b.b[1]-b.a[1])*e,z=1+Math.sin(k*3.14)*1.1;fx.puff(X,Y,2,['#fff','#CDEFD8'],24,0,4);x.save();x.translate(X,Y-Math.sin(k*3.14)*34);x.rotate(k*14);x.scale(z,z);x.font='24px serif';x.textAlign='center';x.textBaseline='middle';x.fillText('⚽',0,0);x.restore();if(k>=1){b.r();return false}return true})});
  const ZX=i=>60+i*119,inf=t=>{const e=$('#kinf');if(e)e.innerHTML=t},call=(t,ms=1000)=>{const e=$('#ac');e.textContent=t;e.animate?.([{opacity:0,transform:'translate(-50%,-50%) scale(2)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.22},{opacity:1,offset:.75},{opacity:0,transform:'translate(-50%,-50%) scale(.9)'}],{duration:ms})};
  const left=()=>M.en[0]-pend.filter(p=>!p.mv).reduce((a,p)=>a+p.c.cost,0);
  function paint(){
    kStar(M,0);kStar(M,1);const pc=pend.map(p=>p.c);
    [0,1,2].forEach(i=>{$('#m'+i).innerHTML=M.z[i][0].map(c=>`<button class="kb ${pc.includes(c)?'pnd':''} ${sel===c?'sl1':''}" data-my="${c.id}">${kTile(c,kPow(M,0,c))}</button>`).join('');$('#e'+i).innerHTML=M.z[i][1].map(c=>c.up?`<button class="kb" data-en="${c.id}">${kTile(c,kPow(M,1,c))}</button>`:'<span class="kt bk">?</span>').join('');
      const a=kSum(M,0,i),b=M.z[i][1].filter(c=>c.up).reduce((q,c)=>q+kPow(M,1,c),0)+(kSum(M,1,i)-M.z[i][1].reduce((q,c)=>q+kPow(M,1,c),0));[['#w'+i,a],['#q'+i,b]].forEach(([q,n])=>{const e=$(q);if(e.textContent!==String(n)){e.textContent=n;e.animate?.([{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:300})}});
      const z=$(`[data-z="${i}"]`);z.className='kz '+(a>b?'win':b>a?'los':'')+(sel&&can(sel,i)?' can':'')});
    $('#hd').innerHTML=M.h[0].map((c,n)=>`<button class="kb ${sel===c?'sl1':''} ${c.cost>left()?'no':''}" style="--n:${n-(M.h[0].length-1)/2}" data-hd="${c.id}">${kTile(c,c.base+c.perm)}</button>`).join('');
    $('#ke').innerHTML=`⚡ ${left()}<small>/${M.en[0]}</small>`;$('#kg').textContent=`${M.g[0]} : ${M.g[1]}`;$('#kd').disabled=busy;[1,2,3,4,5,6,7,8].forEach(i=>$('#pp'+i).className=i<M.r?'dn':i===M.r?'on':'');
  }
  const can=(c,i)=>{if(M.z[i][0].length>=kCap(M,i)||c.z===i)return false;return c.z<0?c.cost<=left():c.sk==='pre'&&!c.mv&&c.up};
  function place(c,i){if(busy||!can(c,i)){if(!busy)toast(M.z[i][0].length>=kCap(M,i)?'V téhle zóně už není místo.':c.z<0?'Na tuhle kartu nemáš energii.':'Tahle karta se přesunout nemůže.');return}
    if(c.z<0){M.h[0]=M.h[0].filter(q=>q!==c);pend.push({c});c.z=i;M.z[i][0].push(c)}else{const f=c.z;M.z[f][0]=M.z[f][0].filter(q=>q!==c);c.z=i;c.mv=true;M.z[i][0].push(c);pend.push({c,mv:1,f})}
    sel=null;Snd.p('place',{pan:(i-1)*.4});Snd.vib(12);fx.puff(ZX(i),280,14,['#fff','#9BE3B5'],90);paint()}
  const back=c=>{const k=pend.findIndex(p=>p.c===c),p=pend[k];if(!p)return false;pend.splice(k,1);M.z[c.z][0]=M.z[c.z][0].filter(q=>q!==c);if(p.mv){c.z=p.f;c.mv=false;M.z[p.f][0].push(c)}else{c.z=-1;M.h[0].push(c)}sel=null;Snd.p('pick',{r:.9});paint();return true};
  /* Ovládání: ťuknutí i tažení */
  const all=()=>[...M.h[0],...M.h[1],...M.z.flatMap(z=>[...z[0],...z[1]])],byId=(id,s)=>(s?M.z.flatMap(z=>z[1]):[...M.h[0],...M.z.flatMap(z=>z[0])]).find(c=>c.id===id);
  let dg=null;const root=$('#v-game');
  const pd=e=>{const b=e.target.closest('[data-hd],[data-my]');if(!b||busy||over)return;const c=byId(b.dataset.hd||b.dataset.my,0);if(!c)return;dg={c,b,x:e.clientX,y:e.clientY,g:null,id:e.pointerId}};
  const pm=e=>{if(!dg||e.pointerId!==dg.id)return;if(!dg.g){if(Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<9)return;if(!(dg.c.z<0||dg.c.sk==='pre'&&!dg.c.mv&&dg.c.up)){dg=null;return}const g=dg.b.firstElementChild.cloneNode(true);g.classList.add('ghost');g.style.width=dg.b.offsetWidth+'px';document.body.append(g);dg.g=g;dg.b.style.opacity=.25;sel=dg.c;$$('.kz').forEach((z,i)=>z.classList.toggle('can',can(dg.c,i)))}
    dg.g.style.left=e.clientX+'px';dg.g.style.top=e.clientY-26+'px';e.preventDefault()};
  let skip=false;const pu=e=>{if(!dg)return;const D=dg;dg=null;if(!D.g)return;D.g.remove();skip=true;setTimeout(()=>skip=false,60);D.b.style.opacity='';sel=null;const z=document.elementFromPoint(e.clientX,e.clientY-10)?.closest?.('.kz');if(z&&e.type==='pointerup'&&can(D.c,+z.dataset.z))place(D.c,+z.dataset.z);else paint()};
  const ck=e=>{if(skip||over)return;const pf=e.target.closest('[data-pf]');if(pf&&!sel){const q=PERK[M.pk[pf.dataset.pf]];inf(`${q[0]} <b>${q[1]}:</b> ${q[2]}`);return}
    const b=e.target.closest('[data-hd],[data-my],[data-en]');
    if(b?.dataset.en){if(!sel){inf(kInfo(byId(b.dataset.en,1)));return}}
    else if(b?.dataset.hd){const c=byId(b.dataset.hd,0);sel=sel===c?null:c;Snd.p('pick');inf(kInfo(c));if(!busy)paint();return}
    else if(b&&!sel){const c=byId(b.dataset.my,0);if(!busy&&back(c)){inf('Karta je zpátky v ruce.');return}inf(kInfo(c));if(!busy&&c.sk==='pre'&&!c.mv&&c.up){sel=c;paint()}return}
    const z=e.target.closest('.kz');if(z&&sel)place(sel,+z.dataset.z)};
  const kd=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('kz')){e.preventDefault();if(sel)place(sel,+e.target.dataset.z)}};
  root.addEventListener('pointerdown',pd);addEventListener('pointermove',pm,{passive:false});addEventListener('pointerup',pu);addEventListener('pointercancel',pu);root.addEventListener('click',ck);root.addEventListener('keydown',kd);
  onEnd(()=>{over=true;dg?.g?.remove();$$('.ghost').forEach(g=>g.remove());root.removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);root.removeEventListener('click',ck);root.removeEventListener('keydown',kd)});
  $('#kr').onclick=()=>{if(rush===2||M.r>7)return;rush=2;$('#kr').setAttribute('aria-pressed','true');call('HECOVAČKA 2×');Snd.p('drum');Snd.p('cheer',{v:.35,d:.1});crw.set(1.6,1.04,.6);Snd.vib([40,30,80]);fx.sh=8;inf('Trofeje i mince se počítají dvakrát. Výhra i prohra.')};
  $('#kq').onclick=async()=>{if(over)return;if(await ask('Vzdát zápas?','Přijdeš jen o polovinu trofejí, co bys ztratil prohrou.','Vzdát'))if(!over)end(true)};
  /* Soupeř: hledá tah s největším přínosem, se silou podle trofejí */
  function ai(){let e=M.en[1];const U=()=>[0,1,2].reduce((a,i)=>a+Math.tanh((kSum(M,1,i)-kSum(M,0,i)+(Math.random()-.5)*(1-skill)*14)/6),0);const pl=[];
    const hide=pend.map(p=>[p,p.c.z]);hide.forEach(([p])=>{M.z[p.c.z][0]=M.z[p.c.z][0].filter(q=>q!==p.c);if(p.mv)M.z[p.f][0].push(p.c)});const zs=hide.map(([p])=>p.c.z);hide.forEach(([p])=>{if(p.mv)p.c.z=p.f});
    for(const c of M.z.flatMap(z=>z[1]))if(c.sk==='pre'&&!c.mv&&c.up){const u0=U(),f=c.z;let bz=f,bu=u0+.25;for(let i=0;i<3;i++)if(i!==f&&M.z[i][1].length<kCap(M,i)){M.z[f][1]=M.z[f][1].filter(q=>q!==c);M.z[i][1].push(c);c.z=i;const u=U();if(u>bu){bu=u;bz=i}M.z[i][1].pop();M.z[f][1].push(c);c.z=f}if(bz!==f){M.z[f][1]=M.z[f][1].filter(q=>q!==c);M.z[bz][1].push(c);c.z=bz;c.mv=true}}
    for(;;){let b=null;for(const c of M.h[1])if(c.cost<=e)for(let i=0;i<3;i++)if(M.z[i][1].length<kCap(M,i)){c.z=i;M.z[i][1].push(c);const u=U()+c.cost*.09;M.z[i][1].pop();c.z=-1;if(!b||u>b.u)b={u,c,i}}if(!b)break;b.c.z=b.i;M.z[b.i][1].push(b.c);M.h[1]=M.h[1].filter(q=>q!==b.c);e-=b.c.cost;pl.push(b.c)}
    hide.forEach(([p],n)=>{if(p.mv)M.z[p.f][0]=M.z[p.f][0].filter(q=>q!==p.c);p.c.z=zs[n];M.z[zs[n]][0].push(p.c)});return pl}
  const top=(s,i)=>M.z[i][s].filter(c=>c.up&&c.yel<2).sort((a,b)=>kPow(M,s,b)-kPow(M,s,a))[0];
  async function reveal(c,s,opp){c.up=true;const X=ZX(c.z),Y=s?70:285,k=KS[c.sk],say=(t,col,y=Y)=>fx.say(t,X,y,col,19);Snd.p('flip',{pan:(c.z-1)*.4});Snd.p('place',{d:.1,pan:(c.z-1)*.4});paint();fx.puff(X,Y,16,s?['#FF8A73','#fff']:['#7FE0A6','#fff'],110);
    let eff=false;if(c.sk==='bre'&&opp.some(q=>q.z===c.z)){c.perm+=3;say('BREJK +3','#FFE08A');Snd.p('wh2');eff=true}
    if(c.sk==='pri'){const a=M.z[c.z][s].filter(q=>q!==c&&q.up);a.forEach(q=>q.perm++);if(a.length){say('PŘIHRÁVKA','#9AD0FF');Snd.p('kick',{v:.6,r:1.15});eff=true}}
    if(c.sk==='oso'){const t=top(1-s,c.z);if(t){t.mk=c;say('OSOBKA','#C9B6FF',s?285:70);Snd.p('shield',{v:.7});eff=true}}
    if(c.sk==='fau'){const t=top(1-s,c.z);if(t){t.yel++;say(t.yel>1?'ČERVENÁ!':'ŽLUTÁ',t.yel>1?'#FF7A66':'#FFE04D',s?285:70);fx.sh=t.yel>1?12:5;Snd.p('hit',{v:.7});Snd.p('wst',{d:.12});if(t.yel>1)Snd.p(s?'groan':'cheer',{d:.35,v:.4});Snd.vib(40);eff=true}}
    if(eff){inf(`${k[0]} <b>${esc(c.p.name)}:</b> ${k[1]}`);Snd.tick();await wait(560)}else await wait(230);paint()}
  async function goals(){call(M.r===4?'POLOČAS':'KONEC ZÁPASU',1100);Snd.p(M.r===4?'wst':'wst3');crw.set(1.5,1.03,.5);await wait(1150);
    for(let i=0;i<3;i++){const a=kSum(M,0,i),b=kSum(M,1,i),e=$(`[data-z="${i}"]`);e.classList.add('foc');
      if(a===b){inf(`${ZN[i]}: ${a} proti ${b}, gól nepadl.`);await wait(650)}else{const s=a>b?0:1;inf(`${ZN[i]}: ${a} proti ${b}.`);Snd.p('kick');Snd.p('wh1',{d:.1});await new Promise(r=>balls.push({a:[ZX(i),s?100:252],b:[179,s?340:12],t:0,d:REDUCED?.05:.62,r}));M.g[s]++;fx.sh=14;fx.puff(179,s?335:18,60,s?['#FF8A73','#fff']:['#D4AF37','#7FE0A6','#fff'],280);call(s?'Gól soupeře':'GÓÓÓL!',900);Snd.p('net');Snd.p('hitB',{v:.5});Snd.p(s?'groan':'cheer',{v:s?.8:1});Snd.vib(s?60:[60,40,120]);$('#pt').classList.add('thud');setTimeout(()=>$('#pt')?.classList.remove('thud'),300);paint();await wait(900)}e.classList.remove('foc')}crw.set(.9,1,1)}
  function half(){return new Promise(res=>{let o=shuf(Object.keys(TAC)).slice(0,3);const d=$('#dlg'),dr=()=>{d.innerHTML=`<div><h2 id="dlgT">Poločas ${M.g[0]} : ${M.g[1]}</h2><p style="margin-bottom:12px">Vyber taktiku na druhou půlku.</p><div class="list">${o.map(k=>`<button class="li gi" data-t="${k}" style="grid-template-columns:44px 1fr"><span class="ge">${TAC[k][0]}</span><span><b>${TAC[k][1]}</b><small>${TAC[k][2]}</small></span></button>`).join('')}</div>${rr?'<button class="btn" id="krr" style="margin-top:12px">Jiné taktiky (-1 energie v 5. kole)</button>':''}</div>`;d.hidden=false;
      $$('[data-t]',d).forEach(b=>b.onclick=()=>{d.hidden=true;Snd.p('page');gF=gF.filter(f=>f!==cl);res(b.dataset.t)});if(rr)$('#krr').onclick=()=>{rr=0;M.pen[0]=1;const old=o;o=shuf(Object.keys(TAC).filter(k=>!old.includes(k))).slice(0,3);dr()}};d.onclick=d.onkeydown=null;const cl=()=>{d.hidden=true};onEnd(cl);dr();$('[data-t]',d).focus()})}
  const draw=s=>{if(M.h[s].length<7&&M.d[s].length)M.h[s].push(M.d[s].pop())};
  async function round(){M.r++;[0,1].forEach(s=>{if(M.r>2&&M.r<7&&M.sub[s].length){const c=M.sub[s].pop();M.d[s].splice(Math.floor(Math.random()*(M.d[s].length+1)),0,c)}draw(s);M.en[s]=M.r+(M.tc[s]==='pres'?1:0)-(M.r===5?M.pen[s]:0)});pend=[];sel=null;busy=true;paint();call(M.r===8?'Poslední kolo':`${M.r}. kolo`,900);Snd.p('pick',{d:.2});if(M.r===8){Snd.p('drum',{v:.7});crw.set(1.4,1.02,1)}await wait(600);busy=false;paint();inf(M.r===1?'Přetáhni kartu do zóny, nebo na ni ťukni a vyber zónu.':M.r%4===0?'Po tomhle kole padají góly!':`Do gólů ${M.r<4?`zbývá ${4-M.r+1}`:`zbývá ${8-M.r+1}`} ${((M.r<4?4:8)-M.r+1)<5?'kola':'kol'}.`)}
  $('#kd').onclick=async()=>{if(busy||over)return;busy=true;sel=null;const en=ai(),mine=pend.filter(p=>!p.mv).map(p=>p.c);pend=[];paint();await wait(350);
    const first=kSum(M,0,0)+kSum(M,0,1)+kSum(M,0,2)>=kSum(M,1,0)+kSum(M,1,1)+kSum(M,1,2)?0:1;
    for(const[L,s,O]of first?[[en,1,mine],[mine,0,en]]:[[mine,0,en],[en,1,mine]])for(const c of L)await reveal(c,s,O);
    await wait(300);if(M.r%4===0){await goals();if(M.r===8)return end();M.tc[0]=await half();M.tc[1]=one(Object.keys(TAC));[0,1].forEach(s=>{if(M.tc[s]==='cers'){draw(s);draw(s)}});call(TAC[M.tc[0]][1]);inf(`Tvoje taktika: <b>${TAC[M.tc[0]][1]}</b>. Soupeř: <b>${TAC[M.tc[1]][1]}</b>.`);paint();await wait(1500)}
    round()};
  function end(quit){if(over)return;over=true;const sm=s=>[0,1,2].reduce((a,i)=>a+kSum(M,s,i),0),A=sm(0),B=sm(1),tie=M.g[0]===M.g[1],w=quit?-1:Math.sign(M.g[0]-M.g[1]||A-B),H=S.game.hi;
    const ch=(quit?-8:w>0?25:w<0?-15:5)*rush,c=quit?5:Math.round((w>0?60:w<0?18:30)*rush+M.g[0]*4);H['kick:tr']=Math.max(0,trophies()+ch);if(!H['kick:tr'])delete H['kick:tr'];if(w>0){H['kick:w']=(H['kick:w']||0)+1;bumpQ('kick')}if(M.g[0])H['kick:g']=(H['kick:g']||0)+M.g[0];
    fin({title:quit?'Zápas vzdán':w>0?'Výhra!':w<0?'Prohra':'Remíza',text:`${M.g[0]} : ${M.g[1]} s týmem ${foeN}.${tie&&!quit&&w?` Rozhodla celková síla ${A} : ${B}.`:''} Trofeje ${ch>0?'+':''}${ch}.`,n:w>0?(M.g[0]-M.g[1]>=3?3:M.g[0]-M.g[1]>=1?2:1):0,coins:c,again:()=>kPlay(T,fm),back:'kick'})}
  round();
}

