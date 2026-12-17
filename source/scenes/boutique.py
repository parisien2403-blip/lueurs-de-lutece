from kit import *; from mon import *; import deco as D
# la boutique d'antiquités de Mamie Cadence, la Comtesse des Nuages, sous les arcades de la place des Vosges :
# vieux ballon en maquette au plafond, cartes des nuages, horloge comtoise, gramophone, comptoir, escalier du grenier (la cachette de Tesla)
reset(77); std(); lampmat(); D.mats(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
M('parqB', '#8a5a36', '#6a3e22', scale=1.5, bump=.5, var=.12, hue=.0, grain=(6, .6), rough=.45); M('noyer', '#6a3e24', '#4a2814', scale=2, bump=.3, var=.1, hue=.0, grain=(5, .5), rough=.5)
M('papier', '#7a8e6a', '#5a6e4e', scale=3.5, bump=.15, var=.12, dirt=('#3a3020', .8, .35)); M('velours', '#6a2a3e', '#3e1424', scale=4, bump=.3, var=.1, rough=.6)
M('tapis', '#8a2a24', '#3e1a30', scale=2.5, bump=.3, var=.5, hue=.08, rough=.9); M('ciel', '#a8c8e8', '#e8d8c0', scale=2, bump=.05, var=.4)
M('soie', '#d8483a', '#f0c050', scale=1.2, bump=.05, var=.6, hue=.06, rough=.5); M('osier', '#b08a50', '#7a5a2a', scale=6, bump=.8, var=.2)
Glow('ampoule', '#ffc870', 7, .3, '#ffe0a0'); Glow('feu', '#ff8a2c', 8, .4, '#ffc04a')
arealight(-1, -12, 9, 7, 300, (1, .72, .48), (0, 1, 0)); arealight(5, -3, 8, 4, 60, (1, .74, .54), (1, 1, 0))
# parquet en point de Hongrie simplifié, grand tapis
y = -6.8; k = 0
while y < 5.2:
    x = -8.4 - (k % 3) * .5
    while x < 8.4: w = R.uniform(1.4, 2.4); a, b = max(x, -8.4), min(x + w, 8.4); (b - a > .1) and bx(a + .008, b - .008, y, y + .25, -.08, R.gauss(0, .004), 'parqB', .012); x += w
    y += .26; k += 1
bx(-8.4, 8.4, -6.9, 5.2, -.3, -.08, 'joint')
bx(-3.4, 3.4, -3.6, .6, 0, .02, 'tapis', .01); bx(-3.2, 3.2, -3.4, .4, .02, .03, 'velours', .005)
def mur(w, h):
    bx(-w/2, w/2, 0, .2, 0, h, 'papier', .02); bx(-w/2, w/2, -.08, .02, 0, 1.05, 'noyer', .02); bx(-w/2, w/2, -.12, .02, 1.05, 1.13, 'wood', .02)
    bx(-w/2, w/2, -.1, .02, 0, .16, 'wood', .02); bx(-w/2, w/2, -.22, .05, h-.34, h, 'wood', .04)
def etagere(x0, x1, h, n):
    bx(x0, x1, -.06, 0, 0, h, 'noyer', .02); [bx(x-.04, x+.04, -.55, 0, 0, h, 'noyer', .02) for x in (x0+.04, x1-.04)]; bx(x0, x1, -.58, 0, h-.08, h, 'noyer', .02)
    for q in range(n):
        z = .35+q*(h-.5)/n; bx(x0+.06, x1-.06, -.53, -.1, z, z+.05, 'woodL', .01); xx = x0+.2
        while xx < x1-.3:
            c = R.random(); m = R.choice(['brass', 'copper', 'pot', 'clothW', 'woodR', 'book'])
            if c < .35: lathe(xx, -.32, z+.05, [(.09, 0), (.12, .14), (.05, .28), (.06, .34)], m, 12)
            elif c < .6: bx(xx-.05, xx+.25, -.45, -.18, z+.05, z+.05+R.uniform(.22, .36), 'book', .01); xx += .2
            elif c < .8: ball(xx, -.3, z+.17, .12, R.choice(['brass', 'copper']))
            else: cyl(xx, -.3, z+.05, .1, .22, 'woodR', 12); lathe(xx, -.3, z+.27, [(.11, 0), (0, .06)], 'brass', 12)
            xx += R.uniform(.32, .5)
with G.at(0, 5.2, 0):
    mur(17, 5.4)
    # cartes des nuages encadrées
    for x, w_, h_ in ((-5.6, 1.4, 1.0), (-3.8, 1.0, 1.3), (-1.6, 1.9, 1.2)):
        bx(x-w_/2-.08, x+w_/2+.08, -.1, .02, 2.3-.08, 2.3+h_+.08, 'brass', .02); bx(x-w_/2, x+w_/2, -.13, -.08, 2.3, 2.3+h_, 'ciel', .01)
        for q in range(3): ball(x+R.uniform(-w_/3, w_/3), -.13, 2.3+R.uniform(.25, h_-.25), R.uniform(.12, .2), 'clothW', (1.6, .2, .8))
    text('À LA COMTESSE DES NUAGES', -3.6, -.24, 4.55, .42, 'brass')
    # horloge comtoise
    with G.at(1.4, -.4, 0):
        bx(-.34, .34, -.22, .22, 0, 2.3, 'woodR', .04); lathe(0, -.24, 1.95, [(.25, 0), (.25, .03)], 'brass', 20); bx(-.2, .2, -.24, -.2, .6, 1.6, 'glass', .01)
        line((0, -.26, 1.6), (0, -.26, .85), .01, 'brass'); lathe(0, -.27, .8, [(.12, 0), (.12, .02)], 'brass', 16); bx(-.38, .38, -.26, .26, 2.3, 2.5, 'woodR', .04)
    S['block'].append((1.4, 4.8, .5))
    # escalier du grenier, au fond à droite, et rideau de velours
    with G.at(5.2, -.2, 0):
        for i in range(9): bx(-1.0, 1.0, -.2-i*.0, .2, i*.3, i*.3+.3, 'noyer', .02) if False else bx(-.9, .9, -2.4+i*.27, -2.1+i*.27, 0, .3+i*.3, 'noyer', .02)
        line((-.95, -2.3, 1.1), (-.95, .2, 3.6), .035, 'woodL'); [line((-.95, -2.3+q*.32, .3+q*.3), (-.95, -2.3+q*.32, 1.1+q*.3), .015, 'woodL') for q in range(8)]
        bx(-1.1, 1.1, .02, .2, 3.0, 5.4, 'black', .01)
    S['block'] += [(4.6, 3.6, .6), (5.8, 3.6, .6), (4.6, 4.4, .6), (5.8, 4.4, .6)]
for s in (-1, 1):
    with G.at(s*8.2, .0, 0, rz=-s*pi/2):
        mur(12.4, 5.4)
        if s < 0:
            door(-.6, 1.15, 2.4, 'woodG', 'wood', True); p = G.xf(np.array([[-.6, -.7, 0]]))[0]; S['exits']['vosges'] = [p[0], p[1], 1.0]
            with G.at(2.8, 0, 0): etagere(-1.6, 1.6, 3.2, 4)
        else:
            with G.at(-1.6, 0, 0): etagere(-1.8, 1.8, 3.4, 4)
            p = G.xf(np.array([[-3, -.5, 0], [-1.6, -.5, 0], [-.2, -.5, 0]])); S['block'] += [(q[0], q[1], .7) for q in p]
# comptoir, caisse enregistreuse, gramophone
bx(-6.4, -2.6, 2.0, 2.9, 0, 1.0, 'woodR', .04); bx(-6.5, -2.5, 1.9, 3.0, 1.0, 1.07, 'noyer', .02); [bx(x-.5, x+.5, 1.96, 2.0, .15, .85, 'noyer', .03) for x in (-5.8, -4.5, -3.2)]
with G.at(-5.4, 2.45, 1.07): bx(-.3, .3, -.22, .22, 0, .3, 'brass', .03); bx(-.3, .3, -.1, .22, .3, .55, 'brass', .03); [ball(-.2+q*.1, -.2, .35, .03, 'clothW') for q in range(5)]
with G.at(-3.3, 2.45, 1.07):
    bx(-.25, .25, -.25, .25, 0, .22, 'woodR', .03); line((0, .1, .22), (.05, .1, .5), .02, 'brass')
    lathe(.05, .1, .5, [(.03, 0), (.12, .2), (.3, .45), (.42, .5)], 'brass', 20)
S['block'] += [(x, 2.45, .5) for x in np.arange(-6.2, -2.6, .5)]
# la maquette du ballon, suspendue au plafond
with G.at(-.6, -.4, 3.05):
    line((0, 0, 2.3), (0, 0, 1.4), .012, 'iron')
    lathe(0, 0, 0, [(.08, 0), (.4, .25), (.62, .7), (.66, 1.0), (.55, 1.3), (.3, 1.48), (0, 1.52)], 'soie', 24)
    for a in np.linspace(0, 2*pi, 13)[:-1]: line((.55*math.cos(a), .55*math.sin(a), .55), (.6*math.cos(a), .6*math.sin(a), 1.25), .008, 'brass', 4)
    for a in np.linspace(0, 2*pi, 5)[:-1]: line((.1*math.cos(a), .1*math.sin(a), 0), (.18*math.cos(a), .18*math.sin(a), -.55), .006, 'iron', 4)
    lathe(0, 0, -.8, [(.16, 0), (.2, .04), (.2, .24), (.22, .26)], 'osier', 12)
# coin cachette : lit de camp défait, panier du chat, chapeau oublié
with G.at(5.6, -3.4, 0):
    bx(-.5, .5, -1.0, 1.0, .3, .42, 'cloth', .04); [line((x, y_, 0), (x, y_, .32), .025, 'wood') for x in (-.45, .45) for y_ in (-.95, .95)]
    ball(.05, .6, .5, .22, 'clothW', (1.3, .9, .4)); box(.1, -.2, .45, .9, .9, .06, 'clothB', .03, rz=.3)
    lathe(-1.1, -.2, 0, [(.32, 0), (.36, .14), (.34, .18)], 'osier', 18); ball(-1.1, -.2, .14, .26, 'velours', (1, 1, .25))
    lathe(.9, .9, 0, [(.2, 0), (.2, .03)], 'black', 16); lathe(.9, .9, .03, [(.12, 0), (.12, .2), (.11, .22)], 'black', 16)
S['block'] += [(5.6, -3.4, .7), (5.6, -2.6, .7), (5.6, -4.2, .7), (4.5, -3.6, .4)]
# guéridon, fauteuil, plante, globe terrestre
table(-5.6, -3.0, 0, .45); chair(-4.8, -3.2, rz=-1.6); S['block'].append((-5.6, -3.0, .7)); potplant(-7.4, 4.4, 0, .34, 'leaf', None, 1.3)
with G.at(2.4, 2.6, 0): lathe(0, 0, 0, [(.25, 0), (.08, .1), (.05, .8)], 'woodR', 12); ball(0, 0, 1.08, .3, 'ciel'); tube([(.0, -.34, .8), (.0, -.42, 1.08), (0, -.34, 1.38)], .015, 'brass')
S['block'].append((2.4, 2.6, .4))
# lustres et lampe de chevet
for x, y_, n in ((-4.2, -.8, 'L0'), (2.6, -1.6, 'L1')):
    line((x, y_, 5.4), (x, y_, 4.2), .012, 'brass'); lathe(x, y_, 4.05, [(.1, 0), (.3, .15), (.05, .2)], 'brass', 14)
    with G.grp(n): [ball(x+.3*math.cos(a), y_+.3*math.sin(a), 4.05, .08, 'ampoule') for a in np.linspace(0, 2*pi, 7)[:-1]]
    lamp_light(x, y_, 3.9, n, 260, (1, .74, .45), .2)
with G.grp('L2'): ball(-5.6, -3.0, 1.15, .13, 'ampoule')
lathe(-5.6, -3.0, .78, [(.1, 0), (.03, .2), (.03, .3), (.16, .32), (.09, .5)], 'brass', 12); lamp_light(-5.6, -3.0, 1.15, 'L2', 60, (1, .74, .45), .1)

# ---- la caverne aux merveilles de la Comtesse : lustre, appliques, guirlande, rideau de velours, vitrines, ballons miniatures, bougies
with G.at(0, 5.2, 0):
    for x in (-6.9, -.4, 3.0): D.applique(x, 3.1, -.12, 55)
    D.guirlande_int((-8.0, -.5, 5.0), (8.0, -.5, 5.0), 24, .55, 3)
with G.at(-8.2, 0, 0, rz=pi / 2):
    D.applique(1.0, 2.7, -.12, 40); D.applique(4.6, 2.7, -.12, 40)
with G.at(8.2, 0, 0, rz=-pi / 2):
    D.applique(-3.9, 2.7, -.12, 40); D.cadre(1.4, 2.7, .9, .7, 'toileB', -.08)
D.chandelier(-3.4, -.6, 3.9, 8, .6, 26, None, 5.4)
D.vitrine(-1.6, 3.9, 1.6, .55, 1.4, 0, 31); S['block'] += [(-2.2, 3.9, .8), (-1.0, 3.9, .8)]
for k, (x, y, z, c) in enumerate(((2.6, -1.8, 3.6, 'soie'), (-6.0, .8, 3.4, 'velours'), (4.0, .4, 3.8, 'soie'))):
    line((x, y, 5.4), (x, y, z + .6), .006, 'woodL', 4); lathe(x, y, z, [(.04, 0), (.22, .14), (.28, .38), (.24, .54), (.11, .64), (0, .66)], c, 16); lathe(x, y, z - .28, [(.08, 0), (.09, .1)], 'osier', 10)
    for q in range(4): line((x + .08 * math.cos(q * 1.57), y + .08 * math.sin(q * 1.57), z - .18), (x + .2 * math.cos(q * 1.57), y + .2 * math.sin(q * 1.57), z + .1), .004, 'woodL', 3)
for x in (-5.9, -3.0): D.bougie(x, 2.45, 1.07, .14, 7)
D.suspendue(-7.2, -3.6, 3.5, 5.4)
S['walk'] += [[(-7.4, -6.2, 0), (7.4, -6.2, 0), (7.4, 4.2, 0), (-7.4, 4.2, 0)]]
S['pts'].update(start=[-6.6, -.6, 0], comtesse=[-4.4, 3.4, 0], cachette=[5.6, -3.4, 0], escalier=[5.2, 2.6, 0], ballon=[-.6, -.4, 0])
bx(-10, 10, -8, 6, 5.4, 5.4+.25, 'woodL', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x-.16, x+.16, -8, 6, 5.4-.32, 5.4, 'wood', .03)
go('boutique', dict(pos=(0, -12.6, 4.4), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1', 'L2'], fog=('#c8843e', 11, 24, .14))
