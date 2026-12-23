import numpy as np,sys,cv2
def im(n,az,W,H,sc,cz):
    d=np.load(f'sculpt/{n}.npz');V=d['V'];F=d['F'];P=(V[F[:,0]]+V[F[:,1]]+V[F[:,2]])/3;N=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9
    c,s=np.cos(az),np.sin(az);R=np.array([[c,s,0],[-s,c,0],[0,0,1.]]);P=np.concatenate([V[F].reshape(-1,3),P]);N=np.concatenate([np.repeat(N,3,0),N]);P=P@R.T;N=N@R.T;e=.35;ce,se=np.cos(e),np.sin(e);dep=P[:,1]*ce-P[:,2]*se;up=P[:,2]*ce+P[:,1]*se
    x=(P[:,0]*sc+W/2).astype(int);y=(H/2-(up-cz)*sc).astype(int);l=np.clip(N@np.array([-.5,-.6,.62]),0,1)*.8+np.clip(N@np.array([.7,-.5,.1]),0,1)*.25+.08
    I=np.zeros((H,W));o=np.argsort(-dep);k=(x[o]>0)&(x[o]<W-1)&(y[o]>0)&(y[o]<H-1);o=o[k]
    for a in(0,1):
        for b in(0,1): pass
    
    for a in(1,0):
        for b in(1,0): I[y[o]+a,x[o]+b]=l[o]
    return (np.clip(I,0,1)**.6*255).astype('u1')
if sys.argv[1]=='s': cv2.imwrite('/home/claude/tq/z.png',np.hstack([im(n,0,330,760,330,.95) for n in('vierge','eveque','saintlouis','ange','apotre')]))
else: cv2.imwrite('/home/claude/tq/z.png',np.hstack([im('roi',0,900,860,250,1.45),im('roi',.7,800,860,250,1.45)]))

if sys.argv[1]=='m': cv2.imwrite('/home/claude/tq/z.png',np.hstack([im('gargouille',a,460,500,300,.1) for a in(0,1.2)]+[im('chimere',a,460,500,300,.6) for a in(0,.8)]))

if sys.argv[1]=='g': cv2.imwrite('/home/claude/tq/z.png',np.hstack([im('lionaile',0,560,600,160,1.3),im('assise',0,400,600,300,.75),im('gambetta',0,560,600,180,1.3),im('horloge',0,600,600,130,0)]))
