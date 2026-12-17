/* ───────── Zvuk: nahrávky (CC0) z banky na konci souboru + jemná syntéza pro basy ───────── */
const Snd={
  ctx:null,out:null,bus:null,buf:{},lp:{},live:new Set,loops:new Set,last:0,rr:{},
  /* Dekóduje se předem bez AudioContextu, takže i první ťuknutí zazní hned. */
  async boot(){
    /* Banka je na konci souboru: počkat, až se stáhne celý, jinak by se na pomalé síti nenašla */
    if(this.booting)return;this.booting=true;if(document.readyState==='loading')await new Promise(q=>document.addEventListener('DOMContentLoaded',q,{once:true}));
    const el=document.getElementById('bank');if(!el){this.booting=false;return}
    let B;try{B=JSON.parse(el.textContent)}catch(e){this.dead=true;return}el.remove();
    /* Některé WebView neumí dekódovat v OfflineAudioContextu: pak se použije hlavní kontext. */
    const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;let oc=null,fails=0;try{oc=O&&new O(1,1,44100)}catch(e){}
    const raw=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer};
    const dec=(c,b)=>new Promise((r,j)=>{const t=setTimeout(()=>j(Error('decode')),6000),ok=a=>{clearTimeout(t);a?.length?r(a):j(Error('decode'))},no=e=>{clearTimeout(t);j(e||Error('decode'))};try{c.decodeAudioData(raw(b),ok,no)?.then?.(ok,no)}catch(e){no(e)}});
    const de=async b=>{if(oc)try{return await dec(oc,b)}catch(e){if(++fails>1)oc=null}if(!this.ctx)this.init();if(!this.ctx||this.dead)throw Error('decode');try{const a=await dec(this.ctx,b);this.bad=0;return a}catch(e){if((this.bad=(this.bad||0)+1)>3)this.dead=true;throw e}};
    const st=b=>{const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.004)i++;return Math.max(0,i/b.sampleRate-.002)};
    let n=0;for(const k in B.s){if(this.dead)break;try{this.buf[k]=await Promise.all(B.s[k].map(async b=>{const a=await de(b);return{a,o:st(a)}}))}catch(e){}if(++n%12===0)await new Promise(r=>setTimeout(r))}
    for(const k in B.l){if(this.dead)break;try{this.lp[k]={a:await de(B.l[k][1]),p:B.l[k][0]}}catch(e){}}
    this.ready=true;
  },
  init(){
    if(!this.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
      try{const c=this.ctx=new C({latencyHint:'interactive'});this.out=c.createGain();this.out.gain.value=0;this.bus=c.createGain();const k=c.createDynamicsCompressor();k.threshold.value=-13;k.knee.value=12;k.ratio.value=5;k.attack.value=.003;k.release.value=.16;this.bus.connect(k).connect(this.out).connect(c.destination);
        /* krátký prostor, ať suché nahrávky nezní nalepeně */
        const n=c.sampleRate*.7|0,ir=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const d=ir.getChannelData(h);let y=0;for(let i=0;i<n;i++){y+=((Math.random()*2-1)-y)*.42;d[i]=y*Math.exp(-i/n*6.5)}}const v=c.createConvolver();v.buffer=ir;this.rev=c.createGain();this.rev.gain.value=.5;this.rev.connect(v).connect(k)}catch(e){this.ctx=null;return false}}
    if(this.ctx.state!=='running'&&!document.hidden)this.ctx.resume()?.catch?.(()=>{});if(!this.booting)this.boot();this.vol();return true},
  vol(){if(this.out)this.out.gain.setTargetAtTime(S.settings.sound?(S.settings.vol/100)**1.6*1.5:0,this.ctx.currentTime,.03)},
  /* v hlasitost, r rychlost/výška, d zpoždění v s, pan -1 až 1, w dozvuk, j náhodné rozladění */
  p(k,{v=1,r=1,d=0,pan=0,w=.12,j=.025}={}){
    if(!S.settings.sound||!this.init())return;const L=this.buf[k];this.last=performance.now();if(!L?.length)return this.syn(k,v,r,d);
    const i=this.rr[k]=((this.rr[k]??-1)+1+(L.length>2&&Math.random()<.4?1:0))%L.length,b=L[i],c=this.ctx,s=c.createBufferSource(),g=c.createGain();
    s.buffer=b.a;s.playbackRate.value=r*(1+(Math.random()*2-1)*j);g.gain.value=v;let n=s.connect(g);if(pan&&c.createStereoPanner){const q=c.createStereoPanner();q.pan.value=clamp(pan,-1,1);n=n.connect(q)}n.connect(this.bus);if(w){const q=c.createGain();q.gain.value=w;n.connect(q).connect(this.rev)}
    s.start(c.currentTime+d,b.o);this.live.add(s);s.onended=()=>{this.live.delete(s);n.disconnect()};return s},
  /* Záloha, když nahrávka chybí nebo se ještě načítá: krátký syntetický zvuk místo ticha. */
  syn(k,v=1,r=1,d=0){
    const T={tap:[620,.06],tab:[520,.06],pick:[700,.07],sheet:[440,.09],on:[660,.1,990],off:[660,.1,440],tick:[1200,.03],ding:[988,.35],spark:[1320,.25,1760],coins:[1180,.25,1570],shim:[880,.5,1760],gift:[660,.4,1320],quest:[784,.5,1175],heart:[110,.16,60],knock:[180,.09,90],dk:[130,.14,50],slam:[120,.3,40],kick:[200,.12,70],hit:[220,.12,80],bark:[340,.12,190],grum:[130,.35,90],nopair:[260,.25,170],fall:[500,.4,120]}[k];
    if(T)this.tone(T[0]*r,d,T[1],{to:T[2],g:.22*Math.min(1.2,v),type:T[0]<240?'triangle':'sine',a:.004});
    else if(/^t[A-Z]/.test(k))[523,659,784,1047].forEach((f,i)=>this.tone(f,d+i*.09,.4,{g:.16,type:'triangle'}));
    else if(/^(ds|dh|wh|crk|page|knife|chop|pil|snore|fire|clap|conf|crowd|splat|bed)/.test(k))this.noise(d,k==='dh'?.04:.12,{f:k==='dh'?7000:1400*r,g:.2*Math.min(1,v)});
    else this.tone(560*r,d,.08,{g:.14*Math.min(1,v)})},
  /* Filtrovaný šum s plynulým přejezdem frekvence */
  noise(t0,d,{f=1200,to,g=.2,a=.005,q=1}={}){
    const c=this.ctx;if(!this.nb){const n=c.sampleRate*2|0,b=this.nb=c.createBuffer(1,n,c.sampleRate),D=b.getChannelData(0);for(let i=0;i<n;i++)D[i]=Math.random()*2-1}
    const t=c.currentTime+t0,s=c.createBufferSource(),b=c.createBiquadFilter(),v=c.createGain();s.buffer=this.nb;s.loop=true;b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);
    v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+Math.min(a,d*.6));v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(v).connect(this.bus);s.start(t,Math.random());s.stop(t+d+.05);this.live.add(s);s.onended=()=>{this.live.delete(s);v.disconnect()}},
  /* Dvojúder srdce. Vzorek se spočítá jednou: hluboký úder, hrudní rezonance a harmonické, které zahraje i reproduktor telefonu. */
  heartbeat(bpm=70,{v=1,d=0}={}){
    if(!S.settings.sound||!this.init())return;const c=this.ctx,R=c.sampleRate;
    if(!this.hb)this.hb=[[58,36,.085,1],[74,46,.055,.8]].map(([f0,f1,dc,am])=>{const n=R*.42|0,b=c.createBuffer(1,n,R),D=b.getChannelData(0);let ph=0,lp=0,l2=0;for(let i=0;i<n;i++){const t=i/R,f=f1+(f0-f1)*Math.exp(-t/.035)+60*Math.exp(-t/.006);ph+=6.28318*f/R;lp+=((Math.random()*2-1)-lp)*.05;l2+=(lp-l2)*.09;
      const at=Math.min(1,t/.005),e=Math.exp(-t/dc),y=Math.sin(ph)*e+.8*Math.sin(ph*2+.4)*Math.exp(-t/(dc*.75))+.75*Math.sin(ph*3+.9)*Math.exp(-t/(dc*.65))+.5*Math.sin(ph*5)*Math.exp(-t/(dc*.42))+l2*7*Math.exp(-t/.03);D[i]=Math.tanh(y*1.9)*at*am*Math.min(1,(n-i)/(R*.05))}return b});
    const gap=clamp(.34-bpm*.0011,.15,.27);this.hb.forEach((b,i)=>{const q=c.createBufferSource(),g=c.createGain(),w=c.createGain();q.buffer=b;q.playbackRate.value=1+(bpm-70)*.0012;g.gain.value=.8*v;w.gain.value=.16;q.connect(g).connect(this.bus);g.connect(w).connect(this.rev);q.start(c.currentTime+d+i*gap);this.live.add(q);q.onended=()=>{this.live.delete(q);g.disconnect();w.disconnect()}})},
  /* Nádech (stoupá) nebo výdech (klesá) přes pásmový filtr */
  breath(inn,dur,{v=1,d=0}={}){
    if(!S.settings.sound||!this.init())return;this.noise(d,dur,inn?{f:700,to:1700,g:.07*v,a:dur*.55,q:.9}:{f:1300,to:420,g:.1*v,a:dur*.22,q:.8})},
  loop(k,v=1,r=1){
    const no={set(){},stop(){}};if(!this.init()||!this.lp[k])return no;const c=this.ctx,L=this.lp[k],s=c.createBufferSource(),g=c.createGain();s.buffer=L.a;s.loop=true;s.loopStart=.12;s.loopEnd=.12+L.p;s.playbackRate.value=r;g.gain.value=0;g.gain.setTargetAtTime(v,c.currentTime,.12);s.connect(g).connect(this.bus);s.start(0,.12);
    const h={set:(x,q,t=.08)=>{g.gain.setTargetAtTime(x,c.currentTime,t);if(q)s.playbackRate.setTargetAtTime(q,c.currentTime,t)},stop:()=>{if(!this.loops.delete(h))return;g.gain.setTargetAtTime(0,c.currentTime,.1);s.stop(c.currentTime+.7)}};this.loops.add(h);onEnd(h.stop);return h},
  vib(p){if(S.settings.vib)try{navigator.vibrate?.(p)}catch(e){}},
  tone(f,t0,d,{type='sine',to,g=.2,a=.01}={}){const c=this.ctx,t=c.currentTime+t0,o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(this.bus);o.start(t);o.stop(t+d+.05);this.live.add(o);o.onended=()=>this.live.delete(o)},
  stop(){this.live.forEach(o=>{try{o.stop()}catch(e){}});this.live.clear();[...this.loops].forEach(l=>l.stop())},
  tension(){this.p('riser',{j:0});[0,.46,.84,1.14].forEach((d,i)=>{this.p('heart',{d,v:.75+i*.12,r:1+i*.06,w:.2})});this.vib([30,420,40,330,50,240,60])},
  erupt(k){this.p({bronze:'tBronze',silver:'tSilver',gold:'tGold',elite:'tElite',crown:'tCrown'}[k],{j:0});if(k==='crown')this.p('fire',{d:.9,v:.7});if(k==='elite')this.p('conf',{d:.45,v:.8});this.vib(k==='crown'?[80,40,140]:60)},
  tick(){this.p('tick')},whoosh(){this.p('wh2')},slam(){this.p('slam');this.vib(45)},
  secret(){this.p('tCrown',{j:0});this.p('fire',{d:.4});this.p('clap',{d:.7,v:.8})}
};
document.addEventListener('visibilitychange',()=>{const c=Snd.ctx;if(c)document.hidden?c.suspend():c.resume()?.catch?.(()=>{})});
/* Obecné ťuknutí: zazní jen tam, kde tlačítko nemá vlastní zvuk. */
document.addEventListener('click',e=>{
  const t=e.target.closest?.('button,label.set,label.btn,select');if(!t||t.disabled||performance.now()-Snd.last<60||t.matches('#kb,.pkbtn,[data-m]'))return;
  const D=t.dataset;Snd.p(t.closest('nav')?'tab':D.open||D.gcard||D.p||D.dk||D.who?'pick':t.matches('[aria-pressed]')?(t.getAttribute('aria-pressed')==='true'?'on':'off'):D.gg||D.a==='close'?'sheet':t.matches('label.set')?'on':'tap',{v:.5,w:.05});
});

