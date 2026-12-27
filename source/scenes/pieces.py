import numpy as np, cv2, json; from PIL import Image
O='/home/claude/sr/out/'; PM,PZ=120,116.9; T6='/home/claude/game/dist/t6/'
def lit(n):
    A=cv2.imread(O+f'tj_{n}_on.jpg'); z=np.load(O+f'tj_{n}.npz')['z']; h,w=z.shape; A=A[:h,:w]; m=(z<1e4).astype('f4'); k=1920/w
    m=cv2.GaussianBlur(m,(0,0),.7); m=np.clip((m-.35)/.5,0,1)      # le bord, sans liseré de ciel
    v=(cv2.erode((m>.98).astype('u1'),np.ones((3,3),'u1'))).astype('f4'); C=A.astype('f4'); num=cv2.GaussianBlur(C*v[...,None],(0,0),2.2); den=cv2.GaussianBlur(v,(0,0),2.2); C=np.where((v>.5)[...,None],C,num/np.maximum(den,1e-3)[...,None])
    I=np.dstack([np.clip(C,0,255),m*255]); return cv2.resize(I,(1920,1080),interpolation=2 if k>1 else 3)[..., [2,1,0,3]].clip(0,255)
px=lambda x,cx=0:960+(x-cx)*PM; py=lambda z,cz:540-(z-cz)*PZ
L=lit('long'); D=lit('duo'); B=lit('objets'); P={}
def coupe(I,cz,x0,x1,z0,z1,ox,oz):
    a,b,c,d=[int(round(v)) for v in (px(x0),px(x1),py(z1,cz),py(z0,cz))]; a,c=max(0,a),max(0,c); b,d=min(1920,b),min(1080,d); J=I[c:d,a:b]; al=J[...,3]>8; ys=np.where(al.any(1))[0]; xs=np.where(al.any(0))[0]; y0,y1,x_0,x_1=ys[0],ys[-1]+1,xs[0],xs[-1]+1
    return J[y0:y1,x_0:x_1], px(ox)-a-x_0, py(oz,cz)-c-y0
P['long']=coupe(L,.1,-7.5,7.5,-4.6,5,-7,.333); P['court']=coupe(D,.1,-8,-1.9,-4.6,5,-7.6,.333); P['pente']=coupe(D,.1,-.5,8,-4.6,5,0,0)
for n,x,l in (('basse',-6.2,.75),('s1',-3.4,1.1),('s2',-.6,.95),('pigeon',2.2,1.05),('s3',4.9,1.0),('girouette',6.9,.6)): P[n]=coupe(B,.3,x-l,x+l,0,4.6,x,0)
import sys; sys.path.insert(0,'/home/claude/tous'); from pack import range_
J={k:v for k,v in P.items()}; best=min(((lambda r:(W*r[0],W,*r))(range_(J,W)) for W in range(1764,2049,20)),key=lambda t:t[0]); _,W,H,PL=best; S=np.zeros((H,W,4),'u1')
for n,(x,y) in PL.items(): h,w=J[n][0].shape[:2]; S[y:y+h,x:x+w]=np.round(J[n][0]).astype('u1')
Image.fromarray(S).save(T6+'pieces.webp',quality=82,method=6,alpha_quality=85)
M=lit('milieu'); # 28 m -> 1920 px (68.57 px/m) ; du bord gauche au bord droit des immeubles
al=M[...,3]>128; xs=np.where(al.any(0))[0]; ys=np.where(al.any(1))[0]; a=int(960+(-13.6)*68.57); b=int(960+(13.8)*68.57); M=M[max(0,ys[0]-4):ys[-1],max(0,a):b]; print('milieu',M.shape,ys[0]); M[...,:3]=M[...,:3]*.62+np.array((52,48,116))*.30; Image.fromarray(np.round(M).clip(0,255).astype('u1')).save(T6+'milieu.webp',quality=78,method=6,alpha_quality=80)
sys.argv=['x','9']; from toits_film import decor; F=Image.fromarray(decor('course').L[...,::-1]); F.resize((1792,1008),Image.LANCZOS).save(T6+'fond.webp',quality=82,method=6)
C=json.load(open('/home/claude/cine3d/toits_p.json')); import shutil; shutil.copy('/home/claude/cine3d/toits_p.webp',T6+'chats.webp')
json.dump(dict(pieces={n:[int(PL[n][0]),int(PL[n][1]),J[n][0].shape[1],J[n][0].shape[0],round(float(J[n][1]),1),round(float(J[n][2]),1)] for n in PL},chats=C),open('/home/claude/game/src/toits.json','w'),separators=(',',':'))
print(W,H,{n:J[n][1:] for n in J})
