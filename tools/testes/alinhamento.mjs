// Mede todo texto dentro de forma: o corpo da palavra tem que ficar no centro. Uso: node tools/testes/alinhamento.mjs [pasta]
import {serve,launch,page} from './lib.mjs'
const s=serve(process.argv[2]||process.cwd(),8240),b=await launch()
for(const [n,o] of [['celular',{}],['computador',{w:1440,h:850}]]){const p=await page(b,o),vis=new Set()
for(const h of ['hoje','calendario','treinos','s-n-flex','s-corpo','s-n-corpoa','perfil','plano','corrida','evolucao','exercicios','montar']){await p.go(h,1500)
const R=await p.evaluate(async()=>{await document.fonts.ready;const out=[],cv=document.createElement('canvas').getContext('2d')
const L=document.querySelector('.logo svg');if(L){const m=L.getScreenCTM(),t=document.getElementById('top').getBoundingClientRect(),y=m.f+50*m.d;out.push(['MARCA',+(y-(t.top+t.height/2)).toFixed(2),0])}
document.querySelectorAll('button,a.soft,a.cta,.soft,.cta,.chip,.tag,.ava,.pill,.li span,.ck').forEach(e=>{const c=getComputedStyle(e),q=e.getBoundingClientRect();if(!q.width||c.visibility=='hidden'||q.height>90||e.matches('.db'))return
const w=document.createTreeWalker(e,4),T=[];while(w.nextNode())if(w.currentNode.textContent.trim())T.push(w.currentNode);if(T.length!==1)return
const r=document.createRange();r.selectNodeContents(T[0]);const k=r.getClientRects();if(k.length!==1)return
if(c.backgroundColor=='rgba(0, 0, 0, 0)'&&c.backgroundImage=='none'&&c.boxShadow=='none'&&c.borderTopWidth=='0px')return
const pe=getComputedStyle(T[0].parentElement),W=document.createElement('span'),z=document.createElement('i');z.style.cssText='display:inline-block;width:0;height:0;margin:0;padding:0';T[0].replaceWith(W);W.append(T[0],z);const base=z.getBoundingClientRect().bottom,B=(r.selectNodeContents(T[0]),r.getBoundingClientRect());W.replaceWith(T[0])
const dy=base-parseFloat(pe.fontSize)*(pe.fontFamily.startsWith('Anybody')?.675:.686)/2-(q.top+q.height/2),kids=[...e.children].filter(x=>x.tagName=='svg'||x.querySelector?.('svg')).length
out.push([T[0].textContent.trim().slice(0,26)+' .'+(e.className||e.tagName),+dy.toFixed(2),kids?0:+(((B.left-q.left)-(q.right-B.right))/2).toFixed(2)])});return out})
for(const [t,dy,dx] of R){const k=t+dy+dx;if((Math.abs(dy)>.8||Math.abs(dx)>1)&&!vis.has(k)){vis.add(k);console.log(n,h,'|',t,'| vertical',dy,'| lado',dx)}}}
console.log(n,'fora do centro:',vis.size)}
await b.close();s.close()
