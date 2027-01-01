const C='bodegon';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon2.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.url.includes('api.php'))return;
const keep=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
// page : réseau d'abord (pour les mises à jour) ; le reste : cache d'abord
e.respondWith(q.mode==='navigate'?fetch(q).then(keep).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))):caches.match(q).then(r=>r||fetch(q).then(keep)))});
