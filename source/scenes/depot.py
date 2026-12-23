from riche import *; from mon import *; from deco import *
# la cachette du Baron, sous les quais : cave voûtée de briques, réserve de lanternes volées, plan secret de Paris au mur, bureau aux comptes, caisse de Tesla
reset(83); std(); lampmat(); mats(); S = G.sem
sky('#05070e', '#0a1020', '#101828', strength=.03, clouds=('#000000', 0))
M('brique', '#8a4634', '#5a2a20', scale=2.4, bump=.7, var=.3, hue=.012, dirt=('#241a18', .9, .5)); M('briqueV', '#7a3e30', '#4e241c', scale=2.4, bump=.7, var=.3, hue=.012, dirt=('#1c1616', .8, .5))
M('dalle', '#7c7264', '#544c44', scale=1.6, bump=.6, var=.25, hue=.01, dirt=('#2a2824', .9, .45), rough=.55); M('pierreC', '#a2937a', '#786a58', scale=1.5, bump=.6, var=.18, dirt=('#3a342c', .8, .45))
M('bache', '#8a7a58', '#66583e', scale=3, bump=.5, var=.08); M('bidon', '#3c5a4c', '#22382e', scale=2, bump=.35, var=.2, metal=.35, rough=.5, dirt=('#6a3a20', 1.1, .45)); M('rouille', '#7a4428', '#4a2814', scale=2, bump=.6, var=.3, metal=.3, rough=.65)
M('parch', '#e2cc98', '#c4a468', scale=.9, bump=.12, var=.02, dirt=('#8a6a3a', .8, .35)); M('encre', '#2c2230', rough=.8, bump=0, var=0); M('seineP', '#5f86a8', '#486c8c', scale=2, bump=0, var=.05); M('fil', '#b0221c', rough=.7, bump=0, var=.1); M('rougeP', '#a81e1a', rough=.6, bump=0, var=0)
M('pieces', '#e8b04a', '#b07820', scale=6, bump=.2, var=.25, metal=.9, rough=.25)
Glow('bleu', '#1f62ff', 4.6, .15, '#4a94ff'); Glow('bleuP', '#4a98ff', 7, .2, '#a8dcff')
BLEU = (.24, .5, 1)
# lumière d'ensemble, faible et chaude ; un peu de lune par le soupirail
arealight(-1, -12, 8, 7, 620, (1, .74, .5), (0, 1, .6)); arealight(1.5, -2, 4.9, 4, 130, (1, .76, .54), (1, 1, 0))
# ---- le sol dallé, la rigole
paving(-6.6, 6.6, -7.2, 4.7, 0, 1.05, .72, 'dalle'); bx(-7, 7, -7.6, 5, -.6, -.05, 'joint')
A_, B_, ZS = 6.5, 3.0, 2.25   # voûte en anse de panier : demi-largeur, flèche, naissance
def arcz(x): return ZS + B_ * math.sqrt(max(0, 1 - (x / A_) ** 2))
# ---- le mur du fond
masonry(-6.6, 6.6, 0, 5.3, 4.6, 'brique', .44, .2, skip=lambda x, z: z > arcz(x) + .15)
masonry(-6.6, 6.6, 0, .62, 4.5, 'pierreC', .8, .32, .2)
# ---- les murs de côté
for s in (-1, 1):
    with G.at(s * 6.5, -1.3, 0, rz=-s * pi / 2):
        masonry(-6.2, 6.2, 0, ZS + .1, 0, 'brique', .44, .2, skip=(lambda x, z: s < 0 and abs(x - .65) < .62 and z < 2.1)); masonry(-6.2, 6.2, 0, .5, -.1, 'pierreC', .8, .26, .18, skip=(lambda x, z: s < 0 and abs(x - .65) < .72))
        bx(-6.2, 6.2, -.22, .02, ZS - .08, ZS + .1, 'pierreC', .04)
# ---- la voûte : briques posées à plat, arcs doubleaux de pierre
C_, S_, RY = [], [], []; n = 46; T = np.linspace(.03, pi - .03, n)
for i, t in enumerate(T):
    x, z = A_ * math.cos(t), ZS + B_ * math.sin(t); nx, nz = math.cos(t) / A_, math.sin(t) / B_; k = math.hypot(nx, nz); nx /= k; nz /= k; y = -7.4 + (i % 2) * .22
    w = math.hypot(A_ * math.sin(t), B_ * math.cos(t)) * (T[1] - T[0])
    while y < 4.7: C_.append((x + nx * .06, y + .21, z + nz * .06)); S_.append((w * .96, .425, .14)); RY.append(math.atan2(nx, nz) + R.gauss(0, .012)); y += .44
boxes(C_, S_, 'briqueV', .02, ry=np.array(RY))
for y in (-5.6, -2.3, 1.0, 4.3):
    m = 17; TT = np.linspace(0, pi, m + 1)
    for a, b in zip(TT[:-1], TT[1:]):
        t = (a + b) / 2; x, z = A_ * math.cos(t), ZS + B_ * math.sin(t); nx, nz = math.cos(t) / A_, math.sin(t) / B_; k = math.hypot(nx, nz); nx /= k; nz /= k; w = math.hypot(A_ * math.sin(t), B_ * math.cos(t)) * (b - a)
        box(x - nx * .06, y, z - nz * .06, w * .985, .44, .3, 'pierreC', .03, ry=math.atan2(nx, nz))
    for s in (-1, 1):
        bx(s * 6.3 - .2, s * 6.3 + .2, y - .24, y + .24, 0, ZS, 'pierreC', .04); bx(s * 6.24 - .28, s * 6.24 + .28, y - .3, y + .3, ZS - .16, ZS + .08, 'pierreC', .04); bx(s * 6.24 - .26, s * 6.24 + .26, y - .3, y + .3, 0, .4, 'pierreC', .04)
# ---- une lanterne de rue volée : cage de fer, vitres bleues quand elles s'allument (groupe L1)
NL = [0]
def lanterne(x, y, z, s=1., E=0, rz=0, mat='iron', anneau=True):
    with G.at(x, y, z, rz):
        lathe(0, 0, 0, [(.13 * s, 0), (.14 * s, .03 * s), (.1 * s, .05 * s)], mat, 10)
        for k in range(6):
            a = k * pi / 3; line((.105 * s * math.cos(a), .105 * s * math.sin(a), .05 * s), (.165 * s * math.cos(a), .165 * s * math.sin(a), .37 * s), .011 * s, mat, 4)
        lathe(0, 0, .36 * s, [(.185 * s, 0), (.19 * s, .025 * s), (.09 * s, .13 * s), (.05 * s, .15 * s), (.06 * s, .19 * s), (0, .24 * s)], mat, 12)
        with G.grp('L1'): lathe(0, 0, .055 * s, [(.088 * s, 0), (.145 * s, .3 * s)], 'bleu', 6, False)
        if anneau: tube([(.05 * s * math.cos(t), 0, .64 * s + .05 * s * math.sin(t)) for t in np.linspace(0, 2 * pi, 13)], .009 * s, mat, 5)
        if E: lamp_light(0, -.02, .24 * s, 'L1', E * 2.1, BLEU, .14)
def chaine(x, y, z0, z1):
    for k in range(int((z1 - z0) / .09)): ball(x, y, z0 + k * .09, .026, 'iron', (1, .5, 1.5) if k % 2 else (.5, 1, 1.5))
# suspendues aux arcs, à des hauteurs différentes
for (x, y, z, s, E) in ((-4.3, -2.3, 2.75, 1.25, 150), (4.4, -2.3, 2.6, 1.25, 150), (-3.05, 1.0, 3.2, 1.15, 130), (3.15, 1.0, 3.05, 1.2, 130), (-2.35, -5.0, 3.72, 1.15, 90), (2.6, -5.0, 3.62, 1.15, 90), (-5.0, 1.0, 2.7, 1.05, 70), (5.1, 1.0, 2.55, 1.05, 70)):
    lanterne(x, y, z, s, E); chaine(x, y, z + .72 * s, arcz(x) - .15)
# ---- le plan secret, au milieu du mur du fond
with G.at(0, 4.42, 0):
    bx(-2.55, 2.55, -.1, 0, 1.28, 4.32, 'woodL', .03); [bx(-2.6 + q * .02, 2.6 - q * .02, -.15, -.02, zz, zz + .11, 'wood', .02) for q, zz in ((0, 1.22), (0, 4.28))]; [bx(xx - .055, xx + .055, -.15, -.02, 1.22, 4.38, 'wood', .02) for xx in (-2.57, 2.57)]
    bx(-2.4, 2.4, -.125, -.1, 1.42, 4.2, 'parch', .004)
    y = -.13
    P = [(-2.38, 2.0), (-1.9, 1.86), (-1.5, 2.1), (-1.25, 2.5), (-.75, 2.78), (-.2, 2.74), (.3, 2.5), (.8, 2.36), (1.35, 2.1), (1.85, 1.72), (2.38, 1.66)]
    PP = np.array(P); tt = np.linspace(0, len(P) - 1, 60); sx = np.interp(tt, range(len(P)), PP[:, 0]); sz = np.interp(tt, range(len(P)), PP[:, 1]); kk = np.ones(7) / 7; sx[3:-3] = np.convolve(sx, kk, 'valid'); sz[3:-3] = np.convolve(sz, kk, 'valid')
    dx_, dz_ = np.gradient(sx), np.gradient(sz); l_ = np.hypot(dx_, dz_); nx_, nz_ = -dz_ / l_, dx_ / l_; V_ = np.concatenate([np.stack([sx + nx_ * .068, np.full(60, y - .006), sz + nz_ * .068], 1), np.stack([sx - nx_ * .068, np.full(60, y - .006), sz - nz_ * .068], 1)])
    G.add(V_, [np.array([[k + 60, k + 61, k + 1, k] for k in range(59)])], 'seineP')
    for s_ in (1, -1): tube([(sx[k] + nx_[k] * .07 * s_, y - .008, sz[k] + nz_[k] * .07 * s_) for k in range(60)], .007, 'encre', 4)
    for (xx, zz, l) in ((-.12, 2.62, .24), (.25, 2.42, .2)): blobs([(xx, y - .008, zz)], [(l, .012, .08)], 'parch')
    # l'enceinte, les avenues, les pâtés de maisons
    E1 = [(2.2 * math.cos(t), y, 2.76 + 1.18 * math.sin(t)) for t in np.linspace(0, 2 * pi, 49)]; tube(E1, .012, 'encre', 4)
    ET = (-1.35, 3.2)
    for q in range(12): a = q * pi / 6; line((ET[0] + .08 * math.cos(a), y, ET[1] + .08 * math.sin(a)), (ET[0] + (.55 if q % 2 else .8) * math.cos(a), y, ET[1] + (.45 if q % 2 else .5) * math.sin(a)), .007, 'encre', 4)
    for (a, b) in (((-1.35, 3.2), (.1, 2.95)), ((.1, 2.95), (1.9, 3.0)), ((.1, 2.95), (.35, 3.85)), ((.1, 2.95), (.0, 2.1)), ((.0, 2.1), (1.5, 1.95)), ((.0, 2.1), (-1.1, 1.75)), ((1.1, 3.0), (1.2, 3.7)), ((1.1, 3.0), (1.0, 2.35)), ((-.6, 3.05), (-.5, 3.85)), ((0, 2.1), (.1, 1.62))): line((a[0], y, a[1]), (b[0], y, b[1]), .008, 'encre', 4)
    # la tour et le moulin, dessinés
    for s in (-1, 1): line((-1.62 + s * .11, y - .01, 2.36), (-1.62, y - .01, 2.74), .011, 'encre', 4)
    line((-1.7, y - .01, 2.48), (-1.54, y - .01, 2.48), .009, 'encre', 4)
    for q in range(4): a = q * pi / 2 + .5; line((.0, y - .01, 3.72), (.13 * math.cos(a), y - .01, 3.72 + .13 * math.sin(a)), .01, 'encre', 4)
    # les fils rouges partent tous de l'usine du Baron et vont à chaque lanterne de Paris ; les épingles s'allument en bleu à la fin
    U = (1.72, 2.28); lathe(U[0], y - .02, U[1] - .09, [(.0, 0)], 'rougeP', 3) if False else None
    bx(U[0] - .15, U[0] + .15, y - .03, y, U[1] - .09, U[1] + .06, 'rougeP', .008); [bx(U[0] + q - .025, U[0] + q + .025, y - .03, y, U[1] + .06, U[1] + .2, 'rougeP', .006) for q in (-.09, .02, .1)]
    for (xx, zz) in ((-1.95, 2.9), (-1.62, 2.82), (-1.35, 3.2), (-1.0, 3.55), (-.5, 3.62), (.0, 3.72), (.35, 3.62), (.1, 2.95), (-.55, 3.0), (.65, 3.25), (1.2, 3.45), (1.75, 3.1), (1.1, 2.95), (-.7, 2.3), (-1.15, 1.85), (.0, 2.05), (.55, 1.8), (-.2, 1.72), (1.2, 1.85), (.62, 2.72)):
        line((U[0], y - .05, U[1]), (xx, y - .05, zz), .0065, 'fil', 4); lathe(0, 0, 0, [(0, 0)], 'iron', 3) if False else None; ball(xx, y - .055, zz, .02, 'iron')
        with G.grp('L1'): ball(xx, y - .075, zz, .034, 'bleuP')
    text('PARIS M’APPARTIENT', 0, y - .015, 4.04, .23, 'encre', ext=.003); text('1 FRANC PAR LANTERNE', 0, y - .015, 1.545, .2, 'rougeP', ext=.003)
    for s in (-1, 1): applique(s * 3.02, 3.0, -.05, 60, 'L0')
# ---- étagères du fond : à droite les lanternes, à gauche registres et bocaux
def rayon(x0, x1, zs, y=4.35, d=.5):
    for x in (x0, (x0 + x1) / 2, x1): bx(x - .04, x + .04, y - d, y, 0, zs[-1] + .75, 'wood', .015)
    for z in zs: bx(x0 - .05, x1 + .05, y - d - .02, y, z - .05, z, 'woodL', .012)
rayon(3.7, 5.95, (.32, 1.06, 1.8)); rayon(-5.95, -3.7, (.32, 1.06, 1.8))
for j, z in enumerate((.32, 1.06, 1.8)):
    for i in range(5):
        x = 3.95 + i * .44; lanterne(x + R.gauss(0, .015), 4.08 + R.gauss(0, .02), z, .92, 26 if (i + j) % 2 == 0 else 0, R.uniform(0, 1), R.choice(['iron', 'ironG', 'iron']), False)
    x = -5.85
    while x < -3.85:
        if j == 1 and x > -4.7 or j == 0 and x > -5.0: x += .1; break
        h = R.uniform(.34, .52); w = R.uniform(.07, .12); bx(x, x + w, 3.98, 4.26, z, z + h, R.choice(['book', 'cuir' if 'cuir' in MATS else 'book', 'woodR', 'woodG']), .012); x += w + .008
    for q in range(4 if j < 2 else 0): xx = -4.55 + q * .22; lathe(xx, 4.05, z, [(.08, 0), (.085, .03), (.085, .2), (.05, .24), (.05, .28)], R.choice(['brass', 'pot', 'copper']), 12)
S['block'] += [(x, 4.1, .55) for x in (-5.8, -5.0, -4.2, -3.7, 3.7, 4.2, 5.0, 5.8)]
# ---- le bureau du Baron : grand livre, piles de pièces, lampe à pétrole, fauteuil
with G.at(-3.3, 1.7, 0, rz=.06):
    bx(-1.15, 1.15, -.5, .5, .84, .92, 'woodR', .02); bx(-1.1, -.5, -.45, .45, 0, .84, 'woodR', .02); bx(.5, 1.1, -.45, .45, 0, .84, 'woodR', .02)
    for s in (-1, 1):
        for z in (.1, .34, .58): bx(s * .8 - .25, s * .8 + .25, -.475, -.45, z, z + .2, 'woodR', .012); ball(s * .8, -.49, z + .1, .02, 'brass')
    with G.at(-.1, -.08, .92, rz=.1):
        for s in (-1, 1): box(s * .19, 0, .025, .37, .5, .045, 'paper', .012, ry=s * .07); [line((s * .19 - .13, -.17 + q * .06, .055 + .0), (s * .19 + .13, -.17 + q * .06, .055), .0035, 'encre', 3) for q in range(6)]
        bx(-.4, .4, -.27, .27, -.005, .006, 'woodG', .004)
    lampe_huile(-.85, .2, .92, 'L0', 210, 1.25)
    for q in range(11): xx, yy = .5 + (q % 4) * .13 + R.gauss(0, .01), -.28 + (q // 4) * .15; lathe(xx, yy, .92, [(.05, 0), (.052, .01), (.05, R.uniform(.05, .22))], 'pieces', 12)
    for q in range(16): lathe(R.uniform(.35, 1.05), R.uniform(-.42, .4), .92, [(.048, 0), (.048, .012)], 'pieces', 10)
    sack(.86, .28, .92, .13, 'cloth')
with G.at(-3.3, 2.75, 0): bx(-.36, .36, -.3, .3, .42, .56, 'velours' if 'velours' in MATS else 'clothR', .05); bx(-.38, .38, .24, .36, .5, 1.42, 'velours' if 'velours' in MATS else 'clothR', .06); [bx(a - .035, a + .035, b - .035, b + .035, 0, .44, 'wood', .01) for a in (-.32, .32) for b in (-.26, .3)]; [bx(s * .42 - .05, s * .42 + .05, -.3, .3, .72, .8, 'wood', .02) for s in (-1, 1)]
S['block'] += [(-4.2, 1.65, .6), (-3.3, 1.7, .62), (-2.4, 1.75, .6), (-3.3, 2.8, .5)]
# ---- la caisse de Tesla, sous sa bâche à demi tirée
with G.at(2.2, .55, 0, rz=-.12):
    bx(-.75, .75, -.5, .5, 0, .12, 'wood', .02); bx(-.7, .7, -.46, .46, .12, .98, 'woodL', .02)
    for z in (.14, .42, .7): bx(-.735, .735, -.5, -.46, z, z + .25, 'woodL', .012)
    for x in (-.68, .68): bx(x - .06, x + .06, -.53, -.46, .1, 1.0, 'wood', .012)
    bx(-.76, .76, -.52, .52, .97, 1.04, 'woodL', .02); text('N. T.', -.33, -.55, .56, .33, 'encre', ext=.004)
    # la bâche : un drap plissé jeté sur l'angle droit
    nx, ny = 26, 22; V = []; F = []
    for j in range(ny):
        for i in range(nx):
            u, v = i / (nx - 1), j / (ny - 1); X = .05 + u * 1.15; Yy = -.95 + v * 1.7; z = 1.07 + .03 * math.sin(u * 9 + v * 5)
            if X > .8: z -= (X - .8) * 2.4; X = .8 + (X - .8) * .28 + .03 * math.sin(v * 16)
            if Yy < -.56: z -= (-.56 - Yy) * 2.0; Yy = -.56 - (-.56 - Yy) * .16 - .035 * math.sin(u * 17)
            V.append((X, Yy, max(.03, z)))
    for j in range(ny - 1):
        for i in range(nx - 1): a = j * nx + i; F.append([a, a + 1, a + nx + 1, a + nx])
    G.add(V, [np.array(F)], 'bache', True)
    # sur la caisse, la bobine de cuivre et son socle, qui attendent la lampe
    lathe(-.36, .05, 1.04, [(.17, 0), (.18, .03), (.13, .06)], 'brass', 18); lathe(-.36, .05, 1.1, [(.085, 0), (.085, .2)], 'copper' if False else 'pieces', 18)
    for q in range(9): lathe(-.36, .05, 1.11 + q * .021, [(.094, 0), (.1, .009), (.094, .018)], 'rouille', 18)
S['block'] += [(1.75, .6, .62), (2.6, .5, .66)]
# ---- bidons et bouteilles de gaz le long du mur de droite, tuyaux, manomètres
for k, (x, y, h) in enumerate(((5.75, -.2, 1.5), (5.3, .25, 1.35), (5.8, .6, 1.45), (5.75, -3.6, 1.5), (5.35, -4.0, 1.3))):
    lathe(x, y, 0, [(.2, 0), (.23, .04), (.23, h - .2), (.17, h - .06), (.06, h), (.06, h + .1), (.09, h + .12), (.04, h + .2)], 'bidon', 18); lathe(x, y, h * .35, [(.236, 0), (.236, .06)], 'brass', 18, cap=False)
S['block'] += [(5.6, .2, .6), (5.6, -3.8, .6)]
with G.at(6.42, -1.6, 0, rz=-pi / 2):
    for z in (1.15, 1.75): line((-4.4, -.22, z), (4.4, -.22, z), .06, 'rouille', 10); [lathe(x, -.22, z - .08, [(.0, 0), (.09, 0), (.09, .16), (0, .16)], 'iron', 10) for x in (-3.4, -1.1, 1.4, 3.6)]
    for x in (-.4, .7):
        line((x, -.22, 1.15), (x, -.22, 1.75), .05, 'rouille', 8); tube([(x + .18 * math.cos(t), -.39, 1.45 + .18 * math.sin(t)) for t in np.linspace(0, 2 * pi, 21)], .022, 'rougeP', 6); line((x - .17, -.39, 1.45), (x + .17, -.39, 1.45), .014, 'rougeP'); line((x, -.39, 1.28), (x, -.39, 1.62), .014, 'rougeP')
    for x in (-1.9, 2.3): line((x, -.22, 1.75), (x, -.22, 1.98), .03, 'brass'); [G.st.append(np.array(Matrix.Translation((x, -.22, 2.1)) @ Matrix.Rotation(pi / 2, 4, 'X'))), lathe(0, 0, 0, [(.13, 0), (.14, .04), (.12, .06)], 'brass', 18), lathe(0, 0, .061, [(.11, 0), (.11, .002)], 'paper', 18), line((0, 0, .07), (.06, .06, .07), .007, 'rougeP', 4), G.st.pop()]
# ---- le mur de gauche : porte de fer, affiche « Cie du Gaz », patères
with G.at(-6.42, -1.3, 0, rz=pi / 2):
    door(.65, 1.12, 2.1, 'ironG', 'pierreC', False); [ball(.65 + a, -.14, z, .03, 'iron') for a in (-.42, .42) for z in np.arange(.3, 2.0, .28)]
    p = G.xf(np.array([[.65, -.75, 0]]))[0]; S['exits']['quais'] = [p[0], p[1], 1.0]
    applique(-.55, 1.75, -.12, 55, 'L0') if False else None
    bx(3.0, 4.6, -.12, -.08, 1.0, 1.95, 'woodG', .02); text('Cie DU GAZ', 3.8, -.14, 1.62, .26, 'dore' if 'dore' in MATS else 'brass'); text('RÉSERVE — DÉFENSE D’ENTRER', 3.8, -.14, 1.24, .1, 'paper')
# ---- caisses de lanternes ouvertes, tonneaux, sacs, échelle
def caisse_l(x, y, s, rz):
    crate(x, y, 0, s, rz, 'cloth' if False else None)
    lanterne(x - .16 * s, y - .05, s * .97, .78 * s / .8, 40, rz); lanterne(x + .2 * s, y + .1, s * .97, .72 * s / .8, 0, rz + .4)
caisse_l(4.5, -4.9, .82, .25); caisse_l(-5.3, -4.9, .84, -.2); caisse_l(3.4, 3.35, .7, .1); crate(-5.6, -3.95, 0, .62, .5); crate(5.35, -5.6, 0, .6, .7); caisse_l(-5.6, 1.95, .7, .12)
barrel(-2.25, 3.75); barrel(3.0, 3.9, 0, .3, .8) if False else None; sack(-4.55, -5.35, 0, .27); sack(-5.0, -5.75, 0, .24); sack(3.75, -5.5, 0, .26)
S['block'] += [(4.5, -4.9, .72), (5.4, -5.5, .55), (3.75, -5.5, .4), (-5.3, -4.9, .72), (-4.7, -5.5, .5), (-5.6, -3.95, .55), (3.4, 3.4, .6), (-5.6, 1.95, .58), (-2.25, 3.75, .5)]
# une bobine de câble de cuivre, des outils
with G.at(4.15, -1.0, 0, rz=.4):
    with G.at(0, 0, .42, rx=pi / 2): lathe(0, 0, -.24, [(.42, 0), (.42, .05), (.2, .05), (.2, .43), (.42, .43), (.42, .48)], 'woodL', 24); [lathe(0, 0, -.18 + q * .05, [(.3, 0), (.32, .02), (.3, .045)], 'pieces' if q % 2 else 'rouille', 22, cap=False) for q in range(8)]
S['block'].append((4.15, -1.0, .6))
# le soupirail : un rai de lune
li = bpy.data.lights.new('s', 'SPOT'); li.energy = 2600; li.color = (.55, .7, 1); li.spot_size = math.radians(17); li.spot_blend = .5; li.shadow_soft_size = .12; o = bpy.data.objects.new('s', li); o.location = (3.6, -7.0, 4.4); o.rotation_euler = (Vector((3.6, -7.0, 4.4)) - Vector((-.6, -1.4, 0))).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o)
suspension(-2.35, -1.6, 3.15, 'L0', 420, arcz(2.35) - .1); suspension(1.75, -1.2, 3.55, 'L0', 300, arcz(1.75) - .1, 1.05)
S['walk'] += [[(-5.9, -6.0, 0), (5.9, -6.0, 0), (5.9, 4.0, 0), (-5.9, 4.0, 0)]]
S['pts'].update(start=[-5.0, -2.9, 0], plan=[0, 3.6, 0], livre=[-3.2, .75, 0], caisse=[2.1, -.45, 0], bobine=[1.84, .65, 1.35])
go('depot', dict(pos=(0, -11.4, 4.05), look=(0, 1.8, 1.95), fov=43), ['L0', 'L1'], fog=('#2a2024', 12, 26, .12))
