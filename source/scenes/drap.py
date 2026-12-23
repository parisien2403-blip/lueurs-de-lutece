import numpy as np, json
A={
'rivoli':[('o',90,190),('o',255,190),('o',742,190),('o',908,190),('f',500,82)],
'louvre':[('o',313,225),('o',367,225),('o',634,225),('o',687,225),('m',437,66),('m',563,66)],
'opera':[('o',395,207),('o',478,207),('o',522,207),('o',605,207)],
'arc':[('f',427,105),('f',573,105),('m',400,44),('m',600,44),('m',500,44)],
'champ':[('M',318,322),('M',690,322)],
'lepic':[('o',120,160),('o',283,160),('o',512,160),('o',740,160)],
'butte':[('o',155,197),('o',232,182),('o',832,172)],
'tertre':[('o',142,290),('o',228,278),('o',370,262),('o',575,262),('o',768,275),('o',858,290)],
'sacre':[('M',300,340),('M',700,340)],
'pont':[('M',385,330),('M',615,330)],
'parvis':[('o',95,217),('o',133,206),('o',905,215),('o',947,225)],
'quais':[('o',93,77),('o',222,69),('o',840,30),('o',935,34)],
'pigalle':[('o',187,218),('o',272,218),('o',766,218),('o',860,218),('f',341,292),('f',659,292)],
'vosges':[('o',470,120),('o',526,120),('o',313,135),('o',367,135),('o',634,135),('o',688,135)],
'marais':[('o',127,214),('o',345,214),('o',504,214),('o',675,214)],
'berges':[('M',948,322)],
'gare_sl_f':[('o',371,272),('o',474,272),('o',526,272),('o',628,272),('m',262,82),('m',738,82),('m',500,78)],
'gare_n_f':[('f',397,235),('f',603,235),('m',150,166),('m',850,166),('m',240,166),('m',760,166)],
'salpe_f':[('o',478,236),('o',522,236),('o',290,268),('o',712,268)],
'avenue':[('o',243,215),('o',409,215),('o',466,215),('o',708,215),('o',920,215)]}
M=json.load(open('/home/claude/game/src/meta.json')); out={}
for n,L in A.items():
    z=np.load(f'/home/claude/sr/out/{n}.npz')['z']; H,W=z.shape; c=M[n]['cam']; p=np.array(c['pos'],float); l=np.array(c['look'],float); f=l-p; f/=np.linalg.norm(f); r=np.cross(f,[0,0,1]); r/=np.linalg.norm(r); u=np.cross(r,f); t=np.tan(np.radians(c['fov'])/2)
    def P(px,py): x=(px+.5)/W*2-1; y=1-(py+.5)/H*2; d=f+r*x*t*W/H+u*y*t; return p+d*float(z[int(np.clip(py,0,H-1)),int(np.clip(px,0,W-1))])
    g=P(W//2,int(H*.93)); o=[]
    for k,x,y in L:
        X=x/1000*W; Y=y/562*H; q=[P(X+i*9,Y+j*9) for i in range(-4,5) for j in range(-5,6)]; q=np.array(q); c0=P(X,Y); q=q[np.linalg.norm(q-c0,axis=1)<np.linalg.norm(c0-p)*.05]
        _,_,vt=np.linalg.svd(q-q.mean(0)); N=vt[2]; N=N if N@(p-c0)>0 else -N; h=np.array([N[0],N[1]]); nh=np.linalg.norm(h); h=h/nh if nh>.3 else np.array([0,-1.])
        h = h if n in ('butte','tertre','parvis','quais') and k=='o' else np.array([0.,-1.])
        o.append([k,*[round(float(v),2) for v in c0],round(float(h[0]),2),round(float(h[1]),2)])
    out[n]=o; print(n,c['fov'],'sol',np.round(g,2),o)
json.dump(out,open('/tmp/drap.json','w'))
