from riche import *; from mon import *
from nuit89 import *
reset(90); std(); lampmat(); S = G.sem
sky('#141c4a', '#4a4a86', '#a07aa0', sun=(.4, .5, .6), sunE=1.3, suncol=(.6, .7, 1), strength=.5, clouds=('#8a7aa8', .8), cscale=1.5, hor=.16, stars=3)
arealight(-4, -16, 14, 14, 460, (.5, .62, 1), (0, 2, 0))
M('mousse', '#62744a', '#3a4e2e', scale=2.2, bump=.9, var=.2, bscale=26); M('granit', '#8c8c96', '#5c5c68', scale=2.4, bump=.5, var=.2, dirt=('#3e4a34', 1.2, .4)); M('marbreT', '#cfcabd', '#9c9688', scale=1.6, bump=.25, var=.12, dirt=('#4a5640', 1.1, .35))
M('gres', '#a89a80', '#786a54', scale=2, bump=.5, var=.2, dirt=('#3e4a34', 1.2, .4)); Glow('bougie', '#ffb04a', 4.2, .3, '#ff7a2a'); Glow('vitT', '#6a5cff', 1.8, .7, '#ff5a8a')
RR = random.Random(7)
# le sol : terre moussue, allée pavée qui monte, allée de traverse
bx(-70, 70, -22, 70, -.4, 0, 'mousse', 0); cobbles(-2.1, 2.1, -7.6, 26, .0, .36); cobbles(-26, 26, 1.6, 4.6, .0, .36)
# l'allée d'entrée en bas, de gauche à droite : avec l'allée principale elle forme un T ; on entre et on sort par sa gauche (vers la place des Vosges)
cobbles(-28, 28, -10.6, -7.4, .0, .36); boxes([(x, y, .0) for y in (-10.75, -7.25) for x in np.arange(-28, 28.1, 1.0) if y < -8 or abs(x) > 2.6], (.96, .22, .2), 'stoneD', .04)
boxes([(s*2.25, y, .0) for s in (-1, 1) for y in np.arange(-6.8, 26, 1.0)], (.22, .96, .2), 'stoneD', .04)
for k in range(300): x, y = RR.uniform(-16, 16), RR.uniform(-14, 22); box(x, y, .02+RR.random()*.02, .16, .1, .012, RR.choice(['leafA', 'leafA', 'leaf']), 0, rz=RR.uniform(0, 3))
def bougie(x, y, z, n=None):
    lathe(x, y, z, [(.05, 0), (.05, .12)], 'clothR', 6)
    with G.grp(n): ball(x, y, z+.17, .04, 'bougie', (1, 1, 1.5))
    lamp_light(x, y, z+.3, n, 26, (1, .6, .25), .06)
def dalle(m='granit', croix=False, n=None):
    bx(-.62, .62, -1.2, 1.2, 0, .26, m, .04); bx(-.5, .5, -1.08, 1.08, .26, .4, m, .04)
    if croix: bx(-.1, .1, 1.08, 1.28, 0, 2.1, m, .03); bx(-.46, .46, 1.08, 1.28, 1.38, 1.6, m, .03); bx(-.3, .3, 1.0, 1.36, 0, .5, m, .04)
    else: bx(-.56, .56, 1.06, 1.3, 0, 1.25, m, .05); ball(0, 1.18, 1.25, .56, m, (1, .2, .5)); bx(-.04, .04, 1.04, 1.07, .55, 1.25, 'stoneD', 0); bx(-.2, .2, 1.04, 1.07, .92, 1.0, 'stoneD', 0)
    if RR.random() < .6: potplant(RR.choice([-.35, .35]), -.7, .4, .13, fl=RR.choice(['flower', 'flowerV']))
    if RR.random() < .45: bougie(RR.uniform(-.2, .2), -.2, .4, n)
def chapelle(w=2.3, h=3.5, m='gres', n=None):
    bx(-w/2-.2, w/2+.2, -.5, 2.9, 0, .22, m, .04); bx(-w/2, w/2, 0, 2.7, .22, h, m, .05); [bx(s*(w/2-.12)-.14, s*(w/2-.12)+.14, -.1, .02, .22, h, 'stone', .03) for s in (-1, 1)]
    ring(.95, 2.2, .16, -.12, .02, 'stone', 0, .22, True, 7); plate(arch(.95, 2.2, pointed=True), -.03, .0, 'black'); bx(-.44, .44, -.06, -.02, .24, 1.9, 'ironG', .01); [bx(q-.02, q+.02, -.08, -.05, .24, 2.1, 'ironG', 0) for q in (-.3, -.1, .1, .3)]
    with G.grp(n): lathe(0, 0, 0, [(.001, 0), (.001, .001)], 'stone', 3); plate([(.26*math.cos(a), h-.55+.26*math.sin(a)) for a in np.linspace(0, 2*pi, 13)[:-1]], -.05, -.02, 'vitT')
    ring(.62, .62, .08, -.08, .0, 'stone', 0, h-.86, False, 12) if False else None
    V = [(-w/2-.25, -.25, h), (w/2+.25, -.25, h), (w/2+.25, 2.95, h), (-w/2-.25, 2.95, h), (0, -.25, h+1.1), (0, 2.95, h+1.1)]; G.add(V, [np.array([[0, 1, 4]]), np.array([[3, 5, 2]]), np.array([[1, 2, 5, 4]]), np.array([[0, 4, 5, 3]])], 'slate')
    bx(-w/2-.3, w/2+.3, -.3, 3.0, h-.08, h+.08, 'stone', .03); bx(-.06, .06, -.2, -.08, h+1.1, h+1.9, 'stone', .02); bx(-.28, .28, -.2, -.08, h+1.5, h+1.64, 'stone', .02)
    for q in range(2): bx(-.8, .8, -.5-q*.28, 0, 0, .2-q*.09, m, .02)
def obelisque(h=3.6, m='granit'):
    bx(-.6, .6, -.6, .6, 0, .5, m, .04); bx(-.45, .45, -.45, .45, .5, .9, m, .04)
    with G.at(0, 0, .9, rz=pi/4): lathe(0, 0, 0, [(.5, 0), (.34, h), (0, h+.55)], m, 4)
def ange(n=None):
    bx(-.6, .6, -.6, .6, 0, .35, 'granit', .04); bx(-.46, .46, -.46, .46, .35, 1.5, 'marbreT', .04); bx(-.54, .54, -.54, .54, 1.5, 1.64, 'marbreT', .03); statue(0, 0, 1.64, 1.0, 'marbreT', True); bougie(0, -.52, .35, n)
def urne(m='marbreT'):
    bx(-.42, .42, -.42, .42, 0, 1.2, m, .04); bx(-.5, .5, -.5, .5, 1.2, 1.32, m, .03); lathe(0, 0, 1.32, [(.16, 0), (.12, .08), (.3, .3), (.34, .5), (.2, .66), (.24, .72), (.06, .8), (0, .9)], m, 14)
def enclos(w, d):
    railing([(-w/2, -d/2, 0), (w/2, -d/2, 0), (w/2, d/2, 0), (-w/2, d/2, 0), (-w/2, -d/2, 0)], .6, 'ironG', .14, .012)
# les rangées de tombes de part et d'autre de l'allée
k = 0
for sx in (-1, 1):
    for xi, x in enumerate((4.3, 7.4, 10.8, 14.4)):
        for yi, y in enumerate([-4.6, -1.5]+np.arange(7.2, 21, 3.5).tolist()):
            k += 1; n = ['L0', 'L1', 'L2', None][k % 4]; r = RR.random(); big = y > 6 and (xi+yi) % 3 == 0
            with G.at(sx*x+RR.uniform(-.15, .15), y+RR.uniform(-.2, .2), 0, rz=RR.gauss(0, .04)):
                if big: chapelle(2.2+RR.random()*.4, 3.2+RR.random()*.8, RR.choice(['gres', 'granit', 'marbreT']), n); S['block'].append((sx*x, y+1.3, 1.5))
                elif r < .42: dalle(RR.choice(['granit', 'gres', 'marbreT']), False, n)
                elif r < .68: dalle(RR.choice(['granit', 'gres']), True, n)
                elif r < .8: obelisque(2.6+RR.random()*1.6, RR.choice(['granit', 'gres']))
                elif r < .9: ange(n)
                else: urne()
                if not big and RR.random() < .3: enclos(1.6, 2.9)
# les vieux arbres, les lanternes, le mur d'enceinte, la ville au loin
for i, (x, y) in enumerate(((-5.9, -3.6), (5.9, 5.9), (-9.2, 12.4), (9.4, -6.6), (-12.8, 4.4), (12.6, 14.2), (-3.2, 23), (3.6, 24))): tree(x, y, 0, 6.2, 2.5, 'leafA' if i % 2 else 'leaf', 6500, 400+i); S['block'].append((x, y, .6))
lamppost(-2.9, -2.4, 0, 3.0, 'L0', 420); lamppost(-8.6, -7.0, 0, 3.0, 'L1', 420); lamppost(6.2, -11.0, 0, 3.0, 'L2', 420); lamppost(2.9, 6.6, 0, 3.0, 'L1', 420); lamppost(-2.9, 14.6, 0, 3.0, 'L2', 420)
with G.at(0, 27, 0): masonry(-40, 40, 0, 3.4, 0, 'stoneD', .9, .42); bx(-40, 40, 0, .5, 3.4, 3.6, 'stone', .04); ring(3.2, 4.6, .4, -.2, .5, 'stone', 0, 0, False, 9); plate(arch(3.2, 4.6), .1, .2, 'black')
for x in np.arange(-36, 37, 6): tree(x, 30+RR.uniform(0, 3), 0, 7, 2.8, 'leaf', 4000, 500+int(x), ring_=False)
ville_fond(40, 70, 22)
bouche(8.6, 3.1, -pi/2)
S['walk'] += [[(-2, -9, 0), (2, -9, 0), (2, 20, 0), (-2, 20, 0)], [(-26, -10.4, 0), (26, -10.4, 0), (26, -7.6, 0), (-26, -7.6, 0)]]; S['pts'].update(start=[0, -9, 0])
go('lachaise', dict(pos=(0, -25.5, 10.8), look=(0, 1.6, 3.0), fov=37), ['L0', 'L1', 'L2'], fog=('#5a5a8c', 26, 100, .7, 0))
