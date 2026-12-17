/* ───────── Galerie: až 4 další fotky ke kartě ───────── */
const GMAX=4,galOk=u=>typeof u==='string'&&u.length<3e6&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(u);
/* Zachová poměr stran, delší strana nejvýš 1080. Překreslením zmizí i údaje o místě focení. */
async function galRead(f){const u=URL.createObjectURL(f);try{const im=await loadImg(u),w=im.naturalWidth,h=im.naturalHeight,k=Math.min(1,1080/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const x=c.getContext('2d');x.fillStyle='#111';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.8)}finally{URL.revokeObjectURL(u)}}
async function galAdd(p,files){const F=[...files],free=GMAX-p.gal.length;let ok=0,bad=0;for(const f of F.slice(0,free))try{const u=await galRead(f);if(p.gal.length<GMAX){p.gal.push(u);ok++}}catch(e){bad++}
  if(ok)Snd.p('ok');const T=[ok&&`Přidáno: ${ok}`,bad&&`nejde otevřít: ${bad} (zkus JPG nebo PNG)`,F.length>free&&`do galerie se vejdou jen ${GMAX}`].filter(Boolean).join(', ');if(T)toast(T[0].toUpperCase()+T.slice(1)+'.');return ok}
const galGrid=p=>`<div class="gal">${p.gal.map((u,i)=>`<button type="button" data-gi="${i}" aria-label="Otevřít fotku ${i+1} z ${p.gal.length}"><img alt="" src="${u}"></button>`).join('')}${p.gal.length<GMAX?`<label class="gadd"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span>${p.gal.length?'Přidat':'Přidat fotky'}</span><input type="file" accept="image/*" multiple data-gadd aria-label="Přidat fotky do galerie"></label>`:''}</div>`;
const galHead=p=>`<div class="row" style="justify-content:space-between;align-items:baseline"><h2>Galerie</h2><span class="sub">${p.gal.length}/${GMAX}</span></div>`;
/* Ve formuláři: ukládá se až s kartou */
function renderGal(){const b=$('#galb');if(!b)return;const d=cur();b.innerHTML=galHead(d)+galGrid(d)+'<p class="hint" style="margin-top:8px">Další fotky ke kartě. Vidět jsou jen v jejím detailu, na kartě ani v obrázku PNG nebudou.</p>';const ch=()=>{renderGal();saveDraft()};
  const i=$('[data-gadd]',b);if(i)i.onchange=async()=>{if(await galAdd(d,i.files))ch();else i.value=''};$$('[data-gi]',b).forEach(x=>x.onclick=()=>openLb(d,+x.dataset.gi,()=>{ch();renderPortrait();syncGm();syncMystery()}))}
/* V detailu: ukládá se hned */
function bindGal(p){const b=$('#galv');if(!b)return;const sh=$('[data-gs]',b);if(sh)sh.onclick=()=>sharePics(p,p.gal);const ch=()=>{p.updatedAt=Date.now();persist();const y=$('#sheet').scrollTop;openSheet(p.id);$('#sheet').scrollTop=y;if(tab==='home')renderHome()};
  const i=$('[data-gadd]',b);if(i)i.onchange=async()=>{if(await galAdd(p,i.files))ch();else i.value=''};$$('[data-gi]',b).forEach(x=>x.onclick=()=>openLb(p,+x.dataset.gi,ch))}
/* Prohlížeč přes celou obrazovku: listuje se tahem, šipkami nebo klávesami */
let lbClose=null;
function openLb(p,at,ch){
  lbClose?.();const e=document.createElement('div'),ar=d=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`,un=[$('#sheet'),$('#views'),$('nav')].map(n=>[n,n.inert]),pf=document.activeElement;e.id='lb';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Galerie');un.forEach(([n])=>n.inert=true);
  const has=()=>p.photo?1:0,L=()=>[...(p.photo?[p.photo]:[]),...p.gal];let i=at+has();
  const key=v=>{if($('#dlg').hidden===false)return;if(v.key==='Escape'){v.stopPropagation();v.preventDefault();lbClose()}else if(v.key==='ArrowLeft')to(i-1);else if(v.key==='ArrowRight')to(i+1)};
  lbClose=()=>{lbClose=null;removeEventListener('keydown',key,true);e.remove();un.forEach(([n,v])=>n.inert=v);if(pf?.isConnected)pf.focus({preventScroll:true})};
  const to=(n,j)=>{const t=$('.lbt',e);i=clamp(n,0,L().length-1);t.scrollTo({left:i*t.clientWidth,behavior:j||REDUCED?'auto':'smooth'});bar()};
  const bar=()=>{const n=L().length,main=i<has();$('.lbn',e).textContent=`${i+1} z ${n}`;$('.lbp',e).disabled=!i;$('.lbx',e).disabled=i>=n-1;$('.lba',e).innerHTML='<button class="btn pri" data-ls>Sdílet</button>'+(main?'<p>Hlavní fotka karty</p>':'<button class="btn" data-lm>Dát na kartu</button><button class="btn bad" data-ld>Smazat</button>');$('[data-ls]',e).onclick=()=>sharePics(p,[L()[i]]);if(main)return;
    $('[data-lm]',e).onclick=async()=>{const g=i-has(),u=p.gal[g],old=p.photo;try{const im=await loadImg(u);p.photo=crop(im,im.naturalWidth,im.naturalHeight)}catch(_){toast('Fotku se nepodařilo použít.');return}if(old)p.gal[g]=old;else p.gal.splice(g,1);p.ptab='up';Snd.p('ok');lbClose();ch();toast(old?'Nová hlavní fotka je na kartě. Původní je v galerii.':'Fotka je na kartě.')};
    $('[data-ld]',e).onclick=async()=>{if(!await ask('Smazat fotku?','Z galerie zmizí natrvalo.'))return;undoSet(null);p.gal.splice(i-has(),1);Snd.p('del');if(p.gal.length){draw();to(i,true);ch(true)}else{lbClose();ch()}}};
  const draw=()=>{e.innerHTML=`<div class="lbh"><span class="lbn"></span><button class="iconbtn" data-lc aria-label="Zavřít galerii">${ar('M6 6l12 12M18 6L6 18')}</button></div><div class="lbt">${L().map((u,k)=>`<div><img alt="Fotka ${k+1}" src="${u}"></div>`).join('')}</div><button class="iconbtn lbp" aria-label="Předchozí fotka">${ar('M15 5l-7 7 7 7')}</button><button class="iconbtn lbx" aria-label="Další fotka">${ar('M9 5l7 7-7 7')}</button><div class="lba"></div>`;
    $('[data-lc]',e).onclick=()=>lbClose();$('.lbp',e).onclick=()=>to(i-1);$('.lbx',e).onclick=()=>to(i+1);const t=$('.lbt',e);let q;t.onscroll=()=>{clearTimeout(q);q=setTimeout(()=>{const n=Math.round(t.scrollLeft/t.clientWidth);if(n!==i&&n<L().length){i=n;bar()}},90)}};
  draw();$('#shell').append(e);addEventListener('keydown',key,true);to(i,true);$('[data-lc]',e).focus({preventScroll:true});Snd.p('page');
}
/* Sdílení fotek jako obrázků. Kde to prohlížeč neumí, stáhnou se. */
async function sharePics(p,L){
  const F=await Promise.all(L.map(async(u,i)=>new File([await(await fetch(u)).blob()],`${slug(p.name||'fotka')}${L.length>1?'-'+(i+1):''}.jpg`,{type:/^data:(image\/\w+)/.exec(u)[1]})));
  if(navigator.canShare?.({files:F})){try{await navigator.share({files:F});Snd.p('ok');return}catch(e){if(e.name==='AbortError')return}}
  let n=0;for(const f of F){const R=await saveBlob(f,f.name);if(R==='file')n++;if(F.length>1)await new Promise(r=>setTimeout(r,350))}if(n){Snd.p('save');toast(n===1?'Sdílení tu nejde, fotka je stažená.':`Sdílení tu nejde, staženo fotek: ${n}.`)}
}

