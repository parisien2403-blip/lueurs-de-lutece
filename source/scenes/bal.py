from kit import *; from mon import *
# la salle de bal de l'Opéra : damier, lustres, grandes colonnes (cachettes), estrade de l'orchestre, buffet
reset(91); std(); lampmat(); S = G.sem
sky('#2a1c30', '#3a2630', '#4a3028', strength=.05, clouds=('#000000', 0))
M('mb', '#eee4d2', '#cdbba0', scale=1.2, bump=.15, var=.06, rough=.3, dirt=('#b79a7a', 1.4, .3)); M('mbR', '#b5564a', '#7e2f30', scale=1.3, bump=.15, var=.08, rough=.3, dirt=('#e0c0a8', 2.2, .25)); M('mbV', '#5f8a74', '#33584a', scale=1.4, bump=.15, var=.08, rough=.3)
M('velours', '#8a1f2c', '#5a1018', scale=3, bump=.4, var=.08); Glow('or', '#ffc04a', .5, .2); Glow('cristal', '#fff0c8', 6, .3, '#ffd88a')
arealight(0, -13, 11, 8, 420, (1, .82, .62), (0, 1, 1)); arealight(0, 3, 13, 8, 260, (1, .75, .5), (0, 4, 2))
C_, D_ = [], []
for i in range(-10, 10):
    for j in range(-11, 9): (C_ if (i + j) % 2 else D_).append((i + .5, j + .5, -.05))
boxes(C_, (.98, .98, .1), 'mb', .012); boxes(D_, (.98, .98, .1), 'mbR', .012); bx(-11, 11, -12, 9, -.4, -.1, 'joint')
def mur(w):
    n = int(w / 3.2); bw = w / n
    bx(-w/2, w/2, 0, .5, 0, 9, 'mb', .03)
    for i in range(n):
        c = -w/2 + bw * (i + .5); plate(arch(1.9, 4.6, x=c, z=.25), -.06, 0, 'velours'); ring(1.9, 4.6, .2, -.14, .03, 'or', c, .25, n=9)
        with G.grp('L0'): plate([(c - .5, 5.6), (c + .5, 5.6), (c + .5, 7.2), (c - .5, 7.2)], -.07, 0, 'win')
    for i in range(n + 1):
        x = -w/2 + bw * i
        for q in (-.26, .26): col(x + q, -.4, .25, .17, 4.9, 'mbV', 12)
    bx(-w/2, w/2, -.75, .1, 5.1, 5.5, 'mb', .06); boxes([(x, -.6, 5.3) for x in np.arange(-w/2 + .3, w/2, .6)], (.3, .16, .3), 'or', .04)
with G.at(0, 8.6, 0):
    mur(18)
    # estrade de l'orchestre
    bx(-5, 5, -3.2, 0, 0, .6, 'wood', .04); bx(-5.1, 5.1, -3.3, -3.1, .55, .62, 'or', .02)
    for x in (-3.6, -1.8, 0, 1.8, 3.6): chair(x, -1.6, .6, rz=pi); line((x + .3, -1.9, .6), (x + .3, -1.9, 1.6), .02, 'iron')
    lathe(3.9, -1.0, .6, [(.32, 0), (.38, .5), (.26, 1.2), (.1, 1.4)], 'woodR', 16)
    S['block'] += [(x, 7.0, 1.0) for x in (-4.5, -3, -1.5, 0, 1.5, 3, 4.5)]
for s in (-1, 1):
    with G.at(s * 10.2, 0, 0, rz=-s * 1.3): mur(20)
# lustres
for (x, y) in ((-4.5, 1.5), (4.5, 1.5), (0, -2.5)):
    line((x, y, 9.5), (x, y, 6.8), .03, 'brass'); lathe(x, y, 6.0, [(.1, 0), (.9, .3), (1.1, .6), (.9, .8), (.2, 1.0)], 'brass', 20, False)
    with G.grp('L1'):
        for k in range(12): a = k * 2 * pi / 12; ball(x + 1.05 * math.cos(a), y + 1.05 * math.sin(a), 6.75, .1, 'cristal'); line((x + 1.05 * math.cos(a), y + 1.05 * math.sin(a), 6.62), (x + 1.05 * math.cos(a), y + 1.05 * math.sin(a), 6.2), .012, 'cristal', 4)
        lamp_light(x, y, 5.8, 'L1', 900, (1, .82, .55), .5)
# grandes colonnes de marbre au premier plan : les cachettes
for (x, y) in ((-5.2, -3.6), (-1.8, -1.0), (1.8, -4.6), (5.2, -1.6)):
    lathe(x, y, 0, [(.75, 0), (.75, .35), (.55, .5), (.48, 4.5), (.7, 4.8), (.75, 5.2)], 'mbV', 20, False); lathe(x, y, 0, [(.5, 0), (.5, 4.55)], 'mbV', 20, False); S['block'].append((x, y, .6))
# buffet
with G.at(-6.8, 4.6, 0): bx(-1.8, 1.8, -.6, .6, 0, .9, 'clothW', .05); [lathe(-1.2 + q * .6, 0, .9, [(.12, 0), (.14, .06), (.02, .1), (.02, .28), (.08, .32)], 'glass', 10) for q in range(5)]; lathe(1.2, 0, .9, [(.3, 0), (.2, .2), (.25, .5), (.05, .7)], 'brass', 14)
S['block'] += [(-8.2, 4.6, .7), (-6.8, 4.6, .7), (-5.4, 4.6, .7)]
for s in (-1, 1): potplant(s * 7.6, -7.0, 0, .34, 'leaf', None, 1.2); S['block'].append((s * 7.6, -7.0, .55))
S['walk'] += [[(-7, -8.2, 0), (7, -8.2, 0), (8.0, -2, 0), (-8.0, -2, 0)], [(-8.0, -2, 0), (8.0, -2, 0), (8.6, 5.4, 0), (-8.6, 5.4, 0)]]
S['pts'].update(start=[0, -7.0, 0], baron=[2.6, 4.0, 0], truffe=[3.8, 4.4, 0], cache0=[-5.2, -3.6, 0], cache1=[-1.8, -1.0, 0], cache2=[1.8, -4.6, 0], cache3=[5.2, -1.6, 0]); S['exits'].update(sortie=[0, -8, 1])
go('bal', dict(pos=(0, -20, 11), look=(0, 1.6, 2.4), fov=38), ['L0', 'L1'])
