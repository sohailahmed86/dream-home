// Dream Home: keeps the app working offline. It only ever handles this app's own files.
const V='dream-home-3272b93f6f';
const CORE=['./','./index.html','./manifest.webmanifest','./fonts/geist.woff2','./fonts/unbounded.woff2','./vendor/pdf.min.js','./vendor/pdf.worker.min.js','./icons/icon-192.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dream-home-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put('./index.html',c))}return x}).catch(()=>caches.open(V).then(k=>k.match('./index.html'))));return}
  e.respondWith(caches.open(V).then(k=>k.match(r)).then(h=>h||fetch(r)))});
