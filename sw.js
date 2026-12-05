const CACHE = 'cardgame-shell-0150';
const ROOT = new URL('./', self.location.href).href;
const ASSETS = ['index.html','manifest.json','icon-192.png','icon-512.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install', e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate', e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cardgame-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;if(r.mode==='navigate'&&r.url.startsWith(ROOT)){e.respondWith(fetch(r).then(async response=>{if(response.ok){const c=await caches.open(CACHE);await c.put(ASSETS[0],response.clone());}return response;}).catch(()=>caches.match(ASSETS[0])));return;}if(ASSETS.includes(r.url))e.respondWith(fetch(r).catch(()=>caches.match(r)));});
