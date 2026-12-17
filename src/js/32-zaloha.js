/* ───────── Záloha: soubor i text ───────── */
const backupObj=ph=>({app:'viktoruv-zapisnik',version:2,exportedAt:new Date().toISOString(),crownId:S.crownId,vip:S.vip,settings:S.settings,game:S.game,profiles:S.profiles.map(p=>ph||!p.photo&&!p.gal.length?p:{...p,photo:null,noPhoto:!!p.photo,gal:[],noGal:true})});
async function exportJSON(){
  const R=await saveBlob(new Blob([JSON.stringify(backupObj(true))],{type:'application/json'}),`viktoruv-zapisnik-zaloha-${new Date().toISOString().slice(0,10)}.json`);
  if(R==='no'){toast('Tahle aplikace neumí ukládat soubory. Použij zálohu přes schránku.');if(tab!=='stats')go('stats');$('#bkt')?.scrollIntoView({block:'start'});return}
  if(R==='file')backupDone('Záloha uložena. Nech si ji i mimo tenhle telefon.');
}
function backupDone(m){S.backupAt=Date.now();persist();if(tab==='home')renderHome();if(tab==='stats'){const y=$('#v-stats').scrollTop;renderStats();$('#v-stats').scrollTop=y}Snd.p('save');toast(m)}
const toB64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},fromB64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const PART=240000; /* Android pustí do schránky jen asi 1 MB najednou */
const backupText=ph=>packText(backupObj(ph));
async function packText(o){
  let u=new TextEncoder().encode(JSON.stringify(o)),f='p';if(window.CompressionStream){u=await pipe(u,new CompressionStream('gzip'));f='z'}
  const b=toB64(u),id=f+uid().slice(-6),n=Math.ceil(b.length/PART);return Array.from({length:n},(_,i)=>`VZ2:${id}:${i+1}/${n}:${b.slice(i*PART,(i+1)*PART)};`);
}
async function parseBackup(t){
  t=t.trim();if(t[0]==='{')return JSON.parse(t);
  const G={};for(const m of t.replace(/\s+/g,'').matchAll(/VZ2:(\w+):(\d+)\/(\d+):([A-Za-z0-9+/=]+);/g)){const g=G[m[1]]=G[m[1]]||{n:+m[3],d:{}};g.d[m[2]]=m[4]}
  const L=Object.entries(G);if(!L.length)throw Error('Tohle není karta ani záloha zápisníku. Zkontroluj, jestli se text vložil celý.');
  const[id,g]=L[L.length-1],mis=Array.from({length:g.n},(_,i)=>i+1).filter(i=>!g.d[i]);if(mis.length)throw Error(`Chybí část ${mis.join(', ')} z ${g.n}. Vlož ji pod ostatní.`);
  let u=fromB64(Array.from({length:g.n},(_,i)=>g.d[i+1]).join(''));if(id[0]==='z')u=await pipe(u,new DecompressionStream('gzip'));return JSON.parse(new TextDecoder().decode(u));
}
async function copyText(t){
  try{if(window.ViktorNative?.copy(t))return true}catch(e){}
  try{if(CAP()?.Clipboard){await CAP().Clipboard.write({string:t});return true}}catch(e){}
  try{await navigator.clipboard.writeText(t);return true}catch(e){}
  const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0;top:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok;
}
