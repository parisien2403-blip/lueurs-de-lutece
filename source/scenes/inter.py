# boîte à outils des intérieurs et de l'usine : parquet, lambris, plafonds, cadrans, pendules, engrenages, tuyaux, manomètres
from riche import *; import deco as D
def parquet(mat, x0, x1, y0, y1, lg=(1.3, 2.4), w=.27, zj=-.12):
    y = y0; k = 0
    while y < y1:
        x = x0 - (k % 3) * .6
        while x < x1: L = R.uniform(*lg); a, b = max(x, x0), min(x + L, x1); (b - a > .1) and bx(a + .007, b - .007, y, y + w - .012, -.08, R.gauss(0, .004), mat, .014); x += L
        y += w; k += 1
    bx(x0 - .2, x1 + .2, y0 - .2, y1 + .1, -.4, zj, 'joint')
def lambris(w, h, enduit_, bois1, bois2, hl=1.35, trous=(), pas=.82):
    """mur enduit, lambris à panneaux moulurés, corniche ; trous = (x0, x1, z1)"""
    xs = [-w / 2] + [v for t in trous for v in t[:2]] + [w / 2]
    for a, b in zip(xs[::2], xs[1::2]):
        bx(a, b, 0, .2, 0, h, enduit_, .02); bx(a, b, -.06, .02, 0, hl, bois1, .01); bx(a, b, -.14, .02, hl, hl + .1, bois2, .025); bx(a, b, -.11, .02, 0, .2, bois2, .02)
        n = max(1, int((b - a) / pas)); p = (b - a) / n
        for q in range(n): x = a + p * (q + .5); bx(x - p * .38, x + p * .38, -.085, -.05, .32, hl - .12, bois2, .02); bx(x - p * .31, x + p * .31, -.105, -.07, .4, hl - .2, bois1, .03)
    for t in trous: bx(t[0], t[1], 0, .2, t[2], h, enduit_, .02)
    bx(-w / 2, w / 2, -.24, .05, h - .3, h, bois2, .04); bx(-w / 2, w / 2, -.14, .05, h - .44, h - .32, bois1, .03)
def plafond(h, mat, poutre, xs, x0=-10, x1=10, y0=-9, y1=6, e=.17, p=.36, maitresse=None):
    bx(x0, x1, y0, y1, h, h + .2, mat, .02)
    for x in xs: bx(x - e, x + e, y0, y1, h - p, h, poutre, .035)
    if maitresse is not None: bx(x0, x1, maitresse - .2, maitresse + .2, h - .55, h - .22, poutre, .05)
def cadran(x, y, z, r, rim='brass', face='email', h=None, sec=False):
    """cadran d'émail : lunette tournée, chiffres en bâtons, chemin de fer, aiguilles bleuies ; h = heure (h, m)"""
    hh, mm = h or (R.randrange(12), R.randrange(60))
    with G.at(x, y, z, rx=pi / 2):
        lathe(0, 0, 0, [(r * 1.12, 0), (r * 1.14, r * .1), (r * 1.06, r * .2), (r * .98, r * .16)], rim, 40, cap=False); lathe(0, 0, 0, [(r * 1.02, 0), (r * 1.02, r * .09), (0, r * .1)], face, 40)
        k = r * .1
        for q in range(12):
            a = q * pi / 6; b_ = q % 3 == 0; box(r * .8 * math.sin(a), r * .8 * math.cos(a), k + .003, r * (.075 if b_ else .045), r * .2, .006, 'encre', 0, rz=-a)
        if r > .2: [box(r * .95 * math.sin(a), r * .95 * math.cos(a), k + .002, r * .015, r * .05, .005, 'encre', 0, rz=-a) for a in np.linspace(0, 2 * pi, 61)[:-1]]
        for a, L, w, zz in ((2 * pi * (hh + mm / 60) / 12, .52, .085, .012), (2 * pi * mm / 60, .8, .055, .02)):
            sa, ca = math.sin(a), math.cos(a); box(sa * L * r * .42, ca * L * r * .42, k + zz * r * 3, r * w, r * L, .008, 'bleui', 0, rz=-a); ball(sa * L * r * .62, ca * L * r * .62, k + zz * r * 3, r * w * .95, 'bleui', (1, 1, .25))
        ball(0, 0, k + r * .05, r * .075, 'brass', (1, 1, .6))
def balancier(x, y, z, L, r, m='brass', a=0): X, Z = x + L * math.sin(a), z - L * math.cos(a); line((x, y, z), (X, y, Z), .012, m, 6); ball(X, y, Z, r, m, (1, .3, 1)); ball(X, y - r * .22, Z, r * .55, 'dore', (1, .3, 1))
def matieres_h():
    M('email', '#f6efdc', '#e4d6b4', scale=2, bump=.02, var=.06, rough=.25); M('encre', '#1c1a22', rough=.6, bump=0, var=0); M('bleui', '#1e2c5a', '#141c3a', metal=.6, rough=.25, bump=0, var=.1)
def coucou(x, z, s=1, y=0):
    """coucou : chalet sculpté, feuillage, oiseau à sa porte, chaînes et pommes de pin"""
    with G.at(x, y, z, sc=s):
        bx(-.24, .24, -.24, 0, -.28, .26, 'woodL', .02); [plate([(q * .4, .16), (q * .4, .24), (0, .56), (0, .47)] if q > 0 else [(-.4, .24), (-.4, .16), (0, .47), (0, .56)], -.34, .0, 'woodR') for q in (-1, 1)]; plate([(-.24, .24), (.24, .24), (0, .48)], -.22, 0, 'woodL')
        cadran(0, -.24, -.03, .16); bx(-.06, .06, -.26, -.2, .2, .34, 'encre', .005); ball(0, -.28, .26, .042, 'toileB'); line((0, -.3, .26), (0, -.36, .255), .009, 'dore', 4)
        for q in range(14): a = q * pi / 13 - pi; leaves([(.3 * math.cos(a) * 1.0, -.27, -.1 + .26 * math.sin(a))], .1, 'leaf')
        for q, L in ((-.12, .75), (.12, .98)): line((q, -.14, -.28), (q, -.14, -.28 - L), .007, 'brass', 4); lathe(q, -.14, -.28 - L - .16, [(.0, 0), (.035, .04), (.045, .1), (.02, .16)], 'copper', 10)
        balancier(0, -.12, -.28, .42, .05, a=.2)
def regulateur(x, z, s=1, y=0, a=.12):
    """régulateur mural : caisse vitrée, balancier de laiton"""
    with G.at(x, y, z, sc=s):
        bx(-.27, .27, -.2, 0, -.95, .3, 'acajouF', .02); bx(-.21, .21, -.215, -.19, -.88, .24, 'fondN', .005); [bx(q * .245 - .03, q * .245 + .03, -.25, -.18, -.95, .3, 'acajou', .015) for q in (-1, 1)]; bx(-.34, .34, -.28, 0, .3, .38, 'acajou', .025); bx(-.32, .32, -.27, 0, -1.03, -.95, 'acajou', .025)
        plate([(-.3, .38), (.3, .38), (.16, .52), (0, .6), (-.16, .52)], -.22, 0, 'acajou'); ball(0, -.12, .64, .045, 'dore'); [lathe(q * .28, -.14, .38, [(.03, 0), (.02, .04), (.035, .08), (0, .14)], 'dore', 10) for q in (-1, 1)]; plate([(-.2, -1.03), (.2, -1.03), (0, -1.2)], -.18, 0, 'acajou')
        cadran(0, -.2, .02, .18); balancier(0, -.235, -.18, .52, .085, a=a); [(line((q, -.23, -.2), (q, -.23, -.44), .005, 'brass', 4), cyl(q, -.23, -.6, .028, .16, 'brass', 12)) for q in (-.11, .11)]
def oeil(x, z, r, y=0, m='acajouF'):
    with G.at(x, y, z, rx=pi / 2): lathe(0, 0, 0, [(r * 1.45, 0), (r * 1.48, .05), (r * 1.3, .1), (r * 1.12, .06)], m, 40, cap=False)
    cadran(x, y - .03, z, r)
def comtoise(x, y, rz=0, s=1, m=('acajou', 'acajouF'), a=.1):
    """horloge comtoise debout : gaine galbée, lunette vitrée, fronton, balancier lyre"""
    with G.at(x, y, 0, rz=rz, sc=s):
        bx(-.4, .4, -.24, .24, 0, .14, m[1], .025); bx(-.36, .36, -.22, .22, .14, .6, m[0], .03); bx(-.27, .27, -.235, -.2, .22, .52, m[1], .02)
        P = [(-.27, .6), (.27, .6), (.3, 1.0), (.24, 1.45), (.27, 1.85), (-.27, 1.85), (-.24, 1.45), (-.3, 1.0)]; plate(P, -.19, .19, m[0]); [tube([(q * .27, -.2, .62), (q * .3, -.2, 1.0), (q * .24, -.2, 1.45), (q * .27, -.2, 1.84)], .025, m[1], 8) for q in (-1, 1)]
        plate([(-.17, .72), (.17, .72), (.2, 1.0), (.15, 1.45), (.17, 1.76), (-.17, 1.76), (-.15, 1.45), (-.2, 1.0)], -.205, -.185, 'fondN')
        bx(-.4, .4, -.27, .24, 1.85, 1.93, m[1], .02); bx(-.36, .36, -.25, .22, 1.93, 2.55, m[0], .025); bx(-.42, .42, -.29, .25, 2.55, 2.63, m[1], .025); plate([(-.4, 2.63), (.4, 2.63), (.3, 2.78), (.1, 2.84), (0, 2.95), (-.1, 2.84), (-.3, 2.78)], -.24, .2, m[0]); ball(0, -.02, 3.0, .055, 'dore'); [lathe(q * .36, -.1, 2.63, [(.035, 0), (.02, .05), (.045, .1), (0, .18)], 'dore', 10) for q in (-1, 1)]
        cadran(0, -.25, 2.24, .24, 'dore'); balancier(0, -.225, 1.8, .72, .12, a=a); [(line((q, -.22, 1.78), (q, -.22, 1.35), .005, 'brass', 4), cyl(q, -.22, 1.12, .035, .23, 'brass', 12)) for q in (-.1, .1)]
def engrenage(x, y, z, r, n, m='brass', t=.07, a0=0, ray=5):
    """roue dentée, dans le plan du mur : jante, denture, rayons galbés, moyeu"""
    with G.at(x, y, z, rx=pi / 2):
        lathe(0, 0, -t / 2, [(r * .78, 0), (r * .78, t), (r, t), (r, 0), (r * .78, 0)], m, 48, cap=False); w = 2 * pi * r / n * .5
        for q in range(n): a = a0 + q * 2 * pi / n; box((r + .035 * r + .02) * math.cos(a), (r + .035 * r + .02) * math.sin(a), 0, r * .12 + .04, w, t * .94, m, .008, rz=a)
        for q in range(ray): a = a0 + q * 2 * pi / ray; tube([(r * .14 * math.cos(a), r * .14 * math.sin(a), 0), (r * .47 * math.cos(a + .12), r * .47 * math.sin(a + .12), 0), (r * .8 * math.cos(a), r * .8 * math.sin(a), 0)], [r * .075, r * .05, r * .07], m, 8)
        lathe(0, 0, -t * .8, [(0, 0), (r * .19, 0), (r * .19, t * 1.6), (r * .1, t * 1.9), (0, t * 1.9)], m, 24); lathe(0, 0, t, [(r * .06, 0), (r * .06, t * .6), (0, t * .7)], 'iron', 12)
def rivets(x0, x1, y, z, n, m='iron'): [ball(x, y, z, .03, m) for x in np.linspace(x0, x1, n)]
def mano(x, y, z, r=.15):
    with G.at(x, y, z, rx=pi / 2): lathe(0, 0, 0, [(r, 0), (r * 1.08, .04), (r * .92, .06)], 'brass', 24); lathe(0, 0, .05, [(r * .86, 0), (r * .86, .006)], 'paper', 24); [box(.7 * r * math.cos(a), .7 * r * math.sin(a), .062, r * .16, .008, .004, 'black', 0, rz=a) for a in np.linspace(-.6, 3.74, 8)]; line((0, 0, .066), (r * .4, r * .5, .066), .007, 'black', 4)
def volant(x, y, z, r, mat='rougeV'):
    with G.at(x, y, z, rx=pi / 2): tube([(r * math.cos(t), r * math.sin(t), 0) for t in np.linspace(0, 2 * pi, 34)], .045 * r / .4, mat, 9); [line((0, 0, 0), (r * math.cos(a), r * math.sin(a), 0), .03 * r / .4, mat, 6) for a in np.linspace(.3, 2 * pi + .3, 6)[:-1]]; lathe(0, 0, -.05, [(.09 * r / .4, 0), (.1 * r / .4, .08), (0, .12)], 'brass', 16)
def tuyau(P, r, mat='tole', bride='fonte', pas=1.5):
    tube(P, r, mat, 14)
    for a, b in zip(P[:-1], P[1:]):
        a, b = np.array(a, float), np.array(b, float); L = np.linalg.norm(b - a); d = (b - a) / max(L, 1e-6)
        for t in ([L / 2] if L < 1.4 else np.arange(.4, L - .2, pas)): p = a + d * t; tube([tuple(p - d * .06), tuple(p + d * .06)], r * 1.28, bride, 14)
def chaine(x, y, z0, z1, r=.05):
    for k in range(int((z1 - z0) / (r * 3.1))): ball(x, y, z0 + k * r * 3.1, r, 'iron', (1, .45, 1.7) if k % 2 else (.45, 1, 1.7))
def tas(x, y, r, h, n, mat, g=(.14, .32)): C = [(x + R.gauss(0, r * .42), y + R.gauss(0, r * .36)) for _ in range(n)]; blobs([(a, b, max(0, h * (1 - math.hypot(a - x, b - y) / r)) * R.uniform(.3, 1)) for a, b in C], [(q, q * .9, q * .8) for q in NR.uniform(*g, n)], mat)
def caisse(x, y, s, rz, z=0, t=None, m='charbon'):
    crate(x, y, z, s, rz)
    if t:
        with G.at(x, y, z, rz): text(t, 0, -s / 2 - .035, s * .42, s * .24, m, ext=.003)
