// Caminhos de quem corre e de quem faz academia, filtro único por tipo, voltar e escolha pra semana. Uso: node tools/testes/tipos.mjs (porta em P=)
import {serve,launch,page} from './lib.mjs'
const P=+(process.env.P||8266),s=serve(process.cwd(),P),b=await launch(),p=await page(b,{port:P,w:393,h:795});let ruim=0
p.on('pageerror',e=>{ruim++;console.log('ERRO',e.message)})
const ok=(n,v)=>{if(!v)ruim++;console.log(v?'ok  ':'RUIM',n)},h=()=>p.evaluate(()=>location.hash),E=f=>p.evaluate(f),w=()=>p.waitForTimeout(500)
await p.go('treinos',700);ok('4 tipos',await E(()=>document.querySelectorAll('.tpc').length===4))
await p.click('.tpc[data-tp=musc]');await w();ok('academia abre',await h()==='#t-musc')
ok('tudo cabe sem rolar o filtro',await E(()=>{const f=document.querySelector('.sbf');return f.scrollWidth<=f.clientWidth+1}))
await p.click('.sbf [data-tp=corrida]');await w();ok('corredor dentro da academia',await E(()=>document.querySelectorAll('.ts').length===1&&[...document.querySelectorAll('.trw')].length===4&&[...document.querySelectorAll('.trw')].every(x=>x.dataset.tp==='corrida')))
await p.click('.trw a');await w();ok('abre treino',(await h()).startsWith('#s-'));await p.click('#up');await w();ok('volta pro mesmo filtro',await h()==='#t-musc-x')
await p.click('#up');await w();ok('volta pros tipos',await h()==='#treinos')
await p.go('corrida',700);await p.click('.ltl:nth-child(2)');await w();ok('na hora de correr',await h()==='#t-corrida-hora');ok('menu segue em Corrida',await E(()=>document.querySelector('#menu [aria-current]').hash==='#corrida'))
await p.click('.trw .esc');await w();ok('escolhe pra semana',await E(()=>document.querySelector('#selb').classList.contains('on')));await p.click('[data-sp]');await p.waitForTimeout(1800);ok('entrou na semana',await E(()=>!!document.querySelector('.trn')))
await p.go('corrida',700);await p.click('[data-ir]');await p.waitForTimeout(900);ok('leva até a planilha',await E(()=>scrollY>200))
/* todo treino aparece em pelo menos um tipo */
const falta=await E(async()=>{const D=await import('/data.js'),v=new Set();for(const k in D.TP)for(const u of D.TP[k].sub){location.hash=`t-${k}-${u[0]}`;await new Promise(r=>setTimeout(r,120));document.querySelectorAll('#app a[href^="#s-"]').forEach(a=>v.add(a.hash.slice(3)))}return D.sessions.filter(s=>!v.has(s.id)&&!s.id.startsWith('f-')).map(s=>s.id)});ok('nenhum treino sumiu '+falta,!falta.length)
console.log('com problema:',ruim);await b.close();s.close()
