from inter import *; from mon import *
# la nef de Notre-Dame, la nuit, d'après la cinématique de la rosace : piliers de pierre à colonnettes, grande rosace bleue au-dessus du chœur, vitraux, couronnes de cierges, bancs de chêne
reset(197); std(); lampmat(); D.mats(); S = G.sem
sky('#0a0e22', '#10142c', '#161a36', strength=.05, clouds=('#000000', 0))
arealight(0, -15, 11, 9, 170, (.55, .62, 1), (0, 2, 1)); arealight(0, 9, 13, 9, 120, (.5, .58, 1), (0, 8, 1))
pierre('pn', '#c8b896', '#a08c6c', '#d8caa8', '#f0e4c6', '#4a3e30', var=.15, sc=1.1, mq=.12); pierre('pnS', '#b6a482', '#8e7a5c', '#c8b694', '#e6d8b8', '#40362a', var=.15, sc=1.4, mq=.12)
pierre('dalB', '#cfc4ae', '#a89c86', '#ddd2bc', '#f0e6d0', '#4a4238', var=.12, sc=1.4, mq=.05, humide=.35); pierre('dalN', '#5c5866', '#3c3a48', '#6c6876', '#8a8694', '#1c1a22', var=.12, sc=1.4, mq=.0, humide=.35); M('marbreS', '#e6ddca', '#b8ab94', scale=1.6, bump=.08, var=.07, rough=.42); bois('banc', '#6b4024', '#40240f', '#24130a', var=.16, us=.12, ru=.45); M('nuitV', '#070914', rough=.5, bump=0, var=0)
for nm, a, b, e in (('vA', '#2a54ff', '#6a3cff', 2.6), ('vB', '#ff3a4a', '#ff8a40', 2.4), ('vC', '#28c8b0', '#2a6aff', 2.2), ('vD', '#ffc84a', '#ff8a30', 2.4), ('vE', '#4a86ff', '#9ac8ff', 3.0)): Glow(nm, a, e, .6, b)
C_, D_ = [], []
for i in range(-14, 14):
    for j in range(-15, 23): (C_ if (i + j) % 2 else D_).append((i + .5, j + .5, -.05))
boxes(C_, (.985, .985, .1), 'dalB', .012); boxes(D_, (.985, .985, .1), 'dalN', .012); bx(-14, 14, -16, 24, -.4, -.1, 'joint')
bx(-.85, .85, -10.5, 12.5, 0, .022, 'velours', .004); [bx(s * .76 - .03, s * .76 + .03, -10.5, 12.5, .02, .026, 'dore', .001) for s in (-1, 1)]
def vitrail(x, z, w, h, y=-.05, seed=0):
    """lancette : fond bleu, médaillons rouges et or, plombs"""
    rr = random.Random(seed); zc = z + h - w * .87; nx = 6; dz = w / nx; k = 0
    plate(arch(w + .06, h + .04, x=x, z=z, pointed=True, n=12), y + .04, y + .08, 'nuitV')
    for j in range(int(h / dz)):
        for i in range(nx):
            cx, cz = x - w / 2 + (i + .5) * dz, z + (j + .5) * dz
            if cz > zc and (abs(cx - x) / (w / 2)) ** 2 + ((cz - zc) / (w * .87)) ** 2 > .86: continue
            m_ = (j % 8) - 3.5; d = math.hypot((i - 2.5), m_); m = 'vD' if d < .9 else ('vB' if d < 1.8 else ('vC' if 2.5 < d < 2.95 else rr.choice(['vA', 'vA', 'vE']))); box(cx, y, cz, dz - .025, .03, dz - .025, m, .012, ry=(pi / 4 if d < .9 else 0))
    [bx(x + q * w / 6 - .018, x + q * w / 6 + .018, y - .06, y, z, zc + w * .5 * (1 - abs(q) / 4), 'pnS', .006) for q in (-1, 1)]; [bx(x - w / 2, x + w / 2, y - .05, y, q - .018, q + .018, 'iron', .004) for q in np.arange(z + dz * 8, zc, dz * 8)]
def rosace(x, z, r, y):
    """la grande rosace : cercles de médaillons entre des rayons de pierre"""
    plate([(x + r * 1.02 * math.cos(a), z + r * 1.02 * math.sin(a)) for a in np.linspace(0, 2 * pi, 65)[:-1]], y + .05, y + .1, 'nuitV')
    def disq(cx, cz, q, m, e=.03, n=14): plate([(cx + q * math.cos(a), cz + q * math.sin(a)) for a in np.linspace(0, 2 * pi, n + 1)[:-1]], y, y + e, m)
    for k in range(24):
        a = k * pi / 12 + pi / 24
        for R1, q, m in ((.90, .085, ('vA', 'vB')[k % 2]), (.74, .072, ('vE', 'vA')[k % 2]), (.60, .062, ('vA', 'vD')[k % 2])): disq(x + r * R1 * math.cos(a), z + r * R1 * math.sin(a), r * q, m); disq(x + r * R1 * math.cos(a), z + r * R1 * math.sin(a), r * q * .45, ('vD', 'vE', 'vB')[k % 3], -.03, 8)
        P = [(x + r * u * math.cos(a + v), z + r * u * math.sin(a + v)) for u, v in ((.34, -.05), (.53, -.07), (.53, .07), (.34, .05))]; plate(P, y, y + .03, ('vC', 'vA', 'vE')[k % 3])
        b = k * pi / 12; line((x + r * .3 * math.cos(b), y - .05, z + r * .3 * math.sin(b)), (x + r * .99 * math.cos(b), y - .05, z + r * .99 * math.sin(b)), r * .012, 'pnS', 7)
    for k in range(12): a = k * pi / 6; disq(x + r * .235 * math.cos(a), z + r * .235 * math.sin(a), r * .052, ('vB', 'vE')[k % 2])
    disq(x, z, r * .16, 'vE', .03, 24); disq(x, z, r * .09, 'vD', -.03, 16)
    for q, w in ((.3, .014), (.55, .012), (.68, .01), (.82, .012), (1.0, .03)): tube([(x + r * q * math.cos(a), y - .05, z + r * q * math.sin(a)) for a in np.linspace(0, 2 * pi, 61)], r * w, 'pnS', 7)
    lathe_ = [(r * 1.02, 0), (r * 1.16, .0), (r * 1.18, .12), (r * 1.1, .26), (r * 1.02, .28)]
    with G.at(x, y + .1, z, rx=pi / 2): lathe(0, 0, 0, lathe_, 'pn', 72, cap=False)
    for k in range(40): a = k * pi / 20; ball(x + r * 1.1 * math.cos(a), y - .18, z + r * 1.1 * math.sin(a), r * .025, 'pnS')
def pilier(x, y, h=9.8):
    lathe(x, y, 0, [(1.02, 0), (1.02, .3), (.9, .4), (.86, .75), (.7, .9)], 'pnS', 8, False); n = 0; z = .9
    while z < h - .8: hh = min(.52, h - .8 - z); lathe(x, y, z, [(.6, .008), (.6, hh - .008)], 'pn', 24); z += hh   # tambours appareillés
    for k in range(8): a = k * pi / 4 + pi / 8; X, Y = x + .6 * math.cos(a), y + .6 * math.sin(a); lathe(X, Y, .85, [(.17, 0), (.18, .06), (.12, .14), (.115, h - 2.0), (.13, h - 1.95)], 'pn', 12, False); lathe(X, Y, 4.4, [(.12, 0), (.16, .04), (.16, .1), (.12, .14)], 'pnS', 12, False)
    lathe(x, y, h - 1.05, [(.72, 0), (.8, .1), (.74, .18), (.95, .55), (1.08, .8), (1.1, 1.05)], 'pnS', 8, False)
    for k in range(16): a = k * pi / 8; tube([(x + .78 * math.cos(a), y + .78 * math.sin(a), h - .85), (x + .92 * math.cos(a), y + .92 * math.sin(a), h - .5), (x + 1.06 * math.cos(a), y + 1.06 * math.sin(a), h - .42)], [.08, .09, .03], 'pn', 7)
    S['block'].append((x, y, .95))
def torchere(x, y, z, dx, dy, E=80):
    """bras de fer et ses trois cierges, contre un pilier"""
    tube([(x, y, z), (x + dx * .3, y + dy * .3, z - .12), (x + dx * .5, y + dy * .5, z + .02)], .025, 'fer_' if 'fer_' in MATS else 'iron', 7); X, Y = x + dx * .5, y + dy * .5; lathe(X, Y, z, [(.05, 0), (.2, .03), (.21, .07), (.05, .08)], 'dore', 18)
    for k in range(3): a = k * 2.1 + .4; cyl(X + .12 * math.cos(a), Y + .12 * math.sin(a), z + .08, .026, .22 + .05 * k, 'cire', 8); lathe(X + .12 * math.cos(a), Y + .12 * math.sin(a), z + .31 + .05 * k, [(0, 0), (.024, .03), (.016, .07), (0, .12)], 'flammeG', 8)
    lamp_light(X + dx * .2, Y + dy * .2, z + .5, None, E, (1, .64, .3), .12)
def dais(x, y, z, r=.36):
    """petit dais gothique ciselé, au-dessus d'une statue"""
    lathe(x, y, z, [(r * .9, 0), (r, .05), (r, .16), (r * .8, .2), (r * .5, .34), (r * .22, .8), (r * .3, .84), (r * .12, .92), (0, 1.12)], 'pnS', 8, False)
    for a in np.arange(8) * pi / 4 + pi / 8: X, Y = x + r * .98 * math.cos(a), y + r * .98 * math.sin(a); lathe(X, Y, z - .1, [(0, 0), (.035, .06), (.035, .26), (.05, .28), (0, .5)], 'pn', 6)
YS = (-6.5, -1.5, 3.5, 8.5, 13.5)
for s in (-1, 1):
    for y in YS: pilier(s * 4.7, y); torchere(s * (4.7 - .74), y, 3.1, -s, 0, 95); 
    for a, b in zip(YS[:-1], YS[1:]):
        with G.at(s * 4.7, (a + b) / 2, 0, rz=pi / 2): [ring(3.5 + e * 2, 8.6 + e, .2, -.42 + e, .42 - e, ('pn', 'pnS')[k % 2], 0, 0, True, 10) for k, e in enumerate((0, .2, .4))]
    with G.at(s * 9.4, 3.5, 0, rz=-s * pi / 2):
        FN = (-7.5, -2.5, 2.5, 7.5, -12.5); dn = lambda px, pz: any(abs(px - c) < 1.36 and 1.9 < pz < 7.2 or (pz >= 7.2 and abs(px - c) < 1.36 - (pz - 7.2) * .75) for c in FN)
        masonry(-15, 11, .5, 12, 0, 'pn', .9, .45, .16, skip=dn, core=False, jit=.01); bx(-15, 11, .02, .5, 0, 12, 'pnS', 0); bx(-15, 11, -.3, .1, 0, .5, 'pnS', .05); bx(-15, 11, -.34, .1, 1.5, 1.72, 'pnS', .05)
        for k, c in enumerate(FN): ring(2.0, 6.6, .4, -.26, .05, 'pnS', c, 2.0, True, 10); ring(2.0, 6.6, .12, -.34, -.2, 'pn', c, 2.0, True, 10); vitrail(c, 2.04, 1.94, 6.5, -.02, k * 7 + int(s * 3 + 5)); lamp_light(c, -1.3, 4.6, None, 70, (.32, .44, 1), .9)
        for c in (-10, -5, 0, 5, 10): bx(c - .42, c + .42, -.55, 0, 0, 12, 'pn', .05); lathe(c, -.6, 0, [(.24, 0), (.24, .3), (.15, .45), (.14, 8.6), (.26, 9.0)], 'pn', 14, False); lathe(c, -.95, 1.9, [(.1, -.3), (.26, 0), (.26, .08), (0, .09)], 'pnS', 14); sculpture('eveque apotre vierge saintlouis ange'.split()[int(c / 5 + 2 + (s > 0) * 3) % 5], c, -.93, 1.96, 'marbreS', .98); dais(c, -.95, 4.15)
    for y in np.arange(-3.95, 9.2, 1.45):
        with G.at(s * 2.6, y, 0): bx(-1.5, 1.5, -.22, .24, .42, .48, 'banc', .02); bx(-1.5, 1.5, .22, .29, .16, .98, 'banc', .02); bx(-1.54, 1.54, .16, .34, .98, 1.04, 'banc', .02); bx(-1.5, 1.5, -.5, -.3, .14, .19, 'banc', .015); [plate([(-.52, 0), (.34, 0), (.34, 1.1), (.16, 1.16), (-.02, .74), (-.3, .62), (-.52, .3)], q - .04, q + .04, 'banc') if False else bx(q - .045, q + .045, -.34, .32, 0, .72, 'banc', .03) for q in (-1.52, 1.52)]; [bx(q - .3, q + .3, .285, .3, .3, .86, 'banc', .015) for q in (-1.05, -.35, .35, 1.05)]; ball(-s * 1.52, .27, 1.14, .07, 'dore')
# ---- le chœur : marches, clôture de fer forgé, autel d'or, chandeliers, tentures ; la rosace au-dessus des lancettes
for q in range(4): bx(-4.6 + q * .3, 4.6 - q * .3, 12.2 + q * .45, 21, q * .15, (q + 1) * .15, 'dalB', .03)
bx(-.85, .85, 12.0, 15, .6, .62, 'velours', .004)
with G.at(0, 15.8, .6):
    bx(-1.9, 1.9, -.6, .6, 0, 1.02, 'pn', .05); [ring(.62, .8, .06, -.68, -.6, 'dore', q, .12, True, 7) for q in (-1.35, -.45, .45, 1.35)]; [lathe(q, -.62, .14, [(.12, 0), (.1, .3), (.12, .42), (.04, .5), (.07, .56), (0, .66)], 'dore', 10) for q in (-1.35, -.45, .45, 1.35)]; bx(-2.05, 2.05, -.75, .7, 1.02, 1.12, 'clothW', .03); bx(-.6, .6, -.77, .7, .6, 1.13, 'soieB_' if 'soieB_' in MATS else 'velours', .01); [bx(q - .02, q + .02, -.785, -.76, .6, 1.12, 'dore', .003) for q in (-.55, .55)]
    bx(-1.7, 1.7, .3, .6, 1.12, 1.5, 'pn', .04); plate(arch(1.1, 2.3, x=0, z=1.5, pointed=True), .35, .5, 'dore'); [plate(arch(.7, 1.6, x=q, z=1.5, pointed=True), .35, .5, 'dore') for q in (-1.15, 1.15)]; box(0, .1, 2.35, .1, .08, 1.5, 'dore', .02); box(0, .1, 2.65, .8, .08, .1, 'dore', .02); lathe(0, .1, 1.5, [(.2, 0), (.1, .06), (.06, .12)], 'dore', 14)
    for q in (-1.5, -1.05, -.7, .7, 1.05, 1.5): lathe(q, -.1, 1.12, [(.1, 0), (.04, .06), (.03, .2), (.05, .26), (.03, .32), (.07, .44)], 'dore', 12); cyl(q, -.1, 1.56, .026, .42, 'cire', 8); lathe(q, -.1, 1.98, [(0, 0), (.028, .035), (.02, .08), (0, .14)], 'flammeG', 8)
    lamp_light(0, -1.0, 2.6, None, 330, (1, .68, .34), .5)
S['block'] += [(x, 15.8, .8) for x in (-1.4, 0, 1.4)]
with G.at(0, 20.4, 0):
    LX = (-3.6, -1.8, 0, 1.8, 3.6); dn = lambda px, pz: math.hypot(px, pz - 8.7) < 3.7 or any(abs(px - c) < .72 and 1.2 < pz < 4.7 for c in LX)
    masonry(-10, 10, .3, 14, 0, 'pn', .95, .48, .16, skip=dn, core=False, jit=.01); bx(-10, 10, .05, .6, 0, 14, 'pnS', 0); rosace(0, 8.7, 3.2, -.05)
    for k, c in enumerate(LX): ring(1.1, 3.4, .22, -.24, .05, 'pnS', c, 1.35, True, 9); vitrail(c, 1.38, 1.06, 3.34, -.02, 40 + k); lathe(c - .9, -.25, 1.2, [(.12, 0), (.09, .1), (.085, 3.0), (.14, 3.2)], 'pn', 12, False)
    bx(-10, 10, -.4, .1, 4.95, 5.2, 'pnS', .05); [plate(arch(.42, .3, n=6, x=x, z=5.2), -.2, -.05, 'pnS') for x in np.arange(-9.8, 9.9, .5) if abs(x) > 1.6]
    for s in (-1, 1): lathe(s * 5.4, -.5, 0, [(.5, 0), (.5, .4), (.34, .6), (.32, 11), (.5, 11.6)], 'pn', 16, False); D.rideau(s * 7.4, 1.0, 1.8, 5.2) if hasattr(D, 'rideau') else None
    lamp_light(0, -2.4, 8.2, None, 620, (.32, .46, 1), 1.6)
for x, y, c, E in ((-2.6, 10.6, (.3, .42, 1), 130), (2.6, 9.0, (.7, .3, 1), 110), (0, 7.0, (.3, .5, 1), 130)): lamp_light(x, y, 3.2, None, E, c, 1.0)   # le reflet des vitraux sur les dalles
for s in (-1, 1):
    railing([(s * 1.3, 12.0, 0), (s * 4.0, 12.0, 0)], 1.0, 'dore', .16, .016); lathe(s * 1.25, 12.0, 0, [(.1, 0), (.06, .1), (.05, .95), (.1, 1.02), (0, 1.16)], 'dore', 12); lathe(s * 3.3, 14.2, .6, [(.28, 0), (.14, .1), (.06, .24), (.06, 1.6), (.24, 1.74), (.26, 1.8)], 'dore', 16); cyl(s * 3.3, 14.2, 2.38, .06, .7, 'cire', 12); lathe(s * 3.3, 14.2, 3.08, [(0, 0), (.04, .05), (.028, .12), (0, .2)], 'flammeG', 8); lamp_light(s * 3.3, 14.0, 3.4, None, 120, (1, .66, .32), .15)
# ---- les couronnes de lumière, suspendues au-dessus de l'allée
for y, z in ((-3.8, 6.3), (3.2, 6.5), (9.6, 6.7)):
    lathe(0, y, z, [(1.1, 0), (1.16, .02), (1.16, .16), (1.1, .18)], 'dore', 48, cap=False); [line((1.12 * math.cos(a), y + 1.12 * math.sin(a), z + .16), (0, y, z + 2.2), .012, 'iron', 4) for a in np.arange(6) * pi / 3]; line((0, y, z + 2.2), (0, y, 13), .02, 'iron', 5)
    for k in range(16): a = k * pi / 8; X, Y = 1.13 * math.cos(a), y + 1.13 * math.sin(a); lathe(X, Y, z + .16, [(.03, 0), (.06, .03)], 'dore', 8); cyl(X, Y, z + .19, .022, .24, 'cire', 7); lathe(X, Y, z + .43, [(0, 0), (.026, .035), (.018, .08), (0, .14)], 'flammeG', 7); (k % 2 == 0) and plate([(0, 0), (0, 0), (0, 0)], 0, 0, 'dore') if False else None
    lamp_light(0, y, z - .3, None, 260, (1, .68, .36), .7)
# ---- les buissons de cierges, l'escalier des tours, le bénitier, un confessionnal
def cierges(x, y, n, E=640, z=0):
    lathe(x, y, z, [(.5, 0), (.5, .06), (.12, .14), (.06, .3), (.07, .5), (.05, .8), (.52, .95), (.58, 1.0), (.58, 1.05)], 'dore', 20); lathe(x, y, z + 1.35, [(.05, -.3), (.3, 0), (.34, .05)], 'dore', 18)
    with G.grp(n):
        for k in range(22): a = k * 2.4; r = .14 + .4 * ((k * 7) % 10) / 10 if k < 16 else .22; zz = z + (1.05 if k < 16 else 1.4); h = .16 + .03 * (k % 5); X, Y = x + r * math.cos(a), y + r * math.sin(a); cyl(X, Y, zz, .024, h, 'cire', 7); lathe(X, Y, zz + h, [(0, 0), (.026, .035), (.018, .08), (0, .14)], 'flammeG', 7)
    lamp_light(x, y, z + 1.6, n, E, (1, .64, .3), .25)
cierges(-6.9, -3.2, 'L0'); cierges(6.9, -3.2, 'L1'); cierges(0, 11.2, 'L2', 520)
with G.at(-9.0, -7.6, 0, rz=pi / 2): [ring(1.3 + e * 2, 2.7 + e, .16, -.36 + e, .1, ('pnS', 'pn')[k], 0, 0, True, 8) for k, e in enumerate((0, .17))]; plate(arch(1.3, 2.7, pointed=True), -.02, .02, 'nuitV'); [bx(-.6, .6, .05 + q * .28, .33 + q * .28, q * .2, q * .2 + .2, 'dalB', .02) for q in range(4)]; torchere(1.3, -.1, 2.1, 0, -1, 110)
S['pts']['tours'] = [-8.0, -7.6, 0]
with G.at(8.7, 6.2, 0, rz=-pi / 2):
    bx(-1.5, 1.5, -.5, .4, 0, 2.7, 'banc', .04); bx(-1.65, 1.65, -.62, .4, 2.7, 2.9, 'banc', .04); plate([(-1.5, 2.9), (1.5, 2.9), (0, 3.7)], -.55, .3, 'banc'); [bx(q - .4, q + .4, -.56, -.5, .3, 2.3, 'velours' if q == 0 else 'banc', .02) for q in (-.95, 0, .95)]; box(0, -.6, 3.25, .08, .06, .5, 'dore', .01); box(0, -.6, 3.32, .3, .06, .08, 'dore', .01)
S['block'] += [(8.4, 5.2, .7), (8.4, 6.2, .7), (8.4, 7.2, .7)]
lathe(3.4, -9.2, 0, [(.42, 0), (.38, .12), (.16, .24), (.13, .8), (.42, .95), (.5, 1.08), (.4, 1.08), (.32, .98)], 'pn', 24); lathe(3.4, -9.2, .98, [(.33, 0), (0, .002)], 'glass', 20); S['block'].append((3.4, -9.2, .5))
for s_, nm in ((-1, 'vierge'), (1, 'eveque')):   # sur les deux premiers piliers, tournées vers nous
    lathe(s_ * 4.7, -7.5, 2.2, [(.06, 0), (.16, .12), (.2, .3), (.42, .55), (.52, .62), (.52, .72)], 'pn', 10, False); bx(s_ * 4.7 - .3, s_ * 4.7 + .3, -7.4, -6.9, 2.45, 2.9, 'pn', .05); sculpture(nm, s_ * 4.7, -7.52, 2.92, 'marbreS', 1.28); dais(s_ * 4.7, -7.45, 5.65, .5); lamp_light(s_ * 4.1, -9.2, 4.4, None, 95, (1, .74, .44), .4)
# ---- les grandes statues : la Vierge à l'Enfant et Saint Louis de part et d'autre du chœur, deux anges au flambeau devant les piliers
def socle(x, y, h=.95, r=.5): lathe(x, y, 0, [(r, 0), (r, .12), (r * .86, .18), (r * .76, .26), (r * .76, h - .2), (r * .9, h - .12), (r * .94, h)], 'pn', 8, False)
for nm, x, y, q, h in (('apotre', -2.7, 12.9, .12, 1.0), ('saintlouis', 2.7, 12.9, -.12, 1.0), ('ange', -7.4, 9.6, .3, .9), ('eveque', 7.4, 9.6, -.3, .9)): socle(x, y, h); sculpture(nm, x, y, h, 'marbreS', 1.25, q); lamp_light(x + (.5 if x < 0 else -.5), y - 1.3, h + .5, None, 70, (1, .72, .42), .3); S['block'].append((x, y, .6))
S['walk'] += [[(-8, -10, 0), (8, -10, 0), (8, 11.6, 0), (-8, 11.6, 0)]]; S['pts'].update(start=[0, -8.6, 0])
go('nef', dict(pos=(0, -22.5, 11.0), look=(0, 3.6, 4.1), fov=40), ['L0', 'L1', 'L2'], fog=('#1c2250', 26, 70, .4))
