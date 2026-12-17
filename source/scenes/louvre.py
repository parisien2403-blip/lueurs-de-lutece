from kit import *; from mon import *
reset(81); std(); lampmat(); S = G.sem
sky('#1c2a62', '#7a6aa4', '#f0a070', sun=(.6, .45, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#d090a0', .8), cscale=1.5, hor=.16, stars=2)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
paving(-16, 16, -10, 8.3, 0, 1.3, .9, 'stone'); bx(-40, 40, -14, 40, -.4, -.11, 'joint'); paving(-26, -16, -10, 8.3, 0, 1.3, .9, 'stone'); paving(16, 26, -10, 8.3, 0, 1.3, .9, 'stone')
cour_louvre(0)
S['pts']['pyramide'] = [0, 1.6, 2]
lamppost(-3.9, 4.6, 0, 3.2, 'L0', 560); lamppost(3.9, 4.6, 0, 3.2, 'L1', 560); lamppost(5.4, -5.2, 0, 3.2, 'L2', 560)
for x in (-8.6, 8.6):
    for y in (-6, 4.8): potplant(x*(.86 if y > 0 else 1), y, 0, .36, 'leaf', None, 1.1); S['block'].append((x*(.86 if y > 0 else 1), y, .55))
bench(-3.4, -5.6, .2); bench(-7.4, 2.2, 1.2)
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.2, -2, 0), (-8.2, -2, 0)], [(-8.2, -2, 0), (8.2, -2, 0), (9.2, 7.2, 0), (-9.2, 7.2, 0)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
go('louvre', dict(pos=(0, -23.5, 9.6), look=(0, 4.0, 5.4), fov=40), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 100, .5, 0))
