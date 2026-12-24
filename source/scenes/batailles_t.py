# peint les grandes toiles de batailles du château (scènes imaginaires) : cavaliers sculptés, drapeaux, fumée, ciel d'orage, puis passage au pinceau
import sys; NB = int([a for a in sys.argv if a in '123'][0])
from riche import *; from far import *; from mon import *
import bpy; from lib import sculpture
reset(300 + NB); std(); r = random.Random(NB * 7)
sky(*(('#5a6a88', '#c8b48a', '#f0cc8a'), ('#4a5670', '#a89a86', '#e8b070'), ('#6a7488', '#b8a88c', '#f4d8a0'))[NB - 1], sun=(.4, .5, .5), sunE=3.2, suncol=(1, .86, .62), strength=1.1, clouds=('#f2e6cc', 1.3), cscale=1.1, hor=.2)
M('solT', '#8a7448', '#5c4a2c', scale=1.6, bump=.8, var=.4, rough=.95); bx(-120, 120, -20, 200, -.5, 0, 'solT', 0); M('chair_', '#e0b090', '#c08a68'); M('noir_', '#2a2422', '#161210'); M('or__', '#d8a840', '#94682a', metal=.8, rough=.35); M('fum', '#f0e8da', '#cfc4b0', scale=.8, bump=.2, var=.12, rough=1); M('fumS', '#8a7e74', '#5c5450', scale=.8, bump=.2, var=.2, rough=1)
for n, c in (('uB', '#2c4a8a'), ('uR', '#a03028'), ('uV', '#3c5c3c'), ('uW', '#e8dfc8'), ('uG', '#7c7468'), ('pB', '#e6ddca'), ('dB', '#2c50a0'), ('dW', '#f0e8d8'), ('dR', '#b8322c'), ('hB', '#f0e6d2'), ('hN', '#2e2420'), ('hM', '#7a4a2a'), ('hG', '#a89a88')): M(n, c, c, scale=3, bump=.1, var=.16)
def soldat(x, y, z, c, s=1.0, rz=0, sabre=True, a=0, assis=False):
    with G.at(x, y, z, rz=rz, sc=s):
        if not assis: [tube([(q * .1, 0, .85), (q * .16, -.1 * q * math.sin(a), .45), (q * .14, .22 * q * math.sin(a), .02)], [.1, .08, .07], 'pB', 8) for q in (-1, 1)]
        lathe(0, 0, .78, [(.2, 0), (.17, .15), (.2, .45), (.1, .62), (0, .64)], c, 14); ball(0, 0, 1.56, .11, 'chair_'); lathe(0, 0, 1.62, [(.12, 0), (.11, .06), (.13, .26), (0, .27)], 'noir_', 14); ball(0, -.12, 1.76, .035, 'or__'); line((-.18, -.02, 1.38), (.16, -.14, .86), .03, 'pB', 6)
        A = r.uniform(.4, 1.3); tube([(.2, 0, 1.32), (.42, -.05, 1.32 + .25 * math.sin(A)), (.52, -.12, 1.32 + .6 * math.sin(A))], [.07, .06, .05], c, 8); sabre and line((.52, -.12, 1.32 + .6 * math.sin(A)), (.52 + .75 * math.cos(A), -.15, 1.32 + .6 * math.sin(A) + .75 * math.sin(A)), .018, 'uW', 5); tube([(-.2, 0, 1.32), (-.34, -.16, 1.08), (-.14, -.3, 1.0)], [.07, .06, .05], c, 8)
def cavalier(x, y, s, c, h, rz, f=0):
    with G.at(x, y, 0, rz=rz, sc=s): [sculpture('cl_%s_%d' % (n_, f), 1.2, 0, 0, m, 1.0, 0) for n_, m in (('robe', h), ('crin', 'hN'), ('bas', h), ('sabot', 'hN'), ('balz', 'hB'), ('oeilc', 'hN'))]; [tube([(0, q * .2, 1.5), (-.25, q * .42, 1.15), (-.1, q * .42, .7)], [.12, .1, .08], 'pB', 8) for q in (-1, 1)]; bx(-.4, .45, -.36, .36, 1.35, 1.53, 'uR', .06)
    with G.at(x, y, 0, rz=rz, sc=s):
        with G.at(0, 0, .78): soldat(0, 0, 0, c, 1.0, -pi / 2, True, 0, True)
def drapeau(x, y, z, s, rz=0):
    with G.at(x, y, z, rz=rz, sc=s):
        line((0, 0, 0), (0, 0, 3.4), .04, 'hM', 6); lathe(0, 0, 3.4, [(.07, 0), (.1, .08), (0, .3)], 'or__', 8); n = 16
        for k, m in enumerate(('dB', 'dW', 'dR')): V = [(x_ * 1.9, .16 * math.sin(x_ * 7 + NB), 3.3 - z_ * 1.35 + .12 * math.sin(x_ * 5)) for x_ in np.linspace(k / 3, (k + 1) / 3, n) for z_ in (0, 1)]; G.add(V, [np.array([[2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2] for i in range(n - 1)] + [[2 * i + 2, 2 * i + 3, 2 * i + 1, 2 * i] for i in range(n - 1)])], m, True)
U = (('uB', 'uR', 'uW'), ('uV', 'uB', 'uG'), ('uR', 'uW', 'uB'))[NB - 1]; HC = ('hB', 'hM', 'hN', 'hG', 'hM')
d = -1 if NB != 2 else 1; rz0 = 0 if d < 0 else pi
cavalier(*((-1.6, 0), (1.8, 0), (-.4, -.4))[NB - 1], 1.35, U[0], 'hB', rz0 + .15, 2); [cavalier(x + r.uniform(-.4, .4), y, 1.1, U[k % 2], HC[(k + NB) % 5], rz0 + r.uniform(-.3, .3), k % 8) for k, (x, y) in enumerate(((-6.0, 2.4), (3.6, 2.0), (7.0, 3.8), (-3.2, 4.8), (1.0, 5.6), (10.5, 6.5), (-9.5, 6.0), (5.2, 8.5), (-6.5, 9), (-1.5, 10)))]
for k in range(110): x, y = r.uniform(-26, 26), r.uniform(12, 46); soldat(x, y, 0, U[0] if x < r.uniform(-6, 6) else U[2 if k % 3 else 1], 1.05, (pi / 2 if x < 0 else -pi / 2) + r.uniform(-.5, .5), k % 3 > 0, r.uniform(-1, 1))
for x, y in ((-5.5, -.2), (5.5, .4), (8.6, -.4)): soldat(x, y, 0, U[1], 1.25, r.uniform(-1, 1), True, r.uniform(-1, 1))
drapeau(*((2.6, 1.0, 0), (-3.8, 1.0, 0), (4.4, .6, 0))[NB - 1], 1.35, .1); [drapeau(r.uniform(-18, 18), r.uniform(12, 34), 0, 1.3, r.uniform(-.4, .4)) for _ in range(9)]
for k in range(3 if NB != 3 else 5):
    x = (-11 + k * 3.2) if NB != 1 else 9 + k * 3; y = 3 + k * 2.5
    with G.at(x, y, 0, rz=.5 * d): line((-.2, 0, .85), (1.5, 0, 1.1), .17, 'or__', 14); [(tube([(-.1 + .75 * math.cos(t), q * .55, .75 + .75 * math.sin(t)) for t in np.linspace(0, 2 * pi, 21)], .07, 'hM', 7), [line((-.1, q * .55, .75), (-.1 + .7 * math.cos(t), q * .55, .75 + .7 * math.sin(t)), .035, 'hM', 5) for t in np.arange(8) * pi / 4]) for q in (-1, 1)]
for k in range(26):
    x, y = r.uniform(-30, 30), r.uniform(9, 50); m = 'fum' if r.random() < .7 else 'fumS'; [ball(x + r.uniform(-2.4, 2.4), y + r.uniform(-1, 1), r.uniform(.3, 3.6), r.uniform(.7, 1.9), m) for _ in range(9)]
for x in np.arange(-60, 60, 7): bush(x + r.uniform(-3, 3), 62, 2.5, r.uniform(3, 5), 'leaf', 1500, .4)
for k in range(7): bx(*sorted((-34 + k * 9 + r.uniform(-1, 1), -30 + k * 9)), 70, 74, 0, r.uniform(3, 8), 'uG', .1)
arealight(-6, -10, 9, 8, 900, (1, .86, .66), (0, 2, 1))
c = camera((0, -13.5, 3.2), (0, 6, 2.6), 33); G.flush(); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 24; sc.cycles.use_denoising = False; sc.render.resolution_x, sc.render.resolution_y = 1360, 860; sc.view_settings.view_transform = 'Standard'; sc.render.filepath = '/tmp/bat%d.png' % NB; bpy.ops.render.render(write_still=True)
import cv2
I = cv2.imread('/tmp/bat%d.png' % NB); I = cv2.fastNlMeansDenoisingColored(I, None, 7, 7, 5, 15); 
for d_ in (7, 5): I = cv2.edgePreservingFilter(I, flags=1, sigma_s=18, sigma_r=.28)
rg = np.random.default_rng(NB); Hh, Ww = I.shape[:2]; T = I.copy(); g = cv2.GaussianBlur(cv2.cvtColor(I, cv2.COLOR_BGR2GRAY), (0, 0), 3).astype('f4'); gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)
for L_, w_, n_ in ((26, 9, 9000), (14, 5, 26000), (8, 3, 42000)):   # les coups de pinceau suivent les formes
    for x, y in zip(rg.integers(0, Ww, n_), rg.integers(0, Hh, n_)): a = math.atan2(gy[y, x], gx[y, x]) + pi / 2 + rg.normal(0, .25); c_ = I[y, x].astype('f4') * rg.uniform(.9, 1.1); cv2.line(T, (int(x - L_ / 2 * math.cos(a)), int(y - L_ / 2 * math.sin(a))), (int(x + L_ / 2 * math.cos(a)), int(y + L_ / 2 * math.sin(a))), tuple(float(min(255, v)) for v in c_), w_, cv2.LINE_AA)
T = cv2.addWeighted(T, .8, I, .2, 0).astype('f4'); T *= np.array([.80, .94, 1.04]); yy, xx = np.mgrid[0:Hh, 0:Ww]; T *= (1 - .38 * (((xx / Ww - .5) * 2) ** 2 + ((yy / Hh - .5) * 2) ** 2) ** .9 / 1.4)[..., None]
cv2.imwrite('ens/lv_bat%d.png' % NB, np.clip(T, 0, 255).astype('u1')); print('TOILE', NB)
