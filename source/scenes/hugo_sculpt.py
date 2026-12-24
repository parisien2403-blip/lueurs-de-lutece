# Hugo, sculpté : chaque matière est une pièce à part (peau, cheveux, feutre, laine, cuir…), au repos, bras le long du corps, tourné vers -y
import numpy as np, math, sys, sculpteur as sk
from skimage.measure import marching_cubes
class B(sk.Bloc):
    def fin(s, nom):
        D = np.pad(s.D, 1, constant_values=1.); V, F, N, _ = marching_cubes(D, 0); V = V*s.h-s.h+s.a
        if nom in ('pelerine', 'manteau', 'basques', 'col', 'mancheD', 'mancheG', 'pantalon', 'gilet', 'chemise', 'peau', 'chapeau'):   # étoffes et peau adoucies, sans perdre le volume
            E_ = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); dg = np.bincount(E_.ravel(), minlength=len(V))[:, None]
            for i in range(6 if nom in ('peau', 'chapeau') else 16):
                for lam in (.55, -.57): A = np.stack([np.bincount(E_[:, 0], V[E_[:, 1], c], len(V))+np.bincount(E_[:, 1], V[E_[:, 0], c], len(V)) for c in range(3)], 1)/dg; V = V+lam*(A-V)
        P[nom] = (V.astype('f4'), F.astype('i4')); print(nom, len(V), flush=True)
ME = []; SO = []; P = {}; S = math.sin; C = math.cos; pi = math.pi
def plaque(b, pts, th, k=.004, ar=.002):
    """un morceau d'étoffe plat : polygone convexe d'épaisseur th, bords arrondis"""
    p = np.array(pts, float); c = p.mean(0); n = np.linalg.svd(p-c)[2][2]; Sx, (x, y, z) = b.sub(p.min(0)-.02, p.max(0)+.02); G_ = np.stack([x-c[0], y-c[1], z-c[2]], -1); d = np.full(x.shape, -9.)
    for i in range(len(p)): e = p[(i+1) % len(p)]-p[i]; m = np.cross(e, n); m /= np.linalg.norm(m); m = m if (c-p[i])@m < 0 else -m; d = np.maximum(d, G_@m-(p[i]-c)@m)
    q = np.abs(G_@n)-th; b.mix(Sx, (np.sqrt(np.maximum(d+ar, 0)**2+np.maximum(q+ar, 0)**2)+np.minimum(np.maximum(d+ar, q+ar), 0)-ar).astype('f4'), k)
def imax(a, b, r): return np.sqrt(np.maximum(a+r, 0)**2+np.maximum(b+r, 0)**2)+np.minimum(np.maximum(a+r, b+r), 0)-r   # intersection au bord arrondi
def pli(u, p=1.6): return (1-np.abs(np.sin(u)))**p   # un pli d'étoffe : crête vive, creux large
def tube(b, L, th, k=.003, asp=1., dep=None, bord=.0035):
    '''une manche ou un revers : cylindre creux le long de L = [(x, y, z, r)…] (z décroissant)'''
    A = np.array(L, float)[::-1]; m = A[:, 3].max()+.03; Sx, (x, y, z) = b.sub((A[:, 0].min()-m, A[:, 1].min()-m, A[0, 2]-.02), (A[:, 0].max()+m, A[:, 1].max()+m, A[-1, 2]+.02)); cx, cy_, R = (np.interp(z, A[:, 2], A[:, i]) for i in (0, 1, 3)); u, v = x-cx, (y-cy_)/asp; rho = np.hypot(u, v)
    if dep: R = R+dep(np.arctan2(u, -v), z)
    b.mix(Sx, imax(np.abs(rho-R)*.9-th, np.maximum(A[0, 2]-z, z-A[-1, 2]), bord).astype('f4'), k)
def coque(b, z0, z1, rf, asp, th, k=.01, plis=None, ouv=None, cy=None, bord=.006):
    """une étoffe : coque d'épaisseur th autour d'un profil rf(z, angle) ; ouv = demi-angle ouvert devant (fonction de z)"""
    m = .45; Sx, (x, y, z) = b.sub((-m, -m, z0-.03), (m, m, z1+.03)); c = cy(z) if cy else 0; u, v = x, (y-c)/asp; a = np.arctan2(u, -v)   # 0 devant, ±pi derrière
    r = rf(z, a)+(plis(z, a) if plis else 0); rho = np.hypot(u, v); d = np.abs(rho-r)*.86-th; d = imax(d, np.maximum(z0-z, z-z1), bord*.8)
    if ouv is not None: d = imax(d, (ouv(z)-np.abs(a))*np.maximum(rho, .03), bord*.8)
    b.mix(Sx, d.astype('f4'), k)
f_ = lambda Z, R: (lambda z, a=0: np.interp(z, Z, R))
OEIL = (.058, -.0885, 1.352); RO = .0425   # l'oeil gauche : centre et rayon
HZ = 1.352
def amande(a): t = np.clip(np.abs(a)/.86, 0, 1); return .455*(1-t**2.6)+.05*a, -.475*(1-t**2.7)+.05*a
def bande_(b, pts, r, k=.002, el=(1, 1, 1)): [b.cone(p, q, *( (r, r) if np.isscalar(r) else (r[i], r[i+1])), k, el) for i, (p, q) in enumerate(zip(pts[:-1], pts[1:]))]
def rcha(zc): t = np.clip(zc/.235, 0, 1); return .1375-.0095*np.sin(t*pi)+.0085*t**2   # rayon du haut-de-forme
def tete():
    h = .0031
    # --- la peau : ovale allongé, menton fin, joues douces, petit nez, paupières, oreilles, cou
    b = B((-.2, -.2, 1.08), (.2, .2, 1.56), h); b.boule((0, .012, HZ+.03), (.1135, .134, .126), .02); b.boule((0, -.024, HZ-.03), (.094, .098, .088), .045); b.cone((0, -.05, HZ-.066), (0, -.0785, HZ-.117), .064, .0295, .042, (1.06, .92, 1))
    [b.boule((q*.052, -.08, HZ-.052), (.03, .026, .026), .05) for q in (-1, 1)]; b.boule((0, -.088, HZ+.06), (.085, .04, .045), .05)
    b.cone((0, -.112, HZ+.008), (0, -.138, HZ-.044), .0075, .0095, .024); b.boule((0, -.1445, HZ-.0495), (.0118, .0105, .0098), .013); [b.boule((q*.0098, -.134, HZ-.0535), (.0062, .0075, .0056), .009) for q in (-1, 1)]
    for q in (-1, 1):   # paupières : une calotte autour de l'oeil, percée en amande
        E = np.array(OEIL)*[q, 1, 1]; Sx, (x, y, z) = b.sub(E-.08, E+.08); X, Y, Z = q*(x-E[0]), y-E[1], z-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; an = np.arctan2(X, -Y); el = np.arcsin(np.clip(Z/ro, -1, 1)); hau, bas = amande(an); ap = np.minimum(hau-el, el-bas)*RO; ap = np.where(Y > .01, -.02, ap)
        d = np.maximum(ro-(RO+.0046), ap); o = b.D[Sx]; o = np.maximum(o, -(ro-RO-.0008)); hh = np.maximum(.018-np.abs(o-d), 0)/.018; b.D[Sx] = np.maximum(np.minimum(o, d)-hh*hh*.0045, -(ro-RO-.0006)); b.D[Sx] = np.maximum(b.D[Sx], np.where(Y < -.004, np.maximum(ap, -1)*1., -1)*(ap > 0)+np.where(ap > 0, 0, -1))
        zo = HZ-.012; x = q*.1145; b.boule((x, .016, zo), (.02, .03, .041), .012); b.boule((x+q*.0125, .008, zo+.004), (.009, .017, .026), .009, True); b.chaine([(x+q*.004, -.008, zo-.02, .0062), (x+q*.013, -.004, zo+.016, .0068), (x+q*.019, .014, zo+.034, .0072), (x+q*.021, .036, zo+.022, .0074), (x+q*.017, .042, zo-.004, .007), (x+q*.009, .03, zo-.034, .0076)], .006); b.chaine([(x+q*.013, .02, zo+.02, .004), (x+q*.014, .029, zo, .0042), (x+q*.01, .02, zo-.02, .004)], .005); b.boule((x+q*.009, -.004, zo-.004), (.006, .006, .009), .006)
    # la bouche : une ligne calme, à peine relevée aux coins, lèvres discrètes
    b.boule((0, -.108, HZ-.094), (.03, .012, .019), .03); Sx, (x, y, z) = b.sub((-.07, -.2, HZ-.15), (.07, -.05, HZ+.0)); lig = HZ-.0885+3.2*x*x+.05*x-.0012*np.cos(x/.0085); dl = (z-lig)/np.sqrt(1+(6.4*x)**2); w = np.clip((.0295-np.abs(x))/.009, 0, 1); w = w*w*(3-2*w); g = lambda c, e: np.exp(-((dl-c)/e)**2)
    b.D[Sx] += (w*(.0034*g(0, .0017)-.0021*g(.0048, .0033)*(1-.35*np.exp(-(x/.005)**2))-.0031*g(-.0068, .0043)*np.exp(-(x/.018)**2)+.0015*g(-.0155, .005)*np.exp(-(x/.016)**2))+.0014*np.exp(-(((np.abs(x)-.0295)/.004)**2+((z-lig)/.005)**2))+.0012*np.exp(-(x/.004)**2)*np.exp(-((z-HZ+.071)/.006)**2)).astype('f4')
    b.cone((0, .018, 1.10), (0, .012, 1.25), .046, .045, .03); b.fin('peau')
    pv = P['peau'][0]; surf = lambda x, z: float(np.sort(pv[(np.abs(pv[:, 0]-x) < .0045) & (np.abs(pv[:, 2]-z) < .0045), 1])[:3].mean())
    # --- sourcils : épais, francs, un peu inquiets
    b = B((-.14, -.2, 1.33), (.14, -.02, 1.47), .0022)
    for q in (-1, 1):
        L = [(x_, surf(x_, z_)-.0008, z_) for t in np.linspace(0, 1, 11) for x_, z_ in [(q*(.027+.066*t), HZ+.0425+.0125*S(min(1, t*1.12)*2.35)-.007*t)]]; SO.append(np.array(L))
        for i, (p, r) in enumerate(zip(L[:-1], L[1:])): e = lambda t: .0056*(.62+.5*S(min(1, t*1.3+.12)*pi*.62))*(1-.62*t**2.2); b.cone(p, r, e(i/10), e((i+1)/10), .003, (1, .6, 1.05), dep=lambda x, y, z, t, q=q: .0007*np.sin(x*q*620-z*760))
    b.fin('sourcils')
    # --- cils : la ligne sombre de la paupière haute
    b = B((-.14, -.2, 1.29), (.14, -.03, 1.43), .002)
    for q in (-1, 1):
        E = np.array(OEIL)*[q, 1, 1]; L = [tuple(E+(RO+.0044)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(-.8, .88, 21) for e in [amande(t)[0]-.012]]
        [b.cone(p, r, .001+.0011*i/20, .001+.0011*(i+1)/20, .0015) for i, (p, r) in enumerate(zip(L[:-1], L[1:]))]; o = L[-1]; b.cone(o, (o[0]+q*.003, o[1]+.002, o[2]-.0004), .0019, .0007, .002)
        L = [tuple(E+(RO+.0038)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(.1, .82, 9) for e in [amande(t)[1]]]; [b.cone(p, r, .0006, .0006, .001) for p, r in zip(L[:-1], L[1:])]
    b.fin('cils')
    # --- les cheveux : courts, en bataille ; chaque mèche est une feuille effilée dont la pointe se relève
    b = B((-.22, -.22, 1.2), (.22, .24, 1.53), .0031); rr = np.random.default_rng(3); b.boule((0, .034, HZ+.05), (.119, .127, .116), .012, dep=lambda x, y, z: np.maximum(0, -(y+.03))*3.4+np.maximum(0, HZ+.03-z)*np.where(y < .05, 3.2, .7)+.0018*np.sin(np.arctan2(x, y)*46+z*30))
    b.D = np.maximum(b.D, np.maximum(b.X[2][None, None, :]-(HZ+.0865), -1))
    def meche(a, z0, L, r0, tw, out, dr=.0, pl=0., ret=0., k=.0018): # racine à l'angle a (0 devant), tombe de L, pointe déviée de tw et relevée de ret
        n = 12; Q = []
        for i in range(n): t = i/(n-1); aa = a+tw*t**1.35; rad = .1255+.0235*max(0, C(aa))**1.6+pl+.010*S(t*pi*.9)+out*t**2.4; Q.append((rad*S(aa)*.945, .024-rad*C(aa)*1.02, z0-L*t+ret*t**3.2, max(.0007, r0*(1-t**1.7)*(.62+.5*S(min(1, t*2)*pi*.5)))))
        ME.append(Q); gx, gy = C(a), S(a); b.chaine(Q, k, (1, 1, 1), lambda x, y, z, t: .0010*np.sin((x*gx+y*gy)*520+z*50)+.0005*np.sin((x*gx+y*gy)*1150))
    zt = HZ+.104
    # la frange : raie à sa gauche, mèches balayées de part et d'autre, pointes jusqu'aux sourcils
    for a, L, r, tw, o in ((-1.0, .108, .0165, -.12, .02), (-.86, .098, .0165, -.24, .012), (-.7, .1, .0165, -.26, .008), (-.55, .084, .016, -.34, .012), (-.4, .092, .0165, -.32, .007), (-.24, .076, .016, -.42, .012), (-.08, .083, .0165, -.4, .008), (.07, .066, .015, -.52, .012), (.2, .07, .014, -.42, .012), (.34, .066, .0135, .3, .012), (.46, .084, .016, .26, .008), (.6, .078, .016, .32, .013), (.74, .097, .0165, .22, .009), (.9, .09, .0165, .26, .017), (1.0, .11, .0165, .1, .02), (.02, .05, .009, -.9, .022), (-.5, .064, .0085, -.75, .024), (.52, .06, .0085, .7, .024)): meche(a, zt, L, r, tw, o)
    for q in (-1, 1):
        for a, L, r, tw, o, re in ((1.1, .148, .0125, .07, .002, 0), (1.17, .12, .0135, .14, .014, .006), (1.28, .1, .0155, .26, .04, .02), (1.44, .088, .016, .3, .046, .026), (1.6, .094, .0165, .22, .036, .02), (1.76, .09, .0165, .28, .044, .024), (1.94, .112, .017, .16, .03, .012)): meche(q*(a+rr.uniform(-.03, .03)), zt-.004, L*rr.uniform(.93, 1.07), r, q*tw, o, 0, 0, re)
        for a in (2.06, 2.24, 2.42, 2.6, 2.78, 2.96, 3.1): meche(q*(a+rr.uniform(-.04, .04)), zt-.02, .108*rr.uniform(.85, 1.15), .0175, q*rr.uniform(.05, .3)*rr.choice((-1, 1)), .03*rr.uniform(.8, 1.3), 0, .004, .012)
        for a in (1.98, 2.14, 2.3, 2.46, 2.62, 2.78, 2.94, 3.08): meche(q*(a+rr.uniform(-.04, .04)), HZ+.042, .128*rr.uniform(.85, 1.12), .0165, q*rr.uniform(.05, .28)*rr.choice((-1, 1)), .026*rr.uniform(.7, 1.3), 0, -.003, .012)
        for a in (2.1, 2.28, 2.46, 2.64, 2.82, 3.0): meche(q*(a+rr.uniform(-.04, .04)), HZ-.012, .098*rr.uniform(.85, 1.1), .0145, q*rr.uniform(.0, .25)*rr.choice((-1, 1)), .02, 0, -.024, .009)
    b.fin('cheveux')
    # --- le dessus de la tête, qu'on ne voit que sans chapeau : un épi au sommet, des mèches en bataille
    b = B((-.2, -.2, HZ+.03), (.2, .22, HZ+.25), .0031); cD, RD = np.array([0, .026, HZ+.045]), np.array([.122, .128, .118]); b.boule(tuple(cD), tuple(RD), .01, dep=lambda x, y, z: .0018*np.sin(np.arctan2(x, y-.05)*38)); b.D = np.maximum(b.D, np.maximum(HZ+.078-b.X[2][None, None, :], -1)); MD = []; rd = np.random.default_rng(8)
    for a0, el0, L_, r_, sw in [(i*2*pi/11+.2, 1.12, .62, .024, .5) for i in range(11)]+[(i*2*pi/17, .74, .56, .022, .42) for i in range(17)]+[(i*2*pi/22+.1, .5, .42, .019, .3*(-1)**i) for i in range(22)]:
        Q = []
        for t in np.linspace(0, 1, 11): az, el = a0+sw*t*rd.uniform(.9, 1.1), el0-L_*t; u = np.array([S(az)*C(el), -C(az)*C(el), S(el)]); hh = .010*S(t*pi*.9)+.016*t**2.4; Q.append((*(cD+u*(RD+hh+.002)), max(.0008, r_*(1-t**1.8)*(.62+.5*S(min(1, t*2)*pi*.5)))))
        Q = np.array(Q); Q[1:-1, :3] = (Q[:-2, :3]+2*Q[1:-1, :3]+Q[2:, :3])/4; MD.append(Q); T_l = np.gradient(Q[:, :3], axis=0)[5]; sd = np.cross(T_l, Q[5, :3]-cD); sd /= np.linalg.norm(sd); b.chaine([tuple(q) for q in Q], .0018, (1, 1, 1), lambda x, y, z, t: .0011*np.sin((x*sd[0]+y*sd[1]+z*sd[2])*540))
    P['MD'] = MD; b.fin('dessus')
    # --- le haut-de-forme de cuir mat, évasé, bord roulé sur les côtés ; ruban et boucle à gauche du dessin
    b = B((-.27, -.29, 1.38), (.27, .29, 1.78), .004); Sx, (x, y, z) = b.sub((-.27, -.29, 1.38), (.27, .29, 1.78)); y_ = (y-.012); rho = np.hypot(x, y_/1.06); zc = z-(HZ+.092); an = np.arctan2(x, -y_)
    rc = rcha(zc)+.0012*np.sin(an*3+zc*22)*np.clip(zc/.1, 0, 1); d = np.maximum(rho-rc, np.maximum(-zc-.012, zc-.238+.005*np.cos(np.clip(rho/.15, 0, 1)*pi)-.002*np.sin(an+.6)))
    zb = .046*np.clip(np.abs(x)/.215, 0, 1.2)**2.4-.02*np.clip(np.abs(y_)/.22, 0, 1.2)**2; br = np.maximum(np.abs(zc-zb)-.0058, rho-.216); h_ = np.maximum(.02-np.abs(d-br), 0)/.02; D = np.minimum(d, br)-h_*h_*.02/4
    ou = np.sqrt((rho-.2165)**2+(zc-zb-.002)**2)-.0088; D = np.minimum(D, ou); D = D+.0011*np.exp(-((rho-.2035)/.0016)**2)*(zc < .06); ar = rcha(.236); D = D-.0016*np.exp(-((zc-.228)/.0035)**2)*(np.abs(rho-ar) < .012); D = np.maximum(D, -np.maximum(rho-(rcha(zc)-.0135), zc-.075)); b.D[Sx] = np.minimum(b.D[Sx], D.astype('f4')); b.fin('chapeau')
    b = B((-.17, -.2, 1.43), (.17, .19, 1.53), .003); Sx, (x, y, z) = b.sub((-.17, -.2, 1.43), (.17, .19, 1.53)); rho = np.hypot(x, (y-.012)/1.06); zc = z-(HZ+.092); an = np.arctan2(x, -(y-.012)/1.06); bz = zc-.036; tr = sum(np.exp(-(((an-t)*.14/.0028)**2+(bz/.0028)**2)) for t in (-.3, -.12, .06))
    b.D[Sx] = np.minimum(b.D[Sx], (np.maximum(np.abs(rho-rcha(zc)-.0025)-.0042-.0010*(np.abs(np.abs(bz)-.0165) < .0024), np.abs(bz)-.0205)+.004*tr).astype('f4'))
    pt = lambda a, w, e=.0: (rcha(.036+w)*S(a)+e*S(a), .012-1.06*(rcha(.036+w)*C(a)+e*C(a)), HZ+.092+.036+w)   # un point du ruban
    b.fin('ruban'); b = B((-.17, -.2, 1.42), (.02, -.02, 1.54), .0016); a0, da, w0 = -.64, .155, .0265; bord = [pt(a0+da*u, w0*w, .0095) for u, w in [(t, -1) for t in np.linspace(-1, 1, 6)]+[(1, t) for t in np.linspace(-.8, 1, 6)]+[(t, 1) for t in np.linspace(.6, -1, 6)]+[(-1, t) for t in np.linspace(.8, -1, 6)]]
    bande_(b, bord, .0043, .003); bande_(b, [pt(a0-.02, w0*t, .0098) for t in (-1, 0, 1)], .003); bande_(b, [pt(a0-.02+da*t, 0, .0125) for t in (0, .5, 1.02)], .0027); b.fin('boucle')
tor = f_([.70, .80, .92, 1.0, 1.08, 1.13, 1.16], [.141, .13, .123, .13, .13, .1, .06])   # le buste
rman = f_([.74, .84, .95, 1.05, 1.11, 1.145, 1.165], [.152, .142, .147, .156, .15, .118, .082])   # le manteau ajusté
rpel = lambda z, a=0: (1-.165*np.clip((1.25-np.abs(a))/.75, 0, 1)**1.0*np.clip((1.16-z)/.06, 0, 1))*np.interp(z, [.94, .98, 1.03, 1.075, 1.1, 1.12, 1.14, 1.158, 1.175], [.256, .247, .235, .221, .208, .19, .158, .115, .082])   # la pèlerine
PLP = lambda z, a: .011*np.clip((1.09-z)/.13, 0, 1)*(pli(a*3.5+.5*np.sin(a*3)+.3+z*2, 1.3)*1.5-.5)
def corps():
    # --- pantalon étroit, froissé aux genoux et aux chevilles, pli marqué et couture
    b = B((-.21, -.16, .1), (.21, .17, .9), .0048); b.boule((0, .008, .785), (.116, .082, .1), .04)
    for q in (-1, 1): b.chaine([(q*.061, .006, .765, .0745), (q*.071, .004, .6, .061), (q*.08, -.002, .43, .0495), (q*.086, .01, .27, .043), (q*.089, .018, .15, .0415)], .035, dep=lambda x, y, z, t, q=q: .0042*pli(z*62+x*24*q+y*20)*np.exp(-((z-.43)/.055)**2)*(.4+.6*(y > -.02))+.005*pli(z*88+y*26+x*14)*np.exp(-((z-.19)/.05)**2)+.0036*pli(z*46-x*52*q+.5)*np.exp(-((z-.7)/.05)**2)-.0016*np.exp(-((x-q*(.083-.02*np.clip((z-.43)/.3, 0, 1)))/.004)**2)*(y < 0)*(z < .7)-.0011*np.exp(-((y-.012)/.0018)**2))
    b.fin('pantalon')
    # --- bottines lacées de cuir brun : tige courte, empeigne, bout rond, languette et oeillets
    b = B((-.17, -.2, -.004), (.17, .12, .2), .0032)
    for q in (-1, 1):
        x = q*.092; o = q*.012; b.chaine([(x, .022, .155, .0545), (x, .022, .11, .052), (x, .024, .065, .05)], .02, dep=lambda X, Y, Z, t: .0016*np.sin(Z*170+Y*40)*np.exp(-((Z-.11)/.03)**2)*(Y > 0)); b.cone((x, -.002, .058), (x+o*.6, -.09, .042), .049, .044, .03, (1, 1, .86)); b.boule((x+o, -.112, .042), (.05, .056, .041), .02)
        Sx, (X, Y, Z) = b.sub((x-.08, -.2, 0), (x+.08, .1, .19)); b.D[Sx] += (.0016*np.exp(-((Y+.082-.4*(X-x)**2*20)/.0018)**2)*(Z > .03)+.0014*np.exp(-((Y-.012-.12*(Z-.09))/.0018)**2)*(Z > .06)).astype('f4')   # coutures du bout et du quartier
        bande_(b, [(x+.0545*C(a), .022+.0535*S(a), .163) for a in np.linspace(0, 2*pi, 49)], .0046, .003)
    b.D = np.maximum(b.D, np.maximum(.012-b.X[2][None, None, :], -1)); b.fin('bottes')
    b = B((-.18, -.21, -.006), (.18, .12, .05), .0032)
    for q in (-1, 1):
        x = q*.092; Sx, (X, Y, Z) = b.sub((x-.08, -.2, -.006), (x+.08, .11, .05)); cx = x+q*.012*np.clip(-Y/.1, 0, 1.2); d2 = np.hypot((X-cx)/np.interp(Y, [-.17, -.1, -.02, .06], [.056, .059, .052, .05]), np.where(Y < -.1, (Y+.1)/.082, np.where(Y > .02, (Y-.02)/.062, 0)))-1; d = np.maximum(d2*.05, np.maximum(-Z+np.where((Y > -.035) & (Y < .0), .007, 0), Z-.018)); b.mix(Sx, d.astype('f4'), .003)
    b.fin('semelles')
    # le cou-de-pied : hauteur et avancée pour chaque rang de lacets
    zl = np.linspace(.082, .152, 6); yl = np.interp(zl, [.075, .09, .105, .125, .16], [-.083, -.066, -.0475, -.0385, -.0375])-.0028; b = B((-.15, -.17, .04), (.15, -.01, .22), .0021)
    for q in (-1, 1):
        x = q*.092+q*.004; le = np.linspace(.0135, .0195, 6)
        for k in range(6): bande_(b, [(x-le[k], yl[k]+.003, zl[k]), (x-le[k]*.4, yl[k]-.0032, zl[k]+.001), (x+le[k]*.4, yl[k]-.0032, zl[k]+.001), (x+le[k], yl[k]+.003, zl[k])], .0025, .0015)
        for k in range(5):
            for s in (-1, 1): bande_(b, [(x-s*le[k], yl[k]+.0025, zl[k]), (x, (yl[k]+yl[k+1])/2-.0046, (zl[k]+zl[k+1])/2), (x+s*le[k+1], yl[k+1]+.0025, zl[k+1])], .0024, .0015)
        for s in (-1, 1):   # le noeud : deux boucles et deux brins
            K = [(x, yl[5]-.004, .157), (x+s*.014, yl[5]-.011, .164), (x+s*.025, yl[5]-.011, .157), (x+s*.018, yl[5]-.0105, .148), (x, yl[5]-.005, .154)]; bande_(b, K, .0023, .0015); bande_(b, [(x, yl[5]-.005, .155), (x+s*.009, yl[5]-.012, .142), (x+s*.013, yl[5]-.0145, .126)], .0021, .0015)
        b.boule((x, yl[5]-.0065, .156), (.0045, .004, .0042), .002)
    b.fin('lacets'); b = B((-.15, -.17, .04), (.15, -.01, .22), .002)
    for q in (-1, 1):
        for k in range(6): [b.boule((q*.096+s*np.linspace(.0135, .0195, 6)[k], yl[k]+.0035, zl[k]), (.0042, .003, .0042), .001) for s in (-1, 1)]
    b.fin('oeillets')
    # --- le gilet de tweed : encolure en V, petits revers, deux pointes en bas, boutons dorés
    b = B((-.17, -.14, .68), (.17, .14, 1.17), .004); Sx, (x, y, z) = b.sub((-.17, -.14, .68), (.17, .14, 1.17)); ax = np.abs(x); d = (np.hypot(x, y/.74)-tor(z)-.003*np.where(x > .004, 1, 0)*(y < 0)*(ax < .1))*.8; bas = .765-.03*np.clip(1-np.abs(ax-.034)/.034, 0, 1); d = np.maximum(d, np.maximum((bas-z)*.75, z-1.15)); V_ = (ax-.066*np.clip((z-1.03)/.11, 0, 1.4))*.8; b.D[Sx] = np.maximum(d, np.where((y < 0) & (z > 1.02), -V_, -1)).astype('f4')
    fr = lambda x_, z_, e=0.: -(.74*math.sqrt(max(0, tor(z_)**2-x_*x_))+.003+e)
    for q in (-1, 1): L = [(q*.006, fr(.006, 1.028, .003), 1.028), (q*.026, fr(.026, 1.06, .004), 1.06), (q*.048, fr(.048, 1.1, .003), 1.1), (q*.062, fr(.062, 1.13, .0), 1.13)]; bande_(b, L, (.005, .012, .0135, .011), .004, (1, .35, 1)); L = [(q*(.034+.03*t), fr(.034+.03*t, .845, .002), .845+.004*t) for t in np.linspace(-.5, 1, 5)]; bande_(b, L, .0045, .002, (1, .5, 1))
    b.fin('gilet')
    b = B((-.1, -.14, .72), (.1, -.05, 1.04), .0025); [(b.boule((.006, fr(.006, z, .0035), z), (.0088, .0048, .0088), .001), b.boule((.006, fr(.006, z, .0085), z), (.0052, .002, .0052), .001, True)) for z in np.linspace(.8, 1.012, 5)]; b.fin('boutons')
    # --- la chemise au col cassé
    b = B((-.13, -.13, .98), (.13, .12, 1.25), .0034); Sx, (x, y, z) = b.sub((-.13, -.13, .98), (.13, .12, 1.2)); b.D[Sx] = np.maximum((np.hypot(x, y/.74)-tor(z)+.006-.0016*np.sin(np.abs(x)*330)*(y < 0))*.8, np.maximum(1.0-z, z-1.15)).astype('f4'); b.cone((0, .015, 1.13), (0, .012, 1.19), .056, .0555, .02)
    for q in (-1, 1): plaque(b, [(q*.003, -.0505, 1.192), (q*.034, -.036, 1.206), (q*.05, -.012, 1.205), (q*.047, -.041, 1.172), (q*.03, -.066, 1.16)], .0036)
    bande_(b, [(.052*S(a), .012-.052*C(a), 1.2+.002*C(a)) for a in np.linspace(.35, 2*pi-.35, 26)], .0052, .003); b.fin('chemise')
    # --- la lavallière sombre : tour de cou, noeud plein, pan plissé
    b = B((-.08, -.16, .99), (.08, .1, 1.2), .003); bande_(b, [(.061*S(a), .012-.063*C(a), 1.158+.006*(1-C(a))) for a in np.linspace(-pi, pi, 33)], .0085, .004, (1, 1, 1)); b.boule((.0, -.071, 1.147), (.0205, .0165, .0175), .006, dep=lambda x, y, z: .0014*np.sin(x*260+z*120))
    b.chaine([(0, -.08, 1.134, .0135), (.004, -.09, 1.1, .024), (.003, -.0985, 1.062, .029), (0, -.099, 1.022, .02)], .01, (1, .42, 1), dep=lambda x, y, z, t: .003*np.sin(x*210+z*25)); b.fin('cravate')
    # --- le manteau : corps ajusté ouvert, grands revers crantés, boutons et poche
    ou_ = lambda z: .70-.08*np.clip((.7-z)/.35, 0, 1); rj = f_([.33, .45, .6, .70, .77, .84, .95, 1.05, 1.11, 1.145, 1.165], [.228, .207, .18, .163, .1515, .143, .147, .156, .15, .118, .082]); b = B((-.29, -.27, .33), (.29, .27, 1.19), .0036)
    coque(b, .36, 1.165, rj, .8, .0058, ouv=ou_, plis=lambda z, a: .0024*np.sin(a*9+z*40)*np.exp(-((z-.83)/.05)**2)+(.013*np.clip((.79-z)/.42, 0, 1))*(pli(a*3+np.sin(a*2)*.7+.4+.8*(z-.5), 1.2)*1.5-.55)*(.25+.75*np.clip(np.abs(a)/1.5, 0, 1))+.0035*pli(z*50+a*2.2)*np.exp(-((z-.80)/.035)**2)*np.clip(np.abs(a)-.8, 0, 1)-.0045*np.exp(-((pi-np.abs(a))/.016)**2)*np.clip((.66-z)/.05, 0, 1))
    Sx, (x, y, z) = b.sub((-.29, -.27, .33), (.29, .27, 1.19)); a = np.arctan2(x, -y/.8); b.D[Sx] += (.0013*np.exp(-((z-.378)/.0016)**2)+.0013*np.exp(-((np.abs(a)-ou_(z)-.075)/.009)**2)*(z < .86)+.0012*np.exp(-((np.abs(a)-1.9)/.01)**2)+.002*np.exp(-(((np.abs(a)-1.05)/.17)**8))*np.exp(-((z-.70-.03*(np.abs(a)-1.05))/.0022)**2)).astype('f4')   # piqûres, coutures et poches
    yf = lambda x_, z_, e=0.: -(.8*math.sqrt(max(1e-4, rman(z_)**2-x_*x_))+.0075+e)
    PO = np.array([(.088, .855), (.112, .93), (.128, .985), (.142, 1.032), (.118, 1.049), (.148, 1.079), (.138, 1.105), (.118, 1.13), (.09, 1.156), (.055, 1.158), (.056, 1.12), (.066, 1.055), (.08, .985), (.088, .91)])   # revers cranté : contour (écart au milieu, hauteur)
    Sx, (x, y, z) = b.sub((-.17, -.2, .84), (.17, .0, 1.18)); ax = np.abs(x); P0, Z0 = ax[:, 0, :], np.broadcast_to(z[:, 0, :], ax[:, 0, :].shape) if z.shape[1] == 1 else z[:, 0, :]; P0, Z0 = np.broadcast_arrays(P0, Z0); d = np.full(P0.shape, 9.); sg = np.ones(P0.shape)
    for (ax_, az), (bx, bz) in zip(PO, np.roll(PO, 1, 0)):
        ex, ez = bx-ax_, bz-az; wx, wz = P0-ax_, Z0-az; t = np.clip((wx*ex+wz*ez)/(ex*ex+ez*ez), 0, 1); d = np.minimum(d, (wx-ex*t)**2+(wz-ez*t)**2); c1, c2, c3 = Z0 >= az, Z0 < bz, ex*wz > ez*wx; sg = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -sg, sg)
    d2 = (sg*np.sqrt(d))[:, None, :]; ry_ = rj(z); ys = -.8*np.sqrt(np.maximum(1e-4, ry_**2-ax*ax))-.0065; up = np.clip((z-.93)/.12, 0, 1); inn = np.clip(1-(ax-.06)/.05, 0, 1); ys = ys-.003-.0175*up*(1-.45*inn)-.004*np.exp(-((ax-np.interp(z, [.855, .985, 1.055, 1.12], [.09, .083, .07, .06]))/.012)**2); a_ = np.arcsin(np.clip(ax/.2, 0, 1)); R_ = rpel(z, a_); R_ = rpel(z, np.arcsin(np.clip(ax/R_, 0, 1))); yc = .006-.74*np.sqrt(np.maximum(1e-4, R_**2-ax*ax))-.0135; m_ = np.clip((z-.93)/.03, 0, 1); ys = ys+(np.minimum(ys, yc+.012*np.clip((.085-ax)/.03, 0, 1))-ys)*m_; q_ = np.abs(y-ys)*.72-.0042; D2 = np.sqrt(np.maximum(d2+.003, 0)**2+np.maximum(q_+.003, 0)**2)+np.minimum(np.maximum(d2+.003, q_+.003), 0)-.003+.0012*np.exp(-((d2+.0085)/.0014)**2)*(y < ys); b.mix(Sx, D2.astype('f4'), .003)
    b.fin('basques'); b = B((-.14, -.16, .74), (.14, -.05, .96), .0025); [b.boule((q*.108, yf(.108, z, .002), z), (.0092, .005, .0092), .001) for q in (-1,) for z in (.80, .87)]; b.fin('boutons2')
    # --- la pèlerine courte, posée sur les épaules, ourlet piqué
    b = B((-.29, -.23, .92), (.29, .23, 1.2), .0031); oup = lambda z: .50+.1*np.clip((z-1.0)/.12, 0, 1)
    coque(b, .955, 1.176, rpel, .74, .006, ouv=oup, plis=PLP, cy=lambda z: .006); Sx, (x, y, z) = b.sub((-.29, -.23, .92), (.29, .23, 1.2)); a = np.arctan2(x, -(y-.006)/.74); b.D[Sx] += (.0014*np.exp(-((z-.973)/.0015)**2)+.0013*np.exp(-((np.abs(a)-oup(z)-.055)/.008)**2)*(z < 1.1)).astype('f4'); b.fin('pelerine')
    # --- le grand col relevé, pointes ouvertes
    b = B((-.21, -.17, 1.1), (.21, .16, 1.29), .0036); av = lambda a: np.clip((1.9-np.abs(a))/1.2, 0, 1)
    coque(b, 1.128, 1.262, lambda z, a: np.interp(z, [1.128, 1.155, 1.19, 1.262], [.082, .082, .093, .118])+.05*av(a)*np.clip((z-1.15)/.09, 0, 1)**1.3, .9, .0062, ouv=lambda z: .56+.42*np.clip((z-1.15)/.09, 0, 1), cy=lambda z: .014); Sx, (x, y, z) = b.sub((-.21, -.17, 1.1), (.21, .16, 1.29)); a = np.arctan2(x, -(y-.014)/.9); b.D[Sx] = np.maximum(b.D[Sx], (z-(1.236+.012*np.cos(2*a)*0+.012*av(a)))*.9).astype('f4'); b.fin('col')
    # --- la bandoulière : devant, par-dessus le gilet et le pan droit ; dans le dos, par-dessus la pèlerine
    b = B((-.2, -.19, .7), (.2, .19, 1.17), .0033); Sx, (x, y, z) = b.sub((-.2, -.19, .7), (.2, .19, 1.17)); a = np.arctan2(x, -y/.78); sur = np.where((np.abs(a) < .68), tor(z)*np.interp(np.abs(a), [0, 1.57], [.955, 1])+.0035, rman(z)+.0085); sur = tor(z)*.965+.004+(rman(z)+.0085-tor(z)*.965-.004)*np.clip((-a-.6)/.16, 0, 1)
    rho = np.hypot(x, y/.78); pl = (z-(.952+x*1.12))/1.5; dv = np.maximum(np.maximum(np.abs(rho-sur)*.8-.0036-.0007*(np.abs(np.abs(pl)-.0095) < .0016), np.abs(pl)-.0125), np.maximum(.72-z, x-.088)); b.D[Sx] = np.minimum(b.D[Sx], np.where(y < .02, dv, 1).astype('f4')); b.fin('sangle')
    b = B((-.29, -.02, .72), (.2, .24, 1.2), .0036); Sx, (x, y, z) = b.sub((-.29, -.02, .72), (.2, .24, 1.2)); a = np.arctan2(x, -(y-.006)/.74); ha = np.clip((z-.93)/.02, 0, 1); rp = rpel(z, a)+PLP(z, a); sur = rman(z)*1.04+.009+(rp+.0095*np.sqrt(1+((rpel(z+.004, a)-rpel(z-.004, a))/.008)**2).clip(1, 2.4)-rman(z)*1.04-.009)*ha; rho = np.hypot(x, (y-.006*ha)/(.78-.04*ha)); pl = (z-(1.032+x*1.5))/1.8; dv = np.maximum(np.maximum(np.abs(rho-sur)*.8-.0036-.0007*(np.abs(np.abs(pl)-.0095) < .0016), np.abs(pl)-.0125), np.maximum(np.maximum(.73-z, z-1.165), .013-np.abs(z-.944))); b.D[Sx] = np.minimum(b.D[Sx], np.where(y > .005, dv, 1).astype('f4')); b.fin('sangle2')
    b = B((-.06, -.17, .9), (.1, -.06, 1.06), .0021); u0 = np.array([.666, 0, .746]); w0 = np.array([-.746, 0, .666]); o0 = np.array([.024, 0, .952+.024*1.12]); f = lambda u, w, e=.0: (lambda p: (p[0], fr(p[0], p[2], .0085+e), p[2]))(o0+u0*u+w0*w)
    bande_(b, [f(-.02, -.019), f(.0, -.019), f(.02, -.019), f(.02, 0), f(.02, .019), f(0, .019), f(-.02, .019), f(-.02, 0), f(-.02, -.019)], .0036, .003); bande_(b, [f(0, -.019, .001), f(0, .019, .001)], .0026); bande_(b, [f(0, 0, .0035), f(.021, 0, .003)], .0024); b.fin('boucle2')
    # --- la sacoche de cuir, sur la hanche droite
    b = B((-.31, -.12, .54), (-.12, .14, .82), .0034); Sx, (x, y, z) = b.sub((-.31, -.12, .54), (-.12, .14, .82)); X, Y, Z = x+.216, y-.012, z-.675
    d = np.sqrt(np.maximum(np.abs(X)-.033+.02, 0)**2+np.maximum(np.abs(Y)-.08+.02+.05*Z, 0)**2+np.maximum(np.abs(Z)-.064+.02, 0)**2)-.02; X2, Z2 = X+.004, Z-.018; ra_ = np.sqrt(np.maximum(np.abs(X2)-.038+.018, 0)**2+np.maximum(np.abs(Y)-.084+.018, 0)**2+np.maximum(np.abs(Z2)-.053+.018, 0)**2)-.018; ra_ = ra_+.0014*np.exp(-((np.maximum(np.abs(Y)/.074, np.abs(Z2-.005)/.047)-1)/.022)**2)*(X < -.03); b.D[Sx] = np.minimum(d, ra_).astype('f4'); [b.cone((-.257, .012+q*.043, .74), (-.258, .012+q*.043, .632), .0095, .0095, .003, (.35, 1, 1)) for q in (-1, 1)]; b.fin('sacoche')
    b = B((-.29, -.06, .62), (-.23, .09, .7), .0021); [bande_(b, [(-.2615, .012+q*.043+u*.0135, .658+w*.012) for u, w in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))], .003) for q in (-1, 1)]; b.fin('boucle3')
def bras():
    for q, nm in ((-1, 'D'), (1, 'G')):
        lo, hi = sorted((q*.08, q*.34)); b = B((lo, -.13, .64), (hi, .13, 1.17), .0036); pl = lambda x, y, z, t: .0058*pli(z*58+y*22+x*q*12)*np.exp(-((z-.9)/.05)**2)*(.35+.65*(y < .03))+.0026*pli(z*40-y*30+1)*np.exp(-((z-1.02)/.05)**2)+.003*pli(z*75+y*18)*np.exp(-((z-.795)/.022)**2)-.0011*np.exp(-((y-.03)/.0018)**2)
        b.chaine([(q*.128, .008, 1.075, .052), (q*.165, .01, 1.02, .0525), (q*.194, .012, .9, .0455), (q*.208, .007, .79, .0415), (q*.2135, .003, .735, .042)], .035, dep=pl)
        tube(b, [(q*.2105, .005, .769, .0475), (q*.2165, .001, .695, .0505)], .0046, .003, 1.06, lambda a, z: .0009*np.sin(a*3+z*60)-.0011*np.exp(-((z-.702)/.0014)**2)-.0011*np.exp(-((z-.7615)/.0014)**2)); b.fin('manche'+nm)
        b = B((lo, -.1, .64), (hi, .1, .75), .003); tube(b, [(q*.2125, .003, .74, .0405), (q*.2172, .0, .684, .0415)], .0032, .002, 1.04); b.fin('poignet'+nm)
        b = B((lo, -.13, .52), (hi, .12, .74), .0029); b.cone((q*.2165, .001, .728), (q*.218, -.002, .672), .0385, .034, .02, dep=lambda x, y, z, t: .0011*np.sin(z*330)); b.boule((q*.2205, -.006, .632), (.0245, .039, .043), .02)
        for i, (dy, L, bd) in enumerate(((-.034, .058, .3), (-.0125, .066, .22), (.0095, .062, .24), (.029, .049, .32))):   # quatre doigts à demi pliés vers la cuisse
            p = np.array([q*.2215, dy-.004, .607]); Q = [(*p, .0132)]; an = .1+bd*.3
            for s, l in enumerate((L*.42, L*.32, L*.26)): an += bd*(.8+.5*s); p = p+np.array([-q*S(an)*l, -.012*l/.05*(i == 0), -C(an)*l]); Q.append((*p, .0126-.0016*s))
            b.chaine(Q, .0055)
        b.chaine([(q*.218, -.03, .652, .016), (q*.213, -.052, .625, .0143), (q*.206, -.06, .592, .0122)], .014); [b.cone((q*.2465, -.024+.018*k, .66), (q*.2435, -.026+.02*k, .618), .0022, .0022, .004) for k in range(3)]; b.fin('gant'+nm)
if __name__ == '__main__':
    tete(); MD = P.pop('MD'); corps(); bras(); np.savez_compressed('hugo/meches.npz', Q=np.array(ME), S=np.array(SO), D=np.array(MD)); np.savez_compressed('hugo/pieces.npz', **{k+'_'+c: v[i] for k, v in P.items() for i, c in enumerate('VF')})
