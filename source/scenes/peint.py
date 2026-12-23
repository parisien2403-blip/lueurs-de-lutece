# des toiles impressionnistes peintes à la touche, d'après les lieux du jeu
import cv2, numpy as np, sys
A='/home/claude/game/dist/a/'; OUT=sys.argv[1]
def charge(n, x0,y0,x1,y1, g=1.9):
    a=cv2.imread(A+n+'_b.webp')
    try: 
        l=cv2.imread(A+n+'_l.webp')
        if l is not None and l.shape[0]>0:
            pass
    except Exception: pass
    h,w=a.shape[:2]; a=a[int(y0*h):int(y1*h),int(x0*w):int(x1*w)].astype(np.float32)/255
    a=np.clip(a/np.percentile(a,99.2),0,1)**(1/1.25); return (a*255).astype(np.uint8)
def peindre(a, W, H, sat=1.45, seed=1):
    a=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA); h=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(np.float32); h[...,1]=np.clip(h[...,1]*sat+12,0,255); h[...,2]=np.clip(h[...,2]*1.12+14,0,255); a=cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2BGR)
    R=np.random.default_rng(seed); g=cv2.cvtColor(cv2.GaussianBlur(a,(0,0),4),cv2.COLOR_BGR2GRAY).astype(np.float32); gx=cv2.Sobel(g,cv2.CV_32F,1,0); gy=cv2.Sobel(g,cv2.CV_32F,0,1); gx=cv2.GaussianBlur(gx,(0,0),5); gy=cv2.GaussianBlur(gy,(0,0),5)
    o=cv2.GaussianBlur(a,(0,0),14)
    for L,ep,n,fl in ((38,13,5000,9),(22,7,16000,4),(11,4,30000,1.6)):
        f=cv2.GaussianBlur(a,(0,0),fl); d=np.abs(f.astype(int)-cv2.GaussianBlur(o,(0,0),fl).astype(int)).sum(2)
        X=R.integers(0,W,n); Y=R.integers(0,H,n)
        for x,y in zip(X,Y):
            if L<30 and d[y,x]<22: continue
            an=np.arctan2(gy[y,x],gx[y,x])+np.pi/2+R.normal(0,.25); c=f[y,x].astype(float)*(1+R.normal(0,.07))+R.normal(0,6,3); c=tuple(float(v) for v in np.clip(c,0,255)); l=L*R.uniform(.6,1.2)/2
            p=(int(x-l*np.cos(an)),int(y-l*np.sin(an))); q=(int(x+l*np.cos(an)),int(y+l*np.sin(an))); cv2.line(o,p,q,c,max(1,int(ep*R.uniform(.7,1.2))),cv2.LINE_AA)
    rel=cv2.cvtColor(o,cv2.COLOR_BGR2GRAY).astype(np.float32); e=cv2.filter2D(rel,-1,np.array([[-1,-1,0],[-1,0,1],[0,1,1]],np.float32)); return np.clip(o+e[...,None]*.16,0,255).astype(np.uint8)
L=[('sacre',.33,.0,.67,.72,480,600),('parvis',.36,.0,.64,.68,480,600),('pigalle',.25,.0,.75,.72,720,540),('champ',.12,.0,.88,.95,760,540),('pont',.1,.05,.9,.85,760,520),('quais',.05,.05,.75,.8,760,520),('opera',.15,.1,.85,.8,760,520),('vosges',.2,.1,.8,.85,720,540),('louvre',.1,.05,.9,.8,760,520),('lepic',.02,.0,.6,.8,600,600),('berges',.1,.05,.9,.85,760,520),('arc',.2,.0,.8,.8,640,560)]
V=[]
for i,(n,x0,y0,x1,y1,W,H) in enumerate(L):
    o=peindre(charge(n,x0,y0,x1,y1),W,H,seed=i); cv2.imwrite(f'{OUT}/pt{i+1:02d}.png',o); V.append(cv2.resize(o,(400,int(400*H/W)))[:300] if W>H else cv2.resize(o,(400,int(400*H/W)))[:300])
V=[np.pad(v,((0,300-v.shape[0]),(0,0),(0,0))) for v in V]; cv2.imwrite('/tmp/toiles.jpg',np.vstack([np.hstack(V[k:k+4]) for k in (0,4,8)]))
