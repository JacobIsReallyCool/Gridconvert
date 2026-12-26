// Opens from the saved copy at once; fetches any newer version in the background for next launch.
const C="gridconvert",FILES=["./","index.html","irpg.js","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;
 if(new URL(e.request.url).searchParams.has("check"))return;
 if(new URL(e.request.url).pathname.includes("/plants-"))return; // plant regions are stored by the app itself
 const fresh=fetch(e.request,{cache:"no-cache"}).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fresh))});
