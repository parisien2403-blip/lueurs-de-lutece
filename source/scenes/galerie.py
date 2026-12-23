from riche import *; from far import *
from nuit89 import *
reset(31); std(); lampmat()
S = G.sem
sky('#121a44', '#4a4a92', '#c27a96', sun=(-.5, -.35, .75), sunE=1.9, suncol=(.6, .72, 1), strength=.62, clouds=('#8f78a8', .75), cscale=1.6, hor=.13, stars=3)
arealight(3, -15, 12, 12, 420, (.5, .6, 1), (0, 2, 0))
M('ston2', '#b5b0a4', '#7d7c7a', scale=1.2, bump=.6, dirt=('#4d5148', .9, .42), var=.2)
paving(-12, 12, -9, 5.2, 0, 1.2, .85, 'ston2'); bx(-13, 13, -9.5, 5.4, -1.2, -.11, 'stoneD')
# back balustrade with quatrefoil arches
for k in range(17):
    x = -10.4+k*1.3; box(x, 5.2, .55, .2, .34, 1.1, 'ston2', .04); ring(.98, 1.0, .09, 5.05, 5.35, 'ston2', x+.65, 0, True, 4)
    lathe(x+.65, 5.2, .9, [(.1, 0), (.14, .05), (.1, .12)], 'ston2', 8)
bx(-11, 11, 4.95, 5.5, 1.08, 1.3, 'ston2', .05)
def chimere(x, y, z, rz=0, s=1, k=0, mat='ston2'):
    """crouching stone beast leaning over the city"""
    with G.at(x, y, z, rz, s):
        box(0, 0, .12, .9, .9, .24, mat, .05)
        blobs([(0, .05, .62), (0, -.12, .95)], [(.62, .8, .8), (.56, .55, .6)], mat, tpl=lib._SP, rx=[.3, .5])
        ball(0, -.36, 1.34, .25, mat, (1, 1.05, .95)); ball(0, -.6, 1.26, .14, mat, (.9, 1.3, .8))
        if k % 3 == 0: tube([(0, -.68, 1.33), (0, -.86, 1.26), (0, -.92, 1.1)], [.1, .07, .01], mat, 8)
        for q in (-1, 1):
            ball(q*.12, -.55, 1.42, .06, mat); ball(q*.12, -.59, 1.42, .035, 'black')
            if k % 3 != 1: tube([(q*.14, -.28, 1.5), (q*.26, -.22, 1.72), (q*.22, -.3, 1.95)], [.07, .05, .01], mat, 7)
            else: tube([(q*.16, -.3, 1.45), (q*.36, -.2, 1.66), (q*.4, -.12, 1.84)], [.09, .06, .01], mat, 7)
            tube([(q*.26, -.16, 1.0), (q*.4, -.42, .72), (q*.28, -.6, .3)], [.12, .09, .08], mat, 8); ball(q*.28, -.66, .28, .11, mat, (1, 1.3, .6))
            tube([(q*.28, .2, .55), (q*.46, -.12, .62), (q*.4, -.1, .28)], [.2, .14, .1], mat, 8)
            for j in range(3): line((q*.28+(j-1)*.07, -.72, .28), (q*.28+(j-1)*.08, -.86, .24), .025, mat, 5)
            # wings
            W = [(q*.16, .22, 1.1), (q*.5, .5, 1.75), (q*.95, .62, 1.62), (q*.86, .6, 1.1), (q*.66, .52, .95), (q*.56, .46, .62), (q*.34, .36, .7)]
            V = W+[(a, b+.08, c) for a, b, c in W]; n = len(W); G.add(V, [np.arange(n)[None], np.arange(n)[::-1][None]+n, np.array([[i, (i+1) % n, (i+1) % n+n, i+n] for i in range(n)])], mat)
            for e in (2, 3, 5): line(W[1], W[e], .04, mat, 6)
            line(W[0], W[1], .06, mat, 6)
        tube([(0, .4, .4), (.2, .62, .3), (.42, .55, .42), (.4, .4, .6)], [.1, .07, .05, .02], mat, 7)
for i, (x, rz) in enumerate(((-8.6, pi-.35), (-4.9, pi+.2), (4.9, pi-.2), (8.6, pi+.35))): chimere(x, 5.2, 1.3, rz, 1.15, i)
# towers left & right
def towerwall(side):
    with G.at(side*9.6, -1.2, 0, rz=-side*1.15):
        masonry(-7, 7, 0, 10, 0, 'ston2', .95, .5, skip=lambda x, z: side < 0 and abs(x-.6) < .85 and z < 2.4, core=False); bx(-7, -.35 if side < 0 else 7, .02, 3, 0, 10, 'joint'); 
        if side < 0: bx(1.5, 7, .02, 3, 0, 10, 'joint'); bx(-.4, 1.6, .02, 3, 2.6, 10, 'joint'); bx(-.5, 1.7, 1.2, 1.4, 0, 3, 'black'); ring(1.6, 2.6, .32, -.28, .3, 'ston2', .6, 0, True, 5); ring(2.25, 3.05, .22, -.16, .3, 'stoneD', .6, 0, True, 5)
        bx(-7, 7, -.45, 1, 4.6, 5.0, 'ston2', .06); boxes([(x, -.25, 4.45) for x in np.arange(-7, 7, .6)], (.3, .34, .3), 'ston2', .05)
        for x in ((-4.2, 3.4) if side < 0 else (-3.6, 0, 3.6)):
            ring(1.3, 4.6, .26, -.3, .1, 'ston2', x, 5.2, True, 6); plate(arch(1.3, 4.6, x=x, z=5.2, pointed=True), -.05, .0, 'black'); boxes([(x, -.1, 5.6+k*.5) for k in range(7)], (1.3, .3, .09), 'woodL', .01, rx=.5)
        for x in (-2.4, 2.6) if side < 0 else (-5.4, -1.8, 1.8, 5.4):
            bx(x-.35, x+.35, -.5, .1, 0, 10, 'ston2', .07); lathe(x, -.5, 4.9, [(.3, 0), (.3, .6), (.1, 1.2), (0, 1.8)], 'ston2', 6)
        if side > 0:
            for x in (-3.6, 0, 3.6): ring(1.8, 3.3, .22, -.2, .1, 'stoneD', x, .3, True, 6); Glow('vit', '#6a78ff', 1.6, .7, '#d15ad8'); boxes([(x-.6+q*.3, -.02, .9+p*.34) for q in range(5) for p in range(7) if abs(-.6+q*.3) < .75-max(0, p-4)*.28], (.26, .03, .3), 'vit', .01)
        ivy(-6.5, 6.5, 0, 4.5, 2600, -.16, lambda X, Z: np.clip(np.sin(X*1.1)*.9-Z*.12, 0, 1))
towerwall(-1); towerwall(1)
# braziers
def brazier(x, y, n):
    lathe(x, y, 0, [(.45, 0), (.42, .12), (.2, .2), (.16, .8), (.3, .95), (.5, 1.05), (.58, 1.35), (.5, 1.35), (.4, 1.15), (0, 1.12)], 'iron', 10)
    for a in np.arange(0, 2*pi, pi/3): tube([(x+.5*math.cos(a), y+.5*math.sin(a), 1.1), (x+.66*math.cos(a), y+.66*math.sin(a), 1.35), (x+.6*math.cos(a), y+.6*math.sin(a), 1.62)], [.04, .035, .01], 'iron', 6)
    blobs([(x+R.uniform(-.28, .28), y+R.uniform(-.28, .28), 1.2+R.uniform(0, .1)) for _ in range(16)], .2, 'black')
    lamp_light(x, y, 1.85, n, 560, (1, .55, .2), .25); G.sem['block'].append((x, y, .62))
brazier(-5.6, 1.8, 'L0'); brazier(0, 3.9, 'L1'); brazier(5.6, 1.8, 'L2')
# pedestal of the sleeping gargoyle
lathe(0, .6, 0, [(1.2, 0), (1.2, .14), (1.05, .16), (1.05, .3), (.85, .32), (.8, .55), (.95, .62), (.95, .72)], 'ston2', 8, False); S['block'].append((0, .6, 1.3)); S['pts']['socle'] = [0, .6, .72]
for k in range(14): a = k*.45; line((1.07*math.cos(a), .6+1.07*math.sin(a), .22), (1.07*math.cos(a+.2), .6+1.07*math.sin(a+.2), .22), .02, 'brass', 4)
# rubble, rope, bell
with G.at(8.2, 3.0, 0, rz=.3):
    lathe(0, 0, .1, [(.95, 0), (1.0, .08), (.86, .3), (.66, .9), (.6, 1.3), (.45, 1.5), (.12, 1.56), (.1, 1.75)], 'copper', 24); box(0, 0, .06, 2.2, .2, .14, 'wood', .03); box(0, .4, .06, 2.2, .2, .14, 'wood', .03)
S['block'].append((8.2, 3, 1.2))
for k in range(16): a = R.uniform(-9.5, -6.8); box(a, R.uniform(2.6, 4.4), .12, R.uniform(.2, .5), R.uniform(.2, .4), R.uniform(.15, .35), 'ston2', .04, R.uniform(-.4, .4), R.uniform(-.4, .4), R.uniform(0, 3))
S['block'].append((-8.2, 3.6, 1.5)); crate(-6.9, 4.2, 0, .6, .4)
# Paris below : Seine + roofs + tower
bx(-200, 200, 8, 300, -14, -13.6, 'dirtG'); Water('waterS', '#14304a', .08, .5, .4)
pts = [(-80, 34), (-30, 30), (0, 34), (22, 46), (40, 72), (52, 120)]
V = []; 
for (a, b) in pts: V += [(a, b-4, -13.4), (a, b+4.5, -13.4)]
G.add(V, [np.array([[2*i, 2*i+2, 2*i+3, 2*i+1] for i in range(len(pts)-1)])], 'waterS')
riv = lambda x, y: abs(y-np.interp(x, [p[0] for p in pts], [p[1] for p in pts])) < 7+(6 if x > 20 else 0) or math.hypot(x-13, y-96) < 12
city(-58, 62, 15, 112, -13.6, 4.6, riv, 5, .45, 1.1, None, 1.6)
eiffel(13, 96, -13.4, 31, 'iron', 1.3)
S['walk'] += [[(-5.8, -8.2, 0), (5.8, -8.2, 0), (7.0, -2, 0), (-7.0, -2, 0)], [(-7, -2, 0), (7, -2, 0), (8.0, 4.4, 0), (-8, 4.4, 0)]]
S['exits'].update(quais=[-6.9, -2.4, 1.3]); S['pts'].update(start=[-5.6, -2.6, 0], coffre=[6.8, 3.6, 0], plaque=[0, -1.2, 0])
if any(a.startswith('b_') for a in sys.argv): go('b_galerie', dict(pos=(-5.8, -9.4, 3.1), look=(1.4, 3.4, 2.4), fov=42), ['L0', 'L1', 'L2'], fog=('#a0689a', 26, 150, .85, 0))
else: go('galerie', dict(pos=(0, -20, 9.6), look=(0, 3.6, 2.6), fov=37), ['L0', 'L1', 'L2'], fog=('#a0689a', 34, 170, .85, 0))
