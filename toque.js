/* resposta ao toque: um anel neon sai da borda do que foi tocado (confirmação) e o ícone do menu faz o gesto dele ao passar o mouse */
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,ALVO='a[href],button,summary,.dt,label.soft,label.cta',FORMA='.card,.cv,.hc,.ar,.tile'
let x0=0,y0=0
if(!calmo){
  addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY},{passive:true,capture:true})
  addEventListener('click',e=>{if(!e.isTrusted||Math.hypot(e.clientX-x0,e.clientY-y0)>10&&e.detail)return;let a=e.target.closest?.(ALVO);if(!a||a.closest('#menu')&&innerWidth<900||a.classList.contains('logo'))return
    if(a.matches('.ar,.tile'))a=a.querySelector('img')||a;const r=a.getBoundingClientRect();if(!r.width||r.width>innerWidth*1.2)return
    const i=document.createElement('i');i.className='anel';i.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(a).borderTopLeftRadius};--sx:${1+18/r.width};--sy:${1+18/r.height}`;document.body.append(i);i.onanimationend=()=>i.remove();setTimeout(()=>i.remove(),900)},true)
  if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.addEventListener('pointerover',e=>{const a=e.target.closest?.('#menu a');if(!a||a.contains(e.relatedTarget))return;a.classList.remove('vai');void a.offsetWidth;a.classList.add('vai')})
}
