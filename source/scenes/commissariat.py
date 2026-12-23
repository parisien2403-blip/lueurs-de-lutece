from inter import *; import ens as E
# le commissariat de la rue de Rivoli, exactement celui de la cinématique : murs jaune d'or, lambris rouges, damier ciré, bureau de Truffe à lampe verte,
# grand bureau du Sergent, plan de Paris, casiers, poêle, cellule à barreaux et ses archives
reset(83); std(); lampmat(); D.mats(); matieres_h(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
enduit('murJ', '#e4c274', '#c89a4a', '#7a5626'); enduit('plaf', '#96683e', '#74492a', '#3c2414'); M('fondN', '#1e1410', '#120c08', scale=3, bump=.1, var=.1, rough=.4)
bois('rougeB', '#8a2c1c', '#681c12', '#360c08', sc=.8, var=.14, ru=.4, us=.07); bois('rougeF', '#5e1a10', '#42100a', '#220806', sc=.8, var=.12, ru=.42, us=.07); bois('chene', '#9a6634', '#74481f', '#3e2410', sc=.8, var=.14, ru=.45, us=.07)
pierre('carC', '#dcc48e', '#bc9a5e', '#e8d4a4', '#f0e0b8', '#7a5c30', var=.12, sc=2.2, humide=.5, mq=.35); pierre('carR', '#7e2a20', '#5a1812', '#8e3a2c', '#9c4838', '#2c0a08', var=.14, sc=2.2, humide=.5, mq=.35)
M('planP', '#ead8a8', '#cdb27a', scale=1.4, bump=.1, var=.05, dirt=('#8a6430', .8, .35)); M('trait', '#7a5a32', rough=.9, bump=0, var=0); M('seineB', '#3a6a9a', '#2a4e78', rough=.6, bump=0, var=.1); M('liege', '#a8703c', '#7c4c24', scale=9, bump=.5, var=.15); M('affiche', '#f0e2be', '#d8c290', scale=2, bump=.05, var=.06, dirt=('#9a7440', .8, .25)); M('silh', '#4a2e1c', rough=.9, bump=0, var=0); M('punaise', '#c0221a', rough=.3, bump=0, var=0)
M('kepi', '#1e2a5a', '#121a3a', scale=4, bump=.1, var=.1, rough=.6); M('kepiR', '#b0221e', '#7a1410', scale=4, bump=.1, var=.1, rough=.6); M('tapisR', '#8a001c', '#520014', scale=3.2, bump=.4, var=.1, rough=.95); M('cuirV', '#1e4a34', '#123020', scale=4, bump=.3, var=.1, rough=.45)
M('drapB', '#1e3a8a', '#142a6a', scale=3, bump=.1, var=.1); M('drapW', '#f0ead8', '#d8d0bc', scale=3, bump=.1, var=.1); M('drapR', '#c8281e', '#9a1a12', scale=3, bump=.1, var=.1)
Glow('vertL', '#5aff8a', 4.5, .3, '#c0ffd0'); Glow('feu', '#ff7a1c', 9, .4, '#ffc04a'); Glow('jour', '#ff9a30', 3.0, .3, '#ffc860')
arealight(-1, -12, 9, 7, 700, (1, .76, .48), (0, 1, .6)); arealight(4, -3, 5.2, 5, 130, (1, .72, .46), (4, 1, 0)); arealight(-4, -3, 5.2, 5, 130, (1, .72, .46), (-4, 1, 0))
H = 5.6
# ---- le damier ciré
A_, B_ = [], []
for i in range(-14, 14):
    for j in range(-13, 9): (A_ if (i + j) % 2 else B_).append((i * .64 + .32, j * .64 + .32, -.04 + R.gauss(0, .002)))
boxes(A_, (.625, .625, .08), 'carC', .012); boxes(B_, (.625, .625, .08), 'carR', .012); bx(-9.2, 9.2, -8.6, 5.8, -.4, -.06, 'joint')
def montants(*xs): [bx(x - .12, x + .12, -.16, .05, 0, H, 'chene', .035) for x in xs]
def fiche_(x, z, s=1, y=-.1, prime=True):  # avis de recherche : portrait d'un filou, bandeau rouge
    with G.at(x, y, z, ry=R.uniform(-.05, .05), sc=s):
        bx(-.36, .36, -.012, .01, -.52, .52, 'affiche', .004); ball(0, -.02, .1, .12, 'silh', (1, .1, 1.15)); bx(-.17, .17, -.03, -.012, .18, .22, 'silh', .004); bx(-.1, .1, -.03, -.012, .2, .32, 'silh', .01); blobs([(0, -.016, -.17)], [(.42, .03, .28)], 'silh')
        if prime: bx(-.3, .3, -.02, -.01, .38, .47, 'punaise', .002)
        [bx(-.26, .26 - q * .1, -.02, -.01, -.36 - q * .06, -.34 - q * .06, 'silh', 0) for q in range(3)]; ball(0, -.03, .5, .025, 'dore')
def casier(x, n=4, m=5, w=.29, h=.33, z=.18, livres=False):
    W2 = n * w / 2 + .06; Ht = z + m * h + .06
    with G.at(x, 0, 0):
        bx(-W2, W2, -.5, -.02, 0, Ht, 'rougeF', .02); bx(-W2 - .06, W2 + .06, -.56, 0, Ht, Ht + .08, 'rougeB', .025); bx(-W2 - .03, W2 + .03, -.53, 0, 0, .12, 'rougeB', .02)
        for i in range(n):
            for j in range(m):
                xx, zz = -W2 + .06 + (i + .5) * w, z + j * h; bx(xx - w * .44, xx + w * .44, -.53, -.49, zz, zz + h * .86, 'rougeB', .018); bx(xx - .07, xx + .07, -.545, -.525, zz + h * .5, zz + h * .68, 'affiche', .003); lathe(xx, -.54, zz + h * .24, [(.022, 0), (.022, .02)], 'brass', 10); ball(xx, -.55, zz + h * .28, .022, 'brass')
with G.at(0, 5.2, 0):
    lambris(17, H, 'murJ', 'rougeB', 'rougeF', 1.5, pas=.9); montants(-8.3, 8.3)
    E.bandeau('b_comm', 0, -.17, 4.42, .62, glow=.05)
    # ---- le grand plan de Paris : la Seine, les boulevards, les épingles
    PX0, PX1, PZ0, PZ1 = -2.1, 2.1, 2.0, 4.12; bx(PX0 - .14, PX1 + .14, -.12, .02, PZ0 - .14, PZ1 + .14, 'dore', .035); bx(PX0 - .04, PX1 + .04, -.14, -.05, PZ0 - .04, PZ1 + .04, 'rougeF', .01); bx(PX0, PX1, -.15, -.1, PZ0, PZ1, 'planP', .004)
    cx, cz = 0, 3.06; tube([(cx + 1.85 * math.cos(t), -.153, cz + .92 * math.sin(t)) for t in np.linspace(0, 2 * pi, 60)], .014, 'trait', 4); tube([(cx + 1.2 * math.cos(t), -.153, cz + .58 * math.sin(t)) for t in np.linspace(0, 2 * pi, 50)], .009, 'trait', 4)
    for k in range(16): a = k * 2 * pi / 16 + .1; line((cx + .25 * math.cos(a), -.153, cz + .12 * math.sin(a)), (cx + 1.85 * math.cos(a), -.153, cz + .92 * math.sin(a)), .006, 'trait', 3)
    for _ in range(70):
        a, d = R.uniform(0, 2 * pi), math.sqrt(R.random()); x, z = cx + 1.75 * d * math.cos(a), cz + .86 * d * math.sin(a); t = R.uniform(0, pi); l = R.uniform(.06, .22); line((x - l * math.cos(t), -.152, z - l * .5 * math.sin(t)), (x + l * math.cos(t), -.152, z + l * .5 * math.sin(t)), .0035, 'trait', 3)
    SP = [(-2.05, 2.55), (-1.5, 2.5), (-1.15, 2.85), (-.75, 3.2), (-.2, 3.14), (.35, 2.95), (.8, 2.72), (1.3, 2.62), (2.05, 2.35)]; T = np.linspace(0, 8, 60); tube([(np.interp(t, range(9), [p[0] for p in SP]), -.156, np.interp(t, range(9), [p[1] for p in SP])) for t in T], .032, 'seineB', 6); ball(.42, -.17, 2.93, .06, 'planP', (1.7, .2, .7))
    for x, z in ((-1.35, 3.3), (-.9, 2.6), (-.35, 3.6), (.1, 2.45), (.5, 3.35), (1.0, 3.6), (1.35, 3.0), (.42, 2.93), (-.6, 3.05)): line((x, -.15, z), (x, -.22, z + .02), .006, 'iron', 4); ball(x, -.23, z + .02, .034, 'punaise')
    with G.at(1.72, -.153, 3.78): [line((0, 0, 0), (.18 * math.cos(a) * (1 if q % 2 else .6), 0, .18 * math.sin(a) * (1 if q % 2 else .6)), .008, 'trait', 3) for q, a in enumerate(np.linspace(pi / 4, 2 * pi + pi / 4, 9)[:-1])]
    # ---- le tableau d'enquête : trois suspects reliés d'un fil rouge
    bx(-6.55, -3.45, -.12, .02, 2.15, 3.95, 'dore', .03); bx(-6.42, -3.58, -.14, -.06, 2.28, 3.82, 'liege', .006); FP = [(-5.85, 3.2), (-5.0, 2.95), (-4.15, 3.25)]; [fiche_(x, z, .74, -.16, False) for x, z in FP]
    for a, b in zip(FP[:-1], FP[1:]): line((a[0], -.2, a[1] + .37), (b[0], -.2, b[1] + .37), .009, 'punaise', 4)
    for x, z in ((-6.15, 2.5), (-5.45, 2.45), (-4.55, 2.42), (-3.85, 2.52)): bx(x - .16, x + .16, -.155, -.145, z - .09, z + .09, 'affiche', .002); [bx(x - .12, x + .1, -.16, -.15, z + q * .045 - .05, z + q * .045 - .04, 'silh', 0) for q in range(3)]
    for x, n_ in ((-6.95, None), (-3.0, 'L1'), (2.55, 'L1'), (6.5, None)): D.applique(x, 3.1, -.16, 55, n_)
    fiche_(4.25, 3.1, 1.0); fiche_(5.3, 3.3, 1.0)
    cadran(6.75, -.1, 4.35, .42, 'dore', h=(8, 12)); 
    for s_ in (-1, 1):  # les deux drapeaux, sur leurs hampes croisées
        with G.at(s_ * 2.35, -.24, 4.15, ry=s_ * .55):
            line((0, 0, -.15), (0, 0, 1.15), .022, 'dore'); lathe(0, 0, 1.13, [(.03, 0), (.05, .05), (0, .16)], 'dore', 10)
            for k, m in enumerate(('drapB', 'drapW', 'drapR')):
                V = []; n_ = 8
                for i in range(n_ + 1):
                    for j in range(2): u = -s_ * (.02 + (k + i / n_) * .25); V.append((u, .05 * math.sin((k + i / n_) * 3.4), 1.08 - j * .56 - .05 * (k + i / n_)))
                G.add(V, [np.array([[2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2] for i in range(n_)])], m, True)
    with G.at(-6.85, -.05, 0): casier(-.2, 4, 7, .33, .32)
    with G.at(-5.1, -.05, 0): casier(0, 4, 5, .3, .3); [box(-.35 + q * .34, -.3, 1.82 + .02, .28, .34, R.uniform(.08, .2), R.choice(['book', 'affiche', 'cuirV']), .01, rz=R.uniform(-.15, .15)) for q in range(3)]
    S['block'] += [(-7.4, 4.9, .7), (-6.6, 4.9, .7), (-5.1, 4.9, .7)]
    # les archives, derrière les barreaux
    bx(4.75, 8.2, -.06, 0, 0, 3.0, 'rougeF', .02); [bx(x - .05, x + .05, -.5, 0, 0, 3.05, 'rougeB', .02) for x in (4.75, 5.9, 7.05, 8.2)]; bx(4.65, 8.3, -.56, 0, 3.05, 3.15, 'rougeB', .03)
    for q in range(6):
        z = .12 + q * .49; bx(4.8, 8.15, -.48, -.02, z - .04, z, 'chene', .01); x = 4.85
        while x < 8.05:
            if min(abs(x - v) for v in (5.9, 7.05)) < .09: x += .1; continue
            w = R.uniform(.05, .1); h_ = R.uniform(.28, .41)
            if R.random() < .93: box(x + w / 2, -.28, z + h_ / 2, w - .008, .3, h_, 'book', .008, ry=R.gauss(0, .03))
            x += w
    S['block'] += [(x, 4.85, .5) for x in (5.0, 5.9, 6.8, 7.7)]
# ---- les murs de côté
for s in (-1, 1):
    with G.at(s * 8.4, 0, 0, rz=-s * pi / 2):
        lambris(13.2, H, 'murJ', 'rougeB', 'rougeF', 1.5, pas=.9)
        if s < 0:
            montants(-6.2, .85, 5.05); door(-.4, 1.3, 2.55, 'chene', 'stone', True); [bx(-1.02, .22, -.11, -.05, z, z + .09, 'iron', .01) for z in (.45, 1.6)]; p = G.xf(np.array([[-.4, -.7, 0]]))[0]; S['exits']['rivoli'] = [p[0], p[1], 1.0]
            for x in (1.9, 3.7):
                bx(x - .5, x + .5, -.03, 0, 1.7, 3.5, 'jour', .005)
                for a, b, c, d in ((x - .62, x + .62, 1.58, 1.7), (x - .62, x + .62, 3.5, 3.66), (x - .62, x - .5, 1.58, 3.6), (x + .5, x + .62, 1.58, 3.6), (x - .035, x + .035, 1.7, 3.5)): bx(a, b, -.14, 0, c, d, 'rougeB', .02)
                [bx(x - .5, x + .5, -.08, 0, z - .02, z + .02, 'rougeB', .005) for z in (2.3, 2.9)]; bx(x - .75, x + .75, -.3, 0, 1.48, 1.58, 'rougeB', .02); D.rideau(x, 1.6, 1.15, 2.05, y=-.24); lamp_light(x, -.6, 2.5, None, 45, (1, .6, .25), .4)
            D.applique(.85, 2.7, -.18, 50); D.applique(-2.6, 2.7, -.14, 50); D.cadre(-4.2, 2.95, 1.3, .95, 'plan', -.08)
        else:
            montants(-5.05, 6.2)
            # la bibliothèque du mur de droite
            with G.at(-3.2, 0, 0):
                bx(-1.6, 1.6, -.06, 0, 0, 3.6, 'rougeF', .02); [bx(x - .05, x + .05, -.5, 0, 0, 3.65, 'rougeB', .02) for x in (-1.6, 0, 1.6)]; bx(-1.7, 1.7, -.56, 0, 3.65, 3.76, 'rougeB', .03)
                for q in range(7):
                    z = .12 + q * .5; bx(-1.55, 1.55, -.48, -.02, z - .04, z, 'chene', .01); x = -1.5
                    while x < 1.45:
                        if abs(x) < .09: x += .1; continue
                        w = R.uniform(.05, .1); h_ = R.uniform(.28, .42); (R.random() < .93) and box(x + w / 2, -.28, z + h_ / 2, w - .008, .3, h_, 'book', .008, ry=R.gauss(0, .03)); x += w
            D.applique(-1.2, 2.8, -.14, 50); D.applique(3.4, 2.8, -.14, 50); fiche_(1.7, 2.9, 1.05); fiche_(2.6, 2.75, .95); D.cadre(4.6, 2.95, 1.0, 1.2, 'toileB', -.08)
            S['block'] += [(8.0, y, .55) for y in (2.0, 2.9, 3.9, 4.6)]
# ---- la cellule : barreaux ronds, porte à serrure, bat-flanc
CX0, CX1, CY = 4.55, 8.35, .2
for q in np.arange(CX0, CX1 + .01, .27): line((q, CY, 0), (q, CY, 3.3), .034, 'iron', 9)
for z in (.12, 1.55, 3.12): bx(CX0 - .05, CX1, CY - .06, CY + .06, z, z + .09, 'iron', .012)
bx(CX0 - .07, CX0 + .07, CY - .07, CY + .07, 0, 3.4, 'iron', .015); [bx(x - .06, x + .06, CY - .075, CY + .075, 0, 3.3, 'iron', .012) for x in (5.9, 7.25)]
bx(5.92, 6.24, CY - .12, CY + .1, 1.42, 1.8, 'iron', .02); lathe(6.08, CY - .13, 1.55, [(.03, 0), (.06, .02), (.03, .04)], 'brass', 12); tube([(6.08 + .05 * math.cos(t), CY - .15, 1.38 + .09 * math.sin(t)) for t in np.linspace(0, 2 * pi, 16)], .01, 'brass', 5); line((6.08, CY - .15, 1.29), (6.08, CY - .15, 1.12), .012, 'brass', 5)
bx(6.9, 8.2, 2.6, 3.3, .42, .52, 'chene', .02) if False else None
S['block'] += [(x, CY, .15) for x in np.arange(4.6, 8.3, .35)]
# ---- le grand bureau du Sergent Médor
with G.at(.5, 1.6, 0):
    bx(-2.1, 2.1, -.42, .42, 0, 1.06, 'rougeB', .03); bx(-2.22, 2.22, -.54, .52, 1.06, 1.16, 'rougeF', .03); bx(-2.15, 2.15, -.48, .46, 0, .16, 'rougeF', .025); bx(-2.0, 2.0, -.4, .38, 1.158, 1.166, 'cuirV', .002)
    for x in (-1.55, -.52, .52, 1.55): bx(x - .43, x + .43, -.455, -.41, .26, .94, 'rougeF', .03); bx(x - .34, x + .34, -.475, -.44, .34, .86, 'rougeB', .035)
    for x in (-2.08, -1.035, 0, 1.035, 2.08): bx(x - .06, x + .06, -.48, -.4, .16, 1.06, 'rougeF', .02)
    with G.at(-.75, .02, 1.17):  # la machine à écrire
        bx(-.26, .26, -.2, .18, 0, .1, 'fondN', .03); bx(-.24, .24, -.02, .2, .1, .24, 'fondN', .05); line((-.34, .1, .28), (.34, .1, .28), .05, 'black', 14); ball(-.36, .1, .28, .045, 'brass'); ball(.36, .1, .28, .045, 'brass'); [ball(-.18 + j * .052, -.17 + i * .055, .115 + i * .022, .017, 'email') for i in range(3) for j in range(8)]; box(0, .15, .42, .36, .008, .28, 'paper', .001, rx=-.2); tube([(.12 * math.cos(t), -.03 + .0, .2 + .08 * math.sin(t)) for t in np.linspace(0, pi, 10)], .012, 'brass', 5)
    box(.12, -.05, 1.19, .74, .52, .05, 'rougeF', .012); [box(.12 + q * .185, -.05, 1.222, .35, .46, .025, 'paper', .008, ry=q * .05) for q in (-1, 1)]; [line((.12 + q * .185 - .12, -.22 + k * .055, 1.24), (.12 + q * .185 + .12, -.22 + k * .055, 1.24), .003, 'silh', 3) for q in (-1, 1) for k in range(7)]
    lathe(.78, .05, 1.17, [(.1, 0), (.11, .02), (.06, .09), (.02, .11), (.02, .14)], 'brass', 18); lathe(-1.35, .1, 1.17, [(.06, 0), (.065, .07), (.035, .1)], 'fondN', 14); line((-1.35, .1, 1.25), (-1.22, .18, 1.55), .009, 'email', 4)
    for x, n_ in ((1.75, 6), (1.3, 3), (-1.8, 4)): [box(x + R.uniform(-.02, .02), .05, 1.195 + k * .05, .4, .3, .045, R.choice(['cuirV', 'rougeB', 'affiche', 'book', 'toileB']), .006, rz=R.uniform(-.15, .15)) for k in range(n_)]
    D.bougie(-1.1, -.22, 1.17, .14, 8); lathe(-1.1, -.22, 1.17, [(.08, 0), (.085, .015), (.03, .03)], 'brass', 14)
S['block'] += [(x, 1.6, .52) for x in np.arange(-1.5, 2.6, .5)]; potplant(-.95, 2.45, 0, .27, 'leaf', None, 1.25)
# ---- le bureau de l'Inspecteur Truffe : lampe verte, dossier ouvert, tiroir entrouvert, cuir vert
with G.at(-4.6, -1.2, 0):
    bx(-1.22, 1.22, -.62, .62, .76, .85, 'rougeF', .03); bx(-1.1, 1.1, -.52, .52, .848, .856, 'cuirV', .002); [bx(s_ * .82 - .33, s_ * .82 + .33, -.55, .55, .06, .76, 'rougeB', .03) for s_ in (-1, 1)]; [bx(s_ * .82 - .37, s_ * .82 + .37, -.59, .59, 0, .1, 'rougeF', .02) for s_ in (-1, 1)]; bx(-.5, .5, .4, .46, .25, .76, 'rougeB', .015)
    for s_ in (-1, 1):
        for q in range(3):
            if s_ > 0 and q == 1: continue
            bx(s_ * .82 - .27, s_ * .82 + .27, -.585, -.54, .13 + q * .21, .31 + q * .21, 'rougeF', .015); tube([(s_ * .82 - .07, -.59, .24 + q * .21), (s_ * .82, -.625, .22 + q * .21), (s_ * .82 + .07, -.59, .24 + q * .21)], .011, 'brass', 6)
    bx(.55, 1.09, -.92, -.55, .34, .52, 'rougeF', .015); bx(.59, 1.05, -.88, -.55, .5, .525, 'fondN', .004); box(.82, -.72, .53, .36, .24, .012, 'paper', .002, rz=.15); box(.8, -.74, .545, .2, .12, .006, 'affiche', .001, rz=-.2)
    lathe(-.78, .22, .855, [(.14, 0), (.13, .03), (.04, .06), (.03, .3), (.05, .33)], 'brass', 20)
    with G.grp('L2'): lathe(-.78, .22, 1.17, [(.26, 0), (.25, .07), (.13, .17), (.05, .19)], 'vertL', 26, cap=False)
    ball(-.78, .22, 1.38, .035, 'brass'); lamp_light(-.78, .12, 1.12, 'L2', 110, (.7, 1, .7), .1)
    box(.12, -.08, .87, .6, .42, .02, 'chene', .005); [box(.12 + q * .15, -.08, .885, .28, .38, .012, 'paper', .003, ry=q * .04) for q in (-1, 1)]; [box(.72 + R.uniform(-.03, .03), .22, .88 + q * .045, .42, .3, .04, R.choice(['cuirV', 'rougeB', 'affiche', 'book']), .006, rz=R.uniform(-.2, .2)) for q in range(5)]; lathe(-.28, .3, .855, [(.05, 0), (.055, .05), (.03, .07)], 'fondN', 14); line((-.28, .3, .9), (-.16, .36, 1.18), .008, 'email', 4)
    with G.at(0, .95, 0): lathe(0, 0, .42, [(.21, 0), (.23, .03), (.2, .07), (0, .08)], 'rougeF', 24); [line((.09 * math.cos(a), .09 * math.sin(a), .42), (.2 * math.cos(a), .2 * math.sin(a), 0), .024, 'rougeB', 7) for a in np.linspace(.6, 2 * pi + .6, 5)[:-1]]; tube([(.165 * math.cos(t), .165 * math.sin(t), .16) for t in np.linspace(0, 2 * pi, 20)], .014, 'rougeB', 5)
S['block'] += [(-5.6, -1.2, .7), (-4.6, -1.2, .7), (-3.6, -1.2, .7)]; S['pts']['chaise0'] = [-4.6, -.25, 0, 3.142]
# ---- le poêle de fonte
with G.at(3.55, 4.25, 0):
    [tube([(.22 * math.cos(a), .22 * math.sin(a), .2), (.34 * math.cos(a), .34 * math.sin(a), .1), (.36 * math.cos(a), .36 * math.sin(a), 0)], .03, 'iron', 6) for a in np.linspace(.8, 2 * pi + .8, 5)[:-1]]; lathe(0, 0, .16, [(.34, 0), (.38, .05), (.34, .1), (.36, .35), (.33, .8), (.38, .86), (.36, .92), (.14, .98), (0, 1.0)], 'iron', 28); [lathe(0, 0, z, [(.37, 0), (.385, .02), (.37, .04)], 'brass', 28, cap=False) for z in (.32, .92)]
    bx(-.17, .17, -.4, -.3, .42, .74, 'iron', .02)
    with G.grp('L0'): bx(-.12, .12, -.412, -.395, .47, .69, 'feu', .01); ball(0, -.37, .56, .08, 'feu')
    [line((-.09 + q * .06, -.42, .46), (-.09 + q * .06, -.42, .7), .009, 'iron', 4) for q in range(4)]; lamp_light(0, -.75, .6, 'L0', 110, (1, .5, .2), .12); line((0, 0, 1.1), (0, 0, H), .095, 'iron', 16); [lathe(0, 0, z, [(.11, 0), (.11, .05)], 'iron', 16, cap=False) for z in (2.2, 3.4, 4.6)]
    lathe(.1, .02, 1.14, [(.1, 0), (.13, .06), (.11, .15), (.05, .2)], 'copper', 16)
S['block'].append((3.55, 4.25, .5))
# ---- le porte-manteau aux képis, le banc, le tapis
with G.at(-7.55, -4.6, 0):
    lathe(0, 0, 0, [(.26, 0), (.22, .05), (.05, .12), (.04, .9), (.055, 1.0), (.035, 1.85), (.07, 1.95), (0, 2.05)], 'rougeB', 14)
    for a in (0, 1.57, 3.14, 4.71): cx, cy = .26 * math.cos(a), .26 * math.sin(a); tube([(0, 0, 1.7), (cx * .7, cy * .7, 1.66), (cx, cy, 1.8)], .016, 'brass', 6); lathe(cx, cy, 1.78, [(.135, 0), (.125, .13), (.13, .16), (0, .17)], 'kepi', 18); lathe(cx, cy, 1.8, [(.137, 0), (.135, .045)], 'kepiR', 18, cap=False); blobs([(cx * 1.55, cy * 1.55, 1.785)], [(.18, .18, .02)], 'black')
    [tube([(.1 * q, -.12, 1.62), (.13 * q, -.2, 1.2), (.12 * q, -.2, .55)], [.06, .12, .15], 'kepi', 9) for q in (-1, 0, 1)]
S['block'].append((-7.55, -4.6, .35)); bench(-3.05, 4.75, 0) if 'bench' in globals() else None
with G.at(-3.05, 4.72, 0): bx(-.95, .95, -.22, .22, .42, .5, 'chene', .02); [bx(x - .06, x + .06, -.2, .2, 0, .42, 'rougeF', .015) for x in (-.8, .8)]; bx(-.95, .95, .16, .22, .55, 1.0, 'chene', .02)
S['block'].append((-3.05, 4.7, .75)); S['pts']['banc0'] = [-3.05, 4.7, 0]
with G.at(.6, -1.35, 0): bx(-2.45, 2.45, -1.15, 1.15, 0, .02, 'tapisR', .006); [bx(-2.37, 2.37, s * 1.06 - .025, s * 1.06 + .025, .018, .024, 'dore', .002) for s in (-1, 1)]; [bx(s * 2.35 - .025, s * 2.35 + .025, -1.06, 1.06, .018, .024, 'dore', .002) for s in (-1, 1)]; [lathe(0, 0, .02, [(q, 0), (q, .006), (q + w, .006), (q + w, 0)], m, 40, cap=False) for q, w, m in ((.42, .2, 'email'), (.68, .03, 'dore'), (.12, .1, 'dore'))]
potplant(7.5, -5.6, 0, .32, 'leaf', None, 1.2); crate(-7.2, -6.0, 0, .62, .2); [box(-7.2 + R.uniform(-.05, .05), -6.0, .66 + q * .05, .42, .32, .045, R.choice(['cuirV', 'book', 'affiche']), .006, rz=R.uniform(-.2, .2)) for q in range(5)]; S['block'] += [(-7.2, -6.0, .5), (7.5, -5.6, .4)]
# ---- le plafond de poutres et les suspensions
plafond(H, 'plaf', 'chene', (-6.4, -3.2, 0, 3.2, 6.4), y0=-9, e=.24, p=.42)
for x, y_, n in ((-3.4, -.6, 'L0'), (3.0, -.6, 'L1')): suspension(x, y_, 3.75, n, 380, H - .1)
S['walk'] += [[(-7.6, -6.6, 0), (7.6, -6.6, 0), (7.6, -.2, 0), (-7.6, -.2, 0)], [(-7.6, -.2, 0), (4.2, -.2, 0), (4.2, 4.4, 0), (-7.6, 4.4, 0)]]
S['pts'].update(start=[-7.2, -.4, 0], medor=[.6, .55, 0], bureau=[-4.6, -1.2, 0], cellule=[6.4, 2.6, 0])
go('commissariat', dict(pos=(0, -12.8, 4.5), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1', 'L2'], fog=('#c8843e', 12, 26, .1))
