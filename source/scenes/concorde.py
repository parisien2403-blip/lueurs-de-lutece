from riche import *; from far import *; from mon import *
from nuit89 import *
# la place de la Concorde en 1889, d'après les cartes postales de Germain : l'obélisque, la fontaine, les deux palais à colonnes, la Madeleine au fond, une colonne rostrale et sa balustrade
reset(98); std(); lampmat(); S = G.sem
sky('#1a2864', '#7266a4', '#f0a078', sun=(.55, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d090a0', .8), cscale=1.5, hor=.17, stars=2.4); arealight(-3, -18, 16, 16, 760, (.55, .62, 1), (0, 4, 0)); arealight(6, 14, 18, 14, 420, (.6, .66, 1), (0, 34, 4))
M('granO', '#c79a80', '#a07560', scale=7, bump=.14, var=.2, rough=.5, dirt=('#6a4a3c', .5, .3)); M('hiero', '#6e4636', '#543024', scale=3, bump=.1, var=.15, rough=.7); M('bronzV', '#4a6a5c', '#2c443a', metal=.55, rough=.42, scale=2, bump=.1, var=.28, dirt=('#8fae98', .35, .3)); M('orF', '#d8a848', '#94682a', metal=1, rough=.3, scale=2, bump=.05, var=.1); Water('eauF', '#2a5a72', .06, .3, .4) if 'eauF' not in MATS else None
pierre('pal', '#dccdae', '#b8a684', '#e8dabc', '#f6ecd2', '#5c4f3c', var=.1, sc=1.2, mq=.04)
# ---- le sol : pavés en éventail sur la chaussée, dalles des refuges
cobbles(-30, 30, -14, 13, 0, .38); cobbles(-46, 46, 13, 34, 0, .8); bx(-60, 60, -16, 90, -.5, -.12, 'joint'); bx(-60, 60, 34, 90, -.3, -.02, 'stoneD', 0)
def refuge(cx, cy, rx, ry, h=.16):
    A = np.linspace(0, 2 * pi, 57)[:-1]; slab([(cx + rx * math.cos(a), cy + ry * math.sin(a)) for a in A], -.05, h, 'stone'); slab([(cx + (rx - .3) * math.cos(a), cy + (ry - .3) * math.sin(a)) for a in A], h, h + .012, 'lime')
    for i in range(-int(rx / 1.2) - 1, int(rx / 1.2) + 1):
        for j in range(-int(ry / .9) - 1, int(ry / .9) + 1):
            x, y = cx + i * 1.2 + (j % 2) * .6, cy + j * .9
            if all(((x + a - cx) / (rx - .4)) ** 2 + ((y + b - cy) / (ry - .4)) ** 2 < 1 for a in (.03, 1.17) for b in (.03, .87)): bx(x + .012, x + 1.188, y + .012, y + .888, h, h + .03 + R.uniform(-.004, .004), 'stone', .012)
# ---- l'obélisque de Louxor
refuge(0, 11.5, 6.2, 4.6); OX, OY = 0, 11.5
for q, (r, z0, z1, m) in enumerate(((2.3, .16, .6, 'stone'), (1.95, .6, 1.0, 'granO'), (1.55, 1.0, 3.9, 'granO'), (1.72, 3.9, 4.2, 'granO'), (1.4, 4.2, 4.6, 'granO'))): bx(OX - r, OX + r, OY - r, OY + r, z0, z1, m, .05)
hO, r0, r1, zO = 12.2, 1.02, .7, 4.6; V_ = [(OX + a * r0, OY + b * r0, zO) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))] + [(OX + a * r1, OY + b * r1, zO + hO) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))] + [(OX, OY, zO + hO + 1.5)]
G.add(V_, [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]), np.array([[4, 5, 8], [5, 6, 8], [6, 7, 8], [7, 4, 8]])], 'granO')
rh = random.Random(1836)
for face in (0, 1, 3):   # les hiéroglyphes, trois colonnes de signes par face
    with G.at(OX, OY, 0, rz=(0, pi / 2, 0, -pi / 2)[face]):
        for z in np.arange(zO + .5, zO + hO - .3, .42):
            r = r0 + (r1 - r0) * (z - zO) / hO; y = -r - .008
            for c in (-1, 0, 1):
                x = c * r * .6; w = r * .2; t = rh.randrange(8)
                if t == 0: plate([(x + w * .8 * math.cos(a), z + w * .8 * math.sin(a)) for a in np.linspace(0, 2 * pi, 13)[:-1]], y, y + .03, 'hiero')
                elif t == 1: [bx(x - w, x + w, y, y + .03, z + d - .02, z + d + .02, 'hiero', .004) for d in (-.1, 0, .1)]
                elif t == 2: plate([(x - w, z - .12), (x + w * .2, z - .12), (x + w, z + .02), (x + w * .3, z + .13), (x - w * .5, z + .06)], y, y + .03, 'hiero'); bx(x - .02, x + .02, y, y + .03, z - .16, z - .1, 'hiero', .002)
                elif t == 3: bx(x - w * .25, x + w * .25, y, y + .03, z - .14, z + .06, 'hiero', .004); plate([(x + w * .5 * math.cos(a), z + .1 + w * .5 * math.sin(a)) for a in np.linspace(0, 2 * pi, 11)[:-1]], y, y + .03, 'hiero')
                elif t == 4: tube([(x - w + 2 * w * u, y, z + .05 * math.sin(u * 12)) for u in np.linspace(0, 1, 13)], .02, 'hiero', 5)
                elif t == 5: plate([(x - w * .8, z - .1), (x + w * .8, z - .1), (x, z + .13)], y, y + .03, 'hiero')
                elif t == 6: plate([(x - w * .5, z - .15), (x + w * .5, z - .15), (x + w * .5, z + .15), (x - w * .5, z + .15)], y + .004, y + .03, 'hiero'); bx(x - w * .3, x + w * .3, y - .004, y + .02, z - .08, z + .08, 'granO', .004)
                else: bx(x - w, x + w, y, y + .03, z - .1, z - .05, 'hiero', .004); bx(x - .03, x + .03, y, y + .03, z - .08, z + .14, 'hiero', .004)
            [bx(q * r * .3 - .012, q * r * .3 + .012, y, y + .02, z - .21, z + .21, 'hiero', 0) for q in (-1, 1)]
        for q, z in ((-1, 1.6), (0, 1.6), (1, 1.6)): bx(q * .9 - .34, q * .9 + .34, -1.58, -1.54, 1.5, 3.3, 'hiero', .01); bx(q * .9 - .27, q * .9 + .27, -1.6, -1.55, 1.57, 3.23, 'orF' if q == 0 else 'granO', .01)
railing([(OX + 3.3 * a, OY + 3.0 * b, .17) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1), (-1, -1))], .95, 'ironG', .16, .018); S['block'] += [(x, y, 1.5) for x in (-2.6, 0, 2.6) for y in (9.6, 11.6, 13.6)]
# ---- la fontaine : bassin de pierre, sirènes assises, deux vasques de bronze
def fontaine(cx, cy, s=1.0, k=0):
    refuge(cx, cy, 5.9 * s, 5.2 * s)
    with G.at(cx, cy, .16, sc=s):
        lathe(0, 0, 0, [(4.7, 0), (4.7, .12), (4.5, .2), (4.42, .62), (4.62, .7), (4.62, .84), (4.2, .86), (4.18, .3), (0, .3)], 'stone', 64); lathe(0, 0, .3, [(4.18, .36), (0, .37)], 'eauF', 48)
        for a in np.arange(24) * pi / 12: c, d = math.cos(a), math.sin(a); box(4.5 * c, 4.5 * d, .42, .14, .5, .4, 'lime', .03, rz=a)
        lathe(0, 0, .3, [(1.5, 0), (1.5, .5), (1.2, .7), (1.15, 1.5), (1.35, 1.65), (1.3, 1.8)], 'bronzV', 24)
        for a in np.arange(6) * pi / 3 + .26: sculpture('assise', 1.75 * math.cos(a), 1.75 * math.sin(a), .72, 'bronzV', .82, a + pi / 2); lathe(1.75 * math.cos(a), 1.75 * math.sin(a), .3, [(.55, 0), (.5, .42), (0, .44)], 'bronzV', 14)
        for z, r in ((2.1, 2.55), (4.0, 1.5)):
            lathe(0, 0, z, [(.35, -.3), (r * .35, -.1), (r * .8, .14), (r, .36), (r * 1.04, .4), (r * 1.02, .5), (r * .94, .46), (r * .4, .3), (0, .28)], 'bronzV', 48); lathe(0, 0, z + .4, [(r * .92, 0), (0, .01)], 'eauF', 36); [ball(r * 1.02 * math.cos(a), r * 1.02 * math.sin(a), z + .34, .09, 'orF') for a in np.arange(16) * pi / 8]
        lathe(0, 0, 2.4, [(.5, 0), (.42, .3), (.6, .8), (.4, 1.3), (.5, 1.6)], 'bronzV', 22); lathe(0, 0, 4.4, [(.36, 0), (.2, .2), (.34, .55), (.16, .8), (.3, 1.0), (.12, 1.15), (0, 1.5)], 'orF', 20)
        for a in np.arange(12) * pi / 6 + .1:   # les filets d'eau qui retombent
            c, d = math.cos(a), math.sin(a); tube([(2.6 * c + u * .55 * c, 2.6 * d + u * .55 * d, 2.55 - 1.85 * u * u) for u in np.linspace(0, 1, 9)], [.02 + .025 * u for u in np.linspace(0, 1, 9)], 'eauJ', 6); tube([(1.52 * c + u * .45 * c, 1.52 * d + u * .45 * d, 4.45 - 1.9 * u * u) for u in np.linspace(0, 1, 9)], .02, 'eauJ', 6)
        for a in np.arange(6) * pi / 3 + .78: c, d = math.cos(a), math.sin(a); tube([(4.0 * c - u * 1.9 * c, 4.0 * d - u * 1.9 * d, .75 + 4.6 * u - 3.1 * u * u) for u in np.linspace(0, 1, 12)], .03, 'eauJ', 6)
    S['block'].append((cx, cy, 5.0 * s)); S['pts']['eau%d' % k] = [cx, cy, .16 + 5.9 * s]
Glow('eauJ', '#a8c8e8', .75, .3, '#e8f2ff')
fontaine(-9.6, 4.6, .92, 0); fontaine(14.5, 20.5, .8, 1); lamp_light(-9.6, -.6, 1.2, None, 260, (1, .74, .44), .6); lamp_light(-9.6, 4.6, 7.2, None, 260, (.7, .82, 1), .8)
# ---- les colonnes rostrales, les réverbères à deux branches, la balustrade des anciens fossés
def rostrale(x, y, n_=None):
    bx(x - .8, x + .8, y - .8, y + .8, 0, 1.9, 'pal', .04); bx(x - .92, x + .92, y - .92, y + .92, 0, .3, 'stone', .04); bx(x - .9, x + .9, y - .9, y + .9, 1.8, 2.05, 'stone', .04); [bx(x - .5, x + .5, y + q * .81 - .02, y + q * .81 + .02, .5, 1.6, 'bronzV', .01) for q in (-1, 1)]
    lathe(x, y, 2.05, [(.62, 0), (.64, .14), (.5, .26), (.55, .4), (.44, .5)], 'orF', 28); lathe(x, y, 2.55, [(.44, 0), (.42, 2.2), (.36, 4.6)], 'bronzV', 28); [line((x + .435 * math.cos(a), y + .435 * math.sin(a), 2.6), (x + .37 * math.cos(a), y + .37 * math.sin(a), 7.1), .035, 'bronzV', 5) for a in np.arange(18) * pi / 9]
    lathe(x, y, 7.1, [(.37, 0), (.44, .1), (.4, .2), (.62, .62), (.68, .78), (.4, .84), (.3, 1.1), (.4, 1.2), (.16, 1.3)], 'orF', 26); ball(x, y, 8.72, .38, 'orF'); lathe(x, y, 9.05, [(.1, 0), (.05, .2), (0, .6)], 'orF', 12)
    lathe(x, y, 4.3, [(.44, 0), (.6, .08), (.6, .4), (.44, .5)], 'orF', 26)
    for q in (-1, 1):   # les proues de navires et leurs lanternes
        tube([(x + q * .4, y, 4.45), (x + q * .9, y, 4.42), (x + q * 1.35, y, 4.6), (x + q * 1.5, y, 5.0)], [.3, .24, .13, .04], 'bronzV', 10); lantern_glass(x + q * 1.15, y, 4.9, 1.7, None); lamp_light(x + q * 1.15, y - .1, 5.25, n_, 260, (1, .64, .3), .16)
    S['block'].append((x, y, 1.25))
rostrale(10.4, -3.4, 'L1'); rostrale(-17.5, 17.5); rostrale(19, 9.5)
def garde(x0, x1, y):
    bx(x0, x1, y - .22, y + .22, 0, .3, 'stone', .03); bx(x0, x1, y - .2, y + .2, 1.0, 1.18, 'stone', .04); [lathe(x, y, .3, [(.08, 0), (.05, .08), (.12, .3), (.05, .55), (.09, .7)], 'pal', 12) for x in np.arange(x0 + .3, x1 - .2, .32)]; [bx(x - .3, x + .3, y - .28, y + .28, 0, 1.3, 'pal', .04) for x in (x0, x1)]; S['block'] += [(x, y, .5) for x in np.arange(x0, x1 + .1, .7)]
garde(11.6, 17.5, -3.4)
for x, y, n_ in ((-4.6, -4.6, 'L0'), (4.4, 2.2, 'L2'), (-16.6, -1.2, None), (15.6, 4.2, None), (-6.6, 14.5, None), (7.4, 14.2, None), (-12, 22, None), (3.4, 24, None), (-3.4, 24, None), (22, 16, None), (-24, 13, None)): lamppost(x, y, 0, 3.4, n_, 520); 
# ---- les deux palais de Gabriel : arcades, grande colonnade, pavillons à fronton, balustrade
def gabriel(w):
    h1, h2, n = 4.6, 6.6, 11; pv = 5.2; wc = w - 2 * pv; bw = wc / n
    AR_ = [(-wc / 2 + bw * (i + .5), bw * .56, h1 * .78) for i in range(n)] + [(s * (w / 2 - pv / 2) + q, .95, h1 * .74) for s in (-1, 1) for q in (-1.5, 0, 1.5)]
    def vide(x, z): return any(abs(x - c) < a / 2 + .3 and z < h - a / 2 or (x - c) ** 2 + (z - (h - a / 2)) ** 2 < (a / 2 + .28) ** 2 for c, a, h in AR_)
    masonry(-w / 2, w / 2, 0, h1, .02, 'pal', 1.0, .46, skip=vide); bx(-w / 2, w / 2, .05, 9, 0, h1, 'pal', .02)
    for i in range(n): c = -wc / 2 + bw * (i + .5); ring(bw * .56, h1 * .78, .16, -.12, .06, 'stone', c, 0, n=11); plate(arch(bw * .56, h1 * .78, x=c), -.05, -.01, 'win' if R.random() < .6 else 'glass')
    bx(-w / 2 - .15, w / 2 + .15, -.35, .1, h1, h1 + .35, 'stone', .04); z = h1 + .35
    bx(-wc / 2, wc / 2, 1.9, 9, z, z + h2, 'pal', .02); bx(-wc / 2, wc / 2, -.2, 2, z - .05, z + .05, 'stone', 0)
    for i in range(n):
        c = -wc / 2 + bw * (i + .5)
        with G.at(0, 1.9, 0): window(c, z + .7, bw * .4, 2.3, R.random() < .7, frame='stone', bar='woodL', ped=True); window(c, z + 4.2, bw * .36, 1.2, R.random() < .4, frame='stone', bar='woodL')
        bx(c - bw / 2 + .3, c + bw / 2 - .3, -.18, -.06, z + .8, z + .92, 'stone', .02); [lathe(q, -.12, z + .05, [(.06, 0), (.04, .1), (.09, .35), (.05, .7)], 'pal', 8) for q in np.arange(c - bw / 2 + .45, c + bw / 2 - .35, .3)]
    for i in range(n + 1): x = -wc / 2 + bw * i; bx(x - .36, x + .36, -.3, .42, z, z + .8, 'stone', .03); lathe(x, .06, z + .8, [(.36, 0), (.36, .1), (.29, .18), (.285, 2.4), (.24, h2 - 1.6)], 'pal', 20); lathe(x, .06, z + h2 - .85, [(.25, 0), (.3, .1), (.42, .55), (.44, .6)], 'stone', 16)
    if True: lamp_light(0, .9, z + 5, None, 700, (1, .72, .4), 1); [lamp_light(q * wc * .32, .9, z + 5, None, 520, (1, .72, .4), 1) for q in (-1, 1)]; [lamp_light(q * w * .36, -2.6, 1.2, None, 420, (1, .7, .4), 1) for q in (-1, 0, 1)]
    for s in (-1, 1):   # pavillons d'angle
        c = s * (w / 2 - pv / 2); bx(c - pv / 2, c + pv / 2, -.25, 9, z, z + h2, 'pal', .03)
        for q in (-1.5, 0, 1.5): ring(.95, h1 * .74, .14, -.14, .06, 'stone', c + q, 0, n=9); plate(arch(.95, h1 * .74, x=c + q), -.05, -.01, 'win' if q else 'glass')
        with G.at(0, -.25, 0): [window(c + q, z + .8, .85, 2.2, R.random() < .7, frame='stone', bar='woodL', ped=True) for q in (-1.15, 1.15)]; [window(c + q, z + 4.2, .75, 1.1, R.random() < .4, frame='stone', bar='woodL') for q in (-1.15, 1.15)]
        for q in (-2.2, 0, 2.2): lathe(c + q, -.5, z + .1, [(.36, 0), (.36, .1), (.28, .2), (.275, 2.6), (.23, h2 - .9)], 'pal', 20); lathe(c + q, -.5, z + h2 - .8, [(.24, 0), (.3, .1), (.42, .5), (.43, .55)], 'stone', 16)
    ze = z + h2; bx(-w / 2 - .2, w / 2 + .2, -.62, 9, ze - .2, ze + .55, 'pal', .03); bx(-w / 2 - .4, w / 2 + .4, -.9, 9.1, ze + .55, ze + .8, 'stone', .04); boxes([(x, -.72, ze + .46) for x in np.arange(-w / 2, w / 2, .36)], (.16, .28, .18), 'stone', .02)
    for s in (-1, 1): c = s * (w / 2 - pv / 2); plate([(c - pv / 2 - .2, ze + .8), (c + pv / 2 + .2, ze + .8), (c, ze + 2.1)], -.85, .4, 'stone'); plate([(c - pv / 2 + .5, ze + .92), (c + pv / 2 - .5, ze + .92), (c, ze + 1.8)], -.92, -.8, 'pal'); [ball(c + q, -.95, ze + 1.15, r, 'stone', (1.1, .5, 1)) for q, r in ((-1.1, .18), (-.6, .26), (0, .36), (.6, .26), (1.1, .18))]
    balustre([(-wc / 2, -.5, ze + .8), (wc / 2, -.5, ze + .8)], .9, 'pal', .3); bx(-w / 2 + 1, w / 2 - 1, 2, 8, ze + .8, ze + 2.3, 'slate', .05); [chimney(x, 4 + R.uniform(-1, 1), ze + 2.0) for x in np.linspace(-w / 2 + 2, w / 2 - 2, 7)]
for s in (-1, 1):
    with G.at(s * 19.8, 36, 0): gabriel(29)
    for k in range(3):   # la rue Royale
        with G.at(s * 5.9, 47 + k * 8.4, 0, rz=-s * pi / 2): house(8.2, 6, 4, 'lime', False, 'mansard', 'slate', 2.4, shut=None, dorm=3, jetty=0, balc=.6)
    for k in range(2):
        with G.at(s * (38.5 + k * 9), 35 + k * 2, 0, rz=-s * .25): house(8.6, 6, 5, 'lime', False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.5)
# ---- la Madeleine, tout au bout
with G.at(0, 76, 0):
    [bx(-8.6 + k * .2, 8.6 - k * .2, -3 + k * .45, 20, k * .3, (k + 1) * .3, 'stone', .02) for k in range(7)]; bx(-6.9, 6.9, 2.2, 20, 2.1, 12.6, 'pal', .02); bx(-1.4, 1.4, 2.0, 2.3, 2.1, 8.6, 'bronzV', .03)
    for i in range(8): x = -7.5 + i * 15 / 7; lathe(x, .6, 2.1, [(.72, 0), (.72, .2), (.6, .35), (.58, 4), (.48, 8.9), (.62, 9.3), (.86, 10.0), (.88, 10.1)], 'pal', 22)
    bx(-8.5, 8.5, -.4, 20, 12.2, 13.7, 'pal', .04); bx(-8.9, 8.9, -.8, 20, 13.7, 14.1, 'stone', .04); plate([(-8.8, 14.1), (8.8, 14.1), (0, 17.8)], -.7, 20, 'pal'); plate([(-7.4, 14.4), (7.4, 14.4), (0, 17.2)], -.8, -.6, 'stone'); [ball(q, -.85, 14.4 + r, r, 'pal', (.8, .5, 1.5)) for q, r in ((-4.4, .3), (-3.2, .45), (-2, .6), (-.8, .75), (.8, .75), (2, .6), (3.2, .45), (4.4, .3))]
    lamp_light(0, -6, 4, None, 5200, (1, .74, .44), 2); lamp_light(-6, -5, 3, None, 2600, (1, .72, .42), 1.5); lamp_light(6, -5, 3, None, 2600, (1, .72, .42), 1.5)
city(-60, 60, 98, 130, 0, 6, lambda x, y: False, 5, .5, 1.0, None, 1.6)
morris(-15.0, -6.4) if False else None; bench(1.8, -7.0, 0); bench(-15.4, 9.6, 1.2)
pied([(x, 33.8, .4) for x in (-30, -24, -18, -12, 12, 18, 24, 30)], 240)
S['walk'] += [[(-13.5, -9.0, 0), (13.5, -9.0, 0), (16, 1, 0), (-16, 1, 0)], [(-16, 1, 0), (16, 1, 0), (17.5, 18, 0), (-17.5, 18, 0)]]
S['pts'].update(start=[0, -7.2, 0])
go('concorde', dict(pos=(0, -27, 12.6), look=(0, 5, 6.0), fov=42), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 40, 150, .5, 0))
