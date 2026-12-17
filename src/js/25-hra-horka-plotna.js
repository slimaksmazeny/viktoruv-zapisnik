/* ── Horká plotna ── */
const RECIPES=[
 {id:'smazak',n:'Smažák s tatarkou',e:'🧀',l:1,s:[['chop','Nakrájej eidam','#F2C230','#FFE38A'],['heat','Usmaž dozlatova','#E9C46A'],['pour','Nalij pivo','#E8A92E'],['stack','Naservíruj',['#C98A2D','#E8D9A8','#F5F0DC','#6DA544']]]},
 {id:'lividance',n:'Palačinky',e:'🥞',l:1,s:[['pour','Nalij mléko do těsta','#F6EEDC'],['catch','Obracej ve vzduchu','#E2B15C'],['stack','Postav věž',['#E2B15C','#D9A24A','#E2B15C','#C2375B']]]},
 {id:'gulas',n:'Hospodský guláš',e:'🍲',l:2,s:[['chop','Nakrájej cibuli','#B9629A','#F3DDEB'],['heat','Osmahni maso','#A24B32'],['pour','Zalij vývarem','#9C3B1B'],['heat','Nech táhnout','#8C2F1B']]},
 {id:'burger',n:'Burger po půlnoci',e:'🍔',l:3,s:[['chop','Nakrájej okurky','#5E9B3C','#CDE7A6'],['heat','Opeč maso','#8C4A2C'],['catch','Obrať ho ve vzduchu','#7A3B22'],['stack','Poskládej burger',['#D9933D','#7A3B22','#F2C230','#6DA544','#D9933D']]]},
 {id:'svickova',n:'Svíčková',e:'🥩',l:4,s:[['chop','Nakrájej mrkev','#EE7F2D','#FFC183'],['heat','Opeč svíčkovou','#8A3F2F'],['pour','Zalij smetanou','#EBC27B'],['catch','Zachraň knedlíky','#F2EAD5'],['stack','Naservíruj',['#E0A84F','#F2EAD5','#F2EAD5','#8A3F2F','#A3122B']]]},
 {id:'dort',n:'Svatební dort',e:'🎂',l:6,s:[['pour','Nalij těsto','#EBCF9A'],['heat','Upeč korpus','#D9A860'],['pour','Přelij polevou','#5A2E1C'],['catch','Chytej jahody','#D62F45'],['stack','Postav patra',['#F4D9DE','#FFF6EC','#F4D9DE','#FFF6EC','#F4D9DE','#D62F45']]]}];
function gCook(){
  const lv=lvlOf(S.game.xp),L=roster(),P=[...L].sort((a,b)=>b.stats.KUC-a.stats.KUC);let who=P[0];
  const d=()=>{V().innerHTML=gHead('Horká plotna','Vyber kuchařku a recept')+`<div class="box" style="margin-top:0"><h2>Kdo vaří</h2>${pickRow(P,who.id,'who')}<p class="hint">Vaření a péče: ${who.stats.KUC}. Čím víc, tím větší tolerance.</p></div><div class="list" style="margin-top:14px">${RECIPES.map((r,i)=>`<button class="li gi" data-r="${i}" ${lv<r.l?'disabled style="opacity:.5"':''}><span class="ge">${lv<r.l?'🔒':r.e}</span><span><b>${r.n}</b><small>${lv<r.l?`Od úrovně ${r.l}`:`${r.s.length} ${r.s.length<5?'kroky':'kroků'}`}</small></span>${stars(S.game.st['cook:'+r.id]||0)}</button>`).join('')}</div>`;
    $$('[data-who]').forEach(b=>b.onclick=()=>{const x=$('.prow').scrollLeft;who=P.find(p=>p.id===b.dataset.who);d();$('.prow').scrollLeft=x});$$('[data-r]').forEach(b=>b.onclick=()=>cookRun(RECIPES[b.dataset.r],who))};d();
}
async function cookRun(R,who){
  gEnd();const v=V(),tol=.8+who.stats.KUC/99*.5;
  v.innerHTML=gHead(R.n,`Vaří ${esc(who.name)}`,'cook')+`<div class="steps">${R.s.map((s,i)=>`<i id="st${i}"></i>`).join('')}</div><div id="kh" class="khost"></div><button class="btn pri seal" id="kb"></button><p class="hint" id="ks" role="status" style="text-align:center;margin-top:10px"></p>`;
  const g=GC($('#kh'),358,380,'Kuchyně'),{x}=g,im=await loadImg(gSrc(who)).catch(()=>null),sc=[];if(!g.run)return;
  let stage=null,down=false,px=179;const B=$('#kb');
  const dn=e=>{if(e.type==='keydown'&&(e.repeat||e.key!==' '&&e.key!=='Enter'))return;e.preventDefault();if(e.clientX!=null&&e.currentTarget===g.cv)px=g.pos(e)[0];if(!down){down=true;stage?.tap?.()}},up=()=>{if(down){down=false;stage?.rel?.()}};
  g.cv.onpointerdown=dn;B.onpointerdown=dn;B.onkeydown=dn;B.onkeyup=up;addEventListener('pointerup',up);addEventListener('pointercancel',up);onEnd(()=>{removeEventListener('pointerup',up);removeEventListener('pointercancel',up)});
  g.cv.onpointermove=e=>px=g.pos(e)[0];
  const room=t=>{x.fillStyle=g.grad(0,250,'#3A2A22','#54392A');x.fillRect(0,0,358,380);x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=1;for(let i=0;i<8;i++)for(let j=0;j<10;j++)x.strokeRect(j*40-(i%2)*20,50+i*22,40,22);
    g.rr(232,18,108,84,6,'#1B2440');x.fillStyle='#F1E6B8';x.beginPath();x.arc(312,42,10,0,7);x.fill();x.strokeStyle='#8A5A34';x.lineWidth=6;x.strokeRect(232,18,108,84);x.lineWidth=3;x.beginPath();x.moveTo(286,18);x.lineTo(286,102);x.stroke();
    x.fillStyle='#6B4630';x.fillRect(14,92,150,7);[['#C2375B',26],['#4FA06B',52],['#E2B03A',78]].forEach(([c,X])=>{g.rr(X,66,18,26,4,c);g.rr(X+3,60,12,7,2,'#DDD3C2')});
    if(im){x.save();x.beginPath();x.arc(134,52,30,0,7);x.clip();x.drawImage(im,100,20,68,85);x.restore();x.strokeStyle='#D4AF37';x.lineWidth=3;x.beginPath();x.arc(134,52,30,0,7);x.stroke()}
    x.fillStyle=g.grad(248,380,'#7A5236','#4E3322');x.fillRect(0,248,358,132);x.fillStyle='rgba(255,255,255,.1)';x.fillRect(0,248,358,3)};
  const flame=(X,Y,k,t)=>{for(let i=0;i<9;i++){const a=X-56+i*14,h=(12+k*30)*(.7+.3*Math.sin(t*13+i*2));x.fillStyle=i%2?'#FFB13D':'#F0682B';x.beginPath();x.moveTo(a-8,Y);x.quadraticCurveTo(a-6,Y-h*.5,a+Math.sin(t*9+i)*3,Y-h);x.quadraticCurveTo(a+7,Y-h*.5,a+8,Y);x.fill()}};
  const pan=(X,Y,w=74)=>{g.rr(X+w-6,Y+3,86,12,6,'#2A1D14');x.fillStyle='#24242A';x.beginPath();x.ellipse(X,Y+10,w,19,0,0,7);x.fill();x.fillStyle='#4A4A54';x.beginPath();x.ellipse(X,Y,w,17,0,0,7);x.fill();x.fillStyle='#33333B';x.beginPath();x.ellipse(X,Y+1,w-7,13,0,0,7);x.fill()};
  const ST={
   chop:([,,c,c2])=>new Promise(res=>{B.textContent='Seknout';let n=0,hit=0,kn=0,X=390,cuts=[],marks=[],w=190;const set=()=>{X=385;cuts=[];marks=[.2,.4,.6,.8].map(m=>m+ri(-.05,.05))};set();const sp=105+n*10;
     stage={tap(){if(kn>0)return;kn=.2;const p=(179-X)/w;let bd=9,bi=-1;marks.forEach((m,i)=>{const q=Math.abs(m-p)*w;if(q<bd*99&&q<bd+99&&(bi<0||q<Math.abs(marks[bi]-p)*w))bi=i});const q=bi<0?99:Math.abs(marks[bi]-p)*w;
        if(q<15*tol){const pf=q<6*tol;hit+=pf?1:.7;cuts.push(p);marks.splice(bi,1);g.say(pf?'PŘESNĚ':'DOBŘE',179,190,pf?'#8BE8B4':'#FFE08A',26);g.puff(179,290,10,[c,c2],130);Snd.p('chop',{v:pf?1:.8});if(pf)Snd.p('spark',{v:.5});Snd.vib(18)}else{g.say('VEDLE',179,190,'#FF9B7D',24);g.sh=6;Snd.p('plop',{r:.7});Snd.p('miss',{v:.7})}},
      draw(dt,t){X-=(105+n*22)*dt;kn=Math.max(0,kn-dt);g.rr(22,296,314,40,12,'#C99A62');g.rr(22,296,314,8,6,'#DDB27C');
        const ed=[0,...cuts.slice().sort((a,b)=>a-b),1];for(let i=0;i<ed.length-1;i++){const a=X+ed[i]*w+(cuts.length?i*3:0),W=(ed[i+1]-ed[i])*w-2;g.rr(a,262,Math.max(3,W),36,i===0||i===ed.length-2?13:4,c);x.fillStyle=c2;x.globalAlpha=.55;x.beginPath();x.roundRect(a+3,266,Math.max(1,W-6),8,4);x.fill();x.globalAlpha=1;if(i){x.fillStyle=c2;x.beginPath();x.ellipse(a+1,280,4,17,0,0,7);x.fill()}}
        marks.forEach(m=>{const M=X+m*w;x.strokeStyle='#fff';x.lineWidth=2.5;x.setLineDash([5,4]);x.beginPath();x.moveTo(M,252);x.lineTo(M,304);x.stroke();x.setLineDash([])});
        const ky=kn>0?236:206+Math.sin(t*4)*3;x.save();x.translate(179,ky);g.rr(-17,-14,34,72,5,'#CDD3DC');g.rr(-17,-14,10,72,4,'#E6E9EE');g.rr(-17,52,34,7,3,'#fff');g.rr(-7,-58,14,46,6,'#5A3420');x.restore();x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1;x.beginPath();x.moveTo(179,236);x.lineTo(179,330);x.stroke();
        if(X<-w-20){if(++n<3)set();else{stage=null;res(hit/12)}}}}}),
   heat:([,,c])=>new Promise(res=>{const sz=Snd.loop('sizzle',.1);B.textContent='Drž a přidávej plyn';let T=.2,z=.5,zt=.5,el=0,ok=0,burn=0;const D=11;
     stage={draw(dt,t){el+=dt;T=clamp(T+(down?.55:-.42)*dt,0,1);if(Math.random()<dt*.8)zt=ri(.3,.78);z+=(zt-z)*dt*1.2;const hw=.105*tol,inn=Math.abs(T-z)<hw;if(el>1)inn?ok+=dt:T>z&&(burn+=dt);sz.set(.15+T*1.5,.85+T*.3);
        flame(150,318,T,t);pan(150,272);x.save();x.translate(150+Math.sin(t*22)*T*1.6,266);x.fillStyle=c;x.beginPath();x.ellipse(0,0,43,14,0,0,7);x.fill();x.globalAlpha=clamp(el/D*.5+burn*.12,0,.75);x.fillStyle='#2A1208';x.beginPath();x.ellipse(0,0,43,14,0,0,7);x.fill();x.globalAlpha=.35;x.fillStyle='#fff';x.beginPath();x.ellipse(-12,-5,13,3,0,0,7);x.fill();x.restore();
        if(Math.random()<T*.7)g.puff(150+ri(-50,50),264,1,['#FFE08A','#fff'],90,260,2.5);if(Math.random()<.12+T*.3)g.smoke(150+ri(-40,40),250,T>z+hw?'60,50,50':'225,225,230');
        g.rr(300,120,26,220,13,'#17120F');const yy=k=>332-k*204;g.rr(303,yy(z+hw),20,hw*2*204,8,inn?'#57C98C':'#2A7C56');x.fillStyle='#FF6B3D';x.beginPath();x.arc(313,yy(T),11,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(313,yy(T),4,0,7);x.fill();
        g.rr(24,352,250,10,5,'rgba(0,0,0,.45)');g.rr(24,352,250*Math.min(1,el/D),10,5,'#D4AF37');g.txt(inn?'Ideální teplota':T>z?'Moc horké!':'Přidej plyn',150,222,20,inn?'#8BE8B4':T>z?'#FF9B7D':'#9AD0FF','center',1);
        if(el>=D){sz.stop();stage=null;res(clamp(ok/(D-1)*1.15,0,1))}}}}),
   pour:([,,c])=>new Promise(res=>{const wl=Snd.loop('pour',0);B.textContent='Drž a lij';let r=0,f=0,tg=ri(.5,.85),lock=0,sum=0,st=false,was=0;
     stage={rel(){if(!st||lock)return;lock=1.1;const q=Math.abs(f-tg),s=q<.035*tol?1:q<.08*tol?.7:q<.15?.35:0;sum+=s;g.say(s===1?'PŘESNĚ PO RYSKU':s>=.7?'DOBŘE':f>tg?'MOC':'MÁLO',179,150,s>=.7?'#8BE8B4':'#FF9B7D',26);Snd.p(s>=.7?'dish':'miss');if(s===1)Snd.p('spark',{v:.7})},
      draw(dt,t){const on=down&&!lock;wl.set(on?1.1:0,.85+f*.55,.04);if(on){st=true;f+=dt*(.36+r*.16)*(1+f*.5);if(f>1.02){g.puff(179,225,24,[c],150);Snd.p('splat');this.rel()}}
        const X=118,W=122,Y=228,H=118;x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.roundRect(X,Y,W,H,[4,4,22,22]);x.fill();x.save();x.clip();const fy=Y+H-H*Math.min(1,f);x.fillStyle=c;x.beginPath();x.moveTo(X,Y+H);x.lineTo(X,fy);for(let i=0;i<=W;i+=8)x.lineTo(X+i,fy+Math.sin(t*(on?14:4)+i*.09)*(on?4:1.6));x.lineTo(X+W,Y+H);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.fillRect(X+10,Y,7,H);x.restore();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;x.beginPath();x.roundRect(X,Y,W,H,[4,4,22,22]);x.stroke();
        const ly=Y+H-H*tg;x.strokeStyle='#FFE08A';x.lineWidth=3;x.setLineDash([8,5]);x.beginPath();x.moveTo(X-18,ly);x.lineTo(X+W+18,ly);x.stroke();x.setLineDash([]);
        was+=((on?1:0)-was)*dt*10;x.save();x.translate(248,170);x.rotate(-.2-was*1.05);g.rr(-28,-26,56,66,[10,10,16,16],'#D9DEE6');g.rr(-28,-26,56,12,6,'#F3F5F8');x.strokeStyle='#D9DEE6';x.lineWidth=8;x.beginPath();x.arc(34,8,17,-1.3,1.3);x.stroke();x.restore();
        if(on){x.strokeStyle=c;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(212,172);x.quadraticCurveTo(184,174,181,fy);x.stroke();g.puff(181,fy,1,[c],50,200,3)}
        g.txt(`${r+1}/3`,40,232,22,'#E9DCC8');
        if(lock){lock-=dt;if(lock<=0){lock=0;st=false;f=0;tg=ri(.4,.88);if(++r>=3){wl.stop();stage=null;res(sum/3)}}}}}}),
   catch:([,,c])=>new Promise(res=>{B.textContent='Táhni pánví do stran';let X=179,n=0,ok=0,it=null,nx=.5;const N=9;
     stage={draw(dt,t){if(down||px!==179)X+=(clamp(px,70,270)-X)*Math.min(1,dt*13);flame(179,368,.2,t);
        if(!it){nx-=dt;if(nx<=0&&n<N)it={x:X,y:296,vy:-ri(360,420),tx:ri(60,285),r:0,vr:ri(5,10)*(Math.random()<.5?-1:1)},it.vx=(it.tx-it.x)/(Math.abs(it.vy)*2/(430+n*12)),it.g=430+n*12,Snd.p('toss')}
        pan(X,310,60*Math.min(1.12,tol));
        if(it){it.vy+=it.g*dt;it.y+=it.vy*dt;it.x+=it.vx*dt;it.r+=it.vr*dt;if(it.vy>0){x.globalAlpha=.3;x.fillStyle='#000';x.beginPath();x.ellipse(it.tx,322,34,7,0,0,7);x.fill();x.globalAlpha=1}
          x.save();x.translate(it.x,it.y);x.rotate(it.r);x.fillStyle=c;x.beginPath();x.ellipse(0,0,36,11,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(-6,-3,22,4,0,0,7);x.fill();x.restore();
          if(it.vy>0&&it.y>298){const q=Math.abs(it.x-X),R=58*tol;n++;if(q<R){const pf=q<R*.35;ok+=pf?1:.75;g.say(pf?'PARÁDA':'MÁŠ TO',X,250,pf?'#8BE8B4':'#FFE08A',25);g.puff(X,300,12,['#FFE08A',c],120);Snd.p('pan',{v:pf?1:.7,pan:(X-179)/240});Snd.vib(18)}else{g.say('NA ZEM',it.x,270,'#FF9B7D',25);g.puff(it.x,360,16,[c],140);g.sh=8;Snd.p('splat',{pan:(it.x-179)/240})}it=null;nx=.35}}
        else if(nx<.35&&n<N){x.fillStyle=c;x.beginPath();x.ellipse(X,306,36,9,0,0,7);x.fill()}
        g.txt(`${n}/${N}`,40,232,22,'#E9DCC8');if(n>=N&&!it&&(nx-=dt)<-.5){stage=null;res(ok/N)}}}}),
   stack:([,,cs])=>new Promise(res=>{B.textContent='Pustit';let i=0,pl=[],fall=null,sum=0,ang=0,out=0;const BW=112;
     const top=()=>330-pl.length*19,ref=()=>pl.length?pl[pl.length-1].x:179;
     stage={tap(){if(fall||i>=cs.length)return;fall={x:179+Math.sin(ang)*112,y:150,v:60}},
      draw(dt,t){ang+=dt*(1.9+i*.28);x.fillStyle='#F3F1EC';x.beginPath();x.ellipse(179,350,98,15,0,0,7);x.fill();x.fillStyle='#DAD5CA';x.beginPath();x.ellipse(179,348,70,9,0,0,7);x.fill();
        const lay=(X,Y,c)=>{g.rr(X-BW/2,Y-9,BW,19,9,c);g.rr(X-BW/2+6,Y-6,BW-12,5,3,'rgba(255,255,255,.28)')};pl.forEach((p,k)=>lay(p.x+Math.sin(t*3)*k*.5*(out?3:1),330-k*19,p.c));
        if(fall){fall.v+=900*dt;fall.y+=fall.v*dt;if(fall.y>=top()){const q=Math.abs(fall.x-ref()),s=q<8*tol?1:q<24*tol?.75:q<50?.4:0;sum+=s;if(s){pl.push({x:s===1?ref():fall.x,c:cs[i]});g.say(s===1?'DOKONALE':s>.5?'DOBŘE':'KŘIVĚ',179,220,s>.5?'#8BE8B4':'#FFE08A',25);g.puff(fall.x,top()+14,10,[cs[i],'#fff'],100);Snd.p('plop');if(s===1)Snd.p('dish',{r:1+i*.08});Snd.vib(18)}else{g.say('SPADLO',fall.x,290,'#FF9B7D',25);g.sh=8;Snd.p('fall');Snd.p('splat',{d:.35})}fall=null;i++}else lay(fall.x,fall.y,cs[i])}
        else if(i<cs.length){const X=179+Math.sin(ang)*112;x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=2;x.beginPath();x.moveTo(X,118);x.lineTo(X,142);x.stroke();lay(X,150,cs[i])}
        else{out+=dt;if(out<.1)for(let k=0;k<3;k++)g.smoke(179+ri(-30,30),280);if(out>1.1){stage=null;res(sum/cs.length)}}}}})};
  g.loop((dt,t)=>{room(t);stage?.draw(dt,t)});
  for(let i=0;i<R.s.length;i++){$('#st'+i).className='on';$('#ks').textContent=`Krok ${i+1} z ${R.s.length}`;g.say(R.s[i][1],179,170,'#fff',26);down=false;px=179;Snd.p(R.s[i][0]==='chop'?'knife':'page');await wait(950);const r=await ST[R.s[i][0]](R.s[i]);sc.push(r);$('#st'+i).className=r>.8?'ok':r>.45?'mid':'bad';Snd.p(r>.45?'ding':'nopair');await wait(650)}
  const p=Math.round(sc.reduce((a,b)=>a+b,0)/sc.length*100),n=p>=85?3:p>=62?2:p>=38?1:0;recUp(who.id,'cook',p);if(n)bumpQ('cook');
  fin({key:'cook:'+R.id,title:n===3?'Michelin volá':n===2?'Přidal by sis':n?'Dá se to sníst':'Objednáváme pizzu',text:`${R.n}: ${p} bodů ze 100. ${esc(who.name)} má rekord ${S.game.rec[who.id].cook}.`,n,coins:Math.round(p*.5)+R.s.length*5,again:()=>cookRun(R,who),back:'cook'});
}

