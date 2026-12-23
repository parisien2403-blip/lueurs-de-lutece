from inter import *; from marche import *; from mon import *; from far import *; import basilique as BA, ens as E_
# la place du Tertre, la nuit : le carré des peintres à la lueur des lanternes, les toiles partout, les cafés allumés, le Sacré-Cœur au bout de la rue
reset(194); std(); lampmat(); matieres_m(); BA.matieres_b(); S = G.sem
sky('#0a1130', '#1e2862', '#4e4484', sun=(-.5, -.5, .55), sunE=.6, suncol=(.62, .74, 1), strength=.42, clouds=('#6670ac', .75), cscale=1.6, hor=.15, stars=3)
arealight(4, -23, 14, 13, 330, (.5, .6, 1), (0, 3, 2))
for n_, a, b, t in (('plasterA', '#d8b48a', '#c09a70', '#7a5a3c'), ('plasterB', '#c9a888', '#ae8a6c', '#6a4c38'), ('plasterC', '#d6a07c', '#b8805e', '#6e4630'), ('plasterD', '#c8b8a0', '#a89880', '#5e5040'), ('plasterE', '#d4a894', '#b48876', '#6a4638')): enduit(n_, a, b, t)
pierre('trottoir', '#a89a8c', '#847a70', '#b8aa9c', '#cabfb0', '#38302c', var=.2, sc=1.4, mq=.45, humide=.5); M('fonte', '#24322e', '#141e1c', scale=3, bump=.3, var=.12, metal=.45, rough=.42); M('toileP', '#e8dcc4', '#cfc0a2', scale=6, bump=.3, var=.08, rough=.9); M('orC', '#d8a040', '#8a5a1a', metal=.9, rough=.35, scale=3, bump=.5, var=.2); M('corde', '#c0a070', '#8a6a44', scale=9, bump=.8, var=.15)
cobbles(-30, 30, -21, 11, 0, .36); bx(-31, 31, -22, 12, -.4, -.12, 'joint')
FR = ('orC', 'woodR', 'orC', 'acajou_', 'orC', 'woodL')
def toile(k, x, z, w, h, y=0, cadre_=True, rx=0, glow=.55):
    """une toile peinte (de face, vers -y), centrée en x, z, dans son cadre mouluré"""
    with G.at(x, y, z, rx=rx):
        bx(-w / 2 - .01, w / 2 + .01, -.012, .035, -h / 2 - .01, h / 2 + .01, 'toileP', .004); E_._quad('pt%02d' % (k % 12 + 1), [(-w / 2, -.016, -h / 2), (w / 2, -.016, -h / 2), (w / 2, -.016, h / 2), (-w / 2, -.016, h / 2)], glow)
        if cadre_:
            m = FR[k % 6] if FR[k % 6] in MATS else 'woodR'; e = .065
            for a, b, c, d in ((-w / 2 - e, w / 2 + e, -h / 2 - e, -h / 2 + .005), (-w / 2 - e, w / 2 + e, h / 2 - .005, h / 2 + e), (-w / 2 - e, -w / 2 + .005, -h / 2 - e, h / 2 + e), (w / 2 - .005, w / 2 + e, -h / 2 - e, h / 2 + e)): bx(a, b, -.055, .04, c, d, m, .018)
def lanterne(x, y, z, e=70, s=1.0): lathe(x, y, z, [(.07 * s, 0), (.08 * s, .03 * s), (.06 * s, .05 * s)], 'fonte', 8); lathe(x, y, z + .05 * s, [(.055 * s, 0), (.075 * s, .1 * s), (.055 * s, .2 * s)], 'lampion', 10); lathe(x, y, z + .25 * s, [(.09 * s, 0), (.03 * s, .07 * s), (.0, .1 * s)], 'fonte', 8); lamp_light(x, y - .12, z + .16 * s, None, e, (1, .68, .36), .08)
# ---- les maisons de la place
def maison(cx, w, wall, sign, mat, aw=None, tim=True, rk='gable', rm='tile', fl=2, sh='woodG', lx=.015, doorx=None, cote=0):
    with G.warp(lean(lx, 0, .045, 0, 9)):
        house(w, 5, fl, wall, tim, rk, rm, 3.0, 2.45, 3.0, ground=lambda: shop(0, w - .6, 2.4, mat, sign, aw, doorx=doorx, goods='bottle'), dorm=1, chim=2, shut=sh, flowers=.9)
        if cote:  # le pignon tourné vers nous : colombages, fenêtres à volets, vigne vierge, vitrine d'encadreur, lanterne
            for f, z0 in ((0, 3.0), (1, 5.45)):
                with G.at(cote * (w / 2 + .066 + .056 * f), 2.5, 0, rz=cote * pi / 2):
                    beams(-2.5, 2.5, z0, z0 + 2.45, 'wood', 1.25); [window(x, z0 + .62, .78, 1.28, l, frame='woodL', shut='woodG' if cote < 0 else 'woodB', flowers='flower' if (x > 0) == (f > 0) else 'flowerV') for x, l in ((-1.25, f == 0), (1.25, f == 1))]
            with G.at(cote * (w / 2 + .02), 2.5, 0, rz=cote * pi / 2):
                masonry(-2.5, 2.5, 0, .8, 0, 'trottoir', .7, .36, .14); bx(-2.5, 2.5, -.1, .05, 2.82, 3.0, 'wood', .03); door(-1.55, 1.0, 2.05, 'woodG' if cote < 0 else 'woodB', 'stone', True); bx(-.55, 2.1, -.12, .02, .8, 2.45, 'woodR', .03); bx(-.42, 1.97, -.14, -.1, .93, 2.32, 'win', .005)
                [bx(x - .03, x + .03, -.17, -.12, .93, 2.32, 'woodR', .008) for x in (.38, 1.17)]; [toile((0, 4, 8)[q] + (cote > 0), -.02 + q * .8, 1.62, .56, .5, -.2) for q in range(3)]; feston(-.75, 2.3, -.95, 2.42, -.05, 2.78, 'tVert' if cote < 0 else 'tOcre', 'tCreme', 9)
                ivy(-2.5, -.9, 2.2, 7.6, 1500); D.applique(-.72, 2.3, -.1, 120) if False else wall_lantern(-.75, 2.35, name=None, energy=150, s=1.0)
for cx, w, a in ((-11.5, 6.4, ('plasterB', 'LA BONNE PALETTE', 'woodR', (1.4, .5, 'tRouge', 'tCreme'))), (-5.15, 6.1, ('plasterA', 'AU CHAT QUI PEINT', 'woodR', (1.4, .5, 'tRouge', 'tRouge'))), (5.3, 6.4, ('plasterD', 'CAFÉ DES ARTISTES', 'woodG', (1.3, .5, 'tVert', 'tCreme'))), (11.8, 6.4, ('plasterE', 'CHEZ MARCELINE', 'woodP', (1.3, .5, 'tOcre', 'tCreme')))):
    with G.at(cx, 8.6, 0): maison(0, w, *a, lx=R.choice([-.015, .015]), tim=cx * cx > 40, rk='gable' if abs(cx) < 8 else 'mansard', rm='tile' if abs(cx) < 8 else 'slate')
    lamp_light(cx, 7.5, 2.0, None, 130, (1, .62, .3), .4)
for s in (-1, 1):
    with G.at(s * 11.2, 1.6, 0, rz=s * -1.05): maison(0, 6.6, ['plasterC', 'plasterA'][s > 0], ['LE PETIT ZINC', 'À LA BUTTE'][s > 0], ['woodR', 'woodB'][s > 0], (1.4, .5, 'tRouge', 'tCreme') if s < 0 else (1.3, .5, 'tBleu', 'tCreme'), lx=s * .02, cote=s); lamp_light(0, -1.2, 2.0, None, 150, (1, .62, .3), .4)
    with G.at(s * 17.6, -10.4, 0, rz=s * -1.35): maison(0, 6.4, ['plasterD', 'plasterB'][s > 0], ['GALERIE', 'TABAC'][s > 0], ['woodG', 'woodR'][s > 0], tim=False, rm='slate')
    with G.at(s * 19.5, 6.5, 0, rz=s * -1.45): maison(0, 7.0, ['plasterA', 'plasterE'][s > 0], ['BOULANGERIE', 'MERCERIE'][s > 0], ['woodB', 'woodG'][s > 0], tim=True, rm='tile')
# ---- la rue du fond et la basilique illuminée
with G.at(0, 43, 5.6, sc=.66): BA.basilique()
for x in (-9, -3, 3, 9): lamp_light(x, 40.5, 6.2, None, 1500, (1, .68, .4), .8)
lamp_light(-7, 38, 22, None, 1500, (.6, .7, 1), 2)
cobbles(-1.9, 1.9, 11, 26, 0, .36); bx(-60, 60, 12, 80, -.4, -.04, 'joint'); bx(-60, 60, 13.7, 80, -.04, .0, 'grass', 0)
for s in (-1, 1):
    masonry(-.01, .01, 0, .1, 0, 'stone') if False else None; bx(s * 2.1 - .2, s * 2.1 + .2, 13.6, 26, 0, 2.3, 'trottoir', .04); bx(s * 2.1 - .26, s * 2.1 + .26, 13.6, 26, 2.3, 2.45, 'trottoir', .03)
    for k, (yy, w, wall) in enumerate(((17.5, 5.6, 'plasterA'), (23.6, 5.4, 'plasterD'))):
        with G.at(s * 5.6, yy, 0, rz=s * -pi / 2): house(w, 5, 2 + k, [wall, 'plasterB'][s > 0], k == 0, 'gable', 'tile' if k else 'slate', 3.0, 2.45, 3.0, dorm=1, chim=1, shut=['woodG', 'woodB'][k], flowers=.6)
    tree(s * 3.4, 15.0, 0, 4.6, 1.7, 'leafA', 5000, 160 + s, ring_=False); lamppost(s * 1.5, 19.5, 0, 3.0, None, 520)
stairs(-2.6, 2.6, 26, 0, 14, .18, .4, 'marche' if 'marche' in MATS else 'trottoir'); bx(-30, 30, 31.6, 80, 0, 2.5, 'grass', 0)
ville_fond(30, 60, 24, lambda x: abs(x) < 16)
# ---- LES PEINTRES : chevalets, toiles encadrées, cimaises, cartons, pots, lanternes
TAILLE = {0: (.72, .90), 1: (.72, .90), 2: (.96, .72), 3: (1.0, .71), 4: (1.0, .68), 5: (1.0, .68), 6: (1.0, .68), 7: (.96, .72), 8: (1.0, .68), 9: (.82, .82), 10: (1.0, .68), 11: (.92, .80)}
def chevaletP(x, y, rz, k, s=1.0):
    w, h = TAILLE[k % 12]; w *= s; h *= s
    with G.at(x, y, 0, rz):
        for q in (-1, 1): line((q * .42, -.16, 0), (q * .06, .04, 2.05), .028, 'woodL', 7)
        line((0, .62, 0), (0, .05, 1.95), .026, 'woodL', 7); line((-.3, -.09, .72), (.3, -.09, .72), .022, 'woodL', 6); bx(-.5, .5, -.2, -.06, .80, .85, 'woodL', .012); bx(-.03, .03, -.05, .0, .85, 2.15, 'woodL', .008); bx(-.09, .09, -.14, .0, .86 + h * 1.0 + .1, .92 + h * 1.0 + .1, 'woodL', .01)
        toile(k, 0, .86 + h / 2 + .06, w, h, -.1, True, -.1)
        lathe(.62, .15, 0, [(.13, 0), (.15, .3), (.16, .32)], 'zinc', 12); [line((.62 + .05 * math.cos(q), .15 + .05 * math.sin(q), .2), (.62 + .13 * math.cos(q), .15 + .13 * math.sin(q), .62), .009, 'woodL', 4) for q in range(6)]
        lanterne(-.62, -.1, 0, 70, 1.3)
    S['block'].append((x, y, .5))
for k, (x, y, rz) in enumerate(((-1.3, 1.0, .5), (1.4, 1.6, -.6), (-2.6, -.6, .8), (2.8, .2, -.9), (-4.6, 3.9, .3), (4.8, 3.6, -.3))): chevaletP(x, y, rz, (0, 4, 2, 3, 6, 1)[k], 1.22)
def cimaise(x, y, rz, T, w=3.4):
    """grand paravent de bois où les peintres accrochent leurs toiles à vendre, petit toit et lampions"""
    with G.at(x, y, 0, rz):
        for q in (-1, 0, 1): bx(q * w / 2 - .05, q * w / 2 + .05, -.03, .07, 0, 2.75, 'woodB', .015); line((q * w / 2, .06, 1.6), (q * w / 2, .7, 0), .03, 'woodB', 6)
        [bx(-w / 2, w / 2, .0, .04, z, z + .27, 'woodG', .01) for z in np.arange(.45, 2.5, .28)]; feston(-w / 2 - .15, w / 2 + .15, -.55, 2.62, .35, 2.95, 'tVert' if x < 0 else 'tRouge', 'tCreme', 10)
        px = -w / 2 + .1
        for k, z, sc_ in T: a, b = TAILLE[k % 12]; a *= sc_; b *= sc_; toile(k, px + a / 2 + .06, z, a, b, -.07); px += a + .2; px = -w / 2 + .1 if px > w / 2 - .45 else px
        for q in (-.5, .5): line((q * w * .7, -.5, 2.62), (q * w * .7, -.5, 2.46), .008, 'fonte', 4); lanterne(q * w * .7, -.5, 2.14, 110, 1.15)
        # cartons à dessins et toiles posées contre le bas
        for q, k in enumerate((k0 + 5 for k0, _, _ in T[:3])): a, b = TAILLE[k % 12]; toile(k, -w / 2 + .55 + q * 1.1, b * .29 + .03, a * .58, b * .58, -.28 - .03 * q, q % 2 == 0, -.22)
    for q in (-1.3, 0, 1.3): p = G_xf(x, y, rz, q); S['block'].append((p[0], p[1], .62))
cimaise(-7.1, 3.1, .62, ((1, 1.95, .95), (7, 2.0, .9), (0, 1.95, .95), (10, 1.1, .8), (11, 1.1, .8), (5, 1.1, .8))); cimaise(7.1, 3.1, -.62, ((4, 1.98, .9), (0, 1.95, .95), (8, 2.0, .9), (3, 1.1, .8), (9, 1.12, .7), (6, 1.1, .8)))
# la table aux couleurs
with G.at(-5.6, -3.4, 0, rz=.35):
    bx(-.75, .75, -.4, .4, .74, .8, 'woodL', .02); [box(a, b, .37, .07, .07, .74, 'woodL', .01) for a in (-.66, .66) for b in (-.32, .32)]; [lathe(-.6 + q * .2, .18, .8, [(.06, 0), (.065, .12), (.06, .13), (0, .11)], ('zinc', 'pot')[q % 2], 10) for q in range(6)]; blobs([(-.6 + q * .2, .18, .925) for q in range(6)], [(.11, .11, .03)] * 6, 'frR'); [blobs([(-.6 + q * .2, .18, .93)], [(.105, .105, .03)], m) for q, m in enumerate(('frR', 'frJ', 'tBleu', 'salade', 'tCreme', 'frP'))]
    slab([(.32 * math.cos(t) - .1, .2 * math.sin(t) - .14) for t in np.linspace(0, 2 * pi, 20)[:-1]], .8, .82, 'woodL'); [blobs([(-.1 + .22 * math.cos(q * .9 + .4), -.14 + .13 * math.sin(q * .9 + .4), .83)], [(.07, .06, .03)], m) for q, m in enumerate(('frR', 'frJ', 'tBleu', 'salade', 'tCreme', 'frP', 'frO'))]; lanterne(.6, -.2, .8, 80, 1.0)
S['block'].append((-5.6, -3.4, .8))
# ---- arbres, lampions, terrasses, réverbères
T = [(-3.7, 5.3), (3.7, 5.3)]
for k, (x, y) in enumerate(T):
    tree(x, y, 0, 5.4 if k > 1 else 4.8, 1.9 if k > 1 else 1.55, 'leafA', 8000, 110 + k, ring_=False); S['block'].append((x, y, .8)); lathe(x, y, 0, [(1.05, 0), (1.05, .03), (.18, .03)], 'fonte', 28)
    for q in range(16): a_ = q * pi / 8; line((x + .22 * math.cos(a_), y + .22 * math.sin(a_), .04), (x + 1.0 * math.cos(a_), y + 1.0 * math.sin(a_), .04), .015, 'fonte', 4)
    tombees(x, y, 2.4, 130)
for a, b in (((-3.7, 5.3, 3.3), (3.7, 5.3, 3.3)), ((-6.9, -4.6, 3.3), (-3.7, 5.3, 3.3)), ((6.9, -4.6, 3.3), (3.7, 5.3, 3.3)), ((-6.9, -4.6, 3.3), (-10.6, -1.2, 4.2)), ((6.9, -4.6, 3.3), (10.6, -1.2, 4.2))): guirlande(a, b, 22, .5)
for x, y, a in ((-6.0, 6.6, 'tRouge'), (6.0, 6.6, 'tVert'), (-8.5, .5, 'tRouge'), (8.5, .5, 'tBleu'), (7.6, -5.4, 'tOcre')): parasol(x, y, a, 'tCreme', 1.35); lampe_huile(x, y, .74, None, 60, .8)
for x, y, n in ((-2.4, 7.0, 'L0'), (2.4, 7.0, 'L1'), (-6.9, -4.6, 'L2'), (6.9, -4.6, 'L2'), (-5.3, 6.0, 'L0'), (5.3, 6.0, 'L1')): lamppost(x, y, 0, 3.2, n, 760)
for x in (-8.4, 8.4): potplant(x * .92, 7.9, 0, .3, 'leaf', 'flower', .8)
S['walk'] += [[(-6.6, -8.2, 0), (6.6, -8.2, 0), (8.4, -1, 0), (-8.4, -1, 0)], [(-8.4, -1, 0), (8.4, -1, 0), (8, 7.2, 0), (-8, 7.2, 0)], [(-1.5, 7.2, 0), (1.5, 7.2, 0), (1.5, 11.5, 0), (-1.5, 11.5, 0)]]
S['pts'].update(start=[-8.4, -1, 0], fond=[0, 10.2, 0])
go('tertre', dict(pos=(0, -25.5, 10.4), look=(0, 3.8, 6.2), fov=40), ['L0', 'L1', 'L2'], fog=('#2e3670', 34, 130, .55, 0))
