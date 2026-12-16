from kit import *; from mon import *; from far import *
reset(88); std(); lampmat(); S = G.sem
sky('#3d5cae', '#dc8a8c', '#ffb680', sun=(-.72, .36, .44), sunE=3.3, suncol=(1, .62, .36), strength=.52, clouds=('#ffc7a4', .85), cscale=1.6, hor=.2); arealight(0, -16, 12, 12, 420, (.6, .66, 1), (0, 2, 0))
M('gravier', '#cdb892', '#a08a66', scale=9, bump=.9, var=.1, bscale=40); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30)
M('brique', '#a8573f', '#7a3a2a', scale=2.2, bump=.5, var=.22, dirt=('#4a2a22', .9, .3)); M('marbre', '#c9c2b2', '#a39a88', scale=1.2, bump=.15, var=.08, rough=.4)
# le sol : allées de gravier en croix et en tour, quatre pelouses bordées de pierre
bx(-60, 60, -14, 60, -.4, 0, 'gravier', 0)
for sx in (-1, 1):
    for y0, y1 in ((-7.6, -1.2), (2.0, 9.4)):
        x0, x1 = sorted((sx*1.9, sx*(9.7 if sx > 0 and y0 < 0 else 12.6))); bx(x0, x1, y0, y1, 0, .07, 'gazon', .03); bx(x0-.12, x1+.12, y0-.12, y1+.12, 0, .05, 'stoneD', .02)
# au centre : la statue équestre sur son haut piédestal
with G.at(0, .5, 0):
    bx(-1.5, 1.5, -1.0, 1.0, 0, .3, 'stone', .04); bx(-1.15, 1.15, -.72, .72, .3, 2.5, 'marbre', .05); bx(-1.3, 1.3, -.85, .85, 2.5, 2.72, 'marbre', .05); bx(-.8, .8, -.74, -.7, 1.0, 1.9, 'stoneD', .02)
    with G.at(0, 0, 2.72):
        ball(0, 0, 1.25, .5, 'marbre', (1.75, .8, .85)); [tube([(x, q*.2, 1.0), (x+.05*q, q*.2, .5), (x, q*.2, 0)], [.13, .09, .08], 'marbre', 8) for x in (-.6, .55) for q in (-1, 1)]
        tube([(.7, 0, 1.4), (1.0, 0, 1.9), (1.2, 0, 2.25)], [.3, .22, .17], 'marbre', 10); ball(1.36, 0, 2.3, .2, 'marbre', (1.6, .8, .9)); tube([(-.85, 0, 1.4), (-1.15, 0, 1.2), (-1.2, 0, .7)], [.08, .07, .03], 'marbre', 6)
        lathe(-.05, 0, 1.6, [(.3, 0), (.26, .4), (.3, .75), (.14, .95)], 'marbre', 10); ball(-.05, 0, 2.72, .17, 'marbre'); tube([(.1, .25, 2.3), (.5, .3, 2.1), (.8, .2, 1.9)], .07, 'marbre', 6); [tube([(-.05, q*.25, 1.7), (.1, q*.34, 1.2), (.05, q*.36, .8)], .1, 'marbre', 6) for q in (-1, 1)]
S['block'].append((0, .5, 1.9))
# les fontaines à vasques
def fontaine(x, y):
    bassin(x, y, 1.7); lathe(x, y, .4, [(.3, 0), (.22, .5), (.2, .85), (.95, 1.0), (1.0, 1.08), (.9, 1.08), (.2, .98)], 'stone', 22); lathe(x, y, 1.36, [(.16, 0), (.12, .4), (.5, .5), (.52, .56), (.1, .52)], 'stone', 18)
    S['pts'][[k for k in S['pts'] if k.startswith('eau')][-1]] = [x, y, 2.0, 1.6]
fontaine(-7.2, -4.4); fontaine(7.2, -4.4); fontaine(-7.2, 5.6); fontaine(7.2, 5.6)
# tilleuls taillés, bancs, réverbères
for k, (x, y) in enumerate(((-11.6, -1.0), (11.6, -1.0), (-11.4, 9.6), (11.4, 9.6), (-4.4, 9.9), (4.4, 9.9), (-13.2, 4.6), (13.2, 4.6), (-12.6, -7.4))): tree(x, y, 0, 5.0, 1.9, 'leafA' if k % 3 == 0 else 'leaf', 7000, 200+k, ring_=False); S['block'].append((x, y, .5))
for x, y in ((-3.2, -4.4), (3.2, -4.4), (-3.2, 5.6), (3.2, 5.6), (0, -7.2)): bench(x, y, vers=(x*3 if y != -7.2 else 0, y if y != -7.2 else 0))
lamppost(-1.6, -1.7, 0, 3.2, 'L0', 560); lamppost(1.6, 2.5, 0, 3.2, 'L1', 560); lamppost(0, 10.6, 0, 3.2, 'L2', 560); [lamppost(x, y, 0, 3.2, None, 420) for x, y in ((-13.4, -4), (-8.5, 10.8), (8.5, 10.8))]
# la grille du square, ouverte au milieu
for s in (-1, 1): railing([(s*1.6, 11.6, 0), (s*15.5, 11.6, 0)], 1.1, 'ironG', .2, .018); lathe(s*1.6, 11.6, 0, [(.16, 0), (.14, 1.3), (.2, 1.4), (0, 1.7)], 'ironG', 8)
# les pavillons de brique et de pierre, arcades au rez-de-chaussée, hauts toits d'ardoise
paving(-40, 40, 11.9, 15.4, 0, 1.2, .8, 'stone')
with G.at(0, 15.4, 0): palais(46, 18, h1=4.0, h2=4.9, d=6, mat='brique', roofh=4.4, lit=.75, roofm='slate')
with G.at(0, 14.9, 0): top = palais(8.4, 3, h1=4.6, h2=6.6, d=7, mat='brique', roofh=6.2, lit=1, roofm='slate')
for s in (-1, 1):
    with G.at(s*18.6, 2.6, 0, rz=s*-1.32): palais(28, 11, h1=4.0, h2=4.9, d=6, mat='brique', roofh=4.4, lit=.7, roofm='slate')
ville_fond(26, 60, 26)
bouche(11.6, -6.8)
S['walk'] += [[(-13, -9, 0), (13, -9, 0), (13, 11, 0), (-13, 11, 0)]]; S['pts'].update(start=[0, -6, 0])
go('vosges', dict(pos=(0, -22, 10.8), look=(0, 3.4, 3.6), fov=38), ['L0', 'L1', 'L2'], fog=('#d88f8c', 36, 130, .6, 0))
