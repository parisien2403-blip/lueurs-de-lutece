# la montgolfière de la Comtesse, d'après la cinématique du ballon : soie rouge et crème, ceinture bleue à festons d'or, filet, nacelle d'osier, brûleur, amarres et lanternes
from inter import *
def montgolfiere(x, y, r):
    zc = 2.8 * r
    with G.at(x, y, zc):
        PR = [(.40, -1.52), (.60, -1.3), (.85, -.95), (1.0, -.45), (1.045, 0), (.985, .42), (.81, .78), (.52, 1.03), (.22, 1.13), (.02, 1.15)]
        PA = np.array([PR[0]] + PR + [PR[-1]], float); C = np.array([.5 * (2 * PA[i] + (PA[i + 1] - PA[i - 1]) * t + (2 * PA[i - 1] - 5 * PA[i] + 4 * PA[i + 1] - PA[i + 2]) * t * t + (3 * PA[i] - PA[i - 1] - 3 * PA[i + 1] + PA[i + 2]) * t ** 3) for i in range(1, len(PR)) for t in np.linspace(0, 1, 7, endpoint=False)] + [PR[-1]]); seg = 24; n = len(C); rayon = lambda h: float(np.interp(h, C[:, 1], C[:, 0]))
        for k in range(seg):  # fuseaux gonflés, cousus
            U = np.linspace(0, 1, 9); V = []
            for q, h in C:
                for t in U: a = (k + t) * 2 * pi / seg; g = r * q * (1 + .045 * math.sin(pi * t) ** .8); V.append((g * math.cos(a), g * math.sin(a), r * h))
            for m, sel in (('soieB', lambda h: -.34 < h < .10), (('soieR', 'soieC')[k % 2], lambda h: not -.34 < h < .10)):
                F = [[i * 9 + j, i * 9 + j + 1, (i + 1) * 9 + j + 1, (i + 1) * 9 + j] for i in range(n - 1) if sel((C[i, 1] + C[i + 1, 1]) / 2) for j in range(8)]; G.add(V, [np.array(F)], m, True)
            a = k * 2 * pi / seg; tube([(r * q * 1.004 * math.cos(a), r * q * 1.004 * math.sin(a), r * h) for q, h in C[::3]], .012, 'corde', 5)
        for h in (-.35, .11): lathe(0, 0, r * h - .05, [(r * rayon(h) * 1.045, 0), (r * rayon(h) * 1.075, .05), (r * rayon(h) * 1.045, .1)], 'dore', 64, cap=False)
        for k in range(12):  # draperies à glands d'or
            a0 = k * pi / 6; T = np.linspace(0, 1, 13); f = lambda t, z: ((r * rayon(z) * 1.06) * math.cos(a0 + t * pi / 6), (r * rayon(z) * 1.06) * math.sin(a0 + t * pi / 6), r * z)
            tube([f(t, -.36 - .17 * math.sin(pi * t)) for t in T], .035, 'dore', 7); V = [f(t, -.35) for t in T] + [f(t, -.36 - .16 * math.sin(pi * t)) for t in T]; G.add(V, [np.array([[q, q + 13, q + 14, q + 1] for q in range(12)])], 'soieC', True); b = f(0, -.36); ball(*b, .075, 'dore'); lathe(b[0], b[1], b[2] - .3, [(.05, 0), (.045, .14), (.02, .22)], 'dore', 9)
            a = a0 + pi / 12; c = (r * rayon(-.12) * 1.05 * math.cos(a), r * rayon(-.12) * 1.05 * math.sin(a), -.12 * r)   # soleils et étoiles d'or sur la ceinture
            with G.at(*c, rz=a + pi / 2): plate([(.17 * (1 if q % 2 == 0 else .45) * math.cos(q * pi / 5 + pi / 2), .17 * (1 if q % 2 == 0 else .45) * math.sin(q * pi / 5 + pi / 2)) for q in range(10)], -.035, .02, 'dore')
        lathe(0, 0, r * 1.12, [(.27, 0), (.2, .1), (.06, .18), (.07, .32), (.02, .5), (0, .55)], 'dore', 18); lathe(0, 0, r * -1.53, [(r * .40, 0), (r * .43, .04), (r * .43, .1), (r * .40, .14)], 'dore', 40, cap=False)
        for k in range(12): a = k * pi / 6; line((.42 * r * math.cos(a), .42 * r * math.sin(a), -1.5 * r), (.6 * math.cos(a), .6 * math.sin(a), 1.12 - zc + .06), .014, 'corde', 5)
        # le brûleur et sa flamme, qui éclaire la soie par en dessous
        lathe(0, 0, -1.98 * r, [(.1, 0), (.24, .1), (.24, .2), (.1, .26)], 'brass', 18); [lathe(q * .07, 0, -1.98 * r + .24, [(.06, 0), (.08, .1), (.04, .28), (0, .42)], 'lampion', 10) for q in (-1, 0, 1)]; [line((q * .24, 0, -1.98 * r + .1), (q * .55, 0, 1.12 - zc), .02, 'brass', 6) for q in (-1, 1)]; lamp_light(0, 0, -1.62 * r, None, 60, (1, .6, .26), .15)
    # la nacelle tressée
    with G.at(x, y, .12):
        pr = [(.46, 0), (.54, .12), (.6, .5), (.64, .95)]
        for q in range(11): z = .04 + q * .088; rr = float(np.interp(z, [p[1] for p in pr], [p[0] for p in pr])); tube([((rr + .022 * (1 if (k + q) % 2 else -1)) * math.cos(k * pi / 18), (rr + .022 * (1 if (k + q) % 2 else -1)) * math.sin(k * pi / 18), z) for k in range(37)], .046, 'osier', 6)
        for k in range(18): a = (k + .5) * pi / 9; tube([(p[0] * math.cos(a), p[0] * math.sin(a), p[1]) for p in pr], .022, 'osier', 5)
        lathe(0, 0, 0, [(.44, 0), (.5, .02), (.0, .05)], 'osier', 24); lathe(0, 0, .96, [(.6, 0), (.68, .02), (.71, .07), (.68, .12), (.6, .13)], 'velours', 32); [tube([(.68 * math.cos(a + t * pi / 4), .68 * math.sin(a + t * pi / 4), .92 - .16 * math.sin(pi * t)) for t in np.linspace(0, 1, 9)], .03, 'soieB', 6) for a in np.arange(8) * pi / 4]
        for k in range(6): a = k * pi / 3 + .3; line((.68 * math.cos(a), .68 * math.sin(a), .95), (.76 * math.cos(a), .76 * math.sin(a), .52), .012, 'corde', 4); lathe(.77 * math.cos(a), .77 * math.sin(a), .2, [(.07, 0), (.12, .06), (.11, .24), (.04, .32), (.07, .37)], 'cloth', 12)
    # le tapis rond, les piquets d'amarrage, les lanternes posées tout autour
    lathe(x, y, 0, [(0, .05), (1.62, .05), (1.66, 0)], 'soieB', 56); lathe(x, y, .045, [(1.42, 0), (1.5, 0), (1.5, .012), (1.42, .012)], 'dore', 56, cap=False)
    for k in range(4):
        a = k * pi / 2 + .6; P = (x + 1.9 * math.cos(a), y + 1.9 * math.sin(a)); lathe(P[0], P[1], 0, [(.13, 0), (.1, .08), (.06, .36), (.11, .42), (.0, .5)], 'fonte', 12); tube([(P[0], P[1], .34), ((P[0] + x) / 2 + .2 * math.cos(a), (P[1] + y) / 2 + .2 * math.sin(a), .55), (x + .66 * math.cos(a), y + .66 * math.sin(a), 1.02)], .022, 'corde', 6)
    for k in range(6):
        a = k * pi / 3 + .15; P = (x + 1.55 * math.cos(a), y + 1.55 * math.sin(a)); lathe(P[0], P[1], .05, [(.1, 0), (.11, .04), (.08, .07)], 'brass', 10); lathe(P[0], P[1], .12, [(.07, 0), (.09, .1), (.06, .22)], 'lampion', 10); lathe(P[0], P[1], .34, [(.1, 0), (.03, .08), (0, .12)], 'brass', 10); lamp_light(P[0] + .12 * math.cos(a), P[1] + .12 * math.sin(a), .5, None, 34, (1, .64, .3), .08)
    for a, e, b in ((-1.25, 200, 2.6), (-2.3, 170, 2.4), (-.3, 170, 2.4)): lamp_light(x + b * math.cos(a), y + b * math.sin(a), .5, None, e, (1, .66, .36), .3)
