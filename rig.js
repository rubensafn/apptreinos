// Corpo 3D: carrega a malha, resolve a pose (IK) e colore os músculos.
import * as T from 'three'
const v=(a)=>new T.Vector3(...a), R=Math.PI/180
const Q=()=>new T.Quaternion()
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer
export const lerp=(a,b,k)=>{
  if(typeof a==='number')return a+(b-a)*k
  if(Array.isArray(a))return a.map((x,i)=>lerp(x,b[i],k))
  if(a&&typeof a==='object'){const o={};for(const n in a)o[n]=n in b?lerp(a[n],b[n],k):a[n];return o}
  return a}
const merge=(a,b)=>{const o={...a};for(const n in b)o[n]=b[n]&&typeof b[n]==='object'&&!Array.isArray(b[n])&&a[n]?merge(a[n],b[n]):b[n];return o}
// base + chaves => pose no instante t (0..1), sempre em ciclo
export function poseAt(ex,t){
  const K=ex.full||(ex.full=(()=>{let p=ex.base;return ex.keys.map(k=>({t:k.t,p:merge(ex.base,k.p||{})}))})())
  let i=K.length-1;while(i>0&&K[i].t>t)i--
  const a=K[i],b=K[(i+1)%K.length],e=(i+1<K.length?b.t:1)-a.t
  let k=e>0?(t-a.t)/e:0;if(!ex.lin)k=k*k*(3-2*k)
  return lerp(a.p,b.p,k)}
// base ortonormal a partir de direção + normal
function frame(d,n){const y=d.clone().normalize(),x=n.clone().addScaledVector(y,-n.dot(y)).normalize(),z=new T.Vector3().crossVectors(x,y)
  return Q().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
const euler=(p,y,r)=>Q().setFromEuler(new T.Euler(p*R,y*R,r*R,'YXZ'))
function twist(q,ax){const d=ax.x*q.x+ax.y*q.y+ax.z*q.z;const t=new T.Quaternion(ax.x*d,ax.y*d,ax.z*d,q.w);return t.lengthSq()<1e-9?Q():t.normalize()}

export class Body{
  constructor(d){
    this.names=d.bones;this.mus=d.muscles
    const J=this.J={};for(const k in d.joints)J[k]=v(d.joints[k])
    const g=new T.BufferGeometry(),q=new Uint16Array(bytes(d.pos)),p=new Float32Array(d.n*3)
    for(let i=0;i<p.length;i++)p[i]=q[i]/65535*d.range[i%3]+d.min[i%3]
    g.setAttribute('position',new T.BufferAttribute(p,3))
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes(d.idx)),1))
    g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(bytes(d.si)),4))
    g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(bytes(d.sw)),4,true))
    const m=new Uint8Array(bytes(d.mu))
    for(let k=0;k<4;k++){const a=new Uint8Array(d.n*4);for(let i=0;i<d.n;i++)for(let c=0;c<4;c++)a[i*4+c]=m[i*16+k*4+c];g.setAttribute('mu'+k,new T.BufferAttribute(a,4,true))}
    g.computeVertexNormals()
    this.uni={uA:{value:new T.Matrix4()},uB:{value:new T.Matrix4()},uAb:{value:new T.Vector2(1,1)},uSpot:{value:new T.Vector3(0,.1,0)},uSplit:{value:J.sp3.y+.005},uHot:{value:new T.Color('#ff5a1f')},uWaist:{value:J.root.y+.075},uHem:{value:J.knL.y+.17}}
    this.w=[this.uni.uA.value.elements,this.uni.uB.value.elements];this.w.forEach(w=>w.fill(0));this.goal=[new Float32Array(16),new Float32Array(16)]
    const mat=new T.MeshStandardMaterial({color:'#726c69',roughness:.44,metalness:0})
    mat.onBeforeCompile=s=>{Object.assign(s.uniforms,this.uni)
      s.vertexShader='attribute vec4 mu0,mu1,mu2,mu3;uniform mat4 uA,uB;uniform vec2 uAb;uniform float uSplit;varying float vH;varying vec3 vR;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmat4 uM=position.x>0.?uA:uB;vH=mu0.x*uM[0].x*mix(uAb.y,uAb.x,smoothstep(uSplit-.035,uSplit+.035,position.y))+dot(mu0.yzw,uM[0].yzw)+dot(mu1,uM[1])+dot(mu2,uM[2])+dot(mu3,uM[3]);vR=position;')
      s.fragmentShader='uniform vec3 uHot;uniform float uWaist,uHem;uniform vec3 uSpot;varying float vH;varying vec3 vR;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float h=clamp(vH+uSpot.z*(1.-smoothstep(uSpot.y*.55,uSpot.y,abs(vR.y-uSpot.x)))*step(abs(vR.x),.3),0.,1.);
        float ax=abs(vR.x);
        float s1=smoothstep(uHem-.0015,uHem+.0015,vR.y)*(1.-smoothstep(uWaist-.0015,uWaist+.0015,vR.y))*step(ax,.27);
        float band=s1*smoothstep(uWaist-.012,uWaist-.010,vR.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.012,.013),s1);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.16,.02),band);
        diffuseColor.rgb=mix(diffuseColor.rgb,uHot,h*mix(1.,.8,s1));
        `)
       .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uHot*h*.55;')}
    this.bones=d.bones.map(()=>{const b=new T.Bone();b.matrixAutoUpdate=b.matrixWorldAutoUpdate=false;return b})
    this.B={};d.bones.forEach((n,i)=>this.B[n]=this.bones[i].matrixWorld)
    const sk=new T.Skeleton(this.bones,this.bones.map(()=>new T.Matrix4()))
    const me=this.mesh=new T.SkinnedMesh(g,mat);me.bindMode='detached';me.bind(sk,new T.Matrix4());me.frustumCulled=false;me.castShadow=me.receiveShadow=true
    // referências de repouso
    const r=this.r={}
    for(const s of'LR'){const j=n=>J[n+s],sub=(a,b)=>j(a).clone().sub(j(b))
      const u=sub('el','sh'),f=sub('wr','el'),n=new T.Vector3().crossVectors(u,f).normalize()
      const hd=sub('fa','wr'),sd=sub('f5','f2'),pn=new T.Vector3().crossVectors(hd,sd).normalize().multiplyScalar(s==='L'?-1:1)
      const x=new T.Vector3(1,0,0),ft=sub('toe','an');ft.y=0
      r[s]={u,f,n,lu:u.length(),lf:f.length(),hd,pn,fu:frame(u,n).invert(),ff:frame(f,n).invert(),fh:frame(hd,pn).invert(),
        t:sub('kn','hip'),c:sub('an','kn'),foot:frame(new T.Vector3(0,1,0),ft).invert(),ball:sub('an','toe'),curl:sd.clone().normalize().multiplyScalar(1)}
      const L=r[s];L.lt=L.t.length();L.lc=L.c.length();L.ft=frame(L.t,x).invert();L.fc=frame(L.c,x).invert()}
    this.P={}}
  put(n,q,h,H){const m=this.B[n];m.makeRotationFromQuaternion(q);const o=H.clone().applyQuaternion(q);m.setPosition(h.x-o.x,h.y-o.y,h.z-o.z)}
  at(n,p){return p.clone().applyMatrix4(this.B[n])}
  space(s,p){return s==='w'||!s?p:this.at({pelvis:'pelvis',chest:'sp1',head:'head'}[s],p)}
  dirIn(s,d){return s==='w'||!s?d:d.clone().transformDirection(this.B[{pelvis:'pelvis',chest:'sp1',head:'head'}[s]])}
  pose(o){
    const J=this.J,P=this.P,qp=euler(...o.rot);if(o.roll)qp.premultiply(Q().setFromAxisAngle(new T.Vector3(0,0,1),o.roll*R))
    let pp
    if(o.knee){ // bacia presa a um joelho apoiado
      const k=o.knee,a=k.ang*R,L=this.r[k.s||'R'].lt,hip=v(k.at).add(new T.Vector3((k.out||0)*L,Math.cos(a)*L,Math.sin(a)*L))
      pp=hip.sub(J['hip'+(k.s||'R')].clone().sub(J.pelvis).applyQuaternion(qp));if(k.mid)pp.x=0
    }else pp=v(o.pel)
    this.put('pelvis',qp,pp,J.pelvis)
    const w=[.16,.26,.24,.2,.14],[f,sd,tw]=o.spine;let q=qp.clone(),par='pelvis'
    ;['sp5','sp4','sp3','sp2','sp1'].forEach((n,i)=>{const h=this.at(par,J[n]);q=q.clone().multiply(euler(f*w[i],tw*w[i],sd*w[i]));this.put(n,q,h,J[n]);P[n]=h;par=n})
    const qc=q;for(const n of['neck','head']){const h=this.at(par,J[n]);q=q.clone().multiply(euler(o.neck[0]/2,o.neck[2]/2,o.neck[1]/2));this.put(n,q,h,J[n]);P[n]=h;par=n}
    P.top=this.at('head',J.headT)
    for(const s of'LR'){this.leg(s,o['leg'+s],qp);this.arm(s,o['arm'+s],qc)}
    P.hip=P.hipL.clone().lerp(P.hipR,.5);P.sh=P.shL.clone().lerp(P.shR,.5);P.pel=pp}
  ik(A,W,l1,l2,pole){const d=W.clone().sub(A);let L=d.length();const mx=(l1+l2)*.9985;if(L>mx){d.multiplyScalar(mx/L);L=mx}
    const a=d.clone().normalize(),p=pole.clone().addScaledVector(a,-pole.dot(a)).normalize(),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x))
    const E=A.clone().addScaledVector(a,x).addScaledVector(p,h);return{E,W:A.clone().add(d),n:new T.Vector3().crossVectors(p,a).normalize()}}
  leg(s,o,qp){
    const J=this.J,P=this.P,r=this.r[s],A=this.at('pelvis',J['hip'+s]);let W,qf=null
    if(o.ball){qf=euler(o.pitch||0,o.yaw||0,o.rl||0).multiply(Q().setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(0,0,1)));W=v(o.ball).add(r.ball.clone().applyQuaternion(qf))}
    else{W=this.space(o.in,v(o.an));if(o.ff)qf=frame(this.dirIn(o.in,v(o.fu)),this.dirIn(o.in,v(o.ff))).multiply(r.foot)}
    const k=this.ik(A,W,r.lt,r.lc,this.dirIn(o.in,v(o.pole||[0,0,1])))
    const qt=frame(k.E.clone().sub(A),k.n).multiply(r.ft),qs=frame(k.W.clone().sub(k.E),k.n).multiply(r.fc)
    const rel=qp.clone().invert().multiply(qt),tw=twist(rel,r.t.clone().normalize()),sw=rel.clone().multiply(tw.clone().invert())
    this.put('ul1'+s,qp.clone().multiply(sw).multiply(Q().slerp(tw,.45)),A,J['hip'+s])
    this.put('ul2'+s,qt,A,J['hip'+s])
    this.put('ll1'+s,qs,k.E,J['kn'+s]);this.put('ll2'+s,qs,k.E,J['kn'+s])
    if(!qf)qf=qs.clone().multiply(euler(o.pf||0,0,0))
    this.put('foot'+s,qf,k.W,J['an'+s])
    const th=this.at('foot'+s,J['toe'+s]);this.put('toe'+s,qf.clone().multiply(euler(o.ball?-(o.pitch||0):(o.toe||0),0,0)),th,J['toe'+s])
    P['hip'+s]=A;P['kn'+s]=k.E;P['an'+s]=k.W;P['toe'+s]=th}
  arm(s,o,qc){
    const J=this.J,P=this.P,r=this.r[s],sg=s==='L'?1:-1,W=this.space(o.in,v(o.wr))
    const c0=this.at('sp1',J['clav'+s]),d=W.clone().sub(this.at('sp1',J['sh'+s])).normalize().applyQuaternion(qc.clone().invert())
    const up=Math.max(0,d.y+.15)*24+(o.up||0),fw=d.z*(d.z>0?14:10)+(o.fw||0)
    const ql=qc.clone().multiply(euler(0,-fw*sg,up*sg));this.put('clav'+s,ql,c0,J['clav'+s])
    const A=this.at('clav'+s,J['sh'+s]),k=this.ik(A,W,r.lu,r.lf,this.dirIn(o.in,v(o.pole)))
    const qu=frame(k.E.clone().sub(A),k.n).multiply(r.fu),qf=frame(k.W.clone().sub(k.E),k.n).multiply(r.ff)
    const rel=ql.clone().invert().multiply(qu),tw=twist(rel,r.u.clone().normalize()),sw=rel.clone().multiply(tw.clone().invert())
    this.put('ua1'+s,ql.clone().multiply(sw).multiply(Q().slerp(tw,.4)),A,J['sh'+s]);this.put('ua2'+s,qu,A,J['sh'+s])
    const qh=o.pn?frame(o.hd?this.dirIn(o.in,v(o.hd)):k.W.clone().sub(k.E),this.dirIn(o.in,v(o.pn))).multiply(r.fh):qf
    const ht=twist(qf.clone().invert().multiply(qh),r.f.clone().normalize())
    this.put('la1'+s,qf.clone().multiply(Q().slerp(ht,.25)),k.E,J['el'+s]);this.put('la2'+s,qf.clone().multiply(Q().slerp(ht,.7)),k.E,J['el'+s])
    this.put('hand'+s,qh,k.W,J['wr'+s])
    const c=o.curl??.15,ax=r.curl,qa=qh.clone().multiply(Q().setFromAxisAngle(ax,sg*70*c*R)),h1=this.at('hand'+s,J['fa'+s]);this.put('fa'+s,qa,h1,J['fa'+s])
    const h2=this.at('fa'+s,J['fb'+s]);this.put('fb'+s,qa.clone().multiply(Q().setFromAxisAngle(ax,sg*95*c*R)),h2,J['fb'+s])
    P['sh'+s]=A;P['el'+s]=k.E;P['wr'+s]=k.W;P['fa'+s]=h1}
  heat(o){{const{pe,joelho,...z}=o;this.uni.uSpot.value.set(joelho?this.J.knL.y:.03,joelho?.115:.13,pe||joelho||0);o=z}{const u=Math.max(o.absu||0,o.abs||0),d=Math.max(o.absd||0,o.abs||0),m=Math.max(u,d);if(m){this.uni.uAb.value.set(u/m,d/m);const{absu,absd,...z}=o;o={...z,abs:m}}}this.goal.forEach(g=>g.fill(0));for(const k in o){const e=k.slice(-1),n=/[LR]/.test(e)?k.slice(0,-1):k,i=this.mus.indexOf(n);if(e!=='R')this.goal[0][i]=o[k];if(e!=='L')this.goal[1][i]=o[k]}}
  tick(k){for(let j=0;j<2;j++)for(let i=0;i<16;i++)this.w[j][i]+=(this.goal[j][i]-this.w[j][i])*k}
}
