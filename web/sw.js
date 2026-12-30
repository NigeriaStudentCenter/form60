// Network first, so people always get the newest version. Saved copies are used only when offline.
const CACHE='form60-v5';
const SHELL=['./','style.css','config.js','data.js','omo-library.js','pathways.js','studio.js','phase-three.js','set-records.js','pilot.js','planner.js','milestones.js','install.js','app.js','pose-analysis.js','icon.svg','icon-192.png','manifest.webmanifest'];
const usable=r=>r&&r.ok&&!r.redirected&&r.type==='basic';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(r=>usable(r)?c.put(u,r):null).catch(()=>null)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('form60-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api/'))return;e.respondWith(fetch(e.request).then(r=>{if(usable(r)&&!u.search){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}return r;}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('./'):null)||Response.error()));});
