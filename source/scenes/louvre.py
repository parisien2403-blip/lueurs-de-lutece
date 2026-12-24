from riche import *; from mon import *
from nuit89 import *
reset(81); std(); lampmat(); S = G.sem
sky('#1c2a62', '#7a6aa4', '#f0a070', sun=(.6, .45, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#d090a0', .8), cscale=1.5, hor=.16, stars=2)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
paving(-16, 16, -10, 8.3, 0, 1.3, .9, 'stone'); bx(-40, 40, -14, 40, -.4, -.11, 'joint'); paving(-26, -16, -10, 8.3, 0, 1.3, .9, 'stone'); paving(16, 26, -10, 8.3, 0, 1.3, .9, 'stone')
y0 = 0; exec(open('/home/claude/sr/monu.py').read()); cour_louvre(0, True)
S['block'] += [(0, 2.3, 2.75)]
for k in range(12): a = k*pi/6; X, Y = 3.55*math.cos(a), 2.3+3.55*math.sin(a); lathe(X, Y, 0, [(.1, 0), (.12, .06), (.07, .14), (.06, .5), (.1, .56), (0, .68)], 'ironG', 10)
# ---- la verrière du musée : un lanterneau de fer et de verre, éclairé par les galeries du dessous
Glow('verL', '#f0b868', 1.15, .35, '#ffe0a0')
with G.at(6.6, 3.3, 0):
    bx(-1.9, 1.9, -1.15, 1.15, 0, .42, 'stone', .04); bx(-1.98, 1.98, -1.23, 1.23, .42, .52, 'stoneD', .03)
    A_, B_ = (-1.78, -1.02, .54), (1.78, 1.02, .54); zr = 1.62
    G.add([(-1.76, -1.0, .54), (1.76, -1.0, .54), (1.36, 0, zr), (-1.36, 0, zr), (1.76, 1.0, .54), (-1.76, 1.0, .54)], [np.array([[0, 1, 2, 3], [4, 5, 3, 2]]), np.array([[1, 4, 2], [5, 0, 3]])], 'verL')
    for k in range(9): t = k/8; a_, b_ = -1.76+3.52*t, -1.36+2.72*t; [line((a_, q*1.02, .54), (b_, 0, zr+.02), .028, 'ironG', 6) for q in (-1, 1)]
    for t in (.34, .67): x_, y_, z_ = 1.76-.4*t, 1.02*(1-t), .54+(zr-.54)*t+.01; [line((-x_, q*y_, z_), (x_, q*y_, z_), .022, 'ironG', 6) for q in (-1, 1)]; [line((q*x_, -y_, z_), (q*x_, y_, z_), .022, 'ironG', 6) for q in (-1, 1)]
    line((-1.4, 0, zr+.03), (1.4, 0, zr+.03), .05, 'ironG', 8); [lathe(q*1.36, 0, zr, [(.07, 0), (.1, .1), (.04, .2), (0, .36)], 'ironG', 10) for q in (-1, 1)]; [line((-1.8, q*1.04, .56), (1.8, q*1.04, .56), .045, 'ironG', 8) for q in (-1, 1)]; [line((q*1.8, -1.04, .56), (q*1.8, 1.04, .56), .045, 'ironG', 8) for q in (-1, 1)]
    lamp_light(0, -1.9, .9, None, 60, (1, .72, .4), .4)
S['block'] += [(6.6-1.1, 3.3, 1.2), (6.6, 3.3, 1.2), (6.6+1.1, 3.3, 1.2)]; S['pts']['pyramide'] = [6.6, 4.4, 2]
# le parterre fleuri qui lui répond
with G.at(-6.6, 3.3, 0):
    lathe(0, 0, 0, [(1.55, 0), (1.55, .3), (1.32, .32), (1.3, .2), (0, .2)], 'stone', 40, False); [bush(r_*math.cos(a), r_*math.sin(a), .38, .34, 'leaf', s=(1, 1, .7), fl=('flower', 'flowerV')[j % 2]) for r_, n_ in ((1.05, 11), (.5, 5)) for j, a in enumerate(np.arange(n_)*2*pi/n_)]; lathe(0, 0, .2, [(.32, 0), (.32, .5), (.24, .56), (.24, .9), (.34, .98)], 'pierreG_', 12); sculpture('ville2', 0, 0, 1.18, 'pierreG_', .82)
S['block'] += [(-6.6, 3.3, 1.6)]
lamppost(-4.2, -1.0, 0, 3.2, 'L0', 480); lamppost(4.2, -1.0, 0, 3.2, 'L1', 480); lamppost(9.6, -2.4, 0, 3.2, 'L2', 560)
for x in (9.6,):
    for y in (6.6,): potplant(x*(.86 if y > 0 else 1), y, 0, .36, 'leaf', None, 1.1); S['block'].append((x*(.86 if y > 0 else 1), y, .55))
bench(-7.0, -1.2, 1.2)
pied([(x, 7.2, .4) for x in np.linspace(-7, 7, 6)], 170)
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.2, -2, 0), (-8.2, -2, 0)], [(-8.2, -2, 0), (8.2, -2, 0), (9.2, 7.2, 0), (-9.2, 7.2, 0)], [(-8.7, 7.0, 0), (-7.0, 7.0, 0), (-7.0, 13.4, 0), (-8.7, 13.4, 0)]]
S['pts'].update(start=[0, -6.6, 0], guichet=[-7.85, 11.2, 0]); S['exits'].update(sortie=[0, -9, 1])
paving(-30, 30, -21, -9.6, 0, 1.2, .8, 'stone'); bx(-31, 31, -22, -9.6, -.4, -.11, 'joint')
go('louvre', dict(pos=(0, -28.5, 11.4), look=(0, 2.8, 5.0), fov=40), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 100, .5, 0))
