from cave import *
# le labo secret de Tesla, sous les catacombes : la même pierre voûtée, sa petite bobine et ses arcs bleus, la dynamo, le bureau au journal, le grand plan de la tour, tableaux, étagères, câbles
reset(77); std(); lampmat(); D.mats(); matieres(); S = G.sem
sky('#06080c', '#080c12', '#0a1016', strength=.03, clouds=('#000000', 0))
M('papierT', '#eadcb4', '#cdb684', scale=1.1, bump=.12, var=.03, dirt=('#8a6a3a', .8, .3)); M('encre', '#26304a', rough=.9, bump=0, var=0); M('encreR', '#a8301e', rough=.9, bump=0, var=0)
M('tableau', '#20342e', '#16241f', scale=2.2, bump=.1, var=.05, rough=.7, dirt=('#4a5c54', 1.3, .3)); M('craie', '#e8e6dc', rough=.9, bump=0, var=0)
M('cuivreV', '#c8683a', '#8a3c1e', metal=.7, rough=.28, var=.12, scale=3, bump=.1); M('caout', '#1c1a20', '#100e14', rough=.35, scale=3, bump=.1, var=.1); M('fonte', '#2c4038', '#1a2822', scale=3, bump=.3, var=.1, metal=.4, rough=.45); M('tapisR', '#7c0420', '#4a0216', scale=3.2, bump=.4, var=.1, rough=.95)
Glow('arc', '#6ab4ff', 15, .25, '#d8ecff'); Glow('ampoule', '#ffc870', 9, .2, '#ffe9b0'); Glow('tubeB', '#4aa8ff', 5, .15, '#a0dcff')
arealight(0, -13.2, 4.6, 5, 430, (1, .8, .58), (0, 2, 1.6)); arealight(0, -2, 5.6, 6, 120, (1, .82, .62), (0, 2, 0))
paving(-8.6, 8.6, -9.6, 6.1, 0, 1.05, .74, 'dalleC'); bx(-9, 9, -10, 6.2, -.9, -.12, 'joint')
YE = .35
salle(y0=-14, porte=None, portG=(YE, .95, 2.55)); doubleaux((-3.2, 2.35))
# ---- le mur du fond : le grand plan de la tour, deux tableaux noirs, deux lampes
with G.at(0, 5.86, 0):
    bx(-2.0, 2.0, -.1, 0, 1.05, 4.75, 'woodL', .03); bx(-1.86, 1.86, -.125, -.09, 1.2, 4.6, 'papierT', .006); y = -.135
    for s in (-1, 1):
        P = [(s * (1.02 * math.exp(-1.95 * t) - .02 * t + .02), y, 1.5 + 2.35 * t) for t in np.linspace(0, 1, 16)]; tube(P, .02, 'encre', 5); P2 = [(p[0] * .62 if t < 3 else p[0] * .55, y, p[2]) for t, p in enumerate(P)]; tube(P2[:9], .011, 'encre', 4)
        for k in range(15): a, b = P[k], P[k + 1]; line((a[0], y, a[2]), (-b[0] if k > 6 else P2[k + 1][0], y, b[2]), .006, 'encre', 3)
    for z, w in ((1.95, .62), (2.42, .4), (2.9, .22)): line((-w - .08, y, z), (w + .08, y, z), .02, 'encre', 4)
    tube([(.42 * math.cos(t), y, 1.5 + .4 * math.sin(t)) for t in np.linspace(0, pi, 12)], .012, 'encre', 4); ball(0, y, 3.95, .075, 'encreR', (1, .3, 1)); line((-1.5, y, 1.5), (1.5, y, 1.5), .012, 'encre', 4)
    for k in range(9):
        t = -.25 + (pi + .5) * k / 8; q = [(.14 * math.cos(t), 3.95 + .14 * math.sin(t)), (.45 * math.cos(t) + .05, 3.95 + .32 * math.sin(t)), (.62 * math.cos(t) - .05, 3.95 + .36 * math.sin(t)), (1.25 * math.cos(t), 3.95 + .52 * math.sin(t))]; tube([(a, y, b) for a, b in q], .012, 'encreR', 4)
    for s in (-1, 1): [bx(s * 1.35 + q * .16 - .06, s * 1.35 + q * .16 + .06, y - .004, y + .01, 1.5, 1.5 + h, 'encre', 0) for q, h in ((-1, .22), (0, .34), (1, .18))]
    text('PROJET LUTÈCE', 0, y, 1.3, .17, 'encre', ext=.003)
    def ecrit(x0, x1, z0, z1, seed):
        r = random.Random(seed); z = z1 - .16
        while z > z0 + .12:
            x = x0 + .14 + r.uniform(0, .12); fin = x1 - r.uniform(.12, (x1 - x0) * .5)
            while x < fin: w = r.uniform(.12, .34); n = max(4, int(w / .03)); tube([(x + q * w / n, -.075, z + (.034 if q % 2 else -.022) * r.uniform(.35, 1.25)) for q in range(n + 1)], .0062, 'craie', 3); x += w + .07
            z -= .19
    for x0, x1, sd in ((-5.5, -3.0, 5), (3.0, 5.5, 8)):
        bx(x0, x1, -.065, 0, 1.6, 3.3, 'tableau', .008); [bx(a, b, -.1, 0, c, d, 'woodL', .012) for a, b, c, d in ((x0 - .08, x1 + .08, 1.52, 1.6), (x0 - .08, x1 + .08, 3.3, 3.38), (x0 - .08, x0, 1.6, 3.3), (x1, x1 + .08, 1.6, 3.3))]
        if sd == 5: ecrit(x0, x1, 1.6, 3.3, sd)
        else:
            ecrit(x0, x0 + 1.2, 1.6, 3.3, sd); cx, cz = 4.75, 2.45
            for q in range(4): tube([(cx + (.14 + q * .13) * math.cos(t), -.075, cz + (.14 + q * .13) * math.sin(t)) for t in np.linspace(.3, 2 * pi - .3, 26)], .008, 'craie', 4)
            line((cx - .7, -.075, cz), (cx + .7, -.075, cz), .008, 'craie', 4)
    for s in (-1, 1): lanterneM(s * 2.48, 2.55, -.06, 'L0', 200, 1.15)
# ---- à gauche l'escalier qui remonte aux catacombes, à droite les étagères
with G.at(-A_ + .12, 0, 0, rz=pi / 2):
    ring(1.9, 2.75, .34, -.35, .25, 'pierreO', YE, 0, n=11); [bx(YE - .95, YE + .95, .05 + q * .3, .4 + q * .3, 0, (q + 1) * .2, 'dalleC', .03) for q in range(11)]
    for s in (-1, 1): bx(YE + s * 1.1 - .12, YE + s * 1.1 + .12, .1, 3.9, 0, 5, 'pierreF', .03); line((YE + s * .88, .1, .95), (YE + s * .88, 3.3, 3.1), .028, 'iron', 7)
    bx(YE - 1.2, YE + 1.2, 3.8, 4, 0, 5, 'joint', 0); lamp_light(YE, 2.2, 3.0, 'L0', 110, (1, .66, .32), .15); lanterneM(YE + 1.42, 1.75, -.18, 'L0', 230, 1.2)
    p = G.xf(np.array([[YE, -.6, 0]]))[0]; S['exits']['cata'] = [p[0], p[1], 1.2]
    D.etagere(3.0, 5.4, .5, 5, .55, 0, .38, 'mix', 21); D.cadre(-2.5, 1.7, 1.1, .8, 'plan', -.1)
with G.at(A_ - .12, 0, 0, rz=-pi / 2):
    D.etagere(-1.9, 1.5, .4, 5, .58, 0, .42, 'bocal', 9); D.etagere(-5.0, -3.0, .4, 5, .58, 0, .4, 'livre', 14); D.cadre(3.6, 1.8, 1.2, .9, 'plan', -.1); D.cadre(5.1, 1.75, .8, 1.0, 'toileB', -.1)
S['block'] += [(7.9, y, .6) for y in (-1.4, -.4, .6, 1.6, 3.4, 4.4)] + [(-7.8, y, .55) for y in (3.4, 4.6)]
# ---- la bobine d'essai et ses arcs
KX, KY = 4.6, 2.7
with G.at(KX, KY, 0):
    lathe(0, 0, 0, [(1.02, 0), (1.05, .05), (1.05, .3), (.98, .36), (0, .36)], 'woodL', 40); [lathe(0, 0, z, [(1.055, 0), (1.055, .05)], 'iron', 40, cap=False) for z in (.05, .25)]
    lathe(0, 0, .36, [(.7, 0), (.72, .04), (.66, .12), (.5, .14)], 'caout', 36); [tube([((.62 + q * .06) * math.cos(t), (.62 + q * .06) * math.sin(t), .56 + q * .08) for t in np.linspace(0, 2 * pi, 40)], .032, 'cuivreV', 8) for q in range(4)]; [line((.8 * math.cos(a), .8 * math.sin(a), .36), (.8 * math.cos(a), .8 * math.sin(a), .92), .03, 'caout', 8) for a in np.linspace(0, 2 * pi, 7)[:-1]]
    cyl(0, 0, .45, .3, 1.75, 'wood', 28); [lathe(0, 0, .52 + q * .052, [(.315, 0), (.335, .01), (.342, .024), (.335, .04), (.315, .048)], 'cuivreV', 36, cap=False) for q in range(32)]
    lathe(0, 0, 2.18, [(.34, 0), (.34, .04), (.1, .08), (.07, .3)], 'caout', 28); lathe(0, 0, 2.42, [(.1, 0), (.42, .01), (.56, .08), (.6, .17), (.56, .26), (.42, .33), (.1, .34)], 'brass', 44)
    with G.grp('L1'):
        r_ = random.Random(4)
        for a in range(11):
            t = a * 2 * pi / 11 + .2; el = r_.uniform(-.35, .75); p = np.array([.58 * math.cos(t), .58 * math.sin(t), 2.6]); d = np.array([math.cos(t) * math.cos(el), math.sin(t) * math.cos(el), math.sin(el)]); P = [p]
            for q in range(8): p = p + d * .13 + np.array([r_.gauss(0, .055) for _ in range(3)]); P.append(p)
            tube(P, list(np.linspace(.019, .003, 9)), 'arc', 5)
            if a % 2: k = P[4]; P2 = [k] + [k + d * .1 * j + np.array([r_.gauss(0, .06) for _ in range(3)]) for j in range(1, 5)]; tube(P2, list(np.linspace(.011, .002, 5)), 'arc', 4)
        lamp_light(0, -.3, 3.0, 'L1', 620, (.36, .6, 1), .35)
S['block'].append((KX, KY, 1.15))
# ---- la dynamo : bâti de fonte, roue, courroie, bornes
with G.at(-5.2, 3.5, 0, rz=.12):
    bx(-1.1, 1.1, -.6, .6, 0, .22, 'fonte', .04); bx(-.95, .95, -.5, .5, .22, .34, 'woodR', .02)
    for s in (-1, 1): bx(s * .8 - .13, s * .8 + .13, -.4, .4, .34, 1.5, 'fonte', .06)
    bx(-.95, .95, -.42, .42, 1.42, 1.68, 'fonte', .08)
    with G.at(0, 0, .92, ry=pi / 2): lathe(0, 0, -.62, [(.36, 0), (.42, .06), (.42, 1.18), (.36, 1.24)], 'cuivreV', 32); [lathe(0, 0, z, [(.44, 0), (.44, .06)], 'brass', 32, cap=False) for z in (-.5, 0, .44)]; lathe(0, 0, -1.25, [(.07, 0), (.07, 2.5)], 'iron', 14)
    with G.at(1.32, 0, .92, ry=pi / 2):
        tube([(.58 * math.cos(t), .58 * math.sin(t), 0) for t in np.linspace(0, 2 * pi, 40)], .07, 'fonte', 9); [line((0, 0, 0), (.55 * math.cos(a), .55 * math.sin(a), 0), .035, 'fonte', 6) for a in np.linspace(0, 2 * pi, 7)[:-1]]; lathe(0, 0, -.08, [(.12, 0), (.12, .16)], 'brass', 16)
    for q in range(3): x = -.5 + q * .5; lathe(x, -.1, 1.68, [(.07, 0), (.08, .04), (.03, .07), (.03, .16), (.05, .2)], 'brass', 14)
    with G.at(.0, -.43, 1.56, rx=pi / 2): lathe(0, 0, 0, [(.13, 0), (.14, .03), (.12, .05)], 'brass', 22); lathe(0, 0, .05, [(.11, 0), (.11, .004)], 'papierT', 22); line((0, 0, .06), (.05, .06, .06), .007, 'encreR', 4)
S['block'] += [(-6.0, 3.4, .7), (-5.2, 3.5, .8), (-4.3, 3.6, .7)]
# ---- le bureau au journal
with G.at(-3.0, 1.1, 0, rz=.08):
    bx(-1.15, 1.15, -.52, .52, .8, .89, 'woodR', .025); [bx(s * .8 - .28, s * .8 + .28, -.46, .46, 0, .8, 'woodR', .025) for s in (-1, 1)]
    for s in (-1, 1): [(bx(s * .8 - .22, s * .8 + .22, -.485, -.46, .08 + q * .24, .28 + q * .24, 'woodR', .012), ball(s * .8, -.5, .18 + q * .24, .024, 'brass')) for q in range(3)]
    with G.at(.05, -.06, .89, rz=.08):
        bx(-.42, .42, -.28, .28, 0, .02, 'woodG', .005)
        for s in (-1, 1): box(s * .2, 0, .045, .39, .52, .05, 'papierT', .012, ry=s * .07); [line((s * .2 - .14, -.18 + q * .06, .078), (s * .2 + .14, -.18 + q * .06, .078), .0035, 'encre', 3) for q in range(7)]
        line((.0, .27, .07), (.03, -.36, .075), .012, 'encreR', 4)
    lampe_huile(-.82, .2, .89, 'L0', 170, 1.2); lathe(.8, .22, .89, [(.05, 0), (.055, .05), (.03, .08)], 'caout', 14); line((.8, .22, .94), (.93, .3, 1.24), .008, 'clothW', 4)
    [box(.78 + R.uniform(-.1, .1), -.18 + R.uniform(-.08, .08), .895 + q * .004, .3, .22, .003, 'paper', .001, rz=R.uniform(-.6, .6)) for q in range(5)]; lathe(-.45, .3, .89, [(.05, 0), (.055, .12), (.05, .12), (.045, .02)], 'tasse' if 'tasse' in MATS else 'clothB', 14)
    chair(0, .9, rz=pi)
S['block'] += [(-3.8, 1.05, .6), (-3.0, 1.1, .6), (-2.2, 1.2, .6)]
with G.at(-3.0, .2, 0): bx(-1.9, 1.9, -1.3, 1.3, 0, .018, 'tapisR', .005); [bx(-1.82, 1.82, s * 1.22 - .02, s * 1.22 + .02, .016, .022, 'dore', .002) for s in (-1, 1)]; [bx(s * 1.82 - .02, s * 1.82 + .02, -1.22, 1.22, .016, .022, 'dore', .002) for s in (-1, 1)]
# ---- l'établi sous le plan : outils, tubes de verre bleus, petites bobines
with G.at(0, 5.15, 0):
    bx(-1.9, 1.9, -.45, .45, .84, .94, 'woodL', .025); [bx(x - .08, x + .08, y_ - .08, y_ + .08, 0, .86, 'wood', .02) for x in (-1.75, 1.75) for y_ in (-.34, .34)]; bx(-1.75, 1.75, -.3, .34, .24, .31, 'wood', .015)
    for k, x in enumerate((-1.5, -1.2, -.9)):
        lathe(x, 0, .94, [(.08, 0), (.09, .03), (.06, .05)], 'brass', 14)
        with G.grp('L1'): lathe(x, 0, .99, [(.045, 0), (.055, .05), (.055, .34), (.03, .4), (0, .42)], 'tubeB', 12)
    lamp_light(-1.2, -.2, 1.35, 'L1', 40, (.35, .6, 1), .15)
    for x in (.7, 1.15): lathe(x, .05, .94, [(.15, 0), (.15, .04), (.08, .05), (.08, .3), (.15, .31), (.15, .35)], 'wood', 20); [lathe(x, .05, .99 + q * .035, [(.1, 0), (.115, .016), (.1, .032)], 'cuivreV', 20, cap=False) for q in range(8)]
    lathe(-.3, .0, .94, [(.1, 0), (.03, .05), (.03, .28)], 'brass', 12); ball(-.3, 0, 1.36, .15, 'glass'); box(.2, -.1, .965, .34, .24, .04, 'book', .01, rz=.3); line((-.1, -.3, .955), (.35, -.36, .955), .015, 'iron', 5); crate(-1.0, 0, .31, .42, .1); crate(.8, .02, .31, .4, -.1); sack(.1, .05, .31, .15)
S['block'] += [(x, 5.1, .6) for x in (-1.6, -.8, 0, .8, 1.6)]
# ---- câbles au sol, caisses, cristaux, champignons, ampoules sous la voûte
for P in ([(KX - .9, KY - .4, .03), (2.0, 1.4, .03), (.4, 3.2, .03), (-2.0, 3.4, .03), (-4.2, 3.2, .03)], [(KX - .6, KY - .9, .03), (2.6, -.2, .03), (-.2, 1.6, .03), (-1.2, 4.0, .03), (-4.3, 4.1, .03)], [(KX - .9, KY + .3, .03), (2.8, 4.6, .03), (1.8, 4.6, .03), (1.4, 5.0, .03)], [(KX + .2, KY - 1, .03), (5.4, -.6, .03), (6.8, -1.6, .03), (7.6, -1.6, .03)]):
    PA = np.array(P); T = np.linspace(0, 1, 34)[:, None]; n = len(PA) - 1; C = sum(math.comb(n, k) * T ** k * (1 - T) ** (n - k) * PA[k] for k in range(n + 1)); C[:, 0] += .06 * np.sin(T[:, 0] * 19 + PA[0][0]); tube([tuple(p) for p in C], .038, 'caout', 8)
def ouverte(x, y, s, rz, n):
    crate(x, y, 0, s, rz, 'straw' if 'straw' in MATS else None)
for a in ((6.6, -5.4, .85, .3), (5.7, -6.0, .6, .8), (-6.7, -5.2, .8, -.2), (-6.0, -5.9, .55, .5), (6.9, -4.5, .6, .1)): crate(a[0], a[1], 0, a[2], a[3]); S['block'].append((a[0], a[1], a[2] * .75))
crate(6.6, -5.4, .85, .55, .7); barrel(-6.9, -4.1); S['block'].append((-6.9, -4.1, .45)); lampe_huile(-6.7, -5.2, .8, 'L0', 120, 1.1)
with G.at(5.4, -3.2, 0, rz=.5):
    with G.at(0, 0, .5, rx=pi / 2): lathe(0, 0, -.3, [(.5, 0), (.5, .06), (.24, .06), (.24, .54), (.5, .54), (.5, .6)], 'woodL', 28); [lathe(0, 0, -.22 + q * .056, [(.36, 0), (.385, .025), (.36, .05)], 'cuivreV', 26, cap=False) for q in range(8)]
S['block'].append((5.4, -3.2, .65))
for a in ((-7.4, -2.6, 0, 8, .95), (7.4, 4.6, 0, 8, 1.0), (7.2, -2.7, 0, 7, .7)): cristaux(*a, 100); S['block'].append((a[0], a[1], .5 * a[4]))
for (x, y, n) in ((-7.0, -1.6, 6), (7.1, -3.6, 5), (-7.1, 5.0, 5)): champi(x, y, n, .5)
for (x, y, z) in ((-2.6, -1.2, 3.7), (2.4, -1.2, 3.85)):
    line((x, y, z + .2), (x, y, arcz(x)), .014, 'black'); lathe(x, y, z + .08, [(.05, 0), (.1, .03), (.08, .14), (.03, .2)], 'brass', 16); lathe(x, y, z + .06, [(.34, 0), (.3, .06), (.1, .16)], 'fonte', 28, cap=False)
    with G.grp('L0'): ball(x, y, z, .12, 'ampoule', (1, 1, 1.2))
    lamp_light(x, y, z - .12, 'L0', 340, (1, .74, .42), .15)
for (x, y, z, n) in ((-6.6, 5.7, 3.7, 60), (7.0, 5.7, 3.9, 60), (8.05, -3.0, 2.9, 50)): lierre(x, y, z, n, 1.0)
S['walk'] += [[(-7.2, -7.6, 0), (7.2, -7.6, 0), (7.2, 5.0, 0), (-7.2, 5.0, 0)]]
S['pts'].update(start=[-6.2, .4, 0], journal=[-3.0, .1, 0], plan=[0, 4.4, 0], dynamo=[-4.8, 2.3, 0])
go('souterrain', dict(pos=(0, -13.6, 5.3), look=(0, 1.8, 2.0), fov=43), ['L0', 'L1'], fog=('#1a2a3a', 14, 30, .2))
