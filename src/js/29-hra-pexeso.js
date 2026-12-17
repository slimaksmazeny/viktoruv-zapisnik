/* ── Pexeso ── */
function gMem(){
  V().innerHTML=gHead('Pexeso','Vyber velikost')+`<div class="list">${[['s','3 × 4',6,'Na rozjezd'],['m','4 × 4',8,'Klasika'],['l','4 × 6',12,'Pro slony']].map(([k,n,c,d])=>`<button class="li gi" data-z="${c}" data-zk="${k}"><span class="ge">🃏</span><span><b>${n}</b><small>${d}</small></span>${stars(S.game.st['mem:'+k]||0)}</button>`).join('')}</div><div class="box"><h2>Jak na to</h2><p class="hint" style="margin-top:6px">Dvojice hned po sobě dělají kombo a dají víc bodů. Jednou za hru můžeš použít žolíka, který na chvilku ukáže všechny karty.</p></div>`;
  $$('[data-z]').forEach(b=>b.onclick=()=>memRun(+b.dataset.z,b.dataset.zk));
}
function memRun(N,zk){
  gEnd();const L=roster(),c=[...new Map([...shuf(L),...shuf(ROSTER)].map(p=>[p.id,p])).values()].slice(0,N),d=shuf([...c,...c]);let open=[],mv=0,ok=0,cmb=0,sc=0,jk=1,lock=true,t0=performance.now();
  V().innerHTML=gHead('Pexeso','<span id="mt">Zapamatuj si je</span>','mem')+`<div class="mbar"><span>Body <b id="mp">0</b></span><span id="mc"></span><button class="chip" id="mj">👁️ Žolík</button></div><div class="mem ${N===6?'m3':''}">${d.map((p,i)=>`<button data-m="${i}" style="--i:${i}" aria-label="Karta ${i+1}"><span class="mf"><span class="mb"><svg viewBox="-40 -30 80 50"><path d="${CROWN}" fill="#D4AF37"/></svg></span><img alt="" src="${gSrc(p)}"></span></button>`).join('')}</div>`;
  const B=$$('[data-m]'),peek=ms=>{lock=true;B.forEach(b=>b.classList.add('on'));gT(()=>{B.forEach(b=>!b.dataset.ok&&!open.includes(b)&&b.classList.remove('on'));lock=false},ms)};Snd.p('shuf');gT(()=>{Snd.p('deal');peek(1700);t0=performance.now()+1700},500);
  const iv=setInterval(()=>{const s=Math.max(0,(performance.now()-t0)/1000|0);if($('#mt')&&!lock)$('#mt').textContent=`${mv} ${mv===1?'tah':mv>1&&mv<5?'tahy':'tahů'}, ${s} s`},250);onEnd(()=>clearInterval(iv));
  $('#mj').onclick=()=>{if(!jk||lock)return;jk=0;$('#mj').disabled=true;$('#mj').style.opacity=.4;Snd.p('shim');peek(1100)};
  B.forEach(b=>b.onclick=()=>{if(lock||open.length>1||b.classList.contains('on'))return;b.classList.add('on');b.setAttribute('aria-label',d[b.dataset.m].name);Snd.p('flip');open.push(b);if(open.length<2)return;mv++;const[a,e]=open;
    if(d[a.dataset.m]===d[e.dataset.m]){open=[];ok++;cmb++;const p=100*cmb;sc+=p;$('#mp').textContent=sc;$('#mc').innerHTML=cmb>1?`<b class="pop">Kombo ${cmb}×</b>`:'';[a,e].forEach(q=>{q.dataset.ok=1;q.classList.add('ok');q.animate?.([{transform:'scale(1)'},{transform:'scale(1.16) rotate(3deg)'},{transform:'scale(1)'}],{duration:420,delay:200})});Snd.p('pair',{d:.18,r:2**(Math.min(cmb-1,7)/12),j:0});Snd.vib(20);
      if(ok===N)gT(()=>{const s=(performance.now()-t0)/1000|0,n=mv<=N*1.6?3:mv<=N*2.3?2:1;bumpQ('mem');fin({key:'mem:'+zk,title:n===3?'Paměť jako slon':n===2?'Slušná hlava':'Hlavně že hotovo',text:`${mv} tahů za ${s} s, ${sc} bodů.`,n,coins:15+n*12+N*2,again:()=>memRun(N,zk),back:'mem'})},900)}
    else{cmb=0;Snd.p('nopair',{d:.25});$('#mc').textContent='';gT(()=>{[a,e].forEach(x=>{x.classList.remove('on');x.setAttribute('aria-label','Karta '+(+x.dataset.m+1))});open=[]},800)}});
}
$('#v-game').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const D=b.dataset;
  if(D.gg)gGo(D.gg);else if(D.gpack)openPack(D.gpack);else if(D.gmode){S.game.mode=D.gmode;S.game.mc=true;persist();const y=V().scrollTop;gHub();V().scrollTop=y}
  else if(D.gcard){const p=boost(FIC[D.gcard]),l=S.game.have[p.id];$('#dlg').innerHTML=`<div role="document"><div style="width:200px;margin:0 auto 12px">${cardSVG(p)}</div><h2 id="dlgT">${p.name}, ${p.age}</h2><p style="margin-bottom:6px">${p.bio}</p><p>Úroveň ${l} z ${MAXLV}.${l<MAXLV?' Další kopie ji zvedne.':''}</p><button class="btn">Zavřít</button></div>`;const d=$('#dlg');d.hidden=false;$('button',d).focus();d.onkeydown=x=>{if(x.key==='Escape'||x.key==='Tab'){x.preventDefault();if(x.key==='Escape')d.click()}};d.onclick=()=>{d.hidden=true;d.onclick=d.onkeydown=null}}
});

