// keeps the app itself on the phone, so it opens with no internet
const V='arthos-a45d43ee60-2',F='arthos-fonts',SHELL=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('arthos-')&&n!==V&&n!==F).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(F).then(async c=>{const m=await c.match(r.url);if(m)return m;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r.url,n.clone());return n}));
 if(u.origin!==location.origin)return;
 if(r.mode==='navigate')return e.respondWith(caches.open(V).then(async c=>{const m=await c.match('./');if(m)return m;const n=await fetch(r);if(n.ok&&!n.redirected){c.put('./',n.clone());e.waitUntil(Promise.all(SHELL.slice(1).map(u=>c.add(u).catch(()=>{}))))}return n}));
 e.respondWith(caches.open(V).then(async c=>await c.match(r,{ignoreSearch:true})||fetch(r)))});
