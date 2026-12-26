import fs from 'fs'
let s=fs.readFileSync('build/art.mjs','utf8');const a=s.indexOf('const C=['),b=s.indexOf('const q=await')
s=s.slice(0,a)+`
fs.mkdirSync('site/mini',{recursive:true})
await p.evaluate(async()=>{const d=await import('/data.js'),m=await import('/moves.js');window.D=d;window.stand=m.stand;m.stand.keys=[{t:0}]})
const V={tibial:[-28,.32,.62],panturrilha:[156,.32,.62],pe:[-40,.16,.46],joelho:[-26,.5,.56],coxa:[-24,.72,.66],atras:[156,.72,.7],quadril:[-26,.94,.6],gluteo:[154,.92,.62],interna:[-10,.72,.66],lombar:[168,1.08,.66],costas:[166,1.24,.8],ombro:[-20,1.32,.8],pescoco:[160,1.5,.6]}
const HOT={tibial:{tib:1},panturrilha:{calf:1},pe:{pe:1},joelho:{joelho:1},coxa:{quad:1},atras:{ham:1},quadril:{flex:1},gluteo:{glu:1},interna:{add:1},lombar:{low:1},costas:{lat:1,trap:.6},ombro:{chest:.9,delt:1},pescoco:{trap:1}}
const Z={'z-cima':[{absu:1},-14],'z-baixo':[{absd:1},-14],'z-lado':[{obl:1},-34],'z-fundo':[{absd:.7,obl:.8,absu:.4},-14],'z-tras':[{low:1,glu:.5},168],'z-tudo':[{abs:1,obl:.8},-16]}
const jobs=[];for(const k in V)jobs.push(['r-'+k,HOT[k],...V[k]],['f-'+k,HOT[k],...V[k]]);for(const k in Z)jobs.push([k,Z[k][0],Z[k][1],1.12,.72])
for(const id of await p.evaluate(()=>D.sessions.filter(s=>!s.area&&!s.zone).map(s=>s.id)))jobs.push([id,null,null,.92,1.84])
for(const j of jobs)await save('site/mini/'+j[0]+'.webp',([id,h,y,ly,z])=>{const S0=S;const H=h||D.hotOf(D.sessions.find(s=>s.id===id));if(y==null){const v=n=>Math.max(H[n]||0,H[n+'L']||0,H[n+'R']||0),bk=['ham','glu','calf','low','lat','tri','trap'].reduce((a,n)=>a+v(n),0),f=['abs','absu','absd','obl','flex','quad','add','delt','chest','bic','tib'].reduce((a,n)=>a+v(n),0);y=bk>f?160:-20}
 S.resize(300,300);S.b.uni.uHot.value.set('#ff2410');stand.hot=H;stand.look=[0,ly,0];stand.size=z;S.pad=1;S.load(stand,1);S.a.yaw=S.a.yawT=y;S.a.pit=S.a.pitT=4;S.t=0;S.draw(0);const r=c.toDataURL('image/webp',.88);S.b.uni.uHot.value.set('#ff5a1f');return r},j)
await b.close();srv.close()
`
fs.writeFileSync('build/_a3.mjs',s)
