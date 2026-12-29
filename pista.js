/* luz da pista: corre pela raia conforme a rolagem e apaga só o trecho que passaria atrás de um texto */
const NS='http://www.w3.org/2000/svg',N=44,TX='.lead h1,.lead p,.hd h2,.hd a,.hd span,.ar b,.tile b,.tile small,.sub,.mut,.why,.warn,.seg button,label,.soft,.leg',bg=document.getElementById('bg')
let T=null,R=[],pend=0
function monta(){const s=[...bg.querySelectorAll('.nn')].find(x=>getComputedStyle(x).display!=='none'),r=s?.querySelector('rect');if(!r)return T=null
  const L=r.getTotalLength(),m=s.getScreenCTM(),k=m.a,ps=6/k,W=innerWidth,H=innerHeight,P=[];for(let l=0;l<L;l+=ps){const p=r.getPointAtLength(l);P.push([p.x*m.a+m.e,p.y*m.d+m.f])}
  /* só a parte da raia que aparece na tela, no trecho mais comprido */
  const v=P.map(p=>p[0]>-30&&p[0]<W+30&&p[1]>-30&&p[1]<H+30);let b=[0,0];for(let i=0,a=0;i<P.length;i++)if(v[i]){if(i-a>b[1]-b[0])b=[a,i]}else a=i+1
  s.setAttribute('viewBox',`0 0 ${W} ${H}`);let g=s.querySelector('g');if(!g){g=document.createElementNS(NS,'g');s.append(g);for(let i=0;i<N;i++){const h=document.createElementNS(NS,'line');h.setAttribute('class','h');g.append(h,document.createElementNS(NS,'line'))}}
  r.style.display='none';s.dataset.vb??='1';T={V:P.slice(b[0],b[1]+1),l:[...g.children],c:Math.max(1,Math.round(W>=900?2:1.25))}}
const textos=()=>{R=[...document.querySelectorAll('#app :is('+TX+')')].filter(e=>!e.closest('.card,.cv,.hc,.dy')).map(e=>{const r=document.createRange();r.selectNodeContents(e);return r}).concat([...document.querySelectorAll('#top .logo,#top .dir,#top.nada')])}
function pinta(){pend=0;if(!T||document.hidden)return;const H=innerHeight,Q=R.map(r=>r.getBoundingClientRect()).filter(q=>q.width&&q.bottom>-20&&q.top<H+20),{V,l,c}=T,len=N*c,tot=V.length+len,cb=(scrollY*.11+V.length*.30+len*.5)%tot
  for(let i=0;i<N;i++){const a=Math.round(cb-i*c),p=V[a],q=V[a-c],h=l[i*2],n=l[i*2+1];let o=0;if(p&&q){let d=99;for(const t of Q){const dx=Math.max(t.left-p[0],0,p[0]-t.right),dy=Math.max(t.top-p[1],0,p[1]-t.bottom);d=Math.min(d,Math.hypot(dx,dy))}o=(1-i/N)**.8*Math.min(1,.06+Math.max(0,d-7)/26)*Math.min(1,(i+1)/3)
      for(const e of[h,n]){e.setAttribute('x1',p[0]);e.setAttribute('y1',p[1]);e.setAttribute('x2',q[0]);e.setAttribute('y2',q[1])}}h.style.opacity=o*.22;n.style.opacity=o}}
export const luz=()=>{pend||=requestAnimationFrame(pinta)}
export const novaTela=()=>{textos();luz()}
const refaz=()=>{bg.querySelectorAll('.nn').forEach(s=>{const o=s.classList.contains('cel')?'0 0 393 852':'0 0 1600 900';s.setAttribute('viewBox',o);const r=s.querySelector('rect');if(r)r.style.display=''});monta();novaTela()}
refaz();let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(refaz,120)});document.fonts?.ready.then(luz)
