/* ───────── Karta (společná geometrie 600×840 pro SVG i canvas) ───────── */
const SHIELD='M300 18C345 44 400 52 452 40L500 28C520 62 545 78 578 84L578 640C578 700 540 728 480 752C410 780 345 796 300 826C255 796 190 780 120 752C60 728 22 700 22 640L22 84C55 78 80 62 100 28L148 40C200 52 255 44 300 18Z';
const FRAME='M216 100L512 100L544 132L544 448L512 480L216 480Z';
const CROWN='M-30 14L-36 -16L-16 0L0 -24L16 0L36 -16L30 14Z';
const POS=[[164,601],[164,642],[164,683],[164,724],[340,601],[340,642],[340,683],[340,724]];
const tagSize=t=>Math.min(17,250/Math.max(1,t.length*.6));
const nameSize=n=>Math.min(50,Math.max(27,790/Math.max(1,n.length)));
let cid=0;
function cardSVG(p,o={}){
  const ov=calcOVR(p.stats), tk=o.mystery?'mystery':tierKey(ov), t=TIERS[tk], i='c'+(++cid), nm=(p.name||'Neznámá').toUpperCase();
  const guil=[.86,.72,.58,.44,.3].map(s=>`<path d="${SHIELD}" transform="translate(300 420) scale(${s}) translate(-300 -420)"/>`).join('');
  const holo=tk==='crown'?`<g class="holo" opacity=".17"><path d="M-160 840L240 0L330 0L-70 840Z" fill="#7BD3C0"/><path d="M60 840L460 0L520 0L120 840Z" fill="#E6A0B8"/><path d="M250 840L650 0L760 0L360 840Z" fill="#F0D27A"/></g>`:'';
  const back=o.back;
  const body=back?`<g fill="${t.ac}" text-anchor="middle"><path d="${SHIELD}" transform="translate(300 410) scale(.42) translate(-300 -420)" fill="none" stroke="#D4AF37" stroke-width="7"/><text x="300" y="468" font-size="170" fill="#D4AF37">?</text><text class="mono" x="300" y="650" font-size="21" letter-spacing="2" fill="#B9B9C2">TAJNÝ SPIS</text></g>`
  :`<image href="${portraitSrc(p)}" x="216" y="100" width="328" height="380" preserveAspectRatio="xMidYMid slice" clip-path="url(#${i}f)"/><path d="${FRAME}" fill="none" stroke="${t.ac}" stroke-width="3"/>
  ${tk==='crown'?`<path d="${CROWN}" transform="translate(124 112)" fill="${t.ac}"/>`:''}
  <g text-anchor="middle" fill="${t.ink}"><g class="g-ovr"><text class="t-ovr${o.mystery?' mys':''}" x="124" y="248" font-size="118" style="font-weight:700">${o.mystery?'??':ov}</text></g>
  <text class="t-role" x="124" y="304" font-size="44" letter-spacing="2">${esc(p.role)}</text><path d="M84 326H164" stroke="${t.ac}" stroke-width="3"/>
  <text x="124" y="378" font-size="42">${esc((p.zodiac||'').split(' ')[0])}${p.zodiac?'︎':''}</text>
  <text x="124" y="436" font-size="32">${p.age?esc(p.age):''}</text><text x="124" y="462" font-size="19">${p.age?'LET':''}</text>
  <text class="t-name" x="300" y="547" font-size="${nameSize(nm)}" letter-spacing="1">${esc(nm)}</text></g>
  <path d="M110 562H490M300 576V728" stroke="${t.ac}" stroke-width="2" opacity=".75"/>
  <g fill="${t.ink}" font-size="38">${STATS.map((s,n)=>`<text class="t-s" data-k="${s.k}" x="${POS[n][0]+44}" y="${POS[n][1]}" text-anchor="end" style="font-weight:700">${o.mystery?'--':p.stats[s.k]}</text>`).join('')}</g>
  <g fill="none" stroke="${t.ink}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${STATS.map((s,n)=>`<path d="${ICO[s.k]}" transform="translate(${POS[n][0]+60} ${POS[n][1]-32}) scale(1.46)"/>`).join('')}</g>
  ${p.top&&!o.mystery?`<rect x="168" y="738" width="264" height="27" rx="13.5" fill="${t.ink}"/><text x="300" y="${751.5+tagSize(p.top)*.36}" font-size="${tagSize(p.top)}" text-anchor="middle" fill="${t.chip[0]}" letter-spacing=".4">${esc(p.top)}</text>`:''}
  <text class="mono" x="300" y="${p.top&&!o.mystery?784:768}" font-size="13" text-anchor="middle" fill="${t.ink}" opacity=".85">${o.mystery?'ZAPEČETĚNO':p.fic?'HRA-'+String(p.serial).padStart(2,'0'):'VZ-'+String(p.serial||0).padStart(4,'0')}</text>`;
  const label=o.mystery?`Tajná karta: ${p.name||'beze jména'}`:`${p.name}, ${t.n}, OVR ${ov}`;
  return `<svg class="card" viewBox="0 0 600 840" role="img" aria-label="${esc(label)}"><defs><linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="1">${t.bg.map((c,n)=>`<stop offset="${[0,.42,.62,1][n]}" stop-color="${c}"/>`).join('')}</linearGradient><linearGradient id="${i}s"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="${tk==='crown'?.42:.5}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="${i}c"><path d="${SHIELD}"/></clipPath><clipPath id="${i}f"><path d="${FRAME}"/></clipPath>${o.mystery?`<pattern id="${i}p" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0H8V8H0zM8 8H16V16H8z" fill="#fff" opacity=".035"/></pattern>`:''}</defs>
  <path d="${SHIELD}" fill="url(#${i}g)"/><g clip-path="url(#${i}c)">${o.mystery?`<rect width="600" height="840" fill="url(#${i}p)"/>`:''}${holo}<g fill="none" stroke="${t.ac}" stroke-width="2" opacity=".2">${guil}</g></g>
  <path d="${SHIELD}" fill="none" stroke="${t.ac}" stroke-width="5"/><path d="${SHIELD}" transform="translate(300 420) scale(.955) translate(-300 -420)" fill="none" stroke="${t.ac}" stroke-width="1.6" opacity=".7"/>
  ${body}${tk==='crown'&&!o.still||o.once?`<g clip-path="url(#${i}c)" pointer-events="none"><g class="${o.once?'sw1':'sweep'}" style="transform:translateX(-700px)"><path d="M0 840L260 0H430L170 840Z" fill="url(#${i}s)"/></g></g>`:''}</svg>`;
}
const loadImg=src=>new Promise((res,rej)=>{const im=new Image;im.onload=()=>res(im);im.onerror=rej;im.src=src});
async function cardCanvas(p,hideInt){
  try{await Promise.race([Promise.all(['700 100px Oswald','600 50px Oswald','500 38px Oswald','400 13px "JetBrains Mono"'].map(f=>document.fonts.load(f,'ŮŘčě09'))),new Promise(r=>setTimeout(r,1500))])}catch(e){}
  const c=document.createElement('canvas');c.width=600;c.height=840;const x=c.getContext('2d');
  const ov=calcOVR(p.stats),tk=tierKey(ov),t=TIERS[tk],sh=new Path2D(SHIELD),css=getComputedStyle(document.documentElement);
  const NUM=css.getPropertyValue('--num'),MONO=css.getPropertyValue('--mono');
  const g=x.createLinearGradient(22,18,578,826);t.bg.forEach((k,n)=>g.addColorStop([0,.42,.62,1][n],k));
  x.fillStyle=g;x.fill(sh);
  const scaled=(s,w,a)=>{x.save();x.translate(300,420);x.scale(s,s);x.translate(-300,-420);x.globalAlpha=a;x.strokeStyle=t.ac;x.lineWidth=w;x.stroke(sh);x.restore()};
  x.save();x.clip(sh);
  if(tk==='crown'){x.globalAlpha=.17;[['#7BD3C0',-160,240,330,-70],['#E6A0B8',60,460,520,120],['#F0D27A',250,650,760,360]].forEach(([k,a,b,d,e])=>{x.fillStyle=k;x.beginPath();x.moveTo(a,840);x.lineTo(b,0);x.lineTo(d,0);x.lineTo(e,840);x.fill()});x.globalAlpha=1}
  [.86,.72,.58,.44,.3].forEach(s=>scaled(s,2,.2));
  const sg=x.createLinearGradient(130,0,400,110);sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.2)');sg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=sg;x.fillRect(0,0,600,840);
  x.restore();scaled(1,5,1);scaled(.955,1.6,.7);
  const fr=new Path2D(FRAME);
  try{const im=await loadImg(portraitSrc(p));x.save();x.clip(fr);const k=Math.max(328/im.width,380/im.height),w=im.width*k,h=im.height*k;x.drawImage(im,216+(328-w)/2,100+(380-h)/2,w,h);x.restore()}catch(e){}
  x.strokeStyle=t.ac;x.lineWidth=3;x.stroke(fr);
  if(tk==='crown'){x.save();x.translate(124,112);x.fillStyle=t.ac;x.fill(new Path2D(CROWN));x.restore()}
  const T=(s,X,Y,size,w=600,al='center',fam=NUM,sp=0)=>{x.font=`${w} ${size}px ${fam}`;x.textAlign=al;if('letterSpacing'in x)x.letterSpacing=sp+'px';x.fillStyle=t.ink;x.fillText(s,X,Y)};
  T(String(ov),124,248,118,700);T(p.role,124,304,44,600,'center',NUM,2);
  if(p.zodiac)T(p.zodiac.split(' ')[0]+'︎',124,378,42);
  if(p.age){T(String(p.age),124,436,32);T('LET',124,462,19)}
  const nm=p.name.toUpperCase();T(nm,300,547,nameSize(nm),600,'center',NUM,1);
  x.globalAlpha=.75;x.lineWidth=2;x.beginPath();x.moveTo(110,562);x.lineTo(490,562);x.moveTo(300,576);x.lineTo(300,728);x.stroke();x.globalAlpha=1;
  x.lineWidth=3;x.beginPath();x.moveTo(84,326);x.lineTo(164,326);x.stroke();
  STATS.forEach((s,n)=>{T(s.k==='INT'&&hideInt?'••':String(p.stats[s.k]),POS[n][0]+44,POS[n][1],38,700,'right');x.save();x.translate(POS[n][0]+60,POS[n][1]-32);x.scale(1.46,1.46);x.strokeStyle=t.ink;x.lineWidth=2.1;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(ICO[s.k]));x.restore()});
  T('VIKTORŮV ZÁPISNÍK',300,768,13,400,'center',MONO,0);
  return c;
}
/* Uložení souboru. V APK (Capacitor) přes sdílení, v prohlížeči běžné stažení.
   Vrací 'file' (uloženo nebo sdíleno), 'view' (obrázek jen zobrazen), 'cancel' nebo 'no'. */
const CAP=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins||{}:null;
const IN_APP=()=>!!CAP()||/; wv\)/.test(navigator.userAgent);
const b64of=b=>new Promise((r,j)=>{const f=new FileReader;f.onload=()=>r(String(f.result).split(',')[1]);f.onerror=j;f.readAsDataURL(b)});
async function saveBlob(blob,name){
  if(IN_APP()){
    const P=CAP(),V=window.ViktorNative;
    if(V?.save)try{const id=uid(),d=await b64of(blob);return await new Promise(r=>{(window.__vnq=window.__vnq||{})[id]=r;window.__vn=(i,x)=>{const f=__vnq[i];if(f){delete __vnq[i];f(x)}};V.save(id,name,blob.type.split(';')[0],d)})}catch(e){}
    if(P?.Filesystem&&P?.Share){try{const{uri}=await P.Filesystem.writeFile({path:name,data:await b64of(blob),directory:'CACHE'});try{await P.Share.share({title:name,files:[uri]})}catch(e){return'cancel'}return'file'}catch(e){}}
    if(blob.type!=='image/png')return'no';
    const u=URL.createObjectURL(blob),d=$('#dlg');d.innerHTML=`<div style="text-align:center"><h2 id="dlgT">Karta jako obrázek</h2><p>Ukládání souborů tu není dostupné. Udělej snímek obrazovky.</p><img alt="" src="${u}" style="width:100%;max-height:60vh;object-fit:contain;margin-bottom:14px"><button class="btn pri">Zavřít</button></div>`;d.hidden=false;$('button',d).focus();d.onkeydown=null;d.onclick=e=>{if(e.target.closest('button')){d.hidden=true;d.onclick=null;URL.revokeObjectURL(u)}};return'view'}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);return'file';
}
async function downloadPNG(p){
  const hide=S.settings.hideInt;
  try{
    const c=await cardCanvas(p,hide),b=await new Promise(r=>c.toBlob(r,'image/png'));
    if(!b)throw 0;
    const R=await saveBlob(b,(norm(p.name).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'karta')+'-viktoruv-zapisnik.png');
    if(R==='file'){Snd.p('ok');toast((window.ViktorNative?'Karta je v galerii.':'Karta uložena.')+(hide?' Hodnota INT je v obrázku skrytá.':''))}
  }catch(e){toast('Obrázek se nepodařilo vytvořit. Zkus to znovu.')}
}

