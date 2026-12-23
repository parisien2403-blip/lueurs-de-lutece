from inter import *; from mon import *; import ens as E_; from hopital import globe_op
# l'intérieur de la rame, 1889 : teck ciré, laiton, banquettes capitonnées de cuir vert, lampes à huile à réflecteur, filets, miroirs, parquet à lattes
reset(173); std(); lampmat(); D.mats(); matieres_h(); S = G.sem
sky('#020204', '#030306', '#040408', strength=.01, clouds=('#000000', 0)); arealight(0, -7, 5, 8, 80, (1, .82, .62), (0, 0, 1))
bois('latte', '#a8763c', '#7a4e24', '#4a2c12', var=.2, us=.1, ru=.4); bois('verni', '#a05c2c', '#743e18', '#3e1e0a', var=.12, us=.05, ru=.22); bois('verniS', '#5e3016', '#3c1c0a', '#1e0e04', var=.12, us=.05, ru=.22); enduit('plaf', '#efe2c0', '#d8c69a', '#a89060')
[MATS.pop(k_, None) for k_ in ('email', 'emailB')]; M('nuit', '#070b16', '#020408', rough=.08, bump=0, var=0); M('cuirV', '#245a40', '#143a28', scale=5, bump=.2, var=.12, rough=.38); M('cuirR', '#7a2420', '#4e1412', scale=5, bump=.2, var=.12, rough=.38); Glow('globeG', '#ffd898', 5, .08, '#fff0cc'); M('miroir', '#d8e0e6', '#b8c4cc', metal=1, rough=.04, scale=2, bump=0, var=.05); M('emailB', '#f6f2e6', '#e0dac8', scale=2, bump=.03, var=.05, rough=.15); M('email', '#1e3f8a', '#14306a', scale=2, bump=.03, var=.05, rough=.15)
X = 6.6
for k, y in enumerate(np.arange(-1.5, 1.36, .145)): [bx(max(-X, a) + .004, min(X, a + 2.6) - .004, y - .066, y + .066, -.06, R.gauss(0, .002), 'latte', .01) for a in np.arange(-X - (k % 4) * .65, X, 2.6)]
bx(-X - .2, X + .2, -1.7, 1.5, -.5, -.07, 'iron', .03); bx(-X - .2, X + .2, -1.74, -1.6, -.5, .02, 'verniS', .02); bx(-X - .2, X + .2, -1.77, -1.73, -.12, -.06, 'brass', .01)
def capiton(x0, x1, y, z0, z1, m, n=None, prof=.1):
    n = n or max(2, int((x1 - x0) / .3)); w = (x1 - x0) / n; nz = max(1, int((z1 - z0) / .24)); h = (z1 - z0) / nz
    blobs([(x0 + (i + .5) * w, y, z0 + (j + .5) * h) for i in range(n) for j in range(nz)], [(w * 1.12, prof, h * 1.12)] * (n * nz), m); [ball(x0 + i * w, y - prof * .36, z0 + j * h, .014, 'brass') for i in range(1, n) for j in range(0, nz + 1)]
with G.at(0, 1.35, 0):
    bx(-X, X, .02, .14, 0, 2.55, 'verniS', .01)
    F = []
    for i, x in enumerate(np.arange(-5.5, 5.6, 1.375)):
        d = i in (2, 6)
        if d:
            bx(x - .64, x + .64, -.05, .06, 0, 2.1, 'verniS', .03)
            for s in (-1, 1): bx(x + s * .31 - .29, x + s * .31 + .29, -.08, -.03, .04, 2.05, 'verni', .02); bx(x + s * .31 - .2, x + s * .31 + .2, -.1, -.07, 1.08, 1.92, 'brass', .02); bx(x + s * .31 - .175, x + s * .31 + .175, -.105, -.09, 1.1, 1.9, 'nuit', .01); bx(x + s * .31 - .2, x + s * .31 + .2, -.1, -.07, .16, .88, 'verniS', .02); bx(x + s * .31 - .14, x + s * .31 + .14, -.11, -.09, .22, .82, 'verni', .02); tube([(x + s * .06, -.09, .95), (x + s * .06, -.16, 1.0), (x + s * .06, -.16, 1.24), (x + s * .06, -.09, 1.29)], .014, 'brass', 7)
            bx(x - .5, x + .5, -.09, -.05, 2.12, 2.34, 'emailB', .01); bx(x - .48, x + .48, -.1, -.06, 2.14, 2.32, 'email', .01); text('NE PAS OUVRIR EN MARCHE', x, -.11, 2.23, .062, 'emailB')
        else:
            bx(x - .64, x + .64, -.04, .06, .98, 2.08, 'verni', .03); bx(x - .55, x + .55, -.06, .02, 1.04, 2.0, 'brass', .02); bx(x - .52, x + .52, -.07, -.03, 1.07, 1.97, 'nuit', .01); F.append([float(x), 1.3, 1.52])
            for s in (-1, 1):   # petits rideaux de velours retenus
                U = np.linspace(0, .2, 9); V = [(x + s * (.52 - u * (1 if z > 1.75 else .55)), -.09 - .015 * math.sin(u * 95), z) for z in (1.12, 1.55, 1.97) for u in U]; G.add(V, [np.array([[r * 9 + q, r * 9 + q + 1, (r + 1) * 9 + q + 1, (r + 1) * 9 + q] for r in range(2) for q in range(8)] + [[(r + 1) * 9 + q, (r + 1) * 9 + q + 1, r * 9 + q + 1, r * 9 + q] for r in range(2) for q in range(8)])], 'velours', True)
            line((x - .56, -.1, 1.98), (x + .56, -.1, 1.98), .012, 'brass', 7)
            bx(x - .6, x + .6, -.06, -.02, 2.14, 2.46, 'verniS', .02); E_._quad('pt%02d' % (1 + (i * 5) % 12), [(x - .52, -.075, 2.17), (x + .52, -.075, 2.17), (x + .52, -.075, 2.43), (x - .52, -.075, 2.43)], .12)
    for x in np.arange(-6.19, 6.3, 1.375):
        if min(abs(x - a) for a in (-2.75, 2.75)) < .75: continue
        lathe(x, -.06, 1.0, [(.05, 0), (.035, .06), (.03, .5), (.035, 1.0), (.055, 1.06)], 'verni', 12)
    bx(-X, X, -.09, .02, 2.48, 2.58, 'verniS', .02); bx(-X, X, -.1, -.06, 2.5, 2.52, 'brass', .004)
    for x0, x1 in ((-6.3, -3.5), (-1.95, 1.95), (3.5, 6.3)):
        # filets à bagages : tringles, consoles de laiton, maille
        for a, b in ((-.36, 2.04), (-.08, 2.1)): line((x0, a, b), (x1, a, b), .014, 'brass', 7)
        nx = int((x1 - x0) / .07); [line((x0 + (x1 - x0) * q / nx, -.36, 2.04), (x0 + (x1 - x0) * min(nx, q + 2) / nx, -.08, 2.0), .004, 'cloth', 3) for q in range(nx)]; [line((x0 + (x1 - x0) * min(nx, q + 2) / nx, -.36, 2.04), (x0 + (x1 - x0) * q / nx, -.08, 2.0), .004, 'cloth', 3) for q in range(nx)]
        for x in np.linspace(x0, x1, 5): tube([(x, -.02, 1.86), (x, -.2, 1.9), (x, -.36, 2.04)], .013, 'brass', 7)
        # banquettes capitonnées, dossier, accoudoirs, pieds tournés
        bx(x0, x1, -.64, -.04, .3, .42, 'verniS', .03); capiton(x0 + .04, x1 - .04, -.34, .4, .5, 'cuirV', None, .56); capiton(x0 + .04, x1 - .04, -.08, .5, .98, 'cuirV', None, .12); bx(x0, x1, -.12, -.02, .97, 1.03, 'verni', .02); [lathe(x, -.56, 0, [(.045, 0), (.03, .06), (.045, .14), (.03, .22), (.045, .3)], 'verni', 10) for x in np.linspace(x0 + .1, x1 - .1, 4)]
        for x in (x0, x1): tube([(x, -.62, .42), (x, -.62, .66), (x, -.5, .72), (x, -.08, .74)], .028, 'brass', 8)
S['pts']['fen'] = F
# le plafond à caissons, sa corniche, les lampes à huile à réflecteur
for k in range(9): t = k / 8 * (pi / 2); box(0, 1.4 * math.cos(t) - .02, 2.56 + .42 * math.sin(t), 2 * X, .3, .05, 'plaf', .01, rx=-(pi / 2 - t))
for x in np.arange(-6.6, 6.7, 1.1): tube([(x, 1.36 * math.cos(t) - .02, 2.54 + .4 * math.sin(t)) for t in np.linspace(0, pi / 2, 9)], .025, 'verni', 7)
[MATS.setdefault(k_, MATS['brass']) for k_ in ('laiton', 'or_')]
for n, x in (('L0', -4.3), ('L1', 0), ('L2', 4.3)):
    lathe(x, .5, 2.86, [(.2, 0), (.24, -.02), (.12, .02), (.06, .06)], 'brass', 24); line((x, .5, 2.9), (x, .5, 2.7), .02, 'brass'); lathe(x, .5, 2.34, [(0, 0), (.05, .02), (.09, .08), (.06, .14), (.1, .17), (.03, .2)], 'brass', 18); [tube([(x + .16 * math.cos(a), .5 + .16 * math.sin(a), 2.52), (x + .18 * math.cos(a), .5 + .18 * math.sin(a), 2.66), (x, .5, 2.84)], .008, 'brass', 5) for a in (.5, 2.6, 4.7)]
    globe_op(x, .5, 2.62, .15, n)
    lamp_light(x, .3, 2.45, n, 80, (1, .74, .4), .12)
for i, x in enumerate((-2.06, 2.06)):   # appliques à bougie, de part et d'autre du salon central
    tube([(x, 1.25, 1.55), (x, 1.12, 1.52), (x, 1.08, 1.62)], .014, 'brass', 7); lathe(x, 1.08, 1.62, [(.02, 0), (.05, .02), (.05, .04)], 'brass', 12); cyl(x, 1.08, 1.65, .018, .14, 'cire', 8); lathe(x, 1.08, 1.79, [(0, 0), (.02, .03), (.014, .06), (0, .1)], 'flammeG', 8); lamp_light(x, .95, 1.9, None, 16, (1, .68, .34), .05)
for x in (-2.75, 2.75): line((x, 0, 0), (x, 0, 2.86), .024, 'brass', 10); lathe(x, 0, 0, [(.09, 0), (.04, .05), (.025, .1)], 'brass', 14); lathe(x, 0, 2.8, [(.025, 0), (.05, .04), (.09, .08)], 'brass', 14); ball(x, 0, 1.2, .04, 'brass')
line((-X, -.2, 2.28), (X, -.2, 2.28), .016, 'brass', 8)
for x in np.arange(-5.6, 5.7, .8): line((x, -.2, 2.28), (x, -.2, 2.0), .012, 'cuirR', 5); tube([(x - .07, -.2, 1.9), (x - .05, -.2, 2.0), (x + .05, -.2, 2.0), (x + .07, -.2, 1.9), (x, -.2, 1.85), (x - .07, -.2, 1.9)], .013, 'verni', 7)
for s in (-1, 1):
    bx(s * X - .06, s * X + .06, -1.6, 1.4, 0, 2.62, 'verniS', .02); bx(s * X - .09, s * X + .09, -.5, .5, .05, 2.08, 'verni', .03); bx(s * X - .1, s * X + .1, -.34, .34, 1.08, 1.9, 'brass', .02); bx(s * X - .11, s * X + .11, -.31, .31, 1.11, 1.87, 'nuit', .01); [bx(s * X - .09, s * X + .09, a, b, .3, 1.9, 'verni', .03) for a, b in ((-1.5, -.65), (.65, 1.3))]; bx(s * X - .1, s * X + .1, .72, 1.2, 1.1, 1.8, 'miroir', .01); ball(s * (X - .14), -.4, 1.0, .035, 'brass')
S['walk'] += [[(-6, -1.4, 0), (6, -1.4, 0), (6, .6, 0), (-6, .6, 0)]]; S['pts'].update(start=[0, -.45, 0])
go('rame', dict(pos=(0, -11.0, 4.6), look=(0, .3, 1.45), fov=31), ['L0', 'L1', 'L2'])
