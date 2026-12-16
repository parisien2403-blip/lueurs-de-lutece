from kit import *; from mon import *
reset(71); std(); lampmat(); S = G.sem
sky('#2a3a70', '#8a5a7a', '#c07a5a', strength=.03, clouds=('#000000', 0))
arealight(-1, -12, 9, 7, 420, (1, .78, .55), (0, 1, 0)); arealight(5, -3, 8, 4, 110, (.55, .62, 1), (1, 1, 0))
M('damN', '#26262c', '#15151a', scale=3, bump=.1, var=.1, rough=.3); M('damB', '#efe6d2', '#d2c6aa', scale=3, bump=.1, var=.1, rough=.3, dirt=('#8a7a5e', .7, .3))
M('murC', '#e2cd9e', '#c2a672', scale=1.1, bump=.3, dirt=('#8a6a3e', .7, .35), var=.05); M('banq', '#9a2a2c', '#6a181c', scale=4, bump=.25, var=.08, rough=.45); M('miroir', '#c6ccd2', '#9aa4ae', rough=.12, metal=1, scale=1, bump=.02, var=.05)
M('affA', '#c9503a', '#8a2a20', scale=2, bump=.1, var=.2); M('affB', '#3a6a8a', '#1e4460', scale=2, bump=.1, var=.2); M('affC', '#d8a83c', '#a8741c', scale=2, bump=.1, var=.2)
# sol en damier
A, B = [], []
for i in range(-15, 15):
    for j in range(-12, 9): (A if (i+j) % 2 else B).append((i*.62+.31, j*.62+.31, -.04))
boxes(A, (.61, .61, .08), 'damN', .008); boxes(B, (.61, .61, .08), 'damB', .008); bx(-10, 10, -8, 6, -.3, -.07, 'joint')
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
S['walk'] += [[(-9, -7.5, 0), (9, -7.5, 0), (9, 4.5, 0), (-9, 4.5, 0)]]; S['pts'].update(start=[0, -6.2, 0], bar=[-5.4, 4.0, 0])
go('cafe', dict(pos=(0, -16.5, 8.8), look=(0, .1, 1.5), fov=40), ['L0', 'L1', 'L2'])
