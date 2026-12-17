/* ───────── Nová karta ───────── */
const group=(g,list,multi,cls='')=>`<div class="chips ${cls}" data-g="${g}" ${multi?'data-multi':''}>${list.map(v=>chip(v)).join('')}</div>`;
function renderNew(){
  const d=cur(),v=$('#v-new');stopCam();
  v.innerHTML=`<div id="sent" style="height:1px"></div>
  <div id="mystery"><div class="mc"></div><div style="min-width:0;flex:1"><p class="sub">Tajný spis // Karta před odhalením</p><p class="nm"></p><p class="hint who"></p><div class="more"><div class="meter"><i></i></div><p class="hint">Neznámé finální OVR. Hodnoť podle pocitu, číslo uvidíš až po odhalení.</p></div></div></div>
  <div class="row" style="justify-content:space-between;align-items:center"><h1 style="font-size:24px">${editing?'Upravit spis':'Nová karta'}</h1>${editing?'<button class="chip" data-a="canceledit">Zrušit úpravy</button>':''}</div>
  <p class="l">Rychlé předvolby archetypu</p><div class="chips scrollx">${PRESETS.map((p,i)=>`<button type="button" class="chip" data-preset="${i}">${p.n}</button>`).join('')}</div>

  <div class="box"><h2>Portrét</h2><div class="seg" style="margin-top:12px" id="ptabs"><button data-pt="cam">Fotoaparát</button><button data-pt="up">Nahrát fotku</button><button data-pt="svg">Vlastní portrét</button></div><div id="pbody"></div></div>

  <div class="box" id="galb"></div>
  <div class="box"><h2>A. Identita a základní údaje</h2>
   <div class="row"><div style="flex:1"><label class="l" for="f-name">Jméno / Přezdívka</label><input class="field" id="f-name" data-f="name" maxlength="24" autocomplete="off" placeholder="Třeba Klárka"><p class="errmsg" id="e-name" hidden>Doplň jméno nebo přezdívku.</p></div>
   <div style="width:96px"><label class="l" for="f-age">Věk</label><input class="field" id="f-age" data-f="age" type="number" inputmode="numeric" min="18" max="99" placeholder="18+"></div></div><p class="errmsg" id="e-age" hidden>Zadej věk 18 až 99. Zápisník je jen pro dospělé.</p>
   <label class="l" for="f-birth">Datum narození</label><input class="field" id="f-birth" data-f="birth" type="date" min="1920-01-01" style="-webkit-appearance:none;appearance:none;min-width:0"><p class="hint" id="h-birth" role="status" style="margin-top:5px"></p>
   <p class="l">Archetyp na kartě</p><div class="chips" data-g="role">${Object.entries(ROLES).map(([k,n])=>`<button type="button" class="chip" data-v="${k}">${k} · ${n}</button>`).join('')}</div>
   <p class="l">Znamení zvěrokruhu</p>${group('zodiac',ZODIAC)}
   <p class="l">Postava a vzhled</p>${group('looks',LOOKS,1)}
   <label class="l" for="f-city">Město / Čtvrť</label><input class="field" id="f-city" data-f="city" maxlength="60" placeholder="Praha, Karlín">
   <p class="l">Kde jsme se potkali</p><div class="chips" data-g="origin">${ORIGINS.map(v=>chip(v)).join('')}<button type="button" class="chip" data-a="customorigin">✏️ Jinde</button></div><input class="field" id="f-origin" maxlength="60" aria-label="Vlastní místo seznámení" placeholder="Napiš kde" style="margin-top:8px" hidden>
   <p class="l">Aktuální status</p>${group('status',STATUS)}</div>

  <div class="box"><h2>B. Vibe a životní styl</h2><p class="hint" style="margin-bottom:12px">Vyber, co sedí. Klidně víc věcí.</p>${group('vibes',VIBES,1)}</div>

  <div class="box"><h2>C. Hodnocení</h2><div id="sliders">${STATS.map(s=>s.k==='INT'?`<div class="sl"><div class="h"><label>${ico('INT')}<b>${s.n}</b></label><output id="o-INT"></output></div><p id="c-INT"></p><p class="est">Průměr čtyř posuvníků níže.</p><div class="subs">${ISUB.map(x=>`<div class="sl"><div class="h"><label for="s-${x.k}"><b>${x.n}</b></label><output id="o-${x.k}"></output></div><input type="range" id="s-${x.k}" data-is="${x.k}" min="0" max="99"><p id="c-${x.k}"></p></div>`).join('')}</div></div>`:`<div class="sl"><div class="h"><label for="s-${s.k}">${ico(s.k)}<b>${s.n}</b></label><output id="o-${s.k}"></output></div><input type="range" id="s-${s.k}" data-s="${s.k}" min="0" max="99"><p id="c-${s.k}"></p></div>`).join('')}
   <p class="l">Oblíbené polohy a preference</p><div class="chips pose" data-g="pos" data-multi id="g-pos"></div><div class="row" style="margin-top:9px"><input class="field" id="add-pos" maxlength="30" aria-label="Vlastní preference" placeholder="Vlastní preference"><button class="btn" style="width:auto" data-add="pos">Přidat</button></div><div id="topw" hidden><label class="l" for="f-top">Štítek na kartě</label><select class="field" id="f-top"></select><p class="hint" style="margin-top:6px">Štítek vidíš jen v aplikaci, ve staženém obrázku není.</p></div></div></div>

  <div class="box"><h2>D. Green flags a red flags</h2><p class="l">Green flags</p><div class="chips green" data-g="green" data-multi id="g-green"></div><div class="row" style="margin-top:9px"><input class="field" id="add-green" maxlength="60" aria-label="Vlastní green flag" placeholder="Vlastní green flag"><button class="btn" style="width:auto" data-add="green">Přidat</button></div>
   <p class="l">Red flags</p><div class="chips red" data-g="red" data-multi id="g-red"></div><div class="row" style="margin-top:9px"><input class="field" id="add-red" maxlength="60" aria-label="Vlastní red flag" placeholder="Vlastní red flag"><button class="btn" style="width:auto" data-add="red">Přidat</button></div></div>

  <div class="box"><h2>E. Tahák na rande a deník</h2><p class="l">Jazyk lásky</p>${group('love',LOVE)}
   <label class="l" for="f-drink">Oblíbený drink / jídlo</label><input class="field" id="f-drink" data-f="drink" maxlength="120" placeholder="Co jí objednat bez ptaní"><div class="chips" style="margin-top:8px">${DRINKS.map(x=>`<button type="button" class="chip" data-drink="${x}">+ ${x}</button>`).join('')}</div>
   <label class="l" for="f-date">Ideální rande / Co na ni platí</label><input class="field" id="f-date" data-f="date" maxlength="300" placeholder="Procházka, humor, včasný příchod">
   <label class="l" for="f-icks">Icks / Na co si dát pozor</label><input class="field" id="f-icks" data-f="icks" maxlength="300" placeholder="Hlavně nezmiňovat bývalou">
   <label class="l" for="f-notes">Podrobný příběh a poznámky</label><textarea class="field" id="f-notes" data-f="notes" maxlength="8000" placeholder="Jak jste se potkali, co bylo na prvním rande, jaký z ní máš dojem"></textarea></div>
  <div class="box" id="gmb"><h2>F. Chování ve hrách</h2><p class="hint" style="margin:4px 0 0">Platí jen v Herně, hlavně u Main holky a ve fotbálku.</p>
   <p class="l">Jak bude ve hrách vypadat</p><div class="seg" style="margin:0"><button type="button" data-glk="photo">📷 Fotka</button><button type="button" data-glk="svg">🎨 SVG model</button></div><p class="hint" id="glh" style="margin-top:7px"></p><button type="button" class="btn" id="gle" data-gle style="margin-top:9px">Nakreslit její SVG model</button>
   <label class="l" for="g-note">Poznámka k modelu</label><input class="field" id="g-note" maxlength="40" placeholder="Třeba: ta s brýlemi z Letné">
   ${TRT.map(t=>`<div class="sl"><div class="h"><label for="gt-${t[0]}"><b>${t[1]}</b></label><output id="go-${t[0]}"></output></div><input type="range" id="gt-${t[0]}" data-gt="${t[0]}" min="1" max="5"><div class="be"><span>${t[2]}</span><span>${t[3]}</span></div></div>`).join('')}
   <label class="l" for="g-hl">Její hlášky (každá na nový řádek)</label><textarea class="field" id="g-hl" maxlength="400" style="min-height:84px" placeholder="Co bude říkat v bublině"></textarea></div>
  <div class="finish">${editing?'<button class="btn pri seal" data-a="quiet">Uložit změny tiše</button><button class="btn" data-a="seal">Znovu spustit odhalení OVR</button>':'<button class="btn pri seal" data-a="seal">Zapečetit &amp; Odhalit kartu</button>'}</div>`;
  fillForm();renderPortrait();v.scrollTop=0;
  new IntersectionObserver(([e])=>$('#mystery')?.classList.toggle('compact',!e.isIntersecting&&v.scrollTop>40),{root:v,rootMargin:'40px 0px 0px'}).observe($('#sent'));
}
function syncGm(all){
  const d=cur(),g=d.gm;if(!$('#gmb'))return;$$('[data-glk]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.glk===(d.photo?g.look:'svg')));$('[data-glk=photo]').disabled=!d.photo;
  $('#glh').textContent=!d.photo?'Fotku zatím nemá, hraje její SVG model. Fotku nahraješ nahoře v Portrétu.':g.look==='photo'?'Ve hrách se objeví nahraná fotka. Výrazy a doplňky ukážou ikony.':'Ve hrách bude kreslený model se všemi výrazy. Na kartě zůstane fotka.';
  TRT.forEach(t=>{const v=g.t[t[0]],i=$('#gt-'+t[0]);i.style.setProperty('--p',(v-1)*25+'%');$('#go-'+t[0]).textContent=v;if(all)i.value=v});if(all){$('#g-note').value=g.note;$('#g-hl').value=g.hl}
}
function fillForm(){
  const d=cur();
  $$('#v-new [data-f]').forEach(i=>i.value=d[i.dataset.f]??'');
  STATS.forEach(s=>{if($('#s-'+s.k))$('#s-'+s.k).value=d.stats[s.k];syncSlider(s.k)});ISUB.forEach(x=>{$('#s-'+x.k).value=d.isub[x.k];syncSub(x.k)});
  const custom=d.origin&&!ORIGINS.includes(d.origin);$('#f-origin').hidden=!custom;$('#f-origin').value=custom?d.origin:'';
  syncChips();syncMystery();syncBirth();syncGm(true);renderGal();
}
function syncChips(){
  const d=cur();
  [['green',GREEN],['red',REDF],['pos',POSE]].forEach(([k,l])=>$('#g-'+k)&&($('#g-'+k).innerHTML=[...l,...d[k].filter(x=>!l.includes(x))].map(v=>chip(v)).join('')));
  $$('#v-new [data-g]').forEach(g=>{const val=d[g.dataset.g];$$('[data-v]',g).forEach(b=>b.setAttribute('aria-pressed',Array.isArray(val)?val.includes(b.dataset.v):val===b.dataset.v))});
  syncTop();
  $('[data-a=customorigin]').setAttribute('aria-pressed',!$('#f-origin').hidden);
}
function syncBirth(){const b=bd(cur().birth);$('#f-age').readOnly=!!b;$('#f-age').style.opacity=b?.65:1;$('#h-birth').textContent=b?`${signOf(b)}, ${ageOf(b)} let. Narozeniny má ${inDays(daysTo(b))}.`:'Nepovinné. Věk a znamení se doplní samy.'}
function syncSub(k){const x=ISUB.find(q=>q.k===k),v=cur().isub[k];$('#s-'+k).style.setProperty('--p',v/99*100+'%');$('#o-'+k).textContent=v;$('#c-'+k).textContent=x.c[v<40?0:v<65?1:v<85?2:3]}
function syncTop(){if(!$('#topw'))return;const d=cur();if(!d.pos.includes(d.top))d.top=d.pos[0]||'';$('#topw').hidden=!d.pos.length;$('#f-top').innerHTML=d.pos.map(x=>`<option ${x===d.top?'selected':''}>${esc(x)}</option>`).join('')}
function syncSlider(k){const s=STATS.find(x=>x.k===k),v=cur().stats[k],e=$('#s-'+k);e?.style.setProperty('--p',v/99*100+'%');$('#o-'+k).textContent=v;$('#c-'+k).textContent=s.c[v<40?0:v<65?1:v<85?2:3]}
function syncMystery(){
  const d=cur(),m=$('#mystery');if(!m)return;
  $('.mc',m).innerHTML=cardSVG(d,{mystery:true});$('.nm',m).textContent=d.name||'Beze jména';
  $('.who',m).textContent=[d.age&&d.age+' let',ROLES[d.role]].filter(Boolean).join(' · ');
  const done=[d.name,d.age,d.zodiac,d.looks.length,d.city,d.origin,d.vibes.length,d.green.length+d.red.length,d.love,d.drink,d.date,d.notes];
  $('.meter i',m).style.width=done.filter(Boolean).length/done.length*100+'%';
}
const vn=$('#v-new');
vn.addEventListener('input',e=>{
  const d=cur(),t=e.target;
  if(t.dataset.f){d[t.dataset.f]=t.dataset.f==='age'?(t.value===''?'':Math.round(+t.value)):t.value;
    if(t.dataset.f==='birth'){const b=bd(d.birth);if(b){d.age=ageOf(b);d.zodiac=signOf(b);$('#f-age').value=d.age;$('#e-age').hidden=true;$('#f-age').classList.remove('err');syncChips()}syncBirth()}
    const er=$('#e-'+t.dataset.f);if(er){er.hidden=true;t.classList.remove('err')}
    syncMystery()}
  else if(t.dataset.is){d.isub[t.dataset.is]=+t.value;d.stats.INT=subAvg(d.isub);syncSub(t.dataset.is);syncSlider('INT');if(Math.abs((t._l??-9)-t.value)>2){t._l=+t.value;Snd.p('tick',{r:.8+t.value/160,w:0})}}
  else if(t.id==='f-top')d.top=t.value;
  else if(t.dataset.gt){d.gm.t[t.dataset.gt]=+t.value;syncGm()}
  else if(t.id==='g-note')d.gm.note=t.value;
  else if(t.id==='g-hl')d.gm.hl=t.value;
  else if(t.dataset.s){d.stats[t.dataset.s]=+t.value;d.est=d.est.filter(k=>k!==t.dataset.s);if(t.dataset.s==='INT'){const f=d.stats.INT-subAvg(d.isub);ISUB.forEach(x=>d.isub[x.k]=clamp(d.isub[x.k]+f,0,99));if(subAvg(d.isub)!==d.stats.INT)d.isub=subAll(d.stats.INT)}syncSlider(t.dataset.s);if(Math.abs((t._l??-9)-t.value)>2){t._l=+t.value;Snd.p('tick',{r:.8+t.value/160,w:0})}}
  else if(t.id==='f-origin'){d.origin=t.value;syncMystery()}
  else return;
  saveDraft();
});
vn.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id?.startsWith('add-')){e.preventDefault();addFlag(e.target.id.slice(4))}});
function addFlag(k){const i=$('#add-'+k),v=i.value.trim(),d=cur();if(!v)return;if(!d[k].includes(v))d[k].push(v);i.value='';syncChips();syncMystery();saveDraft()}
vn.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=cur(),D=b.dataset;
  if(D.v!==undefined&&b.closest('[data-g]')){
    const g=b.closest('[data-g]'),k=g.dataset.g;
    if('multi'in g.dataset)d[k]=d[k].includes(D.v)?d[k].filter(x=>x!==D.v):[...d[k],D.v];
    else d[k]=d[k]===D.v&&k!=='role'&&k!=='status'?'':D.v;
    if(k==='origin')$('#f-origin').hidden=true;
    const st=g.scrollLeft;syncChips();g.scrollLeft=st;
    if(g.id)[...$$('[data-v]',g)].find(x=>x.dataset.v===D.v)?.focus({preventScroll:true});
    syncMystery();saveDraft();
  }else if(D.preset){const p=PRESETS[D.preset];d.stats=statObj(p.s);d.isub=subAll(d.stats.INT);d.est=[];d.role=p.role;d.vibes=[...p.v];d.green=[...p.g];d.red=[...p.r];fillForm();saveDraft();Snd.p('shuf');toast('Předvolba nastavena. Všechno můžeš doladit.')}
  else if(D.drink){const i=$('#f-drink');d.drink=d.drink?(d.drink.includes(D.drink)?d.drink:(d.drink+', '+D.drink).slice(0,120)):D.drink;i.value=d.drink;syncMystery();saveDraft()}
  else if(D.glk){d.gm.look=D.glk;syncGm();saveDraft()}
  else if('gle'in D){if(d.photo)d.gm.look='svg';stopCam();d.ptab='svg';renderPortrait();syncGm();saveDraft();$('#ptabs').scrollIntoView({block:'start',behavior:REDUCED?'auto':'smooth'});toast('Vyber účes, barvy a doplňky. Fotka na kartě zůstane.')}
  else if(D.add)addFlag(D.add);
  else if(D.pt){if(D.pt!=='cam')stopCam();d.ptab=D.pt;renderPortrait()}
  else if(D.av){d.avatar[D.av]=+D.i;if(d.photo)d.gm.look='svg';refreshAvatar();syncGm();saveDraft()}
  else if(D.a==='rand'){d.avatar=randAvatar();if(d.photo)d.gm.look='svg';refreshAvatar();syncGm();saveDraft()}
  else if(D.a==='customorigin'){const i=$('#f-origin');if(ORIGINS.includes(d.origin))d.origin='';i.hidden=false;i.value=d.origin;syncChips();i.focus()}
  else if(D.a==='camstart')startCam();
  else if(D.a==='camflip'){facing=facing==='user'?'environment':'user';startCam()}
  else if(D.a==='shoot')shoot();
  else if(D.a==='delphoto'){d.photo=null;renderPortrait();syncMystery();saveDraft()}
  else if(D.a==='canceledit'){editing=null;go('home')}
  else if(D.a==='quiet'){if(validate()){commit(finalize());src='own';toast('Změny uloženy.');go('home')}}
  else if(D.a==='seal'){if(validate()){stopCam();openReveal(finalize())}}
});
function validate(){
  const d=cur(),bn=!d.name.trim(),ba=!(d.age>=MIN_AGE&&d.age<=99);
  $('#e-name').hidden=!bn;$('#f-name').classList.toggle('err',bn);$('#e-age').hidden=!ba;$('#f-age').classList.toggle('err',ba);
  if(bn||ba){const t=$(bn?'#f-name':'#f-age');t.focus({preventScroll:true});vn.scrollTo({top:vn.scrollTop+t.getBoundingClientRect().top-vn.getBoundingClientRect().top-170});Snd.p('err');toast(bn?'Chybí jméno nebo přezdívka.':'Věk musí být 18 až 99.');return false}
  return true;
}
function finalize(){const d=cur();return clean({...d,id:editing?editing.id:uid(),demo:false,createdAt:editing?editing.createdAt:Date.now(),updatedAt:Date.now(),serial:editing?editing.serial:S.seq+1})}
function commit(p){
  const i=S.profiles.findIndex(x=>x.id===p.id);
  if(i>=0)S.profiles[i]=p;else{S.profiles.push(p);S.seq++}
  const ok=persist();if(editing)editing=null;else if(ok)clearDraft();else draft=blank();
  
}

/* Portrétní studio */
let stream=null,facing='user',camReq=0;
function stopCam(){camReq++;if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
function renderPortrait(){
  const d=cur(),b=$('#pbody');if(!b)return;
  $$('#ptabs button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pt===d.ptab));
  const file=(cap)=>`<label class="btn" style="cursor:pointer">${cap?'Otevřít foťák telefonu':d.photo?'Vybrat jinou fotku':'Vybrat fotku z galerie'}<input type="file" accept="image/*" ${cap?'capture="user"':''} data-file style="position:absolute;opacity:0;width:1px;height:1px"></label>`;
  if(d.ptab==='cam')b.innerHTML=`<div class="stage" id="stage">${d.photo?`<img alt="Aktuální fotka" src="${d.photo}">`:'<p class="msg">Kamera je vypnutá.</p>'}</div><div class="finish" style="margin-top:0" id="camb"><button class="btn pri" data-a="camstart">${d.photo?'Vyfotit znovu':'Zapnout kameru'}</button></div>`;
  else if(d.ptab==='up')b.innerHTML=`<div class="stage">${d.photo?`<img alt="Nahraná fotka" src="${d.photo}">`:'<p class="msg">Fotka se ořízne na 4:5 a zůstane jen v tomto zařízení.</p>'}</div><div class="finish" style="margin-top:0">${file()}${d.photo?'<button class="btn bad" data-a="delphoto">Odebrat fotku</button>':''}</div>`;
  else{
    b.innerHTML=`<div class="stage"><img id="avimg" alt="Náhled portrétu"></div>${d.photo?'<p class="hint" style="margin:8px 0 12px">Na kartě zůstane fotka, tenhle model se použije ve hrách. Fotku odebereš v záložce Nahrát fotku.</p>':''}<button class="btn" data-a="rand">Náhodný portrét</button>${Object.entries(AV).map(([k,o])=>`<p class="l">${o.n}</p>`+(o.c?`<div class="sw">${o.c.map((c,i)=>`<button type="button" data-av="${k}" data-i="${i}" title="${c[2]}" aria-label="${c[2]}" style="background:${c[0]==='ombre'?'linear-gradient(#3E281D,#DDB679)':c[0]}"></button>`).join('')}</div>`:`<div class="chips">${o.o.map((n,i)=>`<button type="button" class="chip" data-av="${k}" data-i="${i}">${n}</button>`).join('')}</div>`)).join('')}`;
    refreshAvatar(true);
  }
  const f=$('[data-file]',b);if(f)f.onchange=()=>f.files[0]&&upload(f.files[0]);
}
function refreshAvatar(){
  const d=cur(),i=$('#avimg');if(i)i.src=portraitSrc({avatar:d.avatar});
  $$('#pbody [data-av]').forEach(x=>x.setAttribute('aria-pressed',d.avatar[x.dataset.av]===+x.dataset.i));syncMystery();
}
function crop(src,w,h,mirror){
  const W=Math.min(480,Math.round(Math.min(w,h*.8)))||480,H=Math.round(W*1.25),c=document.createElement('canvas');c.width=W;c.height=H;
  const x=c.getContext('2d'),k=Math.max(W/w,H/h),dw=w*k,dh=h*k;x.fillStyle='#111';x.fillRect(0,0,W,H);if(mirror){x.translate(W,0);x.scale(-1,1)}
  x.drawImage(src,(W-dw)/2,(H-dh)/2,dw,dh);return c.toDataURL('image/jpeg',.82);
}
function setPhoto(u){cur().photo=u;renderPortrait();syncGm();syncMystery();saveDraft()}
async function upload(f){
  const u=URL.createObjectURL(f);
  try{const im=await loadImg(u);setPhoto(crop(im,im.naturalWidth,im.naturalHeight))}catch(e){toast('Tenhle soubor nejde otevřít jako obrázek. Zkus JPG nebo PNG.')}
  URL.revokeObjectURL(u);
}
async function startCam(){
  stopCam();const id=camReq;
  try{
    if(!navigator.mediaDevices?.getUserMedia)throw{name:'NoAPI'};
    const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1280},height:{ideal:1280}},audio:false});
    if(id!==camReq||!$('#stage')){s.getTracks().forEach(t=>t.stop());return}
    stream=s;$('#stage').innerHTML=`<video autoplay playsinline muted style="${facing==='user'?'transform:scaleX(-1)':''}"></video>`;$('#stage video').srcObject=s;
    $('#camb').innerHTML='<button class="btn pri" data-a="shoot">Vyfotit</button><button class="btn" data-a="camflip">Přepnout kameru</button>';
  }catch(e){
    if(id!==camReq||!$('#stage'))return;
    const m=e.name==='NotAllowedError'?'Přístup ke kameře je zakázaný. Povol ho v nastavení prohlížeče, nebo použij foťák telefonu.':e.name==='NotFoundError'?'Na tomhle zařízení jsem nenašel kameru.':'Prohlížeč tu kameru nepustí. Použij foťák telefonu nebo nahraj fotku.';
    $('#stage').innerHTML=`<p class="msg">${m}</p>`;
    $('#camb').innerHTML='<label class="btn pri" style="cursor:pointer">Otevřít foťák telefonu<input type="file" accept="image/*" capture="user" style="position:absolute;opacity:0;width:1px;height:1px"></label><button class="btn" data-a="camstart">Zkusit znovu</button>';
    const f=$('#camb input');f.onchange=()=>f.files[0]&&upload(f.files[0]);
  }
}
function shoot(){Snd.p('shut');const v=$('#stage video');if(!v||!v.videoWidth){toast('Kamera se ještě rozjíždí.');return}const u=crop(v,v.videoWidth,v.videoHeight,facing==='user');stopCam();setPhoto(u)}

