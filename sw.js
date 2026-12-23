const V='tg-v9',CORE=['./','index.html','data-okor.js','data-allamok.js','data-monoteista.js','data-kozepkor.js','data-arpadkor.js','data-fenykor.js','data-iparosodas.js','data-reformkor.js','data-szabadsagharc.js','data-nemzetallamok.js','data-dualizmus.js','data-nagyhaboru.js','data-kethaboru.js','data-horthykor.js','data-vilaghaboru2.js','data-hideghaboru.js','data-szovjetizalas.js','data-forradalom56.js','data-kadarkor.js','data-ketpolus.js','data-rendszervaltas.js','data-globalis.js','data-magyar21.js','data-magyarsag.js','manifest.webmanifest','img/icon-192.png','img/nyito.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const img=/\/img\//.test(r.url);
 if(img){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put(r,y));return x})));return}
 e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(V).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
