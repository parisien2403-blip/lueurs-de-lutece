from kit import *; from far import *
reset(71); std(); lampmat()
S = G.sem
sky('#101a4c', '#5d4c98', '#f0957c', sun=(-.7, -.1, .45), sunE=1.6, suncol=(.75, .7, 1), strength=.62, clouds=('#d58aa0', .8), cscale=1.5, hor=.17, stars=2.5)
bx(-300, 300, -40, 600, -.5, -.02, 'dirtG'); Water('waterS', '#1d3c62', .07, .35, .4)
pts = [(-90, 62), (-45, 50), (-18, 30), (4, 22), (26, 30), (44, 52), (60, 90), (64, 160)]; V = []
for i, (a, b) in enumerate(pts): d = np.array(pts[min(i+1, len(pts)-1)])-np.array(pts[max(i-1, 0)]); n_ = np.array([-d[1], d[0]])/np.hypot(*d)*5; V += [(a-n_[0], b-n_[1], .02), (a+n_[0], b+n_[1], .02)]
G.add(V, [np.array([[2*i, 2*i+2, 2*i+3, 2*i+1] for i in range(len(pts)-1)])], 'waterS')
PX, PY = [p[0] for p in pts], [p[1] for p in pts]
def dist(x, y):
    m = 1e9
    for (a, b), (c, d) in zip(pts[:-1], pts[1:]): v = (c-a, d-b); t = max(0, min(1, ((x-a)*v[0]+(y-b)*v[1])/(v[0]**2+v[1]**2))); m = min(m, math.hypot(x-a-v[0]*t, y-b-v[1]*t))
    return m
E_ = (22, 70); ND = (-16, 44)
LIEUX = [(-30, 60, 10), (-6, 88, 8.5), (30, 104, 7.5), (-24, 108, 6.5), (-52, 68, 13)]
city(-70, 80, -4, 130, 0, 4.2, lambda x, y: dist(x, y) < 8.2 or math.hypot(x-E_[0], y-E_[1]) < 13 or (abs(x-ND[0]) < 7 and -5 < y-ND[1] < 14) or any(math.hypot(x-a, y-b) < c for a, b, c in LIEUX), 12, .62, 1.0, 'L0', 1.5)
# les autres quartiers vus du ciel : Louvre, Opéra, Arc de Triomphe, Moulin Rouge, place des Vosges
from mon import pyramide
M('brique', '#a8573f', '#7a3a2a', scale=2.2, bump=.5, var=.22); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30); M('mrouge', '#b4262c', '#74131a', scale=1.4, bump=.3, var=.12); Glow('neonR', '#ff2420', 3.4, .15, '#ff5a30')
def aile(x0, x1, y0, y1, h, mat='lime'):
    bx(x0, x1, y0, y1, 0, h, mat, .05); cx, cy = (x0+x1)/2, (y0+y1)/2
    if x1-x0 > y1-y0: tiled((x0-.2, y0-.2, h), (x1+.2, y0-.2, h), (x1+.2, cy, h+1.6), (x0-.2, cy, h+1.6), 'slate', .6, .5); tiled((x1+.2, y1+.2, h), (x0-.2, y1+.2, h), (x0-.2, cy, h+1.6), (x1+.2, cy, h+1.6), 'slate', .6, .5)
    else: tiled((x1+.2, y0-.2, h), (x1+.2, y1+.2, h), (cx, y1+.2, h+1.6), (cx, y0-.2, h+1.6), 'slate', .6, .5); tiled((x0-.2, y1+.2, h), (x0-.2, y0-.2, h), (cx, y0-.2, h+1.6), (cx, y1+.2, h+1.6), 'slate', .6, .5)
    with G.grp('L0'):
        if x1-x0 > y1-y0: [bx(x-.3, x+.3, y0-.06, y0, h*.35, h*.8, 'win') for x in np.arange(x0+1, x1-.5, 1.5)]
        else: [bx(x1, x1+.06, y-.3, y+.3, h*.35, h*.8, 'win') for y in np.arange(y0+1, y1-.5, 1.5)]
bx(-39, -21, 53, 67, 0, .1, 'stone', 0); aile(-39, -21, 64, 67, 4.2); aile(-39, -36.4, 54, 64, 4.2); aile(-23.6, -21, 54, 64, 4.2)
with G.grp('L0'): pyramide(-30, 59, 2.6, 3.4)
with G.at(-6, 88, 0): bx(-5.5, 5.5, -4, 4.5, 0, 5, 'lime', .06); bx(-5.8, 5.8, -4.4, -3.6, 0, 3.6, 'lime', .05); lathe(0, .5, 5, [(4.2, 0), (4.0, 1.2), (3.0, 2.6), (1.4, 3.5), (.5, 3.8), (.5, 4.4), (0, 5.0)], 'copper', 20); [ball(q*5, -3.9, 5.6, .5, 'brass') for q in (-1, 1)]
with G.grp('L0'): [bx(-6+q*1.6-.5, -6+q*1.6+.5, 83.5, 83.6, 1.2, 3.2, 'win') for q in range(-3, 4)]
with G.at(30, 104, 0): bx(-4, -1.5, -1.6, 1.6, 0, 7.5, 'lime', .06); bx(1.5, 4, -1.6, 1.6, 0, 7.5, 'lime', .06); bx(-4, 4, -1.6, 1.6, 5.2, 8.6, 'lime', .06); bx(-4.3, 4.3, -1.9, 1.9, 8.6, 9.0, 'stone', .05)
with G.at(-24, 108, 0):
    bx(-4, 4, -2.5, 2, 0, 3.6, 'mrouge', .05); lathe(0, 0, 3.6, [(1.7, 0), (1.2, 3.2), (1.4, 3.3), (.6, 4.4), (0, 5.0)], 'mrouge', 10)
    with G.grp('L0'): bx(-3.2, 3.2, -2.58, -2.5, 1.9, 3.0, 'neonR'); [box(0, -1.9, 5.9, .25, .08, 6.0, 'neonR', 0, ry=a) for a in (pi/4, -pi/4)]
with G.at(-52, 68, 0):
    bx(-9, 9, -9, 9, 0, .12, 'gazon', 0); [aile(*a, 3.8, 'brique') for a in ((-10.5, 10.5, 9, 11.5), (-10.5, 10.5, -11.5, -9), (-11.5, -9, -9, 9), (9, 11.5, -9, 9))]; bx(-.8, .8, -.8, .8, 0, 2, 'lime', .05); [lathe(q*4.5, r*4.5, 0, [(1.3, 0), (1.3, .4), (.2, .5), (.2, 1.2)], 'stone', 12) for q in (-1, 1) for r in (-1, 1)]
with G.grp(None): pass
eiffel(E_[0], E_[1], 0, 32, 'iron', 1.25); 
with G.grp('L0'):
    with G.at(0, 0, 0): eiffel_l = None
    s = 32/300
    Glow('spark', '#ffa83e', 3.2, .5)
    f = lambda q: float(np.interp(q, [0, 28, 57, 86, 115, 150, 190, 230, 276], [62, 47, 35, 26.5, 20, 14, 9.8, 7.2, 5.2]))
    for a in (-1, 1):
        for b in (-1, 1): boxes([(E_[0]+s*a*(f(q)+1), E_[1]+s*b*(f(q)+1), s*q) for q in np.linspace(3, 276, 90)], .2, 'spark', .02)
    for q in (57, 115, 276): o = f(q)+7; boxes([(E_[0]+s*(sx*o if ax else k), E_[1]+s*(k if ax else sx*o), s*(q+1)) for ax in (0, 1) for sx in (-1, 1) for k in np.linspace(-o, o, 18)], .18, 'spark', .02)
    blobs([(E_[0], E_[1], s*290)], 1.3, 'spark')
    L = []
    for x in np.arange(-80, 70, 1.7):
        for sg in (-1, 1):
            for yy in np.arange(0, 120, .5):
                if abs(dist(x, yy)-6.2) < .25: L.append((x, yy, 1.0)); 
    blobs(L, .26, 'spark'); L2 = [(R.uniform(-60, 70), R.uniform(-2, 110), R.uniform(.9, 1.3)) for _ in range(900)]; blobs(L2, .24, 'spark')
for x, y in [ND, (0, 14), (-12, 18), (12, 14), (30, 22), (-30, 34), (-24, 24), (40, 40), (-6, 34), (8, 36), (20, 10), (-20, 8), (-38, 20), (36, 12), (0, 50), (-30, 60), (10, 70)]: lamp_light(x, y-2, 3.2, 'L0', 1300, (1, .66, .3), .4)
lamp_light(E_[0], E_[1], 13, 'L0', 2500, (1, .66, .3), 1)
# cathedral
with G.at(ND[0], ND[1], 0, rz=.35, sc=.42):
    for t in (-5.6, 5.6):
        bx(t-2.7, t+2.7, 0, 5.4, 0, 27, 'lime', .1)
        for zz in (8.5, 12.6, 17.5, 27): bx(t-3.2, t+3.2, -.65, 5.4, zz-.3, zz, 'stone', .06)
        for xx in (-1.15, 1.15): ring(1.15, 7.6, .28, -.35, .1, 'stone', t+xx, 18.4, True, 5); plate(arch(1.15, 7.6, x=t+xx, z=18.4, pointed=True), -.06, 0, 'black')
    bx(-3, 3, .5, 5, 0, 19, 'lime', .1); bx(-4.5, 4.5, 5, 30, 0, 17, 'lime', .1); tiled((-5, 5, 17), (-5, 30, 17), (0, 30, 25), (0, 5, 25), 'zinc', .8, .9); tiled((5, 30, 17), (5, 5, 17), (0, 5, 25), (0, 30, 25), 'zinc', .8, .9); lathe(0, 18, 24, [(1, 0), (.7, 6), (.5, 8), (0, 20)], 'zinc', 8)
    from mon import rosace; rosace(0, 0, 12.6, 2.2, -.14)
    for t in (-5.6, 0, 5.6): ring(2.6, 5.4, .8, -.5, .1, 'stone', t, 0, True, 6); plate(arch(2.6, 5.4, x=t, pointed=True), -.1, 0, 'win')
# white basilica on its hill
M('white', '#e9e2da', '#cdbfb6', scale=.5, bump=.1, var=.05)
lathe(-46, 112, 0, [(26, 0), (18, 5), (8, 9), (0, 10)], 'grass', 30)
with G.at(-46, 112, 9, sc=.6): cyl(0, 0, 0, 5, 9, 'white', 24); lathe(0, 0, 9, [(4.4, 0), (4.4, 4.5), (3.5, 7), (2.2, 9), (1, 10.2), (.75, 12), (0, 13.8)], 'white', 24); [(cyl(q*6.3, -2, 0, 2, 8.5, 'white', 16), lathe(q*6.3, -2, 8.5, [(1.9, 0), (1.6, 2.7), (.9, 3.9), (.25, 5), (0, 5.6)], 'white', 16)) for q in (-1, 1)]
# bridges
for x0 in (-18, 4, 26):
    i = PX.index(x0); b = PY[i]; d = np.array(pts[i+1])-np.array(pts[i-1]); a = math.atan2(d[1], d[0])
    with G.at(x0, b, 0, rz=a): bx(-1, 1, -7, 7, 1.0, 1.35, 'stone', .05); [bx(-1.05, 1.05, q-.45, q+.45, -.2, 1.1, 'stoneD', .1) for q in (-3.4, 0, 3.4)]; [bx(q-.1, q+.1, -7, 7, 1.35, 1.6, 'stone', .03) for q in (-.95, .95)]
if os.environ.get('CARTE'): go('carte', dict(pos=(-8, -44, 74), look=(-7, 64, 0), fov=38), ['L0'], fog=('#9a6a9c', 110, 320, .7, 0), sem=False)
else: go('pano', dict(pos=(0, -24, 22), look=(3, 44, 9.5), fov=36), ['L0'], fog=('#9a6a9c', 60, 230, .85, 0), sem=False)
