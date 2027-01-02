const release="0.25.3";
const version="39165104496c8fe6272c";
const files=["./assets/index-cjlAkmZM.js","./assets/main-Cl0nfuYa.js","./assets/main-DG4I5v1j.css","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./lang/ar.json","./lang/da.json","./lang/de.json","./lang/en.json","./lang/es.json","./lang/fi.json","./lang/fr.json","./lang/it.json","./lang/nl.json","./lang/pt-PT.json","./lang/sv.json","./manifest.webmanifest","./prompts/RecipExpert-5.1.10.txt","./prompts/RecipExpert-5.1.11-Compact.txt","./prompts/RecipExpert-5.1.11-DK.txt"];
const prefix="recipexpert:"+self.registration.scope+":"
const name=prefix+version
const urls=files.map(file=>new URL(file,self.registration.scope).href)
const index=new URL("index.html",self.registration.scope).href
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(name).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:"reload"})))))
})
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==name)await caches.delete(key)
    await self.clients.claim()
  })())
})
self.addEventListener("fetch",event=>{
  const request=event.request
  if(request.method!=="GET")return
  const url=new URL(request.url)
  url.search="";url.hash=""
  const key=url.href===self.registration.scope?index:url.href
  if(!urls.includes(key))return
  event.respondWith((async()=>{
    const cache=await caches.open(name)
    return await cache.match(key)||fetch(request)
  })())
})

self.addEventListener("message",event=>{
  if(event.data==="VERSION")event.ports[0]?.postMessage(release)
  if(event.data==="ACTIVATE")event.waitUntil(self.skipWaiting())
})
