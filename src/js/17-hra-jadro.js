/* ── Jádro: úklid, časovače, plátno ── */
let gs='hub',gF=[];
const onEnd=f=>gF.push(f);
function gEnd(){const f=gF;gF=[];f.forEach(x=>x())}
const gT=(f,ms)=>{const t=setTimeout(f,ms);onEnd(()=>clearTimeout(t));return t};
const wait=ms=>new Promise(r=>gT(r,REDUCED?Math.min(ms,250):ms));
function gGo(s){gEnd();gs=s;renderGame();$('#v-game').scrollTop=0}
const V=()=>$('#v-game');
/* Celá obrazovka: ve hře se schová i spodní lišta. Kde ji prohlížeč neumí (iPhone), schová se aspoň lišta. */
const FSB='<button class="iconbtn fsb" data-fsc aria-label="Celá obrazovka" title="Celá obrazovka"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>';
function setFs(on){document.body.classList.toggle('fs',on);$$('[data-fsc]').forEach(b=>b.setAttribute('aria-pressed',on));const d=document,e=d.documentElement;
  try{if(on&&!d.fullscreenElement)(e.requestFullscreen?.({navigationUI:'hide'})||e.webkitRequestFullscreen?.())?.catch?.(()=>{});else if(!on&&d.fullscreenElement)d.exitFullscreen()?.catch?.(()=>{})}catch(_){}}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)setFs(false)});
document.addEventListener('click',e=>{if(e.target.closest('[data-fsc]'))setFs(!document.body.classList.contains('fs'))});
const gHead=(t,s,back='hub')=>`<header class="top gtop"><div class="row" style="align-items:center;min-width:0"><button class="iconbtn" data-gg="${back}" aria-label="Zpět"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><div style="min-width:0"><h1 style="font-size:22px">${t}</h1><p class="sub">${s}</p></div></div><span class="hr"><span class="badge" id="coins">${S.game.coins} 🪙</span>${FSB}</span></header>`;
function GC(host,w,h,label){
  const cv=document.createElement('canvas');cv.className='gcv';cv.setAttribute('role','img');cv.setAttribute('aria-label',label);cv.style.aspectRatio=w+'/'+h;host.append(cv);
  const fit=()=>{if(getComputedStyle(host).flexGrow!=='1'){cv.style.width=cv.style.height='';return}const W=host.clientWidth,H=host.clientHeight,q=Math.min(W/w,H/h);if(q>0){cv.style.width=w*q+'px';cv.style.height=h*q+'px'}};fit();window.ResizeObserver&&new ResizeObserver(fit).observe(host);
  const d=Math.min(2.5,devicePixelRatio||1);cv.width=w*d;cv.height=h*d;const x=cv.getContext('2d'),P=[],T=[];
  const o={cv,x,w,h,sh:0,run:true,
    puff(X,Y,n,cols,v=120,g=200,s=5){for(let i=0;i<n;i++){const a=Math.random()*6.283,q=Math.random()*v;P.push({x:X,y:Y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-v*.3,g,s:ri(s*.4,s),c:one(cols),t:0,l:ri(.4,1)})}},
    smoke(X,Y,c='200,200,205'){P.push({x:X,y:Y,vx:ri(-8,8),vy:ri(-45,-25),g:-12,s:ri(5,11),sm:c,t:0,l:ri(.9,1.7)})},
    heart(X,Y,c='❤️'){P.push({x:X,y:Y,vx:ri(-25,25),vy:ri(-70,-45),g:0,s:ri(14,22),e:c,t:0,l:1.4})},
    say(s,X,Y,c='#fff',z=22){T.push({s,X,Y,c,z,t:0})},
    pos(e){const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*w,(e.clientY-r.top)/r.height*h]},
    loop(fn){let last=performance.now();const f=now=>{if(!o.run)return;const dt=Math.min(.05,(now-last)/1000);last=now;x.setTransform(d,0,0,d,0,0);x.globalAlpha=1;x.clearRect(0,0,w,h);x.save();if(o.sh>0){o.sh=Math.max(0,o.sh-dt*26);if(!REDUCED)x.translate(ri(-o.sh,o.sh),ri(-o.sh,o.sh))}
      fn(dt,now/1000);
      for(let i=P.length;i--;){const p=P[i];p.t+=dt;if(p.t>p.l){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;const k=1-p.t/p.l;if(p.e){x.globalAlpha=k;x.font=p.s+'px serif';x.textAlign='center';x.fillText(p.e,p.x+Math.sin(p.t*5)*5,p.y)}else if(p.sm){x.globalAlpha=k*.22;x.fillStyle=`rgb(${p.sm})`;x.beginPath();x.arc(p.x,p.y,p.s*(1+p.t*1.6),0,7);x.fill()}else{x.globalAlpha=k;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.s*k,0,7);x.fill()}}
      x.globalAlpha=1;
      for(let i=T.length;i--;){const q=T[i];q.t+=dt;if(q.t>1){T.splice(i,1);continue}const z=q.t<.12?.6+q.t/.12*.5:1.1-Math.min(.1,(q.t-.12)*.6);x.save();x.translate(q.X,q.Y-q.t*34);x.scale(z,z);x.globalAlpha=q.t>.65?(1-q.t)/.35:1;o.txt(q.s,0,0,q.z,q.c,'center',1);x.restore()}
      x.restore();requestAnimationFrame(f)};requestAnimationFrame(f)},
    txt(s,X,Y,z=16,c='#fff',al='center',out){x.font=`700 ${z}px Oswald,"Arial Narrow",sans-serif`;x.textAlign=al;x.textBaseline='middle';if(out){x.lineWidth=z/5;x.lineJoin='round';x.strokeStyle='rgba(0,0,0,.65)';x.strokeText(s,X,Y)}x.fillStyle=c;x.fillText(s,X,Y)},
    rr(X,Y,W,H,r,c){x.beginPath();x.roundRect(X,Y,W,H,r);x.fillStyle=c;x.fill()},
    grad(y0,y1,...c){const g=x.createLinearGradient(0,y0,0,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g}
  };
  onEnd(()=>o.run=false);return o;
}
/* Výsledek: hvězdy, mince, zkušenosti, postup na úroveň */
function fin({key,title,text,n,coins,again,next,back='hub'}){
  gEnd();const g=S.game,l0=lvlOf(g.xp),old=key?g.st[key]||0:0,xp=15+n*15;g.coins+=coins;g.xp+=xp;if(key&&n>old)g.st[key]=n;if(n)bumpQ('star',n);
  const l=lvlOf(g.xp);if(l>l0)g.coins+=l*25;persist();
  const a=lvlAt(l),b=lvlAt(l+1);
  V().innerHTML=gHead('Výsledek','',back)+`<div class="spot gover">${stars(n,'big')}<h2 style="font-size:28px">${title}</h2><p class="hint" style="margin:8px 0 2px">${text}</p><p class="gcoin" id="gc">+0 🪙</p>${key&&n>old&&old?'<p class="hint">Nový rekord.</p>':''}<div class="meter" style="height:7px;margin-top:14px"><i id="xpb" style="transition:width .9s;width:${clamp((g.xp-xp-a)/(b-a)*100,0,100)}%"></i></div><p class="hint">Úroveň ${l}, +${xp} XP</p>${l>l0?`<p class="lvup pop">Nová úroveň ${l}! Bonus ${l*25} 🪙</p>`:''}${(w=>`<button class="goal" data-gg="${w[2]}"><span>${w[0]}</span>${w[1]}</button>`)(nextGoal())}<div class="finish">${next?'<button class="btn pri" id="gnx">Pokračovat dál</button>':''}<button class="btn ${next?'':'pri'}" id="gag">Hrát znovu</button><button class="btn" data-gg="${back}">Zpět</button></div></div>`;
  V().scrollTop=0;$('#gag').onclick=again;if(next)$('#gnx').onclick=next;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const e=$('#xpb');if(e)e.style.width=(g.xp-a)/(b-a)*100+'%'}));
  [0,1,2].slice(0,n).forEach(i=>gT(()=>{Snd.p('s'+(i+1),{j:0});Snd.vib(20)},260+i*260));
  gT(()=>Snd.p(n===3?'big':n?'win':'lose'),n?260+n*260:120);if(n===3)gT(()=>Snd.p('clap',{v:.8}),1200);if(coins)gT(()=>Snd.p('coins'),420);if(l>l0)gT(()=>Snd.p('level'),1700);
  const t0=performance.now();let on=true;onEnd(()=>on=false);(function c(now){if(!on||!$('#gc'))return;const k=clamp((now-t0-300)/700,0,1);$('#gc').textContent=`+${Math.round(coins*k)} 🪙`;if(k<1)requestAnimationFrame(c)})(t0);
  if(n===3&&!REDUCED){const c=document.createElement('canvas');c.id='fx';document.body.append(c);const f=makeFX(c);gT(()=>f.burst(130,['#D4AF37','#F6E4AE','#6FCF9F','#fff']),700);onEnd(()=>{f.stop();c.remove()})}
}
const GAMES={hub:gHub,album:gAlbum,packs:gPacks,recs:gRecs,swipe:gSwipe,arena:gArena,cook:gCook,bed:gBed,mem:gMem,kick:gKick,main:gMain,foos:gFoos,tro:gTro,flaska:gFlaska,ruleta:gRuleta,night:gNight,guess:gGuess,show:gShow,road:gRoad};
function renderGame(){GAMES[gs]()}

