import json,base64,numpy as np
D='/home/claude/mh/makehuman/makehuman/data/'
V=[];F=[];g=''
for l in open(D+'3dobjs/base.obj'):
    p=l.split()
    if not p: continue
    if p[0]=='v': V.append([float(x) for x in p[1:4]])
    elif p[0]=='g': g=p[1]
    elif p[0]=='f': F.append((g,[int(x.split('/')[0])-1 for x in p[1:]]))
V=np.array(V)
def tgt(f,w):
    for l in open(D+'targets/macrodetails/'+f):
        p=l.split()
        if len(p)==4 and p[0]!='#': V[int(p[0])]+=w*np.array([float(x) for x in p[1:]])
tgt('caucasian-male-young.target',1)
tgt('universal-male-young-maxmuscle-averageweight.target',.95)
tgt('universal-male-young-averagemuscle-averageweight.target',.05)
sk=json.load(open(D+'rigs/default.mhskel'));W=json.load(open(D+'rigs/default_weights.mhw'))['weights']
J=lambda n:V[sk['joints'][n]].mean(0)
H=lambda b:J(sk['bones'][b]['head']);T=lambda b:J(sk['bones'][b]['tail'])
bones=['pelvis','sp5','sp4','sp3','sp2','sp1','neck','head']+[b+s for s in 'LR' for b in ['clav','ua1','ua2','la1','la2','hand','fa','fb','ul1','ul2','ll1','ll2','foot','toe']]
idx={b:i for i,b in enumerate(bones)}
def mp(b):
    s=b[-1] if b[-2:] in('.L','.R') else ''
    n=b[:-2] if s else b
    if n in('root','pelvis'):return 'pelvis'
    if n.startswith('spine0'):return 'sp'+n[-1]
    if n=='breast':return 'sp2'
    if n.startswith('neck'):return 'neck'
    if n in('clavicle','shoulder01'):return 'clav'+s
    for a,c in(('upperarm','ua'),('lowerarm','la'),('upperleg','ul'),('lowerleg','ll')):
        if n.startswith(a):return c+n[-1]+s
    if n=='wrist' or n.startswith('metacarpal') or n.startswith('finger1'):return 'hand'+s
    if n.startswith('finger'):return ('fa' if n.endswith('-1') else 'fb')+s
    if n=='foot':return 'foot'+s
    if n.startswith('toe'):return 'toe'+s
    return 'head'
N=len(V);M=np.zeros((N,len(bones)))
for b,ws in W.items():
    for i,w in ws: M[i,idx[mp(b)]]+=w
keep=[f for g,f in F if g in('body','helper-l-eye','helper-r-eye')]
eye=set(i for g,f in F if g in('helper-l-eye','helper-r-eye') for i in f)
used=sorted(set(i for f in keep for i in f));re={v:i for i,v in enumerate(used)}
tri=[]
for f in keep:
    q=[re[i] for i in f];tri+= [q[0],q[1],q[2]]
    if len(q)==4 and q[3]!=q[0]:tri+=[q[0],q[2],q[3]]
ground=V[used,1].min();S=.1
P=(V[used]-[0,ground,0])*S
# escala p/ 1.78 m
k=1.78/P[:,1].max();P*=k
JP=lambda b,t=0:(( (T(b) if t else H(b))-np.array([0,ground,0]))*S*k).round(4).tolist()
Mu=M[used];o=np.argsort(-Mu,1)[:,:4];w=np.take_along_axis(Mu,o,1);w/=np.maximum(w.sum(1,keepdims=True),1e-9)
wi=np.round(w*255).astype(int);wi[:,0]+=255-wi.sum(1)
j={'pelvis':JP('spine05'),'root':JP('root'),'neck':JP('neck01'),'head':JP('head'),'headT':JP('head',1)}
for n in '54321': j['sp'+n]=JP('spine0'+n)
for s in 'LR':
    e='.'+s
    for a,b in(('clav','clavicle'),('sh','upperarm01'),('ua2','upperarm02'),('el','lowerarm01'),('la2','lowerarm02'),('wr','wrist'),('fa','finger3-1'),('fb','finger3-2'),('hip','upperleg01'),('ul2','upperleg02'),('kn','lowerleg01'),('ll2','lowerleg02'),('an','foot'),('toe','toe3-1')): j[a+s]=JP(b+e)
    j['fe'+s]=JP('finger3-3'+e,1);j['toeT'+s]=JP('toe3-3'+e,1);j['f2'+s]=JP('finger2-1'+e);j['f5'+s]=JP('finger5-1'+e)
np.savez('build/body.npz',P=P,tri=np.array(tri),M=Mu)
b64=lambda a:base64.b64encode(a.tobytes()).decode()
# mascaras musculares ------------------------------------------------
nrm=np.zeros_like(P);t=np.array(tri).reshape(-1,3)
fn=np.cross(P[t[:,1]]-P[t[:,0]],P[t[:,2]]-P[t[:,0]])
for i in range(3):np.add.at(nrm,t[:,i],fn)
nrm/=np.linalg.norm(nrm,axis=1,keepdims=True)+1e-12
x,y,z=P.T;ax=abs(x);nx=nrm[:,0]*np.sign(x);nz=nrm[:,2]
ss=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
band=lambda v,a,b,s:ss(a-s,a+s,v)*(1-ss(b-s,b+s,v))
B=lambda *n:Mu[:,[idx[q] for q in n]].sum(1)
torso=B('pelvis','sp5','sp4','sp3','sp2','sp1');leg=B('ul1L','ul2L','ul1R','ul2R');shin=B('ll1L','ll2L','ll1R','ll2R')
clav=B('clavL','clavR');ua=B('ua1L','ua2L','ua1R','ua2R')
hip=j['hipL'];kn=j['knL'];an=j['anL'];sh=j['shL'];rt=j['root'][1]
legx=lambda yy:np.interp(yy,[an[1],kn[1],hip[1]],[an[0],kn[0],hip[0]])
lx=ax-legx(y)
ribs=j['sp2'][1]
m={
'abs':(torso+leg*.6)*ss(.1,.6,nz)*(1-ss(.055,.085,ax))*band(y,rt+.0,ribs+.085,.03),
'obl':(torso)*ss(.06,.1,ax)*ss(-.35,.15,nz)*band(y,rt+.05,ribs+.06,.03)*(1-ua),
'flex':(torso+leg).clip(0,1)*ss(-.1,.4,nz)*band(ax,.045,.14,.02)*band(y,hip[1]-.12,hip[1]+.075,.035),
'quad':leg*ss(-.15,.35,nz+.35*nx)*band(y,kn[1]+.05,hip[1]-.07,.035),
'ham':leg*ss(.05,.5,-nz)*band(y,kn[1]+.05,hip[1]-.12,.035),
'glu':(torso+leg).clip(0,1)*ss(-.05,.4,-nz+.25*nx)*band(y,hip[1]-.09,hip[1]+.10,.03),
'calf':shin*ss(-.1,.35,-nz+.2*abs(nx))*band(y,an[1]+.13,kn[1]-.03,.045),
'add':leg*ss(.1,.6,-nx)*band(y,kn[1]+.14,hip[1]-.04,.04),
'delt':(ua+clav).clip(0,1)*np.exp(-((np.linalg.norm(np.c_[ax,y,z]-(np.array(sh)+[.015,.0,0]),axis=1)/.085)**4))*ss(-.2,.3,nx+.4*nrm[:,1]),
'chest':(torso+clav).clip(0,1)*ss(.1,.5,nz)*band(y,ribs+.075,sh[1]-.01,.025)*band(ax,.012,.17,.012)*(1-ua),
'lat':(torso+clav).clip(0,1)*ss(-.05,.4,-nz+.3*nx)*band(y,j['sp4'][1]+.02,sh[1]-.08,.04)*ss(.035,.07,ax)*(1-ua),
'low':torso*ss(.15,.6,-nz)*(1-ss(.05,.08,ax))*band(y,rt+.05,ribs+.02,.04),
'tri':ua*ss(0,.5,-nz)*band(y,j['elL'][1]+.05,sh[1]-.05,.03),
'bic':ua*ss(0,.5,nz)*band(y,j['elL'][1]+.04,sh[1]-.05,.03),
'tib':shin*ss(.05,.5,nz+.3*nx)*band(y,an[1]+.1,kn[1]-.07,.04),
}
m['trap']=((torso+clav).clip(0,1)+B('neck')).clip(0,1)*band(y,sh[1]-.16,j['head'][1]+.02,.04)*(1-ss(.10,.17,ax))*ss(-.25,.35,-nz+.7*nrm[:,1]+.8*nx*(B('neck')>.3))
names=list(m);A=np.stack([m[n] for n in names],1)
# suavizar
adj=np.concatenate([t[:,[0,1]],t[:,[1,2]],t[:,[2,0]]]);adj=np.concatenate([adj,adj[:,::-1]])
deg=np.bincount(adj[:,0],minlength=len(P))[:,None]
for _ in range(3):
    s=np.zeros_like(A);np.add.at(s,adj[:,0],A[adj[:,1]]);A=.5*A+.5*s/np.maximum(deg,1)
pmin=P.min(0);pr=np.ptp(P,axis=0)
out={'n':len(P),'min':pmin.tolist(),'range':pr.tolist(),'bones':bones,'muscles':names,'joints':j,
'pos':b64(np.round((P-pmin)/pr*65535).astype('<u2')),'idx':b64(np.array(tri).astype('<u2')),
'si':b64(o.astype('u1')),'sw':b64(wi.astype('u1')),'mu':b64(np.round(A.clip(0,1)*255).astype('u1'))}
json.dump(out,open('body.json','w'))
import os;print(len(P),len(tri)//3,os.path.getsize('body.json'));print(json.dumps(j))
