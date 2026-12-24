# pzmaj.py <lieux> : refait les fonds d'énigmes pz_/pzf_ depuis le nouveau décor, même cadrage qu'avant
import cv2,sys,json,os
from PIL import Image
D='/home/claude/game/dist/i/'; RJ='/home/claude/sr/pz_rect.json'; R=json.load(open(RJ)) if os.path.exists(RJ) else {}
sv=lambda im,f,q: Image.fromarray(im[...,::-1]).save(f,quality=q,method=6)
for n in sys.argv[1:]:
    if n not in R:
        a=cv2.imread(D+f'pz_{n}.webp'); b=cv2.imread(D+f'pzf_{n}.webp'); best=None
        for w in range(480,1025,8):
            h=round(400*w/960)
            if h>576: continue
            _,m,_,p=cv2.minMaxLoc(cv2.matchTemplate(b,cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA),cv2.TM_CCOEFF_NORMED))
            if best is None or m>best[0]: best=(m,w,h,*p)
        R[n]=best; json.dump(R,open(RJ,'w'))
    m,w,h,x,y=R[n]; f=cv2.imread(f'/tmp/final_{n}.jpg'); e=f.shape[1]/1024; print(n,round(m,2),w,h,x,y)
    sv(cv2.resize(f,(1024,576),interpolation=cv2.INTER_AREA),D+f'pzf_{n}.webp',80); sv(cv2.resize(f[int(y*e):int((y+h)*e),int(x*e):int((x+w)*e)],(960,400),interpolation=cv2.INTER_AREA),D+f'pz_{n}.webp',80)
