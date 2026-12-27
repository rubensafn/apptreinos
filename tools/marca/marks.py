from let import word
import math,json
lerp=lambda a,b,t:a+(b-a)*t
T=math.tan(math.radians(14))
def poly(pts,sk=T):return 'M'+'L'.join(f'{x+(100-y)*sk:.2f} {y:.2f}' for x,y in pts)+'Z'
def curve(cmds,sk=T):
    o=''
    for c in cmds:
        o+=c[0]+' '.join(f'{x+(100-y)*sk:.2f} {y:.2f}' for x,y in c[1:])
    return o+'Z'
def acc(w,wd=(66,150),sk=(0,16),gap=6.5,e=1.25):
    k=len(w)-1;return word('any',[(c,{'wdth':lerp(*wd,(i/k)**e),'wght':900},lerp(*sk,i/k)) for i,c in enumerate(w)],gap)
K=.5523
def bowl(x,r,y0,y1,sk=T):
    h=(y1-y0)/2;m=y0+h
    return curve([('M',(x,y0)),('L',(x+r,y0)),('C',(x+r+h*K,y0),(x+r+h,m-h*K),(x+r+h,m)),('C',(x+r+h,m+h*K),(x+r+h*K,y1),(x+r,y1)),('L',(x,y1))],sk)
out={}
P,w=acc('PIQUE');out['arrW']=dict(p=[[d,'s'] for d in P],w=w+100*math.tan(math.radians(16))-2,h=116)
P,w=acc('ARCO');out['arcoW']=dict(p=[[d,'s'] for d in P],w=w+30,h=101)
# simbolo 1: P + quadros anteriores
g,gw=word('any',[('P',{'wdth':112,'wght':900},14)],0)
def sh(d,dx):
    import re;return f'<g transform="translate({dx} 0)">{d}</g>'
out['arrS']=dict(p=[[poly([(0,0),(8,0),(8,100),(0,100)]),'s'],[poly([(17,0),(34,0),(34,100),(17,100)]),'s'],[g[0],'a',43]],w=43+gw+25,h=100)
# simbolo 2: bloco + impulso
out['impS']=dict(p=[[poly([(0,0),(42,0),(42,100),(0,100)]),'s'],[bowl(52,14,0,64),'a']],w=52+14+32+25,h=100)
Q,qw=word('any',[(c,{'wdth':122,'wght':900},14) for c in 'IQUE'],6)
out['impW']=dict(p=[[poly([(0,0),(30,0),(30,100),(0,100)]),'s'],[bowl(37.5,16,0,64),'a']]+[[d,'s',99] for d in Q],w=99+qw+22,h=116)
# simbolo 3: rastro
bars=[(26,0,24,128),(12,38,62,104),(-4,76,100,80)]
out['rasS']=dict(p=[[poly([(a,y0),(b,y0),(b,y1),(a,y1)]),'a' if i==0 else 's',4] for i,(a,y0,y1,b) in enumerate(bars)],w=156,h=100)
R,rw=word('any',[(c,{'wdth':118,'wght':900},14) for c in 'PIQU'],6)
eb=[(0,0,25,118),(0,37.5,62.5,88),(0,75,100,58)]
out['rasW']=dict(p=[[d,'s'] for d in R]+[[poly([(a,y0),(b,y0),(b,y1),(a,y1)]),'a' if i==0 else 's',rw+11] for i,(a,y0,y1,b) in enumerate(eb)],w=rw+11+118+25,h=116)
def tri(a,b,g=9,wd=112):
    G,gw=word('any',[('P',{'wdth':wd,'wght':900},14)],0);x=a+g+b+g
    return dict(p=[[poly([(0,0),(a,0),(a,100),(0,100)]),'s'],[poly([(a+g,0),(a+g+b,0),(a+g+b,100),(a+g,100)]),'s'],[G[0],'a',x]],w=x+gw,h=100)
out['f1']=tri(13,21);out['f2']=tri(16,24,9);out['f3']=tri(18,27,10)
for k,wd in(('w1',118),('w2',130)):
    P,w=word('any',[(c,{'wdth':wd,'wght':900},14) for c in 'PIQUE'],6.5);out[k]=dict(p=[[d,'s'] for d in P],w=w,h=116)
P,w=word('any',[(c,{'wdth':118,'wght':900},14) for c in 'PIQUE'],6.5);out['lock']=dict(p=[[poly([(0,0),(16,0),(16,100),(0,100)]),'s'],[poly([(25,0),(49,0),(49,100),(25,100)]),'s']]+[[d,'a' if i==0 else 's',58] for i,d in enumerate(P)],w=58+w,h=116)
json.dump(out,open('marks.json','w'))
def svg(k,h,s='#fff',a='#7A6BFF'):
    m=out[k];return f'<svg viewBox="0 0 {m["w"]:.1f} {m["h"]}" height="{h}" style="overflow:visible">'+''.join(f'<path fill="{a if q[1]=="a" else s}" d="{q[0]}"'+(f' transform="translate({q[2]} 0)"' if len(q)>2 else '')+'/>' for q in m['p'])+'</svg>'
if __name__=='__main__':
    H='<body style="margin:0;background:#1b1c21;padding:36px;color:#999">'
    for k in('arrS','f1','f2','f3'):H+=f'<span style="display:inline-block;margin:0 60px 30px 0">{svg(k,170)}</span>{svg(k,30)}<br>'
    H+=svg('w1',120)+'<br><br>'+svg('w2',120)+'<br><br>'+svg('f2',110)+'<span style="display:inline-block;width:50px"></span>'+svg('w1',128);open('s.html','w').write(H)
