from riche import *; from far import *
# le sommet de la tour Eiffel la nuit de l'inauguration, comme dans les cinématiques de Germain :
# charpente dorée constellée d'ampoules, plancher de bois, balustrade de fonte à arcades, fanions de couleur,
# la machine de cuivre du Baron à droite, Paris illuminé en contrebas
reset(51); std(); lampmat()
S = G.sem
sky('#050a1e', '#0d1a3e', '#1e2e5a', sun=(.4, -.5, .7), sunE=.9, suncol=(.6, .68, 1), strength=.55, clouds=('#2a3a62', .7), cscale=1.4, hor=.15, stars=4)
arealight(0, -16, 12, 12, 380, (.55, .62, 1), (0, 2, 0)); arealight(-14, 6, 10, 8, 260, (.45, .55, 1), (0, 2, 0))
M('fer', '#8a5a2e', '#4e2e16', scale=2, bump=.3, var=.2, rough=.4, metal=.55, dirt=('#b07a3a', 1.6, .3))
M('fonte', '#3a2a1e', '#1e140e', scale=3, bump=.2, var=.15, rough=.45, metal=.6)
M('planche', '#5e4430', '#2e2016', scale=1.4, bump=.6, var=.35, rough=.7, dirt=('#2a1a10', 1.2, .3))
M('cuivre', '#b8643a', '#6a3418', scale=2, bump=.2, var=.25, rough=.3, metal=.85); M('velours', '#5a1418', '#300a0c', scale=3, bump=.2, var=.15, rough=.8)
M('cadran', '#efe6cc', '#c8bc98', scale=4, bump=.05, rough=.4); M('fanR', '#b8322a', '#7a1a14', scale=3, bump=.1); M('fanJ', '#d8a83a', '#9a7018', scale=3, bump=.1); M('fanB', '#3a7a7a', '#1e4a4c', scale=3, bump=.1); M('fanC', '#e8dcc0', '#b8a888', scale=3, bump=.1)
Glow('ampG', '#ffcf7a', 7, .25, '#fff0c0')
# ---- plancher de bois sur poutrelles
paving(-11, 11, -10, 8, 0, 4.2, .3, 'planche', h=.08, gap=.02); bx(-11.5, 11.5, -10.5, 8.3, -.8, -.08, 'fonte')
for y in np.arange(-9.6, 8, 2.4): blobs([(x, y, .085) for x in np.arange(-10.6, 11, 1.2)], .035, 'fonte')
# ---- balustrade de fonte à arcades, avec ses globes
def balustrade(A, B, n):
    A, B = np.array(A, float), np.array(B, float); L = np.linalg.norm(B - A); d = (B - A) / L; nrm = np.array([-d[1], d[0], 0])
    line(A + (0, 0, 1.15), B + (0, 0, 1.15), .07, 'fonte', 8); line(A + (0, 0, .95), B + (0, 0, .95), .03, 'fonte', 6); line(A + (0, 0, .12), B + (0, 0, .12), .04, 'fonte', 6)
    for k in range(n + 1):
        p = A + d * L * k / n; line(p, p + (0, 0, 1.15), .05, 'fonte', 8); ball(*(p + (0, 0, 1.22)), .07, 'fonte')
        if k % 3 == 0:
            line(p + (0, 0, 1.2), p + (0, 0, 1.55), .025, 'fonte', 6)
            with G.grp('L1'): ball(*(p + (0, 0, 1.66)), .11, 'ampG')
        if k < n:
            q = A + d * L * (k + .5) / n; w = L / n / 2
            tube([q - d * w + (0, 0, .12)] + [q + d * w * math.cos(t) + (0, 0, .5 + .42 * math.sin(t)) for t in np.linspace(pi, 0, 9)] + [q + d * w + (0, 0, .12)], .022, 'fonte', 5)
            tube([q + (0, 0, .5)] + [q + d * w * .45 * math.cos(t) + (0, 0, .7 + .2 * math.sin(t)) for t in np.linspace(-pi / 2, 3 * pi / 2, 10)], .016, 'fonte', 4)
balustrade((-10.5, 7.4, 0), (10.5, 7.4, 0), 21); balustrade((-10.5, -6.5, 0), (-10.5, 7.4, 0), 14); balustrade((10.5, 7.4, 0), (10.5, -6.5, 0), 14)
# ---- charpente dorée : quatre piliers en treillis, arc d'entretoise, et le fût de la tour qui monte derrière
BULB = []
def girder(A, B, w0, w1, n, m='fer', r=.1, ampoules=True):
    A, B = np.array(A, float), np.array(B, float); d = (B - A) / np.linalg.norm(B - A); u = np.cross(d, (0, 1, 0)); u /= np.linalg.norm(u); v = np.cross(d, u)
    c = lambda t, i, j: A + (B - A) * t + (u * i + v * j) * (w0 + (w1 - w0) * t) / 2
    for i in (-1, 1):
        for j in (-1, 1):
            p, q = c(0, i, j), c(1, i, j); box(*((p + q) / 2), r * 2.2, r * 2.2, np.linalg.norm(q - p), m, .03, ry=math.atan2(d[0], d[2]), rx=-math.asin(d[1]))
            if ampoules: BULB.extend(c(t, i * 1.12, j * 1.12) for t in np.linspace(0, 1, 26))
    for k in range(n):
        a, b = k / n, (k + 1) / n
        for (i0, j0), (i1, j1) in (((-1, -1), (1, -1)), ((-1, -1), (-1, 1)), ((1, -1), (1, 1)), ((-1, 1), (1, 1))):
            line(c(a, i0, j0), c(b, i1, j1), r * .5, m, 6); line(c(a, i1, j1), c(b, i0, j0), r * .5, m, 6); line(c(b, i0, j0), c(b, i1, j1), r * .62, m, 6)
for s in (-1, 1):
    girder((s * 8.8, 5.2, 0), (s * 3.2, 7.6, 19), 2.4, 1.2, 12); girder((s * 10.4, -4.6, 0), (s * 4.6, -2.4, 19), 2.4, 1.2, 12); S['block'] += [(s * 8.8, 5.2, 1.9)]
    box(s * 8.8, 5.2, .3, 2.9, 2.9, .6, 'fer', .08); box(s * 10.4, -4.6, .3, 2.9, 2.9, .6, 'fer', .08)
# arcs d'entretoise entre les piliers du fond, bordés d'ampoules
for rr in (1.0, .9): tube([(7.4 * rr * math.cos(t), 6.4, 3.6 + 5.6 * rr * math.sin(t)) for t in np.linspace(0, pi, 44)], .13, 'fer', 8)
for t in np.linspace(.05, pi - .05, 36):
    line((7.4 * math.cos(t), 6.4, 3.6 + 5.6 * math.sin(t)), (6.66 * math.cos(t + .06), 6.4, 3.6 + 5.04 * math.sin(t + .06)), .045, 'fer', 6); line((7.4 * math.cos(t), 6.4, 3.6 + 5.6 * math.sin(t)), (6.66 * math.cos(t - .06), 6.4, 3.6 + 5.04 * math.sin(t - .06)), .045, 'fer', 6)
BULB += [(7.55 * math.cos(t), 6.3, 3.6 + 5.75 * math.sin(t)) for t in np.linspace(.02, pi - .02, 60)]
# le fût qui s'élance au-dessus : grand treillis effilé, doré, plein d'ampoules
girder((0, 12, 6), (0, 12, 40), 6.5, 2.0, 16, r=.14)
for z in np.arange(8, 38, 3.4): BULB += [(x, 8.6, z) for x in np.linspace(-3.0 * (1 - (z - 6) / 40), 3.0 * (1 - (z - 6) / 40), 7)]
with G.grp('L0'): blobs(np.array(BULB), .06, 'ampG')
for (x, y, z) in ((-6, 6, 7), (6, 6, 7), (0, 9.5, 12), (0, 9.5, 18), (0, 9.5, 26), (-2.5, 9, 9), (2.5, 9, 9), (-8, -3, 8), (8, -3, 8)): lamp_light(x, y, z, 'L0', 1100, (1, .72, .38), .8)
# ---- fanions de couleur (comme dans les cinématiques), en festons entre les piliers
def fanions(a, b, n=14, sag=.9):
    a, b = np.array(a, float), np.array(b, float); P = [a * (1 - t) + b * t - np.array([0, 0, sag * 4 * t * (1 - t)]) for t in np.linspace(0, 1, n * 2 + 1)]; tube(P, .012, 'fonte', 4)
    cols = ['fanR', 'fanJ', 'fanB', 'fanC']
    for k in range(n):
        p, q = P[2 * k], P[2 * k + 2]; m = (p + q) / 2 - (0, 0, .62); quad(tuple(p), tuple(q), tuple(m), tuple(m), cols[(k + int(a[0])) % 4])
fanions((-8.6, 5.8, 6.2), (0, 6.6, 8.0)); fanions((0, 6.6, 8.0), (8.6, 5.8, 6.2)); fanions((-9.6, -4, 6.0), (-8.9, 5, 6.4), 10, .7); fanions((9.6, -4, 6.0), (8.9, 5, 6.4), 10, .7)
# guirlandes d'ampoules qui relient les piliers
def guirlande2(a, b, n=20, sag=1.0, g='L1'):
    a, b = np.array(a, float), np.array(b, float); P = [a * (1 - t) + b * t - np.array([0, 0, sag * 4 * t * (1 - t)]) for t in np.linspace(0, 1, n)]; tube(P, .011, 'fonte', 4)
    with G.grp(g): blobs([p - (0, 0, .07) for p in P[1:-1]], .065, 'ampG')
guirlande2((-8.4, 4.8, 4.6), (8.4, 4.8, 4.6), 34, 1.0); guirlande2((-9.8, -4.2, 4.2), (-8.6, 4.6, 4.6), 18, .5); guirlande2((9.8, -4.2, 4.2), (8.6, 4.6, 4.6), 18, .5)
for (x, y) in ((-5, 4.4), (5, 4.4), (-9, 0), (9, 0)): lamp_light(x, y, 3.8, 'L1', 260, (1, .74, .42), .3)
# ---- la machine de cuivre du Baron, à droite : estrade, colonne, grande bobine, rouages, manomètres, tuyaux
MX, MY = 0, 0
with G.at(6.4, 2.9, 0, sc=1.5):
    box(MX, MY, .18, 3.0, 2.6, .36, 'velours', .04); box(MX, MY, .37, 3.1, 2.7, .04, 'brass', .01)
    with G.at(MX + .3, MY + .3, .38):
        lathe(0, 0, 0, [(.8, 0), (.8, .3), (.55, .45), (.45, 2.4), (.6, 2.6), (.6, 2.9), (.35, 3.1), (.12, 3.9), (0, 4.0)], 'cuivre', 24)
        for k in range(16): lathe(0, 0, .7 + k * .1, [(.62, 0), (.66, .04), (.62, .08)], 'cuivre', 24, cap=False)
        for h in (.6, 2.3): lathe(0, 0, h, [(.58, 0), (.62, .05), (.58, .12)], 'brass', 24, cap=False)
        ball(0, 0, 4.15, .32, 'brass')
    with G.at(MX - 1.0, MY + .6, .38):
        for k in range(9): lathe(0, 0, .3 + k * .22, [(.42, 0), (.46, .08), (.42, .16)], 'cuivre', 20, cap=False)
        lathe(0, 0, 0, [(.36, 0), (.36, 2.4), (.2, 2.6), (.08, 2.9)], 'cuivre', 16); ball(0, 0, 3.0, .16, 'brass')
    def gear(x, y, z, r, n, m='brass', rz=0, t=.14):
        with G.at(x, y, z, rz):
            an = np.linspace(0, 2 * pi, 33)
            for a, b in zip(an[:-1], an[1:]): plate([(r * .72 * math.cos(a), r * .72 * math.sin(a)), (r * math.cos(a), r * math.sin(a)), (r * math.cos(b), r * math.sin(b)), (r * .72 * math.cos(b), r * .72 * math.sin(b))], -t / 2, t / 2, m)
            for q in range(n): a = q * 2 * pi / n; box((r + .07) * math.cos(a), 0, (r + .07) * math.sin(a), .2, t, r * 3.0 / n, m, .02, ry=-a)
            for q in range(5): a = q * 2 * pi / 5; box(r * .4 * math.cos(a), 0, r * .4 * math.sin(a), r * .7, t * .6, .12, m, .02, ry=-a)
            ball(0, 0, 0, r * .17, m, (1, .9, 1))
    gear(MX + 1.3, MY + 1.1, 2.0, .75, 14); gear(MX + 1.5, MY + .6, 1.1, .45, 10, 'cuivre'); gear(MX - .2, MY + 1.2, 3.2, .5, 11)
    def manometre(x, y, z, r=.3):
        with G.at(x, y, z): lathe(0, 0, 0, [(r, 0), (r + .05, .03), (r + .05, .1)], 'brass', 24, rx=pi / 2) if False else None
        cyl(x, y, z - r, r + .05, 2 * r + .1, 'brass', 24) if False else None
        ring(r + .02, r + .02, .05, y - .06, y + .02, 'brass', x, z - r, n=20); plate([(x + r * math.cos(a), z + r * math.sin(a)) for a in np.linspace(0, 2 * pi, 21)[:-1]], y - .03, y + .01, 'cadran')
        line((x, y - .05, z), (x + r * .7 * math.cos(.9), y - .05, z + r * .7 * math.sin(.9)), .012, 'fonte', 4)
    manometre(MX - 1.0, MY - .2, 2.0, .32); manometre(MX + .9, MY - .3, 1.4, .24)
    for P_ in ([(MX - .6, MY, .6), (MX - .1, MY - .3, 1.4), (MX + .3, MY, 2.0)], [(MX + .9, MY + .2, .6), (MX + 1.2, MY - .2, 1.2), (MX + 1.0, MY + .3, 1.9)], [(MX - 1.4, MY + .8, .5), (MX - 2.2, MY + 1.8, .3), (MX - 3.6, MY + 2.4, .25)]): tube(P_, .08, 'cuivre', 8)
    with G.grp('L2'): ball(MX + .3, MY + .3, 4.15, .2, 'ampG'); [ball(MX - 1.0 + .5 * math.cos(a), MY + .6 + .5 * math.sin(a), 1.4, .06, 'ampG') for a in np.linspace(0, 2 * pi, 7)[:-1]]
    lamp_light(MX + .3, MY - .4, 4.2, 'L2', 420, (1, .7, .4), .3)
S['block'] += [(6.4, 2.9, 2.4), (4.9, 3.8, 1.0)]
# ---- Paris illuminé en contrebas : toits, la Seine et ses ponts éclairés
bx(-300, 300, 10, 500, -31, -30.6, 'dirtG'); Water('waterS', '#14263e', .06, .4, .4); pts = [(-90, 60), (-30, 62), (0, 52), (30, 60), (90, 90)]; V = []
for a, b in pts: V += [(a, b - 5, -30.3), (a, b + 5, -30.3)]
G.add(V, [np.array([[2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1] for i in range(len(pts) - 1)])], 'waterS')
if 'arene' in sys.argv:   # vue basse du combat : Paris s'étend jusqu'à l'horizon derrière la balustrade
    city(-85, 85, 66, 150, -21, 8, None, 8, .6, 1.0, None, 6); city(-150, 150, 150, 290, -21, 14, None, 9, .7, 1.0, None, 12)
    R_ = random.Random(4); blobs([(R_.uniform(-190, 190), y, -21+R_.uniform(4, 13)) for y in [R_.uniform(75, 330) for _ in range(420)]], .34, 'ampG')
else: city(-75, 75, 22, 150, -30.6, 6.5, lambda x, y: abs(y - np.interp(x, [p[0] for p in pts], [p[1] for p in pts])) < 9, 8, .5, .9, None, 2.4)
for bxp in (-60, -22, 14, 48):
    by = np.interp(bxp, [p[0] for p in pts], [p[1] for p in pts]); box(bxp, by, -29.9, 2.2, 12, .5, 'stoneD', .1)
    blobs([(bxp + s * 1.0, by + t, -29.4) for s in (-1, 1) for t in np.linspace(-5.5, 5.5, 8)], .12, 'ampG')
S['walk'] += [[(-7.6, -7.6, 0), (7.6, -7.6, 0), (8.6, -1, 0), (-8.6, -1, 0)], [(-8.6, -1, 0), (4.4, -1, 0), (4.4, 4.2, 0), (-7.4, 4.2, 0)], [(4.4, -1, 0), (8.6, -1, 0), (8.2, .5, 0), (4.4, .5, 0)]]
S['exits'].update(descendre=[0, -8.2, 1.2]); S['pts'].update(start=[0, -4.6, 0], baron=[0, 1.6, 0], phare=[6.85, 3.35, 6.3], bobine=[6.85, 3.35, 6.7])
if any(a.startswith('b_') for a in sys.argv): go('b_tour', dict(pos=(5.8, -10.4, 2.9), look=(-1.0, 3.6, 2.9), fov=44), ['L0', 'L1', 'L2'], fog=('#14204a', 30, 170, .8, 0))
elif 'arene' in sys.argv: go('arene', dict(pos=(-.4, -12.4, 3.5), look=(.5, 3.6, 2.45), fov=46), ['L0', 'L1', 'L2'], fog=('#14204a', 36, 190, .8, 0))
else: go('tour', dict(pos=(0, -20.5, 9.4), look=(0, 3.4, 2.9), fov=37), ['L0', 'L1', 'L2'], fog=('#14204a', 36, 190, .8, 0))
