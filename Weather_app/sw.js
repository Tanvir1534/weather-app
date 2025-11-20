const CACHE_NAME='weather-pwa-v1';
const DATA_CACHE='weather-data-v1';
const FILES_TO_CACHE=[
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json',
  '/cities.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

self.addEventListener('install',evt=>{
  evt.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(FILES_TO_CACHE)));
  self.skipWaiting();
});

self.addEventListener('activate',evt=>{
  evt.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>{if(k!==CACHE_NAME&&k!==DATA_CACHE)return caches.delete(k);}))));
  self.clients.claim();
});

self.addEventListener('fetch',evt=>{
  const url=new URL(evt.request.url);
  if(url.hostname.includes('open-meteo.com')){
    evt.respondWith(caches.open(DATA_CACHE).then(async cache=>{
      try{
        const resp=await fetch(evt.request);
        if(resp&&resp.status===200) cache.put(evt.request,resp.clone());
        return resp;
      }catch(err){
        const cached=await cache.match(evt.request);
        if(cached) return cached;
        return new Response(JSON.stringify({error:'network error'}),{headers:{'Content-Type':'application/json'}});
      }
    }));
    return;
  }
  evt.respondWith(caches.match(evt.request).then(resp=>resp||fetch(evt.request).then(networkResp=>caches.open(CACHE_NAME).then(cache=>{cache.put(evt.request,networkResp.clone()).catch(()=>{}); return networkResp;})).catch(()=>{if(evt.request.mode==='navigate')return caches.match('/index.html');})));
});
