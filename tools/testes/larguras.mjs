import {serve,launch,page} from './lib.mjs'
const s=serve(process.cwd(),8240),b=await launch(),W=(process.argv[2]||'2288x962').split(',')
for(const w of W){const [x,y]=w.split('x').map(Number),p=await page(b,{w:x,h:y});for(const h of (process.argv[3]||'hoje,calendario,treinos,s-corpo,s-n-corpoa,perfil,plano,corrida,evolucao,exercicios,montar').split(',')){await p.go(h,1400);if(h=='hoje'){await p.evaluate(()=>document.querySelectorAll('.wk .db')[2].click());await p.waitForTimeout(500)}
const r=await p.evaluate(()=>{const o=[];if(document.documentElement.scrollWidth>innerWidth)o.push('LARGO');document.querySelectorAll('#app h2,#app h3,#app p,#app button,#app a,#app b').forEach(e=>{if(e.closest('.hero,.scr'))return;if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline')o.push(e.textContent.slice(0,20))});return o.slice(0,5)});if(r.length)console.log(w,h,r)
await p.screenshot({path:`/tmp/u-${x}-${h}.png`,fullPage:true})}await p.context().close()}
await b.close();s.close()
