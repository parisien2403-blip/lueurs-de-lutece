from riche import *; from mon import *; from far import *
from nuit89 import *
reset(89); std(); lampmat(); S = G.sem
sky('#1d2c5c', '#6f6a9c', '#e79a7c', sun=(.55, .5, .5), sunE=1.5, suncol=(.62, .7, 1), strength=.6, clouds=('#c58a9a', .8), cscale=1.5, hor=.16, stars=2)
arealight(-4, -16, 14, 14, 520, (.5, .6, 1), (0, 2, 0))
Water('waterS', '#0d2a3c', .05, 1.1, .5); ZW = -.85
# la berge basse, au ras de l'eau : dalles, bordure, anneaux d'amarrage, escalier qui remonte vers le pont
paving(-30, 30, -12, 3.0, 0, 1.2, .75, 'stoneD'); bx(-32, 32, -14, 3.1, -1.6, -.11, 'joint'); boxes([(x, 3.35, -.08) for x in np.arange(-30, 30, 1.3)], (1.27, .8, .4), 'stone', .06)
with G.at(0, 3.7, 0): masonry(-30, 30, -2.2, -.26, 0, 'stoneD', .9, .42)
quad((-120, 3.6, ZW), (120, 3.6, ZW), (120, 120, ZW), (-120, 120, ZW), 'waterS')
for x in (-9.5, -1.5, 6.5): lathe(x, 2.7, 0, [(.2, 0), (.16, .05), (.12, .3), (.2, .4), (.2, .48), (.1, .52)], 'iron', 10); S['block'].append((x, 2.7, .25))
for x in (-6, 2, 10): tube([(x-.14, 3.76, -.5), (x, 3.84, -.72), (x+.14, 3.76, -.5)], .03, 'iron', 6)
# péniche amarrée et barque
def hull(x, y, L, W, H, mat, rz=0, z=ZW-.25):
    with G.at(x, y, z, rz):
        n = 24; m = 7; V = []
        for i in range(n+1):
            t = -1+2*i/n; w = W*(1-abs(t)**3.2)+.06; sh = H+.5*abs(t)**3
            for j in range(m): a = j/(m-1)*pi; V.append((t*L, -math.cos(a)*w, sh-math.sin(a)**.6*sh*.98))
        F = np.array([[i*m+j, (i+1)*m+j, (i+1)*m+j+1, i*m+j+1] for i in range(n) for j in range(m-1)]); G.add(V, [F], mat)
        bx(-L*.8, L*.8, -W*.85, W*.85, H*.7, H*.78, 'woodL', .02)
        for s in (0, m-1): tube([V[i*m+s] for i in range(n+1)], .07, 'woodL', 6)
hull(9.6, 5.6, 6.2, 1.5, 1.5, 'woodB')
with G.at(11.6, 5.6, ZW+.9):
    bx(-2.2, 1.8, -1.05, 1.05, 0, 1.4, 'woodR', .04); bx(-2.4, 2.0, -1.2, 1.2, 1.4, 1.52, 'woodL', .03)
    with G.at(0, -1.05, 0): [window(q, .5, .5, .55, True, 'woodL', nz=2, sill=False) for q in (-1.5, -.4, .9)]
    lathe(1.0, .2, 1.5, [(.11, 0), (.11, .9), (.17, .92), (.17, 1.0), (.05, 1.05)], 'iron', 12); potplant(-1.6, -.6, 1.52, .18, fl='flower'); potplant(-.9, -.6, 1.52, .16, fl='flowerV')
S['pts']['fumee'] = [12.6, 5.8, ZW+3.5]
crate(6.4, 5.7, ZW+.86, .5, .2); barrel(5.4, 5.5, ZW+.86, .26, .6); tube([(4.2, 4.6, ZW+.9), (3.8, 3.9, -.3), (6.5, 2.8, .45)], .03, 'cloth'); tube([(14.6, 4.7, ZW+.9), (14.2, 3.9, -.3), (-1.5+8, 2.8, .45)], .03, 'cloth')
hull(-7.4, 4.55, 1.9, .62, .75, 'woodG', .06, ZW-.1); tube([(-8.9, 4.4, ZW+.5), (-9.3, 3.9, -.3), (-9.5, 2.8, .45)], .02, 'cloth'); S['pts']['barque'] = [-7.4, 4.55, ZW]
# réverbères, bancs, caisses, saule au bord de l'eau
lamppost(-5.5, 1.6, 0, 3.2, 'L0', 560); lamppost(2.5, 1.6, 0, 3.2, 'L1', 560); lamppost(10.5, 1.6, 0, 3.2, 'L2', 560); None
bench(-2.2, -4.2); bench(6.4, -4.2); crate(-.6, 1.4, 0, .7, .3); crate(.2, 1.6, 0, .55, -.2, 'pot'); barrel(-1.3, 2.0); S['block'] += [(-.5, 1.6, .9)]
for k, (x, y) in enumerate(((14.6, -3.4),)): tree(x, y, 0, 6.0, 2.4, 'leaf', 9000, 230+k); S['block'].append((x, y, .6))
# à gauche, le mur du quai haut et l'escalier de pierre qui remonte vers le pont
for k in range(19): bx(-40, -10.2-k*.42, -2.4, .5, k*.2, (k+1)*.2, 'stone', .02)
with G.at(0, .5, 0): masonry(-40, -10.2, 0, 4.0, 0, 'stoneD', .9, .42)
bx(-40, -10.2, .5, 3.2, 0, 4.0, 'stoneD', 0); bx(-40, -10.0, .4, 3.3, 4.0, 4.25, 'stone', .04); bx(-40, -18.0, -14, .5, 0, 3.8, 'stoneD', 0)
line((-10.3, -2.3, 1.0), (-18.0, -2.3, 4.7), .03, 'ironG'); [line((-10.3-k*1.54, -2.3, k*.74), (-10.3-k*1.54, -2.3, 1.0+k*.74), .022, 'ironG') for k in range(6)]
S['pts']['escalier'] = [-9.4, -1.0, 0]
# la rive d'en face : mur de quai, arbres, immeubles éclairés, toits
with G.at(0, 34, 0):
    masonry(-70, 70, ZW-.5, 4.2, 0, 'stoneD', 1.0, .46); bx(-70, 70, 0, 40, 4.0, 4.3, 'stone', .04)
    for k, x in enumerate(np.arange(-60, 61, 6.2)): tree(x, 1.6, 4.3, 5.0, 2.0, 'leafA' if k % 2 else 'leaf', 3500, 300+k, ring_=False); lamp_light(x+3, .8, 6.8, None, 240, (1, .66, .34))
    for k, x in enumerate(np.arange(-63, 64, 9)):
        with G.at(x, 6, 4.3): house(8.6, 6, 4+k % 2, ['lime', 'plasterD', 'plasterA'][k % 3], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.6)
city(-80, 80, 48, 100, 4.3, 4.6, None, 31, .6, 1.2)
# un pont de pierre à trois arches, à gauche
with G.at(-22, 3.6, 0, rz=pi/2):
    for k in range(4): bx(k*10.1-1.0, k*10.1+1.0, -1.9, 1.9, ZW-.6, 3.0, 'stone', .05); lathe(k*10.1, -2.2, ZW-.5, [(1.0, 0), (1.0, 2.2), (.4, 2.9)], 'stone', 6)
    for k in range(3):
        for q in (-1.9, 1.9): ring(8.1, 3.4, .42, q-.1, q+.1, 'stone', k*10.1+5.05, ZW+.3, n=14)
        bx(k*10.1+1.0, k*10.1+9.1, -1.8, 1.8, 3.0, 3.75, 'lime', .03)
    bx(-2, 32.4, -2.1, 2.1, 3.7, 4.05, 'stone', .04); boxes([(x, q, 4.45) for x in np.arange(-1.8, 32.4, .5) for q in (-1.95, 1.95)], (.16, .16, .8), 'stone', .03)
    for q in (-1.95, 1.95): bx(-2, 32.4, q-.14, q+.14, 4.8, 4.95, 'stone', .03)
    for k in range(4): lamppost(k*10.1, -1.95, 4.95, 2.4, None, 300); S['block'].pop()
S['walk'] += [[(-14, -9, 0), (14, -9, 0), (14, 2.6, 0), (-14, 2.6, 0)]]; S['pts'].update(start=[-8.8, -1.0, 0], peche0=[-3.6, 2.75, 0], peche1=[4.6, 2.75, 0], bateau=[0, 16, ZW])
go('berges', dict(pos=(0, -21.5, 10.6), look=(0, 5.6, 2.2), fov=37), ['L0', 'L1', 'L2'], fog=('#4a5488', 40, 150, .55, 0))
