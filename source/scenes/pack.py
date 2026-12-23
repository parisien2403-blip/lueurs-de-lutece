import sys, os, json, numpy as np, cv2
sys.path.insert(0,'/home/claude/sr')
import kit
from PIL import Image
dst='/home/claude/game/dist/a'; os.makedirs(dst,exist_ok=True); M={}
p='/home/claude/game/src/meta.json'
for n in ['usine','seine','marais','tailleur','aventure','cire','butte','quais','atelier','galerie','cata','tour','pano','louvre','opera','opint','arc','sacre','champ','rivoli','avenue','lepic','tertre','pont','parvis','nef','cafe','metro','rame','vosges','berges','pigalle','carte','lachaise','labo','bal','souterrain','repaire','boutique','commissariat','forge','gare_sl_f','gare_sl','quai_sl_1','quai_sl_2','quai_sl_3','gare_n_f','gare_n','quai_n_1','quai_n_2','quai_n_3','salpe_f','salpe_a','salpe_s']:
    MERGE=n.startswith(('gare_','quai_'))
    o=f'/home/claude/sr/out/{n}.npz'
    if not os.path.exists(o): continue
    stamp=f'{dst}/{n}.st'; mt=str(os.path.getmtime(o))
    A=gs=None
    if not (os.path.exists(stamp) and open(stamp).read()==mt):
        FX={'quais':['#75669c',32,95,.6],'b_quais':['#75669c',25,90,.55]}
        if n in FX: j=json.load(open(f'/home/claude/sr/out/{n}.json')); j['fog']=FX[n]; json.dump(j,open(f'/home/claude/sr/out/{n}.json','w'))
        A,gs,z,idm,m=kit.grade(n); H,W=1152,2048
        if MERGE and gs: A=A+sum(gs); gs=[]  # lanternes allumées une fois pour toutes : deux fichiers par lieu seulement
        # lampes eteintes : la soustraction laisse du bruit la ou presque toute la lumiere venait d'elles
        S_=sum(gs) if gs else A*0; la=A.mean(2); ls=S_.mean(2); cf=np.clip((la/(ls*.34+2e-3)-.15)/.7,0,1).astype('f4')[...,None]; sg=A.shape[0]/1152*7
        sm=cv2.GaussianBlur(A*cf,(0,0),sg)/np.maximum(cv2.GaussianBlur(cf[...,0],(0,0),sg)[...,None],.05); sm=.25*sm+.75*sm.mean(2,keepdims=True); A=A*cf+np.minimum(sm,A.mean(2,keepdims=True)*1.3+.02)*(1-cf)
        if 'butte' in n: # jour au pied du mur
            sk=(z>1000); sk[:int(z.shape[0]*.47)]=0; sk[:, :int(z.shape[1]*.16)]&=(n=='butte'); k=cv2.dilate(sk.astype('u1'),np.ones((5,3))).astype('f4')[...,None]; dn=np.roll(A,-int(9*z.shape[0]/1152)-3,0)*.25; A=A*(1-k)+dn*k; gs=[g*(1-k) for g in gs]; z=np.where(sk,np.roll(z,-8,0),z)
        enc=lambda X:(np.clip(X/4,0,1)**(1/2.2)*255+np.random.rand(*X.shape)*.8+.1).astype('u1')
        fin=A.shape[0]==H
        if fin: # touche de peinture : adoucit le bruit fin, renforce les contours
            def pk(X):
                e=np.clip(X/4,0,1)**(1/2.2); e=e.astype('f4'); b=cv2.bilateralFilter(e,5,.035,2.2); return 4*np.clip(b+.45*(b-cv2.GaussianBlur(b,(0,0),1.3)),0,1)**2.2
            A=pk(A)
        rs=lambda X,w,h:cv2.resize(X,(w,h),interpolation=cv2.INTER_AREA if w<X.shape[1] else cv2.INTER_CUBIC)
        Image.fromarray(enc(np.maximum(rs(A,W,H),0))[...,::-1]).save(f'{dst}/{n}_b.webp',quality=93,method=4)
        for i,g in enumerate(gs): Image.fromarray(enc(np.maximum(rs(g,W//2,H//2) if i<9 else g,0))[...,::-1]).save(f'{dst}/{n}_{i}.webp',quality=90,method=4)
        d=np.clip(z,2,400); iz=((1/d-.0025)/(.5-.0025)*65535).round().astype('u4'); D=np.zeros(z.shape+(3,),'u1'); D[...,0]=iz>>8; D[...,1]=iz&255; iv=np.asarray(idm).astype('u1'); D[...,2]=np.where(iv==2,128,np.where(iv>0,255,0)).astype('u1')
        Image.fromarray(D).save(f'{dst}/{n}_d.webp',lossless=True,method=4,exact=True); open(stamp,'w').write(mt)
        print(n,'final' if fin else 'brouillon',[os.path.getsize(f'{dst}/{f}')//1024 for f in sorted(os.listdir(dst)) if f.startswith(n+'_') and not f.endswith('.st')],flush=True)
    M[n]=json.load(open(f'/home/claude/sr/out/{n}.json'))
    if not 'walk' in M[n]: M[n].update(walk=[],block=[],pts={},exits={})
    if MERGE: M[n]['groups']=[]
r=lambda o:round(o,3) if isinstance(o,float) else [r(q) for q in o] if isinstance(o,list) else {k:r(v) for k,v in o.items()} if isinstance(o,dict) else o
json.dump(r(M),open(p,'w'))
