const C='takror-2026.12.28-ddbdf',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('takror-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll()).then(l=>l.forEach(c=>c.postMessage({takror:C.slice(7)})))));
/* avval internet (3,5 soniya), bo'lmasa saqlangan nusxa */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const nav=r.mode==='navigate',saved=()=>caches.match(nav?'index.html':r,{ignoreSearch:true});
 const net=fetch(nav?new Request(r.url,{cache:'no-cache'}):r);
 e.respondWith(new Promise((ok,no)=>{let d=false;const t=setTimeout(()=>saved().then(x=>{if(x&&!d){d=true;ok(x)}}),3500);
  net.then(x=>{clearTimeout(t);if(!d){if(x.ok){d=true;ok(x)}else saved().then(y=>{d=true;ok(y||x)})}}).catch(()=>{clearTimeout(t);if(!d)saved().then(x=>{d=true;x?ok(x):no(new Error('offline'))})})}))});
