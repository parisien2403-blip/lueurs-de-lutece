from hopital import *; from deco import *; from hopital import vitrine as _vit
# le musée du Louvre, la nuit, en 1889 : la salle des antiques, le Salon Carré, la Grande Galerie, la galerie d'Apollon ; éclairé aux torchères et à la lune des verrières
V = [a for a in sys.argv if a in ('antiques', 'carre', 'grande', 'apollon', 'glaces')][0]; K = ('antiques', 'carre', 'grande', 'apollon', 'glaces').index(V); reset(171 + K); std(); lampmat(); mats_h(); matieres_h(); S = G.sem; import ens as E_
sky('#0c1230', '#141c40', '#1c2450', strength=.12, clouds=('#000000', 0))
M('noyer', '#5a3420', '#361c10'); M('chene', '#a87a48', '#7a5430'); M('noirM', '#26221f', '#14110f', scale=2, bump=.05, var=.12, rough=.22); M('brunM', '#6a3a24', '#4c2616', scale=1.4, bump=.12, var=.07, rough=.85); M('vertM', '#4c6650', '#34493a', scale=1.4, bump=.12, var=.07, rough=.85); M('bleuA', '#2b4c86', '#1a3260', scale=1.2, bump=.06, var=.22, rough=.6); M('bronzeA', '#3a3026', '#1e1812', metal=.85, rough=.32, scale=2, bump=.06, var=.2); M('stuc', '#efe6d2', '#d6c8a8', scale=1.4, bump=.06, var=.07, rough=.6)
marbre('mGris', '#d8d2c8', '#a8a29c', '#6e6a6c', .16); marbre('mRou', '#8e3a30', '#6a2620', '#d8a898', .15); marbre('mBl', '#eee6d8', '#d2c6b4', '#b0a290', .2); marbre('solB', '#e2d8c6', '#c4b69e', '#a4947c', .52); marbre('solR', '#8e3a30', '#6a2620', '#c89484', .52); marbre('mVert', '#3e6650', '#234434', '#8fb89a', .15); M('statM', '#e8dfcc', '#c6b99e', scale=1.2, bump=.05, var=.1, rough=.42); M('granR', '#a8645a', '#7c443c', scale=9, bump=.1, var=.35, rough=.35)
Glow('verrN', '#33508e', 1.15, .5, '#5a7cc0'); Glow('fl', '#ffc060', 15, .2, '#fff0c0'); Glow('gemR', '#ff3048', 2.4, .3, '#ff8a90'); Glow('gemB', '#4a7cff', 2.4, .3, '#a8c4ff'); Glow('gemV', '#38d08a', 2.2, .3, '#a0ffd0'); Glow('gemD', '#f4faff', 5, .2, '#ffffff'); M('verreC', '#dfeef0', '#c8dcdf', rough=.03, bump=0, var=.02)
def toile(x, z, w, h, nom, y=-.05, inc=.05, gl=.34, t=None):
    """tableau dans un large cadre doré sculpté, penché vers la salle"""
    t = t or min(.26, .07 + .05 * max(w, h)); 
    with G.at(x, y, z - h / 2, rx=inc):
        for k, (e0, e1, d, m) in enumerate(((t, t * .62, .1, 'or_'), (t * .62, t * .28, .15, 'or_'), (t * .28, 0, .07, 'or_'))):
            for a, b, c, d_ in ((-w / 2 - e0, w / 2 + e0, -e0, -e1), (-w / 2 - e0, w / 2 + e0, h + e1, h + e0), (-w / 2 - e0, -w / 2 - e1, -e1, h + e1), (w / 2 + e1, w / 2 + e0, -e1, h + e1)): bx(a, b, -d, .02, c, d_, m, .012)
        n = max(5, int((w + 2 * t) / .17)); nh = max(5, int((h + 2 * t) / .17)); C = [(q, -.16, zz) for q in np.linspace(-w / 2 - t * .45, w / 2 + t * .45, n) for zz in (-t * .45, h + t * .45)] + [(xx, -.16, q) for q in np.linspace(-t * .45, h + t * .45, nh) for xx in (-w / 2 - t * .45, w / 2 + t * .45)]; blobs(C, .055, 'or_')
        if max(w, h) > 1.3: [box(a * (w / 2 + t * .5), -.13, b, t * 1.25, .12, t * 1.25, 'or_', .05) for a in (-1, 1) for b in (-t * .5, h + t * .5)]
        E_._quad('lv_' + nom, [(-w / 2, -.045, 0), (w / 2, -.045, 0), (w / 2, -.045, h), (-w / 2, -.045, h)], gl)
AR = dict(noces=1.72, assomption=.6, visitation=.8, jeune=.75, famille=.75, archange=.55, descente=.66, triptyque=1.2, paysage=1.0, couronne=.8, galerie=1.34, portrait=.5, salon=1.5, dame1=.75, dame2=.7)
def pan(L):   # (x, centre z, hauteur, nom)
    for x, z, h, nom in L: toile(x, z, h * AR[nom], h, nom)
def torchere(x, y, name=None, h=2.1, E=300, n=5):
    """candélabre de bronze doré à bougies, sur pied à griffes"""
    lathe(x, y, 0, [(.34, 0), (.34, .08), (.2, .16), (.12, .3), (.07, .45), (.1, .6), (.06, .75), (.055, h - .5), (.12, h - .4), (.05, h - .25), (.1, h - .1), (.03, h)], 'or_', 20); [ball(x + .3 * math.cos(a), y + .3 * math.sin(a), .06, .08, 'or_') for a in (.5, 2.6, 4.7)]
    for k in range(n):
        a = k * 2 * pi / n; X, Y = x + .34 * math.cos(a), y + .34 * math.sin(a); tube([(x, y, h - .3), (x + .2 * math.cos(a), y + .2 * math.sin(a), h - .36), (X, Y, h - .12)], .02, 'or_', 7); lathe(X, Y, h - .12, [(.03, 0), (.075, .03), (.05, .05)], 'or_', 12); cyl(X, Y, h - .08, .025, .22, 'cire', 9); lathe(X, Y, h + .14, [(0, 0), (.026, .035), (.018, .08), (0, .14)], 'fl', 9)
    lamp_light(x, y, h + .25, name, E, (1, .66, .33), .2); S['block'].append((x, y, .42))
def barriere(P):
    for a, b in zip(P[:-1], P[1:]):
        L = math.dist(a, b); n = max(1, int(L / 1.5))
        for k in range(n + 1): X, Y = a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n; lathe(X, Y, 0, [(.09, 0), (.09, .03), (.025, .06), (.022, .72), (.045, .76), (0, .84)], 'or_', 12)
        for k in range(n): p, q = np.array(a) + (np.array(b) - a) * k / n, np.array(a) + (np.array(b) - a) * (k + 1) / n; tube([(*(p + (q - p) * t), .72 - .14 * math.sin(pi * t)) for t in np.linspace(0, 1, 9)], .028, 'velours', 8)
def banquette(x, y, w=2.0, d=.62, rz=0):
    with G.at(x, y, 0, rz=rz): bx(-w / 2, w / 2, -d / 2, d / 2, .32, .5, 'velours', .07); bx(-w / 2 - .02, w / 2 + .02, -d / 2 - .02, d / 2 + .02, .24, .34, 'noirM', .02); [lathe(a * (w / 2 - .12), b * (d / 2 - .1), 0, [(.05, 0), (.035, .06), (.06, .2), (.05, .26)], 'noirM', 12) for a in (-1, 1) for b in (-1, 1)]; [ball(q, -d / 2 - .01, .37, .02, 'or_') for q in np.arange(-w / 2 + .06, w / 2, .1)]
    S['block'].append((x, y, .75))
def chevalet_g(x, y, rz=0, nom='assomption', h=1.7, face=True):
    """le grand chevalet d'un copiste, sa toile, sa boîte à couleurs, son tabouret"""
    with G.at(x, y, 0, rz=rz):
        w = h * AR[nom]
        for q in (-1, 1): bx(q * .42 - .04, q * .42 + .04, -.04, .04, 0, h + 1.0, 'noyer', .015); bx(q * .42 - .05, q * .42 + .05, -.5, .5, .0, .1, 'noyer', .02)
        for zz in (.35, .8, h + .85): bx(-.46, .46, -.03, .05, zz, zz + .08, 'noyer', .01)
        bx(-.6, .6, -.2, .05, .74, .8, 'noyer', .01)
        with G.at(0, -.1, .82, rx=.08): bx(-w / 2, w / 2, -.02, .02, 0, h, 'lin', .006); face and E_._quad('lv_' + nom, [(-w / 2 + .03, -.03, .03), (w / 2 - .03, -.03, .03), (w / 2 - .03, -.03, h - .03), (-w / 2 + .03, -.03, h - .03)], .3)
        lathe(1.05, -.5, 0, [(.2, .5), (.21, .52), (.21, .55), (0, .56)], 'noyer', 18); [line((1.05 + .16 * math.cos(a), -.5 + .16 * math.sin(a), .5), (1.05 + .2 * math.cos(a), -.5 + .2 * math.sin(a), 0), .018, 'noyer', 6) for a in (.4, 2, 3.5, 5.1)]
        bx(.9, 1.25, -.62, -.4, .56, .62, 'chene' if 'chene' in MATS else 'noyer', .008); [ball(.95 + .06 * k, -.5, .63, .022, ('gemR', 'bleuA', 'or_', 'stuc', 'vertM')[k]) for k in range(5)]
    c, s = math.cos(rz), math.sin(rz); S['block'] += [(x, y, .65), (x + 1.05 * c + .5 * s, y + 1.05 * s - .5 * c, .35)]
def socle(x, y, w, h, m='mRou', d=None):
    d = d or w; bx(x - w / 2, x + w / 2, y - d / 2, y + d / 2, .1, h - .08, m, .02); bx(x - w / 2 - .07, x + w / 2 + .07, y - d / 2 - .07, y + d / 2 + .07, 0, .14, 'mBl', .03); bx(x - w / 2 - .06, x + w / 2 + .06, y - d / 2 - .06, y + d / 2 + .06, h - .1, h, 'mBl', .03); S['block'].append((x, y, max(w, d) * .62))
def colonne(x, y, r, h, m='mGris', z=0, cor=True, base=1.0):
    """colonne de marbre, base et chapiteau corinthien dorés, sur piédestal"""
    bx(x - r * 1.6, x + r * 1.6, y - r * 1.6, y + r * 1.6, z, z + base, 'mRou', .03); bx(x - r * 1.75, x + r * 1.75, y - r * 1.75, y + r * 1.75, z, z + .16, 'mBl', .03); bx(x - r * 1.72, x + r * 1.72, y - r * 1.72, y + r * 1.72, z + base - .1, z + base, 'mBl', .03); z0 = z + base; H = h - base
    lathe(x, y, z0, [(r * 1.4, 0), (r * 1.42, r * .25), (r * 1.15, r * .4), (r * 1.25, r * .6), (r * 1.02, r * .75)], 'or_', 28); lathe(x, y, z0 + r * .75, [(r, 0), (r * .99, H * .35), (r * .86, H - r * 3.0)], m, 32)
    zc = z + h - r * 2.3; lathe(x, y, zc, [(r * .86, 0), (r * .95, r * .1), (r * .84, r * .2), (r * .95, r * 1.2), (r * 1.3, r * 2.0), (r * 1.25, r * 2.05)], 'or_', 24); bx(x - r * 1.35, x + r * 1.35, y - r * 1.35, y + r * 1.35, zc + r * 2.0, z + h, 'or_', .02)
    for q, (n, zz, R0, L) in enumerate(((8, .2, .9, .85), (8, .75, .95, .9))):
        for k in range(n): a = (k + q * .5) * 2 * pi / n; c, s = math.cos(a), math.sin(a); tube([(x + r * R0 * c, y + r * R0 * s, zc + r * zz), (x + r * (R0 + .2) * c, y + r * (R0 + .2) * s, zc + r * (zz + L * .6)), (x + r * (R0 + .5) * c, y + r * (R0 + .5) * s, zc + r * (zz + L)), (x + r * (R0 + .52) * c, y + r * (R0 + .52) * s, zc + r * (zz + L * .75))], [r * .2, r * .22, r * .13, r * .04], 'or_', 7)
def porte_n(x, w=2.0, h=3.4, vide=True, y=0):
    """grande porte de marbre noir du Salon Carré, à crossettes"""
    for q in (-1, 1): bx(x + q * (w / 2 + .2) - .22, x + q * (w / 2 + .2) + .22, y - .22, y + .06, 0, h + .1, 'noirM', .03); bx(x + q * (w / 2 + .2) - .12, x + q * (w / 2 + .2) + .12, y - .28, y - .2, .5, h - .2, 'noirM', .03); bx(x + q * (w / 2 + .24) - .3, x + q * (w / 2 + .24) + .3, y - .3, y + .06, 0, .4, 'noirM', .03); lathe(x + q * (w / 2 + .3), y - .24, h + .15, [(0, 0), (.2, .06), (.24, .2), (.1, .36), (0, .4)], 'noirM', 14)
    bx(x - w / 2 - .5, x + w / 2 + .5, y - .26, y + .06, h, h + .42, 'noirM', .04); bx(x - w / 2 - .64, x + w / 2 + .64, y - .42, y + .06, h + .42, h + .6, 'noirM', .04); boxes([(q, y - .34, h + .36) for q in np.arange(x - w / 2 - .4, x + w / 2 + .45, .18)], (.09, .12, .1), 'noirM', .01)
    if vide: bx(x - w / 2, x + w / 2, y - .02, y + .0, 0, h, 'noirM', 0)

if V == 'carre':
    arealight(0, -13, 9, 8, 240, (1, .84, .62), (0, 2, 2)); arealight(0, 1, 13.2, 6, 520, (.55, .68, 1), (0, 2, 0)); arealight(2, -3, 8, 6, 130, (1, .8, .56), (0, 3, 1)); W, YB_ = 10.6, 7.2; HM = 7.6
    hongrie(-W, W, -10, YB_, 1.2, .19)
    for x in np.arange(-W + 1.2, W, 2.4):   # les étoiles de bois sombre incrustées
        for y in np.arange(-8.4, 7, 2.3): slab([((.17 if k % 2 == 0 else .07) * math.cos(k * pi / 8) + x, (.17 if k % 2 == 0 else .07) * math.sin(k * pi / 8) + y) for k in range(16)], .004, .012, 'noirM')
    def mur(w, trous=()):
        xs = [-w / 2] + [v for t in trous for v in (t[0] - t[1] / 2, t[0] + t[1] / 2)] + [w / 2]
        for a, b in zip(xs[::2], xs[1::2]):
            bx(a, b, 0, .3, 0, HM, 'brunM', .02); bx(a, b, -.14, .02, 0, 1.0, 'noirM', .02); bx(a, b, -.24, .02, 1.0, 1.12, 'noirM', .03); bx(a, b, -.24, .02, 0, .2, 'noirM', .03); n = max(1, int((b - a) / 1.1)); [bx(a + (b - a) * (q + .12) / n, a + (b - a) * (q + .88) / n, -.18, -.1, .32, .88, 'noirM', .03) for q in range(n)]
        for t in trous: bx(t[0] - t[1] / 2, t[0] + t[1] / 2, 0, .3, t[2], HM, 'brunM', .02)
        # la frise d'or à cartouches, la corniche
        bx(-w / 2, w / 2, -.12, .1, HM, HM + .14, 'or_', .03); bx(-w / 2, w / 2, -.04, .1, HM + .14, HM + 1.35, 'stuc', .02); n = int(w / 1.5)
        for q in range(n + 1): x = -w / 2 + q * w / n; bx(x - .13, x + .13, -.14, .04, HM + .14, HM + 1.35, 'or_', .03); bx(x - .08, x + .08, -.18, -.1, HM + .3, HM + 1.2, 'stuc', .02)
        for q in range(n):
            x = -w / 2 + (q + .5) * w / n; bx(x - w / n * .36, x + w / n * .36, -.08, .0, HM + .3, HM + 1.2, 'or_', .02); bx(x - w / n * .26, x + w / n * .26, -.12, -.05, HM + .56, HM + .94, 'bleuA' if q % 3 != 1 else 'mBl', .03)
            if q % 3 == 1: plate([(x + .34 * math.cos(a), HM + .75 + .46 * math.sin(a)) for a in np.linspace(0, 2 * pi, 25)[:-1]], -.18, -.08, 'or_'); plate([(x + .24 * math.cos(a), HM + .75 + .36 * math.sin(a)) for a in np.linspace(0, 2 * pi, 25)[:-1]], -.21, -.16, 'mBl')
        bx(-w / 2, w / 2, -.4, .1, HM + 1.35, HM + 1.55, 'stuc', .04); bx(-w / 2, w / 2, -.55, .1, HM + 1.55, HM + 1.72, 'or_', .03); boxes([(x, -.42, HM + 1.44) for x in np.arange(-w / 2 + .1, w / 2, .24)], (.12, .16, .14), 'or_', .02)
    def voute(w, lg):   # la gorge bleue et or qui monte vers la verrière
        U = np.linspace(0, 1, 11); P = [(-3.9 * (1 - math.cos(u * pi / 2)) ** .95, HM + 1.7 + 3.2 * math.sin(u * pi / 2) ** .95) for u in U]; w1 = lambda y: w / 2 + y
        for (ya, za), (yb, zb) in zip(P[:-1], P[1:]): quad((-w1(ya), ya, za), (w1(ya), ya, za), (w1(yb), yb, zb), (-w1(yb), yb, zb), 'bleuA')
        n = lg
        for q in range(n + 1):
            f = -1 + 2 * q / n; tube([(f * w1(y), y - .04, z - .02) for y, z in P], .11, 'or_', 8); tube([(f * w1(y) + .16, y - .05, z - .03) for y, z in P], .035, 'or_', 6); tube([(f * w1(y) - .16, y - .05, z - .03) for y, z in P], .035, 'or_', 6)
        for i in (3, 7): y, z = P[i]; tube([(-w1(y), y - .05, z), (w1(y), y - .05, z)], .08, 'or_', 8)
        for q in range(n):
            f = -1 + 2 * (q + .5) / n; y, z = P[5]; X = f * w1(y); r = .62 if q % 2 else .5; N_ = (0, -.72, -.69)
            with G.at(X, y - .06, z - .04, rx=pi / 4 + .02): lathe(0, 0, -.12, [(r, 0), (r + .08, .05), (r + .02, .14), (r - .08, .12)], 'or_', 28, cap=False); lathe(0, 0, -.08, [(0, .02), (r * .9, .06)], 'mBl', 28); [ball((r + .16) * math.cos(a), (r + .16) * math.sin(a), 0, .06, 'or_') for a in np.arange(12) * pi / 6]
            y, z = P[1]; X = f * w1(y); [tube([(X + a * w / n * .42, y - .1, z + .5), (X + a * w / n * .2, y - .2, z + .22), (X, y - .22, z + .14)], .06, 'or_', 7) for a in (-1, 1)]; [(lathe(X + a * .62, -.62, HM + 1.6, [(.1, -.3), (.3, 0), (.34, .12), (.3, .16)], 'or_', 16), sculpture('ange', X + a * .62, -.62, HM + 1.76, 'stuc', .86, a * .25)) for a in ((-1, 1) if q % 2 == 0 else ())]
    with G.at(0, YB_, 0):
        mur(2 * W, [(-5.9, 2.2, 3.4)]); porte_n(-5.9, 2.2, 3.4, False); voute(2 * W, 7)
        pan([(-8.9, 2.55, 1.7, 'jeune'), (-8.9, 5.35, 2.7, 'archange'), (-6.0, 5.75, 2.5, 'galerie'), (-1.9, 5.05, 4.3, 'descente'), (-3.05, 1.9, 1.0, 'dame1'), (-1.9, 1.9, 1.05, 'famille'), (-.75, 1.9, 1.0, 'dame2'), (1.55, 5.95, 2.2, 'triptyque'), (1.4, 3.05, 2.6, 'couronne'), (4.15, 5.05, 3.9, 'archange'), (4.1, 1.95, 1.25, 'paysage'), (6.4, 5.9, 2.2, 'visitation'), (6.3, 3.0, 2.6, 'paysage'), (8.9, 5.0, 3.8, 'assomption'), (8.9, 1.95, 1.2, 'jeune')])
        banquette(-1.8, -.75, 3.6); banquette(4.2, -.75, 3.0); banquette(8.4, -.75, 2.2)
        # derrière la porte : la Grande Galerie qui file au loin
        with G.at(-5.9, 0, 0):
            bx(-2.2, 2.2, .3, 26, -.2, 0, 'parq', 0); bx(-2.3, -2.1, .3, 26, 0, 7, 'stuc', 0); bx(2.1, 2.3, .3, 26, 0, 7, 'stuc', 0); bx(-2.3, 2.3, 25.6, 26, 0, 7, 'stuc', 0); bx(-2.3, 2.3, .3, 26, 6.4, 6.6, 'verrN', 0)
            for y in (3, 8, 13, 18, 23): ring(3.0, 4.4, 1.0, y - .25, y + .25, 'mBl', 0, 0, n=14); [lathe(q * 1.62, y - .35, 0, [(.2, 0), (.14, .3), (.13, 2.6), (.2, 2.9)], 'mGris', 14) for q in (-1, 1)]; lamp_light(0, y - 2, 4.0, None, 210, (1, .76, .48), .3)
            for q in (-1, 1): [bx(min(q * 2.08, q * 2.0), max(q * 2.08, q * 2.0), y + .8, y + 3.4, 1.6, 3.6, 'or_', .02) for y in (3, 8, 13, 18)]
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):
            mur(20, [(-1.6 if s > 0 else 1.6, 2.0, 3.4)]); porte_n(-1.6 if s > 0 else 1.6, 2.0, 3.4, False); voute(20, 7)
            X = -1.6 if s > 0 else 1.6
            bx(X - 1.0, X + 1.0, .1, 3.2, -.2, 0, 'parq', 0); bx(X - 2.6, X + 2.6, 3.0, 3.2, 0, 5, 'brunM' if s < 0 else 'bleuA', 0); [bx(X + q * 2.0 - .1, X + q * 2.0 + .1, .3, 3.1, 0, 5, 'brunM' if s < 0 else 'stuc', 0) for q in (-1, 1)]; bx(X - 2.2, X + 2.2, .3, 3.1, 4.6, 4.8, 'stuc', 0); bx(X - 2.6, X + 2.6, 1.0, 3.2, -.2, -.01, 'parq', 0); bx(X - 2.2, X + 2.2, 2.9, 3.0, 1.0, 1.15, 'or_', .02); (s > 0 and bx(X - .8, X + .8, 2.88, 2.98, 1.4, 3.4, 'or_', .04)); lamp_light(X, 1.6, 2.6, None, 160, (1, .72, .42), .2)
            if s > 0: toile(2.6, 5.2, 7.0, 4.1, 'noces', inc=.06); pan([(X - 3.6, 5.2, 3.9, 'portrait'), (X, 5.6, 2.6, 'visitation'), (.55, 2.0, 1.4, 'couronne'), (1.95, 2.0, 1.4, 'dame1'), (3.3, 2.0, 1.45, 'visitation'), (4.7, 2.0, 1.4, 'jeune'), (6.0, 2.0, 1.4, 'dame2')])
            else: toile(-3.2, 5.2, 5.9, 4.0, 'salon', inc=.06); pan([(X + 3.3, 5.0, 4.3, 'portrait'), (X, 5.6, 2.5, 'paysage'), (-1.0, 2.0, 1.4, 'famille'), (-2.4, 2.0, 1.45, 'dame2'), (-3.8, 2.0, 1.4, 'jeune'), (-5.4, 2.0, 1.4, 'visitation'), (X + 3.0, 1.95, 1.3, 'paysage')])
            banquette(3.4 if s > 0 else -3.4, -.75, 4.4)
    # la verrière sous les étoiles
    bx(-6.8, 6.8, -9, 3.4, 12.62, 12.7, 'verrN', 0); [bx(x - .05, x + .05, -9, 3.4, 12.5, 12.62, 'or_', .01) for x in np.arange(-6.8, 6.9, 1.36)]; [bx(-6.8, 6.8, y - .05, y + .05, 12.5, 12.62, 'or_', .01) for y in np.arange(-9, 3.5, 1.24)]
    # la borne : grand canapé rond de velours rouge
    with G.at(1.2, .4, 0): lathe(0, 0, 0, [(1.95, 0), (1.95, .16)], 'noirM', 44); lathe(0, 0, .14, [(1.88, 0), (1.98, .1), (1.98, .28), (1.85, .36), (1.05, .38), (.95, .5), (.82, 1.05), (.88, 1.16), (.8, 1.22)], 'velours', 44); lathe(0, 0, 1.34, [(.98, 0), (1.0, .05), (.95, .1), (0, .1)], 'noirM', 44); [ball(1.96 * math.cos(a), 1.96 * math.sin(a), .19, .025, 'or_') for a in np.arange(60) * pi / 30]; [tube([(.98 * math.cos(a), .98 * math.sin(a), .53), (.86 * math.cos(a), .86 * math.sin(a), 1.12)], .02, 'velours', 6) for a in np.arange(16) * pi / 8]; lathe(0, 0, 1.44, [(.3, 0), (.3, .04), (.14, .1), (.3, .3), (.36, .55), (.3, .6)], 'or_', 26); bush(0, 0, 2.25, .55, 'leaf', 900, .15)
    S['block'].append((1.2, .4, 2.15))
    chevalet_g(-6.9, .9, .55, 'descente', 2.2); chevalet_g(6.6, 2.7, -.5, 'visitation', 1.5)
    with G.at(5.0, 4.6, 0, rz=.1): [bx(q * .35 * 1 - .03, q * .35 + .03, -.05, .05, 0, 3.0, 'noyer', .01) for q in (-1, 1)]; [bx(-.35, .35, -.05, .03, z, z + .05, 'noyer', .008) for z in np.arange(.3, 2.9, .3)]
    S['block'].append((5.0, 4.6, .5))
    for x, y, n_ in ((-3.3, 5.2, 'L0'), (3.6, 5.2, 'L1'), (-8.6, -2.6, 'L2'), (8.6, -4.4, None), (-9.0, 4.9, None), (9.0, 5.2, None)): torchere(x, y, n_, 2.2, 330 if n_ else 190)
    S['walk'] += [[(-8.8, -5.8, 0), (8.8, -5.8, 0), (9.3, 5.4, 0), (-9.3, 5.4, 0)]]; S['pts'].update(start=[-8.0, -1.6, 0], galerie=[-5.9, 5.0, 0], apollon=[8.7, 1.6, 0], escalier=[-8.7, -1.6, 0]); S['exits'].update(sortie=[-8.7, -1.6, 1])
    go(V, dict(pos=(0, -15.4, 6.5), look=(0, 2.5, 4.3), fov=48), ['L0', 'L1', 'L2'], fog=('#6a4a34', 24, 60, .1, 0))
elif V == 'grande':
    arealight(0, -14, 9, 8, 230, (1, .84, .62), (0, 2, 1)); W = 7.6; HM = 6.9; Y1 = 62; [arealight(0, y, 13, 7, 330, (.56, .7, 1), (0, y, 0)) for y in (2, 15, 28, 41)]
    hongrie(-W, W, -10, 26, 1.25, .2); bx(-W, W, 26, Y1, -.08, 0, 'parq', 0)
    YA = (9.2, 21.2, 33.2, 45.2, 57.2); NM = ('visitation', 'archange', 'galerie', 'portrait', 'paysage', 'couronne', 'descente', 'salon', 'assomption', 'jeune', 'famille', 'dame1', 'triptyque', 'dame2')
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):   # x local = -s*y du monde
            bx(-70, 70, 0, .4, 0, HM, 'brunM', 0); bx(-70, 70, -.12, .02, 0, 1.0, 'mRou', .02); bx(-70, 70, -.2, .02, 1.0, 1.12, 'mBl', .03); bx(-70, 70, -.2, .02, 0, .2, 'mBl', .03)
            bx(-70, 70, -.3, .1, HM, HM + .3, 'stuc', .03); bx(-70, 70, -.5, .1, HM + .3, HM + .5, 'or_', .03); bx(-70, 70, -.65, .1, HM + .5, HM + .8, 'stuc', .04)
            lx = lambda y: -s * y
            bays = [(-10, 8.2)] + [(a + 1.2, b - 1.2) for a, b in zip(YA[:-1], YA[1:])]; r = random.Random(5 + s); PK = []
            for ib, (a, b) in enumerate(bays):
                for zz, hh in ((5.35, 2.3), (2.6, 2.1)):
                    y = a + .5
                    while y < b - .5:
                        PK or PK.extend(r.sample(NM, len(NM))); nm = PK.pop(); h = hh * r.uniform(.8, 1.0); w = h * AR[nm] + .5
                        if y + w > b: break
                        if ib < 3 or zz > 4: toile(lx(y + w / 2), zz, h * AR[nm], h, nm, t=.17)
                        else: bx(lx(y + w / 2) - w / 2 + .2, lx(y + w / 2) + w / 2 - .2, -.12, 0, zz - h / 2, zz + h / 2, 'or_', .02); bx(lx(y + w / 2) - w / 2 + .4, lx(y + w / 2) + w / 2 - .4, -.14, -.1, zz - h / 2 + .2, zz + h / 2 - .2, 'bronzeA', .0)
                        y += w + .28
    # la voûte de stuc et sa verrière, tronçon par tronçon
    A = np.linspace(0, pi, 33); RV = W - .35; Z0 = HM + .8; arc = lambda a, k=1.0: (RV * k * math.cos(a), Z0 + RV * .74 * k * math.sin(a))
    for a, b in zip(A[:-1], A[1:]):
        m_ = (a + b) / 2; vit = .3 * pi < m_ < .7 * pi; (xa, za), (xb, zb) = arc(a), arc(b)
        for y0, y1 in [(-10, YA[0] - .6)] + [(p + .6, q - .6) for p, q in zip(YA[:-1], YA[1:])]: quad((xa, y0, za), (xa, y1, za), (xb, y1, zb), (xb, y0, zb), 'verrN' if vit else 'stuc')
    for y in np.arange(-10, Y1, 1.0): tube([(*(lambda p: (p[0], y, p[1]))(arc(a, .992)),) for a in np.linspace(.3 * pi, .7 * pi, 13)], .04, 'or_', 5)
    for a in np.linspace(.3 * pi, .7 * pi, 7): x, z = arc(a, .99); line((x, -10, z), (x, Y1, z), .07 if a in (.3 * pi, .7 * pi) or abs(a - .3 * pi) < .01 or abs(a - .7 * pi) < .01 else .03, 'or_', 6)
    for a in (.1 * pi, .2 * pi, .8 * pi, .9 * pi): x, z = arc(a, .985); line((x, -10, z), (x, Y1, z), .05, 'or_', 6)
    for y in YA:   # les grandes arches sur colonnes jumelées
        for s in (-1, 1):
            [colonne(s * (W - 1.25), y + d, .3, HM + .3, 'mGris' if y in YA[::2] else 'mRou', base=1.15) for d in (-.62, .62)]; bx(min(s * (W - 2.0), s * W), max(s * (W - 2.0), s * W), y - 1.15, y + 1.15, HM + .3, HM + .62, 'mBl', .04); bx(min(s * (W - 2.1), s * W), max(s * (W - 2.1), s * W), y - 1.25, y + 1.25, HM + .62, HM + .86, 'or_', .03); bx(min(s * (W - 2.2), s * W), max(s * (W - 2.2), s * W), y - 1.35, y + 1.35, HM + .86, HM + 1.05, 'mBl', .04)
        r0 = W - 2.0; zz = HM + 1.05; B_ = np.linspace(0, pi, 37)
        for ra, rb, d, m in ((r0, r0 + .5, 1.05, 'mBl'), (r0 + .5, r0 + .62, 1.12, 'or_'), (r0 + .62, r0 + 1.5, 1.0, 'mGris'), (r0 + 1.5, r0 + 1.66, 1.12, 'or_'), (r0 + 1.66, r0 + 3.2, .95, 'stuc')):
            for a, b in zip(B_[:-1], B_[1:]): plate([(ra * math.cos(a), zz + ra * .8 * math.sin(a)), (rb * math.cos(a), zz + rb * .8 * math.sin(a)), (rb * math.cos(b), zz + rb * .8 * math.sin(b)), (ra * math.cos(b), zz + ra * .8 * math.sin(b))], y - d, y + d, m)
        boxes([((r0 + .25) * math.cos(a), y - 1.06, zz + (r0 + .25) * .8 * math.sin(a)) for a in np.linspace(.05, pi - .05, 26)], (.22, .05, .22), 'or_', .02)
    bx(-W, W, Y1, Y1 + .3, 0, 16, 'brunM', 0); bx(-W, W, Y1 - .15, Y1, 0, 1.2, 'mRou', 0); toile(0, 4.6, 6.4, 6.4 / 1.72, 'noces', y=Y1 - .2, inc=0, gl=.5) if False else None
    with G.at(0, Y1, 0): toile(0, 4.4, 7.4, 4.3, 'noces', y=-.2, inc=0, gl=.6)
    socle(0, 3.4, 1.35, 1.3, 'mRou'); sculpture('assise', 0, 3.4, 1.3, 'statM', 1.15, 0); socle(0, 38, 1.6, 1.4, 'mVert'); sculpture('apotre', 0, 38, 1.4, 'statM', 1.6); lamp_light(0, 52, 5, None, 2600, (1, .74, .44), 1); lamp_light(0, 30, 6, None, 900, (1, .76, .48), 1)
    for s in (-1, 1):
        for y, n_ in ((-3.6, ('L0', 'L1')[s > 0]), (6.6, 'L2'), (12.2, None), (24.2, None), (36.2, None), (48.2, None)): torchere(s * (W - 1.35), y, n_, 2.2, 260 if y < 9 else 420)
        for y in (1.6, 16.5): barriere([(s * (W - .95), y - 4), (s * (W - .95), y + 3)]) if y > 9 else barriere([(s * (W - .95), -1.9), (s * (W - .95), 5.3)])
    banquette(-2.9, 6.4, 2.2, .7); banquette(2.9, 6.4, 2.2, .7); chevalet_g(-4.4, 2.6, .75, 'couronne', 1.7); chevalet_g(4.5, -.6, -.8, 'paysage', 1.3); socle(-5.9, 8.1, .5, 1.25, 'mVert'); sculpture('buste', -5.9, 8.1, 1.25, 'statM', 1.0, .5); socle(5.9, 8.1, .5, 1.25, 'mVert'); sculpture('buste', 5.9, 8.1, 1.25, 'statM', 1.0, -.5)
    S['walk'] += [[(-6.0, -6.4, 0), (6.0, -6.4, 0), (6.3, 11.5, 0), (-6.3, 11.5, 0)]]; S['pts'].update(start=[0, -4.8, 0], fond=[0, 10.5, 0]); S['exits'].update(sortie=[0, -5.8, 1])
    go(V, dict(pos=(0, -16.6, 5.6), look=(0, 6, 4.3), fov=44), ['L0', 'L1', 'L2'], fog=('#7a6a68', 30, 170, .3, 0))
elif V == 'apollon':
    arealight(0, -13, 8, 7, 230, (1, .84, .6), (0, 2, 1)); arealight(-5, 4, 9, 6, 110, (1, .78, .5), (2, 4, 1)); W = 6.4; HM = 5.6; Y1 = 34
    hongrie(-W, W, -10, Y1, 1.15, .18); bx(-1.7, 1.7, -9, 26, 0, .022, 'velours', .005); [bx(s * 1.55 - .04, s * 1.55 + .04, -9, 26, .02, .027, 'or_', .001) for s in (-1, 1)]
    TV = 3.9; NP = ('portrait', 'jeune', 'dame1', 'visitation', 'dame2', 'archange', 'couronne', 'assomption')
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):
            bx(-40, 40, 0, .5, 0, HM, 'stuc', .02); bx(-40, 40, -.12, .02, 0, 1.05, 'stuc', .02); bx(-40, 40, -.2, .02, 1.02, 1.14, 'or_', .03); bx(-40, 40, -.18, .02, 0, .2, 'mRou', .03)
            bx(-40, 40, -.35, .1, HM, HM + .25, 'or_', .03); bx(-40, 40, -.25, .1, HM + .25, HM + .7, 'bleuA', .02); bx(-40, 40, -.6, .1, HM + .7, HM + 1.0, 'or_', .04); boxes([(x, -.45, HM + .6) for x in np.arange(-34, 12, .3)] if s > 0 else [(x, -.45, HM + .6) for x in np.arange(-12, 34, .3)], (.14, .3, .16), 'or_', .02)
            for k in range(-2, 9):
                y = k * TV; X = -s * y; P_ = X + TV / 2
                bx(P_ - .32, P_ + .32, -.2, .02, 1.14, HM, 'stuc', .03); bx(P_ - .22, P_ + .22, -.26, -.16, 1.4, HM - .7, 'or_', .02); bx(P_ - .16, P_ + .16, -.29, -.22, 1.5, HM - .8, 'stuc', .02); bx(P_ - .4, P_ + .4, -.32, .02, HM - .55, HM, 'or_', .04); lathe(P_, -.3, HM - .95, [(0, 0), (.16, .1), (.2, .26), (.1, .4), (0, .46)], 'or_', 14); ball(P_, -.3, 3.1, .12, 'or_'); [tube([(P_ + q * .06, -.3, 3.0), (P_ + q * .13, -.31, 2.7), (P_ + q * .02, -.31, 2.45)], .035, 'or_', 6) for q in (-1, 1)]
                if s < 0:   # côté jardin : les hautes fenêtres sur la nuit
                    ring(1.7, 4.1, .16, -.18, .05, 'or_', X, 1.2, n=12); plate(arch(1.7, 4.1, x=X, z=1.2), -.04, .0, 'verrN'); [bx(X + q - .025, X + q + .025, -.1, -.04, 1.2, 5.1 if abs(q) < .3 else 4.9, 'stuc', .005) for q in (-.42, 0, .42)]; [bx(X - .85, X + .85, -.1, -.04, z - .02, z + .02, 'stuc', .005) for z in np.arange(1.8, 4.7, .6)]
                    if -2 < k < 6: rideau_plis(X - 1.0, 1.2, 5.35, .5, 'velours', 4, -.3, -1, True); rideau_plis(X + 1.0, 1.2, 5.35, .5, 'velours', 4, -.3, 1, True)
                else:
                    bx(X - 1.15, X + 1.15, -.08, .0, 1.35, HM - .3, 'or_', .03); bx(X - 1.02, X + 1.02, -.11, -.05, 1.48, HM - .43, 'velours', .01); nm = NP[k % 8]; h = min(3.0, 1.7 / AR[nm]); toile(X, 3.35, h * AR[nm], h, nm, t=.16, inc=0, gl=.42, y=-.1)
    # le berceau : bleu et or, grands cartouches peints, figures de stuc
    A = np.linspace(0, pi, 33); RV = W - .4; Z0 = HM + 1.0; arc = lambda a, k=1.0: (RV * k * math.cos(a), Z0 + RV * .62 * k * math.sin(a))
    for a, b in zip(A[:-1], A[1:]): (xa, za), (xb, zb) = arc(a), arc(b); quad((xa, -10, za), (xa, Y1, za), (xb, Y1, zb), (xb, -10, zb), 'bleuA')
    for k in range(-2, 9):
        y = k * TV + TV / 2
        for d, r_ in ((0, .2), (-.32, .06), (.32, .06)): tube([(arc(a, .985)[0], y + d, arc(a, .985)[1]) for a in A], r_, 'or_', 9)
        [ball(arc(a, .95)[0], y, arc(a, .95)[1], .13, 'stuc') for a in np.linspace(.12, pi - .12, 17)]
    for a in (.24 * pi, .39 * pi, .61 * pi, .76 * pi): x, z = arc(a, .985); [line((x, -10, z), (x, Y1, z), .1, 'or_', 8)]
    def carte_(a, y, w, l, nom):
        x, z = arc(a, .955); t = a - pi / 2; ca, sa = math.cos(t), math.sin(t); f = 1.0
        P = lambda u, v: (x + u * ca * -1, y + v, z + u * -sa * .7)
        Q = [P(-w / 2, -l / 2), P(w / 2, -l / 2), P(w / 2, l / 2), P(-w / 2, l / 2)]; E_._quad('lv_' + nom, [Q[1], Q[0], Q[3], Q[2]], .5); C = Q + [Q[0]]; [tube([p, q], .1, 'or_', 8) for p, q in zip(C[:-1], C[1:])]; [ball(*p, .19, 'or_') for p in Q]
    for k in range(-1, 8):
        y = k * TV; carte_(pi / 2, y, 2.6, 2.7, ('noces', 'salon', 'archange', 'galerie')[k % 4]); carte_(.315 * pi, y, 1.5, 2.3, ('paysage', 'couronne', 'descente')[k % 3]); carte_(.685 * pi, y, 1.5, 2.3, ('assomption', 'triptyque', 'visitation')[k % 3])
        for q in (-1, 1):
            for d in (-.62, .62): lathe(q * 5.15, y + d, HM + .82, [(.08, -.42), (.24, -.1), (.36, .06), (.38, .16), (.3, .2)], 'or_', 18); bx(min(q * 5.1, q * 5.9), max(q * 5.1, q * 5.9), y + d - .2, y + d + .2, HM + .72, HM + .98, 'or_', .03); sculpture('ange', q * 5.15, y + d, HM + 1.02, 'stuc', .84, -q * (pi / 2 - .35))
    bx(-W, W, Y1, Y1 + .3, 0, 14, 'stuc', 0); plate(arch(2.6, 4.6, z=.2), Y1 - .15, Y1 - .05, 'verrN'); ring(2.6, 4.6, .3, Y1 - .3, Y1, 'or_', 0, .2); bx(-W, W, Y1 - .3, Y1, HM, HM + .3, 'or_', .03); bx(-W, W, Y1 - .5, Y1, HM + .7, HM + 1.0, 'or_', .03); [bx(q * 4 - 1.3, q * 4 + 1.3, Y1 - .12, Y1, .4, HM - .3, 'or_', .03) for q in (-1, 1)]; [bx(q * 4 - 1.12, q * 4 + 1.12, Y1 - .16, Y1 - .1, .58, HM - .48, 'velours', .01) for q in (-1, 1)]; lamp_light(0, Y1 - 3, 4, None, 500, (1, .74, .44), .6)
    with G.at(0, Y1, 0): toile(0, HM + 2.6, 4.6, 2.67, 'noces', y=-.25, inc=0, gl=.5); toile(-4, 3.2, 1.5, 2.5, 'visitation', y=-.2, inc=0); toile(4, 3.2, 1.5, 2.5, 'portrait', y=-.2, inc=0)
    def vitrine_or(x, y, w, d, h, quoi, rz=0):
        """table dorée à pieds sculptés, cage de verre à montants d'or"""
        with G.at(x, y, 0, rz=rz):
            z0 = .92; bx(-w / 2, w / 2, -d / 2, d / 2, z0 - .16, z0, 'or_', .03); bx(-w / 2 - .06, w / 2 + .06, -d / 2 - .06, d / 2 + .06, z0, z0 + .06, 'mVert', .02); [tube([(q, -d / 2 - .02, z0 - .16), (q + .12, -d / 2 - .04, z0 - .3), (q + .24, -d / 2 - .02, z0 - .16)], .03, 'or_', 6) for q in np.arange(-w / 2 + .1, w / 2 - .2, .26)]
            for a in (-1, 1):
                for b in (-1, 1): X, Y = a * (w / 2 - .1), b * (d / 2 - .1); tube([(X, Y, z0 - .1), (X + a * .1, Y + b * .08, .6), (X - a * .02, Y, .28), (X + a * .06, Y + b * .05, .03)], [.09, .075, .045, .07], 'or_', 10); bx(a * w / 2 - a * .03 - .025, a * w / 2 - a * .03 + .025, b * d / 2 - b * .03 - .025, b * d / 2 - b * .03 + .025, z0 + .06, z0 + h, 'or_', .008)
            tube([(-w / 2 + .1, -d / 2 + .1, .26), (0, 0, .34), (w / 2 - .1, d / 2 - .1, .26)], .03, 'or_', 7); tube([(w / 2 - .1, -d / 2 + .1, .26), (0, 0, .34), (-w / 2 + .1, d / 2 - .1, .26)], .03, 'or_', 7); lathe(0, 0, .3, [(.05, 0), (.12, .08), (.05, .2), (0, .24)], 'or_', 14)
            for a, b, c, e in ((-w / 2, w / 2, -d / 2, -d / 2 + .05), (-w / 2, w / 2, d / 2 - .05, d / 2), (-w / 2, -w / 2 + .05, -d / 2, d / 2), (w / 2 - .05, w / 2, -d / 2, d / 2)): bx(a, b, c, e, z0 + h - .04, z0 + h + .02, 'or_', .008)
            bx(-w / 2 + .06, w / 2 - .06, -d / 2 + .06, d / 2 - .06, z0 + .06, z0 + .12, 'velours', .02); quoi(z0 + .12); lamp_light(0, -.1, z0 + h - .06, None, 26, (1, .84, .62), .1)
        S['block'] += [(x, y, max(w, d) * .62)]
    def couronne(x, y, z, r=.17):
        lathe(x, y, z - .02, [(r * .95, 0), (r * 1.02, .04), (r * .95, .05)], 'velours', 20); lathe(x, y, z, [(r, 0), (r * 1.06, .02), (r * 1.06, .06), (r, .08)], 'or_', 30, cap=False); [ball(x + r * 1.07 * math.cos(a), y + r * 1.07 * math.sin(a), z + .04, .018, ('gemR', 'gemD', 'gemB', 'gemD')[k % 4]) for k, a in enumerate(np.arange(16) * pi / 8)]
        for k in range(8): a = k * pi / 4; c, s = math.cos(a), math.sin(a); tube([(x + r * 1.03 * c, y + r * 1.03 * s, z + .08), (x + r * 1.16 * c, y + r * 1.16 * s, z + .2), (x + r * .7 * c, y + r * .7 * s, z + .31), (x, y, z + .29)], .013, 'or_', 6); [ball(x + r * u * c, y + r * u * s, z + v, .014, 'gemD') for u, v in ((1.17, .17), (.98, .27), (.6, .32))]
        ball(x, y, z + .33, .035, 'gemB'); bx(x - .006, x + .006, y - .006, y + .006, z + .36, z + .43, 'or_', .001); bx(x - .025, x + .025, y - .006, y + .006, z + .385, z + .4, 'or_', .001); lathe(x, y, z + .06, [(r * .92, 0), (r * .98, .1), (r * .6, .2), (0, .24)], 'velours', 20)
    def joyaux(z):
        lathe(0, 0, z, [(.26, 0), (.24, .1), (.16, .14), (0, .15)], 'velours', 24); couronne(0, 0, z + .17)
        for q in (-1, 1): lathe(q * .55, 0, z, [(.12, 0), (.12, .03), (.03, .06), (.03, .16), (.1, .2), (.16, .32), (.15, .34)], 'or_', 20); ball(q * .55, 0, z + .4, .075, ('gemB', 'gemR')[q > 0], (1, 1, 1.2)); [ball(q * .55 + .33 * math.cos(a) * .55, -.22 + .08 * math.sin(a), z + .02, .018, 'gemD') for a in np.linspace(0, pi, 11)]
        line((-.3, -.25, z + .03), (.32, -.2, z + .03), .012, 'or_', 6); ball(.34, -.2, z + .03, .03, 'gemR')
    def vases(z, n=5, w=1.5, sd=1):
        r = random.Random(sd)
        for k in range(n): x = -w / 2 + w * k / (n - 1); h = r.uniform(.2, .42); m = r.choice(['gemV', 'gemB', 'mVert', 'mBl', 'or_', 'gemR']) if False else r.choice(['mVert', 'mBl', 'verreB', 'verreA', 'or_', 'bleuA']); lathe(x, r.uniform(-.1, .1), z, [(.06, 0), (.065, .02), (.02, h * .22), (.03, h * .3), (.1, h * .62), (.085, h * .85), (.05, h * .92), (.07, h)], m, 20); lathe(x, 0, z + h * .3, [(.04, 0), (.045, .02)], 'or_', 14) if False else None; ball(x, -.22, z + .03, .025, ('gemR', 'gemD', 'gemB', 'gemV')[k % 4])
    vitrine_or(0, 2.2, 2.1, .95, 1.0, joyaux); barriere([(-1.75, 1.2), (1.75, 1.2)]); barriere([(-1.75, 3.2), (1.75, 3.2)]); [barriere([(q * 1.75, 1.2), (q * 1.75, 3.2)]) for q in (-1, 1)]; S['block'] += [(x, y, .5) for x in (-1.5, -.5, .5, 1.5) for y in (1.3, 3.1)]
    vitrine_or(4.6, -1.2, 1.7, .75, .8, lambda z: vases(z, 5, 1.2, 2), pi / 2 - .0); vitrine_or(-4.6, -1.2, 1.7, .75, .8, lambda z: vases(z, 5, 1.2, 4), pi / 2); vitrine_or(4.6, 6.6, 1.7, .75, .8, lambda z: vases(z, 5, 1.2, 7), pi / 2); vitrine_or(-4.6, 6.6, 1.7, .75, .8, lambda z: vases(z, 5, 1.2, 9), pi / 2); vitrine_or(0, 13, 2.0, .9, .9, lambda z: vases(z, 6, 1.6, 3)); vitrine_or(0, 21, 2.0, .9, .9, lambda z: vases(z, 6, 1.6, 5))
    for s in (-1, 1):
        for y, n_ in ((1.9, ('L0', 'L1')[s > 0]), (-4.6, None), (9.7, 'L2'), (17.5, None), (25.3, None)): torchere(s * 5.3, y, n_, 2.1, 300 if n_ else 230)
        [(socle(s * 5.4, y, .46, 1.2, 'mVert'), sculpture('buste', s * 5.4, y, 1.2, 'statM', .95, -s * pi / 2)) for y in (3.9, 11.7)]
    for y, n_ in ((-2.2, None), (7.8, None), (17.8, None), (27, None)):   # les lustres de cristal
        z = 5.6; line((0, y, 9.4), (0, y, z + 1.0), .03, 'or_', 8); lathe(0, y, z, [(0, 0), (.1, .06), (.05, .2), (.16, .42), (.08, .7), (.03, 1.0)], 'or_', 20)
        for R0, n, dz in ((.95, 12, 0), (.55, 8, .42)):
            for k in range(n): a = k * 2 * pi / n; c, s_ = math.cos(a), math.sin(a); tube([(.06 * c, y + .06 * s_, z + .35 + dz), (R0 * .55 * c, y + R0 * .55 * s_, z + .06 + dz), (R0 * c, y + R0 * s_, z + .2 + dz)], .018, 'or_', 6); cyl(R0 * c, y + R0 * s_, z + .22 + dz, .022, .17, 'cire', 8); lathe(R0 * c, y + R0 * s_, z + .39 + dz, [(0, 0), (.024, .03), (.016, .07), (0, .12)], 'fl', 8); [ball(R0 * u * c, y + R0 * u * s_, z + dz + v, .03, 'verreC') for u, v in ((1, .1), (1, .02), (.8, .02), (.55, -.04))]
        lamp_light(0, y, z + .8, n_, 520, (1, .74, .42), .5)
    S['walk'] += [[(-4.9, -6.2, 0), (4.9, -6.2, 0), (5.1, 11.0, 0), (-5.1, 11.0, 0)]]; S['pts'].update(start=[0, -4.6, 0], joyaux=[0, .7, 0]); S['exits'].update(sortie=[0, -5.6, 1])
    go(V, dict(pos=(0, -15.0, 5.2), look=(0, 5, 3.9), fov=46), ['L0', 'L1', 'L2'], fog=('#6a5238', 26, 70, .14, 0))
elif V == 'glaces':   # Versailles, la galerie des Glaces : dix-sept fenêtres sur le parc, dix-sept arcades de miroirs, la voûte peinte, trois rangs de lustres à bougies
    arealight(0, -14, 9, 8, 200, (1, .84, .62), (0, 2, 1)); W = 5.6; HM = 6.6; Y1 = 62; TV = 3.6; NB = 21; YK = [-16.2 + TV * k for k in range(NB + 1)]
    [arealight(-W - 2.5, y, 5, 8, 210, (.52, .66, 1), (2, y, 0)) for y in (0, 11, 22)]
    hongrie(-W, W, -10, 24, 1.3, .2); bx(-W, W, 24, Y1, -.08, 0, 'parq', 0); marbre('mRouV', '#8a4238', '#5e2824', '#dcb0a0', .22); marbre('mVer2', '#5c8672', '#3a5c4c', '#c4dccc', .2); M('miroir', '#cfd6d6', '#c2caca', metal=1, rough=.035, scale=1, bump=.004, var=.02); M('cristal', '#eaf6fa', '#d2e6ee', rough=.02, bump=0, var=.02); Glow('eclat', '#ffe6b4', 2.2, .5, '#ffffff')
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):
            lx = lambda y: -s * y; bx(-70, 70, .02, .5, 0, HM, 'mBl', 0); bx(-70, 70, -.10, .03, 0, .95, 'mBl', .02); bx(-70, 70, -.16, .03, .95, 1.07, 'mRouV', .02); bx(-70, 70, -.16, .03, 0, .18, 'mRouV', .02)
            for k in range(NB):   # une arcade par travée
                X = lx(YK[k] + TV / 2); z0 = .32; ring(2.0, 5.5 - z0, .17, -.16, .06, 'mRouV', X, z0, n=15); ring(2.34, 5.5 - z0 + .17, .035, -.2, .02, 'or_', X, z0, n=18); plate(arch(2.0, 5.5 - z0, x=X, z=z0, n=14), -.02, .0, 'verrN' if s < 0 else 'miroir')
                for q in (-.5, 0, .5): bx(X + q - .022, X + q + .022, -.07, -.015, z0, 5.46 - (.16 if q else 0), 'or_', .003)
                for z in np.arange(1.0, 5.0, .66): bx(X - .99, X + .99, -.07, -.015, z, z + .036, 'or_', .003)
                lathe(X, -.2, 5.62, [(0, 0), (.15, .08), (.2, .26), (.12, .44), (0, .5)], 'or_', 14); [tube([(X + q * (.15 + .5 * t), -.18, 5.86 - .1 * t + .14 * math.sin(3 * t)) for t in np.linspace(0, 1, 9)], [.05 - .035 * t for t in np.linspace(0, 1, 9)], 'or_', 6) for q in (-1, 1)]
                [ball(X + a, -.05, 5.95, .05, 'or_') for a in (-.95, .95)]
            for k in range(NB + 1):   # pilastres de marbre rouge, chapiteaux et trophées dorés
                X = lx(YK[k]); bx(X - .52, X + .52, -.04, .03, 1.07, HM, 'mVer2', .01)
                for q in (-.37, .37): bx(X + q - .13, X + q + .13, -.22, .03, 1.35, HM - .62, 'mRouV', .02); bx(X + q - .17, X + q + .17, -.27, .03, 1.07, 1.35, 'or_', .03); lathe(X + q, -.12, HM - .66, [(.13, 0), (.15, .05), (.13, .1), (.2, .36), (.24, .5), (.25, .56)], 'or_', 12); [ball(X + q + a, -.27, HM - .38, .055, 'or_', (1, .7, 1.3)) for a in (-.12, 0, .12)]
                bx(X - .2, X + .2, -.07, .0, 2.0, 5.2, 'mBl', .01); [ball(X, -.1, z, r, 'or_', (1, .5, 1.3)) for z, r in ((2.4, .1), (2.75, .14), (3.15, .17), (3.6, .19), (4.05, .16), (4.4, .12), (4.75, .08))]; tube([(X, -.09, 2.2), (X, -.09, 4.95)], .022, 'or_', 6)
            bx(-70, 70, -.34, .1, HM, HM + .24, 'or_', .03); bx(-70, 70, -.22, .1, HM + .24, HM + .72, 'mVer2', .02); boxes([(x, -.27, HM + .48) for x in np.arange(-62, 62, .72)], (.3, .12, .36), 'or_', .04); boxes([(x, -.52, HM + .8) for x in np.arange(-62, 62, .3)], (.13, .32, .15), 'or_', .02); bx(-70, 70, -.72, .1, HM + .88, HM + 1.14, 'or_', .04)
            for k in range(NB + 1): X = lx(YK[k]); sculpture('ange_p' if os.path.exists('sculpt/ange_p.npz') else 'ange', X, -.45, HM + 1.14, 'or_', .62, 0)
    # la voûte en berceau : grandes peintures dans leurs cadres d'or, médaillons, arcs dorés
    Z0 = HM + 1.1; RV = W - .15; arc = lambda a, k=1.0: (RV * k * math.cos(a), Z0 + RV * .86 * k * math.sin(a)); A = np.linspace(0, pi, 41); M('ciel1', '#3a4a6e', '#8a6a4c', scale=.5, bump=.02, var=.5, rough=.7); M('ciel2', '#6a4030', '#2c3a54', scale=.6, bump=.02, var=.55, rough=.7)
    for a, b in zip(A[:-1], A[1:]): (xa, za), (xb, zb) = arc(a), arc(b); m_ = (a + b) / 2; quad((xa, -10, za), (xa, Y1, za), (xb, Y1, zb), (xb, -10, zb), 'ciel1' if .3 * pi < m_ < .7 * pi else 'ciel2')
    NM = ('couronne', 'archange', 'assomption', 'descente', 'visitation', 'triptyque', 'famille')
    def fresque(a0, a1, y0, y1, nm, gl):   # une toile courbée, collée à la voûte
        n = 7; T = np.linspace(a0, a1, n + 1); from ens import _mat
        V, U, Fc = [], [], []
        for i, a in enumerate(T): x, z = arc(a, .992); V += [(x, y0, z), (x, y1, z)]; U.append(i / n)
        V = G.xf(np.array(V, float)); me = bpy.data.meshes.new('fr'); me.from_pydata(V.tolist(), [], [[2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2] for i in range(n)]); me.update(); lay = me.uv_layers.new(name='UVMap'); co = []
        for i in range(n): co += [0, U[i], 1, U[i], 1, U[i + 1], 0, U[i + 1]]
        lay.data.foreach_set('uv', np.array(co, 'f4')); me.materials.append(_mat('lv_' + nm, gl)); o = bpy.data.objects.new('fr', me); bpy.context.scene.collection.objects.link(o)
        for a in (a0, a1): x, z = arc(a, .985); line((x, y0, z), (x, y1, z), .10, 'or_', 8)
        for y in (y0, y1): tube([(*(lambda p: (p[0], y, p[1]))(arc(a, .985)),) for a in np.linspace(a0, a1, 13)], .10, 'or_', 8)
        [ball(*(lambda p: (p[0], y, p[1]))(arc(a, .975)), .2, 'or_') for a in (a0, a1) for y in (y0, y1)]
    r = random.Random(4)
    for k in range(0, 9):
        y0 = -8.6 + k * 7.2; y1 = y0 + 6.2; gl = .16
        if y1 > Y1: break
        fresque(.355 * pi, .645 * pi, y0, y1, NM[k % 7], gl); fresque(.10 * pi, .315 * pi, y0 + .3, y0 + 2.9, NM[(k + 2) % 7], gl); fresque(.10 * pi, .315 * pi, y0 + 3.3, y1 - .3, NM[(k + 4) % 7], gl); fresque(.685 * pi, .90 * pi, y0 + .3, y0 + 2.9, NM[(k + 5) % 7], gl); fresque(.685 * pi, .90 * pi, y0 + 3.3, y1 - .3, NM[(k + 1) % 7], gl)
        for y in (y0 - .5,): [tube([(*(lambda p: (p[0], y + d, p[1]))(arc(a, .985)),) for a in A], w_, 'or_', 8) for d, w_ in ((-.34, .07), (0, .15), (.34, .07))]; [ball(*(lambda p: (p[0], y, p[1]))(arc(a, .965)), .16, 'or_') for a in np.linspace(.06 * pi, .94 * pi, 17)]
    # les lustres de cristal, trois rangs, à bougies
    def lustre(x, y, z, sc=1.0, nm=None, E=0, fin=True):
        line((x, y, z + 1.0 * sc), (x, y, Z0 + RV * .86 * .985 * math.sqrt(max(0, 1 - (x / RV) ** 2))), .028, 'or_', 7)
        with G.at(x, y, z, sc=sc):
            lathe(0, 0, -.55, [(0, 0), (.07, .05), (.03, .16), (.06, .3), (.03, .5), (.09, .7), (.04, .95), (.07, 1.2), (.02, 1.55)], 'or_', 12); ball(0, 0, -.62, .085, 'cristal')
            for R0, zz, n in ((.62, -.1, 10), (.40, .42, 7)) if fin else ((.6, 0, 8),):
                tube([(R0 * math.cos(t), R0 * math.sin(t), zz - .04) for t in np.linspace(0, 2 * pi, 25)], .014, 'or_', 5)
                for i in range(n):
                    a = 2 * pi * i / n; c, d = math.cos(a), math.sin(a); tube([(.05 * c, .05 * d, zz + .05), (R0 * .6 * c, R0 * .6 * d, zz - .14), (R0 * c, R0 * d, zz)], .013, 'or_', 5); lathe(R0 * c, R0 * d, zz, [(.02, 0), (.055, .02), (.03, .04)], 'or_', 8); cyl(R0 * c, R0 * d, zz + .03, .015, .15, 'cire', 6); lathe(R0 * c, R0 * d, zz + .18, [(0, 0), (.022, .03), (.015, .07), (0, .12)], 'fl', 7)
            P_, D_ = [], []; rg = np.random.RandomState(int(abs(y) * 10 + x * 3 + 99))
            for R0, zz, n, h in ((.62, -.14, 40, 3), (.46, -.34, 26, 2), (.26, -.52, 14, 1), (.40, .36, 26, 2), (.2, .75, 14, 1)):
                for i in range(n if fin else n // 2):
                    a = 2 * pi * i / (n if fin else n // 2) + rg.uniform(-.05, .05)
                    for j in range(h): (P_ if rg.rand() < .62 else D_).append((R0 * math.cos(a), R0 * math.sin(a), zz - .02 - j * .085))
            for i in range(16 if fin else 8):   # guirlandes de cristal, de la couronne au pied
                a = 2 * pi * i / (16 if fin else 8)
                for t in np.linspace(.05, .95, 9): rr = .06 + .52 * math.sin(pi * t) ** .8 * (.55 + .45 * (1 - t)); (P_ if (i + int(t * 9)) % 3 else D_).append((rr * math.cos(a), rr * math.sin(a), .95 - 1.45 * t))
            blobs(P_, [(.038, .038, .062)] * len(P_), 'cristal'); blobs(D_, [(.026, .026, .044)] * len(D_), 'eclat')
        if E: lamp_light(x, y, z + .1, nm, E, (1, .74, .42), .45 * sc)
    for k, y in enumerate(np.arange(1.2, 58, 5.4)):
        for x in (-3.3, 0, 3.3): lustre(x, y + (1.6 if x == 0 else 0), 5.15 if x else 5.6, 1.12 if x else 1.35, (('L0', 'L2', 'L1')[int(x / 3.3) + 1]) if k == 0 else None, (120 if k < 2 else 150 if k < 5 else 190) if (x == 0 or k < 2) else 0, k < 4)
    # torchères dorées : un ange porte la girandole ; bustes d'empereurs, banquettes le long des murs
    for s in (-1, 1):
        for k in range(4, NB, 2):
            y = YK[k]; x = s * (W - .85); lathe(x, y, 0, [(.36, 0), (.36, .1), (.28, .16), (.27, .62), (.33, .7), (.33, .78)], 'or_', 18); sculpture('ange' if k < 10 else 'ange_p', x, y, .78, 'or_', .66, -s * pi / 2)
            lathe(x, y, 1.95, [(.05, 0), (.22, .14), (.26, .2), (.06, .24), (.03, .8)], 'or_', 14); hb = 2.3
            for i in range(6): a = i * pi / 3; c, d = .27 * math.cos(a), .27 * math.sin(a); tube([(x, y, hb), (x + c * .6, y + d * .6, hb - .08), (x + c, y + d, hb + .06)], .013, 'or_', 5); cyl(x + c, y + d, hb + .08, .016, .15, 'cire', 6); lathe(x + c, y + d, hb + .23, [(0, 0), (.024, .03), (.016, .07), (0, .13)], 'fl', 7)
            blobs([(x + .27 * math.cos(a), y + .27 * math.sin(a), hb - .02 - .07 * j) for a in np.arange(12) * pi / 6 for j in range(2)], .034, 'cristal'); lamp_light(x - s * .35, y, hb + .5, None, 62 if k < 9 else 90, (1, .7, .38), .25); S['block'].append((x, y, .48))
        for k in range(3, 14, 2):
            y = YK[k]; x = s * (W - .62); socle(x, y, .42, 1.25, 'mRouV'); sculpture('buste', x, y, 1.25, 'bronzeA' if k % 4 else 'mRouV', .95, -s * pi / 2)
        for k in range(3, 11): [banquette(s * (W - .62), YK[k] + TV * f, .72, .5, pi / 2) for f in (.36, .64)]
    bx(-W, W, Y1, Y1 + .3, 0, 15, 'mBl', 0); 
    with G.at(0, Y1, 0): ring(3.2, 6.0, .3, -.3, .05, 'mRouV', 0, 0, n=17); plate(arch(3.2, 6.0), -.1, 0, 'verrN')
    S['walk'] += [[(-4.3, -6.4, 0), (4.3, -6.4, 0), (4.3, 13.0, 0), (-4.3, 13.0, 0)]]; S['pts'].update(start=[0, -4.8, 0]); S['exits'].update(sortie=[0, -5.8, 1])
    go(V, dict(pos=(0, -16.2, 5.0), look=(0, 6, 4.5), fov=46), ['L0', 'L1', 'L2'], fog=('#6a5444', 30, 170, .24, 0))
else:   # la salle des antiques et l'escalier de la Victoire
    M('granS', '#94604e', '#6a3f36', scale=34, bump=.10, var=.34, rough=.5)
    arealight(0, -14, 9, 9, 230, (1, .84, .62), (0, 2, 1)); arealight(0, 12, 13, 5, 520, (.6, .74, 1), (0, 9, 3)); arealight(-2, 0, 9, 7, 110, (1, .8, .56), (0, 3, 1)); W = 12.0; YB_ = 6.4
    pierre('pL', '#cdbf a2'.replace(' ', ''), '#a8987c', '#dccfb2', '#f0e6cc', '#544836', var=.12, sc=1.1, mq=.05); C_, D_ = [], []
    for i in range(-13, 13):
        for j in range(-15, 8): (C_ if (i + j) % 2 else D_).append((i + .5, j + .5, -.05))
    [G.add([(x + a * .496, y + b * .496, 0) for x, y, _ in L_ for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [np.arange(len(L_) * 4).reshape(-1, 4)], m_) for L_, m_ in ((C_, 'solB'), (D_, 'solR'))]; bx(-14, 14, -16, 9, -.4, -.004, 'joint')
    # le mur du fond : trois grandes arches ; au milieu l'escalier et la Victoire
    AX = (-7.6, 0, 7.6); AW = (4.2, 6.0, 4.2); AH = (5.3, 8.1, 5.3); HM = 9.0
    with G.at(0, YB_, 0):
        for x0, x1 in ((-13, -9.7), (-5.5, -3.0), (3.0, 5.5), (9.7, 13)): masonry(x0, x1, 0, 3.2, .06, 'pL', .95, .5); bx(x0, x1, .1, 1.3, 0, HM, 'pL', .02)
        for x, w, h in zip(AX, AW, AH):
            r_ = w / 2; zc = h - r_; B_ = np.linspace(0, pi, 25)
            for q in (-1, 1): Q = [(x + q * r_ * math.cos(a), zc + r_ * math.sin(a)) for a in np.linspace(0, pi / 2, 15)] + [(x, HM), (x + q * r_, HM)]; plate(Q if q < 0 else Q[::-1], .1, 1.3, 'pL')
            ring(w, h, .42, -.12, .3, 'lime', x, 0, n=15); ring(w + .84, h + .42, .1, -.18, .2, 'stone', x, 0, n=22); lathe(x, -.2, h + .05, [(.14, 0), (.3, .12), (.34, .4), (.24, .62), (0, .7)], 'lime', 14)
        for x in (-4.25, 4.25, -11.3, 11.3): bx(x - .5, x + .5, -.4, .1, 0, 5.0, 'lime', .04); bx(x - .58, x + .58, -.5, .1, 0, .6, 'mRou', .04); bx(x - .6, x + .6, -.52, .1, 5.0, 5.5, 'lime', .05); ball(x, -.45, 6.6, .01, 'lime'); lathe(x, .1, 6.6, [(0, 0)], 'lime', 6) if False else None; [plate([(x + q_ * math.cos(a), 6.7 + q_ * math.sin(a)) for a in np.linspace(0, 2 * pi, 29)[:-1]], -.06 - dd, .12, m) for q_, dd, m in ((.72, .06, 'lime'), (.58, .02, 'mRou'), (.44, .08, 'statM'))]
        for q in (-1, 1): bx(min(q * 3.5, q * 13), max(q * 3.5, q * 13), -.34, .1, 5.5, 5.74, 'stone', .04)
        bx(-13, 13, -.4, .1, HM - .25, HM, 'stone', .04); bx(-13, 13, -.24, .1, HM - .62, HM - .3, 'mRou', .02); boxes([(x, -.3, HM - .33) for x in np.arange(-12, 12, .36)], (.18, .22, .14), 'lime', .02)
        # l'escalier Daru : larges degrés, murs clairs, la verrière au-dessus de la Victoire
        for k in range(9): bx(-3.0, 3.0, .5 + k * .42, 6.5, k * .17, (k + 1) * .17, 'mBl', .025); bx(-1.25, 1.25, .49 + k * .42, .5 + (k + 1) * .42 + .02, (k + 1) * .17, (k + 1) * .17 + .02, 'velours', .004); line((-1.3, .5 + (k + 1) * .42 - .02, (k + 1) * .17 + .03), (1.3, .5 + (k + 1) * .42 - .02, (k + 1) * .17 + .03), .018, 'or_', 6)
        bx(-7, 7, 4.2, 13, 1.3, 1.53, 'mBl', .02); bx(-7, 7, 12.6, 13, 1.5, 14, 'pL', 0); masonry(-7, 7, 1.5, 12, 12.55, 'pL', 1.1, .55); [bx(q * 5.0 - .1, q * 5.0 + .1, 1.3, 13, 0, 14, 'pL', 0) for q in (-1, 1)]; bx(-7, 7, 1.3, 13, 12.4, 12.5, 'verrN', 0)
        [balustre([(q * 3.0, .5, .3), (q * 3.0, 4.3, 1.75)], .9, 'lime', .28) if False else tube([(q * 2.85, .3, .95), (q * 2.85, 4.2, 2.45)], .07, 'or_', 9) for q in (-1, 1)]
        # la proue du navire et la Victoire
        with G.at(0, 8.4, 1.53):
            bx(-2.0, 2.0, -1.0, 2.2, 0, .5, 'mGris', .04); G.add([(-1.5, 2.0, .5), (1.5, 2.0, .5), (1.05, -.6, .5), (0, -1.7, .62), (-1.05, -.6, .5), (-1.75, 2.0, 1.9), (1.75, 2.0, 1.9), (1.35, -.7, 1.95), (0, -2.2, 2.2), (-1.35, -.7, 1.95)], [np.array([[1, 2, 7, 6], [2, 3, 8, 7], [3, 4, 9, 8], [4, 0, 5, 9], [0, 1, 6, 5]]), np.array([[5, 6, 7], [5, 7, 9], [7, 8, 9]])], 'mGris'); [tube([(-1.62, 2.0, z), (-1.22, -.66, z + .02), (0, -2.0 - (z - 1.2) * .25, z + .14), (1.22, -.66, z + .02), (1.62, 2.0, z)], .07, 'statM', 9) for z in (1.15, 1.75)]
            sculpture('victoire', 0, .15, 1.92, 'statM', 1.35, .42)
        lamp_light(-3.2, 5.6, 5.0, 'L2', 420, (1, .8, .54), .5); lamp_light(3.4, 5.4, 4.2, 'L2', 260, (1, .74, .46), .5); lamp_light(0, 6.0, 8.6, None, 420, (.66, .78, 1), .6)
        # l'arche de gauche mène à la cour, celle de droite aux salles d'Égypte
        for x, m in ((-7.6, 'pL'), (7.6, 'pL')):
            bx(x - 3.2, x + 3.2, 1.3, 9, -.2, 0, 'mBl', 0); bx(x - 3.2, x + 3.2, 8.8, 9.0, 0, 9, m, 0); bx(x - 3.2, x + 3.2, 1.2, 9, 5.9, 6.1, m, 0); [bx(x + q * 2.5 - .15, x + q * 2.5 + .15, 1.2, 9, 0, 6.2, m, 0) for q in (-1, 1)]; lamp_light(x, 4.6, 4.4, None, 420, (1, .72, .42), .3)
        with G.at(-7.6, 8.7, 0): door(0, 2.4, 3.7, 'woodG', 'lime', True); wall_lantern(-1.9, 3.0, -.2, 'iron', None, 60); wall_lantern(1.9, 3.0, -.2, 'iron', None, 60)
        with G.at(7.6, 0, 0):
            # le sarcophage peint d'une dame d'Égypte : visage doré, coiffe rayée bleu et or, bras croisés, bandes d'hiéroglyphes
            for q, y in ((.55, 4.0),):
                bx(q - .8, q + .8, y - .5, y + .5, 0, .5, 'mGris', .03); bx(q - .68, q + .68, y - .3, y + .42, .5, 3.95, 'wood', .06)
                with G.at(q, y - .1, .5, rz=-.45):
                    lathe(0, 0, 0, [(.40, 0), (.42, .1), (.36, .5), (.42, 1.0), (.56, 1.7), (.58, 2.05), (.44, 2.3), (.24, 2.42)], 'or_', 28, True)
                    for z, w in ((.12, .425), (.42, .38), (.72, .39), (1.02, .435)): lathe(0, 0, z, [(w, 0), (w + .012, .05), (w + .012, .12), (w, .17)], 'bleuA', 28, cap=False)
                    [lathe(0, 0, 2.02 + k * .07, [(.60 - k * .035, 0), (.60 - k * .035, .045)], ('granR', 'bleuA', 'or_', 'bleuA')[k], 28, cap=False) for k in range(4)]
                    for a in (-1, 1): tube([(a * .56, -.12, 1.72), (a * .3, -.56, 1.42), (-a * .24, -.60, 1.66)], .085, 'or_', 10); ball(-a * .27, -.6, 1.7, .1, 'or_'); bx(-a * .3 - .03, -a * .3 + .03, -.68, -.62, 1.6, 2.05, 'bleuA', .01)
                    # la tête et la coiffe
                    ball(0, -.1, 2.72, .27, 'or_', (.92, .95, 1.18)); [ball(a * .1, -.345, 2.77, .042, 'statM', (1.3, .5, .7)) for a in (-1, 1)]; [ball(a * .1, -.37, 2.77, .022, 'iron') for a in (-1, 1)]; [tube([(a * .04, -.36, 2.85), (a * .11, -.355, 2.875), (a * .19, -.30, 2.84)], .012, 'iron', 6) for a in (-1, 1)]; ball(0, -.38, 2.68, .035, 'or_', (.8, 1, 1.6)); ball(0, -.355, 2.575, .05, 'granR', (1.3, .5, .5)); lathe(0, -.32, 2.16, [(.035, 0), (.05, .28)], 'bleuA', 10)
                    for k in range(13):   # la coiffe rayée descend sur les épaules
                        m = 'bleuA' if k % 2 else 'or_'; a = k / 12 * pi; tube([(.36 * math.cos(a), -.02, 2.74 + .36 * math.sin(a)), (.40 * math.cos(a) * 1.05, .12, 2.70 + .33 * math.sin(a))], .062, m, 8)
                    for a in (-1, 1): [bx(a * (.40 - .0) - .11, a * .40 + .11, -.34 + k * .0, -.02, 2.10 + k * .08, 2.175 + k * .08, 'bleuA' if k % 2 else 'or_', .015) for k in range(9)]
                    ball(0, .1, 2.8, .36, 'bleuA', (1, .8, 1.02)); lathe(0, -.36, 3.02, [(.03, 0), (.045, .1), (0, .2)], 'or_', 10)
            [bx(q, q + .5, 8.7, 8.8, 1.0 + z, 1.42 + z, 'granR' if (i + k) % 2 else 'or_', .02) for i, q in enumerate(np.arange(-1.8, 1.8, .56)) for k, z in enumerate(np.arange(0, 3.0, .5))]
    # la grande voûte à caissons, ses arcs doubleaux au droit des pilastres
    RY, RZ = 9.5, 4.6; AA = np.linspace(0, pi * .62, 20); vt = lambda a, k=0: (YB_ - .1 - RY * (1 - math.cos(a)) - k * math.cos(a) * 1.0, HM + RZ * math.sin(a) - k * math.sin(a))
    for a, b in zip(AA[:-1], AA[1:]): (ya, za), (yb, zb) = vt(a), vt(b); quad((-13, ya, za), (13, ya, za), (13, yb, zb), (-13, yb, zb), 'pL')
    for x in (-11.5, -4.25, 4.25, 11.5):
        for a, b in zip(AA[:-1], AA[1:]):
            (ya, za), (yb, zb) = vt(a, .28), vt(b, .28); (yc, zc_), (yd, zd) = vt(a, -.1), vt(b, -.1); quad((x - .55, ya, za), (x + .55, ya, za), (x + .55, yb, zb), (x - .55, yb, zb), 'lime'); [quad((x + q * .55, ya, za), (x + q * .55, yb, zb), (x + q * .55, yd, zd), (x + q * .55, yc, zc_), 'lime') for q in (-1, 1)]; [line((x + q * .5, ya, za), (x + q * .5, yb, zb), .05, 'or_', 6) for q in (-1, 1)]
    for a in np.linspace(.13, pi * .56, 7):
        y, z = vt(a, .05); t = a
        for x0, x1 in ((-10.9, -4.85), (-3.65, 3.65), (4.85, 10.9)):
            n = round((x1 - x0) / 1.22)
            for k in range(n):
                x = x0 + (k + .5) * (x1 - x0) / n
                with G.at(x, y, z, rx=a): bx(-.52, .52, -.08, .06, -.5, .5, 'lime', .03) if False else [bx(u0, u1, -.12, .08, v0, v1, 'lime', .02) for u0, u1, v0, v1 in ((-.56, .56, .42, .52), (-.56, .56, -.52, -.42), (-.56, -.46, -.42, .42), (.46, .56, -.42, .42))]; bx(-.46, .46, -.03, .06, -.42, .42, 'bleuA', 0); [ball(.14 * math.cos(w_), -.06, .14 * math.sin(w_), .075, 'or_') for w_ in np.arange(6) * pi / 3]; ball(0, -.09, 0, .08, 'or_')
    for s in (-1, 1):
        with G.at(s * W, 0, 0, rz=-s * pi / 2):
            masonry(-10, 10, 0, 5.4, .02, 'pL', .95, .5); masonry(-10, 7, 5.8, 13.6, .06, 'pL', 1.2, .62); bx(-10, 10, .1, .4, 0, 14, 'pL', 0); bx(-10, 10, -.3, .1, 5.5, 5.72, 'stone', .04); bx(-10, 10, -.12, .05, 0, .5, 'mRou', .03)
            for x in (-4.4, 0.2, 4.8):   # niches rouges et leurs marbres
                ring(1.9, 4.1, .26, -.34, .1, 'lime', x, .5, n=14); plate(arch(1.9, 4.1, x=x, z=.5), -.2, .06, 'velours'); bx(x - 1.15, x + 1.15, -.3, .1, .4, .55, 'mBl', .03)
    for x, y, n_, s_, rz, m, soc, h in ((-10.6, 4.4, 'apotre', 1.15, .9, 'statM', 'mGris', 1.0), (-10.6, -.2, 'roma', 1.1, .7, 'statM', 'mGris', 1.0), (10.6, 4.4, 'saintlouis', 1.15, -.9, 'statM', 'mGris', 1.0), (10.6, -.2, 'assise', 1.0, -1.4, 'statM', 'mGris', .8)):
        if n_ in ('saintlouis', 'apotre'): n_ = 'venus'; h = 1.0; s_ = 1.1
        if n_ == 'roma': n_ = 'apotre'; h = 1.0; s_ = 1.15
        socle(x, y, .95, h, soc); sculpture(n_, x, y, h, m, s_, rz)
    socle(4.3, 1.6, 1.35, .95, 'mGris'); sculpture('venus', 4.3, 1.6, .95, 'statM', 1.42, -.2); barriere([(3.1, .4), (5.5, .4)])
    with G.at(-5.4, .3, 0, rz=.62): bx(-1.15, 1.15, -2.5, 2.5, .1, .85, 'mRou', .04); bx(-1.25, 1.25, -2.6, 2.6, 0, .16, 'mBl', .03); bx(-1.22, 1.22, -2.57, 2.57, .82, .95, 'mBl', .03); sculpture('sphinx', 0, .05, .95, 'granS', 1.38)
    S['block'] += [(-5.4 + d * -.58, .3 + d * .81, 1.45) for d in (-1.7, 0, 1.7)]
    for x, y in ((-3.9, 5.2), (3.9, 5.2)): socle(x, y, .75, 1.1, 'mVert'); lathe(x, y, 1.1, [(.18, 0), (.2, .05), (.08, .14), (.12, .22), (.36, .55), (.4, .8), (.34, .98), (.22, 1.06), (.3, 1.2), (.32, 1.24)], 'bronzeA', 26); lathe(x, y, 1.62, [(.385, 0), (.41, .02), (.41, .2), (.385, .22)], 'granR', 26, cap=False)
    # un sarcophage de marbre à strigiles
    with G.at(8.3, -2.6, 0, rz=-.35): bx(-1.5, 1.5, -.55, .55, .12, 1.05, 'statM', .04); bx(-1.6, 1.6, -.65, .65, 0, .16, 'mGris', .03); bx(-1.58, 1.58, -.62, .62, 1.05, 1.2, 'statM', .04); plate([(-1.5, 1.2), (1.5, 1.2), (1.3, 1.5), (-1.3, 1.5)], -.5, .5, 'statM'); [tube([(q, -.57, .25), (q + .06, -.6, .45), (q - .04, -.6, .72), (q + .03, -.57, .95)], .035, 'statM', 6) for q in np.arange(-1.35, 1.4, .13) if abs(q) > .32]; lathe(0, -.5, .6, [(.3, 0)], 'statM', 6) if False else None; plate([(.28 * math.cos(a), .62 + .28 * math.sin(a)) for a in np.linspace(0, 2 * pi, 25)[:-1]], -.64, -.5, 'mBl'); ball(0, -.62, .62, .14, 'statM')
    S['block'] += [(7.5, -2.3, .85), (8.3, -2.6, .85), (9.2, -2.9, .85)]
    for x, y, n_ in ((-2.6, 4.9, 'L0'), (2.6, 4.9, 'L1'), (-9.6, 1.9, None), (9.6, 1.9, None), (-9.4, -4.0, None)): torchere(x, y, n_, 2.2, 330 if n_ else 230)
    S['walk'] += [[(-9.8, -6.2, 0), (9.8, -6.2, 0), (10.2, 5.0, 0), (-10.2, 5.0, 0)], [(-9.0, 4.8, 0), (-6.2, 4.8, 0), (-6.2, 9.0, 0), (-9.0, 9.0, 0)]]; S['pts'].update(start=[-7.6, 5.4, 0], montee=[0, 5.3, 0], cour=[-7.6, 6.6, 0]); S['exits'].update(sortie=[-7.6, 6.6, 1])
    go(V, dict(pos=(0, -17.0, 7.2), look=(0, 3, 3.9), fov=45), ['L0', 'L1', 'L2'], fog=('#5a4c40', 26, 60, .12, 0))
