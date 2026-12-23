from riche import *; from mon import *; import deco as D
# la boutique d'antiquités de la Comtesse des Nuages, d'après la cinématique du chapitre 6 : murs verts et lambris, grand escalier, porte du fond sur la nuit,
# horloge comtoise, lampe-globe à pied rouge, bibliothèque de vases et de bougies, lit de fer défait ; et ses trésors : ballons, cartes des nuages, gramophone, comptoir
reset(77); std(); lampmat(); D.mats(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
enduit('murV', '#7d8a54', '#626f40', '#3c4226'); enduit('plaf', '#8a6a48', '#6c5034', '#3a2a18')
bois('acajou', '#8e4a26', '#6a3018', '#3c1a0c', sc=.8, var=.14, ru=.42); bois('acajouF', '#6e3519', '#4c2210', '#28100a', sc=.8, var=.12, ru=.42)
M('parqB', '#9c5830', '#6c3519', scale=1.5, bump=.45, var=.2, hue=.01, grain=(6, .6), rough=.34, dirt=('#3a1c10', 1.0, .25))
M('tapisR', '#96001c', '#5c0014', scale=2.6, bump=.4, var=.05, rough=.95, dirt=('#4a040c', 1.4, .35)); M('velours', '#6a2a3e', '#3e1424', scale=4, bump=.3, var=.1, rough=.6) if 'velours' not in MATS else 0
M('ciel', '#a8c8e8', '#e8d8c0', scale=2, bump=.05, var=.3); M('soie', '#d8483a', '#c03428', scale=1.2, bump=.05, var=.05, rough=.45); M('soieC', '#f2e4c4', '#e0cc9c', scale=1.2, bump=.05, var=.05, rough=.45); M('soieB', '#3a5a9a', '#2a4478', scale=1.2, bump=.05, var=.05, rough=.45); M('osier', '#b08a50', '#7a5a2a', scale=6, bump=.8, var=.2)
M('drap', '#efe8d8', '#cfc4ac', scale=3, bump=.2, var=.05, rough=.85); M('couvV', '#8a9c90', '#66786e', scale=2.4, bump=.5, var=.05, rough=.95, dirt=('#4e5e56', 2.2, .4)); M('rougeL', '#b8241c', '#8a1812', rough=.3, bump=.05, var=.05)
for n, c in (('vR', '#b8302a'), ('vV', '#4c8a62'), ('vC', '#d8c49a'), ('vB', '#7aa8a0'), ('vN', '#3a4a5a')): M(n, c, rough=.22, bump=.04, var=.14, scale=3, spec=.8)
Glow('globe', '#ffd9a0', 2.4, .1, '#fff0d0'); Glow('nuitB', '#152a58', .75, .2, '#2a4a86')
arealight(-1, -12, 9, 7, 640, (1, .72, .46), (0, 1, .6)); arealight(4, -3, 5.1, 5, 130, (1, .72, .46), (4, 1, 0)); arealight(-4, -3, 5.1, 5, 130, (1, .72, .46), (-4, 1, 0))
H = 5.4
y = -6.8; k = 0
while y < 5.2:
    x = -8.8 - (k % 3) * .6
    while x < 8.8: w = R.uniform(1.3, 2.4); a, b = max(x, -8.8), min(x + w, 8.8); (b - a > .1) and bx(a + .007, b - .007, y, y + .25, -.08, R.gauss(0, .004), 'parqB', .014); x += w
    y += .26; k += 1
bx(-9, 9, -7, 5.2, -.3, -.08, 'joint')
def mur(w, trous=()):
    """mur vert, lambris d'acajou à panneaux, corniche ; trous = portes (x0, x1, z1)"""
    xs = [-w / 2] + [v for t in trous for v in t[:2]] + [w / 2]
    for a, b in zip(xs[::2], xs[1::2]):
        bx(a, b, 0, .2, 0, H, 'murV', .02); bx(a, b, -.06, .02, 0, 1.3, 'acajou', .01); bx(a, b, -.13, .02, 1.3, 1.4, 'acajouF', .02); bx(a, b, -.11, .02, 0, .22, 'acajouF', .02)
        n = max(1, int((b - a) / .82)); p = (b - a) / n
        for q in range(n): x = a + p * (q + .5); bx(x - p * .36, x + p * .36, -.085, -.05, .36, 1.18, 'acajouF', .02); bx(x - p * .3, x + p * .3, -.1, -.07, .43, 1.11, 'acajou', .025)
    for t in trous: bx(t[0], t[1], 0, .2, t[2], H, 'murV', .02)
    bx(-w / 2, w / 2, -.24, .05, H - .32, H, 'acajouF', .04); bx(-w / 2, w / 2, -.14, .05, H - .46, H - .34, 'acajou', .03)
def vase(x, y, z, s, m, k=0):
    P = [[(.055, 0), (.1, .05), (.125, .14), (.09, .25), (.045, .32), (.05, .39), (.07, .42)], [(.07, 0), (.12, .08), (.12, .17), (.06, .26), (.05, .29), (.075, .31)], [(.05, 0), (.07, .06), (.105, .2), (.11, .28), (.06, .34), (.065, .37)]][k % 3]
    lathe(x, y, z, [(r * s, h * s) for r, h in P], m, 20)
def rayonnage(x0, x1, h, n, seed):
    """la bibliothèque aux vases : rayons profonds, vases, coffrets, bougies allumées"""
    r = random.Random(seed); bx(x0, x1, -.06, 0, 0, h, 'acajouF', .02); [bx(x - .06, x + .06, -.62, 0, 0, h, 'acajou', .02) for x in (x0, (x0 + x1) / 2, x1)]; bx(x0 - .12, x1 + .12, -.7, 0, h, h + .12, 'acajou', .03); bx(x0 - .1, x1 + .1, -.66, 0, 0, .16, 'acajou', .03)
    for q in range(n):
        z = .2 + q * (h - .2) / n; bx(x0, x1, -.6, -.05, z - .05, z, 'acajou', .012)
        for c0, c1 in ((x0 + .08, (x0 + x1) / 2 - .08), ((x0 + x1) / 2 + .08, x1 - .08)):
            x = c0 + .12
            while x < c1 - .1:
                t = r.random()
                if t < .56: vase(x, -.36 + r.uniform(-.06, .06), z, r.uniform(.95, 1.25), r.choice(['vR', 'vV', 'vC', 'vB', 'vR', 'vN', 'vC']), r.randrange(3)); x += r.uniform(.26, .32)
                elif t < .72: w = r.uniform(.2, .3); hh = r.uniform(.14, .24); bx(x - .06, x - .06 + w, -.52, -.24, z, z + hh, r.choice(['woodR', 'woodG', 'acajou']), .015); bx(x - .06, x - .06 + w, -.525, -.235, z + hh * .62, z + hh * .68, 'brass', .003); x += w + .08
                elif t < .87: D.bougie(x, -.44, z, r.uniform(.1, .17), 9); lathe(x, -.44, z, [(.06, 0), (.065, .012), (.03, .02)], 'brass', 12); x += .2
                else: ball(x, -.36, z + .12, .11, r.choice(['brass', 'ciel', 'copper'])); lathe(x, -.36, z, [(.07, 0), (.04, .02)], 'woodR', 12); x += .28
def marches(x, w, n, y0, dy, dz, zt):
    """escalier droit vers le fond : marches, contremarches, limons, rampe à balustres tournés"""
    for i in range(n): bx(x - w / 2, x + w / 2, y0 + i * dy, y0 + (i + 1) * dy + .02, 0, i * dz + dz - .05, 'acajouF', .012); bx(x - w / 2 - .04, x + w / 2 + .04, y0 + i * dy - .05, y0 + (i + 1) * dy, (i + 1) * dz - .05, (i + 1) * dz, 'acajou', .018)
    for s in (-1, 1):
        X = x + s * (w / 2 + .03); a, b = (X, y0 + .05, dz), (X, y0 + n * dy, n * dz + dz)
        tube([(X, y0 - .02, 1.12), (X, y0 + n * dy, n * dz + 1.12 - .1)], .055, 'acajou', 10)
        for i in range(n):
            for q in (.25, .75): zz = (i + 1) * dz; lathe(X, y0 + (i + q) * dy, zz, [(.03, 0), (.045, .1), (.022, .2), (.04, .45), (.02, .62), (.034, .78 + q * dz)], 'acajou', 10)
        bx(X - .1, X + .1, y0 - .16, y0 + .04, 0, 1.24, 'acajou', .03); lathe(X, y0 - .06, 1.24, [(.05, 0), (.1, .05), (.1, .14), (.04, .2), (0, .21)], 'acajou', 16)
# ---- le mur du fond : cartes des nuages, horloge, escalier, porte sur la nuit
ES, PX = 4.35, 7.0
with G.at(0, 5.2, 0):
    mur(17.4, ((ES - 1.05, ES + 1.05, 5.0), (PX - .62, PX + .62, 2.75)))
    for x, w_, h_ in ((-6.2, 1.3, 1.0), (-4.4, 1.0, 1.3), (-2.4, 1.8, 1.2)):
        z = 2.25; bx(x - w_ / 2 - .09, x + w_ / 2 + .09, -.1, .02, z - .09, z + h_ + .09, 'dore', .025); bx(x - w_ / 2, x + w_ / 2, -.125, -.08, z, z + h_, 'ciel', .008)
        for q in range(4): cx, cz, l = x + R.uniform(-w_ / 3.2, w_ / 3.2), z + R.uniform(.22, h_ - .2), R.uniform(.1, .17); [ball(cx + d * l, -.125, cz + (.05 if d == 0 else 0), l * (.8 if d else 1), 'clothW', (1, .1, .7)) for d in (-1, 0, 1)]
    # la comtoise d'acajou
    with G.at(1.55, -.4, 0):
        bx(-.42, .42, -.26, .3, 0, .5, 'acajou', .03); bx(-.33, .33, -.2, .28, .5, 1.95, 'acajou', .03); bx(-.43, .43, -.27, .3, 1.95, 2.75, 'acajou', .03); bx(-.5, .5, -.32, .32, 2.75, 2.87, 'acajouF', .03); P = arch(.9, .34, x=0, z=2.87); plate(P, -.28, .28, 'acajou')
        bx(-.22, .22, -.215, -.19, .66, 1.8, 'black', .01); lathe(0, 0, 0, [(0, 0)], 'brass', 3) if False else None
        for q in range(2): line((0, -.24, 1.78), (.02, -.24, 1.02), .012, 'brass')
        G.st.append(np.array(G.st[-1]) @ np.array(Matrix.Translation((.02, -.23, .96)) @ Matrix.Rotation(pi / 2, 4, 'X'))) if False else None
        with G.at(.02, -.235, .95, rx=pi / 2): lathe(0, 0, 0, [(.11, 0), (.12, .015), (.0, .03)], 'brass', 24)
        with G.at(0, -.275, 2.35, rx=pi / 2): lathe(0, 0, 0, [(.31, 0), (.33, .02), (.3, .035)], 'brass', 32); lathe(0, 0, .02, [(.285, 0), (.285, .012)], 'clothW', 32); [box(.23 * math.cos(q * pi / 6), .23 * math.sin(q * pi / 6), .035, .05, .014, .006, 'black', .001, rz=q * pi / 6) for q in range(12)]; line((0, 0, .04), (.1, .1, .04), .011, 'black', 4); line((0, 0, .044), (-.05, .19, .044), .008, 'black', 4)
        for s in (-1, 1): line((s * .1, -.22, 1.74), (s * .1, -.22, 1.35 + s * .1), .005, 'brass', 3); lathe(s * .1, -.22, 1.12 + s * .1, [(.035, 0), (.035, .2), (.01, .23)], 'brass', 12)
    S['block'].append((1.55, 4.8, .55))
    # la porte du fond : entrouverte sur la nuit et le jardin
    bx(PX - 1.2, PX + 1.2, 1.6, 1.7, -.2, 3.2, 'nuitB', 0); bx(PX - 1.2, PX + 1.2, .2, 1.7, -.2, -.02, 'stoneD', .02)
    for a, b, c, d in ((PX - .75, PX - .6, 0, 2.88), (PX + .6, PX + .75, 0, 2.88), (PX - .75, PX + .75, 2.74, 2.9)): bx(a, b, -.12, .14, c, d, 'acajou', .02)
    with G.at(PX - .58, -.02, 0, rz=-.5):
        bx(0, 1.12, -.03, .03, .02, .9, 'acajou', .015); bx(.12, 1.0, -.05, .05, .2, .75, 'acajouF', .03); bx(0, .14, -.03, .03, .9, 2.7, 'acajou', .015); bx(.98, 1.12, -.03, .03, .9, 2.7, 'acajou', .015); bx(0, 1.12, -.03, .03, 2.5, 2.7, 'acajou', .015); bx(0, 1.12, -.03, .03, 1.65, 1.71, 'acajou', .01); bx(.14, .98, -.008, .008, .9, 2.5, 'nuitB', 0); ball(1.04, -.08, 1.12, .045, 'brass')
    bush(PX - .3, 1.3, .3, .5, 'leaf', 500); lamp_light(PX, .9, 1.9, None, 40, (.4, .58, 1), .4)
    for x in (-7.5, -.55, 2.7): D.applique(x, 2.9, -.12, 60)
with G.at(0, 0, 0): marches(ES, 1.9, 11, 2.35, .29, .27, 0)
bx(ES - 1.05, ES + 1.05, 5.55, 7.2, 2.7, 2.97, 'acajouF', .02); bx(ES - 1.3, ES + 1.3, 6.6, 6.8, 2.9, H, 'plaf', .02); lamp_light(ES, 5.9, 4.2, None, 30, (1, .66, .34), .2)
S['block'] += [(ES + a, yy, .55) for a in (-.6, .1, .7) for yy in (2.7, 3.4, 4.2, 4.8)]
# ---- les murs de côté
for s in (-1, 1):
    with G.at(s * 8.4, .0, 0, rz=-s * pi / 2):
        mur(12.8)
        if s < 0:
            door(-.6, 1.25, 2.5, 'woodG', 'acajouF', True); p = G.xf(np.array([[-.6, -.7, 0]]))[0]; S['exits']['vosges'] = [p[0], p[1], 1.0]
            with G.at(2.9, 0, 0): rayonnage(-1.6, 1.6, 3.2, 5, 4)
            D.applique(.75, 2.6, -.14, 50); potplant(-1.9, -.5, 0, .3, 'leaf', None, 1.0); D.cadre(-3.2, 2.7, 1.1, .8, 'toileB', -.08)
            p = G.xf(np.array([[1.8, -.5, 0], [2.9, -.5, 0], [4.0, -.5, 0]])); S['block'] += [(q[0], q[1], .7) for q in p]
        else:
            with G.at(-1.0, 0, 0): rayonnage(-2.5, 2.5, 3.9, 6, 11)
            p = G.xf(np.array([[q, -.5, 0] for q in (-3.1, -2.2, -1.2, -.2, .8)])); S['block'] += [(q[0], q[1], .72) for q in p]
            D.applique(2.4, 2.8, -.14, 50); D.cadre(3.5, 2.7, .9, 1.1, 'toileA', -.08)
# ---- le plafond, ses poutres
bx(-10, 10, -8.5, 6, H, H + .2, 'plaf', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x - .16, x + .16, -8.5, 5.2, H - .3, H, 'acajouF', .03)
# ---- le grand tapis rouge
with G.at(-1.4, -2.0, 0): bx(-3.7, 3.7, -2.15, 2.15, 0, .02, 'tapisR', .006); [bx(-3.62, 3.62, s * 2.06 - .045, s * 2.06 + .045, .018, .025, 'acajouF', .003) for s in (-1, 1)]; [bx(s * 3.6 - .045, s * 3.6 + .045, -2.06, 2.06, .018, .025, 'acajouF', .003) for s in (-1, 1)]; [bx(-3.4, 3.4, s * 1.85 - .015, s * 1.85 + .015, .018, .024, 'dore', .002) for s in (-1, 1)]; [bx(s * 3.38 - .015, s * 3.38 + .015, -1.85, 1.85, .018, .024, 'dore', .002) for s in (-1, 1)]
# ---- le comptoir : caisse enregistreuse, gramophone, balance, sonnette
CX = -4.6
bx(CX - 2.0, CX + 2.0, 2.0, 2.9, 0, 1.0, 'acajou', .03); bx(CX - 2.1, CX + 2.1, 1.88, 3.0, 1.0, 1.09, 'acajouF', .03); bx(CX - 2.03, CX + 2.03, 1.95, 2.95, 0, .14, 'acajouF', .02)
for q in range(4): x = CX - 1.5 + q * 1.0; bx(x - .4, x + .4, 1.955, 2.0, .22, .88, 'acajouF', .025); bx(x - .32, x + .32, 1.935, 1.97, .3, .8, 'acajou', .03); ball(x, 1.93, .55, .03, 'brass')
with G.at(CX - 1.2, 2.45, 1.09):
    bx(-.36, .36, -.26, .26, 0, .16, 'acajouF', .02); bx(-.34, .34, -.22, .26, .16, .4, 'dore', .04); bx(-.34, .34, -.02, .26, .4, .66, 'dore', .05); bx(-.26, .26, -.04, -.01, .46, .6, 'clothW', .005); [text(c, -.17 + q * .11, -.045, .53, .11, 'black', ext=.002) for q, c in enumerate('1889')]
    for r_ in range(2): [lathe(-.24 + q * .12, -.16 + r_ * .1, .4, [(.03, 0), (.034, .02), (0, .03)], 'clothW', 10) for q in range(5)]
    tube([(.36, 0, .34), (.48, 0, .34), (.48, -.12, .42)], .018, 'brass', 6); ball(.48, -.14, .43, .035, 'black')
with G.at(CX + 1.35, 2.45, 1.09):
    bx(-.3, .3, -.28, .28, 0, .22, 'acajou', .03); lathe(0, -.02, .22, [(.24, 0), (.24, .02)], 'black', 28); lathe(0, -.02, .24, [(.07, 0), (.07, .004)], 'rougeL', 16); tube([(0, .22, .22), (0, .24, .5), (.02, .2, .62)], .025, 'brass', 8)
    # le grand pavillon, tourné vers la salle
    ax = np.array([.18, -.62, .77]); ax /= np.linalg.norm(ax); q0 = Vector((0, 0, 1)).rotation_difference(Vector(ax)).to_euler()
    with G.at(.02, .2, .62, rx=q0.x, rz=0):
        lathe(0, 0, 0, [(.03, 0), (.05, .16), (.1, .34), (.2, .5), (.34, .6), (.45, .64), (.47, .63)], 'dore', 32, cap=False)
with G.at(CX + .15, 2.35, 1.09): lathe(0, 0, 0, [(.07, 0), (.075, .015), (.05, .05), (.01, .075), (.01, .1)], 'brass', 16); box(.36, .05, .012, .34, .24, .02, 'paper', .003, rz=.2); box(-.35, .1, .05, .3, .22, .1, 'book', .012, rz=-.2)
for x in (CX - .55, CX + .8): D.bougie(x, 2.55, 1.09, .17, 12); lathe(x, 2.55, 1.09, [(.08, 0), (.085, .015), (.03, .025)], 'brass', 14)
S['block'] += [(x, 2.45, .55) for x in np.arange(CX - 1.8, CX + 1.9, .5)]
# ---- la lampe-globe à pied rouge
with G.at(1.9, 2.5, 0):
    lathe(0, 0, 0, [(.34, 0), (.35, .03), (.2, .07), (.09, .18), (.065, .6), (.085, .95), (.14, 1.05), (.15, 1.08)], 'rougeL', 28)
    with G.grp('L2'): ball(0, 0, 1.42, .37, 'globe')
    tube([(0 + .385 * math.sin(t) * .25, -.385 * math.sin(t) * .97, 1.42 - .385 * math.cos(t)) for t in np.linspace(0, pi, 14)], .016, 'rougeL', 6); lathe(0, 0, 1.78, [(.06, 0), (.03, .05), (0, .07)], 'rougeL', 12)
    lamp_light(0, -.55, 1.42, 'L2', 150, (1, .74, .44), .35)
S['block'].append((1.9, 2.5, .45))
# ---- la vitrine aux trésors
D.vitrine(-.75, 3.95, 1.5, .6, 1.5, 0, 31); S['block'] += [(-1.2, 3.95, .7), (-.3, 3.95, .7)]
# ---- les ballons
def ballon(x, y, z, s, cols, n=14):
    """montgolfière en maquette : fuseaux de soie, filet, nacelle d'osier"""
    prof = [(.1, -.95), (.24, -.78), (.55, -.35), (.7, .08), (.68, .4), (.5, .72), (.24, .9), (.02, .96)]; T = np.linspace(0, len(prof) - 1, 24); pr = np.interp(T, range(len(prof)), [p[0] for p in prof]); pz = np.interp(T, range(len(prof)), [p[1] for p in prof])
    kk = np.array([1, 2, 1]) / 4; pr[1:-1] = np.convolve(pr, kk, 'valid'); pz[1:-1] = np.convolve(pz, kk, 'valid')
    for g in range(n):
        A = np.linspace(g, g + 1, 5) * 2 * pi / n; V = [(x + s * r * (1 + .035 * math.sin((a * n / 2 / pi - g) * pi)) * math.cos(a), y + s * r * (1 + .035 * math.sin((a * n / 2 / pi - g) * pi)) * math.sin(a), z + s * zz) for r, zz in zip(pr, pz) for a in A]
        F = [[j * 5 + i, j * 5 + i + 1, (j + 1) * 5 + i + 1, (j + 1) * 5 + i] for j in range(23) for i in range(4)]; G.add(V, [np.array(F)], cols[g % len(cols)], True)
    lathe(x, y, z + .05 * s, [(.725 * s, 0), (.73 * s, .05 * s), (.725 * s, .1 * s)], 'dore', 40, cap=False)
    for q in range(8): a = q * pi / 4; line((x + .235 * s * math.cos(a), y + .235 * s * math.sin(a), z - .8 * s), (x + .13 * s * math.cos(a), y + .13 * s * math.sin(a), z - 1.42 * s), .006 * s + .002, 'woodL', 4)
    lathe(x, y, z - 1.68 * s, [(.11 * s, 0), (.15 * s, .03 * s), (.16 * s, .22 * s), (.18 * s, .25 * s), (.17 * s, .28 * s), (.13 * s, .26 * s)], 'osier', 18); line((x, y, z + .95 * s), (x, y, H), .009, 'iron')
ballon(-.9, .3, 3.75, 1.0, ('soie', 'soieC')); ballon(-6.6, .6, 4.0, .5, ('soieB', 'soieC'), 12); ballon(2.6, -.6, 4.2, .52, ('soie', 'dore'), 12); ballon(6.6, .5, 4.45, .42, ('vV', 'soieC'), 10)
# ---- la cachette de Tesla : le lit de fer défait, la couverture tirée au sol, le panier du chat
with G.at(5.35, -3.0, 0, rz=-1.38):
    for sx in (-.68, .68):
        tube([(sx, -1.3, 0), (sx, -1.3, .88), (sx * .86, -1.3, 1.0)], .034, 'iron', 8); tube([(sx, 1.25, 0), (sx, 1.25, 1.22), (sx * .86, 1.25, 1.36)], .034, 'iron', 8)
    line((-.58, -1.3, 1.0), (.58, -1.3, 1.0), .034, 'iron', 8); line((-.58, 1.25, 1.36), (.58, 1.25, 1.36), .034, 'iron', 8)
    for zz, yy in ((.46, -1.3), (.56, 1.25)): line((-.68, yy, zz), (.68, yy, zz), .026, 'iron')
    for q in range(6): x = -.5 + q * .2; line((x, 1.25, .56), (x, 1.25, 1.36), .015, 'iron'); line((x, -1.3, .46), (x, -1.3, 1.0), .015, 'iron')
    bx(-.66, .66, -1.26, 1.2, .3, .38, 'iron', .01); bx(-.64, .64, -1.24, 1.18, .38, .62, 'drap', .09); blobs([(.03, .84, .74)], [(.95, .5, .28)], 'drap', rz=.16)
    # la couverture gris-vert, repoussée, qui glisse du lit jusqu'au tapis (côté salle)
    nx, ny = 46, 34; V = []; F = []
    for j in range(ny):
        for i in range(nx):
            u, v = i / (nx - 1), j / (ny - 1); X = .55 - u * 2.35; Yy = -1.12 + v * (1.25 + .25 * math.sin(u * 5)) - u * .1; z = .70 + .028 * math.sin(u * 17 + v * 6) + .022 * math.sin(v * 15 - u * 8)
            if X < -.62: d = -.62 - X; fall = min(d, .62); z -= fall * 1.0; X = -.62 - .14 * min(1, d / .3) - max(0, d - .55) * .9; X -= .05 * math.sin(v * 19) * min(1, d * 2); z = max(z, .035 + .045 * abs(math.sin(v * 11 + u * 13)) * (d > .4))
            V.append((-X, Yy, z))
    for j in range(ny - 1):
        for i in range(nx - 1): a = j * nx + i; F.append([a, a + 1, a + nx + 1, a + nx])
    G.add(V, [np.array(F)], 'couvV', True)
S['block'] += [(4.4, -3.2, .72), (5.2, -3.05, .75), (6.0, -2.9, .75), (6.5, -2.8, .6)]
with G.at(6.9, -4.6, 0): lathe(0, 0, 0, [(.3, 0), (.38, .05), (.4, .18), (.37, .24), (.33, .2), (.3, .08)], 'osier', 24); ball(0, 0, .13, .3, 'soie', (1, 1, .25))
S['block'].append((6.9, -4.6, .42))
with G.at(7.4, -2.3, 0): bx(-.32, .32, -.32, .32, 0, .62, 'acajou', .02); bx(-.36, .36, -.36, .36, .62, .68, 'acajouF', .015); bx(-.24, .24, -.335, -.31, .3, .54, 'acajouF', .01); ball(0, -.345, .42, .022, 'brass'); D.bougie(-.1, 0, .68, .14, 12); lathe(-.1, 0, .68, [(.07, 0), (.075, .015)], 'brass', 12); box(.14, .02, .71, .2, .28, .05, 'book', .01, rz=.2)
S['block'].append((7.4, -2.3, .5))
# ---- le guéridon à la lampe, le globe terrestre, des malles
lathe(-5.8, -3.2, 0, [(.3, 0), (.26, .05), (.06, .1), (.05, .68), (.12, .74)], 'acajouF', 20); lathe(-5.8, -3.2, .74, [(.56, 0), (.58, .02), (.56, .05)], 'acajou', 32); lampe_huile(-5.75, -3.1, .79, 'L2', 110, 1.15); lathe(-6.1, -3.35, .79, [(.04, 0), (.012, .015), (.012, .04), (.05, .08), (.055, .13)], 'clothW', 14); box(-5.55, -3.45, .8, .3, .22, .02, 'paper', .003, rz=.4)
chair(-4.9, -3.4, rz=-1.6); S['block'].append((-5.8, -3.2, .75))
with G.at(-7.2, -4.9, 0, rz=.35): bx(-.7, .7, -.4, .4, 0, .52, 'woodG', .04); bx(-.72, .72, -.42, .42, .52, .68, 'woodG', .07); [bx(x - .05, x + .05, -.435, .435, 0, .7, 'brass', .01) for x in (-.45, .45)]; bx(-.4, .4, -.28, .28, .68, 1.0, 'acajou', .03); bx(-.42, .42, -.3, .3, .86, .9, 'brass', .005)
S['block'] += [(-7.4, -5.0, .7), (-6.8, -4.8, .6)]
with G.at(-2.0, 3.95, 0): pass
with G.at(-7.6, 4.3, 0): lathe(0, 0, 0, [(.3, 0), (.1, .06), (.05, .16), (.05, .55), (.09, .62)], 'acajou', 18); ball(0, 0, 1.05, .37, 'ciel'); blobs([(-.1, -.3, 1.12), (.14, -.31, .98), (.02, -.33, 1.22)], [(.24, .12, .2), (.2, .12, .24), (.22, .1, .1)], 'vV'); tube([(.42 * math.sin(t), -.05, 1.05 - .42 * math.cos(t)) for t in np.linspace(.0, pi, 16)], .02, 'brass', 6)
S['block'].append((-7.6, 4.3, .5))
# ---- lustre et suspension
D.chandelier(-4.2, -1.2, 3.85, 8, .62, 30, 'L0', H); 
suspension(3.6, -3.6, 3.75, 'L1', 420, H, 1.05); D.suspendue(-7.4, -2.4, 3.7, H - .1)
S['walk'] += [[(-7.4, -6.2, 0), (7.4, -6.2, 0), (7.4, 4.2, 0), (-7.4, 4.2, 0)]]
S['pts'].update(start=[-6.6, -.6, 0], comtesse=[-4.5, 1.25, 0], cachette=[4.75, -3.9, 0], escalier=[4.35, 1.9, 0], ballon=[-.6, -.4, 0])
go('boutique', dict(pos=(0, -12.6, 4.4), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1', 'L2'], fog=('#c8843e', 11, 24, .1))
