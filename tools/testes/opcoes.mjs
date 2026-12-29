import {serve,launch,page} from './lib.mjs'
const s=serve(process.cwd(),8240),b=await launch()
for(const [n,o] of [['m',{}],['l',{t:'light'}],['d',{w:1440,h:850}]]){const p=await page(b,{...o});await p.goto('http://localhost:8240/?opcoes#hoje');await p.waitForFunction('window.__S');await p.waitForTimeout(1500);if(n=='m')await p.screenshot({path:'/tmp/op-painel.png'});await p.locator('#op [data-x]').click()
for(const f of [0,1,2,3,4,5]){await p.evaluate(f=>{document.documentElement.dataset.fundo=f;document.getElementById('op').style.display='none';scrollTo(0,0)},f);await p.waitForTimeout(700);await p.screenshot({path:`/tmp/op-${n}-${f}.png`});await p.evaluate(()=>scrollTo(0,680));await p.waitForTimeout(800);await p.screenshot({path:`/tmp/op-${n}-${f}r.png`})}
if(n=='m'){for(const v of 'abc'){await p.evaluate(v=>{document.documentElement.dataset.fundo=1;document.documentElement.dataset.vidro=v},v);await p.waitForTimeout(400);await p.screenshot({path:`/tmp/v-${v}.png`})}}}
await b.close();s.close()
