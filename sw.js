// Red primero: las actualizaciones llegan solas; sin conexión usa la copia.
const C='forja-1', F=['./','index.html','css/estilos.css','js/datos.js','js/almacen.js','js/vistas.js','js/entreno.js','js/app.js','icono.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
