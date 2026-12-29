import {createRequire} from 'module';import fs from 'fs'
const {chromium}=createRequire('/home/claude/.npm-global/lib/node_modules/')('playwright')
const R='/home/claude/apptreinos/',m=JSON.parse(fs.readFileSync('/home/claude/apptreinos/tools/marca/marks.json')),b=await chromium.launch()
const svg=fs.readFileSync(R+'icon.svg','utf8')
for(const[n,s]of[['icon-180.png',180],['icon-192.png',192],['icon-512.png',512]]){const p=await b.newPage({viewport:{width:s,height:s}});await p.setContent(`<style>body{margin:0}svg{width:${s}px;height:${s}px;display:block}</style>`+svg);await p.screenshot({path:R+n});await p.close()}
const L=m.lock,logo=`<svg viewBox="0 0 ${L.w} ${L.h}" style="width:56vw;overflow:visible">`+L.p.map(q=>`<path fill="${q[1]==='a'?'#a566ff':'#fff'}" d="${q[0]}"${q[2]!=null?` transform="translate(${q[2]} 0)"`:''}/>`).join('')+'</svg>'
const S=[[375,667,2],[375,812,3],[390,844,3],[393,852,3],[402,874,3],[414,896,2],[414,896,3],[420,912,3],[428,926,3],[430,932,3],[440,956,3]],T=[]
for(const[w,h,d]of S){const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:d}),p=await c.newPage(),f=`splash/${w}x${h}@${d}.png`.replace('@','-');await p.setContent(`<body style="margin:0;height:100vh;background:#1b1c21;display:grid;place-items:center">${logo}</body>`);await p.screenshot({path:R+f});await c.close();T.push(`<link rel="apple-touch-startup-image" media="(device-width:${w}px) and (device-height:${h}px) and (-webkit-device-pixel-ratio:${d}) and (orientation:portrait)" href="${f}">`)}
fs.writeFileSync('/tmp/splash.html',T.join('\n'));await b.close()
