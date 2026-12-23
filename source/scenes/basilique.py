# la basilique du Sacré-Cœur, pierre à pierre (partagée par l'esplanade et la place du Tertre)
from inter import *; from mon import *
def matieres_b():
    D.mats(); M('fonte', '#24322e', '#141e1c', scale=3, bump=.3, var=.12, metal=.45, rough=.42); 'lampion' in MATS or Glow('lampion', '#ffbe5a', 7, .15, '#ffe6a4')
    pierre('marche', '#e0d4c2', '#c2b4a0', '#ece2d2', '#fff8ea', '#6a5c4e', var=.13, sc=1.5, mq=.35); pierre('trav', '#f2e9dc', '#d8cbb8', '#fbf5ea', '#fffaf0', '#8a7a68', var=.12, hue=.012, sc=1.1, mq=.12); pierre('travS', '#e2d5c0', '#c4b49c', '#efe4d2', '#fff6e4', '#7a6a58', var=.14, hue=.012, sc=1.4, mq=.15)
    M('ombreB', '#2a2028', '#17121a', scale=3, bump=.1, var=.1); M('bronzeV', '#4f8a6e', '#2c5442', metal=.55, rough=.42, scale=2.4, bump=.3, var=.2); M('bronzeP', '#7a5428', '#3a2814', metal=.7, rough=.38, scale=3, bump=.35, var=.25); Glow('vitB', '#ffb054', 2.6, .5, '#ffe09a')
def baieR(x, z, w, h, y, m='vitB', t=.2, col_=True, d=.2, mm='trav'):
    ring(w, h, t, y - d, y + .1, mm, x, z, n=11); plate(arch(w + .02, h, n=12, x=x, z=z), y + .02, y + .06, m); bx(x - w / 2 - t - .1, x + w / 2 + t + .1, y - d - .06, y + .1, z - .16, z, mm, .03)
    if col_: [(col(x + q * (w / 2 + t * .5), y - d - .02, z, t * .4, h - w / 2, 'trav', 10)) for q in (-1, 1)]
def coupole(x, y, z, r, drum, k=1.0, nb=16, det=True):
    """dôme romano-byzantin : tambour à baies cintrées et colonnettes, corniche, calotte ovoïde en assises de pierre écaillées et côtes, lanterne ajourée, croix"""
    cyl(x, y, z, r * .97, drum, 'travS', 40); lathe(x, y, z, [(r * 1.12, 0), (r * 1.12, drum * .06), (r * 1.05, drum * .1)], 'trav', 40)
    for q in range(nb):
        a = (q + .5) * 2 * pi / nb - pi / 2; w = 2 * pi * r / nb
        if math.sin(a) > .35: continue
        with G.at(x + r * .985 * math.cos(a), y + r * .985 * math.sin(a), z, rz=a + pi / 2): ring(w * .5, drum * .66, w * .12, -.05 * r, .04, 'trav', 0, drum * .12, n=9); plate(arch(w * .5, drum * .66, n=9, x=0, z=drum * .12), -.012 * r, .02, 'vitB' if (q % 3 and det) else 'ombreB')
        a = q * 2 * pi / nb - pi / 2; col(x + r * 1.06 * math.cos(a), y + r * 1.06 * math.sin(a), z + drum * .08, r * .045, drum * .76, 'trav', 10)
    lathe(x, y, z + drum * .86, [(r * 1.08, 0), (r * 1.16, drum * .05), (r * 1.17, drum * .1), (r * 1.08, drum * .14), (r * 1.02, drum * .15)], 'trav', 40)
    for q in range(nb * 3): a = q * 2 * pi / nb / 3; math.sin(a) < .4 and box(x + r * 1.1 * math.cos(a), y + r * 1.1 * math.sin(a), z + drum * .84, r * .07, r * .06, drum * .06, 'travS', .01, rz=a)
    P = [(1.02, 0), (1.045, .45), (.985, .95), (.845, 1.4), (.625, 1.78), (.36, 2.05), (.2, 2.14)]; T = np.linspace(0, 1, 27 if det else 15); d = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(np.array(P), axis=0).T))]); d /= d[-1]
    PA = np.array([P[0]] + P + [P[-1]]); CR = np.concatenate([[.5 * (2 * PA[i] + (PA[i + 1] - PA[i - 1]) * t + (2 * PA[i - 1] - 5 * PA[i] + 4 * PA[i + 1] - PA[i + 2]) * t * t + (3 * PA[i] - PA[i - 1] - 3 * PA[i + 1] + PA[i + 2]) * t ** 3) for t in np.linspace(0, 1, 12, endpoint=False)] for i in range(1, len(P))] + [[PA[-1]]])
    d = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(CR, axis=0).T))]); d /= d[-1]; fr, fz = (lambda t: np.interp(t, d, CR[:, 0])), (lambda t: np.interp(t, d, CR[:, 1])); z0 = z + drum
    for a_, b_ in zip(T[:-1], T[1:]):  # chaque assise dépasse un peu celle du dessus, taillée en écailles
        ra, rb, za, zb = float(fr(a_)) * r, float(fr(b_)) * r, float(fz(a_)) * r * k, float(fz(b_)) * r * k; n = 48 if det else 28; V = []; F = []
        for i in range(n * 4):
            a = i * 2 * pi / (n * 4) + (pi / n if int(round(a_ * 100)) % 2 else 0); e = abs(math.sin(i * pi / 4)); bas = .10 * (1 - e) * (zb - za); V += [(x + (ra + .02 * r) * math.cos(a), y + (ra + .02 * r) * math.sin(a), z0 + za + bas - .02 * r), (x + (rb + .002 * r) * math.cos(a), y + (rb + .002 * r) * math.sin(a), z0 + zb)]
        m = n * 4; F = [[2 * i, 2 * ((i + 1) % m), 2 * ((i + 1) % m) + 1, 2 * i + 1] for i in range(m)]; G.add(V, [np.array(F)], 'trav', False)
        lathe(x, y, z0 + za - .02 * r, [(ra * .96, 0), (ra + .02 * r, 0)], 'travS', 40, cap=False)
    for q in range(12): a = q * pi / 6 + pi / 12; tube([(x + (float(fr(t)) + .025) * r * math.cos(a), y + (float(fr(t)) + .025) * r * math.sin(a), z0 + float(fz(t)) * r * k) for t in np.linspace(0, 1, 22)], r * .03, 'travS', 7)
    zt = z0 + r * 2.12 * k; lathe(x, y, zt, [(r * .3, 0), (r * .3, r * .05), (r * .22, r * .07)], 'trav', 20); cyl(x, y, zt, r * .12, r * .46, 'ombreB', 12)
    for q in range(8): a = q * pi / 4 + pi / 8; col(x + r * .2 * math.cos(a), y + r * .2 * math.sin(a), zt + r * .06, r * .032, r * .38, 'trav', 8)
    lathe(x, y, zt + r * .44, [(r * .27, 0), (r * .27, r * .05), (r * .21, r * .09), (r * .2, r * .2), (r * .13, r * .36), (r * .05, r * .46), (r * .03, r * .6)], 'trav', 20); line((x, y, zt + r * 1.0), (x, y, zt + r * 1.3), r * .02, 'dore', 6); line((x - r * .09, y, zt + r * 1.19), (x + r * .09, y, zt + r * 1.19), r * .018, 'dore', 6)
def cavalier(x, y, z, s, sg):
    with G.at(x, y, z, sc=s):
        m = 'bronzeV'; bx(-1.15, 1.1, -.5, .5, -.12, .06, m, .03); ball(0, 0, 1.25, .46, m, (1.55, .72, .8)); ball(.62 * sg, 0, 1.38, .4, m, (.9, .78, .95)); ball(-.6 * sg, 0, 1.36, .44, m, (.95, .8, .95)); tube([(.72 * sg, 0, 1.5), (1.0 * sg, 0, 1.95), (1.14 * sg, 0, 2.3)], [.32, .22, .15], m, 12); tube([(1.1 * sg, 0, 2.32), (1.32 * sg, 0, 2.2), (1.52 * sg, 0, 2.0)], [.15, .13, .08], m, 10); [lathe(1.08 * sg, q * .07, 2.4, [(.04, 0), (.0, .14)], m, 6) for q in (-1, 1)]; blobs([(sg * (.72 + t * .34), 0, 1.8 + t * .62) for t in np.linspace(0, 1, 6)], [(.2, .1, .24)] * 6, m)
        for q in (-1, 1): tube([(-.7 * sg, q * .2, 1.2), (-.88 * sg, q * .2, .72), (-.78 * sg, q * .2, .05)], [.19, .1, .07], m, 9)
        tube([(.68 * sg, .2, 1.2), (.74 * sg, .2, .7), (.7 * sg, .2, .05)], [.15, .09, .07], m, 9); tube([(.7 * sg, -.2, 1.2), (1.05 * sg, -.2, .95), (.95 * sg, -.2, .5)], [.15, .09, .06], m, 9); tube([(-1.0 * sg, 0, 1.5), (-1.3 * sg, 0, 1.35), (-1.36 * sg, 0, .7)], [.08, .13, .04], m, 8)
        lathe(0, 0, 1.5, [(.22, 0), (.26, .3), (.19, .5), (.24, .78), (.1, .9)], m, 14); ball(0, 0, 2.56, .15, m, (1, 1, 1.15)); [tube([(-.02 * sg, q * .2, 1.7), (.3 * sg, q * .34, 1.45), (.2 * sg, q * .38, .8)], [.13, .1, .07], m, 8) for q in (-1, 1)]; tube([(0, -.22, 2.2), (.34 * sg, -.3, 2.5), (.4 * sg, -.3, 2.95)], [.08, .065, .05], m, 8); line((.4 * sg, -.3, 2.85), (.46 * sg, -.3, 4.0), .028, m, 6); line((.3 * sg, -.3, 3.05), (.54 * sg, -.3, 3.03), .025, m, 6); blobs([(-.3 * sg - .1 * q * sg, .02, 2.1 - q * .22) for q in range(4)], [(.3, .5, .4)] * 4, m)
def basilique():
    # le porche : trois arcades sur colonnes, voûte éclairée, portes de bronze
    AR = (-3.3, 0, 3.3); dans = lambda px, pz: any((abs(px - c) < 1.5 and pz < 4.9) or math.hypot(px - c, pz - 4.8) < 1.6 for c in AR)
    masonry(-6.3, 6.3, 0, 7.6, 0, 'trav', 1.0, .5, .34, skip=dans, core=False, jit=.008); [bx(a, b, .1, .6, 0, 7.6, 'travS', 0) for a, b in ((-6.3, -4.75), (-1.85, -1.45), (1.45, 1.85), (4.75, 6.3))]; bx(-6.3, 6.3, .1, .6, 6.4, 7.6, 'travS', 0); bx(-6.3, 6.3, 3.3, 3.8, 0, 7.6, 'travS', .02); bx(-6.3, 6.3, .3, 3.5, 6.5, 7.6, 'travS', 0); paving(-6.3, 6.3, -1.6, 3.3, .02, .9, .7, 'marche'); [bx(s * 6.3 - .3, s * 6.3 + .3, .2, 3.6, 0, 7.6, 'travS', 0) for s in (-1, 1)]
    for c in AR:
        ring(2.7, 6.15, .42, -.42, .5, 'travS', c, 0, n=15); ring(2.45, 6.0, .16, -.2, .5, 'trav', c, 0, n=15); bx(c - .24, c + .24, -.58, -.1, 5.95, 6.75, 'trav', .05)
        with G.at(c, 3.25, 0): ring(1.9, 4.6, .3, -.22, .1, 'trav', 0, 0, n=11); plate(arch(1.9, 4.6, n=12, x=0, z=0), .0, .05, 'vitB'); bx(-.93, .93, -.05, .04, 0, 3.4, 'bronzeP', .01); [bx(q * .47 - .36, q * .47 + .36, -.1, -.04, z, z + .7, 'bronzeP', .03) for q in (-1, 1) for z in (.18, .98, 1.78, 2.58)]; [ball(q * .12, -.13, 1.65, .05, 'dore') for q in (-1, 1)]
        for q in (-1, 1): [col(c + q * 1.6 + d, -.55, 0, .16, 4.55, 'trav', 14) for d in ((0,) if abs(c + q * 1.6) < 2 else (0, q * .42))]
        lamp_light(c, 1.7, 5.0, None, 210, (1, .62, .28), .3); line((c, 1.6, 6.5), (c, 1.6, 5.4), .025, 'fonte'); lathe(c, 1.6, 4.9, [(.1, 0), (.2, .4), (.05, .56)], 'lampion', 10)
    bx(-6.6, 6.6, -.62, .2, 7.55, 7.8, 'trav', .04); bx(-6.8, 6.8, -.8, .2, 7.8, 8.0, 'trav', .05); [bx(x - .12, x + .12, -.72, -.3, 7.3, 7.56, 'travS', .03) for x in np.arange(-6.2, 6.3, .56)]; balustre([(-6.4, -.45, 8.0), (-2.6, -.45, 8.0), (2.6, -.45, 8.0), (6.4, -.45, 8.0)], .8, 'trav', .3); bx(-6.4, 6.4, -.2, 4.4, 7.7, 8.0, 'travS', 0)
    for s in (-1, 1): bx(s * 4.4 - 1.3, s * 4.4 + 1.3, -.75, .85, 7.95, 9.35, 'travS', .06); bx(s * 4.4 - 1.42, s * 4.4 + 1.42, -.86, .96, 9.3, 9.5, 'trav', .05); cavalier(s * 4.4, .05, 9.6, 1.12, -s)
    # la façade haute : grande baie à trois lancettes, niche du Christ sous le pignon, arcatures
    dans = lambda px, pz: abs(px) < 1.9 and 8.5 < pz < 12.4
    masonry(-5.3, 5.3, 8.0, 14.6, 4.2, 'trav', 1.0, .5, .34, skip=dans, core=False, jit=.008); bx(-5.3, 5.3, 4.3, 6.2, 8, 14.6, 'travS', 0); baieR(0, 8.75, 3.3, 4.3, 3.98, t=.36, d=.3); [col(q, 3.75, 8.75, .1, 3.0, 'trav', 10) for q in (-.62, .62)]; [ring(1.0, 3.3, .1, 3.72, 3.95, 'trav', q, 8.75, n=8) for q in (-1.12, 0, 1.12)]
    [baieR(s * 3.7, 9.3, .9, 2.6, 4.0, 'ombreB', .18, True, .18) for s in (-1, 1)]
    for k in range(19): ring(.4, .85, .08, 3.78, 4.0, 'travS', -5.04 + k * .56, 13.45, n=6)
    bx(-5.6, 5.6, 3.55, 4.4, 14.55, 14.95, 'trav', .05); plate([(-3.0, 14.95), (3.0, 14.95), (0, 18.0)], 3.95, 6.0, 'trav'); [tube([(s * 3.2, 3.85, 14.98), (0, 3.85, 18.2)], .16, 'trav', 6) for s in (-1, 1)]; ring(1.1, 2.0, .16, 3.7, 4.0, 'travS', 0, 15.1, n=9); plate(arch(1.1, 2.0, n=10, x=0, z=15.1), 3.88, 3.94, 'ombreB'); lathe(0, 3.7, 15.12, [(.3, 0), (.26, .5), (.2, .95), (.26, 1.15), (.1, 1.34)], 'trav', 12); ball(0, 3.7, 16.55, .13, 'trav'); [tube([(0, 3.68, 16.2), (s * .3, 3.55, 16.25), (s * .5, 3.5, 16.45)], .07, 'trav', 6) for s in (-1, 1)]; line((0, 3.9, 18.1), (0, 3.9, 19.0), .06, 'dore'); line((-.26, 3.9, 18.7), (.26, 3.9, 18.7), .055, 'dore')
    # tourelles d'angle et bas-côtés
    for s in (-1, 1):
        x = s * 7.6; W2 = [(x, 1.6, 1.0, 2.6), (x, 6.0, 1.0, 2.8)]; dn = lambda px, pz: any(abs(px - a) < c / 2 + .35 and b - .1 < pz < b + e for a, b, c, e in W2)
        masonry(x - 1.75, x + 1.75, 0, 10.8, -.5, 'trav', .9, .5, .34, skip=dn, core=False, jit=.008); bx(x - 1.75, x + 1.75, -.42, 4.4, 0, 10.8, 'travS', 0); [baieR(a, b, c, e, -.72, 'vitB' if q else 'ombreB', .24, True, .2) for q, (a, b, c, e) in enumerate(W2)]
        for z, h in ((0, .5), (4.95, .3), (9.9, .25), (10.7, .4)): bx(x - 1.95, x + 1.95, -1.02, 4.5, z, z + h, 'trav', .05)
        [bx(x + q * 1.62 - .2, x + q * 1.62 + .2, -.98, -.6, .5, 9.9, 'travS', .04) for q in (-1, 1)]; [ring(.34, .7, .07, -.95, -.8, 'travS', x - 1.26 + k * .5, 10.0, n=6) for k in range(6)]; coupole(x, 1.8, 11.1, 1.55, 2.0, 1.05, 10, False)
        a, b = sorted((s * 9.4, s * 13.2)); mx_ = (a + b) / 2; masonry(a, b, 0, 9.0, 5.0, 'trav', 1.0, .5, .34, core=False, skip=lambda px, pz: abs(px - mx_) < 1.0 and 1.9 < pz < 6.8); bx(a, b, 5.1, 25, 0, 9.0, 'travS', 0); baieR(mx_, 2.1, 1.5, 4.6, 4.8, 'vitB', .3, True, .24); bx(a - .15, b + .15, 4.55, 25, 8.95, 9.3, 'trav', .05); [ring(.36, .8, .08, 4.6, 4.8, 'travS', a + .3 + k * .54, 8.1, n=6) for k in range(7)]; plate([(a - .1, 9.3), (b + .1, 9.3), (b - .4 if s < 0 else b - 1.6, 10.8), (a + 1.6 if s < 0 else a + .4, 10.8)], 5.2, 25, 'travS')
    bx(-7, 7, 6.2, 20, 0, 14.4, 'travS', .06); bx(-7.2, 7.2, 6.0, 20.2, 14.3, 14.7, 'trav', .05)
    # les dômes et le campanile
    lathe(0, 13, 14.6, [(6.9, 0), (6.7, .5), (6.2, .9), (6.0, 1.2)], 'trav', 48); coupole(0, 13, 15.6, 5.3, 4.9, 1.0, 20)
    for s in (-1, 1): bx(s * 7.9 - 2.4, s * 7.9 + 2.4, 8.4, 13, 9, 12.4, 'travS', .05); coupole(s * 7.9, 10.6, 12.3, 2.05, 2.3, 1.03, 12, False)
