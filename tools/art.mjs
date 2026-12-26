import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path'
const MT={'.js':'text/javascript','.html':'text/html','.json':'application/json','.svg':'image/svg+xml'}
const srv=http.createServer((q,r)=>{const f='site'+q.url.split('?')[0];try{const b=fs.readFileSync(f);r.setHeader('content-type',MT[path.extname(f)]);r.end(b)}catch{r.statusCode=404;r.end()}}).listen(8123)
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']})
const c=await b.newContext(),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message))
await c.route('**/cdn.jsdelivr.net/**',r=>r.fulfill({path:'node_modules/three/build/three.module.min.js',contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}))
await p.goto('http://localhost:8123/test.html');await p.waitForFunction('window.ok')
const save=async(f,fn,a)=>fs.writeFileSync(f,Buffer.from((await p.evaluate(fn,a)).split(',')[1],'base64'))
for(const [id,h] of await p.evaluate(()=>moves.map(m=>[m.id,m.hero])))await save(`site/fig/${id}.webp`,([i,h])=>{const m=moves.find(m=>m.id===i),o=[m.look,m.size];shot(i,h,null,0,440,440);const P=Object.values(S.b.P).filter(p=>p&&p.isVector3),mn=[9,9,9],mx=[-9,-9,-9];P.forEach(p=>p.toArray().forEach((v,k)=>{mn[k]=Math.min(mn[k],v);mx[k]=Math.max(mx[k],v)}));m.look=mn.map((v,k)=>(v+mx[k])/2);m.size=Math.max(1.05,Math.hypot(...mn.map((v,k)=>mx[k]-v))*1.16);S.pad=1;shot(i,h,null,0,440,440);[m.look,m.size]=o;return c.toDataURL('image/webp',.86)},[id,h])
// capas: [arquivo, exercício, t, yaw, pitch, look, size]
const C=[['superiores','desenvolvimento',.2,-32,2,[0,1.42,0],1.25],['pernas','agachamento',.5,-40,4,[0,.72,.02],1.45],['completo','remada',.45,-128,12,[0,.98,.08],1.35],['absleve','joelhos',0,-52,10,[0,.34,.05],1.75],['abspesado','polia',.4,-58,5,[0,.62,.2],1.5],['along','quadril',.5,-48,6,[0,.62,.1],1.6],['forca','bulgaro',.4,-58,5,[0,.72,-.02],1.6],['core','copenhagen',.45,58,8,[0,.5,-.1],2.0],['pos','panturrilha',.5,-104,6,[0,.82,-.02],1.75]]
for(const [f,id,t,y,pi,l,z] of C)await save(`build/c_${f}.png`,([id,t,y,pi,l,z])=>{const m=moves.find(m=>m.id===id),o=[m.look,m.size,m.props];m.look=l;m.size=z;m.props=m.props.filter(x=>!/mat|long|wide|wall/.test(x));S.pad=1;shot(id,t,y,pi,1000,1000);const r=c.toDataURL('image/png');[m.look,m.size,m.props]=o;return r},[id,t,y,pi,l,z])
const q=await b.newPage({viewport:{width:512,height:512}});await q.setContent('<body style="margin:0">'+fs.readFileSync('site/icon.svg','utf8').replace('rx="15"','rx="0"').replace('<svg','<svg width=512 height=512'));await q.screenshot({path:'site/icon.png'})
await b.close();srv.close()
