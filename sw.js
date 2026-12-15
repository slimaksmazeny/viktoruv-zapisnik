/* Offline kopie aplikace. Když je internet, stáhne se novější verze, jinak se použije uložená. Data uživatele tu nejsou. */
const C='vz-app-v1',F=['./','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vz-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r,save=x=>{if(x.ok){const y=x.clone();return caches.open(C).then(c=>c.put(key,y)).then(()=>x)}return x};
  const net=fetch(r,{cache:'no-cache'}).then(save);
  e.respondWith((async()=>{const old=await caches.match(key);if(!old)return net;return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(q=>setTimeout(()=>q(old),3500))])})());
  e.waitUntil(net.catch(()=>{}));
});
