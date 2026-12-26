const CACHE = 'xueji-pwa-adaptive-axis-v4'; // cache version
const ASSETS = ["./index.html", "./manifest.webmanifest", "./assets/icon-180.png", "./assets/icon-192.png", "./assets/icon-32.png", "./assets/icon-512.png", "./assets/icon-maskable-512.png", "./assets/logo.svg"];
const scope = new URL(self.registration.scope);
const prefix = 'xueji-pwa:' + scope.pathname + ':';
const key = prefix + CACHE.trim();
self.addEventListener('install', event => event.waitUntil(caches.open(key).then(cache => cache.addAll(ASSETS))));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const name of await caches.keys()) if(name.startsWith(prefix) && name!==key) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)) return;
  if(req.mode==='navigate') {
    event.respondWith((async()=>{const cache=await caches.open(key);try{const response=await fetch(req);if(response.ok)return response;}catch{} return (await cache.match('./index.html')) || Response.error();})());
  } else if(ASSETS.some(a=>new URL(a,scope).href===url.href)) {
    event.respondWith((async()=>{const cache=await caches.open(key);return (await cache.match(req)) || fetch(req);})());
  }
});
