/* ───────── Trvalé úložiště: localStorage + kopie v IndexedDB (nemá limit 5 MB) ───────── */
const IDB={db:null,ok:false,t:0,
  open(){return new Promise((r,j)=>{try{const q=indexedDB.open('viktoruv-zapisnik',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)}catch(e){j(e)}})},
  async get(){this.db=await this.open();return new Promise((r,j)=>{const q=this.db.transaction('kv').objectStore('kv').get('stav');q.onsuccess=()=>{this.ok=true;r(q.result?JSON.parse(q.result):null)};q.onerror=()=>j(q.error)})},
  put(){clearTimeout(this.t);this.t=0;if(!this.ok)return;try{const x=this.db.transaction('kv','readwrite');x.objectStore('kv').put(JSON.stringify(S),'stav');x.onabort=()=>toast('Telefon nemá místo na uložení. Udělej si hned zálohu.')}catch(e){}},
  soon(){if(this.ok&&!this.t)this.t=setTimeout(()=>this.put(),250)}};
function readLS(){try{const r=JSON.parse(localStorage.getItem(KEY));return r&&Array.isArray(r.profiles)?r:null}catch(e){return null}}

