from cave import *
# les catacombes, d'après la cinématique du chapitre 5 : pierre dorée, niches de crânes et de fémurs, galerie voûtée où luit une clarté bleue, lanternes de fer, flaques, cristaux et champignons
reset(41); std(); lampmat(); D.mats(); matieres(); S = G.sem
sky('#06080c', '#080c12', '#0a1016', strength=.03, clouds=('#000000', 0))
arealight(0, -13.2, 4.6, 5, 430, (1, .78, .52), (0, 2, 1.6)); arealight(0, -2, 5.6, 6, 150, (1, .8, .58), (0, 2, 0))
PY = (4.75, -3.4, 1.9, 1.2); mare = lambda x, y: ((x - PY[0]) / PY[2]) ** 2 + ((y - PY[1]) / PY[3]) ** 2
paving(-8.6, 8.6, -9.6, 6.1, 0, 1.05, .74, 'dalleC', mask=lambda x, y: mare(x, y) > 1.0); bx(-9, 9, -10, 6.2, -.9, -.5, 'joint'); quad((2.4, -5.0, -.12), (7.1, -5.0, -.12), (7.1, -1.9, -.12), (2.4, -1.9, -.12), 'waterC')
an = np.linspace(0, 2 * pi, 25)[:-1]; blobs(np.stack([PY[0] + (PY[2] + .12) * np.cos(an), PY[1] + (PY[3] + .12) * np.sin(an), np.full(24, .0)], 1), np.stack([NR.uniform(.42, .62, 24), NR.uniform(.32, .46, 24), NR.uniform(.24, .4, 24)], 1), 'pierreF', rz=an)
S['block'] += [(3.7, -3.4, 1.25), (4.75, -3.4, 1.35), (5.8, -3.4, 1.25)]
YE = .35   # l'escalier de la sortie, mur de gauche
salle(y0=-14, porte=(1.55, 3.5), portG=(YE, .95, 2.55))
doubleaux((-3.2, 2.35))
# ---- le mur du fond : l'arche, la grille, la galerie qui s'enfonce
with G.at(0, 6, 0):
    arche(0, 3.1, 3.5, 0, d=.42); bx(-2.2, 2.2, -.4, -.12, 4.02, 4.62, 'stone', .05); bx(-2.3, 2.3, -.44, -.1, 4.6, 4.72, 'pierreO', .03); text('ARRÊTE ! C’EST ICI', 0, -.415, 4.4, .21, 'iron', font='old'); text('L’EMPIRE DES OMBRES', 0, -.415, 4.15, .24, 'iron', font='old'); crane(0, -.5, 3.72, .24)
    for s in (-1, 1):
        for q in range(9): bx(s * 1.98 - .3, s * 1.98 + .3, -.5, .1, q * .39 + .008, (q + 1) * .39 - .008, 'pierreO', .045)
        bx(s * 1.98 - .4, s * 1.98 + .4, -.6, .1, 3.5, 3.72, 'pierreO', .05); bx(s * 1.98 - .4, s * 1.98 + .4, -.6, .1, 0, .3, 'pierreO', .05); lanterneM(s * 1.98, 2.35, -.5, 'L0' if s < 0 else 'L1', 330, 1.35)
    # la galerie
    for s in (-1, 1): masonry(0, 0, 0, 0) if False else None
    for k in range(5):
        y = 1.6 + k * 2.1; ring(2.9, 3.35, .36, y - .25, y + .25, 'pierreF', 0, 0, n=9)
        for s in (-1, 1):
            for z in (.1, 1.0, 1.9): bx(s * 1.75 - .3, s * 1.75 + .3, y - 2.1, y, z, z + .1, 'pierreF', .03)
            for z in (.2, 1.1, 2.0):
                for q in range(6): crane(s * 1.6, y - 1.85 + q * .3, z + .32, .15, -s * pi / 2 + R.gauss(0, .2))
                for q in range(12): line((s * 1.46, y - 1.95 + q * .16, z + .09), (s * 2.0, y - 1.95 + q * .16, z + .09), .06, 'osF', 5)
            bx(s * 1.95 - .05, s * 1.95 + .05, y - 2.1, y, 0, 3.4, 'joint', 0)
    TT = np.linspace(0, pi, 12); [box(1.7 * math.cos(t), 5.5, 1.75 + 1.7 * math.sin(t), .5, 11, .2, 'pierreF', .02, ry=pi / 2 - t) for t in TT]; bx(-2.4, 2.4, 11.8, 12, 0, 4, 'joint', 0)
    paving(-1.7, 1.7, .1, 11.8, 0, .8, .6, 'dalleC')
    for (y, E) in ((1.6, 90), (4.6, 260), (7.6, 520), (10.6, 900)): lamp_light(0, y, 1.6, None, E, (.16, .5, 1), .4)
    for q in range(6): x = -.4 + q * .16; h = [.7, 1.1, 1.75, 1.5, 1.0, .6][q]; tube([(x, 9.4, .1), (x + .06 * (-1) ** q, 9.4, .1 + h * .35), (x - .05 * (-1) ** q, 9.4, .1 + h * .7), (x + .03, 9.4, .1 + h)], [.07, .1, .055, .004], 'bleuF', 8)
    # la grille de fer, battants entrouverts vers la galerie
    for s in (-1, 1):
        with G.at(s * 1.5, .25, 0, rz=s * 1.05 if s > 0 else -1.05):
            d = -s
            for q in range(6): x = d * (.08 + q * .27); line((x, 0, .08), (x, 0, 2.45 + .5 * math.sin(q / 6 * pi / 2)), .026, 'iron', 6); lathe(x, 0, 2.45 + .5 * math.sin(q / 6 * pi / 2), [(.026, 0), (.055, .06), (0, .2)], 'iron', 6)
            for z in (.18, 1.25, 2.3): line((0, 0, z), (d * 1.45, 0, z), .032, 'iron', 6)
S['pts']['autel'] = [0, 7.1, 1.15]
# ---- les ossuaires : au fond, de part et d'autre
with G.at(0, 5.72, 0):
    niche(-7.3, -2.85, .3, 2.95, 2, 0, .25); niche(2.85, 7.3, .3, 2.95, 2, 0, .25)
    for s in (-1, 1): # le cœur de crânes, au-dessus
        for t in np.linspace(0, 2 * pi, 17)[:-1]: crane(s * 4.9 + .034 * 16 * math.sin(t) ** 3, .1, 3.72 + .034 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)), .115)
# ---- les murs de côté
with G.at(A_ - .62, 0, 0, rz=-pi / 2):
    niche(-1.75, 2.55, .3, 2.45, 2, 0, .23); niche(3.85, 6.7, .3, 2.45, 2, 0, .23); niche(-5.4, -2.95, .3, 2.45, 2, 0, .23)
with G.at(-A_ + .62, 0, 0, rz=pi / 2):
    niche(-6.7, -3.85, .3, 2.45, 2, 0, .23); niche(-2.55, -1.15, .3, 2.45, 2, 0, .23); niche(2.95, 5.3, .3, 2.45, 2, 0, .23)
with G.at(-A_ + .12, 0, 0, rz=pi / 2):
    # l'escalier qui remonte vers les quais : marches, rampe de fer, lanterne
    ring(1.9, 2.75, .34, -.35, .25, 'pierreO', YE, 0, n=11)
    for q in range(11): bx(YE - .95, YE + .95, .05 + q * .3, .4 + q * .3, 0, (q + 1) * .2, 'dalleC', .03)
    for s in (-1, 1): bx(YE + s * 1.1 - .12, YE + s * 1.1 + .12, .1, 3.9, 0, 5, 'pierreF', .03); line((YE + s * .88, .1, .95), (YE + s * .88, 3.3, 3.1), .028, 'iron', 7); [line((YE + s * .98, y, .95 + y * .672), (YE + s * .88, y, .95 + y * .672), .02, 'iron', 5) for y in (.5, 1.6, 2.7)]
    bx(YE - 1.2, YE + 1.2, 3.8, 4, 0, 5, 'joint', 0); lamp_light(YE, 2.2, 3.0, 'L2', 120, (1, .66, .32), .15); lanterneM(YE + 1.42, 1.75, -.18, 'L2', 260, 1.25)
    p = G.xf(np.array([[YE, -.5, 0]]))[0]; S['exits']['quais'] = [p[0], p[1], 1.2]
# ---- au sol : flaques, crânes tombés, bougies, cristaux, champignons
def flaque(x, y, a, b, rz=0):
    P = [(x + a * math.cos(t) * (1 + .16 * math.sin(3 * t + x)) * math.cos(rz) - b * math.sin(t) * math.sin(rz), y + b * math.sin(t) * (1 + .14 * math.cos(2 * t + y)) * math.cos(rz) + a * math.cos(t) * math.sin(rz)) for t in np.linspace(0, 2 * pi, 40)[:-1]]; slab(P, .012, .02, 'waterC')

for k, (x, y) in enumerate(((-6.9, 4.4), (-6.5, 4.75), (-7.0, 4.95), (7.1, 4.7), (6.7, 5.0), (2.55, 4.95), (-2.6, 5.0), (7.2, -.6), (-7.1, -1.9), (-7.2, -7.0), (7.0, -7.2))): crane(x, y, .15, .16, R.uniform(-.7, .7), R.uniform(-.3, .3))
for _ in range(26):
    x, y = R.choice([(-7.0, 4.5), (7.0, 4.6), (-7.2, -6.6), (7.0, -6.8), (2.7, 5.0)]); x += R.gauss(0, .35); y += R.gauss(0, .28); a = R.uniform(0, 3); l = .2; line((x - l * math.cos(a), y - l * math.sin(a), .05), (x + l * math.cos(a), y + l * math.sin(a), .05), .032, 'osF', 6); [ball(x + q * l * math.cos(a), y + q * l * math.sin(a), .055, .05, 'osF') for q in (-1, 1)]
S['block'] += [(-6.9, 4.6, .55), (7.0, 4.8, .5)]
for (x, y) in ((-3.3, 5.1), (-3.05, 5.2), (-3.15, 4.95), (3.1, 5.15), (3.35, 5.0)): D.bougie(x, y, 0, R.uniform(.14, .3), 16)
for a in ((-7.3, -4.4, 0, 9, 1.05), (7.3, .9, 0, 9, 1.0), (7.0, -5.3, 0, 8, .9), (3.0, -5.1, 0, 5, .5)): cristaux(*a, 110); S['block'].append((a[0], a[1], .5 * a[4]))
for (x, y, n) in ((-6.8, 2.6, 9), (6.9, 2.1, 9), (6.4, -1.8, 7), (-6.9, -3.2, 6), (3.0, -2.0, 4)): champi(x, y, n, .6)
for (x, y, z, n) in ((-6.4, 5.7, 3.6, 60), (7.2, 5.7, 4.2, 70), (2.6, 5.6, 4.6, 50), (-8.05, 2.3, 2.9, 50), (8.05, -3.0, 2.9, 60)): lierre(x, y, z, n, 1.0)
# un tonneau, une caisse et des outils de carrier
barrel(-6.7, -2.9 - 2.6); crate(-6.0, -6.3, 0, .62, .4); S['block'] += [(-6.7, -5.5, .45), (-6.0, -6.3, .55)]
suspx = ((-4.1, -.4), (4.1, .2))
for k, (x, y) in enumerate(suspx):
    line((x, y, arcz(x)), (x, y, 3.62), .014, 'iron'); lanterneM(x, 2.75, y + .34, 'L2' if k == 0 else 'L1', 380, 1.35)
S['walk'] += [[(-7.0, -7.6, 0), (7.0, -7.6, 0), (7.0, 4.9, 0), (-7.0, 4.9, 0)]]
S['pts'].update(start=[-6.2, .5, 0], coffre=[5.6, 4.3, 0], grille=[0, 5.3, 0], coffre2=[-6.4, 4.2, 0])
go('cata', dict(pos=(0, -13.6, 5.3), look=(0, 1.8, 2.0), fov=43), ['L0', 'L1', 'L2'], fog=('#1a2a3a', 14, 30, .22))
