// Macht das Whiteboard offline nutzbar. Zuerst wird immer die neueste Version aus dem Netz geholt,
// die gespeicherte Kopie kommt nur zum Zug, wenn das Netz fehlt oder länger als 4 Sekunden braucht.
const C='whiteboard-1',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-maske-512.png','icon-apple-180.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('whiteboard-')&&k!=C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url),base=new URL('./',location);
 if(q.method!='GET'||u.origin!=base.origin)return;
 // Seite immer unter derselben Kennung ablegen, damit nichts aus der Adresse gespeichert wird
 const page=q.mode=='navigate'&&(u.pathname==base.pathname||u.pathname==base.pathname+'index.html'),key=page?'./':FILES.slice(1).find(f=>u.pathname==base.pathname+f);if(!key)return;
 const net=fetch(new URL(key,base),{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(key,r.clone())}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await caches.match(key,{cacheName:C});if(!old)return net;
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))]).then(r=>r.clone())})())});
