const V='chatarra-v8';
const FILES=['./','index.html','tf.min.js','manifest.webmanifest','icon-192.png','icon-512.png','model/model.json','model/w.wasm','modelo.json','wasm/tf-backend-wasm.min.js','wasm/tfjs-backend-wasm.wasm','wasm/tfjs-backend-wasm-simd.wasm'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // la página se busca primero en internet (para recibir actualizaciones) y si no hay señal, de la memoria
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
