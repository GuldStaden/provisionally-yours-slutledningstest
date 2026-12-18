const CACHE='py-slutledning-1.1.2';
const FILES=['./','./index.html','./style.css','./content.js','./engine.js','./app.js','./manifest.webmanifest','./assets/VT323-Regular.ttf','./assets/VT323-OFL.txt','./assets/portraits.webp','./assets/paper.svg','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const upgrading=(await caches.keys()).some(name=>name.startsWith('py-slutledning-')&&name!==CACHE);
 await self.clients.claim();
 // Ett gammalt öppet prov får inte fortsätta med gamla texter under ny versionsetikett.
 // Den gamla sparningen och dess cache bevaras; 1.1 använder en separat sparnyckel.
 // Vänta inte på navigate här: den nya sidans fetch väntar i sin tur på aktivering.
 if(upgrading)for(const client of await self.clients.matchAll({type:'window'}))if(client.url.startsWith(self.registration.scope))client.navigate(client.url).catch(()=>{});
})()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(event.request,{ignoreSearch:true}))||(event.request.mode==='navigate'?await cache.match('./index.html'):null)||fetch(event.request)));});
self.addEventListener('message',event=>{if(event.data==='check-cache')event.waitUntil(caches.open(CACHE).then(async cache=>{const matches=await Promise.all(FILES.map(f=>cache.match(f)));event.ports[0]?.postMessage(matches.every(Boolean)?'ready':'incomplete');}));});
