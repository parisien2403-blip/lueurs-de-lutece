from riche import *; import deco as D
# l'entrepôt de l'usine à gaz, le repaire du Baron : halle de brique et de fonte, grandes baies vertes, gazomètres rivetés, fours rougeoyants, tuyaux et manomètres,
# le mur des trois vannes, et la chaise où Tesla est attaché — sur son estrade de fer, sangles, câbles et arceaux reliés aux vannes
reset(55); std(); lampmat(); D.mats(); S = G.sem
sky('#04080a', '#081410', '#0e2418', strength=.05, clouds=('#000000', 0))
M('brique', '#94462f', '#64291c', scale=2.4, bump=.7, var=.28, hue=.012, dirt=('#241a16', .9, .48)); M('briqueP', '#6e3626', '#4a2018', scale=2.4, bump=.8, var=.25, hue=.01, dirt=('#1c1614', .9, .5))
pierre('dalleU', '#77706a', '#524c48', '#8a837c', '#a39b92', '#231f1c', var=.2, sc=1.5, humide=.7, mq=.35)
M('fonte', '#34423c', '#1e2a26', scale=3, bump=.3, var=.12, metal=.45, rough=.45, dirt=('#6a3a20', 1.2, .3)); M('fonteV', '#2f5a48', '#1c3a2e', scale=3, bump=.3, var=.1, metal=.35, rough=.42, dirt=('#6a3a20', 1.4, .35))
M('tole', '#8a5434', '#5c321c', scale=1.6, bump=.5, var=.16, metal=.35, rough=.55, dirt=('#33201a', .9, .45)); M('toleV', '#4e7060', '#34503f', scale=1.6, bump=.4, var=.12, metal=.35, rough=.5, dirt=('#7a4022', 1.0, .5))
M('rougeV', '#b02818', '#7a1810', rough=.35, bump=.15, var=.08, scale=3, metal=.2); M('cuir', '#6a3a1e', '#43220f', scale=4, bump=.3, var=.1, rough=.55); M('charbon', '#1c1a1c', '#0e0d0f', scale=5, bump=.8, var=.4, rough=.5); M('caout', '#1c1a20', '#100e14', rough=.35, scale=3, bump=.1, var=.1); M('craie', '#ece8da', rough=.9, bump=0, var=0); M('cuivreV', '#c8683a', '#8a3c1e', metal=.7, rough=.28, var=.12, scale=3, bump=.1)
Glow('gaz', '#4aff7a', 7, .25, '#c0ffb0'); Glow('vitV', '#4fd07c', 1.15, .3, '#a8f0a8'); Glow('vitS', '#2f8a58', .7, .3, '#56b878'); Glow('braise', '#ff6a1c', 7, .4, '#ffc04a'); Glow('lampV', '#6aff9a', 5, .15, '#d0ffd0')
arealight(0, -15.5, 8.2, 7, 2100, (1, .84, .66), (0, 1, 1.4)); arealight(0, -3, 9.2, 9, 380, (.62, .95, .72), (0, 2, 0))
W_, H = 10.4, 8.6
# ---- le sol : dalles, rails de wagonnet, grilles d'égout
paving(-W_ - .4, W_ + .4, -12, 6.2, 0, 1.25, .88, 'dalleU'); bx(-12, 12, -13, 6.4, -.9, -.12, 'joint')
for s in (-.42, .42): bx(-5.0 + s - .035, -5.0 + s + .035, -12, 1.6, 0, .055, 'fonte', .01)
for y in np.arange(-11.6, 1.5, .8): bx(-5.75, -4.25, y - .09, y + .09, -.02, .025, 'wood', .01)
def rivets(x0, x1, y, z, n, m='iron'): [ball(x, y, z, .03, m) for x in np.linspace(x0, x1, n)]
def mano(x, y, z, r=.15):
    with G.at(x, y, z, rx=pi / 2): lathe(0, 0, 0, [(r, 0), (r * 1.08, .04), (r * .92, .06)], 'brass', 24); lathe(0, 0, .05, [(r * .86, 0), (r * .86, .006)], 'paper', 24); [box(.7 * r * math.cos(a), .7 * r * math.sin(a), .062, r * .16, .008, .004, 'black', 0, rz=a) for a in np.linspace(-.6, 3.74, 8)]; line((0, 0, .066), (r * .4, r * .5, .066), .007, 'rougeV', 4)
def volant(x, y, z, r, mat='rougeV'):
    with G.at(x, y, z, rx=pi / 2): tube([(r * math.cos(t), r * math.sin(t), 0) for t in np.linspace(0, 2 * pi, 34)], .045 * r / .4, mat, 9); [line((0, 0, 0), (r * math.cos(a), r * math.sin(a), 0), .03 * r / .4, mat, 6) for a in np.linspace(.3, 2 * pi + .3, 6)[:-1]]; lathe(0, 0, -.05, [(.09 * r / .4, 0), (.1 * r / .4, .08), (0, .12)], 'brass', 16)
def tuyau(P, r, mat='tole', br=True):
    tube(P, r, mat, 14)
    if br:
        for a, b in zip(P[:-1], P[1:]):
            a, b = np.array(a), np.array(b); L = np.linalg.norm(b - a); d = (b - a) / max(L, 1e-6)
            for t in ([.5] if L < 1.4 else np.arange(.4, L - .2, 1.5)): p = a + d * t; tube([tuple(p - d * .06), tuple(p + d * .06)], r * 1.28, 'fonte', 14)
# ---- le mur du fond : trois grandes baies cintrées, pilastres, corniche
with G.at(0, 6, 0):
    def trou(x, z): return any(abs(x - c) < 1.45 and 3.75 < z < 6.2 or (math.hypot(x - c, z - 6.2) < 1.45 and z >= 6.2) for c in (-6, 0, 6))
    masonry(-W_, W_, 0, H + 1.6, 0, 'brique', .5, .22, .14, skip=trou, core=False); masonry(-W_, W_, 0, .7, -.1, 'dalleU', .9, .35, .2)
    for a, b in ((-W_, -7.6), (-4.4, -1.6), (1.6, 4.4), (7.6, W_)): bx(a, b, .1, .3, 0, H + 1.6, 'joint', 0)
    bx(-W_, W_, .1, .3, 0, 3.72, 'joint', 0); bx(-W_, W_, .1, .3, 7.75, H + 1.6, 'joint', 0)
    for c in (-6, 0, 6):
        ring(2.9, 3.9, .3, -.24, .1, 'briqueP', c, 3.75, n=15); bx(c - 1.75, c + 1.75, -.34, .1, 3.55, 3.75, 'dalleU', .04)
        for i in range(6):
            for j in range(8):
                cx, cz = c - 1.45 + .242 + i * .483, 3.95 + j * .48
                if math.hypot(cx - c, max(0, cz - 6.2)) > 1.36: continue
                k = R.random(); (k > .07) and box(cx, .22, cz, .45, .02, .44, 'vitV' if k > .52 else 'vitS', 0)
        for i in range(1, 6): x = c - 1.45 + i * .483; h = math.sqrt(max(0, 1.45 ** 2 - (x - c) ** 2)); line((x, .18, 3.75), (x, .18, 6.2 + h), .024 if i != 3 else .045, 'fonte', 6)
        for z in np.arange(4.2, 7.5, .48):
            h = 1.45 if z < 6.2 else math.sqrt(max(0, 1.45 ** 2 - (z - 6.2) ** 2)); line((c - h, .18, z), (c + h, .18, z), .024 if abs(z - 6.12) > .1 else .045, 'fonte', 6)
    for x in (-9.4, -3, 3, 9.4):
        for q in range(20): bx(x - .42, x + .42, -.32, .05, q * .44 + .006, (q + 1) * .44 - .006, 'briqueP', .025)
        bx(x - .55, x + .55, -.45, .05, 0, .5, 'dalleU', .05); bx(x - .52, x + .52, -.42, .05, H - .5, H - .2, 'dalleU', .05)
    # ---- le mur des vannes : trois conduites, trois volants rouges, manomètres, plaque
    bx(-2.35, 2.35, -.25, 0, .72, 3.1, 'fonteV', .04); [rivets(-2.22, 2.22, -.26, z, 19, 'brass') for z in (.82, 3.0)]; [ball(s * 2.24, -.26, z, .03, 'brass') for s in (-1, 1) for z in np.arange(1.05, 2.9, .24)]
    tuyau([(-3.0, -.5, .5), (3.0, -.5, .5)], .13, 'tole')
    for i, x in enumerate((-1.5, 0, 1.5)):
        tuyau([(x, -.36, .5), (x, -.36, 3.35)], .1, 'cuivreV', False); [lathe(x, -.36, z, [(.15, 0), (.15, .08)], 'brass', 18) for z in (1.15, 2.05, 2.95)]
        blobs([(x, -.4, 1.62)], [(.42, .42, .42)], 'brass'); line((x, -.4, 1.62), (x, -.78, 1.62), .035, 'iron', 8); volant(x, -.78, 1.62, .4); mano(x, -.52, 2.55, .17); text(str(i + 1) if False else ['I', 'II', 'III'][i], x + .42, -.265, 2.62, .24, 'paper', ext=.004)
    # l'énigme à la craie, écrite par Tesla sur la brique
    for x0, sd in ((3.62, 3),):
        r = random.Random(sd); z = 2.75
        for q in range(6):
            x = x0 + r.uniform(0, .08)
            while x < x0 + 1.25 + r.uniform(-.2, .15): w = r.uniform(.12, .3); n = max(4, int(w / .03)); tube([(x + k * w / n, -.21, z + (.036 if k % 2 else -.024) * r.uniform(.4, 1.3)) for k in range(n + 1)], .009, 'craie', 3); x += w + .07
            z -= .2
    tube([(5.3 + .2 * math.cos(t), -.21, 2.45 + .2 * math.sin(t)) for t in np.linspace(0, 2 * pi, 24)], .009, 'craie', 3)
    # les tuyaux qui montent et courent le long du mur
    for x, z in ((-3.75, 3.2), (3.75, 3.35)): tuyau([(x * .8, -.5, .5), (x, -.5, .5), (x, -.5, z), (x, -.5, H)], .13, 'tole')
    tuyau([(-W_, -.75, 3.3), (-3.9, -.75, 3.3), (-3.9, -.75, 2.0)], .17, 'toleV'); tuyau([(W_, -.75, 3.3), (7.2, -.75, 3.3)], .17, 'toleV'); tuyau([(-W_, -.4, 7.9), (W_, -.4, 7.9)], .2, 'toleV')
quad((-16, 9, 2), (16, 9, 2), (16, 9, 12), (-16, 9, 12), 'vitS')
for c in (-6, 0, 6):
    li = bpy.data.lights.new('s', 'SPOT'); li.energy = 5200; li.color = (.36, 1, .55); li.spot_size = math.radians(30); li.spot_blend = .7; li.shadow_soft_size = .5; o = bpy.data.objects.new('s', li); o.location = (c * 1.05, 7.4, 7.6); o.rotation_euler = (Vector((c * 1.05, 7.4, 7.6)) - Vector((c * .7, -1.2, 0))).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o)
# ---- les murs de côté, les colonnes de fonte
for s in (-1, 1):
    with G.at(s * W_, -2.5, 0, rz=-s * pi / 2): masonry(-9.5, 8.5, 0, H, 0, 'brique', .5, .22, .14, core=False); masonry(-9.5, 8.5, 0, .7, -.1, 'dalleU', .9, .35, .2); tuyau([(-9, -.4, 5.6), (8.4, -.4, 5.6)], .2, 'toleV'); tuyau([(-9, -.35, 6.3), (8.4, -.35, 6.3)], .12, 'tole')
for x in (-8.9, 8.9):
    for y in (-6.6, -1.8, 3.0) if x < 0 else (-6.6, 3.4):
        lathe(x, y, 0, [(.42, 0), (.42, .16), (.3, .24), (.24, .5), (.2, .6), (.18, 6.6), (.24, 6.75), (.3, 6.9), (.42, 7.05), (.42, 7.2)], 'fonteV', 20); [lathe(x, y, z, [(.235, 0), (.25, .05), (.235, .1)], 'brass', 20, cap=False) for z in (1.4, 6.3)]
        for d in (-1, 1): tube([(x, y + d * .15, 6.0), (x, y + d * .7, 6.6), (x, y + d * 1.6, 7.15)], .06, 'fonteV', 8)
        S['block'].append((x, y, .5))
# ---- la charpente : fermes de fonte, tôles, chaînes et crochets
for y in (-10.5, -7.0, -3.5, 0, 3.5):
    line((-W_, y, 7.35), (W_, y, 7.35), .11, 'fonteV', 8); [line((s * W_, y, 7.4), (0, y, 10.0), .1, 'fonteV', 8) for s in (-1, 1)]
    for x in np.arange(-8, 8.1, 2): line((x, y, 7.35), (x, y, 7.4 + 2.6 * (1 - abs(x) / W_)), .05, 'fonteV', 6)
    for x in np.arange(-8, 8, 2): a, b = (x, x + 2) if x >= 0 else (x + 2, x); line((a, y, 7.4 + 2.6 * (1 - abs(a) / W_)), (b, y, 7.35), .04, 'fonteV', 6)
for s in (-1, 1):
    for yi in range(12):
        y0 = -13 + yi * 1.65; quad((s * W_, y0, 7.5), (0, y0, 10.1), (0, y0 + 1.62, 10.1), (s * W_, y0 + 1.62, 7.5), 'tole' if (yi + (s > 0)) % 4 else 'vitS')
def chaine(x, y, z0, z1, r=.05):
    for k in range(int((z1 - z0) / (r * 3.1))): ball(x, y, z0 + k * r * 3.1, r, 'iron', (1, .45, 1.7) if k % 2 else (.45, 1, 1.7))
for (x, y, z) in ((-3.0, -2.4, 4.7), (6.2, -.2, 4.2), (-6.9, -3.5, 5.0)): chaine(x, y, z, 7.4); tube([(x, y, z), (x + .02, y, z - .2), (x + .16, y, z - .36), (x + .05, y, z - .52), (x - .12, y, z - .42)], [.05, .06, .06, .045, .02], 'iron', 9)
# ---- les gazomètres rivetés, échelle et passerelle
for (x, y, r, m) in ((-7.0, 3.2, 1.75, 'toleV'), (7.1, 3.2, 1.75, 'tole')):
    lathe(x, y, 0, [(r + .15, 0), (r + .15, .3), (r, .34)], 'fonte', 40)
    for q in range(5): lathe(x, y, .34 + q * .72, [(r, 0), (r, .7)], m, 40, cap=False); lathe(x, y, .34 + q * .72 + .66, [(r + .02, 0), (r + .05, .03), (r + .02, .08)], 'fonte', 40, cap=False); [ball(x + (r + .05) * math.cos(a), y + (r + .05) * math.sin(a), .34 + q * .72 + .58, .028, 'iron') for a in np.linspace(pi, 2 * pi, 22)]
    lathe(x, y, 3.94, [(r, 0), (r * .92, .22), (r * .6, .5), (r * .2, .64), (0, .66)], m, 40); lathe(x, y, 4.56, [(.2, 0), (.2, .3), (.28, .34), (.28, .4), (0, .42)], 'fonte', 18)
    for a in np.linspace(0, 2 * pi, 9)[:-1]: X, Y_ = x + (r + .25) * math.cos(a), y + (r + .25) * math.sin(a); line((X, Y_, 0), (X, Y_, 4.7), .06, 'fonteV', 7); ball(X, Y_, 4.76, .09, 'brass')
    tube([(x + (r + .25) * math.cos(t), y + (r + .25) * math.sin(t), 4.6) for t in np.linspace(0, 2 * pi, 40)], .045, 'fonteV', 6)
    mano(x - .1, y - r - .06, 2.1, .3); text('GAZ', x - .1, y - r - .05, 3.05, .42, 'paper', ext=.004)
    for d in (-.24, .24): line((x + .95 + d, y - r * .86 - .12, 0), (x + .95 + d, y - r * .86 - .12, 4.4), .03, 'iron', 6)
    for z in np.arange(.3, 4.3, .32): line((x + .71, y - r * .86 - .12, z), (x + 1.19, y - r * .86 - .12, z), .022, 'iron', 5)
    S['block'].append((x, y, r + .4))
# ---- les fours : à droite, bouche rougeoyante, tas de charbon, brouette
with G.at(W_ - 1.35, .1, 0, rz=-pi / 2 + .12):
    for q in range(11): bx(-1.5, 1.5, -.1, 1.0, q * .24 + .005, (q + 1) * .24 - .005, 'briqueP', .02)
    bx(-1.65, 1.65, -.22, 1.0, 2.64, 2.86, 'dalleU', .04); bx(-1.6, 1.6, -.2, 1.0, 0, .2, 'dalleU', .04); masonry(-1.5, 1.5, .2, 2.64, -.1, 'briqueP', .42, .2, .1, core=False)
    ring(1.15, 1.25, .22, -.34, 0, 'dalleU', 0, .55, n=11); plate(arch(1.1, 1.2, x=0, z=.55), -.24, -.2, 'charbon')
    with G.grp('L0'): blobs([(R.uniform(-.42, .42), -.3 + R.uniform(-.03, .05), .68 + R.uniform(0, .16)) for _ in range(26)], .2, 'braise'); [lathe(x, -.27, .8, [(.09 * h, 0), (.13 * h, .16 * h), (.08 * h, .45 * h), (0, .8 * h)], 'braise', 8) for x, h in ((-.3, .8), (-.08, 1.1), (.16, .95), (.36, .7))]
    lamp_light(0, -.95, 1.1, 'L0', 900, (1, .42, .13), .35); [line((-.5 + q * .2, -.36, .58), (-.5 + q * .2, -.36, .82), .022, 'iron', 6) for q in range(6)]; line((-.58, -.36, .82), (.58, -.36, .82), .026, 'iron', 6)
    with G.at(.64, -.3, .6, rz=-1.9): plate(arch(1.1, 1.15, x=.55, z=0), -.05, .0, 'fonte'); ball(1.0, -.08, .55, .05, 'brass')
    tuyau([(0, .5, 2.8), (0, .5, 7.8)], .32, 'tole'); mano(-1.05, -.22, 2.1, .16); mano(1.05, -.22, 2.1, .16)
S['block'] += [(8.9, y, .95) for y in (-1.3, -.4, .5, 1.4)]
def tas(x, y, r, h, n, mat): C = [(x + R.gauss(0, r * .42), y + R.gauss(0, r * .36)) for _ in range(n)]; blobs([(a, b, max(0, h * (1 - math.hypot(a - x, b - y) / r)) * R.uniform(.3, 1)) for a, b in C], [(q, q * .9, q * .8) for q in NR.uniform(.14, .32, n)], mat)
tas(8.7, -2.9, 1.1, .8, 130, 'charbon'); S['block'].append((8.7, -2.9, 1.0)); line((7.75, -2.55, .1), (7.45, -2.2, 1.35), .025, 'woodL', 6); box(7.83, -2.67, .14, .3, .36, .03, 'iron', .01, rx=.5)
# ---- le wagonnet sur ses rails
with G.at(-5.0, -5.4, 0):
    for sx in (-.42, .42):
        for sy in (-.45, .45):
            with G.at(sx, sy, .2, ry=pi / 2): lathe(0, 0, -.05, [(.2, 0), (.2, .05), (.16, .06), (.16, .1)], 'iron', 20)
    bx(-.55, .55, -.75, .75, .24, .34, 'fonte', .02); V = [(-.45, -.6, .36), (.45, -.6, .36), (.45, .6, .36), (-.45, .6, .36), (-.72, -.9, 1.1), (.72, -.9, 1.1), (.72, .9, 1.1), (-.72, .9, 1.1)]; G.add(V, [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [0, 3, 2, 1]])], 'tole'); tube([V[4], V[5], V[6], V[7], V[4]], .04, 'iron', 6); tas(0, 0, .85, .3, 0, 'charbon') if False else blobs([(R.uniform(-.55, .55), R.uniform(-.7, .7), 1.05 + R.uniform(-.03, .14)) for _ in range(70)], .24, 'charbon')
S['block'] += [(-5.0, -5.8, .8), (-5.0, -5.0, .8)]
# ---- l'estrade et la chaise de Tesla : fer, sangles, arceaux, câbles reliés aux vannes
TX, TY = 1.6, 2.4
with G.at(TX, TY, 0):
    lathe(0, 0, 0, [(1.25, 0), (1.25, .06), (1.2, .08), (0, .08)], 'fonte', 48); lathe(0, 0, .02, [(1.255, 0), (1.255, .035)], 'brass', 48, cap=False); [ball(1.1 * math.cos(a), 1.1 * math.sin(a), .085, .035, 'brass') for a in np.linspace(0, 2 * pi, 19)[:-1]]
    for r_ in (.5, .85): lathe(0, 0, .08, [(r_, 0), (r_, .008), (r_ + .025, .008), (r_ + .025, 0)], 'brass', 40, cap=False)
    # la chaise de bois massif, dossier haut, accoudoirs
    for sx in (-1, 1):
        for sy, h in ((-1, .74), (1, 1.62)): bx(sx * .31 - .04, sx * .31 + .04, sy * .27 - .04, sy * .27 + .04, .08, h, 'wood', .012)
        bx(sx * .33 - .05, sx * .33 + .05, -.36, .3, .72, .78, 'wood', .015); bx(sx * .33 - .065, sx * .33 + .065, -.25, -.14, .705, .8, 'cuir', .012); bx(sx * .33 - .03, sx * .33 + .03, -.262, -.13, .745, .775, 'brass', .005)
    bx(-.36, .36, -.33, .3, .47, .54, 'wood', .015); bx(-.33, .33, -.3, .27, .54, .58, 'cuir', .02); [bx(-.29, .29, .24, .3, z, z + .16, 'wood', .012) for z in (.78, 1.08, 1.38)]; bx(-.37, .37, .22, .32, 1.58, 1.7, 'wood', .025)
    for sx in (-1, 1): line((sx * .31, -.27, .3), (sx * .31, .27, .3), .022, 'iron', 6)
    # derrière : un poteau de fer, un grand anneau de cuivre au-dessus de la tête, des câbles
    line((0, .62, .08), (0, .62, 2.75), .06, 'fonteV', 12); lathe(0, .62, 2.72, [(.09, 0), (.12, .05), (0, .16)], 'brass', 16); line((0, .62, 2.5), (0, .1, 2.5), .035, 'iron', 8); [tube([(.44 * math.cos(t), .05 + .44 * math.sin(t), 2.42 + q * .09) for t in np.linspace(0, 2 * pi, 40)], .032, 'cuivreV', 8) for q in range(3)]; [line((.44 * math.cos(a), .05 + .44 * math.sin(a), 2.4), (.44 * math.cos(a), .05 + .44 * math.sin(a), 2.64), .02, 'brass', 6) for a in np.linspace(0, 2 * pi, 7)[:-1]]
    for q in range(3): tube([(0, .62, 2.3 - q * .3), (.25 + q * .1, .75, 1.9 - q * .3), (.3 + q * .12, .9, .6), (.35 + q * .15, 1.15, .1)], .025, 'caout', 7)
S['block'].append((TX, TY + .15, .95))
for i, x in enumerate((-1.5, 0, 1.5)):
    PA = np.array([(TX - .5 + i * .4, TY + 1.1, .05), (TX - .8 + i * .3, TY + 1.9, .05), (x + .4, 4.4, .05), (x, 5.2, .05), (x, 5.5, .5)]); T = np.linspace(0, 1, 30)[:, None]; n = 4; C = sum(math.comb(n, k) * T ** k * (1 - T) ** (n - k) * PA[k] for k in range(n + 1)); tube([tuple(p) for p in C], .045, 'cuivreV' if i == 1 else 'caout', 8)
# ---- les lanternes volées, à gaz vert (groupe L0), aux mêmes places
for (x, y) in ((-3.6, -.8), (4.6, -.6), (-7.2, -7.0)):
    lathe(x, y, 0, [(.24, 0), (.25, .06), (.16, .12), (.1, .3), (.07, .4), (.055, 2.4), (.09, 2.46), (.05, 2.52), (.05, 2.62)], 'fonteV', 18); [lathe(x, y, z, [(.075, 0), (.085, .03), (.075, .06)], 'brass', 16, cap=False) for z in (.9, 2.3)]; Z = 2.62
    lathe(x, y, Z, [(.13, 0), (.15, .03), (.12, .06)], 'fonteV', 6); lathe(x, y, Z + .52, [(.27, 0), (.25, .04), (.1, .2), (.04, .26), (.05, .32), (0, .38)], 'fonteV', 6); [line((x + .13 * math.cos(a), y + .13 * math.sin(a), Z + .05), (x + .23 * math.cos(a), y + .23 * math.sin(a), Z + .54), .012, 'fonteV', 5) for a in np.linspace(0, 2 * pi, 7)[:-1]]
    with G.grp('L0'): lathe(x, y, Z + .08, [(0, 0), (.05, .03), (.085, .12), (.06, .24), (.02, .36), (0, .42)], 'gaz', 14)
    lamp_light(x, y, Z + .3, 'L0', 620, (.45, 1, .55), .15); S['block'].append((x, y, .3))
# ---- caisses estampillées, lanternes empilées, tonneaux, outils
def caisse(x, y, s, rz, z=0, t=None):
    crate(x, y, z, s, rz)
    if t:
        with G.at(x, y, z, rz): text(t, 0, -s / 2 - .035, s * .42, s * .24, 'charbon', ext=.003)
for a in ((-8.0, -4.2, 1.0, .1, 0, 'CIE DU GAZ'), (-8.1, -3.0, .85, -.2, 0, None), (-8.0, -3.8, .75, .3, 1.0, 'BARON'), (-7.2, -3.4, .6, .5, 0, None), (4.9, -7.2, .8, -.2, 0, 'LANTERNES'), (4.0, -7.5, .6, .4, 0, None)): caisse(*a); (a[4] == 0) and S['block'].append((a[0], a[1], a[2] * .74))
for (x, y) in ((4.75, -7.2), (4.05, -7.5)): pass
barrel(-3.7, 4.7); barrel(-4.35, 4.9); barrel(4.9, 4.9); S['block'] += [(-3.7, 4.7, .45), (-4.35, 4.9, .45), (4.9, 4.9, .45)]; sack(-7.0, -2.5, 0, .3); sack(-7.5, -2.1, 0, .27); S['block'].append((-7.2, -2.3, .55))
with G.at(6.6, -5.2, 0, rz=.5): tuyau([(-1.0, 0, .16), (1.0, 0, .16)], .15, 'tole'); tuyau([(-.9, .34, .16), (1.1, .34, .16)], .15, 'toleV'); tuyau([(-.95, .17, .42), (1.0, .17, .42)], .15, 'tole')
S['block'] += [(6.0, -5.5, .55), (7.1, -4.9, .55)]
def flaque(x, y, a, b): slab([(x + a * math.cos(t) * (1 + .16 * math.sin(3 * t + x)), y + b * math.sin(t) * (1 + .14 * math.cos(2 * t + y))) for t in np.linspace(0, 2 * pi, 40)[:-1]], .004, .008, 'eauU')
S['walk'] += [[(-7.6, -8.4, 0), (7.4, -8.4, 0), (7.4, -1, 0), (-7.6, -1, 0)], [(-7.4, -1, 0), (7.4, -1, 0), (4.6, 5.0, 0), (-4.6, 5.0, 0)]]
S['pts'].update(start=[0, -7.0, 0], vannes=[0, 5.0, 0], tesla=[TX, TY - .27, .08])
go('repaire', dict(pos=(0, -16.4, 6.3), look=(0, 2.2, 2.55), fov=41), ['L0'], fog=('#1a3a2a', 18, 40, .22))
