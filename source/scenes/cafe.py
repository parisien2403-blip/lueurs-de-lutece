from kit import *; from mon import *; from deco import *
reset(71); std(); lampmat(); mats(); S = G.sem
sky('#2a3a70', '#8a5a7a', '#c07a5a', strength=.03, clouds=('#000000', 0))
arealight(-1, -12, 9, 7, 300, (1, .72, .48), (0, 1, 0)); arealight(5, -3, 8, 4, 60, (1, .74, .52), (1, 1, 0))
M('damN', '#5a2e22', '#3a1c14', scale=3, bump=.1, var=.12, rough=.32); M('damB', '#f0dcb4', '#d6bc8a', scale=3, bump=.1, var=.1, rough=.32, dirt=('#8a6a3e', .7, .3))
M('murC', '#e2cd9e', '#c2a672', scale=1.1, bump=.3, dirt=('#8a6a3e', .7, .35), var=.05); M('banq', '#9a2a2c', '#6a181c', scale=4, bump=.25, var=.08, rough=.45); M('miroir', '#c6ccd2', '#9aa4ae', rough=.12, metal=1, scale=1, bump=.02, var=.05)
M('affA', '#c9503a', '#8a2a20', scale=2, bump=.1, var=.2); M('affB', '#3a6a8a', '#1e4460', scale=2, bump=.1, var=.2); M('affC', '#d8a83c', '#a8741c', scale=2, bump=.1, var=.2)
# sol en damier
A, B = [], []
for i in range(-15, 15):
    for j in range(-12, 9): (A if (i+j) % 2 else B).append((i*.62+.31, j*.62+.31, -.04))
M('mosR', '#8a2a22', '#5a1612', scale=6, bump=.15, var=.2, rough=.4); M('mosO', '#d8a84a', '#9a6a22', scale=6, bump=.15, var=.2, rough=.35)
def dans(x, y): return -8.2 < x < 8.2 and -6.8 < y < 3.9
A = [p for p in A if dans(p[0], p[1])]; B = [p for p in B if dans(p[0], p[1])]
boxes(A, (.61, .61, .08), 'damN', .008); boxes(B, (.61, .61, .08), 'damB', .008)
bx(-9.3, 9.3, -7.6, 4.8, -.06, -.004, 'mosR', .01); X0, X1, Y0, Y1 = -8.06, 8.06, -6.82, 3.72
for (a, b, c, d) in ((X0 - .14, X1 + .14, Y0 - .14, Y0 - .04), (X0 - .14, X1 + .14, Y1 + .04, Y1 + .14), (X0 - .14, X0 - .04, Y0 - .14, Y1 + .14), (X1 + .04, X1 + .14, Y0 - .14, Y1 + .14)): bx(a, b, c, d, -.05, .004, 'mosO', .005)
bx(-10, 10, -8, 6, -.3, -.07, 'joint')
def mur(w, h):
    bx(-w/2, w/2, 0, .2, 0, h, 'murC', .02); bx(-w/2, w/2, -.07, .02, 0, 1.15, 'woodL', .02); bx(-w/2, w/2, -.11, .02, 1.15, 1.25, 'wood', .02); bx(-w/2, w/2, -.1, .02, 0, .18, 'wood', .02)
    boxes([(x, -.085, .68) for x in np.arange(-w/2+.4, w/2, .8)], (.64, .05, .78), 'wood', .03); bx(-w/2, w/2, -.2, .05, h-.32, h, 'wood', .04)
def globe(x, y, z, n, E=260):
    line((x, y, z+.16), (x, y, 5.6), .012, 'brass'); lathe(x, y, z+.1, [(.05, 0), (.16, .06), (.05, .1)], 'brass', 12)
    with G.grp(n): ball(x, y, z, .17, 'lampG')
    lamp_light(x, y, z-.05, n, E, (1, .7, .4), .16)
with G.at(0, 5, 0):
    mur(18.6, 5.6)
    # grand miroir et étagères à bouteilles derrière le comptoir
    bx(-8.3, -2.2, -.16, .02, 1.5, 4.3, 'wood', .04); bx(-8.1, -2.4, -.19, -.14, 1.7, 4.1, 'miroir', .01)
    for z in (2.0, 2.75, 3.5):
        bx(-8.0, -2.5, -.42, -.16, z, z+.05, 'woodL', .01)
        for k, x in enumerate(np.arange(-7.8, -2.6, .27)): lathe(x, -.3, z+.05, [(.055, 0), (.06, .22+.05*(k % 3)), (.02, .3+.05*(k % 3)), (.02, .4+.05*(k % 3))], ['woodG', 'woodR', 'brass', 'woodB', 'woodG', 'clothW'][(k*7) % 6], 8)
    # affiches et appliques
    for x, m, w_ in ((0.2, 'affA', 1.5), (3.0, 'affB', 1.3), (5.7, 'affC', 1.5)): bx(x-w_/2-.08, x+w_/2+.08, -.1, .02, 1.72, 4.0, 'wood', .03); bx(x-w_/2, x+w_/2, -.13, -.08, 1.8, 3.92, m, .01); bx(x-w_/2+.2, x+w_/2-.2, -.15, -.12, 3.2, 3.6, 'damB', .01)
    for x in (-1.2, 1.6, 4.35, 7.4): wall_lantern(x, 3.1, -.1, 'brass', None, 30)
    text('CAFÉ DU GRAND BAL', 3.0, -.24, 4.75, .34, 'brass')
# murs latéraux
bx(-9.5, -9.3, -8, 5, 0, 5.6, 'murC', .02); bx(-9.32, -9.22, -8, 5, 0, 1.2, 'woodL', .02); bx(9.3, 9.5, -8, 5, 0, 5.6, 'murC', .02); bx(9.22, 9.32, -8, 5, 0, 1.2, 'woodL', .02)
# comptoir en zinc, percolateur, tabourets
bx(-8.6, -2.6, 2.3, 3.1, 0, 1.08, 'wood', .04); boxes([(x, 2.27, .6) for x in np.arange(-8.2, -2.7, .75)], (.6, .05, .7), 'woodL', .03); bx(-8.7, -2.5, 2.2, 3.2, 1.08, 1.15, 'zinc', .02); line((-8.6, 2.16, .3), (-2.6, 2.16, .3), .022, 'brass')
with G.at(-7.4, 2.75, 1.15): lathe(0, 0, 0, [(.2, 0), (.2, .06), (.15, .1), (.17, .5), (.1, .62), (.03, .7), (.05, .78)], 'brass', 14); ball(0, 0, .84, .05, 'brass'); line((.15, 0, .3), (.32, -.1, .26), .015, 'brass'); line((-.15, 0, .3), (-.32, -.1, .26), .015, 'brass')
for x in (-6.2, -5.6, -4.9, -3.6): lathe(x, 2.7, 1.15, [(.045, 0), (.05, .06), (.04, .07)], 'clothW', 10); lathe(x, 2.7, 1.15, [(.075, 0), (.08, .012)], 'clothW', 12)
for x in (-7.2, -5.6, -4.0): lathe(x, 1.55, 0, [(.2, 0), (.18, .03), (.03, .06), (.03, .72), (.17, .75), (.19, .8), (.17, .84)], 'iron', 12); lathe(x, 1.55, .8, [(.19, 0), (.2, .03), (.18, .06)], 'banq', 12); S['block'].append((x, 1.55, .3))
# tables de bistrot : une chaise face à la salle (pour s'y asseoir), une de côté
SG = []
for k, (x, y) in enumerate(((1.4, 1.5), (5.0, 2.2), (2.6, -2.6), (-3.2, -2.8), (6.4, -1.6))):
    table(x, y); chair(x, y+.66); chair(x-.68, y-.1, rz=-1.45 if k % 2 else 1.75 + pi); SG.append([x, y+.6, 0])
for k, p in enumerate(SG): S['pts']['siege%d' % k] = p
# banquette le long du mur droit
bx(8.35, 9.22, -5.6, 3.6, 0, .46, 'banq', .06); bx(8.95, 9.24, -5.6, 3.6, .46, 1.35, 'banq', .08); bx(8.3, 9.24, -5.7, 3.7, 0, .1, 'wood', .02)
for y in (-3.6, 0.6): table(7.75, y, r=.36)
# lustres à globes, plantes, portemanteau, paillasson
globe(-4.6, -.6, 3.7, 'L0'); globe(1.6, -.4, 3.7, 'L1'); globe(6.4, 1.2, 3.7, 'L2')
potplant(-8.6, -5.4, 0, .34, 'leaf', None, 1.3); potplant(8.3, 4.2, 0, .32, 'leaf', None, 1.2)
lathe(-8.5, .4, 0, [(.22, 0), (.2, .04), (.03, .08), (.028, 1.85), (.05, 1.9)], 'wood', 10); [line((-8.5, .4, 1.8), (-8.5+.22*math.cos(a), .4+.22*math.sin(a), 1.92), .012, 'brass') for a in (0, 2.1, 4.2)]
bx(-1.1, 1.1, -7.6, -6.5, 0, .025, 'clothR', .01)

# ---- la touche Belle Époque : fenêtres à rideaux sur la rue, miroirs dorés, appliques, lustres, piano, vitrine à pâtisseries, tables en plus
with G.at(-9.3, -1.5, 0, rz=pi / 2):
    for x in (-3.4, 2.2):
        bx(x - 1.0, x + 1.0, -.02, .05, 1.3, 3.9, 'win', .01); bx(x - 1.1, x + 1.1, -.08, -.02, 1.2, 1.3, 'wood', .02); bx(x - 1.1, x + 1.1, -.08, -.02, 3.9, 4.0, 'wood', .02); bx(x - .03, x + .03, -.08, -.02, 1.3, 3.9, 'wood', .01); bx(x - 1.0, x + 1.0, -.08, -.02, 2.75, 2.82, 'wood', .01)
        rideau(x, 1.2, 2.3, 2.9)
    applique(-.6, 3.0, -.12, 55)
with G.at(9.3, -1, 0, rz=-pi / 2):
    for x in (-2.6, 1.6): bx(x - 1.3, x + 1.3, -.1, 0, 1.6, 3.4, 'dore', .02); bx(x - 1.2, x + 1.2, -.13, -.09, 1.7, 3.3, 'miroir', .01)
    applique(-.5, 2.9, -.14, 50); applique(3.6, 2.9, -.14, 50)
with G.at(0, 5, 0):
    for x in (-1.2, 1.6, 4.35, 7.4): bougie(x - .25, -.32, 2.9, .1, 0); bougie(x + .25, -.32, 2.9, .1, 0)
    etagere(-1.9, -.2, 1.5, 3, .5, 0, .28, 'flacon', 11)
    cadre(8.4, 3.0, .9, 1.2, 'toileC', -.08)
    guirlande_int((-9.2, -.5, 5.2), (9.2, -.5, 5.2), 30, .5, 3)
for x, y in ((-4.6, -.6), (1.6, -.4), (6.4, 1.2)): chandelier(x, y, 4.35, 6, .45, 14)
# piano droit dans le coin, vitrine à pâtisseries au bout du comptoir
with G.at(-8.2, -6.0, 0, rz=pi / 2):
    bx(-.8, .8, -.3, .3, 0, 1.35, 'woodR', .04); bx(-.78, .78, -.45, -.3, .7, .78, 'woodR', .02); bx(-.72, .72, -.47, -.3, .78, .82, 'clothW', .005)
    for k in range(18): bx(-.7 + k * .08, -.66 + k * .08, -.48, -.42, .82, .86, 'black', .003) if k % 7 not in (2, 6) else None
    bx(-.8, .8, -.32, .3, 1.35, 1.4, 'woodR', .02); bougie(-.5, 0, 1.4, .14, 6); bougie(.5, 0, 1.4, .12, 6); lathe(.0, 0, 1.4, [(.06, 0), (.1, .1), (.04, .3)], 'verreV', 10)
S['block'] += [(-8.2, -6.0, .8), (-8.2, -5.4, .8), (-8.2, -6.6, .8)]
vitrine(-1.9, 2.7, 1.0, .55, 1.55, 0, 21)
# quelques tables de plus, avec bougies et petits bouquets
for (x, y) in ((-6.6, -4.4), (4.4, -4.9), (-6.4, -.4)):
    table(x, y); chair(x + .66, y, rz=1.57); chair(x - .66, y, rz=-1.57); S['block'].append((x, y, .7))
for (x, y) in ((1.4, 1.5), (5.0, 2.2), (2.6, -2.6), (-3.2, -2.8), (6.4, -1.6), (-6.6, -4.4), (4.4, -4.9), (-6.4, -.4)): bougie(x + .1, y - .05, .75, .1, 5); lathe(x - .12, y + .06, .75, [(.03, 0), (.04, .1), (.015, .14)], 'verreA', 8); ball(x - .12, y + .06, .93, .05, 'flower')
potplant(-8.6, 3.6, 0, .32, 'leaf', None, 1.5); potplant(8.4, -6.8, 0, .32, 'leaf', None, 1.4)
S['walk'] += [[(-9, -7.5, 0), (9, -7.5, 0), (9, 4.5, 0), (-9, 4.5, 0)]]; S['pts'].update(start=[0, -6.2, 0], bar=[-5.4, 4.0, 0])
go('cafe', dict(pos=(0, -16.5, 8.8), look=(0, .1, 1.5), fov=40), ['L0', 'L1', 'L2'], fog=('#c8843e', 15, 30, .14))
