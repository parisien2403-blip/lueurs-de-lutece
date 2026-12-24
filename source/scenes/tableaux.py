# les tableaux du Louvre : redressés depuis la toile de Castiglione (1861, domaine public) envoyée par Germain
import cv2, numpy as np
U='/mnt/user-data/uploads/'; A=cv2.imread(U+'0eadd4fb-image.jpg'); B=cv2.imread(U+'65594f26-image.jpg'); C=cv2.imread(U+'8ea28542-image.jpg')
T={ 'noces':(A,[(905,415),(1213,176),(1246,524),(918,612)],1.72),'assomption':(A,[(1021,624),(1072,609),(1081,768),(1027,775)],.6),'visitation':(A,[(1143,592),(1200,580),(1211,694),(1151,703)],.8),
 'jeune':(A,[(1226,593),(1269,586),(1276,675),(1231,683)],.75),'famille':(A,[(1092,621),(1130,611),(1134,684),(1098,692)],.75),'archange':(A,[(1290,300),(1378,264),(1402,560),(1306,590)],.55),
 'descente':(A,[(501,492),(608,488),(606,650),(498,650)],.66),'triptyque':(B,[(597,139),(854,137),(849,350),(597,354)],1.2), 'paysage':(B,[(1343,440),(1500,440),(1500,622),(1343,620)],1.0),'couronne':(A,[(630,584),(709,584),(709,686),(630,690)],.8),
 'galerie':(C,[(1126,794),(1716,794),(1716,1232),(1126,1232)],1.34),'portrait':(A,[(80,200),(137,285),(121,590),(66,575)],.5),'salon':(A,[(18,18),(1480,18),(1478,985),(18,985)],1.5),'dame1':(A,[(1103,712),(1138,708),(1141,762),(1106,765)],.75),'dame2':(A,[(1192,722),(1217,720),(1219,770),(1195,771)],.7)}
S=[]
for n,(I,q,r) in T.items():
    q=np.float32(q); m_=q.mean(0); q=m_+(q-m_)*(.9 if r<1.1 and n!='archange' else .965)
    H=640; W=int(H*r); M=cv2.getPerspectiveTransform(np.float32(q),np.float32([(0,0),(W,0),(W,H),(0,H)])); o=cv2.warpPerspective(I,M,(W,H),flags=cv2.INTER_CUBIC)
    d=max(1,H/max(1,q[3][1]-q[0][1])); o=cv2.bilateralFilter(o,9,18,7) if d>2 else o
    try: o=cv2.xphoto.oilPainting(o,max(2,int(d*.7)),1) if d>1.6 else o
    except Exception: o=cv2.medianBlur(o,5) if d>2 else o
    L=cv2.cvtColor(o,cv2.COLOR_BGR2LAB); L[...,0]=cv2.createCLAHE(1.6,(4,4)).apply(L[...,0]); o=cv2.cvtColor(L,cv2.COLOR_LAB2BGR)
    rng=np.random.default_rng(3); g=cv2.GaussianBlur(rng.normal(0,14,o.shape[:2]).astype(np.float32),(0,0),1.2); o=np.clip(o.astype(np.float32)*(1.55 if o.mean()<62 else 1.2)+g[...,None],0,255).astype(np.uint8)
    cv2.imwrite(f'ens/lv_{n}.png',o) if __import__('os').path.isdir('ens') else None; S.append(cv2.resize(o,(int(300*r),300)))
R=[];l=[];w=0
for s in S:
    if w+s.shape[1]>1600: l.append(np.zeros((300,1600-w,3),np.uint8)); R.append(np.hstack(l)); l=[]; w=0
    l.append(s); w+=s.shape[1]
l.append(np.zeros((300,1600-w,3),np.uint8)); R.append(np.hstack(l)); cv2.imwrite('/home/claude/tq/z.jpg',np.vstack(R))
