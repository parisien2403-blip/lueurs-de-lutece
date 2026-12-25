import bpy
from savoir import *
V = [a for a in sys.argv if a in ('salle', 'bureau')][0]
reset(301 if V == 'salle' else 302); std(); lampmat(); mats_h(); matieres_h(); mats_l(); S = G.sem; r = random.Random(12); nuit_h()
if V == 'salle':
    # la grande salle de lecture d'Henri Labrouste (1868) : neuf coupoles de faïence à œil de verre sur de fines colonnes de fonte,
    # arbres peints dans les lunettes, trois étages de livres, hémicycle doré au fond, longues tables de chêne et lampes vertes
    b = 7.4; X = (-b, 0, b); Y = (-8.6, -1.2, 6.2); ZS = 8.5; YF = Y[-1]+b/2; XM = b*1.5; YA = Y[0]-b/2
    M('fonteL', '#8f8fae', '#6c6c8c', scale=4, bump=.08, var=.08, rough=.42, metal=.1); M('faiD', '#f3ead6', '#ded2b8', scale=1.3, bump=.05, var=.05, rough=.35); M('faiR', '#7a3a4a', '#5a2632', scale=2, bump=.05, var=.1, rough=.4); M('faiJ', '#c89a4e', '#a07434', scale=2, bump=.05, var=.1, rough=.4)
    pierre('pilB', '#d8cab0', '#b8a888', '#e4d8c0', '#f0e6d0', '#8a7a60', var=.06, sc=1.1, mq=.1); M('orP', '#d8b266', '#a87a34', scale=2, bump=.12, var=.12, rough=.5, metal=.35); M('fondA', '#c9a868', '#a2803e', scale=1.4, bump=.12, var=.1, rough=.6)
    Glow('oculus', '#9fb8ff', 2.6, .25, '#dfe8ff')
    arealight(0, -22, 12, 14, 900, (1, .84, .64), (0, 0, 2)); arealight(0, -5, 6.4, 14, 1150, (1, .8, .56), (0, 0, 14)); arealight(0, 8, 5, 8, 760, (1, .78, .5), (0, 15, 6)); arealight(0, 0, 8, 14, 520, (1, .82, .6), (0, 0, 0))
    hongrie(-XM-.3, XM+.3, YA-4, YF+6.5, 1.15, .2)
    def coupole(cx, cy):
        rs = b/math.sqrt(2); ro = 1.12; hz = lambda q: ZS+math.sqrt(max(0, rs*rs-q*q)); nphi = 96; nt = 26; Vt = []
        lim = lambda p: 3.68 if cy == Y[0] and math.sin(p) < .02 else min(b/2/max(1e-6, abs(math.cos(p))), b/2/max(1e-6, abs(math.sin(p))))   # les pendentifs du premier plan sont coupés : on regarde depuis là
        for i in range(nphi):
            p = 2*pi*i/nphi; m = lim(p)
            for j in range(nt+1): q = ro+(m-ro)*j/nt; Vt.append((cx+q*math.cos(p), cy+q*math.sin(p), hz(min(q, rs-1e-4))))
        n1 = nt+1; F = np.array([[i*n1+j, i*n1+j+1, ((i+1) % nphi)*n1+j+1, ((i+1) % nphi)*n1+j] for i in range(nphi) for j in range(nt)]); G.add(Vt, [F], 'faiD', True)
        for k in range(24):   # nervures
            p = 2*pi*(k+.5)/24; tube([(cx+q*math.cos(p), cy+q*math.sin(p), hz(q)-.02) for q in np.linspace(ro, min(lim(p), rs-.02), 12)], .022, 'faiR', 5)
        for q, w, m in ((1.7, .05, 'faiR'), (2.35, .05, 'faiR'), (3.0, .09, 'faiR'), (3.18, .035, 'or_'), (3.62, .1, 'faiJ')):   # anneaux d'ornement
            tube([(cx+q*math.cos(t), cy+q*math.sin(t), hz(q)-.015) for t in np.linspace(0, 2*pi, 73)], w, m, 5)
        zt = hz(ro); lathe(cx, cy, zt-.1, [(ro+.02, 0), (ro+.24, .02), (ro+.2, .12), (ro, .16)], 'or_', 48, cap=False); lathe(cx, cy, zt+.1, [(0, 0), (ro+.05, 0)], 'oculus', 40)
        for k in range(8): a = k*pi/4; line((cx+.42*math.cos(a), cy+.42*math.sin(a), zt+.05), (cx+ro*math.cos(a), cy+ro*math.sin(a), zt+.05), .018, 'iron', 5)
        for q in (.42, .8): tube([(cx+q*math.cos(t), cy+q*math.sin(t), zt+.05) for t in np.linspace(0, 2*pi, 33)], .016, 'iron', 5)
        li = bpy.data.lights.new('lune', 'SPOT'); li.energy = 900; li.color = (.62, .74, 1); li.spot_size = .62; li.spot_blend = .8; li.shadow_soft_size = .8; o = bpy.data.objects.new('lune', li); o.location = (cx, cy, zt-.12); bpy.context.scene.collection.objects.link(o)
    for cx in X:
        for cy in Y: coupole(cx, cy)
    def arc_fer(p0, p1, t1=pi):   # arc de fonte ajouré : deux rives, croisillons, rosettes dorées
        p0, p1 = np.array(p0, float), np.array(p1, float); c = (p0+p1)/2; u = (p1-p0)/2; T = np.linspace(0, t1, 41); f = lambda t, rr: (c[0]+u[0]*rr*math.cos(t), c[1]+u[1]*rr*math.cos(t), ZS+b/2*rr*math.sin(t))
        for rr, e in ((.995, .07), (.9, .055)): tube([f(t, rr) for t in T], e, 'fonteL', 7)
        tube([f(t, .855) for t in T], .022, 'or_', 5)
        for a, c_ in zip(T[1:-2:1], T[2:-1:1]): line(f(a, .9), f(c_, .99), .02, 'fonteL', 4); line(f(a, .99), f(c_, .9), .02, 'fonteL', 4)
        for t in T[2:-2:2]: ball(*f(t, .945), .035, 'or_')
    xs = [-b*1.5, -b/2, b/2, b*1.5]; ys = [Y[0]-b/2, Y[0]+b/2, Y[1]+b/2, YF]
    for y in ys[1:]: [arc_fer((xs[i], y), (xs[i+1], y)) for i in range(3)]
    for x in xs: [arc_fer((x, ys[i]), (x, ys[i+1]), pi if i else pi/2) for i in range(3)]
    def fonte(x, y):   # la colonne : piédestal ouvragé, fût cannelé très mince, chapiteau doré
        lathe(x, y, 0, [(.52, 0), (.54, .16), (.46, .2), (.46, .3), (.36, .4), (.34, 1.35), (.4, 1.45), (.42, 1.62), (.34, 1.7), (.27, 1.9), (.24, 2.05), (.28, 2.12), (.2, 2.24)], 'fonteL', 30)
        for k in range(8):
            a = k*pi/4; tube([(x+.36*math.cos(a), y+.36*math.sin(a), 1.3), (x+.4*math.cos(a+.2), y+.4*math.sin(a+.2), 1.12), (x+.4*math.cos(a+.39), y+.4*math.sin(a+.39), 1.06), (x+.4*math.cos(a+.58), y+.4*math.sin(a+.58), 1.12), (x+.36*math.cos(a+.785), y+.36*math.sin(a+.785), 1.3)], .035, 'fonteL', 6); ball(x+.37*math.cos(a), y+.37*math.sin(a), .85, .06, 'or_', (1, 1, 1.6))
        [lathe(x, y, z, [(q, 0), (q+.02, .03), (q, .06)], 'or_', 26, cap=False) for z, q in ((.22, .46), (1.62, .41), (2.06, .27))]
        lathe(x, y, 2.2, [(.17, 0), (.165, 2.6), (.15, 5.55)], 'fonteL', 18)
        for k in range(10): a = k*pi/5; line((x+.168*math.cos(a), y+.168*math.sin(a), 2.3), (x+.15*math.cos(a), y+.15*math.sin(a), 7.7), .016, 'fonteL', 4)
        lathe(x, y, 7.72, [(.16, 0), (.2, .04), (.17, .1), (.2, .3), (.33, .58), (.3, .62), (.36, .7), (.36, .8)], 'or_', 22); [tube([(x+.18*math.cos(a), y+.18*math.sin(a), 7.85), (x+.27*math.cos(a), y+.27*math.sin(a), 8.15), (x+.4*math.cos(a), y+.4*math.sin(a), 8.3), (x+.38*math.cos(a), y+.38*math.sin(a), 8.18)], [.04, .04, .03, .015], 'or_', 6) for a in np.arange(8)*pi/4]
    for x in (-b/2, b/2):
        for y in ys[1:3]: fonte(x, y); S['block'].append((x, y, .62))
    # ---- les murs de côté : trois étages de livres et leurs galeries, corniche à médaillons, arbres peints
    def galerie(x0, x1, z, p=.62):
        bx(x0, x1, -p, 0, z-.07, z, 'cheneF', .01); bx(x0, x1, -p-.02, -p+.02, z-.1, z+.02, 'or_', .006); railing([(x0, -p+.02, z), (x1, -p+.02, z)], .8, 'iron', .11, .009, False)
    def medaillon(x, z, q=.34):
        with G.at(x, -.05, z, rx=pi/2): lathe(0, 0, 0, [(q*1.16, 0), (q*1.2, .05), (q*1.0, .07), (q*.96, .03), (0, .03)], 'or_', 30)
        ball(x, -.1, z+.02, q*.42, 'statue', (.8, .5, 1.15)); blobs([(x, -.09, z-q*.55)], [(q*1.1, .1, q*.55)], 'statue')
    for s_ in (-1, 1):
        for i, cy in enumerate(Y):
            with G.at(s_*XM, cy, 0, rz=-s_*pi/2):
                w = b/2; bx(-w, w, .0, .5, 0, ZS+4.2, 'pilB', .02); rayonnage(-w+.5, w-.5, .12, 2.35, 5, .42, rr=r); bx(-w+.45, w-.45, -.46, 0, 0, .12, 'cheneF', .02); galerie(-w+.5, w-.5, 2.5); rayonnage(-w+.5, w-.5, 2.55, 4.55, 5, .3, rr=r); galerie(-w+.5, w-.5, 4.7, .55); rayonnage(-w+.5, w-.5, 4.75, 6.5, 4, .28, rr=r); bx(-w+.45, w-.45, -.36, 0, 6.5, 6.62, 'chene', .02)
                bx(-w, w, -.06, .02, 6.66, 7.86, 'orP', .01); [medaillon(q*1.9, 7.26) for q in (-1, 0, 1)]; bx(-w, w, -.34, .02, 7.9, 8.16, 'pilB', .03); bx(-w, w, -.38, .02, 8.16, 8.22, 'or_', .01)
                E_._quad('bnf_arb%d' % (1+(i+(3 if s_ > 0 else 0))), [(-3.0, -.05, 8.3), (3.0, -.05, 8.3), (3.0, -.05, 11.9), (-3.0, -.05, 11.9)], .22); T = np.linspace(0, pi, 41)
                tube([(3.05*math.cos(t), -.1, 8.3+3.05*math.sin(t)) for t in T], .1, 'orP', 7); tube([(3.32*math.cos(t), -.12, 8.3+3.32*math.sin(t)) for t in T], .16, 'pilB', 7); tube([(3.55*math.cos(t), -.1, 8.3+3.55*math.sin(t)) for t in T], .05, 'or_', 6)
        for y in ys[1:]:   # piliers engagés
            with G.at(s_*XM, y, 0, rz=-s_*pi/2):
                bx(-.42, .42, -.55, .05, 0, 1.5, 'pilB', .03); bx(-.36, .36, -.46, .05, 1.5, 7.9, 'pilB', .02); bx(-.46, .46, -.6, .05, 7.7, 8.2, 'pilB', .03); lathe(0, -.52, 1.5, [(.12, 0), (.1, 3), (.1, 6.2)], 'fonteL', 14); lathe(0, -.52, 7.4, [(.11, 0), (.2, .35), (.22, .5)], 'or_', 14); [bx(-.37, .37, -.48, .05, z, z+.16, 'marbreN', .01) for z in (2.6, 4.6, 6.4)]
                D.applique(0, 3.1, -.5, 70)
    # ---- le fond : trois arcades, l'hémicycle doré, la porte aux cariatides
    for x in xs:
        with G.at(x, YF, 0): bx(-.55, .55, -.12, .55, 0, 1.6, 'pilB', .03); bx(-.46, .46, -.02, .5, 1.6, 7.9, 'pilB', .02); bx(-.58, .58, -.16, .55, 7.9, 8.4, 'pilB', .03); bx(-.6, .6, -.18, .55, 8.36, 8.44, 'or_', .01); lathe(0, -.14, 1.6, [(.13, 0), (.11, 3), (.11, 6.1)], 'fonteL', 14); lathe(0, -.14, 7.3, [(.12, 0), (.22, .4), (.24, .55)], 'or_', 14); [bx(-.47, .47, -.04, .5, z, z+.18, 'marbreN', .01) for z in (2.7, 4.8, 6.7)]
    for cx in X:
        with G.at(cx, YF, 0):   # archivoltes à caissons
            T = np.linspace(0, pi, 41); [tube([(q*math.cos(t), .05, ZS+q*math.sin(t)) for t in T], e, m, 7) for q, e, m in ((3.25, .06, 'or_'), (3.05, .13, 'pilB'), (2.86, .05, 'or_'))]
            for t in np.linspace(.08, pi-.08, 20): box(3.05*math.cos(t), -.06, ZS+3.05*math.sin(t), .2, .05, .3, 'orP', .02, ry=-(t-pi/2)-0)
        if cx:
            q = 1 if cx > 0 else -1; U = np.linspace(3.7, 10.3, 16); P_t = [(q*x, 7.05+4.9*math.sqrt(max(.001, 1-(x/10.6)**2-.04))-.08) for x in U]+[(q*11.2, 7.0), (q*11.2, 13.6), (q*3.7, 13.6)]; plate(P_t if q > 0 else P_t[::-1], YF+1.2, YF+1.3, 'fondA')
    RX, RY = XM-.5, 6.0; el = lambda t, k=1.: (RX*k*math.cos(t), YF+RY*k*math.sin(t))
    n = 22
    for i in range(n):   # hémicycle : livres, galeries, médaillons
        t0, t1 = pi*i/n, pi*(i+1)/n; a, c_ = el(t0), el(t1); mx, my = (a[0]+c_[0])/2, (a[1]+c_[1])/2; L = math.dist(a, c_); rz = math.atan2(a[1]-c_[1], a[0]-c_[0])
        with G.at(mx, my, 0, rz=rz):
            bx(-L/2-.05, L/2+.05, .0, .4, 0, 7.8, 'pilB', .01)
            if abs(mx) > 1.7:
                rayonnage(-L/2+.02, L/2-.02, .12, 2.35, 5, .36, pas=9, rr=r); galerie(-L/2-.05, L/2+.05, 2.5, .55); rayonnage(-L/2+.02, L/2-.02, 2.55, 4.7, 5, .28, pas=9, rr=r); bx(-L/2-.04, L/2+.04, -.34, 0, 4.7, 4.84, 'chene', .02)
            bx(-L/2-.05, L/2+.05, -.05, .02, 4.9, 6.7, 'fondA', .01); medaillon(0, 5.75, .33); bx(-L/2-.05, L/2+.05, -.3, .02, 6.75, 7.0, 'pilB', .02); bx(-L/2-.05, L/2+.05, -.33, .02, 7.0, 7.07, 'or_', .01)
    nt, na = 14, 45; Vt = []   # le cul-de-four doré à caissons
    for j in range(nt+1):
        f = j/nt*pi/2*.94
        for i in range(na+1): t = pi*i/na; k = math.cos(f); p = el(t, k); Vt.append((p[0], YF+(p[1]-YF), 7.05+4.9*math.sin(f)))
    G.add(Vt, [np.array([[j*(na+1)+i, j*(na+1)+i+1, (j+1)*(na+1)+i+1, (j+1)*(na+1)+i] for j in range(nt) for i in range(na)])], 'fondA', True)
    P_ = lambda t, f, k=.985: (RX*math.cos(f)*k*math.cos(t), YF+RY*math.cos(f)*k*math.sin(t), 7.05+4.9*math.sin(f)*k)
    for i in range(1, 22): t = pi*i/22; tube([P_(t, f) for f in np.linspace(0, pi/2*.9, 12)], .05, 'orP', 6)
    for f in np.linspace(.12, 1.3, 7): tube([P_(t, f) for t in np.linspace(0, pi, 49)], .045, 'orP', 6)
    for i in range(22):
        for f in (.2, .42, .62, .82, 1.0): p = P_(pi*(i+.5)/22, f, .975); ball(*p, .09*math.cos(f)+.02, 'or_')
    with G.at(0, YF+RY-.12, 0):   # la porte monumentale
        bx(-1.75, 1.75, -.28, .3, 0, 6.3, 'pilB', .03); ring(1.9, 4.6, .34, -.5, .0, 'pilB', 0, 0, n=20); ring(2.2, 4.9, .08, -.52, -.2, 'or_', 0, 0, n=20); plate(arch(1.9, 4.6, n=20), -.34, -.3, 'win')
        for q in (-.63, -.32, 0, .32, .63): bx(q-.02, q+.02, -.38, -.33, 2.5, 4.5-abs(q)*.4, 'iron', .004)
        for z in (3.0, 3.6, 4.1): bx(-.93, .93, -.38, -.33, z-.02, z+.02, 'iron', .004)
        bx(-.95, .95, -.44, -.3, 2.42, 2.54, 'chene', .02); [(bx(min(q*.02, q*.92), max(q*.02, q*.92), -.42, -.32, 0, 2.42, 'chene', .02), bx(min(q*.12, q*.8), max(q*.12, q*.8), -.45, -.4, .2, 1.05, 'cheneC', .02), bx(min(q*.12, q*.8), max(q*.12, q*.8), -.45, -.4, 1.2, 2.25, 'cheneC', .02), ball(q*.1, -.47, 1.12, .035, 'laiton')) for q in (-1, 1)]
        for q in (-1, 1): bx(q*1.42-.3, q*1.42+.3, -.75, -.2, 0, 1.0, 'pilB', .03); statue(q*1.42, -.5, 1.0, 2.5, 'statue', bras=1, tete='couronne'); bx(q*1.42-.32, q*1.42+.32, -.78, -.2, 3.52, 3.8, 'pilB', .03)
        bx(-1.9, 1.9, -.55, .1, 5.05, 5.3, 'pilB', .03); bx(-1.3, 1.3, -.5, 0, 5.36, 5.86, 'marbreN', .02); text('BIBLIOTHÈQUE NATIONALE', 0, -.52, 5.61, .19, 'or_'); lathe(0, -.4, 5.9, [(0, 0), (.36, .1), (.42, .4), (.2, .7), (0, .8)], 'or_', 16)
    # ---- le bureau central en hémicycle : accueil, demande des livres
    with G.at(0, 7.6, 0):
        A = np.linspace(-1.15, 1.15, 12); q0 = 3.0
        for a, c_ in zip(A[:-1], A[1:]):
            m_ = (a+c_)/2; L = q0*(c_-a); px, py = q0*math.sin(m_), 1.6-q0*math.cos(m_)*.95
            with G.at(px, py, 0, rz=m_):
                bx(-L/2-.02, L/2+.02, -.05, .3, 0, 1.02, 'chene', .02); bx(-L/2+.05, L/2-.05, -.08, 0, .2, .88, 'cheneC', .02); bx(-L/2+.11, L/2-.11, -.1, 0, .28, .8, 'chene', .02); bx(-L/2-.04, L/2+.04, -.16, .46, 1.02, 1.09, 'acajou', .02); bx(-L/2-.03, L/2+.03, -.12, .3, 0, .14, 'cheneF', .02); lathe(-L/2, -.08, .14, [(.05, 0), (.035, .1), (.05, .45), (.035, .8), (.05, .88)], 'cheneC', 12)
        bx(-.95, .95, -1.55, -1.5, .32, .74, 'or_', .01); bx(-.9, .9, -1.565, -1.52, .36, .7, 'marbreN', .01); text('ACCUEIL', 0, -1.58, .53, .24, 'or_')
        for q in (-1, 1): lampe_v(q*1.5, -.85, 1.09, 'L0', 46, 1.15)
        pile(-.7, -1.2, 1.09, 4, r); pile(.75, -1.15, 1.09, 3, r); ouvert(0, -1.2, 1.09); ball(.42, -1.25, 1.12, .05, 'laiton')
    S['block'] += [(q0*math.sin(a)*1.0, 7.6+1.6-q0*math.cos(a)*.95, .45) for a in np.linspace(-1.15, 1.15, 12)]
    # ---- les tables de lecture
    def table_l(x0, x1, y, k):
        cx = (x0+x1)/2; w = x1-x0
        with G.at(cx, y, 0):
            bx(-w/2, w/2, -.55, .55, .72, .78, 'chene', .02); bx(-w/2+.1, w/2-.1, -.46, -.08, .775, .787, 'cuirV', .003); bx(-w/2+.1, w/2-.1, .08, .46, .775, .787, 'cuirV', .003); bx(-w/2, w/2, -.05, .05, .78, 1.0, 'cheneC', .02); bx(-w/2, w/2, -.08, .08, 1.0, 1.04, 'chene', .015); bx(-w/2+.05, w/2-.05, -.5, .5, .58, .72, 'cheneF', .02)
            for q in np.linspace(-w/2+.15, w/2-.15, 4): [lathe(q, e*.42, 0, [(.05, 0), (.075, .05), (.045, .12), (.065, .3), (.04, .45), (.06, .58)], 'chene', 12) for e in (-1, 1)]; line((q, -.42, .1), (q, .42, .1), .03, 'chene', 6)
            line((-w/2+.15, 0, .1), (w/2-.15, 0, .1), .03, 'chene', 6)
            for q in (-1, 1):   # les joues sculptées
                bx(q*w/2-.05, q*w/2+.05, -.58, .58, 0, .78, 'chene', .03); lathe(q*w/2, 0, .78, [(.09, 0), (.06, .1), (.11, .2), (0, .34)], 'cheneC', 12)
            m = 5
            for i in range(m):
                q = -w/2+w*(i+.5)/m
                if i % 2 == 1 or m == 1: lampe_v(q, 0, 1.04, 'L1', 24, .95)
                for e in (-1, 1):
                    if e < 0 or r.random() < .75: chaise_c(q+r.uniform(-.05, .05), e*(.82+r.uniform(0, .1)), rz=(pi if e < 0 else 0)+r.uniform(-.15, .15))
                    c_ = r.random()
                    if c_ < .3: ouvert(q+r.uniform(-.1, .1), e*.28, .787, r.uniform(-.2, .2)+(pi if e > 0 else 0))
                    elif c_ < .5: pile(q+r.uniform(-.1, .1), e*.28, .787, r.randint(2, 4), r)
        S['block'] += [(x, y, .72) for x in np.arange(x0+.3, x1, .55)]+[(x, y-.75, .34) for x in np.arange(x0+.3, x1, .5)]+[(x, y+.8, .34) for x in np.arange(x0+.3, x1, .5)]
    k = 0
    for y in (-7.4, -3.0, .6, 4.6):
        for s_ in (-1, 1): a, c_ = sorted((s_*4.4, s_*9.4)); table_l(a, c_, y, k); k += 1
    # une échelle, un chariot de livres, un globe, deux bustes
    with G.at(-10.1, 1.0, 0, rz=pi/2): [line((q*.24, -.5, 0), (q*.2, .15, 2.7), .03, 'chene', 6) for q in (-1, 1)]; [line((-.24+.01*k, -.5+.65*k/9, 2.7*k/9), (.24-.01*k, -.5+.65*k/9, 2.7*k/9), .02, 'cheneC', 6) for k in range(1, 9)]
    S['block'].append((-9.8, 1.0, .55))
    with G.at(2.5, 2.2, 0, rz=.3): [bx(-.5, .5, -.24, .24, z, z+.04, 'acajou', .01) for z in (.16, .55, .94)]; [line((p, q, .1), (p, q, .98), .02, 'laiton', 6) for p in (-.48, .48) for q in (-.22, .22)]; [ball(p, q, .07, .06, 'iron') for p in (-.44, .44) for q in (-.2, .2)]; [livres(-.44, .44, z, 1, .34, y=0, d=.3, rr=r) for z in (.2, .59)]
    S['block'].append((2.5, 2.2, .6)); globe_t(-2.7, 6.2, 0, 1.15); S['block'].append((-2.7, 6.2, .55))
    # le tapis rouge de l'allée centrale
    bx(-1.05, 1.05, -13.5, 5.6, 0, .02, 'velours', .004); [bx(q*.95-.035, q*.95+.035, -13.5, 5.6, .018, .025, 'or_', .001) for q in (-1, 1)]
    S['walk'] += [[(-10.4, -9.6, 0), (10.4, -9.6, 0), (10.4, 13.6, 0), (-10.4, 13.6, 0)]]
    S['pts'].update(start=[0, -8.6, 0], accueil=[0, 4.9, 0], porte=[0, YF+RY-1.0, 0], biblio=[-1.6, 4.4, 0])
    go('bnf_s', dict(pos=(0, -21.5, 8.2), look=(0, 6, 5.6), fov=47), ['L0', 'L1'], fog=('#8a7a66', 26, 110, .35))

else:
    # le bureau du bibliothécaire : boiseries sombres, livres jusqu'au plafond, galerie de fer et escalier en colimaçon,
    # tableau des clés, fichier à tiroirs, grand bureau encombré, lutrin et son livre enchaîné, cheminée
    H = 5.8; XW = 8.0; YB = 5.2
    M('murV', '#4a5e4c', '#38493a', scale=1.2, bump=.12, var=.06, rough=.8); M('plafB', '#d8c8a4', '#b8a47c', scale=1.2, bump=.08, var=.05); M('clef', '#c89a48', '#8a6424', metal=.9, rough=.35, scale=3, bump=.05, var=.2)
    arealight(-1, -13, 8, 8, 620, (1, .8, .56), (0, 1, .8)); arealight(4, -3, 5.4, 5, 150, (1, .76, .5), (4, 1, 0)); arealight(-4, -3, 5.4, 5, 150, (1, .76, .5), (-4, 1, 0))
    hongrie(-XW-.2, XW+.2, -8.6, YB+.2, 1.0, .18)
    def mur_b(w):
        bx(-w/2, w/2, 0, .25, 0, H, 'murV', .02); lb = 1.25; bx(-w/2, w/2, -.06, .02, 0, lb, 'chene', .01); bx(-w/2, w/2, -.13, .02, lb, lb+.09, 'cheneF', .02); bx(-w/2, w/2, -.11, .02, 0, .2, 'cheneF', .02); n = max(1, round(w/.95)); p = w/n
        for i in range(n): x = -w/2+(i+.5)*p; bx(x-p*.39, x+p*.39, -.085, -.05, .3, lb-.1, 'cheneF', .015); bx(x-p*.33, x+p*.33, -.11, -.07, .37, lb-.17, 'cheneC', .02)
        bx(-w/2, w/2, -.3, .05, H-.34, H, 'cheneF', .03); bx(-w/2, w/2, -.18, .05, H-.52, H-.34, 'chene', .02); bx(-w/2, w/2, -.2, .05, H-.54, H-.52, 'or_', .005)
    bx(-XW-1, XW+1, -9, YB+1, H+.02, H+.3, 'plafB', .02)
    for x in np.linspace(-XW, XW, 7): bx(x-.15, x+.15, -9, YB, H-.26, H+.05, 'cheneF', .03)
    with G.at(0, YB, 0):
        mur_b(2*XW+.4); fen_nuit(0, 1.35, 1.9, 3.3, 'cheneF', 'veloursV', lune=True)
        for a, c_ in ((-6.9, -1.75), (1.75, 5.1)):
            rayonnage(a, c_, .1, 2.6, 5, .44, rr=r, pas=1.1); bx(a-.08, c_+.08, -.5, 0, 0, .12, 'cheneF', .02); bx(a-.1, c_+.1, -.72, 0, 2.66, 2.74, 'cheneF', .02); railing([(a-.05, -.68, 2.74), (c_+.05, -.68, 2.74)], .72, 'iron', .11, .009, False); rayonnage(a, c_, 2.8, H-.56, 4, .34, rr=r, pas=1.1)
        for q in (-1.62, 1.62): bx(q-.13, q+.13, -.55, 0, 0, H-.5, 'cheneF', .03); lathe(q, -.55, 0, [(.09, 0), (.09, .3), (.06, .4), (.055, 4.6), (.09, 4.8)], 'cheneC', 14); D.applique(q, 3.4, -.62, 46)
    # l'escalier de fer en colimaçon, au coin
    ex, ey = 6.5, 3.75; cyl(ex, ey, 0, .06, 3.75, 'iron', 14)
    for k in range(14):
        a = -pi*.55-k*2*pi/14*1.02; z = (k+1)*2.74/14; P = [(ex, ey), (ex+.95*math.cos(a-.24), ey+.95*math.sin(a-.24)), (ex+.95*math.cos(a+.24), ey+.95*math.sin(a+.24))]; slab(P, z-.035, z, 'iron'); line((ex+.93*math.cos(a), ey+.93*math.sin(a), z), (ex+.93*math.cos(a), ey+.93*math.sin(a), z+.85), .012, 'iron', 5); ball(ex+.93*math.cos(a), ey+.93*math.sin(a), z+.86, .02, 'laiton')
    tube([(ex+.93*math.cos(-pi*.55-k*2*pi/56*1.02), ey+.93*math.sin(-pi*.55-k*2*pi/56*1.02), (k/4+1)*2.74/14+.87) for k in range(0, 54)], .022, 'laiton', 7); S['block'].append((ex, ey, 1.05))
    with G.at(-XW, 0, 0, rz=pi/2):   # à gauche : la porte, le tableau des clés, le fichier
        mur_b(18); door(-4.6, 1.25, 2.7, 'acajou', 'cheneF', True)
        with G.at(-1.6, -.08, 0):
            bx(-1.1, 1.1, -.09, 0, 1.5, 3.6, 'cheneF', .02); bx(-1.0, 1.0, -.11, -.05, 1.6, 3.32, 'cuirB', .01); bx(-.5, .5, -.13, -.05, 3.36, 3.56, 'or_', .01); text('CLÉS', 0, -.15, 3.46, .15, 'black')
            for j in range(4):
                bx(-.98, .98, -.13, -.1, 3.1-j*.42, 3.13-j*.42, 'chene', .004)
                for i in range(9):
                    x = -.86+i*.215; z = 3.1-j*.42; line((x, -.12, z), (x, -.18, z+.01), .008, 'laiton', 5)
                    if r.random() < .88: tube([(x+.032*math.cos(t), -.17, z-.035+.032*math.sin(t)) for t in np.linspace(0, 2*pi, 13)], .008, 'clef', 5); L_ = r.uniform(.13, .2); line((x, -.17, z-.065), (x, -.17, z-.065-L_), .009, 'clef', 6); bx(x, x+.045, -.178, -.162, z-.065-L_, z-.03-L_, 'clef', .002); bx(x-.02, x+.02, -.19, -.186, z-.25, z-.21, 'paper', 0) if r.random() < .4 else None
        with G.at(1.7, 0, 0):   # le fichier : soixante tiroirs étiquetés
            bx(-1.25, 1.25, -.62, 0, 0, 2.05, 'acajou', .02); bx(-1.32, 1.32, -.68, 0, 2.05, 2.14, 'cheneF', .02); bx(-1.3, 1.3, -.66, 0, 0, .16, 'cheneF', .02)
            for i in range(10):
                for j in range(6): x = -1.12+i*.249; z = .3+j*.29; bx(x-.112, x+.112, -.645, -.6, z-.125, z+.125, 'chene', .008); bx(x-.05, x+.05, -.655, -.64, z+.01, z+.075, 'paper', .002); ball(x, -.665, z-.05, .018, 'laiton')
            pile(-.8, -.3, 2.14, 4, r); pile(.2, -.3, 2.14, 5, r); statue(.85, -.3, 2.14, .75, 'bronzeD')
        D.applique(.2, 3.2, -.1, 50); tableau(4.0, 3.3, 1.4, 1.0, 'pt05')
    S['block'] += [(-7.5, 1.7+q, .5) for q in (-.9, 0, .9)]
    with G.at(XW, 0, 0, rz=-pi/2):   # à droite : la cheminée, des tableaux, une vitrine de manuscrits
        mur_b(18)
        with G.at(-.2, -.02, 0): cheminee_m(2.1, 1.35); pendule_c(0, -.3, 1.44, 1.1); [(lathe(q*.72, -.3, 1.44, [(.06, 0), (.03, .05), (.02, .25), (.05, .28)], 'or_', 12), D.bougie(q*.72, -.3, 1.72, .16, 6)) for q in (-1, 1)]
        D.applique(-1.75, 2.6, -.1, 40); D.applique(1.35, 2.6, -.1, 40); tableau(3.3, 2.7, 1.5, 1.7, 'lv_portrait')
        with G.at(3.4, -.5, 0): bx(-.95, .95, -.4, .4, .78, .86, 'acajou', .02); [lathe(p, q, 0, [(.04, 0), (.06, .06), (.04, .2), (.055, .7), (.05, .78)], 'acajou', 10) for p in (-.85, .85) for q in (-.32, .32)]; bx(-.9, .9, -.36, .36, .86, 1.06, 'glass', .01); [ouvert(p, 0, .88, .1) for p in (-.5, .12, .62)]; [bx(p-.012, p+.012, -.37, .37, .86, 1.08, 'or_', .003) for p in (-.9, .9)]
    S['block'] += [(7.4, -3.4+q, .6) for q in (-.7, 0, .7)] + [(7.5, .2+q, .55) for q in (-.8, 0, .8)]
    # au centre : le grand bureau, sa lampe, ses piles de livres
    D.tapis(0, .6, 6.4, 3.6, 'velours', 'or_', 'lvN'); bureau_m(0, 1.35, 3.0, 1.15); S['block'] += [(q, 1.35, .75) for q in (-1.3, -.65, 0, .65, 1.3)]
    lampe_v(1.05, 1.55, .787, 'L0', 95, 1.35); pile(-1.15, 1.6, .787, 7, r); pile(-.72, 1.7, .787, 4, r); pile(1.32, 1.05, .787, 3, r); ouvert(0, 1.25, .787, pi, 1.3); bx(-.85, -.45, 1.0, 1.28, .787, .8, 'paper', .002); bx(.42, .78, 1.0, 1.3, .787, .795, 'paper', .002)
    lathe(.62, 1.62, .787, [(.07, 0), (.07, .04), (.03, .06), (.03, .1)], 'verreB', 14); line((.62, 1.62, .85), (.72, 1.7, 1.12), .008, 'lin', 5); [lathe(q, 1.72, .787, [(.03, 0), (.03, .02), (.012, .04), (.012, .1)], 'laiton', 10) for q in (.3,)]
    fauteuil(0, 2.75, 0, cuir='cuirB'); S['block'].append((0, 2.75, .5)); S['pts']['chaise0'] = [0, 2.6, 0, 0.]
    chaise_c(-1.5, -.35, rz=pi+.3); chaise_c(1.6, -.3, rz=pi-.3); S['block'] += [(-1.5, -.35, .32), (1.6, -.3, .32)]
    with G.at(-4.5, .9, 0, rz=.5):   # le lutrin et le livre enchaîné
        lathe(0, 0, 0, [(.34, 0), (.34, .06), (.12, .14), (.06, .3), (.05, 1.0), (.08, 1.1)], 'chene', 18); G.add([(-.42, -.3, 1.12), (.42, -.3, 1.12), (.42, .24, 1.42), (-.42, .24, 1.42), (-.42, -.27, 1.07), (.42, -.27, 1.07), (.42, .27, 1.37), (-.42, .27, 1.37)], [np.array([[0, 1, 2, 3], [7, 6, 5, 4], [4, 5, 1, 0], [6, 7, 3, 2], [5, 6, 2, 1], [7, 4, 0, 3]])], 'chene')
        with G.at(0, -.03, 1.3, rx=.5): ouvert(0, 0, 0, 0, 1.7)
        chaine(.4, -.3, .5, 1.1, .02)
    S['block'].append((-4.5, .9, .55)); globe_t(4.3, 1.0, 0, 1.25); S['block'].append((4.3, 1.0, .6))
    for x, y, n in ((-3.2, 3.9, 6), (-2.7, 4.1, 9), (3.0, 3.9, 7), (-6.6, -1.6, 5)): pile(x, y, 0, n, r)
    comtoise(6.9, -6.2, rz=-pi/2, s=1.05); S['block'].append((6.9, -6.2, .5))
    suspension(-3.6, -.2, 3.7, 'L1', 330, H-.2) if False else couronne_gaz(-3.9, -1.0, 4.0, H, 'L1', .6, 5, 330); couronne_gaz(3.9, -1.0, 4.0, H, 'L1', .6, 5, 330)
    S['walk'] += [[(-5.2, -4.8, 0), (5.2, -4.8, 0), (7.5, 0.4, 0), (7.5, 4.8, 0), (-7.5, 4.8, 0), (-7.5, 0.4, 0)]]
    S['pts'].update(start=[0, -3.8, 0], biblio=[1.6, 2.6, 0])
    go('bnf_b', dict(pos=(0, -12.7, 4.95), look=(0, 1.5, 2.1), fov=42), ['L0', 'L1'], fog=('#c8843e', 14, 30, .08))
