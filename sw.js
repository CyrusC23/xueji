const scope = new URL(self.registration.scope);
const prefix = 'xueji-pwa:' + scope.pathname + ':';
const key = prefix + 'flat-install-v5';
const ASSETS = ["index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-32.png", "icon-512.png", "icon-maskable-512.png", "logo.svg"].map(path => new URL(path, scope).href);
const INDEX = new URL('index.html', scope).href;
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache = await caches.open(key);
  await cache.addAll(ASSETS.map(url => new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for (const name of await caches.keys()) if (name.startsWith(prefix) && name !== key) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)) return;
  if(req.mode==='navigate') {
    event.respondWith((async()=>{
      try { const response=await fetch(req); if(response.ok) return response; } catch(error) {}
      return (await caches.open(key)).match(INDEX).then(response=>response||Response.error());
    })());
  } else if(ASSETS.includes(url.href)) {
    event.respondWith((async()=> (await (await caches.open(key)).match(req)) || fetch(req))());
  }
});
