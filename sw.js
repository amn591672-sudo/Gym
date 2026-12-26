const C='gym-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
  await c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png']);
  const t=await (await c.match('index.html')).text();
  const ext=[...t.matchAll(/<(?:script|link)[^>]+(?:src|href)="(https:[^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&'));
  await Promise.allSettled(ext.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r))));
}))});
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r})
    .catch(()=>caches.match(e.request)));
});
