/* Cache khusus aplikasi ini. Hanya menghapus cache berawalan "bcf-", jadi aplikasi Cifocus lain aman. */
const CACHE='bcf-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./app.css','./cerita.js','./ilmu.js','./bersambung.js','./seri.js','./lanjutan.js','./fakta.js','./fakta2.js','./kamus.js','./kamus2.js','./kamus3.js','./kata.js','./gambar.js','./gambar2.js','./gambar3.js','./inti.js','./bahasa.js','./buku.js','./halaman.js','./icon-180.png','./icon-192.png','./icon-512.png','./maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bcf-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./index.html'):null);const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
