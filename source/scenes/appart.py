from hopital import *; import ens as E_, op_kit as O_
# les appartements de Monsieur Eiffel à Montmartre, d'après les photos de Germain : le séjour (boiseries gris perle, grands rideaux orange, canapé fleuri) et la chambre (lit à la couronne drapée, armoire à glace, coiffeuse)
V = 'chambre' if 'chambre' in sys.argv else 'sejour'; C = V == 'chambre'
reset(221 + C); std(); lampmat(); mats_h(); matieres_h(); S = G.sem
sky('#070a18', '#0a0e20', '#0c1024', strength=.06, clouds=('#000000', 0)); MATS.pop('acajou', None); MATS.pop('noyer', None)
bois('acajou', '#7c3a1e', '#4e200e', '#2c1006', sc=.8, var=.08, us=.06, ru=.24); bois('noyer', '#6a4426', '#432814', '#26150a', sc=.8, var=.1, us=.08, ru=.32); bois('marq', '#b07a40', '#7e4e24', '#4a2a10', sc=1.2, var=.2, us=.04, ru=.24); bois('hetre', '#c8a070', '#9c7446', '#6a4a28', sc=.8, var=.08, us=.1, ru=.4)
M('bois_g', '#cfc9b8', '#b8b19e', hue=.0, scale=1.2, bump=.06, var=.03, rough=.6); M('bois_f', '#e2dccb', '#cdc6b2', hue=.0, scale=1.2, bump=.06, var=.03, rough=.55); M('platB', '#f0eadb', '#ddd5c2', hue=.0, scale=1.4, bump=.06, var=.03, rough=.75)
M('orange', '#c8682a', '#9a4618', hue=.0, scale=2.5, bump=.18, var=.07, rough=.62); M('voile', '#f4eee0', '#e2d8c4', hue=.0, scale=4, bump=.1, var=.04, rough=.9); M('fleuri', '#e0d2ac', '#4e5a34', scale=5.5, bump=.12, var=.95, rough=.85); M('tealC', '#4e7480', '#365660', hue=.0, scale=4, bump=.15, var=.06, rough=.85); M('paille', '#c8a468', '#9c7a42', scale=9, bump=.4, var=.12, rough=.8); M('moutarde', '#c8962e', '#9a6e1a', hue=.0, scale=3, bump=.15, var=.08, rough=.75); M('rose_', '#d8a8a0', '#b88680', hue=.0, scale=3, bump=.12, var=.06, rough=.8); M('soieO', '#e0c48c', '#bc9a5c', hue=.0, scale=2.5, bump=.14, var=.06, rough=.5); M('raye', '#ead9bc', '#d8c2a0', hue=.0, scale=1.2, bump=.05, var=.03, rough=.85); M('raye2', '#d6b09c', '#c49a86', hue=.0, scale=1.2, bump=.05, var=.03, rough=.85); M('dentelle', '#fbf5e6', '#e8dcc4', hue=.0, scale=8, bump=.5, var=.05, rough=.9)
marbre('mbN', '#2a2428', '#141014', '#a89a88', .14); marbre('mbG', '#c8c0b4', '#a49a8c', '#6a625a', .2); M('miroir', '#c8d0d4', '#aab4ba', metal=1, rough=.05, bump=0, var=.04); M('bronzeN', '#3a3028', '#1e1814', metal=.8, rough=.32, scale=3, bump=.08, var=.1); M('fourrure', '#b89468', '#86643e', hue=.0, scale=14, bump=1.2, var=.4, rough=.95); M('porcB', '#eef0f0', '#9ab0d0', scale=5, bump=.02, var=.5, rough=.12); M('livA', '#7a2a24', '#541a16', hue=.0, var=.1, bump=.1); M('livB', '#2c4a6a', '#1c3048', hue=.0, var=.1, bump=.1); M('livC', '#5a6a3a', '#3c4826', hue=.0, var=.1, bump=.1); M('livD', '#c8a868', '#9a7c44', hue=.0, var=.1, bump=.1)
Glow('verreT', '#e89a4a', .75, .5, '#ffcf90'); Glow('fGaz', '#ff9a34', 9, .5, '#fff0b8'); Glow('cristal', '#ffe2a8', 1.0, .3, '#fff4d0'); Glow('flamB', '#ff9a34', 10, .5, '#fff0b8'); Glow('abat', '#ffc878', 2.0, .15, '#ffe2ac'); Glow('ens_or', '#ffc860', 1.4, .1, '#ffe0a0')
arealight(-1, -8.5, 5.4, 5, 130, (1, .84, .62), (0, 1, .5)); arealight(2.6, -3, 5, 4, 45, (1, .82, .6), (0, 2, 0)); M('acajP', '#7a3218', '#521c0c', hue=.0, scale=1.6, bump=.03, var=.08, rough=.16)
X, Y0, Y1, H = 4.7, -5.0, 3.3, 4.35
hongrie(-X, X, Y0 - 2, Y1, .92, .15)
def tapis(nm, x, y, w, h, z=.004, rz=0):
    with G.at(x, y, 0, rz=rz): bx(-w / 2, w / 2, -h / 2, h / 2, 0, .022 + z, 'livA', .006); E_._quad(nm, [(-w / 2, -h / 2, .026 + z), (w / 2, -h / 2, .026 + z), (w / 2, h / 2, .026 + z), (-w / 2, h / 2, .026 + z)], .02); [line((q * w / 2, -h / 2 + k * h / 60, .012), (q * (w / 2 + .1), -h / 2 + k * h / 60, .008), .006, 'voile', 4) for q in (-1, 1) for k in range(61)]
def lisr(P, r, m, n=8, k=6):
    P = [np.array(p, float) for p in P]; Q = [2 * P[0] - P[1], *P, 2 * P[-1] - P[-2]]; O = []
    for i in range(1, len(Q) - 2):
        for j in range(k): t = j / k; a, b, c, d = Q[i - 1:i + 3]; O.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    O.append(tuple(P[-1])); r = r if isinstance(r, (list, tuple)) else [r] * len(P); tube(O, [float(v) for v in np.interp(np.linspace(0, 1, len(O)), np.linspace(0, 1, len(r)), r)], m, n)
def pied_g(x, y, z, sx, sy, m, r=.04, o=False):
    """pied galbé Louis XV"""
    d = .07 * z / .45; lisr([(x, y, z), (x + sx * d, y + sy * d, z * .72), (x + sx * d * .2, y + sy * d * .2, z * .35), (x + sx * d * .3, y + sy * d * .3, .05), (x + sx * d * .9, y + sy * d * .9, .02)], [r * 1.3, r * 1.4, r * .8, r * .6, r * .8], m, 10); o and (ball(x + sx * d * 1.1, y + sy * d * 1.1, z * .74, r * 1.1, 'or_'), ball(x + sx * d * .9, y + sy * d * .9, .03, r * .8, 'or_'))
def coussin(x, y, z, a, b, c, m, r=0): 
    with G.at(x, y, z, rz=r): blobs([(0, 0, c / 2)], [(a, b, c)], m)
def fauteuil(x, y, rz, siege='tealC', dos='paille', m='hetre', bras=True, S_=1.):
    with G.at(x, y, 0, rz=rz, sc=S_):
        [pied_g(a, b, .4, np.sign(a), np.sign(b), m, .032) for a in (-.3, .3) for b in (-.3, .27)]; bx(-.36, .36, -.35, .32, .36, .44, m, .04); blobs([(0, -.01, .49)], [(.68, .66, .2)], siege)
        P = [(-.29, .3, .42), (-.33, .35, .75), (-.3, .42, 1.08), (-.12, .45, 1.2), (0, .455, 1.23), (.12, .45, 1.2), (.3, .42, 1.08), (.33, .35, .75), (.29, .3, .42)]; lisr(P, .034, m, 10); lisr([(-.28, .33, .56), (0, .36, .53), (.28, .33, .56)], .028, m, 8); ball(0, .43, 1.25, .04, m, (2, .6, .8))
        U = np.linspace(-1, 1, 11); W = np.linspace(0, 1, 7); V_ = [(u * (.27 + .03 * math.sin(pi * w)) * (1 - .55 * max(0, w - .8)), .35 + .075 * w - .03 * (1 - u * u), .57 + .6 * w * (1 - .1 * u * u)) for w in W for u in U]; G.add(V_, [np.array([[j * 11 + i, j * 11 + i + 1, j * 11 + i + 12, j * 11 + i + 11] for j in range(6) for i in range(10)])], dos, True)
        if bras: [(lisr([(s * .33, .36, .78), (s * .37, .15, .74), (s * .37, -.12, .72), (s * .33, -.2, .7)], .026, m, 8), lisr([(s * .35, -.14, .72), (s * .32, -.1, .58), (s * .34, -.18, .42)], .026, m, 8), blobs([(s * .37, .04, .765)], [(.07, .24, .06)], siege)) for s in (-1, 1)]
def bergere(x, y, rz, m='moutarde'):
    with G.at(x, y, 0, rz=rz):
        [pied_g(a, b, .32, np.sign(a), np.sign(b), 'noyer', .034) for a in (-.36, .36) for b in (-.36, .32)]; bx(-.42, .42, -.4, .38, .3, .38, 'noyer', .04); blobs([(0, -.03, .47)], [(.74, .74, .24)], 'soieO')
        T = np.linspace(-.35, pi + .35, 25); prof = lambda t: 1.02 - .32 * abs(math.cos(t)) ** 1.6 if math.sin(t) > 0 else .7
        V_ = []
        for r_, z0 in ((.46, 0), (.46, 1), (.36, 1), (.36, 0)): V_ += [(r_ * math.cos(t), .02 + (r_ - .03) * math.sin(t), .36 if z0 == 0 else prof(t)) for t in T]
        n = len(T); G.add(V_, [np.array([[j * n + i, j * n + i + 1, (j + 1) * n + i + 1, (j + 1) * n + i] for j in range(3) for i in range(n - 1)])], m, True); lisr([(.41 * math.cos(t), .02 + .385 * math.sin(t), prof(t) + .015) for t in T[::3]], .036, 'noyer', 8, 4)
def portrait(x, z, w, h, nm, y=-.05):
    bx(x - w / 2 - .14, x + w / 2 + .14, y - .05, y, z - h / 2 - .14, z + h / 2 + .14, 'or_', .04); bx(x - w / 2 - .07, x + w / 2 + .07, y - .08, y - .03, z - h / 2 - .07, z + h / 2 + .07, 'noyer', .02); bx(x - w / 2 - .02, x + w / 2 + .02, y - .1, y - .05, z - h / 2 - .02, z + h / 2 + .02, 'or_', .01); E_._quad(nm, [(x - w / 2, y - .105, z - h / 2), (x + w / 2, y - .105, z - h / 2), (x + w / 2, y - .105, z + h / 2), (x - w / 2, y - .105, z + h / 2)], .35); [ball(x + a * (w / 2 + .1), y - .06, z + b * (h / 2 + .1), .06, 'or_') for a in (-1, 1) for b in (-1, 1)]
def lampe(x, y, z, s=1., E=70, pied='porcB', name=None):
    """lampe à pétrole : pied de porcelaine, bec de laiton, tulipe de verre et sa flamme"""
    lathe(x, y, z, [(.1 * s, 0), (.1 * s, .02 * s), (.045 * s, .05 * s), (.1 * s, .16 * s), (.09 * s, .25 * s), (.035 * s, .3 * s)], pied, 20); lathe(x, y, z + .29 * s, [(.05 * s, 0), (.055 * s, .03 * s), (.035 * s, .06 * s)], 'or_', 16); globe_op(x, y, z + .46 * s, .115 * s, name); lamp_light(x, y - .04, z + .62 * s, name, E, (1, .66, .34), .1)
def applique(x, z, y=-.05, E=24):
    """applique dorée à deux bougies"""
    lathe(x, y + .02, z - .2, [(0, 0), (.07, .05), (.09, .18), (.05, .32), (.06, .38), (0, .44)], 'or_', 16)
    for q in (-1, 1): lisr([(x, y - .02, z - .02), (x + q * .08, y - .12, z - .1), (x + q * .17, y - .16, z + .0)], .014, 'or_', 8); X_, Y_ = x + q * .17, y - .16; lathe(X_, Y_, z + .0, [(.02, 0), (.05, .025), (.045, .04)], 'or_', 14); cyl(X_, Y_, z + .03, .018, .17, 'cire', 10); lathe(X_, Y_, z + .2, [(0, 0), (.02, .03), (.014, .07), (0, .12)], 'fGaz', 10)
    lamp_light(x, y - .22, z + .3, None, E, (1, .64, .32), .08)
def candelabre(x, y, z, s=1., E=13):
    lathe(x, y, z, [(.1 * s, 0), (.09 * s, .02 * s), (.03 * s, .06 * s), (.045 * s, .14 * s), (.02 * s, .24 * s), (.03 * s, .36 * s)], 'tole_b', 18)
    for q in (-1, 0, 1): q and lisr([(x, y, z + .28 * s), (x + q * .1 * s, y, z + .24 * s), (x + q * .17 * s, y, z + .34 * s)], .012 * s, 'tole_b', 7); X_ = x + q * .17 * s; z_ = z + (.36 if q else .4) * s; lathe(X_, y, z_, [(.03 * s, 0), (.035 * s, .015 * s)], 'tole_b', 12); cyl(X_, y, z_, .014 * s, .15 * s, 'cire', 8); lathe(X_, y, z_ + .15 * s, [(0, 0), (.014 * s, .02 * s), (.009 * s, .05 * s), (0, .08 * s)], 'fGaz', 8)
    lamp_light(x, y - .05, z + .62 * s, None, E, (1, .7, .36), .08)
def commode(w, h, d, tir=3, m='marq', top='mbG'):
    """commode galbée, marqueterie et bronzes"""
    n = 16; U = np.linspace(-1, 1, n + 1); T = np.linspace(0, 1, 9); f = lambda u, t: -d - .08 * math.sin(pi * t) - .06 * math.cos(u * pi / 2) * (1 - .3 * t)
    V_ = [(u * w / 2 * (1 + .03 * math.sin(pi * t)), f(u, t), .2 + (h - .24) * t) for t in T for u in U]; G.add(V_, [np.array([[j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i] for j in range(8) for i in range(n)])], m, True); bx(-w / 2, w / 2, -d - .02, 0, .2, h - .04, 'acajou', .02); bx(-w / 2 - .05, w / 2 + .05, -d - .12, 0, h - .04, h + .02, top, .02)
    [pied_g(s * (w / 2 - .02), -d + .0, .3, s, -1, 'acajou', .04, True) for s in (-1, 1)]; [lisr([(s * w / 2, -d - .02, .25), (s * (w / 2 + .03), -d - .07, h * .55), (s * w / 2, -d - .04, h - .06)], .03, 'or_', 8) for s in (-1, 1)]
    for k in range(tir):
        t = (k + .5) / tir; zc = .2 + (h - .24) * t; k and lisr([(u * w / 2, f(u, k / tir) - .004, .2 + (h - .24) * k / tir) for u in U[::4]], .008, 'or_', 5)
        for s in (-1, 1): x_ = s * w * .26; lisr([(x_ - .11, f(x_ * 2 / w, t) - .01, zc + .03), (x_ - .07, f(x_ * 2 / w, t) - .05, zc - .03), (x_ + .07, f(x_ * 2 / w, t) - .05, zc - .03), (x_ + .11, f(x_ * 2 / w, t) - .01, zc + .03)], .013, 'or_', 6)
        ball(0, f(0, t) - .01, zc, .035, 'or_', (1.2, .4, 1.4))
def plante(x, y, z, s=1.):
    lathe(x, y, z, [(.14 * s, 0), (.2 * s, .3 * s), (.21 * s, .32 * s)], 'zinc', 20); [tube([(x, y, z + .3 * s), (x + .08 * s * math.cos(a), y + .08 * s * math.sin(a), z + .8 * s), (x + .28 * s * math.cos(a), y + .2 * s * math.sin(a), z + 1.35 * s)], .012 * s, 'bark', 5) for a in np.arange(6) * 1.05]; leaves([(x + R.gauss(0, .24) * s, y + R.gauss(0, .2) * s, z + R.uniform(.55, 1.65) * s) for _ in range(330)], .12 * s, 'leaf')
def voile_vent(x, z0, z1, w, q):
    """le voilage gonflé par la brise : il entre dans la pièce et s'écarte vers le bas"""
    U = np.linspace(-w / 2, w / 2, 41); V_ = []
    for t in np.linspace(0, 1, 25): g = max(0, t - .12) ** 1.35; b = math.sin(min(1, t * 1.02) * pi * .82); V_ += [(x + u * (1 + .22 * g) - q * (.10 * g + .05 * math.sin(t * 5)), -.13 - (.34 + .12 * (q > 0)) * g * b - .05 * math.sin((u / w + .5) * 10 * pi + t * 1.4 * q) * (.6 + .4 * t), z1 - (z1 - z0) * (t - .05 * g * t * (u / w * q + .5))) for u in U]
    G.add(V_, [np.array([[j * 41 + i, j * 41 + i + 1, (j + 1) * 41 + i + 1, (j + 1) * 41 + i] for j in range(24) for i in range(40)])], 'voile', True)
def fenetre(x, w=1.3, h=2.95, z=.26, m='orange', ouverte=False):
    """grande croisée sur Paris illuminé : petits bois, voilages, rideaux et festons drapés, garde-corps de fonte"""
    [bx(x + q * w / 2 - .06, x + q * w / 2 + .06, -.1, .2, z, z + h, 'bois_f', .02) for q in (-1, 1)]; bx(x - w / 2, x + w / 2, -.1, .2, z + h - .08, z + h + .06, 'bois_f', .02); bx(x - w / 2, x + w / 2, -.1, .9 if ouverte else .1, z - .04, z + .03, 'pierreB' if 'pierreB' in MATS else 'bois_f', .01)
    if ouverte:   # les deux battants grands ouverts dans la pièce
        L = w / 2 - .07
        for q in (-1, 1):
            with G.at(x + q * (w / 2 - .06), -.09, 0, rz=pi - q * .1):
                e = .03
                bx(-e, e, 0, .07, z + .03, z + h - .08, 'bois_f', .01); bx(-e, e, L - .07, L, z + .03, z + h - .08, 'bois_f', .01); [bx(-e, e, 0, L, zz, zz + d, 'bois_f', .01) for zz, d in ((z + .03, .3), (z + h - .16, .08), (z + h * .42, .04), (z + h * .72, .04))]; ball(-q * .05, L - .04, z + h * .42, .035, 'or_')
    else:
        bx(x - .06, x + .06, -.06, .1, z, z + h, 'bois_f', .02); bx(x - w / 2, x + w / 2, -.06, .1, z, z + .34, 'bois_f', .02); [bx(x - w / 2, x + w / 2, -.03, .07, zz - .02, zz + .02, 'bois_f', .005) for zz in (z + h * .42, z + h * .72)]; ball(x + .03, -.09, z + h * .42, .035, 'or_')
    railing([(x - w / 2 - .1, .86 if ouverte else .32, z), (x + w / 2 + .1, .86 if ouverte else .32, z)], .95, 'ironG', .12, .014); bx(x - w / 2 - .18, x + w / 2 + .18, -.12, .02, z + h + .04, z + h + .2, 'bois_f', .03)
    for q in (-1, 1): voile_vent(x + q * (w / 2 - .27), z - .24, z + h, .3, q) if ouverte else rideau_plis(x + q * (w / 2 - .16), z - .28, z + h, .42, 'voile', 5, -.13, q, False); rideau_plis(x + q * (w / 2 + .2), .03, z + h + .22, .56, m, 5, -.26, q, True)
    zt = z + h + .3; line((x - w / 2 - .52, -.3, zt), (x + w / 2 + .52, -.3, zt), .035, 'or_', 8); [ball(x + q * (w / 2 + .56), -.3, zt, .07, 'or_') for q in (-1, 1)]
    for q in (-1, 0, 1):   # festons en plis lourds
        cx = x + q * (w + .8) / 3; ww = (w + .8) / 3 * 1.12; U = np.linspace(-1, 1, 25); T = np.linspace(0, 1, 9); V_ = [(cx + u * ww / 2, -.32 - .06 * math.sin(pi * t) - .035 * math.cos(t * 5 * pi) * (1 - u * u), zt + .03 - (.12 * t + (.26 + .1 * (q == 0)) * t * (1 - u * u))) for t in T for u in U]; G.add(V_, [np.array([[j * 25 + i, j * 25 + i + 1, (j + 1) * 25 + i + 1, (j + 1) * 25 + i] for j in range(8) for i in range(24)])], m, True)
        [line((cx + u * ww / 2, -.33, zt - .09 - (.26 + .1 * (q == 0)) * (1 - u * u)), (cx + u * ww / 2, -.33, zt - .15 - (.26 + .1 * (q == 0)) * (1 - u * u)), .012, 'or_', 4) for u in np.linspace(-1, 1, 22)]
def coupe(a, b, zones):
    c = sorted({a, b, *[v for z in zones for v in z if a + .15 < v < b - .15]}); return list(zip(c[:-1], c[1:]))
def boiserie(w, trous=(), mur='bois_g', zones=()):
    """mur lambrissé : soubassement, grands panneaux moulurés, corniche à modillons ; les trous [x0,x1,z1] restent ouverts"""
    L = sorted(trous); xs = [-w / 2] + [v for t in L for v in t[:2]] + [w / 2]
    for a, b in zip(xs[::2], xs[1::2]):
        bx(a, b, 0, .22, 0, H, mur, .01); bx(a, b, -.05, .01, 0, .18, 'bois_f', .02); bx(a, b, -.05, .01, .92, 1.0, 'bois_f', .02)
        for x0, x1 in coupe(a, b, zones):
            x0, x1 = x0 + .08, x1 - .08
            if x1 - x0 < .2: continue
            for z0, z1 in ((.26, .84), (1.1, H - .98)):
                for p, q, r_, t_ in ((x0, x1, z0, z0 + .05), (x0, x1, z1 - .05, z1), (x0, x0 + .05, z0, z1), (x1 - .05, x1, z0, z1)): bx(p, q, -.045, .005, r_, t_, 'bois_f', .012)
                for p, q, r_, t_ in ((x0 + .08, x1 - .08, z0 + .08, z0 + .095), (x0 + .08, x1 - .08, z1 - .095, z1 - .08), (x0 + .08, x0 + .095, z0 + .08, z1 - .08), (x1 - .095, x1 - .08, z0 + .08, z1 - .08)): bx(p, q, -.012, .005, r_, t_, 'or_', .003)
    for x0, x1, z1 in L: bx(x0, x1, 0, .22, z1, H, mur, .01)
    bx(-w / 2, w / 2, -.08, .02, H - .92, H - .84, 'bois_f', .02); bx(-w / 2, w / 2, -.12, .02, H - .4, H - .28, 'platB', .03); bx(-w / 2, w / 2, -.3, .02, H - .28, H - .16, 'platB', .03); bx(-w / 2, w / 2, -.42, .22, H - .16, H, 'platB', .03); bx(-w / 2, w / 2, -.13, .0, H - .43, H - .4, 'or_', .008)
    for x in np.arange(-w / 2 + .45, w / 2 - .2, 1.05): bx(x - .09, x + .09, -.22, 0, H - .78, H - .4, 'platB', .04); bx(x - .07, x + .07, -.14, 0, H - .84, H - .76, 'or_', .02)
def porte2(x, w=1.35, h=2.7, ouvert=False):
    bx(x - w / 2 - .2, x + w / 2 + .2, -.1, .22, h, h + .5, 'bois_f', .03); bx(x - w / 2 - .28, x + w / 2 + .28, -.22, .02, h + .48, h + .62, 'platB', .03); bx(x - w / 2 + .1, x + w / 2 - .1, -.13, -.08, h + .12, h + .38, 'bois_g', .02); lathe(x, -.12, h + .14, [(0, 0), (.12, .06), (.14, .12), (0, .22)], 'or_', 14); [bx(x + q * (w / 2 + .1) - .1, x + q * (w / 2 + .1) + .1, -.1, .22, 0, h, 'bois_f', .03) for q in (-1, 1)]
    if not ouvert:
        for q in (-1, 1): a, b = sorted((x + q * .012, x + q * w / 2)); bx(a, b, .02, .1, 0, h, 'bois_f', .01); [(bx(a + .13, b - .13, -.01, .03, z0, z1, 'bois_g', .02), bx(a + .17, b - .17, -.025, .0, z0 + .04, z0 + .055, 'or_', .003), bx(a + .17, b - .17, -.025, .0, z1 - .055, z1 - .04, 'or_', .003)) for z0, z1 in ((.2, .95), (1.15, h - .2))]
        ball(x + .1, -.05, 1.08, .045, 'or_'); ball(x - .1, -.05, 1.08, .045, 'or_')
def ciel(x, nm): E_._quad(nm, [(x - 1.35, Y1 + .95, -.3), (x + 1.35, Y1 + .95, -.3), (x + 1.35, Y1 + .95, 3.2), (x - 1.35, Y1 + .95, 3.2)], .95)
def toile(x, z, w, nm, y=-.07):
    """une des peintures de Germain, avec son cadre doré"""
    h = w / 1.305; bx(x - w / 2 + .01, x + w / 2 - .01, y + .005, .0, z - h / 2 + .01, z + h / 2 - .01, 'or_', .02); E_._quad(nm, [(x - w / 2, y, z - h / 2), (x + w / 2, y, z - h / 2), (x + w / 2, y, z + h / 2), (x - w / 2, y, z + h / 2)], .3)
def lustre_g(x, y, z, name, E=420, r=.62, n=6): couronne_gaz(x, y, z, 9.4, name, r, n, E); [ball(x + r * 1.0 * math.cos(a) , y + r * math.sin(a), z - .02 - k * .055, .024, 'verreCl') for a in np.arange(n) * 2 * pi / n for k in range(4)]; [ball(x + r * .55 * math.cos(a), y + r * .55 * math.sin(a), z - .1 - .05 * k, .02, 'verreCl') for a in np.arange(12) * pi / 6 for k in range(3)]
M('verreCl', '#f4f0e4', '#d8d0c0', rough=.05, bump=0, var=.1)
def lustr(P): S['block'] += P
if not C:
    # ================= LE SÉJOUR
    WX = 2.28; ciel(-WX, 'vueG'); ciel(WX, 'vueD')
    with G.at(0, Y1, 0): boiserie(2 * X, [(-WX - .65, -WX + .65, 3.21), (WX - .65, WX + .65, 3.21)]); fenetre(-WX); fenetre(WX, ouverte=True); portrait(0, 2.42, .92, 1.2, 'eiffelP')
    with G.at(0, 2.42, 0, sc=.9):
        [pied_g(a, b, .32, np.sign(a), np.sign(b), 'noyer', .036) for a in (-1.35, -.45, .45, 1.35) for b in (-.36, .3)]; bx(-1.42, 1.42, -.4, .36, .3, .39, 'noyer', .04); blobs([(-.68, -.04, .5), (.68, -.04, .5)], [(1.38, .8, .26)] * 2, 'fleuri')
        T = np.linspace(-.25, pi + .25, 41); f = lambda t: (1.42 * np.sign(math.cos(t)) * abs(math.cos(t)) ** .55, -.02 + .42 * np.sign(math.sin(t)) * abs(math.sin(t)) ** .6); g = lambda t: .78 + .46 * max(0, math.sin(t)) ** .8; V_ = []
        for k, (s, z) in enumerate(((1, 0), (1, 1), (.9, 1), (.9, 0))): V_ += [(f(t)[0] * (s if s == 1 else .93), f(t)[1] * (1 if s == 1 else .72), .38 if not z else g(t)) for t in T]
        G.add(V_, [np.array([[j * 41 + i, j * 41 + i + 1, (j + 1) * 41 + i + 1, (j + 1) * 41 + i] for j in range(3) for i in range(40)])], 'fleuri', True); lisr([(f(t)[0] * .97, f(t)[1] * .88, g(t) + .02) for t in T[::4]], .042, 'noyer', 10, 5); ball(0, .36, 1.3, .06, 'noyer', (2.2, .7, 1))
        [coussin(s * 1.02, -.02, .62, .42, .2, .42, 'moutarde', s * .3) for s in (-1, 1)]; [coussin(x, .05, .62, .5, .18, .36, m) for x, m in ((-.45, 'livB'), (.05, 'moutarde'), (.5, 'livB'))]
    S['block'] += [(x, 2.42, .5) for x in (-.95, -.3, .3, .95)]
    tapis('tapA', 0, .1, 4.5, 2.9)
    with G.at(0, .72, 0, sc=.78): [pied_g(a, b, .5, np.sign(a), np.sign(b), 'mbN', .04) for a in (-.75, .75) for b in (-.36, .36)]; bx(-.88, .88, -.48, .48, .48, .58, 'mbN', .03); bx(-.8, .8, -.4, .4, .575, .6, 'verreV', .01); [bx(a, b, c, d, .58, .605, 'or_', .005) for a, b, c, d in ((-.86, .86, -.46, -.41), (-.86, .86, .41, .46), (-.86, -.81, -.46, .46), (.81, .86, -.46, .46))]; bx(-.3, .3, -.1, .1, .6, .64, 'bronzeN', .02); blobs([(0, 0, .8)], [(.36, .13, .15)], 'bronzeN'); [tube([(a, b, .64), (a, b, .78)], .018, 'bronzeN', 6) for a in (-.13, .13) for b in (-.035, .035)]; lisr([(.16, 0, .84), (.24, 0, .92), (.33, 0, .9)], [.05, .05, .02], 'bronzeN', 8); lisr([(-.17, 0, .84), (-.3, 0, .9), (-.36, 0, 1.0)], .012, 'bronzeN', 6); [bx(-.62 + k * .02, -.36 + k * .02, .05, .3, .6 + k * .035, .63 + k * .035, m, .005) for k, m in enumerate(('livA', 'livD'))]
    S['block'] += [(-.42, .72, .4), (.42, .72, .4)]
    for k, (x, y, r_) in enumerate(((-1.15, -.75, 2.75), (1.15, -.75, -2.75))): fauteuil(x, y, r_, S_=.92); S['block'].append((x, y, .38)); S['pts']['chaise%d' % k] = [x, y, 0, r_]
    bergere(-1.95, .85, 1.35); S['block'].append((-1.95, .85, .46))
    with G.at(1.62, 2.5, 0): lathe(0, 0, 0, [(.2, 0), (.05, .06), (.04, .5), (.24, .6), (.25, .66)], 'acajou', 22); lampe(0, 0, .66, 1.0, 60, 'or_', 'L0')
    S['block'].append((1.62, 2.5, .3))
    # le bureau de Monsieur Eiffel, contre le mur de gauche, sous le tableau du chantier
    with G.at(-3.98, .1, 0, rz=pi / 2, sc=.86):
        bx(-1.05, 1.05, -.5, .5, .62, .8, 'acajou', .03); bx(-1.12, 1.12, -.56, .56, .8, .86, 'or_', .02); bx(-1.02, 1.02, -.47, .47, .85, .87, 'livC', .004); [pied_g(a, b, .64, np.sign(a), np.sign(b), 'acajou', .045, True) for a in (-.98, .98) for b in (-.44, .44)]; [(bx(-.95 + k * .65, -.35 + k * .65, -.52, -.49, .65, .77, 'marq', .01), lisr([(-.72 + k * .65, -.52, .73), (-.65 + k * .65, -.56, .69), (-.58 + k * .65, -.52, .73)], .012, 'or_', 6)) for k in range(3)]
        E_._quad('planT', [(-.45, -.4, .874), (.35, -.36, .874), (.32, .28, .874), (-.48, .24, .874)], .1); cyl(.42, .3, .87, .035, .5, 'livD', 10) if False else line((-.5, .34, .91), (.4, .38, .91), .035, 'dentelle', 12); lampe(-.78, .22, .87, 1.0, 30, 'or_', 'L1')
        with G.at(.72, .15, .87): bx(-.24, .24, -.1, .1, 0, .03, 'mbN', .01); blobs([(0, 0, .14)], [(.36, .11, .12)], 'bronzeN'); [tube([(a, b, .03), (a, b, .1)], .016, 'bronzeN', 6) for a in (-.12, .12) for b in (-.03, .03)]; lisr([(.15, 0, .17), (.2, 0, .26), (.31, 0, .24)], [.045, .045, .02], 'bronzeN', 8); lisr([(-.17, 0, .17), (-.27, 0, .22)], .01, 'bronzeN', 6); blobs([(.19, .04, .22), (.19, -.04, .22)], [(.05, .02, .1)] * 2, 'bronzeN')
        lathe(.6, -.28, .87, [(.05, 0), (.055, .04), (.03, .06), (.0, .06)], 'verreB', 14); line((.61, -.28, .92), (.72, -.2, 1.12), .006, 'dentelle', 5); [bx(-.98, -.66, -.38, -.14, .87 + k * .045, .91 + k * .045, m, .005) for k, m in enumerate(('livA', 'livB', 'livD'))]
    S['block'] += [(-4.0, y, .55) for y in (-.65, .1, .85)]; fauteuil(-3.05, .1, -pi / 2, 'fleuri', 'fleuri', 'noyer', S_=.9); S['block'].append((-3.05, .1, .38)); S['pts']['bureau'] = [-3.1, -.75, 0]
    with G.at(-4.2, 2.86, 0, sc=.86): bx(-.55, .55, -.45, .45, .0, .55, 'marq', .04); bx(-.6, .6, -.5, .45, .53, .6, 'mbG', .02); bx(-.52, .52, .35, .42, .6, 2.2, 'velours', .01); [line((a, b, .6), (a, b, 2.2), .028, 'or_', 8) for a in (-.52, .52) for b in (-.42, .4)]; bx(-.6, .6, -.5, .45, 2.2, 2.32, 'marq', .03); bx(-.62, .62, -.52, .45, 2.3, 2.35, 'or_', .01); [(bx(-.5, .5, -.38, .36, z, z + .02, 'verreV', .004), [lathe(-.32 + k * .32, -.1, z + .02, [(.05, 0), (.09, .1), (.05, .2), (.06, .24)], 'porcB', 14) for k in range(3)]) for z in (.62, 1.12, 1.64)]; lathe(0, -.05, 2.35, [(.12, 0), (.2, .12), (.1, .26), (.13, .32)], 'mbN', 20); lamp_light(0, -.6, 1.9, None, 12, (1, .8, .5), .1)
    S['block'].append((-4.2, 2.85, .6))
    with G.at(-X, 0, 0, rz=pi / 2):
        boiserie(18, [(-3.18, -1.83, 2.7)], zones=[(-1.0, 1.2)]); porte2(-2.5); p = G.xf(np.array([[-2.5, -.7, 0]]))[0]; S['exits']['lepic'] = [p[0], p[1], 1.0]; S['pts']['porte'] = [float(p[0]), float(p[1]), 0]; toile(.1, 2.42, 1.5, 'tabA'); applique(-1.28, 2.35, -.05, 13); applique(1.45, 2.35, -.05, 13)
    with G.at(X, 0, 0, rz=-pi / 2):
        boiserie(18, [(-.18, 1.18, 2.7)], zones=[(-2.7, -.62), (1.62, 3.9)]); porte2(.5, 1.35, 2.7, True)
        for q in (-1, 1): rideau_plis(.5 + q * .5, .05, 2.65, .46, 'orange', 4, .0, q, True)
        line((-.2, .02, 2.62), (1.2, .02, 2.62), .03, 'or_', 8); bx(-.18, 1.18, .24, 2.4, -.2, .0, 'parq', 0); bx(-.7, 1.9, 2.3, 2.5, 0, 4, 'raye', 0); [bx(x - .055, x + .055, 2.28, 2.3, 0, 4, 'raye2', 0) for x in np.arange(-.6, 1.9, .3)]; lamp_light(.5, 1.3, 2.4, None, 50, (1, .76, .46), .3); p = G.xf(np.array([[.5, -.6, 0]]))[0]; S['exits']['appart_c'] = [p[0], p[1], 1.0]; S['pts']['chambre'] = [float(p[0]), float(p[1]), 0]
        with G.at(-1.66, 0, 0, sc=.84):
            commode(1.9, 1.05, .52); bx(-.95, .95, -.06, .0, 1.35, 3.5, 'miroir', .01); [bx(a, b, -.12, .01, c, d, 'bois_f', .02) for a, b, c, d in ((-1.05, -.93, 1.25, 3.6), (.93, 1.05, 1.25, 3.6), (-1.05, 1.05, 1.25, 1.37), (-1.05, 1.05, 3.48, 3.62))]; [(bx(-.93, .93, -.26, -.05, z, z + .025, 'verreV', .004), [(lathe(-.75 + k * .3, -.15, z + .025, [(.03, 0), (.05, .07), (.03, .14), (.035, .17)], ('porcB', 'or_', 'porcB', 'bronzeN')[k % 4], 12)) for k in range(6)]) for z in (1.95, 2.6)]; lampe(-.62, -.3, 1.07, 1.05, 34, 'porcB', 'L2'); lathe(.05, -.3, 1.07, [(.14, 0), (.24, .1), (.2, .2), (.06, .28), (.04, .34)], 'porcB', 22); lathe(.62, -.3, 1.07, [(.07, 0), (.05, .06), (.09, .2), (.05, .3)], 'dentelle', 16); ball(.62, -.3, 1.42, .075, 'dentelle')
        with G.at(2.76, 0, 0, sc=.78):
            bx(-1.2, 1.2, -.6, 0, .12, 1.1, 'acajou', .03); bx(-1.28, 1.28, -.66, 0, 1.1, 1.17, 'acajou', .02); [(bx(-1.12 + k * .76, -.4 + k * .76, -.63, -.6, .2, .74, 'noyer', .02), bx(-1.12 + k * .76, -.4 + k * .76, -.63, -.6, .8, 1.04, 'noyer', .015), ball(-.76 + k * .76, -.65, .92, .03, 'tole_b')) for k in range(3)]; [lathe(a, b, 0, [(.05, 0), (.06, .12)], 'acajou', 10) for a in (-1.1, 1.1) for b in (-.52, -.1)]; [candelabre(q * .92, -.32, 1.17, 1.15) for q in (-1, 1)]; lathe(-.4, -.3, 1.17, [(.1, 0), (.13, .1), (.08, .22), (.03, .27)], 'tole_b', 20); lisr([(-.3, -.3, 1.24), (-.2, -.3, 1.3), (-.16, -.3, 1.38)], .016, 'tole_b', 6); lathe(.0, -.3, 1.17, [(.06, 0), (.11, .1), (.1, .28), (.05, .42), (.02, .48)], 'tole_b', 20); lathe(.42, -.32, 1.17, [(.24, 0), (.26, .02), (.05, .03)], 'tole_b', 26); [ball(.42 + .08 * math.cos(a), -.32 + .08 * math.sin(a), 1.26, .06, 'frO' if 'frO' in MATS else 'moutarde') for a in (0, 2.1, 4.2)]
        toile(2.76, 2.35, 1.5, 'tabC')
    S['block'] += [(4.4, y, .5) for y in (1.0, 1.66, 2.3)] + [(4.35, y, .5) for y in (-2.0, -2.76, -3.5)]
    # la table ronde du dîner, son napperon de dentelle et son bouquet
    tapis('tapB', 2.15, -3.2, 2.9, 2.0, .0, -.04)
    with G.at(2.15, -3.2, 0, sc=.8):
        lathe(0, 0, .76, [(1.02, 0), (1.05, .03), (1.02, .06), (0, .06)], 'acajP', 48); lathe(0, 0, .6, [(.9, 0), (.9, .16)], 'acajP', 40, cap=False); [line((.74 * math.cos(a), .74 * math.sin(a), 0), (.76 * math.cos(a), .76 * math.sin(a), .7), .045, 'acajou', 10) for a in np.arange(4) * pi / 2 + .78]; t = np.linspace(0, 2 * pi, 97)[:-1]; slab([((.44 + .03 * math.cos(16 * a)) * math.cos(a), (.44 + .03 * math.cos(16 * a)) * math.sin(a)) for a in t], .822, .83, 'dentelle'); lathe(0, 0, .83, [(.08, 0), (.05, .04), (.12, .16), (.16, .22)], 'or_', 22); leaves([(R.gauss(0, .14), R.gauss(0, .14), 1.05 + R.uniform(.05, .5)) for _ in range(120)], .1, 'leaf'); [ball(R.gauss(0, .17), R.gauss(0, .17), 1.2 + R.uniform(0, .4), .06, R.choice(['flower', 'dentelle', 'rose_'])) for _ in range(16)]; [(lathe(.68 * math.cos(a), .68 * math.sin(a), .822, [(.15, 0), (.17, .015), (0, .012)], 'porcB', 24), lathe(.68 * math.cos(a + .35), .68 * math.sin(a + .35), .822, [(.03, 0), (.006, .02), (.006, .08), (.04, .12), (.035, .2)], 'verreCl', 14)) for a in (-2.4, -.6, 1.6)]
    S['block'] += [(1.85, -3.2, .6), (2.45, -3.2, .6)]
    for k, (a, r_) in enumerate(((3.0, 1.42), (1.45, -.1))): x, y = 2.15 + 1.22 * math.cos(a), -3.2 + 1.18 * math.sin(a); fauteuil(x, y, r_, 'livA', 'livA', 'acajou', False, .88); S['block'].append((x, y, .36))
    lathe(4.2, 2.86, 0, [(.2, 0), (.05, .06), (.04, .4), (.2, .5), (.22, .54)], 'mbN', 20); plante(4.2, 2.86, .54, .72); S['block'].append((4.2, 2.86, .35))
    O_.lustre(0, -2.3, 4.6, .52, 60); lamp_light(0, -.3, 3.5, 'L0', 210, (1, .68, .36), .5); lamp_light(-3.0, -1.6, 3.4, 'L1', 60, (1, .76, .48), .5); lamp_light(2.6, -2.4, 3.4, 'L2', 90, (1, .76, .48), .5)
    S['walk'] += [[(-4.4, -4.8, 0), (4.4, -4.8, 0), (4.4, 3.0, 0), (-4.4, 3.0, 0)]]; S['pts'].update(start=[-3.6, -2.5, 0], fenetre=[2.35, 2.35, 0], brise=[2.28, 3.17, .02, 3.15, .95], gav=[.4, 1.6, 0])
else:
    # ================= LA CHAMBRE
    ciel(2.75, 'vueD')
    def rayures(w, trous):
        for x in np.arange(-w / 2 + .15, w / 2, .3):
            if not any(a - .3 < x < b + .3 for a, b, _ in trous): bx(x - .055, x + .055, -.008, 0, 1.0, H - .92, 'raye2', 0); [bx(x + q * .085 - .006, x + q * .085 + .006, -.008, 0, 1.0, H - .92, 'or_', 0) for q in (-1, 1)]
    def murC(w, trous=(), zones=()):
        bx(-w / 2, w / 2, .22, .3, 0, .01, 'raye', 0); L = sorted(trous); xs = [-w / 2] + [v for t in L for v in t[:2]] + [w / 2]
        for a, b in zip(xs[::2], xs[1::2]):
            bx(a, b, 0, .22, 0, H, 'raye', .01); bx(a, b, -.05, .01, 0, .2, 'bois_f', .02); bx(a, b, -.03, .005, .2, .92, 'bois_g', .005); bx(a, b, -.07, .01, .92, 1.02, 'bois_f', .02); [[bx(p, q, -.05, -.02, r_, t_, 'bois_f', .01) for p, q, r_, t_ in ((x0 + .1, x1 - .1, .3, .34), (x0 + .1, x1 - .1, .8, .84), (x0 + .1, x0 + .14, .3, .84), (x1 - .14, x1 - .1, .3, .84))] for x0, x1 in coupe(a, b, zones) if x1 - x0 > .35]
        for x0, x1, z1 in L: bx(x0, x1, 0, .22, z1, H, 'raye', .01)
        rayures(w, L); bx(-w / 2, w / 2, -.06, .02, H - .92, H - .82, 'bois_f', .02); bx(-w / 2, w / 2, -.04, .02, H - .82, H - .4, 'bois_g', .01); bx(-w / 2, w / 2, -.12, .02, H - .4, H - .28, 'platB', .03); bx(-w / 2, w / 2, -.3, .02, H - .28, H - .16, 'platB', .03); bx(-w / 2, w / 2, -.42, .22, H - .16, H, 'platB', .03); bx(-w / 2, w / 2, -.13, 0, H - .43, H - .4, 'or_', .008); boxes([(x, -.2, H - .34) for x in np.arange(-w / 2 + .1, w / 2, .2)], (.09, .14, .09), 'platB', .02)
    BX = 0
    with G.at(0, Y1, 0):
        murC(2 * X, [(2.1, 3.4, 3.21)], zones=[(-2.75, .15), (.15, 1.45)]); fenetre(2.75)
        with G.at(-1.3, 0, 0, sc=.84):
            # la couronne dorée du lit, ses tentures à franges
            lathe(BX, -.42, 4.02, [(.62, 0), (.68, .06), (.62, .14), (.66, .24), (.6, .3)], 'or_', 40, cap=False); lathe(BX, -.42, 4.3, [(.58, 0), (.3, .22), (.1, .34), (.12, .42), (0, .5)], 'soieO', 28); lathe(BX, -.42, 4.78, [(.07, 0), (.1, .08), (.04, .2), (0, .26)], 'or_', 14); [ball(BX + .66 * math.cos(a), -.42 + .66 * math.sin(a), 4.36, .045, 'or_') for a in np.arange(16) * pi / 8]
            U = np.linspace(0, 1, 49); T = np.linspace(0, 1, 13)
            V_ = [(BX + (u - .5) * 2 * (.6 + .62 * t ** .7), -.07 - .035 * math.cos(u * 34 * pi / 2), 4.05 - 2.9 * t) for t in T for u in U]; G.add(V_, [np.array([[j * 49 + i, j * 49 + i + 1, (j + 1) * 49 + i + 1, (j + 1) * 49 + i] for j in range(12) for i in range(48)])], 'soieO', True)
            for s in (-1, 1):
                V_ = []
                for t in T:
                    xc = .55 + .95 * math.sin(min(1, t / .6) * pi / 2) ** 1.1 - (.12 * max(0, (t - .6) / .4)); wd = .5 * (1 - .62 * math.exp(-((t - .6) / .14) ** 2)); V_ += [(BX + s * (xc + (u - .5) * wd), -.42 + .3 * t * (t < .6) + .18 * (t >= .6) + .06 * math.sin(u * 22) * (.4 + t), 4.08 - (4.0) * t) for u in U[::2]]
                G.add(V_, [np.array([[j * 25 + i, j * 25 + i + 1, (j + 1) * 25 + i + 1, (j + 1) * 25 + i] for j in range(12) for i in range(24)])], 'soieO', True); lathe(BX + s * 1.47, -.24, 1.62, [(.13, 0), (.15, .04), (.13, .08)], 'or_', 14, cap=False); lathe(BX + s * 1.47, -.4, 1.2, [(.05, 0), (.06, .2), (.02, .4)], 'or_', 10)
            for k in range(5):   # festons de la couronne
                a0 = -pi * .02 - k * pi / 5; a1 = a0 - pi / 5; Q = np.linspace(0, 1, 13); V_ = [(BX + (.68 + .04 * math.sin(pi * q)) * math.cos(a0 + (a1 - a0) * q), -.42 + (.68 + .04 * math.sin(pi * q)) * math.sin(a0 + (a1 - a0) * q), 4.06 - (.1 * t + .3 * t * math.sin(pi * q)) - .015 * math.cos(t * 14)) for t in np.linspace(0, 1, 7) for q in Q]; G.add(V_, [np.array([[j * 13 + i, j * 13 + i + 1, (j + 1) * 13 + i + 1, (j + 1) * 13 + i] for j in range(6) for i in range(12)])], 'rose_', True); [line((V_[78 + i][0], V_[78 + i][1], V_[78 + i][2]), (V_[78 + i][0], V_[78 + i][1], V_[78 + i][2] - .07), .013, 'or_', 4) for i in range(13)]
        with G.at(-3.75, 0, 0): bx(-.035, .035, -.08, -.02, 1.85, 2.5, 'noyer', .01); bx(-.2, .2, -.08, -.02, 2.2, 2.27, 'noyer', .01); lisr([(0, -.11, 2.28), (0, -.12, 2.1), (0, -.11, 1.95)], [.03, .025, .015], 'or_', 6); lisr([(-.16, -.1, 2.26), (0, -.11, 2.21), (.16, -.1, 2.26)], .012, 'or_', 5)
        [tube([(.82 + a * math.cos(t), -.07, 2.35 + b * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)], e, m, 10) for a, b, e, m in ((.33, .45, .06, 'or_'), (.27, .39, .02, 'noyer'))]; plate([(.82 + .29 * math.cos(t), 2.35 + .41 * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)[:-1]], -.06, -.03, 'miroir'); lathe(.82, -.07, 2.78, [(.05, 0), (.13, .06), (.05, .15), (0, .2)], 'or_', 14); applique(-4.35, 2.3, -.05, 26)
    with G.at(-1.3, 2.05, 0, sc=.86):
        P = [(-1.05, .5), (-1.05, 1.35), (-.8, 1.62), (0, 1.8), (.8, 1.62), (1.05, 1.35), (1.05, .5)]; T = np.linspace(0, pi, 21); plate([(-1.05, .45)] + [(1.05 * -math.cos(t), 1.3 + .42 * math.sin(t)) for t in T] + [(1.05, .45)], 1.1, 1.2, 'fleuri'); lisr([(-1.08, 1.1, .4), (-1.08, 1.1, 1.0)] + [(1.08 * -math.cos(t), 1.1, 1.3 + .46 * math.sin(t)) for t in T[::3]] + [(1.08, 1.1, 1.0), (1.08, 1.1, .4)], .055, 'noyer', 10); [ball(-.75 + i * .3 + (j % 2) * .15, 1.09, .95 + j * .19, .02, 'or_') for i in range(6) for j in range(3)]
        for s in (-1, 1): lathe(s * 1.05, -1.35, 0, [(.07, 0), (.09, .1), (.06, .2), (.1, .5), (.11, .8), (.06, .95), (.09, 1.02), (.04, 1.08)], 'noyer', 20); ball(s * 1.05, -1.35, 1.17, .1, 'noyer'); lathe(s * 1.05, -1.35, .84, [(.115, 0), (.12, .03), (.1, .06)], 'or_', 20, cap=False)
        bx(-1.0, 1.0, -1.35, 1.1, .3, .5, 'noyer', .03); bx(-1.02, 1.02, -1.3, 1.08, .42, .74, 'lin', .1); nU, nV = 41, 41; Vv = []
        for j in range(nV):
            for i in range(nU):
                u, v = i / (nU - 1) * 2 - 1, j / (nV - 1); xx = u * 1.34; yy = -1.62 + v * 2.05; d = max(0, abs(xx) - .98, -1.28 - yy); z = .8 - min(d, .36) * 1.7 - .025 * math.sin(xx * 5 + yy * 3) * (d == 0) - .02 * math.sin((yy if abs(xx) > .98 else xx) * 26) * min(1, d * 6); xx = max(-1.1, min(1.1, xx)) + .02 * math.sin(yy * 26) * (d > 0); yy = max(-1.44, yy); Vv.append((xx, yy, max(.22, z)))
        G.add(Vv, [np.array([[j * nU + i, j * nU + i + 1, (j + 1) * nU + i + 1, (j + 1) * nU + i] for j in range(nV - 1) for i in range(nU - 1)])], 'dentelle', True); bx(-1.03, 1.03, .3, .56, .76, .87, 'lin', .05); tube([(-.98, .8, .93), (.98, .8, .93)], .17, 'dentelle', 18); [coussin(s * .48, .62, .86, .72, .36, .3, 'lin', s * .05) for s in (-1, 1)]; [line((x, -1.46, .36), (x, -1.47, .2), .012, 'soieO', 4) for x in np.linspace(-1.05, 1.05, 34)]; coussin(0, .4, .88, .46, .26, .26, 'rose_')
    S['block'] += [(-1.3 + a, 2.0 + b, .5) for a in (-.6, 0, .6) for b in (-.9, -.3, .3, .8)]; S['pts']['lit'] = [.15, 1.35, 0]
    for x, n in ((-2.75, 'L1'), (.35, 'L2')):
        with G.at(x, 2.85, 0, sc=.85): bx(-.34, .34, -.3, .3, .74, .8, 'mbG', .02); bx(-.3, .3, -.26, .28, .56, .74, 'marq', .02); [pied_g(a, b, .56, np.sign(a), np.sign(b), 'acajou', .028) for a in (-.28, .28) for b in (-.24, .24)]; lampe(-.08, .05, .8, .9, 50, 'porcB', n); [bx(.08, .3, -.2, .06, .8 + k * .04, .835 + k * .04, m, .005) for k, m in enumerate(('livC', 'livA'))]
        S['block'].append((x, 2.85, .36))
    with G.at(-X, 0, 0, rz=pi / 2):
        murC(18, [(-.68, .68, 2.7)], zones=[(-3.75, -1.6), (1.2, 2.4)]); porte2(0, 1.35, 2.7, True); [rideau_plis(q * .5, .05, 2.65, .46, 'orange', 4, 0, q, True) for q in (-1, 1)]; line((-.7, .02, 2.62), (.7, .02, 2.62), .03, 'or_', 8); bx(-.68, .68, .24, 2.4, -.2, 0, 'parq', 0); bx(-1.4, 1.4, 2.3, 2.5, 0, 4, 'bois_g', 0); lamp_light(.0, 1.3, 2.4, None, 50, (1, .76, .46), .3); p = G.xf(np.array([[0, -.6, 0]]))[0]; S['exits']['appart_s'] = [p[0], p[1], 1.0]; S['pts']['porte'] = [float(p[0]), float(p[1]), 0]; applique(1.25, 2.3, -.05, 30)
        with G.at(-2.65, 0, 0, sc=.84): commode(1.7, 1.0, .5); lathe(0, -.28, 1.02, [(.11, 0), (.09, .04), (.14, .16), (.07, .32), (.09, .37)], 'porcB', 22); [lathe(q * .55, -.26, 1.02, [(.07, 0), (.02, .04), (.02, .22), (.05, .25)], 'or_', 14) for q in (-1, 1)]; [cyl(q * .55, -.26, 1.27, .018, .16, 'cire', 8) for q in (-1, 1)]
        toile(-2.65, 2.42, 1.5, 'tabB')
    S['block'] += [(-4.35, y, .5) for y in (-2.1, -2.65, -3.2)]
    with G.at(X, 0, 0, rz=-pi / 2):
        murC(18, zones=[(-2.9, -.45), (-.45, 1.75), (1.9, 3.95)])
        with G.at(-1.7, 0, 0, sc=.76):   # l'armoire à glace
            bx(-1.6, 1.6, -.72, 0, 0, .25, 'acajou', .04); bx(-1.55, 1.55, -.66, 0, .25, 3.1, 'marq', .03); bx(-1.72, 1.72, -.8, 0, 3.1, 3.3, 'acajou', .04); bx(-1.66, 1.66, -.76, 0, 3.08, 3.12, 'or_', .01); plate([(-1.2, 3.3), (1.2, 3.3), (.6, 3.5), (0, 3.66), (-.6, 3.5)], -.6, -.4, 'marq'); [lathe(x, -.5, 3.3, [(.08, 0), (.05, .06), (.12, .2), (.05, .3), (0, .42)], 'acajou', 16) for x in (-1.5, 1.5)]
            plate(arch(1.15, 2.6, n=16, z=.38), -.69, -.67, 'miroir'); ring(1.15, 2.6, .1, -.76, -.64, 'or_', 0, .38, n=16)
            for q in (-1, 1): bx(q * 1.12 - .36, q * 1.12 + .36, -.7, -.66, .4, 2.95, 'noyer', .02); bx(q * 1.12 - .3, q * 1.12 + .3, -.72, -.68, .48, 2.87, 'marq', .02); tube([(q * 1.12 + .2 * math.cos(t), -.73, 1.95 + .42 * math.sin(t)) for t in np.linspace(0, 2 * pi, 33)], .014, 'or_', 6); [ball(q * 1.12 + .1 * math.cos(a), -.73, 1.95 + .14 * math.sin(a), .04, 'soieO', (1, .4, 1)) for a in np.arange(6) * 1.05]; lathe(q * 1.56, -.7, .25, [(.08, 0), (.06, .1), (.07, 1.4), (.06, 2.7), (.09, 2.82)], 'acajou', 14); ball(q * .72, -.76, 1.5, .03, 'or_')
        with G.at(.55, 0, 0, sc=.84):   # la coiffeuse au miroir ovale
            commode(1.7, .86, .5, 2, 'marq', 'mbG'); tube([(.52 * math.cos(t), -.2, 1.62 + .62 * math.sin(t)) for t in np.linspace(0, 2 * pi, 49)], .075, 'noyer', 12); tube([(.46 * math.cos(t), -.26, 1.62 + .56 * math.sin(t)) for t in np.linspace(0, 2 * pi, 49)], .02, 'or_', 8); plate([(.47 * math.cos(t), 1.62 + .57 * math.sin(t)) for t in np.linspace(0, 2 * pi, 49)[:-1]], -.22, -.19, 'miroir'); [ball(.52 * math.cos(a), -.27, 1.62 + .62 * math.sin(a), .07, 'noyer', (1.2, .6, 1.2)) for a in np.arange(8) * pi / 4 + .39]; lathe(0, -.2, 2.2, [(.1, 0), (.14, .08), (.05, .2), (0, .28)], 'or_', 14); [candelabre(q * .68, -.28, .88, .95, 22) for q in (-1, 1)]; flacons(-.4, .4, -.4, .88, 6, .24); lathe(.0, -.32, .88, [(.12, 0), (.13, .02), (0, .02)], 'tole_b', 20)
        toile(2.95, 2.35, 1.5, 'tabD'); applique(1.75, 2.3, -.05, 30)
    S['block'] += [(4.25, y, .6) for y in (.75, 1.4, 2.1, 2.7)] + [(4.35, y, .5) for y in (0, -.55, -1.1)]
    lathe(3.55, -.55, 0, [(.18, 0), (.055, .05), (.045, .3), (.21, .37)], 'noyer', 20); blobs([(3.55, -.55, .42)], [(.46, .46, .15)], 'rose_'); S['block'].append((3.55, -.55, .34))
    tapis('tapC', .1, -1.0, 4.7, 2.7)
    # le bureau de voyage, sous le tableau des ateliers : livres, balance, chandelier ; le fauteuil ; la fourrure
    with G.at(4.02, -2.95, 0, rz=-pi / 2, sc=.82):
        bx(-1.0, 1.0, -.48, .48, .58, .78, 'acajou', .03); bx(-1.06, 1.06, -.54, .54, .78, .84, 'noyer', .02); bx(-.96, .96, -.44, .44, .83, .845, 'livA', .004); [pied_g(a, b, .6, np.sign(a), np.sign(b), 'acajou', .042, True) for a in (-.92, .92) for b in (-.42, .42)]; x = -.92
        while x < .1: w_ = R.uniform(.05, .09); bx(x, x + w_, .1, .4, .845, .845 + R.uniform(.26, .38), R.choice(['livA', 'livB', 'livC', 'livD']), .006); x += w_ + .004
        lathe(.55, .1, .845, [(.1, 0), (.1, .03), (.02, .05), (.018, .3)], 'or_', 16); line((.35, .1, 1.14), (.75, .1, 1.12), .01, 'or_', 6); [(lathe(.55 + q * .2, .1, .96, [(.02, 0), (.075, .02), (.08, .035)], 'or_', 16, cap=False), [line((.55 + q * .2 + a, .1, .99), (.55 + q * .2, .1, 1.13), .003, 'or_', 3) for a in (-.07, .07)]) for q in (-1, 1)]; bx(-.35, .15, -.32, -.02, .846, .852, 'dentelle', .001); line((-.05, -.25, .87), (.18, -.1, .9), .008, 'livB', 5); candelabre(.82, -.2, .845, .9, 30)
    S['block'] += [(4.05, y, .5) for y in (-2.35, -2.95, -3.55)]; fauteuil(3.1, -2.95, pi / 2, 'fleuri', 'fleuri', 'noyer', S_=.9); S['block'].append((3.1, -2.95, .38)); S['pts']['chaise0'] = [3.1, -2.95, 0, pi / 2]
    tapis('tapA', -1.9, -3.6, 2.4, 1.5, .0, .05)
    with G.at(2.1, 1.75, 0, rz=0): fauteuil(0, 0, 0, 'soieO', 'soieO', 'hetre', S_=.9); coussin(-.02, .1, .54, .32, .17, .28, 'orange')
    S['block'].append((2.1, 1.75, .42)); S['pts']['chaise1'] = [2.1, 1.75, 0, 0]
    O_.lustre(0, -2.3, 4.6, .52, 60); lamp_light(0, -.6, 3.4, 'L0', 230, (1, .68, .36), .5)
    S['walk'] += [[(-4.4, -4.8, 0), (4.4, -4.8, 0), (4.4, 3.0, 0), (-4.4, 3.0, 0)]]; S['pts'].update(start=[-3.6, 0, 0])
go('appart_c' if C else 'appart_s', dict(pos=(0, -9.7, 5.5), look=(0, .02, 1.22), fov=40), ['L0', 'L1', 'L2'], fog=('#c8843e', 18, 40, .08))
