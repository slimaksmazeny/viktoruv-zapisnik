/* ───────── Data ───────── */
/* Starší Android WebView */
if(!window.structuredClone)window.structuredClone=o=>JSON.parse(JSON.stringify(o));
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){const[a,b,c,d]=Array.isArray(r)?r:[r,r,r,r],m=Math.min(Math.abs(w),Math.abs(h))/2,q=v=>Math.min(v||0,m);this.moveTo(x+q(a),y);this.arcTo(x+w,y,x+w,y+h,q(b));this.arcTo(x+w,y+h,x,y+h,q(c));this.arcTo(x,y+h,x,y,q(d));this.arcTo(x,y,x+w,y,q(a));this.closePath()};
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const norm=s=>String(s??'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MIN_AGE=18;
/* Posuvníky na dotyk: hodnotu mění jen tah do strany. Svislé posouvání stránky ani ťuknutí s nimi nehne. */
{let d=null;const own=t=>{for(let e=t,i=0;e&&e.querySelector&&i<4;e=e.parentElement,i++){const r=e.matches('input[type=range]')?e:e.querySelector(':scope>input[type=range]');if(r)return r;if(e.matches('button,a,select,textarea,input'))return null}return null};
const set=x=>{const r=d.r,b=r.getBoundingClientRect(),lo=+r.min||0,hi=+(r.max||100),st=+r.step||1,v=Math.round((lo+(hi-lo)*Math.max(0,Math.min(1,(x-b.left-12)/(b.width-24))))/st)*st;if(v!==+r.value){r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}))}};
addEventListener('pointerdown',e=>{if(!matchMedia('(pointer:coarse)').matches||!e.isPrimary)return;const r=own(e.target);d=r&&!r.disabled?{r,x:e.clientX,y:e.clientY,id:e.pointerId,on:false}:null},{passive:true});
addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;const X=Math.abs(e.clientX-d.x),Y=Math.abs(e.clientY-d.y);if(!d.on){if(Y>10&&Y>=X){d=null;return}if(X<9||X<Y*1.4)return;d.on=true;d.r.classList.add('drag');try{navigator.vibrate?.(8)}catch(_){}}set(e.clientX)},{passive:true});
const end=e=>{if(d&&e.pointerId===d.id){if(d.on){d.r.classList.remove('drag');d.r.dispatchEvent(new Event('change',{bubbles:true}))}d=null}};addEventListener('pointerup',end);addEventListener('pointercancel',end);
/* Ťuknutí, které jen zastavuje rozjeté posouvání, nic nevybere */
let pan=false,ls=0,bad=false;addEventListener('pointercancel',e=>{if(e.pointerType==='touch')pan=true},true);addEventListener('scroll',()=>ls=performance.now(),{capture:true,passive:true});
addEventListener('pointerdown',e=>{bad=pan&&performance.now()-ls<110;pan=false},true);addEventListener('click',e=>{if(bad&&e.isTrusted&&e.target.closest?.('.chips button,.st5 button,.seg button,.sw button')){e.stopPropagation();e.preventDefault()}bad=false},true)}
/* Šipka dole, dokud je pod okrajem ještě něco k vidění */
addEventListener('DOMContentLoaded',()=>{const m=document.createElement('div');m.id='more';m.setAttribute('aria-hidden','true');m.innerHTML='<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';document.body.append(m);let q=0;
  const up=()=>{q=0;const sh=document.querySelector('#sheet'),v=sh&&!sh.hidden?sh:[...document.querySelectorAll('.view')].find(x=>!x.hidden);if(!v||document.querySelector('#reveal,#lock:not([hidden])')){m.className='';return}const left=v.scrollHeight-v.clientHeight-v.scrollTop,b=v.getBoundingClientRect();m.style.bottom=innerHeight-b.bottom+'px';m.style.left=b.left+'px';m.style.width=v.clientWidth+'px';m.className=left>40?'on'+(v.scrollTop<60?' top':''):''},ask=()=>{if(!q)q=requestAnimationFrame(up)};
  addEventListener('scroll',ask,{capture:true,passive:true});addEventListener('resize',ask);new MutationObserver(e=>{if(e.some(x=>x.target!==m))ask()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});ask()});
const VER='1.8';

const STATS=[
 {k:'VZH',n:'Vzhled',w:.16,c:['Krása je prý uvnitř. Hledáš dál','Příjemná na pohled, beze spěchu','Otáčí se za ní půlka tramvaje','Zapomněl jsi, co jsi chtěl říct']},
 {k:'INT',n:'Výkon v posteli',w:.16,c:['Jiskra zůstala v zapalovači','Slušný základ, chemie se ladí','Chemie, že by zíral i Mendělejev','Sousedi už pozdravují s respektem']},
 {k:'KOM',n:'Komunikace a chování',w:.13,c:['„Ok.“ A tři dny ticho','Odepíše, když zrovna nabíjí','Píše, poslouchá a ptá se zpátky','Řekne věci na rovinu a ještě hezky']},
 {k:'VZT',n:'Vztah',w:.13,c:['Spíš přestupní stanice','Něco tu je, jen neví co','Je na ni spoleh a táhne to dál','Představil bys ji babičce. Hned']},
 {k:'KUC',n:'Vaření a péče',w:.10,c:['Objednává Wolt i na čaj','Zvládne základy a snídani','Skvěle vaří a stará se','Michelin úroveň & absolutní péče']},
 {k:'POD',n:'Podpora',w:.09,c:['Tvoje plány ji uspávají','Drží palce, když si vzpomene','Fandí ti i v pondělí ráno','Věří ti víc než ty sám sobě']},
 {k:'VER',n:'Věrnost',w:.12,c:['Oči jí těkají po celé místnosti','Slušný základ, když není nuda','Drží basu a neřeší jiné','Absolutní loajalita, ruka do ohně']},
 {k:'HUM',n:'Humor a vibe',w:.11,c:['Vtipy vysvětluje, ale nesměje se','Občas se zasměje, když má náladu','Skvělý smysl pro humor, táhne zábavu','Smějete se spolu i věcem, co nedávají smysl']}
];
/* Ikony statistik, mřížka 24×24, kreslí se linkou. Stejná data používá SVG i canvas. */
const ICO={
 VZH:'M6.5 3.5H17.5L22 9.5L12 21L2 9.5ZM2 9.5H22M9 9.5L12 21L15 9.5L12 3.5Z',
 INT:'M12.5 2C13 6 18.5 8.5 18.5 14.5A6.5 6.5 0 0 1 5.5 14.5C5.5 11.5 7 9.5 8.5 8C8.6 10 9.3 11 10.5 11.5C12.5 9 10.8 5.5 12.5 2Z',
 KOM:'M4.5 4H19.5A2 2 0 0 1 21.5 6V14.5A2 2 0 0 1 19.5 16.5H12L7 21V16.5H4.5A2 2 0 0 1 2.5 14.5V6A2 2 0 0 1 4.5 4ZM7.5 8.5H16.5M7.5 12.2H13',
 VZT:'M8.5 6A6 6 0 1 0 8.5 18A6 6 0 1 0 8.5 6ZM15.5 6A6 6 0 1 0 15.5 18A6 6 0 1 0 15.5 6Z',
 KUC:'M6.5 21V13.5A4.6 4.6 0 0 1 6.8 4.6A5.6 5.6 0 0 1 17.2 4.6A4.6 4.6 0 0 1 17.5 13.5V21ZM6.5 17.2H17.5',
 POD:'M12 2L20 5V11.5C20 16.8 16.6 20 12 22C7.4 20 4 16.8 4 11.5V5ZM8.3 11.8L11 14.5L15.8 9.3',
 VER:'M5 10.5H19V21H5ZM8 10.5V7A4 4 0 0 1 16 7V10.5M12 14.5V17.2',
 HUM:'M12 2.5A9.5 9.5 0 1 0 12 21.5A9.5 9.5 0 1 0 12 2.5ZM7 13.5C8.2 18 15.8 18 17 13.5ZM8.8 8.2V9.8M15.2 8.2V9.8'};
const ico=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
/* Rozpad INT: hlavní hodnota je průměr těchto čtyř */
const ISUB=[
 {k:'che',n:'Chemie a vášeň',c:['Jiskří to asi jako mokrá sirka','Doutná, chce to foukat','Vzduch by se dal krájet','Hlásič kouře v pohotovosti']},
 {k:'tec',n:'Technika a iniciativa',c:['Čeká, až přijde návod','Základní kurz splněn','Ví přesně, co dělá','Klidně by mohla přednášet']},
 {k:'vyd',n:'Výdrž a energie',c:['Usnula u předehry','Jeden poločas bez střídání','Zvládne i prodloužení','Ráno chce odvetu']},
 {k:'ote',n:'Otevřenost a hravost',c:['Světlo zhasnout a nemluvit','Něco nového? Možná o Vánocích','Nápady má i ona','S ní není úterý nikdy obyčejné']}];
const subAvg=o=>Math.round(ISUB.reduce((a,x)=>a+o[x.k],0)/4),subAll=v=>Object.fromEntries(ISUB.map(x=>[x.k,v]));
const POSE=['Klasika z očí do očí','Zezadu / Doggy','Nahoře / Cowgirl','Lžičky po ránu','Spontánní rychlovka','Maraton při svíčkách','Experimenty & hračky'];
const DEMO_ST={'demo-1':{VER:95,HUM:91},'demo-2':{VER:88,HUM:84},'demo-3':{VER:62,HUM:71},'demo-4':{VER:21,HUM:33}};
const ROLES={WIF:'Wife Material',SOU:'Soulmate',RED:'Red Flag',FWB:'Bez závazků',CHA:'Chaos',EXC:'Exkluzivní',MYT:'Nedostupná'};
const ZODIAC=['♈ Beran','♉ Býk','♊ Blíženci','♋ Rak','♌ Lev','♍ Panna','♎ Váhy','♏ Štír','♐ Střelec','♑ Kozoroh','♒ Vodnář','♓ Ryby'];
const LOOKS=['Drobná / Petite','Atletická / Fit','Vysoká modelka','Ženské křivky','Přirozená kráska','Glam / Upravená'];
const ORIGINS=['🔥 Tinder / Hinge','📸 Instagram DM','🍸 Klub / Bar','👥 Přes kamarády','🏋️ Fitko','💼 Práce / Škola','☀️ Na ulici / Náhoda'];
const STATUS=['🟢 Aktivní','🟡 V řešení','👑 Exkluzivní','🧊 U ledu','📁 Archiv'];
const VIBES=['Gym Girl','Party & Rave','Hodná holka od vedle','Kariéristka','Umělecká duše','Cestovatelka','Domácí typ / Kuchařka','Luxury / High Maintenance','Gamerka / Nerd','Astro & Spirit','Adrenalin & Sport','Milovnice zvířat'];
const GREEN=['Píše první','Nabízí se zaplatit','Skvělý smysl pro humor','Rozumí si s kámoši','Žádné zbytečné drama','Podporuje moje cíle','Vysoké libido','Skvělá komunikace','Umí vařit','Věrná a spolehlivá'];
const REDF=['Ghosting / Pozdní odpovědi','Pořád řeší ex','Toxická žárlivost','Testy a manipulace','Zbytečné scény a drama','Zlatokopka vibes','Nulová sebereflexe','Závislá na pozornosti z IG','Nespolehlivá'];
const LOVE=['Fyzický dotek','Slova ujištění','Společný čas','Pozornost & Dárky','Skutky služby'];
const DRINKS=['Espresso Martini','Prosecco','Sushi','Steak','Matcha latte','Aperol Spritz'];
const PRESETS=[
 {n:'✨ Prázdný list',role:'SOU',s:[50,50,50,50,50,50,50,50],v:[],g:[],r:[]},
 {n:'💍 Wife Material',role:'WIF',s:[82,80,90,92,89,91,94,86],v:['Hodná holka od vedle','Domácí typ / Kuchařka'],g:['Podporuje moje cíle','Umí vařit','Věrná a spolehlivá'],r:[]},
 {n:'🔥 Toxic 10/10 Baddie',role:'RED',s:[97,95,38,30,25,34,24,44],v:['Party & Rave','Luxury / High Maintenance'],g:['Vysoké libido'],r:['Testy a manipulace','Zbytečné scény a drama','Závislá na pozornosti z IG']},
 {n:'🥂 Pohodová FWB',role:'FWB',s:[82,88,83,50,48,62,58,84],v:['Party & Rave','Cestovatelka'],g:['Žádné zbytečné drama','Skvělá komunikace'],r:[]},
 {n:'🌙 Tajemná múza',role:'MYT',s:[86,78,66,68,58,72,66,70],v:['Umělecká duše','Astro & Spirit'],g:['Skvělý smysl pro humor'],r:['Ghosting / Pozdní odpovědi']}
];
const TIERS={
 crown:{n:'CROWN JEWEL',min:90,bg:['#2B2213','#0C0B0D','#100E0E','#3A2D12'],ink:'#F6E4AE',ac:'#D4AF37',aura:'#E8C558',chip:['#17130B','#F1D98E']},
 elite:{n:'ELITE',min:85,bg:['#1B6B52','#0A3327','#072A20','#1F7A5D'],ink:'#EAF6F1',ac:'#CBDDD6',aura:'#2FC08D',chip:['#0D4534','#E4F3ED']},
 gold:{n:'GOLD RARE',min:75,bg:['#F7E7B0','#D9B255','#CDA343','#F3DE9B'],ink:'#2A1D06',ac:'#6E5013',aura:'#F2C94C',chip:['#D9B255','#2A1D06']},
 silver:{n:'SILVER',min:65,bg:['#F0F3F6','#B4BDC7','#A7B1BC','#E3E8ED'],ink:'#171C22',ac:'#4D5966',aura:'#D3DEEA',chip:['#B9C2CB','#171C22']},
 bronze:{n:'BRONZE',min:0,bg:['#DDA57C','#B87B50','#AE7147','#D39A70'],ink:'#220F04',ac:'#5F3315',aura:'#D98A54',chip:['#B87B50','#1D0C03']},
 mystery:{n:'TAJNÝ SPIS',min:999,bg:['#2A2A31','#141418','#101013','#26262C'],ink:'#D6D6DC',ac:'#77777F',aura:'#fff',chip:['#222','#ddd']}
};
/* Datum narození (RRRR-MM-DD): věk, znamení a odpočet narozenin */
const bd=b=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(b||'');if(!m)return null;const[y,o,d]=m.slice(1).map(Number),x=new Date(y,o-1,d);return y>=1900&&x.getMonth()===o-1&&x.getDate()===d&&x<=new Date?{y,m:o-1,d}:null};
const ageOf=(b,n=new Date)=>n.getFullYear()-b.y-(n.getMonth()<b.m||(n.getMonth()===b.m&&n.getDate()<b.d)?1:0);
const signOf=b=>ZODIAC[(b.m+(b.d>=[21,21,21,21,22,22,23,23,23,24,23,22][b.m]?10:9))%12];
function daysTo(b){const n=new Date,t=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate());let x=Date.UTC(n.getFullYear(),b.m,b.d);if(x<t)x=Date.UTC(n.getFullYear()+1,b.m,b.d);return Math.round((x-t)/864e5)}
const inDays=d=>d===0?'dnes':d===1?'zítra':`za ${d} ${d<5?'dny':'dní'}`;
const tierKey=o=>o>=90?'crown':o>=85?'elite':o>=75?'gold':o>=65?'silver':'bronze';
function calcOVR(s){
  let v=STATS.reduce((a,x)=>a+s[x.k]*x.w,0);
  const min=Math.min(...STATS.map(x=>s[x.k]));
  if(min>=88)v+=2;else if(min>=82)v+=1;
  return clamp(Math.round(v),0,99);
}
const plural=n=>n===1?'karta':n>=2&&n<=4?'karty':'karet';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const statObj=a=>Object.fromEntries(STATS.map((x,i)=>[x.k,a[i]]));

