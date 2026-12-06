const V='practice-63f2224454';
const FILES=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "fonts/andika-400.woff2", "fonts/andika-700.woff2", "fonts/fredoka-500.woff2", "fonts/fredoka-600.woff2", "fonts/patrick-400.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const net=fetch(r).then(async res=>{const cp=res.ok?res.clone():null;if(cp){const c=await caches.open(V);await c.put(r,cp)}return res}).catch(()=>null);
 e.waitUntil(net.then(()=>{}));
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||(r.mode==='navigate'?caches.match('./'):null)).then(hit=>hit||net.then(res=>res||new Response('Offline',{status:503}))))});
