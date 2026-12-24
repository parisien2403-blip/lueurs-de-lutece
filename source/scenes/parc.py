from riche import *; from far import *; from mon import *
import bpy
from nuit89 import *; from fontaines import *; import fontaines as FO
# les jardins de Versailles, une nuit de 1889 : la façade du côté du parc, les parterres, le bassin de Latone, les ifs taillés ; un décor deux fois plus large que l'écran, où l'on se promène de gauche à droite
reset(131); std(); lampmat(); S = G.sem; r = random.Random(8)
sky('#1a2864', '#7266a4', '#f0a078', sun=(.5, .55, .55), sunE=2.8, suncol=(.66, .74, 1), strength=.85, clouds=('#d090a0', .8), cscale=1.5, hor=.17, stars=2.4); [arealight(x, -8, 30, 44, 2100, (.6, .68, 1), (x, 14, 2)) for x in (-40, 0, 40)]
FO._mats(); M('plomb', '#a2aca6', '#6a746e', metal=.25, rough=.5, scale=2, bump=.12, var=.2, dirt=('#b4a070', .35, .3)); M('statV', '#e4dac4', '#b8a98c', scale=1.6, bump=.08, var=.12, rough=.65); pierre('pal', '#dccdae', '#b8a684', '#e8dabc', '#f6ecd2', '#5c4f3c', var=.1, sc=1.2, mq=.04); pierre('palS', '#c8b896', '#a08e6e', '#d6c8a6', '#ece0c2', '#4c4030', var=.1, sc=1.4, mq=.05); Water('eauN', '#143e52', .06, 1.3, .30)
M('gravP', '#cdb78c', '#a48e64', scale=15, bump=.32, var=.14, rough=.95); M('buisP', '#4c7c3c', '#2c5426', scale=20, bump=1.0, var=.32, rough=.95); M('gazP', '#55803e', '#3a5e2c', scale=13, bump=.6, var=.22, rough=.95); M('fleurB', '#f2ecdc', '#d8ccb0', scale=6, bump=.3, var=.1); M('fleurJ', '#e8b838', '#c08818', scale=6, bump=.3, var=.1); M('nuitB', '#16201a', '#0c120f', scale=2, bump=0, var=.1, rough=1.); M('orN', '#d8a040', '#8a5a1c', metal=.75, rough=.34, scale=2.4, bump=.08, var=.2)
bx(-130, 130, -30, 31.2, -.3, 0, 'gravP', 0); FL = ('flower', 'flowerV', 'fleurB', 'fleurJ')
# ---- la façade sur le parc : arcades du rez-de-chaussée, grandes fenêtres de la galerie des Glaces, attique, balustrade aux trophées
YC = 44.0; ZT = 2.6; bx(-130, 130, 31, 95, 0, ZT, 'palS', .05); bx(-130, 130, 31, 95, ZT, ZT + .04, 'gravP', 0)
def corps(x0, x1, y, avant=False):
    n = max(1, round((x1 - x0) / 4.1)); p = (x1 - x0) / n
    with G.at(0, y, ZT):
        bx(x0, x1, 0, 14, 0, 15.6, 'pal', .04); masonry(x0, x1, 0, 5.3, -.02, 'pal', 1.05, .5, skip=lambda x, z: any(abs(x - (x0 + (i + .5) * p)) < 1.32 and z < 4.4 for i in range(n)), core=False)
        for z0, z1, d, m in ((5.2, 5.65, -.55, 'palS'), (12.0, 12.35, -.35, 'palS'), (12.35, 12.95, -.22, 'pal'), (12.95, 13.35, -.75, 'palS'), (15.5, 15.85, -.45, 'palS')): bx(x0 - .1, x1 + .1, d, .1, z0, z1, m, .04)
        boxes([(x, -.5, 12.86) for x in np.arange(x0 + .2, x1, .5)], (.22, .4, .2), 'palS', .015)
        for i in range(n):
            x = x0 + (i + .5) * p; ring(1.95, 4.2, .24, -.24, .06, 'palS', x, 0, n=15); plate(arch(1.95, 4.2, x=x), -.05, 0, 'win' if r.random() < .8 else 'glass'); [bx(x + q - .03, x + q + .03, -.1, -.04, 0, 3.9, 'woodL', .004) for q in (-.48, 0, .48)]; ball(x, -.24, 4.34, .24, 'palS', (.9, .7, 1.1))
            ring(2.05, 5.1, .24, -.24, .06, 'palS', x, 6.2, n=17); plate(arch(2.05, 5.1, x=x, z=6.2), -.05, 0, 'win' if r.random() < .92 else 'glass'); [bx(x + q - .025, x + q + .025, -.1, -.04, 6.2, 11.0, 'woodL', .004) for q in (-.5, 0, .5)]; [bx(x - .98, x + .98, -.1, -.04, z, z + .05, 'woodL', .004) for z in (7.3, 8.4, 9.5)]; railing([(x - 1.0, -.3, 5.65), (x + 1.0, -.3, 5.65)], .8, 'orF', .2, .014)
            bx(x - .72, x + .72, -.05, .0, 13.7, 15.1, 'win' if r.random() < .45 else 'glass', 0); [bx(x + a - .1, x + b + .1, -.12, .02, c, d, 'palS', .02) for a, b, c, d in ((-.82, -.72, 13.6, 15.2), (.72, .82, 13.6, 15.2), (-.82, .82, 15.1, 15.25), (-.82, .82, 13.5, 13.65))]
            for q in (-1, 1): X = x + q * (p / 2 - .32); bx(X - .27, X + .27, -.26, .05, 5.65, 12.0, 'pal', .03); bx(X - .34, X + .34, -.36, .05, 11.35, 11.95, 'palS', .04); bx(X - .24, X + .24, -.14, .05, 13.35, 15.5, 'pal', .02)
            if avant: [lathe(x + q * (p / 2 - .34), -.95, 5.65, [(.36, 0), (.36, .14), (.29, .24), (.28, 3.0), (.24, 5.5), (.3, 5.6), (.4, 6.2), (.42, 6.35)], 'pal', 18) for q in (-1, 1)]; bx(x - p / 2, x + p / 2, -1.35, 0, 12.0, 12.95, 'pal', .03); bx(x - p / 2 - .1, x + p / 2 + .1, -1.7, 0, 12.95, 13.3, 'palS', .04); bx(x - p / 2, x + p / 2, -1.3, 0, 5.2, 5.65, 'palS', .04)
            if avant: sculpture(('venus', 'victoire', 'ville', 'venus')[i % 4], x, -1.0, 13.3, 'statV', 1.15, r.uniform(-.2, .2))
        balustre([(x0, -.2, 15.85), (x1, -.2, 15.85)], 1.0, 'pal', .62)
        for i in range(n + 1): x = x0 + i * p; bx(x - .3, x + .3, -.45, .1, 15.85, 16.95, 'pal', .03); lathe(x, -.2, 16.95, [(.2, 0), (.12, .14), (.32, .5), (.4, .8), (.26, .92), (.34, 1.1), (.12, 1.3), (0, 1.6)] if i % 2 else [(.3, 0), (.36, .2), (.2, .5), (.3, .9), (.12, 1.3), (0, 1.5)], 'statV', 14)
corps(-37, 37, YC); [corps(s * 25 - 6.2, s * 25 + 6.2, YC - 1.2, True) for s in (-1, 1)]; corps(-6.2, 6.2, YC - 1.2, True); [corps(*sorted((s * 41, s * 110)), YC + 22) for s in (-1, 1)]; [bx(*sorted((s * 37, s * 37.2)), YC, YC + 30, ZT, ZT + 15.6, 'pal', .02) for s in (-1, 1)]
pied([(x, YC - 3.2, ZT + .5) for x in np.arange(-34, 35, 6.8)], 720); pied([(s * x, YC + 18.5, ZT + .5) for s in (-1, 1) for x in (46, 56, 66, 76)], 620)
# ---- la terrasse : mur, balustrade, vases, et les grands degrés de Latone au milieu
for s in (-1, 1):
    a, b = sorted((s * 9.5, s * 120)); masonry(a, b, 0, ZT, 30.95, 'palS', 1.2, .5, d=.08, core=False); bx(a, b, 30.6, 31.4, ZT, ZT + .22, 'pal', .04); balustre([(s * 9.7, 31, ZT + .22), (s * 100, 31, ZT + .22)], .85, 'pal', .5)
    for k in range(9): x = s * (10.4 + k * 9.2); bx(x - .55, x + .55, 30.45, 31.55, ZT, ZT + 1.3, 'pal', .04); lathe(x, 31, ZT + 1.3, [(.4, 0), (.4, .12), (.18, .22), (.14, .42), (.42, .8), (.62, 1.05), (.7, 1.3), (.52, 1.36), (.6, 1.6), (.74, 1.68), (.62, 1.66), (0, 1.5)], 'statV' if k % 2 else 'plomb', 24); bush(x, 31, ZT + 3.1, .5, 'leaf', 900, .1, fl=FL[k % 4] if False else None) if k % 2 else None
for k in range(8): bx(-9.5, 9.5, 25.4 + k * .72, 31.2, k * ZT / 8, (k + 1) * ZT / 8, 'pal', .03)
[(bx(s * 9.9 - .5, s * 9.9 + .5, 24.6, 31.4, 0, 1.0, 'palS', .05), G.add([(s * 9.9 - .5, 24.6, 1.0), (s * 9.9 + .5, 24.6, 1.0), (s * 9.9 + .5, 31.4, ZT + .3), (s * 9.9 - .5, 31.4, ZT + .3)], [np.array([[0, 1, 2, 3]])], 'pal'), sculpture('sphinx', s * 9.9, 24.9, 1.0, 'statV', .8, 0)) for s in (-1, 1)]
# ---- le bassin de Latone : quatre gradins de marbre, la déesse au sommet, les grenouilles dorées qui crachent l'eau
LX, LY, Z0 = 0, 13.0, .42
A_ = np.linspace(0, 2 * pi, 65)[:-1]; el = lambda rr, a: (LX + rr * 1.25 * math.cos(a), LY + rr * .92 * math.sin(a))
slab([el(8.6, a) for a in A_], 0, .1, 'pal'); [slab([el(8.1, a) for a in A_], .1, .5, 'margF'), slab([el(8.25, a) for a in A_], .5, .62, 'margF')]; slab([el(7.55, a) for a in A_], .6, .635, 'eauN')
for k, (rr, h) in enumerate(((5.3, 1.05), (4.0, 1.65), (2.8, 2.3), (1.65, 2.95))):
    slab([el(rr, a) for a in A_], .3, h - .16, ('mbLat', 'margS')[0] if 'mbLat' in MATS else 'margS'); slab([el(rr + .22, a) for a in A_], h - .16, h, 'margF')
    n = (18, 14, 10, 6)[k]
    for i in range(n):
        a = 2 * pi * (i + .5 * (k % 2)) / n; x, y = el(rr - .15, a); s = .30 if k < 3 else .24; ball(x, y, h + s * .55, s, 'orN', (1, 1.15, .75)); ball(x + (x - LX) / rr * .24, y + (y - LY) / rr * .24, h + s * .9, s * .62, 'orN', (1, 1, .8)); [ball(x + (x - LX) / rr * .22 + q * .09 * math.sin(a), y + (y - LY) / rr * .22 - q * .09 * math.cos(a), h + s * 1.35, .055, 'orN') for q in (-1, 1)]
    arcs(LX, LY, h + .4, n * 2, rr + .1, 0, 1.5, 4.6 - k * .3, .64, .05)
sculpture('venus', LX, LY - .1, 2.95, 'statV', 2.1, 0); [sculpture('ange_p', LX + q * .85, LY - .35, 2.95, 'statV', 1.0, -q * .3) for q in (-1, 1)]; note('jB', [LX, LY, .645, 9.2, .6]); [note('jC', [*el(6.5, a), .66, 3.0, .64]) for a in np.arange(8) * pi / 4 + .39]
S['block'] += [(*el(q, a), 1.0) for a in A_[::3] for q in (7.4,)] + [(LX, LY, 5.8)]
lamp_light(0, 3.4, 2.4, 'L0', 1500, (1, .78, .48), .9); [lamp_light(s * 9.5, 7.0, 2.4, 'L0', 900, (1, .78, .48), .8) for s in (-1, 1)]; lamp_light(0, 20.5, 2.6, None, 900, (.72, .84, 1), 1.2)
# ---- les ifs taillés, les statues sur leurs socles, les orangers en caisse
def if_(x, y, h=3.4, t=0):
    if t == 0: lathe(x, y, 0, [(.85, 0), (.9, .15), (.62, h * .45), (.3, h * .8), (.06, h), (0, h + .02)], 'buisP', 26)
    elif t == 1: lathe(x, y, 0, [(.9, 0), (.92, .2), (.8, .75), (.2, .85), (.2, 1.05), (.66, 1.15), (.72, 1.6), (.5, 1.95), (.14, 2.05), (.14, 2.2), (.4, 2.35), (.42, 2.7), (.2, 3.0), (0, 3.1)], 'buisP', 26)
    else: bx(x - .62, x + .62, y - .62, y + .62, 0, 1.3, 'buisP', .12); ball(x, y, 1.95, .78, 'buisP')
    blobs([(x + (.72 * (1 - z / (h + .6)) + .1) * math.cos(a), y + (.72 * (1 - z / (h + .6)) + .1) * math.sin(a), z) for a, z in ((r.uniform(0, 2 * pi), r.uniform(.2, h * .85)) for _ in range(60))], .07, 'leaf') if t == 0 else None; S['block'].append((x, y, .95))
def statue(x, y, nom, s=1.25, rz=0, E=300):
    bx(x - .8, x + .8, y - .8, y + .8, 0, .28, 'palS', .04); bx(x - .6, x + .6, y - .6, y + .6, .28, 1.75, 'pal', .04); bx(x - .74, x + .74, y - .74, y + .74, 1.75, 1.95, 'palS', .04); bx(x - .4, x + .4, y - .625, y - .6, .6, 1.45, 'orF', .01); sculpture(nom, x, y, 1.95, 'statV', s, rz); S['block'].append((x, y, 1.0)); E and lamp_light(x + .8, y - 2.4, 1.3, None, E, (1, .76, .46), .4)
def parterre(cx, cy, w, d):   # la broderie de buis, ses fleurs et son bassin rond
    bx(cx - w / 2, cx + w / 2, cy - d / 2, cy + d / 2, 0, .07, 'gazP', .02)
    for a, b, c, e in ((-w / 2, w / 2, -d / 2, -d / 2 + .55), (-w / 2, w / 2, d / 2 - .55, d / 2), (-w / 2, -w / 2 + .55, -d / 2, d / 2), (w / 2 - .55, w / 2, -d / 2, d / 2)): bx(cx + a, cx + b, cy + c, cy + e, 0, .55, 'buisP', .08)
    for a, b, c, e in ((-w / 2 + .9, w / 2 - .9, -d / 2 + .8, -d / 2 + 1.25), (-w / 2 + .9, w / 2 - .9, d / 2 - 1.25, d / 2 - .8)): blobs([(cx + r.uniform(a, b), cy + r.uniform(c, e), .26 + r.uniform(0, .14)) for _ in range(int(w * 20))], .17, FL[int(cx) % 4]); blobs([(cx + r.uniform(a, b), cy + r.uniform(c, e), .26) for _ in range(int(w * 14))], .17, FL[(int(cx) + 1) % 4])
    for qx in (-1, 1):
        for qy in (-1, 1):   # les volutes
            x0, y0 = cx + qx * w * .27, cy + qy * d * .2; tube([(x0 + qx * (.25 + .33 * t) * math.cos(t * 1.0) * 1.5, y0 + qy * (.25 + .30 * t) * math.sin(t) * .8, .2) for t in np.linspace(0, 6.0, 50)], .17, 'buisP', 8); blobs([(x0 + r.uniform(-.55, .55), y0 + r.uniform(-.4, .4), .24) for _ in range(60)], .17, FL[(int(cx) + qx + qy) % 4]); tube([(x0 - qx * 1.2 + qx * t * 3.4, y0 + qy * (1.7 - .9 * math.sin(t * pi)), .18) for t in np.linspace(0, 1, 20)], .14, 'buisP', 8)
    lathe(cx, cy, 0, [(2.1, 0), (2.15, .4), (2.25, .46), (2.2, .56), (1.95, .58), (1.9, .4)], 'margF', 48); lathe(cx, cy, .42, [(1.95, 0), (0, .001)], 'eauN', 48); note('jB', [cx, cy, .435, 1.9, .05]); note('jC', [cx, cy, .5, 3.6, .43]); arcs(cx, cy, .5, 12, .1, 0, 1.55, 4.2, .43, .05)
    for a in range(int(w / 1.6)): S['block'] += [(cx - w / 2 + .8 + a * 1.6, cy + q * (d / 2 - .4), .95) for q in (-1, 1)]
    S['block'].append((cx, cy, min(w, d) * .42)); lamp_light(cx, cy - d / 2 - 1.6, 2.2, 'L1' if cx < 0 else 'L2', 900, (1, .77, .47), .7); lamp_light(cx + w * .3, cy + d / 2 + .6, 2.4, None, 460, (.75, .85, 1), .8)
for s in (-1, 1):
    parterre(s * 21.5, 14.0, 15.0, 13.0); parterre(s * 41.0, 14.0, 14.0, 13.0)
    [if_(s * x, y, 3.4, t) for x, y, t in ((12.4, 5.6, 0), (12.4, 21.8, 1), (31.4, 5.6, 1), (31.4, 21.8, 0), (50.4, 5.6, 0), (50.4, 21.8, 1), (21.5, 22.9, 2), (41, 22.9, 2))]
    for k, x in enumerate((6.6, 17.0, 27.4, 37.8)): statue(s * x, -13.6 if False else 25.6 if False else 1.2, ('ville', 'venus', 'victoire', 'paris')[(k + (s > 0) * 2) % 4], 1.25, -s * .15)
'woodG' in MATS or M('woodG', '#3c5a44', '#22362a', scale=3, bump=.1, var=.2)
o = open('/home/claude/sr/elysees.py').read(); a = o.index('def oranger'); b = o.index("M('orange_'"); exec(o[a:o.index('\n', b)])
for k, x in enumerate((-32.6, -22.2, -11.8, 11.8, 22.2, 32.6)): oranger(x, 1.2, 1.05, k)
for k, (x, n) in enumerate(((-39.4, 'L1'), (-29.5, 'L1'), (-14.4, 'L0'), (14.4, 'L0'), (29.5, 'L2'), (39.4, 'L2'))): lamppost(x, 1.0, 0, 3.8, n, 620)
for x, n in ((-36, None), (-20, 'L1'), (-7, 'L0'), (7, 'L0'), (20, 'L2'), (36, None)): lamppost(x, -12.4, 0, 3.8, n, 420)
[bench(x, 2.0, 0) for x in (-35.4, -24.8, -9.2, 9.2, 24.8, 35.4)]
for x in (-28, -13.5, 0, 13.5, 28): if_(x, -12.8, 3.4, 2)
# ---- les charmilles et les grands arbres du parc, de chaque côté
for s in (-1, 1):
    for k in range(8): y = 3.5 + k * 3.5; bx(*sorted((s * 55.5, s * 58.5)), y - 1.8, y + 1.8, 0, 4.6, 'buisP', .15); bush(s * 57.6, y, 5.6, 2.3, 'leaf' if k % 3 else 'leafA', 8000, .17, (1, .9, .9)); bush(s * 63, y + 1, 8.6, 4.4, 'leaf' if k % 2 else 'leafA', 13000, .19, (1, .9, 1))
    [tree(s * x, y, 0, 8.6, 3.4, 'leafA' if k % 2 else 'leaf', 11000, 700 + k + 10 * (s > 0), ring_=False) for k, (x, y) in enumerate(((54, 33), (62, 36), (70, 33), (78, 38), (49, 36.5)))]
    # le portique de treillage doré : à gauche vers la cour du château, à droite vers le bassin de Neptune
    with G.at(s * 46.8, 2.2, 0, rz=-s * .85):
        for q in (-1, 1): bx(q * 2.1 - .5, q * 2.1 + .5, -.5, .5, 0, 3.7, 'buisP', .1); bx(q * 2.1 - .62, q * 2.1 + .62, -.62, .62, 0, .5, 'pal', .04); lathe(q * 2.1, 0, 3.7, [(.3, 0), (.42, .3), (.3, .55), (.1, .8), (0, 1.0)], 'orF', 14)
        T = np.linspace(0, pi, 19); [tube([(rr * math.cos(t), y, 3.2 + rr * math.sin(t)) for t in T], .09, 'orF', 7) for rr in (1.6, 2.2) for y in (-.35, .35)]; [tube([(1.6 * math.cos(t), y, 3.2 + 1.6 * math.sin(t)), (2.2 * math.cos(t), y, 3.2 + 2.2 * math.sin(t))], .04, 'orF', 5) for t in T for y in (-.35, .35)]; blobs([((1.9 + r.uniform(-.25, .25)) * math.cos(t), r.uniform(-.4, .4), 3.2 + (1.9 + r.uniform(-.25, .25)) * math.sin(t)) for t in (r.uniform(0, pi) for _ in range(420))], .12, 'leaf'); blobs([(1.95 * math.cos(t), r.uniform(-.55, -.3), 3.2 + 1.95 * math.sin(t)) for t in (r.uniform(0, pi) for _ in range(46))], .1, 'flower')
        lamp_light(0, -.2, 3.6, None, 420, (1, .76, .46), .3)
    [S['block'].append((s * 46.8 + q * 2.1 * math.cos(.85), 2.2 - q * s * 2.1 * math.sin(.85), .8)) for q in (-1, 1)]
    for k in range(6): y = -16 + k * 0; bx(*sorted((s * 53.4, s * 62)), -7.0 + k * 1.6, -5.4 + k * 1.6, 0, 3.6, 'buisP', .12)
    bush(s * 58, -4, 5.0, 3.2, 'leaf', 9000, .18, (1.2, 1, .8))
S['walk'] += [[(-42, -11.5, 0), (42, -11.5, 0), (52, 24, 0), (-52, 24, 0)]]; S['pts'].update(start=[0, -5.4, 0], cour=[-47.4, 1.9, 0], neptune=[47.4, 1.9, 0])
[setattr(o_, 'visible_glossy', False) for o_ in bpy.data.objects if o_.type == 'LIGHT']
go('parc', dict(pos=(0, -58, 19.0), look=(0, 6, 8.8), fov=29.4), ['L0', 'L1', 'L2'], fog=('#7a78a8', 84, 220, .42, 0))
