/* ── Nevzbuď sousedy: rytmická hra. Ve scéně jen postel, emoji a sousedi. ── */
const SONGS=[{id:'ploužák',k:'plouzak',n:'Ploužák',b:84,m:10,l:1,d:'Klid, na zahřátí',r:[220,175,131,196]},{id:'funk',k:'funk',n:'Panelákový funk',b:108,m:13,l:2,d:'Svižnější, s osminkami',r:[165,196,147,123]},{id:'dnb',k:'dnb',n:'Drum & postel',b:140,m:17,l:4,d:'Soused volá domovníka',r:[110,131,98,147]}];
function gBed(){
  const lv=lvlOf(S.game.xp),L=roster();let who=L[0];
  const d=()=>{V().innerHTML=gHead('Nevzbuď sousedy','Drž rytmus, ať dům spí')+`<div class="box" style="margin-top:0"><h2>Ke které kartě zapsat rekord</h2><select class="field" id="bw" style="margin-top:10px" aria-label="Karta pro zápis rekordu">${L.map(p=>`<option value="${p.id}">${esc(p.name)}${S.game.rec[p.id]?.bed?` (${S.game.rec[p.id].bed} %)`:''}</option>`).join('')}</select><p class="hint" style="margin-top:8px">Rekord zůstane jen v Herně.</p></div><div class="list" style="margin-top:14px">${SONGS.map((s,i)=>`<button class="li gi" data-r="${i}" ${lv<s.l?'disabled style="opacity:.5"':''}><span class="ge">${lv<s.l?'🔒':['🎷','🕺','🥁'][i]}</span><span><b>${s.n}</b><small>${lv<s.l?`Od úrovně ${s.l}`:`${s.b} BPM. ${s.d}`}</small></span>${stars(S.game.st['bed:'+s.k]||0)}</button>`).join('')}</div><div class="box"><h2>Jak na to</h2><p class="hint" style="margin-top:6px">Ťukej vlevo a vpravo, když nota dojede na kroužek. Dlouhé noty podrž. Za každých 12 tref v řadě dostaneš polštář, který ztlumí celý dům.</p></div>`;
    $('#bw').value=who.id;$('#bw').onchange=e=>who=L.find(p=>p.id===e.target.value);$$('[data-r]').forEach(b=>b.onclick=()=>bedRun(SONGS[b.dataset.r],who))};d();
}
/* Dům v řezu: sousedi a pokoj s peřinou, bez postav. Sdílí ho obě hry. */
function bedHouse(g,nb,TOP){
  const{x}=g;
  const face=(X,Y,w,k,t)=>{const aw=w>70?2:w>35?1:0,s=w>70&&!REDUCED?Math.sin(t*38)*1.5:0;x.save();x.translate(X+s,Y+(aw?0:Math.sin(t*1.8+k)*1.5));
    if(k===2){x.fillStyle='#8A5A34';x.beginPath();x.ellipse(0,0,19,16,0,0,7);x.fill();x.fillStyle='#5E3A20';x.beginPath();x.ellipse(-17,2,6,13,.3,0,7);x.ellipse(17,2,6,13,-.3,0,7);x.fill();x.fillStyle='#E2BE92';x.beginPath();x.ellipse(0,7,10,7,0,0,7);x.fill();x.fillStyle='#17110D';x.beginPath();x.ellipse(0,3,4,3,0,0,7);x.fill()}
    else{x.fillStyle=['#F3CDB0','#E3B08A'][k];x.beginPath();x.arc(0,0,18,0,7);x.fill();if(k===0){x.fillStyle='#E9EAF0';x.beginPath();x.arc(0,-6,19,3.14,0);x.fill();x.fillStyle='#C2375B';x.beginPath();x.moveTo(-19,-8);x.quadraticCurveTo(0,-36,24,-22);x.lineTo(19,-8);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(25,-21,5,0,7);x.fill()}else{x.fillStyle='#3A2416';x.beginPath();x.ellipse(0,8,11,4,0,0,7);x.fill();x.fillRect(-18,-8,5,8);x.fillRect(13,-8,5,8)}}
    const ey=k===2?-4:-1;x.strokeStyle=x.fillStyle='#1B1210';x.lineWidth=2;x.lineCap='round';[-7,7].forEach(e=>{if(!aw){x.beginPath();x.arc(e,ey,4,.2,2.9);x.stroke()}else{x.fillStyle='#fff';x.beginPath();x.arc(e,ey,aw===2?5:4,0,7);x.fill();x.fillStyle='#1B1210';x.beginPath();x.arc(e,ey,2,0,7);x.fill();if(aw===2){x.beginPath();x.moveTo(e-5*Math.sign(e),ey-5);x.lineTo(e+5*Math.sign(e),ey-9);x.stroke()}}});
    if(aw===2){x.fillStyle='#5A1218';x.beginPath();x.ellipse(0,k===2?11:11,6,4+Math.abs(Math.sin(t*12))*2,0,0,7);x.fill()}x.restore();
    if(!aw){const z=(t*.5+k*.3)%1;x.globalAlpha=1-z;g.txt('z',X+20+z*9,Y-14-z*18,10+z*9,'#C9D2EE');x.globalAlpha=1}if(aw===2)g.txt(k===2?'HAF!':k?'TICHO!':'JEŽÍŠ!',X,Y-34,14,'#FFB09B','center',1)};
  const roomB=(X,Y,W,H,w,i,t)=>{const l=w/100;g.rr(X,Y,W,H,5,`rgb(${30+l*150|0},${32+l*100|0},${58+l*10|0})`);x.strokeStyle='#4B4350';x.lineWidth=5;x.strokeRect(X,Y,W,H);g.rr(X+9,Y+H-18,W-18,13,5,['#6B4E77','#3F5A63','#7A5236'][i]);face(X+W/2,Y+H-32,w,i,t);g.rr(X+9,Y+7,W-18,5,3,'rgba(0,0,0,.5)');g.rr(X+9,Y+7,(W-18)*l,5,3,w>70?'#FF6A4D':w>35?'#FFC24D':'#6FCF9F')};
  return(tt,bn,bp,calm)=>{
    x.fillStyle=g.grad(0,TOP,'#0E1230','#252A55');x.fillRect(0,0,358,TOP);x.fillStyle='#fff';for(let i=0;i<24;i++){x.globalAlpha=.3+.4*Math.abs(Math.sin(tt+i));x.fillRect((i*67)%358,(i*37)%60,1.6,1.6)}x.globalAlpha=1;x.fillStyle='#F1E6B8';x.beginPath();x.arc(330,24,11,0,7);x.fill();
    x.fillStyle='#5A2B2B';x.beginPath();x.moveTo(8,34);x.lineTo(34,10);x.lineTo(290,10);x.lineTo(318,34);x.fill();g.rr(14,32,298,196,3,'#6F655E');
    roomB(20,38,286,52,nb[0].w,0,tt);roomB(216,95,90,126,nb[1].w,1,tt);roomB(20,168,190,53,nb[2].w,2,tt);
    g.rr(20,95,190,68,5,'#3A1F36');x.strokeStyle='#4B4350';x.lineWidth=5;x.strokeRect(20,95,190,68);const gl=x.createRadialGradient(178,112,2,178,112,70);gl.addColorStop(0,'rgba(255,170,110,.5)');gl.addColorStop(1,'rgba(255,170,110,0)');x.fillStyle=gl;x.fillRect(23,98,184,62);
    x.save();x.translate(178,97);x.rotate(Math.sin(tt*3)*.05+bn*.14);x.strokeStyle='#17110D';x.lineWidth=1.5;x.beginPath();x.moveTo(0,0);x.lineTo(0,12);x.stroke();x.fillStyle='#FFC98A';x.beginPath();x.moveTo(-9,21);x.lineTo(-4,12);x.lineTo(4,12);x.lineTo(9,21);x.fill();x.restore();
    x.save();x.translate(44,113);x.rotate(bn*.2);g.rr(-9,-8,18,16,2,'#D4AF37');g.rr(-6,-5,12,10,1,'#5E8FA8');x.restore();
    const by=bn*5+Math.sin(bp*3.14)*1.2;x.save();x.translate(0,by);g.rr(62,114,7,44-by,3,'#8A5A34');g.rr(160,130,7,28-by,3,'#8A5A34');g.rr(66,140,98,11,4,'#E9E1D2');g.rr(70,130,28,12,6,'#fff');x.fillStyle='#B32F47';x.beginPath();x.moveTo(94,142);x.bezierCurveTo(102,122+bn*4,122,128-bn*4,134,127);x.bezierCurveTo(152,122-bn*5,160,130,164,135);x.lineTo(164,151);x.lineTo(94,151);x.fill();x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=2;x.beginPath();x.moveTo(100,146);x.quadraticCurveTo(130,138,160,146);x.stroke();x.restore();if(calm>0){x.globalAlpha=calm;x.font='34px serif';x.textAlign='center';x.fillText('🤫',115,122);x.globalAlpha=1}
  }}
function bedRun(G,who){
  gEnd();const v=V();v.innerHTML=gHead(G.n,esc(who.name),'bed')+`<div id="kh" class="khost bedh"></div><button class="btn" id="pil" disabled>🛏️ Polštář: 12 tref v řadě</button>`;
  const g=GC($('#kh'),358,520,'Dům v řezu a dvě dráhy s notami'),{x}=g,bt=60/G.b,TOT=G.m*4,notes=[],R=rng(G.b*7);let side=0;
  for(let b=4;b<TOT;){const dn=G.b>=100,hold=R()<.13&&b%2===0;side=R()<.62?1-side:side;notes.push({t:b*bt,l:side,h:hold?bt*1.6:0});if(hold){b+=2;continue}const r=R();if(dn&&r<.26){side=1-side;notes.push({t:(b+.5)*bt,l:side,h:0});b+=1}else b+=(!dn&&r<.22)?2:1}
  const N=notes.length,TOP=232,HIT=456,LX=[104,254],sp=G.b>=130?1.15:1.5,nb=[{n:'Babi',w:0},{n:'Pan Novák',w:0},{n:'Azor',w:0}];
  let t0=performance.now()/1000+1.6,combo=0,mx=0,sc=0,hits=0,bn=0,press=[0,0],hb=[null,null],pil=0,calm=0,over=false,sb=0,muf=0;const now=()=>performance.now()/1000-t0;Snd.init();
  const noise=(a,msg,X)=>{combo=0;const q=one(nb);q.w=Math.min(100,q.w+a*(muf>0?.3:1));g.say(msg,X,HIT-50,'#FF9B7D',22);g.sh=7;const qi=nb.indexOf(q);Snd.p('crk',{v:.7});if(q.w>32)Snd.p(['knock','grum','bark'][qi],{d:.09,v:.35+q.w/140,pan:[0,.5,-.4][qi],r:qi===0?1.2:1,w:.4});Snd.vib(25);if(q.w>=100)end(q)};
  const hit=l=>{if(over)return;press[l]=.16;const t=now(),n=notes.find(q=>!q.d&&q.l===l&&Math.abs(q.t-t)<.17);if(!n){if(t>2*bt)noise(7,'VRZ!',LX[l]);return}
    const q=Math.abs(n.t-t),pf=q<.06;n.d=1;hits+=pf?1:.7;combo++;mx=Math.max(mx,combo);sc+=Math.round((pf?100:60)*(1+Math.min(3,combo/12)));bn=1;g.say(pf?'PERFEKTNÍ':'DOBŘE',LX[l],HIT-50,pf?'#8BE8B4':'#FFE08A',pf?24:20);g.puff(LX[l],HIT,pf?18:9,l?['#F0647A','#FFD0D8']:['#7FB8FF','#fff'],150);if(Math.random()<.6)g.heart(ri(120,200),120,one(['❤️','💕','✨']));Snd.p('bed',{v:pf?1:.75,r:l?1.1:.95,pan:l?.25:-.25});if(pf)Snd.p('pop',{r:l?1.35:1.1,v:.8});Snd.vib(12);
    nb.forEach(b=>b.w=Math.max(0,b.w-1.4));if(n.h){n.on=1;hb[l]=n}if(combo%12===0){pil=1;Snd.p('shim');pb()}};
  const rel=l=>{const n=hb[l];if(!n)return;hb[l]=null;n.on=0;if(now()<n.t+n.h-.2)noise(8,'BRZO',LX[l]);else{sc+=120;Snd.p('spark',{v:.6});g.say('+120',LX[l],HIT-50,'#8BE8B4',22)}};
  const pb=()=>{const b=$('#pil');b.disabled=!pil;b.className='btn'+(pil?' pri':'');b.textContent=pil?'🛏️ Hodit polštář: ztlumit dům':'🛏️ Polštář: 12 tref v řadě'};
  const ptr={};g.cv.style.touchAction='none';g.cv.onpointerdown=e=>{e.preventDefault();const l=g.pos(e)[0]<179?0:1;ptr[e.pointerId]=l;g.cv.setPointerCapture?.(e.pointerId);hit(l)};g.cv.onpointerup=g.cv.onpointercancel=e=>{if(e.pointerId in ptr){rel(ptr[e.pointerId]);delete ptr[e.pointerId]}};
  const K={ArrowLeft:0,ArrowRight:1,f:0,j:1},kd=e=>{if(e.key in K&&!e.repeat){e.preventDefault();hit(K[e.key])}},ku=e=>{if(e.key in K)rel(K[e.key])};addEventListener('keydown',kd);addEventListener('keyup',ku);
  const hid=()=>{if(document.hidden&&!over)gGo('bed')};document.addEventListener('visibilitychange',hid);onEnd(()=>{over=true;removeEventListener('keydown',kd);removeEventListener('keyup',ku);document.removeEventListener('visibilitychange',hid);Snd.stop()});
  $('#pil').onclick=()=>{if(!pil)return;pil=0;calm=1;muf=5;nb.forEach(b=>b.w=Math.max(0,b.w-38));Snd.p('pil');g.puff(160,130,40,['#fff','#E9E1D2'],170,60,7);g.say('PŠŠŠT',160,90,'#fff',32);pb()};
  function end(who_){if(over)return;over=true;if(who_){Snd.p('bark',{d:.05});Snd.p('knock',{d:.2,w:.4});Snd.p('grum',{d:.5});Snd.vib([80,60,80])}const p=Math.round(hits/N*100);gT(()=>{const ok=!who_,n=!ok?0:p>=88?3:p>=68?2:1;if(ok){recUp(who.id,'bed',p);bumpQ('bed')}const r=S.game.rec[who.id]?.bed;
    fin({key:ok?'bed:'+G.k:null,title:!ok?`${who_.n} je vzhůru`:n===3?'Dům spí jako dudek':n===2?'Jen někdo zachrápal':'O fous',text:ok?`Rytmus ${p} %, nejdelší série ${mx}, skóre ${sc}. ${esc(who.name)} má rekord ${r} %.`:'Zítra na schodech koukej do země.',n,coins:ok?Math.round(p*.45)+G.b/4|0:10,again:()=>bedRun(G,who),back:'bed'})},900)}
  const house=bedHouse(g,nb,TOP);
  g.loop((dt,tt)=>{const t=now(),bp=((t/bt)%1+1)%1;bn=Math.max(0,bn-dt*5);muf=Math.max(0,muf-dt);calm=Math.max(0,calm-dt);press=press.map(p=>Math.max(0,p-dt));
    while(sb*bt/2<t+.15&&!over&&sb<TOT*2){const o=sb*bt/2-t,b=sb>>1;if(o>-.05){const a=Math.max(0,o);if(sb%2===0){if(G.b<130||b%4!==1&&b%4!==3)Snd.p('dk',{d:a,w:0,j:0});if(b%2)Snd.p('ds',{d:a,w:.2,j:0});if(Snd.ctx)Snd.tone(G.r[(b>>2)%4]/2*(b%4===3?1.5:1),a,bt*.8,{type:'triangle',g:.13});Snd.p('dh',{d:a,v:.6,w:0})}else{Snd.p('dh',{d:a,w:0});if(G.b>=130&&b%4===2)Snd.p('dk',{d:a,w:0,v:.8,j:0})}if(sb%32===20&&nb[1].w<35)Snd.p('snore',{d:a,pan:.5,w:.4});if(sb%8===0&&Snd.ctx)[1,1.25,1.5].forEach(m=>Snd.tone(G.r[(b>>2)%4]*m*2,a,bt*3.4,{g:.035,a:.2}))}sb++}
    house(tt,bn,bp,calm);
    x.fillStyle=g.grad(TOP,520,'#15111C','#241A2E');x.fillRect(0,TOP,358,288);
    [0,1].forEach(l=>{const X=LX[l],c=l?'240,100,122':'127,184,255';x.fillStyle=g.grad(TOP,HIT+50,`rgba(${c},0)`,`rgba(${c},${.14+press[l]*2.4})`);x.fillRect(X-46,TOP,92,288);x.strokeStyle=`rgba(${c},.28)`;x.lineWidth=2;x.beginPath();x.moveTo(X-46,TOP);x.lineTo(X-46,520);x.moveTo(X+46,TOP);x.lineTo(X+46,520);x.stroke();x.strokeStyle=`rgb(${c})`;x.lineWidth=5;x.beginPath();x.arc(X,HIT,31+Math.sin(bp*3.14)*2-press[l]*22,0,7);x.stroke()});
    x.save();x.beginPath();x.rect(0,TOP,358,288);x.clip();
    for(const n of notes){const y=HIT-(n.t-t)/sp*(HIT-TOP),X=LX[n.l],c=n.l?'#F0647A':'#7FB8FF';
      if(n.h&&(!n.d||n.on)&&t<n.t+n.h){const y2=HIT-(n.t+n.h-t)/sp*(HIT-TOP),yb=n.on?HIT:y;if(yb>TOP){x.globalAlpha=n.on?.9:.5;g.rr(X-12,Math.max(TOP,y2),24,yb-Math.max(TOP,y2),12,c);x.globalAlpha=1}if(n.on&&Math.random()<.5)g.puff(X,HIT,1,[c,'#fff'],90,0,4)}
      if(n.on&&t>=n.t+n.h){n.on=0;hb[n.l]=null;sc+=120;g.say('+120',X,HIT-50,'#8BE8B4',22)}
      if(n.d)continue;if(t-n.t>.17){n.d=1;n.x=1;if(!over)noise(13,'MINUTÍ',X);continue}
      if(y>TOP-5&&y<520){x.fillStyle=c;x.beginPath();x.arc(X,Math.max(TOP+3,y),24,0,7);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.arc(X,Math.max(TOP+3,y),9,0,7);x.fill()}}
    x.restore();x.fillStyle='#4B4350';x.fillRect(0,TOP-3,358,5);g.txt(String(sc),179,TOP+20,20,'#F6E4AE','center',1);if(combo>2)g.txt(combo+'×',179,TOP+52,26+bn*8,'#fff','center',1);
    if(t<0)g.txt(t<-.9?'Připrav se':'Jdeme',179,350,36,'#fff','center',1);g.rr(0,516,358*clamp(t/(TOT*bt),0,1),4,0,'#D4AF37');
    if(t>TOT*bt+.6&&!over)end(null)});
}

