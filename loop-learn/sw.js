const prefix='loop-learn-shell-'
const version=prefix+'3'
const root=new URL(self.registration.scope).pathname
const files=['/','/letters.js','/app.js','/manifest.webmanifest','/rainbow-180.png','/rainbow-192.png','/rainbow-512.png'].map(path=>root+path.slice(1))
async function verified(path){
 const res=await fetch(path,{cache:'no-cache',redirect:'error'})
 const type=res.headers.get('Content-Type')||''
 if(!res.ok||!(path===root?type.includes('text/html'):path.endsWith('.js')?type.includes('javascript'):path.endsWith('.png')?type.includes('image/png'):!type.includes('text/html')))throw Error('Unavailable asset')
 if(path===root&&!(await res.clone().text()).includes('id=pad'))throw Error('Practice page unavailable')
 return res
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const responses=await Promise.all(files.map(verified))
 const cache=await caches.open(version)
 await Promise.all(files.map((path,i)=>cache.put(path,responses[i])))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin||url.search||!files.includes(url.pathname))return
 event.respondWith(fetch(req).catch(async()=>{
 const cached=await (await caches.open(version)).match(url.pathname)
 return cached||Response.error()
 }))
})
