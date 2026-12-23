from op_kit import *
# l'accueil de l'Opéra : le grand escalier de marbre, ses torchères de bronze, ses deux étages d'arcades, ses loges à balcon, le contrôle et le vestiaire
reset(83); std(); lampmat(); mats_o(); S = G.sem
sky('#1a1016', '#22161a', '#2a1a18', strength=.04, clouds=('#000000', 0))
arealight(0, -14, 11, 8, 230, (1, .84, .64), (0, 1, 1)); arealight(0, 3, 13, 8, 200, (1, .78, .52), (0, 4, 2))
# ---- le sol : damier crème et rose, bordure noire et or, grande rosace devant les marches
C_, D_ = [], []
for i in range(-13, 13):
    for j in range(-13, 10): (C_ if (i+j) % 2 else D_).append((i+.5, j+.5, -.05))
boxes(C_, (.988, .988, .1), 'mb', .008); boxes(D_, (.988, .988, .1), 'mbRo', .008); bx(-14, 14, -14, 11, -.4, -.1, 'joint')
YR = -3.95
for r0, r1, m in ((.01, 2.5, 'mb'), (2.5, 2.58, 'dore'), (2.58, 2.9, 'mbN'), (2.9, 2.98, 'dore')): lathe(0, YR, .004, [(r0, 0), (r1, 0), (r1, .004), (r0, .004)], m, 72, False, False)
for k in range(16):
    a = k*pi/8; L_, w = (2.4, .3) if k % 4 == 0 else (1.9, .24) if k % 2 == 0 else (1.35, .2); P = lambda r, t: (r*math.cos(t), YR+r*math.sin(t), .012+.001*(k % 4))
    for q, m in ((-1, 'mbN' if k % 2 else 'mbV'), (1, 'mbJ' if k % 2 else 'mbRo')): V = [P(.0, a), P(.55, a+q*w), P(L_, a)]; G.add(V, [np.array([[0, 1, 2] if q < 0 else [2, 1, 0]]), np.array([[2, 1, 0] if q < 0 else [0, 1, 2]])], m)
lathe(0, YR, .016, [(0, 0), (.3, 0), (.3, .004), (0, .005)], 'dore', 32)
# ---- l'escalier central et son palier
ZL = 2.2; stairs(-2.6, 2.6, 0, 0, 11, .2, .4, 'mb'); bx(-7, 7, 4.4, 8, 0, ZL-.1, 'mbC', .04); paving(-7, 7, 4.4, 8, ZL, 1, 1, 'mb', h=.1)
for i in range(11): bx(-1.25, 1.25, i*.4-.01, i*.4+.47, (i+1)*.2+.0, (i+1)*.2+.025, 'tapis', .008); bx(-1.25, 1.25, i*.4-.02, i*.4, i*.2, (i+1)*.2+.02, 'tapis', .005); [bx(q*1.13-.035, q*1.13+.035, i*.4-.025, i*.4+.47, (i+1)*.2+.02, (i+1)*.2+.028, 'dore', .002) for q in (-1, 1)]; line((-1.3, i*.4-.035, i*.2+.045), (1.3, i*.4-.035, i*.2+.045), .016, 'dore', 7); [ball(q*1.33, i*.4-.035, i*.2+.045, .03, 'dore') for q in (-1, 1)]
bx(-1.25, 1.25, 4.4, 7.7, ZL, ZL+.025, 'tapis', .008); [bx(q*1.13-.035, q*1.13+.035, 4.4, 7.7, ZL+.02, ZL+.028, 'dore', .002) for q in (-1, 1)]
def rampe(P, m='onyx'):
    """la rampe : balustres d'onyx, main courante de marbre blanc, filets d'or"""
    (x0, y0, z0), (x1, y1, z1) = P; L = math.dist(P[0][:2], P[1][:2]); n = int(L/.26); f = lambda t: (x0+(x1-x0)*t, y0+(y1-y0)*t, z0+(z1-z0)*t)
    for h, r, mm in ((.1, .13, 'mb'), (.92, .13, 'mb'), (1.03, .06, 'dore'), (.2, .035, 'dore')): a, b = f(0), f(1); tube([(a[0], a[1], a[2]+h), (b[0], b[1], b[2]+h)], r, mm, 12)
    for k in range(n): p = f((k+.5)/n); lathe(p[0], p[1], p[2]+.18, [(.05, 0), (.065, .06), (.095, .2), (.045, .42), (.04, .52), (.065, .6), (.05, .66)], m, 14)
for s in (-1, 1):
    G.add([(s*2.42, 0, 0), (s*2.42, 4.4, 0), (s*2.42, 4.4, ZL), (s*2.8, 0, 0), (s*2.8, 4.4, 0), (s*2.8, 4.4, ZL)], [np.array([[0, 1, 2], [5, 4, 3], [2, 1, 0], [3, 4, 5]]), np.array([[0, 2, 5, 3], [3, 5, 2, 0]])], 'mbV')
    rampe([(s*2.6, .1, 0), (s*2.6, 4.4, ZL)]); rampe([(s*2.75, 4.4, ZL), (s*6.9, 4.4, ZL)])
    # le mur sous le palier : panneaux de marbre vert encadrés d'or, un masque doré
    for q in (0, 1): c = s*(3.85+q*2.05); bx(c-.86, c+.86, 4.34, 4.42, .3, 1.8, 'dore', .02); bx(c-.79, c+.79, 4.31, 4.42, .37, 1.73, 'mbV', .02); lathe(c, 4.3, .8, [(0, 0), (.2, .1), (.26, .28), (.2, .5), (0, .6)], 'dore', 18)
    bx(min(s*2.8, s*7), max(s*2.8, s*7), 4.3, 4.45, 0, .22, 'mbN', .02); bx(min(s*2.8, s*7), max(s*2.8, s*7), 4.28, 4.45, 1.95, 2.06, 'dore', .02)
    box(s*2.6, 4.4, ZL+.62, .42, .42, 1.24, 'mb', .05); lathe(s*2.6, 4.4, ZL+1.24, [(.2, 0), (.12, .06), (.2, .2), (.28, .32), (.26, .36)], 'dore', 20); bush(s*2.6, 4.4, ZL+1.72, .3, 'leaf', fl='flower')
    with G.at(s*7, 6.2, ZL, rz=-s*pi/2): stairs(-1.7, 1.7, 0, 0, 9, .2, .4, 'mb')
    S['block'].append((s*2.6, -.5, .6)); S['block'] += [(s*2.6, y, .35) for y in (.6, 1.6, 2.6, 3.6)]
# ---- les torchères : figures drapées de bronze doré portant un bouquet de globes au gaz
def figure(x, y, z, sc=1., name=None, E=420, n=8, m='bronzeO', q=1):
    with G.at(x, y, z, sc=sc):
        lathe(0, 0, 0, [(.36, 0), (.33, .1), (.29, .6), (.2, 1.05), (.235, 1.3), (.2, 1.48), (.075, 1.58), (.07, 1.66)], m, 28)
        for k in range(16): a = k*pi/8; tube([(.35*math.cos(a), .35*math.sin(a), .02), (.31*math.cos(a+.12), .31*math.sin(a+.12), .55), (.21*math.cos(a+.3), .21*math.sin(a+.3), 1.05)], [.045, .036, .014], m, 7)
        ball(0, -.01, 1.8, .13, m, (.92, 1, 1.18)); ball(0, .1, 1.86, .1, m); lathe(0, 0, 1.0, [(.215, 0), (.235, .03), (.215, .06)], 'dore', 24, cap=False)
        tube([(q*.2, 0, 1.42), (q*.36, -.05, 1.66), (q*.3, -.06, 2.02)], [.075, .06, .045], m, 10); tube([(-q*.2, 0, 1.42), (-q*.34, -.1, 1.16), (-q*.2, -.26, 1.02)], [.075, .06, .045], m, 10)
        X, Y = q*.3, -.06; lathe(X, Y, 1.9, [(.03, 0), (.05, .1), (.04, .3), (.1, .42), (.06, .52), (.03, .9)], 'dore', 14)
        for R0, nn, dz in ((.42, n, 0), (.22, max(3, n//2), .34)):
            for k in range(nn): a = k*2*pi/nn+dz; c_, s_ = math.cos(a), math.sin(a); tube([(X, Y, 2.3+dz), (X+R0*.6*c_, Y+R0*.6*s_, 2.22+dz), (X+R0*c_, Y+R0*s_, 2.4+dz)], .016, 'dore', 6); lathe(X+R0*c_, Y+R0*s_, 2.4+dz, [(.02, 0), (.06, .03), (.05, .05)], 'dore', 10); globe_(X+R0*c_, Y+R0*s_, 2.52+dz, .085, name)
        globe_(X, Y, 2.98, .1, name)
    lamp_light(x+q*.3*sc, y-.06*sc, z+2.6*sc, name, E, (1, .7, .38), .3)
def globe_(x, y, z, r, name=None):
    D.bec(x, y, z, r * 1.12, name)
def piedestal(x, y, z, h, w=.8, m='mbV'): box(x, y, z+.09, w*1.15, w*1.15, .18, 'mbN', .03); box(x, y, z+h/2, w*.9, w*.9, h, m, .03); box(x, y, z+h-.05, w*1.08, w*1.08, .12, 'mb', .04); [box(x, y, z+q, w*.96, w*.96, .04, 'dore', .01) for q in (.2, h-.13)]; box(x, y-w*.45, z+h*.52, w*.5, .03, h*.42, 'dore', .02); box(x, y-w*.465, z+h*.52, w*.42, .03, h*.34, m, .02)
for s in (-1, 1):
    piedestal(s*2.6, -.5, 0, 1.1, .74); figure(s*2.6, -.5, 1.1, .95, 'L0' if s < 0 else 'L1', 300, 8, q=s)
    piedestal(s*5.6, 1.9, 0, 1.25, .95, 'mbRo'); figure(s*5.6, 1.9, 1.25, 1.2, None, 200, 10, q=-s); S['block'].append((s*5.6, 1.9, .75))
# ---- les murs : arcades sur deux niveaux, colonnes jumelées, loges à balcon
def mur(w, porte=False):
    n = int(w/3.2); bw = w/n; bx(-w/2, w/2, .02, .5, 0, 11.6, 'platre', .03)
    for i in range(n):
        c = -w/2+bw*(i+.5)
        # en bas : une niche de mosaïque d'or, un grand miroir ou une statue dorée, la tenture relevée
        plate(arch(1.95, 4.2, n=16, x=c, z=.55), -.01, .0, 'mosaO' if i % 2 else 'velours'); ring(1.95, 4.2, .2, -.2, .03, 'mb', c, .55, n=16); ring(1.95, 4.2, .06, -.26, -.14, 'dore', c, .55, n=16); ring(2.42, 4.42, .06, -.12, .03, 'dore', c, .55, n=16)
        if porte and i == n//2:   # la loge d'honneur, au-dessus du fronton : grand rideau, armes dorées
            plate(arch(2.3, 3.6, n=16, x=c, z=7.0), -.01, .0, 'loge'); ring(2.3, 3.6, .2, -.2, .03, 'mb', c, 7.0, n=16); ring(2.3, 3.6, .06, -.26, -.14, 'dore', c, 7.0, n=16); [pan(c+q*.82, 7.0, 10.3, .95, q) for q in (-1, 1)]; [globe_(c+q*.17, -.16, 9.3, .07) for q in (-1, 0, 1)]; bx(c-.26, c+.26, -.17, -.12, 9.2, 9.23, 'dore', .01); line((c, -.14, 10.4), (c, -.14, 9.3), .015, 'dore', 6); lamp_light(c, -.7, 9.0, None, 30, (1, .7, .36), .15); continue
        if i % 2: bx(c-.45, c+.45, -.5, 0, .3, 1.25, 'mbV', .04); bx(c-.52, c+.52, -.56, 0, 1.25, 1.36, 'dore', .02); lathe(c, -.26, 1.36, [(.3, 0), (.26, .12), (.22, .7), (.16, 1.0), (.2, 1.22), (.16, 1.4), (.06, 1.5)], 'dore', 22); ball(c, -.27, 2.98, .125, 'dore', (.92, 1, 1.15)); [tube([(c+q*.16, -.26, 2.7), (c+q*.32, -.36, 2.5), (c+q*.1, -.5, 2.42)], .045, 'dore', 8) for q in (-1, 1)]; [line((c+.05*k, -.5, 2.3), (c+.05*k, -.5, 2.72), .006, 'dore', 4) for k in range(-2, 3)]; lamp_light(c, -.9, 3.6, None, 26, (1, .72, .4), .15)
        else: plate(arch(1.45, 3.3, n=16, x=c, z=.95), -.05, -.02, 'miroir'); ring(1.45, 3.3, .1, -.12, 0, 'dore', c, .95, n=16); bx(c-.75, c+.75, -.55, 0, .3, .72, 'velours', .08); bx(c-.8, c+.8, -.57, 0, .16, .34, 'dore', .02)
        lathe(c, -.18, 4.86, [(0, -.2), (.2, -.05), (.26, .1), (.12, .22), (.16, .34), (0, .44)], 'dore', 16)
        # à l'étage : la loge éclairée, ses rideaux rouges, son balcon de marbre bombé
        plate(arch(1.95, 4.1, n=16, x=c, z=6.35), -.01, .0, 'loge'); ring(1.95, 4.1, .2, -.2, .03, 'mb', c, 6.35, n=16); ring(1.95, 4.1, .06, -.26, -.14, 'dore', c, 6.35, n=16); [pan(c+q*.72, 6.4, 10.0, .75, q) for q in (-1, 1)]; line((c, -.14, 10.2), (c, -.14, 9.3), .015, 'dore', 6); [globe_(c+q*.17, -.16, 9.2, .07) for q in (-1, 0, 1)]; bx(c-.26, c+.26, -.17, -.12, 9.1, 9.13, 'dore', .01); lamp_light(c, -.7, 9.0, None, 30, (1, .7, .36), .15)
        Q = [(c+1.15*q, -.35-.42*(1-q*q)) for q in np.linspace(-1, 1, 11)]; slab([(c-1.2, .02), *[(x-.04 if x < c else x+.04, y-.1) for x, y in Q], (c+1.2, .02)][::1], 5.92, 6.1, 'mb'); slab([(c-1.2, .02), *[(x, y-.06) for x, y in Q], (c+1.2, .02)], 6.1, 6.15, 'dore'); tube([(x, y, 6.92) for x, y in Q], .075, 'mb', 10); tube([(x, y, 7.01) for x, y in Q], .03, 'dore', 8); [lathe(x, y, 6.15, [(.05, 0), (.08, .16), (.04, .4), (.06, .62), (.05, .74)], 'onyx', 12) for x, y in Q]
    for i in range(n+1):
        x = min(max(-w/2+bw*i, -w/2+.5), w/2-.5)
        for z, m, h in ((0, 'mbV', 3.95), (5.95, 'mbRo', 3.8)):
            bx(x-.52, x+.52, -.64, .02, z, z+.5, 'mbC' if z else 'mbN', .04); bx(x-.5, x+.5, -.62, .02, z+.48, z+.54, 'dore', .02)
            for q in (-.24, .24): lathe(x+q, -.36, z+.52, [(.22, 0), (.22, .07), (.175, .14), (.16, 1.4), (.145, h)], m, 20, False); lathe(x+q, -.36, z+.52+h-.02, [(.145, 0), (.2, .05), (.165, .1), (.26, .38), (.27, .44)], 'dore', 18)
        bras(x, 2.9, -.52, 42); lathe(x, -.7, 5.36, [(0, 0), (.16, .1), (.2, .28), (.1, .42), (0, .46)], 'dore', 14)
    for z in (5.0, 10.9): bx(-w/2, w/2, -.7, .05, z, z+.26, 'mbC', .05); bx(-w/2, w/2, -.8, .05, z+.26, z+.38, 'dore', .03); bx(-w/2, w/2, -.92, .05, z+.38, z+.66, 'mb', .05); boxes([(x, -.76, z+.12) for x in np.arange(-w/2+.2, w/2, .4)], (.16, .14, .2), 'dore', .03)
def pan(x, z0, z1, w, q):
    U = np.linspace(0, 1, 25); T = np.linspace(0, 1, 13); V = []
    for t in T: e = 1-.62*math.exp(-((t-.62)/.2)**2); V += [(x+q*w*.32-q*u*w*e, -.1-.035*math.sin(u*26), z1-(z1-z0)*t-(.0 if t else 0)) for u in U]
    G.add(V, [np.array([[a*25+b, a*25+b+1, (a+1)*25+b+1, (a+1)*25+b] for a in range(12) for b in range(24)])], 'velours', True); ball(x+q*w*.2, -.16, z1-(z1-z0)*.62, .07, 'dore')
M('miroir', '#c8d0d4', '#aab4ba', metal=1, rough=.05, bump=0, var=.04)
with G.at(0, 8.6, 0): mur(16, True)
for s in (-1, 1):
    with G.at(s*9.4, 0, 0, rz=-s*1.3): mur(22.4)
# ---- la porte de la grande salle, en haut des marches : bronze et miroirs, fronton à la lyre, deux cariatides
with G.at(0, 8.2, ZL):
    bx(-1.75, 1.75, -.2, .1, 0, 3.3, 'mbRo', .04); bx(-1.2, 1.2, -.26, -.1, 0, 2.95, 'dore', .02)
    for q in (-1, 1):
        a, b = sorted((q*.04, q*1.12)); bx(a, b, -.3, -.2, 0, 2.86, 'acajou', .02); [(bx(a+.12, b-.12, -.33, -.28, z0, z1, 'dore', .02), bx(a+.17, b-.17, -.345, -.3, z0+.05, z1-.05, 'velours' if z0 > 1 else 'acajou', .02)) for z0, z1 in ((.2, .95), (1.1, 2.68))]; line((q*.12, -.42, .95), (q*.12, -.42, 1.55), .025, 'dore', 8)
    bx(-2.1, 2.1, -.55, .1, 3.3, 3.5, 'mb', .05); bx(-2.15, 2.15, -.6, .1, 3.5, 3.58, 'dore', .03); bx(-1.5, 1.5, -.45, .1, 3.02, 3.3, 'mbN', .03); Glow('ens_or', '#ffc860', 1.4, .1, '#ffe0a0'); text('GRANDE SALLE', 0, -.47, 3.16, .22, 'ens_or')
    plate([(-2.05, 3.58), (2.05, 3.58), (0, 4.75)], -.45, -.05, 'mb'); [line((q*2.1, -.5, 3.62), (0, -.5, 4.82), .07, 'dore', 8) for q in (-1, 1)]
    for q in (-1, 1): tube([(q*.05, -.52, 3.7), (q*.22, -.52, 3.8), (q*.26, -.52, 4.02), (q*.16, -.52, 4.22), (q*.24, -.52, 4.4)], .035, 'dore', 8)
    [line((q*.045, -.52, 3.74), (q*.045, -.52, 4.26), .008, 'dore', 5) for q in range(-2, 3)]; line((-.2, -.52, 4.28), (.2, -.52, 4.28), .025, 'dore', 6)
for s in (-1, 1): piedestal(s*2.25, 7.35, ZL, .9, .62); figure(s*2.25, 7.35, ZL+.9, .85, 'L2', 130, 6, 'dore', q=s); S['block'].append((s*2.25, 7.35, .6))
# ---- l'accueil : le contrôle à droite, le vestiaire à gauche
def comptoir(w, nom):
    bx(-w/2, w/2, -2.35, -1.75, 0, 1.0, 'acajou', .04); bx(-w/2-.08, w/2+.08, -2.45, -1.7, 1.0, 1.1, 'mbV', .03); bx(-w/2-.04, w/2+.04, -2.4, -2.3, 0, .16, 'mbN', .02); bx(-w/2, w/2, -2.4, -2.33, .92, .98, 'dore', .01)
    k = round(w/.7); [(bx(-w/2+i*w/k+.08, -w/2+(i+1)*w/k-.08, -2.38, -2.34, .24, .84, 'dore', .01), bx(-w/2+i*w/k+.12, -w/2+(i+1)*w/k-.12, -2.395, -2.35, .28, .8, 'noyer', .015), ball(-w/2+(i+.5)*w/k, -2.4, .54, .06, 'dore', (1, .4, 1))) for i in range(k)]
    for q in (-1, 1): lathe(q*(w/2-.12), -2.05, 1.1, [(.07, 0), (.05, .1), (.04, 1.35), (.07, 1.5)], 'dore', 14); globe_(q*(w/2-.12), -2.05, 2.92, .11)
    bx(-w/2, w/2, -2.12, -1.98, 2.6, 2.72, 'dore', .02); bx(-w/2+.3, w/2-.3, -2.14, -1.96, 2.72, 3.2, 'acajou', .02); bx(-w/2+.36, w/2-.36, -2.16, -1.98, 2.77, 3.15, 'mbN', .01); text(nom, 0, -2.18, 2.96, .3, 'ens_or'); lamp_light(0, -2.0, 2.4, None, 60, (1, .76, .46), .2)
with G.at(9.4, 0, 0, rz=-1.3):
    with G.at(4.9, -.3, 0): comptoir(3.6, 'CONTRÔLE'); [bx(-1.2+k*.36, -.95+k*.36, -2.2, -1.98, 1.1, 1.13+.03*(k % 3), 'paper', .004) for k in range(5)]; bx(.75, 1.25, -2.25, -1.85, 1.1, 1.16, 'velours', .02); lathe(1.42, -2.1, 1.1, [(.08, 0), (.07, .05), (.02, .1)], 'dore', 14)
with G.at(-9.4, 0, 0, rz=1.3):
    with G.at(-4.9, -.3, 0):
        comptoir(3.6, 'VESTIAIRE'); line((-1.7, -.95, 2.1), (1.7, -.95, 2.1), .03, 'dore', 8); [line((q*1.65, -.95, 0), (q*1.65, -.95, 2.1), .03, 'dore', 8) for q in (-1, 1)]
        for k in range(11): x = -1.45+k*.29; m = ('drapN', 'velours', 'drapN', 'veloursV', 'ivoire')[k % 5]; lathe(x, -.95, .72, [(.17, 0), (.15, .5), (.13, 1.0), (.15, 1.18), (.04, 1.3)], m, 12)
        for k in range(5): x = -1.2+k*.52; lathe(x, -2.05, 1.1, [(.17, 0), (.18, .02), (.105, .035), (.1, .2), (.11, .23), (0, .235)], 'drapN', 22) if k % 2 == 0 else [line((x-.1+q*.07, -2.2, 1.12), (x-.05+q*.07, -1.8, 1.12), .012, 'noyer', 6) for q in range(3)]
for s, y in ((s, y) for s in (-1, 1) for y in (-3.6, -4.5, -5.4, -6.3)): S['block'].append((s*(8.2+(-y-4.5)*.27), y, .75))
# ---- palmiers en vasque dorée, cordons de velours à l'entrée
def palmier(x, y, z=0, s=1):
    lathe(x, y, z, [(.34, 0), (.3, .08), (.2, .16), (.42, .5), (.5, .62), (.46, .7)], 'dore', 28); lathe(x, y, z+.62, [(.44, 0), (0, .06)], 'bark', 16)
    for k in range(15):
        a = k*2.4; L_ = R.uniform(.8, 1.25)*s; P = [(x+L_*t*math.cos(a), y+L_*t*math.sin(a), z+.66+1.7*s*t*(1.3-t*.8)) for t in np.linspace(0, 1, 10)]; tube(P, .015, 'leaf', 5)
        for t, p in list(zip(np.linspace(0, 1, 10), P))[2:]:
            for q in (-1, 1): l = .46*math.sin(pi*min(1, t*.8+.12)); d_ = a+q*.95; n_ = (.04*math.cos(a), .04*math.sin(a)); G.add([(p[0]-n_[0], p[1]-n_[1], p[2]), (p[0]+n_[0], p[1]+n_[1], p[2]), (p[0]+l*math.cos(d_), p[1]+l*math.sin(d_), p[2]-.16)], [np.array([[0, 1, 2], [2, 1, 0]])], 'leaf')
for s in (-1, 1):
    palmier(s*5.6, -7.2); S['block'].append((s*5.6, -7.2, .6)); palmier(s*6.1, 5.0, ZL, .8); S['block'].append((s*6.1, 5.0, .6))
    for y0, y1 in ((-2.0, -3.6),):
        pass
for x, y in ((-4.6, -2.8), (4.6, -2.8)): lustre(x, y, 7.4, 1.15, 520)
S['walk'] += [[(-6, -8.2, 0), (6, -8.2, 0), (6.8, -2, 0), (-6.8, -2, 0)], [(-6.8, -2, 0), (6.8, -2, 0), (6.8, 0, 0), (-6.8, 0, 0)], [(-6.8, 0, 0), (-2.9, 0, 0), (-2.9, 3.8, 0), (-6.8, 3.8, 0)], [(2.9, 0, 0), (6.8, 0, 0), (6.8, 3.8, 0), (2.9, 3.8, 0)], [(-2.25, 0, 0), (2.25, 0, 0), (2.25, 4.4, ZL), (-2.25, 4.4, ZL)], [(-6.4, 4.4, ZL), (6.4, 4.4, ZL), (6.4, 7.6, ZL), (-6.4, 7.6, ZL)]]
S['pts'].update(start=[0, -6.4, 0]); S['exits'].update(sortie=[0, -8, 1])
go('opint', dict(pos=(0, -20, 11), look=(0, 2.2, 2.9), fov=36), ['L0', 'L1', 'L2'])
