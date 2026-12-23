# Gavroche, sculpté : le petit chat noir et blanc, casquette, gilet de tweed, foulard vert ; au repos, tourné vers -y ; 1,10 m oreilles comprises
import numpy as np, math, hugo_sculpt as h
from hugo_sculpt import B, coque, plaque, f_, S, C, pi
P = h.P; P.clear(); Z0 = .775; OEIL = (.087, -.1115, .766); RO = .0615
def amande(a): t = np.clip(np.abs(a+.03)/1.05, 0, 1); return .72*(1-t**2.5)+.02*a+.02, -.58*(1-t**2.7)+.05*a
def bouche(x, z):   # la ligne du sourire en « w », et l'ouverture en dessous (positif dedans)
    ax = np.abs(x); li = Z0-.099-.0125*np.sin(np.clip(ax/.058, 0, 1)*pi)+.55*np.maximum(ax-.05, 0); return li, np.minimum(li-.0015-z, z-(Z0-.152+(ax/.041)**2*.043))*.8
def tete():
    b = B((-.32, -.28, .5), (.32, .26, 1.14), .0046); b.boule((0, .022, Z0+.015), (.2, .172, .165), .02)
    for q in (-1, 1): b.boule((q*.1, -.035, Z0-.075), (.118, .118, .098), .09); b.boule((q*.172, .0, Z0-.062), (.066, .078, .062), .06); b.boule((q*.034, -.158, Z0-.077), (.045, .042, .036), .035)
    b.boule((0, -.135, Z0-.055), (.05, .05, .045), .05); b.boule((0, -.128, Z0-.118), (.05, .047, .033), .04); b.boule((0, -.12, Z0+.05), (.11, .06, .07), .06)
    b.cone((0, .015, .5), (0, .015, .64), .085, .1, .05)
    for q in (-1, 1):   # oreilles : cornets ouverts vers l'avant
        A = np.array([q*.132, .012, Z0+.085]); T = np.array([q*.228, .022, 1.075]); b.cone(A, T, .09, .011, .035, (1, .46, 1)); b.cone(A+[q*.006, -.046, .02], T+[-q*.008, -.03, -.036], .064, .007, .01, (1, .62, 1), moins=True)
    for q in (-1, 1):
        E = np.array(OEIL)*[q, 1, 1]; Sx, (x, y, z) = b.sub(E-.1, E+.1); X, Y, Z = q*(x-E[0]), y-E[1], z-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; an = np.arctan2(X, -Y)-.22; el = np.arcsin(np.clip(Z/ro, -1, 1)); hau, bas = amande(an); ap = np.minimum(hau-el, el-bas)*RO; ap = np.where(Y > .0, -.03, ap)
        d = np.maximum(ro-(RO+.0062), ap); o = np.maximum(b.D[Sx], -(ro-RO-.0008)); hh = np.maximum(.02-np.abs(o-d), 0)/.02; D = np.maximum(np.minimum(o, d)-hh*hh*.005, -(ro-RO-.0006)); b.D[Sx] = np.maximum(D, np.where((Y < -.006) & (ap > 0), ap, -1))
    # le museau : sillon, sourire, bouche ouverte
    Sx, (x, y, z) = b.sub((-.12, -.26, Z0-.19), (.12, -.08, Z0-.02)); ax = np.abs(x); li, ou = bouche(x, z); w = np.clip((.082-ax)/.012, 0, 1); b.D[Sx] += (.006*w*np.exp(-((z-li)/.0036)**2)+.0045*np.exp(-(x/.0034)**2)*(z > li)*(z < Z0-.055)-.004*np.exp(-(((ax-.086)/.012)**2+((z-li-.004)/.012)**2))-.003*np.exp(-((ou+.007)/.006)**2)*(z < li-.01)).astype('f4'); b.D[Sx] = np.maximum(b.D[Sx], np.where(y > -.125, -1, ou)).astype('f4'); b.fin('tete')
    b = B((-.06, -.2, Z0-.18), (.06, -.06, Z0-.08), .0032); b.boule((0, -.126, Z0-.1435), (.0265, .04, .0155), .006); b.fin('langue')
    b = B((-.05, -.25, Z0-.08), (.05, -.15, Z0-.02), .0026); b.chaine([(-.0145, -.1975, Z0-.045, .0085), (0, -.2015, Z0-.0445, .0098), (.0145, -.1975, Z0-.045, .0085)], .008); b.boule((0, -.199, Z0-.0575), (.0085, .0085, .009), .012); [b.boule((q*.0115, -.2065, Z0-.0525), (.0038, .003, .0028), .003, True) for q in (-1, 1)]; b.fin('truffe')
    # cils : contour sombre des yeux
    b = B((-.2, -.24, Z0-.1), (.2, -.03, Z0+.09), .003)
    for q in (-1, 1):
        E = np.array(OEIL)*[q, 1, 1]
        for u, e0 in ((0, .0032), (1, .0018)): L = [tuple(E+(RO+.0062)*np.array([q*S(t+.22)*C(e), -C(t+.22)*C(e), S(e)])) for t in np.linspace(-1.0, .98, 22) for e in [amande(t)[u]]]; [b.cone(p, r, e0, e0, .002) for p, r in zip(L[:-1], L[1:])]
    b.fin('cils')
    # la casquette de titi : huit pans gonflés, bouton, visière
    b = B((-.27, -.31, .84), (.25, .23, 1.1), .0044); T = np.array([-.022, .0, .945]); Sx, (x, y, z) = b.sub((-.27, -.31, .84), (.25, .23, 1.1)); X, Y, Z = x-T[0], y-T[1], z-T[2]; an = np.arctan2(X, -Y); Z = Z+.06*Y-.09*X-.0; rh = np.hypot(X/1.04, Y); pan = np.abs(np.sin(an*4)); R_ = .186*(1+.05*pan**.6); d = (np.sqrt((rh/R_)**2+((Z-.006)/(.074+.010*pan**.6))**2)-1)*.06; d = np.maximum(d, -(Z+.032)); ba = np.maximum(np.abs(rh-.152)-.008, np.abs(Z+.034)-.016); hh = np.maximum(.014-np.abs(d-ba), 0)/.014; b.D[Sx] = (np.minimum(d, ba)-hh*hh*.0035).astype('f4')
    zv = -.045+.35*np.maximum(-Y-.14, 0)*-1+1.1*X*X; d = np.maximum(np.maximum(np.abs(Z-zv)-.0062, np.hypot(X/1.0, (Y+.06)/1.12)-.172), Y+.105); d = np.maximum(d, -(np.hypot(X/1.04, Y)-.145)); hh = np.maximum(.01-np.abs(b.D[Sx]-d), 0)/.01; b.D[Sx] = np.minimum(b.D[Sx], d)-hh*hh*.0025; b.boule((T[0], T[1], T[2]+.076), (.014, .014, .008), .006); b.fin('casquette')
def corps():
    tor = f_([.2, .27, .36, .44, .5, .54], [.118, .128, .132, .127, .11, .078])
    b = B((-.2, -.18, .02), (.2, .18, .34), .0046); b.boule((0, .008, .245), (.122, .105, .075), .03)
    for q in (-1, 1): b.chaine([(q*.058, .008, .235, .072), (q*.064, .006, .15, .06), (q*.066, .012, .085, .05), (q*.066, .014, .06, .048)], .04, dep=lambda x, y, z, t: .003*np.sin(z*130+x*45+np.sin(y*50))*np.exp(-((z-.1)/.04)**2))
    b.fin('pantalon')
    b = B((-.15, -.17, -.004), (.15, .09, .1), .0036)
    for q in (-1, 1):
        x = q*.068; b.cone((x, .014, .09), (x, .01, .045), .036, .038, .02); b.cone((x, .012, .033), (x+q*.006, -.06, .034), .038, .044, .03, (1, 1, .8)); [b.boule((x+q*.006+u*.026, -.094+abs(u)*.012, .026), (.0185, .027, .0225), .008) for u in (-1, 0, 1)]
    b.D = np.maximum(b.D, -b.X[2][None, None, :]).astype('f4'); b.fin('pattes')
    b = B((-.18, -.16, .2), (.18, .16, .56), .0044); Sx, (x, y, z) = b.sub((-.18, -.16, .2), (.18, .16, .56)); d = (np.hypot(x, y/.84)-tor(z))*.85; d = np.maximum(d, np.maximum(.205-z, z-.535)); V_ = (np.abs(x)-.052*np.clip((z-.41)/.09, 0, 1.4))*.8; sl = np.hypot(np.abs(x)-.13, (z-.47)*.8)-.05; b.D[Sx] = np.maximum(np.maximum(d, -sl*0-1), np.where((y < 0) & (z > .4), -V_, -1)).astype('f4'); pt = .012*np.clip(1-np.abs(np.abs(x)-.035)/.035, 0, 1); b.D[Sx] = np.maximum(b.D[Sx], np.where(y < -.02, .222-pt-z, -1)); b.fin('gilet')
    b = B((-.17, -.16, .3), (.17, .15, .6), .0042); Sx, (x, y, z) = b.sub((-.17, -.16, .3), (.17, .15, .56)); b.D[Sx] = np.maximum((np.hypot(x, y/.84)-tor(z)+.0065)*.85, np.maximum(.3-z, z-.55)).astype('f4'); b.fin('chemise')
    b = B((-.05, -.16, .22), (.05, -.08, .42), .0026); [b.boule((.004, -.1135, z), (.0095, .006, .0095), .002) for z in (.255, .3, .345, .388)]; b.fin('boutons')
    # le foulard noué
    b = B((-.17, -.2, .4), (.17, .15, .61), .0036); coque(b, .515, .572, lambda z, a: np.interp(z, [.515, .54, .572], [.108, .112, .1]), .9, .0085, plis=lambda z, a: .004*np.sin(a*5+z*90)); b.boule((0, -.118, .53), (.021, .018, .02), .008); [b.chaine([(q*.008, -.128, .52, .012), (q*.032, -.136, .492, .021), (q*.044, -.136, .455, .016), (q*.052, -.131, .43, .003)], .008, (1, .42, 1), dep=lambda x, y, z, t: .0022*np.sin(x*210+z*60)) for q in (-1, 1)]; b.fin('foulard')
    # bandoulière, boucle et sacoche
    b = B((-.17, -.16, .22), (.17, .16, .56), .0036); Sx, (x, y, z) = b.sub((-.17, -.16, .22), (.17, .16, .56)); rho = np.hypot(x, y/.84); pl = (z-(.39-x*1.05))/1.45; b.D[Sx] = np.maximum(np.maximum(np.maximum(np.abs(rho-tor(z)-.0065)*.85-.0036, np.abs(pl)-.0135), .23-z), z-.52).astype('f4'); b.fin('sangle')
    b = B((-.0, -.15, .32), (.09, -.07, .41), .0024); O = np.array([.042, -.1155, .352]); U = np.array([.69, .06, -.72]); W = np.array([.72, .0, .69]); f = lambda u, w: tuple(O+U*u+W*w); K = [f(-.017, -.02), f(.017, -.02), f(.017, .02), f(-.017, .02), f(-.017, -.02)]; [b.cone(p, q, .0036, .0036, .003) for p, q in zip(K[:-1], K[1:])]; b.cone(f(0, -.02), f(0, .02), .0028, .0028, .002); b.fin('boucle')
    b = B((.1, -.09, .13), (.24, .12, .32), .0038); Sx, (x, y, z) = b.sub((.1, -.09, .13), (.24, .12, .32)); bo = lambda X, Y, Z, a, c, e, r: np.sqrt(np.maximum(np.abs(X)-a+r, 0)**2+np.maximum(np.abs(Y)-c+r, 0)**2+np.maximum(np.abs(Z)-e+r, 0)**2)-r; b.D[Sx] = np.minimum(bo(x-.162, y-.014, z-.222, .027, .064, .05, .017), bo(x-.166, y-.014, z-.238, .03, .068, .04, .015)).astype('f4'); b.fin('sacoche')
    # la queue
    b = B((-.12, .02, .1), (.34, .4, .6), .0052); Q = [(0, .085, .235, .027), (.03, .15, .19, .0275), (.09, .2, .165, .0275), (.16, .22, .19, .027), (.205, .22, .25, .026), (.215, .21, .32, .025), (.2, .2, .385, .023), (.195, .195, .43, .012)]; T = np.linspace(0, 7, 40); QQ = [[float(np.interp(t, range(8), [k[i] for k in Q])) for i in range(4)] for t in T]
    QQ = np.array(QQ); 
    for _ in range(4): QQ[1:-1] = (QQ[:-2]+2*QQ[1:-1]+QQ[2:])/4
    b.chaine([tuple(q) for q in QQ], .012); b.fin('queue')
def bras():
    for q, nm in ((-1, 'D'), (1, 'G')):
        lo, hi = sorted((q*.05, q*.26)); b = B((lo, -.12, .3), (hi, .12, .56), .0044)
        b.chaine([(q*.1, .006, .475, .05), (q*.125, .006, .43, .054), (q*.144, .004, .375, .052), (q*.151, 0, .345, .044)], .03, dep=lambda x, y, z, t: .0034*np.sin(z*110+y*60+np.sin(x*60)*1.4)+.003*np.sin(np.arctan2(x-q*.14, y)*7)*np.exp(-((z-.36)/.03)**2)); b.cone((q*.15, .0, .352), (q*.152, 0, .333), .0415, .0405, .004); b.fin('manche'+nm)
        b = B((lo, -.12, .15), (hi, .12, .38), .0038); b.chaine([(q*.149, .002, .36, .034), (q*.158, -.001, .3, .031), (q*.163, -.003, .262, .033)], .02); b.boule((q*.165, -.006, .23), (.035, .041, .037), .02); [b.boule((q*.166, -.03+.0215*k, .2+.004*abs(k-1.2)), (.0205, .0145, .019), .007) for k in range(4)]; b.boule((q*.15, -.035, .238), (.015, .015, .021), .01); b.fin('main'+nm)
if __name__ == '__main__':
    import hugo_sculpt; tete(); corps(); bras(); import os; os.makedirs('gav', exist_ok=True); np.savez_compressed('gav/pieces.npz', **{k+'_'+c: v[i] for k, v in P.items() for i, c in enumerate('VF')})
