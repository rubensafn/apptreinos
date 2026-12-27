/* app instalado: guarda os arquivos no aparelho, abre sem internet e avisa quando tem versão nova */
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
if(app){document.documentElement.classList.add('app');navigator.storage?.persist?.().catch(()=>{})}
if('serviceWorker'in navigator){
  let trocar=false
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(trocar)location.reload()})
  const reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>null)
  if(reg){
    let bar=null
    const treinando=()=>!document.getElementById('player').hidden
    const aviso=()=>{
      if(!reg.waiting||!navigator.serviceWorker.controller)return
      if(!bar){bar=document.createElement('div');bar.id='nova';bar.className='card';bar.setAttribute('role','status');bar.innerHTML='<span>Tem versão nova</span><button class="cta">Atualizar</button>';bar.lastChild.onclick=()=>{trocar=true;reg.waiting?.postMessage('trocar')};document.body.append(bar)}
      bar.hidden=treinando()
    }
    const olhar=w=>w?.addEventListener('statechange',()=>{if(w.state==='installed')aviso()})
    olhar(reg.installing);reg.addEventListener('updatefound',()=>olhar(reg.installing));aviso()
    addEventListener('hashchange',()=>setTimeout(aviso,60))
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){reg.update().catch(()=>{});aviso()}})
  }
}
