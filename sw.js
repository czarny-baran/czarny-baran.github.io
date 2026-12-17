// Czarny baran – praca offline.
// Gra (index.html) – najpierw sieć (sprawdza aktualizację przy każdym uruchomieniu), bez sieci – kopia z telefonu.
// Biblioteki i czcionki z CDN – z kopii, pobrane raz.
const V='baran-v2',CORE=['./','./manifest.webmanifest','./assets/grafika/ikona-192.png','./assets/grafika/ikona-512.png',
 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.allSettled(CORE.map(u=>c.add(new Request(u,{cache:'reload'})))))).then(()=>self.skipWaiting())});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function timeout(ms,p){return new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(r=>{clearTimeout(t);res(r)},e=>{clearTimeout(t);rej(e)})})}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.hostname.endsWith('supabase.co'))return;
 const page=r.mode==='navigate'||(u.origin===location.origin&&(u.pathname.endsWith('/')||u.pathname.endsWith('.html')));
 if(page){e.respondWith((async()=>{const c=await caches.open(V);try{const n=await timeout(6000,fetch(r,{cache:'no-cache'}));if(n&&n.ok)c.put('./',n.clone());return n}catch(_){return (await c.match('./'))||(await c.match(r))||Response.error()}})());return}
 e.respondWith((async()=>{const c=await caches.open(V),hit=await c.match(r);if(hit)return hit;try{const n=await fetch(r);if(n&&(n.ok||n.type==='opaque'))c.put(r,n.clone());return n}catch(_){return Response.error()}})())});
