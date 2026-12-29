/* pista do fundo: raias e luzes desenhadas na mesma tela e com a mesma conta, então a luz sempre anda em cima da raia.
   as luzes correm com a rolagem e apagam só no trecho que passaria atrás de um texto */
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,bg=document.getElementById('bg'),cv=bg.querySelector('canvas'),g=cv.getContext('2d'),H=document.documentElement
const TX='.lead h1,.lead p,.hd h2,.hd a,.hd span,.ar b,.tile b,.tile small,.sub,.mut,.why,.warn,.seg button,label,.soft,.leg'
/* raia: qual das 7; v: quanto anda por pixel rolado; n: comprimento; p: onde começa; f: força; c: cor */
const LUZ={pc:[{raia:2,v:.55,n:420,p:.62,f:1,c:0},{raia:4,v:.8,n:260,p:.4,f:.7,c:1},{raia:0,v:.4,n:340,p:.86,f:.6,c:0}],cel:[{raia:2,v:.5,n:200,p:.5,f:.9,c:0},{raia:4,v:.75,n:130,p:.8,f:.6,c:1}]}
/* só três raias desenhadas, e elas somem conforme a pessoa desce pro conteúdo: fundo é moldura, não assunto */
const VE=[0,2,4]
const COR={dark:['#8b78ff','#b9adff','#8436ff'],light:['#6a4dff','#9a88ff','#4c00bc']}
let W=0,A=0,L=[],R=[],luzes=[],x=scrollY,ent=0,on=0,t0=0,ate=0
const ponto=(q,s)=>{const{x,y,w,h,r}=q,a=w-2*r,b=h-2*r,c=Math.PI*r/2,P=2*(a+b)+4*c;s=(s%P+P)%P;const k=(cx,cy,g0)=>{const t=g0+s/r;return[cx+Math.cos(t)*r,cy+Math.sin(t)*r]}
  if(s<a)return[x+r+s,y];s-=a;if(s<c)return k(x+w-r,y+r,-Math.PI/2);s-=c;if(s<b)return[x+w,y+r+s];s-=b;if(s<c)return k(x+w-r,y+h-r,0);s-=c;if(s<a)return[x+w-r-s,y+h];s-=a;if(s<c)return k(x+r,y+h-r,Math.PI/2);s-=c;if(s<b)return[x,y+h-r-s];s-=b;return k(x+r,y+r,Math.PI)}
function monta(){W=cv.clientWidth;A=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*d);cv.height=Math.round(A*d);g.setTransform(d,0,0,d,0,0);const pc=innerWidth>=900,k=pc?Math.max(W/1600,A/900):Math.max(W/393,A/852),ox=(W-(pc?1600:393)*k)/2,oy=(A-(pc?900:852)*k)/2,[bx,by,bw,bh,n,e]=pc?[-1500,-70,2950,1040,7,58]:[-470,36,840,1700,7,36]
  L=[...Array(n)].map((_,i)=>{const w=(bw-2*i*e)*k,h=(bh-2*i*e)*k,r=(Math.min(bw,bh)/2-i*e)*k,q={x:ox+(bx+i*e)*k,y:oy+(by+i*e)*k,w,h,r};q.P=2*(w+h-4*r)+2*Math.PI*r;
    /* trecho da raia que aparece na tela */
    let a=0,m=[0,0];const ps=8,N=Math.ceil(q.P/ps);for(let j=0;j<N*2;j++){const p=ponto(q,j*ps);if(p[0]<-20||p[0]>W+20||p[1]<-20||p[1]>A+20)a=j+1;else if(j-a>m[1]-m[0]&&j-a<N)m=[a,j]}q.a=m[0]*ps;q.b=m[1]*ps;return q})
  luzes=pc?LUZ.pc:LUZ.cel}
const textos=()=>{R=[...document.querySelectorAll('#app :is('+TX+')')].filter(e=>!e.closest('.card,.cv,.hc,.dy')).map(e=>{const r=document.createRange();r.selectNodeContents(e);return r}).concat([...document.querySelectorAll('#top .logo,#top .dir,#menu a')])}
function pinta(){g.clearRect(0,0,W,A);const cl=H.dataset.t==='light',C=COR[cl?'light':'dark'];const some=Math.max(0,1-Math.max(0,x)/(A*.55)),U=cl?luzes.slice(0,1):luzes,fl=cl?.5*some:.35+.65*some;g.lineWidth=1;g.strokeStyle=cl?`rgb(40 32 100/${.075*some})`:`rgb(255 255 255/${.025+.05*some})`;for(const i of VE){const q=L[i];g.beginPath();g.roundRect(q.x,q.y,q.w,q.h,q.r);g.stroke()}
  const Q=R.map(r=>r.getBoundingClientRect()).filter(q=>q.width&&q.bottom>-20&&q.top<A+20);g.lineCap='butt';bg._luz=[]
  for(const u of U){const q=L[u.raia],tot=q.b-q.a+u.n,cb=q.a+((u.p*tot+x*u.v-(1-ent)*(500+u.n))%tot+tot)%tot,N=Math.ceil(u.n/9)
    for(let i=0;i<N;i++){const s=cb-i*9;if(s<q.a||s>q.b)continue;const p=ponto(q,s),z=ponto(q,s-9.6);let d=99;for(const t of Q){const dx=Math.max(t.left-p[0],0,p[0]-t.right),dy=Math.max(t.top-p[1],0,p[1]-t.bottom);d=Math.min(d,Math.hypot(dx,dy))}
      const o=fl*u.f*(1-i/N)**.85*Math.min(1,Math.max(0,d-7)/26)*Math.min(1,(i+1)/2);if(o<.02)continue;g.strokeStyle=C[u.c];g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(z[0],z[1]);if(!cl){g.globalAlpha=o*.2;g.lineWidth=9;g.stroke()}g.globalAlpha=o;g.lineWidth=2.4;g.stroke();bg._luz.push([p[0],p[1],o,u.raia])}}
  g.globalAlpha=1}
/* a luz persegue a rolagem com um pouco de atraso e dá uma arrancada quando a tela abre */
function roda(t){if(document.hidden){on=0;return}x+=(scrollY-x)*(calmo?1:.16);if(Math.abs(scrollY-x)<.3)x=scrollY;const e=calmo?1:Math.min(1,(t-t0)/1100);ent=1-(1-e)**3;pinta();if(x!==scrollY||ent<1||t<ate)requestAnimationFrame(roda);else on=0}
export const luz=()=>{if(!on){on=1;requestAnimationFrame(roda)}}
export const novaTela=()=>{textos();ate=performance.now()+900;luz()}
export const arranca=()=>{t0=performance.now();x=scrollY;luz()}
monta();arranca();let tr;new ResizeObserver(()=>{clearTimeout(tr);tr=setTimeout(()=>{if(cv.clientWidth!==W||cv.clientHeight!==A){monta();luz()}},80)}).observe(cv)
new MutationObserver(luz).observe(H,{attributes:true,attributeFilter:['data-t']});document.addEventListener('visibilitychange',luz);document.fonts?.ready.then(luz)
