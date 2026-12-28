const V='sempro-v1',PRE=['./','rig.html','manifest.webmanifest','ikon-192.png','a1.webp','a2.webp','a3.webp','a4.webp','a5.webp','gunung.webp','k1.webp','k2.webp','k3.webp','k4.webp','k5.webp','k6.webp','langit.webp','petaL.webp','petaP.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sempro-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// halaman: jaringan dulu supaya versi baru langsung terpakai; gambar: simpanan dulu
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;const huruf=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!huruf)return;
 e.respondWith(caches.open(V).then(async c=>{const hal=r.mode==='navigate',kunci=hal?u.origin+u.pathname:r;if(!hal){const h=await c.match(r);if(h)return h}try{const x=await fetch(r);if(x.ok)c.put(kunci,x.clone());return x}catch(g){return(await c.match(kunci))||(hal&&await c.match('./'))||Response.error()}}))});
