const CACHE='py-slutledning-1.0.0';
const FILES=['./','./index.html','./style.css','./content.js','./engine.js','./app.js','./manifest.webmanifest','./assets/VT323-Regular.ttf','./assets/VT323-OFL.txt','./assets/portraits.webp','./assets/paper.svg','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||(event.request.mode==='navigate'?await cache.match('./index.html'):null)||fetch(event.request)));});
self.addEventListener('message',event=>{if(event.data==='check-cache')event.waitUntil(caches.open(CACHE).then(async cache=>{const matches=await Promise.all(FILES.map(f=>cache.match(f)));event.ports[0]?.postMessage(matches.every(Boolean)?'ready':'incomplete');}));});
