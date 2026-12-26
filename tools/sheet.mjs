import {chromium} from 'playwright-core';import http from 'http';import fs from 'fs';import path from 'path'
const srv=http.createServer((q,r)=>{const f='site'+q.url.split('?')[0];try{const b=fs.readFileSync(f);r.setHeader('content-type',{'.js':'text/javascript','.html':'text/html','.json':'application/json'}[path.extname(f)]||'application/octet-stream');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(8123)
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']})
const p=await b.newPage();p.on('console',m=>['error','warning'].includes(m.type())&&console.log(m.text().slice(0,300)));p.on('pageerror',e=>console.log('ERR',e.message))
await p.route('**/cdn.jsdelivr.net/**',r=>r.fulfill({path:'node_modules/three/build/three.module.min.js',contentType:'text/javascript',headers:{'access-control-allow-origin':'*'}}))
await p.goto('http://localhost:8123/test.html');await p.waitForFunction('window.ok',{timeout:60000})
const ids=process.argv[2].split(','),ts=JSON.parse(process.argv[3]||'[0,0.3,0.5]'),cams=JSON.parse(process.argv[4]||'[[null,0],[180,12],[20,12]]')
let html='';for(const id of ids){for(const c of cams)for(const t of ts)html+=`<img src="${await p.evaluate(([i,t,c])=>shot(i,t,c[0],c[1]),[id,t,c])}">`;html+='<br>'}
const q=await b.newPage({viewport:{width:300*ts.length*cams.length,height:300*ids.length}});await q.setContent('<body style="margin:0;font-size:0;background:#0f0c0b;white-space:nowrap">'+html);await q.screenshot({path:'/home/claude/sheets/out.jpg',type:'jpeg',quality:88});await b.close();srv.close()
