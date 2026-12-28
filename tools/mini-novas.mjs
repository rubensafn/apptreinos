// Gera mini/<id>.webp das rotinas novas (novo:1). Uso: node tools/mini-novas.mjs <caminho do lib.mjs com serve/launch/page>
import fs from 'fs'
const {serve,launch,page}=await import(process.argv[2]);const s=serve('.',8251),b=await launch(),p=await page(b,{port:8251})
const R=await p.evaluate(async()=>{const D=await import('/data.js'),M=await import('/moves.js'),{Stage}=await import('/stage.js'),d=await(await fetch('/body.json')).json(),c=document.createElement('canvas');document.body.append(c);const S=new Stage(d,c),out={};S.r.setPixelRatio(1);const st=M.stand;st.keys=[{t:0}]
for(const s of D.sessions.filter(s=>s.novo)){const H=D.hotOf(s),v=n=>Math.max(H[n]||0,H[n+'L']||0,H[n+'R']||0),k=a=>a.reduce((q,n)=>q+v(n),0),y=k(['ham','glu','calf','low','lat','tri','trap'])>k(['abs','absu','absd','obl','flex','quad','add','delt','chest','bic','tib'])?160:-20
S.resize(300,300);S.b.uni.uHot.value.set('#ff2410');st.hot=H;st.look=[0,.92,0];st.size=1.84;S.pad=1;S.load(st,1);S.a.yaw=S.a.yawT=y;S.a.pit=S.a.pitT=4;S.t=0;S.draw(0);out[s.id]=c.toDataURL('image/webp',.88)}return out})
for(const k in R)fs.writeFileSync(`mini/${k}.webp`,Buffer.from(R[k].split(',')[1],'base64'));console.log(Object.keys(R).length);await b.close();s.close()
