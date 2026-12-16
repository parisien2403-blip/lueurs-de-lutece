from kit import *; from mon import *; from far import *
reset(86); std(); lampmat(); S = G.sem
sky('#16246a', '#6c62a6', '#f09a78', sun=(-.5, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d090a4', .8), cscale=1.4, hor=.18, stars=2.5)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
M('fer', '#5d4740', '#37292a', scale=2, bump=.3, var=.22, rough=.45, metal=.45, dirt=('#8a4a2c', 1.6, .32)); M('gravier', '#cdb892', '#a08a66', scale=9, bump=.9, var=.1, bscale=40); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30)
bx(-80, 80, -12, 90, -.4, 0, 'gazon', 0); bx(-4.2, 4.2, -12, 30, -.2, .03, 'gravier', 0); bx(-30, -4.2, 9.5, 13, -.2, .03, 'gravier', 0); bx(4.2, 30, 9.5, 13, -.2, .03, 'gravier', 0)
for s in (-1, 1):
    boxes([(s*4.3, y, .06) for y in np.arange(-11.5, 9.4, .9)], (.22, .86, .2), 'stone', .04)
    # touffes d'herbe et massifs
    n = 2600; X = NR.uniform(4.6, 15, n)*s; Y = NR.uniform(-11, 9, n); leaves(np.stack([X, Y, np.full(n, .07)], 1), .16, 'leaf', flat=.7)
    for k, yy in enumerate((-6.5, -1, 4.5)):
        lathe(s*7.4, yy, 0, [(1.35, 0), (1.3, .16), (1.1, .2)], 'stone', 22); bush(s*7.4, yy, .42, 1.05, 'leaf', s=(1, 1, .45), fl=['flower', 'flowerV', 'flower'][k]); S['block'].append((s*7.4, yy, 1.5))
    for k, yy in enumerate((-9, -3.5, 2, 7.5)): tree(s*12.4, yy, 0, 6, 2.2, 'leafA' if (k+s) % 2 else 'leaf', 8000, 40+k+s, ring_=False)
    for yy in (16, 21): tree(s*20, yy, 0, 6.5, 2.4, 'leaf', 6000, 60+yy+s, ring_=False)
# la tour
eiffel(0, 27, 0, 78, 'fer', 1.0, lights='winS')
for s in (-1, 1):
    for q in (-1, 1): bx(s*13.9-2.6+0, s*13.9+2.6, 27+q*13.9-2.6, 27+q*13.9+2.6, 0, 1.3, 'stone', .1)
for k in range(30):
    x = R.uniform(-70, 70)
    with G.at(x, R.uniform(50, 80), 0): h = R.uniform(7, 12); bx(-4, 4, 0, 5, 0, h, R.choice(['lime', 'plasterD'])); tiled((-4.2, -.2, h), (4.2, -.2, h), (4.2, 2.5, h+2.5), (-4.2, 2.5, h+2.5), 'slate', .6, .6); [bx(-3+q*1.2, -2.5+q*1.2, -.05, 0, h-1.4-f*1.7, h-.6-f*1.7, 'win') for q in range(6) for f in range(4) if R.random() < .5]
lamppost(-3.5, -2.4, 0, 3.3, 'L0', 620); lamppost(3.5, 3.0, 0, 3.3, 'L1', 620); lamppost(-3.5, 7.6, 0, 3.3, 'L2', 620)
bench(-6.2, -4.4, -pi/2); bench(-3.4, 2.6, pi/2)
# kiosque à ballons
with G.at(5.6, -7.0, 0):
    cyl(0, 0, 0, .5, 1.0, 'woodR', 8); lathe(0, 0, 2.3, [(1.1, 0), (.6, .3), (.1, .55), (0, .8)], 'clothR', 8); [line((.42*math.cos(a), .42*math.sin(a), 1), (.9*math.cos(a), .9*math.sin(a), 2.3), .02, 'brass', 5) for a in np.arange(0, 6.28, pi/2)]
    for k in range(7): a = k*.9; p = (.5*math.cos(a), .5*math.sin(a), 3.2+.25*(k % 3)); ball(*p, .22, ['clothR', 'clothB', 'brass', 'flowerV', 'leaf', 'clothW', 'flower'][k], (1, 1, 1.2)); line((0, 0, 1.1), (p[0], p[1], p[2]-.25), .006, 'cloth', 4)
S['block'].append((5.6, -7.0, .8))
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.2, -2, 0), (-8.2, -2, 0)], [(-8.2, -2, 0), (8.2, -2, 0), (9, 9, 0), (-9, 9, 0)]]
S['pts'].update(start=[0, -6.6, 0], tour=[0, 8.4, 0]); S['exits'].update(sortie=[0, -9, 1])
bouche(4.0, -1.5)
go('champ', dict(pos=(0, -22, 10.8), look=(0, 4.4, 4.6), fov=38), ['L0', 'L1', 'L2'], fog=('#9a80ac', 40, 130, .6, 0))
