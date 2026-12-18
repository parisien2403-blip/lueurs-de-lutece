from kit import *; from mon import *; import deco as D
# la boutique d'antiquités de Mamie Cadence, la Comtesse des Nuages, sous les arcades de la place des Vosges :
# vieux ballon en maquette au plafond, cartes des nuages, horloge comtoise, gramophone, comptoir, escalier du grenier (la cachette de Tesla)
V = [a for a in sys.argv if a in ('tailleur', 'aventure', 'cire')][0]; reset(dict(tailleur=141, aventure=142, cire=143)[V]); std(); lampmat(); D.mats(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
M('parqB', '#8a5a36', '#6a3e22', scale=1.5, bump=.5, var=.12, hue=.0, grain=(6, .6), rough=.45); M('noyer', '#6a3e24', '#4a2814', scale=2, bump=.3, var=.1, hue=.0, grain=(5, .5), rough=.5)
PAP = dict(tailleur=('#6a2a3a', '#4a1a28'), aventure=('#5e7048', '#3e5030'), cire=('#3a5a7a', '#243e5a'))[V]; M('papier', PAP[0], PAP[1], scale=3.5, bump=.15, var=.12, dirt=('#3a3020', .8, .35)); M('velours', '#6a2a3e', '#3e1424', scale=4, bump=.3, var=.1, rough=.6)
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

CL = dict(tailleur=['velours', 'clothB', 'black', 'woodG', 'clothW', 'veloursV'], aventure=['woodG', 'leafA', 'clothW', 'woodR', 'clothB', 'black'], cire=['clothY', 'clothB', 'clothY', 'black', 'clothR', 'clothY'])[V]
M('clothY', '#e8b830', '#b88a1a', scale=2, bump=.3, var=.1); M('miroir', '#c8d8e0', '#a8b8c8', metal=1, rough=.05, scale=2, bump=0, var=.05)
def manteau(x, y, z, c, rz=0):  # un vêtement sur cintre
    with G.at(x, y, z, rz=rz):
        tube([(-.2, 0, 0), (0, 0, .05), (.2, 0, 0)], .012, 'woodL', 4); line((0, 0, .05), (0, 0, .12), .006, 'brass', 4)
        lathe(0, 0, -1.05, [(.15, 0), (.2, .2), (.18, .55), (.21, .9), (.13, 1.02), (.05, 1.05)], c, 12)
def portant(x, y, w, cols, rz=0):  # portant chargé de vêtements
    with G.at(x, y, 0, rz=rz):
        for s in (-1, 1): line((s*w/2, 0, 0), (s*w/2, 0, 1.75), .025, 'brass'); bx(s*w/2-.25, s*w/2+.25, -.03, .03, 0, .04, 'brass', .01)
        line((-w/2, 0, 1.72), (w/2, 0, 1.72), .02, 'brass')
        n = int(w/.3)
        for i in range(n): manteau(-w/2+.2+i*(w-.4)/max(1, n-1), 0, 1.66, cols[i % len(cols)], R.gauss(0, .15)+pi/2)
def mannequin(x, y, c, c2, rz=0):
    with G.at(x, y, 0, rz=rz):
        lathe(0, 0, 0, [(.22, 0), (.22, .03), (.03, .06), (.03, .85)], 'woodR', 12); lathe(0, 0, .85, [(.16, 0), (.2, .25), (.17, .5), (.22, .72), (.12, .82), (.05, .88), (.05, .95), (.07, 1.02), (0, 1.04)], c, 14)
        lathe(0, 0, .85, [(.21, 0), (.24, .2), (.0, .22)], c2, 14)
with G.at(0, 5.2, 0):
    mur(17, 5.4)
    with G.at(-4.2, 0, 0): etagere(-1.8, 1.8, 3.2, 4)
    # grand miroir en pied encadré d'or
    bx(.9, 2.5, -.12, -.02, .3, 2.9, 'brass', .02); bx(1.0, 2.4, -.14, -.1, .4, 2.8, 'miroir', 0)
    # rayonnage de rouleaux de tissus
    with G.at(5.0, -.3, 0):
        bx(-1.6, 1.6, -.25, .2, 0, 2.6, 'noyer', .03)
        for q in range(4):
            for i in range(6): cyl(-1.35+i*.54, -.05, .3+q*.6, .17, .2, CL[(i+q) % 6], 10) if False else line((-1.35+i*.54, -.25, .4+q*.6), (-1.35+i*.54, .1, .4+q*.6), .2, CL[(i+q) % 6])
    S['block'] += [(5.0, 4.8, .6), (3.8, 4.8, .6), (6.2, 4.8, .6), (-4.2, 4.6, .6), (-3.0, 4.6, .6), (-5.4, 4.6, .6)]
for s in (-1, 1):
    with G.at(s*8.2, .0, 0, rz=-s*pi/2):
        mur(12.4, 5.4)
        if s < 0:
            door(-.6, 1.15, 2.4, 'woodG', 'wood', True); p = G.xf(np.array([[-.6, -.7, 0]]))[0]; S['exits']['marais'] = [p[0], p[1], 1.0]
            with G.at(3.2, 0, 0): bx(-1.4, 1.4, -.1, -.02, 2.0, 2.6, 'brass', .02)
        else:
            portant(-2.6, -.6, 3.0, CL); portant(1.6, -.6, 3.0, CL[::-1])
            S['block'] += [(8.2-.6, y_, .5) for y_ in (-4.0, -2.6, -1.2, .2, 1.6, 3.0)]
# comptoir avec caisse, ciseaux, mètre ruban
bx(-6.4, -2.6, 2.0, 2.9, 0, 1.0, 'woodR', .04); bx(-6.5, -2.5, 1.9, 3.0, 1.0, 1.07, 'noyer', .02); [bx(x-.5, x+.5, 1.96, 2.0, .15, .85, 'noyer', .03) for x in (-5.8, -4.5, -3.2)]
with G.at(-5.4, 2.45, 1.07): bx(-.3, .3, -.22, .22, 0, .3, 'brass', .03); bx(-.3, .3, -.1, .22, .3, .55, 'brass', .03); [ball(-.2+q*.1, -.2, .35, .03, 'clothW') for q in range(5)]
with G.at(-3.6, 2.45, 1.07): tube([(-.3, 0, .01), (0, -.05, .02), (.3, .05, .01)], .01, 'clothY', 4); bx(-.2, .2, -.15, .15, 0, .03, CL[0], .01); bx(-.18, .18, -.13, .13, .03, .06, CL[1], .01)
S['block'] += [(x, 2.45, .5) for x in np.arange(-6.2, -2.6, .5)]
# mannequins habillés et portant central
mannequin(-.8, 1.6, CL[0], CL[2], .3); mannequin(1.6, 1.4, CL[1], CL[3], -.2); mannequin(3.8, -1.4, CL[4], CL[0], -.4); S['block'] += [(-.8, 1.6, .4), (1.6, 1.4, .4), (3.8, -1.4, .4)]
portant(-.4, -2.8, 2.6, CL, .0); S['block'] += [(-1.4, -2.8, .5), (-.4, -2.8, .5), (.6, -2.8, .5)]
# chapeaux sur des têtes de bois, sur la vitrine
D.vitrine(1.0, 3.9, 1.8, .55, 1.3, 0, 41); S['block'] += [(.4, 3.9, .8), (1.6, 3.9, .8)]
for k, x in enumerate((.3, 1.0, 1.7)): lathe(x, 3.9, 1.34, [(.07, 0), (.07, .02), (.05, .03), (.05, .17), (0, .18)], CL[k], 12) if V != 'aventure' else lathe(x, 3.9, 1.34, [(.16, 0), (.16, .02), (.09, .04), (.1, .17), (0, .2)], 'woodG', 12)
# lumières : lustre, appliques, guirlande
with G.at(0, 5.2, 0):
    for x in (-6.9, -1.6, 3.0): D.applique(x, 3.1, -.12, 55)
    D.guirlande_int((-8.0, -.5, 5.0), (8.0, -.5, 5.0), 24, .55, 3)
with G.at(-8.2, 0, 0, rz=pi / 2): D.applique(1.0, 2.7, -.12, 40); D.applique(4.6, 2.7, -.12, 40)
with G.at(8.2, 0, 0, rz=-pi / 2): D.applique(-3.9, 2.7, -.12, 40)
for n, x, y_ in (('L0', -3.4, -.6), ('L1', 2.8, -1.0)):
    with G.grp(n): [ball(x+.3*math.cos(a), y_+.3*math.sin(a), 4.05, .08, 'ampoule') for a in np.linspace(0, 2*pi, 7)[:-1]]
    lamp_light(x, y_, 3.9, n, 260, (1, .74, .45), .2)
D.tapis(.6, -.6, 5.0, 3.2, 'velours' if V == 'tailleur' else 'veloursV', 'dore', 'clothW')
S['walk'] += [[(-7.4, -6.2, 0), (7.4, -6.2, 0), (7.4, 4.2, 0), (-7.4, 4.2, 0)]]
S['pts'].update(start=[-6.6, -.6, 0], vendeur=[-4.4, 1.3, 0], cabine=[3.0, 1.2, 0])
bx(-10, 10, -8, 6, 5.4, 5.4+.25, 'woodL', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x-.16, x+.16, -8, 6, 5.4-.32, 5.4, 'wood', .03)
go(V, dict(pos=(0, -12.6, 4.4), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1'], fog=('#c8843e', 11, 24, .14))
