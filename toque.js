/* resposta ao toque: um anel neon sai da borda do que foi tocado (confirmação) e o ícone do menu faz o gesto dele ao passar o mouse */
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,ALVO='a[href],button,summary,.dt,label.soft,label.cta',FORMA='.card,.cv,.hc,.ar,.tile'
let x0=0,y0=0
if(!calmo){
  addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY},{passive:true,capture:true})
  addEventListener('click',e=>{if(!e.isTrusted||Math.hypot(e.clientX-x0,e.clientY-y0)>10&&e.detail)return;let a=e.target.closest?.(ALVO);if(!a||a.closest('#menu')&&innerWidth<900||a.classList.contains('logo'))return
    if(a.matches('.ar,.tile'))a=a.querySelector('img')||a;const r=a.getBoundingClientRect();if(!r.width||r.width>innerWidth*1.2)return
    const i=document.createElement('i');i.className='anel';i.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(a).borderTopLeftRadius};--sx:${1+18/r.width};--sy:${1+18/r.height}`;document.body.append(i);
    /* risquinhos da marca saindo pelas laterais do botão: dá pra ver mesmo com o dedo em cima */
    if(a.matches('button,.cta,.soft,.sem2')&&r.width<innerWidth*.9&&r.height<80)for(const l of[-1,1]){const k=document.createElement('i');k.className='risco';k.style.cssText=`left:${l<0?r.left-6:r.right+6}px;top:${r.top+r.height/2}px;--l:${l}`;k.innerHTML='<b></b><b></b>';document.body.append(k);setTimeout(()=>k.remove(),700)}
    i.onanimationend=()=>i.remove();setTimeout(()=>i.remove(),900)},true)
  if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.addEventListener('pointerover',e=>{const a=e.target.closest?.('#menu a');if(!a||a.contains(e.relatedTarget))return;a.classList.remove('vai');void a.offsetWidth;a.classList.add('vai')})
}
