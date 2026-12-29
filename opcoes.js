/* tela de teste: abre com ?opcoes. Compara vidros e guarda o fundo Piso, que o Rubens gostou mas quer mais leve. Fora do app normal */
const F=[['0','Foto e pista'],['5','Piso leve']],V=[['a','Fosco'],['b','Cristal'],['c','Fumê']],H=document.documentElement,ler=(k,d)=>{try{return localStorage['pique.t'+k]||d}catch{return d}},gr=(k,v)=>{try{localStorage['pique.t'+k]=v}catch{}}
const l=document.createElement('link');l.rel='stylesheet';l.href='opcoes.css';document.head.append(l)
const P=document.createElement('div');P.id='op';document.body.append(P);let f=ler('f','0'),v=ler('v','a'),ab=true;if(f!=='5')f='0'
const G=(L,k,s)=>`<div class="g" style="--c:${L.length}">${L.map(a=>`<button data-${k}="${a[0]}" aria-pressed="${a[0]===s}">${a[1]}</button>`).join('')}</div>`
const pinta=()=>{H.dataset.fundo=f;H.dataset.vidro=v;P.className=ab?'ab':'';P.innerHTML=ab?`<div class="r"><b>Vidro</b><button data-x="1">Esconder</button></div>${G(V,'v2',v)}<b>Fundo</b>${G(F,'f',f)}`:`<button data-x="1">Vidro ${V.find(a=>a[0]===v)[1].toLowerCase()}</button>`}
P.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.dataset.f){f=b.dataset.f;gr('f',f)}else if(b.dataset.v2){v=b.dataset.v2;gr('v',v)}else ab=!ab;pinta()})
pinta()
