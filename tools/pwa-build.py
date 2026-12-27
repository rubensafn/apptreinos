"""Monta sw.js com a lista de arquivos e a versão. Rodar na raiz antes de cada envio: python3 tools/pwa-build.py"""
import hashlib,json,os
fora={'sw.js','README.md'}
arq=sorted(os.path.relpath(os.path.join(d,f),'.').replace(os.sep,'/') for d,ds,fs in os.walk('.') for f in fs if not d.startswith(('./.git','./tools','./splash')) and not f.startswith('.'))
arq=[a for a in arq if a not in fora]
h=hashlib.sha256()
for a in arq:h.update(a.encode());h.update(open(a,'rb').read())
v=h.hexdigest()[:10]
open('sw.js','w').write('''/* gerado por tools/pwa-build.py */
const V='pique-%s',A=%s
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./',...A].map(u=>new Request(u,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pique-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())))
self.addEventListener('message',e=>{if(e.data==='trocar')self.skipWaiting()})
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return
  e.respondWith(caches.open(V).then(async c=>await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})||fetch(r)))})
'''%(v,json.dumps([a for a in arq if a!='index.html'],ensure_ascii=False)))
print('versao',v,len(arq),'arquivos',round(sum(os.path.getsize(a) for a in arq)/1e6,2),'MB')
