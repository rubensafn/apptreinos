// Palco: luz, chão, aparelhos, câmera e a marcação do ângulo.
import * as T from 'three'
import {Body,poseAt} from './rig.js'
const R=Math.PI/180
export class Stage{
  constructor(data,canvas){
    this.r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:false})
    this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.shadowMap.enabled=true;this.r.shadowMap.type=T.PCFSoftShadowMap
    this.r.toneMapping=T.ACESFilmicToneMapping;this.r.toneMappingExposure=1.02
    const s=this.s=new T.Scene();this.c=new T.PerspectiveCamera(26,1,.1,40)
    s.add(new T.HemisphereLight('#ececff','#1b1b26',.95))
    const k=new T.DirectionalLight('#fffaf5',3);k.position.set(-2.2,4.2,2.6);k.castShadow=true;k.shadow.mapSize.set(1024,1024);k.shadow.radius=5;k.shadow.normalBias=.02;k.shadow.bias=-.0004
    Object.assign(k.shadow.camera,{left:-1.7,right:1.7,top:1.9,bottom:-1.4,near:1,far:9});s.add(k);this.key=k;s.add(k.target);this.rims=[]
    for(const[c,i,a]of[['#8c46ff',7.5,152],['#ddc9ff',3.2,-140]]){const l=new T.DirectionalLight(c,i);s.add(l);this.rims.push([l,a])}
    const fl=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShadowMaterial({color:'#000',opacity:.6}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl)
    this.g=new T.Group();s.add(this.g)
    this.b=new Body(data);this.g.add(this.b.mesh)
    this.pr={};this.props();this.a={yaw:0,pit:10,yawT:0,pitT:10,zoom:1};this.t=0;this.look=new T.Vector3(0,.8,0);this.size=2;this.shift=0}
  props(){
    const M=(c,r=.7,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}),add=(n,...o)=>{const g=new T.Group();if(o.length)g.add(...o);g.visible=false;g.traverse(x=>{if(x.isMesh)x.castShadow=x.receiveShadow=true});this.g.add(g);this.pr[n]=g;return g}
    const box=(x,y,z,m,p)=>{const b=new T.Mesh(new T.BoxGeometry(x,y,z),m);b.position.set(...p);return b}
    const cyl=(r,h,m,p,rx=0,rz=0)=>{const b=new T.Mesh(new T.CylinderGeometry(r,r,h,40),m);b.position.set(...p);b.rotation.set(rx,0,rz);return b}
    const mat=M('#1d1c1e',.95),dark=M('#2a2a2d',.5,.3),pad=M('#3a3839',.7),steel=M('#a5a3a3',.35,.7),black=M('#111113',.5),roxo=M('#7a35ee',.42,.15)/* peso sempre em roxo, pra bater o olho e saber que tem carga */
    const flat=(n,w,l,z)=>add(n,box(w,.012,l,mat,[0,-.004,z]))
    add('step',box(.62,.46,.42,pad,[0,.23,.33]))
    add('backwall',box(1.7,2.25,.06,M('#33343c',.95),[0,1.125,-.205])).children[0].castShadow=false
    add('flatbench',box(.3,.08,1.25,pad,[0,.42,-.2]),box(.06,.38,.06,steel,[0,.19,-.7]),box(.06,.38,.06,steel,[0,.19,.3]),box(.42,.04,.06,steel,[0,.02,-.7]),box(.42,.04,.06,steel,[0,.02,.3]))
    add('seat',box(.38,.08,.36,pad,[0,.425,-.02]),box(.08,.38,.08,steel,[0,.19,-.02]),box(.4,.04,.4,dark,[0,.02,-.02]),box(.5,.09,.12,pad,[0,.71,.27]),box(.05,.66,.05,steel,[0,.33,.33]))
    add('box',box(.46,.44,.42,pad,[0,.22,-.07]))
    const db=add('db');this.db=[0,1].map(()=>{const g=new T.Group(),rod=cyl(.014,.2,steel,[0,0,0]);g.add(rod,...[-1,1].flatMap(q=>[cyl(.052,.05,roxo,[0,q*.085,0]),cyl(.044,.02,dark,[0,q*.118,0])]));g.traverse(x=>{if(x.isMesh)x.castShadow=true});db.add(g);return g})
    const bd=add('band');this.band=[0,1].map(()=>{const c=new T.Mesh(new T.CylinderGeometry(.008,.008,1,10),M('#8c46ff',.6));c.castShadow=true;bd.add(c);return c})
    flat('mat',.72,1.75,0);flat('long',.72,2.15,-.05);flat('wide',1.5,1.15,-.24)
    add('bench',box(.42,.07,1.0*.42,pad,[0,.425,-.78]),...[-1,1].flatMap(x=>[-1,1].map(z=>box(.035,.39,.035,steel,[x*.17,.195,-.78+z*.16]))))
    /* barra, peso no peito, máquinas e apoios: os que seguem o corpo são posicionados no draw */
    const anil=(x,r,h=.034)=>cyl(r,h,dark,[x,0,0],0,Math.PI/2)
    add('barra',cyl(.014,1.7,steel,[0,0,0],0,Math.PI/2),...[-1,1].flatMap(q=>[cyl(.2,.034,roxo,[q*.66,0,0],0,Math.PI/2),anil(q*.7,.2),cyl(.03,.03,steel,[q*.735,0,0],0,Math.PI/2)]))
    {const a=new T.Mesh(new T.TorusGeometry(.052,.013,14,40),steel);a.position.y=.0;const q=new T.Mesh(new T.SphereGeometry(.088,32,24),roxo);q.position.y=-.115;add('gob',a,q)}
    add('cunha',...[-1,1].map(q=>cyl(.1,.06,dark,[q*.13,.03,.03])))
    add('degrau',box(.5,.09,.2,pad,[0,.045,.17]))
    add('apoio',cyl(.02,1.5,steel,[.42,.75,.42]),box(.3,.03,.3,dark,[.42,.015,.42]))
    add('cadeira',box(.44,.09,.44,pad,[0,.54,.02]),(()=>{const b=box(.4,.72,.07,pad,[0,.95,-.245]);b.rotation.x=-.17;return b})(),box(.07,.5,.07,steel,[0,.25,-.1]),box(.5,.04,.07,steel,[0,.02,-.3]),box(.5,.04,.07,steel,[0,.02,.2]),box(.07,.04,.55,steel,[0,.02,-.05]))
    add('mesa',box(.38,.08,1.1,pad,[0,.475,.13]),box(.06,.43,.06,steel,[0,.215,-.2]),box(.06,.43,.06,steel,[0,.215,.5]),box(.44,.04,.06,steel,[0,.02,-.2]),box(.44,.04,.06,steel,[0,.02,.5]))
    const al=add('almof');this.almof=[0,1].map(()=>{const b=box(.05,.13,.2,pad,[0,0,0]);b.castShadow=true;al.add(b);return b})
    const rl=add('rolete');this.rolo=cyl(.045,.42,pad,[0,0,0],0,Math.PI/2);this.braco=cyl(.016,1,steel,[0,0,0]);rl.add(this.rolo,this.braco)
    {const a=32*R,hk=add('hack'),base=new T.Group();base.rotation.x=-a;base.position.set(0,.35,.44);const pf=box(.66,.05,.42,dark,[0,-.1,.05]);base.add(pf,...[-1,1].map(q=>box(.05,1.75,.05,steel,[q*.3,.72,-.4])));hk.add(base,box(.7,.05,1.3,dark,[0,.025,-.1]),box(.06,.3,.06,steel,[-.3,.15,.36]),box(.06,.3,.06,steel,[.3,.15,.36]))
     const c=this.carro=new T.Group();c.add(box(.42,.82,.07,pad,[0,.27,-.145]),...[-1,1].flatMap(q=>[box(.11,.08,.24,pad,[q*.15,.575,-.03]),cyl(.18,.07,roxo,[q*.42,.1,-.18],0,Math.PI/2)]),box(.84,.05,.05,steel,[0,.1,-.2]));c.rotation.x=-a;hk.add(c);hk.traverse(x=>{if(x.isMesh)x.castShadow=x.receiveShadow=true})}
    const wm=M('#33343c',.95);wm.transparent=true;this.wm=wm;add('wall',box(1.7,2.25,.06,wm,[0,1.125,.455])).children[0].castShadow=false
    const rim=new T.Mesh(new T.TorusGeometry(.165,.022,16,56),black),disc=cyl(.16,.03,dark,[0,0,0],Math.PI/2),hub=cyl(.04,.036,steel,[0,0,0],Math.PI/2)
    const pl=add('plate',rim,disc,hub);pl.position.set(0,.785,-.41)
    const cab=add('cable',box(.09,2.2,.09,dark,[0,1.1,1.05]),box(.7,.05,.5,dark,[0,.025,1.05]),box(.07,.07,.42,dark,[0,2.16,.88]),cyl(.055,.035,steel,[0,2.08,.7],0,Math.PI/2),
      ...[0,1,2,3,4,5].map(i=>box(.34,.055,.13,i<3?steel:black,[0,.42-i*.065+.0,1.17])))
    this.cab=cab;const ro=this.pr.rope=new T.Group();this.g.add(ro);const line=(r,m)=>{const c=new T.Mesh(new T.CylinderGeometry(r,r,1,12),m);c.castShadow=true;ro.add(c);return c}
    this.rope=[line(.005,steel),line(.013,pad),line(.013,pad)];this.knob=[0,1].map(()=>{const k=new T.Mesh(new T.SphereGeometry(.026,16,12),black);ro.add(k);return k})}
  between(m,a,b){const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
  load(ex,snap){this.ex=ex;for(const n in this.pr)this.pr[n].visible=ex.props.includes(n)||(n==='rope'&&ex.props.includes('cable'));const cb=ex.cable||{p:[0,2.08,.7],yaw:0};{const y=cb.yaw*R,c=this.cab;c.rotation.y=y;c.position.set(cb.p[0]-Math.sin(y)*.7,0,cb.p[2]-Math.cos(y)*.7);c.scale.y=1};this.b.heat(ex.hot);this.g.scale.x=1;this.alcance(ex)
    this.a.yawT=ex.cam[0];this.a.pitT=ex.cam[1];this.a.zoom=1;this.t=0
    if(snap){this.a.yaw=this.a.yawT;this.a.pit=this.a.pitT;this.look.set(...ex.look);this.size=ex.size;this.b.tick(1)}}
  // quanto o corpo se afasta do centro durante o movimento inteiro: serve pra caber na largura em qualquer ângulo
  alcance(ex){let m=.3;if(ex.poses||ex.cues)for(let i=0;i<10;i++){this.b.pose(poseAt(ex,i/10));for(const n in this.b.P){const p=this.b.P[n];if(Math.abs(p.y-ex.look[1])<ex.size*.62)m=Math.max(m,Math.hypot(p.x-ex.look[0],p.z-ex.look[2]))}}this.rh=m}
  view(y,p){let d=(y-this.a.yaw)%360;if(d>180)d-=360;if(d<-180)d+=360;this.a.yawT=this.a.yaw+d;this.a.pitT=p}
  resize(w,h){this.w=w;this.h=h;this.r.setSize(w,h,false);this.c.aspect=w/h;this.c.updateProjectionMatrix()}
  draw(dt=0){const ex=this.ex,a=this.a,k=dt?1-Math.exp(-dt*7):1
    a.yaw+=(a.yawT-a.yaw)*k;a.pit+=(a.pitT-a.pit)*k;this.look.lerp(new T.Vector3(...ex.look),k);this.size+=(ex.size-this.size)*k;this.b.tick(dt?1-Math.exp(-dt*5):1)
    const o=poseAt(ex,this.t);this.b.pose(o)
    const P=this.b.P
    if(ex.props.includes('cable')){const c=ex.cable||{},h=n=>P['fa'+n].clone(),top=new T.Vector3(...(c.p||[0,2.08,.7]));top.y=2.03;const use=c.h||'LR',A=h(use[0]),B=h(use[1]||use[0]),mid=A.clone().lerp(B,.5)
      if(c.bar){const d=A.clone().sub(B).setLength(.1);this.between(this.rope[1],A.clone().add(d),B.clone().sub(d));this.between(this.rope[0],mid,top);this.rope[2].visible=false;this.knob.forEach(k=>k.visible=false)}
      else{const j=mid.clone().add(top.clone().sub(mid).setLength(c.short||.24));this.between(this.rope[0],j,top);[A,B].forEach((p,i)=>{const e=p.clone().add(p.clone().sub(j).setLength(.07));this.rope[i+1].visible=this.knob[i].visible=!!use[i];this.between(this.rope[i+1],e,j);this.knob[i].position.copy(e)})}}
    if(ex.props.includes('db'))['L','R'].forEach((s,i)=>{const m=this.b.B['hand'+s],ax=this.b.r[s].curl.clone().transformDirection(m),n=this.b.r[s].pn.clone().transformDirection(m);this.db[i].visible=!ex.mao||ex.mao===s;this.db[i].position.copy(P['fa'+s]).addScaledVector(n,.028);this.db[i].quaternion.setFromUnitVectors(new T.Vector3(0,1,0),ax)})
    const tem=n=>ex.props.includes(n),meio=(a,b)=>P[a].clone().lerp(P[b],.5)
    if(tem('barra')){const g=this.pr.barra;if(ex.barra==='costas'){g.position.copy(this.b.at('sp1',new T.Vector3(0,this.b.J.shL.y+.03,this.b.J.shL.z-.085)))}else{const n=this.b.r.L.pn.clone().transformDirection(this.b.B.handL);g.position.copy(meio('faL','faR')).addScaledVector(n,.028)}}
    if(tem('gob')){const g=this.pr.gob;g.position.copy(meio('faL','faR'));g.quaternion.setFromRotationMatrix(this.b.B.sp1)}
    if(tem('almof'))['L','R'].forEach((s,i)=>{const k=P['kn'+s];this.almof[i].position.set(k.x-(i?-1:1)*.085,k.y,k.z-.06)})
    if(tem('rolete')){const k=meio('knL','knR'),a=meio('anL','anR'),d=a.clone().sub(k).normalize(),n=new T.Vector3(0,-d.z,d.y).multiplyScalar(ex.rol*-.1);this.rolo.position.copy(a).addScaledVector(d,-.05).add(n);const q=this.rolo.position.clone();q.x=.25;k.x=.25;this.between(this.braco,k,q)}
    if(tem('hack'))this.carro.position.set(0,o.pel[1],o.pel[2])
    if(ex.props.includes('band')){const f=n=>P['toe'+n].clone().lerp(P['an'+n],.12);if(ex.band==='feet')[1,-1].forEach((k,i)=>this.between(this.band[i],f('L').add(new T.Vector3(0,.022*k,.012*k)),f('R').add(new T.Vector3(0,.022*k,.012*k))));else{const b=P.toeL.clone();['L','R'].forEach((s,i)=>this.between(this.band[i],P['fa'+s].clone(),b.clone().add(new T.Vector3(i?-.045:.045,0,.02))))}}
    // distância para caber na largura e na altura
    const I=this.ins,iw=I?Math.max(60,this.w-I.l-I.r):this.w,ih=I?Math.max(60,this.h-I.t-I.b):this.h;this.c.aspect=iw/ih
    const fv=Math.tan(this.c.fov*R/2),d=(I?Math.max(this.size*1.1/2/fv,this.rh*1.14/fv/this.c.aspect):this.size*(this.pad||1.22)/2/fv/Math.min(1,this.c.aspect*(this.fit||1.02)))/a.zoom,y=a.yaw*R,p=a.pit*R
    this.c.position.set(this.look.x*this.g.scale.x+Math.sin(y)*Math.cos(p)*d,this.look.y+Math.sin(p)*d,this.look.z+Math.cos(y)*Math.cos(p)*d)
    this.c.up.set(0,1,0);this.c.lookAt(this.look.x*this.g.scale.x,this.look.y,this.look.z);if(I)this.c.setViewOffset(iw,ih,-I.l,-I.t,this.w,this.h);else if(this.low)this.c.setViewOffset(this.w,this.h,0,this.h*this.low,this.w,this.h);else this.c.clearViewOffset()
    // some com a parede quando a câmera passa por trás dela
    if(ex.props.includes('wall'))this.wm.opacity=this.c.position.z<.5?1:.22
    if(ex.props.includes('backwall'))this.pr.backwall.visible=this.c.position.z>-.2
    {for(const[l,o]of this.rims){const q=(a.yaw+o)*R;l.position.set(Math.sin(q)*3,.75,Math.cos(q)*3)}const ly=(a.yaw-42)*R;this.key.position.set(Math.sin(ly)*3.2,4.1,Math.cos(ly)*3.2)}
    this.r.render(this.s,this.c);this.roll=o.roll||0;this.o=o}
  proj(p){const q=p.clone();q.x*=this.g.scale.x;q.project(this.c);return[(q.x+1)/2*this.w,(1-q.y)/2*this.h]}
  angle(){const g=this.ex.ang,P=this.b.P
    if(!g||g.none)return null
    if(g.roll||g.tw||g.neck)return{deg:Math.abs(Math.round(g.neck?this.o.neck[2]:g.tw?this.o.spine[2]:this.roll)),l:g.l}
    const[A,B,C]=g.p.map(n=>P[n]),u=A.clone().sub(B),w=C.clone().sub(B),r=Math.min(.17,u.length()*.6,w.length()*.6),deg=Math.round(u.angleTo(w)/R),pts=[]
    const un=u.normalize(),wn=w.normalize(),an=un.angleTo(wn),s=Math.sin(an)||1e-4
    for(let i=0;i<=20;i++){const t=i/20;pts.push(this.proj(B.clone().addScaledVector(un,r*Math.sin((1-t)*an)/s).addScaledVector(wn,r*Math.sin(t*an)/s)))}
    const md=B.clone().addScaledVector(un.clone().add(wn).normalize(),r*1.9)
    return{deg,l:g.l,c:this.proj(B),a:this.proj(B.clone().addScaledVector(un,r*1.35)),b:this.proj(B.clone().addScaledVector(wn,r*1.35)),pts,m:this.proj(md)}}
}
