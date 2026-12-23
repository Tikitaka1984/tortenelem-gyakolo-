/* V: a programfájlok változatszáma, minden kiadásnál növelendő. KEPTAR: a képek tára, ez frissítéskor megmarad. */
const V='tg-v10',KEPTAR='tg-kepek-1',CORE=['./','essze.js','kepmeret.js','data-okor.js','data-allamok.js','data-monoteista.js','data-kozepkor.js','data-arpadkor.js','data-fenykor.js','data-iparosodas.js','data-reformkor.js','data-szabadsagharc.js','data-nemzetallamok.js','data-dualizmus.js','data-nagyhaboru.js','data-kethaboru.js','data-horthykor.js','data-vilaghaboru2.js','data-hideghaboru.js','data-szovjetizalas.js','data-forradalom56.js','data-kadarkor.js','data-ketpolus.js','data-rendszervaltas.js','data-globalis.js','data-magyar21.js','data-magyarsag.js','manifest.webmanifest','img/icon-192.png','img/nyito.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==KEPTAR).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const ment=(x,tar,kulcs)=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(tar).then(c=>c.put(kulcs,y)))}return x};
 if(/\/img\//.test(r.url)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>ment(x,KEPTAR,r))));return}
 /* az oldal minden címváltozata (?lecke=…) ugyanaz a fájl, ezért egyetlen példányt tárolunk */
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>x.redirected?x:ment(x,V,'./')).catch(()=>caches.match('./')));return}
 e.respondWith(fetch(r).then(x=>ment(x,V,r)).catch(()=>caches.match(r).then(m=>m||Response.error())))});
