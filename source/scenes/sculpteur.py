# les sculptures : volumes fondus les uns dans les autres (champ de distance lissé), drapés plissés, puis maillage
import numpy as np, sys, math
from skimage.measure import marching_cubes
class Bloc:
    def __init__(s, a, b, h): s.a = np.array(a, 'f4'); s.h = h; n = np.ceil((np.array(b)-s.a)/h).astype(int)+1; s.X = [s.a[i]+np.arange(n[i], dtype='f4')*h for i in range(3)]; s.D = np.full(n, 9., 'f4')
    def sub(s, lo, hi):
        S = []
        for i in range(3): i0 = max(0, int((lo[i]-s.a[i])/s.h)); i1 = min(len(s.X[i]), int((hi[i]-s.a[i])/s.h)+2); S.append(slice(i0, max(i0+1, i1)))
        return tuple(S), np.meshgrid(*[s.X[i][S[i]] for i in range(3)], indexing='ij')
    def mix(s, S, d, k, moins=False):
        o = s.D[S]
        if moins: h = np.maximum(k-np.abs(o+d), 0)/k; s.D[S] = np.maximum(o, -d)+h*h*k/4
        else: h = np.maximum(k-np.abs(o-d), 0)/k; s.D[S] = np.minimum(o, d)-h*h*k/4
    def cone(s, p, q, r0, r1, k=.05, pl=(1, 1, 1), dep=None, moins=False):
        p, q = np.array(p, 'f4'), np.array(q, 'f4'); m = max(r0, r1)*max(pl)+k+.06; S, (x, y, z) = s.sub(np.minimum(p, q)-m, np.maximum(p, q)+m); e = q-p; L = float(e@e)+1e-9
        t = np.clip(((x-p[0])*e[0]+(y-p[1])*e[1]+(z-p[2])*e[2])/L, 0, 1); d = np.sqrt(((x-p[0]-t*e[0])/pl[0])**2+((y-p[1]-t*e[1])/pl[1])**2+((z-p[2]-t*e[2])/pl[2])**2)-(r0+(r1-r0)*t)
        if dep: d = d+dep(x, y, z, t)
        s.mix(S, d*min(pl), k, moins)
    def chaine(s, P, k=.05, pl=(1, 1, 1), dep=None):
        for a, b in zip(P[:-1], P[1:]): s.cone(a[:3], b[:3], a[3], b[3], k, pl, dep)
    def boule(s, c, r, k=.05, moins=False, dep=None):
        r = np.array(r if np.ndim(r) else (r,)*3, 'f4'); S, (x, y, z) = s.sub(np.array(c)-r-k-.05, np.array(c)+r+k+.05); q = np.sqrt(((x-c[0])/r[0])**2+((y-c[1])/r[1])**2+((z-c[2])/r[2])**2); d = (q-1)*float(r.min())
        if dep: d = d+dep(x, y, z)
        s.mix(S, d, k, moins)
    def robe(s, prof, k=.04, asp=.78, plis=11, amp=.022, ph=0, tors=.6, axe=lambda z: (0, 0), ouv=None):
        Z = np.array([p[0] for p in prof]); Rr = np.array([p[1] for p in prof]); m = Rr.max()+.1; S, (x, y, z) = s.sub((-m, -m, Z[0]), (m, m, Z[-1])); r = np.interp(z, Z, Rr); ax, ay = axe(z); u, v = x-ax, (y-ay)/asp; th = np.arctan2(v, u); w = np.clip((Z[-1]-z)/(Z[-1]-Z[0]), 0, 1)
        f = 1-np.abs(np.sin(plis*.5*(th+tors*(z-Z[0])*.6)+ph+.8*np.sin(z*3.1+ph)+.5*np.sin(2*th+ph))); f2 = np.sin(plis*1.35*th+z*5+ph*2)
        d = (np.hypot(u, v)-r+amp*(.25+1.1*w)*(f*1.5+.25*f2-.5))*.7; d = np.maximum(d, np.maximum(Z[0]-z, z-Z[-1]))
        if ouv: d = np.maximum(d, np.cos(ouv[1])*np.hypot(u, v)*0+(-(np.abs(np.arctan2(np.sin(th-ouv[0]), np.cos(th-ouv[0])))-ouv[1]))*np.hypot(u, v))
        s.mix(S, d, k)
    def maille(s, nom):
        D = np.pad(s.D, 1, constant_values=1.); V, F, _, _ = marching_cubes(D, 0); V = V[:, :3]*s.h-s.h+s.a; np.savez_compressed(f'sculpt/{nom}.npz', V=V.astype('f4'), F=F[:, ::-1].astype('i4')); print(nom, len(V), len(F), V.min(0).round(2), V.max(0).round(2))
FR = -math.pi/2
def tete(b, x, y, z, barbe=0, cheveux='voile', s=1.):   # visage tourné vers -y
    b.cone((x, y+.01, z-.2*s), (x, y+.005, z-.06*s), .062*s, .055*s, .03); b.boule((x, y, z), (.088*s, .105*s, .125*s), .02); b.boule((x, y-.05*s, z-.075*s), (.055*s, .055*s, .05*s), .03)
    for q in (-1, 1): b.boule((x+q*.036*s, y-.1*s, z+.012*s), .02*s, .018, True); b.boule((x+q*.036*s, y-.086*s, z+.01*s), .015*s, .004); b.cone((x+q*.014*s, y-.108*s, z+.036*s), (x+q*.058*s, y-.09*s, z+.034*s), .009*s, .006*s, .012)
    b.cone((x, y-.102*s, z+.03*s), (x, y-.125*s, z-.022*s), .009*s, .015*s, .012); b.cone((x-.02*s, y-.104*s, z-.056*s), (x+.02*s, y-.104*s, z-.056*s), .008*s, .008*s, .008)
    if barbe: b.chaine([(x, y-.075*s, z-.09*s, .055*s), (x, y-.085*s, z-.19*s, .05*s), (x, y-.07*s, z-.27*s, .015*s)], .03, dep=lambda X, Y, Z, t: .006*np.sin(X*170)*np.cos(Z*40))
    if cheveux == 'voile': b.chaine([(x, y+.03*s, z+.05*s, .115*s), (x, y+.05*s, z-.1*s, .115*s), (x, y+.06*s, z-.3*s, .15*s)], .03, dep=lambda X, Y, Z, t: .008*np.sin(X*90+Z*12)+np.maximum(0, -(Y-y+.045*s))*1.6)
    if cheveux == 'longs':
        b.boule((x, y+.025*s, z+.04*s), (.1*s, .105*s, .11*s), .02, dep=lambda X, Y, Z: .005*np.sin(X*120)*np.sin(Z*90))
        for q in (-1, 1): b.chaine([(x+q*.08*s, y+.0*s, z+.05*s, .034*s), (x+q*.1*s, y+.01*s, z-.06*s, .04*s), (x+q*.1*s, y+.02*s, z-.17*s, .042*s), (x+q*.12*s, y+.01*s, z-.25*s, .018*s)], .02, dep=lambda X, Y, Z, t: .009*np.sin(Z*75+X*40))
def corps(b, ph=0, manteau=True, asp=.76, plis=11):
    b.boule((0, 0, .03), (.42, .36, .06), .02); b.robe([(.06, .335), (.2, .29), (.55, .235), (.95, .205), (1.12, .19), (1.32, .215), (1.43, .17), (1.5, .07)], .04, asp, plis, .03, ph)
    for q in (-1, 1): b.boule((q*.1, -.27, .09), (.055, .11, .045), .02)
    b.cone((-.17, .01, 1.38), (.17, .01, 1.38), .085, .085, .06)
    if manteau: b.robe([(.1, .39), (.5, .3), (.95, .262), (1.2, .27), (1.4, .24), (1.49, .12)], .02, asp, 9, .036, ph+1.3, .9, ouv=(FR+.12, .72))
def bras(b, q, coude, main, manche=.075):
    b.chaine([(q*.2, .01, 1.38, .08), (*coude, .078)], .05); b.cone(coude, main, manche, manche*.9, .04, dep=lambda X, Y, Z, t: .008*np.sin(Z*70+X*30)); b.boule(main, .042, .02)
def saints(P_=''):
    N = lambda: Bloc((-.62, -.6, -.03), (.62, .5, 2.25), .021 if P_ else .0095)
    # la Vierge à l'Enfant, couronnée, l'Enfant sur le bras gauche
    b = N(); corps(b, .4); tete(b, -.02, -.02, 1.68); bras(b, 1, (.27, -.1, 1.14), (.12, -.24, 1.15)); bras(b, -1, (-.26, -.06, 1.12), (-.04, -.27, 1.2))
    b.cone((.17, -.22, 1.2), (.17, -.19, 1.42), .09, .062, .03, dep=lambda X, Y, Z, t: .006*np.sin(Z*80+X*60)); b.cone((.17, -.27, 1.18), (.06, -.33, 1.05), .05, .035, .03); tete(b, .16, -.2, 1.56, 0, 'longs', .72); b.cone((.1, -.24, 1.4), (-.03, -.2, 1.5), .028, .02, .02)
    for a in np.arange(12)*math.pi/6: b.cone((-.02+.085*math.cos(a), .015+.095*math.sin(a), 1.79), (-.02+.1*math.cos(a), .015+.112*math.sin(a), 1.86+.03*(int(round(a*6/math.pi)) % 2)), .016, .009, .012)
    b.maille('vierge'+P_)
    # l'évêque : mitre, crosse, main qui bénit
    b = N(); corps(b, 1.7, plis=9); tete(b, 0, -.02, 1.68, 1, 'longs'); bras(b, 1, (.31, -.04, 1.13), (.36, -.24, 1.24)); bras(b, -1, (-.3, -.1, 1.15), (-.24, -.28, 1.4)); [b.cone((-.24+q*.014, -.28, 1.42), (-.24+q*.018, -.29, 1.5), .011, .009, .008) for q in (-1, 1)]
    for t in np.linspace(0, 1, 12): b.boule((0, .005, 1.77+.24*t), (.1*(1-t**2.2)+.012, .085*(1-t)+.012, .03), .03)
    b.cone((.38, -.27, .06), (.38, -.27, 1.72), .017, .017, .01); P = [(.38-.085+.085*math.cos(a)*(1-a/9), -.27, 1.72+.1*math.sin(a)*(1-a/9)+.03) for a in np.linspace(0, 5.4, 22)]; [b.cone(p, q, .019, .018, .01) for p, q in zip(P[:-1], P[1:])]; b.cone((-.05, -.21, 1.36), (0, -.24, .55), .035, .045, .02, (1, .5, 1)); b.maille('eveque'+P_)
    # Saint Louis : couronne fleurdelisée, manteau, main de justice, la couronne d'épines sur un coussin
    b = N(); corps(b, 2.9, plis=10); tete(b, 0, -.02, 1.68, 0, 'longs'); bras(b, 1, (.31, -.04, 1.12), (.34, -.22, 1.28)); bras(b, -1, (-.27, -.1, 1.12), (-.13, -.3, 1.12))
    b.cone((-.17, -.3, 1.17), (.02, -.3, 1.17), .06, .06, .02, (1, 1, .55)); P = [(-.075+.07*math.cos(a), -.3+.055*math.sin(a), 1.225) for a in np.linspace(0, 2*math.pi, 17)]; [b.cone(p, q, .013, .013, .006) for p, q in zip(P[:-1], P[1:])]
    b.cone((.34, -.25, .85), (.34, -.25, 1.86), .015, .015, .01); b.boule((.34, -.25, 1.9), (.03, .018, .05), .01)
    for k, a in enumerate(np.arange(12)*math.pi/6): h = .09 if k % 3 == 0 else .035; b.cone((.1*math.cos(a), .0+.108*math.sin(a), 1.765), (.112*math.cos(a), .0+.12*math.sin(a), 1.79+h), .017, .011, .014); k % 3 == 0 and b.boule((.112*math.cos(a), .12*math.sin(a), 1.88), .021, .01)
    b.maille('saintlouis'+P_)
    # l'ange au flambeau, ailes repliées
    b = Bloc((-.75, -.6, -.03), (.75, .62, 2.35), .022 if P_ else .0105); corps(b, .9, False, plis=13); tete(b, 0, -.03, 1.68, 0, 'longs'); bras(b, 1, (.28, -.12, 1.16), (.09, -.33, 1.3)); bras(b, -1, (-.28, -.12, 1.14), (.05, -.33, 1.16)); b.cone((.07, -.34, .95), (.07, -.34, 1.62), .022, .03, .01); b.cone((.07, -.34, 1.62), (.07, -.34, 1.68), .05, .06, .01)
    b.robe([(.98, .245), (1.06, .22), (1.16, .185)], .015, .76, 15, .02, .3)
    for q in (-1, 1):
        for i in range(9):
            t = i/8; a0 = (q*(.12+.2*min(1, t*1.6)), .17+.05*t, 1.42+.5*math.sin(min(1, t*1.3)*2.0)); a1 = (q*(.2+.3*t), .2+.1*t, .42+.75*t**1.5); b.cone(a0, a1, .05, .028, .012, (1, .6, 1))
        b.chaine([(q*.08, .15, 1.36, .07), (q*.24, .18, 1.72, .075), (q*.4, .23, 1.92, .055), (q*.5, .26, 1.74, .04)], .03)
    b.maille('ange'+P_)
    # l'apôtre : barbe, livre et bâton
    b = N(); corps(b, 4.1, plis=10); tete(b, 0, -.02, 1.68, 1, 'longs'); bras(b, -1, (-.29, -.08, 1.12), (-.12, -.29, 1.18)); bras(b, 1, (.3, -.04, 1.13), (.33, -.24, 1.05)); [b.cone((-.12+u*.07, -.33, 1.12), (-.12+u*.07, -.31, 1.34), .02, .02, .012) for u in (-1, -.5, 0, .5, 1)]; b.cone((.34, -.28, .06), (.34, -.25, 1.75), .02, .024, .01); b.maille('apotre'+P_)
def villes(P_='', H_=.0125):
    # les villes du Nord : femmes drapées, couronne de remparts ; l'une tient un écu, l'autre une ancre, Paris lève un rameau
    def mur(b, y=0.):
        b.robe([(1.74, .108), (1.8, .112), (1.84, .118)], .008, 1.08, 1, 0., axe=lambda z: (0, y)) ; [b.cone((.108*math.cos(a), y+.115*math.sin(a), 1.8), (.112*math.cos(a), y+.12*math.sin(a), 1.915), .024, .024, .006) for a in np.arange(9)*2*math.pi/9]
    N = lambda h=H_, z=2.3: Bloc((-.75, -.6, -.03), (.75, .5, z), h)
    b = N(); corps(b, .7); tete(b, 0, -.02, 1.68, 0, 'longs'); mur(b); bras(b, 1, (.29, -.05, 1.12), (.34, -.25, .98)); bras(b, -1, (-.27, -.1, 1.14), (-.05, -.29, 1.22)); [b.cone((.36, -.31, .95-.17*k), (.36, -.31, .8-.17*k), .19-.035*k**1.4, .185-.035*(k+1)**1.4, .02, (1, .2, 1)) for k in range(4)]; b.boule((.36, -.35, .78), (.08, .03, .08), .02); b.maille('ville'+P_)
    b = N(); corps(b, 2.2, plis=9); tete(b, 0, -.02, 1.68, 0, 'longs'); mur(b); bras(b, -1, (-.3, -.06, 1.12), (-.38, -.24, 1.2)); bras(b, 1, (.27, -.1, 1.13), (.07, -.29, 1.08)); b.cone((-.4, -.28, .1), (-.4, -.26, 1.6), .022, .022, .01); b.cone((-.55, -.27, 1.42), (-.25, -.27, 1.42), .02, .02, .01); P = [(-.4+.24*math.sin(a), -.29, .32-.22*math.cos(a)) for a in np.linspace(-1.5, 1.5, 13)]; [b.cone(p, q, .028, .028, .01) for p, q in zip(P[:-1], P[1:])]; b.maille('ville2'+P_)
    if P_: return
    b = N(.0125, 2.6); corps(b, 3.3, plis=12); tete(b, 0, -.02, 1.68, 0, 'longs'); mur(b); b.chaine([(-.2, .01, 1.38, .08), (-.4, -.08, 1.62, .07), (-.42, -.16, 1.95, .05)], .05, dep=lambda X, Y, Z, t: .006*np.sin(Z*60)); b.boule((-.42, -.17, 2.0), .045, .02); [b.boule((-.42+.05*math.sin(k*2.4), -.18, 2.08+.045*k), (.06, .025, .035), .015) for k in range(8)]; bras(b, 1, (.29, -.05, 1.12), (.34, -.26, 1.0)); [b.cone((.36, -.31, .97-.17*k), (.36, -.31, .82-.17*k), .19-.035*k**1.4, .185-.035*(k+1)**1.4, .02, (1, .2, 1)) for k in range(4)]; b.maille('paris')
def gambetta():
    C = None
    # le lion ailé et la Démocratie assise sur son dos, le bras levé
    b = Bloc((-1.7, -.95, -.05), (1.75, .95, 2.9), .0145); C = b.chaine
    b.boule((-.05, 0, .72), (.72, .3, .33), .1); b.boule((-.6, 0, .82), (.34, .31, .38), .1); b.boule((.62, 0, .74), (.36, .3, .34), .1)
    b.boule((-.92, 0, 1.12), (.33, .34, .36), .08, dep=lambda x, y, z: .035*np.sin(x*26+z*12)*np.sin(y*24)-.01); b.boule((-1.12, 0, 1.14), (.2, .19, .21), .05); C([(-1.2, 0, 1.1, .14), (-1.42, 0, 1.06, .1)], .05); b.boule((-1.48, 0, 1.1), .05, .02); C([(-1.15, 0, .98, .08), (-1.36, 0, .95, .055)], .03)
    for q in (-1, 1):
        b.boule((-1.27, q*.09, 1.2), .035, .025, True); b.boule((-1.0, q*.2, 1.36), .07, .03)
        C([(-.62, q*.2, .7, .17), (-.7, q*.22, .36, .11), (-.72, q*.22, .1, .085), (-.9, q*.22, .06, .09)], .05); C([(.62, q*.2, .66, .22), (.5, q*.24, .42, .15), (.78, q*.24, .28, .085), (.72, q*.24, .08, .075), (.56, q*.24, .06, .09)], .05)
        A = (.22, q*.22, .92)   # grandes ailes dressées, plumes serrées
        for k in range(19): t = k/18; e = (.02+.3*t+.95*t**1.4, q*(.36+.2*math.sin(t*3)), 2.5-1.45*t**1.35); b.cone(A, e, .07, .052*(1-.25*t), .025, (1, .6, 1))
        for k in range(10): t = k/9; e = (.06+.75*t, q*.36, 1.75-.62*t); b.cone(A, e, .08, .07, .02, (1, .75, 1))
    C([(.92, 0, .8, .07), (1.2, 0, .72, .05), (1.42, 0, .92, .04), (1.36, 0, 1.18, .035), (1.5, 0, 1.3, .07)], .03)
    b.robe([(.86, .33), (1.0, .32), (1.2, .22), (1.42, .19), (1.62, .215), (1.74, .17), (1.81, .07)], .04, .9, 11, .03, .5, .5, axe=lambda z: (-.08, 0)); [C([(-.06, q*.14, 1.05, .15), (-.34, q*.32, .98, .12), (-.42, q*.36, .56, .085), (-.5, q*.36, .4, .05)], .05, dep=lambda x, y, z, t: .012*np.sin(y*50+z*20)) for q in (-1, 1)]
    b.cone((-.08, -.17, 1.69), (-.08, .17, 1.69), .085, .085, .06); C([(-.08, -.2, 1.69, .078), (-.26, -.34, 1.92, .062), (-.36, -.36, 2.24, .045), (-.38, -.36, 2.36, .045)], .04); C([(-.08, .2, 1.69, .078), (-.2, .36, 1.42, .062), (-.42, .3, 1.3, .045)], .04)
    b.cone((-.1, 0, 1.78), (-.12, 0, 1.92), .06, .055, .03); b.boule((-.14, 0, 2.0), (.105, .088, .125), .02); b.cone((-.24, 0, 2.02), (-.265, 0, 1.965), .01, .016, .012); b.boule((-.08, 0, 2.03), (.125, .115, .12), .02, dep=lambda x, y, z: .006*np.sin(z*90)); b.boule((.06, 0, 2.02), .06, .03); b.maille('lionaile')
    # figure de bronze assise, drapée, la tête appuyée sur la main
    b = Bloc((-.75, -.85, -.03), (.75, .55, 1.6), .0115); C = b.chaine
    b.boule((0, .12, .16), (.42, .36, .17), .03, dep=lambda x, y, z: .02*np.sin(x*22)*np.sin(z*17)); C([(0, .1, .46, .19), (0, .08, .7, .155), (0, .0, .98, .185)], .06, (1.05, .85, 1)); b.cone((-.16, -.02, 1.05), (.16, -.02, 1.05), .08, .08, .05)
    fo = lambda x, y, z, t: .013*np.sin(x*44+y*18+z*8)
    C([(-.1, .06, .42, .16), (-.17, -.36, .46, .115), (-.16, -.42, .12, .085), (-.16, -.52, .06, .05)], .05, dep=fo); C([(.1, .06, .42, .16), (.2, -.34, .52, .11), (.1, -.52, .2, .08), (.08, -.62, .1, .05)], .05, dep=fo); C([(-.2, -.3, .42, .09), (.18, -.3, .46, .1)], .1, dep=fo); C([(-.24, .1, .4, .12), (-.3, -.1, .24, .13), (-.3, -.24, .08, .1)], .06, dep=fo)
    C([(.19, -.0, 1.05, .072), (.3, -.18, .82, .058), (.19, -.33, .66, .045)], .03); C([(-.19, -.0, 1.05, .072), (-.24, -.26, .72, .058), (-.09, -.19, 1.1, .045)], .03); tete(b, -.01, -.07, 1.25, 0, 'longs', .98)
    C([(.14, .13, 1.08, .09), (.38, .3, 1.2, .1), (.5, .36, 1.46, .05)], .06, (1, .55, 1), dep=fo); C([(.1, .16, .9, .12), (.36, .3, .72, .12), (.44, .26, .3, .1)], .06, (1, .6, 1), dep=fo); b.maille('assise')
    # Gambetta, le bras tendu, entouré de ses compagnons, au pied de l'obélisque
    b = Bloc((-1.35, -.75, -.03), (1.35, .45, 2.75), .0145); C = b.chaine; b.boule((0, 0, .1), (1.15, .5, .22), .05, dep=lambda x, y, z: .015*np.sin(x*13)*np.sin(z*11+y*9))
    def homme(x, y, z, s, bd, bg, barbe, incl=0):
        P = lambda a, c, e, r: (x+a*s+incl*e, y+c*s, z+e*s, r*s)
        for q in (-1, 1): C([P(q*.09, 0, .9, .1), P(q*.11, -.03, .5, .075), P(q*.12, .02, .1, .055), P(q*.13, -.12, .05, .05)], .03)
        C([P(0, 0, .72, .2), P(0, 0, .98, .17), P(0, 0, 1.32, .195)], .05, (1, .8, 1), dep=lambda X, Y, Z, t: .006*np.sin(X*40)); C([P(-.16, 0, 1.4, .08), P(.16, 0, 1.4, .08)], .05)
        for q, br in ((-1, bg), (1, bd)): C([P(q*.19, 0, 1.4, .075)]+[P(*k) for k in br], .03)
        h = P(0, -.02, 1.68, 0); tete(b, h[0], h[1], h[2], barbe, 'longs' if not barbe else '', s); barbe and b.boule((h[0], h[1]+.03*s, h[2]+.04*s), (.1*s, .105*s, .11*s), .02)
    homme(0, -.05, .28, 1.3, ((.42, -.2, 1.58, .06), (.72, -.36, 1.72, .045)), ((-.3, -.05, 1.12, .06), (-.24, -.22, .95, .045)), 1); homme(-.72, -.12, .12, 1.0, ((.32, -.1, 1.2, .06), (.42, -.2, 1.44, .045)), ((-.27, -.1, 1.14, .06), (-.14, -.26, 1.1, .045)), 0, .06); homme(.74, -.14, .1, .96, ((.28, -.1, 1.14, .06), (.12, -.27, 1.16, .045)), ((-.28, -.08, 1.18, .06), (-.32, -.24, 1.4, .045)), 1, -.05); b.cone((.98, -.28, .1), (.62, -.34, 2.0), .02, .014, .01); b.maille('gambetta')
def horlogerie():
    # la grande horloge de gare : couronne de feuilles d'acanthe et de roses, coquille au sommet, guirlande au pied (rayon du cadran = 1)
    b = Bloc((-2.0, -.5, -1.95), (2.0, .3, 2.15), .0165); C = b.chaine; pt = lambda a, r, y=0: (r*math.sin(a), y, r*math.cos(a))
    for r, y, e in ((1.1, -.06, .075), (1.24, .02, .06), (1.36, .06, .075)):
        P = [pt(a, r, y) for a in np.linspace(0, 2*math.pi, 73)]; [b.cone(p, q, e, e, .02) for p, q in zip(P[:-1], P[1:])]
    for k in range(48): b.boule(pt(k*math.pi/24, 1.24, -.05), .036, .012)
    for k in range(24):
        a = k*math.pi/12+math.pi/24; j = k % 2; L = .33 if j else .24
        for q in (-1, 0, 1): C([(*pt(a, 1.36, 0), .055), (*pt(a+q*.05, 1.36+L*.55, -.1), .045), (*pt(a+q*.085, 1.36+L*(1 if q == 0 else .78), -.03), .016)], .02)
    for q in (-1, 1):   # volutes et guirlande de roses
        P = [(q*(.62+.36*math.cos(t)*(1-t/9)), -.06, 1.62+.3*math.sin(t)*(1-t/9)) for t in np.linspace(0, 6.6, 22)]; [b.cone(p, r_, .058, .05, .02) for p, r_ in zip(P[:-1], P[1:])]
        for t in np.linspace(0, 1, 10): x, z = q*(1.16-1.05*t), -1.28-.46*math.sin(t*math.pi/2); b.boule((x, -.13, z), .1+.045*t, .03, dep=lambda X, Y, Z: .014*np.sin(X*70)*np.sin(Z*70)); [b.cone((x, -.08, z), (x+u*.1, -.12, z-.17), .035, .01, .02) for u in (-1, 1)]
        C([(q*1.16, -.1, -1.2, .07), (q*1.32, -.06, -1.42, .05), (q*1.24, -.03, -1.7, .015)], .03)
    for k in range(9): a = (k-4)*.27; C([(0, -.1, 1.5, .06), (.3*math.sin(a), -.16, 1.5+.34*math.cos(a), .062), (.44*math.sin(a), -.08, 1.5+.52*math.cos(a), .04)], .02)
    b.boule((0, -.14, 1.52), (.15, .1, .12), .03); C([(0, -.1, -1.78, .11), (0, -.08, -1.9, .02)], .03); b.maille('horloge')
def monstres():
    ec = lambda x, y, z, t: .008*np.sin(y*60)*np.sin(x*50+z*50)
    # la gargouille : elle jaillit du mur, gueule ouverte, ailes repliées
    b = Bloc((-.45, -1.5, -.5), (.45, .4, .6), .0125); b.chaine([(0, .3, 0, .19), (0, -.05, .02, .18), (0, -.4, .08, .15), (0, -.72, .16, .105), (0, -.92, .2, .11)], .07, (1, 1, 1), lambda x, y, z, t: .012*np.sin(y*42))
    b.boule((0, -1.0, .22), (.13, .15, .125), .05); b.cone((0, -1.08, .2), (0, -1.34, .2), .085, .05, .04); b.cone((0, -1.02, .1), (0, -1.27, .02), .06, .035, .03); b.boule((0, -1.33, .225), .045, .02)
    for q in (-1, 1):
        b.cone((q*.075, -.94, .3), (q*.17, -.76, .5), .045, .008, .02); b.boule((q*.075, -1.1, .285), .035, .02); b.cone((q*.03, -1.13, .3), (q*.11, -1.05, .33), .02, .015, .015); [b.cone((q*.04, -1.2-.06*k, .155), (q*.04, -1.2-.06*k, .1), .013, .004, .006) for k in range(3)]
        b.chaine([(q*.14, -.02, -.02, .11), (q*.2, -.24, -.16, .08), (q*.15, -.42, -.27, .055), (q*.15, -.52, -.28, .05)], .04); b.chaine([(q*.12, -.42, .04, .08), (q*.17, -.6, -.08, .05), (q*.13, -.74, -.12, .045)], .03)
        for k in range(5): b.cone((q*.13, -.28+.02*k, .16), (q*(.3-.025*k), .1+.05*k, .5-.1*k), .035, .022, .02)
    b.maille('gargouille')
    # la chimère pensive, accoudée à la balustrade, la tête dans les mains
    b = Bloc((-.75, -.55, -.03), (.75, .6, 1.5), .0135); b.chaine([(0, .16, .16, .2), (0, .12, .4, .19), (0, .0, .68, .19)], .08, (1.1, 1, 1), lambda x, y, z, t: .006*np.sin(z*46)); b.boule((0, -.15, .95), (.14, .155, .16), .04); b.cone((0, -.26, .91), (0, -.36, .87), .06, .035, .03); b.cone((-.05, -.3, .845), (.05, -.3, .845), .02, .02, .012)
    for q in (-1, 1):
        b.boule((q*.06, -.275, .985), .035, .025, True); b.boule((q*.06, -.255, .985), .022, .004); b.cone((q*.03, -.295, 1.0), (q*.11, -.24, 1.045), .02, .015, .015); b.chaine([(q*.08, -.1, 1.06, .045), (q*.15, -.04, 1.2, .032), (q*.13, -.08, 1.33, .008)], .02); b.cone((q*.13, -.12, .98), (q*.24, -.05, 1.08), .035, .008, .02)
        b.chaine([(q*.19, .0, .74, .085), (q*.24, -.2, .44, .06), (q*.13, -.25, .78, .045)], .03); b.boule((q*.125, -.24, .82), (.045, .06, .075), .02); b.chaine([(q*.15, .12, .2, .14), (q*.24, -.16, .34, .1), (q*.21, -.2, .06, .06), (q*.21, -.32, .04, .06)], .04)
        A = (q*.16, .14, .72); T = [(q*.3, .26, 1.3), (q*.52, .34, 1.24), (q*.62, .36, .96), (q*.56, .34, .66), (q*.4, .3, .42)]
        [b.cone(A, t, .045, .018, .02) for t in T]
        for t0, t1 in zip(T[:-1], T[1:]):
            for u in np.linspace(0, 1, 5)[1:-1]: m = [t0[i]+(t1[i]-t0[i])*u for i in range(3)]; w = .82-.1*math.sin(u*math.pi); b.cone(A, [A[i]+(m[i]-A[i])*w for i in range(3)], .03, .014, .03)
    b.chaine([(0, .3, .12, .07), (.2, .42, .06, .05), (.38, .3, .05, .035), (.44, .12, .06, .012)], .03); b.maille('chimere')
def roi():
    b = Bloc((-1.75, -.72, -.03), (2.05, .72, 3.35), .0125); C = b.chaine
    b.boule((.52, 0, 1.44), (.43, .33, .47), .1); b.boule((-.08, 0, 1.38), (.72, .36, .41), .12); b.boule((-.68, 0, 1.48), (.47, .37, .43), .12); [b.boule((-.72, q*.17, 1.42), (.36, .22, .4), .08) for q in (-1, 1)]; [b.boule((.72, q*.14, 1.4), (.2, .17, .26), .08) for q in (-1, 1)]
    C([(.62, 0, 1.66, .4), (.88, 0, 2.02, .31), (1.06, 0, 2.36, .22), (1.13, 0, 2.52, .17)], .1, (1, .62, 1)); C([(1.13, 0, 2.52, .165), (1.36, 0, 2.38, .14), (1.56, 0, 2.17, .098), (1.67, 0, 2.05, .08)], .04, (1, .72, 1)); b.boule((1.22, 0, 2.36), (.17, .095, .17), .05); b.boule((1.69, 0, 2.03), (.07, .068, .075), .03); b.boule((1.63, 0, 1.97), (.05, .05, .04), .02)
    for q in (-1, 1): b.cone((1.1, q*.065, 2.64), (1.09, q*.085, 2.83), .045, .01, .03); b.boule((1.33, q*.102, 2.45), .032, .02); b.boule((1.75, q*.05, 2.07), .02, .015, True); b.cone((1.27, q*.1, 2.5), (1.4, q*.095, 2.44), .02, .014, .02); b.cone((1.4, q*.085, 2.3), (1.62, q*.065, 2.1), .025, .015, .03)
    b.cone((1.66, -.08, 1.985), (1.66, .08, 1.985), .012, .012, .01, moins=True)
    rr = np.random.default_rng(4)
    for i in range(26):   # la crinière en mèches
        t = i/25; cx, cz = np.interp(t, [0, .35, .7, 1], [1.12, .96, .76, .5]), np.interp(t, [0, .35, .7, 1], [2.72, 2.47, 2.2, 1.9]); w = .02*math.sin(i*2.1)
        for q in (-1, 1): L = .3+.12*math.sin(i*1.7+q); C([(cx, q*.03, cz, .045), (cx-.05+w, q*.15, cz-L*.3, .042), (cx+.01-w, q*(.2+.05*t), cz-L*.7, .034), (cx-.06+w, q*(.2+.07*t), cz-L*1.05, .01)], .018)
    [C([(1.13, q*.03, 2.72, .035), (1.25, q*.05, 2.62, .03), (1.32, q*.03, 2.5, .01)], .015) for q in (-1, 0, 1)]
    for q in (-1, 1):   # postérieurs
        dx = .2 if q < 0 else -.1; C([(-.7, q*.2, 1.35, .27), (-.6+dx*.5, q*.23, 1.02, .175), (-.92+dx, q*.23, .74, .1), (-.86+dx, q*.23, .32, .06), (-.82+dx, q*.23, .2, .068), (-.76+dx, q*.23, .1, .062)], .06); b.cone((-.74+dx, q*.23, .02), (-.77+dx, q*.23, .11), .092, .07, .015)
    C([(.62, .19, 1.32, .2), (.56, .21, 1.0, .135), (.6, .21, .64, .085), (.58, .21, .3, .056), (.6, .21, .2, .064), (.65, .21, .1, .058)], .05); b.cone((.67, .21, .02), (.64, .21, .11), .09, .068, .015)
    C([(.66, -.19, 1.34, .2), (.86, -.21, 1.1, .14), (1.16, -.21, .98, .085), (1.13, -.21, .66, .056), (1.1, -.21, .55, .062), (1.05, -.21, .47, .058)], .05); b.cone((.98, -.21, .42), (1.05, -.21, .49), .085, .066, .015)
    for i in range(9): a = i/8; o = .05*math.sin(i*2.4); C([(-1.06, o*.6, 1.66, .06), (-1.3-.06*a, o*1.4, 1.62-.03*i*.3, .06), (-1.46-.05*math.sin(i), o*2.2, 1.2, .055), (-1.38+.08*math.cos(i*1.9), o*2.6, .75, .04), (-1.5+.1*math.sin(i*1.3), o*2.4, .36+.1*a, .01)], .022)
    # tapis de selle frangé, sangle, poitrail
    b.boule((-.08, 0, 1.45), (.5, .395, .42), .02, dep=lambda x, y, z: np.maximum(0, 1.24-z)*3+np.maximum(0, np.abs(x+.08)-.4)*3); [b.cone((x, q*.385, 1.2), (x, q*.395, 1.1), .022, .014, .008) for x in np.arange(-.44, .3, .055) for q in (-1, 1)]; P = [(.93, y, 1.56-.1*math.cos(y*4)) for y in np.linspace(-.25, .25, 9)]; [b.cone(p, q, .03, .03, .01) for p, q in zip([(.5, -.35, 1.62)]+P, P+[(.5, .35, 1.62)])]
    # le roi : cuirasse à l'antique, lambrequins, manteau, bottes
    b.robe([(1.68, .345), (1.8, .32), (1.95, .235)], .02, .95, 26, .03, 0, 0, axe=lambda z: (-.05, 0)); C([(-.05, 0, 1.92, .21), (-.03, 0, 2.12, .2), (0, 0, 2.34, .235)], .06, (.85, 1, 1)); [b.boule((.12, q*.095, 2.3), (.1, .11, .1), .05) for q in (-1, 1)]; [b.boule((.15, q*.05, 2.1-.07*k), (.045, .05, .036), .03) for q in (-1, 1) for k in range(3)]; b.cone((-.02, -.2, 2.47), (-.02, .2, 2.47), .095, .095, .06)
    for q in (-1, 1):
        C([(-.02, q*.17, 1.86, .165), (.34, q*.39, 1.66, .125), (.3, q*.42, 1.58, .105), (.22, q*.43, 1.3, .094), (.19, q*.43, 1.06, .066)], .05); C([(.17, q*.43, .98, .06), (.3, q*.43, .95, .05), (.42, q*.43, .94, .036)], .03); b.cone((.23, q*.43, 1.37), (.22, q*.43, 1.31), .118, .112, .012); b.cone((.27, q*.36, .895), (.27, q*.5, .895), .02, .02, .008)
        [b.cone((-.05+.05*math.cos(a), q*(.27+.02*k), 2.42-.03*k), (.02+.13*math.cos(a), q*.38, 2.27), .032, .02, .01) for k, a in enumerate(np.linspace(-.5, 3.4, 6))]
    C([(-.02, -.27, 2.46, .1), (.24, -.43, 2.3, .078), (.5, -.46, 2.44, .058), (.6, -.46, 2.49, .046)], .035); b.boule((.64, -.46, 2.51), (.05, .04, .045), .02); b.cone((.52, -.47, 2.42), (.92, -.46, 2.68), .024, .024, .008)
    C([(-.02, .27, 2.46, .1), (.14, .4, 2.18, .08), (.4, .22, 2.06, .056), (.48, .12, 2.06, .046)], .035); b.boule((.5, .08, 2.06), .045, .02)
    pl = lambda x, y, z, t: .03*(1-np.abs(np.sin(y*15+x*2.4)))+.012*np.sin(y*46+x*9)-.02
    C([(-.12, 0, 2.5, .13), (-.2, 0, 2.28, .19), (-.32, 0, 2.0, .24), (-.58, 0, 1.83, .23), (-.9, 0, 1.8, .16), (-1.08, 0, 1.72, .07)], .05, (.8, 1.35, .62), pl); [C([(-.06, q*.2, 2.52, .07), (.1, q*.14, 2.46, .055), (.17, q*.02, 2.43, .05)], .02, dep=lambda x, y, z, t: .006*np.sin(z*120)) for q in (-1, 1)]; b.boule((-.07, -.23, 2.54), .055, .01)
    # la tête : cheveux longs bouclés, moustache, mouche, laurier
    x, z = .03, 2.83; b.cone((0, 0, 2.5), (.02, 0, 2.7), .085, .07, .03); b.boule((x, 0, z), (.13, .108, .15), .02); b.boule((x+.06, 0, z-.095), (.065, .062, .055), .03); b.cone((x+.125, 0, z+.035), (x+.158, 0, z-.03), .011, .019, .012); b.cone((x+.118, -.045, z+.042), (x+.118, .045, z+.042), .013, .013, .02)
    for q in (-1, 1): b.boule((x+.122, q*.045, z+.012), .024, .02, True); b.boule((x+.106, q*.045, z+.01), .019, .004); b.cone((x+.132, q*.012, z-.055), (x+.115, q*.07, z-.045), .015, .006, .008)
    b.cone((x+.12, 0, z-.095), (x+.115, 0, z-.15), .016, .006, .01); b.boule((x-.025, 0, z+.045), (.135, .13, .135), .02, dep=lambda X, Y, Z: .007*np.sin(X*95)*np.sin(Z*80+Y*60)+np.maximum(0, X-x-.05)*1.2)
    for a in np.linspace(.85, 2*math.pi-.85, 15): o = .02*math.sin(a*7); C([(x-.03+.11*math.cos(a), .115*math.sin(a), z+.03, .04), (x-.03+.14*math.cos(a), .145*math.sin(a), z-.1, .046), (x-.04+.13*math.cos(a)+o, .155*math.sin(a), z-.21, .046), (x-.05+.16*math.cos(a)-o, .185*math.sin(a), z-.31, .034)], .016, dep=lambda X, Y, Z, t: .01*np.sin(Z*64+X*30))
    for a in np.linspace(-2.6, 2.6, 21): c, s = math.cos(a), math.sin(a); b.cone((x-.02+.135*c, .132*s, z+.075), (x-.02+.15*c-.02*s*0+.035*math.cos(a), .15*s-.035*np.sign(s+1e-6)*c, z+.125+.02*c), .017, .005, .008)
    b.maille('roi')
if __name__ == '__main__' and 'saints' in sys.argv: saints()
if __name__ == '__main__' and 'roi' in sys.argv: roi()
if 'petits' in sys.argv: saints('_p'); villes('_p', .024)
if 'monstres' in sys.argv: monstres()
if 'villes' in sys.argv: villes()
if 'gambetta' in sys.argv: gambetta()
if 'horloge' in sys.argv: horlogerie()
