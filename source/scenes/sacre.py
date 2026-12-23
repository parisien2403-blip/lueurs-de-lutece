from inter import *; from marche import *; from mon import *; from far import *
# l'esplanade du Sacré-Cœur la nuit, sous les réverbères à flamme : la grande place et son marché, les marches monumentales, les jardins en terrasses, la basilique blanche de tout son haut
reset(185); std(); lampmat(); S = G.sem
sky('#0a1130', '#1e2a62', '#4a4480', sun=(-.5, -.5, .55), sunE=.62, suncol=(.62, .74, 1), strength=.42, clouds=('#6070a8', .7), cscale=1.6, hor=.14, stars=3)
arealight(6, -24, 15, 14, 420, (.5, .6, 1), (0, 4, 2))
pierre('trav', '#f2e9dc', '#d8cbb8', '#fbf5ea', '#fffaf0', '#8a7a68', var=.12, hue=.012, sc=1.1, mq=.12); pierre('travS', '#e2d5c0', '#c4b49c', '#efe4d2', '#fff6e4', '#7a6a58', var=.14, hue=.012, sc=1.4, mq=.15)
pierre('dalle', '#a8988a', '#83766c', '#b6a696', '#cbbcaa', '#3a322e', var=.22, sc=1.4, mq=.4, humide=.55); pierre('marche', '#e0d4c2', '#c2b4a0', '#ece2d2', '#fff8ea', '#6a5c4e', var=.13, sc=1.5, mq=.35); pierre('mur', '#cfc0aa', '#a89a86', '#ddd0bc', '#efe4d2', '#5a4e42', var=.2, sc=1.4, mq=.75)
matieres_m(); bois('perche', '#a07a4c', '#6e4e2c', '#3c2a18', sc=1.4, var=.18, us=.1, ru=.6); bois('planche', '#b8925e', '#826038', '#4c361e', sc=1.2, var=.22, us=.1, ru=.6); M('corde', '#c0a070', '#8a6a44', scale=9, bump=.8, var=.15); pierre('saintB', '#fbf4e6', '#dccfb8', '#fff8ec', '#fffdf6', '#94826c', var=.05, hue=.006, sc=2.0, mq=.02)
M('ombreB', '#2a2028', '#17121a', scale=3, bump=.1, var=.1); M('bronzeV', '#4f8a6e', '#2c5442', metal=.55, rough=.42, scale=2.4, bump=.3, var=.2); M('bronzeP', '#7a5428', '#3a2814', metal=.7, rough=.38, scale=3, bump=.35, var=.25); M('fonte', '#24322e', '#141e1c', scale=3, bump=.3, var=.12, metal=.45, rough=.42); M('dore', '#e2b04a', '#8a5a1a', metal=1, rough=.28, scale=2, bump=.1, var=.15); Glow('vitB', '#ffb054', 2.6, .5, '#ffe09a'); 
# ---- la grande place dallée
paving(-34, 34, -14, 3.2, 0, 1.25, .85, 'dalle'); bx(-80, 80, -16, 3.3, -.4, -.11, 'joint')
[lathe(0, -1.6, .012 + q * .001, [(r_, 0), (r_ + .16, 0), (r_ + .16, .004), (r_, .004)], 'marche', 64, cap=False) for q, r_ in enumerate((2.6, 3.6))]; plate_ = None
for q in range(16): a = q * pi / 8; slab([(2.76 * math.cos(a - .03), -1.6 + 2.76 * math.sin(a - .03)), (3.6 * math.cos(a - .05), -1.6 + 3.6 * math.sin(a - .05)), (3.6 * math.cos(a + .05), -1.6 + 3.6 * math.sin(a + .05)), (2.76 * math.cos(a + .03), -1.6 + 2.76 * math.sin(a + .03))], .01, .017, 'marche')
# ---- les marches : une grande volée, un palier, une seconde volée jusqu'au porche
R1, N1 = .17, 12; Z1 = R1 * N1; Y1 = 3.2; Y2 = Y1 + N1 * .36; N2 = 7; Y3 = Y2 + 2.6; Z2 = Z1 + N2 * R1; Y4 = Y3 + N2 * .36
stairs(-5.2, 5.2, Y1, 0, N1, R1, .36, 'marche'); paving(-15, 15, Y2, Y3, Z1, 1.2, .85, 'marche'); bx(-34, 34, Y2, Y4 + 1, 0, Z1 - .11, 'joint', 0)
stairs(-4.6, 4.6, Y3, Z1, N2, R1, .36, 'marche'); paving(-9.2, 9.2, Y4, 17.5, Z2, 1.2, .8, 'marche'); bx(-9, 9, Y4, 24, 0, Z2 - .11, 'joint', 0)
def vase(x, y, z, s=1., fl='flower'):
    lathe(x, y, z, [(.26 * s, 0), (.26 * s, .08 * s), (.1 * s, .14 * s), (.09 * s, .26 * s), (.26 * s, .38 * s), (.36 * s, .62 * s), (.42 * s, .72 * s), (.36 * s, .74 * s)], 'travS', 24); bush(x, y, z + .92 * s, .42 * s, 'leaf', fl=fl)
def de(x, y, z0, z1, w=.9):  # dé de pierre appareillé, chapeau mouluré
    n = max(1, int((z1 - z0) / .4)); h = (z1 - z0) / n; [bx(x - w / 2, x + w / 2, y - w / 2, y + w / 2, z0 + q * h + .008, z0 + (q + 1) * h - .008, 'travS', .035) for q in range(n)]; bx(x - w / 2 - .1, x + w / 2 + .1, y - w / 2 - .1, y + w / 2 + .1, z1, z1 + .14, 'trav', .035); bx(x - w / 2 - .07, x + w / 2 + .07, y - w / 2 - .07, y + w / 2 + .07, z0, z0 + .16, 'trav', .03)
for s in (-1, 1):
    x = s * 5.65
    # limons rampants, balustres, lions de pierre et vases
    G.add([(x - .22, Y1, 0), (x + .22, Y1, 0), (x + .22, Y2, 0), (x - .22, Y2, 0), (x - .22, Y1, .3), (x + .22, Y1, .3), (x + .22, Y2, Z1 + .3), (x - .22, Y2, Z1 + .3)], [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]])], 'travS')
    balustre([(x, Y1 + .2, .3), (x, Y2 - .2, Z1 + .25)], .75, 'trav', .3); de(x, Y1 - .3, 0, 1.35, 1.0); vase(x, Y1 - .3, 1.49, 1.0, 'flower'); de(x, Y2, Z1 - .3, Z1 + 1.0, .7)
    S['block'] += [(x, Y1 - .3, .75), (x, Y1 + 1, .5), (x, Y1 + 2, .5), (x, Y1 + 3, .5), (x, Y2, .55)]
    # le mur de soutènement : pierre de taille, niches cintrées, fontaine à mascaron, lierre
    a, b = sorted((s * 6.2, s * 34)); NI = [s * v for v in (8.6, 11.8, 15.0, 18.2, 21.4)]; dn = lambda px, pz: any(abs(px - c) < .95 and pz < 1.0 or math.hypot(px - c, pz - 1.0) < .92 for c in NI)
    masonry(a, b, 0, Z1 - .02, Y1 + .1, 'mur', .75, .34, .2, skip=dn, core=False); bx(a, b, Y1 + .55, Y1 + .9, 0, Z1, 'mur', 0)
    for c in NI: ring(1.3, 1.65, .32, Y1 - .16, Y1 + .56, 'travS', c, 0, n=11); bx(c - .16, c + .16, Y1 - .24, Y1 + .1, 1.62, 1.98, 'trav', .03)
    for q, c in enumerate(NI):
        if q % 2 == 0: ball(c, Y1 + .42, 1.15, .17, 'bronzeV', (1, .7, 1.1)); tube([(c, Y1 + .28, 1.08), (c, Y1 + .12, .95), (c, Y1 + .06, .5)], [.02, .03, .045], 'glass', 6); lathe(c, Y1 + .1, 0, [(.62, 0), (.66, .1), (.6, .16), (.7, .42), (.76, .46), (.64, .46), (.58, .36), (0, .34)], 'travS', 26); lathe(c, Y1 + .1, .4, [(.6, 0), (0, .001)], 'glass', 24); S['block'].append((c, Y1 + .1, .85))
        else: vase(c, Y1 + .1, 0, 1.0, 'flowerV'); S['block'].append((c, Y1 + .1, .55))
    bx(a, b, Y1 - .16, Y1 + .95, Z1 - .02, Z1 + .16, 'trav', .035); balustre([(s * 6.4, Y1 + .4, Z1 + .16), (s * 13.4, Y1 + .4, Z1 + .16), (s * 20, Y1 + .4, Z1 + .16), (s * 28, Y1 + .4, Z1 + .16)], .78, 'trav', .32)
    G.add([(s * 14.6, Y2 - .02, Z1 - .03), (s * 46, Y2 - .02, Z1 - .03), (s * 46, Y3 + .3, Z1 - .03), (s * 14.6, Y3 + .3, Z1 - .03)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'grass')
    # terrasse : parterres, ifs taillés, haies ; puis la pente du jardin
    G.add([(s * 6.3, Y1 + .9, Z1 - .02), (s * 40, Y1 + .9, Z1 - .02), (s * 40, Y2, Z1 - .02), (s * 6.3, Y2, Z1 - .02)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'grass')
    for k in range(7): bush(s * (7.4 + k * 2.5), Y1 + 2.1, Z1 + .16, .55, 'leaf', s=(1.7, .75, .55), fl=('flower', 'flowerV')[k % 2])
    G.add([(s * 9.4, Y3, Z1), (s * 46, Y3, Z1), (s * 46, 13.5, Z2 + 1.4), (s * 9.4, 13.5, Z2 + .1)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'grass'); G.add([(s * 7.5, 13.5, Z2), (s * 60, 13.5, Z2 + 1.4), (s * 60, 40, Z2 - 1), (s * 7.5, 40, Z2 - 1)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'grass')
    masonry(*sorted((s * 4.7, s * 9.3)), Z1, Z2, Y3 + .5, 'mur', .7, .3, .2); bx(*sorted((s * 4.7, s * 9.4)), Y3 + .3, Y3 + .8, Z2 - .02, Z2 + .12, 'trav', .03); balustre([(s * 5.0, Y3 + .55, Z2 + .12), (s * 9.1, Y3 + .55, Z2 + .12)], .72, 'trav', .3); de(s * 4.95, Y3 + .45, Z1, Z2 + .95, .6)
    for k in range(5):  # ifs en cône
        X, Y, Z = s * (6.6 + k * 2.9), Y3 + (.1 if k < 1 else 1.0), Z1 + (.0 if k < 1 else .2); [bush(X, Y, Z + .3 + q * .42, .62 - q * .13, 'leaf', s=(1, 1, .75)) for q in range(5)]
    for k in range(10): bush(s * (10.4 + k * 1.7), 12.4 + (k % 2) * .4, Z2 + .5, .85, 'leaf', s=(1.1, .7, .75))
    for k in range(5): bush(s * (11.4 + k * 3.4), Y3 + 2.6, Z1 + .85, .62, 'leaf', fl=('flowerV', 'flower')[k % 2])
    for k, (tx, ty, th, tr) in enumerate(((13.6, 10.6, 5.6, 2.1), (19.4, 9.4, 6.0, 2.3), (25.5, 11, 6.2, 2.4), (16.2, 17, 6.4, 2.4), (22.4, 19, 6.8, 2.5), (30, 17, 6.6, 2.5))): tree(s * tx, ty, Z1 + .9 + (k > 2) * .8, th, tr, 'leafA' if (k + (s > 0)) % 2 else 'leaf', 8000, 120 + k + s * 9, ring_=False)
S['block'] += [(0, 40, .1)]
# ---- Paris derrière la butte, la tour au loin
city(-130, 130, 52, 150, -14, 7.0, None, 8, .62, 1.6, None, 2.0)
for s_ in (-1, 1): city(48 if s_ > 0 else -120, 120 if s_ > 0 else -48, 12, 52, -9, 6.5, None, 9 + s_, .6, 1.5, None, 2.0)
eiffel(-58, 150, -14, 58, 'iron', 1.25, lights=None)
# ---- LA BASILIQUE, pierre à pierre
def baieR(x, z, w, h, y, m='vitB', t=.2, col_=True, d=.2, mm='trav'):
    ring(w, h, t, y - d, y + .1, mm, x, z, n=11); plate(arch(w + .02, h, n=12, x=x, z=z), y + .02, y + .06, m); bx(x - w / 2 - t - .1, x + w / 2 + t + .1, y - d - .06, y + .1, z - .16, z, mm, .03)
    if col_: [(col(x + q * (w / 2 + t * .5), y - d - .02, z, t * .4, h - w / 2, 'trav', 10)) for q in (-1, 1)]
def coupole(x, y, z, r, drum, k=1.0, nb=16, det=True):
    """dôme romano-byzantin : tambour à baies cintrées et colonnettes, corniche, calotte ovoïde en assises de pierre écaillées et côtes, lanterne ajourée, croix"""
    cyl(x, y, z, r * .97, drum, 'travS', 40); lathe(x, y, z, [(r * 1.12, 0), (r * 1.12, drum * .06), (r * 1.05, drum * .1)], 'trav', 40)
    for q in range(nb):
        a = (q + .5) * 2 * pi / nb - pi / 2; w = 2 * pi * r / nb
        if math.sin(a) > .35: continue
        with G.at(x + r * .985 * math.cos(a), y + r * .985 * math.sin(a), z, rz=a + pi / 2): ring(w * .5, drum * .66, w * .12, -.05 * r, .04, 'trav', 0, drum * .12, n=9); plate(arch(w * .5, drum * .66, n=9, x=0, z=drum * .12), -.012 * r, .02, 'vitB' if (q % 3 and det) else 'ombreB')
        a = q * 2 * pi / nb - pi / 2; col(x + r * 1.06 * math.cos(a), y + r * 1.06 * math.sin(a), z + drum * .08, r * .045, drum * .76, 'trav', 10)
    lathe(x, y, z + drum * .86, [(r * 1.08, 0), (r * 1.16, drum * .05), (r * 1.17, drum * .1), (r * 1.08, drum * .14), (r * 1.02, drum * .15)], 'trav', 40)
    for q in range(nb * 3): a = q * 2 * pi / nb / 3; math.sin(a) < .4 and box(x + r * 1.1 * math.cos(a), y + r * 1.1 * math.sin(a), z + drum * .84, r * .07, r * .06, drum * .06, 'travS', .01, rz=a)
    P = [(1.02, 0), (1.045, .45), (.985, .95), (.845, 1.4), (.625, 1.78), (.36, 2.05), (.2, 2.14)]; T = np.linspace(0, 1, 27 if det else 15); d = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(np.array(P), axis=0).T))]); d /= d[-1]
    PA = np.array([P[0]] + P + [P[-1]]); CR = np.concatenate([[.5 * (2 * PA[i] + (PA[i + 1] - PA[i - 1]) * t + (2 * PA[i - 1] - 5 * PA[i] + 4 * PA[i + 1] - PA[i + 2]) * t * t + (3 * PA[i] - PA[i - 1] - 3 * PA[i + 1] + PA[i + 2]) * t ** 3) for t in np.linspace(0, 1, 12, endpoint=False)] for i in range(1, len(P))] + [[PA[-1]]])
    d = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(CR, axis=0).T))]); d /= d[-1]; fr, fz = (lambda t: np.interp(t, d, CR[:, 0])), (lambda t: np.interp(t, d, CR[:, 1])); z0 = z + drum
    for a_, b_ in zip(T[:-1], T[1:]):  # chaque assise dépasse un peu celle du dessus, taillée en écailles
        ra, rb, za, zb = float(fr(a_)) * r, float(fr(b_)) * r, float(fz(a_)) * r * k, float(fz(b_)) * r * k; n = 48 if det else 28; V = []; F = []
        for i in range(n * 4):
            a = i * 2 * pi / (n * 4) + (pi / n if int(round(a_ * 100)) % 2 else 0); e = abs(math.sin(i * pi / 4)); bas = .10 * (1 - e) * (zb - za); V += [(x + (ra + .02 * r) * math.cos(a), y + (ra + .02 * r) * math.sin(a), z0 + za + bas - .02 * r), (x + (rb + .002 * r) * math.cos(a), y + (rb + .002 * r) * math.sin(a), z0 + zb)]
        m = n * 4; F = [[2 * i, 2 * ((i + 1) % m), 2 * ((i + 1) % m) + 1, 2 * i + 1] for i in range(m)]; G.add(V, [np.array(F)], 'trav', False)
        lathe(x, y, z0 + za - .02 * r, [(ra * .96, 0), (ra + .02 * r, 0)], 'travS', 40, cap=False)
    for q in range(12): a = q * pi / 6 + pi / 12; tube([(x + (float(fr(t)) + .025) * r * math.cos(a), y + (float(fr(t)) + .025) * r * math.sin(a), z0 + float(fz(t)) * r * k) for t in np.linspace(0, 1, 22)], r * .03, 'travS', 7)
    zt = z0 + r * 2.12 * k; lathe(x, y, zt, [(r * .3, 0), (r * .3, r * .05), (r * .22, r * .07)], 'trav', 20); cyl(x, y, zt, r * .12, r * .46, 'ombreB', 12)
    for q in range(8): a = q * pi / 4 + pi / 8; col(x + r * .2 * math.cos(a), y + r * .2 * math.sin(a), zt + r * .06, r * .032, r * .38, 'trav', 8)
    lathe(x, y, zt + r * .44, [(r * .27, 0), (r * .27, r * .05), (r * .21, r * .09), (r * .2, r * .2), (r * .13, r * .36), (r * .05, r * .46), (r * .03, r * .6)], 'trav', 20); line((x, y, zt + r * 1.0), (x, y, zt + r * 1.3), r * .02, 'dore', 6); line((x - r * .09, y, zt + r * 1.19), (x + r * .09, y, zt + r * 1.19), r * .018, 'dore', 6)
def cavalier(x, y, z, s, sg):
    with G.at(x, y, z, sc=s):
        m = 'bronzeV'; bx(-1.15, 1.1, -.5, .5, -.12, .06, m, .03); ball(0, 0, 1.25, .46, m, (1.55, .72, .8)); ball(.62 * sg, 0, 1.38, .4, m, (.9, .78, .95)); ball(-.6 * sg, 0, 1.36, .44, m, (.95, .8, .95)); tube([(.72 * sg, 0, 1.5), (1.0 * sg, 0, 1.95), (1.14 * sg, 0, 2.3)], [.32, .22, .15], m, 12); tube([(1.1 * sg, 0, 2.32), (1.32 * sg, 0, 2.2), (1.52 * sg, 0, 2.0)], [.15, .13, .08], m, 10); [lathe(1.08 * sg, q * .07, 2.4, [(.04, 0), (.0, .14)], m, 6) for q in (-1, 1)]; blobs([(sg * (.72 + t * .34), 0, 1.8 + t * .62) for t in np.linspace(0, 1, 6)], [(.2, .1, .24)] * 6, m)
        for q in (-1, 1): tube([(-.7 * sg, q * .2, 1.2), (-.88 * sg, q * .2, .72), (-.78 * sg, q * .2, .05)], [.19, .1, .07], m, 9)
        tube([(.68 * sg, .2, 1.2), (.74 * sg, .2, .7), (.7 * sg, .2, .05)], [.15, .09, .07], m, 9); tube([(.7 * sg, -.2, 1.2), (1.05 * sg, -.2, .95), (.95 * sg, -.2, .5)], [.15, .09, .06], m, 9); tube([(-1.0 * sg, 0, 1.5), (-1.3 * sg, 0, 1.35), (-1.36 * sg, 0, .7)], [.08, .13, .04], m, 8)
        lathe(0, 0, 1.5, [(.22, 0), (.26, .3), (.19, .5), (.24, .78), (.1, .9)], m, 14); ball(0, 0, 2.56, .15, m, (1, 1, 1.15)); [tube([(-.02 * sg, q * .2, 1.7), (.3 * sg, q * .34, 1.45), (.2 * sg, q * .38, .8)], [.13, .1, .07], m, 8) for q in (-1, 1)]; tube([(0, -.22, 2.2), (.34 * sg, -.3, 2.5), (.4 * sg, -.3, 2.95)], [.08, .065, .05], m, 8); line((.4 * sg, -.3, 2.85), (.46 * sg, -.3, 4.0), .028, m, 6); line((.3 * sg, -.3, 3.05), (.54 * sg, -.3, 3.03), .025, m, 6); blobs([(-.3 * sg - .1 * q * sg, .02, 2.1 - q * .22) for q in range(4)], [(.3, .5, .4)] * 4, m)
def basilique():
    # le porche : trois arcades sur colonnes, voûte éclairée, portes de bronze
    AR = (-3.3, 0, 3.3); dans = lambda px, pz: any((abs(px - c) < 1.5 and pz < 4.9) or math.hypot(px - c, pz - 4.8) < 1.6 for c in AR)
    masonry(-6.3, 6.3, 0, 7.6, 0, 'trav', 1.0, .5, .34, skip=dans, core=False, jit=.008); [bx(a, b, .1, .6, 0, 7.6, 'travS', 0) for a, b in ((-6.3, -4.75), (-1.85, -1.45), (1.45, 1.85), (4.75, 6.3))]; bx(-6.3, 6.3, .1, .6, 6.4, 7.6, 'travS', 0); bx(-6.3, 6.3, 3.3, 3.8, 0, 7.6, 'travS', .02); bx(-6.3, 6.3, .3, 3.5, 6.5, 7.6, 'travS', 0); paving(-6.3, 6.3, -1.6, 3.3, .02, .9, .7, 'marche'); [bx(s * 6.3 - .3, s * 6.3 + .3, .2, 3.6, 0, 7.6, 'travS', 0) for s in (-1, 1)]
    for c in AR:
        ring(2.7, 6.15, .42, -.42, .5, 'travS', c, 0, n=15); ring(2.45, 6.0, .16, -.2, .5, 'trav', c, 0, n=15); bx(c - .24, c + .24, -.58, -.1, 5.95, 6.75, 'trav', .05)
        with G.at(c, 3.25, 0): ring(1.9, 4.6, .3, -.22, .1, 'trav', 0, 0, n=11); plate(arch(1.9, 4.6, n=12, x=0, z=0), .0, .05, 'vitB'); bx(-.93, .93, -.05, .04, 0, 3.4, 'bronzeP', .01); [bx(q * .47 - .36, q * .47 + .36, -.1, -.04, z, z + .7, 'bronzeP', .03) for q in (-1, 1) for z in (.18, .98, 1.78, 2.58)]; [ball(q * .12, -.13, 1.65, .05, 'dore') for q in (-1, 1)]
        for q in (-1, 1): [col(c + q * 1.6 + d, -.55, 0, .16, 4.55, 'trav', 14) for d in ((0,) if abs(c + q * 1.6) < 2 else (0, q * .42))]
        lamp_light(c, 1.7, 5.0, None, 210, (1, .62, .28), .3); line((c, 1.6, 6.5), (c, 1.6, 5.4), .025, 'fonte'); lathe(c, 1.6, 4.9, [(.1, 0), (.2, .4), (.05, .56)], 'lampion', 10)
    bx(-6.6, 6.6, -.62, .2, 7.55, 7.8, 'trav', .04); bx(-6.8, 6.8, -.8, .2, 7.8, 8.0, 'trav', .05); [bx(x - .12, x + .12, -.72, -.3, 7.3, 7.56, 'travS', .03) for x in np.arange(-6.2, 6.3, .56)]; balustre([(-6.4, -.45, 8.0), (-2.6, -.45, 8.0), (2.6, -.45, 8.0), (6.4, -.45, 8.0)], .8, 'trav', .3); bx(-6.4, 6.4, -.2, 4.4, 7.7, 8.0, 'travS', 0)
    for x_, n_ in ((-1.65, 'apotre'), (1.65, 'eveque')): lathe(x_, -.72, 4.86, [(.05, 0), (.16, .14), (.34, .34), (.38, .46)], 'trav', 10, False); sculpture(n_, x_, -.76, 5.3, 'saintB', 1.0)
    for x_, n_ in ((-2.35, 'vierge'), (2.35, 'saintlouis')): bx(x_-.42, x_+.42, -.72, .1, 7.95, 9.0, 'travS', .04); bx(x_-.5, x_+.5, -.8, .18, 9.0, 9.14, 'trav', .03); sculpture(n_, x_, -.32, 9.14, 'saintB', 1.12)
    for s in (-1, 1): bx(s * 4.4 - 1.3, s * 4.4 + 1.3, -.75, .85, 7.95, 9.35, 'travS', .06); bx(s * 4.4 - 1.42, s * 4.4 + 1.42, -.86, .96, 9.3, 9.5, 'trav', .05); sculpture('roi', s * 4.4, .05, 9.52, 'bronzeV', .92, 0 if s < 0 else pi)
    # la façade haute : grande baie à trois lancettes, niche du Christ sous le pignon, arcatures
    dans = lambda px, pz: abs(px) < 1.9 and 8.5 < pz < 12.4
    masonry(-5.3, 5.3, 8.0, 14.6, 4.2, 'trav', 1.0, .5, .34, skip=dans, core=False, jit=.008); bx(-5.3, 5.3, 4.3, 6.2, 8, 14.6, 'travS', 0); ring(4.0, 4.7, .5, 4.06, 4.28, 'travS', 0, 8.7, n=14); baieR(0, 8.75, 3.3, 4.3, 3.98, t=.36, d=.3); [col(q, 3.75, 8.75, .1, 3.0, 'trav', 10) for q in (-.62, .62)]; [ring(1.0, 3.3, .1, 3.72, 3.95, 'trav', q, 8.75, n=8) for q in (-1.12, 0, 1.12)]
    [baieR(s * 3.7, 9.3, .9, 2.6, 4.0, 'ombreB', .18, True, .18) for s in (-1, 1)]
    for k in range(19): ring(.4, .85, .08, 3.78, 4.0, 'travS', -5.04 + k * .56, 13.45, n=6)
    bx(-5.6, 5.6, 3.55, 4.4, 14.55, 14.95, 'trav', .05); plate([(-3.0, 14.95), (3.0, 14.95), (0, 18.0)], 3.95, 6.0, 'trav'); [tube([(s * 3.2, 3.85, 14.98), (0, 3.85, 18.2)], .16, 'trav', 6) for s in (-1, 1)]; ring(1.1, 2.0, .16, 3.7, 4.0, 'travS', 0, 15.1, n=9); plate(arch(1.1, 2.0, n=10, x=0, z=15.1), 3.88, 3.94, 'ombreB'); sculpture('eveque', 0, 3.66, 15.12, 'saintB', .98); [(bx(q * 5.0 - .45, q * 5.0 + .45, 3.6, 4.5, 14.95, 15.4, 'travS', .04), sculpture('ange', q * 5.0, 4.0, 15.4, 'saintB', 1.35, q * .2)) for q in (-1, 1)]; line((0, 3.9, 18.1), (0, 3.9, 19.0), .06, 'dore'); line((-.26, 3.9, 18.7), (.26, 3.9, 18.7), .055, 'dore')
    # tourelles d'angle et bas-côtés
    for s in (-1, 1):
        x = s * 7.6; W2 = [(x, 1.6, 1.0, 2.6), (x, 6.0, 1.0, 2.8)]; dn = lambda px, pz: any(abs(px - a) < c / 2 + .35 and b - .1 < pz < b + e for a, b, c, e in W2)
        masonry(x - 1.75, x + 1.75, 0, 10.8, -.5, 'trav', .9, .5, .34, skip=dn, core=False, jit=.008); bx(x - 1.75, x + 1.75, -.42, 4.4, 0, 10.8, 'travS', 0); [baieR(a, b, c, e, -.72, 'vitB' if q else 'ombreB', .24, True, .2) for q, (a, b, c, e) in enumerate(W2)]
        for z, h in ((0, .5), (4.95, .3), (9.9, .25), (10.7, .4)): bx(x - 1.95, x + 1.95, -1.02, 4.5, z, z + h, 'trav', .05)
        [bx(x + q * 1.62 - .2, x + q * 1.62 + .2, -.98, -.6, .5, 9.9, 'travS', .04) for q in (-1, 1)]; [ring(.34, .7, .07, -.95, -.8, 'travS', x - 1.26 + k * .5, 10.0, n=6) for k in range(6)]; [ring(c_ + .5, e_ + .28, .5, -.62, -.42, 'travS', a_, b_, n=10) for a_, b_, c_, e_ in W2]; [sculpture('ange', x + q * 1.5, -.62, 11.1, 'saintB', .8, q * .25) for q in (-1, 1)]; coupole(x, 1.8, 11.1, 1.55, 2.0, 1.05, 10, False)
        a, b = sorted((s * 9.4, s * 13.2)); mx_ = (a + b) / 2; masonry(a, b, 0, 9.0, 5.0, 'trav', 1.0, .5, .34, core=False, skip=lambda px, pz: abs(px - mx_) < 1.0 and 1.9 < pz < 6.8); bx(a, b, 5.1, 25, 0, 9.0, 'travS', 0); ring(2.1, 5.0, .55, 4.86, 5.08, 'travS', mx_, 2.0, n=12); baieR(mx_, 2.1, 1.5, 4.6, 4.8, 'vitB', .3, True, .24); bx(a - .15, b + .15, 4.55, 25, 8.95, 9.3, 'trav', .05); [ring(.36, .8, .08, 4.6, 4.8, 'travS', a + .3 + k * .54, 8.1, n=6) for k in range(7)]; plate([(a - .1, 9.3), (b + .1, 9.3), (b - .4 if s < 0 else b - 1.6, 10.8), (a + 1.6 if s < 0 else a + .4, 10.8)], 5.2, 25, 'travS')
    bx(-7, 7, 6.2, 20, 0, 14.4, 'travS', .06); bx(-7.2, 7.2, 6.0, 20.2, 14.3, 14.7, 'trav', .05)
    # les dômes et le campanile
    lathe(0, 13, 14.6, [(6.9, 0), (6.7, .5), (6.2, .9), (6.0, 1.2)], 'trav', 48); coupole(0, 13, 15.6, 5.3, 4.9, 1.0, 20)
    for s in (-1, 1): bx(s * 7.9 - 2.4, s * 7.9 + 2.4, 8.4, 13, 9, 12.4, 'travS', .05); coupole(s * 7.9, 10.6, 12.3, 2.05, 2.3, 1.03, 12, False)
def ech_plat(x0, x1, y, z0, z1, p=1.15, nx=None, lit=True):
    """échafaudage de perches et de planches, lié de cordes, avec ses échelles et ses lanternes"""
    nx = nx or max(2, round((x1 - x0) / 1.5)); X = np.linspace(x0, x1, nx + 1); nz = max(1, round((z1 - z0) / 1.95)); Z = np.linspace(z0, z1, nz + 1)
    for x in X:
        for yy in (y, y - p): dx = R.uniform(-.05, .05); line((x, yy, z0), (x + dx, yy, z1 + R.uniform(.5, 1.3)), .062, 'perche', 7)
        for z in Z[1:]: line((x, y + .25, z - .06), (x, y - p - .3, z - .06), .05, 'perche', 6); [ball(x, yy, z - .05, .09, 'corde', (1, 1, .7)) for yy in (y, y - p)]
    for k, z in enumerate(Z[1:]):
        for yy in (y, y - p): line((x0 - .4, yy - .07, z - .13), (x1 + .4, yy - .07, z - .13), .05, 'perche', 6)
        for q in range(4): bx(x0 - .3 + R.uniform(0, .3), x1 + .3 - R.uniform(0, .3), y - p + .06 + q * .27, y - p + .3 + q * .27, z, z + .055, 'planche', .01)
        line((x0 - .3, y - p - .05, z + .95), (x1 + .3, y - p - .05, z + .95), .035, 'perche', 6)
        i = k % nx; a = X[i] + .35; b = a + .55; [line((a + q * .36, y - p * .5 - .18, z - (Z[1] - Z[0]) + .06), (b + q * .36, y - p * .5 + .1, z + .5), .028, 'planche', 5) for q in (0, 1)]; [line((a + (b - a) * t, y - p * .5 - .18 + .28 * t, z - (Z[1] - Z[0]) + .06 + ((Z[1] - Z[0]) + .44) * t), (a + (b - a) * t + .36, y - p * .5 - .18 + .28 * t, z - (Z[1] - Z[0]) + .06 + ((Z[1] - Z[0]) + .44) * t), .018, 'planche', 5) for t in np.linspace(.06, .95, 9)]
    for i in range(nx): z = Z[i % nz]; line((X[i], y - p - .06, z), (X[i + 1], y - p - .06, z + (Z[1] - Z[0])), .042, 'perche', 6)
    if lit:
        for k, z in enumerate(Z[1:]):
            x = X[(k * 2 + 1) % (nx + 1)]; lathe(x + .2, y - p - .08, z + .42, [(.03, 0), (.12, .03), (.1, .1), (.1, .32), (.13, .36), (.03, .46)], 'fonte', 8); ball(x + .2, y - p - .08, z + .6, .075, 'lampG', (1, 1, 1.6)); lamp_light(x + .2, y - p - .3, z + .6, None, 60, (1, .64, .3), .15)
        for x, z in ((X[0] + .7, Z[-1]), (X[-1] - .6, Z[max(1, nz - 1)])): [box(x + (q % 3) * .3 - .3, y - .35, z + .06 + .1 + (q // 3) * .2, .28, .4, .19, 'travS', .02) for q in range(5)]
def ech_rond(x, y, z0, z1, r0, r1=None, n=26, arc=1.25):
    r1 = r1 or r0; nz = max(1, round((z1 - z0) / 2.0)); Z = np.linspace(z0, z1, nz + 1); A = np.linspace(-pi / 2 - arc * pi / 2, -pi / 2 + arc * pi / 2, n); rr = lambda z: r0 + (r1 - r0) * ((z - z0) / (z1 - z0)) ** 1.6; P = lambda a, r, z: (x + r * math.cos(a), y + r * math.sin(a), z)
    for a in A: [line(P(a, rr(za) + e, za), P(a, rr(zb) + e, zb + (.9 if zb == Z[-1] else 0)), .065, 'perche', 6) for za, zb in zip(Z[:-1], Z[1:]) for e in (0, 1.0)]; [line(P(a, rr(z) - .3, z - .06), P(a, rr(z) + 1.3, z - .06), .05, 'perche', 6) for z in Z[1:]]
    for k, z in enumerate(Z[1:]):
        for a, b in zip(A[:-1], A[1:]):
            r = rr(z); G.add([P(a, r + .05, z), P(a, r + 1.0, z), P(b, r + 1.0, z), P(b, r + .05, z), P(a, r + .05, z + .07), P(a, r + 1.0, z + .07), P(b, r + 1.0, z + .07), P(b, r + .05, z + .07)], [np.array([[0, 1, 2, 3], [7, 6, 5, 4], [1, 5, 6, 2], [0, 3, 7, 4]])], 'planche'); line(P(a, r + 1.03, z + .95), P(b, r + 1.03, z + .95), .04, 'perche', 6)
        for i in range(k % 3, n - 1, 4): line(P(A[i], rr(Z[k]) + 1.05, Z[k]), P(A[i + 1], rr(z) + 1.05, z), .045, 'perche', 6)
        for i in range(2 + k % 2, n - 1, 5): p = P(A[i], rr(z) + 1.1, z + .6); ball(*p, .1, 'lampG', (1, 1, 1.5)); lathe(p[0], p[1], p[2] - .2, [(.1, 0), (.13, .03), (.03, .06)], 'fonte', 8); lamp_light(p[0], p[1] - .2, p[2], None, 70, (1, .64, .3), .15)
def chevre(x, y, z, h, rz=0):
    """la chèvre des maçons : deux mâts, un treuil, une pierre suspendue"""
    with G.at(x, y, z, rz=rz):
        [line((q * .9, 0, 0), (0, -1.5, h), .09, 'perche', 8) for q in (-1, 1)]; line((0, 1.8, 0), (0, -1.5, h), .04, 'corde', 5); lathe(0, -1.5, h - .3, [(.05, 0), (.16, .05), (.16, .15), (.05, .2)], 'fonte', 12); line((0, -1.6, h - .2), (0, -1.6, h * .45), .025, 'corde', 5); box(0, -1.6, h * .45 - .35, .75, .55, .5, 'trav', .04); [line((q * .3, -1.6, h * .45 - .1), (0, -1.6, h * .45 + .3), .02, 'corde', 5) for q in (-1, 1)]
def chantier():
    for s in (-1, 1):
        a, b = sorted((s * 9.3, s * 13.5)); ech_plat(a, b, 4.2, 0, 10.6); a, b = sorted((s * 5.75, s * 9.55)); ech_plat(a, b, -1.35, 5.3, 13.6, 1.0)
        with G.at(s * 13.6, 9, 0, rz=s * pi / 2): ech_plat(-5, 5, 0, 0, 10.4, 1.1, 5)
    ech_rond(0, 13, 15.9, 21.6, 6.35, 6.5); ech_rond(0, 13, 21.6, 30.4, 6.5, 3.2, 22); chevre(3.4, 9.3, 23.6, 5.2, .35)
    for s in (-1, 1): ech_rond(s * 7.9, 10.6, 12.6, 18.6, 2.75, 2.1, 14)
    # au pied de la basilique : pierres taillées, tréteaux, brouette
    for x, y, k in ((-8.6, -2.6, 5), (8.8, -2.4, 6), (11.2, 1.5, 5), (-11.4, 1.7, 4)): [box(x + (q % 3) * .95 - .9, y + R.uniform(-.1, .1), .3 + (q // 3) * .56, .86, .7, .52, 'trav', .04, R.uniform(-.1, .1)) for q in range(k)]
with G.at(0, Y4 + 1.75, Z2, sc=.545): basilique(); chantier()
for x in (-7.2, -2.6, 2.6, 7.2): lamp_light(x, Y4 + .6, Z2 + .3, None, 130, (1, .66, .36), .4)   # rampe de lumière au pied des pierres
# ---- le marché de la place
etal(-9.9, .7, .34, 'fleurs', 'tRouge'); etal(-11.6, -3.3, .85, 'fruits', 'tVert'); etal(9.9, .7, -.34, 'pain', 'tBleu'); etal(11.6, -3.3, -.85, 'brocante', 'tOcre')
# charrette à bras chargée de potirons, sacs, caisses, tonneaux
with G.at(-13.6, -.4, 0, rz=.5):
    bx(-.95, .95, -.5, .5, .62, .7, 'woodL', .02); [bx(-.95, .95, q * .5 - .025, q * .5 + .025, .68, .98, 'woodR', .015) for q in (-1, 1)]; [line((.9, q * .36, .66), (2.0, q * .3, .5), .035, 'woodL', 7) for q in (-1, 1)]
    for q in (-1, 1):
        with G.at(-.2, q * .6, .5, rx=pi / 2): lathe(0, 0, -.03, [(.44, 0), (.5, 0), (.5, .06), (.44, .06), (.44, 0)], 'woodR', 30, cap=False); lathe(0, 0, -.06, [(.08, 0), (.08, .12), (0, .12)], 'fonte', 12); [line((0, 0, 0), (.46 * math.cos(a), .46 * math.sin(a), 0), .02, 'woodR', 5) for a in np.linspace(0, 2 * pi, 11)[:-1]]
    blobs([(R.uniform(-.75, .75), R.uniform(-.32, .32), .86 + R.uniform(0, .22)) for _ in range(16)], [(.38, .38, .28)] * 16, 'frO')
S['block'] += [(-13.6, -.4, 1.0)]
for x, y, s_, r_, t in ((13.9, .2, .8, .2, None), (14.6, -.4, .7, -.3, None), (13.95, .2, .6, .5, .8), (-14.6, -3.9, .75, .3, None)): caisse(x, y, s_, r_, t or 0, None)
[sack(13.2 + q * .5, 1.4 + (q % 2) * .2, 0, .28) for q in range(3)]; barrel(-12.3, 1.5); barrel(-13.0, 1.7); S['block'] += [(13.9, .2, .8), (13.6, 1.4, .8), (-12.6, 1.6, .7)]
# ---- mobilier de la place : réverbères, bancs, longue-vue, colonne d'affiches, arbres
for k, s_ in enumerate((-1, 1)):
    for x, y, z, h in ((6.9, 1.55, 0, 3.4), (14.4, 2.0, 0, 3.3), (7.4, Y2 + 1.5, Z1, 3.0), (17.0, Y2 + 1.0, Z1, 3.0)): lamppost(s_ * x, y, z, h, 'L%d' % k, 520 if z == 0 else 340)
    S['block'].append((s_ * 6.9, 1.55, .3))
lamppost(-4.6, -6.2, 0, 3.4, 'L2', 520); lamppost(5.4, -6.4, 0, 3.4, 'L2', 520); S['block'] += [(-4.6, -6.2, .32), (5.4, -6.4, .32)]
bench(-8.0, -5.6, 1.9); bench(8.4, -5.9, -1.9)
for s in (-1, 1): tree(s * 15.8, -2.0, 0, 5.8, 2.1, 'leafA' if s < 0 else 'leaf', 9000, 230 + s); S['block'].append((s * 15.8, -2.0, 1))
lathe(7.6, -3.3, 0, [(.32, 0), (.28, .07), (.07, .14), (.055, 1.2), (.12, 1.26)], 'fonte', 16); tube([(7.86, -3.5, 1.44), (7.36, -3.12, 1.36)], [.1, .075], 'brass', 14); S['block'].append((7.6, -3.3, .45))
# guirlandes de fanions entre les réverbères et les étals
for a, b in (((-6.9, 1.55, 3.3), (-13.0, 1.9, 3.5)), ((6.9, 1.55, 3.3), (13.0, 1.9, 3.5))):
    P = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - .55 * math.sin(pi * t)) for t in np.linspace(0, 1, 23)]; tube(P, .01, 'fonte', 4); line((b[0], b[1], 0), b, .04, 'woodL', 7)
    for q in range(1, 22): x, y, z = P[q]; m = ('tBleu', 'tCreme', 'tRouge')[q % 3]; G.add([(x - .1, y, z), (x + .1, y, z), (x, y - .03, z - .26)], [np.array([[0, 1, 2]])], m, False)
S['walk'] += [[(-7.6, -8.4, 0), (7.6, -8.4, 0), (12.4, -4.6, 0), (-12.4, -4.6, 0)], [(-12.4, -4.6, 0), (12.4, -4.6, 0), (12.4, 3.0, 0), (-12.4, 3.0, 0)], [(-5.0, 3.0, 0), (5.0, 3.0, 0), (5.0, Y2, Z1), (-5.0, Y2, Z1)], [(-9, Y2, Z1), (9, Y2, Z1), (9, Y3, Z1), (-9, Y3, Z1)], [(-4.4, Y3, Z1), (4.4, Y3, Z1), (4.4, Y4, Z2), (-4.4, Y4, Z2)], [(-4.4, Y4, Z2), (4.4, Y4, Z2), (4.4, Y4 + .7, Z2), (-4.4, Y4 + .7, Z2)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
go('sacre', dict(pos=(0, -29, 12.4), look=(0, 4, 8.1), fov=42), ['L0', 'L1', 'L2'], fog=('#2c3670', 42, 150, .72, 0))
