from riche import *; from far import *; from mon import *
import bpy
from nuit89 import *; from fontaines import *; import fontaines as FO
# Versailles, le bassin de Neptune, une nuit de Grandes Eaux (restauré et inauguré en 1889), d'après les photographies d'époque de Germain
reset(102); std(); lampmat(); S = G.sem
sky('#1a2864', '#7266a4', '#f0a078', sun=(.5, .6, .55), sunE=3.4, suncol=(.66, .74, 1), strength=.95, clouds=('#d090a0', .8), cscale=1.4, hor=.15, stars=2.6); arealight(-3, -18, 16, 16, 1700, (.58, .64, 1), (0, 4, 0)); arealight(-14, 6, 20, 12, 1500, (.62, .7, 1), (0, 28, 2)); arealight(10, 14, 24, 18, 2300, (.6, .68, 1), (0, 40, 2))
FO._mats(); M('orN', '#a5803e', '#4e3a1a', metal=.8, rough=.36, scale=2.4, bump=.10, var=.28, dirt=('#2e3a2c', .5, .35)); M('plomb', '#a2aca6', '#6a746e', metal=.25, rough=.5, scale=2, bump=.12, var=.2, dirt=('#b4a070', .35, .3)); M('statV', '#d8ccb4', '#a89a80', scale=1.6, bump=.1, var=.16, rough=.7); M('vermi', '#b8a98c', '#7c6e58', scale=7, bump=.6, var=.3, rough=.8); Water('eauN', '#123a50', .07, 1.1, .30); M('roche', '#6e6656', '#403a30', scale=3.2, bump=.6, var=.3, rough=.9); pierre('pal', '#dccdae', '#b8a684', '#e8dabc', '#f6ecd2', '#5c4f3c', var=.1, sc=1.2, mq=.04); std_ = None
# ---- la terrasse sablée au premier plan, la margelle de pierre
bx(-60, 60, -18, 0, -.4, -.13, 'joint', 0)
if 'gazon' not in MATS: M('gazon', '#3e5a34', '#2a4026', scale=14, bump=.5, var=.25, rough=.95)
if 'gravier' not in MATS: M('gravier', '#b8a07c', '#8e7858', scale=16, bump=.35, var=.2, rough=.95)
paving(-34, 34, -2.5, -.9, 0, 1.2, .8, 'stone')
Z = -.55   # le niveau de l'eau
bx(-60, 60, -.9, .1, -1.2, .34, 'margF', .06); bx(-60, 60, -1.0, .2, .34, .5, 'margF', .05); [line((x, -1.0, .502), (x, .2, .502), .008, 'joint', 4) for x in np.arange(-30, 31, 1.9)]
bx(-60, 60, 0, 40, Z - .02, Z, 'eauN', 0)
# ---- le mur du fond, en grand arc : pierre vermiculée, vases de plomb, masques
NW = 19; TH = np.linspace(-1.12, 1.12, NW + 1); CX, CY, RW = 0, 6.0, 31.0; pt = lambda t, r=RW: (CX + r * math.sin(t), CY + r * .80 * math.cos(t))
for a, b in zip(TH[:-1], TH[1:]):
    (xa, ya), (xb, yb) = pt(a), pt(b); L = math.dist((xa, ya), (xb, yb))
    with G.at((xa + xb) / 2, (ya + yb) / 2, 0, rz=math.atan2(yb - ya, xb - xa)):
        bx(-L / 2 - .05, L / 2 + .05, 0, 1.4, -1.2, 3.2, 'margF', .02); bx(-L / 2 + .55, L / 2 - .55, -.06, .02, .5, 2.6, 'vermi', .03); bx(-L / 2 - .1, L / 2 + .1, -.25, 1.5, 3.2, 3.55, 'margF', .05); bx(-L / 2, L / 2, -.18, .1, -1.2, .1, 'margS', .05); sculpture('lion_m', 0, -.12, 1.6, 'plomb', 1.35, 0); lathe(0, -.35, .1, [(.1, 0), (.55, .12), (.62, .22), (.5, .2)], 'margF', 18)
    with G.at(xa, ya, 0, rz=math.atan2(yb - ya, xb - xa)):
        bx(-.5, .5, -.3, .5, -1.2, 3.75, 'margF', .04); lathe(0, .1, 3.75, [(.42, 0), (.42, .12), (.2, .22), (.16, .4), (.42, .75), (.66, 1.05), (.7, 1.25), (.52, 1.32), (.6, 1.55), (.72, 1.62), (.6, 1.6), (0, 1.5)], 'plomb', 24); [ball(.62 * math.cos(u), .1 + .62 * math.sin(u), 4.95, .09, 'orF') for u in np.arange(6) * pi / 3]; [tube([(q * .55, .1, 4.75), (q * .95, .1, 5.0), (q * .85, .1, 5.3), (q * .66, .1, 5.3)], .045, 'orF', 6) for q in (-1, 1)]
    note('jC', [xa, ya + .1, 5.35, 3.4, 3.7])   # un jet droit au-dessus de chaque vase
# ---- le groupe de Neptune et d'Amphitrite, dans sa conque, au milieu du mur
def rocher(x, y, z, s, sd=1):
    r = random.Random(sd); [ball(x + r.uniform(-1, 1) * 2.2 * s, y + r.uniform(-.8, .6) * s, z + r.uniform(-.1, .5) * s, r.uniform(.3, .62) * s, 'roche', (1.3, 1, r.uniform(.5, .9))) for _ in range(46)]
with G.at(0, 26.6, 0):
    rocher(0, 0, Z + .2, 1.5, 3)
    for k in range(13):   # la grande coquille
        a = pi * (k + .5) / 13; tube([(0, .4, .9), (2.5 * math.cos(a), .9, 1.2 + 2.6 * math.sin(a)), (4.6 * math.cos(a), .5, 1.2 + 4.3 * math.sin(a))], [.12, .44, .60], 'plomb', 9)
    sculpture('neptune', -.75, -.7, 1.05, 'orN', 2.3, .12); sculpture('naiade', 1.35, -.8, 1.1, 'orN', 2.05, -.25); line((-2.0, -1.55, 1.2), (-2.18, -1.42, 5.9), .055, 'orN', 7); [tube([(-2.18, -1.42, 5.7), (-2.18 + q * .32, -1.42, 5.85), (-2.18 + q * .34, -1.42, 6.6)], .05, 'orN', 6) for q in (-1, 0, 1)]
    [sculpture('dauphin', s * 3.0, -1.9, .45, 'plomb', 1.6, s * .5) for s in (-1, 1)]; [sculpture('triton', s * 4.6, -.7, -.3, 'plomb', 1.35, -s * .6) for s in (-1, 1)]
    lamp_light(0, -9.5, 3.4, None, 1500, (1, .76, .46), 1.2); lamp_light(-4, -5.5, 1.6, None, 1400, (1, .72, .42), .8); lamp_light(4, -5.5, 1.6, None, 1400, (1, .72, .42), .8)
for s in (-1, 1):   # l'Océan et Protée, de chaque côté
    x, y = pt(s * .52); a = s * .52
    with G.at(x - s * 1.4, y - 2.0, 0, rz=-a): rocher(0, 0, Z + .1, 1.1, 5 + s); [tube([(0, .3, .5), (1.4 * math.cos(b), .6, .8 + 1.3 * math.sin(b)), (2.4 * math.cos(b), .35, .8 + 2.0 * math.sin(b))], [.1, .26, .32], 'plomb', 8) for b in pi * (np.arange(9) + .5) / 9]; sculpture('triton', 0, -.5, .7, 'plomb', 1.35, 0); lamp_light(0, -5.5, 2.4, None, 1100, (1, .74, .44), .8)
# ---- les dragons montés par des amours, sur leurs socles, aux deux angles du premier plan
for s in (-1, 1):
    with G.at(s * 12.6, 1.4, 0):
        bx(-1.7, 1.7, -1.3, 1.3, -1.2, .75, 'margF', .06); bx(-1.85, 1.85, -1.45, 1.45, .75, .95, 'margF', .05); sculpture('sphinx', 0, .1, .95, 'plomb', 1.42, -s * .8)   # les sphinx du parc
    S['block'].append((s * 12.6, 1.0, 1.7))
M('nuitB', '#141c18', '#0c120f', scale=2, bump=0, var=.1, rough=1.)
# ---- les massifs sombres du parc, l'allée d'Eau au milieu, montant vers le château
bx(-70, 70, 26, 90, 3.0, 3.3, 'gazon', 0); bx(-3.2, 3.2, 31, 90, 3.3, 3.34, 'gravier', 0)
r = random.Random(7)
# deux masses sombres de charmille, taillées en bosquet, et des marronniers roux devant ; l'allée d'Eau s'ouvre au milieu
for s in (-1, 1):
    for k in range(13):
        x = s * (7.2 + k * 3.7); yb = 41 - .012 * x * x
        bush(x, yb, 6.4, 4.0, 'leaf', 15000, .17, (1, .8, 1.0)); bush(x + s * r.uniform(-1, 1), yb + 2.5, 11.6 + r.uniform(-1.2, 1.6), 3.9, 'leaf' if k % 3 else 'leafA', 14000, .18, (1.05, .9, .95)); bx(x - 2.4, x + 2.4, yb - .5, yb + 3, 3.0, 9.5, 'nuitB', 0)
        if k % 2 == 0: tree(x + s * 1.2, yb - 4.6, 3.2, 6.6 + r.uniform(-.6, .8), 2.6, 'leafA', 12000, 300 + k + 20 * (s > 0))
    for k in range(6): y = 34 + k * 4.2; lathe(s * 3.9, y, 3.3, [(.9, 0), (.9, .3), (.8, .35), (.76, .2), (0, .2)], 'margF', 18); lathe(s * 3.9, y, 3.5, [(.3, 0), (.2, .5), (.55, .8), (.6, .9), (0, .85)], 'mRouV' if 'mRouV' in MATS else 'margF', 14); note('jC', [s * 3.9, y, 4.45, 1.4, 3.55]) if k < 3 else None
# le château au bout de l'allée, fenêtres éclairées
[bush(q * (25 + k * 5), 62, 9.5, 6.2, 'leaf', 16000, .22, (1, .8, 1.25)) for q in (-1, 1) for k in range(-3, 5)]; bx(-60, 60, 80, 80.4, 3, 7.0, 'nuitB', 0); bx(-60, 60, 90, 90.5, 3, 5.6, 'nuitB', 0)
with G.at(0, 78, 5.0): bx(-26, 26, 0, 8, 0, 11, 'pal', .05); [(bx(x - .75, x + .75, -.06, 0, 1.0, 4.0, 'win' if r.random() < .75 else 'glass', 0), bx(x - .7, x + .7, -.06, 0, 5.4, 8.4, 'win' if r.random() < .75 else 'glass', 0)) for x in np.arange(-24, 25, 3.0)]; bx(-26.4, 26.4, -.5, 8, 9.3, 9.8, 'stone', .05); balustre([(-26, -.3, 11), (26, -.3, 11)], 1.0, 'pal', .6)
if 'woodG' not in MATS: M('woodG', '#3c5a44', '#22362a', scale=3, bump=.1, var=.2)
def oranger(x, y, s=1.0, sd=1):
    bx(x - .55 * s, x + .55 * s, y - .55 * s, y + .55 * s, .1, 1.05 * s, 'woodG', .03); [bx(x + a * .55 * s - .06, x + a * .55 * s + .06, y + b * .55 * s - .06, y + b * .55 * s + .06, 0, 1.18 * s, 'woodG', .02) for a in (-1, 1) for b in (-1, 1)]; [ball(x + a * .55 * s, y + b * .55 * s, 1.26 * s, .08 * s, 'woodG') for a in (-1, 1) for b in (-1, 1)]; bx(x - .5 * s, x + .5 * s, y - .5 * s, y + .5 * s, 1.0 * s, 1.06 * s, 'joint', .01)
    tube([(x, y, 1.0 * s), (x + .04, y, 1.8 * s), (x, y, 2.4 * s)], .09 * s, 'wood', 9); bush(x, y, 3.0 * s, 1.0 * s, 'leaf', 2600, .13, (1, 1, .82)); rr = random.Random(sd); [ball(x + .93 * s * math.cos(t) * math.cos(p), y + .93 * s * math.sin(t) * math.cos(p), 3.0 * s + .8 * s * math.sin(p), .06, 'orange_') for t, p in ((rr.uniform(-pi, 0), rr.uniform(-.7, .8)) for _ in range(16))]
    S['block'].append((x, y, .95 * s))
M('orange_', '#f08a28', '#c86414', scale=6, bump=.1, var=.1, rough=.5)
# ---- vases et réverbères de la terrasse, bancs de pierre
lamppost(-8.2, -2.4, 0, 3.6, 'L1', 620); lamppost(8.2, -2.4, 0, 3.6, 'L2', 620); lamp_light(0, -8, 4.5, None, 700, (1, .74, .46), 1.2); [bench(x, -3.0, 0) for x in (-4.8, 4.8)]; [oranger(x, -3.2, 1.0, int(x)) for x in (-14.9, 14.9)]; paving(-34, 34, -4.0, -2.6, .0, 1.2, .7, 'stone'); paving(-34, 34, -9.4, -4.2, .0, 1.05, .74, 'stone'); [lamp_light(x, -.9, 2.4, None, 260, (1, .74, .44), .5) for x in (-12.6, 12.6)]; lamp_light(0, 5, 2.0, None, 700, (.62, .74, 1), 1.5)
for x in (-5.4, 5.4): bench(x, -3.4, 0) if False else None
# ---- les Grandes Eaux : la gerbe du milieu, les deux grands jets de côté, la ligne de jets
R_ = [0, 13.0, Z + .012]
note('jB', [0, 15.0, Z + .012, 12.8, .01]); note('jC', [0, 13.0, Z + .15, 3.5, Z]);
for n, vr, vz, w in ((14, 2.5, 7.4, .085), (14, 4.0, 6.4, .085), (18, 5.4, 5.0, .075), (18, 6.2, 3.2, .06)): arcs(0, 13.0, Z + .1, n, .25, .11 * n, vr, vz, Z, w)
for s in (-1, 1): note('jC', [s * 9.6, 8.6, Z + .1, 7.2, Z]); note('jC', [s * 17.5, 14.5, Z + .1, 6.4, Z]); note('jB', [s * 17.5, 14.5, Z + .012, 4.5, .01])
S['walk'] += [[(-13.5, -8.8, 0), (13.5, -8.8, 0), (13.5, -1.3, 0), (-13.5, -1.3, 0)]]; S['pts'].update(start=[0, -6.2, 0])
[setattr(o, 'visible_glossy', False) for o in bpy.data.objects if o.type == 'LIGHT']
go('neptune', dict(pos=(0, -23, 9.6), look=(0, 12, 3.4), fov=43), ['L0', 'L1', 'L2'], fog=('#7a78a8', 44, 140, .42, 0))
