// 인터넷이 없어도 열린다. 새 버전이 있으면 다음에 열 때 바뀐다.
const V='prophecy-focus-20270101',FONTS='prophecy-fonts',FILES=["./","focus-v1.js","app.ebaa0bc18d.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('prophecy-')&&k!==V&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// 닫혀 있을 때의 알림. 누르면 앱이 열린다.
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.title||'예언',{body:d.body||'',tag:d.id||'prophecy',icon:'icon-192.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>cs[0]?cs[0].focus():self.clients.openWindow('./')))});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open(FONTS).then(async c=>await c.match(q)||fetch(q).then(r=>{if(r.ok||r.type==='opaque')c.put(q,r.clone());return r})));
if(u.origin!==location.origin)return;
e.respondWith(caches.open(V).then(async c=>await c.match(q.mode==='navigate'?'./':q)||fetch(q)))});
