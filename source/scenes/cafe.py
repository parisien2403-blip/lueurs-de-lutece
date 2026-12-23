from hopital import *; from deco import *
reset(71); std(); lampmat(); mats_h(); matieres_h(); S = G.sem
M('acajou', '#7a3a20', '#4a1e10'); M('noyer', '#5a3420', '#361c10'); marbre('mbV', '#2f7a56', '#14503a', '#8ad0a8', .14); marbre('mbB', '#f2e8d6', '#d8c6ac', '#b8a084'); M('mosaO', '#c8963c', '#8a5a1c', metal=.7, rough=.35, scale=9, bump=.3, var=.25); M('mur_c', '#d8b26e', '#c09650', scale=1.2, bump=.1, var=.05, rough=.8); M('mur_b', '#8a2f2a', '#6a1f1e', scale=1.2, bump=.1, var=.06, rough=.8)
sky('#0a0810', '#0c0a12', '#100c12', strength=.03, clouds=('#000000', 0))
arealight(-1, -12, 9, 7, 300, (1, .72, .48), (0, 1, 0)); arealight(5, -3, 8, 4, 60, (1, .74, .52), (1, 1, 0))
M('damN', '#5a2e22', '#3a1c14', scale=3, bump=.1, var=.12, rough=.32); M('damB', '#f0dcb4', '#d6bc8a', scale=3, bump=.1, var=.1, rough=.32, dirt=('#8a6a3e', .7, .3))
M('murC', '#e2cd9e', '#c2a672', scale=1.1, bump=.3, dirt=('#8a6a3e', .7, .35), var=.05); M('banq', '#9a2a2c', '#6a181c', scale=4, bump=.25, var=.08, rough=.45); M('miroir', '#c6ccd2', '#9aa4ae', rough=.12, metal=1, scale=1, bump=.02, var=.05)
M('affA', '#c9503a', '#8a2a20', scale=2, bump=.1, var=.2); M('affB', '#3a6a8a', '#1e4460', scale=2, bump=.1, var=.2); M('affC', '#d8a83c', '#a8741c', scale=2, bump=.1, var=.2)
# sol en damier
A, B = [], []
for i in range(-15, 15):
    for j in range(-12, 9): (A if (i+j) % 2 else B).append((i*.62+.31, j*.62+.31, -.04))
M('mosR', '#8a2a22', '#5a1612', scale=6, bump=.15, var=.2, rough=.4); M('mosO', '#d8a84a', '#9a6a22', scale=6, bump=.15, var=.2, rough=.35)
def dans(x, y): return -5.6 < x < 5.6 and -5.0 < y < 2.5
A = [p for p in A if dans(p[0], p[1])]; B = [p for p in B if dans(p[0], p[1])]
boxes(A, (.61, .61, .08), 'damN', .008); boxes(B, (.61, .61, .08), 'damB', .008)
bx(-6.6, 6.6, -5.9, 4.0, -.06, -.004, 'mosR', .01); X0, X1, Y0, Y1 = -5.58, 5.58, -4.96, 2.48
for (a, b, c, d) in ((X0 - .14, X1 + .14, Y0 - .14, Y0 - .04), (X0 - .14, X1 + .14, Y1 + .04, Y1 + .14), (X0 - .14, X0 - .04, Y0 - .14, Y1 + .14), (X1 + .04, X1 + .14, Y0 - .14, Y1 + .14)): bx(a, b, c, d, -.05, .004, 'mosO', .005)
bx(-10, 10, -8, 6, -.3, -.07, 'joint')
def mur(w, h):
    """lambris d'acajou à panneaux, toile grenat au pochoir d'or, frise de mosaïque et corniche dorée"""
    bx(-w/2, w/2, 0, .2, 0, h, 'mur_c', .02); bx(-w/2, w/2, -.08, .02, 0, 1.2, 'acajou', .02); bx(-w/2, w/2, -.14, .02, 1.2, 1.32, 'noyer', .03); bx(-w/2, w/2, -.15, .02, 1.3, 1.34, 'or_', .01); bx(-w/2, w/2, -.13, .02, 0, .2, 'noyer', .02)
    n = round(w/.8)
    for i in range(n): x = -w/2+(i+.5)*w/n; bx(x-w/n*.4, x+w/n*.4, -.1, -.06, .28, 1.12, 'or_', .01); bx(x-w/n*.4+.03, x+w/n*.4-.03, -.125, -.06, .31, 1.09, 'noyer', .02)
    bx(-w/2, w/2, -.02, 0, 4.3, 4.4, 'or_', .005); bx(-w/2, w/2, -.03, 0, 4.4, h-.35, 'mur_b', .005)
    for x in np.arange(-w/2+.3, w/2, .6): plate([(x-.12, 4.72), (x, 4.52), (x+.12, 4.72), (x, 4.92)], -.05, -.03, 'or_'); ball(x+.3, -.05, 4.72, .045, 'or_', (1, .5, 1))
    bx(-w/2, w/2, -.3, .05, h-.35, h-.16, 'acajou', .04); bx(-w/2, w/2, -.38, .05, h-.16, h, 'or_', .03); boxes([(x, -.32, h-.28) for x in np.arange(-w/2+.15, w/2, .3)], (.14, .12, .12), 'or_', .02)
def pilier(x, h=4.4): bx(x-.2, x+.2, -.2, 0, 1.32, h-.35, 'mbV', .02); bx(x-.26, x+.26, -.26, 0, 1.32, 1.46, 'or_', .02); [lathe(x+q*.13, -.16, h-.42, [(.07, 0), (.13, .22), (.15, .36)], 'or_', 12) for q in (-1, 1)]; bx(x-.3, x+.3, -.3, 0, h-.08, h+.02, 'or_', .02)
def glace(x, w, z0, z1): plate(arch(w, z1-z0, n=16, x=x, z=z0), -.06, -.02, 'miroir'); ring(w, z1-z0, .12, -.14, 0, 'or_', x, z0, n=16); bx(x-w/2-.12, x+w/2+.12, -.16, 0, z0-.12, z0, 'or_', .02); lathe(x, -.1, z1-.04, [(0, 0), (.16, .08), (.2, .2), (.08, .34), (0, .4)], 'or_', 14)
def globe(x, y, z, n, E=260):
    couronne_gaz(x, y, z-.1, 5.6, n, .55, 5, E)
with G.at(0, 4, 0):
    mur(13.2, 5.6)
    # grand miroir et étagères à bouteilles derrière le comptoir
    bx(-6.0, -1.7, -.16, .02, 1.5, 4.3, 'acajou', .04); bx(-5.85, -1.85, -.19, -.14, 1.7, 4.1, 'miroir', .01)
    for z in (2.0, 2.75, 3.5):
        bx(-5.8, -1.9, -.42, -.16, z, z+.05, 'woodL', .01)
        for k, x in enumerate(np.arange(-5.65, -1.95, .27)): lathe(x, -.3, z+.05, [(.055, 0), (.06, .22+.05*(k % 3)), (.02, .3+.05*(k % 3)), (.02, .4+.05*(k % 3))], ['woodG', 'acajou', 'brass', 'woodB', 'woodG', 'clothW'][(k*7) % 6], 8)
    for x in (-6.25, -1.4, 6.25): pilier(x)
    for x, q in ((2.2, 1),): glace(x, 1.7, 1.7, 4.1)
    tableau(.1, 2.75, 1.15, 1.45, 'pt03'); tableau(4.35, 2.75, 1.4, 1.1, 'pt10')
    for x in (-1.4, 6.25): applique(x, 3.0, -.24, 40)
    applique(1.05, 3.0, -.08, 34); applique(3.35, 3.0, -.08, 34)
    bx(.2, 4.2, -.4, -.02, 4.46, 5.16, 'or_', .03); bx(.26, 4.14, -.44, -.02, 4.52, 5.1, 'mbV', .02); Glow('ens_or', '#ffc860', 1.6, .1, '#ffe0a0'); text('CAFÉ DU GRAND BAL', 2.2, -.47, 4.8, .36, 'ens_or')
# murs latéraux
for q in (-1, 1):
    with G.at(q*6.6, -2, 0, rz=-q*pi/2): mur(12, 5.6); [pilier(x) for x in ((-5.6, -.2, 4.6) if q < 0 else (-5.7, .1, 5.4))]
# comptoir en zinc, percolateur, tabourets
bx(-6.1, -1.9, 1.7, 2.5, 0, 1.08, 'acajou', .04); [(bx(x-.3, x+.3, 1.64, 1.7, .24, .94, 'or_', .015), bx(x-.265, x+.265, 1.615, 1.7, .275, .905, 'mbV', .02), ball(x, 1.6, .6, .07, 'or_', (1, .4, 1))) for x in np.arange(-5.72, -2.0, .7)]; bx(-6.22, -1.78, 1.56, 2.6, 1.08, 1.16, 'mbB', .03); bx(-6.2, -1.8, 1.58, 1.7, 1.02, 1.08, 'or_', .02); line((-6.1, 1.56, .3), (-1.9, 1.56, .3), .022, 'brass')
with G.at(-5.4, 2.15, 1.15): lathe(0, 0, 0, [(.2, 0), (.2, .06), (.15, .1), (.17, .5), (.1, .62), (.03, .7), (.05, .78)], 'brass', 14); ball(0, 0, .84, .05, 'brass'); line((.15, 0, .3), (.32, -.1, .26), .015, 'brass'); line((-.15, 0, .3), (-.32, -.1, .26), .015, 'brass')
for x in (-4.6, -4.1, -3.5, -2.6): lathe(x, 2.1, 1.15, [(.045, 0), (.05, .06), (.04, .07)], 'clothW', 10); lathe(x, 2.1, 1.15, [(.075, 0), (.08, .012)], 'clothW', 12)
for x in (-5.3, -4.1, -2.9): lathe(x, 1.0, 0, [(.2, 0), (.18, .03), (.03, .06), (.03, .72), (.17, .75), (.19, .8), (.17, .84)], 'iron', 12); lathe(x, 1.0, .8, [(.19, 0), (.2, .03), (.18, .06)], 'banq', 12); S['block'].append((x, 1.0, .3))
# tables de bistrot : une chaise face à la salle (pour s'y asseoir), une de côté
SG = []
for k, (x, y) in enumerate(((1.3, .9), (3.6, 1.5), (1.9, -2.3), (-2.2, -2.2))):
    table(x, y); chair(x, y+.66); chair(x-.68, y-.1, rz=1.45 if k % 2 else 1.75); SG.append([x, y+.6, 0])
for k, p in enumerate(SG): S['pts']['siege%d' % k] = p
# banquette le long du mur droit
bx(5.65, 6.4, -4.6, 2.875, .1, .3, 'acajou', .03); bx(5.62, 5.66, -4.6, 2.875, .24, .3, 'or_', .01)
for k in range(13):
    y = -4.6+k*.575; bx(5.63, 6.4, y+.01, y+.565, .28, .5, 'banq', .07); [bx(6.23, 6.44, y+.01+q*.2875, y+.277+q*.2875, .5+j*.29, .78+j*.29, 'banq', .06) for q in (0, 1) for j in (0, 1, 2)]; [ball(6.21, y+q*.2875, .78+j*.29, .022, 'or_') for q in (0, 1) for j in (0, 1)]
bx(6.28, 6.52, -4.65, 2.92, 1.38, 1.46, 'acajou', .02); line((6.34, -4.6, 1.56), (6.34, 2.875, 1.56), .025, 'or_', 8); [lathe(6.34, y, 1.46, [(.03, 0), (.02, .1)], 'or_', 8) for y in np.arange(-4.6, 2.9, 1.15)]
for y in (-2.875, 0.6): table(7.75, y, r=.36)
# lustres à globes, plantes, portemanteau, paillasson
globe(-3.6, -.6, 3.7, 'L0'); globe(0, -1.4, 3.8, 'L1'); globe(3.6, -.6, 3.7, 'L2')
potplant(-6.0, -1.4, 0, .3, 'leaf', None, 1.2); potplant(6.0, 3.4, 0, .32, 'leaf', None, 1.2)
lathe(-6.1, .2, 0, [(.22, 0), (.2, .04), (.03, .08), (.028, 1.85), (.05, 1.9)], 'wood', 10); [line((-6.1, .2, 1.8), (-6.1+.22*math.cos(a), .2+.22*math.sin(a), 1.92), .012, 'brass') for a in (0, 2.1, 4.2)]
bx(-1.1, 1.1, -5.9, -5.0, 0, .025, 'clothR', .01)

# ---- la touche Belle Époque : fenêtres à rideaux sur la rue, miroirs dorés, appliques, lustres, piano, vitrine à pâtisseries, tables en plus
with G.at(-6.6, -2, 0, rz=pi / 2):
    for x in (-2.75, 2.1): fen_nuit(x, 1.55, 1.7, 2.5, 'acajou', 'velours')
    applique(-.2, 3.0, -.24, 50)
with G.at(6.6, -2, 0, rz=-pi / 2):
    for x in (-2.8, 2.6): glace(x, 2.2, 1.75, 4.1)
    applique(.1, 2.9, -.24, 50)
with G.at(0, 4, 0):
    guirlande_int((-6.5, -.6, 5.62), (6.5, -.6, 5.62), 22, .14, 3)
# piano droit dans le coin, vitrine à pâtisseries au bout du comptoir
with G.at(-6.05, -4.0, 0, rz=pi / 2):
    bx(-.8, .8, -.3, .3, 0, 1.35, 'acajou', .04); bx(-.78, .78, -.45, -.3, .7, .78, 'acajou', .02); bx(-.72, .72, -.47, -.3, .78, .82, 'clothW', .005)
    for k in range(18): bx(-.7 + k * .08, -.66 + k * .08, -.48, -.42, .82, .86, 'black', .003) if k % 7 not in (2, 6) else None
    bx(-.8, .8, -.32, .3, 1.35, 1.4, 'acajou', .02); bougie(-.5, 0, 1.4, .14, 6); bougie(.5, 0, 1.4, .12, 6); lathe(.0, 0, 1.4, [(.06, 0), (.1, .1), (.04, .3)], 'verreV', 10)
S['block'] += [(-6.05, y, .7) for y in (-4.6, -4.0, -3.4)]
vitrine(-1.15, 2.1, 1.0, .55, 1.55, 0, 21)
# quelques tables de plus, avec bougies et petits bouquets
for (x, y) in ((3.5, -4.2), (-4.4, -.5)):
    table(x, y); chair(x + .66, y, rz=-1.57); chair(x - .66, y, rz=1.57); S['block'].append((x, y, .7))
for (x, y) in ((1.3, .9), (3.6, 1.5), (1.9, -2.3), (-2.2, -2.2), (3.5, -4.2), (-4.4, -.5)): bougie(x + .1, y - .05, .75, .1, 5); lathe(x - .12, y + .06, .75, [(.03, 0), (.04, .1), (.015, .14)], 'verreA', 8); ball(x - .12, y + .06, .93, .05, 'flower')
potplant(6.0, -5.3, 0, .32, 'leaf', None, 1.3)
S['walk'] += [[(-6.4, -5.8, 0), (6.4, -5.8, 0), (6.4, 3.6, 0), (-6.4, 3.6, 0)]]; S['pts'].update(start=[0, -4.8, 0], bar=[-3.4, 3.15, 0])
go('cafe', dict(pos=(0, -13.0, 7.4), look=(0, -.1, 1.55), fov=40), ['L0', 'L1', 'L2'], fog=('#c8843e', 15, 30, .14))
