import sys
V = 'machines' if 'machines' in sys.argv else 'jardins'
from expo_kit import *
if V == 'jardins':
    reset(189); std(); lampmat(); mats(); mats_x(); S = G.sem
    sky('#16246a', '#6c62a6', '#f09a78', sun=(-.5, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d090a4', .8), cscale=1.4, hor=.18, stars=2.5)
    arealight(-3, -18, 16, 17, 640, (.55, .62, 1), (0, 4, 0)); arealight(0, -4, 17, 14, 420, (.7, .7, 1), (0, 17, 9))
    M('gravier', '#cdb892', '#a08a66', scale=9, bump=.9, var=.1, bscale=40); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30); M('statM', '#e9e2d2', '#c8bea8', scale=2, bump=.1, var=.08, rough=.55)
    bx(-90, 90, -34, 120, -.4, -.02, 'gravier', 0)
    from fontaines import fontaine_mers, fontaine_ville
    # parterres à la française : bordures, broderies de fleurs, ifs taillés
    for s in (-1, 1):
        for y0, y1 in ((-13.5, -3.6), (2.4, 11.0)):
            x0, x1 = sorted((s*5.2, s*12.2)); bx(x0, x1, y0, y1, -.1, .06, 'gazon', 0); [bx(a, b, c, d, -.05, .16, 'stone', .04) for a, b, c, d in ((x0-.12, x1+.12, y0-.12, y0+.12), (x0-.12, x1+.12, y1-.12, y1+.12), (x0-.12, x0+.12, y0, y1), (x1-.12, x1+.12, y0, y1))]
            X = NR.uniform(x0+.2, x1-.2, 900); Y = NR.uniform(y0+.2, y1-.2, 900); leaves(np.stack([X, Y, np.full(900, .1)], 1), .13, 'leaf', flat=.7)
            xc, yc = (x0+x1)/2, (y0+y1)/2; n_ = 22; [bush(xc+2.4*math.cos(t), yc+(y1-y0)*.34*math.sin(t), .2, .34, 'leaf', n=70, s=(1, 1, .7), fl=('flower', 'flowerV')[i % 2]) for i, t in enumerate(np.linspace(0, 2*pi, n_+1)[:-1])]; bush(xc, yc, .3, .95, 'leaf', s=(1, 1, .5), fl='flower' if y0 < 0 else 'flowerV')
            for a in (x0+.6, x1-.6):
                for b in (y0+.6, y1-.6): lathe(a, b, 0, [(.3, 0), (.3, .12)], 'stone', 14); [bush(a, b, .4+q*.42, .42-q*.09, 'leaf', n=260, size=.08, s=(1, 1, 1.1)) for q in range(4)]
            S['block'] += [(xx, yy, 1.05) for xx in np.arange(x0+.6, x1, 1.45) for yy in np.arange(y0+.5, y1, 1.5)]
        # les palais des Beaux-Arts et des Arts libéraux, qui se font face
        with G.at(s*24.5, 5, 0, rz=-s*pi/2): galerie_p(58, 16)
        with G.at(s*17.5, 25.5, 0): galerie_p(15, 5, 6.4, False)
        for y in (-10.4, -1.0, 8.6): lathe(s*14.6, y, 0, [(.55, 0), (.55, .9), (.65, 1.0)], 'stone', 8, smooth=False); sculpture(('france', 'ville', 'venus')[int(y > -5)+int(y > 5)], s*14.6, y, 1.0, 'statM', 1.0, -s*pi/2); S['block'].append((s*14.6, y, .85))
        bench(s*4.4, -8.6, s*pi/2); bench(s*4.4, 6.7, s*pi/2)
        lamppost(s*4.3, -4.2, 0, 3.4, 'L0' if s < 0 else 'L1', 560); lamppost(s*4.3, 11.6, 0, 3.4, 'L1' if s < 0 else 'L0', 560); lamppost(s*13.4, -3.0, 0, 3.4, 'L0' if s < 0 else 'L1', 520)
    fontaine_mers(0, -.6, .62)
    with G.at(0, 23, 0): dome_central()
    stairs(-5.0, 5.0, 19.2, 0, 4, .16, .5, 'stone'); bx(-5.0, 5.0, 21.2, 22.6, 0, .64, 'stone', .02)
    machines_toit(46, 58, 20)
    pied([(s*7.3, 19.4, .8) for s in (-1, 1)]+[(s*3, 20.8, 1.2) for s in (-1, 1)], 900, r=.6); pied([(s*x, 24.0, .7) for s in (-1, 1) for x in (12, 16.5, 21)], 420, r=.5); pied([(s*22.0, y, .8) for s in (-1, 1) for y in (-10, -3, 5, 13)], 520, r=.5); pied([(s*9, 21, 13.5) for s in (-1, 1)]+[(0, 19, 13.2)], 1500, r=1.); pied([(s*20.5, 5, 10.2) for s in (-1, 1)], 900, r=.8); pied([(0, -.6, 2.9)], 260, r=.4)
    for s in (-1, 1): guirlande((s*4.3, -4.2, 4.5), (s*4.3, 11.6, 4.5), 26, 1.2)
    S['walk'] += [[(-17, -15, 0), (17, -15, 0), (17, 17.5, 0), (-17, 17.5, 0)], [(-4.8, 17, 0), (4.8, 17, 0), (4.8, 22.3, 0), (-4.8, 22.3, 0)]]
    S['pts'].update(start=[0, -12, 0], porte=[0, 21.9, .64])
    go('expo_j', dict(pos=(0, -34, 13.0), look=(0, 5.0, 7.5), fov=46), ['L0', 'L1'], fog=('#9a80ac', 50, 150, .5, 0))
else:
    # LA GALERIE DES MACHINES : fermes à trois articulations, verrière immense, machines à vapeur, transmissions et courroies, pont roulant
    reset(1889); std(); lampmat(); mats(); mats_x(); S = G.sem; RR = random.Random(3)
    M('fermeC', '#c8b070', '#8e7640', scale=2, bump=.12, var=.08, rough=.45, metal=.2); M('machV', '#24644a', '#123c2a', scale=2, bump=.05, var=.06, rough=.25); M('machR', '#a03024', '#661810', scale=2, bump=.05, var=.06, rough=.25); M('machB', '#2c4e86', '#182e56', scale=2, bump=.05, var=.06, rough=.25); M('acierX', '#d0d4da', '#9298a0', metal=1, rough=.18, scale=4, bump=.04, var=.08); M('courroie', '#6a4226', '#40240f', scale=6, bump=.2, var=.15, rough=.7); M('tapisR', '#8a2430', '#5a121c', hue=.0, scale=5, bump=.4, var=.08, rough=.95); Glow('verNuit', '#2c4a92', .55, .4, '#5a74b8'); M('filB', '#e8dcc0', '#c0ae88', scale=12, bump=.4, var=.2); M('marq', '#9a6a3c', '#6a4222', scale=3, bump=.1, var=.1, rough=.5)
    arealight(0, -22, 14, 18, 980, (1, .84, .62), (0, 2, 1)); arealight(-8, 2, 11, 12, 460, (1, .8, .56), (-6, 6, 0)); arealight(8, 2, 11, 12, 460, (1, .8, .56), (6, 6, 0)); arealight(0, 26, 12, 14, 620, (1, .8, .56), (0, 34, 8))
    # le plancher de l'exposition, l'allée centrale
    bois('planM', '#9a6a40', '#7a5030', '#4a2e1a', sc=.8, var=.08, us=.08, ru=.42); boxes([(x+(1.5 if k % 2 else 0), y, -.04+.004*((k*7+i*3) % 3)) for k, y in enumerate(np.arange(-24, 58, .42)) for i, x in enumerate(np.arange(-21, 21, 3.0))], (2.985, .405, .08), 'planM', .012); bx(-23, 23, -25, 63, -.5, -.08, 'joint'); bx(-1.7, 1.7, -22, 34, 0, .07, 'tapisR', .01); [bx(q*1.55-.05, q*1.55+.05, -22, 34, .06, .078, 'orE', .001) for q in (-1, 1)]
    # les fermes : grands arcs brisés, articulés au sol et au faîte
    HX, HZ = 19.5, 17.5; g = lambda t: (HX*(1-t**2.1*.42-t*.58), HZ*(1-(1-t)**2.25)); T = np.linspace(0, 1, 27)
    def ferme(y, det=True):
        for s in (-1, 1):
            ext = [np.array([s*g(t)[0], y, g(t)[1]]) for t in T]; inn = []
            for i, t in enumerate(T): a, b = ext[max(0, i-1)], ext[min(26, i+1)]; d = b-a; n = np.array([-d[2], 0, d[0]])*(1 if s > 0 else -1); n /= np.linalg.norm(n); inn.append(ext[i]+n*(.12+1.55*math.sin(pi*min(1, max(0, t)))**.6*(1-.35*t)))
            for e in (-.28, .28): tube([p+(0, e, 0) for p in ext], .1, 'fermeC', 6); tube([p+(0, e, 0) for p in inn], .1, 'fermeC', 6)
            for i in range(26):
                line(ext[i], inn[i], .055, 'fermeC', 5); line(ext[i], inn[i+1], .05, 'fermeC', 5); line(inn[i], ext[i+1], .05, 'fermeC', 5) if det else None
            X = s*HX; bx(X-.8, X+.8, y-.8, y+.8, 0, .5, 'stone', .05); lathe(X, y, .5, [(.5, 0), (.4, .2), (.2, .34)], 'orE', 16)
        ball(0, y, HZ-.05, .26, 'orE')
    Y_ = [-16.6+6.2*k for k in range(12)]; [ferme(y, k < 7) for k, y in enumerate(Y_)]
    # pannes et vitrage : la nuit bleue à travers la verrière
    for s in (-1, 1):
        for i in range(4, 26):
            a, b = g(T[i]), g(T[i+1]); m = 'verNuit' if i > 5 else 'creme'
            for k in range(11): y0, y1 = Y_[k], Y_[k+1]; quad((s*a[0], y0, a[1]+.22), (s*b[0], y0, b[1]+.22), (s*b[0], y1, b[1]+.22), (s*a[0], y1, a[1]+.22), m)
            if i % 2 == 0: line((s*a[0], Y_[0], a[1]+.12), (s*a[0], Y_[-1], a[1]+.12), .09, 'fermeC', 5)
        for y in np.arange(Y_[0], Y_[-1], 1.03): tube([(s*g(t)[0], y, g(t)[1]+.17) for t in T[4::2]], .03, 'fermeC', 4)
        # la galerie du premier étage, ses arcades et ses frises peintes
        for k in range(11):
            yc = (Y_[k]+Y_[k+1])/2
            with G.at(s*18.2, yc, 0, rz=-s*pi/2): bx(-3.1, 3.1, .2, 1.2, 0, 7.6, 'creme', .02); ring(4.0, 4.2, .24, -.1, .22, 'terre', 0, 0, n=14); plate(arch(4.0, 4.2, n=14), .1, .14, 'vitN'); bx(-3.1, 3.1, -1.5, .3, 4.5, 4.75, 'fermeC', .02); bx(-3.1, 3.1, -1.53, -1.47, 4.3, 4.95, 'faiB', .01); boxes([(q, -1.55, 4.62) for q in np.arange(-2.8, 3, .56)], (.24, .04, .24), 'faiJ', .008, ry=pi/4); balustre([(-3.1, -1.4, 4.95), (3.1, -1.4, 4.95)], .7, 'fermeC', .4); [(bx(q-.8, q+.8, .1, .22, 5.4, 7.2, 'orE', .02), bx(q-.7, q+.7, .06, .12, 5.5, 7.1, ('faiR', 'faiT', 'faiB')[(k+int(q)) % 3], .01)) for q in (-2.0, 0, 2.0)]
    # le pignon du fond : un éventail de verre allumé, l'horloge
    yb = Y_[-1]+.4; P = [(-g(t)[0], g(t)[1]) for t in T]+[(g(t)[0], g(t)[1]) for t in T[::-1][1:]]; plate(P, yb, yb+.1, 'vitN')
    for x in np.arange(-18, 18.1, 2.0): t_ = np.interp(abs(x), [g(t)[0] for t in T[::-1]], T[::-1]); line((x, yb-.1, 0), (x, yb-.1, g(t_)[1]), .08, 'fermeC', 5)
    for q in (.3, .55, .8): tube([(x*q, yb-.12, z*q) for x, z in P], .1, 'fermeC', 5)
    horloge_belle(0, yb-.5, 10.2, 1.9)
    # -------- les machines
    def volantM(x, y, z, r, mat, n=8, e=.2):   # grand volant à jante d'acier (axe x)
        with G.at(x, y, z, ry=pi/2):
            lathe(0, 0, -e, [(r*.88, 0), (r, 0), (r, 2*e), (r*.88, 2*e)], 'acierX', 56, cap=False); lathe(0, 0, -e*.8, [(r*.8, 0), (r*.885, 0), (r*.885, 1.6*e), (r*.8, 1.6*e)], mat, 56, cap=False); lathe(0, 0, -e*1.2, [(.001, 0), (r*.16, 0), (r*.16, 2.4*e), (.001, 2.4*e)], 'orE', 24)
            for k in range(n): a = k*2*pi/n; line((r*.14*math.cos(a), r*.14*math.sin(a), 0), (r*.82*math.cos(a), r*.82*math.sin(a), 0), r*.05, mat, 8)
    def regul(x, y, z, s=1.):   # régulateur à boules
        lathe(x, y, z, [(.09*s, 0), (.05*s, .1*s), (.035*s, .8*s), (.06*s, .86*s), (0, .92*s)], 'orE', 12); [(line((x, y, z+.82*s), (x+q*.27*s, y, z+.5*s), .016*s, 'acierX', 5), ball(x+q*.3*s, y, z+.46*s, .085*s, 'orE'), line((x+q*.27*s, y, z+.5*s), (x, y, z+.3*s), .014*s, 'acierX', 5)) for q in (-1, 1)]
    def manoX(x, y, z, r=.13): 
        with G.at(x, y, z, rx=pi/2): lathe(0, 0, 0, [(.001, 0), (r, 0), (r*1.12, .02), (r*1.12, .07), (.001, .07)], 'orE', 20); lathe(0, 0, .072, [(.001, 0), (r*.9, 0)], 'cadranE', 20)
        line((x, y-.08, z), (x+r*.5, y-.08, z+r*.5), .012, 'fume', 4)
    def barriere(x0, x1, y0, y1):
        P = [(x0, y0), (x1, y0), (x1, y1), (x0, y1), (x0, y0)]
        for (a, b), (c, d) in zip(P[:-1], P[1:]):
            L = math.hypot(c-a, d-b); n = max(1, round(L/1.1)); [(lathe(a+(c-a)*i/n, b+(d-b)*i/n, 0, [(.07, 0), (.03, .06), (.025, .82), (.05, .86), (0, .94)], 'orE', 10)) for i in range(n)]; [tube([(a+(c-a)*(i+u)/n, b+(d-b)*(i+u)/n, .8-.14*4*u*(1-u)) for u in np.linspace(0, 1, 7)], .022, 'tapisR', 5) for i in range(n)]
        nx, ny = max(1, round((x1-x0)/1.0)), max(1, round((y1-y0)/1.0)); S['block'] += [(x0+(x1-x0)*(i+.5)/nx, y0+(y1-y0)*(j+.5)/ny, .8) for i in range(nx) for j in range(ny)]
    def pancarte(x, y, t, w=1.5):
        lathe(x, y, 0, [(.2, 0), (.05, .06), (.03, 1.15)], 'orE', 12); w *= 1.35; bx(x-w/2, x+w/2, y-.07, y-.02, 1.05, 1.68, 'marq', .02); bx(x-w/2+.05, x+w/2-.05, y-.085, y-.07, 1.1, 1.63, 'emailB', .005); text(t, x, y-.095, 1.365, .3, 'emailB2')
    M('emailB2', '#22386e', '#16244a', rough=.4)
    def vapeurH(x, y, mat, s=1., rz=0):   # machine horizontale : bâti, cylindre, bielle, volant
        with G.at(x, y, 0, rz=rz, sc=s):
            bx(-1.1, 1.1, -2.9, 2.6, 0, .35, 'stone', .04); bx(-.95, .95, -2.7, 2.4, .35, .62, mat, .06); bx(-.35, .35, -2.6, 2.3, .62, .95, mat, .06); [ball(q*.86, yy, .63, .05, 'orE') for q in (-1, 1) for yy in np.arange(-2.5, 2.4, .5)]
            with G.at(0, -2.4, 1.45, rx=-pi/2): lathe(0, 0, 0, [(.001, 0), (.58, 0), (.58, .12), (.5, .14), (.5, 1.5), (.58, 1.52), (.58, 1.64), (.001, 1.64)], mat, 36); [lathe(0, 0, q, [(.505, 0), (.53, .02), (.53, .06), (.505, .08)], 'orE', 36, cap=False) for q in (.35, .75, 1.15)]; [ball(.5*math.cos(a), .5*math.sin(a), -.02, .045, 'orE') for a in np.arange(12)*pi/6]; lathe(0, 0, -.06, [(.001, 0), (.2, 0), (.24, .06)], 'orE', 20)
            bx(.42, .8, -2.2, -1.0, 1.2, 1.75, mat, .05); tube([(.6, -1.6, 1.75), (.6, -1.6, 2.5), (.6, -2.5, 2.9), (.6, -3.0, 2.9)], .1, 'copper', 10); line((0, -.76, 1.45), (0, .3, 1.45), .07, 'acierX', 10); bx(-.2, .2, .2, .5, 1.25, 1.65, 'acierX', .03); [bx(-.26, .26, -.6, 1.0, q-.03, q+.03, 'acierX', .01) for q in (1.2, 1.7)]; line((0, .4, 1.45), (0, 1.55, 1.9), .07, 'acierX', 8); ball(0, 1.55, 1.9, .12, 'orE'); bx(-.08, .08, 1.35, 1.85, 1.4, 2.0, 'acierX', .03)
            line((-1.7, 1.6, 1.45), (1.0, 1.6, 1.45), .1, 'acierX', 14); [bx(q-.2, q+.2, 1.3, 1.9, .6, 1.6, mat, .05) for q in (-.6, .62)]; volantM(-1.35, 1.6, 1.62, 1.6, mat); regul(.0, -.35, 1.95, 1.0); line((0, -.35, .95), (0, -.35, 2.0), .05, 'orE', 8); manoX(.0, -2.56, 2.25); line((0, -2.4, 2.0), (0, -2.4, 2.2), .025, 'orE', 6)
    def balancierM(x, y, mat, s=1., rz=0):   # machine à balancier : colonnes cannelées, grand fléau, volant
        with G.at(x, y, 0, rz=rz, sc=s):
            bx(-1.2, 1.2, -2.7, 2.7, 0, .4, 'stone', .04); [(lathe(a, b, .4, [(.24, 0), (.24, .14), (.17, .24), (.15, 2.9), (.24, 3.05), (.26, 3.2)], mat, 20), lathe(a, b, .62, [(.19, 0), (.21, .03), (.19, .06)], 'orE', 20, cap=False)) for a in (-.8, .8) for b in (-.6, .6)]; bx(-1.05, 1.05, -.9, .9, 3.55, 3.8, mat, .05); bx(-1.08, 1.08, -.93, .93, 3.76, 3.84, 'orE', .02)
            a = .13; c, d = math.cos(a), math.sin(a); f = lambda u: (0, u*c, 4.25+u*d); U = np.linspace(-2.5, 2.5, 21); [G.add([(q, u*c, 4.25+u*d+w*.34*math.sqrt(max(.05, 1-(u/2.55)**2))) for q in (-.09, .09) for w in (-1, 1) for u in U], [np.array([[i, i+1, 22+i, 21+i] for i in range(20)]+[[42+21+i, 42+22+i, 42+i+1, 42+i] for i in range(20)]+[[21+i, 22+i, 63+i+1, 63+i] for i in range(20)]+[[42+i, 43+i, i+1, i] for i in range(20)])], mat)]; [bx(-.3+.0, .3, -.16, .16, 3.8, 4.3, mat, .04)]; ball(0, 0, 4.25, .16, 'orE'); [ball(*f(u), .12, 'orE') for u in (-2.35, 2.35)]
            p = f(-2.35); lathe(0, p[1], .4, [(.5, 0), (.56, .08), (.5, .16), (.46, .18), (.46, 1.5), (.56, 1.54), (.56, 1.66), (.12, 1.7)], mat, 32); [lathe(0, p[1], .8+q*.35, [(.465, 0), (.49, .02), (.49, .06), (.465, .08)], 'orE', 32, cap=False) for q in range(3)]; line((0, p[1], 2.0), p, .055, 'acierX', 10); p = f(2.35); line(p, (0, p[1]-.25, 1.1), .065, 'acierX', 10); line((-1.6, 1.95, 1.75), (.6, 1.95, 1.75), .09, 'acierX', 12); bx(-.07, .07, 1.8, 2.1, 1.05, 1.85, 'acierX', .03); [bx(q-.18, q+.18, 1.65, 2.25, .4, 1.95, mat, .05) for q in (-.5, .5)]; volantM(-1.35, 1.95, 1.85, 1.75, mat, 6)
    def presseM(x, y, rz=0, s=1.):   # presse rotative du Petit Parisien
        with G.at(x, y, 0, rz=rz, sc=s):
            bx(-1.5, 1.5, -1.6, 1.6, 0, .3, 'stone', .04)
            for q in (-1.15, 1.15): plate_y(q)
            for yy, z, r_, m in ((-1.0, .85, .42, 'paper'), (-.2, 1.1, .3, 'acierX'), (.3, 1.6, .3, 'machR'), (-.35, 1.85, .28, 'acierX'), (.55, .95, .28, 'acierX'), (.95, 1.75, .22, 'acierX'), (.2, 2.35, .24, 'machR')):
                with G.at(-1.05, yy, z, ry=pi/2): lathe(0, 0, 0, [(.001, 0), (r_, 0), (r_, 2.1), (.001, 2.1)], m, 26)
                [ball(q, yy, z, .11, 'orE') for q in (-1.27, 1.27)]
            Q = [(-.6, .95), (-.42, 1.35), (0, 1.78), (-.1, 2.15), (.3, 2.6), (.7, 2.1), (1.2, 1.8), (1.5, 1.2)]; [quad((-.85, a[0], a[1]), (.85, a[0], a[1]), (.85, b[0], b[1]), (-.85, b[0], b[1]), 'paper') or quad((-.85, b[0], b[1]), (.85, b[0], b[1]), (.85, a[0], a[1]), (-.85, a[0], a[1]), 'paper') for a, b in zip(Q[:-1], Q[1:])]
            [bx(-.6, .6, -1.95+q*.0, -1.65, .0+q*.07, .06+q*.07, 'paper', .004) for q in range(6)]
    def plate_y(q):
        P = [(-1.45, .3), (1.45, .3), (1.45, 1.2), (.95, 2.4), (.4, 2.9), (-.3, 2.6), (-1.0, 1.9), (-1.45, 1.4)]; G.add([(q+e, a, b) for e in (-.07, .07) for a, b in P], [np.array([list(range(8))[::-1], list(range(8, 16))]), np.array([[i, (i+1) % 8, 8+(i+1) % 8, 8+i] for i in range(8)])], 'machB'); tube([(q, a, b) for a, b in P+P[:1]], .06, 'orE', 6)
    def metier(x, y, rz=0, s=1.):   # métier à tisser mécanique, étoffe rouge et or
        with G.at(x, y, 0, rz=rz, sc=s):
            [(bx(q-.09, q+.09, -1.1, 1.1, 0, .16, 'machV', .02), [line((q, a, .1), (q, a*.8, 2.0), .08, 'machV', 8) for a in (-.9, .9)], line((q, -.72, 2.0), (q, .72, 2.0), .07, 'machV', 8), line((q, -.9, 1.0), (q, .9, 1.0), .06, 'machV', 8)) for q in (-1.4, 1.4)]
            for yy, z, r_, m in ((.95, .8, .3, 'filB'), (-.85, .75, .26, 'tapisR'), (-.9, 1.05, .08, 'acierX')):
                with G.at(-1.35, yy, z, ry=pi/2): lathe(0, 0, 0, [(.001, 0), (r_, 0), (r_, 2.7), (.001, 2.7)], m, 22)
            [line((q, .95, 1.1), (q, -.1, 1.12+.12*(k % 2)), .008, 'filB', 3) for k, q in enumerate(np.linspace(-1.25, 1.25, 60))]; quad((-1.25, -.9, 1.13), (1.25, -.9, 1.13), (1.25, -.1, 1.13), (-1.25, -.1, 1.13), 'tapisR'); [bx(q-.03, q+.03, -.9, -.1, 1.132, 1.14, 'orE', .001) for q in np.arange(-1.1, 1.2, .28)]; [bx(-1.3, 1.3, yy-.03, yy+.03, .85, 1.85, 'marq', .01) for yy in (.1, .26)]; bx(-1.45, 1.45, -.14, -.02, 1.0, 1.2, 'marq', .02); volantM(1.75, .3, .85, .55, 'machR', 6, .07)
    # la disposition : deux rangs d'îlots, des allées larges
    vapeurH(-6.2, 1.8, 'machV', 1.35, .12); barriere(-9.6, -3.6, -2.4, 5.4); pancarte(-4.9, -2.8, 'MACHINE À VAPEUR', 2.1)
    balancierM(6.3, 2.4, 'machR', 1.3, pi-.15); barriere(3.6, 9.6, -2.2, 6.0); pancarte(4.9, -2.6, 'BALANCIER', 1.5)
    presseM(-6.3, 10.2, .3, 1.4); barriere(-9.2, -3.6, 7.8, 13.0); pancarte(-4.6, 7.4, 'PRESSE ROTATIVE', 1.9); metier(6.4, 10.4, -.2, 1.5); barriere(3.6, 9.8, 8.2, 13.0); pancarte(4.6, 7.8, 'MÉTIER À TISSER', 1.9)
    locomotive(-6.8, 15.6, 'locoM', '1889'); balancierM(7.2, 18, 'machB', 1.1, pi-.1); S['block'] += [(-6.8, y, 1.7) for y in (16, 18, 20)]+[(7.2, y, 1.7) for y in (15.5, 17.5, 19.5)]
    for k, (x, y, f_, m) in enumerate(((-13.6, 3, vapeurH, 'machB'), (13.6, 4, vapeurH, 'machV'), (-13.8, 11.5, balancierM, 'machR'), (13.6, 13, balancierM, 'machV'), (-13.4, 21, vapeurH, 'machV'), (13.4, 22, vapeurH, 'machR'), (-6.6, 30, balancierM, 'machV'), (6.8, 29, vapeurH, 'machR'))): f_(x, y, m, 1.05, (0 if x < 0 else pi)+.1*(k % 3-1)); S['block'] += [(x, y+q, 1.8) for q in (-2, 0, 2)]
    # l'arbre de transmission, ses poulies et ses courroies, sur colonnes de fonte
    for s in (-1, 1):
        X = s*10.9; line((X, -3, 5.6), (X, 40, 5.6), .09, 'acierX', 10)
        for y in np.arange(-2, 40, 6.2): lathe(X, y, 0, [(.3, 0), (.3, .2), (.17, .34), (.13, 4.9), (.22, 5.1), (.24, 5.3)], 'machV', 18); bx(X-.2, X+.2, y-.25, y+.25, 5.3, 5.85, 'machV', .04); lathe(X, y, 4.7, [(.14, 0), (.18, .03), (.14, .06)], 'orE', 18, cap=False); S['block'].append((X, y, .55))
        for y, yz in ((1.6, 1.7), (9.8, 1.6), (18, 1.8), (27, 1.7)):
            with G.at(X, y+.0, 5.6, rx=pi/2): lathe(0, 0, -.16, [(.001, 0), (.62, 0), (.62, .32), (.001, .32)], 'machR', 28, False)
            for q in (-1, 1): G.add([(X+q*.6, y-.12, 5.6), (X+q*.6, y+.12, 5.6), (X-s*3.0+q*.3, y+.12, yz), (X-s*3.0+q*.3, y-.12, yz)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'courroie')
    # le pont roulant et ses visiteurs, au-dessus de la nef
    yb_ = 24.5; [bx(-11.4, 11.4, yb_+q-.12, yb_+q+.12, 6.4, 6.9, 'fermeC', .03) for q in (-1, 1)]; bx(-11.4, 11.4, yb_-1, yb_+1, 6.9, 7.0, 'woodL', .01); [line((x, yb_-1, 6.45), (x+.7, yb_-1, 6.88), .04, 'fermeC', 4) for x in np.arange(-11.4, 11, .7)]; balustre([(-11.3, yb_-1.05, 7.0), (11.3, yb_-1.05, 7.0)], .8, 'fermeC', .35); [bx(s*11.0-.3, s*11.0+.3, yb_-1.1, yb_+1.1, 0, 6.9, 'machV', .04) for s in (-1, 1)]; bx(-2.6, 2.6, yb_-1.2, yb_-1.1, 6.15, 7.05, 'faiB', .02); bx(-2.7, 2.7, yb_-1.17, yb_-1.08, 6.05, 7.15, 'orE', .02); text('PONT ROULANT', 0, yb_-1.24, 6.6, .5, 'horl')
    # becs de gaz : grandes lanternes suspendues aux fermes et candélabres
    for y, nm in ((-8, 'L1'), (2, 'L0'), (14.4, 'L1'), (26.8, 'L0')):
        for x in (-5.2, 5.2): line((x, y, HZ*.86), (x, y, 8.6), .02, 'orE', 5); suspension(x, y, 7.6, nm, 1700, None, 2.0)
    for s in (-1, 1): bench(s*6.6, -4.4, None)
    S['walk'] += [[(-8.5, -9.4, 0), (8.5, -9.4, 0), (10.4, -5, 0), (10.4, 21, 0), (-10.4, 21, 0), (-10.4, -5, 0)]]
    S['pts'].update(start=[0, -7, 0])
    go('expo_m', dict(pos=(0, -21.5, 8.2), look=(0, 5.0, 4.5), fov=46), ['L0', 'L1'], fog=('#d8a070', 40, 120, .25))
