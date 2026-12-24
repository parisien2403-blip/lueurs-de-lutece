from riche import *
def col(x, y, z, r, h, mat='lime', seg=14):
    lathe(x, y, z, [(r*1.5, 0), (r*1.5, .12), (r*1.25, .16), (r*1.3, .26), (r*1.05, .32), (r, .5), (r*.9, h-.45), (r*1.0, h-.4), (r*.95, h-.34), (r*1.35, h-.18), (r*1.45, h-.1), (r*1.45, h)], mat, seg)
def balustre(P, h=.9, mat='lime', gap=.32):
    P = [np.array(p, float) for p in P]
    for a, b in zip(P[:-1], P[1:]):
        L = np.linalg.norm(b-a); n = max(1, int(L/gap)); u = np.array([0, 0, 1.]); w = (b-a)/L; an = math.atan2(w[1], w[0])
        for i in range(n): p = a+(b-a)*(i+.5)/n; lathe(p[0], p[1], p[2]+.1, [(.06, 0), (.09, .08), (.05, .2), (.1, h*.45), (.05, h-.25), (.08, h-.16)], mat, 8)
        m = (a+b)/2; sl = math.atan2(b[2]-a[2], np.hypot(*(b-a)[:2]))
        box(m[0], m[1], m[2]+h, L+.1, .22, .12, mat, .03, rz=an, ry=-sl); box(m[0], m[1], m[2]+.05, L+.1, .2, .1, mat, .03, rz=an, ry=-sl)
    for p in P: box(p[0], p[1], p[2]+(h+.16)/2, .3, .3, h+.16, mat, .04); ball(p[0], p[1], p[2]+h+.3, .13, mat)
def palais(w, n, h1=4.4, h2=3.8, d=5, mat='lime', roofh=2.8, lit=.6, dorm=True, glow='win', roofm='slate'):
    bw = w/n; xs = [-w/2+bw*(i+.5) for i in range(n)]; aw = bw*.56; ah = h1*.8
    def skip(x, z):
        for c in xs:
            if abs(x-c) < aw/2+.34 and z < ah-aw/2: return True
            if (x-c)**2+(z-(ah-aw/2))**2 < (aw/2+.3)**2: return True
        return False
    masonry(-w/2, w/2, 0, h1, 0, mat, .8, .42, skip=skip)
    for c in xs:
        ring(aw, ah, min(.44, bw*.2), -.2, .02, 'stone', c, 0, n=11); plate(arch(aw, ah, x=c), -.07, -.055, glow if R.random() < lit else 'glass')
        for q in (-1, 0, 1): bx(c+q*aw*.25-.025, c+q*aw*.25+.025, -.1, -.07, 0, ah-aw/2+(aw*.42 if q == 0 else aw*.3), 'iron', .005)
        bx(c-aw/2, c+aw/2, -.1, -.07, ah-aw/2-.03, ah-aw/2+.03, 'iron', .005)
    bx(-w/2-.15, w/2+.15, -.3, .1, h1, h1+.3, 'stone', .05); z = h1+.3
    bx(-w/2, w/2, 0, d, z, z+h2, mat, .03); bx(-w/2, w/2, .1, d, 0, h1, mat)
    for i in range(n+1):
        x = min(max(-w/2+bw*i, -w/2+.2), w/2-.2); bx(x-.2, x+.2, -.16, 0, z, z+h2, 'stone', .03); bx(x-.27, x+.27, -.22, 0, z+h2-.3, z+h2, 'stone', .03); bx(x-.27, x+.27, -.22, 0, z, z+.25, 'stone', .03)
    for c in xs: window(c, z+.75, bw*.36, h2*.52, R.random() < lit, frame='stone', bar='woodL', ped=True)
    z += h2; bx(-w/2-.25, w/2+.25, -.4, .1, z, z+.35, 'stone', .06)
    boxes([(x, -.25, z+.65) for x in np.arange(-w/2, w/2, .35)], (.12, .12, .55), 'stone', .03); bx(-w/2, w/2, -.33, -.17, z+.9, z+1.0, 'stone', .03)
    roof(w, d, z+.35, roofh, 'mansard', roofm, ov=.0, dorm=n if dorm else 0, chim=0)
    return z+.35+roofh
def bench(x, y, rz=None, z=0, vers=(0, 0)):
    rz = 0  # toujours droit, l'assise face à nous
    P = G.xf(np.array([[x, y, z]]))[0]; G.sem['pts']['banc%d' % len([k for k in G.sem['pts'] if k.startswith('banc')])] = [P[0], P[1], P[2]]
    with G.at(x, y, z, rz):
        for q in range(3): bx(-.8, .8, -.2+q*.14, -.08+q*.14, .42, .47, 'woodG', .015)
        for q in range(2): box(0, .27, .62+q*.16, 1.6, .05, .12, 'woodG', .015, rx=-.15)
        for s in (-.65, .65): tube([(s, -.18, 0), (s, -.12, .4), (s, .2, .42), (s, .3, .9)], .03, 'iron')
    G.sem['block'].append((P[0], P[1], .75))
def bassin(x, y, r=1.6, z=0, jet=True):
    lathe(x, y, z, [(r+.25, 0), (r+.25, .14), (r+.1, .16), (r+.05, .45), (r+.16, .5), (r+.16, .6), (r-.05, .6), (r-.08, .4), (0, .4)], 'stone', 30); Water('waterB', '#1d4350'); lathe(x, y, z+.46, [(r-.07, 0), (r-.07, .02)], 'waterB', 28)
    if jet: lathe(x, y, z+.4, [(.2, 0), (.16, .3), (.1, .4), (.12, .8), (.34, .95), (.36, 1.0), (.08, 1.0), (.06, 1.25), (0, 1.4)], 'copper', 16)
    G.sem['block'].append((x, y, r+.4)); G.sem['pts']['eau%d' % len([k for k in G.sem['pts'] if k.startswith('eau')])] = [x, y, z+(1.75 if jet else .5)]
def statue(x, y, z, s=1, mat='brass', wings=True):
    with G.at(x, y, z, sc=s):
        lathe(0, 0, 0, [(.3, 0), (.22, .5), (.16, .9), (.2, 1.2), (.1, 1.45)], mat, 10); ball(0, 0, 1.6, .15, mat); tube([(.15, 0, 1.2), (.4, -.1, 1.6), (.45, -.1, 2.1)], [.07, .05, .04], mat, 6); ball(.45, -.1, 2.2, .1, 'winS')
        if wings:
            for q in (-1, 1): W = [(q*.1, .15, 1.2), (q*.7, .3, 1.9), (q*1.0, .3, 1.5), (q*.6, .25, 1.0)]; G.add(W, [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], mat)

def morris(x, y):
    cyl(x, y, 0, .62, 2.6, 'ironG', 18); lathe(x, y, 2.6, [(.75, 0), (.78, .1), (.5, .5), (.2, .75), (.1, 1.0), (0, 1.3)], 'ironG', 18)
    G.sem.setdefault('morris', []).append((x, y))
    G.sem['block'].append((x, y, .8))
def parasol(x, y, a='clothR', b='clothW', r=1.25):
    table(x, y); chair(x-.62, y+.1, rz=1.4); chair(x+.58, y-.15, rz=-1.8); line((x, y, .7), (x, y, 2.5), .025, 'wood', 6)
    for k in range(8):
        a0, a1 = k*pi/4, (k+1)*pi/4; G.add([(x, y, 2.62), (x+r*math.cos(a0), y+r*math.sin(a0), 2.12), (x+r*math.cos(a1), y+r*math.sin(a1), 2.12)], [np.array([[0, 1, 2], [0, 2, 1]])], a if k % 2 else b)
        G.add([(x+r*math.cos(a0), y+r*math.sin(a0), 2.12), (x+r*math.cos(a1), y+r*math.sin(a1), 2.12), (x+r*math.cos(a1), y+r*math.sin(a1), 1.96), (x+r*math.cos(a0), y+r*math.sin(a0), 1.96)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], a if k % 2 else b)
    G.sem['block'].append((x, y, .85))
def chevalet(x, y, rz=0, k=0):
    with G.at(x, y, 0, rz):
        for p in ((-.3, -.12), (.3, -.12), (0, .35)): line((p[0], p[1], 0), (0, .02, 1.75), .02, 'woodL', 5)
        box(0, -.1, .72, .7, .05, .05, 'woodL', .01); box(0, -.11, 1.15, .62, .03, .8, 'clothW', .008, rx=-.12)
        import ens as E_  # les aquarelles de Montmartre peintes sur la toile
        nm = 'tab%d' % (k % 3+1)
        with G.at(0, -.128, 1.15, rx=-.12): E_._quad(nm, [(-.29, 0, -.38), (.29, 0, -.38), (.29, 0, .38), (-.29, 0, .38)], .18)
        lathe(.55, .1, 0, [(.14, 0), (.14, .42), (.12, .45)], 'wood', 8)
    G.sem['block'].append((x, y, .5))
def sol_rue(pave=True):
    cobbles(-25, 25, -6.3, 2.3, 0, .38); bx(-27, 27, -14, 14, -.4, -.12, 'joint')
    if pave:
        paving(-25, 25, 2.5, 6.9, 0, 1.1, .8, 'stone'); paving(-25, 25, -12, -6.5, 0, 1.1, .8, 'stone')
        boxes([(x, 2.4, -.04) for x in np.arange(-25, 25, 1.1)], (1.06, .26, .22), 'stoneD', .04); boxes([(x, -6.4, -.04) for x in np.arange(-25, 25, 1.1)], (1.06, .26, .22), 'stoneD', .04)
def guirlande(a, b, n=22, sag=1.2):
    P = [tuple(np.array(a)*(1-t)+np.array(b)*t-np.array([0, 0, sag*4*t*(1-t)])) for t in np.linspace(0, 1, n)]; tube(P, .011, 'iron', 4)
    # 1881 : des lampions de papier (une bougie dedans), pas d'ampoules
    if 'lampR' not in MATS: Glow('lampR', '#e8502a', 2.6, .15, '#ff9a4a'); Glow('lampO', '#f08a2a', 2.6, .15, '#ffc060'); Glow('lampJ', '#f0c050', 2.4, .15, '#ffe090')
    k = max(2, int(math.dist(a, b) / 1.3)); Q = [P[int(round(i))] for i in np.linspace(1, len(P)-2, k)]
    for i, p in enumerate(Q):
        line((p[0], p[1], p[2]), (p[0], p[1], p[2]-.06), .005, 'black', 3); ball(p[0], p[1], p[2]-.2, .13, ('lampR', 'lampO', 'lampJ')[i % 3], (1, 1, 1.25))
        cyl(p[0], p[1], p[2]-.075, .07, .016, 'black', 10); cyl(p[0], p[1], p[2]-.36, .06, .014, 'black', 10)
def ville_fond(y0=30, y1=70, n=40, skip=None, z=0):
    for k in range(n):
        x = R.uniform(-70, 70)
        if skip and skip(x): continue
        with G.at(x, R.uniform(y0, y1), z): h = R.uniform(7, 12); bx(-4, 4, 0, 5, 0, h, R.choice(['lime', 'plasterD', 'plasterA'])); tiled((-4.2, -.2, h), (4.2, -.2, h), (4.2, 2.5, h+2.5), (-4.2, 2.5, h+2.5), 'slate', .6, .6); [bx(-3+q*1.2, -2.5+q*1.2, -.05, 0, h-1.4-f*1.7, h-.6-f*1.7, 'win') for q in range(6) for f in range(4) if R.random() < .5]

def pyramide(PX, PY, PB=3.1, PH=3.9, grille=12):
    """la pyramide de verre : faces vitrées éclairées de l'intérieur, résille d'acier en losanges, arêtes et socle de granit"""
    Glow('pyr', '#ffc27a', .32, .5, '#ffe2b0'); M('acier', '#3a3e44', '#22262a', metal=1, rough=.35, scale=3, bump=.05, var=.05)
    ap = np.array((PX, PY, PH+.12)); C4 = [np.array(c) for c in ((PX-PB, PY-PB, .12), (PX+PB, PY-PB, .12), (PX+PB, PY+PB, .12), (PX-PB, PY+PB, .12))]
    bx(PX-PB-.35, PX+PB+.35, PY-PB-.35, PY+PB+.35, 0, .12, 'stoneD', .03)
    for i in range(4):
        a, b = C4[i], C4[(i+1) % 4]; G.add([a, b, ap], [np.array([[0, 1, 2]])], 'pyr')
        line(a, ap, .05, 'acier', 6); line(a, b, .06, 'acier', 6)
        n = grille
        for k in range(1, n):  # deux familles de barres parallèles aux arêtes inclinées : des losanges
            t = k/n
            line(a+(b-a)*t, a+(b-a)*t+(ap-b)*(1-t), .012, 'acier', 4)
            line(b+(a-b)*t, b+(a-b)*t+(ap-a)*(1-t), .012, 'acier', 4)
            line(a+(ap-a)*t, b+(ap-b)*t, .009, 'acier', 4)
    lamp_light(PX, PY, PH*.45, None, 260, (1, .72, .42), .8)

def pyramidion(PX, PY, PB=.8, PH=1.0):
    pyramide(PX, PY, PB, PH, grille=4)

def bassin_tri(P, z=0):
    """bassin triangulaire au ras du sol, margelle de granit, eau sombre ; jet animé au centre"""
    Water('waterB', '#1d4350'); P = [np.array(p, float) for p in P]; c = sum(P)/3
    for i in range(3):
        a, b = P[i], P[(i+1) % 3]; d = b-a; L = np.linalg.norm(d); ang = math.atan2(d[1], d[0]); m = (a+b)/2
        box(m[0], m[1], z+.25, L+.3, .3, .5, 'stoneD', .03, rz=ang)
    G.add([(p[0], p[1], z+.42) for p in P], [np.array([[0, 1, 2]])], 'waterB')
    G.sem['pts']['eau%d' % len([k for k in G.sem['pts'] if k.startswith('eau')])] = [float(c[0]), float(c[1]), z+.95, 1.2]
    G.sem['block'].append((float(c[0]), float(c[1]), 1.6))

def pavillon_louvre(w=7.4):
    """pavillon central façon Sully : arcades, cariatides, fronton sculpté, dôme carré à l'impériale, cheminées"""
    M('zincB', '#3c4658', '#262e3c', metal=.4, rough=.4, scale=2, bump=.15, var=.1); M('doreL', '#e8b44c', '#8e5c1c', metal=1, rough=.3, scale=2, bump=.1, var=.15)
    h1, h2 = 4.7, 4.4; bx(-w/2, w/2, 0, 6, 0, h1+h2+1.4, 'lime', .04)
    for c in (-2.3, 0, 2.3):  # rez-de-chaussée : trois arcades
        ring(1.5, 3.6, .22, -.25, .02, 'stone', c, 0, n=9); plate(arch(1.5, 3.6, x=c), -.03, 0, 'win' if c == 0 else 'winS')
        box(c, -.2, 3.7, .3, .2, .4, 'stone', .02)
    for x in (-3.45, -1.15, 1.15, 3.45): col(x-.16, -.3, 0, .14, h1-.2, 'lime'); col(x+.16, -.3, 0, .14, h1-.2, 'lime')
    bx(-w/2-.2, w/2+.2, -.55, .1, h1-.2, h1+.15, 'stone', .04)
    z = h1+.15
    for c in (-2.3, 0, 2.3):  # étage noble : hautes fenêtres à fronton, cariatides de part et d'autre
        window(c, z+.6, 1.0, 2.5, True, frame='stone', arched=True, sill=True)
        for q in (-.85, .85): bx(c+q-.17, c+q+.17, -.45, -.1, z+.2, z+.5, 'stone', .02); statue(c+q, -.3, z+.5, .95, 'lime', False)
        P = [(c-.75, z+3.35), (c+.75, z+3.35), (c, z+3.8)]; plate(P, -.4, -.1, 'stone')
    bx(-w/2-.2, w/2+.2, -.5, .1, z+h2-.3, z+h2, 'stone', .05); z += h2
    # attique et grand fronton cintré sculpté
    bx(-w/2+.4, w/2-.4, -.3, .2, z, z+1.4, 'lime', .03)
    for x in (-2.9, -1.45, 1.45, 2.9): statue(x, -.45, z, .7, 'lime', False)
    P = [(2.6*math.cos(t), z+1.4+1.6*math.sin(t)) for t in np.linspace(0, pi, 21)]; plate(P, -.42, .1, 'stone'); plate([(2.2*math.cos(t), z+1.5+1.25*math.sin(t)) for t in np.linspace(0, pi, 21)], -.48, -.42, 'lime')
    for k, x in enumerate((-1.3, -.55, .2, .95)): statue(x, -.52, z+1.5, .55+.08*(k % 2), 'lime', k == 1)
    statue(0, -.2, z+3.0, .8, 'doreL', True)
    # dôme carré à l'impériale, couverture de zinc, arêtes et crête dorées, oculus
    zb = z+1.4; prof = [(3.3, 0), (3.3, .35), (3.05, 1.3), (2.6, 2.2), (1.9, 2.9), (1.1, 3.35), (.6, 3.5)]; cy = 2.8
    Q = lambda r, zz: [(-r, cy-r, zb+zz), (r, cy-r, zb+zz), (r, cy+r, zb+zz), (-r, cy+r, zb+zz)]
    for (r0, z0), (r1, z1_) in zip(prof[:-1], prof[1:]):
        A_, B_ = Q(r0, z0), Q(r1, z1_)
        for i in range(4): G.add([A_[i], A_[(i+1) % 4], B_[(i+1) % 4], B_[i]], [np.array([[0, 1, 2, 3]])], 'zincB')
    for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1)): tube([(sx*r, cy+sy*r, zb+zz) for r, zz in prof], .07, 'doreL', 6)
    plate([(.38*math.cos(t), zb+1.8+.38*math.sin(t)) for t in np.linspace(0, 2*pi, 17)[:-1]], cy-2.95, cy-2.8, 'win')
    lathe(0, cy, zb+3.5, [(.6, 0), (.45, .3), (.5, .55), (.2, .9), (.25, 1.2), (0, 1.6)], 'doreL', 12)
    for s in (-1, 1):  # hautes cheminées sculptées
        with G.at(s*3.0, cy-1.6, zb):
            bx(-.35, .35, -.3, .3, 0, 3.4, 'lime', .03); bx(-.45, .45, -.4, .4, 3.4, 3.6, 'stone', .02); bx(-.42, .42, -.37, .37, 0, .3, 'stone', .02)
            statue(0, -.35, .4, .5, 'lime', False)

def arcades_rivoli(w, n, h1=4.0, prof=4.0, d=8, lit=.75, seed=0, sauf=()):
    """immeuble de la rue de Rivoli : galerie couverte à piliers carrés et lanternes suspendues, boutiques au fond,
    deux étages de hautes fenêtres, balcon filant, corniche, attique et comble cintré à lucarnes rondes"""
    Glow('lantG', '#ffcf86', 9, .2, '#fff0d0'); r = random.Random(seed); bw = w/n; xs = [-w/2+bw*(i+.5) for i in range(n)]; aw = bw*.7; ah = h1*.82; ep = .7
    bords = [-w/2]+[v for c in xs for v in (c-aw/2, c+aw/2)]+[w/2]
    for a, b in zip(bords[::2], bords[1::2]):
        bx(a, b, 0, ep, 0, ah+.1, 'lime', .02); bx(a-.04, b+.04, -.06, ep+.04, 0, .35, 'stone', .03); bx(a-.05, b+.05, -.08, ep+.05, ah-aw/2-.2, ah-aw/2, 'stone', .03)
        for zz in np.arange(.8, ah-aw/2-.2, .55): bx(a, b, -.015, .0, zz-.015, zz+.015, 'stoneD', .003)
    for c in xs:
        ring(aw, ah, .2, -.06, .02, 'stone', c, 0, n=11); ring(aw, ah, .12, .02, ep, 'lime', c, 0, n=11)
        line((c, .3, ah+.02), (c, .3, ah-.35), .012, 'iron', 4)
        lathe(c, .3, ah-.95, [(.0, 0), (.08, .02), (.1, .1)], 'iron', 8); lathe(c, .3, ah-.85, [(.1, 0), (.13, .3), (.1, .32)], 'lampG', 8, cap=False); flamme_gaz(c, .3, ah-.84, .8); lathe(c, .3, ah-.53, [(.15, 0), (.04, .14)], 'iron', 8)
        if xs.index(c) % 2 == 0: lamp_light(c, .3, ah-.75, None, 60, (1, .7, .4), .1)
    bx(-w/2, w/2, 0, ep, ah+.1, h1, 'lime', .02)
    paving(-w/2, w/2, 0, prof, 0, 1.0, .7, 'stone'); bx(-w/2, w/2, ep, prof+.1, h1-.2, h1+.3, 'lime', .02)
    for i in range(n+1): xp = min(max(-w/2+bw*i, -w/2+.25), w/2-.25); bx(xp-.2, xp+.2, ep, prof, h1-.5, h1-.2, 'stone', .02)
    masonry(-w/2, w/2, 0, h1, prof+.09, 'lime', .8, .42); bx(-w/2, w/2, prof+.1, d, 0, h1, 'lime')
    for k, c in enumerate(xs):
        if k in sauf: continue
        bwd = bw*.78; wm = r.choice(['woodR', 'woodG', 'woodB', 'woodP'])
        with G.at(c, prof, 0):
            bx(-bwd/2, bwd/2, -.12, 0, 0, 2.7, wm, .03); dx = r.choice([-1, 1])*bwd*.28
            bx(dx-.38, dx+.38, -.15, -.1, 0, 2.3, wm, .02); ball(dx+.26, -.17, 1.1, .035, 'brass')
            wx0, wx1 = (-bwd/2+.12, dx-.48) if dx > 0 else (dx+.48, bwd/2-.12)
            bx(wx0, wx1, -.13, -.09, .6, 2.4, 'win' if r.random() < lit else 'glass', .005)
    # étages
    bx(-w/2-.15, w/2+.15, -.25, .1, h1, h1+.25, 'stone', .04); z = h1+.25
    H2 = 3.0; bx(-w/2, w/2, 0, d, z, z+3*H2+.15, 'lime', .03)
    M('pers', '#c9cfc8', '#a4aca6', scale=3, bump=.06, var=.06, rough=.6); M('persF', '#8e968f', '#6c746e', scale=3, bump=.06, var=.06, rough=.75)
    # le balcon filant du premier, sur ses consoles, et la grosse lanterne pendue à chaque arche
    bx(-w/2-.1, w/2+.1, -.78, .05, z-.02, z+.1, 'stone', .03); railing([(-w/2, -.72, z+.1), (w/2, -.72, z+.1)], .82, 'iron', .12, .012)
    for x in np.arange(-w/2+bw/4, w/2, bw/2): bx(x-.09, x+.09, -.68, 0, z-.2, z-.02, 'stone', .03); bx(x-.09, x+.09, -.4, 0, z-.42, z-.18, 'stone', .04)
    for c in xs:
        zl = ah-1.02; line((c, -.12, ah+.1), (c, -.12, zl+.72), .018, 'iron', 6); lathe(c, -.12, zl-.06, [(0, 0), (.03, .02), (.1, .06)], 'iron', 6, False); lathe(c, -.12, zl, [(.1, 0), (.19, .42), (.17, .45)], 'lampG', 6, False, cap=False); lathe(c, -.12, zl+.44, [(.23, 0), (.2, .05), (.07, .2), (.09, .25), (0, .32)], 'iron', 6, False)
        for k_ in range(6): t_ = k_*pi/3; line((c+.1*math.cos(t_), -.12+.1*math.sin(t_), zl), (c+.19*math.cos(t_), -.12+.19*math.sin(t_), zl+.43), .012, 'iron', 4)
        flamme_gaz(c, -.12, zl+.04, 1.0)
    for f in range(3):
        zf = z+f*H2
        for c in xs: window(c, zf+.45, bw*.42, H2*.66 if f < 2 else H2*.5, r.random() < lit, frame='stone', bar='woodL', ped=f == 0)
        wh = H2*.66 if f < 2 else H2*.5   # les persiennes claires, lames et montants, rabattues contre le mur
        for c in xs:
            for q in (-1, 1):
                lw = bw*.19; x0 = c+q*(bw*.21+.13+lw/2); bx(x0-lw/2, x0+lw/2, -.075, -.03, zf+.45, zf+.45+wh, 'persF', .006)
                for e in (-1, 1): bx(x0+e*(lw/2-.03)-.03, x0+e*(lw/2-.03)+.03, -.11, -.04, zf+.43, zf+.47+wh, 'pers', .008)
                for zz in (zf+.45, zf+.45+wh*.5, zf+.41+wh): bx(x0-lw/2, x0+lw/2, -.108, -.04, zz, zz+.06, 'pers', .008)
                boxes([(x0, -.09, zz) for zz in np.arange(zf+.55, zf+.4+wh, .085)], (lw-.1, .05, .02), 'pers', .004, rx=.6)
        if f == 1: bx(-w/2, w/2, -.55, .0, zf+.25, zf+.35, 'stone', .02); railing([(-w/2, -.5, zf+.35), (w/2, -.5, zf+.35)], .85, 'iron', .12, .012)
    zc = z+2*H2+.1; bx(-w/2-.3, w/2+.3, -.6, .1, zc-.1, zc+.25, 'stone', .05)
    boxes([(x, -.45, zc-.2) for x in np.arange(-w/2+.2, w/2, .4)], (.12, .2, .18), 'stone', .02)
    railing([(-w/2, -.55, zc+.25), (w/2, -.55, zc+.25)], .8, 'iron', .12, .012)
    zt = z+3*H2+.15; bx(-w/2-.2, w/2+.2, -.35, .1, zt-.2, zt, 'stone', .04)
    # comble cintré de zinc et ses lucarnes rondes
    prof_c = [(0, 0), (.9, 1.0), (1.5, 2.2), (1.8, 3.0)]
    for (y0, z0), (y1, z1) in zip(prof_c[:-1], prof_c[1:]): G.add([(-w/2, y0, zt+z0), (w/2, y0, zt+z0), (w/2, y1, zt+z1), (-w/2, y1, zt+z1)], [np.array([[0, 1, 2, 3]])], 'slate')
    bx(-w/2, w/2, 1.8, d, zt, zt+3.0, 'slate')
    for c in xs:
        with G.at(c, .7, zt+1.0):
            lathe(0, 0, 0, [(.4, 0), (.4, .05)], 'stone', 16, rx=pi/2) if False else plate([(.42*math.cos(t), .55+.42*math.sin(t)) for t in np.linspace(0, 2*pi, 17)[:-1]], -.25, .2, 'stone')
            plate([(.3*math.cos(t), .55+.3*math.sin(t)) for t in np.linspace(0, 2*pi, 17)[:-1]], -.27, -.25, 'win' if r.random() < .5 else 'glass')
    P = G.xf(np.array([[(a+b)/2, ep*.5, 0] for a, b in zip(bords[::2], bords[1::2])]))
    for p_ in P: G.sem['block'].append((p_[0], p_[1], .5))
    return xs

def cour_louvre(y0=0, guichet=False):
    """la cour telle qu'on la voit dans le décor du Louvre, décalée de y0"""
    BW = 34/13
    if not guichet:
        with G.at(0, y0+9.2, 0): palais(34, 13, lit=.7)
    else:   # une vraie travée ouverte : le guichet de Rohan, qui débouche sur la rue de Rivoli
        for a, n in ((0, 3), (4, 9)):
            with G.at(-17+BW*(a+n/2), y0+9.2, 0): palais(BW*n, n, lit=.7)
        xg = -17+BW*3.5; r_ = 1.02; hz = 3.78
        with G.at(xg, y0+9.2, 0):
            A_ = np.linspace(0, pi/2, 13)
            for q in (-1, 1): Q = [(q*r_*math.cos(a), hz-r_+r_*math.sin(a)) for a in A_]+[(0, 4.45), (q*BW/2, 4.45), (q*BW/2, 0), (q*r_, 0)]; plate(Q[::-1] if q > 0 else Q, -.02, .5, 'lime')
            ring(2*r_, hz, .3, -.26, .06, 'stone', 0, 0, n=13); bx(-BW/2-.1, BW/2+.1, -.3, .1, 4.4, 4.7, 'stone', .05); bx(-BW/2, BW/2, 0, 5, 4.6, 8.55, 'lime', .02); window(0, 5.45, BW*.36, 3.8*.52, True, frame='stone', bar='woodL', ped=True); bx(-BW/2-.1, BW/2+.1, -.4, .1, 8.5, 8.85, 'stone', .06); boxes([(x, -.25, 9.15) for x in np.arange(-BW/2, BW/2, .35)], (.12, .12, .55), 'stone', .03); bx(-BW/2, BW/2, -.33, -.17, 9.4, 9.5, 'stone', .03); roof(BW, 5, 8.85, 2.8, 'mansard', 'slate', ov=.0, dorm=1, chim=0)
            for q in (-1, 1): bx(min(q*r_, q*1.3), max(q*r_, q*1.3), .3, 5.2, 0, 4.6, 'lime', 0); [bx(min(q*.96, q*1.1), max(q*.96, q*1.1), y-.18, y+.18, 0, 2.9, 'stone', .03) for y in (1.4, 2.8, 4.2)]
            bx(-1.3, 1.3, .5, 5.2, 3.85, 4.5, 'stone', 0); paving(-1.0, 1.0, -.9, 5.2, 0, .9, .7, 'stone'); lamp_light(0, 1.6, 2.9, None, 150, (1, .72, .4), .2)
            line((0, 1.6, 3.85), (0, 1.6, 3.4), .015, 'iron', 5); lantern_glass(0, 1.6, 2.95, 1.2, None)
            cobbles(-7, 7, 5.2, 9.6, 0, .4); paving(-7, 7, 9.6, 11.2, .06, 1.0, .8, 'stone')
            for x in (-2.7, -.9, .9, 2.7): bx(x-.28, x+.28, 11.0, 11.6, 0, 3.2, 'lime', .03); bx(x-.34, x+.34, 10.95, 11.65, 0, .4, 'stone', .03)
            for x in (-1.8, 0, 1.8): ring(1.25, 3.4, .22, 10.98, 11.2, 'stone', x, 0, n=11)
            bx(-5, 5, 13.6, 14, 0, 6, 'lime', 0); [bx(x-.62, x+.62, 13.5, 13.62, .3, 2.7, 'win', .01) for x in (-1.8, 0, 1.8)]; lamp_light(0, 8.6, 3.0, None, 420, (1, .7, .38), .5); lamp_light(0, 12.4, 2.6, None, 240, (1, .72, .4), .4); lamppost(-1.5, 9.9, 0, 3.0, None, 200); G.sem['block'].pop()
    with G.at(0, y0+9.2, 0):  # statues dans l'axe des pilastres de l'étage
        for i in range(1, 13):
            x = -17+34/13*i
            if abs(x) > 4.2: statue(x, -.34, 4.4+.3+.55, .52, 'lime', False)
    with G.at(0, y0+8.0, 0): pavillon_louvre()
    for s in (-1, 1):
        with G.at(s*13.6, y0+1.2, 0, rz=s*-1.32): palais(18, 7, lit=.6)
    pyramide(0, y0+1.6)
    for s in (-1, 1): pyramidion(s*6.4, y0+2.4); bassin_tri([(s*3.9, y0-2.2), (s*8.8, y0-2.2), (s*8.8, y0+.6)])
def rosace(x, y, z, r, yd=-.12):
    """rosace en vitrail : pétales colorés sur pierre sombre"""
    Glow('rose1', '#5a7cff', 1.5, .7, '#b04cff'); Glow('rose2', '#ff5a6a', 1.6, .7, '#ffb04c')
    plate([(x+r*1.12*math.cos(a), z+r*1.12*math.sin(a)) for a in np.linspace(0, 2*pi, 33)[:-1]], y+yd+.06, y+.3, 'stone'); plate([(x+r*math.cos(a), z+r*math.sin(a)) for a in np.linspace(0, 2*pi, 33)[:-1]], y+yd+.03, y+.3, 'black')
    for rr, n, sz, mm in ((.82, 16, .17, 'rose1'), (.52, 10, .17, 'rose2'), (.24, 6, .13, 'rose1'), (0, 1, .12, 'rose2')):
        for k in range(n): a = k*2*pi/n; plate([(x+r*rr*math.cos(a)+r*sz*math.cos(t), z+r*rr*math.sin(a)+r*sz*math.sin(t)) for t in np.linspace(0, 2*pi, 9)[:-1]], y+yd, y+yd+.04, mm)
    for k in range(16): a = k*pi/8; line((x+r*.3*math.cos(a), y+yd, z+r*.3*math.sin(a)), (x+r*math.cos(a), y+yd, z+r*math.sin(a)), r*.018, 'stone', 4)

def bouche(x, y, rz=0, nom='metro'):
    """entrée de métro à la Guimard : escalier qui descend, garde-corps, deux tiges à globe orangé, enseigne ; rz l'oriente dans le sens de la marche"""
    Glow('metroL', '#ff5a1c', 2.6, .4, '#ff9a3a'); M('metroP', '#f2e6c0', '#d8c690', scale=3, bump=.1, var=.1, rough=.5)
    with G.at(x, y, 0, rz=rz):
        # le vrai escalier qui s'enfonce sous la rue : marches de pierre, murs de faïence, palier éclairé tout en bas (le sol de la rue est percé au rendu)
        M('metroM', '#9a8e7c', '#6e6456', scale=5, bump=.25, var=.25, rough=.75); M('metroN', '#c8bca4', '#a89c84', scale=6, bump=.1, var=.1, rough=.6)
        NS, DZ = 11, .15
        def mix(a, b, t): A, B_ = [int(a[i:i+2], 16) for i in (1, 3, 5)], [int(b[i:i+2], 16) for i in (1, 3, 5)]; return '#%02x%02x%02x' % tuple(int(A[i]+(B_[i]-A[i])*t) for i in range(3))
        for q in range(4):   # plus on descend, plus c'est sombre
            t = q/3; M('metroT%d' % q, mix('#d6cbb4', '#5a5048', t), mix('#b8ac94', '#3e362f', t), scale=5, bump=.2, var=.15, rough=.7); M('metroR%d' % q, mix('#6e6254', '#241e1a', t), mix('#54493e', '#18130f', t), scale=5, bump=.25, var=.2, rough=.8)
        for k in range(NS):
            y0, z1, q = .12+k*.3, -DZ*(k+1), min(3, k*4//NS)
            bx(-1.2, 1.2, y0, y0+.3, -DZ*NS-.6, z1-.04, 'metroM', .0)
            bx(-1.2, 1.2, y0, y0+.3, z1-.04, z1, 'metroT%d' % q, .012)
            bx(-1.2, 1.2, y0-.012, y0+.01, z1-DZ, z1-.035, 'metroR%d' % q, .004)
        bx(-1.2, 1.2, .12+NS*.3, 3.44, -DZ*NS-.6, -DZ*NS, 'metroM', .02)
        for s_ in (-1, 1): bx(min(s_*1.2, s_*1.36), max(s_*1.2, s_*1.36), 0, 3.56, -3.0, 0, 'metroP', .01)
        bx(-1.36, 1.36, 3.44, 3.56, -3.0, 0, 'metroP', .01)
        for s_ in (-1, 1):
            for k in range(12): bx(min(s_*1.199, s_*1.205), max(s_*1.199, s_*1.205), .1+k*.28, .1+k*.28+.008, -2.9, 0, 'joint', 0)
            for zz in np.arange(-.3, -3.0, -.3): bx(min(s_*1.199, s_*1.205), max(s_*1.199, s_*1.205), 0, 3.44, zz-.004, zz+.004, 'joint', 0)
        bx(-.75, .75, 3.41, 3.445, -DZ*NS, -DZ*NS+1.25, 'black', 0); ring(1.5, 1.25, .1, -.02, .03, 'metroN', 0, -DZ*NS, n=9) if False else None
        lamp_light(0, 2.9, -1.0, None, 35, (1, .72, .42)); ball(0, 3.38, -DZ*NS+1.45, .08, 'metroL')
        bx(-1.36, -1.2, 0, 3.56, 0, .16, 'stoneD', .02); bx(1.2, 1.36, 0, 3.56, 0, .16, 'stoneD', .02); bx(-1.36, 1.36, 3.42, 3.56, 0, .16, 'stoneD', .02)
        Q = G.xf(np.array([[-1.2, .04, 0], [1.2, .04, 0], [1.2, 3.44, 0], [-1.2, 3.44, 0]])); G.sem.setdefault('trous', []).append([tuple(map(float, q[:2])) for q in Q])
        for yy in (.9, 1.9, 2.9): q = G.xf(np.array([[0, yy, 0]]))[0]; G.sem['block'].append((float(q[0]), float(q[1]), 1.0))
        railing([(-1.29, .1, .16), (-1.29, 3.49, .16), (1.29, 3.49, .16), (1.29, .1, .16)], 1.0, 'ironG', .16, .016)
        # l'édicule d'Hector Guimard : poteaux de fonte verte, verrière inclinée, auvent en éventail, enseigne et deux lanternes
        import ens as E_
        Glow('verreG', '#eef2dc', .45, .2, '#d8e8c8')
        for s in (-1, 1):
            for yy in (0, 1.75, 3.49):
                zt = 2.55+.3*yy/3.49
                tube([(s*1.29, yy, 0), (s*1.3, yy, 1.2), (s*1.32, yy, zt-.4), (s*1.2, yy, zt-.1), (s*1.0, yy, zt)], [.07, .055, .05, .04, .03], 'ironG', 10)
                lathe(s*1.29, yy, 0, [(.15, 0), (.14, .1), (.08, .22), (.07, .5)], 'ironG', 10)
            ball(s*1.3, -.08, 2.2, .14, 'metroL', (1, 1, 1.35)); lathe(s*1.3, -.08, 2.36, [(.08, 0), (.04, .1)], 'ironG', 8); lamp_light(s*1.3, -.3, 2.2, None, 150, (1, .5, .22))
        G.add([(-1.32, 0, 2.55), (1.32, 0, 2.55), (1.32, 3.49, 2.85), (-1.32, 3.49, 2.85)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'verreG')
        for q in np.linspace(-1.32, 1.32, 8): line((q, 0, 2.57), (q, 3.49, 2.87), .016, 'ironG', 4)
        for yy in (0, 1.75, 3.49): line((-1.34, yy, 2.56+.3*yy/3.49), (1.34, yy, 2.56+.3*yy/3.49), .025, 'ironG', 5)
        # l'éventail de verre au-dessus de l'entrée
        C = np.array((0, .05, 2.45)); Rf = 1.7; T = np.linspace(.05, pi-.05, 13)
        P = [np.array((Rf*math.cos(t), .05-Rf*.62*math.sin(t), 2.45+.55)) for t in T]
        for p0, p1 in zip(P[:-1], P[1:]): G.add([C, p0, p1], [np.array([[0, 1, 2], [2, 1, 0]])], 'verreG')
        for p in P: line(C, p, .016, 'ironG', 4)
        tube([tuple(p) for p in P], .03, 'ironG', 6)
        E_.bandeau('metro', 0, -.03, 2.02, .25, glow=.25)
    c, s_ = math.cos(rz), math.sin(rz); G.sem['pts'][nom] = [x-.5*s_, y+.5*c, 0]; G.sem['pts'][nom+'F'] = [x+1.5*s_, y-1.5*c, 0]
