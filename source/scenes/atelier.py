from inter import *
# l'horlogerie de Maître Tocante, place du Moulin : quarante-deux pendules, la grande horloge aux rouages apparents, le planétaire de laiton, l'établi, la cheminée,
# et au fond à droite la porte de l'atelier de Tesla avec sa serrure électrique
reset(61); std(); lampmat(); D.mats(); matieres_h(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
enduit('murT', '#c07a42', '#9c5a2c', '#5e3216'); enduit('plaf', '#8a5f3c', '#6c4528', '#3a2414'); M('fondN', '#1e1410', '#120c08', scale=3, bump=.1, var=.1, rough=.4)
bois('acajou', '#8e4a26', '#6a3018', '#3c1a0c', sc=.8, var=.14, ru=.42, us=.07); bois('acajouF', '#5e2c16', '#42200f', '#24100a', sc=.8, var=.12, ru=.42, us=.07)
M('parq', '#a4683a', '#744522', scale=1.5, bump=.5, var=.2, hue=.012, grain=(6, .6), rough=.34, dirt=('#3a2214', 1.1, .28)); M('tapisR', '#8a001c', '#520014', scale=3.2, bump=.4, var=.1, rough=.95); M('cuirR', '#8a2a1c', '#5e160e', scale=4, bump=.35, var=.1, rough=.45); M('nuitE', '#16224e', '#0e1636', scale=1.4, bump=.04, var=.2, rough=.35)
Glow('feu', '#ff7a1c', 9, .4, '#ffc04a'); Glow('voyant', '#5ab0ff', 14, .2, '#d8ecff'); Glow('nuitB', '#2f6ad0', 1.3, .25, '#6aa8ff'); Glow('luneG', '#ffe9b0', 3.2, .2, '#fff6d8'); Glow('labN', '#22407c', .75, .35, '#3a68b8'); M('labS', '#0a1020', rough=1, bump=0, var=0)
arealight(-1, -12, 9, 7, 640, (1, .74, .5), (0, 1, .6)); arealight(2, -3, 5.0, 5, 150, (1, .7, .46), (1, 2, 0)); arealight(-3.5, -4.5, 4.9, 3, 60, (1, .7, .46), (-4, 1, 0))
H = 5.4
parquet('parq', -8.4, 8.4, -6.6, 5)
def pots(*xs):
    for x in xs: bx(x - .13, x + .13, -.18, .05, 0, H, 'wood', .035)
# ---- le mur du fond
with G.at(0, 5, 0):
    lambris(12.8, H, 'murT', 'acajou', 'acajouF'); pots(-6.1, -4.95, -1.4, 5.0, 6.1)
    # la cheminée de pierre, son feu, la pendule de marbre et ses candélabres
    with G.at(-3.2, -.1, 0):
        for q in range(4): [bx(s * 1.02 - .24, s * 1.02 + .24, -.58, .1, q * .4 + .006, (q + 1) * .4 - .006, 'stone', .04) for s in (-1, 1)]
        ring(1.56, 1.32, .26, -.6, .1, 'stone', 0, 0, n=9); bx(-1.26, 1.26, -.55, .1, 1.58, 1.74, 'stone', .04); bx(-.8, .8, -.1, .1, 0, 1.4, 'fondN', 0); bx(-1.5, 1.5, -.78, .1, 1.74, 1.88, 'stone', .045); bx(-1.42, 1.42, -.7, .1, 1.88, 1.93, 'acajouF', .015); bx(-1.5, 1.5, -1.35, -.5, 0, .09, 'stoneD', .04)
        masonry(-1.0, 1.0, 1.93, H, -.3, 'stone', .6, .36, .2, core=False); bx(-1.0, 1.0, -.25, .1, 1.93, H, 'stoneD', .02)
        for q in range(5): tube([(-.52 + q * .1, -.62, .2 + .1 * (q % 2)), (.4 + q * .05, -.52, .22 + .1 * (q % 2))], .08, 'bark', 9)
        [line((x, -.72, .09), (x, -.72, .34), .025, 'iron', 6) for x in (-.55, .55)]; line((-.6, -.72, .24), (.6, -.72, .24), .02, 'iron', 6)
        with G.grp('L0'): blobs([(R.uniform(-.42, .42), -.6, .26 + R.uniform(0, .12)) for _ in range(16)], .12, 'feu'); [lathe(x, -.56, .32, [(.07 * h, 0), (.11 * h, .14 * h), (.07 * h, .4 * h), (0, .72 * h)], 'feu', 8) for x, h in ((-.32, .8), (-.1, 1.15), (.14, .95), (.34, .7))]
        lamp_light(0, -1.0, .75, 'L0', 300, (1, .5, .18), .3)
        # la pendule de cheminée : portique de marbre noir et colonnes dorées
        bx(-.38, .38, -.55, -.25, 1.93, 2.01, 'fondN', .015); [lathe(q * .28, -.4, 2.01, [(.05, 0), (.035, .04), (.035, .42), (.055, .46)], 'dore', 14) for q in (-1, 1)]; bx(-.38, .38, -.55, -.25, 2.47, 2.54, 'fondN', .015); cadran(0, -.45, 2.27, .17, 'dore'); lathe(0, -.4, 2.54, [(.1, 0), (.05, .04), (.09, .12), (0, .2)], 'dore', 16)
        for q in (-1, 1): lathe(q * .95, -.42, 1.93, [(.11, 0), (.1, .03), (.03, .07), (.03, .3), (.06, .34)], 'dore', 16); [tube([(q * .95, -.42, 2.2), (q * .95 + d * .11, -.42, 2.2), (q * .95 + d * .15, -.42, 2.3)], .014, 'dore', 6) for d in (-1, 1)]; [D.bougie(q * .95 + d * .15, -.42, 2.3 + (d == 0) * -.02, .13, 6) for d in (-1, 0, 1)]
        oeil(0, 3.55, .42, -.42)
    S['block'].append((-3.2, 4.2, 1.4))
    for x in (-5.5, -1.75, 5.5): D.applique(x, 2.7, -.14, 60)
    coucou(-5.5, 3.95, 1.0); regulateur(-1.02, 3.65, 1.0, a=-.12)
    # ---- la grande horloge : voûte de nuit étoilée, anneau d'heures doré, rouages apparents, lune
    GX, GZ, GR = 1.65, 3.45, 1.12
    with G.at(GX, 0, GZ, rx=pi / 2):
        lathe(0, 0, 0, [(GR * 1.2, 0), (GR * 1.24, .1), (GR * 1.16, .2), (GR * 1.08, .16)], 'acajouF', 64, cap=False); lathe(0, 0, .02, [(GR * 1.1, 0), (GR * 1.1, .05)], 'nuitE', 64)
        lathe(0, 0, .16, [(GR * .8, 0), (GR * .8, .03), (GR * 1.05, .03), (GR * 1.05, 0)], 'email', 64, cap=False); [lathe(0, 0, .15, [(q, 0), (q, .06), (q + .035, .06), (q + .035, 0)], 'dore', 64, cap=False) for q in (GR * .77, GR * 1.04)]
        for q in range(12): a = q * pi / 6; box(GR * .925 * math.sin(a), GR * .925 * math.cos(a), .2, .05 if q % 3 else .085, .2, .012, 'encre', .002, rz=-a)
        for q in range(60): a = q * pi / 30; ball(GR * 1.03 * math.sin(a), GR * 1.03 * math.cos(a), .205, .012, 'encre')
        for _ in range(46): a, d = R.uniform(0, 2 * pi), GR * .74 * math.sqrt(R.random()); ball(d * math.cos(a), d * math.sin(a), .075, R.uniform(.006, .014), 'luneG')
        ball(-.42, .4, .1, .15, 'luneG', (1, 1, .3)); ball(-.35, .43, .125, .13, 'nuitE', (1, 1, .3))
    engrenage(GX + .26, -.14, GZ - .22, .36, 20, 'brass', .05, .1); engrenage(GX - .24, -.13, GZ - .4, .22, 14, 'copper', .05, .2); engrenage(GX + .5, -.13, GZ + .3, .2, 13, 'copper', .05, .05); engrenage(GX - .02, -.12, GZ + .14, .16, 11, 'dore', .05)
    for a, L, w in ((2 * pi * (10 + 9 / 60) / 12, .56, .07), (2 * pi * 9 / 60, .92, .045)):
        with G.at(GX, -.27, GZ, rx=pi / 2): box(math.sin(a) * L * .42 * GR, math.cos(a) * L * .42 * GR, 0, w, L * GR, .02, 'dore', .006, rz=-a); lathe(math.sin(a) * L * .66 * GR, math.cos(a) * L * .66 * GR, -.01, [(w * .7, 0), (w * .7, .02), (w * 1.35, .02), (w * 1.35, 0)], 'dore', 18, cap=False)
    ball(GX, -.29, GZ, .07, 'dore'); balancier(GX, -.24, GZ - GR * 1.2, .52, .15, 'dore', .16); [bx(GX + q * 1.42 - .05, GX + q * 1.42 + .05, -.2, 0, GZ - 1.25, GZ + 1.25, 'acajouF', .03) for q in ()]
    # les pendules, à droite et à gauche de la grande
    regulateur(3.45, 3.75, 1.05, a=.14); coucou(4.35, 3.75, 1.05); oeil(3.5, 4.65, .17) if False else None; oeil(4.32, 4.68, .2); oeil(-.35, 4.5, .24); oeil(-.3, 2.75, .2); cadran(3.95, -.05, 2.3, .15, 'copper')
    # ---- l'établi : tours d'horloger, rouages, cloche de verre, lampe, montres
    with G.at(2.35, -.72, 0):
        bx(-2.3, 2.3, -.5, .5, .86, .97, 'acajou', .025); bx(-2.25, 2.25, -.48, -.42, .64, .86, 'acajouF', .015); [ball(-1.8 + q * .9, -.49, .75, .026, 'brass') for q in range(5)]; [lathe(x, y_, 0, [(.05, 0), (.07, .08), (.05, .2), (.08, .5), (.05, .74), (.09, .86)], 'acajouF', 14) for x in (-2.15, 0, 2.15) for y_ in (-.38, .38)]; bx(-2.1, 2.1, -.34, .38, .2, .26, 'acajouF', .015)
        engrenage(-1.55, .3, 1.36, .34, 18, 'brass', .05); engrenage(-1.02, .26, 1.2, .2, 12, 'copper', .05, .1); engrenage(-.75, .3, 1.5, .15, 10, 'dore', .04)
        # une pendule sous cloche, son mouvement à nu
        lathe(-.1, .05, .97, [(.24, 0), (.24, .05), (.2, .07)], 'fondN', 28); lathe(-.1, .05, 1.04, [(.2, 0), (.2, .42), (.14, .56), (0, .62)], 'glass', 28); cadran(-.1, .02, 1.34, .1, 'dore'); [lathe(-.1 + q * .1, .06, 1.04, [(.02, 0), (.015, .2)], 'dore', 8) for q in (-1, 1)]; balancier(-.1, .02, 1.24, .13, .035)
        lathe(1.0, .12, .97, [(.16, 0), (.14, .04), (.03, .08), (.03, .42)], 'brass', 18); lathe(1.0, .12, 1.36, [(.24, 0), (.22, .06), (.08, .18), (.04, .2)], 'verreV', 24, cap=False); lamp_light(1.0, .02, 1.36, None, 60, (1, .78, .44), .06)
        # le petit tour, les outils, les montres à gousset
        bx(.38, .72, -.12, .12, .97, 1.03, 'iron', .01); lathe(.42, 0, 1.03, [(.05, 0), (.05, .1)], 'brass', 12); line((.4, 0, 1.12), (.7, 0, 1.12), .018, 'brass', 8); [line((-.55 + q * .06, -.3, .985), (-.5 + q * .06, -.08, .985), .009, ('brass', 'woodR', 'iron')[q % 3], 5) for q in range(6)]
        for q in range(7): x = 1.35 + (q % 4) * .2; y_ = -.28 + (q // 4) * .24; lathe(x, y_, .97, [(.07, 0), (.075, .015), (.065, .025)], 'dore' if q % 2 else 'argent' if 'argent' in MATS else 'iron', 18); lathe(x, y_, .993, [(.055, 0), (.055, .004)], 'email', 18); tube([(x + .07 * math.cos(t), y_ + .1 + .03 * math.sin(t), .985) for t in np.linspace(0, 2 * pi, 10)], .006, 'dore', 4)
        for q in range(24): lathe(R.uniform(-.7, .4), R.uniform(-.4, .4), .97, [(R.uniform(.015, .05), 0), (.02, R.uniform(.01, .03))], R.choice(['brass', 'copper', 'dore', 'iron']), 12)
        for q in range(5): box(1.9, .15, 1.0 + q * .06, .36, .27, .055, 'book', .01, rz=R.uniform(-.25, .25))
        crate(-1.3, .02, .26, .42, .1, 'brass'); crate(1.3, .02, .26, .46, -.1); lathe(.2, .05, .26, [(.16, 0), (.2, .12), (.16, .3)], 'copper', 18)
        with G.at(-.3, -.85, 0): lathe(0, 0, 0, [(.05, 0), (.05, .5)], 'iron', 10); [tube([(0, 0, .12), (.2 * math.cos(a), .2 * math.sin(a), .08), (.24 * math.cos(a), .24 * math.sin(a), 0)], .02, 'iron', 6) for a in np.linspace(.4, 2 * pi + .4, 5)[:-1]]; lathe(0, 0, .5, [(.2, 0), (.22, .03), (.2, .08), (0, .09)], 'cuirR', 22)
    S['block'] += [(x, 4.3, .72) for x in (.4, 1.2, 2.0, 2.8, 3.6, 4.4)]
# ---- les murs de côté
for s in (-1, 1):
    with G.at(s * 6.6, .2, 0, rz=-s * 1.28):
        if s < 0:
            lambris(10.8, H, 'murT', 'acajou', 'acajouF'); pots(-5.0, -.4, 2.95, 4.9)
            door(-1.6, 1.2, 2.45, 'woodB', 'stone', True); p = G.xf(np.array([[-1.6, -.7, 0]]))[0]; S['exits']['butte'] = [p[0], p[1], 1.0]
            # la vitrine sur la place : fenêtre à petits carreaux, montres pendues, coffre-banquette
            bx(.55, 2.45, -.03, 0, 1.45, 3.2, 'nuitB', .005); [ball(x, -.03, z, r_, 'luneG', (1, .15, 1)) for x, z, r_ in ((1.0, 2.0, .06), (1.9, 1.75, .05), (2.15, 2.5, .035))]
            for a, b, c, d in ((.42, 2.58, 1.33, 1.45), (.42, 2.58, 3.2, 3.33), (.42, .55, 1.33, 3.33), (2.45, 2.58, 1.33, 3.33), (1.46, 1.54, 1.45, 3.2)): bx(a, b, -.13, 0, c, d, 'acajouF', .015)
            [bx(.55, 2.45, -.07, 0, z - .02, z + .02, 'acajouF', .005) for z in (1.88, 2.32, 2.76)]; [bx(x - .02, x + .02, -.07, 0, 1.45, 3.2, 'acajouF', .005) for x in (1.0, 2.0)]; bx(.3, 2.7, -.36, 0, 1.24, 1.33, 'acajou', .02); D.rideau(1.5, 1.33, 1.95, 2.0, y=-.3)
            for q in range(4): x = .85 + q * .44; lathe(x, -.2, 1.33, [(.07, 0), (.02, .03), (.02, .16)], 'dore', 12); cadran(x, -.2, 1.56, .075, 'dore')
            bx(.45, 2.55, -.85, -.1, 0, .46, 'acajou', .04); [bx(.62 + q * .64, 1.14 + q * .64, -.875, -.84, .1, .4, 'acajouF', .02) for q in range(3)]; bx(.5, 2.5, -.8, -.12, .46, .6, 'cuirR', .06); [ball(.7 + q * .32, -.46, .602, .02, 'brass') for q in range(6)]
            p = G.xf(np.array([[.9, -.5, 0], [2.1, -.5, 0]])); S['block'] += [(q[0], q[1], .62) for q in p]
            coucou(-3.3, 3.4, 1.05); regulateur(-4.25, 3.2, 1.0); oeil(-2.55, 4.4, .22); oeil(.05, 3.95, .2); D.applique(.05, 2.7, -.14, 50); oeil(3.9, 4.4, .25)
            bx(3.2, 4.7, -.45, 0, 0, .95, 'acajou', .03); [bx(3.28 + q * .7, 3.92 + q * .7, -.48, -.44, .14, .82, 'acajouF', .025) for q in range(2)]; bx(3.15, 4.75, -.5, 0, .95, 1.03, 'acajouF', .02); bx(3.25, 4.65, -.06, 0, 1.03, 3.1, 'cuirR', .01); [bx(x - .04, x + .04, -.4, 0, 1.03, 3.15, 'acajou', .015) for x in (3.24, 4.66)]; bx(3.12, 4.78, -.48, 0, 3.15, 3.28, 'acajou', .035); plate([(3.2, 3.28), (4.7, 3.28), (4.35, 3.45), (3.95, 3.58), (3.55, 3.45)], -.38, 0, 'acajou')
            for q in range(4):
                z = 1.05 + q * .52; bx(3.26, 4.64, -.36, -.02, z - .03, z, 'acajouF', .008)
                for i in range(5):
                    x = 3.42 + i * .27; k = R.random()
                    if k < .5: lathe(x, -.2, z, [(.06, 0), (.02, .03), (.02, .12)], 'dore', 12); cadran(x, -.2, z + .21, .085, 'dore')
                    elif k < .75: bx(x - .09, x + .09, -.3, -.12, z, z + .3, 'acajou', .015); plate([(x - .11, z + .3), (x + .11, z + .3), (x, z + .4)], -.31, -.1, 'acajouF'); cadran(x, -.3, z + .19, .065)
                    else: lathe(x, -.2, z, [(.09, 0), (.09, .02)], 'fondN', 16); lathe(x, -.2, z + .02, [(.075, 0), (.075, .2), (0, .3)], 'glass', 16); cadran(x, -.21, z + .15, .05, 'dore')
            lamp_light(3.9, -.7, 2.9, None, 40, (1, .76, .46), .2); p = G.xf(np.array([[3.4, -.3, 0], [4.4, -.3, 0]])); S['block'] += [(q[0], q[1], .55) for q in p]
            D.etagere(3.1, 4.7, 1.45, 2, .42, 0, .3, 'mix', 3) if False else None
        else:
            # le même mur que le côté gauche de la chambre de Tesla, vu de la boutique : sa fenêtre au fond, son arche de pierre, sa porte, la serrure électrique
            lambris(10.8, H, 'murT', 'acajou', 'acajouF'); pots(-5.0, -1.25, 1.35, 4.6)
            bx(-3.7, -2.3, -.02, 0, 1.55, 3.15, 'labN', .003)
            for a, b, c, d in ((-3.82, -2.18, 1.43, 1.55), (-3.82, -2.18, 3.15, 3.27), (-3.82, -3.7, 1.43, 3.27), (-2.3, -2.18, 1.43, 3.27), (-3.05, -2.95, 1.55, 3.15)): bx(a, b, -.13, 0, c, d, 'woodB', .015)
            bx(-3.7, -2.3, -.08, 0, 2.6, 2.65, 'woodB', .006); bx(-3.95, -2.05, -.32, 0, 1.34, 1.43, 'woodL', .015); [plate([(cx - .28, 1.55), (cx + .05, 1.55), (cx - .1, 1.95), (cx - .28, 2.1)], -.028, -.021, 'labS') for cx in (-2.05,)]; plate([(-3.45, 1.55), (-3.15, 1.55), (-3.15, 2.5), (-3.05, 2.55), (-3.05, 2.68), (-3.55, 2.68), (-3.55, 2.55), (-3.45, 2.5)], -.028, -.021, 'labS')
            for q, x in enumerate((-3.7, -3.3, -2.75, -2.35)): lathe(x, -.2, 1.43, [(.06, 0), (.02, .03), (.02, .12)], 'dore', 12); cadran(x, -.2, 1.63, .07 + .015 * (q % 2), 'dore')
            lamp_light(-3.0, -.6, 2.4, None, 26, (.4, .6, 1), .4)
            door(.15, 1.3, 2.55, 'woodG', 'stone', False); [bx(-.5, .8, -.11, -.05, z, z + .1, 'copper', .01) for z in (.45, 1.62)]
            bx(-.98, -.6, -.22, -.05, .98, 1.56, 'copper', .025); bx(-.93, -.65, -.235, -.2, 1.03, 1.51, 'fondN', .01); XV = -.79
            with G.grp('L1'):
                ball(XV, -.24, 1.18, .058, 'voyant'); [ball(XV - .08 + q * .08, -.24, 1.37, .02, 'voyant') for q in range(3)]; [bx(XV - .12, XV + .12, -.242, -.232, z, z + .018, 'voyant', .002) for z in (1.06, 1.46)]
            lamp_light(XV, -.55, 1.26, 'L1', 85, (.35, .62, 1), .06); p = G.xf(np.array([[XV, -.26, 1.26]]))[0]; S['pts']['serrure'] = [p[0], p[1], p[2]]
            for q in range(3): tube([(XV - .07 + q * .07, -.12, 1.56), (XV - .05 + q * .06, -.12, 2.5), (XV - .12 + q * .08, -.12, 3.3), (XV - .12 + q * .08, -.12, H - .4)], .018, ('black', 'copper', 'black')[q], 6)
            p = G.xf(np.array([[.15, -.95, 0]]))[0]; S['pts']['porte'] = [p[0], p[1], 0]
            D.applique(-1.75, 2.75, -.14, 50); coucou(-4.4, 3.2, .95); oeil(-3.0, 3.95, .27); oeil(-2.05, 4.3, .19); oeil(.2, 3.75, .3); oeil(-.65, 4.45, .17); oeil(1.0, 4.45, .18)
            # les comtoises, à la suite de la porte
            comtoise(1.95, -.34, 0, 1.14); comtoise(2.95, -.34, 0, 1.02, ('woodL', 'woodR'), -.1); comtoise(3.95, -.34, 0, 1.16, ('acajouF', 'acajou'), .12); D.applique(1.35, 2.75, -.2, 50); oeil(2.4, 4.35, .24); oeil(3.45, 4.4, .2)
            p = G.xf(np.array([[1.95, -.3, 0], [2.95, -.3, 0], [3.95, -.3, 0]])); S['block'] += [(q[0], q[1], .58) for q in p]
# ---- le plafond, et le planétaire de laiton suspendu
plafond(H, 'plaf', 'wood', np.arange(-8, 8.1, 2.0))
OX, OY, OZ = 0, .9, 4.12
line((OX, OY, H), (OX, OY, OZ + .1), .02, 'brass', 8); ball(OX, OY, OZ, .17, 'luneG'); lamp_light(OX, OY, OZ - .3, None, 230, (1, .76, .42), .2)
for (r_, tx, ty, m, pl, pr, a) in ((.42, .25, .1, 'dore', 'copper', .05, .8), (.66, -.2, .2, 'brass', 'verreB', .075, 3.6), (.92, .18, -.24, 'dore', 'verreV', .07, 5.4), (1.2, -.12, -.1, 'brass', 'toileA', .11, 2.4)):
    f = lambda t: (OX + r_ * math.cos(t), OY + r_ * math.sin(t), OZ + r_ * (tx * math.cos(t) + ty * math.sin(t))); tube([f(t) for t in np.linspace(0, 2 * pi, 60)], .013, m, 6); ball(*f(a), pr, pl); (r_ > 1) and tube([(f(a)[0] + .19 * math.cos(t), f(a)[1] + .19 * math.sin(t), f(a)[2] + .05 * math.cos(t)) for t in np.linspace(0, 2 * pi, 26)], .013, 'dore', 5)
for a in np.linspace(0, 2 * pi, 4)[:-1]: line((OX, OY, OZ + .75), (OX + 1.2 * math.cos(a), OY + 1.2 * math.sin(a), OZ + 1.2 * (-.12 * math.cos(a) - .1 * math.sin(a))), .006, 'brass', 4)
engrenage(3.75, 2.2, 4.75, .5, 20, 'brass', .08, .1); engrenage(4.52, 2.25, 4.42, .32, 14, 'copper', .08, .24); [line((x, 2.2, H), (x, 2.2, z), .022, 'iron', 6) for x, z in ((3.75, 4.75), (4.52, 4.42))]
# ---- le tapis, le fauteuil devant le feu et son repose-pieds
with G.at(0, -.9, 0): bx(-2.7, 2.7, -1.75, 1.75, 0, .02, 'tapisR', .006); [bx(-2.62, 2.62, s * 1.66 - .03, s * 1.66 + .03, .018, .024, 'dore', .002) for s in (-1, 1)]; [bx(s * 2.6 - .03, s * 2.6 + .03, -1.66, 1.66, .018, .024, 'dore', .002) for s in (-1, 1)]; [lathe(0, 0, .02, [(q, 0), (q, .006), (q + w, .006), (q + w, 0)], m, 48, cap=False) for q, w, m in ((.95, .05, 'dore'), (.62, .22, 'email'), (.2, .08, 'dore'))]; [box(.73 * math.sin(a), .73 * math.cos(a), .028, .05, .14, .004, 'encre', 0, rz=-a) for a in np.linspace(0, 2 * pi, 13)[:-1]]
with G.at(-2.75, 2.45, 0, rz=pi + .55):
    [lathe(x, y, 0, [(.03, 0), (.05, .1), (.04, .16)], 'acajouF', 10) for x in (-.42, .42) for y in (-.36, .36)]; bx(-.52, .52, -.45, .45, .16, .42, 'cuirR', .08); bx(-.42, .42, -.44, .3, .4, .56, 'cuirR', .08); bx(-.52, .52, .28, .5, .3, 1.35, 'cuirR', .1); [bx(s * .5 - .11, s * .5 + .11, -.45, .42, .3, .74, 'cuirR', .09) for s in (-1, 1)]; [ball(x, .27, z, .02, 'brass') for x in (-.28, 0, .28) for z in (.75, 1.0, 1.2)]
S['block'].append((-2.75, 2.45, .72))
# ---- la table de réparation : une montre ouverte sous la loupe, chandelier
with G.at(3.2, -1.75, 0):
    lathe(0, 0, 0, [(.36, 0), (.3, .06), (.08, .12), (.06, .4), (.1, .55), (.07, .68), (.16, .74)], 'acajouF', 22); lathe(0, 0, .74, [(.74, 0), (.77, .03), (.74, .06)], 'acajou', 40); lathe(0, 0, .8, [(.6, 0), (.6, .006)], 'verreV', 40)
    lathe(-.12, -.15, .81, [(.17, 0), (.18, .03), (.16, .05)], 'dore', 28); lathe(-.12, -.15, .85, [(.15, 0), (.15, .006)], 'fondN', 28); [lathe(-.12 + a, -.15 + b, .86, [(r_, 0), (r_, .012)], m, 14) for a, b, r_, m in ((-.05, .03, .05, 'dore'), (.05, .04, .035, 'copper'), (.03, -.05, .045, 'brass'), (-.06, -.06, .03, 'dore'))]
    lathe(.22, .2, .81, [(.08, 0), (.02, .03), (.02, .32)], 'brass', 12); tube([(.22, .2, 1.1), (.08, .02, 1.2), (-.08, -.1, 1.14)], .012, 'brass', 6); tube([(-.12 + .1 * math.cos(t), -.15 + .1 * math.sin(t), 1.1) for t in np.linspace(0, 2 * pi, 24)], .013, 'brass', 6)
    D.bougie(.42, -.12, .81, .16, 14); lathe(.42, -.12, .81, [(.08, 0), (.09, .015), (.03, .03)], 'brass', 14); box(-.35, .32, .83, .3, .22, .04, 'book', .008, rz=.4)
chair(4.15, -1.65, rz=-1.6); chair(2.75, -2.75, rz=2.7); S['block'] += [(3.2, -1.75, .85), (4.15, -1.65, .4)]
# ---- la vitrine basse au premier plan, un globe céleste, une caisse de pendules à livrer
crate(-5.1, -4.2, 0, .85, .15); crate(-4.25, -4.55, 0, .6, -.2); S['block'] += [(-5.1, -4.2, .62), (-4.25, -4.55, .45)]
with G.at(-5.1, -4.2, .87, rz=.25): bx(-.2, .2, -.14, .14, 0, .44, 'acajou', .025); plate([(-.25, .44), (.25, .44), (0, .62)], -.17, .17, 'acajouF'); cadran(0, -.14, .27, .13, 'dore'); ball(0, 0, .65, .03, 'dore')
comt = None
with G.at(5.2, -4.2, 0):
    lathe(0, 0, 0, [(.34, 0), (.12, .06), (.06, .16), (.06, .5), (.1, .58)], 'acajou', 20); ball(0, 0, 1.02, .4, 'nuitE'); [ball(.405 * math.cos(a) * math.cos(e), .405 * math.sin(a) * math.cos(e), 1.02 + .405 * math.sin(e), .012, 'dore') for a, e in [(R.uniform(pi, 2 * pi), R.uniform(-1, 1.2)) for _ in range(50)]]; tube([(.46 * math.sin(t), -.03, 1.02 - .46 * math.cos(t)) for t in np.linspace(0, 2 * pi, 40)], .02, 'dore', 7); tube([(.5 * math.cos(t), .5 * math.sin(t), 1.02) for t in np.linspace(0, 2 * pi, 40)], .024, 'acajouF', 7)
S['block'].append((5.2, -4.2, .55))
S['walk'] += [[(-4.4, -5.6, 0), (4.4, -5.6, 0), (5.6, 0, 0), (-5.6, 0, 0)], [(-5.6, 0, 0), (5.6, 0, 0), (5.9, 3.6, 0), (-5.9, 3.6, 0)]]
S['pts'].update(start=[-3.9, -.9, 0], mere=[1.6, 1.9, 0], coffre=[-4.6, 3.6, 0])
go('atelier', dict(pos=(0, -12.4, 4.4), look=(0, 1.8, 2.0), fov=40), ['L0', 'L1'], fog=('#c8843e', 11, 24, .1))
