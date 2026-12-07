const V='lawh-v100';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','icon-mask-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // الصفحة: من الشبكة لتصل التحديثات، لكن إن تأخرت الشبكة (اتصال ضعيف في الفصل) أكثر من ٣ ثوانٍ تُفتح النسخة المحفوظة فورًا
 if(r.mode==='navigate'){e.respondWith(new Promise(done=>{let sent=false;const send=x=>{if(!sent&&x){sent=true;done(x)}};
  const cached=()=>caches.match('index.html').then(h=>h||caches.match('./'));
  const t=setTimeout(()=>cached().then(send),3000);
  fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put('index.html',c))}clearTimeout(t);send(res)})
   .catch(()=>{clearTimeout(t);cached().then(h=>send(h||Response.error()))})}));return}
 const lib=/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(u.host);
 if(u.origin===location.origin||lib){e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))}});
