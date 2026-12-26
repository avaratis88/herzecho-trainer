// network first, cache as fallback: app and texts work offline, videos are not cached
const N='herzecho-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','inhalt/befunde.txt','inhalt/schnitte.txt','inhalt/loops.txt','manifest.webmanifest','icons/icon.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/v/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await caches.match('./'))||Response.error()));
});
