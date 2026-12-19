const key='spanish-safari-v10'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./mic-input.js','./dora.bin','./voice-v1.bin','./','./index.html','./lion.svg','./app.js','./icon.png','./manifest.webmanifest'].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.delete('spanish-safari-v9').then(()=>self.clients.claim()))
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!=='GET')return
 if(e.request.url.endsWith('.bin')){e.respondWith(caches.open(key).then(async c=>await c.match(e.request)||fetch(e.request)));return}
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(async r=>{
 if(r.ok&& !e.request.url.endsWith('.bin')){const c=await caches.open(key);await c.put(e.request,r.clone())}
 return r
 }).catch(async()=>{const c=await caches.open(key);return await c.match(e.request)||await c.match('./')}))
}
