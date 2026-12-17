/* ───────── Odhalení ───────── */
function openReveal(p){
  const ov=calcOVR(p.stats),tk=tierKey(ov),t=TIERS[tk],R=document.createElement('div');
  R.id='reveal';$('#toast').classList.remove('on');R.setAttribute('role','dialog');R.setAttribute('aria-modal','true');R.setAttribute('aria-label','Odhalení karty');R.style.setProperty('--aura',t.aura);
  R.innerHTML=`<div class="beam b1"></div><div class="beam b2"></div><div class="beam b3"></div><canvas></canvas><div class="flash"></div>
  <div class="rtop"><button data-x="mute" aria-label="Zapnout nebo vypnout zvuk">${S.settings.sound?I.son:I.soff}</button><button data-x="skip">Přeskočit</button></div>
  <div class="scene"><div class="rays"></div><div class="aura"></div><div class="ring"></div><div class="ring"></div><div class="shaker" style="position:relative"><div class="flip"><div class="fb">${cardSVG(p,{mystery:true,back:true})}</div><div class="ff">${cardSVG(p,{still:true,once:true})}</div></div></div></div>
  <div class="banner" aria-live="polite"></div><div class="ractions"></div>`;
  document.body.append(R);$('#shell').inert=true;
  const fx=makeFX($('canvas',R)),ff=$('.ff',R),gO=$('.g-ovr',ff),tR=$('.t-role',ff),tS=$$('.t-s',ff),shaker=$('.shaker',R);
  gO.style.opacity=0;tR.style.opacity=0;tS.forEach(x=>x.textContent='00');
  if(!REDUCED)fx.dust(60);
  let fast=false,phase=0,timers=[],shaking=true;const t0=performance.now();
  (function shake(now){if(!shaking)return;const k=clamp((now-t0)/1400,0,1),a=.6+k*k*8;shaker.style.transform=REDUCED?'':`translate(${(Math.random()-.5)*a}px,${(Math.random()-.5)*a}px) rotate(${(Math.random()-.5)*a*.32}deg) scale(${1+k*.05})`;requestAnimationFrame(shake)})(t0);
  const steps=[
   ()=>{shaking=false;shaker.style.transform='';R.classList.add('lit');if(!fast)Snd.erupt(tk);if(!REDUCED&&!fast)fx.burst(36,[t.aura,'#fff'],undefined,undefined,.8)},
   ()=>{if(fast)$('.flip',R).style.transition='none';else{Snd.p('wh3');Snd.p('flip',{d:.3})}$('.flip',R).classList.add('on');$('.sw1',ff)?.classList.add('once')},
   ()=>{tR.style.opacity=1;if(!fast)tR.classList.add('slam');
     const s0=performance.now(),D=620;let lt=0;
     (function roll(now){if(phase>3)return;const k=clamp((now-s0)/D,0,1),e=1-(1-k)**3;tS.forEach(x=>x.textContent=String(Math.round(p.stats[x.dataset.k]*e)).padStart(2,'0'));if(now-lt>55&&k<1&&!fast){lt=now;Snd.p('tick',{r:.9+k*.7})}if(k<1)requestAnimationFrame(roll)})(s0)},
   ()=>{tS.forEach(x=>x.textContent=p.stats[x.dataset.k]);gO.style.opacity=1;if(!fast){gO.classList.add('slam');shaker.classList.add('thud')}Snd.slam();Snd.p(ov>=75?'win':'pop',{d:.12});
     $('.banner',R).innerHTML=`<div class="pop">${editing?'NOVÉ HODNOCENÍ':'NOVÝ ZÁZNAM'} // ${t.n} ${ov} OVR<small>${esc(p.name)} · ${esc(ROLES[p.role])}</small></div>`},
   ()=>{$('[data-x=skip]',R).remove();
     $('.ractions',R).innerHTML='<button class="btn pri pop" data-x="save">Uložit do zápisníku</button><button class="btn pop" data-x="png">Stáhnout kartu jako PNG</button>';$('[data-x=save]',R).focus({preventScroll:true});
     if(ov>=85)Snd.p('clap',{v:ov>=90?1:.6});if(ov>=85&&!REDUCED){const c=tk==='crown'?['#D4AF37','#F6E4AE','#FFF6D6','#A67C1A']:['#2FC08D','#CBDDD6','#0F7A57','#EAF6F1'];fx.burst(150,c);timers.push(setTimeout(()=>fx.burst(90,c,innerWidth*.2),500),setTimeout(()=>fx.burst(90,c,innerWidth*.8),850));if(tk==='crown')timers.push(setTimeout(()=>fx.burst(130,c),1500))}}
  ];
  const next=()=>{const f=steps[phase];phase++;f&&f()};
  const at=REDUCED?[200,300,400,500,600]:[1400,2200,2780,3450,3700];
  Snd.tension();at.forEach(ms=>timers.push(setTimeout(next,ms)));
  R.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const x=b.dataset.x;
    if(x==='mute'){S.settings.sound=!S.settings.sound;persist();Snd.vol();b.innerHTML=S.settings.sound?I.son:I.soff}
    if(x==='skip'){timers.forEach(clearTimeout);timers=[];Snd.stop();fast=true;while(phase<steps.length)next()}
    if(x==='png')downloadPNG(p);
    if(x==='save'){timers.forEach(clearTimeout);shaking=false;fx.stop();Snd.stop();Snd.p('save');commit(p);src='own';R.remove();$('#shell').inert=false;filt='all';q='';go('home');toast(`${p.name} je v zápisníku.`)}};
}

