# Hugo, sculpté : chaque matière est une pièce à part (peau, cheveux, feutre, laine, cuir…), au repos, bras le long du corps, tourné vers -y
import numpy as np, math, sys, sculpteur as sk
from skimage.measure import marching_cubes
class B(sk.Bloc):
    def fin(s, nom):
        D = np.pad(s.D, 1, constant_values=1.); V, F, N, _ = marching_cubes(D, 0); V = V*s.h-s.h+s.a; P[nom] = (V.astype('f4'), F[:, ::-1].astype('i4')); print(nom, len(V), flush=True)
P = {}; S = math.sin; C = math.cos; pi = math.pi
def coque(b, z0, z1, rf, asp, th, k=.01, plis=None, ouv=None, cy=None, bord=.006):
    """une étoffe : coque d'épaisseur th autour d'un profil rf(z, angle) ; ouv = demi-angle ouvert devant (fonction de z)"""
    m = .45; Sx, (x, y, z) = b.sub((-m, -m, z0-.03), (m, m, z1+.03)); c = cy(z) if cy else 0; u, v = x, (y-c)/asp; a = np.arctan2(u, -v)   # 0 devant, ±pi derrière
    r = rf(z, a)+(plis(z, a) if plis else 0); rho = np.hypot(u, v); d = np.abs(rho-r)*.86-th; d = np.maximum(d, np.maximum(z0-z, z-z1))
    if ouv is not None: d = np.maximum(d, (ouv(z)-np.abs(a))*np.maximum(rho, .03))
    b.mix(Sx, d.astype('f4'), k)
f_ = lambda Z, R: (lambda z, a=0: np.interp(z, Z, R))
OEIL = (.0505, -.0935, 1.345); RO = .0445   # l'oeil gauche : centre et rayon
def amande(a): t = np.clip(np.abs(a+.02)/1.02, 0, 1); return .70*(1-t**2.3)+.05*a+.01, -.50*(1-t**2.7)+.06*a+.0
def tete():
    HZ = 1.352; h = .0042
    # --- la peau : ovale du visage, joues pleines, petit nez retroussé, menton fin, paupières, oreilles, cou
    b = B((-.2, -.2, 1.1), (.2, .2, 1.56), h); b.boule((0, .014, HZ+.026), (.124, .136, .128), .02); b.boule((0, -.03, HZ-.036), (.099, .098, .08), .06); b.cone((0, -.05, HZ-.07), (0, -.07, HZ-.112), .062, .03, .05, (1, .9, 1))
    [b.boule((q*.057, -.075, HZ-.05), (.038, .036, .034), .05) for q in (-1, 1)]; b.boule((0, -.088, HZ+.055), (.085, .042, .045), .05)
    b.cone((0, -.118, HZ+.004), (0, -.139, HZ-.033), .009, .0115, .028); b.boule((0, -.1455, HZ-.036), (.0128, .0112, .0105), .014); [b.boule((q*.0112, -.137, HZ-.039), (.0072, .0085, .0068), .009) for q in (-1, 1)]
    b.boule((0, -.121, HZ-.066), (.02, .012, .016), .03)
    for q in (-1, 1):   # paupières : une calotte autour de l'oeil, percée en amande
        E = np.array(OEIL)*[q, 1, 1]; Sx, (x, y, z) = b.sub(E-.08, E+.08); X, Y, Z = q*(x-E[0]), y-E[1], z-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; an = np.arctan2(X, -Y); el = np.arcsin(np.clip(Z/ro, -1, 1)); hau, bas = amande(an); ap = np.minimum(hau-el, el-bas)*RO; ap = np.where(Y > .01, -.02, ap)
        d = np.maximum(ro-(RO+.0052), ap); o = b.D[Sx]; b.D[Sx] = np.maximum(o, np.where(Y < .01, np.minimum(ap, .012)+.0*ro, -1)*1.0) if False else o; o = np.maximum(o, -(ro-RO-.0008)); hh = np.maximum(.016-np.abs(o-d), 0)/.016; b.D[Sx] = np.maximum(np.minimum(o, d)-hh*hh*.004, -(ro-RO-.0006)); b.D[Sx] = np.maximum(b.D[Sx], np.where(Y < -.004, np.maximum(ap-.0, -1)*1., -1)*(ap > 0)+np.where(ap > 0, 0, -1))
        L = [tuple(E+(RO+.0062)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(-.95, 1.05, 12) for e in [amande(t)[0]+.24]]; [b.cone(p_, r_, .0016, .0016, .004, moins=True) for p_, r_ in zip(L[:-1], L[1:])]
        x = q*.124; b.boule((x, .014, HZ-.012), (.016, .026, .036), .012); b.boule((x+q*.009, .006, HZ-.008), (.008, .014, .022), .01, True); b.chaine([(x+q*.004, -.01, HZ-.03, .006), (x+q*.012, .014, HZ+.018, .007), (x+q*.012, .036, HZ+.004, .007), (x+q*.006, .028, HZ-.036, .007)], .008)
    # la bouche : un sourire décidé, lèvres fines
    M_ = [(.033*t, -.1365+.022*t*t, HZ-.079+.0085*t*t+.0015*t) for t in np.linspace(-1, 1, 21)]; [b.cone((p[0], p[1]+.0045, p[2]+.0052), (q[0], q[1]+.0045, q[2]+.0052), .0058, .0058, .012) for p, q in zip(M_[4:-5], M_[5:-4])]; [b.cone((p[0], p[1]+.0055, p[2]-.0075), (q[0], q[1]+.0055, q[2]-.0075), .0072, .0072, .014) for p, q in zip(M_[5:-6], M_[6:-5])]; [b.cone((p[0], p[1]+.0006, p[2]), (q[0], q[1]+.0006, q[2]), .0021+.0012*(abs(p[0]) > .028), .0021+.0012*(abs(q[0]) > .028), .005, moins=True) for p, q in zip(M_[:-1], M_[1:])]
    b.cone((0, .018, 1.13), (0, .012, 1.25), .048, .046, .03); b.fin('peau')
    # --- sourcils
    b = B((-.13, -.2, 1.33), (.13, -.02, 1.47), .0024)
    for q in (-1, 1): L = [(q*(.017+.072*t), -.1385+.036*t**1.9, HZ+.0625+.0165*S(t*2.35)-.004*t) for t in np.linspace(0, 1, 11)]; [b.cone(p, r, .0078*(1-.72*(i/10)**1.5), .0078*(1-.72*((i+1)/10)**1.5), .004, (1, .6, 1), dep=lambda x, y, z, t: .0009*np.sin(x*760+z*420)) for i, (p, r) in enumerate(zip(L[:-1], L[1:]))]
    b.fin('sourcils')
    # --- cils : la ligne sombre de la paupière haute
    b = B((-.14, -.2, 1.29), (.14, -.03, 1.43), .002)
    for q in (-1, 1):
        E = np.array(OEIL)*[q, 1, 1]; L = [tuple(E+(RO+.0048)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(-.93, 1.0, 21) for e in [amande(t)[0]-.015]]
        [b.cone(p, r, .0015+.0014*i/20, .0015+.0014*(i+1)/20, .0015) for i, (p, r) in enumerate(zip(L[:-1], L[1:]))]; o = L[-1]; b.cone(o, (o[0]+q*.009, o[1]+.003, o[2]+.006), .0027, .0006, .002)
        L = [tuple(E+(RO+.004)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(.2, .98, 9) for e in [amande(t)[1]]]; [b.cone(p, r, .0009, .0009, .001) for p, r in zip(L[:-1], L[1:])]
    b.fin('cils')
    # --- les cheveux : mèches épaisses qui s'échappent du chapeau, chacune gravée de stries
    b = B((-.23, -.22, 1.17), (.23, .23, 1.55), .0036); rr = np.random.default_rng(3); b.boule((0, .03, HZ+.052), (.139, .139, .116), .015, dep=lambda x, y, z: np.maximum(0, -(y+.052))*2.2+np.maximum(0, HZ+.0-z)*1.2)
    b.D = np.maximum(b.D, 0*b.D+np.maximum(b.X[2][None, None, :]-(HZ+.098), -1))
    def meche(a, z0, L, r0, tw, out, dr=.0, pl=0.): # racine à l'angle a (0 devant), tombe de L, pointe effilée déviée de tw
        n = 9; Q = []
        for i in range(n): t = i/(n-1); aa = a+tw*t**1.6; rad = (.137+pl+.012*S(t*pi)+out*t**2.4); Q.append((rad*S(aa)*.97, .02-rad*C(aa)*1.0, z0-L*t+dr*t*t, max(.0012, r0*(1-t**2.2)*(.75+.35*S(min(1, t*1.7)*pi*.5)))))
        gx, gy = C(a), S(a); b.chaine(Q, .0045, (1, 1, 1), lambda x, y, z, t: .0011*np.sin((x*gx+y*gy)*520+z*70)+.0006*np.sin((x*gx+y*gy)*1100))
    for a, L, r, tw, o in ((-.74, .078, .025, -.26, .012), (-.47, .066, .026, -.3, .012), (-.2, .05, .024, -.34, .012), (.06, .053, .025, .3, .014), (.3, .068, .027, .32, .012), (.56, .074, .026, .28, .014), (-.05, .038, .018, -.5, .016), (.75, .085, .023, .2, .014)): meche(a, HZ+.112, L, r, tw, o)
    for q in (-1, 1):
        for a, L, r, tw, o in ((.96, .14, .026, .16, .014), (1.2, .17, .024, -.16, .012), (1.42, .13, .023, .22, .024), (1.86, .17, .028, .16, .036), (2.16, .2, .029, .2, .034), (2.5, .21, .03, .14, .03), (2.84, .215, .03, .18, .034)): meche(q*a+rr.uniform(-.03, .03), HZ+.092, L*rr.uniform(.94, 1.06), r, q*tw, o, .018)
        for a in (1.68, 2.02, 2.36, 2.7, 3.05): meche(q*a, HZ+.05, .165*rr.uniform(.92, 1.1), .022, q*rr.uniform(.18, .36), .05, .03, .004)
    b.fin('cheveux')
    # --- le haut-de-forme, légèrement évasé, bord relevé sur les côtés ; ruban de cuir et boucle
    b = B((-.27, -.29, 1.38), (.27, .29, 1.78), .0042); Sx, (x, y, z) = b.sub((-.27, -.29, 1.38), (.27, .29, 1.78)); y_ = (y-.012); rho = np.hypot(x, y_/1.06); zc = z-(HZ+.092)
    rc = .1455-.012*np.sin(np.clip(zc/.235, 0, 1)*pi)+.012*np.clip(zc/.235, 0, 1)**2; d = np.maximum(rho-rc, np.maximum(-zc-.012, zc-.238+.004*np.cos(np.clip(rho/.15, 0, 1)*pi))); r_ = .008; d = np.where(d > -1, d, d)
    zb = .034*np.clip(np.abs(x)/.215, 0, 1.2)**2.2-.017*np.clip(np.abs(y_)/.22, 0, 1.2)**2; br = np.maximum(np.abs(zc-zb)-.0062, rho-.216); h_ = np.maximum(.02-np.abs(d-br), 0)/.02; D = np.minimum(d, br)-h_*h_*.02/4
    ou = np.sqrt(np.maximum(rho-.216, -.012)**2*0+(rho-.2165)**2+(zc-zb-.002)**2)-.0092; D = np.minimum(D, ou); D = np.maximum(D, -np.maximum(rho-.132, zc-.1)); b.D[Sx] = np.minimum(b.D[Sx], D.astype('f4')); b.fin('chapeau')
    b = B((-.17, -.2, 1.43), (.17, .19, 1.53), .0032); Sx, (x, y, z) = b.sub((-.17, -.2, 1.43), (.17, .19, 1.53)); rho = np.hypot(x, (y-.012)/1.06); zc = z-(HZ+.092); rc = .1455-.012*np.sin(np.clip(zc/.235, 0, 1)*pi)+.012*np.clip(zc/.235, 0, 1)**2
    b.D[Sx] = np.minimum(b.D[Sx], np.maximum(np.abs(rho-rc-.0025)-.0042-.0012*(np.abs(np.abs(zc-.034)-.019) < .0028), np.abs(zc-.034)-.0235).astype('f4')); b.cone((.07, -.133, HZ+.125), (.1, -.112, HZ+.127), .0125, .006, .003, (1, .5, 1)); b.fin('ruban')
    b = B((-.09, -.19, 1.42), (.09, -.11, 1.54), .0024); f = lambda u, w: (.028+u*.0275, -.1525+.02*(abs(.028+u*.0275)/.06)**2-.0055, HZ+.126+w*.03)
    K = [f(-1, -1), f(1, -1), f(1, 1), f(-1, 1), f(-1, -1)]; [b.cone(p, q, .0048, .0048, .004) for p, q in zip(K[:-1], K[1:])]; b.cone(f(0, -1), f(0, 1), .0035, .0035, .003); b.cone(f(0, 0), f(1.05, .05), .003, .0026, .002); b.fin('boucle')
def corps():
    # --- pantalon de laine et bottines
    b = B((-.2, -.16, .06), (.2, .17, .9), .0052); b.boule((0, .005, .79), (.13, .1, .1), .04)
    for q in (-1, 1): b.chaine([(q*.066, .006, .77, .082), (q*.073, .004, .58, .069), (q*.076, 0, .41, .056), (q*.078, .01, .26, .051), (q*.079, .014, .17, .052)], .04, dep=lambda x, y, z, t: .0032*np.sin(z*95+x*40+np.sin(y*50))*np.exp(-((z-.4)/.075)**2)+.004*np.sin(z*120+y*45)*np.exp(-((z-.2)/.05)**2)-.0014*np.exp(-((x-q*.078)/.006)**2)*(y < 0))
    b.fin('pantalon')
    b = B((-.16, -.2, -.004), (.16, .12, .27), .0036)
    for q in (-1, 1):
        x = q*.08; b.chaine([(x, .016, .235, .058), (x, .016, .16, .053), (x, .02, .1, .05), (x, .024, .06, .047)], .03, dep=lambda X, Y, Z, t: .0022*np.sin(Z*150+Y*30)*np.exp(-((Z-.12)/.04)**2)); b.cone((x, .0, .052), (x+q*.006, -.1, .04), .046, .043, .03, (1, 1, .82)); b.boule((x+q*.007, -.122, .04), (.046, .05, .036), .02); b.cone((x-.05, .015, .238), (x+.05, .015, .238), .012, .012, .02); [b.cone((x+.055*C(a), .016+.055*S(a), .24), (x+.055*C(a+.4), .016+.055*S(a+.4), .24), .0075, .0075, .006) for a in np.arange(0, 6.3, .4)]
        b.cone((x-.045, -.088, .052), (x+.055, -.084, .052), .0035, .0035, .006)
    b.fin('bottes')
    b = B((-.16, -.21, -.006), (.16, .12, .05), .0034)
    for q in (-1, 1):
        x = q*.08; Sx, (X, Y, Z) = b.sub((x-.075, -.2, -.006), (x+.075, .1, .05)); d2 = np.hypot((X-x-q*.004*(Y < 0))/.054, np.where(Y < -.09, (Y+.09)/.088, np.where(Y > .02, (Y-.02)/.056, 0)))-1; d = np.maximum(d2*.05, np.maximum(-Z, Z-.0165-.012*(Y > -.012))); b.mix(Sx, d.astype('f4'), .004)
    b.fin('semelles')
    b = B((-.14, -.17, .05), (.14, -.02, .24), .0026)
    for q in (-1, 1): x = q*.08; [b.cone((x-.015, -.038-.045*max(0, (.13-z)/.07)-.006, z), (x+.015, -.038-.045*max(0, (.13-z)/.07)-.006, z+.013*(-1)**k), .0028, .0028, .002) for k, z in enumerate(np.linspace(.075, .215, 9))]
    b.fin('lacets')
    # --- le gilet de tweed, ses boutons ; la chemise, la lavallière
    tor = f_([.74, .82, .92, 1.0, 1.08, 1.13, 1.16], [.127, .122, .124, .131, .13, .1, .06])
    b = B((-.17, -.14, .7), (.17, .14, 1.17), .0046); Sx, (x, y, z) = b.sub((-.17, -.14, .7), (.17, .14, 1.17)); d = (np.hypot(x, y/.74)-tor(z)-.0025*np.exp(-((np.abs(x)-.0)/.006)**2)*(y < 0))*.8; d = np.maximum(d, np.maximum(.72-z, z-1.15)); V_ = (np.abs(x)-.062*np.clip((z-1.0)/.12, 0, 1.4))*.8; b.D[Sx] = np.maximum(d, np.where((y < 0) & (z > .985), -V_, -1)).astype('f4'); b.fin('gilet')
    b = B((-.1, -.13, .72), (.1, -.05, 1.02), .0028); [b.boule((.004, -.074*1.0-.0205, z), (.0085, .0055, .0085), .002) for z in np.linspace(.78, .985, 5)]; b.fin('boutons')
    b = B((-.13, -.13, .96), (.13, .12, 1.23), .0038); Sx, (x, y, z) = b.sub((-.13, -.13, .96), (.13, .12, 1.2)); b.D[Sx] = np.maximum((np.hypot(x, y/.74)-tor(z)+.007)*.8, np.maximum(.97-z, z-1.15)).astype('f4'); b.cone((0, .015, 1.13), (0, .012, 1.185), .056, .057, .02)
    for q in (-1, 1): b.cone((q*.012, -.044, 1.182), (q*.044, -.05, 1.15), .011, .007, .004, (1.7, .6, 1)); b.chaine([(q*.058, .01, 1.19, .007), (q*.045, -.032, 1.19, .008), (q*.014, -.05, 1.183, .008), (q*.036, -.066, 1.145, .005)], .006)
    b.fin('chemise')
    b = B((-.07, -.15, .98), (.07, -.02, 1.2), .0032); b.boule((0, -.062, 1.152), (.019, .015, .017), .006); b.chaine([(0, -.072, 1.142, .013), (.004, -.09, 1.105, .024), (.002, -.097, 1.06, .028), (0, -.094, 1.0, .02)], .01, (1, .42, 1), dep=lambda x, y, z, t: .0024*np.sin(x*190+z*30)); [b.chaine([(q*.01, -.06, 1.155, .009), (q*.035, -.045, 1.163, .009), (q*.054, -.018, 1.168, .009)], .008) for q in (-1, 1)]; b.fin('cravate')
    # --- le manteau : corps ajusté ouvert, revers, basques plissées
    rc = f_([.74, .84, .95, 1.05, 1.11, 1.145, 1.165], [.153, .141, .147, .156, .15, .118, .082]); b = B((-.2, -.17, .72), (.2, .18, 1.19), .0046)
    coque(b, .745, 1.165, rc, .78, .0062, ouv=lambda z: .3+.5*np.clip((z-.86)/.28, 0, 1), plis=lambda z, a: .0022*np.sin(a*9+z*40)*np.exp(-((z-.83)/.05)**2))
    for q in (-1, 1):   # revers crantés
        L = [(q*.047, -.112, .87), (q*.068, -.118, .96), (q*.092, -.108, 1.04), (q*.086, -.088, 1.11), (q*.066, -.062, 1.15)]; [b.cone(p, r, a, c, .03, (1, .3, 1)) for p, r, a, c in zip(L[:-1], L[1:], (.008, .021, .031, .028), (.021, .031, .028, .02))]
    b.fin('manteau')
    rj = f_([.33, .45, .6, .72, .79], [.232, .212, .182, .16, .148]); b = B((-.29, -.26, .31), (.29, .27, .8), .0052)
    coque(b, .335, .785, rj, .84, .0058, ouv=lambda z: .3+.1*np.clip((.7-z)/.35, 0, 1), plis=lambda z, a: (.017*np.clip((.79-z)/.42, 0, 1))*np.sin(a*7+np.sin(a*2)*1.2+.4)*(.35+.65*np.clip(np.abs(a)/1.6, 0, 1))+.003*np.sin(a*19)*np.clip((.75-z)/.3, 0, 1)); b.fin('basques')
    # --- le macfarlane : pèlerine courte sur les épaules
    b = B((-.31, -.24, .83), (.31, .24, 1.21), .005); ra = lambda z, a: np.interp(z, [.85, .93, 1.02, 1.085, 1.125, 1.155, 1.175], [.268, .258, .245, .225, .182, .116, .078])*(1+.0*a)
    coque(b, .852, 1.176, ra, .74, .0058, ouv=lambda z: .74+.18*np.clip((1.05-z)/.2, 0, 1), plis=lambda z, a: .0125*np.clip((1.07-z)/.2, 0, 1)*np.sin(a*8+.6*np.sin(a*3)+.3), cy=lambda z: .006); b.fin('pelerine')
    b = B((-.31, -.24, .84), (.31, .24, .885), .0036); coque(b, .8525, .8665, lambda z, a: ra(z, a)+.0045, .74, .0042, ouv=lambda z: .765+.18*np.clip((1.05-z)/.2, 0, 1), plis=lambda z, a: .0125*np.clip((1.07-z)/.2, 0, 1)*np.sin(a*8+.6*np.sin(a*3)+.3), cy=lambda z: .006); b.fin('galon')
    # --- le grand col relevé
    b = B((-.17, -.16, 1.1), (.17, .16, 1.29), .0038); coque(b, 1.128, 1.262, lambda z, a: np.interp(z, [1.128, 1.16, 1.2, 1.262], [.088, .084, .098, .134])+.004*np.cos(a), .92, .0066, ouv=lambda z: .72+.5*np.clip((z-1.215)/.047, 0, 1)**1.3, cy=lambda z: .012); b.fin('col')
    # --- la bandoulière et la sacoche de cuir, sur la hanche droite
    b = B((-.2, -.18, .7), (.2, .19, 1.17), .0036); Sx, (x, y, z) = b.sub((-.2, -.18, .7), (.2, .19, 1.17)); r = rc(z)+.0105; rho = np.hypot(x, y/.78); pl = (z-(.955+x*1.28))/1.62; dv = np.maximum(np.maximum(np.abs(rho-r)*.8-.0036, np.abs(pl)-.0135), .715-z); b.D[Sx] = np.minimum(b.D[Sx], np.where(y < .02, dv, 1).astype('f4')); b.fin('sangle')
    b = B((-.11, -.17, .84), (.03, -.08, .98), .0024); O = np.array([-.035, -.1285, .912]); U = np.array([.615, .02, .787]); W = np.array([.787, 0, -.615]); f = lambda u, w: tuple(O+U*u+W*w); K = [f(-.017, -.02), f(.017, -.02), f(.017, .02), f(-.017, .02), f(-.017, -.02)]; [b.cone(p, q, .0036, .0036, .003) for p, q in zip(K[:-1], K[1:])]; b.cone(f(0, -.02), f(0, .02), .0028, .0028, .002); b.fin('boucle2')
    b = B((-.3, -.12, .52), (-.12, .14, .8), .0036); Sx, (x, y, z) = b.sub((-.3, -.12, .52), (-.12, .14, .8)); X, Y, Z = x+.212, y-.012, z-.655
    bo = lambda a, c, e, r: np.sqrt(np.maximum(np.abs(X)-a+r, 0)**2+np.maximum(np.abs(Y)-c+r, 0)**2+np.maximum(np.abs(Z)-e+r, 0)**2)-r; d = bo(.033, .082, .064, .02); X2, Z2 = X+.004, Z-.018; ra_ = np.sqrt(np.maximum(np.abs(X2)-.038+.018, 0)**2+np.maximum(np.abs(Y)-.087+.018, 0)**2+np.maximum(np.abs(Z2)-.053+.018, 0)**2)-.018; b.D[Sx] = np.minimum(d, ra_).astype('f4'); [b.cone((-.253, .012+q*.045, .72), (-.254, .012+q*.045, .612), .009, .009, .003, (.35, 1, 1)) for q in (-1, 1)]; b.fin('sacoche')
    b = B((-.28, -.06, .6), (-.22, .09, .68), .0022); [[b.cone(p, q_, .003, .003, .002) for p, q_ in zip(K[:-1], K[1:])] for q in (-1, 1) for K in ([(-.2565, .012+q*.045+u*.013, .638+w*.012) for u, w in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))],)]; b.fin('boucle3')
def bras():
    for q, nm in ((-1, 'D'), (1, 'G')):
        lo, hi = sorted((q*.08, q*.34)); b = B((lo, -.13, .6), (hi, .13, 1.17), .0044); pl = lambda x, y, z, t: .0034*np.sin(z*105+y*38+np.sin(x*40)*1.4)*np.exp(-((z-.87)/.065)**2)+.0024*np.sin(z*85+x*50)
        b.chaine([(q*.135, .008, 1.09, .062), (q*.168, .01, 1.03, .061), (q*.197, .012, .87, .051), (q*.212, .004, .74, .046), (q*.218, 0, .665, .048)], .035, dep=pl); b.cone((q*.2165, .0, .705), (q*.2185, .0, .662), .0535, .056, .004); b.cone((q*.2185, -.0, .668), (q*.219, -.0, .64), .044, .044, .004, moins=True); b.fin('manche'+nm)
        b = B((lo, -.13, .47), (hi, .12, .7), .003); b.cone((q*.2185, 0, .69), (q*.219, -.002, .642), .041, .034, .02); b.boule((q*.2205, -.006, .598), (.0235, .038, .043), .02)
        for i, (dy, L, bd) in enumerate(((-.034, .062, .3), (-.0125, .071, .22), (.0095, .067, .24), (.029, .052, .32))):   # quatre doigts à demi pliés vers la cuisse
            p = np.array([q*.2215, dy-.004, .572]); Q = [(*p, .0128)]; an = .1+bd*.3
            for s, l in enumerate((L*.42, L*.32, L*.26)): an += bd*(.8+.5*s); p = p+np.array([-q*S(an)*l, -.012*l/.05*(i == 0), -C(an)*l]); Q.append((*p, .0122-.0016*s))
            b.chaine(Q, .006)
        b.chaine([(q*.218, -.03, .618, .0155), (q*.213, -.052, .59, .0138), (q*.206, -.06, .556, .0118)], .014); [b.cone((q*.2455, -.024+.018*k, .628), (q*.2425, -.026+.02*k, .585), .0022, .0022, .004) for k in range(3)]; b.fin('gant'+nm)
if __name__ == '__main__':
    tete(); corps(); bras(); np.savez_compressed('hugo/pieces.npz', **{k+'_'+c: v[i] for k, v in P.items() for i, c in enumerate('VF')})
