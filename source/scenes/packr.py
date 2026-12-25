import sys, os, json, numpy as np, cv2
sys.path.insert(0,'/home/claude/sr'); noms=sys.argv[1:]; sys.argv=sys.argv[:1]
import kit
from PIL import Image
dst=os.environ.get('DST','/home/claude/game/dist/a'); Q=int(os.environ.get('Q',85)); p='/home/claude/game/src/meta.json'; rng=np.random.default_rng(1)
lu=lambda X:X[...,0]*.15+X[...,1]*.55+X[...,2]*.3
rs=lambda X,w,h:X if X.shape[1]==w else cv2.resize(X,(w,h),interpolation=cv2.INTER_AREA if w<X.shape[1] else cv2.INTER_CUBIC)
enc=lambda X:(np.clip(X/4,0,1)**(1/2.2)*255+rng.random(X.shape,'f4')*.8+.1).astype('u1')
def expo(n,A,gs):
    N={'sacre':.86,'parvis':.86,'tertre':.92,'gare_sl_f':.92,'gare_n_f':.92,**{k:.92 for k in ('pigalle','opera','louvre','arc','vosges','champ','avenue','marais','lepic','rivoli','quais','berges','lachaise','salpe_f','bnf_f','hdv_f','eif_p','expo_j','seine','galerie','pont','butte')},**{k:1. for k in ('bal','nef','metro','rame','salpe_a','salpe_s','bnf_s','bnf_b','hdv_a','hdv_b','eif_b','expo_m','cafe','opint','tailleur','aventure','cire','appart_s','appart_c','antiques','carre','grande','apollon')}}
    if n == 'opint': return .84
    if n == 'chapelle': return .8
    if n in ('apollon', 'glaces'): return .86
    if n in ('concorde', 'elysees', 'versailles', 'neptune', 'parc'): return .94
    if n in N: return N[n]
    if n.startswith(('gare_','quai_')): return 1.
    if not os.path.exists(f'/home/claude/sc/out/{n}.npz'): return float(os.environ.get('EXPO',1.))
    # même luminosité d'ensemble que le décor d'origine
    o=np.load(f'/home/claude/sc/out/{n}.npz'); m=json.load(open(f'/home/claude/sc/out/{n}.json')); a=o['A'].astype('f4')+sum(o['g_'+g].astype('f4') for g in m['groups']) if m['groups'] else o['A'].astype('f4')
    b=A+sum(gs) if gs else A; f=lambda X:cv2.resize(np.minimum(X,2).astype('f4'),(48,27),interpolation=cv2.INTER_AREA); r=np.log((lu(f(a))+.003)/(lu(f(b))+.003)); return float(np.clip(np.exp(np.median(r)),.88,1.7))
FX={'quais':['#75669c',33,102,.56]}
def un(n):
    if n in FX: j=json.load(open(f'out/{n}.json')); j['fog']=FX[n]; json.dump(j,open(f'out/{n}.json','w'))
    MERGE=n.startswith(('gare_','quai_')) or n=='seine'; A,gs,z,idm,m=kit.grade(n); W=A.shape[1]; H=A.shape[0]; asp_=kit.ASP.get(n,1); e_=expo(n,A,gs)
    e_=e_**.85*(1.06 if e_>1 else 1)*(1.12 if n=='quais' else 1.); A=A*e_; gs=[g*e_*1.18 for g in gs]
    if n=='vosges': gs=[.55*np.tanh(g/.55) for g in gs]   # la statue blanche ne doit pas éblouir
    if n=='parc': gs=[np.minimum(g*.42,.62*np.tanh(g*.42/.62)) for g in gs]; A=A*.92   # le sable clair ne doit pas éblouir
    if MERGE and gs: A=A+sum(gs); gs=[]
    if n in kit.FLAQ and not n.startswith(('gare_','quai_')):   # dans les flaques, le reflet d'un réverbère reste une lueur dorée, jamais un point blanc
        mf=cv2.dilate((cv2.resize(np.asarray(idm).astype('u1'),(W,H),interpolation=cv2.INTER_NEAREST)==2).astype('u1'),np.ones((5,5))).astype('f4')[...,None]
        for X_ in [A]+gs: lx=X_.max(2,keepdims=True); k_=np.minimum(1,(.42+.12*np.tanh((lx-.42)/2.))/np.maximum(lx,1e-4)); tn=np.stack([np.full(lx.shape[:2],v,'f4') for v in (.42,.74,1.06)],2); Y_=X_*k_; w_=np.clip((lx-.42)/.6,0,1)*mf; X_[...]=X_*(1-(lx>.42)*mf)+(Y_*(1-w_)+Y_.max(2,keepdims=True)*tn*w_)*((lx>.42)*mf)
    if gs:
        S_=sum(gs); la=A.mean(2); ls=S_.mean(2); cf=np.clip((la/(ls*.34+2e-3)-.15)/.7,0,1).astype('f4')[...,None]; sg=H/1152*7
        sm=cv2.GaussianBlur(A*cf,(0,0),sg)/np.maximum(cv2.GaussianBlur(cf[...,0],(0,0),sg)[...,None],.05); sm=.25*sm+.75*sm.mean(2,keepdims=True); A=A*cf+np.minimum(sm,A.mean(2,keepdims=True)*1.3+.02)*(1-cf)
    if 'butte' in n:
        sk=(z>1000); sk[:int(z.shape[0]*.47)]=0; sk[:, :int(z.shape[1]*.16)]&=(n=='butte'); k=cv2.dilate(sk.astype('u1'),np.ones((5,3))).astype('f4')[...,None]; dn=np.roll(A,-int(9*z.shape[0]/1152)-3,0)*.25; A=A*(1-k)+dn*k; gs=[g*(1-k) for g in gs]; z=np.where(sk,np.roll(z,-8,0),z)
    if n=='parc':   # le gravier des allées : un grain fin, plus serré au loin
        T_=A+sum(gs); lm=T_.mean(2); lb=cv2.GaussianBlur(lm,(0,0),6); sd=np.sqrt(np.maximum(cv2.GaussianBlur((lm-lb)**2,(0,0),6),0))/(lb+.01); yy=np.arange(H,dtype='f4')[:,None]/H; ms=np.clip((.075-sd)/.04,0,1)*np.clip((yy-.46)/.06,0,1)*np.clip((T_[...,2]/(T_[...,0]+1e-3)-1.15)/.2,0,1)*np.clip((T_[...,2]/(T_[...,1]+1e-3)-.98)/.06,0,1); ms=cv2.GaussianBlur(ms.astype('f4'),(0,0),4)
        g1=cv2.GaussianBlur(rng.standard_normal((H,W)).astype('f4'),(0,0),.8)*2.6; g2=cv2.GaussianBlur(rng.standard_normal((H,W)).astype('f4'),(0,0),sigmaX=2.2,sigmaY=1.2)*5.; g3=cv2.GaussianBlur(rng.standard_normal((H//8,W//8)).astype('f4'),(0,0),sigmaX=5,sigmaY=2.2)*9.; g3=cv2.resize(g3,(W,H),interpolation=cv2.INTER_CUBIC); ff=np.clip(1+ms*(.105*g1*(.5+yy)+.055*g2*(.4+yy)+.05*g3),.55,1.6)[...,None].astype('f4'); mv=np.clip((T_[...,1]/(T_[...,2]+1e-3)-1.15)/.12,0,1)*np.clip((T_[...,1]/(T_[...,0]+1e-3)-1.0)/.12,0,1); mv=cv2.GaussianBlur(mv.astype('f4'),(0,0),1.5); fv=np.clip(1+.42*mv*(.30*g1+.26*cv2.GaussianBlur(g1,(0,0),1.6)*2.4),.45,2.)[...,None].astype('f4'); ff=ff*fv; A=A*ff; gs=[g*ff for g in gs]; print('gravier',float(ms.mean()))
    e=(np.clip(A/4,0,1)**(1/2.2)).astype('f4'); e=np.clip(e+(.75 if n in ('parc','elysees','versailles') else .4)*(e-cv2.GaussianBlur(e,(0,0),1.1 if n in ('parc','elysees') else 1.0)),0,1); A=4*e**2.2
    def out(f,im,**k): q=f'{dst}/{n}_{f}.webp'; os.path.lexists(q) and os.remove(q); Image.fromarray(im).save(q,**k); return os.path.getsize(q)//1024
    t=[out('b',enc(np.maximum(A,0))[...,::-1],quality=Q,method=5)]
    LL_=1792 if n in ('versailles','parc','elysees') else 1280
    if gs: t.append(out('l',np.concatenate([enc(np.maximum(rs(g,int(LL_*asp_)//4*4,LL_*9//16),0))[...,::-1] for g in gs]),quality=86,method=5))
    dw=(2048 if W>=2048 else W) if asp_==1 else (int(1152*W/H)//4*4 if H>=1152 else W); dh=dw*9//16 if asp_==1 else round(dw*H/W); idm=np.asarray(idm).astype('u1'); NN=cv2.INTER_NEAREST; z=cv2.resize(z,(dw,dh),interpolation=NN); idm=cv2.resize(idm,(dw,dh),interpolation=NN)
    zm=cv2.medianBlur(cv2.medianBlur(z.astype('f4'),5),5); fe=cv2.dilate((idm==3).astype('u1'),np.ones((3,3))); z=np.where((idm==3)&(fe>0),zm,z)  # feuillage : profondeur lissée, bien plus légère
    if n.startswith(('gare_','quai_')) or n=='bal':   # la vapeur : profondeur piquetée (nuage semi-transparent) → on garde le fond, plus un seul point blanc
        z=z.astype('f4').copy(); mx=cv2.dilate(z,np.ones((7,7))); br=(np.abs(z-cv2.medianBlur(z,5))>.04*z).astype('f4'); dn=cv2.GaussianBlur(br,(0,0),5); zo=cv2.morphologyEx((dn>.13).astype('u1'),cv2.MORPH_OPEN,np.ones((9,9))); zo=cv2.dilate(zo,np.ones((13,13))); print('vapeur %.2f%%'%(zo.mean()*100)); cv2.imwrite('/tmp/vap_%s.png'%n,cv2.resize(zo*255,(1024,576))); z=np.where(zo>0,cv2.medianBlur(mx,5),z)
    d=np.clip(z,2,400); iz=((1/d-.0025)/(.5-.0025)*65535).round().astype('u4'); iz=np.minimum(iz+1,65534)&~1; D=np.zeros(z.shape+(3,),'u1'); D[...,0]=iz>>8; D[...,1]=iz&255; D[...,2]=np.select([idm==2,idm==3,idm>0],[128,64,255],0)
    sys.path.insert(0,'/home/claude/tools'); from profondeur import alleger; D=alleger(D)
    t.append(out('d',D,lossless=True,method=6,quality=100,exact=True))
    M=json.load(open(p)); q=json.load(open(f'/home/claude/sr/out/{n}.json')); g0,g1=M[n].get('grid'),q.get('grid')
    if n in kit.FLAQ and 'flaques' in q and dst.endswith('game/dist/a'): M[n]['flaques']=json.loads(json.dumps(q['flaques']),parse_float=lambda x:round(float(x),3)); json.dump(M,open(p,'w'))
    print(n,W,'expo %.2f'%e_,t,'Ko',flush=True)
for n in noms: un(n)
