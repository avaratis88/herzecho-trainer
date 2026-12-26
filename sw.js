// network first, cache as fallback: the app works offline, its content is in IndexedDB and is never touched here
const N='herzecho-3';
// GitHub Pages lets browsers reuse a file for 10 minutes, so always ask the server for the current one
const now=r=>new Request(r.url||r,{cache:'no-cache',credentials:'same-origin'});
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','manifest.webmanifest','icons/icon.svg'].map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(x=>x.startsWith('herzecho-')&&x!==N);
 await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
 // pages opened with an older worker may still show the old app: reload them once
 if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||e.request.cache==='no-store')return; // no-store: the page looks for a new version
 e.respondWith(fetch(now(e.request)).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await caches.match('./'))||Response.error()));
});
