// Guarda Velitas en el teléfono para que abra sin internet. La versión cambia sola con cada cambio.
const V='velitas-4b07528a',A=["./", "index.html", "leccion-1.html", "leccion-2.html", "leccion-3.html", "leccion-4.html", "leccion-5.html", "leccion-6.html", "leccion.css", "leccion.js", "sonidos.js", "movimiento.js", "dibujos.js", "refuerzo.js", "graficas.json", "privacidad.html", "manifest.webmanifest", "icono-192.png", "icono-512.png"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('velitas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// primero internet, para ver siempre lo último; si no hay, lo guardado
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
