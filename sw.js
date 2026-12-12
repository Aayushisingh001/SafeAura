const CACHE = 'safeaura-v1-0-2';
const ASSETS = ['./','./index.html','./style.css','./app.mjs','./engine.mjs','./engine.mjs?v=102','./icon.svg','./manifest.webmanifest','./privacy.html'];
self.addEventListener('install', e => e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate', e => e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('safeaura-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch', e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{try{return await fetch(e.request,{cache:'no-cache'});}catch{return (await caches.open(CACHE)).match(e.request).then(r=>r||Response.error());}})());});
