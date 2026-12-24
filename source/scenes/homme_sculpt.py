# les hommes de l'histoire, sculptés d'après les dessins de Germain : python homme_sculpt.py eiffel|tesla|baron ; même squelette que Hugo
import numpy as np, math, sys, os, hugo_sculpt as h
from hugo_sculpt import B, coque, plaque, f_, S, C, pi, bande_, tube, pli, imax
P = h.P; P.clear(); QUI = sys.argv[1] if len(sys.argv) > 1 else 'eiffel'
BASE = dict(kx=1.15, HZ=1.458, OE=(.056, -.093), RO=.036, hau=.39, bas=.38, larg=.8, tombe=0., crane=(.118, .137, .137), joue=(.1, .1, .1), nez=1., nezl=0., ride=1., machoire=.072, menton=.043, HM=0., torse=1., ventre=0., veste=.63, ouv=.46, gilet_bas=.70)
CFG = dict(eiffel=dict(crane=(.118, .128, .137)), tesla=dict(kx=1.06, OE=(.052, -.094), crane=(.108, .125, .132), joue=(.09, .098, .1), hau=.37, bas=.36, machoire=.062, menton=.036, nez=.92, nezl=.012, ride=0., torse=.9, ouv=.40, HM=-.0), baron=dict(kx=1.0, OE=(.05, -.096), crane=(.106, .132, .13), joue=(.088, .1, .1), hau=.31, bas=.33, machoire=.058, menton=.032, nez=1.05, nezl=.01, ride=.7, torse=.92, veste=.36, ouv=.42, tombe=.0, mechant=1.))
K = dict(BASE, **CFG[QUI]); HZ, KX, RO = K['HZ'], K['kx'], K['RO']; ME = []; MB = []; SO = []
def amande(a): t = np.clip(np.abs(a)/K['larg'], 0, 1); return K['hau']*(1-t**2.3)+K['tombe']*(.35-a)*.9+K.get('mechant', 0)*(.13*a-.02), -K['bas']*(1-t**2.5)
def dirv(az, el): return np.array([S(az)*C(el), -C(az)*C(el), S(el)])
def sculpter_tete():
    b = B((-.22, -.22, 1.12), (.22, .22, 1.74), .0031); cr = K['crane']; b.boule((0, .012, HZ+.07), cr, .02); b.boule((0, -.022, HZ-.03), K['joue'], .06); m, n = K['machoire'], K['menton']
    b.cone((0, -.042, HZ-.095), (0, -.075, HZ-.158), m, n, .045, (1.12, .95, 1)); [b.boule((q*.066, -.076, HZ-.03), (.03, .026, .022), .035) for q in (-1, 1)]; [b.cone((q*.09, -.0, HZ-.06), (q*.05, -.06, HZ-.15), .03, .026, .04) for q in (-1, 1)]
    b.boule((0, -.094, HZ+.075), (.08, .04, .055), .05); [b.cone((q*.022, -.115, HZ+.03), (q*.085, -.093, HZ+.036), .013, .011, .02) for q in (-1, 1)]   # arcades
    z = K['nez']; l = K['nezl']; b.cone((0, -.114, HZ+.02), (0, -.146-l*.5, HZ-.04), .0095*z, .0125*z, .02); b.boule((0, -.153-l, HZ-.05), (.0148*z, .0155*z, .0135*z), .014); [b.boule((q*.0145*z, -.1395-l*.4, HZ-.0545), (.0095*z, .0115*z, .0088*z), .009) for q in (-1, 1)]; [b.boule((q*.0075*z, -.149-l*.6, HZ-.0645), (.0036, .0055, .004), .004, True) for q in (-1, 1)]
    for q in (-1, 1):
        E = np.array([q*K['OE'][0], K['OE'][1], HZ]); Sx, (x, y, zz) = b.sub(E-.075, E+.075); X, Y, Z = q*(x-E[0]), y-E[1], zz-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; an = np.arctan2(X, -Y); el = np.arcsin(np.clip(Z/ro, -1, 1)); hau, bas = amande(an); ap = np.minimum(np.minimum(hau-el, el-bas), K['larg']-np.abs(an))*RO; ap = np.where(Y > .01, -.02, ap)
        d = np.maximum(ro-(RO+.0048), ap); o = np.maximum(b.D[Sx], -(ro-RO-.0008)); hh = np.maximum(.016-np.abs(o-d), 0)/.016; D = np.maximum(np.minimum(o, d)-hh*hh*.004, -(ro-RO-.0006)); D = D+.0022*np.exp(-((ro-RO-.0055)/.004)**2)*np.exp(-((el-hau-.16)/.05)**2)*(np.abs(an) < .9)+K['ride']*.0018*np.exp(-((el-bas+.30)/.06)**2)*np.exp(-((ro-RO-.007)/.008)**2)*(np.abs(an-.05) < .75); b.D[Sx] = np.maximum(D, np.where((Y < -.004) & (ap > 0), ap, -1))
        zo = HZ-.026; x = q*(cr[0]+.001); b.boule((x, .018, zo), (.02, .032, .045), .012); b.boule((x+q*.0125, .01, zo+.004), (.009, .018, .028), .009, True); b.chaine([(x+q*.004, -.008, zo-.022, .0062), (x+q*.013, -.004, zo+.018, .0068), (x+q*.018, .015, zo+.038, .0072), (x+q*.02, .038, zo+.025, .0074), (x+q*.016, .044, zo-.004, .007), (x+q*.008, .031, zo-.038, .0078)], .006); b.chaine([(x+q*.013, .021, zo+.022, .004), (x+q*.014, .031, zo, .0042), (x+q*.01, .021, zo-.022, .004)], .005); b.boule((x+q*.009, -.004, zo-.004), (.006, .006, .009), .006)
    b.boule((0, -.112, HZ-.114), (.034, .015, .022), .03); Sx, (x, y, z) = b.sub((-.1, -.2, HZ-.17), (.1, -.05, HZ+.15)); lig = HZ-.108+K['HM']*x*x*0+2.2*x*x*(1 if QUI != 'baron' else 2.6); dl = z-lig; w = np.clip((.034-np.abs(x))/.01, 0, 1); w = w*w*(3-2*w); g = lambda c, e: np.exp(-((dl-c)/e)**2)
    b.D[Sx] += (w*(.0036*g(0, .0019)-.0022*g(.0055, .0036)-.0036*g(-.0078, .0048)*np.exp(-(x/.02)**2)+.0016*g(-.018, .006))).astype('f4')
    if K['ride']: ax = np.abs(x); rr = K['ride']; b.D[Sx] += (rr*(.0016*np.exp(-((ax-.035-.42*np.clip(HZ-.055-z, 0, .06))/.0045)**2)*(z < HZ-.045)*(z > HZ-.115)+.0011*np.exp(-((z-HZ-.088-.004*np.cos(x*40))/.0024)**2)*(ax < .062)+.0010*np.exp(-((z-HZ-.107-.003*np.cos(x*36+1))/.0022)**2)*(ax < .05)+.0013*np.exp(-((ax-.0085)/.002)**2)*np.exp(-((z-HZ-.042)/.012)**2))).astype('f4')
    b.cone((0, .02, 1.14), (0, .024, 1.36), .063, .064, .035); b.fin('peau')
    pv = P['peau'][0]; surf = lambda x, z: float(np.sort(pv[(np.abs(pv[:, 0]-x) < .0045) & (np.abs(pv[:, 2]-z) < .0045), 1])[:3].mean())
    b = B((-.14, -.2, HZ), (.14, -.02, HZ+.1), .0022); fro = .013 if QUI == 'baron' else 0
    for q in (-1, 1):
        L = [(x_, surf(x_, z_)-.0008, z_) for t in np.linspace(0, 1, 11) for x_, z_ in [(q*(.02+.07*t), HZ+.031+(.0115*S(min(1, t*1.15)*2.3)-.006*t if QUI != 'baron' else -.0125+.052*t-.03*t*t*t))]]; SO.append(np.array(L))
        for i, (p, r) in enumerate(zip(L[:-1], L[1:])): e = lambda t: .0066*(.7+.45*S(min(1, t*1.3+.12)*pi*.62))*(1-.62*t**2.2); b.cone(p, r, e(i/10), e((i+1)/10), .003, (1, .65, 1), dep=lambda x, y, z, t, q=q: .0007*np.sin(x*q*620-z*760))
    b.fin('sourcils'); b = B((-.14, -.2, HZ-.06), (.14, -.03, HZ+.06), .002)
    for q in (-1, 1): E = np.array([q*K['OE'][0], K['OE'][1], HZ]); L = [tuple(E+(RO+.0046)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(-K['larg']*.95, K['larg'], 21) for e in [amande(t)[0]-.01]]; bande_(b, L, .0012, .0015)
    b.fin('cils')
# ------------------------------------------------ cheveux et barbe : des mèches couchées sur le crâne
EC = lambda: (np.array([0, .016, HZ+.07]), np.array(K['crane'])+[.008, .010, .012])
def meche(b, dirs, r0, gon=.0, k=.002, dest=None, pointe=1.7, h0=0., plat=(1, 1, 1), fin_=0.):
    """dirs : suite de (azimut, site[, hauteur]) ; la mèche glisse de l'une à l'autre sur le crâne"""
    c, R = EC(); n = 14; T = np.linspace(0, 1, n); m = len(dirs)-1; D = np.array([dirv(d[0], d[1]) for d in dirs]); HH = np.array([d[2] if len(d) > 2 else 0 for d in dirs]); Q = []
    for t in T: u = t*m; i = min(m-1, int(u)); f = u-i; f = f*f*(3-2*f)*.5+f*.5; v = D[i]*(1-f)+D[i+1]*f; v /= np.linalg.norm(v); hh = HH[i]*(1-f)+HH[i+1]*f+gon*S(t*pi)+h0+fin_*t**3; p = c+v*(R+hh); Q.append((*p, max(.0009, r0*(1-t**pointe)**.8*(.6+.55*S(min(1, t*2.2)*pi*.5)))))
    Q = np.array(Q); Q[1:-1, :3] = (Q[:-2, :3]+2*Q[1:-1, :3]+Q[2:, :3])/4; (ME if dest is None else dest).append(Q); T_l = np.gradient(Q[:, :3], axis=0); nr = (Q[:, :3]-c)/R; sd = np.cross(T_l, nr); sd /= np.linalg.norm(sd, axis=1, keepdims=True); sd = sd[n//2]; b.chaine([tuple(q) for q in Q], k, plat, lambda x, y, z, t: .0012*np.sin((x*sd[0]+y*sd[1]+z*sd[2])*560)+.0005*np.sin((x*sd[0]+y*sd[1]+z*sd[2])*1150)); return Q
def cheveux():
    rr = np.random.default_rng(4); b = B((-.24, -.22, 1.24), (.24, .26, 1.78), .0033); c, R = EC(); Sx, (x, y, z) = b.sub((-.24, -.22, 1.24), (.24, .26, 1.78)); u, v, w = (x-c[0])/R[0], (y-c[1])/R[1], (z-c[2])/R[2]; ro = np.sqrt(u*u+v*v+w*w)+1e-6; az = np.arctan2(u, -v); el = np.arcsin(np.clip(w/ro, -1, 1)); aa = np.abs(az)
    # la lisière des cheveux : front, tempes, autour de l'oreille, nuque
    li = np.interp(aa, [0, .45, .8, 1.02, 1.12, 1.3, 1.72, 1.95, 2.3, 3.2], [.52, .56, .50, .22, -.42, -.40, -.18, -.7, -1.05, -1.15]) if QUI != 'baron' else np.interp(aa, [0, .45, .8, 1.02, 1.12, 1.3, 1.72, 1.95, 2.3, 3.2], [.5, .52, .46, .2, -.5, -.46, -.18, -.62, -.92, -1.0])
    d = np.maximum((ro-1)*.13-.001-.0012*np.sin(az*30+el*18), (li-el)*.11); b.mix(Sx, d.astype('f4'), .003)
    if QUI == 'eiffel':   # grisonnants, ondulés, rejetés en arrière depuis une raie sur le côté
        for i, a0 in enumerate(np.linspace(-.98, .62, 12)): meche(b, [(a0, .50+.05*S(i*2.1), .003), (a0*.75-.30, .84, .013+.004*(i % 2)), (a0*.4-1.0, 1.10, .011), (-1.9-.25*S(i*1.3)+.35*a0, .66, .009), (-2.3-.2*S(i)+.5*a0, .05, .006)], .0215*rr.uniform(.85, 1.15), .006, fin_=.004)
        for i, a0 in enumerate(np.linspace(.50, 1.02, 7)): meche(b, [(a0, .50, .004), (a0+.10, .84, .013+.003*(i % 2)), (a0+.55, 1.02-.07*i, .011), (2.0+.12*i, .60, .009), (2.2+.12*i, .02, .006)], .0205*rr.uniform(.9, 1.1), .006, fin_=.004)
        for i in range(6): meche(b, [(-.92-.10*i, .56+.03*i, .004), (-1.15-.10*i, .80, .012), (-1.6-.1*i, .72, .012), (-2.1-.08*i, .25, .007)], .0205, .006)
        for i in range(5): meche(b, [(-.1+.12*i, .80, .007), (.2+.16*i, 1.18, .012), (2.2-.1*i, 1.1, .010), (2.5-.12*i, .5, .008)], .020, .005)
        for i in range(9): a = 1.6+.17*i; meche(b, [(a-.9*(a < 2.4), .95, .004), (a, .62, .008), (a+.1*S(i*2.), .2, .004)], .021, .006)
        for q in (-1, 1):
            for i in range(6): meche(b, [(q*(1.02+.13*i), .40-.02*i, .003), (q*(1.5+.13*i), .16, .008), (q*(1.98+.13*i), -.2, .006), (q*(2.12+.14*i), -.52-.05*(i % 2), .006)], .0165*rr.uniform(.9, 1.15), .004, fin_=.010)
            meche(b, [(q*1.04, .3), (q*1.09, .0), (q*1.13, -.36)], .013); meche(b, [(q*1.16, .34), (q*1.22, .02), (q*1.2, -.3)], .013)
        for i in range(11): a = -3.14+.57*i-.0; a = 2.05+.2*i; meche(b, [(a-.12, .62-.1*(i % 2), .0), (a+.05*S(i*1.7), -.05, .008), (a+.07*S(i*2.3), -.66, .005), (a+.08*S(i*2.3), -1.12, .004)], .0215*rr.uniform(.9, 1.1), .003, fin_=.004)
    elif QUI == 'tesla':   # bruns, raie au milieu, plaqués vers les côtés
        for q in (-1, 1):
            for i in range(9): t = i/8; meche(b, [(q*(.10+.0*t), .60+.85*t, .004), (q*(.62+.5*t), .68+.42*t, .014-.006*t), (q*(1.15+.75*t), .46-.0*t, .009), (q*(1.55+.75*t), .1-.1*t, .004)], .0205*rr.uniform(.9, 1.1), .007, fin_=.003)
            for i in range(5): meche(b, [(q*(1.0+.14*i), .42, .003), (q*(1.4+.15*i), .14, .006), (q*(1.86+.14*i), -.22, .004), (q*(2.05+.15*i), -.52, .003)], .0155, .003, fin_=.004)
            meche(b, [(q*1.04, .3), (q*1.09, .0), (q*1.13, -.38)], .012); meche(b, [(q*1.16, .34), (q*1.22, .02), (q*1.2, -.32)], .012)
        for i in range(12): a = 2.0+.2*i; meche(b, [(a, .55, .004), (a, .1, .007), (a+.04*S(i*2.3), -.5, .003), (a+.04*S(i*2.3), -1.12, .003)], .0205, .003)
    else:   # le Baron : noirs, courts, sous le haut-de-forme
        for q in (-1, 1):
            for i in range(7): meche(b, [(q*(.98+.16*i), .36, .002), (q*(1.18+.17*i), .1, .005), (q*(1.45+.2*i), -.24, .004), (q*(1.75+.2*i), -.55, .002)], .0155, .002, fin_=.005)
            meche(b, [(q*1.04, .3), (q*1.09, .0), (q*1.11, -.52)], .014); meche(b, [(q*1.18, .34), (q*1.24, .02), (q*1.2, -.46)], .014)
        for i in range(12): a = 2.0+.2*i; meche(b, [(a, .4, .003), (a, .0, .006), (a+.05*S(i*2.3), -.55, .003), (a+.05*S(i*2.3), -.95, .0)], .0205, .003)
        b.D = np.maximum(b.D, np.maximum(b.X[2][None, None, :]-(HZ+.100), -1))
    if QUI != 'baron': b.D = np.maximum(b.D, -9)
    b.fin('cheveux')
def poil(b, Q, k=.003, dep=1.): MB.append(np.array(Q)); b.chaine(Q, k, (1, 1, 1), lambda x, y, z, t: dep*(.0012*np.sin(x*520+z*40)+.0005*np.sin(x*1100+y*200)))
def barbe():
    b = B((-.18, -.23, HZ-.26), (.18, .06, HZ+.0), .0027); rr = np.random.default_rng(9)
    if QUI == 'eiffel':
        for q in (-1, 1): bande_(b, [(q*.112, -.004, HZ-.045), (q*.107, -.02, HZ-.095), (q*.086, -.056, HZ-.145), (q*.045, -.094, HZ-.172), (0, -.108, HZ-.178)], (.012, .022, .031, .034, .034), .02)
        b.boule((0, -.108, HZ-.158), (.04, .03, .03), .02)
        for q in (-1, 1):   # la barbe : des mèches qui descendent en suivant la mâchoire
            for i in range(9): t = i/8; x = .113-.105*t; y = -.012-.112*t**.75; z0 = HZ-.05-.088*t**.7; L = .075+.012*S(i*2.); poil(b, [(q*(x+.004), y-.004, z0, .009), (q*x, y-.018, z0-L*.4, .0155), (q*x*.9, y-.02, z0-L*.75, .0125), (q*x*.8, y-.012, z0-L-.006*rr.random(), .001)])
            for i in range(6): t = i/5; x = .1-.095*t; y = -.05-.075*t; z0 = HZ-.115-.03*t; poil(b, [(q*x, y, z0, .010), (q*x*.93, y-.014, z0-.03, .0155), (q*x*.8, y-.012, z0-.066, .0115), (q*x*.66, y+.002, z0-.092+.012*(1-t), .001)])
        for x in (-.022, 0, .022): poil(b, [(x, -.128, HZ-.128, .007), (x, -.142, HZ-.15, .0125), (x*.9, -.14, HZ-.185, .012), (x*.6, -.122, HZ-.222, .001)])
        # la bouche reste dégagée
        Sx, (x, y, z) = b.sub((-.05, -.2, HZ-.135), (.05, -.05, HZ-.08)); b.D[Sx] = np.maximum(b.D[Sx], -(np.sqrt((x/.036)**2+((z-HZ+.111)/.0135)**2)-1)*.012*np.where(y > -.0, 0, 1)).astype('f4')
        for q in (-1, 1):
            for i in range(4): poil(b, [(q*.004, -.150+.002*i, HZ-.079-.0035*i, .0065), (q*.03, -.153+.004*i, HZ-.087-.004*i, .0115), (q*.062, -.134+.006*i, HZ-.103-.003*i, .0095), (q*(.088-.004*i), -.112+.006*i, HZ-.096-.006*i, .001)])
    elif QUI == 'tesla':
        for q in (-1, 1):
            for i in range(3): poil(b, [(q*.003, -.144+.002*i, HZ-.082-.0035*i, .0045), (q*.018, -.1445+.003*i, HZ-.0865-.003*i, .0066), (q*.036, -.132+.004*i, HZ-.0955-.003*i, .0048), (q*.05, -.12+.004*i, HZ-.105, .0008)])
    else:   # moustache en pointes relevées, bouc en pointe
        for q in (-1, 1):
            for i in range(3): poil(b, [(q*.003, -.148+.002*i, HZ-.083-.003*i, .005), (q*.022, -.149+.003*i, HZ-.0905-.003*i, .0086), (q*.046, -.134+.004*i, HZ-.0985-.002*i, .0066), (q*.068, -.116+.003*i, HZ-.088, .0042), (q*.083, -.104, HZ-.066+.004*i, .0008)])
        for x in np.linspace(-.024, .024, 7): poil(b, [(x*.8, -.112+abs(x)*.5, HZ-.135, .006), (x, -.122+abs(x)*.5, HZ-.16, .0105), (x*.55, -.124+abs(x)*.3, HZ-.198, .0075), (x*.1, -.12, HZ-.236-.01*(1-abs(x)/.024), .0008)])
        poil(b, [(0, -.128, HZ-.124, .004), (0, -.13, HZ-.134, .0055), (0, -.124, HZ-.15, .003)])
    b.fin('barbe')
# ------------------------------------------------ le costume
T_ = K['torse']; tor = f_([.62, .72, .80, .92, 1.0, 1.08, 1.13, 1.17, 1.2], np.array([.150, .150, .143, .143, .152, .160, .155, .13, .07])*T_); ASP = .76
RJ0 = f_([.36, .5, .62, .70, .78, .88, .98, 1.06, 1.12, 1.155, 1.18, 1.2], np.array([.205, .19, .178, .170, .162, .160, .172, .187, .193, .188, .155, .085])*T_)
RJ = RJ0
def revers(b, PO, ep=.0046, base=.0062, roul=.004):
    """un revers : contour (écart, hauteur) plaqué sur le vêtement"""
    Sx, (x, y, z) = b.sub((-.2, -.22, PO[:, 1].min()-.02), (.2, .0, PO[:, 1].max()+.02)); ax = np.abs(x); P0, Z0 = np.broadcast_arrays(ax[:, 0, :], z[:, 0, :]); d = np.full(P0.shape, 9.); sg = np.ones(P0.shape)
    for (ax_, az), (bx, bz) in zip(PO, np.roll(PO, 1, 0)): ex, ez = bx-ax_, bz-az; wx, wz = P0-ax_, Z0-az; t = np.clip((wx*ex+wz*ez)/(ex*ex+ez*ez), 0, 1); d = np.minimum(d, (wx-ex*t)**2+(wz-ez*t)**2); c1, c2, c3 = Z0 >= az, Z0 < bz, ex*wz > ez*wx; sg = np.where((c1 & c2 & c3) | (~c1 & ~c2 & ~c3), -sg, sg)
    d2 = (sg*np.sqrt(d))[:, None, :]; ys = -ASP*np.sqrt(np.maximum(1e-4, RJ(z)**2-ax*ax))-base-roul; q_ = np.abs(y-ys)*.72-ep; D2 = imax(d2, q_, .003)+.0011*np.exp(-((d2+.0075)/.0013)**2)*(y < ys); b.mix(Sx, D2.astype('f4'), .003)
def costume():
    # pantalon droit à pli
    b = B((-.23, -.17, .07), (.23, .18, .9), .0046); b.boule((0, .008, .775), (.128*T_, .092, .1), .04)
    for q in (-1, 1): b.chaine([(q*.068*KX**.5, .006, .765, .079*T_), (q*.076*KX**.5, .004, .6, .068), (q*.084*KX**.5, 0, .42, .0585), (q*.09*KX**.5, .008, .26, .0545), (q*.092*KX**.5, .012, .115, .0565)], .035, dep=lambda x, y, z, t, q=q: .003*pli(z*50+x*20*q+y*20)*np.exp(-((z-.43)/.05)**2)*(.4+.6*(y > -.02))+.0038*pli(z*70+y*22)*np.exp(-((z-.16)/.035)**2)+.003*pli(z*46-x*52*q+.5)*np.exp(-((z-.7)/.05)**2)-.0032*np.exp(-((x-q*(.087-.018*np.clip((z-.43)/.3, 0, 1)))/.0045)**2)*(z < .72)-.0011*np.exp(-((y-.012)/.0018)**2))
    b.D = np.maximum(b.D, np.maximum(.105-b.X[2][None, None, :]+.12*np.clip(-b.X[1][None, :, None], -.05, .06)*-1, -1)).astype('f4'); b.fin('pantalon')
    # souliers vernis
    b = B((-.2, -.22, -.004), (.2, .12, .15), .003)
    for q in (-1, 1): x = q*.095*KX**.5; o = q*.012; b.chaine([(x, .022, .13, .047), (x, .024, .06, .046)], .02); b.cone((x, .0, .05), (x+o*.6, -.09, .034), .046, .037, .03, (1, 1, .86)); b.boule((x+o, -.122, .034), (.043, .062, .03), .02); Sx, (X, Y, Z) = b.sub((x-.08, -.22, 0), (x+.08, .1, .15)); b.D[Sx] += (.0014*np.exp(-((Y+.094-.4*(X-x)**2*20)/.0016)**2)*(Z > .025)+.0012*np.exp(-((Y-.005-.12*(Z-.06))/.0016)**2)*(Z > .04)).astype('f4')
    b.D = np.maximum(b.D, np.maximum(.010-b.X[2][None, None, :], -1)); b.fin('bottes'); b = B((-.2, -.22, -.006), (.2, .12, .05), .003)
    for q in (-1, 1): x = q*.095*KX**.5; Sx, (X, Y, Z) = b.sub((x-.08, -.22, -.006), (x+.08, .11, .05)); cx = x+q*.012*np.clip(-Y/.1, 0, 1.3); d2 = np.hypot((X-cx)/np.interp(Y, [-.18, -.1, -.02, .06], [.046, .051, .046, .046]), np.where(Y < -.1, (Y+.1)/.086, np.where(Y > .02, (Y-.02)/.055, 0)))-1; b.mix(Sx, np.maximum(d2*.045, np.maximum(-Z+np.where((Y > -.035) & (Y < .0), .007, 0), Z-.0145)).astype('f4'), .003)
    b.fin('semelles'); zl = np.linspace(.066, .096, 4); yl = np.interp(zl, [.06, .075, .09, .1], [-.094, -.074, -.054, -.044])-.002; b = B((-.17, -.17, .03), (.17, -.01, .13), .002)
    for q in (-1, 1): x = q*.095*KX**.5+q*.004; [bande_(b, [(x-.014, yl[k]+.004, zl[k]), (x, yl[k]-.0026, zl[k]+.001), (x+.014, yl[k]+.004, zl[k])], .0021, .0015) for k in range(4)]
    b.fin('lacets')
    # gilet, boutons, chaîne de montre
    zb = K['gilet_bas']; fr = lambda x_, z_, e=0.: -(ASP*.97*math.sqrt(max(1e-5, float(tor(z_))**2-x_*x_))+.004+e); b = B((-.2, -.17, zb-.05), (.2, .17, 1.22), .004); Sx, (x, y, z) = b.sub((-.2, -.17, zb-.05), (.2, .17, 1.22)); ax = np.abs(x); d = (np.hypot(x, y/(ASP*.97))-tor(z)-.003*(x > .004)*(y < 0)*(ax < .1))*.8; bas = zb+.03-.032*np.clip(1-np.abs(ax-.036)/.036, 0, 1); vo = (ax-.075*np.clip((z-1.0)/.14, 0, 1.4))*.8; d = np.maximum(d, np.maximum((bas-z)*.75, z-1.18)); d = np.maximum(d, np.where((y < 0) & (z > .99), -vo, -1)); d = d+.0012*np.exp(-((vo-.010)/.0015)**2)*(y < 0)*(z > .985)+.0012*np.exp(-((z-bas-.010)/.0015)**2)*(y < 0); b.D[Sx] = d.astype('f4')
    for q in (-1, 1): bande_(b, [(q*(.03+.035*t), fr(.03+.035*t, .85, .002), .85+.004*t) for t in np.linspace(-.3, 1, 5)], .0042, .002, (1, .5, 1))
    b.fin('gilet'); b = B((-.1, -.17, .7), (.1, -.05, 1.04), .0024); [(b.boule((.006, fr(.006, z, .0035), z), (.0082, .0045, .0082), .001), b.boule((.006, fr(.006, z, .008), z), (.0048, .002, .0048), .001, True)) for z in np.linspace(.765, .99, 6)]; b.fin('boutons')
    if QUI != 'tesla':
        b = B((-.11, -.18, .72), (.11, -.06, .9), .0019)
        for q in (-1, 1):
            L = [(q*.075*t+.006*(1-t), fr(q*.075*t, .858, .006), .872-.05*S(t*pi*.86)*(1-.15*t)-.004*t) for t in np.linspace(0, 1, 22)]
            for i in range(21): m = (np.array(L[i])+np.array(L[i+1]))/2; b.boule(tuple(m), (.0034, .0024, .0026) if i % 2 else (.0024, .0026, .0034), .0008)
        b.fin('chaine')
    # chemise à col cassé, cravate
    zc = 1.185; b = B((-.16, -.14, .98), (.16, .13, 1.32), .0034); Sx, (x, y, z) = b.sub((-.16, -.14, .98), (.16, .13, 1.24)); b.D[Sx] = np.maximum((np.hypot(x, y/(ASP*.97))-tor(z)+.006)*.8, np.maximum(.98-z, z-1.19)).astype('f4'); b.cone((0, .018, 1.16), (0, .020, 1.296), .073, .068, .02); b.D = np.maximum(b.D, (b.X[2][None, None, :]-(1.283+.30*b.X[1][None, :, None]))*.9).astype('f4')
    for q in (-1, 1): plaque(b, [(q*.003, -.056, 1.262), (q*.036, -.043, 1.272), (q*.06, -.012, 1.28), (q*.058, -.05, 1.226), (q*.03, -.077, 1.205)], .0038)
    bande_(b, [(.066*S(a), .019-.067*C(a), 1.284-.020*C(a)) for a in np.linspace(.35, 2*pi-.35, 34)], .0052, .003); b.fin('chemise')
    b = B((-.09, -.17, .95), (.09, .11, 1.27), .003)
    if QUI != 'baron':
        bande_(b, [(.0735*S(a), .016-.0745*C(a), 1.212+.006*(1-C(a))) for a in np.linspace(-pi, pi, 37)], .0065, .004); b.boule((0, -.081, 1.2), (.0175, .0145, .018), .005, dep=lambda x, y, z: .0012*np.sin(x*260+z*120)); b.chaine([(0, -.09, 1.186, .012), (.002, -.103, 1.13, .02), (.002, -.114, 1.07, .0255), (0, -.118, 1.0, .02)], .01, (1, .4, 1), dep=lambda x, y, z, t: .0016*np.sin(x*190+z*25))
    else:   # la lavallière bordeaux du Baron
        bande_(b, [(.0735*S(a), .016-.0755*C(a), 1.215+.006*(1-C(a))) for a in np.linspace(-pi, pi, 37)], .011, .005); b.boule((0, -.084, 1.2), (.026, .019, .02), .006, dep=lambda x, y, z: .0022*np.sin(x*240+z*120))
        for q in (-1, 1): b.chaine([(q*.006, -.092, 1.188, .014), (q*.026, -.107, 1.15, .029), (q*.03, -.116, 1.105, .031), (q*.018, -.12, 1.06, .012)], .008, (1, .42, 1), dep=lambda x, y, z, t, q=q: .0035*np.sin((x*q+z*.3)*230))
    b.fin('cravate')
    if QUI == 'baron': b = B((-.03, -.17, 1.1), (.03, -.09, 1.18), .0016); b.boule((0, -.138, 1.143), (.0125, .009, .012), .002); b.boule((0, -.139, 1.131), (.0075, .007, .007), .004); [b.boule((q*.0045, -.147, 1.143), (.0033, .003, .0036), .001, True) for q in (-1, 1)]; b.boule((0, -.147, 1.1365), (.0014, .003, .002), .001, True); b.fin('epingle')
    # la veste (ou la redingote)
    zv = K['veste']; o = K['ouv']; oz = (lambda z: o+.30*np.clip((.80-z)/.17, 0, 1)**1.6+.24*np.clip((z-.9)/.22, 0, 1)) if QUI != 'baron' else (lambda z: o+.14+.1*np.clip((.8-z)/.4, 0, 1)+.16*np.clip((z-.9)/.22, 0, 1)); b = B((-.3, -.27, zv-.03), (.3, .27, 1.27), .0036)
    coque(b, zv, 1.2, RJ, ASP+.02, .0056, ouv=oz, plis=lambda z, a: .0026*pli(z*40+a*3)*np.exp(-((z-.86)/.05)**2)*np.clip(np.abs(a)-.7, 0, 1)-.0035*np.exp(-((pi-np.abs(a))/.012)**2)*np.clip((.8-z)/.05, 0, 1)-.0011*np.exp(-((np.abs(a)-2.2)/.008)**2)+(.03*np.clip((.78-z)/.4, 0, 1)**1.2+.010*np.clip((.78-z)/.4, 0, 1)*(pli(a*3+.4, 1.2)*1.5-.55)*np.clip(np.abs(a)/1.5, .2, 1) if QUI == 'baron' else 0))
    Sx, (x, y, z) = b.sub((-.3, -.27, zv-.03), (.3, .27, 1.24)); a = np.abs(np.arctan2(x, -y/(ASP+.02))); b.D[Sx] += (.0012*np.exp(-((z-zv-.014)/.0014)**2)+.0012*np.exp(-((a-oz(z)-.07)/.008)**2)*(z < .9)).astype('f4')
    if QUI != 'baron':
        for q in (-1, 1): L = [(q*(RJ(.735)*S(t)), -(ASP+.02)*RJ(.735)*C(t)-.0055, .738+.012*(t-.95)) for t in np.linspace(.72, 1.2, 9)]; bande_(b, L, .0065, .003, (1, 1, 1.6))
        PO = np.array([(.066, .86), (.092, .93), (.118, 1.0), (.134, 1.055), (.112, 1.075), (.14, 1.096), (.128, 1.13), (.105, 1.17), (.07, 1.195), (.06, 1.17), (.074, 1.1), (.078, 1.02), (.07, .93)])
    else: PO = np.array([(.064, .82), (.098, .90), (.128, .98), (.15, 1.06), (.156, 1.09), (.13, 1.1), (.15, 1.135), (.128, 1.17), (.092, 1.2), (.066, 1.19), (.072, 1.1), (.076, 1.0), (.07, .9)])
    revers(b, PO); coque(b, 1.168, 1.262, lambda z, a: np.interp(z, [1.168, 1.2, 1.236, 1.262], [.122, .099, .086, .081]), .98, .0062, k=.006, ouv=lambda z: .62+1.5*np.clip((z-1.205)/.057, 0, 1), cy=lambda z: .016)
    yv = lambda x, z: -(ASP+.02)*math.sqrt(max(1e-4, float(RJ(z))**2-x*x))+.002
    for q in (-1, 1): b.chaine([(q*x_, yv(x_, z_), z_, .0085) for x_, z_ in ((.122, 1.115), (.120, 1.135), (.116, 1.152), (.110, 1.166), (.100, 1.178))], .006)   # sous le revers, plus de trou à l'épaule
    b.fin('basques')
    if QUI == 'baron': globals()['redingote'](PO)
def bras():
    for q, nm in ((-1, 'D'), (1, 'G')):
        k = KX; lo, hi = sorted((q*.07, q*.40)); b = B((lo, -.14, .63), (hi, .14, 1.24), .0036); pl = lambda x, y, z, t: .0046*pli(z*52+y*22+x*q*12)*np.exp(-((z-.9)/.05)**2)*(.35+.65*(y < .03))+.002*pli(z*40-y*30+1)*np.exp(-((z-1.04)/.05)**2)-.0011*np.exp(-((y-.03)/.0018)**2)
        b.chaine([(q*.122*k, .008, 1.138, .053*T_**.5), (q*.163*k, .01, 1.085, .057*T_**.5), (q*.186*k, .012, .92, .051*T_**.5), (q*.203*k, .007, .79, .046), (q*.2135*k, .003, .72, .046)], .035, dep=pl); tube(b, [(q*.2105*k, .004, .74, .0455), (q*.2145*k, .002, .69, .0465)], .0042, .004, 1.05)
        if QUI != 'baron': [b.boule((q*(.2145*k+.03), .04, z), (.0045, .0045, .0045), .001) for z in (.705, .719, .733)]
        b.fin('manche'+nm); b = B((lo, -.1, .62), (hi, .1, .75), .003); tube(b, [(q*.2125*k, .003, .73, .0395), (q*.2168*k, .0, .676, .0395)], .003, .002, 1.04); b.fin('poignet'+nm)
        b = B((lo, -.14, .5), (hi, .12, .74), .0027); X = lambda v: q*(v-.2185+.2185*k); b.cone((X(.2165), .001, .72), (X(.218), -.002, .662), .029, .027, .02); b.boule((X(.2205), -.006, .628), (.0195, .036, .04), .02)
        for i, (dy, L, bd) in enumerate(((-.0315, .062, .22), (-.0115, .07, .16), (.0085, .066, .18), (.027, .052, .24))):
            p = np.array([X(.2215), dy-.004, .603]); Q = [(*p, .0112)]; an = .08+bd*.3
            for s, l in enumerate((L*.42, L*.32, L*.26)): an += bd*(.8+.5*s); p = p+np.array([-q*S(an)*l, -.012*l/.05*(i == 0), -C(an)*l]); Q.append((*p, .0106-.0014*s))
            b.chaine(Q, .0045)
        b.chaine([(X(.218), -.028, .648, .014), (X(.213), -.05, .62, .0126), (X(.206), -.058, .586, .0104)], .013); b.fin('gant'+nm)
if __name__ == '__main__':
    os.makedirs(QUI, exist_ok=True); os.path.exists('baron_sculpt.py') and exec(open('baron_sculpt.py').read())
    sculpter_tete(); cheveux(); barbe(); costume(); bras(); QUI == 'baron' and globals()['atours']()
    np.savez_compressed(f'{QUI}/meches.npz', Q=np.array(ME), B=np.array([np.stack([np.interp(np.linspace(0, 1, 9), np.linspace(0, 1, len(q)), q[:, i]) for i in range(4)], 1) for q in MB]), S=np.array(SO)); np.savez_compressed(f'{QUI}/pieces.npz', **{k+'_'+c: v[i] for k, v in P.items() for i, c in enumerate('VF')})
