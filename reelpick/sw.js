const version='reelpick-18.0.0',assets=['home18.js','add170.js','add171.js','add172.js','add173.js','add174.js','providers17.js','viewers.js','stream15.js','series.js','expand.js','more13.js','scores.js','taste.js','index.html','install.js','app.js','catalog.js','credits.js','night.js','transfer.js','manifest.webmanifest','icon.png','small.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(assets.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('reelpick-')&&key!==version)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const file=e.request.url.slice(self.registration.scope.length).split('?')[0]||'index.html';
 if(assets.includes(file))e.respondWith(caches.open(version).then(async c=>await c.match(new URL(file,self.registration.scope).href)||fetch(e.request)))
});




