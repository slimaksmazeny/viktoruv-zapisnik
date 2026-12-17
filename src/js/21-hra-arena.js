/* ── Aréna ── */
const ULT={k:'ULT',s:'OVR',n:'Ultimátum',e:'💥',c:3,d:'Silný úder'};
const SKILL=[{k:'ARG',s:'KOM',n:'Argument',e:'💬',c:1,d:'Jistý zásah'},{k:'OSL',s:'VZH',n:'Oslnění',e:'✨',c:2,d:'Může omráčit'},{k:'POV',s:'POD',n:'Povzbuzení',e:'🛡️',c:1,d:'Štít a silnější úder'},{k:'BAB',s:'KUC',n:'Bábovka',e:'🍰',c:2,d:'Uklidní celý tým'},{k:'POU',s:'VZT',n:'Pouto',e:'💞',c:2,d:'Uklidní ji samotnou'},ULT];
const WEAK=['ARG','OSL','ULT'];
function gArena(){
  if(amode==='own')return gOwnArena();
  const L=roster(),pool=[...L,...(L.length<3?owned():[])].sort((a,b)=>calcOVR(b.stats)-calcOVR(a.stats));let sel=pool.slice(0,3).map(p=>p.id);
  const lg=S.game.lg,tgt=50+lg*3.6,en=[...ROSTER].sort((a,b)=>Math.abs(calcOVR(a.stats)-tgt)-Math.abs(calcOVR(b.stats)-tgt)).slice(0,7),foes=shuf(en).slice(0,3);
  const dr=()=>{V().innerHTML=gHead('Aréna',`Liga ${lg}`)+aSeg()+`<div class="box" style="margin-top:0"><h2>Soupeřky</h2><div class="trio">${foes.map(p=>`<div>${cardSVG(p,{still:true})}</div>`).join('')}</div></div><div class="box"><h2>Tvůj tým (${sel.length}/3)</h2><p class="hint" style="margin:4px 0 12px">Pořadí výběru je pořadí nástupu. Vyhrává ten, komu zůstane klid.</p><div class="grid g3 pickg">${pool.map(p=>`<button data-p="${p.id}" aria-pressed="${sel.includes(p.id)}">${cardSVG(p,{still:true})}${sel.includes(p.id)?`<span class="pn">${sel.indexOf(p.id)+1}</span>`:''}</button>`).join('')}</div></div><div class="stk"><button class="btn pri seal" id="fg" ${sel.length<3?'disabled':''}>Do arény</button></div>`;
    aBind();$$('[data-p]',V()).forEach(b=>b.onclick=()=>{const id=b.dataset.p,y=V().scrollTop;sel=sel.includes(id)?sel.filter(x=>x!==id):sel.length<3?[...sel,id]:sel;Snd.tick();dr();V().scrollTop=y});
    $('#fg').onclick=()=>fight(sel.map(id=>pool.find(p=>p.id===id)),foes,lg)};
  dr();
}
function fight(A,B,lg,O={}){
  gEnd();const v=V(),mk=(p,f)=>{const o=calcOVR(p.stats),hp=Math.round(48+o*.42+p.stats.VER*.16+(f?Math.max(0,lg-12)*3:0));return{p,o,hp,max:hp,en:2,sh:0,bf:false,st:false,weak:WEAK[(p.serial+p.name.length)%3]}};
  const T=[A.map(p=>mk(p)),B.map(p=>mk(p,1))],I=[0,0],nm=k=>SKILL.find(s=>s.k===k).n;let busy=true,turn=1,over=false;
  v.innerHTML=gHead('Aréna',O.own?'Souboj archivu':`Liga ${lg}`,'arena')+`<div class="arn" id="arn"><div class="abg"></div><div class="side s1"><div class="hud" id="h1"></div><div class="fc" id="f1"></div></div><div class="side s0"><div class="fc" id="f0"></div><div class="hud" id="h0"></div></div><div id="afx"></div><p class="acall" id="ac"></p></div><p class="alog" id="al" role="status"></p><div class="skl" id="sk"></div>`;
  const fx=GC($('#afx'),358,372,'Efekty arény');fx.cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
  const mot=[...Array(26)].map(()=>({x:ri(0,358),y:ri(0,372),v:ri(5,20),s:ri(.6,2)}));let proj=[];
  fx.loop((dt,t)=>{const x=fx.x;x.fillStyle='#F6E4AE';mot.forEach(m=>{m.y-=m.v*dt;if(m.y<0)m.y=372;x.globalAlpha=.25+.2*Math.sin(t*2+m.x);x.beginPath();x.arc(m.x,m.y,m.s,0,7);x.fill()});x.globalAlpha=1;
    proj=proj.filter(p=>{p.t+=dt/p.d;const k=Math.min(1,p.t),e=k*k*(3-2*k),X=p.a[0]+(p.b[0]-p.a[0])*e,Y=p.a[1]+(p.b[1]-p.a[1])*e-Math.sin(k*3.14)*46;fx.puff(X,Y,2,p.c,30,0,5);x.save();x.translate(X,Y);x.rotate(k*6);x.font='34px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(p.e,0,0);x.restore();if(k>=1){p.r();return false}return true})});
  const C=[[104,270],[254,104]];
  const cur=s=>T[s][I[s]],say=t=>{$('#al').innerHTML=t},call=t=>{const e=$('#ac');e.textContent=t;e.animate?.([{opacity:0,transform:'translate(-50%,-50%) scale(1.7)'},{opacity:1,transform:'translate(-50%,-50%) scale(1)',offset:.25},{opacity:1,offset:.7},{opacity:0,transform:'translate(-50%,-50%) scale(.95)'}],{duration:1000})};
  const hud=s=>{const c=cur(s),k=c.hp/c.max;$('#h'+s).innerHTML=`<b>${esc(c.p.name)}</b><div class="hp"><i style="width:${k*100}%;background:${k>.5?'#4FBF86':k>.25?'#E2B03A':'#D9523F'}"></i></div><small>Klid ${c.hp}/${c.max}${c.sh?` · 🛡️ ${c.sh}`:''}${c.bf?' · 🔥':''}${c.st?' · 💫':''}</small><small class="pw">${'●'.repeat(c.en)}${'○'.repeat(5-c.en)}</small>${s?`<small>Slabina: ${nm(c.weak)}</small>`:''}<div class="bn">${T[s].map((q,i)=>`<img alt="" src="${gSrc(q.p)}" class="${q.hp<=0?'ko':''} ${i===I[s]?'cu':''}">`).join('')}</div>`};
  const put=async(s)=>{$('#f'+s).innerHTML=cardSVG(cur(s).p,{still:true});hud(s);$('#f'+s).animate?.([{transform:`translateX(${s?240:-240}px) rotate(${s?18:-18}deg)`,opacity:0},{transform:'none',opacity:1}],{duration:REDUCED?1:480,easing:'cubic-bezier(.2,1.3,.4,1)'});Snd.p('wh2',{pan:s?.4:-.4});Snd.p('place',{d:.3,pan:s?.4:-.4});await wait(480)};
  const val=(c,s)=>s.s==='OVR'?c.o:c.p.stats[s.s];
  const dmgOf=(c,k)=>{const s=SKILL.find(q=>q.k===k),n=val(c,s);return k==='ARG'?8+n*.16:k==='OSL'?7+n*.15:k==='ULT'?14+n*.31:0};
  async function act(s,k){
    const c=cur(s),f=cur(1-s);
    if(k==='NAD'){c.en=Math.min(5,c.en+2);say(`${esc(c.p.name)} se nadechla. Energie +2.`);fx.puff(...C[s],14,['#9AD7FF','#fff'],70,-30);Snd.p('rev');hud(s);await wait(500);return}
    const S1=SKILL.find(q=>q.k===k),n=val(c,S1);c.en-=S1.c;hud(s);call(S1.n);say(`${esc(c.p.name)}: <b>${S1.n}</b>`);
    $('#f'+s).animate?.([{transform:'none'},{transform:`translate(${s?18:-18}px,${s?-12:12}px)`,offset:.35},{transform:`translate(${s?-50:50}px,${s?34:-34}px) scale(1.07)`,offset:.6},{transform:'none'}],{duration:REDUCED?1:620,easing:'ease-in-out'});Snd.p('wh1',{d:.12});if(k==='ULT')Snd.p('riserS',{v:.7,r:1.6});await wait(330);
    if(dmgOf(c,k)){
      const big=k==='ULT';await new Promise(r=>proj.push({a:C[s],b:C[1-s],t:0,d:REDUCED?.05:big?.5:.4,e:S1.e,c:big?['#FF9B3D','#FFE08A','#fff']:['#F6E4AE','#fff'],r}));
      let d=dmgOf(c,k)*ri(.88,1.12),cr=Math.random()<.1+(big?.1:0),w=f.weak===k;if(c.bf){d*=1.5;c.bf=false}if(cr)d*=1.5;if(w)d*=1.45;d=Math.round(d);
      const ab=Math.min(f.sh,d);f.sh-=ab;d-=ab;f.hp=Math.max(0,f.hp-d);fx.sh=big||cr?13:7;fx.puff(...C[1-s],big?46:24,w?['#FF6A4D','#FFD27A','#fff']:['#F6E4AE','#D4AF37','#fff'],big?270:180);fx.say(ab&&!d?'ŠTÍT':`-${d}`,C[1-s][0],C[1-s][1]-20,cr||w?'#FFD27A':'#fff',cr||big?42:33);if(w)gT(()=>fx.say('SLABINA!',C[1-s][0],C[1-s][1]+24,'#FF9B7D',20),140);else if(cr)gT(()=>fx.say('KRITICKY!',C[1-s][0],C[1-s][1]+24,'#FFD27A',20),140);
      if(ab&&!d)Snd.p('arm');else{Snd.p(big?'hitB':'hit',{pan:s?-.35:.35});if(cr||w)Snd.p('crit');Snd.vib(big||cr?70:30)}if(k==='OSL')Snd.p('spark');$('#f'+(1-s)).animate?.([{transform:'none',filter:'brightness(2.6)'},{transform:`translateX(${s?-16:16}px) rotate(${s?-6:6}deg)`,filter:'brightness(1.4)'},{transform:`translateX(${s?9:-9}px)`},{transform:'none',filter:'none'}],{duration:REDUCED?1:380});
      if(k==='OSL'&&f.hp>0&&Math.random()<.15+n/260){f.st=true;Snd.p('stun',{d:.28});gT(()=>fx.say('OMRÁČENA',C[1-s][0],C[1-s][1]-60,'#C9B6FF',20),280)}
    }else if(k==='POV'){c.sh=Math.round(8+n*.17);c.bf=true;fx.puff(...C[s],30,['#7FB8FF','#fff'],120,-40);fx.say(`ŠTÍT ${c.sh}`,...C[s],'#9AD0FF',25);Snd.p('shield')}
    else{const a=k==='BAB'?T[s].filter(q=>q.hp>0):[c],h=Math.round((k==='BAB'?7+n*.13:13+n*.24)*(turn>12?.4:1));a.forEach(q=>q.hp=Math.min(q.max,q.hp+h));if(k==='POU')c.st=false;for(let i=0;i<7;i++)fx.heart(C[s][0]+ri(-40,40),C[s][1]+ri(-30,40),k==='BAB'?'🍰':'💚');fx.say(`+${h}`,...C[s],'#8BE8B4',34);Snd.p(k==='BAB'?'cake':'heal')}
    hud(0);hud(1);await wait(600);
  }
  async function after(s){const c=cur(s);if(c.hp>0)return true;
    say(`${esc(c.p.name)} odchází uraženě.`);$('#f'+s).animate?.([{transform:'none',opacity:1},{transform:`translateY(70px) rotate(${s?26:-26}deg)`,opacity:0}],{duration:600,fill:'forwards'});fx.puff(...C[s],40,['#88888F','#fff'],150);Snd.p('ko');await wait(750);
    const n=T[s].findIndex(q=>q.hp>0);if(n<0)return false;I[s]=n;$('#f'+s).getAnimations?.().forEach(a=>a.cancel());await put(s);return true}
  function end(w){if(over)return;over=true;const X=T[w?0:1],alive=X.filter(c=>c.hp>0).length,Wn=w?A:B;
    if(O.own){Wn.forEach(p=>recUp(p.id,'arena',1,true));const nm=Wn.map(p=>esc(p.name)).join(', '),bst=STATS.filter(q=>q.k!=='INT').map(q=>[q.n,Wn.reduce((a,p)=>a+p.stats[q.k],0)/Wn.length-(w?B:A).reduce((a,p)=>a+p.stats[q.k],0)/A.length]).sort((a,b)=>b[1]-a[1])[0];
      fin({title:Wn.length>1?(w?'Tvůj roh vyhrává':'Vyhrává druhý roh'):`${nm} vyhrává`,text:`${Wn.length>1?nm+'. ':''}${bst[1]>0?`Nejvíc pomohla kategorie ${bst[0]}.`:'Na papíře byla slabší, ale ustála to.'}`,n:O.auto?1:w?(A.length>1?alive:2):0,coins:O.auto?5:w?25:10,again:()=>fight(A,B,lg,O),back:'arena'});return}
    A.forEach(p=>w&&recUp(p.id,'arena',1,true));if(w){if(S.game.lg===lg)S.game.lg++;bumpQ('arena')}
    fin({key:w?'arena:l'+lg:null,title:w?'Aréna je tvoje':'Prohraná debata',text:w?`Na konci ti ${alive===1?'zůstala 1 karta':`zůstaly ${alive} karty`}. Postupuješ do ligy ${lg+1}.`:'Zkus jiné pořadí, nebo zaútoč na slabinu.',n:w?alive:0,coins:w?50+lg*8:15,again:()=>w?gGo('arena'):fight(A,B,lg),next:w?()=>gGo('arena'):null,back:'hub'})}
  function menu(){const c=cur(0);busy=false;if(O.auto){$('#sk').innerHTML='<button class="btn" id="tko" style="grid-column:1/-1;justify-content:center">Převzít řízení</button>';$('#tko').onclick=()=>{O={...O,auto:false}};gT(()=>round(pick(0)),420);return}$('#sk').innerHTML=SKILL.map(s=>{const h=cur(1).weak===s.k;return`<button class="btn ${h?'hot':''}" data-k2="${s.k}" ${c.en<s.c?'disabled':''}><span class="se">${s.e}</span><span><b>${s.n}</b><small>${s.d}</small></span><small class="pw">${'●'.repeat(s.c)}</small></button>`}).join('')+`<button class="btn" data-k2="NAD"><span class="se">🌬️</span><span><b>Nádech</b><small>Energie +2</small></span></button>`+(T[0].filter(q=>q.hp>0).length>1?'<button class="btn" data-k2="SWP"><span class="se">🔄</span><span><b>Střídat</b><small>Pošli další</small></span></button>':'');
    $$('[data-k2]').forEach(b=>b.onclick=()=>round(b.dataset.k2))}
  const stun=async s=>{const c=cur(s);if(!c.st)return false;c.st=false;say(`${esc(c.p.name)} je omráčená a vynechává.`);fx.say('💫',...C[s],'#fff',40);hud(s);await wait(800);return true};
  function pick(s){const c=cur(s),me=cur(1-s),can=SKILL.filter(q=>q.c<=c.en),w=k=>can.some(q=>q.k===k);
    if(c.hp<c.max*.38&&w('POU')&&Math.random()<.6)return'POU';if(w(me.weak)&&Math.random()<.3+lg*.04)return me.weak;if(w('ULT'))return'ULT';if(c.en<3&&Math.random()<.22)return'NAD';if(!c.bf&&w('POV')&&Math.random()<.2)return'POV';return w('OSL')&&Math.random()<.45?'OSL':w('ARG')?'ARG':'NAD'}
  async function foe(){const c=cur(1);c.en=Math.min(5,c.en+1);hud(1);if(await stun(1))return;await act(1,pick(1))}
  async function round(k){if(busy)return;busy=true;turn++;$('#sk').querySelectorAll('button:not(#tko)').forEach(b=>b.disabled=true);
    if(k==='SWP'){let n=I[0];do n=(n+1)%T[0].length;while(T[0][n].hp<=0);I[0]=n;await put(0)}else await act(0,k);
    if(!await after(1))return end(true);
    await foe();if(!await after(0))return end(false);
    for(;;){const c=cur(0);c.en=Math.min(5,c.en+1);hud(0);if(!await stun(0))break;await foe();if(!await after(0))return end(false)}
    say('Jsi na tahu.');menu()}
  (async()=>{await put(1);await put(0);call('Začínáme!');Snd.p('bell');await wait(700);say('Jsi na tahu. Vyber schopnost.');menu()})();
}

