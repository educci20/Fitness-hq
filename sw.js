const CACHE_NAME='fitness-hq-shell-v2';
const APP_URL=new URL('./',self.registration.scope).toString();
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);try{await cache.add(new Request(APP_URL,{cache:'reload'}))}catch(e){}await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('fitness-hq-shell-')&&key!==CACHE_NAME)await caches.delete(key)}await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;if(req.mode==='navigate'){event.respondWith((async()=>{try{const fresh=await fetch(req,{cache:'no-store'});const cache=await caches.open(CACHE_NAME);cache.put(APP_URL,fresh.clone());return fresh}catch(e){return (await caches.match(APP_URL))||Response.error()}})())}});
