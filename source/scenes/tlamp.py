from gare_kit import *
reset(5); std(); lampmat(); mats(); S = G.sem
sky('#1a2240', '#5a4a78', '#a86848', sun=(-.3, .9, .15), sunE=.2, suncol=(1, .78, .55), strength=.25, hor=.14)
bx(-10, 10, -10, 10, -.2, 0, 'stone')
bx(-10, 10, 3, 4, 0, 6, 'lime')
lamppost(0, 0, 0, name='L0'); wall_lantern(2.4, 2.6, 2.95, name='L1')
S['walk'] += [[(-3, -3, 0), (3, -3, 0), (3, 2, 0), (-3, 2, 0)]]; S['pts'].update(start=[0, -2, 0])
go('tlamp', dict(pos=(1.2, -4.2, 4.6), look=(.6, 0, 3.5), fov=32), ['L0', 'L1'])
