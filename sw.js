// Hisab AI V14.0 service worker
// Opens instantly from the saved copy, then refreshes the copy in the background.
// Raise the number in C whenever you upload new files.
const C="hisab140-cache",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(f=>c.add(f)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;
 if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
  const net=fetch(r).then(n=>{if(n&&n.ok){const c=n.clone();caches.open(C).then(x=>x.put(r,c))}return n}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return net.then(n=>n||(r.mode==="navigate"?(caches.match("index.html")||caches.match("./")):Response.error()))}))});
