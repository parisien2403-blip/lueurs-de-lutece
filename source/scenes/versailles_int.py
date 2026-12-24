# trois salles du château de Versailles en 1889 : la chambre du Roi, la chapelle royale, la galerie des Batailles (outils du Louvre et des Champs-Élysées)
import re, sys, bpy
SALLE = [a for a in sys.argv if a in ('chambre', 'chapelle', 'batailles')][0]
_s = open('/home/claude/sr/louvre_int.py').read(); _s = _s[:_s.index("if V == 'carre':")]; _s = re.sub(r"V = \[a for a in sys\.argv.*?\.index\(V\);", "V = SALLE; K = %d;" % (5 + ('chambre', 'chapelle', 'batailles').index(SALLE)), _s, count=1, flags=re.S); exec(_s)
_c = open('/home/claude/sr/champs_int.py').read(); H = 8.0; exec(_c[_c.index('def lustre('):_c.index('def palmier(')])
marbre('mRouV', '#8a4238', '#5e2824', '#dcb0a0', .22); marbre('mVer2', '#5c8672', '#3a5c4c', '#c4dccc', .2); marbre('mNoi', '#2c2a2e', '#161418', '#8a868c', .16); M('miroir', '#cfd6d6', '#c2caca', metal=1, rough=.035, scale=1, bump=0, var=.02); M('cristal', '#eaf6fa', '#d2e6ee', rough=.05, metal=.5, bump=0, var=.02)
M('blanc', '#f2ead8', '#d8ccb4', scale=1.2, bump=.06, var=.05, rough=.55); M('broc', '#8a1f26', '#641218', scale=2, bump=.12, var=.10, rough=.6); M('drapR', '#a02a30', '#6e161c', scale=3, bump=.2, var=.12, rough=.55); M('drapO', '#d8b05a', '#a87c2c', scale=3, bump=.15, var=.12, rough=.45, metal=.35); M('plafB', '#f0e6d0', '#d6c6a4', scale=1.2, bump=.06, var=.05, rough=.8)
def toile_plate(nom, x0, x1, y, z0, z1, gl=.34): E_._quad('lv_' + nom, [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], gl)
def semis(x0, x1, z0, z1, y, m='or_', p=.62):   # fleurs de lys brodées d'or sur le mur
    for k, z in enumerate(np.arange(z0 + .2, z1 - .1, p * .8)):
        for x in np.arange(x0 + .2 + (k % 2) * p / 2, x1 - .1, p): ball(x, y, z + .07, .052, m, (.62, .3, 1.5)); [ball(x + q * .06, y, z + .03, .036, m, (.9, .3, 1.2)) for q in (-1, 1)]; bx(x - .07, x + .07, y - .012, y, z - .03, z - .012, m, 0); ball(x, y, z - .07, .03, m, (.7, .3, 1.3))
def corn(w, z, m='or_', d=.55):   # grande corniche dorée à consoles
    for z0, z1, dd, mm in ((-.62, -.5, .12, m), (-.5, -.12, .08, 'blanc'), (-.12, .0, .26, m), (0, .16, .42, 'blanc'), (.16, .3, d, m)): bx(-w / 2, w / 2, -dd, .05, z + z0, z + z1, mm, .02)
    boxes([(x, -.22, z - .06) for x in np.arange(-w / 2 + .15, w / 2, .3)], (.12, .3, .14), m, .02); [ball(x, -.10, z - .31, .085, m, (1.3, .4, .9)) for x in np.arange(-w / 2 + .3, w / 2, .6)]
def panneau(x0, x1, z0, z1, y=0, fond='blanc'): bx(x0, x1, y - .06, y, z0, z1, 'or_', .02); bx(x0 + .05, x1 - .05, y - .075, y, z0 + .05, z1 - .05, fond, .015); bx(x0 + .12, x1 - .12, y - .085, y, z0 + .12, z1 - .12, 'or_', .008); bx(x0 + .14, x1 - .14, y - .092, y, z0 + .14, z1 - .14, fond, .008)
if SALLE == 'chambre':   # ================= la chambre du Roi
    W, YB, H = 7.6, 6.4, 7.6; arealight(0, -14, 7, 8, 260, (1, .84, .62), (0, 2, 1)); arealight(3, -3, H - .8, 6, 130, (1, .82, .6), (0, 2, 0)); hongrie(-W - .2, W + .2, -10, YB, 1.1, .19)
    with G.at(0, YB, 0):
        bx(-W, W, 0, .2, 0, H, 'broc', 0); bx(-W, W, -.1, .02, 0, 1.0, 'blanc', .02); bx(-W, W, -.15, .02, 1.0, 1.12, 'or_', .02); bx(-W, W, -.14, .02, 0, .2, 'mRouV', .02); [panneau(x - .62, x + .62, .28, .92) for x in np.arange(-6.8, 7, 1.5)]; semis(-W, W, 1.2, H - .8, -.03); corn(2 * W, H - .3)
        # le lit à baldaquin, brocart rouge et or, panaches blancs
        bx(-1.55, 1.55, -2.7, -.1, .28, .62, 'drapO', .05); bx(-1.5, 1.5, -2.66, -.1, .62, .98, 'drapR', .12); bx(-1.56, 1.56, -2.72, -1.2, .9, 1.02, 'drapR', .05); semis(-1.4, 1.4, .32, .60, -2.72, p=.4); bx(-1.35, 1.35, -.95, -.4, .98, 1.2, 'blanc', .1); lathe(-1.2, -1.0, 1.12, [(0, 0)], 'or_', 6) if False else None; line((-1.3, -1.1, 1.12), (1.3, -1.1, 1.12), .13, 'drapO', 16)
        bx(-1.6, 1.6, -.2, -.06, .9, 2.7, 'drapR', .04); plate([(-1.65, 2.6), (1.65, 2.6), (1.5, 3.0), (.8, 3.15), (0, 3.5), (-.8, 3.15), (-1.5, 3.0)], -.3, -.08, 'or_'); sculpture('ange_p', -.55, -.35, 3.0, 'or_', .55, .3); sculpture('ange_p', .55, -.35, 3.0, 'or_', .55, -.3); semis(-1.5, 1.5, 1.2, 2.5, -.22, p=.5)
        for q in (-1, 1):
            for y in (-2.62, -.25): lathe(q * 1.55, y, 0, [(.09, 0), (.1, .1), (.06, .2), (.06, 4.6)], 'or_', 14)
            [rideau_plis(q * (1.72 - k * .0), .3, 4.6, .62, 'drapR', 5, y_, q, True) for k, y_ in enumerate((-2.6,))]; bx(*sorted((q * 1.6, q * 1.72)), -2.5, -.15, .5, 4.6, 'drapR', .02)
        bx(-1.85, 1.85, -2.95, -.05, 4.55, 4.75, 'or_', .04); bx(-1.78, 1.78, -2.88, -.05, 4.75, 5.2, 'drapR', .03); semis(-1.7, 1.7, 4.78, 5.15, -2.9, p=.45); bx(-1.9, 1.9, -3.0, -.05, 5.2, 5.34, 'or_', .03)
        [tube([(x, -2.93, 4.56), (x + .16, -2.95, 4.22), (x + .32, -2.93, 4.56)], .05, 'drapO', 6) for x in np.arange(-1.8, 1.6, .33)]
        for x, y in ((-1.7, -2.8), (1.7, -2.8), (-1.7, -.4), (1.7, -.4)): lathe(x, y, 5.34, [(.12, 0), (.18, .16), (.08, .3)], 'or_', 14); [tube([(x, y, 5.6), (x + .1 * math.cos(a), y + .1 * math.sin(a), 6.0), (x + .34 * math.cos(a), y + .34 * math.sin(a), 6.05), (x + .42 * math.cos(a), y + .42 * math.sin(a), 5.85)], [.05, .1, .09, .03], 'blanc', 8) for a in np.arange(7) * .9]
        # de part et d'autre : portes dorées, tableaux ronds, chaises
        for q in (-1, 1): x = q * 5.2; bx(x - 1.0, x + 1.0, -.14, .02, 0, 3.4, 'or_', .03); bx(x - .86, x + .86, -.18, .02, 0, 3.26, 'blanc', .02); [panneau(x + a, x + b, c, d, -.17) for a, b in ((-.78, -.06), (.06, .78)) for c, d in ((.2, 1.2), (1.36, 3.1))]; toile(x, 4.75, 1.4, 1.75, ('portrait', 'dame1')[q > 0], -.06, .0); [ball(x + e * .09, -.26, 1.28, .05, 'or_') for e in (-1, 1)]
    # la balustrade d'or qui sépare le lit de la salle
    P = [(-4.0, YB - .2), (-4.0, 2.5), (4.0, 2.5), (4.0, YB - .2)]
    for (xa, ya), (xb, yb) in zip(P[:-1], P[1:]):
        L = math.dist((xa, ya), (xb, yb)); n = int(L / .3); trou = ya == yb
        for k in range(n + 1): x, y = xa + (xb - xa) * k / n, ya + (yb - ya) * k / n; lathe(x, y, .16, [(.07, 0), (.045, .06), (.10, .24), (.05, .44), (.07, .5)], 'or_', 12)
        for z0, z1, e in ((0, .16, .14), (.66, .8, .15)): bx(min(xa, xb) - e, max(xa, xb) + e, min(ya, yb) - e, max(ya, yb) + e, z0, z1, 'blanc' if z0 == 0 else 'or_', .02)
        S['block'] += [(xa + (xb - xa) * k / n, ya + (yb - ya) * k / n, .3) for k in range(n + 1)]
    [bx(x - .22, x + .22, 2.28, 2.72, 0, 1.0, 'blanc', .03) for x in (-4.0, 4.0)]; [lathe(x, 2.5, 1.0, [(.14, 0), (.2, .1), (.1, .2), (.16, .4), (0, .55)], 'or_', 14) for x in (-4.0, 4.0)]
    for q in (-1, 1):   # les murs de côté : fenêtres (gauche), cheminée de marbre et glace (droite)
        with G.at(q * W, 0, 0, rz=-q * pi / 2):
            bx(-14, 14, 0, .2, 0, H, 'broc', 0); bx(-14, 14, -.1, .02, 0, 1.0, 'blanc', .02); bx(-14, 14, -.15, .02, 1.0, 1.12, 'or_', .02); bx(-14, 14, -.14, .02, 0, .2, 'mRouV', .02); semis(-9, 9, 1.2, H - .8, -.03, p=.8); corn(28, H - .3)
            if q < 0:
                for x in (-3.6, 1.2, 6.0): fen_nuit(x, .9, 2.0, 4.6, 'blanc', 'drapR'); bx(x - 1.5, x + 1.5, -.5, 0, 5.9, 6.3, 'or_', .04)
            else:
                x = -.6; bx(x - 1.4, x + 1.4, -.55, 0, 0, 1.45, 'mRouV', .04); bx(x - .85, x + .85, -.6, -.1, .1, 1.05, 'mNoi', .02); bx(x - 1.55, x + 1.55, -.68, 0, 1.45, 1.6, 'mBl', .03); [line((x + a, -.45, .22), (x - a * .5, -.4, .3), .07, 'noyer', 9) for a in (-.4, .4)]; [lathe(x + a, -.42, .28, [(0, 0), (.1, .08), (.07, .24), (0, .42)], 'fl', 9) for a in (-.22, 0, .22)]; lamp_light(x, -1.0, .6, None, 120, (1, .55, .2), .25); plate(arch(2.0, 3.0, n=18, x=x, z=1.85), -.1, -.05, 'miroir'); ring(2.0, 3.0, .14, -.2, 0, 'or_', x, 1.85, n=18); sculpture('buste', x, -.35, 1.6, 'bronzeA', .75, 0); [torchette for torchette in ()]
                for x in (-5.4, 3.6): toile(x, 3.6, 1.9, 2.5, ('jeune', 'dame2')[x > 0], -.06, .02)
                bx(3.0, 4.4, -.75, -.08, .85, .95, 'mVer2', .03); bx(3.05, 4.35, -.7, -.08, .5, .85, 'or_', .03); [tube([(a, -.65, .85), (a * 1.0 + .05, -.7, .45), (a, -.6, 0)], [.06, .07, .05], 'or_', 10) for a in (3.12, 4.28)]; lathe(3.7, -.4, .95, [(.12, 0), (.2, .12), (.22, .4), (.1, .56), (.13, .66)], 'bleuA', 20)
    S['block'] += [(W - .4, y, .7) for y in (-.2, .6, 1.4)] + [(W - .4, y, .6) for y in (-4.4, -3.7, -3.0)]
    for x, y in ((-6.3, 3.6), (6.3, 3.8), (-2.6, 1.6), (2.6, 1.6)): bx(x - .34, x + .34, y - .26, y + .26, .38, .5, 'drapR', .05); [tube([(x + a * .28, y + b * .2, .38), (x + a * .3, y + b * .22, .18), (x + a * .24, y + b * .17, 0)], [.03, .035, .02], 'or_', 7) for a in (-1, 1) for b in (-1, 1)]; S['block'].append((x, y, .4))
    quad((-W, -13, H - .08), (W, -13, H - .08), (W, YB, H - .08), (-W, YB, H - .08), 'plafB'); lamp_light(0, -1, H - 1.9, None, 200, (1, .8, .54), 1.5); E_._quad('lv_noces', [(-4.4, 2.6, H - .12), (4.4, 2.6, H - .12), (4.4, -4.6, H - .12), (-4.4, -4.6, H - .12)], .42); [bx(a, b, c, d, H - .2, H, 'or_', .03) for a, b, c, d in ((-4.6, 4.6, 2.6, 2.8), (-4.6, 4.6, -4.8, -4.6), (-4.6, -4.4, -4.8, 2.8), (4.4, 4.6, -4.8, 2.8), (-6.9, 6.9, 5.5, 5.62), (-6.9, -6.78, -8, 5.6), (6.78, 6.9, -8, 5.6))]; [lathe(x, y, H - .18, [(0, 0), (.2, .02), (.32, .06), (.36, .1)], 'or_', 20) for x in (-5.7, 5.7) for y in (-6, -1, 4)]
    bx(-3.4, 3.4, -4.8, .9, 0, .02, 'drapR', .008); bx(-3.2, 3.2, -4.6, .7, .018, .028, 'drapO', .003); bx(-3.05, 3.05, -4.45, .55, .024, .036, 'bleuA', .003); [slab([(rr * 1.3 * math.cos(t), -1.95 + rr * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)[:-1]], .034 + e, .042 + e, m) for rr, e, m in ((1.3, 0, 'drapO'), (1.24, .004, 'bleuA'))]; [slab([((.95 if k % 2 == 0 else .38) * math.cos(k * pi / 8) * 1.3, -1.95 + (.95 if k % 2 == 0 else .38) * math.sin(k * pi / 8)) for k in range(16)], .042, .05, 'drapO'), slab([(.3 * math.cos(t) * 1.3, -1.95 + .3 * math.sin(t)) for t in np.linspace(0, 2 * pi, 25)[:-1]], .05, .056, 'drapR')]; [slab([(x + q * .24 * math.cos(t) - 0, y + .2 * math.sin(t)) for t in np.arange(4) * pi / 2], .036, .044, 'drapO') for x in np.arange(-2.6, 2.7, .65) for y in (-4.1, .2) for q in (1,)]
    lustre(-3.6, -.6, 4.6, 1.15, 'L0', 560, 7.6); lustre(3.6, -.6, 4.6, 1.15, 'L1', 560, 7.6); torchere(-4.9, 1.6, 'L2', 2.0, 220); torchere(4.9, 1.6, 'L2', 2.0, 220); lamp_light(0, 1.4, 3.2, None, 260, (1, .76, .46), .6)
    S['walk'] += [[(-6.8, -6.0, 0), (6.8, -6.0, 0), (6.8, 5.4, 0), (-6.8, 5.4, 0)]]; S['pts'].update(start=[0, -3.6, 0], porteG=[-5.2, 5.4, 0], porteD=[5.2, 5.4, 0]); cam = dict(pos=(0, -13.2, 5.0), look=(0, 2.0, 2.75), fov=44); F_ = ('#8a4030', 16, 34, .08)
elif SALLE == 'chapelle':   # ================= la chapelle royale : pierre blanche, deux étages, l'orgue au-dessus de l'autel, la voûte peinte
    W, YB = 5.4, 21.0; H1, H2 = 5.4, 12.2; RV = W; arealight(0, -14, 9, 9, 330, (1, .86, .66), (0, 4, 2)); arealight(0, 6, 14.5, 8, 420, (.66, .76, 1), (0, 8, 0)); arealight(-9, 4, 8, 9, 300, (.6, .72, 1), (0, 6, 3)); arealight(9, 4, 8, 9, 300, (.6, .72, 1), (0, 6, 3))
    # le pavement de marbres de couleurs
    bx(-12, 12, -12, YB + 6, -.3, -.02, 'joint', 0); boxes([(i * 1.0 + .5, j * 1.0 + .5, -.03) for i in range(-9, 9) for j in range(-11, 22) if (i + j) % 2], (.985, .985, .06), 'solB', .006); boxes([(i * 1.0 + .5, j * 1.0 + .5, -.03) for i in range(-9, 9) for j in range(-11, 22) if not (i + j) % 2], (.985, .985, .06), 'solR', .006)
    for y in (-3.5, 3.0, 9.5): [slab([(rr * math.cos(t), y + rr * math.sin(t)) for t in np.linspace(0, 2 * pi, 49)[:-1]], e, e + .012, m) for rr, e, m in ((2.4, 0, 'mNoi'), (2.25, .006, 'mBl'), (1.7, .012, 'mVer2'), (1.55, .018, 'mBl'), (.95, .024, 'mRouV'))]; [slab([((1.5 if k % 2 == 0 else .6) * math.cos(k * pi / 8), y + (1.5 if k % 2 == 0 else .6) * math.sin(k * pi / 8)) for k in range(16)], .03, .038, 'mNoi')]
    YP = [-5.0 + 3.6 * k for k in range(8)]
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):
            X = lambda y: -s * y
            for k, y in enumerate(YP):   # piliers carrés du bas, colonnes corinthiennes du haut
                x = X(y); bx(x - .55, x + .55, -.35, .75, 0, H1 - .5, 'blanc', .04); bx(x - .65, x + .65, -.45, .85, 0, .45, 'blanc', .04); bx(x - .68, x + .68, -.48, .85, H1 - 1.0, H1 - .82, 'blanc', .03); bx(x - .34, x + .34, -.38, -.34, 1.0, 3.7, 'or_', .01); bx(x - .30, x + .30, -.40, -.34, 1.04, 3.66, 'blanc', .02); sculpture(('ange', 'ange_p')[k % 2], x, -.42, 1.7, 'blanc', .72, 0)
                lathe(x, .1, H1 + .2, [(.42, 0), (.42, .16), (.33, .26), (.32, 2.6), (.27, 5.0)], 'blanc', 26); lathe(x, .1, H1 + 5.2, [(.28, 0), (.33, .06), (.28, .12), (.32, .42), (.46, .72), (.48, .8)], 'or_', 22); [tube([(x + .3 * math.cos(a), .1 + .3 * math.sin(a), H1 + 5.35), (x + .42 * math.cos(a), .1 + .42 * math.sin(a), H1 + 5.75), (x + .52 * math.cos(a), .1 + .52 * math.sin(a), H1 + 5.9)], [.07, .06, .02], 'or_', 6) for a in np.arange(8) * pi / 4]
                if k < 7:   # arcades, balcon, grandes baies au fond
                    xm = X(y + 1.8); aw = 2.5
                    for q in (-1, 1): Q = [(xm + q * aw / 2 * math.cos(a), 3.25 + aw / 2 * math.sin(a)) for a in np.linspace(0, pi / 2, 12)] + [(xm, H1 - .2), (xm + q * aw / 2, H1 - .2)]; plate(Q if q > 0 else Q[::-1], -.2, .6, 'blanc')
                    ring(aw, 4.5, .2, -.32, -.1, 'blanc', xm, 0, n=17); ring(aw + .4, 4.7, .05, -.35, -.1, 'or_', xm, 0, n=17); ball(xm, -.36, 4.62, .2, 'or_', (.9, .5, 1.2)); balustre([(xm - 1.45, .0, H1 + .2), (xm + 1.45, .0, H1 + .2)], .95, 'blanc', .26); bx(xm - 1.5, xm + 1.5, -.08, .1, H1 + 1.12, H1 + 1.22, 'mRouV', .02)
                    plate(arch(2.1, 5.0, n=16, x=xm, z=H1 + .9), 3.2, 3.25, 'verrN'); ring(2.1, 5.0, .2, 3.05, 3.3, 'blanc', xm, H1 + .9, n=16); [bx(xm + a - .03, xm + a + .03, 3.12, 3.2, H1 + .9, H1 + 5.4, 'or_', 0) for a in (-.5, 0, .5)]; [bx(xm - 1.0, xm + 1.0, 3.12, 3.2, z, z + .05, 'or_', 0) for z in np.arange(H1 + 1.6, H1 + 5.2, .8)]
                    plate(arch(1.5, 3.2, n=12, x=xm, z=.9), 3.2, 3.25, 'verrN'); ring(1.5, 3.2, .16, 3.05, 3.3, 'blanc', xm, .9, n=12)
            bx(-30, 30, 3.25, 3.5, 0, 14, 'blanc', 0); bx(-30, 30, -.5, 3.3, H1 - .25, H1 + .2, 'blanc', .03); bx(-30, 30, -.56, -.4, H1 + .0, H1 + .12, 'or_', .01); boxes([(x, -.5, H1 - .16) for x in np.arange(-18, 12, .3)], (.12, .14, .12), 'or_', .01)
            for z0, z1, d, m in ((0, .3, -.2, 'blanc'), (.3, .7, -.12, 'blanc'), (.7, .8, -.3, 'or_'), (.8, 1.0, -.45, 'blanc')): bx(-30, 30, d, 3.3, H1 + 6.0 + z0, H1 + 6.0 + z1, m, .02)
            boxes([(x, -.3, H1 + 6.62) for x in np.arange(-18, 12, .34)], (.14, .2, .14), 'or_', .01)
        for k in (0, 2, 4): torchere(s * (W - 1.1), YP[k] + 1.8 if k else YP[0] + .2, ('L0', 'L1', 'L2')[k // 2], 2.1, 260 if k else 150)
    # la voûte : grandes toiles dans leurs cadres d'or
    ZV = H1 + 7.0; Tv = np.linspace(0, pi, 25); arc = lambda a, f=1.0: (RV * f * math.cos(a), ZV + RV * .78 * f * math.sin(a))
    for a, b in zip(Tv[:-1], Tv[1:]): (xa, za), (xb, zb) = arc(a), arc(b); quad((xa, -14, za), (xb, -14, zb), (xb, YB, zb), (xa, YB, za), 'blanc')
    _g = _s0 = open('/home/claude/sr/louvre_int.py').read(); _g = _g[_g.index("    def fresque("):]; _g = _g[:_g.index("\n    for ")]; exec('\n'.join(l[4:] for l in _g.split('\n')))
    NMF = ('assomption', 'archange', 'couronne', 'visitation', 'descente')
    for k, y in enumerate(np.arange(-8, YB - 2, 5.6)): fresque(.30 * pi, .70 * pi, y + .3, y + 5.2, NMF[k % 5], .5); [fresque(a, b, y + .8, y + 4.6, NMF[(k + 2 + j) % 5], .42) for j, (a, b) in enumerate(((.07 * pi, .26 * pi), (.74 * pi, .93 * pi)))]; tube([(arc(a, .985)[0], y, arc(a, .985)[1]) for a in Tv], .14, 'or_', 8)
    # l'abside : l'autel d'or, la gloire rayonnante, et l'orgue au-dessus
    with G.at(0, YB, 0):
        bx(-W - 1, W + 1, 0, .4, 0, 19, 'blanc', 0); [bx(-W + .2 + k * .0, W - .2, -3.4 + k * .45, 0, k * .16, (k + 1) * .16, 'mBl', .02) for k in range(4)]; bx(-1.8, 1.8, -1.5, -.5, .64, 1.75, 'mVer2', .04); bx(-2.0, 2.0, -1.65, -.45, 1.75, 1.9, 'mBl', .03); panneau(-1.5, 1.5, .8, 1.62, -1.5, 'or_'); [(lathe(x, -.95, 1.9, [(.13, 0), (.05, .1), (.07, .3), (.035, .5), (.035, .95), (.09, 1.0)], 'or_', 12), cyl(x, -.95, 2.9, .03, .35, 'cire', 8), lathe(x, -.95, 3.27, [(0, 0), (.03, .04), (.02, .09), (0, .16)], 'fl', 8)) for x in (-1.6, -1.1, -.6, .6, 1.1, 1.6)]; line((0, -.95, 1.9), (0, -.95, 3.5), .035, 'or_', 6); line((-.32, -.95, 3.1), (.32, -.95, 3.1), .035, 'or_', 6)
        [tube([(.5 * math.cos(a), -.35, 4.0 + .5 * math.sin(a)), (L_ * math.cos(a), -.2, 4.0 + L_ * math.sin(a))], [.07, .015], 'or_', 6) for i, a in enumerate(np.arange(36) * pi / 18) for L_ in ((1.75, 1.35)[i % 2],)]; ball(0, -.35, 4.0, .42, 'or_', (1, .4, 1)); [sculpture('ange_p', q * 1.35, -.6, 3.1, 'or_', .85, -q * .4) for q in (-1, 1)]; lamp_light(0, -2.6, 3.6, None, 520, (1, .76, .44), .5)
        bx(-W, W, -1.6, 0, H1 - .2, H1 + .2, 'blanc', .03); balustre([(-W, -1.5, H1 + .2), (W, -1.5, H1 + .2)], .95, 'or_', .3)
        bx(-2.6, 2.6, -1.0, 0, H1 + .2, H1 + 2.0, 'blanc', .04); [panneau(x - .75, x + .75, H1 + .45, H1 + 1.8, -1.0) for x in (-1.7, 0, 1.7)]; bx(-2.8, 2.8, -1.15, 0, H1 + 2.0, H1 + 2.18, 'or_', .03)
        for c, w_, h_ in ((-2.05, .9, 3.6), (0, 1.5, 4.2), (2.05, .9, 3.6), (-1.15, .7, 2.5), (1.15, .7, 2.5)):
            n = int(w_ / .125); [lathe(c - w_ / 2 + (i + .5) * w_ / n, -.62 - .18 * math.cos((i + .5 - n / 2) / n * pi), H1 + 2.2, [(.012, 0), (.05, .22), (.05, h_ * (.72 + .28 * math.cos((i + .5 - n / 2) / n * pi * .9)))], 'laiton', 12) for i in range(n)]; bx(c - w_ / 2 - .08, c + w_ / 2 + .08, -.9, -.3, H1 + 2.2 + h_ * 1.02, H1 + 2.2 + h_ * 1.02 + .24, 'or_', .04)
        [sculpture('ange', q * 2.05, -.6, H1 + 6.1, 'or_', .75, 0) for q in (-1, 1)]; sculpture('victoire', 0, -.6, H1 + 6.7, 'or_', .8, 0); lamp_light(0, -3.4, H1 + 3.6, None, 700, (1, .78, .5), .8); [lamp_light(q * 3.4, -3.0, H1 + 3, None, 300, (1, .78, .5), .5) for q in (-1, 1)]
    lustre(0, 2.0, 7.2, 1.5, 'L1', 520, 16.0); lustre(0, 9.5, 7.4, 1.4, None, 520, 16.0)
    for y in (-1.6, .2, 5.0, 6.8):   # les prie-Dieu et bancs de velours
        for q in (-1, 1): banquette(q * 2.9, y, 1.7, .5)
    bx(-.9, .9, -8, YB - 3.4, .036, .05, 'velours', .004); [bx(*sorted((q * .78, q * .84)), -8, YB - 3.4, .048, .054, 'or_', 0) for q in (-1, 1)]
    S['walk'] += [[(-4.2, -6.4, 0), (4.2, -6.4, 0), (4.2, 15.5, 0), (-4.2, 15.5, 0)]]; S['pts'].update(start=[0, -4.6, 0]); cam = dict(pos=(0, -17.4, 6.6), look=(0, 6, 6.6), fov=50); F_ = ('#7a6a70', 30, 80, .10)
else:   # ================= la galerie des Batailles : la plus grande salle du château, ses verrières, ses toiles immenses, ses bustes
    W, HM, YB = 7.2, 7.6, 62; arealight(0, -14, 9, 8, 260, (1, .84, .62), (0, 2, 1)); [arealight(0, y, 13.5, 7, 360, (.58, .72, 1), (0, y, 0)) for y in (2, 15, 28, 41)]; hongrie(-W, W, -10, 26, 1.25, .2); bx(-W, W, 26, YB, -.08, 0, 'parq', 0)
    AR.update(bat1=1.58, bat2=1.58, bat3=1.58); NM = ('bat1', 'bat2', 'bat3'); YC_ = (11.5, 23.9, 36.3, 48.7); PV = 6.2
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):
            X = lambda y: -s * y
            bx(-70, 20, .02, .3, 0, HM, 'brunM', 0) if s > 0 else bx(-20, 70, .02, .3, 0, HM, 'brunM', 0); bx(-70, 70, -.12, .03, 0, 1.0, 'mVer2', .02); bx(-70, 70, -.18, .03, 1.0, 1.14, 'mBl', .02); bx(-70, 70, -.18, .03, 0, .2, 'mRouV', .02)
            for z0, z1, d, m in ((-.9, -.75, .14, 'or_'), (-.75, -.3, .1, 'blanc'), (-.3, -.14, .3, 'or_'), (-.14, .1, .5, 'blanc'), (.1, .24, .62, 'or_')): bx(-70, 70, -d, .05, HM + z0, HM + z1, m, .02)
            boxes([(x, -.26, HM - .22) for x in np.arange(-34, 34, .34)], (.14, .3, .14), 'or_', .015)
            for k in range(9):
                y = -4.0 + k * PV; x = X(y); n_ = NM[(k + (s > 0)) % 3]; h = 2.95; toile(x, 3.95, 4.6, h, n_, -.06, .03, .42, .24)
                x2 = X(y + PV / 2); bx(x2 - .24, x2 + .24, -.10, .03, 0, HM - .9, 'mRouV', .02); bx(x2 - .30, x2 + .30, -.16, .03, 0, .5, 'mBl', .02); bx(x2 - .30, x2 + .30, -.16, .03, HM - 1.35, HM - .9, 'or_', .03)   # pilastres plats et étroits : les toiles restent entières
                if k < 6: socle(s * (W - .85), y + PV / 2, .56, 1.45, 'mNoi'); sculpture('buste', s * (W - .85), y + PV / 2, 1.45, ('mBl', 'bronzeA')[k % 2], 1.15, -s * pi / 2)
    # les colonnes accouplées qui coupent la galerie, leurs arcs
    for yc in YC_:
        for s in (-1, 1): [colonne(s * (W - q), yc, .30, HM - .1, 'mRouV') for q in (.62, 1.5)]; bx(*sorted((s * (W - 2.05), s * W)), yc - .5, yc + .5, HM - .1, HM + .5, 'blanc', .03); bx(*sorted((s * (W - 2.1), s * W)), yc - .56, yc + .56, HM + .5, HM + .66, 'or_', .02)
        T = np.linspace(0, pi, 25); R1 = W - 1.85
        for y in (yc - .5, yc + .5): tube([(R1 * math.cos(t), y, HM + .6 + R1 * .64 * math.sin(t)) for t in T], .12, 'or_', 8)
        for a, b in zip(T[:-1], T[1:]): quad((R1 * math.cos(a), yc - .5, HM + .6 + R1 * .64 * math.sin(a)), (R1 * math.cos(b), yc - .5, HM + .6 + R1 * .64 * math.sin(b)), (R1 * math.cos(b), yc + .5, HM + .6 + R1 * .64 * math.sin(b)), (R1 * math.cos(a), yc + .5, HM + .6 + R1 * .64 * math.sin(a)), 'blanc')
        sculpture('victoire', 0, yc - .7, HM + .6 + R1 * .64 - .3, 'or_', .8, 0)
    # la voûte à caissons et sa verrière
    RV = W; Tv = np.linspace(0, pi, 25); arc = lambda a, f=1.0: (RV * f * math.cos(a), HM + .2 + 4.2 * f * math.sin(a))
    for a, b in zip(Tv[:-1], Tv[1:]):
        (xa, za), (xb, zb) = arc(a), arc(b); m = 'verrN' if .36 * pi < (a + b) / 2 < .64 * pi else 'plafB'; quad((xa, -12, za), (xb, -12, zb), (xb, YB, zb), (xa, YB, za), m)
    for a in np.linspace(.06 * pi, .94 * pi, 15): (x, z) = arc(a, .992); line((x, -12, z), (x, YB, z), .07 if .3 * pi < a < .7 * pi else .05, 'or_', 7)
    for y in np.arange(-9, YB, 1.55): tube([(arc(a, .992)[0], y, arc(a, .992)[1]) for a in Tv], .05, 'or_', 6)
    [ball(arc(a, .985)[0], y + .78, arc(a, .985)[1], .11, 'or_', (1, 1, .6)) for y in np.arange(-3, 28, 1.55) for a in ((np.linspace(.06 * pi, .94 * pi, 15)[:-1] + np.linspace(.06 * pi, .94 * pi, 15)[1:]) / 2) if not .34 * pi < a < .66 * pi]
    bx(-W, W, YB, YB + .3, 0, 13, 'brunM', 0)
    with G.at(0, YB, 0): toile(0, 4.6, 8.4, 5.3, 'bat3', -.06, .0, .5, .3)
    for y in (-1.5, 4.7, 16.5, 23): banquette(0, y, 2.4, .9)
    for k, y in enumerate((1.6, 7.8)): [torchere(s * (W - 2.2), y, ('L0', 'L1')[k], 2.1, 260) for s in (-1, 1)]
    [torchere(s * (W - 2.2), 19.5, 'L2', 2.1, 300) for s in (-1, 1)]; lustre(0, 6.0, 7.0, 1.3, 'L0', 420, 11.5); lustre(0, 17.5, 7.0, 1.3, 'L1', 420, 11.5); lustre(0, 30.5, 7.0, 1.3, None, 420, 11.5)
    S['walk'] += [[(-5.6, -6.4, 0), (5.6, -6.4, 0), (5.6, 13.0, 0), (-5.6, 13.0, 0)]]; S['pts'].update(start=[0, -4.8, 0]); cam = dict(pos=(0, -16.4, 5.4), look=(0, 6, 4.5), fov=46); F_ = ('#6a5444', 30, 150, .2, 0)
[setattr(o_, 'visible_glossy', False) for o_ in bpy.data.objects if o_.type == 'LIGHT' and o_.data.type != 'AREA']
go(SALLE, cam, ['L0', 'L1', 'L2'], fog=F_)
