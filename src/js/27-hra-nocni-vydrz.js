/* ── Noční výdrž (18+): let srdce nočním městem. Výška = tempo, pás ukazuje, co přijde. Karta slouží jen k zápisu rekordu. ── */
/* b střed, a rozkmit, f rychlost vlny, w šířka pásu, p body, en výdrž/s, nz hluk/s */
const NST=[{e:'🌙',n:'Pomalé zahřátí',s:'Zahřátí',c:'127,184,255',b:66,a:8,f:.9,w:17,p:.8,en:6,nz:-2},{e:'🎷',n:'Střední tempo',s:'Střední',c:'79,200,145',b:92,a:13,f:1.3,w:15,p:1.1,en:-.8,nz:1},{e:'🔥',n:'Svižný rytmus',s:'Svižný',c:'255,150,84',b:118,a:16,f:1.8,w:14,p:1.6,en:-2.8,nz:2.4},{e:'🤫',n:'Tichý režim',s:'Tichý',c:'178,150,255',b:74,a:6,f:.7,w:12,p:.6,en:2.5,nz:-9},{e:'⚡',n:'Finální sprint',s:'Sprint',c:'240,100,140',b:145,a:9,f:2.5,w:13,p:2.3,en:-4.6,nz:4.2}];
const NLV=[{k:'a',e:'🌆',n:'Klidná noc',d:'60 sekund, široký pás',T:60,w:1.35,h:.7,al:.1,par:[0,5000,12000]},{k:'b',e:'🌃',n:'Dlouhá noc',d:'80 sekund, budíky a výpadky',T:80,w:1.1,h:1,al:.17,par:[0,7000,15000]},{k:'c',e:'🌌',n:'Bezesná noc',d:'100 sekund pro ostřílené',T:100,w:.92,h:1.2,al:.22,par:[0,8000,17000]}];
const NEVT={gold:['Zlatá vlna','Hvězdy mají dvojnásobek'],tap:['Ťukej do tepu','Ťukni, když se kruh zavře'],dark:['Výpadek proudu','Vidíš jen kousek před sebe']};
function nightNew(L,R=Math.random){const ev=shuf(['gold','tap','dark']);return{L,R,t:0,tm:66,want:66,sg:[{k:0,t:-9}],k:0,hold:0,good:0,out:0,st:[0,0,0,0,0],en:100,nz:8,hp:3,sc:0,mu:1,mx:1,fv:0,fever:0,str:0,stars:0,inT:0,hr:74,safe:2,puff:0,it:[],sp:1.6,evq:ev.map((k,i)=>({k,t:L.T*[.2,.46,.7][i]})),ev:null,evT:0,bt:0,tapHit:0,log:[],end:null}}
const nWave=(k,t)=>{const G=NST[k],q=t*G.f;return G.b+G.a*(k===2?Math.asin(Math.sin(q))*.64:Math.sin(q)*.75+Math.sin(q*.43+1)*.25)};
/* Pás v čase t: po přepnutí se plynule přelije do nového stylu, ale až kus před hráčem */
function nLane(s,t){
  let i=s.sg.length-1;while(i>0&&s.sg[i].t>t)i--;const a=s.sg[i],p=s.sg[i-1],G=NST[a.k];let c=nWave(a.k,t),w=G.w,k=a.k;
  if(p&&t<a.t+.8){const q=clamp((t-a.t)/.8,0,1),z=q*q*(3-2*q);c=nWave(p.k,t)*(1-z)+c*z;w=NST[p.k].w*(1-z)+w*z;if(z<.5)k=p.k}
  if(s.ev==='tap'){c=c*.35+92*.65;w=Math.max(w,16)}
  return{c,k,w:w*s.L.w*(1-.48*clamp((s.st[s.k]-7)/6,0,1))*(s.fever>0?1.7:1)};
}
function nightPick(s,k){if(k===s.k||s.end)return 0;const up=s.good>=3.5;s.k=k;s.sg=[s.sg.at(-1),{k,t:s.t+.75}];s.good=s.hold=0;s.out=-1.6;if(up){s.mu=Math.min(6,s.mu+1);s.mx=Math.max(s.mx,s.mu)}return up?2:1}
const nightFever=s=>{if(s.fv<100||s.fever>0||s.end)return false;s.fv=0;s.fever=6;s.en=Math.min(100,s.en+25);return true};
function nightTap(s){if(s.ev!=='tap'||s.end)return null;const d=Math.min(s.bt,1-s.bt)*60/92,id=Math.round(s.bc+s.bt);if(d<.16&&s.tapHit!==id){s.tapHit=id;const pf=d<.07;s.sc+=(pf?60:35)*s.mu;s.fv=Math.min(100,s.fv+(pf?9:6));return pf?2:1}return 0}
function nightStep(s,dt){
  if(s.end)return s;s.log=[];s.t+=dt;s.hold+=dt;s.safe=Math.max(0,s.safe-dt);s.puff=Math.max(0,s.puff-dt);s.fever=Math.max(0,s.fever-dt);
  s.tm+=(clamp(s.want,45,165)-s.tm)*Math.min(1,dt*(s.puff?3:13));s.st=s.st.map((v,i)=>i===s.k?v+dt*(s.fever>0?.3:1):Math.max(0,v-dt*.9));
  s.bt+=dt*92/60;while(s.bt>=1){s.bt--;s.bc=(s.bc||0)+1}s.bc=s.bc||0;
  if(s.ev){s.evT-=dt;if(s.evT<=0){s.log.push(['evend',s.ev]);s.ev=null}}else if(s.evq.length&&s.t>s.evq[0].t){s.ev=s.evq.shift().k;s.evT=s.ev==='dark'?6:7;s.log.push(['ev',s.ev])}
  const G=NST[s.k],z=nLane(s,s.t),q=Math.abs(s.tm-z.c),ok=s.in=q<=z.w,H=s.L.h,F=s.fever>0,fin=s.t>s.L.T-15?1.4:1;
  if(ok){s.good+=dt;s.inT+=dt;s.out=Math.min(0,s.out);s.sc+=dt*12*G.p*fin*s.mu*(F?2:1)*(1-.3*q/z.w);s.fv=Math.min(100,s.fv+dt*1.6)}
  else{s.out+=dt;if(s.out>1.7){s.out=0;if(s.mu>1){s.mu--;s.log.push(['mu'])}}}
  s.en=clamp(s.en+dt*(G.en*(G.en<0?(F?0:H):1)-(ok||s.safe?0:1.6)),0,100);s.nz=clamp(s.nz+dt*(G.nz*(G.nz>0?(F?.4:H):1)+(ok||s.safe?0:4.5*H)),0,100);
  s.hr+=clamp(44+s.tm*.72+(100-s.en)*.14+(F?10:0)-s.hr,-14*dt,14*dt);s.hr=clamp(s.hr,70,170);
  /* předměty letí proti srdci v pásu */
  s.sp-=dt;if(s.sp<=0&&s.t<s.L.T-3.5){const r=s.R(),g=s.ev==='gold';s.sp=g?.26:.5;const T=s.t+3.4;let k='star';if(!g){if(r<s.L.al)k='alarm';else if(r<s.L.al+.08)k='en';else if(r<s.L.al+.15)k='moon'}
    s.it.push({k,t:T,o:k==='alarm'?(s.R()<.5?-1:1)*(.5+s.R()*.5):Math.sin(T*1.9)*.62})}
  for(const i of s.it){if(i.d||i.t-s.t>.06)continue;if(s.t-i.t>.1){i.d=2;if(i.k==='star')s.str=0;continue}const l=nLane(s,i.t),v=l.c+i.o*l.w;if(Math.abs(s.tm-v)<(i.k==='alarm'?6:F?22:10)){i.d=1;i.v=v;
    if(i.k==='star'){s.stars++;s.str++;s.sc+=15*s.mu*(s.ev==='gold'?2:1)*(F?2:1);s.fv=Math.min(100,s.fv+3);if(s.str%12===0&&s.mu<6){s.mu++;s.mx=Math.max(s.mx,s.mu);s.log.push(['mup'])}}
    else if(i.k==='en')s.en=Math.min(100,s.en+18);else if(i.k==='moon')s.nz=Math.max(0,s.nz-22);else if(F)s.sc+=40;else{s.nz=Math.min(100,s.nz+15);s.str=0;if(s.mu>1)s.mu--}
    s.log.push(['it',i.k,i])}}
  s.it=s.it.filter(i=>s.t-i.t<.5);
  const lose=(r,f)=>{s.hp--;s.safe=3;s.mu=1;s.str=0;f();s.log.push(['hp',r]);if(s.hp<=0)s.end=r};
  if(s.nz>=100)lose('nz',()=>s.nz=45);else if(s.en<=0)lose('en',()=>{s.en=50;s.puff=1.5});
  if(!s.end&&s.t>=s.L.T){s.end='ok';s.sc+=s.hp*150}return s}
function gNight(){
  const L=spPool();let who=L[0];
  V().innerHTML=gHead('Noční výdrž','Tempo, styl a tři životy')+`<div class="box" style="margin-top:0"><h2>Ke které kartě zapsat rekord</h2><select class="field" id="bw" style="margin-top:10px" aria-label="Karta pro zápis rekordu">${L.map(p=>`<option value="${p.id}">${esc(p.name)}${S.game.rec[p.id]?.night?` (${S.game.rec[p.id].night} b.)`:''}</option>`).join('')}</select><p class="hint" style="margin-top:8px">Ve hře se karta neukazuje.</p></div><div class="list" style="margin-top:14px">${NLV.map((l,i)=>`<button class="li gi" data-nl="${i}"><span class="ge">${l.e}</span><span><b>${l.n}</b><small>${l.d}</small></span>${stars(S.game.st['night:'+l.k]||0)}</button>`).join('')}</div><div class="box"><h2>Jak na to</h2><p class="hint" style="margin-top:6px">Táhni prstem nahoru a dolů: srdce letí výš, když zrychlíš. Drž ho v barevném pásu a sbírej ⭐.</p><p class="hint" style="margin-top:8px">Pás se po chvíli zužuje. Přepni styl a získáš násobič až 6×. ⚡ dobije výdrž, 🌙 uklidní dům, ⏰ ho budí. Plná horečka ti dá na šest sekund široký pás a dvojnásobek.</p></div>`;
  $('#bw').onchange=e=>who=L.find(p=>p.id===e.target.value);$$('[data-nl]').forEach(b=>b.onclick=()=>nightRun(NLV[b.dataset.nl],who));
}
function nightRun(L,who){
  gEnd();V().innerHTML=gHead(L.n,'Drž srdce v pásu','night')+`<div id="kh" class="khost bedh"></div><button class="btn" id="nfv" disabled>🔥 Horečka</button><div class="nst">${NST.map((n,i)=>`<button data-ns="${i}" aria-pressed="${!i}" aria-label="${n.n}"><span>${n.e}</span><small>${n.s}</small><i></i></button>`).join('')}</div>`;V().scrollTop=0;
  const W=358,H=492,g=GC($('#kh'),W,H,'Noční město, srdce letí světelným pásem, dole na střeše skáče postel'),{x}=g,s=nightNew(L),HX=86,T0=96,B0=392,Y=v=>B0-(v-45)/120*(B0-T0),VX=86,heart=new Path2D('M0 12C-22 -4 -13 -20 -3 -13Q-1 -11 0 -8Q1 -11 3 -13C13 -20 22 -4 0 12Z');
  let lead=2.4,over=false,hb=0,pu=0,mp=0,mb=0,tr=[],ban=null,dk=0,shk=0,br=0,inn=false,lc=3,dragY=null,moved=0;Snd.init();
  const rnd=rng(77),sky=[0,1].map(l=>{const a=[];let X=0;while(X<760){const w=26+rnd()*34;a.push({X,w,h:(l?50:95)+rnd()*(l?70:95),win:Array.from({length:40},()=>rnd())});X+=w+(l?4:0)}return{a,W:X}}),st=Array.from({length:46},()=>[rnd()*W,rnd()*250,rnd()]);
  const sty=k=>{const q=nightPick(s,k);if(!q)return;$$('[data-ns]').forEach(c=>c.setAttribute('aria-pressed',+c.dataset.ns===k));if(q===2){g.say(`NÁSOBIČ ${s.mu}×`,179,150,'#8BE8B4',24);Snd.p('shim',{r:.9+s.mu*.06})}else Snd.p('tab');Snd.vib(12)};
  $$('[data-ns]').forEach(b=>b.onclick=()=>sty(+b.dataset.ns));
  const fev=()=>{if(nightFever(s)){Snd.p('fire');Snd.p('tGold',{v:.7});Snd.vib([30,30,80]);g.say('HOREČKA!',179,200,'#FFD98A',40);g.puff(HX,Y(s.tm),50,['#FFD98A','#FF9654','#fff'],260)}};$('#nfv').onclick=fev;
  const tap=()=>{const q=nightTap(s);if(q===null||lead>0)return;if(q){g.say(q===2?'PERFEKTNÍ':'DOBŘE',HX+40,Y(s.tm)-34,q===2?'#8BE8B4':'#FFE08A',22);Snd.p('pop',{r:q===2?1.4:1.1});Snd.vib(15);g.puff(HX,Y(s.tm),14,['#fff','#F0647A'],150)}else Snd.p('nope',{v:.4})};
  g.cv.onpointerdown=e=>{e.preventDefault();dragY=g.pos(e)[1];moved=0;try{g.cv.setPointerCapture(e.pointerId)}catch(_){}tap()};
  g.cv.onpointermove=e=>{if(dragY===null)return;const y=g.pos(e)[1],d=dragY-y;dragY=y;moved+=Math.abs(d);s.want=clamp(s.want+d*120/(B0-T0)*1.2,45,165)};g.cv.onpointerup=g.cv.onpointercancel=()=>dragY=null;
  const key={},kd=e=>{if(/^Arrow(Up|Down)$/.test(e.key)){e.preventDefault();key[e.key]=1}else if(/^[1-5]$/.test(e.key))sty(e.key-1);else if(e.key===' '&&!e.repeat){e.preventDefault();s.ev==='tap'?tap():fev()}},ku=e=>delete key[e.key];addEventListener('keydown',kd);addEventListener('keyup',ku);
  const hid=()=>{if(document.hidden&&!over)gGo('night')};document.addEventListener('visibilitychange',hid);onEnd(()=>{over=true;removeEventListener('keydown',kd);removeEventListener('keyup',ku);document.removeEventListener('visibilitychange',hid);Snd.stop()});
  function end(){over=true;const ok=s.end==='ok',sc=Math.round(s.sc),n=ok?sc>=L.par[2]?3:sc>=L.par[1]?2:1:0;if(ok){Snd.p('win');g.puff(179,200,80,['#FFD98A','#F0647A','#fff','#8BE8B4'],300);g.say('SVÍTÁ!',179,190,'#FFE9B5',44)}else{Snd.p('lose');g.say(s.end==='nz'?'DŮM JE VZHŮRU':'DOŠLA ŠŤÁVA',179,190,'#FF9B7D',34)}
    gT(()=>{const old=S.game.rec[who.id]?.night||0;if(sc>old)recUp(who.id,'night',sc);fin({key:ok?'night:'+L.k:null,title:ok?['Dotaženo do rána','Slušná výdrž','Maratonec'][n-1]:s.end==='nz'?'Soused má trumpetu':'Dobij baterky',text:`${sc} bodů, ⭐ ${s.stars}, v pásu ${Math.round(s.inT/Math.max(1,s.t)*100)} % času, násobič až ${s.mx}×.${sc>old?' Nový rekord je zapsaný na vybrané kartě.':` Rekord karty zůstává ${old}.`}${ok&&n<3?` Na další hvězdu je potřeba ${L.par[n]}.`:''}`,n,coins:clamp(Math.round(sc/250),8,90),again:()=>nightRun(L,who),back:'night'})},1300)}
  /* Postel na střeše: skáče podle tempa, v Tichém režimu jen pochrupuje, v horečce lítá peří */
  let bb=0,bl=0;
  function bed(dt,t,F){
    if(lead<=0&&!over)bb+=dt*s.tm/60;const q=bb%1,sd=Math.floor(bb)%2?1:-1,A=REDUCED?1.5:s.k===3?1.5:(3+(s.tm-45)/120*17)*(F?1.35:1)*(lead>0?0:1),up=Math.sin(q*Math.PI)*A,sq=q<.14||q>.9?1:0,rot=Math.sin(q*Math.PI)*sd*A*.0052,BX=232,G0=472;
    x.fillStyle='#0A0716';x.fillRect(0,G0,W,H-G0);x.fillStyle='#2A2140';x.fillRect(0,G0,W,4);for(let i=0;i<9;i++)x.fillRect(i*44,G0+10,30,3);fx0(x,24,G0);
    if(bl!==Math.floor(bb)){bl=Math.floor(bb);if(lead<=0&&!over){if(s.k!==3){Snd.p('bed',{v:.16+A/90,r:.92+(s.tm-45)/500+(sd>0?.06:0),w:.05});if(s.tm>105)Snd.p('crk',{v:.12})}for(const d of[-62,62])g.puff(BX+d,G0-2,A>9?5:2,['rgba(200,190,230,.8)','#8E83B4'],50+A*4,60,4);if(F||A>14)g.puff(BX-40+Math.random()*60,G0-58,F?5:2,['#fff','#EDE6D8'],120,-12,5)}}
    x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(BX,G0+3,78-up*.9,5,0,0,7);x.fill();
    x.save();x.translate(BX,G0-up);x.rotate(rot);x.scale(1+sq*.015,1-sq*.05);
    g.rr(-78,-66,11,66,4,'#8A5A34');g.rr(-82,-72,19,9,4,'#A8713F');g.rr(68,-42,10,42,4,'#8A5A34');g.rr(64,-47,18,8,4,'#A8713F');g.rr(-70,-58,8,30,3,'#6E4526');g.rr(-72,-24,144,12,3,'#6E4526');
    const w=Math.sin(q*Math.PI*2)*Math.min(4,A*.3);g.rr(-68,-38,137,17,7,'#EFE7D8');g.rr(-68,-28,137,4,2,'#CFC4B0');
    x.save();x.translate(-44,-46-up*.28);x.rotate(-.1-rot*3);g.rr(-19,-9,40,17,8,'#fff');g.rr(-14,-6,28,3,2,'rgba(0,0,0,.07)');x.restore();
    x.fillStyle=F?'#E8862E':'#B32F47';x.beginPath();x.moveTo(-26,-36);x.bezierCurveTo(-14,-58-w*2-up*.22,6,-50+w,20,-52-w);x.bezierCurveTo(40,-55+w-up*.16,62,-46,70,-38);x.lineTo(71,-18);x.quadraticCurveTo(24,-13+w,-28,-19);x.fill();x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=2;x.beginPath();x.moveTo(-18,-30);x.quadraticCurveTo(22,-40-w,64,-28);x.moveTo(6,-49);x.quadraticCurveTo(10,-34,4,-18);x.moveTo(40,-49);x.quadraticCurveTo(42,-34,38,-17);x.stroke();
    x.restore();if(s.k===3&&!over)for(let i=0;i<2;i++){const z=(t*.5+i*.5)%1;x.globalAlpha=1-z;g.txt('z',BX-34+z*12,G0-62-z*22,12+z*9,'#C9D2EE');x.globalAlpha=1}}
  const fx0=(x,X,Y)=>{x.strokeStyle='#2A2140';x.lineWidth=3;x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y-34);x.moveTo(X-11,Y-30);x.lineTo(X+11,Y-30);x.moveTo(X-8,Y-23);x.lineTo(X+8,Y-23);x.stroke();g.rr(X+42,Y-20,24,20,2,'#1C1530');g.rr(X+39,Y-23,30,5,2,'#2A2140')};
  const IC={star:'⭐',en:'⚡',moon:'🌙',alarm:'⏰'};
  g.loop((dt,tt)=>{
    if(lead>0){lead-=dt;const c=Math.ceil(lead/.8);if(c!==lc&&c>0){lc=c;Snd.p('tick',{v:2})}if(lead<=0){g.say('LETÍME',179,200,'#fff',40);Snd.p('wh3')}}
    else if(!over){if(key.ArrowUp)s.want=Math.min(165,s.want+90*dt);if(key.ArrowDown)s.want=Math.max(45,s.want-90*dt);nightStep(s,dt);
      for(const[a,b,c]of s.log){const yy=Y(s.tm);if(a==='it'){g.puff(HX,yy,b==='alarm'?16:8,b==='alarm'?['#FF6A4D','#fff']:['#FFE28A','#fff'],140);if(b==='star')Snd.p('spark',{v:.45,r:.85+Math.min(12,s.str%12)*.05});else if(b==='en'){Snd.p('heal',{v:.7});g.say('+18 ⚡',HX+30,yy-26,'#FFE28A',18)}else if(b==='moon'){Snd.p('shim',{v:.7});g.say('PŠŠT',HX+30,yy-26,'#C9B8FF',20)}else if(s.fever<=0){Snd.p('bell');Snd.p('bark',{d:.1,v:.5});g.sh=8;Snd.vib(60);g.say('CRRR!',HX+40,yy-26,'#FF9B7D',24)}}
        else if(a==='mup'){g.say(`SÉRIE! ${s.mu}×`,179,150,'#8BE8B4',24);Snd.p('shim')}else if(a==='mu'){g.say('VEN Z PÁSU',179,150,'#FF9B7D',20);Snd.p('nopair',{v:.6})}
        else if(a==='hp'){shk=1;g.sh=12;Snd.vib([80,50,80]);Snd.p(b==='nz'?'knock':'groan',{v:1});g.say(b==='nz'?'BUCH BUCH NA ZEĎ':'ZADÝCHÁNO',179,230,'#FF9B7D',28)}
        else if(a==='ev'){ban={k:b,t:2.4};Snd.p('attn')}}
      if(s.end)end()}
    const ph=clamp(s.t/L.T,0,1),F=s.fever>0,P=s.puff>0;dk+=((s.ev==='dark'?1:0)-dk)*Math.min(1,dt*3);shk=Math.max(0,shk-dt);pu=Math.max(0,pu-dt*3.6);
    /* zvuk: srdce podle tepu, hudba podle tempa */
    if(!over){hb-=dt*s.hr/60;if(hb<=0){hb+=1;pu=1;Snd.heartbeat(s.hr,{v:.55+(s.hr-70)/200})}
      if(lead<=0){mp+=dt*s.tm/60;while(mp>=.5){mp-=.5;mb++;const b=mb%16,root=[110,87.3,130.8,98][(mb>>4)%4];if(b%2===0){if(s.k!==3)Snd.p('dk',{v:s.k>1?.5:.3,w:0,j:0});if(Snd.ctx)Snd.tone(root*(b%8===6?1.5:1),0,30/s.tm*1.6,{type:'triangle',g:.1})}else if(s.k!==3)Snd.p('dh',{v:.35,w:0});if(b%4===2&&(s.k===2||s.k===4||F))Snd.p('ds',{v:.4,j:0});if(Snd.ctx&&b%(s.k>1?2:4)===0)Snd.tone(root*[2,2.4,3,4][(mb*5>>1)%4]*(F?2:1),0,.28,{g:.035,a:.01})}
        if(s.en<40){br-=dt*s.tm/60/3;if(br<=0){br=1;inn=!inn;Snd.breath(inn,180/s.tm*.85,{v:.7})}}}}
    /* obloha od soumraku po svítání */
    const mix=(a,b,q)=>a.map((v,i)=>Math.round(v+(b[i]-v)*q)),PA=[[[40,22,74],[176,66,104]],[[8,10,38],[46,36,96]],[[58,52,120],[255,164,112]]],q2=ph<.6?ph/.6:(ph-.6)/.4,A=PA[ph<.6?0:1],B=PA[ph<.6?1:2],sk=[0,1].map(i=>`rgb(${mix(A[i],B[i],q2)})`);x.fillStyle=g.grad(0,H*.8,...sk);x.fillRect(0,0,W,H);
    const sa=ph<.6?.4+ph:Math.max(0,1-(ph-.6)*2.4);x.fillStyle='#fff';st.forEach(([X,y,r])=>{x.globalAlpha=sa*(.25+.6*Math.abs(Math.sin(tt*(1+r)+r*9)));x.fillRect(X,y,1.2+r*1.2,1.2+r*1.2)});x.globalAlpha=1;
    const my=300-Math.sin(ph*3.1)*225;x.fillStyle='rgba(255,240,200,.12)';x.beginPath();x.arc(276,my,36+pu*5,0,7);x.fill();x.fillStyle='#FBEFC8';x.beginPath();x.arc(276,my,21,0,7);x.fill();x.fillStyle='rgba(190,170,120,.35)';[[-7,-4,5],[6,5,4],[3,-9,3]].forEach(([a,b,r])=>{x.beginPath();x.arc(276+a,my+b,r,0,7);x.fill()});
    if(ph>.8){x.fillStyle=`rgba(255,214,130,${(ph-.8)*3.5})`;x.beginPath();x.arc(150,H-30-(ph-.8)*260,44,0,7);x.fill()}
    /* město: čím větší hluk, tím víc rozsvícených oken */
    sky.forEach((l,i)=>{const o=(s.t*(i?46:20)+(i?90:0))%l.W;x.fillStyle=i?'#120D24':'rgba(26,18,52,.85)';for(const b of l.a)for(const d of[0,l.W]){const X=b.X-o+d;if(X>W||X+b.w<0)continue;x.fillStyle=i?'#120D24':'rgba(30,22,60,.9)';x.fillRect(X,H-b.h,b.w,b.h);let n=0;for(let yy=H-b.h+9;yy<H-8;yy+=15)for(let XX=X+6;XX<X+b.w-8;XX+=11){const r=b.win[n++%40];x.fillStyle=r<s.nz/105+.06?(s.nz>70?'#FF8A5C':'#FFD98A'):'rgba(255,255,255,.05)';x.fillRect(XX,yy,5,8)}}});
    bed(dt,tt,F);
    /* pás */
    const N=34,up=[],dn=[];let col=NST[s.k].c;const bT=lead>0?0:s.t;for(let i=0;i<=N;i++){const X=-6+i*(W+12)/N,t=bT+(X-HX)/VX,l=nLane(s,t);up.push([X,Y(l.c+l.w)]);dn.push([X,Y(l.c-l.w)])}
    if(F)col='255,200,90';const lw=(pts)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p))};
    lw([...up,...dn.reverse()]);const lg=x.createLinearGradient(0,0,W,0);lg.addColorStop(0,`rgba(${col},.1)`);lg.addColorStop(.25,`rgba(${col},${s.in===false?.28:.42})`);lg.addColorStop(1,`rgba(${col},.2)`);x.fillStyle=lg;x.fill();dn.reverse();
    const nar=s.st[s.k]>8.5&&!F;x.lineJoin='round';[[9,.16],[2.5,.95]].forEach(([w,a])=>{x.lineWidth=w;x.strokeStyle=nar?`rgba(255,194,77,${a*(Math.sin(tt*9)*.3+.7)})`:`rgba(${col},${a})`;lw(up);x.stroke();lw(dn);x.stroke()});
    /* předměty */
    x.textAlign='center';x.textBaseline='middle';for(const i of s.it){if(i.d===1)continue;const X=HX+(i.t-bT)*VX;if(X<-20||X>W+20)continue;const l=nLane(s,i.t),yy=Y(l.c+i.o*l.w);if(i.k==='alarm'){x.fillStyle='rgba(255,90,70,.28)';x.beginPath();x.arc(X,yy,15+Math.sin(tt*12)*2,0,7);x.fill()}x.font=(i.k==='star'?17:22)+'px serif';x.save();x.translate(X,yy);if(i.k==='alarm')x.rotate(Math.sin(tt*30)*.16);x.fillText(IC[i.k],0,1);x.restore()}
    /* srdce a stopa */
    const hy=Y(s.tm);tr.unshift([HX,hy-pu*(pu>.6?15:pu>.3?-9:0)]);tr=tr.map(p=>[p[0]-VX*dt,p[1]]).filter(p=>p[0]>-10);x.lineWidth=3.5;x.strokeStyle=F?'#FFD98A':'#FF7C98';x.lineCap='round';x.beginPath();tr.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.globalAlpha=.8;x.stroke();x.globalAlpha=1;
    if(F&&Math.random()<.7)g.puff(HX-8,hy,1,['#FFD98A','#FF9654'],70,0,7);
    const hz=(1.12+pu*.3)*(F?1.25:1);const gl=x.createRadialGradient(HX,hy,4,HX,hy,44);gl.addColorStop(0,F?'rgba(255,210,120,.7)':'rgba(255,110,145,.6)');gl.addColorStop(1,'rgba(255,110,145,0)');x.fillStyle=gl;x.fillRect(HX-46,hy-46,92,92);
    if(!(s.safe>0&&s.hp<3&&Math.sin(tt*26)>.3)){x.save();x.translate(HX,hy+2);x.scale(hz,hz);x.fillStyle=P?'#8E7A90':F?'#FFC24D':'#F0476A';x.fill(heart);x.strokeStyle='#fff';x.lineWidth=1.6;x.stroke(heart);x.fillStyle='rgba(255,255,255,.65)';x.beginPath();x.ellipse(-6,-8,3,2,-.6,0,7);x.fill();x.restore()}
    if(s.ev==='tap'&&!over){const q=1-s.bt;x.lineWidth=4;x.strokeStyle='#fff';x.globalAlpha=.9;x.beginPath();x.arc(HX,hy,24+q*34,0,7);x.stroke();x.globalAlpha=1;x.lineWidth=2;x.strokeStyle='rgba(139,232,180,.9)';x.beginPath();x.arc(HX,hy,25,0,7);x.stroke()}
    if(s.in===false&&lead<=0&&!over&&s.safe<=0){const l=nLane(s,s.t);g.txt(s.tm<l.c?'▲':'▼',HX,hy+(s.tm<l.c?-36:38),24,'#FFE08A','center',1)}
    if(dk>.02){const d=x.createRadialGradient(HX+20,hy,56,HX+40,hy,170);d.addColorStop(0,'rgba(4,3,14,0)');d.addColorStop(1,`rgba(4,3,14,${.94*dk})`);x.fillStyle=d;x.fillRect(0,T0-26,W,H)}
    if(shk>0){x.fillStyle=`rgba(255,70,60,${shk*.3})`;x.fillRect(0,0,W,H)}
    /* stav */
    x.fillStyle='rgba(8,6,20,.62)';x.fillRect(0,0,W,70);g.txt('♥'.repeat(Math.max(0,s.hp)),12,20,21,'#F0647A','left');g.txt('♥'.repeat(3-Math.max(0,s.hp)),12+Math.max(0,s.hp)*14.2,20,21,'rgba(255,255,255,.2)','left');g.txt(`${Math.round(s.hr)} BPM`,66,20,14,'#fff','left');
    g.txt(String(Math.round(s.sc)),346,20,23,'#F6E4AE','right');g.txt(s.mu+'×',179,20,22,s.mu>1?'#8BE8B4':'#B8B0CC','center');
    [['⚡ Výdrž',s.en,s.en<25?'#FF6A4D':'#FFD25E',12],['🏠 Hluk',s.nz,s.nz>70?'#FF6A4D':'#A99FDA',186]].forEach(([l,v,c,X])=>{g.txt(l,X,43,12.5,'#E5E0F2','left');g.rr(X+58,39,102,9,5,'rgba(255,255,255,.16)');if(v>2)g.rr(X+58,39,102*v/100,9,5,c)});
    g.rr(12,59,334,5,3,'rgba(255,255,255,.14)');g.rr(12,59,334*ph,5,3,'#D4AF37');x.font='13px serif';x.textAlign='center';x.fillText('🌅',340,61);
    if(nar&&!ban)g.txt('Pás se zužuje, změň styl',179,88,15,'#FFC24D','center',1);if(ban){ban.t-=dt;if(ban.t<=0)ban=null;else{x.globalAlpha=Math.min(1,ban.t*2);g.txt(NEVT[ban.k][0].toUpperCase(),179,98,24,'#fff','center',1);g.txt(NEVT[ban.k][1],179,122,14,'#E5E0F2','center',1);x.globalAlpha=1}}
    if(lead>0)g.txt(String(Math.max(1,Math.ceil(lead/.8))),179,215,64,'#fff','center',1);
    const fb=$('#nfv');if(fb){const rd=s.fv>=100&&!F;fb.disabled=!rd;fb.className='btn'+(rd?' pri':'');fb.style.background=rd?'':`linear-gradient(90deg,rgba(212,175,55,.4) ${F?s.fever/6*100:s.fv}%,transparent 0)`;const tx=F?`🔥 Horečka ${s.fever.toFixed(0)} s`:rd?'🔥 Spustit horečku':`🔥 Horečka ${Math.round(s.fv)} %`;if(fb.textContent!==tx)fb.textContent=tx}
    $$('[data-ns] i').forEach((e,i)=>e.style.width=clamp(1-(s.st[i])/13,0,1)*100+'%')});
}

