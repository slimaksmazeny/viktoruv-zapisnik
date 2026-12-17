/* ── Swajpování a chat ── */
const CHAT=[['Co děláš v neděli ráno?','Soutěžím s budíkem. Vede 312 : 0.','Snídaně do postele. Klidně pro dva.','Volám babičce a pak jdu ven.'],['Jaká je tvoje nejhorší vlastnost?','Skromnost. Jsem v ní nejlepší na světě.','Že se moc rychle zakoukám.','Odkládám věci. Pracuju na tom.'],['Kam bys mě vzal na první rande?','Do Ikey. Kdo se ztratí, platí párek.','Na střechu, kde je vidět celá Praha.','Na procházku, ať si můžeme povídat.'],['Pes, nebo kočka?','Kaktus. Nikdy mě nezklamal.','To, u čeho se budeš smát.','Pes. Vyrůstal jsem s jedním a chybí mi.'],['Co poslouchá tvůj soused?','Mě. Nedobrovolně.','Teď asi tlukot mého srdce.','Dechovku. Zvykl jsem si a mám ji rád.'],['Věříš na osud?','Jen když jede tramvaj načas.','Od té shody před chvílí ano.','Spíš na to, že se člověk musí snažit.'],['Co umíš uvařit?','Vodu. A tu taky jen na třetí pokus.','Večeři při svíčkách, klidně zítra.','Svíčkovou po mámě. Trvá celý den.'],['Proč jsi vlastně tady?','Algoritmus mě prohrál v kartách.','Asi abych potkal tebe.','Chci poznat někoho, s kým je klid.']];
const LIK=['dobrý vtip','romantiku','upřímnost'];
function gSwipe(){
  const v=V(),own=ownCards(),m=gMode();let deck=shuf(m==='own'&&own.length?own:m==='mix'?[...own,...ROSTER]:ROSTER).slice(0,12),i=0,mt=0,dt=0,busy=false;
  const face=p=>`<img alt="" draggable="false" src="${gSrc(p)}"><div class="swt"><b>${esc(p.name)}, ${p.age}</b><small>${esc(p.fic?p.bio:p.vibes.join(' · ')||ROLES[p.role])}</small><span class="tags"><span class="tag">${esc(p.zodiac||ROLES[p.role])}</span><span class="tag">${ri(1,14).toFixed(0)} km</span></span></div><i class="yes">JO</i><i class="no">NE</i><i class="sup">SUPER</i>`;
  const end=()=>fin({title:dt?'Kalendář se plní':mt?'Něco z toho bude':'Dneska nic',text:`Shody: ${mt}. Domluvená rande: ${dt}.`,n:Math.min(3,dt),coins:mt*5,again:()=>gGo('swipe')});
  function draw(){
    if(i>=deck.length)return end();
    v.innerHTML=gHead('Swajpování',`Profil ${i+1} z ${deck.length}`)+`<div class="swst">${deck[i+2]?`<div class="swc back b2">${face(deck[i+2])}</div>`:''}${deck[i+1]?`<div class="swc back">${face(deck[i+1])}</div>`:''}<div class="swc" id="swc">${face(deck[i])}</div></div><div class="swb"><button class="iconbtn" data-sw="-1" aria-label="Ne">✕</button><button class="iconbtn sup" data-sw="2" aria-label="Superlike za 20 mincí">★<small>20 🪙</small></button><button class="iconbtn" data-sw="1" aria-label="Líbí se mi">♥</button></div>`;
    const c=$('#swc');let x0=null,y0,dx=0,dy=0;
    c.onpointerdown=e=>{if(busy)return;x0=e.clientX;y0=e.clientY;dx=dy=0;c.setPointerCapture(e.pointerId);c.style.transition='none'};
    c.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;dy=Math.min(0,e.clientY-y0);c.style.transform=`translate(${dx}px,${dy*.5}px) rotate(${dx/18}deg)`;$('.yes',c).style.opacity=clamp(dx/90,0,1);$('.no',c).style.opacity=clamp(-dx/90,0,1);const n=$('.swc.back:not(.b2)',v);if(n){const k=clamp(Math.abs(dx)/150,0,1);n.style.transition='none';n.style.transform=`scale(${.94+.06*k}) translateY(${16-16*k}px)`;n.style.filter=`brightness(${.6+.4*k})`}};
    c.onpointerup=c.onpointercancel=()=>{if(x0===null)return;x0=null;c.style.transition='';if(Math.abs(dx)>85)sw(Math.sign(dx));else{c.style.transform='';$$('i',c).forEach(x=>x.style.opacity=0);const n=$('.swc.back:not(.b2)',v);if(n)n.style.cssText=''}};
    $$('[data-sw]',v).forEach(b=>b.onclick=()=>sw(+b.dataset.sw));
  }
  function sw(d){if(busy)return;if(d===2){if(S.game.coins<20){toast('Na superlike nemáš dost mincí.');return}S.game.coins-=20;persist()}
    busy=true;const p=deck[i],c=$('#swc');c.style.transition='transform .34s';c.style.transform=d===2?'translateY(-720px)':`translateX(${d*480}px) rotate(${d*24}deg)`;$(d===2?'.sup':d>0?'.yes':'.no',c).style.opacity=1;Snd.p('wh1');Snd.p(d===2?'sup':d>0?'like':'nope',{pan:d===2?0:d*.3});
    gT(()=>{busy=false;i++;if(d>0&&!p.fic){mt++;toast(`${p.name} už v zápisníku máš.`);draw()}else if(d===2||d>0&&Math.random()<.55){mt++;match(p,d===2)}else draw()},REDUCED?60:300)}
  function match(p,sup){Snd.p('match');Snd.vib([30,60,30]);
    v.innerHTML=`<div class="mtch"><div class="mh">${[...Array(12)].map((_,k)=>`<i style="--x:${ri(4,94)}%;--d:${(k*.22).toFixed(2)}s;--s:${ri(14,30).toFixed(0)}px">♥</i>`).join('')}</div><h1>Je to shoda!</h1><div class="mav"><span class="me">${'VZ'}</span><img alt="" src="${gSrc(p)}"></div><p>${p.name} ti dala taky srdce.</p>${sup?`<p class="hint">Superlike napověděl: potrpí si na ${LIK[p.likes]}.</p>`:''}<div class="finish"><button class="btn pri" id="mw">Napsat jí</button><button class="btn" id="mn">Swajpovat dál</button></div></div>`;
    $('#mw').onclick=()=>chat(p);$('#mn').onclick=draw}
  async function chat(p){
    let mood=40;const qs=shuf(CHAT).slice(0,4);
    v.innerHTML=gHead('Chat',p.name)+`<div class="cht"><div class="chh"><img alt="" src="${gSrc(p)}"><div style="flex:1"><b>${p.name}</b><small id="cst">online</small><div class="meter" style="margin:6px 0 0;height:7px"><i id="md" style="width:40%;background:#E0567A"></i></div></div></div><div class="msgs" id="ms" role="log"></div><div id="ans" class="finish"></div></div>`;
    const ms=$('#ms'),add=(t,me)=>{const d=document.createElement('p');d.className='bub pop'+(me?' me':'');d.textContent=t;ms.append(d);ms.scrollTop=9e9;return d};
    const her=async t=>{$('#cst').textContent='píše…';const d=add('',0);d.innerHTML='<i></i><i></i><i></i>';d.classList.add('typ');Snd.p('type');await wait(ri(650,1100));d.classList.remove('typ');d.textContent=t;$('#cst').textContent='online';Snd.p('in');ms.scrollTop=9e9};
    for(const q of qs){
      await her(q[0]);
      const k=await new Promise(r=>{$('#ans').innerHTML=shuf([0,1,2]).map(a=>`<button class="btn" data-o="${a}">${q[a+1]}</button>`).join('');$$('#ans [data-o]').forEach(b=>b.onclick=()=>r(+b.dataset.o))});
      $('#ans').innerHTML='';add(q[k+1],1);Snd.p('out');const df=(k-p.likes+3)%3,D=[18,4,-14][df];mood=clamp(mood+D,0,100);$('#md').style.width=mood+'%';Snd.p(D>9?'spark':D<0?'nopair':'pop',{d:.28});await wait(350);
      await her([one(['Haha, to mě dostalo.','Ty jo, to je přesně ono.','Dobře, tohle se počítá.']),one(['Jasně, chápu.','Hm, zajímavé.','Aha.']),one(['Ehm. Dobře.','To píšeš všem, že jo?','Promiň, volá mi babička.'])][df]);
      if(mood<15)break;
    }
    const ok=mood>=76;await her(ok?'Hele, co v pátek v sedm?':mood>=45?'Bylo to fajn. Tak zase někdy.':'Musím jít. Navždy.');await wait(500);
    let c=10,msg='';if(ok){dt++;c=60;const r=addCard(p);bumpQ('date');msg=r==='new'?'Její karta přibyla do alba.':r==='up'?`Její karta má úroveň ${S.game.have[p.id]}.`:'Kartu už máš na maximu.';Snd.p('date')}else Snd.p('lose')
    S.game.coins+=c;persist();$('#coins').textContent=S.game.coins+' 🪙';
    $('#ans').innerHTML=`<p class="hint" style="text-align:center">${ok?'Rande domluveno.':'Tentokrát to nevyšlo.'} +${c} 🪙 ${msg}</p><button class="btn pri" id="swn">Pokračovat</button>`;$('#swn').onclick=draw;V().scrollTop=9e9;
  }
  draw();
}

