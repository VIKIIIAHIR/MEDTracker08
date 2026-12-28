const C='medtracker-v1';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// Network first so updates appear; saved copy when offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const k=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return res})
.catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
