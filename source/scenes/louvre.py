from riche import *; from mon import *
from nuit89 import *
reset(81); std(); lampmat(); S = G.sem
sky('#1c2a62', '#7a6aa4', '#f0a070', sun=(.6, .45, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#d090a0', .8), cscale=1.5, hor=.16, stars=2)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
paving(-16, 16, -10, 8.3, 0, 1.3, .9, 'stone'); bx(-40, 40, -14, 40, -.4, -.11, 'joint'); paving(-26, -16, -10, 8.3, 0, 1.3, .9, 'stone'); paving(16, 26, -10, 8.3, 0, 1.3, .9, 'stone')
cour_louvre(0)
S['pts']['pyramide'] = [0, 1.6, 2]
lamppost(-3.9, 4.6, 0, 3.2, 'L0', 560); lamppost(3.9, 4.6, 0, 3.2, 'L1', 560); lamppost(9.6, -2.4, 0, 3.2, 'L2', 560)
for x in (-8.6, 8.6):
    for y in (4.8,): potplant(x*(.86 if y > 0 else 1), y, 0, .36, 'leaf', None, 1.1); S['block'].append((x*(.86 if y > 0 else 1), y, .55))
bench(-7.4, 2.2, 1.2)
pied([(x, 7.2, .4) for x in np.linspace(-7, 7, 6)], 170)
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.2, -2, 0), (-8.2, -2, 0)], [(-8.2, -2, 0), (8.2, -2, 0), (9.2, 7.2, 0), (-9.2, 7.2, 0)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
paving(-30, 30, -21, -9.6, 0, 1.2, .8, 'stone'); bx(-31, 31, -22, -9.6, -.4, -.11, 'joint')
go('louvre', dict(pos=(0, -28.5, 11.4), look=(0, 2.8, 5.0), fov=40), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 100, .5, 0))
