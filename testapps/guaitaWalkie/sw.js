/* guaitaWalkie — service worker (SPDX-License-Identifier: AGPL-3.0-only)
   Copyright (c) 2026 SBS BiM Consulting, Jordi Subirós
   Desa l'app a la memòria cau perquè s'obri sense connexió.
   No intercepta cap petició a altres dominis (servidor de connexió de PeerJS). */
const VERSION='guaitaWalkie-0.4.5';
const FILES=['./','./guaitaWalkie.html','./manifest.webmanifest','./HLP%20guaitaWalkie-ajuda.html','icones/icona-180.png','icones/icona-192.png','icones/icona-512.png','icones/icona-512-maskable.png','icones/favicon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 if(e.request.mode==='navigate'||/\.html$/.test(u.pathname)){
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('./guaitaWalkie.html'))));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r})))});
