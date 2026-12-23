# le mobilier et les décors communs aux salles de la Salpêtrière (1889, la nuit)
from gare_kit import *; from inter import *; from int89 import *; import deco as D, kit as _K
def mats_h():
    D.mats(); [MATS.pop(n, None) for n in ('platre', 'win')]
    Glow('win', '#101f48', .55, .5, '#26427e'); Glow('opG', '#ffcf8a', 3.0, .12, '#ffe8bc'); Glow('lune', '#dfe8ff', 3, .2, '#ffffff')
    M('mur_h', '#ead9b2', '#d8c394', scale=1.1, bump=.12, var=.05, rough=.85); M('mur_v', '#8fae98', '#74947e', scale=1.1, bump=.12, var=.06, rough=.8)
    M('faB', '#f0ece0', '#e0dac8', scale=2, bump=.03, var=.07, rough=.16); M('faV', '#3f7f74', '#2c5f56', scale=2, bump=.03, var=.14, rough=.16); M('faBl', '#2f5a94', '#20406c', scale=2, bump=.03, var=.14, rough=.16)
    M('parq', '#a06a38', '#7c4e28', scale=5, bump=.06, var=.2, hue=.006, rough=.34); bois('boisBl', '#e8dcc0', '#cdbd98', '#9a8660', sc=.8, var=.05, us=.1, ru=.5)
    M('or_', '#e2b04a', '#8a5a1a', metal=1, rough=.28, scale=2, bump=.08, var=.12); M('laiton', '#d8a848', '#94682a', metal=1, rough=.24, scale=2, bump=.05, var=.1)
    M('tole_b', '#f4f2ea', '#dcd8cc', scale=3, bump=.04, var=.05, rough=.22); M('lin', '#fbf7ec', '#e6decc', scale=5, bump=.25, var=.05, rough=.92); M('linG', '#dfe4e2', '#c2cac8', scale=5, bump=.25, var=.05, rough=.92)
    Glow('braiseP', '#ff6a1c', 5, .5, '#ffb040'); M('ivoire', '#f4ead2', '#dccaa4', rough=.3, bump=.02, var=.05)
def hongrie(x0, x1, y0, y1, L=1.15, w=.2, m='parq'):
    """parquet en point de Hongrie ciré"""
    n = max(1, round((x1 - x0) / L)); L = (x1 - x0) / n; h = L * .55; e = .006
    for i in range(n):
        a, b = x0 + i * L + e, x0 + (i + 1) * L - e; s = 1 if i % 2 else -1
        for y in np.arange(y0 - h - w, y1 + h, w):
            ya, yb = (y, y + h) if s > 0 else (y + h, y); P = [(a, ya + e), (b, yb + e), (b, yb + w - e), (a, ya + w - e)]
            if max(p[1] for p in P) < y0 or min(p[1] for p in P) > y1: continue
            P = [(p[0], min(max(p[1], y0), y1)) for p in P]
            if min(abs(P[3][1] - P[0][1]), 9) + abs(P[2][1] - P[1][1]) < .02: continue
            R_ = R.uniform(-.004, .004); G.add([(*p, R_) for p in P], [np.array([[0, 1, 2, 3]])], m)
    bx(x0 - .3, x1 + .3, y0 - .3, y1 + .3, -.3, -.012, 'joint')
def faience(L, h, t=.3, m='faB', fr='faV', trou=()):
    """soubassement de carreaux de faïence biseautés, frise de couleur et cimaise (local, -y vers la pièce)"""
    n = max(1, round(L / t)); w = L / n; r = max(1, int(h / (t * .5))); hh = h / r; A, B, C = [], [], []
    for j in range(r):
        for i in range(n + (j % 2)):
            a = max(-L / 2, -L / 2 + (i - .5 * (j % 2)) * w); b = min(L / 2, -L / 2 + (i + 1 - .5 * (j % 2)) * w)
            if b - a < .03: continue
            (C if j == r - 2 else B if j in (0, r - 1) else A).append(((a + b) / 2, -.03, (j + .5) * hh, b - a - .008))
    for Q, mm in ((A, m), (B, fr), (C, 'faBl')): Q and boxes([q[:3] for q in Q], [(q[3], .06, hh - .008) for q in Q], mm, .014)
    bx(-L / 2, L / 2, -.02, 0, 0, h, 'joint'); bx(-L / 2, L / 2, -.1, 0, h, h + .07, 'faV', .02); bx(-L / 2, L / 2, -.12, 0, 0, .14, 'faV', .03)
def fen_nuit(x, z, w, h, cad='stone', rideau=None, lune=False):
    """haute fenêtre à arc et petits bois, la nuit bleue derrière"""
    plate(arch(w, h, n=14, x=x, z=z), -.035, -.03, 'win'); ring(w, h, .2, -.16, .02, cad, x, z, n=14); ring(w - .12, h - .06, .07, -.1, -.02, 'boisBl', x, z, n=14); bx(x - w / 2 - .26, x + w / 2 + .26, -.3, 0, z - .16, z, cad, .03)
    zc = z + h - w / 2; bx(x - .04, x + .04, -.11, -.03, z, z + h - .06, 'boisBl', .01); bx(x - w / 2 + .05, x + w / 2 - .05, -.11, -.03, zc - .04, zc + .04, 'boisBl', .01)
    for q in (-1, 1): bx(x + q * w * .25 - .016, x + q * w * .25 + .016, -.08, -.03, z, zc, 'boisBl', .005)
    k = max(2, round((zc - z) / .62)); [bx(x - w / 2 + .05, x + w / 2 - .05, -.08, -.03, z + (zc - z) * i / k - .016, z + (zc - z) * i / k + .016, 'boisBl', .005) for i in range(1, k)]
    for a in (pi / 4, 3 * pi / 4): line((x, -.06, zc), (x + (w / 2 - .06) * math.cos(a), -.06, zc + (w / 2 - .06) * math.sin(a)), .018, 'boisBl', 6)
    if lune: ball(x + w * .13, -.032, zc - .35, .13, 'lune', (1, .05, 1))
    if rideau:
        zt = z + h + .3; line((x - w / 2 - .5, -.3, zt), (x + w / 2 + .5, -.3, zt), .03, 'laiton', 8); [ball(x + q * (w / 2 + .53), -.3, zt, .06, 'laiton') for q in (-1, 1)]
        for q in (-1, 1): rideau_plis(x + q * (w / 2 + .22), z - .5, zt, .55, rideau, 4, -.3, q)
def rideau_plis(x, z0, z1, w, m, plis=5, y=-.3, q=1, noue=True):
    U = np.linspace(-w / 2, w / 2, plis * 8 + 1); T = np.linspace(0, 1, 13); V = []
    for t in T: s = 1 - (.5 * math.exp(-((t - .6) / .13) ** 2) if noue else 0); V += [(x + q * w * (.5 - .5 * s) + u * s, y - .06 * math.sin((u / w + .5) * plis * 2 * pi) * (.5 + .5 * t), z1 - (z1 - z0) * t) for u in U]
    n = len(U); G.add(V, [np.array([[a * n + b, a * n + b + 1, (a + 1) * n + b + 1, (a + 1) * n + b] for a in range(12) for b in range(n - 1)])], m, True)
    noue and lathe(x + q * w * .25, y, z1 - (z1 - z0) * .6 - .03, [(w * .27, 0), (w * .29, .03), (w * .27, .06)], 'or_', 14, cap=False)
def couronne_gaz(x, y, z, top, name=None, r=.85, n=6, E=520):
    """grande suspension de laiton à six globes d'opaline, au gaz"""
    line((x, y, top), (x, y, z + .75), .025, 'laiton', 8); lathe(x, y, top - .12, [(.0, 0), (.16, .04), (.2, .12)], 'laiton', 18); lathe(x, y, z - .12, [(0, 0), (.05, .03), (.12, .12), (.06, .26), (.16, .42), (.1, .6), (.03, .9)], 'laiton', 22); lathe(x, y, z + .12, [(r * .62 - .02, 0), (r * .62 + .02, .02), (r * .62, .05)], 'laiton', 40, cap=False)
    for k in range(n):
        a = k * 2 * pi / n; c, s = math.cos(a), math.sin(a); tube([(x + .08 * c, y + .08 * s, z + .4), (x + r * .4 * c, y + r * .4 * s, z + .1), (x + r * .8 * c, y + r * .8 * s, z + .0), (x + r * c, y + r * s, z + .14)], .022, 'laiton', 7); lathe(x + r * c, y + r * s, z + .14, [(.03, 0), (.075, .03), (.06, .07)], 'laiton', 12); globe_op(x + r * c, y + r * s, z + .34, .15, name)
    lamp_light(x, y, z + .3, name, E, (1, .74, .44), .6)
def globe_op(x, y, z, r, name=None):
    """bec de gaz : une vraie flamme dans sa tulipe de verre dépoli, ouverte en haut"""
    'verreT' in MATS or (Glow('verreT', '#e89a4a', .75, .5, '#ffcf90'), Glow('fGaz', '#ff9a34', 9, .5, '#fff0b8'))
    lathe(x, y, z - r * .95, [(r * .3, 0), (r * .8, r * .25), (r * 1.0, r * .8), (r * .86, r * 1.35), (r * 1.08, r * 1.75)], 'verreT', 20, cap=False); lathe(x, y, z - r * 1.02, [(r * .34, 0), (r * .36, r * .12), (r * .2, r * .16)], 'laiton', 14); lathe(x, y, z + r * .78, [(r * 1.07, 0), (r * 1.12, r * .05), (r * 1.06, r * .1)], 'or_', 20, cap=False)
    with (G.grp(name) if name else D._nul()): lathe(x, y, z - r * .35, [(0, 0), (r * .34, r * .3), (r * .42, r * .75), (r * .26, r * 1.35), (r * .1, r * 1.85), (0, r * 2.15)], 'fGaz', 12)
def corniche(w, z, d=.55, m='stone', dent=True):
    bx(-w / 2, w / 2, -d * .45, .05, z, z + .22, m, .04); bx(-w / 2, w / 2, -d * .8, .05, z + .22, z + .36, m, .03); bx(-w / 2, w / 2, -d, .05, z + .36, z + .5, m, .04); bx(-w / 2, w / 2, -d * .47, .02, z - .07, z - .0, 'or_', .02)
    dent and boxes([(x, -d * .55, z + .15) for x in np.arange(-w / 2 + .15, w / 2, .3)], (.15, .14, .14), m, .02)
def flacons(x0, x1, y, z, n, h=.3):
    for k in range(n): x = x0 + (x1 - x0) * (k + .5) / n; q = R.uniform(.7, 1.15); m = ('verreV', 'verreA', 'verreB', 'tole_b', 'verreA')[R.randrange(5)]; lathe(x, y, z, [(.055 * q, 0), (.06 * q, h * .55 * q), (.025 * q, h * .72 * q), (.03 * q, h * .9 * q), (.0, h * .92 * q)], m, 12)
def vitrine(w=2.6, h=3.4, rang=4):
    """grande armoire à pharmacie vitrée, éclairée de l'intérieur"""
    bx(-w / 2, w / 2, -.5, 0, 0, .95, 'acajou', .03); bx(-w / 2 - .08, w / 2 + .08, -.58, 0, .95, 1.04, 'noyer', .03); bx(-w / 2, w / 2, -.06, 0, 1.0, h, 'acajou', .02); [bx(q * (w / 2 - .05) - .05, q * (w / 2 - .05) + .05, -.42, 0, 1.0, h, 'acajou', .02) for q in (-1, 1)]; bx(-w / 2 - .1, w / 2 + .1, -.52, 0, h, h + .16, 'noyer', .03); plate([(-w * .42, h + .16), (w * .42, h + .16), (w * .2, h + .4), (0, h + .55), (-w * .2, h + .4)], -.42, -.1, 'acajou'); [bx(-w / 2 + k * w / 3 + .1, -w / 2 + (k + 1) * w / 3 - .1, -.53, -.5, .16, .82, 'noyer', .015) for k in range(3)]; [ball(-w / 2 + (k + .85) * w / 3, -.55, .5, .035, 'laiton') for k in range(3)]
    for j in range(rang): z = 1.1 + j * (h - 1.2) / rang; bx(-w / 2 + .05, w / 2 - .05, -.38, -.05, z - .03, z, 'noyer', .008); flacons(-w / 2 + .15, w / 2 - .15, -.2, z, int(w / .17), (h - 1.2) / rang * .8)
    for k in range(4): x = -w / 2 + .05 + k * (w - .1) / 3; bx(x - .025, x + .025, -.46, -.42, 1.04, h, 'noyer', .008)
    lamp_light(0, -.75, h - .3, None, 30, (1, .8, .5), .2)
def paravent(x, y, rz, n=3, h=1.65, w=.62, m='lin'):
    with G.at(x, y, 0, rz=rz):
        for k in range(n):
            a = .45 * (1 if k % 2 else -1); x0 = (k - n / 2) * w * math.cos(.45); y0 = 0 if k % 2 == 0 else -w * math.sin(.45); x1 = x0 + w * math.cos(.45); y1 = -w * math.sin(.45) if k % 2 == 0 else 0; [line((p, q, 0), (p, q, h), .028, 'boisBl', 8) for p, q in ((x0, y0), (x1, y1))]; [line((x0, y0, z), (x1, y1, z), .02, 'boisBl', 6) for z in (.14, h - .05)]; [ball(p, q, h + .03, .04, 'laiton') for p, q in ((x0, y0), (x1, y1))]
            U = np.linspace(.04, .96, 41); V = [(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + .02 * math.sin(u * 44), z) for z in (.18, h - .09) for u in U]; G.add(V, [np.array([[i, i + 1, i + 42, i + 41] for i in range(40)] + [[i + 41, i + 42, i + 1, i] for i in range(40)])], m, True)
def poele(x, y, s=1, top=8, coude=None):
    """poêle de faïence et de fonte, sa porte rougeoyante"""
    with G.at(x, y, 0, sc=s):
        lathe(0, 0, 0, [(.72, 0), (.72, .05), (.68, .07)], 'laiton', 32); lathe(0, 0, .06, [(.5, 0), (.52, .12), (.42, .2)], 'ironG', 28); lathe(0, 0, .26, [(.42, 0), (.43, 1.0)], 'faV', 28, False); [lathe(0, 0, z, [(.44, 0), (.49, .04), (.44, .08)], 'laiton', 32, cap=False) for z in (.24, .72, 1.2)]; lathe(0, 0, 1.26, [(.47, 0), (.49, .08), (.36, .2), (.2, .3), (.12, .36)], 'ironG', 28); bx(-.2, .2, -.47, -.38, .36, .68, 'ironG', .03); bx(-.14, .14, -.485, -.46, .42, .62, 'braiseP', .01); [bx(-.14 + k * .09 - .008, -.14 + k * .09 + .008, -.5, -.48, .42, .62, 'ironG', .003) for k in range(4)]; ball(.17, -.5, .52, .03, 'laiton'); lathe(.12, .05, 1.56, [(.1, 0), (.13, .08), (.1, .16), (.05, .18)], 'copper', 16) if False else None
    line((x, y, 1.5 * s), (x, y, top), .09 * s, 'ironG', 12); [lathe(x, y, z, [(.1 * s, 0), (.12 * s, .03), (.1 * s, .06)], 'laiton', 16, cap=False) for z in np.arange(2.4, top, 1.6)]; lamp_light(x, y - .9 * s, .5, None, 34, (1, .42, .12), .1)
def fleurs(x, y, z, m='flower', s=1):
    lathe(x, y, z, [(.045 * s, 0), (.07 * s, .08 * s), (.035 * s, .17 * s), (.05 * s, .2 * s)], 'tole_b', 14)
    for k in range(7): a = k * 2.4; r = .1 * s * (k / 7) ** .5; line((x, y, z + .18 * s), (x + r * math.cos(a), y + r * math.sin(a), z + .32 * s), .006, 'leaf', 4); ball(x + r * 1.1 * math.cos(a), y + r * 1.1 * math.sin(a), z + (.36 - .06 * (k / 7)) * s, .045 * s, m)
Glow_ = Glow
def nuit_h(): sky('#070a18', '#0a0e20', '#0c1024', strength=.12, clouds=('#000000', 0))
def tableau(x, z, w, h, nom, y=-.06):
    bx(x - w / 2 - .12, x + w / 2 + .12, y - .05, y, z - h / 2 - .12, z + h / 2 + .12, 'or_', .03); bx(x - w / 2 - .03, x + w / 2 + .03, y - .07, y - .04, z - h / 2 - .03, z + h / 2 + .03, 'noyer', .01)
    import ens as E_; E_._quad(nom, [(x - w / 2, y - .08, z - h / 2), (x + w / 2, y - .08, z - h / 2), (x + w / 2, y - .08, z + h / 2), (x - w / 2, y - .08, z + h / 2)], .5)
