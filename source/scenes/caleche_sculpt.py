# la calèche : le cheval bai au trot (8 temps, pattes articulées), le cocher (un chien en melon et carrick vert), la caisse et le toit laqués
import numpy as np, math, sys
from sculpteur import Bloc
pi = math.pi; NF = 8
LG = {'av': (.425, .425), 'ar': (.41, .42)}
def pied(u, L, H):   # la trajectoire d'un sabot : il pose, recule au sol, se lève et repart vers l'avant (-x)
    u %= 1.
    if u < .46: s = u/.46; return L*(s-.5), 0., 0.
    s = (u-.46)/.54; e = s*s*(3-2*s); return L*(.5-e), H*math.sin(pi*s**.85), math.sin(pi*min(1, s*1.25))**1.0 if s < .8 else 0.
def genou(h, f, l1, l2, sens):   # deux os : l'articulation plie vers l'avant (-1) ou l'arrière (+1)
    d = np.array(f)-np.array(h); D = min(float(np.hypot(*d)), l1+l2-.004); a = math.acos(max(-1, min(1, (l1*l1+D*D-l2*l2)/(2*l1*D)))); t = math.atan2(d[1], d[0]); k = np.array(h)+l1*np.array([math.cos(t-sens*a), math.sin(t-sens*a)]); k2 = np.array(h)+l1*np.array([math.cos(t+sens*a), math.sin(t+sens*a)])
    return k if (k[0]-k2[0])*sens > 0 else k2
def pattes(i):
    u = i/NF; R = []
    for av, q, ph in (('av', -1, 0), ('ar', 1, 0), ('av', 1, .5), ('ar', -1, .5)):
        x0 = -1.74 if av == 'av' else -.50; fx, fz, fl = pied(u+ph, .66 if av == 'av' else .62, .25 if av == 'av' else .17); H = (x0+.02+fx*.30, .95) if av == 'av' else (x0-.18+fx*.26, .93); y = q*(.15 if av == 'av' else .155)
        a = fl*(1.15 if av == 'av' else .8); F = (x0+fx+.055+.03*fl, fz+.145-.0*fl)   # le boulet
        K = genou(H, F, *LG[av], -1 if av == 'av' else 1); dx, dz = -.055, -.075; ca, sa = math.cos(a), math.sin(a); P = (F[0]+dx*ca-dz*sa*1.0, F[1]+dz*ca+dx*sa*0-.0); S = (P[0]+(-.03*ca+.055*sa), P[1]-.062*ca-.01*sa); R.append((av, q, y, H, tuple(K), F, P, S))
    return R, .016*math.cos(4*pi*u+.6)
def cheval(i):
    J, dz = pattes(i); u = i/NF; hoche = .02*math.sin(4*pi*u)
    b = Bloc((-2.65, -.4, .05), (-.15, .4, 2.3), .0125); C = b.chaine; Z = lambda P: [(p[0], p[1], p[2]+dz, p[3]) for p in P]
    C(Z([(-1.72, 0, 1.17, .285), (-1.42, 0, 1.125, .315), (-1.05, 0, 1.12, .322), (-.74, 0, 1.19, .285), (-.58, 0, 1.23, .25)]), .10, (1, .86, 1))
    b.boule((-1.93, 0, 1.17+dz), (.14, .20, .20), .10); b.cone((-1.72, 0, 1.40+dz), (-1.36, 0, 1.36+dz), .085, .07, .10, (1, .7, 1)); b.boule((-.62, 0, 1.33+dz), (.26, .215, .18), .10)
    for q in (-1, 1):
        b.boule((-1.74, q*.155, 1.12+dz), (.20, .115, .30), .07); b.cone((-1.62, q*.20, 1.38+dz), (-1.86, q*.18, 1.04+dz), .055, .06, .08); b.boule((-.58, q*.15, 1.10+dz), (.235, .135, .30), .08); b.cone((-.42, q*.10, 1.30+dz), (-.40, q*.13, 1.0+dz), .10, .085, .08)
    for q in (-1, 1): b.cone((-1.95, q*.225, .95+dz), (-1.60, q*.255, 1.28+dz), .010, .008, .09, moins=True); b.cone((-.84, q*.285, .90+dz), (-.82, q*.275, 1.24+dz), .010, .006, .09, moins=True)
    # l'encolure rouée, la tête sèche
    h = hoche; C(Z([(-1.74, 0, 1.30, .235), (-1.90, 0, 1.56, .175), (-2.02, 0, 1.79+h*.6, .130), (-2.07, 0, 1.90+h, .108)]), .09, (1, .72, 1)); [b.cone((-1.80, q*.10, 1.18+dz), (-2.03, q*.06, 1.74+dz+h), .06, .045, .07) for q in (-1, 1)]
    T = lambda x, y, z: (x, y, z+dz+h)
    b.boule(T(-2.145, 0, 1.845), (.125, .082, .130), .05); C([(*T(-2.12, 0, 1.92), .088), (*T(-2.30, 0, 1.765), .072), (*T(-2.44, 0, 1.635), .056), (*T(-2.485, 0, 1.585), .058)], .04, (1, .84, 1)); b.boule(T(-2.475, 0, 1.555), (.050, .046, .038), .03)
    for q in (-1, 1):
        b.boule(T(-2.17, q*.062, 1.80), (.085, .035, .085), .04); b.boule(T(-2.235, q*.070, 1.872), (.034, .02, .026), .03); b.cone(T(-2.16, q*.075, 1.905), T(-2.29, q*.062, 1.842), .012, .010, .025); b.cone(T(-2.25, q*.066, 1.80), T(-2.42, q*.048, 1.66), .012, .012, .03)
        b.boule(T(-2.512, q*.036, 1.612), (.020, .018, .024), .02); b.boule(T(-2.523, q*.046, 1.612), (.013, .014, .017), .008, True); b.boule(T(-2.243, q*.088, 1.874), (.020, .014, .017), .010, True)
        C([(*T(-2.065, q*.048, 1.965), .030), (*T(-2.085, q*.060, 2.045), .037), (*T(-2.10, q*.056, 2.125), .008)], .02, (.85, .75, 1)); b.cone(T(-2.105, q*.082, 2.0), T(-2.118, q*.068, 2.075), .012, .012, .012, moins=True)
    b.cone(T(-2.535, -.03, 1.572), T(-2.535, .03, 1.572), .006, .006, .010, moins=True); [b.cone(T(-2.53, q*.03, 1.57), T(-2.46, q*.05, 1.575), .006, .005, .010, moins=True) for q in (-1, 1)]
    ch = {}
    for n, (av, q, y, H, K, F, P, S) in enumerate(J):
        Hz = (H[0], H[1]+dz); m = ((H[0]+K[0])/2, (Hz[1]+K[1])/2)
        if av == 'av': C([(Hz[0], y, Hz[1]+.10, .115), (Hz[0], y, Hz[1]-.02, .092), (m[0]+.01, y, m[1], .066), (K[0], y, K[1]+.03, .048)], .05); b.boule((K[0]-.006, y, K[1]), (.052, .048, .058), .025)
        else: C([(Hz[0]+.10, y, Hz[1]+.20, .165), (Hz[0]+.03, y, Hz[1]+.02, .128), (m[0]+.01, y, m[1], .082), (K[0]-.012, y, K[1]+.035, .048)], .06); b.boule((K[0]-.004, y, K[1]), (.052, .043, .062), .025); b.cone((K[0]+.030, y, K[1]+.05), (K[0]+.004, y, K[1]-.08), .025, .020, .03)
        C([(K[0], y, K[1]-.02, .034), (K[0]*.8+F[0]*.2, y, K[1]*.8+F[1]*.2, .024)], .02)
    b.maille(f'cl_robe_{i}')
    # les balzanes (chaussettes blanches), puis les sabots
    b = Bloc((-2.5, -.3, -.02), (.1, .3, .62), .009)
    for (av, q, y, H, K, F, P, S) in J: v = np.array(K)-np.array(F); v = v/np.hypot(*v)*.085; b.chaine([(F[0]+v[0], y, F[1]+v[1], .0375), (F[0], y, F[1], .0455), (P[0], y, P[1], .0405)], .012, dep=lambda x, y, z, t: .0008*np.sin(z*160+x*90))
    b.maille(f'cl_balz_{i}')
    b = Bloc((-2.5, -.3, .05), (.1, .3, .80), .010)   # les extrémités noires du cheval bai : genoux, jarrets, canons
    for (av, q, y, H, K, F, P, S) in J: b.chaine([(K[0]+.004, y, K[1]+.065, .046), (K[0], y, K[1], .0585), (K[0], y, K[1]-.05, .044), ((K[0]+F[0])/2, y, (K[1]+F[1])/2, .0345), (F[0], y, F[1]+.05, .036)], .02); b.cone((K[0]+.022, y, K[1]-.06), (F[0]+.018, y, F[1]+.05), .015, .016, .015)
    b.maille(f'cl_bas_{i}')
    b = Bloc((-2.5, -.3, -.03), (.2, .3, .62), .008)
    for (av, q, y, H, K, F, P, S) in J:
        b.cone((P[0], y, P[1]-.004), (S[0], y, S[1]), .042, .058, .01); SS, (x, yy, z) = b.sub((S[0]-.13, y-.12, S[1]-.13), (S[0]+.13, y+.12, S[1]+.13)); e = np.array(S)-np.array(P); e = e/np.hypot(*e); b.D[SS] = np.maximum(b.D[SS], (x-S[0])*e[0]+(z-S[1])*e[1])
    b.maille(f'cl_sabot_{i}')
    # la crinière et la queue, mèches au vent
    b = Bloc((-2.5, -.32, .5), (.45, .3, 2.25), .0105); r = np.random.RandomState(5)
    for k in range(60):
        t = k/59; x = -2.05+.38*t**.9; z = 2.035-.545*t**1.15; x += .055+.02*t; o = r.uniform(-.03, .03); w = .022*math.sin(2*pi*(2*u)+k*.35); L = (.24+.13*math.sin(t*pi))*r.uniform(.75, 1.1); c_ = r.uniform(-.012, .012); e = r.uniform(-.012, .012)
        b.chaine([(x, e*.6, z+dz+h*(1-t), .013), (x+.030+w*.3, -.050-.03*t+c_, z-.04+dz, .0165), (x+.045+o*.6+w*.7, -.090-.07*t+c_, z-L*.42+dz, .0145), (x+.070+o+w*1.2, -.098-.085*t+c_, z-L*.75+dz, .0105), (x+.055+o*1.3+w*1.8, -.098-.085*t+c_, z-L+dz, .003)], .0035)
    for k in range(5): b.chaine([(*T(-2.06-.004*k, (k-2)*.014, 2.02), .015), (*T(-2.17, (k-2)*.024, 1.99), .017), (*T(-2.235-.006*k, (k-2)*.024, 1.90-.01*(k % 2)), .004)], .010)
    for k in range(40):   # la queue, fournie, portée haut par le trot
        a = k*2.399; ry = math.sqrt(k/40); oy, oz = ry*math.cos(a), ry*math.sin(a); w = lambda s: .045*math.sin(2*pi*u-s*2.2+k*.10)*s; L = r.uniform(.78, 1.08)
        b.chaine([(-.37, oy*.022, 1.385+oz*.018+dz, .022), (-.25+oz*.02, oy*.045, 1.36+oz*.035+dz, .020), (-.155+oz*.055, oy*.080+w(.3), 1.20+oz*.03+dz, .019), (-.105+oz*.085, oy*.105+w(.7), .96, .017), (-.085+oz*.095, oy*.085+w(1.0), .96-.24*L, .012), (-.055+oz*.07, oy*.05+w(1.25), .96-.42*L, .003)], .0045)
    b.maille(f'cl_crin_{i}')
    b = Bloc((-2.3, -.14, 1.8), (-2.15, .14, 1.98), .003); [b.boule(T(-2.238, q*.082, 1.873), (.0205, .0135, .0175), .003) for q in (-1, 1)]; b.maille(f'cl_oeilc_{i}')
fur = lambda x, y, z, t=0: .0022*np.sin(x*210+z*90)*np.sin(z*170+y*120)
def cocher():   # même assise que le lièvre de l'automobile : on garde ses vêtements, on refait la tête, le melon, le grand collet
    B = lambda a, b, h=.0062: Bloc(a, b, h)
    b = B((-.45, -.36, .5), (.34, .36, 1.2)); b.boule((0, 0, .875), (.150, .142, .150), .03, dep=fur); b.cone((.02, 0, .56), (.01, 0, .76), .08, .095, .05)
    b.boule((-.055, 0, .94), (.095, .11, .07), .04, dep=fur); b.cone((-.10, 0, .845), (-.255, 0, .820), .076, .056, .045, (1, 1.05, .92), dep=fur); [b.boule((-.215, q*.030, .800), (.062, .036, .040), .02, dep=fur) for q in (-1, 1)]; b.cone((-.10, 0, .775), (-.215, 0, .762), .045, .032, .02); [b.chaine([(-.285, q*.008, .795, .006), (-.24, q*.052, .775, .007), (-.17, q*.072, .792, .006)], .012) for q in ()]; [b.cone((-.270, q*.012, .781), (-.165, q*.066, .776), .006, .005, .012, moins=True) for q in (-1, 1)]
    for q in (-1, 1): b.boule((-.125, q*.064, .906), .031, .02, True); b.boule((-.125, q*.060, .948), (.030, .030, .013), .02)
    b.maille('co_poil')
    b = B((-.25, -.32, .5), (.3, .32, 1.05))   # les oreilles tombantes
    for q in (-1, 1): b.chaine([(.03, q*.125, .975, .036), (.045, q*.168, .90, .058), (.04, q*.178, .79, .062), (.02, q*.165, .715, .030)], .035, (1, .42, 1), dep=fur)
    b.maille('co_oreilles')
    b = B((-.36, -.1, .74), (-.18, .1, .93), .003); b.boule((-.292, 0, .855), (.026, .036, .023), .012); [b.boule((-.312, q*.020, .850), (.010, .009, .007), .006, True) for q in (-1, 1)]; b.maille('co_nez')
    b = B((-.3, -.2, .8), (0, .2, 1.0), .003); [b.boule((-.127, q*.064, .906), (.028, .028, .030), .004) for q in (-1, 1)]; b.maille('co_oeil')
    b = B((-.3, -.2, .8), (0, .2, 1.0), .0025); [b.boule((-.1425, q*.073, .903), (.0135, .0195, .0235), .002) for q in (-1, 1)]; b.maille('co_pupille')
    b = B((-.36, -.2, .7), (-.1, .2, .86), .0035); [b.chaine([(-.275, q*.012, .806, .015), (-.25, q*.055, .790, .020), (-.215, q*.100, .775, .015), (-.195, q*.135, .780, .004)], .010, dep=lambda x, y, z, t: .0014*np.sin(y*420+z*180)) for q in (-1, 1)]; b.maille('co_moustache')
    b = B((-.3, -.28, .92), (.3, .28, 1.24), .0055)   # le chapeau melon, un peu en arrière
    b.boule((.012, 0, 1.035), (.150, .143, .150), .01); S, (x, y, z) = b.sub((-.3, -.28, .92), (.3, .28, 1.24)); b.D[S] = np.maximum(b.D[S], .985-z)
    rr = np.hypot((x-.012)/1.08, y); bord = np.maximum(np.abs(z-(.986+.55*np.maximum(rr-.15, 0)**1.0*(np.abs(y) > .1)*.5+.9*np.maximum(rr-.17, 0)*0+.028*(np.abs(y)/.2)**2))-.008, rr-.212); b.mix(S, bord.astype('f4'), .012); b.maille('co_melon')
    b = B((-.3, -.28, .94), (.3, .28, 1.1), .004); L = [(.012+.153*math.cos(t), .146*math.sin(t), 1.008) for t in np.linspace(0, 2*pi, 41)]; [b.cone(p, q, .010, .010, .004, (1, 1, 1.9)) for p, q in zip(L[:-1], L[1:])]; b.maille('co_ruban')
    b = B((-.36, -.42, .2), (.36, .42, .68), .0065)   # le collet du carrick, deux étages
    for z0, z1, r0, r1 in ((.27, .56, .305, .135), (.36, .60, .255, .125)):
        S, (x, y, z) = b.sub((-.36, -.42, .2), (.36, .42, .68)); t = np.clip((z-z0)/(z1-z0), 0, 1); R_ = r0+(r1-r0)*t**1.5; th = np.arctan2(y, x); d = np.abs(np.hypot(x*1.06, y*.93)-R_+.008*np.sin(9*th)*(1-t))-.011; b.mix(S, (np.maximum(d, np.maximum(z0-z, z-z1))*.8).astype('f4'), .006)
    b.maille('co_collet')
    b = B((-.30, -.2, .36), (0, .2, .68), .0045); [b.chaine([(-.11, q*.07, .60, .036), (-.155, q*.03, .565, .034), (-.165, -.01*q, .52, .030)], .012) for q in (-1, 1)]; b.boule((-.175, 0, .545), (.030, .034, .030), .01); [b.chaine([(-.17, q*.012, .53, .020), (-.19, q*.03, .46, .032), (-.185, q*.036, .40, .034)], .01, (.5, 1, 1), dep=lambda x, y, z, t: .003*np.sin(y*260)) for q in (-1, 1)]; b.maille('co_cravate')
def caisse():
    # la caisse galbée : panneaux du bas, d'un seul volume laqué
    b = Bloc((.75, -.68, .45), (2.6, .68, 1.32), .011); S, (x, y, z) = b.sub((.75, -.68, .45), (2.6, .68, 1.32)); t = np.clip((1.24-z)/.62, 0, 1); x0 = .90+.24*t**2.6; x1 = 2.43-.40*t**2.2; w = .56-.13*t**2; q = np.stack([np.abs(x-(x0+x1)/2)-(x1-x0)/2+.05, np.abs(y)-w+.05]); d = np.hypot(np.maximum(q[0], 0), np.maximum(q[1], 0))+np.minimum(np.maximum(q[0], q[1]), 0)-.05; b.D[S] = np.minimum(b.D[S], np.maximum(d*.85, np.maximum(.60-z, z-1.24))); b.maille('ca_bas')
    b = Bloc((.7, -.74, 1.72), (2.65, .74, 2.15), .011); S, (x, y, z) = b.sub((.7, -.74, 1.72), (2.65, .74, 2.15)); d = (np.abs((x-1.67)/.86)**3.2+np.abs(y/.63)**3.2+np.abs(np.maximum(z-1.80, 0)/.25)**2.0)**(1/2.6)-1; b.D[S] = np.minimum(b.D[S], np.maximum(d*.24, 1.80-z)); b.maille('ca_toit')
if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or 'cheval' in a: [cheval(i) for i in range(NF)]
    if not a or 'cocher' in a: cocher()
    if not a or 'caisse' in a: caisse()
