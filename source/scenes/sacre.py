from kit import *; from mon import *; from far import *
reset(85); std(); lampmat(); S = G.sem
sky('#3a5aac', '#d88a90', '#ffb880', sun=(-.7, .35, .45), sunE=3.2, suncol=(1, .62, .38), strength=.52, clouds=('#ffc7a8', .85), cscale=1.6, hor=.2)
arealight(0, -16, 12, 12, 420, (.6, .66, 1), (0, 2, 0))
M('white', '#efe8de', '#d2c4b6', scale=.6, bump=.25, var=.08, dirt=('#a89684', .5, .3))
paving(-21, 21, -12, 3.1, 0, 1.2, .8, 'stone'); bx(-80, 80, -14, 3.2, -.4, -.11, 'joint'); paving(-34, -21, -12, 3.1, 0, 1.2, .8, 'stone'); paving(21, 34, -12, 3.1, 0, 1.2, .8, 'stone')
ZT = 2.34; stairs(-5.5, -2.3, 3, 0, 13, .18, .38, 'white'); stairs(2.3, 5.5, 3, 0, 13, .18, .38, 'white')
# entre les deux escaliers : la pelouse en pente, bordée de pierre, avec ses massifs
G.add([(-2.1, 3.1, .02), (2.1, 3.1, .02), (2.1, 7.94, ZT), (-2.1, 7.94, ZT)], [np.array([[0, 1, 2, 3]])], 'grass')
for s_ in (-1, 1): G.add([(s_*2.3, 3.0, .2), (s_*2.1, 3.0, .2), (s_*2.1, 7.94, ZT+.2), (s_*2.3, 7.94, ZT+.2)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'white'); bx(s_*2.1-.1, s_*2.1+.1, 3.0, 7.94, 0, .2, 'white', .02)
for k in range(3): bush(0, 4.0+k*1.4, .45+k*.68, .5, 'leaf', s=(2.6, .9, .5), fl=['flowerV', 'flower', 'flowerV'][k])
paving(-9, 9, 7.94, 11.2, ZT, 1.2, .8, 'white'); bx(-9, 9, 7.94, 12, 0, ZT-.11, 'stone')
for s in (-1, 1):
    balustre([(s*5.7, 3.1, 0), (s*5.7, 7.94, ZT)], .9, 'white'); balustre([(s*5.7, 7.94, ZT), (s*9, 7.94, ZT)], .9, 'white')
    # colline : talus en pente douce, terrasse de jardin, haies et arbres
    G.add([(s*5.9, 3.2, 0), (s*40, 3.2, 0), (s*40, 8.2, ZT), (s*5.9, 8.2, ZT)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'grass')
    for k in range(7): bush(s*(7.2+k*2.3), 4.3+(k % 2)*1.7, .95+(k % 2)*.75, .8, 'leaf', fl='flower' if k % 2 else 'flowerV')
    for k in range(9): bush(s*(9.8+k*1.5), 9.0, ZT+.45, .8, 'leaf', s=(1, .7, .7))
    for k, (tx, ty) in enumerate(((12.4, 5.4), (17.5, 6.2), (15, 11.5), (21, 12.5), (26, 9), (11.5, 16), (18, 19), (25, 18))): tree(s*tx, ty, ZT*min(1, max(0, (ty-3.2)/5)), 5.4+(k % 3)*.5, 2.1, 'leafA' if k % 2 else 'leaf', 6000, 20+k+s*3, ring_=False)
    tree(s*11.4, -3.6, 0, 5.6, 2.1, 'leaf', 8000, 30+s); S['block'].append((s*11.4, -3.6, 1)); tree(s*17.5, -6.5, 0, 5.8, 2.2, 'leafA', 7000, 35+s); lamppost(s*14.6, .8, 0, 3.2, None, 420)
bx(-40, 40, 8.2, 34, 0, ZT-.02, 'grass', 0)
# derrière la butte : Paris vu d'en haut, les toits à perte de vue qui descendent vers la Seine, la tour au loin
G.add([(-40, 34, ZT-.02), (40, 34, ZT-.02), (60, 48, -14), (-60, 48, -14)], [np.array([[0, 1, 2, 3]])], 'grass')
city(-100, 100, 46, 150, -16, 7.0, None, 8, .62, 1.6, None, 2.0)
for s_ in (-1, 1): city(s_*42 if s_ > 0 else -110, 110 if s_ > 0 else -42, 6, 46, -10, 6.5, None, 9+s_, .6, 1.5, None, 2.0)
eiffel(-62, 175, -16, 62, 'iron', 1.25, lights='winS')
# la basilique, sur le modèle de la vraie
import sacrecoeur as SC
with G.at(0, 11.4, ZT, sc=.49): SC.basilique()
lamppost(-6.9, 1.2, 0, 3.2, 'L0', 560); lamppost(6.9, 1.2, 0, 3.2, 'L1', 560); lamppost(-3.4, -5.0, 0, 3.2, 'L2', 560)
bench(4.6, -5.4, -.2); bench(-8.2, -1.6, 1.3)
# longue-vue et kiosque à cartes
lathe(7.6, -6.2, 0, [(.3, 0), (.26, .06), (.06, .12), (.05, 1.2), (.1, 1.25)], 'ironG', 12); tube([(7.6, -6.5, 1.36), (7.6, -5.9, 1.3)], .09, 'brass', 10); S['block'].append((7.6, -6.2, .45))
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.4, -2, 0), (-8.4, -2, 0)], [(-8.4, -2, 0), (8.4, -2, 0), (8.4, 3, 0), (-8.4, 3, 0)], [(-5.2, 3, 0), (5.2, 3, 0), (5.2, 7.94, ZT), (-5.2, 7.94, ZT)], [(-8, 7.94, ZT), (8, 7.94, ZT), (8, 10.6, ZT), (-8, 10.6, ZT)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
go('sacre', dict(pos=(0, -24, 11.6), look=(0, 4, 6.2), fov=40), ['L0', 'L1', 'L2'], fog=('#d88f8c', 34, 120, .55, 0))
