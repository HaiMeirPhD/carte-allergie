const C='carte-allergie-v3';
const F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].concat(["audio/fr-carte.mp3", "audio/fr-urgence.mp3", "audio/fr-adrenaline.mp3", "audio/en-carte.mp3", "audio/en-urgence.mp3", "audio/en-adrenaline.mp3", "audio/he-carte.mp3", "audio/he-urgence.mp3", "audio/he-adrenaline.mp3", "audio/zh-carte.mp3", "audio/zh-urgence.mp3", "audio/zh-adrenaline.mp3", "audio/ja-carte.mp3", "audio/ja-urgence.mp3", "audio/ja-adrenaline.mp3", "audio/ko-carte.mp3", "audio/ko-urgence.mp3", "audio/ko-adrenaline.mp3", "audio/vi-carte.mp3", "audio/vi-urgence.mp3", "audio/vi-adrenaline.mp3", "audio/th-carte.mp3", "audio/th-urgence.mp3", "audio/th-adrenaline.mp3"]);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
async function ranged(r){
 const c=await caches.open(C),hit=await c.match(r.url,{ignoreSearch:true});
 if(!hit)return fetch(r);
 const buf=await hit.arrayBuffer(),n=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(r.headers.get('range')||'')||[];
 let a=m[1]?+m[1]:0,b=m[2]?+m[2]:n-1;if(!m[1]&&m[2]){a=Math.max(0,n-(+m[2]));b=n-1}b=Math.min(b,n-1);
 return new Response(buf.slice(a,b+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+b+'/'+n,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.headers.has('range')){e.respondWith(ranged(r));return}
 const nav=r.mode==='navigate',key=nav?'index.html':r;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(key,{ignoreSearch:true});
  const net=fetch(nav?'index.html':r,{cache:'no-cache'}).then(res=>{if(res&&res.status===200)c.put(key,res.clone()).catch(()=>{});return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||(await c.match('index.html'))||Response.error();
 }))});
