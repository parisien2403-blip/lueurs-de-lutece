from inter import *; from marche import *; from mon import *; from far import *; import nd, quais_ballon as QB
# le parvis de Notre-Dame, la nuit : la cathédrale éclairée par en bas, les réverbères à flamme, le marché, la montgolfière de la Comtesse au milieu de ses lanternes
reset(196); std(); lampmat(); matieres_m(); S = G.sem
sky('#0a1130', '#20296a', '#5a4884', sun=(.5, -.5, .55), sunE=.62, suncol=(.62, .74, 1), strength=.44, clouds=('#6a70b0', .75), cscale=1.5, hor=.15, stars=3)
arealight(-5, -24, 15, 14, 430, (.5, .6, 1), (0, 3, 2))
pierre('dalle', '#a0948a', '#7c736c', '#b0a49a', '#c6bcb0', '#342e2c', var=.22, sc=1.4, mq=.4, humide=.7); pierre('marche', '#dccfba', '#bcae98', '#e8dcc8', '#fbf0dc', '#665a4c', var=.13, sc=1.5, mq=.35); pierre('mur', '#c4b59e', '#9c8e7a', '#d2c4ae', '#e6dac4', '#544a3e', var=.2, sc=1.4, mq=.75)
M('fonte', '#24322e', '#141e1c', scale=3, bump=.3, var=.12, metal=.45, rough=.42); M('corde', '#c0a070', '#8a6a44', scale=9, bump=.8, var=.15); M('soieR', '#c42a24', '#8e1814', scale=1.6, bump=.12, var=.1, rough=.55); M('soieC', '#f6e8cc', '#e0cca4', scale=1.6, bump=.12, var=.08, rough=.55); M('soieB', '#2a4a9c', '#1a2f6c', scale=1.6, bump=.12, var=.1, rough=.5)
# ---- la cathédrale en vraies pierres
_m0 = nd._mats
def _m1():
    _m0(); pierre('pierreND', '#d8c6a2', '#b09a76', '#e6d6b6', '#f8ecd0', '#5e4e3a', var=.16, sc=1.1, mq=.22); pierre('pierreNDs', '#c4ae88', '#987f5e', '#d4c09a', '#f0dfba', '#4e3e2c', var=.16, sc=1.3, mq=.25)
    Glow('rose1', '#5a7cff', 3.2, .7, '#b04cff'); Glow('rose2', '#ff5a6a', 3.4, .7, '#ffb04c'); Glow('vitrail', '#5a6ae8', 2.3, .6, '#a45aea')
nd._mats = _m1; nd.ECL = 48; NY, NS = 11.0, .82; nd.notre_dame(0, NY, NS)
with G.at(0, NY, 0, sc=NS):  # assises de pierre appareillées entre les contreforts, lanternes des portails
    for a, b in ((-4.95, -2.25), (2.25, 4.95)): masonry(a, b, 4.35, 5.75, .02, 'pierreND', .7, .34, .1, core=False, jit=.006)
    for a, b in ((-1.6, 1.6),): masonry(a, b, 4.85, 5.75, .02, 'pierreND', .7, .34, .1, core=False, jit=.006)
    for s in (-1, 1):
        for a, b in ((2.25, 4.95),): masonry(*sorted((s * a, s * b)), 11.7 + 2.0, 13.95, -.02, 'pierreND', .6, .3, .1, core=False, jit=.006)
    for x in (-5.27, -1.925, 1.925, 5.27): tube([(x, -.5, 2.35), (x, -.95, 2.4), (x, -1.0, 2.2)], .035, 'fonte', 6); lantern_glass(x, -1.0, 1.72, 1.0, None); lamp_light(x, -1.15, 1.95, None, 55, (1, .64, .3), .12)
for x in (-4.6, -1.6, 1.6, 4.6): lamp_light(x, NY - 2.0, .35, None, 62, (1, .68, .4), .5)
for s in (-1, 1): lamp_light(s * 2.95, NY - 2.6, 8.2, None, 120, (1, .7, .44), .8); lamp_light(s * 4.2, NY - 3.6, 12.5, None, 170, (.66, .76, 1), 1.0)
# ---- le parvis, ses rosaces de pavage, les marches
paving(-24, 24, -21, 9.0, 0, 1.25, .88, 'dalle'); bx(-60, 60, -22, 70, -.4, -.11, 'joint'); bx(-60, 60, 10.6, 80, -.3, -.03, 'dalle', 0)
for q, yy in enumerate((9.0, 9.5, 10.0)): n = 9 - q; [bx(-7.2 + q * .45 + k * (14.4 - q * .9) / n + .008, -7.2 + q * .45 + (k + 1) * (14.4 - q * .9) / n - .008, yy, yy + .58, 0, .14 * (q + 1), 'marche', .03) for k in range(n)]
bx(-6, 6, 10.4, 11.6, 0, .4, 'marche', .02)
for r0, r1 in ((2.35, 2.5), (3.25, 3.4)): lathe(1.2, .8, .012, [(r0, 0), (r1, 0), (r1, .004), (r0, .004)], 'marche', 64, cap=False)
for q in range(16): a = q * pi / 8; slab([(1.2 + r_ * math.cos(a + d), .8 + r_ * math.sin(a + d)) for r_, d in ((2.5, -.03), (3.25, -.05), (3.25, .05), (2.5, .03))], .01, .016, 'marche')
ville_fond(24, 48, 34, lambda x: abs(x) < 7.5)
# ---- les maisons du parvis
for s in (-1, 1):
    for q, (yy, w, fl) in enumerate(((-4.5, 8, 3), (4.5, 8.4, 4), (14, 8, 3))):
        with G.at(s * (14.6 + q * .9), yy, 0, rz=s * -1.3): house(w, 5, fl, ['plasterD', 'lime', 'plasterA', 'plasterB'][q + (s > 0)], q == 0, 'mansard' if q else 'gable', 'slate', 2.6, shut=['woodB', None, 'woodG'][q], dorm=2, jetty=.04, balc=.4)
    tree(s * 10.2, 5.6, 0, 5.4, 2.0, 'leafA', 9000, 150 + s); S['block'].append((s * 10.2, 5.6, 1.1)); tombees(s * 9.4, 4.6, 2.6, 160)
# ---- le marché
for x, y, rz, k, a in ((-6.1, 3.6, .5, 'pain', 'tRouge'), (-7.0, -.9, 1.05, 'fruits', 'tVert'), (5.9, 5.4, -.45, 'fleurs', 'tBleu')):
    etal(x, y, rz, k, a); S['pts']['etal_' + {'fleurs': 'fleurs', 'fruits': 'fruits', 'pain': 'livres'}[k]] = [float(x + 1.3 * math.sin(rz)), float(y + 1.3 * math.cos(rz)), float(rz)]
caisse(-9.0, 1.2, .75, .3); caisse(-9.05, 1.2, .6, -.2, .75); barrel(-8.6, 2.1); [sack(-8.3 + q * .4, 5.3 + (q % 2) * .2, 0, .27) for q in range(3)]; S['block'] += [(-8.9, 1.5, .8), (-7.9, 5.4, .6)]
# ---- LA MONTGOLFIÈRE de la Comtesse des Nuages, amarrée dans son cercle de lanternes
BX, BY, BR = 6.3, -2.6, 1.62; _ll = lamp_light; _dim = lambda x, y, z, n, E, *a, **k: _ll(x, y, z, n, E * .4, *a, **k); QB.lamp_light = _dim; QB.montgolfiere(BX, BY, BR); S['pts']['ballon'] = [BX, BY, 0]; S['block'].append((BX, BY, 1.15))
# ---- réverbères, bancs, colonne, fontaine, métro
for x, y, n in ((-7.3, 8.0, 'L0'), (7.9, 7.6, 'L1'), (-6.8, 1.2, 'L2'), (8.7, 1.6, 'L1'), (-4.4, -6.4, 'L2'), (9.6, -6.0, 'L1')): lamppost(x, y, 0, 3.3, n, 380); S['block'].append((x, y, .32))
bench(-8.6, 6.2, 2.2); bench(8.9, 3.6, -1.5); morris(9.6, 6.4); bassin(1.2, .8, 1.25)
for a, b in (((-6.8, 1.2, 3.1), (-7.3, 8.0, 3.1)), ((7.9, 7.6, 3.1), (8.7, 1.6, 3.1))):
    P = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - .6 * math.sin(pi * t)) for t in np.linspace(0, 1, 27)]; tube(P, .01, 'fonte', 4)
    for q in range(1, 26): x, y, z = P[q]; m = ('tBleu', 'tCreme', 'tRouge')[q % 3]; G.add([(x - .09, y - .02, z), (x + .09, y + .02, z), (x, y, z - .25)], [np.array([[0, 1, 2]])], m, False)
bouche(-9.25, -3.25, pi / 2)
S['walk'] += [[(-7, -8.2, 0), (7, -8.2, 0), (9.2, -1, 0), (-9.2, -1, 0)], [(-9.2, -1, 0), (9.2, -1, 0), (9.2, 9.0, 0), (-9.2, 9.0, 0)]]
S['pts'].update(start=[0, -6.6, 0], porte=[0, 9.0, 0])
go('parvis', dict(pos=(0, -29, 13.4), look=(0, 2.8, 5.8), fov=40), ['L0', 'L1', 'L2'], fog=('#2e356e', 38, 120, .6, 0))
