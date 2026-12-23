from inter import *
# la serrurerie de Boulon, place du Moulin : grande forge de brique et son soufflet, mur de clés, clé d'or géante, comptoir et machine à tailler, coffres-forts,
# établi aux serrures démontées, vitrine de cadenas, meule, enclume et râtelier de fer
reset(61); std(); lampmat(); D.mats(); matieres_h(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
enduit('murO', '#cda866', '#a87e42', '#5c4020'); enduit('plaf', '#7e5838', '#604026', '#33200f'); M('fondN', '#1e1410', '#120c08', scale=3, bump=.1, var=.1, rough=.4)
bois('vertB', '#3c6a4e', '#294c37', '#14281c', sc=.8, var=.12, ru=.45, us=.07); bois('vertF', '#264634', '#1a3225', '#0c1a12', sc=.8, var=.1, ru=.45, us=.07); bois('chene', '#9a6634', '#74481f', '#3e2410', sc=.8, var=.14, ru=.45, us=.07); bois('cheneF', '#6a401e', '#4c2c12', '#281608', sc=.8, var=.12, ru=.45, us=.07)
pierre('dalleF', '#8a7a62', '#665846', '#9c8a6e', '#b4a080', '#2c241a', var=.2, sc=1.6, mq=.5, humide=.3)
M('brique', '#a24a30', '#6e2c1c', scale=2.4, bump=.7, var=.26, hue=.012, dirt=('#241814', .9, .42)); M('briqueP', '#7a3a28', '#54241a', scale=2.4, bump=.8, var=.22, hue=.01, dirt=('#1c1412', .9, .5)); M('suie', '#241e1b', '#141010', scale=3, bump=.5, var=.2, rough=.9); M('charbon', '#1c1a1c', '#0e0d0f', scale=5, bump=.8, var=.4, rough=.5)
M('cuirF', '#7a4220', '#52280f', scale=4, bump=.45, var=.15, rough=.5); M('fonte', '#34383a', '#1e2224', scale=3, bump=.3, var=.12, metal=.5, rough=.42); M('coffreV', '#24443a', '#152a24', scale=3, bump=.12, var=.08, metal=.25, rough=.34); M('tapisR', '#8a001c', '#520014', scale=3.2, bump=.4, var=.1, rough=.95); M('acier', '#a8b0b8', '#7c848c', metal=.9, rough=.28, scale=3, bump=.1, var=.1)
Glow('braise', '#ff5a12', 16, .5, '#ffb030'); Glow('feu', '#ff7a1c', 10, .4, '#ffd060'); Glow('nuitB', '#2f6ad0', 1.2, .25, '#6aa8ff'); Glow('luneG', '#ffe9b0', 3.2, .2, '#fff6d8'); Water('eauS', '#16303a', .05, 2, .2)
arealight(-1, -12, 9, 7, 640, (1, .75, .5), (0, 1, .6)); arealight(4, -3, 5.0, 5, 140, (1, .74, .5), (4, 1, 0)); arealight(-4, -3, 5.0, 5, 120, (1, .7, .44), (-4, 1, 0))
H = 5.4
paving(-9, 9, -7.6, 5.6, 0, .95, .68, 'dalleF'); bx(-9.2, 9.2, -8, 5.7, -.5, -.1, 'joint')
def pots(*xs):
    for x in xs: bx(x - .14, x + .14, -.18, .05, 0, H, 'cheneF', .035)
def cadenas(x, y, z, s=1, m='brass'):
    bx(x - .07 * s, x + .07 * s, y - .035 * s, y + .035 * s, z, z + .13 * s, m, .022 * s); tube([(x + .046 * s * math.cos(t), y, z + .13 * s + .075 * s * math.sin(t)) for t in np.linspace(0, pi, 10)], .013 * s, 'acier', 6); lathe(x, y, z, [(0, 0)], m, 3) if False else ball(x, y - .036 * s, z + .072 * s, .017 * s, 'fondN', (1, .4, 1)); box(x, y - .037 * s, z + .045 * s, .01 * s, .006, .04 * s, 'fondN', 0)
def cle(x, y, z, L, m, k=0, r=None):
    """une clé pendue à son clou, anneau en haut : trois dessins d'anneau, panneton découpé"""
    r = r or L * .17
    if k % 3 == 0: tube([(x + r * math.cos(t), y, z - r + r * math.sin(t)) for t in np.linspace(0, 2 * pi, 18)], r * .22, m, 6)
    elif k % 3 == 1: [tube([(x + d * r * .55 + r * .5 * math.cos(t), y, z - r * (1.35 if e else .6) + r * .5 * math.sin(t)) for t in np.linspace(0, 2 * pi, 12)], r * .2, m, 6) for d, e in ((0, 0), (-1, 1), (1, 1))]
    else: tube([(x + a * r, y, z + b * r) for a, b in ((0, 0), (-.9, -.6), (-.7, -1.6), (0, -2), (.7, -1.6), (.9, -.6), (0, 0))], r * .2, m, 6)
    line((x, y, z - 2 * r), (x, y, z - L), r * .2, m, 7); ball(x, y, z - 2 * r - .01, r * .32, m); w = r * 1.05; h_ = L * .2; box(x + w / 2, y, z - L + h_ * .75, w, r * .3, h_ * .3, m, .002); box(x + w / 2, y, z - L + h_ * .22, w, r * .3, h_ * .3, m, .002); box(x + w * .22, y, z - L + h_ * .5, w * .45, r * .3, h_ * .7, m, .002)
# ---- le mur du fond
with G.at(0, 5.4, 0):
    lambris(17, H, 'murO', 'vertB', 'vertF', 1.35, pas=.85); pots(-7.9, -6.55, -1.75, 5.2, 7.95)
    # ---- la forge : massif de brique, arche au charbon, foyer, hotte de cuivre et de tôle
    with G.at(-4.2, 0, 0):
        masonry(-2.05, 2.05, 0, H, -.28, 'brique', .42, .2, .22, core=False); bx(-2.05, 2.05, -.22, .05, 0, H, 'suie', .02)
        with G.at(0, -1.62, 0): masonry(-1.62, 1.62, 0, .9, 0, 'brique', .42, .2, .2, core=False, skip=lambda x, z: abs(x) < .62 and z < .62)
        for s in (-1, 1):
            with G.at(s * 1.6, -.85, 0, rz=-s * pi / 2): masonry(-.75, .75, 0, .9, 0, 'brique', .42, .2, .2, core=False)
        bx(-1.55, 1.55, -1.52, 0, 0, .88, 'suie', .01); ring(1.2, .72, .16, -1.76, -1.5, 'briqueP', 0, 0, n=9); blobs([(R.uniform(-.5, .5), -1.62 + R.uniform(-.1, .06), R.uniform(.03, .34)) for _ in range(30)], .19, 'charbon')
        bx(-1.72, 1.72, -1.76, 0, .9, 1.03, 'stoneD', .035); bx(-1.12, 1.12, -1.4, -.3, 1.03, 1.06, 'suie', .02); [bx(a, b, c, d, 1.03, 1.17, 'briqueP', .02) for a, b, c, d in ((-1.22, -1.08, -1.45, -.3), (1.08, 1.22, -1.45, -.3), (-1.22, 1.22, -1.5, -1.38))]
        blobs([(R.uniform(-1.0, 1.0), R.uniform(-1.3, -.4), 1.08 + R.uniform(0, .05)) for _ in range(46)], .15, 'charbon')
        with G.grp('L0'): blobs([(R.gauss(0, .38), -.85 + R.gauss(0, .2), 1.12 + R.uniform(0, .1)) for _ in range(44)], .13, 'braise'); [lathe(x, y, 1.14, [(.08 * h, 0), (.12 * h, .15 * h), (.075 * h, .42 * h), (0, .75 * h)], 'feu', 9) for x, y, h in ((-.42, -.85, .7), (-.16, -.75, 1.05), (.1, -.92, .85), (.32, -.75, .95), (.55, -.9, .55))]
        lamp_light(0, -.95, 1.55, 'L0', 620, (1, .45, .15), .4); lamp_light(0, -2.0, .9, 'L0', 90, (1, .45, .15), .4)
        # une barre rougie dans le feu, pinces
        line((.7, -1.6, 1.24), (.18, -.95, 1.2), .03, 'braise', 8); line((1.35, -2.0, 1.28), (.7, -1.6, 1.24), .03, 'fonte', 8); [line((-1.3 + q * .09, -1.6, 1.08), (-1.45 + q * .04, -.9, 1.1), .016, 'fonte', 6) for q in range(2)]
        # la hotte
        V = [(-1.7, -1.75, 2.5), (1.7, -1.75, 2.5), (1.7, -.15, 2.5), (-1.7, -.15, 2.5), (-.55, -.95, 3.95), (.55, -.95, 3.95), (.55, -.15, 3.95), (-.55, -.15, 3.95)]; G.add(V, [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [3, 0, 4, 7]])], 'fonte'); [bx(-1.76, 1.76, a, b, 2.38, 2.54, 'copper', .02) for a, b in ((-1.82, -1.7),)]; [bx(s * 1.73 - .05, s * 1.73 + .05, -1.8, -.15, 2.38, 2.54, 'copper', .02) for s in (-1, 1)]; [ball(-1.65 + q * .3, -1.83, 2.46, .028, 'brass') for q in range(12)]; bx(-.55, .55, -.95, -.15, 3.95, H, 'fonte', .02); bx(-.6, .6, -1.0, -.1, 3.9, 4.0, 'copper', .015); [line((V[a][0], V[a][1], V[a][2]), (V[b][0], V[b][1], V[b][2]), .03, 'copper', 6) for a, b in ((0, 4), (1, 5))]
        # le grand soufflet de cuir, sa chaîne et sa poignée
        with G.at(2.35, -1.1, 1.05):
            for q, w in enumerate((1.0, .86, .72)):
                if q == 0 or q == 2: slab([(-.62 * w, -.42 * w), (.45 * w, -.42 * w), (.62 * w, -.12), (.62 * w, .12), (.45 * w, .42 * w), (-.62 * w, .42 * w)], q * .22 - .03, q * .22 + .03, 'cheneF')
            for q in range(5): lathe(-.08, 0, .03 + q * .085, [(.46 - q * .02, 0), (.52 - q * .02, .04), (.46 - q * .02, .08)], 'cuirF', 26, cap=False)
            tube([(-.6, 0, 0), (-.95, .02, .0), (-1.2, .05, .02)], [.09, .06, .04], 'copper', 10); [line((x, y, -1.05), (x, y, -.03), .05, 'cheneF', 8) for x in (-.45, .45) for y in (-.3, .3)]; line((.0, 0, .47), (.0, 0, 2.4), .018, 'fonte', 5); line((-.6, 0, 2.4), (.7, 0, 2.3), .04, 'cheneF', 8); line((.66, 0, 2.3), (.66, 0, .95), .012, 'cuirF', 5); lathe(.66, 0, .85, [(.05, 0), (.05, .1)], 'cheneF', 10)
        for q, x in enumerate((-1.75, -1.5, -1.25)): line((x, -.45, 2.25), (x, -.45, 1.45), .02, 'fonte', 6); (tube([(x, -.45, 1.45), (x + .07, -.45, 1.36), (x, -.45, 1.28)], .018, 'fonte', 6) if q % 2 else box(x, -.45, 1.4, .13, .04, .14, 'fonte', .01))
    S['block'] += [(-5.4, 4.5, .95), (-4.2, 4.5, .95), (-3.0, 4.5, .95), (-1.85, 4.3, .75)]
    # ---- le mur aux clés : grand tableau vert, cent clés de toutes tailles, étiquettes
    bx(-1.35, 4.8, -.1, .02, 1.62, 3.72, 'cheneF', .03); bx(-1.22, 4.67, -.12, -.06, 1.75, 3.59, 'vertF', .008); [bx(-1.22, 4.67, -.17, -.1, z - .025, z + .025, 'chene', .008) for z in (3.42, 2.82, 2.24)]
    for j, z in enumerate((3.42, 2.82, 2.24)):
        x = -1.08; k = 0
        while x < 4.6: line((x, -.12, z), (x, -.21, z + .01), .01, 'brass', 4); cle(x, -.2, z, R.uniform(.34, .5), R.choice(['brass', 'dore', 'fonte', 'copper', 'acier', 'brass']), R.randrange(3)); x += R.uniform(.19, .25); k += 1
    # l'enseigne et la clé d'or géante
    import ens as E
    try: E.bandeau('b_serr', 1.75, -.17, 3.9, .62, glow=.06)
    except Exception as e: print('ens', e); bx(-.4, 3.9, -.16, -.05, 3.95, 4.5, 'vertF', .03); text('SERRURERIE BOULON', 1.75, -.18, 4.1, .4, 'dore')
    for x in (-1.45 + .0, 4.98): D.applique(x, 3.0, -.2, 65)
    for x in (-7.25,): D.applique(x, 2.8, -.16, 55)
    # scies, marteaux, limes au râtelier, à droite
    bx(5.45, 7.7, -.1, .02, 1.7, 3.75, 'cheneF', .025); bx(5.55, 7.6, -.12, -.06, 1.8, 3.65, 'chene', .01)
    for q in range(6):
        x = 5.8 + q * .3; line((x, -.17, 3.45), (x, -.17, 2.85), .022, 'cheneF', 7)
        if q % 3 == 0: bx(x - .11, x + .11, -.23, -.11, 3.36, 3.48, 'fonte', .015)
        elif q % 3 == 1: plate([(x - .05, 2.85), (x + .05, 2.85), (x + .02, 2.55), (x - .02, 2.55)], -.18, -.16, 'acier')
        else: tube([(x - .06, -.17, 3.6), (x, -.17, 3.45), (x + .06, -.17, 3.6)], .02, 'fonte', 6)
    for q in range(7): x = 5.75 + q * .27; line((x, -.17, 2.35), (x, -.17, 2.2), .024, 'cheneF', 7); line((x, -.17, 2.2), (x, -.17, 1.92), .012, 'acier', 5)
with G.at(1.75, 4.45, 3.35 + .85):  pass
def grandecle(x, y, z, k):
    """la clé d'or suspendue à ses chaînes"""
    f = lambda cx, r_, e: tube([(x + cx * k + r_ * k * math.cos(t), y, z + r_ * k * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)], e * k, 'dore', 12)
    f(-.62, .24, .055); [tube([(x - .62 * k + .24 * k * math.cos(a) + .085 * k * math.cos(t), y, z + .24 * k * math.sin(a) + .085 * k * math.sin(t)) for t in np.linspace(0, 2 * pi, 20)], .028 * k, 'dore', 8) for a in (pi / 2, pi, -pi / 2)]; ball(x - .62 * k, y, z, .07 * k, 'verreV')
    with G.at(x - .38 * k, y, z, ry=pi / 2): lathe(0, 0, 0, [(.05 * k, 0), (.1 * k, .03 * k), (.05 * k, .07 * k), (.048 * k, .85 * k), (.075 * k, .88 * k), (.05 * k, .93 * k), (0, .97 * k)], 'dore', 22)
    for a, w, h_ in ((.28, .07, .3), (.4, .07, .2), (.5, .07, .3)): bx(x + a * k - w * k / 2, x + a * k + w * k / 2, y - .035 * k, y + .035 * k, z - h_ * k, z, 'dore', .012 * k)
    bx(x + .24 * k, x + .54 * k, y - .03 * k, y + .03 * k, z - .16 * k, z - .09 * k, 'dore', .01 * k)
    for xx in (-.62, .42): chaine(x + xx * k, y, z + (.3 if xx < 0 else .06) * k, H, .03)
grandecle(6.35, 2.6, 4.3, 1.35)
# ---- le comptoir vert : machine à tailler, cadenas, sonnette, livre
with G.at(1.4, .9, 0):
    bx(-2.05, 2.05, -.4, .4, 0, 1.02, 'vertB', .03); bx(-2.18, 2.18, -.52, .5, 1.02, 1.12, 'chene', .03); bx(-2.1, 2.1, -.46, .44, 0, .15, 'vertF', .025)
    for x in (-1.5, -.5, .5, 1.5): bx(x - .42, x + .42, -.435, -.39, .25, .9, 'vertF', .03); bx(x - .33, x + .33, -.455, -.42, .33, .82, 'vertB', .035); ball(x, -.46, .575, .05, 'dore', (1, .4, 1)); box(x, -.475, .53, .02, .01, .06, 'fondN', 0)
    with G.at(-1.35, .0, 1.12):  # la machine à tailler les clés
        bx(-.38, .38, -.2, .2, 0, .07, 'coffreV', .02); bx(-.3, -.12, -.14, .14, .07, .36, 'coffreV', .03); bx(.12, .3, -.14, .14, .07, .3, 'coffreV', .03); line((-.4, 0, .27), (.36, 0, .27), .025, 'acier', 10)
        with G.at(0, 0, .27, ry=pi / 2): lathe(0, 0, -.03, [(.12, 0), (.13, .02), (.13, .04), (.12, .06)], 'brass', 28); [box(.135 * math.cos(a), .135 * math.sin(a), 0, .02, .012, .05, 'brass', 0, rz=a) for a in np.linspace(0, 2 * pi, 25)[:-1]]
        with G.at(-.44, 0, .27, ry=pi / 2): tube([(.16 * math.cos(t), .16 * math.sin(t), 0) for t in np.linspace(0, 2 * pi, 28)], .02, 'rougeM' if 'rougeM' in MATS else 'copper', 7); [line((0, 0, 0), (.16 * math.cos(a), .16 * math.sin(a), 0), .012, 'copper', 5) for a in (0, 1.57, 3.14, 4.71)]; line((.16, 0, 0), (.16, 0, -.1), .018, 'cheneF', 7)
    for q in range(7): cadenas(-.55 + q * .2, -.12 + (q % 2) * .16, 1.12, 1.2 + (q % 3) * .35, ('brass', 'fonte', 'copper', 'dore', 'coffreV')[q % 5])
    box(1.15, -.05, 1.15, .52, .38, .05, 'cuirF', .012, rz=.1); [box(1.15 + q * .125, -.05, 1.18, .24, .34, .02, 'paper', .006, rz=.1, ry=q * .05) for q in (-1, 1)]; lathe(1.72, -.1, 1.12, [(.1, 0), (.11, .02), (.06, .09), (.02, .11), (.02, .14)], 'brass', 18); D.bougie(1.75, .25, 1.12, .16, 10); lathe(1.75, .25, 1.12, [(.08, 0), (.085, .015), (.03, .03)], 'brass', 14)
S['block'] += [(x, .9, .62) for x in np.arange(-.5, 3.5, .5)]
# ---- l'établi aux serrures démontées, son étau, sa lampe
with G.at(4.75, 3.35, 0):
    bx(-1.75, 1.75, -.52, .52, .84, .98, 'chene', .03); [bx(x - .09, x + .09, y_ - .09, y_ + .09, 0, .85, 'cheneF', .02) for x in (-1.6, 1.6) for y_ in (-.4, .4)]; bx(-1.6, 1.6, -.36, .4, .24, .31, 'cheneF', .015); bx(-1.2, 1.2, -.54, -.48, .62, .82, 'cheneF', .015); [ball(q * .6, -.55, .72, .028, 'brass') for q in (-1, 0, 1)]
    for x, y_, a, m in ((-.95, -.1, .2, 'brass'), (-.25, .08, -.15, 'fonte'), (.45, -.12, .1, 'copper')):  # trois serrures ouvertes : platine, pênes, ressort, gorge
        with G.at(x, y_, .98, rz=a): bx(-.24, .24, -.17, .17, 0, .025, m, .008); [bx(-.25 + q * .5 - .012 * (1 if q else -1) - .012, -.25 + q * .5 + .012, -.17, .17, 0, .08, m, .003) for q in (0, 1)]; bx(-.06, .34, -.07, .0, .025, .075, 'acier', .008); lathe(-.08, .07, .025, [(.05, 0), (.05, .04)], 'dore', 16); tube([(.05 + q * .012, .1 + .03 * math.cos(q * 1.3), .055 + .03 * math.sin(q * 1.3)) for q in range(16)], .006, 'acier', 4); [ball(cx * .2, cy * .14, .03, .014, 'fondN') for cx in (-1, 1) for cy in (-1, 1)]
    with G.at(-1.5, -.5, .98): bx(-.12, .12, -.1, .12, 0, .14, 'fonte', .02); bx(-.16, .16, -.12, -.03, .1, .26, 'fonte', .02); bx(-.16, .16, .02, .12, .1, .26, 'fonte', .02); line((0, -.35, .17), (0, .1, .17), .025, 'acier', 8); line((-.13, -.34, .17), (.13, -.34, .17), .012, 'acier', 6)
    lathe(1.25, .1, .98, [(.13, 0), (.12, .03), (.03, .07), (.03, .4)], 'brass', 18); lathe(1.25, .1, 1.34, [(.23, 0), (.21, .07), (.08, .17), (.04, .19)], 'verreV', 24, cap=False); lamp_light(1.25, 0, 1.34, None, 70, (1, .76, .42), .06)
    for q in range(14): box(R.uniform(-1.2, 1.0), R.uniform(-.4, .42), .99, R.uniform(.03, .09), R.uniform(.02, .06), .02, R.choice(['brass', 'acier', 'copper', 'dore']), .004, rz=R.uniform(0, 3))
    crate(-.9, .02, .31, .44, .1, 'brass'); crate(.9, .02, .31, .48, -.1, 'copper')
S['block'] += [(3.4, 3.4, .72), (4.4, 3.4, .72), (5.4, 3.4, .72), (6.2, 3.4, .6)]
# ---- l'enclume sur son billot cerclé, marteau, pièce rougie
with G.at(-2.2, -1.2, 0):
    lathe(0, 0, 0, [(.5, 0), (.47, .1), (.45, .5), (.47, .56), (0, .57)], 'cheneF', 26); [lathe(0, 0, z, [(.49, 0), (.485, .06)], 'fonte', 26, cap=False) for z in (.08, .42)]
    bx(-.3, .3, -.2, .2, .56, .64, 'fonte', .025); bx(-.18, .18, -.12, .12, .64, .8, 'fonte', .03); bx(-.44, .36, -.17, .17, .8, .98, 'acier', .025); tube([(.34, 0, .9), (.55, 0, .915), (.82, 0, .95)], [.105, .08, .012], 'acier', 14); bx(-.6, -.42, -.12, .12, .86, .97, 'acier', .02)
    line((-.12, -.05, 1.0), (.22, .06, 1.0), .024, 'braise', 8); lamp_light(.05, -.1, 1.2, None, 14, (1, .45, .15), .06); line((-.36, .28, 1.02), (-.12, -.1, 1.05), .02, 'cheneF', 7); box(-.09, -.14, 1.05, .2, .1, .1, 'fonte', .015, rz=.55)
S['block'].append((-2.2, -1.2, .62))
# ---- les coffres-forts
def coffre(x, y, w, h, rz=0, o=False):
    with G.at(x, y, 0, rz=rz):
        bx(-w / 2, w / 2, -.45, .45, .1, h, 'coffreV', .04); [lathe(cx * (w / 2 - .12), cy * .32, 0, [(.07, 0), (.08, .05), (.05, .11)], 'brass', 14) for cx in (-1, 1) for cy in (-1, 1)]; bx(-w / 2 - .03, w / 2 + .03, -.48, .48, h, h + .06, 'fonte', .02)
        bx(-w / 2 + .09, w / 2 - .09, -.5, -.43, .2, h - .1, 'coffreV', .025); [bx(a, b, -.512, -.49, c, d, 'dore', .004) for a, b, c, d in ((-w / 2 + .15, w / 2 - .15, .26, .28), (-w / 2 + .15, w / 2 - .15, h - .18, h - .16), (-w / 2 + .15, -w / 2 + .17, .26, h - .16), (w / 2 - .17, w / 2 - .15, .26, h - .16))]
        volant(-w * .12, -.6, h * .52, .14, 'brass'); lathe(w * .22, -.5, h * .5, [(0, 0)], 'brass', 3) if False else None
        with G.at(w * .22, -.5, h * .55, rx=pi / 2): lathe(0, 0, 0, [(.09, 0), (.1, .02), (.07, .05), (0, .06)], 'brass', 24); [box(.075 * math.cos(a), .075 * math.sin(a), .045, .015, .004, .004, 'fondN', 0, rz=a) for a in np.linspace(0, 2 * pi, 17)[:-1]]
        [lathe(-w / 2 + .06, -.49, z, [(.03, 0), (.03, .16)], 'brass', 12) for z in (.35, h - .45)]
coffre(7.35, 1.0, 1.05, 1.5, -1.25); coffre(7.5, -.35, .8, 1.0, -1.4); S['block'] += [(7.4, 1.0, .72), (7.5, -.35, .6)]; box(7.5, -.35, 1.13, .4, .3, .14, 'cuirF', .02, rz=.3); D.bougie(7.35, 1.05, 1.56, .15, 9)
# ---- la meule à pédale
with G.at(-6.3, -3.7, 0, rz=.35):
    [line((sx * .34, sy * .34, 0), (sx * .2, sy * .2, .82), .045, 'cheneF', 8) for sx in (-1, 1) for sy in (-1, 1)]; [bx(-.3, .3, s * .22 - .04, s * .22 + .04, .76, .86, 'cheneF', .015) for s in (-1, 1)]
    with G.at(0, 0, .95, rx=pi / 2): lathe(0, 0, -.08, [(.0, 0), (.42, 0), (.44, .02), (.44, .14), (.42, .16), (0, .16)], 'stoneD', 44); lathe(0, 0, -.3, [(.03, 0), (.03, .6)], 'fonte', 10)
    line((0, .3, .95), (.16, .32, .84), .02, 'fonte', 6); line((.16, .32, .84), (.05, .3, .15), .014, 'fonte', 5); bx(-.1, .4, .2, .4, .08, .12, 'cheneF', .01)
S['block'].append((-6.3, -3.7, .6))
# ---- le baquet d'eau, le seau, les barres de fer
lathe(-3.75, -3.0, 0, [(.36, 0), (.42, .55), (.4, .55), (.38, .48), (0, .48)], 'chene', 20); lathe(-3.75, -3.0, .46, [(0, 0), (.38, .001)], 'eauS', 24); [lathe(-3.75, -3.0, z, [(.375 + z * .1, 0), (.38 + z * .1, .05)], 'fonte', 24, cap=False) for z in (.1, .38)]; S['block'].append((-3.75, -3.0, .48))
with G.at(7.3, -3.2, 0, rz=-1.25):
    [bx(x - .06, x + .06, -.5, .3, 0, .09, 'cheneF', .015) for x in (-.7, .7)]; [line((x, .2, 0), (x, .3, 1.75), .05, 'cheneF', 8) for x in (-.7, .7)]; [line((-.75, .27, z), (.75, .27, z), .035, 'cheneF', 7) for z in (.7, 1.55)]
    for q in range(12): x = -.6 + q * .11; line((x, -.3 + R.uniform(-.06, .06), .05), (x + R.uniform(-.03, .03), .22, 1.7 + R.uniform(0, .5)), R.uniform(.014, .026), R.choice(['fonte', 'acier', 'fonte', 'copper']), 6)
S['block'].append((7.3, -3.2, .7))
crate(6.7, -5.0, 0, .75, .3, 'copper'); crate(7.35, -4.5, 0, .55, .8); barrel(-7.4, 2.9); S['block'] += [(6.7, -5.0, .55), (7.35, -4.5, .45), (-7.4, 2.9, .45)]; tas(-6.9, 3.55, .7, .4, 60, 'charbon', (.1, .2)); S['block'].append((-6.9, 3.6, .6)); line((-6.35, 3.2, .05), (-6.6, 3.9, 1.3), .022, 'chene', 6)
# ---- les murs de côté
for s in (-1, 1):
    with G.at(s * 8.4, 0, 0, rz=-s * pi / 2):
        lambris(13.2, H, 'murO', 'vertB', 'vertF', 1.35, pas=.85)
        if s < 0:
            pots(-6.2, .95, 5.1); door(-.6, 1.25, 2.5, 'chene', 'stone', True); [bx(-1.2, 0, -.11, -.05, z, z + .09, 'fonte', .01) for z in (.45, 1.6)]; p = G.xf(np.array([[-.6, -.7, 0]]))[0]; S['exits']['butte'] = [p[0], p[1], 1.0]
            # la vitrine sur la place
            bx(1.35, 4.65, -.03, 0, 1.2, 3.3, 'nuitB', .005); [ball(x, -.03, z, r_, 'luneG', (1, .15, 1)) for x, z, r_ in ((1.9, 1.9, .06), (3.3, 1.7, .08), (4.2, 2.4, .05), (2.6, 2.7, .035))]
            for a, b, c, d in ((1.22, 4.78, 1.05, 1.2), (1.22, 4.78, 3.3, 3.46), (1.22, 1.35, 1.05, 3.46), (4.65, 4.78, 1.05, 3.46), (2.4, 2.48, 1.2, 3.3), (3.52, 3.6, 1.2, 3.3)): bx(a, b, -.14, 0, c, d, 'vertF', .02)
            bx(1.35, 4.65, -.08, 0, 2.7, 2.74, 'vertF', .005); bx(1.1, 4.9, -.52, 0, .95, 1.05, 'chene', .02); [plate([(x - .03, .95), (x + .03, .95), (x + .03, .6), (x - .03, .6)], -.4, -.05, 'fonte') for x in (1.6, 3.0, 4.4)]
            for q in range(10): cadenas(1.4 + q * .35, -.3, 1.05, 1.1 + (q % 3) * .45, ('brass', 'fonte', 'copper', 'dore')[q % 4])
            line((1.35, -.2, 3.05), (4.65, -.2, 3.05), .014, 'brass', 5); [cle(1.55 + q * .34, -.2, 3.05, .42 + .12 * (q % 3), ('dore', 'brass', 'copper')[q % 3], q) for q in range(10)]; lamp_light(3.0, -.7, 3.0, None, 60, (1, .74, .42), .2)
            D.applique(.95, 2.6, -.2, 45); D.applique(-2.4, 2.7, -.14, 50); D.cadre(-3.9, 2.9, 1.1, .85, 'plan', -.08)
        else:
            pots(-5.0, 6.2)
            # les rayons de cadenas, de lanternes et de boîtes
            bx(-4.75, -1.65, -.05, 0, 1.45, 3.75, 'vertF', .015); [bx(x - .05, x + .05, -.42, 0, 1.4, 3.8, 'chene', .015) for x in (-4.75, -3.2, -1.65)]; bx(-4.85, -1.55, -.46, 0, 3.8, 3.9, 'cheneF', .025)
            for q in range(4):
                z = 1.5 + q * .58; bx(-4.72, -1.68, -.4, -.02, z - .04, z, 'chene', .01)
                for c0 in (-4.55, -3.0):
                    x = c0
                    while x < c0 + 1.2:
                        k = R.random()
                        if k < .55: cadenas(x, -.22, z, R.uniform(1.4, 2.2), R.choice(['brass', 'fonte', 'copper', 'dore', 'coffreV'])); x += .3
                        elif k < .8: w = R.uniform(.2, .32); bx(x - .1, x - .1 + w, -.34, -.1, z, z + R.uniform(.14, .3), R.choice(['cheneF', 'cuirF', 'vertB']), .015); x += w + .1
                        else: lathe(x, -.2, z, [(.08, 0), (.09, .03), (.07, .06)], 'fonte', 14); lathe(x, -.2, z + .06, [(.055, 0), (.07, .1), (.05, .2)], 'glass', 14); lathe(x, -.2, z + .26, [(.08, 0), (.03, .07)], 'fonte', 14); x += .28
            p = G.xf(np.array([[-4.2, -.2, 0], [-2.2, -.2, 0]])); D.applique(-1.2, 2.8, -.14, 55); D.cadre(1.4, 2.95, 1.1, .8, 'toileC', -.08); D.applique(2.9, 2.8, -.14, 50)
            tube([(4.2 + .32 * math.cos(t), -.12, 2.7 + .32 * math.sin(t)) for t in np.linspace(0, 2 * pi, 30)], .03, 'cheneF', 7); [chaine(4.0 + q * .2, -.14, 1.75 + .1 * q, 2.4, .035) for q in range(3)]
# ---- le tapis, le plafond, les suspensions
with G.at(1.4, -1.25, .035): bx(-1.8, 1.8, -.85, .85, 0, .02, 'tapisR', .006); [bx(-1.73, 1.73, s * .77 - .022, s * .77 + .022, .018, .024, 'dore', .002) for s in (-1, 1)]; [bx(s * 1.71 - .022, s * 1.71 + .022, -.77, .77, .018, .024, 'dore', .002) for s in (-1, 1)]; [lathe(0, 0, .02, [(q, 0), (q, .006), (q + w, .006), (q + w, 0)], m, 36, cap=False) for q, w, m in ((.3, .15, 'email'), (.52, .025, 'dore'))]
plafond(H, 'plaf', 'cheneF', np.arange(-8, 8.1, 2.0), y0=-9)
for x, y_, n in ((-1.9, -1.0, 'L1'), (3.6, -.4, 'L2')): suspension(x, y_, 3.75, n, 420, H - .1)
S['walk'] += [[(-7.6, -6.6, 0), (7.6, -6.6, 0), (7.6, 4.4, 0), (-7.6, 4.4, 0)]]
S['pts'].update(start=[-7.0, -.6, 0], boulon=[1.4, 1.9, 0], enclume=[-2.2, -1.2, 0], forge=[-4.2, 3.6, 0])
go('forge', dict(pos=(0, -12.8, 4.5), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1', 'L2'], fog=('#c8843e', 11, 24, .1))
