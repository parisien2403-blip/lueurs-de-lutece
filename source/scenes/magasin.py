from hopital import *; from deco import *; from hopital import vitrine
# les trois boutiques du Marais, rue des Francs-Bourgeois : le tailleur Fil-d'Or, la Maison des Aventuriers, les Cirés du Port
V = [a for a in sys.argv if a in ('tailleur', 'aventure', 'cire')][0]; K = ('tailleur', 'aventure', 'cire').index(V); reset(141 + K); std(); lampmat(); mats_h(); matieres_h(); S = G.sem
sky('#070a18', '#0a0e20', '#0c1024', strength=.05, clouds=('#000000', 0))
TON = (('#7c2636', '#5a1826', '#d8b06a'), ('#4c6a44', '#344c30', '#d8b878'), ('#2f5876', '#1e3e58', '#d8c08a'))[K]
M('toile_', TON[0], TON[1], scale=1.6, bump=.12, var=.05, rough=.85); M('acajou', '#7a3a20', '#4a1e10'); M('noyer', '#5a3420', '#361c10'); M('marbreB', '#ece4d4', '#cfc4b0'); M('plafP', '#efe2c4', '#dccaa4', scale=1.2, bump=.1, var=.04, rough=.85); M('miroir', '#c8d0d4', '#aab4ba', metal=1, rough=.05, bump=0, var=.04)
for n, a, b in (('dN', '#23222c', '#14131a'), ('dB', '#2c4270', '#1c2c50'), ('dG', '#6e6a70', '#4c484e'), ('dV', '#2f5a3e', '#1d3c28'), ('dR', '#8e2a30', '#621a20'), ('dM', '#7a4e2e', '#54341c'), ('dJ', '#e8b02c', '#c08a18'), ('dC', '#ece0c4', '#d0c09c'), ('dK', '#b08a58', '#8a683c')): M(n, a, b, scale=6, bump=.25, var=.08, rough=.55 if n == 'dJ' else .88)
Glow('ens_or', '#ffc860', 1.4, .1, '#ffe0a0'); M('globeT', '#4a7aa0', '#b09a5a', scale=1.6, bump=.05, var=.8, rough=.3); M('cuirB', '#8a5228', '#5e3416', scale=4, bump=.2, var=.12, rough=.45); M('corde', '#c8a868', '#9a7c40', scale=9, bump=.5, var=.15); M('bouee', '#f2ece0', '#d8cebc', rough=.5, var=.05)
CL = (('dN', 'dB', 'dG', 'dR', 'dM', 'dV'), ('dK', 'dV', 'dM', 'dC', 'dK', 'dG'), ('dJ', 'dB', 'dJ', 'dC', 'dJ', 'dN'))[K]
arealight(-1, -12, 5, 6, 230, (1, .82, .6), (0, 1, 0)); arealight(3, -3, 5, 5, 90, (1, .82, .6), (1, 1, 0))
hongrie(-8.3, 8.3, -9, 5.2, .95, .17)
# ---- le tapis : fond de laine, bordure à losanges d'or
bx(-3.7, 3.7, -3.9, .9, 0, .02, 'dN' if K == 2 else 'dR' if K == 0 else 'dV', .008); bx(-3.5, 3.5, -3.7, .7, .018, .026, 'dC', .004); bx(-3.38, 3.38, -3.58, .58, .024, .032, 'dB' if K else 'dR', .004)
for x in np.arange(-3.0, 3.1, .5): [plate_h for plate_h in (0,)]; [slab([(x - .13, y), (x, y - .09), (x + .13, y), (x, y + .09)], .03, .036, 'dJ' if K != 2 else 'dC') for y in (-3.4, .4)]
for r, m in ((1.05, 'dC'), (.92, 'dN'), (.6, 'dK'), (.45, 'dR')): slab([(r * 1.5 * math.cos(t), -1.5 + r * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)[:-1]], .03 + (1.05 - r) * .01, .036 + (1.05 - r) * .01, m)
H = 5.4
def mur(w):
    bx(-w / 2, w / 2, 0, .2, 0, H, 'toile_', .02); bx(-w / 2, w / 2, -.08, .02, 0, 1.05, 'acajou', .02); bx(-w / 2, w / 2, -.14, .02, 1.05, 1.16, 'noyer', .03); bx(-w / 2, w / 2, -.13, .02, 0, .2, 'noyer', .02); bx(-w / 2, w / 2, -.15, .02, 1.14, 1.18, 'or_', .01)
    n = round(w / .85)
    for i in range(n): x = -w / 2 + (i + .5) * w / n; bx(x - w / n * .4, x + w / n * .4, -.1, -.06, .28, .98, 'or_', .01); bx(x - w / n * .4 + .03, x + w / n * .4 - .03, -.125, -.06, .31, .95, 'noyer', .02)
    for x in np.arange(-w / 2 + .3, w / 2, .62):
        for k, z in enumerate(np.arange(1.6, 4.6, .62)): X = x + (k % 2) * .31; X < w / 2 - .1 and (ball(X, -.004, z, .035, 'or_', (1, .3, 1)), [ball(X + .07 * math.cos(a), -.004, z + .07 * math.sin(a), .02, 'or_', (1, .3, 1)) for a in np.arange(4) * pi / 2 + .78])
    bx(-w / 2, w / 2, -.2, .05, H - .62, H - .4, 'plafP', .04); bx(-w / 2, w / 2, -.36, .05, H - .4, H - .22, 'plafP', .04); bx(-w / 2, w / 2, -.5, .05, H - .22, H, 'plafP', .04); bx(-w / 2, w / 2, -.22, .02, H - .66, H - .61, 'or_', .01); boxes([(x, -.34, H - .47) for x in np.arange(-w / 2 + .15, w / 2, .26)], (.12, .14, .1), 'or_', .02)
def habit(x, y, c, g, ch=None, rz=0, st=0, z=0):
    """un mannequin de bois tourné, vraiment habillé : redingote ou robe, gilet, foulard, manches, boutons"""
    with G.at(x, y, z, rz=rz):
        lathe(0, 0, 0, [(.26, 0), (.26, .03), (.06, .08), (.03, .16), (.03, .8)], 'noyer', 18); ball(0, 0, 1.82, .045, 'or_'); lathe(0, 0, 1.55, [(.07, 0), (.065, .15), (.075, .18), (.05, .23), (0, .24)], 'dC', 18)
        n = 40; prof = [(.36, .42), (.33, .6), (.24, .95), (.2, 1.08), (.235, 1.3), (.24, 1.42), (.17, 1.53), (.09, 1.58)] if st == 0 else [(.52, .08), (.46, .3), (.32, .7), (.17, 1.05), (.225, 1.3), (.23, 1.42), (.16, 1.52), (.08, 1.57)] if st == 1 else [(.34, .5), (.32, .8), (.28, 1.1), (.275, 1.35), (.25, 1.46), (.17, 1.55), (.1, 1.6)]
        V_ = []
        for r, zz in prof:
            f = .06 * max(0, 1.0 - zz)
            for k in range(n + 1): a = -pi / 2 + (.12 if st != 1 else 0) + k / n * (2 * pi - (.24 if st != 1 else 0)); rr = r * (1 + f * 1.4 * math.sin(k * (2.2 if st == 1 else 1.4))); V_.append((rr * math.cos(a), rr * .8 * math.sin(a), zz))
        m_ = n + 1; G.add(V_, [np.array([[i * m_ + k, i * m_ + k + 1, (i + 1) * m_ + k + 1, (i + 1) * m_ + k] for i in range(len(prof) - 1) for k in range(n)])], c, True)
        lathe(0, 0, .95, [(.16, 0), (.19, .3), (.19, .46), (.08, .6)], g, 24)
        for s in (-1, 1):
            tube([(s * .2, 0, 1.43), (s * .3, -.02, 1.25), (s * .33, -.06, 1.0), (s * .3, -.14, .8)], [.085, .08, .07, .062], c, 14); lathe(s * .3, -.14, .76, [(.066, 0), (.07, .05)], 'dC' if K != 2 else c, 14)
            if st != 1: G.add([(s * .03, -.205, 1.1), (s * .15, -.185, 1.44), (s * .07, -.13, 1.56), (s * .19, -.16, 1.38)], [np.array([[0, 1, 2], [2, 1, 0], [0, 3, 1], [1, 3, 0]])], 'dN' if c != 'dN' else 'dG')
        [ball((.05 if st else .04), -.2 - .0 * q, 1.02 + q * .09, .013, 'or_') for q in range(4)]; ball(0, -.12, 1.55, .05, 'dR' if c != 'dR' else 'dC', (1.5, .7, .8))
        if ch == 'haut': lathe(0, 0, 1.8, [(.18, 0), (.19, .015), (.11, .03), (.105, .22), (.115, .25), (0, .255)], 'dN', 24); lathe(0, 0, 1.835, [(.112, 0), (.112, .04)], 'dG', 24, cap=False)
        if ch == 'casque': lathe(0, 0, 1.78, [(.2, 0), (.21, .02), (.13, .07), (.12, .14), (.07, .22), (0, .24)], 'dC', 24); ball(0, 0, 2.03, .02, 'or_')
        if ch == 'suroit': lathe(0, .02, 1.76, [(.2, 0), (.19, .02), (.12, .06), (.115, .13), (.07, .2), (0, .22)], 'dJ', 24)
        if ch == 'fleur': lathe(0, 0, 1.8, [(.2, 0), (.21, .02), (.1, .04), (.09, .12), (0, .14)], 'dC', 24); [ball(.09 * math.cos(a), -.08 + .05 * math.sin(a), 1.9, .035, 'flower') for a in (0, 1.6, 3.1)]
    S['block'].append((x, y, .45)) if z == 0 else None
def cintres(x, y, w, cols, rz=0):
    with G.at(x, y, 0, rz=rz):
        for s in (-1, 1): lathe(s * w / 2, 0, 0, [(.16, 0), (.15, .04), (.025, .08), (.022, 1.75), (.05, 1.78), (0, 1.86)], 'or_', 14)
        line((-w / 2, 0, 1.72), (w / 2, 0, 1.72), .02, 'or_', 8); n = int(w / .2)
        for i in range(n):
            X = -w / 2 + .18 + i * (w - .36) / (n - 1); c = cols[i % len(cols)]; tube([(X, 0, 1.72), (X, 0, 1.64)], .008, 'or_', 5)
            for q in (-1, 1): tube([(X, 0, 1.62), (X, q * .17, 1.54), (X, q * .23, 1.2), (X, q * .22, .85)], [.05, .065, .055, .05], c, 9)
            lathe(X, 0, .5, [(.1, 0), (.095, .4), (.075, .7), (.08, .98), (.04, 1.1), (0, 1.12)], c, 12)
def rouleaux(w, h, rang, cols):
    bx(-w / 2, w / 2, -.7, 0, 0, .3, 'acajou', .03); bx(-w / 2, w / 2, -.04, 0, .3, h, 'noyer', .02); [bx(x - .05, x + .05, -.66, 0, .3, h, 'acajou', .02) for x in np.linspace(-w / 2 + .05, w / 2 - .05, 4)]; bx(-w / 2 - .1, w / 2 + .1, -.76, 0, h, h + .14, 'acajou', .03); bx(-w / 2 - .06, w / 2 + .06, -.72, 0, h + .14, h + .2, 'or_', .02)
    for q in range(rang):
        z = .3 + q * (h - .3) / rang; bx(-w / 2 + .05, w / 2 - .05, -.66, 0, z, z + .05, 'acajou', .01); x = -w / 2 + .22
        while x < w / 2 - .2:
            r = R.uniform(.1, .14); c = R.choice(cols); [(line((x + a, -.6, z + .05 + b), (x + a, -.06, z + .05 + b), r, c, 18), line((x + a, -.615, z + .05 + b), (x + a, -.6, z + .05 + b), r * .3, 'dC', 10)) for a, b in ((0, r),)]
            if (h - .3) / rang > .62: line((x + r, -.6, z + .05 + r * 2.7), (x + r, -.06, z + .05 + r * 2.7), r, R.choice(cols), 18)
            x += 2 * r + .015
def glace3():
    """la psyché à trois pans, dorée"""
    for k, (x, a) in enumerate(((-.98, .5), (0, 0), (.98, -.5))):
        with G.at(x, -.1 if k == 1 else -.32, 0, rz=a): plate(arch(.95, 2.75 if k == 1 else 2.45, n=14, z=.25), -.05, -.02, 'miroir'); ring(.95, 2.75 if k == 1 else 2.45, .09, -.12, .02, 'or_', 0, .25, n=14); bx(-.56, .56, -.16, .04, .08, .26, 'or_', .02); lathe(0, -.06, 2.98 if k == 1 else 2.68, [(0, 0), (.12, .06), (.15, .15), (.05, .26), (0, .3)], 'or_', 14)
def lanterne(x, y, z, top): line((x, y, z + .42), (x, y, top), .012, 'or_', 5); lathe(x, y, z, [(.09, 0), (.1, .03)], 'or_', 14); lathe(x, y, z + .03, [(.075, 0), (.085, .14), (.07, .28)], 'opG', 16); lathe(x, y, z + .31, [(.1, 0), (.05, .08), (.02, .12)], 'or_', 14); lamp_light(x, y - .1, z + .15, None, 26, (1, .74, .44), .08)
ENS = ("TAILLEUR FIL-D'OR", 'MAISON DES AVENTURIERS', 'LES CIRÉS DU PORT')[K]
# ---- le mur du fond
with G.at(0, 5.2, 0):
    mur(17); bx(-2.7, 2.7, -.3, -.02, 4.02, 4.62, 'or_', .03); bx(-2.63, 2.63, -.34, -.02, 4.08, 4.56, 'noyer', .02); text(ENS, 0, -.36, 4.32, .36 if K == 0 else .3, 'ens_or')
    with G.at(-4.7, 0, 0): rouleaux(4.4, 3.3, 4, CL) if K != 1 else rouleaux(4.4, 3.3, 4, ('dK', 'dM', 'dC', 'cuirB', 'dV'))
    with G.at(5.55, 0, 0):
        if K == 0: rouleaux(3.6, 2.6, 3, CL); [lathe(x, -.36, 2.8, [(.18, 0), (.19, .015), (.11, .03), (.105, .22), (.115, .25), (0, .255)], m, 22) for x, m in ((-1.3, 'dN'), (-.65, 'dG'), (0, 'dN'), (.65, 'dM'), (1.3, 'dB'))]
        elif K == 1:
            vitrine(3.4, 2.9, 3); [lathe(x, -.3, 3.46 if abs(x) < .3 else 3.1, [(.22, 0), (.23, .02), (.14, .07), (.13, .15), (.07, .24), (0, .26)], m, 22) for x, m in ((-1.25, 'dC'), (1.25, 'dK'))]
        else:
            bx(-1.7, 1.7, -.5, 0, 0, .9, 'acajou', .03); bx(-1.78, 1.78, -.58, 0, .9, .98, 'noyer', .02); [bx(-1.6 + k * 1.09, -.58 + k * 1.09, -.53, -.5, .14, .8, 'noyer', .02) for k in range(3)]
            tube([(.62 * math.cos(t), -.16, 2.35 + .62 * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)], .13, 'bouee', 14); [tube([(.62 * math.cos(t), -.16, 2.35 + .62 * math.sin(t)) for t in np.linspace(a - .2, a + .2, 7)], .136, 'dR', 14) for a in np.arange(4) * pi / 2 + .78]; [line((x, -.12, 1.0), (x * 1.05, -.1, 3.7), .03, 'cuirB', 8) for x in (-1.3, 1.3)]; [slab([(x - .1, 0), (x + .1, 0), (x + .07, .1), (x - .07, .1)], 0, .01, 'cuirB') for x in ()]; [box(x * 1.05, -.1, 3.55, .22, .04, .8, 'cuirB', .06) for x in (-1.3, 1.3)]; [lathe(x, -.28, .98, [(.1, 0), (.11, .03), (.08, .05), (.09, .3), (.1, .32), (.04, .42), (.03, .46)], 'laiton', 16) for x in (-1.2, .1, 1.2)]; [ball(x, -.28, 1.18, .06, 'opG') for x in (-1.2, .1, 1.2)]; [lathe(x, -.28, .98, [(.13, 0), (.13, .02), (.07, .05), (.06, .15), (0, .17)], 'dJ', 18) for x in (-.6, .65)]
    glace3() if K != 2 else glace3()
    for x in (-7.6, -2.0, 2.0): applique(x, 3.1, -.1, 42)
S['block'] += [(x, 4.6, .65) for x in (-6.4, -5.4, -4.4, -3.4, 4.2, 5.2, 6.2, 7.0)] + [(-.9, 4.75, .5), (0, 4.9, .4), (.9, 4.75, .5)]
# ---- les côtés : la vitrine et la porte sur la rue à gauche ; à droite les portants et la cabine d'essayage
with G.at(-8.2, 0, 0, rz=pi / 2):
    mur(18); door(-.6, 1.3, 2.7, 'acajou', 'acajou', True); p = G.xf(np.array([[-.6, -.7, 0]]))[0]; S['exits']['marais'] = [p[0], p[1], 1.0]; bx(-1.4, .2, -.16, 0, 3.55, 3.72, 'or_', .03)
    fen_nuit(-3.6, 1.5, 2.2, 2.7, 'acajou', 'velours'); fen_nuit(2.6, 1.5, 2.2, 2.7, 'acajou', 'velours'); applique(.75, 3.0, -.1, 40); applique(4.4, 3.0, -.1, 30)
with G.at(8.2, 0, 0, rz=-pi / 2):
    mur(18); cintres(-2.4, -.62, 2.7, CL); applique(-.55, 3.0, -.1, 42); tableau(-2.4, 3.1, 1.7, 1.15, ('pt08', 'pt04', 'pt06')[K])
    with G.at(2.4, 0, 0): bx(-1.3, 1.3, -1.2, 0, 3.0, 3.24, 'acajou', .03); bx(-1.34, 1.34, -1.24, 0, 3.24, 3.3, 'or_', .02); line((-1.2, -1.12, 2.95), (1.2, -1.12, 2.95), .03, 'or_', 8); rideau_plis(-.62, .05, 2.95, 1.2, 'velours', 7, -1.12, -1, True); rideau_plis(.62, .05, 2.95, 1.2, 'velours', 7, -1.12, 1, False); [bx(q * 1.25 - .05, q * 1.25 + .05, -1.2, 0, 0, 3.0, 'acajou', .02) for q in (-1, 1)]
S['block'] += [(7.6, y, .55) for y in (3.4, 2.6, 1.8)] + [(7.4, y, .75) for y in (-1.4, -2.2, -3.0)]
# ---- le comptoir : acajou, dessus de marbre, vitrine à accessoires, caisse de laiton
bx(-6.4, -2.6, 2.0, 2.9, 0, 1.0, 'acajou', .04); bx(-6.52, -2.48, 1.86, 3.0, 1.0, 1.08, 'marbreB', .03); bx(-6.46, -2.54, 1.94, 2.0, .94, 1.0, 'or_', .01); bx(-6.44, -2.56, 1.92, 2.0, 0, .16, 'noyer', .02)
for x in np.linspace(-6.0, -3.0, 5): bx(x - .33, x + .33, 1.95, 2.0, .22, .88, 'or_', .012); bx(x - .295, x + .295, 1.93, 2.0, .255, .845, 'noyer', .02); ball(x, 1.92, .55, .06, 'or_', (1, .4, 1))
with G.at(-5.75, 2.45, 1.08):
    bx(-.3, .3, -.24, .24, 0, .08, 'noyer', .02); bx(-.27, .27, -.2, .22, .08, .34, 'laiton', .04); bx(-.27, .27, -.05, .22, .34, .56, 'laiton', .05); lathe(0, .08, .56, [(.16, 0), (.12, .06), (.0, .1)], 'laiton', 18); [ball(-.2 + q * .1, -.2 + r_ * .05, .2 + r_ * .08, .026, 'ivoire') for q in range(5) for r_ in (0, 1)]; bx(-.16, .16, -.065, -.04, .39, .5, 'ivoire', .005); line((.3, 0, .28), (.42, 0, .28), .016, 'laiton', 6); ball(.42, -.02, .28, .035, 'noyer')
with G.at(-3.5, 2.4, 1.08):
    if K == 0:   # machine à coudre, ciseaux, mètre, bobines
        bx(-.32, .3, -.12, .12, 0, .05, 'noyer', .015); bx(-.28, .28, -.08, .08, .05, .08, 'dN', .01); tube([(.22, 0, .08), (.22, 0, .3), (.12, 0, .36), (-.2, 0, .36), (-.22, 0, .2)], [.05, .045, .045, .04, .02], 'dN', 12); lathe(.27, 0, .3, [(.0, 0)], 'or_', 6) if False else None; tube([(.3, .09 * math.cos(t), .3 + .09 * math.sin(t)) for t in np.linspace(0, 2 * pi, 21)], .014, 'or_', 6); [lathe(-.62 + k * .11, -.1, 0, [(.035, 0), (.03, .02), (.03, .09), (.035, .11)], c, 10) for k, c in enumerate(('dR', 'dJ', 'dB'))]; tube([(-.9, -.3, .01), (-.6, -.36, .01), (-.2, -.3, .01), (.3, -.36, .01), (.5, -.3, .01)], .012, 'dJ', 5)
    elif K == 1:   # globe terrestre, boussole, carte
        lathe(.1, 0, 0, [(.16, 0), (.14, .04), (.03, .08), (.03, .16)], 'noyer', 18); ball(.1, 0, .42, .24, 'globeT'); tube([(.1 + .27 * math.cos(t), 0, .42 + .27 * math.sin(t)) for t in np.linspace(-1.4, 1.75, 21)], .014, 'laiton', 6); bx(-.8, -.25, -.3, .15, 0, .008, 'plan', .002); lathe(-.5, -.05, .01, [(.07, 0), (.07, .03), (.06, .035), (0, .036)], 'laiton', 18)
    else: lathe(0, 0, 0, [(.13, 0), (.14, .04), (.1, .06)], 'laiton', 18); lathe(0, 0, .06, [(.09, 0), (.1, .16), (.08, .3)], 'opG', 18); lathe(0, 0, .36, [(.11, 0), (.05, .1), (.03, .14)], 'laiton', 18); tube([(.14 * math.cos(t), 0, .42 + .16 * math.sin(t)) for t in np.linspace(0, pi, 13)], .01, 'laiton', 6); tube([(-.6 + .13 * math.cos(t), -.05 + .13 * math.sin(t), .02 + t * .008) for t in np.linspace(0, 6 * pi, 60)], .022, 'corde', 7)
bx(-4.9, -4.3, 2.2, 2.65, 1.08, 1.1, 'velours', .01); [ball(-4.75 + k * .15, 2.42, 1.12, .03, ('or_', 'ivoire', 'verreB')[k % 3]) for k in range(3)]
S['block'] += [(x, 2.45, .5) for x in np.arange(-6.2, -2.6, .5)]
# ---- au milieu : mannequins habillés, malles ou table à étoffes
HB = ((('dN', 'dC', 'haut', 0), ('dR', 'dC', 'fleur', 1), ('dB', 'dG', 'haut', 0)), (('dK', 'dC', 'casque', 0), ('dV', 'dC', 'fleur', 1), ('dM', 'dC', 'casque', 0)), (('dJ', 'dB', 'suroit', 2), ('dB', 'dC', 'fleur', 1), ('dJ', 'dC', 'suroit', 2)))[K]
for (x, y, r_), (c, g, ch, st) in zip(((-1.0, 2.0, .25), (1.5, 1.7, -.15), (4.6, .2, -.45)), HB): habit(x, y, c, g, ch, r_, st)
if K == 0:
    with G.at(5.2, -4.1, 0): bx(-1.1, 1.1, -.5, .5, .78, .86, 'acajou', .03); [lathe(a, b, 0, [(.05, 0), (.04, .1), (.06, .3), (.04, .5), (.06, .78)], 'noyer', 12) for a in (-.95, .95) for b in (-.38, .38)]; [(line((-.8 + k * .32, -.36, .97), (-.8 + k * .32, .36, .97), .11, c, 16)) for k, c in enumerate(('dB', 'dR', 'dK', 'dV', 'dN', 'dJ'))]; G.add([(-.3, -.5, .87), (.4, -.5, .87), (.42, -.56, .3), (-.32, -.56, .34)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'dR')
elif K == 1:
    with G.at(5.2, -4.1, 0):
        for x, z, w, h, c, r_ in ((0, 0, 1.7, .7, 'cuirB', .05), (-.1, .7, 1.3, .5, 'noyer', -.1), (.1, 1.2, .8, .34, 'cuirB', .2)):
            with G.at(x, 0, z, rz=r_): bx(-w / 2, w / 2, -.42, .42, 0, h, c, .04); [bx(q * w * .3 - .04, q * w * .3 + .04, -.435, .435, -.0, h + .012, 'dN', .006) for q in (-1, 1)]; [bx(a * w * .47 - .05, a * w * .47 + .05, -.44, -.38, b * (h - .1), b * (h - .1) + .1, 'laiton', .01) for a in (-1, 1) for b in (0, 1)]; bx(-.07, .07, -.46, -.42, h * .5, h * .5 + .12, 'laiton', .01)
        tube([(-1.05 + .2 * math.cos(t), -.1 + .2 * math.sin(t), .04 + t * .009) for t in np.linspace(0, 8 * pi, 90)], .03, 'corde', 8)
else:
    with G.at(5.2, -4.1, 0):   # la barre de navire sur son socle, cordages, tonnelet
        bx(-.5, .5, -.3, .3, 0, .12, 'noyer', .03); [line((q * .3, 0, .1), (q * .08, 0, .95), .05, 'acajou', 10) for q in (-1, 1)]
        for r_, e in ((.55, .045), (.2, .05)): tube([(r_ * math.cos(t), 0, 1.0 + r_ * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)], e, 'acajou', 10)
        tube([(.55 * math.cos(t), -.05, 1.0 + .55 * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)], .014, 'laiton', 6); ball(0, -.05, 1.0, .09, 'laiton'); [tube([(.12 * math.cos(a), 0, 1.0 + .12 * math.sin(a)), (.55 * math.cos(a), 0, 1.0 + .55 * math.sin(a)), (.78 * math.cos(a), 0, 1.0 + .78 * math.sin(a))], [.03, .032, .022], 'acajou', 8) for a in np.arange(8) * pi / 4]
        tube([(-1.1 + .22 * math.cos(t), -.1 + .22 * math.sin(t), .04 + t * .009) for t in np.linspace(0, 8 * pi, 90)], .035, 'corde', 8); barrel(1.1, .1, r=.3, h=.7)
S['block'] += [(4.4, -4.1, .6), (5.2, -4.1, .7), (6.0, -4.1, .6)]
with G.at(-7.4, -4.6, 0): lathe(0, 0, 0, [(.2, 0), (.24, .1), (.2, .55), (.26, .6)], 'faBl' if K == 2 else 'or_', 20); [tube([(.05 * math.cos(a), .05 * math.sin(a), .1), (.14 * math.cos(a), .14 * math.sin(a), .95), (.14 * math.cos(a) + .05, .14 * math.sin(a), 1.02), (.14 * math.cos(a) + .1, .14 * math.sin(a), .95)], .018, m, 7) for a, m in ((0, 'dN'), (1.8, 'dR'), (3.4, 'noyer'), (4.8, 'dV'))]
S['block'].append((-7.4, -4.6, .4)); potplant(-7.5, 3.9, 0, .32, 'leaf', None, 1.4); S['block'].append((-7.5, 3.9, .5))
# ---- le plafond à caissons, sa corniche, deux lustres au gaz
bx(-9, 9, -10, 6, H + .1, H + .35, 'plafP', .02)
for x in np.arange(-8.2, 8.3, 2.05): bx(x - .13, x + .13, -10, 6, H - .1, H + .12, 'plafP', .03); bx(x - .04, x + .04, -10, 6, H - .12, H - .09, 'or_', .01)
for y in np.arange(-8.8, 5.3, 2.0): bx(-9, 9, y - .13, y + .13, H - .1, H + .12, 'plafP', .03)
[(lathe(x, y, H + .02, [(0, 0), (.1, .02), (.24, .06), (.3, .1)], 'or_', 20)) for x in np.arange(-7.18, 7.3, 2.05) for y in np.arange(-7.8, 5, 2.0)]
couronne_gaz(-3.6, -.8, 3.95, H, 'L0', .6, 6, 330); couronne_gaz(3.0, -.8, 3.95, H, 'L1', .6, 6, 330)
S['walk'] += [[(-7.4, -6.2, 0), (7.4, -6.2, 0), (7.4, 4.2, 0), (-7.4, 4.2, 0)]]
S['pts'].update(start=[-6.6, -.6, 0], vendeur=[-4.4, 1.3, 0], cabine=[3.0, 1.2, 0])
go(V, dict(pos=(0, -12.6, 4.4), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1'], fog=('#c8843e', 14, 30, .1))
