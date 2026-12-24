from riche import *; from far import *; from mon import *; import nd, basilique as BA; from nuit89 import *
reset(71); std(); lampmat()
S = G.sem
sky('#101a4c', '#5d4c98', '#f0957c', sun=(-.7, -.1, .45), sunE=1.6, suncol=(.75, .7, 1), strength=.62, clouds=('#d58aa0', .8), cscale=1.5, hor=.17, stars=2.5)
bx(-300, 300, -40, 600, -.5, -.02, 'dirtG'); Water('waterS', '#1d3c62', .07, .35, .4)
pts = [(-90, 62), (-45, 50), (-18, 30), (4, 22), (26, 30), (44, 52), (60, 90), (64, 160)]; V = []
for i, (a, b) in enumerate(pts): d = np.array(pts[min(i+1, len(pts)-1)])-np.array(pts[max(i-1, 0)]); n_ = np.array([-d[1], d[0]])/np.hypot(*d)*5; V += [(a-n_[0], b-n_[1], .02), (a+n_[0], b+n_[1], .02)]
G.add(V, [np.array([[2*i, 2*i+2, 2*i+3, 2*i+1] for i in range(len(pts)-1)])], 'waterS')
# l'horizon : les collines autour de Paris (Belleville, Meudon, Mont-Valérien), piquées de maisons et de lumières, à la place d'une bande vide
M('colline', '#2c3a5c', '#1e2846', scale=.12, bump=.6, var=.25); M('lointain', '#4a4a72', '#34365a', scale=.4, bump=.3, var=.3); Glow('loinG', '#ffbe66', 5, .3, '#ffe0a0')
def crete(x, y): return (max(0, (y-150)/130))**1.35*(15.5+5.5*math.sin(x*.021+1.2)+3.5*math.sin(x*.052+.4)+1.6*math.sin(x*.11+2))
X_ = np.linspace(-260, 270, 107); Y_ = np.linspace(132, 300, 29); Vc = [(x, y, crete(x, y)-.3) for y in Y_ for x in X_]; n_ = len(X_)
G.add(Vc, [np.array([[j*n_+i, j*n_+i+1, (j+1)*n_+i+1, (j+1)*n_+i] for j in range(len(Y_)-1) for i in range(n_-1)])], 'colline', True)
RC = random.Random(11); BC, BS, LC = [], [], []
for _ in range(5200):
    y = 128+150*RC.random()**1.25; x = RC.uniform(-.62*y-20, .62*y+30); h = RC.uniform(1.6, 4.6)*(1.25 if y < 170 else .8); w = RC.uniform(3, 7); z = crete(x, y)
    BC.append((x, y, z+h/2-.4)); BS.append((w, RC.uniform(3, 6), h))
    for _k in range(RC.choice((0, 1, 1, 2, 3))): LC.append((x+RC.uniform(-w/2, w/2), y-3.2, z+RC.uniform(.4, max(.6, h-.7))))
boxes(BC, BS, 'lointain', .05)
with G.grp('L0'): blobs(LC, .5, 'loinG')
PX, PY = [p[0] for p in pts], [p[1] for p in pts]
def dist(x, y):
    m = 1e9
    for (a, b), (c, d) in zip(pts[:-1], pts[1:]): v = (c-a, d-b); t = max(0, min(1, ((x-a)*v[0]+(y-b)*v[1])/(v[0]**2+v[1]**2))); m = min(m, math.hypot(x-a-v[0]*t, y-b-v[1]*t))
    return m
E_ = (22, 70); ND = (-16, 44)
LIEUX = [(-30, 60, 10), (-6, 88, 8.5), (30, 104, 7.5), (-24, 108, 6.5), (-52, 68, 13)]
city(-70, 80, -4, 130, 0, 4.2, lambda x, y: dist(x, y) < 8.2 or math.hypot(x-E_[0], y-E_[1]) < 13 or (abs(x-ND[0]) < 7 and -5 < y-ND[1] < 14) or any(math.hypot(x-a, y-b) < c for a, b, c in LIEUX), 12, .9, 1.0, 'L0', 1.5)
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
bx(-31.4, -28.6, 57.6, 60.4, 0, .5, 'lime', .05); lathe(-30, 59, .5, [(1.15, 0), (1.05, .5), (.8, .6), (.75, 1.3)], 'lime', 4, False); lathe(-30, 59, 1.8, [(.5, 0), (.33, 3.0), (.5, 3.1), (.5, 3.3)], 'lime', 4, False); sculpture('lionaile', -30, 59, 5.1, 'zincB' if 'zincB' in MATS else 'slate', .55)
with G.at(-30, 63.4, 0, sc=.55): pavillon_louvre()
osrc = open(os.path.join(HERE, 'opera.py')).read(); a_ = osrc.index("M('marb'"); b_ = osrc.index("with G.at(0, 8.8, Z0, sc=.74):"); c_ = osrc.index("# place : candélabres"); Z0 = 0
exec(osrc[a_:b_]+"def opera_bat():\n"+osrc[b_:c_].split('\n', 1)[1], globals())
with G.at(-6, 84.5, 0, sc=.42): opera_bat()
asrc = open(os.path.join(HERE, 'arc.py')).read(); a_ = asrc.index("# l'Arc de Triomphe"); b_ = asrc.index("    # flamme sous la voûte")
exec(asrc[a_:b_].replace("with G.at(0, AY, 0):", "with G.at(30, 102, 0, sc=.6):"), globals())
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
    Glow('spark', '#ff8a28', 2.5, .7, '#ffc878')
    f = lambda q: float(np.interp(q, [0, 28, 57, 86, 115, 150, 190, 230, 276], [62, 47, 35, 26.5, 20, 14, 9.8, 7.2, 5.2]))
    for a in (-1, 1):
        for b in (-1, 1): boxes([(E_[0]+s*a*(f(q)+1), E_[1]+s*b*(f(q)+1), s*q) for q in np.linspace(3, 276, 44)], .3, 'spark', .14)
    for q in (57, 115, 276): o = f(q)+7; boxes([(E_[0]+s*(sx*o if ax else k), E_[1]+s*(k if ax else sx*o), s*(q+1)) for ax in (0, 1) for sx in (-1, 1) for k in np.linspace(-o, o, 9)], .3, 'spark', .14)
    blobs([(E_[0], E_[1], s*290)], .9, 'spark')
    L = []
    for x in np.arange(-80, 70, 1.7):
        for sg in (-1, 1):
            for yy in np.arange(0, 120, .5):
                if abs(dist(x, yy)-6.2) < .25: L.append((x, yy, 1.0)); 
    blobs(L, .26, 'spark'); L2 = [(R.uniform(-60, 70), R.uniform(-2, 110), R.uniform(.9, 1.3)) for _ in range(900)]; blobs(L2, .24, 'spark')
for x, y in [ND, (0, 14), (-12, 18), (12, 14), (30, 22), (-30, 34), (-24, 24), (40, 40), (-6, 34), (8, 36), (20, 10), (-20, 8), (-38, 20), (36, 12), (0, 50), (-30, 60), (10, 70)]: lamp_light(x, y-2, 3.2, 'L0', 1300, (1, .66, .3), .4)
lamp_light(E_[0], E_[1], 13, 'L0', 2500, (1, .66, .3), 1)
# Notre-Dame, la vraie façade
_m0 = nd._mats
def _m1():
    _m0(); pierre('pierreND', '#d8c6a2', '#b09a76', '#e6d6b6', '#f8ecd0', '#5e4e3a', var=.16, sc=1.1, mq=.22); pierre('pierreNDs', '#c4ae88', '#987f5e', '#d4c09a', '#f0dfba', '#4e3e2c', var=.16, sc=1.3, mq=.25); Glow('rose1', '#5a7cff', 3.2, .7, '#b04cff'); Glow('rose2', '#ff5a6a', 3.4, .7, '#ffb04c'); Glow('vitrail', '#5a6ae8', 2.3, .6, '#a45aea')
nd._mats = _m1; import deco as D_; D_.mats(); BA.matieres_b()
# les rues au gaz : un semis de réverbères dorés, et la lueur chaude qu'ils posent sur les façades
Glow('gazV', '#ffc060', 9, .3, '#fff0c0'); RL = random.Random(5); PL = [(RL.uniform(-66, 76), RL.uniform(-3, 122)) for _ in range(1500)]
with G.grp('L0'): blobs([(x, y, RL.uniform(1.1, 1.5)) for x, y in PL if dist(x, y) > 5.6], .2, 'gazV')
for i in range(-5, 7):
    for j in range(0, 9): x, y = i * 11 + RL.uniform(-3, 3), j * 13 + RL.uniform(-3, 3); lamp_light(x, y, 2.6, 'L0', 520 + 60 * j, (1, .68, .34), .5)
for (x, y), e in (((-30, 56), 1500), ((-6, 80), 1500), ((30, 97), 1500), ((-46, 100), 2600), ((-52, 60), 1200), (E_, 2600)): lamp_light(x, y - 2, 4, 'L0', e, (1, .74, .42), 1)
with G.at(ND[0], ND[1], 0, rz=.35): nd.notre_dame(0, 0, .62)
# white basilica on its hill
M('white', '#e9e2da', '#cdbfb6', scale=.5, bump=.1, var=.05)
lathe(-46, 112, 0, [(26, 0), (18, 5), (8, 9), (0, 10)], 'grass', 30)
with G.at(-46, 110, 9, sc=.34): BA.basilique()
# bridges
for x0 in (-18, 4, 26):
    i = PX.index(x0); b = PY[i]; d = np.array(pts[i+1])-np.array(pts[i-1]); a = math.atan2(d[1], d[0])
    with G.at(x0, b, 0, rz=a): bx(-1, 1, -7, 7, 1.0, 1.35, 'stone', .05); [bx(-1.05, 1.05, q-.45, q+.45, -.2, 1.1, 'stoneD', .1) for q in (-3.4, 0, 3.4)]; [bx(q-.1, q+.1, -7, 7, 1.35, 1.6, 'stone', .03) for q in (-.95, .95)]
VUES = dict(vue_nd=dict(pos=(-16+.34*30, 44-.94*30, 20), look=(-16, 44, 6), fov=40),
            vue_louvre=dict(pos=(-30, 32, 24), look=(-30, 61, 3), fov=40),
            vue_opera=dict(pos=(-6, 60, 20), look=(-6, 86, 4.5), fov=40),
            vue_sacre=dict(pos=(-46, 74, 30), look=(-46, 110, 12), fov=40),
            vue_arc=dict(pos=(30, 78, 18), look=(30, 103, 5), fov=40),
            vue_tour=dict(pos=(4, 28, 16), look=(22, 70, 13), fov=44))
if 'fenetre' in sys.argv:   # Paris contemplé depuis la fenêtre du séjour : rideaux orange, garde-corps de fonte, géraniums, bougie sur la rambarde
    M('orange', '#c8682a', '#9a4618', hue=.0, scale=30, bump=.12, var=.05, rough=.62); M('voileF', '#efe6d2', '#d8ccb2', hue=.0, scale=40, bump=.08, var=.04, rough=.9); M('fonteF', '#20282a', '#0e1416', hue=.0, scale=30, bump=.15, var=.08, metal=.6, rough=.34); M('boisF_', '#d8cfba', '#bcb29a', hue=.0, scale=20, bump=.05, var=.03, rough=.5); M('dorF', '#e2b04a', '#8a5a1a', hue=.0, metal=1, rough=.28, scale=20, bump=.05, var=.08); M('terreF', '#b4603a', '#8a4426', hue=.0, scale=20, bump=.2, var=.1); M('cireF', '#f6ecd6', '#d8c8a2', rough=.5, bump=.02, var=.05); Glow('flF', '#ff9a34', 9, .4, '#fff0b8')
    def pan(x, z0, z1, w, y, m, q, plis=6, noue=None):
        U = np.linspace(-w / 2, w / 2, plis * 10 + 1); T = np.linspace(0, 1, 25); V_ = []
        for t in T: k = 1 - (.55 * math.exp(-((t - noue) / .16) ** 2) if noue else 0); V_ += [(x + q * w * (.5 - .5 * k) + u * k, y - .035 * math.sin((u / w + .5) * plis * 2 * pi) * (.6 + .5 * t) - .012 * math.sin(u * 60 + t * 9), z1 - (z1 - z0) * t) for u in U]
        n = len(U); G.add(V_, [np.array([[a * n + b, a * n + b + 1, (a + 1) * n + b + 1, (a + 1) * n + b] for a in range(24) for b in range(n - 1)])], m, True)
    with G.at(0, -24, 22, rz=-math.atan2(3, 68)):
        for q in (-1, 1):
            pan(q * 1.42, -2.2, .9, .62, 2.56, 'orange', q * .0, 7, .61); pan(q * 1.3, -2.2, .9, .34, 2.85, 'voileF', q, 6); bx(q * 1.24 - .05, q * 1.24 + .05, 2.96, 3.1, -2.2, .9, 'boisF_', .01); bx(q * 1.17 - .012, q * 1.17 + .012, 2.98, 3.04, -2.2, .9, 'dorF', .003)
            a_, b_ = sorted((q * 1.27, q * 3.2)); bx(a_, b_, 3.0, 3.12, -2.6, 1.2, 'boisF_', .01); lathe(q * 1.46, 2.56, -.92, [(.15, 0), (.17, .03), (.15, .06)], 'dorF', 28, cap=False)
        bx(-3, 3, 2.2, 3.3, -2.0, -1.72, 'boisF_', .01); bx(-3, 3, 2.96, 3.14, .8, 1.3, 'boisF_', .01)
        # le garde-corps : volutes de fonte et main courante
        for z, r in ((-.86, .032), (-.93, .012), (-1.55, .016)): line((-1.8, 3.62, z), (1.8, 3.62, z), r, 'fonteF', 12)
        for k in range(13):
            x = -1.5 + k * .25; line((x, 3.62, -.93), (x, 3.62, -1.55), .009, 'fonteF', 8); ball(x, 3.62, -.93, .016, 'dorF'); c = x + .125
            for s_ in (-1, 1): tube([(c + s_ * (.052 - .042 * t / 5.2) * math.cos(t) - s_ * .0, 3.62, -1.1 + s_ * .055 + (.052 - .042 * t / 5.2) * math.sin(t) * s_) for t in np.linspace(0, 5.2, 22)], .0065, 'fonteF', 6)
            tube([(c, 3.62, -.94), (c, 3.62, -1.0)], .007, 'fonteF', 6); tube([(c, 3.62, -1.2), (c - .04, 3.62, -1.34), (c, 3.62, -1.5), (c + .04, 3.62, -1.34), (c, 3.62, -1.2)], .0065, 'fonteF', 6)
        bx(-1.8, 1.8, 3.2, 3.8, -1.72, -1.6, 'boisF_', .02)
        # géraniums à droite, bougeoir à gauche
        for x in (.78, 1.02): lathe(x, 3.42, -1.6, [(.075, 0), (.1, .16), (.11, .17), (.11, .2), (.09, .2)], 'terreF', 24); leaves([(x + R.gauss(0, .07), 3.42 + R.gauss(0, .06), -1.4 + R.uniform(0, .26)) for _ in range(260)], .045, 'leaf'); [blobs([(x + a + R.gauss(0, .014), 3.4 + R.gauss(0, .02), z + R.gauss(0, .012)) for _ in range(9)], .024, 'clothR') for a, z in ((-.07, -1.12), (.03, -1.06), (.09, -1.15), (-.01, -1.2))]
        lathe(-.86, 3.5, -.828, [(.075, 0), (.08, .008), (.03, .014), (.018, .05), (.026, .07)], 'dorF', 24); cyl(-.86, 3.5, -.76, .017, .13, 'cireF', 14); lathe(-.86, 3.5, -.625, [(0, 0), (.013, .018), (.01, .042), (0, .075)], 'flF', 12); lamp_light(-.86, 3.44, -.56, None, 1.1, (1, .62, .3), .015)
        lamp_light(0, 1.0, .1, None, 26, (1, .7, .4), .3)
    go('fenetre', dict(pos=(0, -24, 22), look=(3, 44, 9.5), fov=36), ['L0'], fog=('#443b76', 60, 230, .9, 0), sem=False)
elif os.environ.get('VUE'): go(os.environ['VUE'], VUES[os.environ['VUE']], ['L0'], fog=('#9a6a9c', 60, 230, .6, 0), sem=False)
elif (os.environ.get('CARTE') or 'carte' in sys.argv): go('carte', dict(pos=(-8, -44, 74), look=(-7, 64, 0), fov=38), ['L0'], fog=('#34346e', 110, 320, .5, 0), sem=False)
else: go('pano', dict(pos=(0, -24, 22), look=(3, 44, 9.5), fov=36), ['L0'], fog=('#3a3468', 60, 230, .8, 0), sem=False)
