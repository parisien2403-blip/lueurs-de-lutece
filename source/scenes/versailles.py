from riche import *; from far import *; from mon import *
from nuit89 import *
# le château de Versailles en 1889, d'après les photographies d'époque de Germain : la grille d'Honneur, Louis XIV à cheval, les deux pavillons à colonnes, la chapelle royale, les ailes de brique et la cour de Marbre (sans grille Royale : elle n'existait pas alors)
reset(101); std(); lampmat(); S = G.sem
sky('#1a2864', '#7266a4', '#f0a078', sun=(.55, .5, .5), sunE=1.7, suncol=(.66, .72, 1), strength=.64, clouds=('#d090a0', .8), cscale=1.4, hor=.17, stars=2.4); arealight(-3, -19, 17, 16, 820, (.55, .62, 1), (0, 4, 0)); arealight(8, 16, 22, 16, 700, (.6, .66, 1), (0, 44, 4))
M('orF', '#e2ac46', '#94641e', metal=1, rough=.28, scale=2, bump=.06, var=.14); M('grilF', '#1e2028', '#121318', metal=.6, rough=.45, scale=3, bump=.05, var=.1); M('briqV', '#a85a42', '#7c3c2c', scale=1.2, bump=.18, var=.2, rough=.85); M('bronzL', '#4c6a58', '#2c4438', metal=.6, rough=.42, scale=2, bump=.1, var=.24, dirt=('#8fae98', .35, .3)); M('statV', '#d8ccb4', '#a89a80', scale=1.6, bump=.1, var=.16, rough=.7)
pierre('pal', '#dccdae', '#b8a684', '#e8dabc', '#f6ecd2', '#5c4f3c', var=.1, sc=1.2, mq=.04)
cobbles(-32, 32, -15, 6, 0, .38); cobbles(-34, 34, 6, 46, 0, .7); cobbles(-40, 40, 46, 74, 0, 1.2); bx(-70, 70, -18, 110, -.5, -.12, 'joint')
# ---- la grille d'Honneur : barreaux noirs, lances et couronne d'or
GY = 3.0
def lances(x0, x1, y0=GY, y1=GY, h=3.3):
    L = math.dist((x0, y0), (x1, y1)); n = int(L / .19); ux, uy = (x1 - x0) / L, (y1 - y0) / L
    with G.at(x0, y0, 0, rz=math.atan2(uy, ux)):
        bx(0, L, -.22, .22, 0, .34, 'stone', .04)
        for z in (.55, 1.25, h - .45): bx(0, L, -.03, .03, z, z + .055, 'grilF', .006)
        for z in (.62, h - .52): bx(0, L, -.035, .035, z, z + .02, 'orF', 0)
        for i in range(n + 1): q = i * L / n; line((q, 0, .34), (q, 0, h), .017, 'grilF', 5); lathe(q, 0, h, [(.028, 0), (.05, .06), (.018, .11), (.042, .15), (0, .34)], 'orF', 7); (tube([(q + .095 + .06 * math.cos(t), -.01, .93 + .2 * math.sin(t)) for t in np.linspace(0, 2 * pi, 13)], .010, 'orF', 4) if i < n else None)
def pilier(x, y=GY, h=3.7):   # pilastre de ferronnerie, soleil, vase d'or
    with G.at(x, y, 0): bx(-.38, .38, -.3, .3, 0, .4, 'stone', .04); [line((a * .28, b * .2, .4), (a * .28, b * .2, h), .03, 'grilF', 6) for a in (-1, 1) for b in (-1, 1)]; [bx(-.3, .3, -.22, .22, z, z + .06, 'orF', .01) for z in (.5, 1.3, h - .7, h)]; [tube([(.2 * math.sin(t * 2), -.21, z + t * .12) for t in np.linspace(0, 2 * pi, 17)], .014, 'orF', 5) for z in (.62, 1.45, 2.2)]; ball(0, -.22, 1.32, .09, 'orF', (1, .5, 1)); lathe(0, 0, h + .06, [(.2, 0), (.1, .1), (.24, .3), (.28, .42), (.12, .5), (.18, .62), (0, .86)], 'orF', 16)
for s in (-1, 1):
    a = 0
    for p, q in ((2.9, 8.0), (8.6, 13.7)): lances(*sorted((s * p, s * q))); 
    [pilier(s * q) for q in (8.3, 14.0)]; lances(s * 14.4, s * 21.5, GY, GY + 1.5) if s > 0 else lances(-21.5, -14.4, GY + 1.5, GY)
    # les guérites et leurs groupes sculptés
    with G.at(s * 24.2, GY + 1.6, 0): bx(-2.2, 2.2, -1.6, 1.6, 0, 3.0, 'pal', .04); masonry(-2.2, 2.2, .3, 3.0, -1.61, 'pal', .9, .44, core=False); bx(-2.4, 2.4, -1.8, 1.8, 3.0, 3.35, 'stone', .05); bx(-1.5, 1.5, -1.0, 1.0, 3.35, 3.9, 'stone', .05); sculpture('assise', -.5, 0, 3.9, 'statV', 1.35, -.3 * s); sculpture('ange', .7, .1, 3.9, 'statV', 1.1, .3 * s)
# la porte : deux montants ajourés, linteau, écusson couronné entre des rinceaux
with G.at(0, GY, 0):
    for s in (-1, 1):
        x = s * 2.5; bx(x - .42, x + .42, -.34, .34, 0, .5, 'stone', .04); [line((x + a * .3, b * .24, .5), (x + a * .3, b * .24, 5.5), .04, 'grilF', 6) for a in (-1, 1) for b in (-1, 1)]
        for k in range(6): z = .62 + k * .82; tube([(x + .22 * math.cos(t) * (1 if k % 2 else -1), -.25, z + .36 + .33 * math.sin(t)) for t in np.linspace(0, 2 * pi, 19)], .022, 'orF', 6); ball(x, -.26, z + .36, .07, 'orF', (1, .5, 1)); bx(x - .34, x + .34, -.27, .27, z - .06, z - .01, 'orF', .008)
        # le vantail ouvert
        with G.at(s * 2.1, 0, 0, rz=s * -1.15 + (pi if s > 0 else 0)): bx(0, 1.9, -.03, .03, .25, .33, 'grilF', .01); bx(0, 1.9, -.03, .03, 1.2, 1.27, 'orF', .01); bx(0, 1.9, -.03, .03, 4.3, 4.38, 'grilF', .01); [line((q, 0, .25), (q, 0, 4.35), .016, 'grilF', 5) for q in np.arange(0, 1.95, .17)]; [lathe(q, 0, 4.35, [(.03, 0), (.045, .06), (0, .2)], 'orF', 6) for q in np.arange(0, 1.95, .17)]
    bx(-3.05, 3.05, -.36, .36, 5.5, 5.62, 'orF', .02); bx(-2.95, 2.95, -.3, .3, 5.62, 6.1, 'grilF', .02); bx(-3.15, 3.15, -.42, .42, 6.1, 6.24, 'orF', .02); [tube([(x + .15 * math.cos(t), -.32, 5.86 + .16 * math.sin(t)) for t in np.linspace(0, 2 * pi, 15)], .02, 'orF', 5) for x in np.arange(-2.7, 2.8, .36)]
    ball(0, 0, 7.15, .62, 'orF', (1, .28, 1.15)); ball(0, -.12, 7.15, .5, 'bleuR' if 'bleuR' in MATS else 'grilF', (1, .22, 1.15)); [ball(q, -.24, z, .075, 'orF', (.8, .5, 1.5)) for q, z in ((-.17, 7.3), (.17, 7.3), (0, 6.95))]
    lathe(0, 0, 7.82, [(.42, 0), (.46, .06), (.42, .14)], 'orF', 20); [tube([(.4 * math.cos(a), .4 * math.sin(a) * .5, 7.95), (.44 * math.cos(a), .44 * math.sin(a) * .5, 8.2), (0, 0, 8.45)], .035, 'orF', 6) for a in np.arange(8) * pi / 4]; ball(0, 0, 8.5, .08, 'orF')
    for s in (-1, 1):
        for k, (r, x, z) in enumerate(((.55, 1.1, 6.85), (.42, 1.75, 6.66), (.3, 2.3, 6.5))): tube([(s * (x + r * (1 - .12 * t) * math.cos(t)), 0, z + r * (1 - .12 * t) * math.sin(t)) for t in np.linspace(-.6, 5.4, 30)], .05 - k * .008, 'orF', 7); [ball(s * (x + r * math.cos(t)), 0, z + r * math.sin(t), .075 - k * .012, 'orF', (1.5, .6, .8)) for t in np.arange(0, 3.4, .55)]
        lathe(s * 2.75, 0, 6.24, [(.16, 0), (.09, .1), (.26, .4), (.3, .5), (.14, .6), (.2, .75), (0, 1.05)], 'orF', 14)
    [lamp_light(q, -3.4, 2.4, ('L1', 'L2')[q > 0], 420, (1, .74, .44), .8) for q in (-9.5, 9.5)]; lamp_light(0, -2.6, 2.6, 'L0', 620, (1, .72, .4), .5); lamp_light(0, -3.0, 6.0, None, 260, (1, .76, .46), .5)
# ---- Louis XIV à cheval, bronze, sur son haut piédestal
with G.at(0, 25, 0):
    bx(-2.9, 2.9, -2.1, 2.1, 0, .25, 'stone', .05); bx(-2.5, 2.5, -1.7, 1.7, .25, .5, 'stone', .05); bx(-2.0, 2.0, -1.25, 1.25, .5, .95, 'pal', .06); bx(-1.75, 1.75, -1.05, 1.05, .95, 3.7, 'pal', .05); bx(-2.0, 2.0, -1.3, 1.3, 3.7, 4.05, 'stone', .06); bx(-1.15, 1.15, -1.1, -1.04, 1.5, 3.2, 'stone', .03); text('LOUIS XIV', 0, -1.12, 2.35, .42, 'orF')
    sculpture('roi', 0, 0, 4.05, 'bronzL', 1.75, 0); lamp_light(-2.6, -5.0, 1.0, None, 520, (1, .74, .44), .6); lamp_light(2.6, -5.0, 1.0, None, 520, (1, .74, .44), .6)
# ---- les ailes : brique et pierre, bustes, combles d'ardoise
def travee(c, z, w, h, lit, buste=True):
    window(c, z, w, h, lit, frame='stone', bar='woodL', ped=False)
def aile(w, h1=4.2, h2=4.0, n=7, lit=.6, briq=True, bal=False, d=8, bust=True):
    m = 'briqV' if briq else 'pal'; bx(-w / 2, w / 2, 0, d, 0, h1 + h2, m, .02); bw = w / n; bx(-w / 2 - .08, w / 2 + .08, -.12, .1, 0, .7, 'pal', .03)
    for i in range(n + 1): x = min(max(-w / 2 + bw * i, -w / 2 + .3), w / 2 - .3); masonry(x - .3, x + .3, .7, h1 + h2, -.09, 'pal', .6, .4, core=False); bx(x - .28, x + .28, -.07, .05, .7, h1 + h2, 'pal', .01)
    for i in range(n):
        c = -w / 2 + bw * (i + .5); travee(c, .9, bw * .36, 2.5, R.random() < lit); travee(c, h1 + .55, bw * .36, 2.5, R.random() < lit)
        for q in (-1, 1): bx(c + q * bw * .27 - .09, c + q * bw * .27 + .09, -.05, .03, .8, h1 + h2 - .3, 'pal', .01)
        if bust and i:
            x = -w / 2 + bw * i
            for z in (2.2, h1 + 1.9): bx(x - .22, x + .22, -.34, 0, z, z + .12, 'stone', .02); sculpture('buste', x, -.24, z + .12, 'statV', .62)
    bx(-w / 2 - .1, w / 2 + .1, -.24, .1, h1, h1 + .3, 'stone', .04); z = h1 + h2; bx(-w / 2 - .2, w / 2 + .2, -.5, .1, z, z + .4, 'stone', .05); boxes([(x, -.3, z - .08) for x in np.arange(-w / 2, w / 2, .4)], (.18, .3, .18), 'stone', .02)
    if bal: balustre([(-w / 2, -.3, z + .4), (w / 2, -.3, z + .4)], .85, 'pal', .3); [lathe(x, -.3, z + 1.25, [(.12, 0), (.24, .2), (.28, .4), (.1, .5), (0, .75)], 'statV', 12) for x in np.linspace(-w / 2 + .4, w / 2 - .4, n + 1)]
    roof(w, d, z + .4, 3.2, 'mansard', 'slate', ov=.0, dorm=n, chim=0); [chimney(x, d * .55, z + 3.0) for x in np.linspace(-w / 2 + 2, w / 2 - 2, max(2, n // 3))]
for s in (-1, 1):   # les ailes des ministres, de part et d'autre
    with G.at(s * 25.5, 21, 0, rz=-s * pi / 2): aile(27, 4.2, 3.6, 9, .6, True, False, 8, False)
    for k, y in enumerate((10.5, 16.5, 22.5, 28.5)):   # les statues de la cour, sur leurs socles
        with G.at(s * 18.6, y, 0): bx(-.95, .95, -.95, .95, 0, .35, 'stone', .04); bx(-.75, .75, -.75, .75, .35, 2.5, 'pal', .04); bx(-.9, .9, -.9, .9, 2.5, 2.75, 'stone', .04); sculpture(('apotre', 'saintlouis', 'roma', 'eveque')[k] if os.path.exists(f"sculpt/{('apotre', 'saintlouis', 'roma', 'eveque')[k]}.npz") else 'apotre', 0, 0, 2.75, 'statV', 1.35, -s * pi / 2 * .55)
        if k < 3: balustre([(s * 18.6, y + 1, 0), (s * 18.6, y + 5, 0)], .95, 'pal', .32)
        S['block'].append((s * 18.6, y, 1.2))
# ---- les deux pavillons à colonnes : « À toutes les gloires de la France »
'orF' in MATS or M('orF', '#d8a848', '#94682a', metal=1, rough=.3, scale=2, bump=.05, var=.1); M('porteV', '#2f5a48', '#1c3a2e', scale=3, bump=.05, var=.1, rough=.35)
def voute(w):   # le passage voûté vers le parc : on voit le jardin éclairé de l'autre côté
    aw, ah, D_ = 4.9, 4.25, 8.0; zc = ah - aw / 2
    masonry(-w / 2, w / 2, 0, 4.6, -.02, 'pal', 1.0, .46, skip=lambda x, z: abs(x) < aw / 2 + .5 and (z < zc or (x / (aw / 2 + .5)) ** 2 + ((z - zc) / (aw / 2 + .5)) ** 2 < 1), core=False)
    for q in (-1, 1): bx(*sorted((q * aw / 2, q * w / 2)), 0, D_, 0, 4.6, 'pal', .03); Q = [(q * aw / 2 * math.cos(a), zc + aw / 2 * math.sin(a)) for a in np.linspace(0, pi / 2, 14)] + [(0, 4.6), (q * aw / 2, 4.6)]; plate(Q if q > 0 else Q[::-1], 0, D_, 'pal')
    T = np.linspace(0, pi, 19)
    for a, b in zip(T[:-1], T[1:]): quad((aw / 2 * math.cos(a), 0, zc + aw / 2 * math.sin(a)), (aw / 2 * math.cos(b), 0, zc + aw / 2 * math.sin(b)), (aw / 2 * math.cos(b), D_, zc + aw / 2 * math.sin(b)), (aw / 2 * math.cos(a), D_, zc + aw / 2 * math.sin(a)), 'stone')
    for y in (.1, 2.7, 5.3, 7.9): tube([((aw / 2 - .02) * math.cos(t), y, zc + (aw / 2 - .02) * math.sin(t)) for t in T], .14, 'pal', 8); [bx(*sorted((q * (aw / 2 - .16), q * aw / 2)), y - .2, y + .2, 0, zc, 'pal', .02) for q in (-1, 1)]
    ring(aw, ah, .5, -.42, .06, 'stone', 0, 0, n=21); ring(aw + 1.0, ah + .5, .12, -.5, .06, 'orF', 0, 0, n=21); lathe(0, -.45, ah - .15, [(.2, 0), (.34, .3), (.36, .75), (.2, .95)], 'stone', 14); ball(0, -.72, ah + .3, .24, 'orF', (1, .7, 1.2))
    # la grille ouverte, dorée, repliée de chaque côté ; les lanternes de la voûte
    for q in (-1, 1):
        with G.at(q * (aw / 2 - .1), -.1, 0, rz=q * 1.25 + (pi if q > 0 else 0)): [(line((x, 0, .05), (x, 0, 2.7), .028, 'grilF', 6), lathe(x, 0, 2.7, [(.045, 0), (.06, .07), (0, .24)], 'orF', 7)) for x in np.arange(.1, 1.9, .2)]; [bx(0, 1.95, -.035, .035, z, z + .07, 'orF', .01) for z in (.2, 1.3, 2.5)]
    for y in (1.4, 6.6): line((0, y, ah), (0, y, 3.45), .02, 'grilF', 5); lathe(0, y, 2.95, [(.12, 0), (.2, .42), (.06, .52), (0, .6)], 'orF', 6); lathe(0, y, 3.0, [(.1, 0), (.17, .36)], 'winS', 6); lamp_light(0, y, 2.7, None, 330, (1, .74, .44), .3)
    bx(-aw / 2, aw / 2, -.6, D_ + 26, -.02, .03, 'gravP', 0)
    # au-delà : l'allée du parc, ses buis taillés, ses fleurs et son jet d'eau
    for q in (-1, 1):
        for k in range(5): y = D_ + 1.4 + k * 2.6; bx(*sorted((q * 1.9, q * 5.2)), y - .35, y + .35, 0, .62, 'buisP', .1); [ball(q * (2.1 + j * .42), y - 1.1 + r_.uniform(-.2, .2), .30, .17, ('flower', 'flowerV', 'fleurB')[(j + k) % 3]) for j in range(7)]; bush(q * 2.4, y + 1.0, .75, .55, 'leaf', 1600, .1, (1, 1, 1.35))
    lathe(0, D_ + 9.5, 0, [(1.5, 0), (1.55, .3), (1.35, .42), (1.3, .3)], 'stone', 34); lathe(0, D_ + 9.5, 0, [(.3, 0), (.18, .5), (.5, .8), (.55, .86)], 'stone', 20); lamp_light(0, D_ + 5.0, 2.6, None, 1500, (1, .80, .52), .8); lamp_light(0, D_ + 12.5, 2.4, None, 1300, (.72, .84, 1), 1.0); lamp_light(-3.4, D_ + 3.0, 2.2, None, 600, (1, .76, .46), .5); lamp_light(3.4, D_ + 3.0, 2.2, None, 600, (1, .76, .46), .5)
M('gravP', '#d8c49a', '#b09a70', scale=14, bump=.3, var=.14, rough=.95); M('buisP', '#4a7a3a', '#2c5224', scale=22, bump=.9, var=.3, rough=.95); M('fleurB', '#f2ecdc', '#d8ccb0', scale=6, bump=.3, var=.1); r_ = random.Random(5)
def pavillon(parc=False):
    w = 11.0; h1, h2 = 4.6, 7.2
    if parc: voute(w)
    else: bx(-w / 2, w / 2, 0, 22, 0, h1, 'pal', .03); masonry(-w / 2, w / 2, 0, h1, -.02, 'pal', 1.0, .46, skip=lambda x, z: z < 3.9 and any(abs(x - q) < 1.02 for q in (-3, 0, 3)), core=False)
    if not parc:   # l'entrée du château : la porte du milieu, vernie et dorée, ses trois marches et ses deux lanternes
        [bx(-1.7 - k * .3, 1.7 + k * .3, -1.5 - k * .35, 0, 0, .36 - k * .12, 'stone', .03) for k in range(3)]
        bx(-.84, .84, -.16, -.04, .36, 2.75, 'porteV', .02); line((0, -.17, .4), (0, -.17, 2.7), .02, 'orF', 5); [(bx(q * .42 - .3, q * .42 + .3, -.19, -.15, z0, z1, 'orF', .01), bx(q * .42 - .26, q * .42 + .26, -.21, -.15, z0 + .04, z1 - .04, 'porteV', .01)) for q in (-1, 1) for z0, z1 in ((.5, 1.3), (1.45, 2.62))]; [ball(q * .1, -.24, 1.38, .05, 'orF') for q in (-1, 1)]
        [(lathe(q * 1.5, -.55, 0.36, [(.2, 0), (.2, .1), (.06, .16), (.05, 1.7), (.12, 1.76), (.05, 1.82)], 'orF', 12), lathe(q * 1.5, -.55, 2.18, [(.1, 0), (.17, .36)], 'winS', 6), lathe(q * 1.5, -.55, 2.54, [(.2, 0), (.06, .14), (0, .22)], 'orF', 6), lamp_light(q * 1.5, -.9, 2.4, None, 260, (1, .74, .44), .25)) for q in (-1, 1)]
    for q in (() if parc else (-3, 0, 3)): ring(1.7, 3.6, .22, -.2, .06, 'stone', q, 0, n=13); plate(arch(1.7, 3.6, x=q), -.06, .0, 'win'); [bx(q + a - .03, q + a + .03, -.1, -.05, 0, 3.3, 'woodL', .005) for a in (-.42, 0, .42)]
    bx(-w / 2 - .2, w / 2 + .2, -.7, .1, h1, h1 + .4, 'stone', .05); z = h1 + .4; bx(-w / 2, w / 2, 1.2, 22, z, z + h2, 'pal', .02)
    with G.at(0, 1.2, 0): [(window(q, z + .5, 1.15, 2.7, True, frame='stone', bar='woodL', ped=True), window(q, z + 4.7, 1.0, 1.4, R.random() < .5, frame='stone', bar='woodL')) for q in (-3, 0, 3)]
    for x in (-5.0, -4.3, -1.5, 1.5, 4.3, 5.0): lathe(x, -.15, z, [(.46, 0), (.46, .14), (.37, .24), (.36, 3), (.30, 5.9), (.34, 6.0), (.46, 6.6), (.5, 6.8), (.5, 6.95)], 'pal', 22)
    [bx(a, b, -.4, -.25, z + .75, z + .87, 'stone', .02) for a, b in ((-3.9, -1.9), (-1.1, 1.1), (1.9, 3.9))]; [lathe(q, -.32, z + .05, [(.07, 0), (.045, .1), (.1, .35), (.05, .7)], 'pal', 8) for q in np.concatenate([np.arange(-3.8, -1.9, .26), np.arange(-1.0, 1.1, .26), np.arange(2.0, 3.9, .26)])]
    ze = z + 6.95; bx(-w / 2 - .1, w / 2 + .1, -.6, 22, ze, ze + 1.0, 'pal', .04); text('À TOUTES LES GLOIRES DE LA FRANCE', 0, -.63, ze + .5, .46, 'marbN' if 'marbN' in MATS else 'grilF'); bx(-w / 2 - .4, w / 2 + .4, -1.0, 22.2, ze + 1.0, ze + 1.35, 'stone', .05); boxes([(x, -.8, ze + .92) for x in np.arange(-w / 2, w / 2 + .1, .4)], (.18, .3, .18), 'stone', .02)
    plate([(-w / 2 - .4, ze + 1.35), (w / 2 + .4, ze + 1.35), (0, ze + 3.9)], -.9, 20, 'pal'); plate([(-w / 2 + .5, ze + 1.55), (w / 2 - .5, ze + 1.55), (0, ze + 3.5)], -.98, -.86, 'stone'); [ball(q, -1.02, ze + 1.62 + r, r, 'pal', (1.2, .5, 1.1)) for q, r in ((-3, .22), (-2.1, .32), (-1.1, .48), (0, .66), (1.1, .48), (2.1, .32), (3, .22))]; [chimney(x, 9, ze + 3.0) for x in (-2.5, 2.5)]
    [lamp_light(q, -3.2, 1.6, None, 520, (1, .72, .42), .8) for q in ((-4.4, 4.4) if parc else (-3, 3))]; [lamp_light(q, .45, z + 5.6, None, 360, (1, .74, .44), .8) for q in (-3, 3)]; lamp_light(0, .5, z + 5.8, None, 420, (1, .74, .44), .8)
    # la façade latérale sur la cour
for s in (-1, 1):
    with G.at(s * 14.6, 41, 0): pavillon(s > 0)
    with G.at(s * 9.1, 52, 0, rz=-s * pi / 2): aile(20, 4.4, 4.2, 7, .7, True, True, 3)
# ---- la cour de Marbre tout au fond : brique, balcon doré, horloge
with G.at(0, 66, 0):
    aile(18.4, 4.4, 4.2, 7, .85, True, True, 6); bx(-4.2, 4.2, -.5, .3, 4.2, 4.5, 'stone', .04); railing([(-4.1, -.45, 4.5), (4.1, -.45, 4.5)], .9, 'orF', .18, .018); [lathe(x, -.9, 0, [(.34, 0), (.34, .12), (.26, .2), (.23, 3.7), (.34, 4.1)], 'mRougeV' if 'mRougeV' in MATS else 'pal', 16) for x in (-4, -1.4, 1.4, 4)]
    bx(-1.9, 1.9, -.6, .3, 9.0, 10.7, 'pal', .05); lathe_ = plate([(1.0 * math.cos(a), 10.6 + 1.0 * math.sin(a)) for a in np.linspace(0, 2 * pi, 33)[:-1]], -.75, -.5, 'orF'); plate([(.8 * math.cos(a), 10.6 + .8 * math.sin(a)) for a in np.linspace(0, 2 * pi, 33)[:-1]], -.8, -.7, 'lampG'); [sculpture('ange', q * 1.9, -.3, 9.4, 'statV', 1.0, q * .5) for q in (-1, 1)]
    [lamp_light(q, -4.5, 1.2, None, 900, (1, .7, .4), 1) for q in (-5, 0, 5)]
# ---- la chapelle royale : haute nef de pierre blanche, chevet rond, grand comble d'ardoise à crête d'or
with G.at(24.6, 45, 0):
    w = 9.6; bx(-w / 2, w / 2, 3, 34, 0, 13.2, 'pal', .03)
    A = np.linspace(pi, 2 * pi, 8); P = [(w / 2 * math.cos(a), 3 + w / 2 * math.sin(a)) for a in A]; slab(P + [(w / 2, 6), (-w / 2, 6)], 0, 13.2, 'pal')
    for a, b in zip(A[:-1], A[1:]):
        m_ = (a + b) / 2; L = 2 * w / 2 * math.sin((b - a) / 2); rr = w / 2 * math.cos((b - a) / 2)
        with G.at(rr * math.cos(m_), 3 + rr * math.sin(m_), 0, rz=m_ + pi / 2): ring(L * .46, 2.6, .14, -.14, .05, 'stone', 0, 1.0, n=11); plate(arch(L * .46, 2.6, z=1.0), -.04, .02, 'glass'); ring(L * .56, 6.0, .18, -.18, .05, 'stone', 0, 5.6, n=13); plate(arch(L * .56, 6.0, z=5.6), -.04, .02, 'win'); [bx(q - .02, q + .02, -.08, -.03, 5.6, 11.2, 'woodL', .003) for q in np.linspace(-L * .2, L * .2, 4)]; [bx(-L * .27, L * .27, -.08, -.03, z, z + .035, 'woodL', .003) for z in np.arange(6.4, 11, .8)]
        with G.at(w / 2 * math.cos(a), 3 + w / 2 * math.sin(a), 0, rz=a + pi / 2): lathe(0, -.12, 4.9, [(.3, 0), (.3, .12), (.24, .2), (.21, 6.2), (.34, 6.9), (.36, 7.0)], 'pal', 14); bx(-.32, .32, -.3, .2, 0, 4.7, 'pal', .03); sculpture('apotre', 0, -.35, 13.9, 'statV', 1.05, 0)
    for z0, z1, o, m in ((4.6, 4.95, .35, 'stone'), (12.2, 12.9, .22, 'pal'), (12.9, 13.3, .55, 'stone')): slab([(p[0] * (1 + o / (w / 2)), 3 + (p[1] - 3) * (1 + o / (w / 2))) for p in P] + [(w / 2 + o, 34), (-w / 2 - o, 34)], z0, z1, m)
    balustre([((w / 2 + .2) * math.cos(a), 3 + (w / 2 + .2) * math.sin(a), 13.3) for a in A], .7, 'pal', .3)
    # l'étage retiré et le comble
    w2 = 7.0; P2 = [(w2 / 2 * math.cos(a), 3 + w2 / 2 * math.sin(a)) for a in A]; slab(P2 + [(w2 / 2, 34), (-w2 / 2, 34)], 13.3, 16.6, 'pal')
    for a, b in zip(A[:-1], A[1:]):
        m_ = (a + b) / 2; L = w2 * math.sin((b - a) / 2); rr = w2 / 2 * math.cos((b - a) / 2)
        with G.at(rr * math.cos(m_), 3 + rr * math.sin(m_), 13.6, rz=m_ + pi / 2): ring(L * .5, 2.3, .12, -.12, .05, 'stone', 0, .2, n=11); plate(arch(L * .5, 2.3, z=.2), -.03, .02, 'win')
    slab([(p[0] * 1.1, 3 + (p[1] - 3) * 1.1) for p in P2] + [(w2 / 2 + .35, 34), (-w2 / 2 - .35, 34)], 16.6, 17.0, 'stone')
    for a, b in zip(A[:-1], A[1:]): p, q = [(3.7 * math.cos(t), 3 + 3.7 * math.sin(t), 17.0) for t in (a, b)]; tiled(p, q, (.35 * math.cos(b), 4.6, 22.3), (.35 * math.cos(a), 4.6, 22.3), 'slate', .3, .34)
    for s in (-1, 1): p0, p1, p2, p3 = (s * 3.7, 3, 17.0), (s * 3.7, 34, 17.0), (s * .35, 34, 22.3), (s * .35, 4.6, 22.3); tiled(*((p0, p1, p2, p3) if s > 0 else (p1, p0, p3, p2)), 'slate', .3, .34)
    bx(-.4, .4, 4.4, 34, 22.2, 22.45, 'orF', .04); [lathe(0, y, 22.45, [(.1, 0), (.05, .12), (.13, .3), (0, .7)], 'orF', 8) for y in np.arange(5, 34, 1.0)]; [tube([(3.7 * math.cos(a), 3 + 3.7 * math.sin(a), 17.05), (.4 * math.cos(a), 4.6, 22.3)], .09, 'orF', 7) for a in A]
    lathe(0, 4.5, 22.4, [(.5, 0), (.3, .3), (.42, .6), (.16, .9), (.24, 1.1), (0, 1.5)], 'orF', 16); line((0, 4.5, 23.8), (0, 4.5, 25.6), .05, 'orF', 7); line((-.45, 4.5, 25.0), (.45, 4.5, 25.0), .05, 'orF', 7)
    lamp_light(-1, -6.5, 2.0, None, 1500, (1, .74, .44), 1.2); lamp_light(3, -5.5, 8.0, None, 900, (.7, .78, 1), 1.2)
# le lointain : les ailes du Nord et du Midi, les arbres du parc
city(-70, 70, 92, 120, 0, 5, lambda x, y: False, 5, .5, 1.0, None, 1.2)
# réverbères et bancs, bornes de pierre
pied([(x, 39.5, .4) for x in (-19, -10.2, 10.2, 19)], 260)
[lathe(s * x, GY - 1.6, 0, [(.28, 0), (.28, .1), (.2, .6), (.22, .75), (0, .95)], 'stone', 14) for s in (-1, 1) for x in (3.6, 9.5, 14.8)]; [S['block'].append((s * x, GY - 1.6, .35)) for s in (-1, 1) for x in (3.6, 9.5, 14.8)]
S['block'] += [(0, 25, 3.0)] + [(s * 2.5, GY, .55) for s in (-1, 1)]
S['walk'] += [[(-15, -9, 0), (15, -9, 0), (15, 1.2, 0), (-15, 1.2, 0)], [(-1.9, 1.0, 0), (1.9, 1.0, 0), (1.9, 6.5, 0), (-1.9, 6.5, 0)], [(-16.5, 5.2, 0), (16.5, 5.2, 0), (16.5, 38, 0), (-16.5, 38, 0)]]
S['walk'] += [[(12.6, 38, 0), (16.6, 38, 0), (16.6, 47, 0), (12.6, 47, 0)]]; S['pts'].update(start=[0, -7.2, 0], chateau=[-14.6, 38.7, 0], voute=[14.6, 43.6, 0])
go('versailles', dict(pos=(0, -27, 13.6), look=(0, 12, 5.6), fov=42), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 46, 150, .45, 0))
