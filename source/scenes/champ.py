from riche import *; from mon import *; from far import *
from nuit89 import *
reset(86); std(); lampmat(); S = G.sem
sky('#16246a', '#6c62a6', '#f09a78', sun=(-.5, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d090a4', .8), cscale=1.4, hor=.18, stars=2.5)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
M('fer', '#7a4630', '#4a281a', scale=2, bump=.3, var=.18, rough=.42, metal=.5, dirt=('#9a5a34', 1.6, .3)); M('gravier', '#cdb892', '#a08a66', scale=9, bump=.9, var=.1, bscale=40); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30)
bx(-80, 80, -18, 90, -.4, 0, 'gazon', 0); bx(-4.2, 4.2, -18, 30, -.2, .03, 'gravier', 0); bx(-30, -4.2, 9.5, 13, -.2, .03, 'gravier', 0); bx(4.2, 30, 9.5, 13, -.2, .03, 'gravier', 0)
for s in (-1, 1):
    boxes([(s*4.3, y, .06) for y in np.arange(-16.9, 9.4, .9)], (.22, .86, .2), 'stone', .04)
    # touffes d'herbe et massifs
    n = 2600; X = NR.uniform(4.6, 15, n)*s; Y = NR.uniform(-16, 9, n); leaves(np.stack([X, Y, np.full(n, .07)], 1), .16, 'leaf', flat=.7)
    for k, yy in enumerate((-6.5, -1, 4.5)):
        lathe(s*7.4, yy, 0, [(1.35, 0), (1.3, .16), (1.1, .2)], 'stone', 22); bush(s*7.4, yy, .42, 1.05, 'leaf', s=(1, 1, .45), fl=['flower', 'flowerV', 'flower'][k]); S['block'].append((s*7.4, yy, 1.5))
    for k, yy in enumerate((-9, -3.5, 2, 7.5)): tree(s*12.4, yy, 0, 6, 2.2, 'leafA' if (k+s) % 2 else 'leaf', 8000, 40+k+s, ring_=False)
    for yy in (16, 21): tree(s*20, yy, 0, 6.5, 2.4, 'leaf', 6000, 60+yy+s, ring_=False)
# la tour
eiffel(0, 27, 0, 78, 'fer', 1.0, lights='winS')
for s in (-1, 1):
    for q in (-1, 1): bx(s*13.9-2.6+0, s*13.9+2.6, 27+q*13.9-2.6, 27+q*13.9+2.6, 0, 1.3, 'stone', .1)
# au fond du jardin, le palais de l'Exposition de 1889 : le Dôme central, ses galeries vitrées, ses pavillons à coupole, tout allumés au gaz
Glow('verriere', '#ffb454', 1.7, .35, '#ffd98a'); M('tuileB', '#2f6f9a', '#1c4766', scale=1.4, bump=.3, var=.3, rough=.4); M('orE', '#e8b850', '#a06c1c', metal=.8, rough=.32, scale=3, bump=.2, var=.12)
def dome_e(x, y, z, r, k=1.0, n=16):
    P = [(1.0, 0), (1.03, .3), (.98, .62), (.84, .95), (.6, 1.22), (.34, 1.38), (.16, 1.44)]; lathe(x, y, z, [(r*1.1, 0), (r*1.14, .12*r), (r*1.02, .16*r)], 'orE', 40); lathe(x, y, z+.14*r, [(p*r, q*r*k) for p, q in P], 'tuileB', 40)
    for q in range(n): a = q*2*pi/n; tube([(x+p*r*1.01*math.cos(a), y+p*r*1.01*math.sin(a), z+.14*r+h*r*k) for p, h in P], r*.028, 'orE', 6)
    lathe(x, y, z+.14*r+1.42*r*k, [(r*.2, 0), (r*.2, r*.26), (r*.26, r*.3), (r*.12, r*.5), (r*.03, r*.62), (0, r*.95)], 'orE', 16); [plate_e(x, y, z, r, q*2*pi/12) for q in range(12)]
def plate_e(x, y, z, r, a):
    with G.at(x+r*.985*math.cos(a), y+r*.985*math.sin(a), z+.3*r, rz=a+pi/2): plate(arch(r*.2, r*.3), -.06*r, .0, 'verriere')
with G.at(0, 74, 0):
    bx(-7, 7, 0, 12, 0, 11, 'lime', .05); cyl(0, 6, 11, 6.2, 4.4, 'lime', 40); None
    for q in range(16):
        a = q*pi/8
        if math.sin(a) < .3:
            with G.at(6.22*math.cos(a), 6+6.22*math.sin(a), 11.4, rz=a+pi/2): ring(1.3, 3.0, .2, -.2, .05, 'orE', 0, 0, n=8); plate(arch(1.3, 3.0), -.08, 0, 'verriere')
    dome_e(0, 6, 15.4, 6.0, 1.0)
    ring(7.0, 9.4, .8, -.6, .1, 'stone', 0, 0, n=20); plate(arch(7.0, 9.4, n=20), -.2, -.1, 'verriere'); [line((3.5*math.cos(t)*.98, -.3, 5.9+3.5*math.sin(t)*.98), (0, -.3, 5.9), .07, 'orE', 5) for t in np.linspace(.2, pi-.2, 9)]; [bx(x-.07, x+.07, -.35, -.2, 0, 5.9+math.sqrt(12.2-x*x), 'orE', 0) for x in (-2.3, -1.15, 0, 1.15, 2.3)]
    bx(-7.6, 7.6, -.6, .2, 10.6, 11.2, 'orE', .05)
    for s in (-1, 1):
        for k in range(11):
            c = s*(9.2+k*4.0); bx(c-2, c+2, .4, 9, 0, 6.4, 'lime', .03); ring(2.8, 5.0, .3, .1, .5, 'stone', c, 0, n=9); plate(arch(2.8, 5.0, x=c), .3, .4, 'verriere'); [bx(c+q-.05, c+q+.05, .2, .3, 0, 4.8, 'orE', 0) for q in (-.7, 0, .7)]; bx(c+1.8, c+2.2, .0, .6, 0, 7.2, 'stone', .04); ball(c+2.0, .3, 7.5, .3, 'orE')
        bx(min(s*7, s*53), max(s*7, s*53), .1, 9, 6.4, 7.0, 'orE', .04); G.add([(s*7, .2, 7), (s*53, .2, 7), (s*53, 5, 9.4), (s*7, 5, 9.4)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'tuileB')
        for c in (s*24, s*46): bx(c-3, c+3, -.8, 7, 0, 9.4, 'lime', .05); ring(3.0, 6.0, .4, -1.1, -.7, 'stone', c, 0, n=10); plate(arch(3.0, 6.0, x=c), -.95, -.85, 'verriere'); dome_e(c, 3, 9.4, 3.0, 1.1, 12)
for x in np.linspace(-44, 44, 12): lamp_light(x, 70, 1.2, None, 1500, (1, .66, .34), .8)
city(-130, 130, 100, 170, 0, 6.0, None, 44, .5, 1.0)
# les parterres d'eau et les fontaines lumineuses de l'Exposition, sous la tour
for s in (-1, 1): bassin(s*3.4, 31, 2.0)
lamppost(-3.5, -2.4, 0, 3.3, 'L0', 620); lamppost(3.5, 3.0, 0, 3.3, 'L1', 620); lamppost(-3.5, 7.6, 0, 3.3, 'L2', 620)
bench(-6.2, -4.4, -pi/2); bench(-3.4, 2.6, pi/2)
# kiosque à ballons
with G.at(5.6, -7.0, 0):
    cyl(0, 0, 0, .5, 1.0, 'woodR', 8); lathe(0, 0, 2.3, [(1.1, 0), (.6, .3), (.1, .55), (0, .8)], 'clothR', 8); [line((.42*math.cos(a), .42*math.sin(a), 1), (.9*math.cos(a), .9*math.sin(a), 2.3), .02, 'brass', 5) for a in np.arange(0, 6.28, pi/2)]
    for k in range(7): a = k*.9; p = (.5*math.cos(a), .5*math.sin(a), 3.2+.25*(k % 3)); ball(*p, .22, ['clothR', 'clothB', 'brass', 'flowerV', 'leaf', 'clothW', 'flower'][k], (1, 1, 1.2)); line((0, 0, 1.1), (p[0], p[1], p[2]-.25), .006, 'cloth', 4)
S['block'].append((5.6, -7.0, .8))
pied([(s_*13.9, 12.2, 1.6) for s_ in (-1, 1)], 900, r=.6); pied([(s_*7, 15, .5) for s_ in (-1, 1)], 500, r=.6); pied([(s_*9, 22, 14) for s_ in (-1, 1)], 900, r=.8)   # les becs de gaz de 1889 au pied de la tour
S['walk'] += [[(-6.0, -11.4, 0), (6.0, -11.4, 0), (8.2, -2, 0), (-8.2, -2, 0)], [(-8.2, -2, 0), (8.2, -2, 0), (9, 9, 0), (-9, 9, 0)]]
S['pts'].update(start=[0, -6.6, 0], tour=[0, 8.4, 0]); S['exits'].update(sortie=[0, -9, 1])
bouche(4.0, -1.5)
go('champ', dict(pos=(0, -26.5, 10.8), look=(0, -0.1, 4.6), fov=38), ['L0', 'L1', 'L2'], fog=('#9a80ac', 40, 130, .6, 0))
