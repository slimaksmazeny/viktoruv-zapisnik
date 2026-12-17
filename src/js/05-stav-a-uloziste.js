/* ───────── Stav a úložiště ───────── */
const KEY='viktoruv-zapisnik.v1',DKEY='viktoruv-zapisnik.koncept';
/* Chování ve hrách: vzhled (fotka, nebo SVG model), poznámka k modelu, hlášky a pět povahových posuvníků 1 až 5 */
const TRT=[['poz','Potřeba pozornosti','Samostatná','Pořád mi piš'],['rom','Romantika','Praktická','Svíčky a básně'],['ene','Energie','Gaučová','Nezastavitelná'],['nal','Náladovost','V klidu','Horská dráha'],['sou','Soutěživost','Hraje pro radost','Nesnáší prohru']];
const gmClean=g=>({look:g?.look==='svg'?'svg':'photo',note:typeof g?.note==='string'?g.note.slice(0,40):'',hl:typeof g?.hl==='string'?g.hl.slice(0,400):'',t:Object.fromEntries(TRT.map(t=>[t[0],clamp(Math.round(Number(g?.t?.[t[0]]??3))||3,1,5)]))});
const trt=(p,k,step)=>1+((p?.gm?.t?.[k]||3)-3)*step,isPh=p=>!!p.photo&&p.gm?.look!=='svg';
/* Portrét ve hrách: fotka, nebo model podle volby na kartě */
const gSrc=p=>isPh(p)?p.photo:portraitSrc({avatar:p.avatar});
function blank(){return{id:null,name:'',birth:'',age:'',role:'SOU',zodiac:'',looks:[],city:'',origin:'',status:STATUS[0],vibes:[],stats:statObj([50,50,50,50,50,50,50,50]),isub:subAll(50),pos:[],top:'',log:[],est:[],green:[],red:[],love:'',drink:'',date:'',icks:'',notes:'',photo:null,gal:[],gm:gmClean(),avatar:{skin:1,hair:0,hc:3,eye:0,lip:0,fit:0,acc:0},ptab:'svg'}}
const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const arr=v=>Array.isArray(v)?[...new Set(v.filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim().slice(0,60)))].slice(0,40):[];
/* Pročistí data z úložiště i z importu. Bez jména nebo s věkem pod 18 vrací null. */
function clean(r){
  if(!r||typeof r!=='object')return null;
  const b=blank(),bb=bd(r.birth),age=bb?ageOf(bb):Math.round(Number(r.age)),name=str(r.name,24).trim();
  if(!name||!(age>=MIN_AGE&&age<=99))return null;
  const p={...b,id:/^[\w-]{1,40}$/.test(r.id)?r.id:uid(),name,birth:bb?r.birth:'',age,role:ROLES[r.role]?r.role:'SOU',zodiac:ZODIAC.includes(r.zodiac)?r.zodiac:'',looks:arr(r.looks),city:str(r.city,60),origin:str(r.origin,60),status:STATUS.includes(r.status)?r.status:STATUS[0],vibes:arr(r.vibes),green:arr(r.green),red:arr(r.red),love:LOVE.includes(r.love)?r.love:'',drink:str(r.drink,120),date:str(r.date,300),icks:str(r.icks,300),notes:str(r.notes,8000),demo:!!r.demo,createdAt:Number(r.createdAt)||Date.now(),updatedAt:Number(r.updatedAt)||Number(r.createdAt)||Date.now(),serial:clamp(Math.round(Number(r.serial))||0,0,9999)};
  const N=v=>clamp(Math.round(Number(v))||0,0,99);STATS.forEach(s=>p.stats[s.k]=N(r.stats?.[s.k]));
  /* Starší karty některé kategorie neměly: doplní se odhad z ostatních hodnot, aby OVR neskočilo */
  const mis=STATS.filter(x=>r.stats?.[x.k]==null).map(x=>x.k),kn=STATS.filter(x=>!mis.includes(x.k)),av=kn.length?Math.round(kn.reduce((a,x)=>a+p.stats[x.k]*x.w,0)/kn.reduce((a,x)=>a+x.w,0)):50,ds=DEMO_ST[r.id]||{};
  mis.forEach(k=>p.stats[k]=ds[k]??av);p.est=[...new Set([...mis.filter(k=>ds[k]==null),...(Array.isArray(r.est)?r.est:r.verEst?['VER']:[])])].filter(k=>STATS.some(x=>x.k===k));
  p.isub={};ISUB.forEach(x=>p.isub[x.k]=N(r.isub?.[x.k]??p.stats.INT));if(r.isub)p.stats.INT=subAvg(p.isub);
  p.pos=arr(r.pos);p.top=p.pos.includes(r.top)?r.top:p.pos[0]||'';
  p.log=(Array.isArray(r.log)?r.log:[]).map(e=>e&&/^\d{4}-\d\d-\d\d$/.test(e.d)?{id:/^[\w-]{1,40}$/.test(e.id)?e.id:uid(),d:e.d,c:Number(e.c)||0,t:str(e.t,60),s:clamp(Math.round(Number(e.s))||0,0,10),n:str(e.n,1000),g:arr(e.g).slice(0,8),r:rvClean(e.r)}:null).filter(Boolean).slice(0,999).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.c-b.c);
  Object.keys(AV).forEach(k=>p.avatar[k]=clamp(Math.round(Number(r.avatar?.[k]))||0,0,avLen(k)-1));
  p.photo=typeof r.photo==='string'&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(r.photo)?r.photo:null;
  p.gal=(Array.isArray(r.gal)?r.gal:[]).filter(galOk).slice(0,GMAX);if(!p.gal.length&&Number(r.galN)>0)p.galN=clamp(Math.round(r.galN),1,GMAX);
  p.ptab=p.photo?'up':'svg';p.gm=gmClean(r.gm);
  return p;
}
function demos(){
  const d=Date.now(),day=864e5;
  return [
   {name:'Eliška',age:26,role:'WIF',zodiac:ZODIAC[3],looks:['Přirozená kráska'],city:'Praha, Vinohrady',origin:ORIGINS[3],status:STATUS[2],vibes:['Domácí typ / Kuchařka','Milovnice zvířat','Cestovatelka'],stats:statObj([93,90,92,94,89,93,95,91]),green:['Píše první','Umí vařit','Podporuje moje cíle','Věrná a spolehlivá'],red:[],love:LOVE[2],drink:'Prosecco a domácí svíčková',date:'Ranní trh na Jiřáku, pak se spolu ztratit v Grébovce',icks:'Nesnáší, když někdo odkládá budík víc než dvakrát',notes:'Potkali jsme se na kolaudaci u Kuby. Hledala vývrtku, já taky, a nakonec jsme to pivo stejně otevřeli zapalovačem.\n\nPrvní rande mělo trvat hodinu, skončilo na noční tramvaji 22 s kebabem. Pamatuje si jména všech mých kamarádů i jejich psů.',pos:['Lžičky po ránu','Klasika z očí do očí'],log:[{id:'d1',d:'2026-10-03',t:'Po kolaudaci u Kuby',s:8,n:'Začalo to kebabem, skončilo snídaní.'},{id:'d2',d:'2026-11-14',t:'Chata bez signálu',s:10,n:'Krb, deka a žádné stories.'}],avatar:{skin:1,hair:1,hc:2,eye:2,lip:0,fit:1,acc:1},createdAt:d-day*40},
   {name:'Natálie',age:24,role:'EXC',zodiac:ZODIAC[4],looks:['Atletická / Fit'],city:'Brno, Veveří',origin:ORIGINS[4],status:STATUS[0],vibes:['Gym Girl','Kariéristka','Adrenalin & Sport'],stats:statObj([88,87,85,84,79,86,88,84]),green:['Skvělý smysl pro humor','Nabízí se zaplatit','Skvělá komunikace'],red:['Ghosting / Pozdní odpovědi'],love:LOVE[0],drink:'Steak a proteinový puding',date:'Lezecká stěna a potom burger, o kterém nikdo nesmí vědět',icks:'Muži, co po sobě neuklízejí činky',notes:'Opravila mi techniku mrtvého tahu dřív, než se představila. Na dřepu dává víc než půlka mojí party.\n\nV týdnu odepisuje až po desáté večer, ale když řekne, že přijde, tak přijde.',avatar:{skin:2,hair:2,hc:1,eye:1,lip:3,fit:0,acc:0},createdAt:d-day*21},
   {name:'Sofie',age:25,role:'FWB',zodiac:ZODIAC[10],looks:['Vysoká modelka'],city:'Praha, Letná',origin:ORIGINS[0],status:STATUS[3],vibes:['Umělecká duše','Astro & Spirit'],stats:statObj([84,86,74,49,41,60,62,71]),green:['Žádné zbytečné drama'],red:['Nespolehlivá'],love:LOVE[1],drink:'Espresso Martini',date:'Výstava v DOXu, ona vysvětluje, já kývám',icks:'Merkur v retrográdu. Tedy skoro pořád',notes:'V biu měla „hledám někoho na výstavy“. Byli jsme na třech a ani u jedné jsme nedošli do druhého patra.\n\nObčas zmizí na týden do lesa bez signálu a vrátí se s keramikou.',avatar:{skin:0,hair:6,hc:4,eye:3,lip:1,fit:2,acc:2},createdAt:d-day*9},
   {name:'Vanessa',age:27,role:'RED',zodiac:ZODIAC[7],looks:['Glam / Upravená'],city:'Praha, Pařížská',origin:ORIGINS[2],status:STATUS[4],vibes:['Party & Rave','Luxury / High Maintenance'],stats:statObj([97,94,36,29,18,32,21,33]),green:['Vysoké libido'],red:['Pořád řeší ex','Testy a manipulace','Závislá na pozornosti z IG','Zbytečné scény a drama'],love:LOVE[3],drink:'Cokoliv s prskavkou',date:'Rooftop bar s dobrým světlem na fotky',icks:'Slovo „rozpočet“',notes:'První rande: 14 stories, z toho na dvou můj loket.\n\nJejí ex se jmenuje taky Viktor, takže nikdy nevím, o kom mluví. Archivováno z důvodu duševního zdraví.',avatar:{skin:2,hair:0,hc:0,eye:1,lip:2,fit:3,acc:3},createdAt:d-day*3}
  ].map((p,i)=>clean({...p,id:'demo-'+(i+1),demo:true,serial:i+1}));
}
let S={profiles:[],crownId:null,vip:false,seq:0,game:null,ack:0,seen:'',pin:null,savedAt:0,backupAt:0,settings:{theme:'dark',sound:true,vol:80,vib:true,layout:'grid',sort:'ovr',hideInt:true}};
const cleanSet=s=>({theme:s.theme==='light'?'light':'dark',sound:s.sound!==false,vol:s.vol==null?80:clamp(Math.round(Number(s.vol))||0,0,100),vib:s.vib!==false,layout:s.layout==='list'?'list':'grid',sort:['ovr','new','abc'].includes(s.sort)?s.sort:'ovr',hideInt:s.hideInt!==false});
function hydrate(raw){
  if(raw){S.profiles=raw.profiles.map(clean).filter(Boolean);S.crownId=raw.crownId||null;S.vip=!!raw.vip;S.seq=Number(raw.seq)||S.profiles.length;S.settings=cleanSet(raw.settings||{});S.savedAt=Number(raw.savedAt)||0;S.pin=raw.pin?.h&&raw.pin?.s&&raw.pin?.r?{h:String(raw.pin.h),s:String(raw.pin.s),r:String(raw.pin.r)}:null}
  else{S.profiles=demos();S.seq=4}
  S.game=cleanGame(raw?.game);S.ack=Number(raw?.ack)||0;S.seen=str(raw?.seen,9);S.backupAt=Number(raw?.backupAt)||0;
}
/* Galerie je velká: když jede IndexedDB, v localStorage (limit 5 MB) zůstane jen počet fotek */
const liteS=()=>IDB.ok&&S.profiles.some(p=>p.gal.length)?{...S,profiles:S.profiles.map(p=>p.gal.length?{...p,gal:[],galN:p.gal.length}:p)}:S;
const galBack=(ls,db)=>{if(!ls||!db?.profiles)return;const m=new Map(db.profiles.map(p=>[p?.id,p]));for(const p of ls.profiles)if(p?.galN>0&&!p.gal?.length&&m.get(p.id)?.gal?.length)p.gal=m.get(p.id).gal};
function persist(){S.savedAt=Date.now();let ok=false;try{localStorage.setItem(KEY,JSON.stringify(liteS()));ok=true}catch(e){}IDB.soon();checkTr();if(!ok&&!IDB.ok)toast('Nejde ukládat, úložiště je plné nebo blokované. Udělej si zálohu ve Statistikách.');return ok||IDB.ok}
let draft=blank(),editing=null,dTimer;
const cur=()=>editing||draft;
function saveDraft(){if(editing)return;clearTimeout(dTimer);dTimer=setTimeout(()=>{try{localStorage.setItem(DKEY,JSON.stringify(draft))}catch(e){try{localStorage.setItem(DKEY,JSON.stringify({...draft,gal:[]}))}catch(_){}}},400)}
function clearDraft(){clearTimeout(dTimer);draft=blank();try{localStorage.removeItem(DKEY)}catch(e){}}
function loadDraft(){
  try{const r=JSON.parse(localStorage.getItem(DKEY));if(!r)return;
    const c=clean({...r,birth:'',name:r.name||'x',age:r.age>=MIN_AGE&&r.age<=99?r.age:30});
    if(c)draft={...c,id:null,demo:false,name:str(r.name,24),birth:bd(r.birth)?r.birth:'',age:bd(r.birth)?ageOf(bd(r.birth)):r.age===''?'':Number(r.age)||''};
  }catch(e){}
}

