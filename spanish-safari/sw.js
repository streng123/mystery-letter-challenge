const key='spanish-safari-v1'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./index.html','./lion.svg','./app.js','./icon.png','./manifest.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!=='GET')return
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{
 if(r.ok){const c=await caches.open(key);await c.put(e.request,r.clone())}
 return r
 }).catch(async()=>{const c=await caches.open(key);return await c.match(e.request)||await c.match('./')}))
}
