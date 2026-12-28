// Red primero: las actualizaciones llegan solas; sin conexión usa la copia.
const C='evolve-6', F=['./','index.html','estilos.css','datos.js','almacen.js','vistas.js','entreno.js','rutinas.js','app.js','ajustes.js','musculos.js','progreso.js','cuerpo.js','lente.js','icono-v3.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request)))});
