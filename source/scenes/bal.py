from inter import *; from mon import *
# la salle de bal de l'Opéra, d'après la cinématique du bal : damier rose et blanc, colonnes vertes et rondes, alcôves de velours rouge cerclées d'or, tentures vertes, lustres à bougies, orchestre, buffet au champagne
reset(191); std(); lampmat(); D.mats(); matieres_h(); S = G.sem
sky('#1a1016', '#22161a', '#2a1a18', strength=.04, clouds=('#000000', 0))
def marbre(n_, a, b, v, rough=.18):
    m, N, L, P = __import__('riche')._mk(n_); r_ = __import__('riche'); geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; n1 = r_._noise(N, L, pos, .9, 8, .6, 1.4); n2 = r_._noise(N, L, pos, 2.6, 9, .7, 2.2)
    col = r_._mix(N, L, r_._rg(N, L, n1, .36, .66), a, b); col = r_._mix(N, L, r_._op(N, L, 'MULTIPLY', r_._rg(N, L, n2, .47, .5), r_._rg(N, L, n2, .53, .5)), col, v); col = r_._iles(N, L, geo, col, .1, .01); L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = rough; P.inputs['Specular IOR Level'].default_value = .55; P.inputs['Coat Weight'].default_value = .5; P.inputs['Coat Roughness'].default_value = .12
marbre('mb', '#f2e8d6', '#d8c6ac', '#b8a084'); marbre('mbR', '#c8564e', '#9a3434', '#e8b0a0'); marbre('mbV', '#2f9a5c', '#14603a', '#7ad0a0', .14); marbre('mbC', '#ecdcc0', '#cdb894', '#b39a74', .3)
M('ivoire', '#f4ead2', '#dccaa4', rough=.3, bump=.02, var=.05); M('caout', '#1c1618', '#0c0a0c', rough=.18, bump=.03, var=.08, scale=2)
enduit('platre', '#ecd9b4', '#d2b884', '#a08050'); Glow('cristal', '#ffe2a8', 7, .3, '#fff4d0'); Glow('flamB', '#ffc860', 16, .2, '#fff0c0'); M('verreCh', '#f6e29a', '#e0c060', rough=.06, bump=0, var=.1)
arealight(0, -15, 10, 9, 230, (1, .84, .64), (0, 1, 1)); arealight(0, 2, 11, 9, 170, (1, .78, .52), (0, 3, 1))
# ---- le damier de marbre poli
C_, D_ = [], []
for i in range(-13, 13):
    for j in range(-15, 11): (C_ if (i + j) % 2 else D_).append((i + .5, j + .5, -.05))
boxes(C_, (.988, .988, .1), 'mb', .008); boxes(D_, (.988, .988, .1), 'mbR', .008); bx(-14, 14, -16, 11, -.4, -.1, 'joint')
def drape(x, z0, z1, w, m, plis=5, y=-.1):
    U = np.linspace(-w / 2, w / 2, plis * 8 + 1); T = np.linspace(0, 1, 9); V = []
    for t in T: s = 1 - .42 * math.exp(-((t - .62) / .16) ** 2); V += [(x + u * s, y - .07 * math.sin((u / w + .5) * plis * 2 * pi) * (.6 + .5 * (1 - t)) - .05, z0 + (z1 - z0) * (1 - t) * 1.0) for u in U]
    n = len(U); G.add(V, [np.array([[a * n + b, a * n + b + 1, (a + 1) * n + b + 1, (a + 1) * n + b] for a in range(8) for b in range(n - 1)])], m, True); lathe(x, y - .1, z0 + (z1 - z0) * .36, [(w * .3, 0), (w * .32, .05), (w * .3, .1)], 'dore', 14, cap=False); lathe(x + w * .3, y - .16, z0 + (z1 - z0) * .36 - .35, [(.05, 0), (.06, .2), (.02, .35)], 'dore', 10)
def bras(x, z, y=-.42, E=90):
    """applique dorée à trois bougies"""
    lathe(x, y + .1, z - .16, [(0, 0), (.09, .06), (.11, .2), (.05, .34), (0, .42)], 'dore', 14)
    for q in (-1, 0, 1): tube([(x, y + .06, z), (x + q * .14, y - .12, z - .1), (x + q * .24, y - .2 + abs(q) * .05, z + .04)], .018, 'dore', 7); X, Y = x + q * .24, y - .2 + abs(q) * .05; lathe(X, Y, z + .04, [(.03, 0), (.06, .03), (.05, .05)], 'dore', 10); cyl(X, Y, z + .08, .022, .2, 'cire', 8); lathe(X, Y, z + .28, [(0, 0), (.022, .03), (.016, .07), (0, .12)], 'flamB', 8)
    lamp_light(x, y - .4, z + .4, None, E, (1, .7, .36), .14)
def mur(w, H=9.6, ouvert=()):
    n = int(w / 3.2); bw = w / n; bx(-w / 2, w / 2, 0, .5, 0, H, 'platre', .03); bx(-w / 2, w / 2, -.08, .02, 0, .55, 'mbC', .02); bx(-w / 2, w / 2, -.14, .02, .5, .62, 'dore', .02)
    for i in range(n):
        c = -w / 2 + bw * (i + .5)
        # l'alcôve de velours capitonné, son arc doré à perles, la banquette
        plate(arch(1.95, 4.5, n=14, x=c, z=.62), -.02, .0, 'velours'); [ball(c - .75 + a * .3 + (b % 2) * .15, -.03, .95 + b * .36, .022, 'dore') for a in range(6) for b in range(9) if abs(c - (c - .75 + a * .3 + (b % 2) * .15)) < .85]; ring(1.95, 4.5, .2, -.2, .03, 'dore', c, .62, n=16); ring(2.35, 4.7, .07, -.12, .03, 'dore', c, .62, n=16)
        for t in np.linspace(.1, pi - .1, 13): ball(c + 1.075 * math.cos(t), -.22, 4.145 + 1.075 * math.sin(t), .05, 'dore')
        lathe(c, -.16, 5.12, [(0, -.2), (.2, -.05), (.26, .1), (.12, .22), (.16, .36), (0, .48)], 'dore', 14); bx(c - .8, c + .8, -.5, -.02, .3, .66, 'velours', .08); bx(c - .84, c + .84, -.52, -.02, .18, .32, 'dore', .02)
        # au-dessus : loge à balustrade, tenture verte, fenêtre lumineuse
        bx(c - 1.0, c + 1.0, -.03, .0, 6.35, 8.5, 'velours', .01); ring(1.5, 2.1, .12, -.1, .03, 'dore', c, 6.4, n=10); plate(arch(1.5, 2.1, n=10, x=c, z=6.4), -.05, -.03, 'win'); [line((c + q * .37, -.08, 6.4), (c + q * .37, -.08, 8.3 - abs(q) * .16), .02, 'dore', 5) for q in (-1, 0, 1)]
        balustre([(c - bw / 2 + .5, -.62, 6.02), (c + bw / 2 - .5, -.62, 6.02)], .62, 'mbC', .22)
    for i in range(n + 1):
        x = -w / 2 + bw * i; x = min(max(x, -w / 2 + .5), w / 2 - .5); bx(x - .5, x + .5, -.62, .02, 0, .5, 'mbC', .04)
        for q in (-.24, .24): lathe(x + q, -.36, .5, [(.24, 0), (.24, .08), (.18, .16), (.165, 1.6), (.15, 4.4)], 'mbV', 20, False); lathe(x + q, -.36, 4.88, [(.15, 0), (.2, .05), (.17, .1), (.27, .4), (.28, .46)], 'dore', 18)
        bras(x, 3.0, -.52); drape(x, 6.1, 9.0, .7, 'veloursV', 4, -.12)
    bx(-w / 2, w / 2, -.7, .05, 5.34, 5.6, 'mbC', .05); bx(-w / 2, w / 2, -.82, .05, 5.6, 5.74, 'dore', .03); bx(-w / 2, w / 2, -.92, .05, 5.74, 6.02, 'mbC', .05); [bx(x - .08, x + .08, -.86, -.7, 5.36, 5.58, 'dore', .03) for x in np.arange(-w / 2 + .2, w / 2, .4)]; bx(-w / 2, w / 2, -.35, .05, H - .5, H - .25, 'dore', .04); bx(-w / 2, w / 2, -.55, .05, H - .25, H + .1, 'mbC', .05)
with G.at(0, 8.8, 0):
    mur(19.2)
    # l'estrade de l'orchestre : marche, lambris, pupitres, contrebasse, piano à queue, rideau de scène
    bx(-5, 5, -3.4, 0, 0, .56, 'acajou_' if 'acajou_' in MATS else 'woodR', .04); bx(-5.1, 5.1, -3.5, 0, .54, .62, 'woodL', .02); [bx(x - .38, x + .38, -3.46, -3.4, .1, .46, 'dore', .02) for x in np.arange(-4.5, 4.6, 1.0)]; bx(-5.1, 5.1, -3.54, -3.48, .5, .56, 'dore', .01)
    for x in (-3.6, -1.8, 0, 1.8, 3.6): chair(x, -1.6, .62, rz=pi); line((x + .3, -2.2, .62), (x + .3, -2.2, 1.6), .018, 'dore', 6); [line((x + .3, -2.2, .66), (x + .3 + .22 * math.cos(a), -2.2 + .22 * math.sin(a), .62), .014, 'dore', 5) for a in (0, 2.1, 4.2)]; box(x + .3, -2.24, 1.72, .5, .03, .36, 'dore', .01, rx=-.35); box(x + .3, -2.27, 1.72, .4, .012, .28, 'paper', .004, rx=-.35)
    with G.at(4.3, -1.3, .62, rz=.2): lathe(0, 0, .12, [(0, 0), (.3, .04), (.4, .25), (.3, .5), (.24, .62), (.32, .85), (.26, 1.1), (.08, 1.22)], 'woodR', 26); line((0, 0, 1.3), (0, 0, 2.2), .035, 'woodB', 8); lathe(0, 0, 2.15, [(.05, 0), (.06, .06), (0, .14)], 'woodB', 10); [line((q * .03, -.3, .7), (q * .02, -.05, 2.1), .006, 'brass', 4) for q in (-1, 0, 1)]
    with G.at(-4.1, -1.35, .62, rz=.15): slab([(-.7, -.6), (.7, -.6), (.72, .1), (.5, .55), (.1, .75), (-.35, 1.0), (-.68, .8)], .75, 1.02, 'caout'); [cyl(a, b, 0, .05, .75, 'caout', 10) for a, b in ((-.55, -.4), (.55, -.4), (-.2, .7))]; bx(-.62, .62, -.72, -.58, .82, .86, 'ivoire', .01); [bx(-.6 + k * .075, -.57 + k * .075, -.68, -.6, .86, .89, 'caout', .004) for k in range(17) if k % 7 not in (2, 6)]; plate([(-.68, 1.02), (.7, 1.3), (.62, 2.0), (-.5, 2.1)], .5, .54, 'caout')
    S['block'] += [(x, 7.0 - .0, 1.0) for x in (-4.5, -3, -1.5, 0, 1.5, 3, 4.5)]
for s in (-1, 1):
    with G.at(s * 10.6, 0, 0, rz=-s * 1.3): mur(22.4)
# ---- les lustres : couronne dorée, pampilles de cristal, bougies
def lustre(x, y, z, r=1.25, E=1000):
    line((x, y, 9.6), (x, y, z + 1.3), .03, 'dore', 8); lathe(x, y, z + .1, [(0, 0), (.1, .08), (.06, .2), (.2, .45), (.12, .7), (.05, .9), (.12, 1.05), (.04, 1.25)], 'dore', 20)
    for R0, n, dz in ((r, 14, 0), (r * .58, 8, .55)):
        lathe(x, y, z + .12 + dz, [(R0 - .05, 0), (R0 + .04, .02), (R0 + .05, .1), (R0 - .04, .12)], 'dore', 48, cap=False)
        for k in range(n):
            a = k * 2 * pi / n; c_, s_ = math.cos(a), math.sin(a); tube([(x + .1 * c_, y + .1 * s_, z + .5 + dz), (x + R0 * .5 * c_, y + R0 * .5 * s_, z + .02 + dz), (x + R0 * c_, y + R0 * s_, z + .16 + dz)], .02, 'dore', 6); lathe(x + R0 * c_, y + R0 * s_, z + .2 + dz, [(.03, 0), (.075, .04), (.06, .07)], 'dore', 10); cyl(x + R0 * c_, y + R0 * s_, z + .26 + dz, .024, .22, 'cire', 8)
            with G.grp('L1'): lathe(x + R0 * c_, y + R0 * s_, z + .48 + dz, [(0, 0), (.026, .035), (.018, .08), (0, .14)], 'flamB', 8)
            for q in range(3): ball(x + R0 * c_, y + R0 * s_, z + .06 + dz - q * .1, .032 - q * .004, 'cristal', (1, 1, 1.5))
            P = [(x + R0 * math.cos(a + t * 2 * pi / n), y + R0 * math.sin(a + t * 2 * pi / n), z + .1 + dz - .16 * math.sin(pi * t)) for t in np.linspace(0, 1, 7)]; [ball(*p, .02, 'cristal') for p in P]
    ball(x, y, z - .02, .12, 'cristal', (1, 1, 1.3)); lamp_light(x, y, z - .3, 'L1', E, (1, .76, .44), .6)
for x, y in ((-4.5, 1.5), (4.5, 1.5), (0, -2.5)): lustre(x, y, 5.9)
# ---- les grandes colonnes vertes, cachettes du bal
for x, y in ((-5.2, -3.6), (-1.8, -1.0), (1.8, -4.6), (5.2, -1.6)):
    cyl(x, y, 0, .82, .22, 'mbC', 40); lathe(x, y, .2, [(.76, 0), (.8, .06), (.74, .16), (.62, .2), (.66, .3), (.56, .4)], 'dore', 40); lathe(x, y, .55, [(.55, 0), (.565, 1.4), (.55, 2.8), (.49, 4.1)], 'mbV', 44, False); lathe(x, y, 4.6, [(.49, 0), (.56, .06), (.5, .12)], 'dore', 36, False)
    for ky, rr, hh in ((0, .5, .42), (.26, .6, .38)):
        for q in range(12): a = q * pi / 6 + (ky > 0) * pi / 12; tube([(x + rr * math.cos(a), y + rr * math.sin(a), 4.72 + ky), (x + (rr + .1) * math.cos(a), y + (rr + .1) * math.sin(a), 4.72 + ky + hh * .7), (x + (rr + .2) * math.cos(a), y + (rr + .2) * math.sin(a), 4.68 + ky + hh)], [.09, .1, .04], 'dore', 8)
    lathe(x, y, 4.72, [(.48, 0), (.5, .3), (.66, .62)], 'dore', 30, False); box(x, y, 5.42, 1.6, 1.6, .16, 'mbC', .04); S['block'].append((x, y, .72))
    lathe(x, y, 2.0, [(.565, 0), (.58, .03), (.565, .06)], 'dore', 36, cap=False)
# ---- le buffet au champagne
with G.at(-6.9, 4.6, 0, rz=.12):
    U = np.linspace(-1.9, 1.9, 77); V = [(u, -.66 - .04 * math.sin(i * pi / 2), z) for z in (.03, .92) for i, u in enumerate(U)]; G.add(V, [np.array([[q, q + 1, q + 78, q + 77] for q in range(76)])], 'nappe' if 'nappe' in MATS else 'clothW', True); bx(-1.92, 1.92, -.66, .62, .9, .95, 'clothW', .02); bx(-.5, .5, -.72, .64, .945, .955, 'velours', .003)
    for lev, n in enumerate((4, 3, 2, 1)):  # pyramide de coupes
        for a in range(n):
            for b in range(n): X, Y, Z = -1.15 + (a - (n - 1) / 2) * .2, (b - (n - 1) / 2) * .2, .95 + lev * .2; lathe(X, Y, Z, [(.05, 0), (.012, .015), (.012, .1), (.085, .15), (.09, .19)], 'glass', 12, cap=False); lathe(X, Y, Z + .14, [(.055, 0), (.082, .035), (0, .036)], 'verreCh', 12)
    for q in range(4): lathe(.35 + q * .24, .25, .95, [(.06, 0), (.062, .22), (.028, .32), (.026, .42), (.034, .44)], 'verreV', 14); lathe(.35 + q * .24, .25, 1.3, [(.028, 0), (.03, .1), (0, .12)], 'dore', 10)
    lathe(1.5, -.1, .95, [(.16, 0), (.05, .05), (.05, .16), (.3, .22), (.32, .25)], 'dore', 24); blobs([(1.5 + .17 * math.cos(a), -.1 + .17 * math.sin(a), 1.27 + (k % 2) * .06) for k, a in enumerate(np.arange(9) * .7)], .13, 'flower'); D.bougie(.0, .1, .95, .2, 40) if hasattr(D, 'bougie') else None
S['block'] += [(-8.3, 4.5, .7), (-6.9, 4.6, .7), (-5.5, 4.75, .7)]
for s in (-1, 1): potplant(s * 7.9, -7.2, 0, .38, 'leaf', None, 1.3); S['block'].append((s * 7.9, -7.2, .55))
S['walk'] += [[(-7, -8.2, 0), (7, -8.2, 0), (8.0, -2, 0), (-8.0, -2, 0)], [(-8.0, -2, 0), (8.0, -2, 0), (8.6, 5.2, 0), (-8.6, 5.2, 0)]]
S['pts'].update(start=[0, -7.0, 0], baron=[2.6, 4.0, 0], truffe=[3.8, 4.4, 0], cache0=[-5.2, -3.6, 0], cache1=[-1.8, -1.0, 0], cache2=[1.8, -4.6, 0], cache3=[5.2, -1.6, 0]); S['exits'].update(sortie=[0, -8, 1])
go('bal', dict(pos=(0, -20, 10.4), look=(0, 1.8, 2.9), fov=39), ['L0', 'L1'], fog=('#6a3a24', 22, 60, .12, 0))
