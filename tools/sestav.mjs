// Složí src/ do jediného index.html. Spuštění: node tools/sestav.mjs
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),'..'),rd=f=>fs.readFileSync(path.join(R,'src',f),'utf8').replace(/\r\n/g,'\n');
const js=fs.readdirSync(path.join(R,'src/js')).filter(f=>f.endsWith('.js')).sort().map(f=>rd('js/'+f)).join('');
try{new Function(js)}catch(e){console.error('CHYBA v JavaScriptu, index.html zůstal beze změny:',e.message);process.exit(1)}
const put=(s,k,v)=>{if(s.split(k).length!==2)throw Error('V šabloně chybí '+k);return s.replace(k,()=>v)};
const css=put(rd('style.css'),'/*@fonts-misto*/\n',rd('fonts.css'));
let s=rd('sablona.html');s=put(s,'/*@fonts*//*@css*/',css);s=put(s,'/*@js*/',js);s=put(s,'/*@bank*/',rd('bank.json'));
fs.writeFileSync(path.join(R,'index.html'),s);console.log('index.html hotový,',Math.round(s.length/1024),'kB, skriptů',js.split('\n').length,'řádků');
