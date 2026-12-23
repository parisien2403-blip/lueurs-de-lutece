from inter import *; from marche import *; from mon import *; import basilique as BA, gare_kit as GK, ens as E_, bpy, sys
# un objet par station de métro, rendu seul sur fond transparent, sous le même angle que le quai
OUT = '/home/claude/cad/st'; os.makedirs(OUT, exist_ok=True)
def socle(r=.62, h=.7, m='pn'): lathe(0, 0, 0, [(r * 1.15, 0), (r * 1.15, .1), (r, .16), (r * .92, h - .14), (r * 1.08, h - .06), (r * 1.08, h)], m, 32)
def mal(x, y, z, a, b, c, m, r=0):
    with G.at(x, y, z, rz=r): bx(-a / 2, a / 2, -b / 2, b / 2, 0, c, m, .04); [bx(q * a * .32 - .03, q * a * .32 + .03, -b / 2 - .012, b / 2 + .012, -.0, c + .012, 'cuirS', .005) for q in (-1, 1)]; [bx(q * a * .46 - .05, q * a * .46 + .05, -b / 2 - .015, -b / 2 + .04, w * (c - .08), w * (c - .08) + .08, 'brass', .01) for q in (-1, 1) for w in (0, 1)]; bx(-.06, .06, -b / 2 - .03, -b / 2, c * .55, c * .55 + .1, 'brass', .01)
def lis(P, n=6):
    P = [np.array(p, float) for p in P]; Q = [2 * P[0] - P[1], *P, 2 * P[-1] - P[-2]]; O = []
    for i in range(1, len(Q) - 2):
        for k in range(n): t = k / n; a, b, c, d = Q[i - 1:i + 3]; O.append(tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)))
    return O + [tuple(P[-1])]
def tubl(P, r, m, n=8): Q = lis(P); r = r if isinstance(r, (list, tuple)) else [r] * len(P); tube(Q, [float(v) for v in np.interp(np.linspace(0, 1, len(Q)), np.linspace(0, 1, len(r)), r)], m, n)
def flamme(x, y, z, h, w, m, b=0):
    U, N = 18, 16; V = []
    for i in range(N + 1):
        t = i / N; rr = w * (math.sin(pi * min(1, t * .9 + .12)) ** .8) * (1 - t) ** .55 + .002; V += [(x + b * t * t + .06 * h * math.sin(t * 5 + x * 9) * t + rr * math.cos(k * 2 * pi / U), y + rr * math.sin(k * 2 * pi / U), z + h * t) for k in range(U)]
    G.add(V, [np.array([[i * U + k, i * U + (k + 1) % U, (i + 1) * U + (k + 1) % U, (i + 1) * U + k] for i in range(N) for k in range(U)])], m, True)
def montparnasse(): mal(-.25, .1, 0, 1.3, .75, .62, 'woodR'); mal(-.1, .12, .62, 1.0, .62, .46, 'woodG', .12); mal(-.2, .1, 1.08, .72, .5, .34, 'woodL', -.15); lathe(-.2, .1, 1.42, [(.26, 0), (.27, .3), (.25, .32), (0, .33)], 'soieV', 24); mal(.72, -.25, 0, .66, .46, .42, 'woodB', -.3); lathe(.72, -.25, .42, [(.09, 0), (.1, .05), (.05, .08), (.09, .14), (.1, .3), (.04, .36), (.02, .44)], 'brass', 14); ball(.72, -.25, .64, .075, 'lampion')
def champ():
    socle(.7, .75); far_eiffel(.75, 2.3)
def far_eiffel(z, H):
    s = H / 3.0
    for a in (-1, 1):
        for b in (-1, 1): tube([(a * .5 * s, b * .5 * s, z), (a * .3 * s, b * .3 * s, z + .62 * s), (a * .16 * s, b * .16 * s, z + 1.25 * s), (a * .06 * s, b * .06 * s, z + 2.1 * s), (0, 0, z + 2.8 * s)], [.07 * s, .055 * s, .04 * s, .03 * s, .02 * s], 'brass', 8)
    for q, w in ((.62, .36), (1.25, .2), (2.5, .07)): bx(-w * s, w * s, -w * s, w * s, z + q * s - .03, z + q * s + .03, 'dore', .01)
    for k in range(9):
        t0, t1 = k / 9 * 2.0, (k + 1) / 9 * 2.0; f = lambda t: float(np.interp(t, [0, .62, 1.25, 2.1], [.5, .3, .16, .06])) * s
        for q in range(4):
            c = [(1, 1), (-1, 1), (-1, -1), (1, -1)]; a, b = c[q], c[(q + 1) % 4]; (k > 2) and [line((a[0] * f(t0), a[1] * f(t0), z + t0 * s), (b[0] * f(t1), b[1] * f(t1), z + t1 * s), .012 * s, 'brass', 4), line((b[0] * f(t0), b[1] * f(t0), z + t0 * s), (a[0] * f(t1), a[1] * f(t1), z + t1 * s), .012 * s, 'brass', 4)]
    for rz in range(4):
        with G.at(0, 0, 0, rz=rz * pi / 2): tube([(.42 * s * math.cos(t), -.4 * s, z + .1 * s + .42 * s * math.sin(t)) for t in np.linspace(0, pi, 14)], .022 * s, 'brass', 6)
    ball(0, 0, z + 2.85 * s, .05, 'lampion'); [ball(.3 * s * a, -.3 * s, z + .68 * s, .025, 'lampion') for a in np.linspace(-1, 1, 6)]
def arc():
    socle(.7, .9); lathe(0, 0, .9, [(.2, 0), (.12, .12), (.1, .24), (.4, .42), (.58, .62), (.6, .7), (.5, .68)], 'bronzeV', 30); [flamme(x, y, 1.52, h, w, m, b) for x, y, h, w, m, b in ((-.24, 0, .7, .14, 'braise', -.1), (.0, .06, 1.15, .2, 'braise', .06), (.24, 0, .75, .14, 'braise', .12), (-.1, -.16, .62, .12, 'coeur', -.03), (.1, -.18, .75, .12, 'coeur', .05))]
    for s in (-1, 1): [tube([(s * (.15 + .1 * k), -.74, .3 + .09 * k), (s * (.22 + .1 * k), -.78, .42 + .1 * k)], [.05, .012], 'leaf', 6) for k in range(5)]
    for s, m in ((-1, 'soieB'), (1, 'soieR')): line((s * .55, .1, .2), (s * .95, .3, 2.5), .025, 'dore', 7); U = np.linspace(0, 1, 9); V = [(s * (.72 + .14 * z) + s * u * .5, .18 + .06 * z + .05 * math.sin(u * 9), 1.4 + z * .95 - u * .35) for z in (0, 1) for u in U]; G.add(V, [np.array([[q, q + 1, q + 10, q + 9] for q in range(8)] + [[q + 9, q + 10, q + 1, q] for q in range(8)])], m, True)
def rivoli():   # une Victoire ailée de marbre
    socle(.72, .8); m = 'pn'; lathe(0, 0, .8, [(.42, 0), (.38, .1), (.34, .5), (.24, .95), (.27, 1.2), (.24, 1.4), (.1, 1.52)], m, 24)
    for k in range(14): a = k * 2 * pi / 14; tube([(.4 * math.cos(a), .4 * math.sin(a), .82), (.35 * math.cos(a + .15), .35 * math.sin(a + .15), 1.3), (.25 * math.cos(a + .3), .25 * math.sin(a + .3), 1.75)], [.05, .04, .02], m, 6)
    for s in (-1, 1):
        for k in range(8): t = k / 7; P = [(s * .12, .1, 2.0 - t * .25), (s * (.55 + .1 * (1 - t)), .32, 2.62 - t * .75), (s * (1.05 - .25 * t), .42, 2.7 - t * 1.25)]; tubl(P, [.06, .08, .03], m, 7)
def opera():   # la lyre d'or, entre deux cordons de velours
    socle(.55, .8, 'pn'); [tubl([(s * .12, 0, .95), (s * .42, 0, 1.15), (s * .5, 0, 1.6), (s * .3, 0, 2.0), (s * .36, 0, 2.35), (s * .55, 0, 2.5)], [.07, .08, .07, .05, .05, .02], 'dore', 12) for s in (-1, 1)]; lathe(0, 0, .8, [(.3, 0), (.2, .1), (.14, .16)], 'dore', 20); tube([(-.4, 0, 2.18), (.4, 0, 2.18)], .045, 'dore', 10); [line((q * .07, -.02, 1.02), (q * .07, -.02, 2.18), .008, 'dore', 5) for q in range(-3, 4)]; ball(0, -.05, 1.0, .1, 'dore')
    for s in (-1, 1): lathe(s * 1.05, -.2, 0, [(.2, 0), (.2, .05), (.05, .1), (.035, .9), (.08, .95), (.09, 1.02), (0, 1.08)], 'dore', 16); tubl([(s * 1.05, -.2, .88), (s * .8, -.4, .6), (s * .45, -.62, .55), (0, -.7, .52)], .045, 'velours', 10)
def pigalle():   # le petit moulin rouge
    lathe(0, 0, 0, [(.72, 0), (.72, .3), (.6, .32)], 'pn', 24); lathe(0, 0, .3, [(.55, 0), (.4, 1.35), (.46, 1.38)], 'murR', 10, False); lathe(0, 0, 1.66, [(.5, 0), (.42, .22), (.2, .42), (0, .5)], 'murR', 10, False); [plate(arch(.16, .24, x=0, z=z), -.52 + z * .09, -.46 + z * .09, 'fen') for z in (.75, 1.2)]; plate(arch(.26, .42, x=0, z=.32), -.58, -.5, 'fen')
    for k in range(4):
        with G.at(0, -.6, 1.62):
            a = k * pi / 2 + .5; c, s = math.cos(a), math.sin(a); line((0, 0, 0), (1.15 * c, 0, 1.15 * s), .022, 'woodL', 6); P = lambda u, v: (u * c - v * s, .0, u * s + v * c); [line(P(.3 + q * .14, .02), P(.3 + q * .14, .24), .01, 'woodL', 4) for q in range(7)]; [line(P(.3, v), P(1.14, v), .01, 'woodL', 4) for v in (.13, .24)]; [ball(*P(.35 + q * .16, .0), .028, 'lampion') for q in range(6)]
    ball(0, -.62, 1.62, .07, 'dore'); [ball(.6 * math.cos(a), .6 * math.sin(a), .36, .035, 'lampion') for a in np.linspace(pi, 2 * pi, 9)]
def gare_n(): lathe(0, 0, 0, [(.42, 0), (.42, .2), (.2, .4), (.12, .6), (.1, 1.9), (.18, 2.0)], 'fonte', 20); lathe(0, 0, 1.95, [(.1, 0), (.5, .1), (.5, .16)], 'fonte', 20); [cadran(0, -.24, 2.5, .44, 'dore', 'email', (9, 35))]; lathe(0, 0, 2.06, [(.46, 0), (.5, .06), (.5, .86), (.4, .96), (.1, 1.12), (0, 1.25)], 'fonte', 24) if False else None; tube([(.5 * math.cos(t), -.1, 2.5 + .5 * math.sin(t)) for t in np.linspace(0, 2 * pi, 40)], .07, 'fonte', 10); mal(.75, -.1, 0, .7, .5, .45, 'woodR', .2); mal(-.72, 0, 0, .6, .45, .5, 'woodB', -.2); [tube([(s * .15, 0, 1.6), (s * .5, 0, 1.7), (s * .62, 0, 1.5)], .025, 'fonte', 7) for s in (-1, 1)]; [ball(s * .62, 0, 1.36, .12, 'lampion') for s in (-1, 1)]
def lepic():
    TA = __import__('types'); w, h = 1.05, .72
    for q in (-1, 1): line((q * .5, -.2, 0), (q * .07, .05, 2.4), .035, 'woodL', 7)
    line((0, .7, 0), (0, .06, 2.3), .032, 'woodL', 7); bx(-.6, .6, -.26, -.08, .95, 1.01, 'woodL', .012); bx(-w / 2 - .09, w / 2 + .09, -.17, -.1, 1.02, 1.02 + h + .18, 'dore', .02); E_._quad('pt10', [(-w / 2, -.18, 1.11), (w / 2, -.18, 1.11), (w / 2, -.18, 1.11 + h), (-w / 2, -.18, 1.11 + h)], .5)
    lathe(.85, 0, 0, [(.2, 0), (.24, .5), (.26, .53)], 'zinc', 16); [line((.85 + .08 * math.cos(q), .08 * math.sin(q), .3), (.85 + .2 * math.cos(q), .2 * math.sin(q), 1.0), .014, 'woodL', 5) for q in range(6)]; [lathe(-.85 + q * .16, -.15 + (q % 2) * .18, 0, [(.08, 0), (.085, .16), (0, .16)], ('frR', 'frJ', 'tBleu')[q], 12) for q in range(3)]; barrel(-.85, .35, r=.25, h=.6) if False else None
def parvis():   # la cloche de bronze dans son beffroi de chêne
    [line((s * .85, y, 0), (s * .6, 0, 2.35), .07, 'woodL', 8) for s in (-1, 1) for y in (-.4, .4)]; bx(-.95, .95, -.1, .1, 2.3, 2.5, 'woodL', .03); [bx(s * .85 - .08, s * .85 + .08, -.6, .6, 0, .14, 'woodL', .02) for s in (-1, 1)]; lathe(0, 0, .85, [(.62, 0), (.64, .06), (.52, .22), (.42, .55), (.36, .95), (.26, 1.15), (.08, 1.22)], 'bronzeC', 40); lathe(0, 0, 1.02, [(.565, 0), (.58, .03), (.56, .06)], 'dore', 40, cap=False); lathe(0, 0, 1.6, [(.41, 0), (.43, .03), (.4, .06)], 'dore', 40, cap=False); ball(0, 0, .78, .11, 'fonte'); [line((q * .08, 0, 2.05), (q * .08, 0, 2.32), .025, 'fonte', 6) for q in (-1, 1)]
def salpe():   # l'oranger en caisse et la lanterne bleue de l'hôpital
    bx(-.52, .52, -.52, .52, .08, .85, 'vertC', .03); [bx(a - .06, a + .06, b - .06, b + .06, 0, .98, 'vertC', .02) for a in (-.5, .5) for b in (-.5, .5)]; [ball(a, b, 1.03, .075, 'dore') for a in (-.5, .5) for b in (-.5, .5)]; line((0, 0, .8), (0, 0, 1.5), .06, 'bark', 8); bush(0, 0, 2.0, .72, 'leaf', n=2400); [ball(.7 * math.cos(a) * math.cos(e), .7 * math.sin(a) * math.cos(e) - .06, 2.0 + .62 * math.sin(e), .075, 'orang') for a, e in ((-1.2, .2), (-1.8, -.3), (-2.4, .3), (-.6, -.2), (-1.5, .7), (-2.0, .1), (-1.0, -.5), (-.8, .5), (-2.2, -.4))]
def marais():
    lathe(0, 0, 0, [(.34, 0), (.32, .05), (.06, .12), (.05, .5)], 'dore', 20); U = 60; V = [((.72 - .5 * t ** .7) * (1 + .07 * math.sin(k * pi / 3)) * math.cos(k * 2 * pi / U), (.72 - .5 * t ** .7) * (1 + .07 * math.sin(k * pi / 3)) * math.sin(k * 2 * pi / U), .06 + 1.2 * t) for t in np.linspace(0, 1, 9) for k in range(U)]; G.add(V, [np.array([[i * U + k, i * U + (k + 1) % U, (i + 1) * U + (k + 1) % U, (i + 1) * U + k] for i in range(8) for k in range(U)])], 'velours', True)
    lathe(0, 0, 1.24, [(.21, 0), (.17, .12), (.24, .4), (.27, .55), (.2, .68), (.08, .76), (.075, .9), (.0, .92)], 'velours', 26); lathe(0, 0, 1.3, [(.2, 0), (.21, .05), (.19, .1)], 'dore', 26, cap=False); [lathe(.75 + (k % 2) * .24, .1 - (k // 2) * .1, 0, [(.1, 0), (.1, 1.0 + .15 * k), (0, 1.0 + .15 * k)], ('tBleu', 'tOcre', 'tVert')[k], 14) for k in range(3)]; lathe(-.85, -.1, 0, [(.3, 0), (.3, .3), (.31, .34), (0, .36)], 'tCreme', 24); lathe(-.85, -.1, .36, [(.31, 0), (.05, .08), (.0, .1)], 'tRouge', 24)
def vosges():
    lathe(0, 0, 0, [(.95, 0), (1.0, .1), (.86, .18), (.95, .5), (1.02, .56), (.86, .56), (.78, .42), (0, .4)], 'pn', 40); lathe(0, 0, .48, [(.85, 0), (0, .002)], 'glass', 32); lathe(0, 0, .4, [(.2, 0), (.12, .2), (.1, .7), (.55, .95), (.6, 1.0), (.5, 1.0), (.1, .9)], 'pn', 32); lathe(0, 0, 1.36, [(.52, 0), (0, .002)], 'glass', 24); lathe(0, 0, 1.36, [(.1, 0), (.06, .2), (.12, .32), (.05, .45), (0, .55)], 'pn', 16); [tubl([(0, 0, 1.92), (.22 * math.cos(a), .22 * math.sin(a), 1.98), (.42 * math.cos(a), .42 * math.sin(a), 1.4)], [.02, .018, .01], 'eauC', 6) for a in np.arange(6) * pi / 3]; [bush(.98 * math.cos(a), .98 * math.sin(a), .16, .17, 'leaf', fl='flower') for a in (-2.6, -1.9, -1.2, -.5)]
def lachaise():   # l'ange de pierre et ses bougies
    socle(.7, .7, 'pn'); m = 'pnS'; lathe(0, 0, .7, [(.4, 0), (.34, .4), (.24, .9), (.26, 1.15), (.1, 1.3)], m, 20); ball(0, -.05, 2.16, .16, m, (1, 1, 1.15)); [tube([(s * .24, 0, 1.85), (s * .28, -.22, 1.6), (s * .03, -.32, 1.75)], [.08, .07, .05], m, 8) for s in (-1, 1)]
    for s in (-1, 1):
        for k in range(7): t = k / 6; tubl([(s * .1, .14, 1.85 - t * .2), (s * (.42 + .12 * (1 - t)), .26, 2.35 - t * .5), (s * (.62 - .14 * t), .3, 1.9 - t * .8)], [.05, .07, .025], m, 7)
    [(cyl(x, y, 0, .05, h, 'cire', 10), lathe(x, y, h, [(0, 0), (.03, .04), (.02, .1), (0, .17)], 'flammeG', 8)) for x, y, h in ((-.95, -.3, .4), (-.8, -.55, .26), (.9, -.4, .34), (1.05, -.15, .5))]; ivy_ = [bush(s * .7, -.35, .16, .3, 'ivy' if 'ivy' in MATS else 'leaf') for s in (-1, 1)]
L = dict(gare_sl_f=montparnasse, champ=champ, arc=arc, rivoli=rivoli, opera=opera, pigalle=pigalle, gare_n_f=gare_n, lepic=lepic, parvis=parvis, salpe_f=salpe, marais=marais, vosges=vosges, lachaise=lachaise)
for n, f in L.items():
    if len(sys.argv) > 1 and sys.argv[1] in L and n not in sys.argv[1:]: continue
    reset(300 + len(n)); std(); lampmat(); matieres_m(); S = G.sem
    pierre('pn', '#d0c2a6', '#a89878', '#e0d2b6', '#f4e8cc', '#4a4032', var=.12, sc=1.8, mq=.05); pierre('pnS', '#aaa294', '#807868', '#bab2a2', '#d6cebc', '#36322a', var=.12, sc=1.8, mq=.4); M('cuirS', '#5a3a22', '#38220f', scale=5, bump=.3, var=.1, rough=.5); M('soieV', '#1c1c22', '#101014', scale=3, bump=.1, var=.05, rough=.3); M('soieR', '#c42a24', '#8e1814', scale=2, bump=.1, var=.1, rough=.55); M('soieB', '#2a4a9c', '#1a2f6c', scale=2, bump=.1, var=.1, rough=.55); M('bronzeV', '#4f8a6e', '#2c5442', metal=.55, rough=.4, scale=2.4, bump=.3, var=.2); M('bronzeC', '#a87838', '#6a4418', metal=.85, rough=.32, scale=2.4, bump=.15, var=.15); M('murR', '#b4262c', '#7a141a', scale=2, bump=.25, var=.12); M('orang', '#f08a1c', '#c85a10', scale=4, bump=.1, var=.15, rough=.5); M('fonte', '#24423a', '#142a24', scale=3, bump=.25, var=.1, metal=.4, rough=.4); M('vertC', '#2c6a4a', '#1a442e', scale=2, bump=.2, var=.1, rough=.45); M('eauC', '#d8ecf4', '#a8ccdc', rough=.1, bump=0, var=.1); Glow('braise', '#ff6a10', 2.6, .4, '#ffa030'); Glow('coeur', '#ffd070', 5, .3, '#fff0b0'); Glow('fen', '#ffc070', 3, .3, '#ffd898')
    f(); sc = bpy.context.scene
    sky('#12131c', '#1a1a22', '#22201e', strength=.35, clouds=('#000000', 0)); arealight(-3, -5, 5.5, 2.2, 260, (1, .82, .56), (0, 0, 1)); arealight(4, -3, 5, 2.2, 110, (1, .84, .62), (0, 0, 1)); arealight(0, 4, 4, 2, 80, (.7, .8, 1), (0, 0, 1.4)); G.flush()
    d = 14; el = math.radians(17.6); c = camera(pos=(0, -d * math.cos(el), 1.45 + d * math.sin(el)), look=(0, 0, 1.38), fov=14.4)
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = 40; cy.use_denoising = True; cy.max_bounces = 5; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = 400; sc.render.resolution_percentage = 100; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = f'{OUT}/{n}.png'; sc.use_nodes = False
    bpy.ops.render.render(write_still=True); print(n, 'ok', flush=True)
