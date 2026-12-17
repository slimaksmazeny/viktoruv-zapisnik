// Rychlý test celé aplikace (asi 10 s): node tools/test.mjs
// Poprvé: npm i -D playwright && npx playwright install chromium
import{createRequire}from'node:module';import path from 'node:path';import{fileURLToPath,pathToFileURL}from'node:url';import{execSync}from'node:child_process';
const rq=createRequire(import.meta.url);let pw;try{pw=rq('playwright')}catch{pw=rq(path.join(execSync('npm root -g').toString().trim(),'playwright'))}
const F=pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)),'../index.html')).href,bad=[];
const b=await pw.chromium.launch(),c=await b.newContext({viewport:{width:412,height:780},hasTouch:true,isMobile:true}),g=await c.newPage();let kde='start';
g.on('pageerror',e=>bad.push(kde+': '+e.message));const ev=(f,a)=>g.evaluate(f,a),krok=async(n,f)=>{kde=n;try{await f()}catch(e){bad.push(n+': '+String(e.message).split('\n')[0])}};
g.setDefaultTimeout(6000);await g.goto(F);await g.click('#wok');await ev('closeSheet()');
await krok('nova karta',async()=>{await g.click('[data-tab=new]');await g.fill('#f-name','Testovka');await g.fill('#f-age','25');await g.click('[data-a=seal]');await g.click('[data-x=skip]');await g.click('[data-x=save]');await g.waitForTimeout(200);await ev('closeSheet()')});
for(const t of['home','log','new','stats','game'])await krok('zalozka '+t,async()=>{await g.click(`nav [data-tab=${t}]`);await g.waitForTimeout(80)});
const H=await ev("Object.keys(GAMES).filter(k=>k!=='hub')");
await ev("S.game.coins=2000;S.game.main=cleanMain({id:owned()[0].id,d0:Date.now(),a:70,r:60,e:90,s:65})");
for(const k of H)await krok('hra '+k,async()=>{await ev(k=>gGo(k),k);await g.waitForTimeout(220);const o=await ev("V().scrollWidth-V().clientWidth");if(o>1)bad.push('hra '+k+': přetéká do šířky o '+o)});
await krok('detail a recenze',async()=>{await ev('openSheet(ownCards()[0].id)');await g.waitForTimeout(80);await ev('closeSheet();openReview()');await g.click('[data-rn]');await g.click('[data-r5="4"]');await ev('closeSheet()')});
await krok('po nacteni',async()=>{await g.waitForTimeout(500);await g.reload();await g.waitForSelector('.badge');if(await ev('ownCards().length')!==1)bad.push('karta se neuložila')});
await b.close();console.log(bad.length?'CHYBY:\n- '+bad.join('\n- '):`V POŘÁDKU (${H.length} her, 5 záložek)`);process.exit(bad.length?1:0);
