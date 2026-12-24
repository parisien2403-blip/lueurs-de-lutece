# Gavroche, sculpté : le petit chat noir et blanc, casquette, gilet de tweed, foulard vert ; au repos, tourné vers -y ; 1,10 m oreilles comprises
import numpy as np, math, hugo_sculpt as h
from hugo_sculpt import B, coque, plaque, f_, S, C, pi
from hugo_sculpt import bande_, tube, pli, imax
P = h.P; P.clear(); Z0 = .775; OEIL = (.099, -.104, .772); RO = .066
def amande(a): t = np.clip(np.abs(a)/.76, 0, 1); return .74*(1-t**2.4)**.9, -.66*(1-t**2.4)**.9
def bouche(x, z):   # la ligne du sourire en « w », et l'ouverture en dessous (positif dedans)
    ax = np.abs(x); li = Z0-.096-.0135*np.sin(np.clip(ax/.062, 0, 1)*pi)+.75*np.maximum(ax-.054, 0); return li, np.minimum(li-.002-z, z-(Z0-.158+(ax/.0425)**2*.05))*.8
def tete():
    b = B((-.33, -.28, .5), (.33, .26, 1.14), .0043); b.boule((0, .026, Z0+.008), (.205, .188, .17), .02); b.boule((0, .012, Z0-.085), (.17, .158, .105), .06)
    for q in (-1, 1): b.boule((q*.112, -.03, Z0-.07), (.12, .122, .1), .08); b.cone((q*.17, .0, Z0-.05), (q*.254, .012, Z0-.072), .062, .012, .035, (1, 1, .8)); b.cone((q*.15, .0, Z0-.08), (q*.222, .008, Z0-.122), .055, .012, .035, (1, 1, .8)); b.boule((q*.036, -.163, Z0-.081), (.047, .042, .037), .03)
    b.boule((0, -.135, Z0-.05), (.05, .045, .045), .05); b.boule((0, -.128, Z0-.128), (.054, .047, .036), .04); b.boule((0, -.115, Z0+.05), (.12, .06, .07), .06)
    b.cone((0, .015, .5), (0, .015, .64), .085, .1, .05)
    for q in (-1, 1):   # grandes oreilles : cornets ouverts vers l'avant, bord fin
        A = np.array([q*.152, .022, Z0+.09]); T = np.array([q*.238, .034, 1.094]); u = np.array([q*.62, -.785, 0]); lat = np.array([q*.785, .62, 0])   # u : le côté ouvert
        Sx, (x, y, z) = b.sub(np.minimum(A, T)-.15, np.maximum(A, T)+.15); G_ = np.stack([x-A[0], y-A[1], z-A[2]], -1) if x.shape == y.shape else np.stack(np.broadcast_arrays(x-A[0], y-A[1], z-A[2]), -1); ax_ = (T-A)/np.linalg.norm(T-A); L_ = np.linalg.norm(T-A); t = np.clip(G_@ax_/L_, 0, 1); R_ = G_-t[..., None]*(T-A); du, dl = R_@u, R_@lat; dv = R_@ax_
        r1 = .1*(1-t)**.85+.012; ext = (np.sqrt((dl/r1)**2+(du/(r1*.48))**2+(dv/.03)**2)-1)*r1*.5; r2 = (.082*(1-t)**.9+.004); ouv = (np.sqrt((dl/r2)**2+((du-r1*.44)/(r2*.62+.004))**2+(np.minimum(G_@ax_-.03, 0)/.03)**2+(np.maximum(G_@ax_-L_+.035, 0)/.02)**2)-1)*r2*.5; b.mix(Sx, np.maximum(ext, -ouv).astype('f4'), .022)
    for q in (-1, 1):
        E = np.array(OEIL)*[q, 1, 1]; Sx, (x, y, z) = b.sub(E-.1, E+.1); X, Y, Z = q*(x-E[0]), y-E[1], z-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; an = np.arctan2(X, -Y)-.30; el = np.arcsin(np.clip(Z/ro, -1, 1)); hau, bas = amande(an); ap = np.minimum(np.minimum(hau-el, el-bas), .76-np.abs(an))*RO; ap = np.where(Y > .0, -.03, ap)
        d = np.maximum(ro-(RO+.0055), ap); o = np.maximum(b.D[Sx], -(ro-RO-.0008)); hh = np.maximum(.02-np.abs(o-d), 0)/.02; D = np.maximum(np.minimum(o, d)-hh*hh*.005, -(ro-RO-.0006)); b.D[Sx] = np.maximum(D, np.where((Y < -.006) & (ap > 0), ap, -1))
    # le museau : sillon, sourire, bouche ouverte
    Sx, (x, y, z) = b.sub((-.12, -.26, Z0-.19), (.12, -.08, Z0-.02)); ax = np.abs(x); li, ou = bouche(x, z); w = np.clip((.084-ax)/.014, 0, 1); b.D[Sx] += (.0055*w*np.exp(-((z-li)/.0032)**2)+.0045*np.exp(-(x/.0032)**2)*(z > li)*(z < Z0-.055)-.0042*np.exp(-(((ax-.088)/.012)**2+((z-li-.004)/.012)**2))-.0032*np.exp(-((ou+.006)/.0055)**2)*(z < li-.01)).astype('f4'); b.D[Sx] = np.maximum(b.D[Sx], np.where(y > -.125, -1, ou)).astype('f4'); b.fin('tete')
    b = B((-.06, -.2, Z0-.18), (.06, -.06, Z0-.08), .003); b.boule((0, -.132, Z0-.147), (.029, .042, .0165), .006, dep=lambda x, y, z: .002*np.exp(-(x/.003)**2)*(z > Z0-.147)); b.fin('langue')
    b = B((-.05, -.25, Z0-.09), (.05, -.15, Z0-.02), .0024); b.chaine([(-.0165, -.1985, Z0-.0465, .0085), (0, -.2025, Z0-.046, .0098), (.0165, -.1985, Z0-.0465, .0085)], .008); b.boule((0, -.2, Z0-.061), (.0088, .0085, .0092), .012); [b.boule((q*.012, -.2075, Z0-.055), (.0036, .003, .0027), .003, True) for q in (-1, 1)]; b.fin('truffe')
    b = B((-.06, -.24, Z0-.16), (.06, -.1, Z0-.08), .0018); [b.cone((q*.024, -.172, Z0-.106), (q*.0235, -.176, Z0-.134), .0062, .0012, .001) for q in (-1, 1)]; b.fin('crocs')
    # le contour sombre des yeux
    b = B((-.2, -.24, Z0-.1), (.2, -.03, Z0+.09), .0028)
    for q in (-1, 1):
        E = np.array(OEIL)*[q, 1, 1]
        for u, e0 in ((0, .0034), (1, .0022)): L = [tuple(E+(RO+.005)*np.array([q*S(t+.30)*C(e), -C(t+.30)*C(e), S(e)])) for t in .76*np.sin(np.linspace(-pi/2, pi/2, 30)) for e in [amande(t)[u]]]; bande_(b, L, e0, .002)
    b.fin('cils')
    # la casquette de titi : huit pans gonflés, coutures, bouton, visière
    b = B((-.29, -.33, .82), (.27, .25, 1.13), .0042); T = np.array([-.03, -.004, .956]); Sx, (x, y, z) = b.sub((-.29, -.33, .82), (.27, .25, 1.13)); X, Y, Z = x-T[0], y-T[1], z-T[2]; an = np.arctan2(X, -Y); Z = Z+.09*Y-.09*X; rh = np.hypot(X/1.05, Y); pan = np.abs(np.sin(an*4)); R_ = .2*(1+.05*pan**.6)*(1+.012*np.sin(an*13+Z*30)); d = (np.sqrt((rh/R_)**2+((Z-.006)/(.088+.010*pan**.6))**2)-1)*.066+.0028*np.exp(-(pan/.05)**2)*(rh > .015); d = np.maximum(d, -(Z+.036)); ba = np.maximum(np.abs(rh-.166)-.008, np.abs(Z+.05)-.03); hh = np.maximum(.014-np.abs(d-ba), 0)/.014; b.D[Sx] = (np.minimum(d, ba)-hh*hh*.0035).astype('f4')
    zv = -.052-.42*np.maximum(-Y-.14, 0)+1.25*X*X; d2 = np.hypot(X/1.02, (Y+.075)/1.1)-.176; d = imax(np.abs(Z-zv)-.0072, d2, .006)+.0013*np.exp(-((d2+.013)/.0018)**2); d = np.maximum(d, Y+.1); d = np.maximum(d, -(np.hypot(X/1.05, Y)-.156)); hh = np.maximum(.01-np.abs(b.D[Sx]-d), 0)/.01; b.D[Sx] = np.minimum(b.D[Sx], d)-hh*hh*.0025; b.boule((T[0], T[1], T[2]+.093), (.0175, .0175, .0095), .005); b.fin('casquette')
def corps():
    tor = f_([.19, .24, .32, .4, .465, .51, .54], [.15, .158, .152, .138, .12, .1, .076])
    b = B((-.22, -.19, .03), (.22, .2, .34), .0044); b.boule((0, .01, .235), (.15, .122, .085), .03)
    for q in (-1, 1): b.chaine([(q*.07, .008, .225, .086), (q*.08, .006, .15, .064), (q*.083, .012, .09, .05), (q*.083, .014, .066, .047)], .035, dep=lambda x, y, z, t: .0016*np.sin(z*110+x*45))
    b.fin('pantalon')
    b = B((-.18, -.18, -.004), (.18, .1, .12), .0034)
    for q in (-1, 1):
        x = q*.086; b.cone((x, .014, .1), (x, .01, .05), .044, .048, .02); b.cone((x, .01, .04), (x+q*.007, -.062, .043), .05, .057, .03, (1.08, 1, .82)); [b.boule((x+q*.007+u*.031, -.103+abs(u)**1.6*.011, .033), (.0185, .029, .0285), .006) for u in (-1.5, -.5, .5, 1.5)]
    b.D = np.maximum(b.D, -b.X[2][None, None, :]).astype('f4'); b.fin('pattes')
    b = B((-.2, -.18, .18), (.2, .18, .56), .0036); Sx, (x, y, z) = b.sub((-.2, -.18, .18), (.2, .18, .56)); ax = np.abs(x); d = (np.hypot(x, y/.84)-tor(z)-.0028*(x > .004)*(y < 0))*.85; d = imax(d, np.maximum(.21-z, z-.52), .004); vo = (ax-.055*np.clip((z-.39)/.1, 0, 1.4))*.8; d = np.maximum(d, np.where((y < 0) & (z > .385), -vo, -1)); em = np.hypot((ax-.15), (z-.45)*.85)-.052; bas = .252-.030*np.clip(1-np.abs(ax-.046)/.046, 0, 1); d = np.maximum(d, np.where(y < -.03, (bas-z)*.75, -1))
    d = d+.0013*np.exp(-((vo-.010)/.0016)**2)*(y < 0)*(z > .37)+.0013*np.exp(-((z-bas-.011)/.0016)**2)*(y < -.03); b.D[Sx] = d.astype('f4'); b.fin('gilet')
    b = B((-.17, -.16, .3), (.17, .15, .6), .0038); Sx, (x, y, z) = b.sub((-.17, -.16, .3), (.17, .15, .56)); b.D[Sx] = np.maximum((np.hypot(x, y/.84)-tor(z)+.0065-.0012*np.sin(x*260)*(y < 0))*.85, np.maximum(.3-z, z-.55)).astype('f4'); b.fin('chemise')
    b = B((-.05, -.17, .22), (.05, -.08, .42), .0025); [(b.boule((.004, -.84*tor(z)-.004, z), (.0112, .006, .0112), .001), b.boule((.004, -.84*tor(z)-.0105, z), (.0066, .0024, .0066), .001, True)) for z in (.268, .312, .356)]; b.fin('boutons')
    # le foulard noué : un tour souple, un petit noeud, deux pans en feuille
    b = B((-.17, -.2, .38), (.17, .15, .61), .0032); coque(b, .525, .572, lambda z, a: np.interp(z, [.52, .545, .572], [.112, .113, .1])-.004*np.cos(a), .9, .0072, plis=lambda z, a: .0055*pli(z*62+a*1.1)); b.boule((0, -.108, .528), (.021, .017, .019), .006, dep=lambda x, y, z: .0018*np.sin(x*240+z*60))
    for q in (-1, 1): b.chaine([(q*.008, -.114, .518, .011), (q*.026, -.12, .492, .0235), (q*.04, -.126, .458, .0265), (q*.05, -.13, .426, .016), (q*.056, -.132, .402, .0025)], .006, (1, .36, 1), dep=lambda x, y, z, t, q=q: .0034*np.sin((x*q*.9+z*.35)*230))
    b.fin('foulard')
    # bandoulière, boucle et sacoche
    b = B((-.2, -.17, .2), (.2, .17, .56), .0034); Sx, (x, y, z) = b.sub((-.2, -.17, .2), (.2, .17, .56)); rho = np.hypot(x, y/.84); pl = (z-(.385-x*.98))/1.4; b.D[Sx] = np.maximum(np.maximum(imax(np.abs(rho-tor(z)-.0075)*.85-.0038, np.abs(pl)-.0145, .003)+.0009*np.exp(-((np.abs(pl)-.0108)/.0013)**2), .225-z), z-.52).astype('f4'); b.fin('sangle')
    b = B((-.02, -.17, .28), (.11, -.07, .42), .0021); fr = lambda x_, z_, e: -(.84*math.sqrt(max(1e-5, float(tor(z_))**2-x_*x_))+.0085+e); O = np.array([.035, .385-.035*.98]); U = np.array([.714, -.7]); W = np.array([.7, .714]); f = lambda u, w, e=.004: (lambda p: (p[0], fr(p[0], p[1], e), p[1]))(O+U*u+W*w)
    bande_(b, [f(-.02, -.021), f(0, -.021), f(.02, -.021), f(.02, 0), f(.02, .021), f(0, .021), f(-.02, .021), f(-.02, 0), f(-.02, -.021)], .0038, .003); bande_(b, [f(0, -.021), f(0, .021)], .0028); bande_(b, [f(0, 0, .007), f(.021, 0, .006)], .0025); b.fin('boucle')
    b = B((.11, -.09, .11), (.27, .12, .31), .0036); Sx, (x, y, z) = b.sub((.11, -.09, .11), (.27, .12, .31)); bo = lambda X, Y, Z, a, c, e, r: np.sqrt(np.maximum(np.abs(X)-a+r, 0)**2+np.maximum(np.abs(Y)-c+r, 0)**2+np.maximum(np.abs(Z)-e+r, 0)**2)-r; b.D[Sx] = np.minimum(bo(x-.19, y-.014, z-.212, .027, .064, .05, .017), bo(x-.194, y-.014, z-.228, .031, .068, .04, .015)).astype('f4'); b.fin('sacoche')
    # la queue, dodue, au bout rond
    b = B((-.12, .02, .1), (.38, .42, .6), .005); Q = [(0, .085, .225, .034), (.045, .14, .185, .0345), (.115, .185, .162, .0345), (.2, .195, .175, .034), (.26, .19, .235, .033), (.287, .18, .31, .032), (.283, .17, .38, .031), (.272, .165, .43, .029)]; T = np.linspace(0, 7, 40); QQ = np.array([[float(np.interp(t, range(8), [k[i] for k in Q])) for i in range(4)] for t in T])
    for _ in range(4): QQ[1:-1] = (QQ[:-2]+2*QQ[1:-1]+QQ[2:])/4
    b.chaine([tuple(q) for q in QQ], .012); b.fin('queue')
def bras():
    for q, nm in ((-1, 'D'), (1, 'G')):
        lo, hi = sorted((q*.05, q*.29)); b = B((lo, -.12, .3), (hi, .12, .57), .0038)
        b.chaine([(q*.1, .006, .478, .048), (q*.132, .006, .44, .056), (q*.156, .004, .395, .058), (q*.166, .001, .362, .053)], .03, dep=lambda x, y, z, t: .0055*pli(z*46+y*20+x*q*14)*np.exp(-((z-.42)/.05)**2)+.0012*np.sin(x*90))
        tube(b, [(q*.163, .002, .377, .053), (q*.17, .0, .332, .0505)], .0065, .005, 1., lambda a, z: .0016*np.sin(a*4+z*60)); b.fin('manche'+nm)
        b = B((lo, -.12, .16), (hi, .12, .39), .0035); b.chaine([(q*.164, .002, .37, .038), (q*.172, -.001, .31, .036), (q*.177, -.003, .278, .037)], .02); b.boule((q*.18, -.006, .247), (.039, .045, .04), .02); [b.boule((q*.181, -.031+.0215*k, .216+.004*abs(k-1.2)), (.0225, .0145, .0205), .005) for k in range(4)]; b.boule((q*.162, -.038, .256), (.0165, .0165, .022), .008); b.fin('main'+nm)
        b = B((lo, -.12, .1), (hi, .12, .3), .0021); [b.chaine([(q*.186, -.031+.0215*k, .204, .0052), (q*.182, -.034+.0215*k, .186, .0042), (q*.172, -.036+.0215*k, .168, .0008)], .001) for k in range(4)]; b.fin('griffes'+nm)
if __name__ == '__main__':
    import hugo_sculpt; tete(); corps(); bras(); import os; os.makedirs('gav', exist_ok=True); np.savez_compressed('gav/pieces.npz', **{k+'_'+c: v[i] for k, v in P.items() for i, c in enumerate('VF')})
