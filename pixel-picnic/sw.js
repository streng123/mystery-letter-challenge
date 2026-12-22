const CACHE='picnic-v3-1-1',FILES=['./','./index.html','./style.css?v=3.1.1','./game.js?v=3.1.1','./manifest.webmanifest','./icon-192.png','./icon-512.png','./version.json'];
const scope=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(file=>new Request(new URL(file,scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('picnic-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 // Version check must use the actual network, never cached success when offline.
 if(u.pathname===new URL('version.json',scope).pathname){e.respondWith(fetch(e.request,{cache:'no-store'}));return}
 e.respondWith((async()=>{const c=await caches.open(CACHE);try{const response=await fetch(e.request);if(response.ok){try{await c.put(e.request,response.clone())}catch{}return response}return await c.match(e.request)||response}catch{return await c.match(e.request)||(e.request.mode==='navigate'?await c.match(new URL('index.html',scope)):Response.error())}})())
});
