import {serve,launch,page} from './lib.mjs'
const s=serve(process.cwd(),8240),b=await launch()
const V=[['d',{w:1440,h:850}],['m',{}],['l',{t:'light'}],['k',{w:1440,h:850,t:'light'}],['x',{w:360,h:740}]]
for(const [n,o] of V){if(process.argv[2]&&!process.argv[2].includes(n))continue
const p=await page(b,o);const sh=x=>p.screenshot({path:`/tmp/${n}-${x}.png`})
await p.go('hoje',1500);await sh('hoje');await p.evaluate(()=>document.querySelector('.todo').scrollIntoView());await p.evaluate(()=>scrollBy(0,-150));await p.locator('.wk .db').nth(2).click();await p.waitForTimeout(900);await sh('sem')
for(const h of ['calendario','treinos','s-n-flex','s-corpo','perfil','s-n-corpoa','plano','corrida','evolucao']){await p.go(h,1500);await sh(h)
 const over=await p.evaluate(()=>{const W=innerWidth,r=[];if(document.documentElement.scrollWidth>W)r.push('LARGO '+document.documentElement.scrollWidth);document.querySelectorAll('#app *').forEach(e=>{if(e.closest('.scr,.hero,svg,#view'))return;const b=e.getBoundingClientRect();if(b.width&&(b.right>W+1||b.left<-1))r.push(e.className||e.tagName);if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline'&&/^(H\d|P|BUTTON|A|SPAN|B|SMALL|LABEL)$/.test(e.tagName))r.push('txt:'+e.textContent.slice(0,24))});return[...new Set(r)].slice(0,8)});if(over.length)console.log(n,h,over)}
await p.go('treinos');await p.evaluate(()=>document.querySelector('.nv').scrollIntoView());await p.evaluate(()=>scrollBy(0,-160));await p.waitForTimeout(700);await sh('treinos2')
}
await b.close();s.close()
