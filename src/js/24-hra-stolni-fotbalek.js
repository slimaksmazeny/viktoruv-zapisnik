/* ── Stolní fotbálek ── */
const FD=[['easy','Hospoda po desáté','Pomalé ruce, soupeřka si hlídá pivo',.5],['mid','Turnaj v klubovně','Vyrovnaný zápas',.74],['hard','Mistryně sídliště','Nemrká a netočí tyčemi',1]];
function gFoos(){const L=roster();let who=one(L);
  const d=()=>{const o=calcOVR(who.stats);V().innerHTML=gHead('Stolní fotbálek','Hraje se do pěti gólů')+`<div class="box" style="margin-top:0"><h2>Soupeřka</h2>${pickRow(L,who.id,'who')}<p class="hint">${esc(who.name)}, OVR ${o}. Vyšší OVR znamená rychlejší ruce.</p></div><div class="list" style="margin-top:14px">${FD.map((f,i)=>`<button class="li gi" data-fd="${i}"><span class="ge">${['🍺','🏆','🔥'][i]}</span><span><b>${f[1]}</b><small>${f[2]}</small></span>${stars(S.game.st['foos:'+f[0]]||0)}</button>`).join('')}</div><div class="box"><h2>Jak na to</h2><p class="hint" style="margin-top:6px">Tažením do stran posouváš všechny své tyče. Ťuknutím nebo rychlým švihnutím nahoru kopneš. Na klávesnici šipky a mezerník.</p></div>`;
    $$('[data-who]').forEach(b=>b.onclick=()=>{const x=$('.prow').scrollLeft;who=L.find(p=>p.id===b.dataset.who);d();$('.prow').scrollLeft=x});$$('[data-fd]').forEach(b=>b.onclick=()=>foosRun(who,+b.dataset.fd))};d()}
async function foosRun(who,di){
  gEnd();const F=FD[di],W=358,H=560,T=34,GW=152,v=V(),sk=F[3]*(.82+calcOVR(who.stats)/99*.26)*trt(who,'sou',.06);
  v.innerHTML=gHead('Stolní fotbálek',F[1],'foos')+`<div class="fsc"><img alt="" src="${gSrc(who)}"><span>${esc(who.name)}</span><b id="fs">0 : 0</b><span>Ty</span></div><div id="kh" class="khost fsh"></div>`;
  const crw=Snd.loop('crowd',.5),g=GC($('#kh'),W,H,'Stolní fotbálek, pohled shora'),{x}=g;
  /* tyče odshora: s 0 = ty (hraješ nahoru), 1 = soupeřka */
  const RD=[[1,1],[2,1],[3,0],[4,1],[4,0],[3,1],[2,0],[1,0]].map(([n,s],i)=>{const sp=n===1?0:n===2?112:n===3?92:72,span=(n-1)*sp;return{n,s,y:T+38+i*((H-2*T-76)/7),sp,r:n===1?GW/2-8:(W-2*T-span)/2-13,k:0,cd:0}});
  const pos=[0,0],vel=[0,0],b={x:W/2,y:H/2,vx:0,vy:0,tr:[]};let sc=[0,0],wt=1.4,srv=1,stuck=0,over=false,tgt=0,aiE=0,aiT=0,pow=0,sp=0;
  const men=r=>Array.from({length:r.n},(_,i)=>W/2+pos[r.s]*r.r-(r.n-1)*r.sp/2+i*r.sp);
  const kick=s=>{RD.forEach(r=>{if(r.s===s&&r.cd<=0){r.k=.17;r.cd=.3}});if(!s)Snd.p('wh1',{v:.5})};
  const serve=()=>{b.x=W/2;b.y=H/2;const a=ri(-.7,.7);b.vx=Math.sin(a)*150+ri(-40,40);b.vy=(srv?1:-1)*130;b.tr=[];stuck=0;Snd.p('plop')};
  let dn=null;g.cv.onpointerdown=e=>{e.preventDefault();const[X,Y]=g.pos(e);dn={X,Y,x0:X,y0:Y,t:performance.now(),p:tgt,f:0,ly:Y,lt:performance.now()};try{g.cv.setPointerCapture(e.pointerId)}catch(_){}};
  g.cv.onpointermove=e=>{if(!dn)return;const[X,Y]=g.pos(e),n=performance.now();tgt=clamp(dn.p+(X-dn.x0)/92,-1,1);if(n-dn.lt>24){const q=(dn.ly-Y)/(n-dn.lt);if(q>.65&&!dn.f){dn.f=1;kick(0)}else if(q<.1)dn.f=0;dn.ly=Y;dn.lt=n}};
  g.cv.onpointerup=g.cv.onpointercancel=e=>{if(!dn)return;const[X,Y]=g.pos(e);if(e.type==='pointerup'&&performance.now()-dn.t<230&&Math.hypot(X-dn.x0,Y-dn.y0)<12)kick(0);dn=null};
  const K={},kd=e=>{if(['ArrowLeft','ArrowRight',' ','ArrowUp'].includes(e.key)){e.preventDefault();K[e.key]=1;if((e.key===' '||e.key==='ArrowUp')&&!e.repeat)kick(0)}},ku=e=>K[e.key]=0;addEventListener('keydown',kd);addEventListener('keyup',ku);onEnd(()=>{over=true;removeEventListener('keydown',kd);removeEventListener('keyup',ku)});
  let aiX=W/2,aiR=null;function ai(dt){aiT-=dt;const nw=aiT<=0;if(nw){aiT=ri(.1,.26)/sk;aiE=ri(-1,1)*(1.35-sk)*52}
    const R=RD.filter(r=>r.s===1),c=R.filter(r=>r.y<b.y+14).sort((a,q)=>q.y-a.y),r=b.vy<0||!c.length?(c[0]||R[0]):R.filter(q=>q.y>b.y-30).sort((a,q)=>a.y-q.y)[0]||c[0];if(nw||r!==aiR&&aiT<.08){aiR=r;aiX=b.x+b.vx*clamp(Math.abs((r.y-b.y)/(Math.abs(b.vy)+60)),0,.5)*.7*sk+aiE}const lead=aiX;
    let bst=9e9,t=pos[1];for(let i=0;i<r.n;i++){const q=(lead-(W/2-(r.n-1)*r.sp/2+i*r.sp))/r.r,cq=clamp(q,-1,1),e=Math.abs(q-cq)*r.r+Math.abs(cq-pos[1])*6;if(e<bst){bst=e;t=cq}}
    const mx=dt*(.7+sk*sk*2.5);pos[1]+=clamp(t-pos[1],-mx,mx);
    for(const q of R)if(q.cd<=0&&b.y>q.y-4&&b.y<q.y+30&&men(q).some(X=>Math.abs(X-b.x)<15)&&Math.random()<dt*(3+sk*sk*24)){kick(1);break}}
  function goal(s){sc[s]++;$('#fs').textContent=`${sc[1]} : ${sc[0]}`;g.sh=12;g.puff(b.x,s?H-20:20,60,s?['#FF8A73','#fff']:['#D4AF37','#7FE0A6','#fff'],260);g.say(s?'GÓL SOUPEŘKY':'GÓÓÓL!',W/2,H/2,s?'#FF9B7D':'#FFE08A',40);Snd.p('net');Snd.p('hitB',{v:.5});Snd.p(s?'groan':'cheer',{v:s?.6:.9});Snd.vib(s?50:[50,40,100]);srv=s?0:1;srv=s?1:0;wt=1.5;b.vx=b.vy=0;b.x=-99;b.o=-1;
    if(sc[s]>=5&&!over){over=true;crw.set(1.2);gT(()=>{const w=s===0,df=sc[0]-sc[1],n=!w?0:df>=4?3:df>=2?2:1;if(w)bumpQ('foos');fin({key:w?'foos:'+F[0]:null,title:w?(df>=4?'Deklasovaná':'Vyhráváš'):'Platíš další rundu',text:`Ty ${sc[0]} : ${sc[1]} ${esc(who.name)}.`,n,coins:w?30+di*20+df*3:8+sc[0]*2,again:()=>foosRun(who,di),back:'foos'})},1300)}}
  function step(dt){const o=[...pos];if(K.ArrowLeft)tgt=clamp(tgt-dt*2.6,-1,1);if(K.ArrowRight)tgt=clamp(tgt+dt*2.6,-1,1);pos[0]+=clamp(tgt-pos[0],-dt*9,dt*9);ai(dt);[0,1].forEach(s=>vel[s]=(pos[s]-o[s])/dt);
    RD.forEach(r=>{r.k=Math.max(0,r.k-dt);r.cd=Math.max(0,r.cd-dt)});if(b.x<0)return;
    b.x+=b.vx*dt;b.y+=b.vy*dt;const dr=Math.exp(-dt*.16);b.vx*=dr;b.vy*=dr;const R=8,hitw=q=>{if(Math.abs(q)>60)Snd.p('plop',{v:clamp(Math.abs(q)/500,.12,.6),r:1.3})};
    if(b.x<T+R){hitw(b.vx);b.x=T+R;b.vx=Math.abs(b.vx)*.86}if(b.x>W-T+-R){hitw(b.vx);b.x=W-T-R;b.vx=-Math.abs(b.vx)*.86}
    const ing=Math.abs(b.x-W/2)<GW/2-4;if(b.y<T+R){if(ing){if(b.y<T-6)return goal(0)}else{hitw(b.vy);b.y=T+R;b.vy=Math.abs(b.vy)*.86}}if(b.y>H-T-R){if(ing){if(b.y>H-T+6)return goal(1)}else{hitw(b.vy);b.y=H-T-R;b.vy=-Math.abs(b.vy)*.86}}
    for(const r of RD){const dir=r.s?1:-1,kk=r.k>0;/* vlastní hráči před střelou zvednou nohy */if(r.s===b.o&&b.vy*dir>110&&!kk)continue;const ph=kk?Math.sin((1-r.k/.17)*3.14):0,fy=r.y+dir*ph*17,hh=kk?10:6;if(Math.abs(b.y-fy)>hh+R+4)continue;
      for(const X of men(r)){const dx=b.x-X,dy=b.y-fy,cx=clamp(dx,-10,10),cy=clamp(dy,-hh,hh),ex=dx-cx,ey=dy-cy,q=Math.hypot(ex,ey);if(q>=R)continue;
        const behind=dy*dir<-4,nx=q?ex/q:0,ny=q?ey/q:-Math.sign(b.vy||dir);b.x=X+cx+nx*(R+.5);b.y=fy+cy+ny*(R+.5);
        if(kk&&!behind){const P=(r.s?330+sk*250:560)+ri(0,60);b.o=r.s;b.vy=dir*P;b.vx=clamp(dx/10,-1,1)*230+clamp(vel[r.s]*r.r*.4,-160,160)+ri(-30,30);Snd.p('kick',{v:.8,r:1.25});g.puff(b.x,b.y,8,['#fff','#CDEFD8'],110,0,4);if(!r.s)Snd.vib(14)}
        else{if(Math.hypot(b.vx,b.vy)>60)b.o=r.s===b.o?b.o:-1;const vn=b.vx*nx+b.vy*ny;if(vn<0){b.vx-=1.5*vn*nx;b.vy-=1.5*vn*ny}b.vx+=vel[r.s]*r.r*.22;if(Math.abs(vn)>70)Snd.p('plop',{v:.35,r:1.5})}break}}
    sp=Math.hypot(b.vx,b.vy);if(sp>760){b.vx*=760/sp;b.vy*=760/sp}stuck=sp<120?stuck+dt:0;if(stuck>.45){stuck=0;b.vx+=ri(-90,90);b.vy+=(Math.abs(b.vy)>12?Math.sign(b.vy):b.y>H/2?-1:1)*ri(90,150)}}
  serve();b.vx=b.vy=0;b.x=-99;
  g.loop((dt,t)=>{
    if(wt>0&&!over){wt-=dt;if(wt<=0)serve()}if(!over||b.x>0)for(let i=0;i<6;i++)step(dt*1.3/6);
    x.fillStyle=g.grad(0,H,'#6B4327','#4A2D1A');x.fillRect(0,0,W,H);x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1;for(let i=0;i<9;i++){x.beginPath();x.moveTo(0,i*66+12);x.bezierCurveTo(120,i*66+2,240,i*66+24,W,i*66+9);x.stroke()}
    for(let i=0;i<8;i++){x.fillStyle=i%2?'#1E6B3A':'#237842';x.fillRect(T,T+i*(H-2*T)/8,W-2*T,(H-2*T)/8+1)}
    x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2.5;x.beginPath();x.moveTo(T,H/2);x.lineTo(W-T,H/2);x.moveTo(W/2+46,H/2);x.arc(W/2,H/2,46,0,7);x.stroke();[T,H-T].forEach((y,i)=>{const q=i?-1:1;x.strokeRect(W/2-82,i?y-62:y,164,62);x.fillStyle='#0C0C0E';x.fillRect(W/2-GW/2,i?y:y-24,GW,24);x.strokeStyle='rgba(255,255,255,.22)';x.lineWidth=1;for(let k=0;k<=GW;k+=9){x.beginPath();x.moveTo(W/2-GW/2+k,y);x.lineTo(W/2-GW/2+k,y-q*24);x.stroke()}for(let k=6;k<24;k+=7){x.beginPath();x.moveTo(W/2-GW/2,y-q*k);x.lineTo(W/2+GW/2,y-q*k);x.stroke()}x.strokeStyle='#F4F4F6';x.lineWidth=4;x.beginPath();x.moveTo(W/2-GW/2,y-q*22);x.lineTo(W/2-GW/2,y);x.moveTo(W/2+GW/2,y-q*22);x.lineTo(W/2+GW/2,y);x.stroke();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=2.5});
    x.strokeStyle='#2F1B0F';x.lineWidth=4;x.beginPath();x.moveTo(W/2-GW/2,T);x.lineTo(T,T);x.lineTo(T,H-T);x.lineTo(W/2-GW/2,H-T);x.moveTo(W/2+GW/2,T);x.lineTo(W-T,T);x.lineTo(W-T,H-T);x.lineTo(W/2+GW/2,H-T);x.stroke();
    if(b.x>0){b.tr.push([b.x,b.y]);if(b.tr.length>9)b.tr.shift();b.tr.forEach(([X,Y],i)=>{x.globalAlpha=i/30;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,i*.8,0,7);x.fill()});x.globalAlpha=1;x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(b.x+3,b.y+5,8,6,0,0,7);x.fill();x.fillStyle='#FFF8E8';x.beginPath();x.arc(b.x,b.y,8,0,7);x.fill();x.fillStyle='rgba(0,0,0,.12)';x.beginPath();x.arc(b.x+2,b.y+2,5,0,7);x.fill()}
    RD.forEach(r=>{const dir=r.s?1:-1,ph=r.k>0?Math.sin((1-r.k/.17)*3.14):0;x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,r.y+5,W,4);const mg=x.createLinearGradient(0,r.y-4,0,r.y+4);mg.addColorStop(0,'#F4F6FA');mg.addColorStop(.5,'#B4BCC8');mg.addColorStop(1,'#6C7480');x.fillStyle=mg;x.fillRect(0,r.y-3.5,W,7);const ox=pos[r.s]*r.r;g.rr(r.s?-10+ox*.12:W-20+ox*.12,r.y-8,30,16,6,r.s?'#8E2A22':'#A67C1A');
      men(r).forEach(X=>{const c=r.s?['#C2402F','#8E2A22','#F3B7A8']:['#E2B83C','#A67C1A','#FFF0BE'];x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(X+3,r.y+6,15,11,0,0,7);x.fill();g.rr(X-9,r.y+(dir>0?0:-1)+dir*ph*17-6,18,12,4,'#17171C');g.rr(X-5,Math.min(r.y,r.y+dir*ph*14),10,Math.abs(ph*14)+2,3,c[1]);g.rr(X-14,r.y-8,28,16,7,c[0]);g.rr(X-14,r.y-8,28,5,4,c[2]+'66');x.fillStyle='#F0CDA8';x.beginPath();x.arc(X,r.y-dir*ph*4,6.5,0,7);x.fill();x.fillStyle=r.s?'#4A2A18':'#2B211B';x.beginPath();x.arc(X,r.y-dir*ph*4-dir*1.5,6.2,dir>0?3.4:.26,dir>0?6.02:2.88);x.fill()})});
    if(wt>0&&!over){g.txt(sc[0]+sc[1]?'Rozehrává se':'Připrav se',W/2,H/2,30,'#fff','center',1)}});
}

