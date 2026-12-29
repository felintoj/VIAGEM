const C='viagem-8',F=['./','index.html','app.js','dados.txt','novo.txt','dia.txt','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('viagem-')&&x!==C&&x!=='viagem-mat').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Com sinal fraco, espera 2,5 s pela rede e abre a cópia guardada.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)||u.pathname.endsWith('.bin'))return; // .bin: o app guarda em 'viagem-mat'
  const r=e.request.mode==='navigate'?new Request('./'):e.request;
  e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(r,{ignoreSearch:true});
    const n=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)e.waitUntil(c.put(r,x.clone()));return x});
    if(!h)return n;n.catch(()=>{});
    return Promise.race([n.then(x=>x.ok?x:h).catch(()=>h),new Promise(o=>setTimeout(()=>o(h),2500))])})())});
