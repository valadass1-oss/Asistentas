"""Tekstūrų gamyba. Šaltinis: CC0 (Poly Haven) mediena ir audiniai + procedūriniai raštai.
Naudojimas: python3 teksturos.py <aplankas su *.webp šaltiniais> <išvesties aplankas>"""
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw
SRC, OUT = sys.argv[1], sys.argv[2]
rng = np.random.default_rng(11)
def rd(n): return np.asarray(Image.open(f'{SRC}/{n}').convert('RGB')).astype(np.float32)/255
def lin(c): return np.where(c<=.04045, c/12.92, ((c+.055)/1.055)**2.4)
def srgb(c): c=np.clip(c,0,1); return np.where(c<=.0031308, c*12.92, 1.055*c**(1/2.4)-.055)
def hexc(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)],np.float32)/255
def save(a,n,q=86): Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).save(f'{OUT}/{n}.webp',quality=q,method=6)
def noise(sh,cells,oct=4,pers=.5):
    """periodinis triukšmas; cells=(eilutės,stulpeliai)"""
    H,W=sh; out=np.zeros(sh,np.float32); amp=1; tot=0; cy,cx=cells
    for o in range(oct):
        g=rng.random((cy,cx)).astype(np.float32); y=np.arange(H)*cy/H; x=np.arange(W)*cx/W
        yi=y.astype(int); xi=x.astype(int); fy=y-yi; fx=x-xi; fy=fy*fy*(3-2*fy); fx=fx*fx*(3-2*fx)
        a=g[yi%cy][:,xi%cx]; b=g[yi%cy][:,(xi+1)%cx]; c=g[(yi+1)%cy][:,xi%cx]; d=g[(yi+1)%cy][:,(xi+1)%cx]
        out+=amp*((a*(1-fx)+b*fx)*(1-fy)[:,None]+(c*(1-fx)+d*fx)*fy[:,None]); tot+=amp; amp*=pers; cy*=2; cx*=2
    return out/tot
def normal(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k
    n=np.dstack([-dx,dy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True); return n*.5+.5
def grade(a,avg,con=1.,sat=1.):
    """perspalvina: išlaiko raštą, bet vidutinė spalva = avg"""
    l=lin(a); m=l.mean((0,1)); r=l/m; g=r.mean(2,keepdims=True); r=(g+(r-g)*sat); r=np.maximum(r,.02)**con; return srgb(r/r.mean((0,1))*lin(hexc(avg)))
# mediena
oak=rd('wall.oak.0.c.webp'); wal=rd('wall.walnut.0.c.webp')
save(grade(oak,'#BE9468',1.25,.7),'azuolas',88); save(grade(wal,'#6A4731',1.35,.9),'riesutas',88)
Image.open(f'{SRC}/wall.oak.0.n.webp').save(f'{OUT}/azuolas_n.webp',quality=80)
# eglutės parketas: lentelė 12×48 cm, periodas 1,92 m
N=2048; w=128; L=4; per=2*L; cells=N//w; col=np.zeros((N,N,3),np.float32); hei=np.zeros((N,N),np.float32)
og=lin(oak); og=og/og.mean((0,1)); og=np.concatenate([og,og[::-1]],0); gn=noise((1024,512),(6,40),4); 
tones={}
def plank(key):
    if key not in tones:
        x=rng.integers(0,512-w); y=rng.integers(0,512); fl=rng.random()<.5
        p=np.roll(og,-y,0)[:L*w,x:x+w]; p=p[:, ::-1] if fl else p
        t=1+rng.normal(0,.15); hue=np.array([1+rng.normal(0,.025),1,1-rng.normal(0,.035)])
        p=np.maximum(p,.05)**1.5*t*hue
        yy=np.minimum(np.arange(L*w),np.arange(L*w)[::-1])[:,None]; xx=np.minimum(np.arange(w),np.arange(w)[::-1])[None]
        e=np.minimum(yy,xx); b=np.clip(e/3.5,0,1); tones[key]=(p*(0.42+.58*np.clip((e+.5)/2,0,1))[...,None],b+ (p.mean(2)-1)*.05)
    return tones[key]
for j in range(cells):
    for i in range(cells):
        t=(i-j)%per
        if t<L: # horizontali
            i0=(i-t)%cells; p,b=plank(('h',i0,j)); P=np.rot90(p); Bb=np.rot90(b); a=P[:,t*w:(t+1)*w]; c=Bb[:,t*w:(t+1)*w]
        else:
            k=(i-j-L)%per; # stulpelyje i, eilutės pradžia
            r=(per-1-t); j0=(j-r)%cells; p,b=plank(('v',i,j0)); a=p[r*w:(r+1)*w]; c=b[r*w:(r+1)*w]
        col[j*w:(j+1)*w,i*w:(i+1)*w]=a; hei[j*w:(j+1)*w,i*w:(i+1)*w]=c
save(srgb(col/col.mean((0,1))*lin(hexc('#B08860'))),'grindys',80)
save(np.asarray(Image.fromarray((normal(hei,1.1)*255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS))/255.,'grindys_n',78)
# kalkinis tinkas: minkšti debesys + teptuko eiga
def tinkas(avg,n,k):
    a=noise((512,512),(3,3),5,.55); b=noise((512,512),(5,14),4); c=noise((512,512),(16,5),4); v=(a-.5)*1.0+(b-.5)*.45+(c-.5)*.45
    save(srgb(lin(hexc(avg))*(1+v*k)[...,None]),n,82); return v
tinkas('#E9DECC','siena',.17); v=tinkas('#B8795C','molis',.34)
save(normal(noise((512,512),(10,10),5,.6),5.),'tinkas_n',76)
# teracas
T=1024; im=Image.new('RGB',(T*2,T*2),(222,213,200)); d=ImageDraw.Draw(im)
pal=[(178,120,92),(120,98,78),(92,104,82),(244,238,228),(203,170,128),(64,58,52),(232,220,200),(196,186,172)]
for _ in range(5200):
    x,y=rng.integers(0,T*2,2); r=min(3+rng.exponential(9),40); k=rng.integers(5,9); an=np.sort(rng.random(k))*6.283; rr=r*(.6+.6*rng.random(k)); c=pal[rng.integers(0,len(pal))]
    for ox in(-T*2,0,T*2):
        for oy in(-T*2,0,T*2):
            if -50<x+ox<T*2+50 and -50<y+oy<T*2+50: d.polygon([(x+ox+np.cos(a)*q,y+oy+np.sin(a)*q) for a,q in zip(an,rr)],fill=c)
save(np.asarray(im.resize((T,T),Image.LANCZOS))/255.,'teracas',82)
# rankų darbo glazūruotos plytelės: 6×18 cm stačios, 12×6 vnt. = 0,72×1,08 m
W,H=768,1152; nx,ny=12,6; pw,ph=W//nx,H//ny; c=np.zeros((H,W,3),np.float32); h=np.zeros((H,W),np.float32); ro=np.zeros((H,W),np.float32)
yy,xx=np.mgrid[0:ph,0:pw]; e=np.minimum(np.minimum(xx,pw-1-xx),np.minimum(yy,ph-1-yy)); m=np.clip((e-1.2)/1.5,0,1)
for i in range(nx):
    for j in range(ny):
        t=lin(hexc('#D9CBAE'))*(1+rng.normal(0,.10))*np.array([1+rng.normal(0,.025),1,1-rng.normal(0,.05)]); nz=noise((ph,pw),(3,2),3); gx,gy=rng.normal(0,.045,2)
        tl=t*(1+(nz-.5)*.30)[...,None]*(1-.18*np.exp(-e/3.))[...,None]; g=lin(hexc('#CBBFA8'))
        c[j*ph:(j+1)*ph,i*pw:(i+1)*pw]=tl*m[...,None]+g*(1-m[...,None])
        h[j*ph:(j+1)*ph,i*pw:(i+1)*pw]=np.clip(e/5,0,1)*3+nz*5+xx*gx+yy*gy*.6; ro[j*ph:(j+1)*ph,i*pw:(i+1)*pw]=.16+.6*(1-m)
save(srgb(c),'plyteles',84); hs=(h+np.roll(h,1,0)+np.roll(h,-1,0)+np.roll(h,1,1)+np.roll(h,-1,1)+np.roll(h,(1,1),(0,1))+np.roll(h,(-1,-1),(0,1)))/7; save(normal(hs,.42),'plyteles_n',84)
# ąžuolo juostelės (rifliuotas skydas): 4 juostelės = 12 cm
W,H=256,1024; x=(np.arange(W)%64)/64.; prof=np.sqrt(np.clip(1-((x-.5)/.40)**2,0,1)); g=np.clip((x-.06)/.05,0,1)*np.clip((.94-x)/.05,0,1)
og2=np.asarray(Image.fromarray((np.clip(grade(oak,'#BE9468',1.3,.7),0,1)*255).astype(np.uint8)).resize((512,1024)).crop((100,0,356,1024)))/255.
sh=(.10+.90*np.clip(prof*1.25,0,1)*g)[None,:,None]; sh=np.repeat(sh,H,0); tone=np.repeat(1+rng.normal(0,.07,4),64)[None,:,None]
save(srgb(lin(og2)*sh*tone),'juosteles',86); save(normal(np.repeat((prof*g*24)[None],H,0),.8),'juosteles_n',88)
# audiniai: šviesumo raštas, dažomas spalva
def audinys(src,n,sz=512,con=1.):
    a=Image.open(f'{SRC}/{src}').convert('L').resize((sz,sz),Image.LANCZOS); a=np.asarray(a).astype(np.float32)/255; a=lin(a); a=a/a.mean(); a=np.maximum(a,.05)**con; save(srgb(np.repeat((a*.72)[...,None],3,2)),n,80)
audinys('fabric.linen.0.c.webp','linas',512,3.); Image.open(f'{SRC}/fabric.linen.0.n.webp').resize((512,512)).save(f'{OUT}/linas_n.webp',quality=78)
audinys('floor.carpet-wool.0.c.webp','vilna',512,1.2); Image.open(f'{SRC}/floor.carpet-wool.0.n.webp').resize((512,512)).save(f'{OUT}/vilna_n.webp',quality=78)
# buklė: kilpelės
B0=512; pts=rng.random((2600,2))*B0; hb=np.zeros((B0,B0),np.float32); yy,xx=np.mgrid[-9:10,-9:10]; bl=np.clip(1-np.hypot(xx,yy)/9,0,1)**.7
for (py,px) in pts.astype(int):
    ys=(np.arange(-9,10)+py)%B0; xs=(np.arange(-9,10)+px)%B0; q=hb[np.ix_(ys,xs)]; hb[np.ix_(ys,xs)]=np.maximum(q,bl*(.6+.4*rng.random()))
save(srgb(np.repeat((.30+.62*hb)[...,None],3,2)),'bukle',80); save(normal(hb*6,.8),'bukle_n',80)
# šlifuotas metalas
br=noise((512,512),(200,2),3); save(srgb(np.repeat((.75+.35*(br-.5))[...,None],3,2)),'metalas',80)
# paveikslų atlasas 4×2 (abstraktūs kraštovaizdžiai) ir TV vaizdas
def peiz(w,h,s,pal):
    r=np.random.default_rng(s); im=Image.new('RGB',(w*2,h*2),pal[0]); d=ImageDraw.Draw(im); a=np.linspace(0,1,h*2)[:,None,None]; g=(np.array(pal[0])*(1-a)+np.array(pal[1])*a); im=Image.fromarray(np.repeat(g,w*2,1).astype(np.uint8)); d=ImageDraw.Draw(im)
    R=w*2*(.10+.05*r.random()); cx,cy=w*2*(.3+.4*r.random()),h*2*(.28+.1*r.random()); d.ellipse([cx-R,cy-R,cx+R,cy+R],fill=pal[2])
    for k,c in enumerate(pal[3:]):
        b=h*2*(.48+.15*k); p1,p2=r.random(2)*6; A=h*2*.05*(1+.4*k); xs=np.arange(0,w*2+8,8); ys=b+A*np.sin(xs/(w*2)*(3+k)+p1)+A*.4*np.sin(xs/(w*2)*9+p2); d.polygon([(0,h*2)]+list(zip(xs.tolist(),ys.tolist()))+[(w*2,h*2)],fill=c)
    im=im.resize((w,h),Image.LANCZOS); n=(r.random((h,w,1))-.5)*7; return np.clip(np.asarray(im)+n,0,255)/255.
P=[[(238,222,198),(226,190,150),(196,104,70),(200,170,130),(120,128,96),(62,74,58)],[(222,214,198),(200,196,176),(244,232,206),(150,160,136),(96,112,90),(52,64,54)],[(236,214,186),(214,150,112),(250,236,208),(184,110,82),(132,80,62),(74,56,48)],[(206,212,204),(232,218,192),(214,140,92),(130,150,144),(86,108,102),(48,66,62)]]
at=np.zeros((768,1024,3),np.float32)
for k in range(8): at[(k//4)*384:(k//4+1)*384,(k%4)*256:(k%4+1)*256]=peiz(256,384,k+3,P[k%4])
save(at,'paveikslai',84)
tv=peiz(768,448,42,[(38,52,74),(232,152,98),(255,226,170),(120,92,98),(70,66,84),(34,40,56)]); save(tv,'tv',84)
# dangus už lango (sumažintas miškas ir dangus)
dg=peiz(512,512,9,[(188,208,224),(240,232,214),(255,250,236),(170,186,170),(120,142,112),(86,106,78)]); save(np.asarray(Image.fromarray((dg*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6)))/255.,'dangus',80)
print('gerai')
