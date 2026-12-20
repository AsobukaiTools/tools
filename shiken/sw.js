/* けん玉級位試験シート オフライン用 Service Worker。内容を更新したら VERSION を上げてください。
   キャッシュ名は kyui- 接頭辞で統一し、掃除は自分の接頭辞のものだけに限定する
   （Cache Storage は同一オリジン全体で共有されるため、他アプリのキャッシュを消さない）。 */
const VERSION='kyui-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(
  caches.open(VERSION)
    .then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{}))))
    .then(()=>self.skipWaiting())
)});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys()
    .then(ks=>Promise.all(ks.filter(k=>k.startsWith('kyui-')&&k!==VERSION).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim())
)});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}
      return r;
    }).catch(async()=>{
      const c=await caches.open(VERSION);
      return (await c.match(e.request))||(e.request.mode==='navigate'?c.match('./index.html'):undefined);
    })
  );
});
