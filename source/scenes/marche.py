# le marché de rue : étals à toile rayée, paniers, cagettes, charrette
from inter import *
def matieres_m():
    D.mats(); matieres_h()
    M('osier', '#b08448', '#7a5628', scale=9, bump=.9, var=.25)
    for n_, a, b in (('tRouge', '#c03a2c', '#93241c'), ('tCreme', '#f4e6c8', '#dccaa4'), ('tVert', '#3f8058', '#28583c'), ('tBleu', '#3a62a8', '#254680'), ('tOcre', '#e09a34', '#b87420')): M(n_, a, b, scale=2.4, bump=.3, var=.1, rough=.92)
    for n_, a, b in (('frR', '#d83420', '#9a1c12'), ('frO', '#f08a24', '#c86414'), ('frJ', '#f2ca3c', '#cc9c1c'), ('frV', '#7fae3a', '#4e7a20'), ('frP', '#7a3a80', '#4c1e54'), ('salade', '#6aa040', '#3c6c22'), ('pain', '#d89848', '#9c5c22'), ('fromage', '#f2d880', '#d8b44c')): M(n_, a, b, scale=5, bump=.25, var=.3, rough=.5)
    Glow('lampion', '#ffbe5a', 7, .15, '#ffe6a4')
def feston(x0, x1, y0, z0, y1, z1, a, b, n=10):
    """toile rayée tendue, un peu creusée, au bord festonné"""
    w = (x1 - x0) / n
    for i in range(n):
        m = (a, b)[i % 2]; X = np.linspace(x0 + i * w, x0 + (i + 1) * w, 5); V = []; F = []
        for x in X:
            for t in np.linspace(0, 1, 7): V.append((x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t - .1 * math.sin(pi * t)))
        F = [[p * 7 + q, (p + 1) * 7 + q, (p + 1) * 7 + q + 1, p * 7 + q + 1] for p in range(4) for q in range(6)]; G.add(V, [np.array(F)], m, False)
        U = np.linspace(0, 1, 7); V = [(x0 + (i + u) * w, y0 - .02, z0 + .02) for u in U] + [(x0 + (i + u) * w, y0 - .05, z0 - .17 - .11 * math.sin(pi * u)) for u in U]; F = [[q, q + 7, q + 8, q + 1] for q in range(6)]; G.add(V, [np.array(F)], m, False)
def panier(x, y, z, r, m, n=16, d=.13): lathe(x, y, z, [(r * .78, 0), (r, r * .55), (r * 1.06, r * .62), (r * .95, r * .62), (r * .8, r * .4), (0, r * .4)], 'osier', 18); blobs([(x + R.uniform(-1, 1) * r * .62, y + R.uniform(-1, 1) * r * .62, z + r * .62 + R.uniform(0, r * .3)) for _ in range(n)], [(d * R.uniform(.85, 1.15),) * 3 for _ in range(n)], m)
def cagette(x, y, z, w, d_, m, d=.13, tilt=.3):
    with G.at(x, y, z, rx=tilt):
        [bx(-w / 2, w / 2, q * d_ / 2 - .015, q * d_ / 2 + .015, 0, .15, 'woodL', .006) for q in (-1, 1)]; [bx(q * w / 2 - .015, q * w / 2 + .015, -d_ / 2, d_ / 2, 0, .15, 'woodL', .006) for q in (-1, 1)]; bx(-w / 2, w / 2, -d_ / 2, d_ / 2, 0, .03, 'woodL', 0); nx, ny = max(2, int(w / d * .95)), max(2, int(d_ / d * .95)); P = [(-w / 2 + (i + .5) * w / nx + R.gauss(0, .008), -d_ / 2 + (j + .5) * d_ / ny + R.gauss(0, .008), .12 + k * d * .55 + R.uniform(0, .02)) for i in range(nx) for j in range(ny) for k in range(2)]; blobs(P, [(d * R.uniform(.9, 1.1),) * 3 for _ in P], m)
def etal(x, y, rz, kind, a, b='tCreme'):
    with G.at(x, y, 0, rz):
        for p in (-1.45, 1.45): box(p, -.62, 1.12, .09, .09, 2.24, 'woodL', .015); box(p, .68, 1.4, .09, .09, 2.8, 'woodL', .015); line((p, -.6, 2.15), (p, .68, 2.72), .035, 'woodL', 6)
        for yy, z in ((-.62, 2.18), (.68, 2.74)): line((-1.6, yy, z), (1.6, yy, z), .035, 'woodL', 6)
        feston(-1.7, 1.7, -1.02, 2.12, .82, 2.86, a, b); bx(-1.4, 1.4, -.5, .5, .78, .86, 'woodL', .02); bx(-1.4, 1.4, .3, .5, .86, 1.22, 'woodL', .02)
        n = 14; U = np.linspace(-1.42, 1.42, n * 4 + 1); V = [(u, -.52 - .035 * math.sin(i * pi / 2), z) for z in (.06, .86) for i, u in enumerate(U)]; F = [[q, q + 1, q + 2 + n * 4, q + 1 + n * 4] for q in range(n * 4)]; G.add(V, [np.array(F)], a, True); bx(-1.44, 1.44, -.57, -.5, .78, .87, b, .02)
        for p in (-.8, .8): line((p, -.75, 2.24), (p, -.75, 1.98), .01, 'fonte', 4); lathe(p, -.75, 1.74, [(.05, 0), (.1, .06), (.09, .2), (.03, .25)], 'lampion', 12); lathe(p, -.75, 1.97, [(.1, 0), (.03, .07)], 'fonte', 12)
        lamp_light(0, -.8, 1.75, None, 150, (1, .68, .34), .25)
        if kind == 'fruits':
            for i, m in enumerate(('frR', 'frO', 'frJ', 'frV', 'frP')): cagette(-1.12 + i * .56, -.16, .92, .5, .52, m, .13 if m != 'frP' else .1); cagette(-1.12 + i * .56, .38, 1.22, .5, .3, ('frV', 'salade', 'frR', 'frP', 'frO')[i], .13, .2)
            for p, m in ((-1.95, 'frO'), (1.95, 'salade')): panier(p, -.45, 0, .36, m, 18, .17)
        elif kind == 'fleurs':
            for i in range(7): lathe(-1.2 + i * .4, -.14, .86, [(.09, 0), (.13, .22), (.14, .24)], ('zinc', 'pot')[i % 2], 14); bush(-1.2 + i * .4, -.14, 1.24, .23, 'leaf', n=180, size=.09, fl=('flower', 'flowerV')[i % 2])
            for i in range(6): lathe(-1.1 + i * .44, .4, 1.22, [(.08, 0), (.12, .2)], 'pot', 12); bush(-1.1 + i * .44, .4, 1.56, .2, 'leaf', n=160, size=.09, fl=('flowerV', 'flower')[i % 2])
            for p, yy, r_ in ((-2.0, -.3, .3), (-1.75, -.95, .26), (1.95, -.35, .3), (1.6, -1.0, .24), (-1.1, -1.0, .24)): lathe(p, yy, 0, [(r_ * .7, 0), (r_, r_ * 1.5), (r_ * 1.05, r_ * 1.55)], 'zinc', 18); bush(p, yy, r_ * 2.2, r_ * 1.3, 'leaf', n=260, size=.1, fl=('flower', 'flowerV')[int(p * 7) % 2])
        elif kind == 'pain':
            for i in range(9): blobs([(-1.15 + i * .1, .05, 1.0 + .02 * (i % 2))], [(.1, .72, .1)], 'pain', rx=.25)
            blobs([(-.05 + (i % 3) * .3, -.25 + (i // 3) * .3, .97) for i in range(6)], [(.29, .29, .2)] * 6, 'pain'); [lathe(.98 + (i % 2) * .22, -.2 + (i // 2) * .3, .86 + (i == 3) * .16, [(.16, 0), (.17, .08), (.16, .15), (0, .15)], 'fromage', 20) for i in range(4)]
            for i in range(5): panier(-1.1 + i * .55, .4, 1.22, .2, 'pain', 8, .15)
            for i in range(5): line((-1.2 + i * .1, .1, 2.45), (-1.2 + i * .1, .1, 2.2), .006, 'corde' if 'corde' in MATS else 'cloth', 4)
            barrel(1.95, -.2); panier(1.95, -.2, .86, .26, 'frP', 14, .11)
        else:  # l'étal du brocanteur : tableaux, livres, lanternes, vaisselle
            for i in range(5): D.cadre(-1.1 + i * .55, 1.6 - .1 * (i % 2), .44, .52, ('toileA', 'toileB', 'plan')[i % 3] if 'toileB' in MATS else 'toileA', .6) if 'toileA' in MATS else None
            x_ = -1.3
            while x_ < 0: w = R.uniform(.05, .09); h = R.uniform(.22, .32); box(x_ + w / 2, .12, .86 + h / 2, w - .005, .2, h, 'book', .006, rx=-.1); x_ += w
            for i in range(5): box(-1.1 + i * .27, -.25, .9 + R.uniform(0, .03), .25, .2, .06, 'book', .008, rz=R.uniform(-.4, .4))
            lathe(.3, -.1, .86, [(.1, 0), (.14, .14), (.07, .28), (.05, .4), (.08, .44)], 'copper', 18); lathe(.68, .05, .86, [(.08, 0), (.03, .05), (.03, .3), (.1, .34)], 'brass', 16); lathe(1.05, -.1, .86, [(.12, 0), (.17, .1), (.17, .26), (.06, .36), (.03, .46)], 'pot', 18); [cadran(-1.1 + i * .55, .24, 1.42, .15, 'dore') for i in range(5)]
            box(1.95, -.1, .3, .7, .5, .6, 'woodR', .03); lathe(1.95, -.1, .6, [(.14, 0), (.16, .04), (.05, .1), (.05, .34), (.16, .4)], 'brass', 18)
    for q in (-1.3, -.5, .3, 1.3): p = G_xf(x, y, rz, q); G.sem['block'].append((p[0], p[1], .78))
def G_xf(x, y, rz, q):
    with G.at(x, y, 0, rz): return G.xf(np.array([[q, 0, 0]]))[0]
