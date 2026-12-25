import sys
V = 'sous' if 'sous' in sys.argv else 'appart'
if V == 'sous':
    # SOUS LA TOUR : le parvis entre les quatre pieds, le pavillon de l'ascenseur, la billetterie, la fontaine, l'Exposition allumée au fond
    from gare_kit import *; from far import *; from nuit89 import *; from mon import *; from fontaines import fontaine_ville
    reset(186); std(); lampmat(); mats(); S = G.sem
    sky('#16246a', '#6c62a6', '#f09a78', sun=(-.5, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d090a4', .8), cscale=1.4, hor=.18, stars=2.5)
    arealight(-3, -18, 15, 16, 560, (.55, .62, 1), (0, 2, 0))
    M('fer', '#8a4e34', '#54301e', scale=2, bump=.3, var=.18, rough=.42, metal=.5, dirt=('#a8643a', 1.6, .3)); M('ferC', '#a8643c', '#6e3c22', scale=2, bump=.2, var=.14, rough=.38, metal=.55); M('gravier', '#cdb892', '#a08a66', scale=9, bump=.9, var=.1, bscale=40); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30); M('orE', '#e8b850', '#a06c1c', metal=.8, rough=.32, scale=3, bump=.2, var=.12); Glow('horl', '#ffe2a0', 1.5, .1, '#fff0c8')
    bx(-90, 90, -30, 95, -.4, -.02, 'gazon', 0); bx(-8.6, 8.6, -20, 34, -.2, .0, 'gravier', 0); [bx(min(s_*8.6, s_*21), max(s_*8.6, s_*21), -6.2, 8.8, -.2, .0, 'gravier', 0) for s_ in (-1, 1)]; [bx(s_*8.6-.09, s_*8.6+.09, a_, b_, -.05, .09, 'stoneD', .03) for s_ in (-1, 1) for a_, b_ in ((-20, -6.2), (8.8, 34))]; [bx(min(s_*8.6, s_*21), max(s_*8.6, s_*21), y_-.09, y_+.09, -.05, .09, 'stoneD', .03) for s_ in (-1, 1) for y_ in (-6.2, 8.8)]
    # dallage en couronnes autour de la fontaine
    T = np.linspace(0, 2*pi, 97)[:-1]; slab([(6.6*math.cos(t), 1.2+6.6*math.sin(t)) for t in T], -.05, .012, 'joint'); RP = random.Random(9)
    for k in range(6):
        q0, q1 = 1.7+k*.78, 1.7+(k+1)*.78-.025; n_ = int(2*pi*(q0+.4)/1.02); a0 = RP.uniform(0, .5)
        for i in range(n_): t0 = a0+i*2*pi/n_; t1 = t0+2*pi/n_-.025/q0; U = np.linspace(t0, t1, 4); slab([(q0*math.cos(t), 1.2+q0*math.sin(t)) for t in U[::-1]][::-1]+[(q1*math.cos(t), 1.2+q1*math.sin(t)) for t in U[::-1]], 0, .05+RP.uniform(-.008, .008), 'stoneD' if k in (1, 5) else 'stone')
    for q0, q1, m in ((6.4, 6.7, 'stoneD'),): T = np.linspace(0, 2*pi, 97)[:-1]; n_ = len(T); G.add([(q*math.cos(t), 1.2+q*math.sin(t), .05) for q in (q0, q1) for t in T], [np.array([[k, (k+1) % n_, n_+(k+1) % n_, n_+k][::-1] for k in range(n_)])], m)
    fontaine_ville(0, 1.2, 1.7)
    # les quatre pieds : massifs de maçonnerie, sabots de fonte, arbalétriers en treillis qui montent en se rapprochant
    def poutre(A, B, w0, w1, n, r=.16):
        A, B = np.array(A, float), np.array(B, float); d = (B-A)/np.linalg.norm(B-A); ex = np.array([1., 0, 0])-d[0]*d; ex /= np.linalg.norm(ex); ey = np.cross(d, ex)
        c = lambda t, i, j: A+(B-A)*t+(ex*i+ey*j)*(w0+(w1-w0)*t)/2
        for i in (-1, 1):
            for j in (-1, 1): tube([c(t, i, j) for t in np.linspace(0, 1, 5)], r, 'fer', 6)
        for k in range(n):
            a, b = k/n, (k+1)/n; m_ = (a+b)/2
            for (i0, j0), (i1, j1) in (((-1, -1), (1, -1)), ((-1, -1), (-1, 1)), ((1, -1), (1, 1)), ((-1, 1), (1, 1))):
                line(c(a, i0, j0), c(b, i1, j1), r*.5, 'fer', 6); line(c(a, i1, j1), c(b, i0, j0), r*.5, 'fer', 6); line(c(b, i0, j0), c(b, i1, j1), r*.62, 'fer', 6); line(c(m_, i0, j0), c(m_, i1, j1), r*.34, 'fer', 5); P0, P1, Q0, Q1 = c(a, i0, j0), c(a, i1, j1), c(b, i0, j0), c(b, i1, j1); line((P0+P1)/2, (Q0+Q1)/2, r*.3, 'fer', 5); p = (c(a, i0, j0)+c(b, i1, j1))/2; ball(*p, r*.75, 'ferC')
    XP = 14.2; YF, YA = -11.5, 14.5; ZT = 26.
    for sx in (-1, 1):
        for y0, y1, sy in ((YF, YF+4.6, -1), (YA, YA-4.6, 1)):
            x0, x1 = sx*XP, sx*8.6
            poutre((x0, y0, 2.2), (x1, y1, ZT), 5.0, 3.4, 9)
            for i in (-1, 1):
                for j in (-1, 1): X, Y = x0+i*2.5, y0+j*2.5; bx(X-1.0, X+1.0, Y-1.0, Y+1.0, 0, 1.5, 'stone', .08); bx(X-1.15, X+1.15, Y-1.15, Y+1.15, 0, .35, 'stoneD', .06); bx(X-.8, X+.8, Y-.8, Y+.8, 1.5, 1.8, 'stoneD', .05); lathe(X, Y, 1.8, [(.52, 0), (.46, .14), (.3, .3), (.26, .6)], 'ferC', 16)
            bx(x0-3.6, x0+3.6, y0-3.6, y0+3.6, 0, .28, 'stoneD', .05)
    # les grands arcs décoratifs du 1er étage : double anneau, dentelle de fer, frise dorée des savants
    def grandarc(y, ax=0):
        R0, R1 = 9.4, 10.7; zc = 7.4; f = (lambda x, z, e=0: (x, y+e, z)) if not ax else (lambda x, z, e=0: (ax*(10.6-e*0), 1.5+x, z)); T = np.linspace(.0, pi, 61)
        for e in (0, .8):
            for R_, r in ((R0, .15), (R1, .15), ((R0+R1)/2, .06)): tube([f(R_*math.cos(t), zc+R_*math.sin(t), e) for t in T], r, 'fer', 6)
        for a, b in zip(T[:-1], T[1:]): line(f(R0*math.cos(a), zc+R0*math.sin(a)), f(R1*math.cos(b), zc+R1*math.sin(b)), .05, 'ferC', 5); line(f(R1*math.cos(a), zc+R1*math.sin(a)), f(R0*math.cos(b), zc+R0*math.sin(b)), .05, 'ferC', 5); m_ = (a+b)/2; tube([f(R0*math.cos(m_)*.985+.24*math.cos(q), zc+R0*math.sin(m_)*.985+.24*math.sin(q)) for q in np.linspace(0, 2*pi, 11)], .035, 'orE', 5)
    grandarc(YA-3.3); grandarc(YF+3.0) if False else None
    # le tablier du premier étage : poutres à treillis, frise des savants en lettres d'or
    zE = 19.0; yE = YA-3.8
    bx(-13.5, 13.5, yE-.25, yE, zE+1.6, zE+2.0, 'ferC', .03); bx(-13.5, 13.5, yE-.2, yE, zE-.1, zE+.15, 'ferC', .03); [line((x, yE-.1, zE), (x+1.0, yE-.1, zE+1.7), .07, 'fer', 5) or line((x+1.0, yE-.1, zE), (x, yE-.1, zE+1.7), .07, 'fer', 5) for x in np.arange(-13.5, 13, 1.0)]
    pied([(s_*x, y, 1.0) for s_ in (-1, 1) for x, y in ((XP-3.8, YA-3.4), (XP, YA-3.9), (XP-3.8, YF+4.2))], 620, r=.5); pied([(s_*11, 10.5, 9) for s_ in (-1, 1)]+[(0, 10.5, 15.5)], 760, r=.8); pied([(s_*11.5, -9, 8) for s_ in (-1, 1)], 500, r=.8)
    # le pavillon de l'ascenseur, au pied du pilier nord-ouest : fer et verre, marquise, la cabine derrière sa grille
    M('verdF', '#2e5a48', '#1a3a2c', scale=3, bump=.15, var=.12, rough=.4, metal=.3); Glow('vitG', '#ffc878', 1.1, .3, '#ffe2ac'); M('laqR', '#9a2c26', '#6a1814', scale=3, bump=.1, var=.1, rough=.4)
    def pavillon(x, y, w, titre, d=3.2, h=3.5, cabine=False):
        with G.at(x, y, 0):
            bx(-w/2-.2, w/2+.2, -.35, d+.2, 0, .16, 'stoneD', .03)
            for i in np.linspace(-w/2, w/2, 5 if w > 3.5 else 4): bx(i-.08, i+.08, -.08, .08, .16, h, 'verdF', .02); ball(i, 0, h+.62, .09, 'orE')
            for s_ in (-1, 1): bx(s_*w/2-.05, s_*w/2+.05, 0, d, .16, h, 'verdF', .02); bx(s_*(w/2+.055)-.01, s_*(w/2+.055)+.01, .3, d-.3, 1.1, h-.5, 'vitG', .0); [bx(s_*(w/2+.07)-.015, s_*(w/2+.07)+.015, q-.03, q+.03, 1.1, h-.5, 'verdF', .0) for q in np.linspace(.3, d-.3, 4)]
            bx(-w/2, w/2, d-.1, d, .16, h, 'verdF', .02); bx(-w/2-.12, w/2+.12, -.14, d+.1, h, h+.5, 'verdF', .03); bx(-w/2-.2, w/2+.2, -.22, d+.15, h+.5, h+.58, 'orE', .02)
            bx(-w/2+.12, w/2-.12, -.2, -.13, h+.05, h+.45, 'marbreN' if 'marbreN' in MATS else 'black', .01); bx(-w/2+.05, w/2-.05, -1.5, -1.36, h-.32, h+.5, 'orE', .03); bx(-w/2+.12, w/2-.12, -1.54, -1.4, h-.25, h+.43, 'black', .01); text(titre, 0, -1.57, h+.09, .56 if w > 3.5 else .6, 'horl')
            # toit bombé à écailles de verre, épi doré
            n = 9; Tq = np.linspace(0, pi, 13)
            for a, b in zip(Tq[:-1], Tq[1:]): G.add([(-w/2*math.cos(a), -.1, h+.58+1.0*math.sin(a)), (-w/2*math.cos(b), -.1, h+.58+1.0*math.sin(b)), (-w/2*math.cos(b), d, h+.58+1.0*math.sin(b)), (-w/2*math.cos(a), d, h+.58+1.0*math.sin(a))], [np.array([[0, 1, 2, 3]]), np.array([[3, 2, 1, 0]])], 'zincB' if 'zincB' in MATS else 'verdF', True)
            plate([(-w/2*math.cos(t), h+.58+1.0*math.sin(t)) for t in Tq], -.12, -.04, 'vitG'); tube([(-w/2*math.cos(t), -.16, h+.58+1.0*math.sin(t)) for t in Tq], .06, 'orE', 6); [line((0, -.16, h+.6), (-w/2*.97*math.cos(t), -.16, h+.58+.97*math.sin(t)), .03, 'verdF', 5) for t in np.linspace(.3, pi-.3, 7)]; lathe(0, -.1, h+1.58, [(.12, 0), (.16, .1), (.05, .22), (.09, .32), (0, .75)], 'orE', 12)
            # marquise de verre
            [line((q, -.05, h-.1), (q, -1.25, h-.5), .03, 'verdF', 6) for q in np.linspace(-w/2, w/2, 7)]; G.add([(-w/2, -.05, h-.1), (w/2, -.05, h-.1), (w/2, -1.25, h-.5), (-w/2, -1.25, h-.5)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'vitG'); bx(-w/2-.05, w/2+.05, -1.3, -1.22, h-.62, h-.46, 'orE', .02); [ball(q, -1.26, h-.68, .05, 'orE') for q in np.linspace(-w/2, w/2, 13)]
            if cabine:   # la cabine : banquettes de velours, grille repliante de laiton
                bx(-w/2+.2, w/2-.2, .9, d-.15, .16, .24, 'woodR', .02); bx(-w/2+.3, w/2-.3, d-.45, d-.2, .24, h-.1, 'laqR', .02); [bx(q-.55, q+.55, d-.5, d-.42, .9, 2.6, 'woodR', .02) for q in (-.75, .75)]; bx(-w/2+.35, w/2-.35, d-.95, d-.45, .24, .62, 'laqR', .06); [bx(s_*(w/2-.28)-.05, s_*(w/2-.28)+.05, .9, d-.2, .24, 1.1, 'woodR', .02) for s_ in (-1, 1)]
                for s_ in (-1, 1): [line((s_*(.62+k*.13), .06, .2), (s_*(.62+(k+1)*.13), .06, .2+.65*(q+1)), .012, 'orE', 4) for k in range(0) for q in range(4)]; [line((s_*(.66+k*.14), .05, .18), (s_*(.66+k*.14), .05, 2.7), .017, 'orE', 5) for k in range(int((w/2-.7)/.14)+1)]; [bx(min(s_*.64, s_*(w/2-.08)), max(s_*.64, s_*(w/2-.08)), .03, .07, q, q+.05, 'orE', .005) for q in (.3, 1.2, 2.1, 2.68)]
                lamp_light(0, 1.3, 2.7, 'L0', 130, (1, .76, .46), .2)
            else:   # le guichet : comptoir de bois, vitre et petite arche
                bx(-w/2+.1, w/2-.1, -.12, .3, .16, 1.15, 'woodR', .02); bx(-w/2+.05, w/2-.05, -.28, .32, 1.15, 1.22, 'woodL', .02); bx(-w/2+.15, w/2-.15, .1, .14, 1.22, h-.5, 'vitG', .0); [bx(q-.03, q+.03, .05, .14, 1.22, h-.5, 'verdF', .0) for q in np.linspace(-w/2+.15, w/2-.15, 5)]; [bx(q-.32, q+.32, -.15, -.11, .35, 1.0, 'woodL', .01) for q in (-.85, 0, .85)]
                lamp_light(0, -.7, 2.6, 'L1', 60, (1, .76, .46), .2)
    pavillon(-6.9, 8.6, 4.0, 'ASCENSEUR', cabine=True); pavillon(6.9, 8.6, 3.4, 'BILLETS')
    S['block'] += [(-6.9+q, 9.6, 1.0) for q in (-1.6, -.7, .7, 1.6)]+[(6.9+q, 9.3, 1.1) for q in (-1.2, 0, 1.2)]
    # un petit panneau des tarifs, près du guichet
    with G.at(4.35, 7.4, 0, rz=.25): [line((q*.5, .1, 0), (q*.42, 0, 1.75), .03, 'woodL', 6) for q in (-1, 1)]; bx(-.6, .6, -.05, 0, .7, 1.85, 'woodR', .02); bx(-.53, .53, -.065, -.05, .77, 1.78, 'paper', .005); [text(t_, 0, -.07, z_, s__, 'black', ext=.004) for t_, z_, s__ in (('LA TOUR', 1.62, .17), ('1er étage  2 F', 1.36, .13), ('2e étage  3 F', 1.14, .13), ('Sommet  5 F', .92, .13))]
    S['block'].append((4.35, 7.4, .5))
    # au fond : le Dôme central et les galeries de l'Exposition (les mêmes que depuis le Champ-de-Mars)
    from expo_kit import mats_x, galerie_p, dome_central, machines_toit
    mats_x(); M('statM', '#e9e2d2', '#c8bea8', scale=2, bump=.1, var=.08, rough=.55); bx(-15, 15, 34, 62, -.2, .0, 'gravier', 0)
    with G.at(0, 60, 0): dome_central(detail=False)
    for s in (-1, 1):
        with G.at(s*17.5, 62, 0): galerie_p(17, 5, 6.4, False)
        with G.at(s*28, 41, 0, rz=-s*pi/2): galerie_p(40, 11)
    machines_toit(82, 66, 24); pied([(s*7.3, 56, .8) for s in (-1, 1)]+[(s*x, 60.5, .8) for s in (-1, 1) for x in (3, 13, 20)]+[(s*25.5, y, .8) for s in (-1, 1) for y in (28, 36, 41, 48)], 1100, r=.6); pied([(s*9, 57, 14) for s in (-1, 1)], 2600, r=1.); pied([(s*23, 41, 10.5) for s in (-1, 1)], 1400, r=.8)
    city(-130, 130, 112, 170, 0, 6.0, None, 44, .5, 1.0)
    for s in (-1, 1):
        bassin(s*4.6, 26, 2.0); [tree(s*x, y, 0, 6.5, 2.4, 'leafA' if k % 2 else 'leaf', 6500, 60+k+s, ring_=False) for k, (x, y) in enumerate(((13, 25), (13, 33), (20, 21), (21, 30), (24, 2.5), (22, -4)))]
        for k, (x, y) in enumerate(((9.4, 2.9), (9.4, -1.7))): lathe(s*x, y, 0, [(1.2, 0), (1.15, .16), (1.0, .2)], 'stone', 22); bush(s*x, y, .42, .92, 'leaf', s=(1, 1, .45), fl=['flower', 'flowerV'][(k+(s > 0)) % 2]); S['block'].append((s*x, y, 1.35))
        [(lathe(s*x, y, 0, [(q, 0), (q*.96, .14), (q*.85, .18)], 'stone', 22), bush(s*x, y, .36, q*.8, 'leaf', s=(1, 1, .45), fl=f_)) for x, y, q, f_ in ((8.0+6.6, 21.5, 1.5, 'flower'), (11.6, 29, 1.6, 'flowerV'), (8.0+9.5, 27.5, 1.5, 'flower'))]
        X = NR.uniform(8.8, 22, 1800)*s; Y = NR.uniform(-22, -6.4, 1800); leaves(np.stack([X, Y, np.full(1800, .07)], 1), .16, 'leaf', flat=.7)
        S['block'] += [(s*(XP+i*2.5), y+j*2.5, 1.5) for i in (-1, 1) for j in (-1, 1) for y in (YF, YA)]
    lamppost(-5.6, -3.4, 0, 3.3, 'L0', 560); lamppost(5.6, -3.4, 0, 3.3, 'L1', 560); lamppost(-3.4, 8.0, 0, 3.3, 'L0', 480); lamppost(3.4, 8.6, 0, 3.3, 'L1', 480)
    bench(-6.9, .6, -pi/2); bench(6.9, .6, pi/2)
    for s in (-1, 1): guirlande((s*5.6, -3.4, 4.4), (s*3.4, 8.2, 4.4), 16, .7)
    S['walk'] += [[(-7.6, -10.6, 0), (7.6, -10.6, 0), (9.2, -5, 0), (9.2, 8.0, 0), (-9.2, 8.0, 0), (-9.2, -5, 0)]]
    S['pts'].update(start=[0, -7.4, 0], ascenseur=[-6.9, 8.4, 0], billets=[6.9, 7.8, 0])
    go('eif_p', dict(pos=(0, -26, 10.4), look=(0, 3.2, 5.3), fov=45), ['L0', 'L1'], fog=('#9a80ac', 44, 130, .5, 0))
else:
    # LES APPARTEMENTS DE GUSTAVE EIFFEL, à 285 mètres : papier cachemire, boiseries, fauteuils à franges, la charpente de fer qui traverse la pièce
    from savoir import *; import savoir as SV
    reset(286); std(); lampmat(); mats_h(); matieres_h(); mats_l(); S = G.sem; r = random.Random(5); nuit_h()
    H = 6.2; HP = 4.55; XW = 7.8; YB = 5.0
    M('ferT', '#6e4632', '#432a1c', scale=2, bump=.2, var=.12, rough=.62, metal=.3); M('vR', '#7a2430', '#4c121c', hue=.0, scale=3, bump=.3, var=.1, rough=.92); M('vV', '#3c5a44', '#22382a', hue=.0, scale=3, bump=.3, var=.1, rough=.92); M('galon', '#e4cc94', '#b8985a', scale=8, bump=.3, var=.15, rough=.8); M('frange', '#c89a58', '#8e6430', scale=14, bump=.6, var=.3, rough=.9); M('ivoireT', '#f2ead6', '#d8ccae', scale=2, bump=.02, var=.05, rough=.3); M('plafB', '#9a7650', '#7a5836', hue=.0, scale=3, bump=.15, var=.04, rough=.7); M('verreG', '#c8dcd8', '#a0b8b4', rough=.05, bump=0, var=.05); M('cireP', '#3a2a22', '#241812', scale=4, bump=.1, var=.1, rough=.4); M('cuivreP', '#c87c4a', '#8a4a26', metal=.85, rough=.28, scale=3, bump=.1, var=.15)
    arealight(-1, -12, 7.5, 7.5, 560, (1, .84, .64), (0, 1, .8)); arealight(4, -3, 5.2, 5, 130, (1, .8, .58), (4, 1, 0)); arealight(-4, -3, 5.2, 5, 130, (1, .8, .58), (-4, 1, 0)); arealight(0, -4, 3.2, 6, 150, (1, .78, .54), (0, 4, 6))
    hongrie(-XW-.2, XW+.2, -8.8, YB+.2, 1.0, .18)
    def papier(x0, x1, z0, z1, y=-.012):
        while z1-z0 > 2.001: papier1(x0, x1, z0, z0+2, y); z0 += 2
        papier1(x0, x1, z0, z1, y)
    def papier1(x0, x1, z0, z1, y):   # lés de papier peint cachemire, trois mètres le raccord
        x = x0
        while x < x1-.01: w = min(3.0, x1-x); q = E_._quad('cachemire', [(x, y, z0), (x+w, y, z0), (x+w, y, z1), (x, y, z1)], .05); k = w/3.0; [q.data.uv_layers[0].data[i].__setattr__('uv', uv) for i, uv in enumerate(((0, 0), (k, 0), (k, (z1-z0)/2.0), (0, (z1-z0)/2.0)))]; x += w
    def mur_e(w, trous=()):   # trous : (x0, x1, z0, z1)
        bx(-w/2, w/2, .02, .25, 0, H, 'noyer', .02) if not trous else None
        T = sorted(trous); xs = [-w/2]+[q for t in T for q in t[:2]]+[w/2]
        for i in range(0, len(xs), 2): a, b = xs[i], xs[i+1]; bx(a, b, .0, .25, 0, H, 'noyer', .01); papier(a, b, 1.2, HP)
        for a, b, z0, z1 in T: bx(a, b, 0, .25, 0, z0, 'noyer', .01); bx(a, b, 0, .25, z1, H, 'noyer', .01); z0 > 1.21 and papier(a, b, 1.2, z0); papier(a, b, z1, HP)
        n = max(2, round(w/.95)); p = w/n; bx(-w/2, w/2, -.05, .02, 0, 1.14, 'noyer', .01); bx(-w/2, w/2, -.12, .02, 0, .18, 'acajouF', .02); bx(-w/2, w/2, -.14, .02, 1.12, 1.22, 'acajou', .025)
        for i in range(n): x = -w/2+(i+.5)*p; bx(x-p*.42, x+p*.42, -.075, -.04, .28, 1.02, 'acajou', .015); bx(x-p*.34, x+p*.34, -.095, -.06, .36, .94, 'noyer', .02)
        bx(-w/2, w/2, -.1, .02, HP, HP+.12, 'acajou', .02); bx(-w/2, w/2, -.2, .02, HP+.12, HP+.18, 'ferT', .01); bx(-w/2, w/2, -.09, .02, HP+.18, HP+.72, 'ferT', .01); bx(-w/2, w/2, -.2, .02, HP+.72, HP+.78, 'ferT', .01); blobs([(x, -.1, HP+q) for x in np.arange(-w/2+.1, w/2, .24) for q in (.26, .64)], .05, 'ferT'); boxes([(x, -.02, (HP+.78+H)/2) for x in np.arange(-w/2+.15, w/2, .3)], (.29, .06, H-HP-.78), 'plafB', .012)
    def fenetre_e(x, z0, z1, w, nm):   # une fenêtre carrée à cadre de bois, Paris tout en bas
        E_._quad(nm, [(x-w/2-.5, .85, z0-.35), (x+w/2+.5, .85, z0-.35), (x+w/2+.5, .85, z1+.35), (x-w/2-.5, .85, z1+.35)], 1.15)
        for a, b, c, d in ((x-w/2-.16, x-w/2+.04, z0-.16, z1+.16), (x+w/2-.04, x+w/2+.16, z0-.16, z1+.16), (x-w/2-.16, x+w/2+.16, z0-.16, z0+.04), (x-w/2-.16, x+w/2+.16, z1-.04, z1+.16)): bx(a, b, -.13, .27, c, d, 'acajou', .025)
        bx(x-.045, x+.045, .02, .1, z0, z1, 'acajou', .01); bx(x-w/2, x+w/2, .03, .09, (z0+z1)/2-.03, (z0+z1)/2+.03, 'acajou', .008); bx(x-w/2-.26, x+w/2+.26, -.26, .02, z0-.22, z0-.14, 'acajou', .02); lathe(x+.1, -.0, (z0+z1)/2+.1, [(.03, 0), (.04, .05), (.02, .1)], 'laiton', 8)
        zt = z1+.42; line((x-w/2-.55, -.22, zt), (x+w/2+.55, -.22, zt), .03, 'laiton', 8); [ball(x+q*(w/2+.58), -.22, zt, .06, 'laiton') for q in (-1, 1)]; [rideau_plis(x+q*(w/2+.2), z0-.5, zt, .5, 'vR', 4, -.22, q) for q in (-1, 1)]
    bx(-XW-1, XW+1, -9.4, YB+1, H+.1, H+.3, 'acajouF', .02); boxes([(x, -2.2, H+.06) for x in np.arange(-XW, XW, .3)], (.29, 14.4, .06), 'plafB', .012)
    for y in np.arange(-7.8, YB, 1.6): bx(-XW, XW, y-.12, y+.12, H-.24, H+.02, 'ferT', .02); bx(-XW, XW, y-.2, y+.2, H-.27, H-.23, 'ferT', .01); blobs([(x, y+q, H-.275) for x in np.arange(-XW+.1, XW, .3) for q in (-.16, .16)], .045, 'ferT')
    for x in (-4.6, 4.6): bx(x-.2, x+.2, -9, YB, H-.44, H-.24, 'ferT', .02); bx(x-.32, x+.32, -9, YB, H-.47, H-.42, 'ferT', .01); [ball(x+q, y, H-.475, .032, 'ferT') for q in (-.24, .24) for y in np.arange(-6, YB, .26)]
    WX = (-2.75, 1.05); zf0, zf1 = 1.75, 3.75
    with G.at(0, YB, 0):
        mur_e(2*XW+.4, [(x-.85, x+.85, zf0, zf1) for x in WX]); [fenetre_e(x, zf0, zf1, 1.7, nm) for x, nm in zip(WX, ('vueE1', 'vueE2'))]
        with G.at(-.85, -.03, 0): bx(-.62, .62, -.07, 0, 1.75, 3.4, 'or_', .02); E_._quad('eif_plan', [(-.55, -.08, 1.82), (.55, -.08, 1.82), (.55, -.08, 3.33), (-.55, -.08, 3.33)], .3)
        D.applique(-4.5, 2.75, -.1, 40); D.applique(2.85, 2.75, -.1, 40)
        # la porte de chêne à panneaux, à droite de la fenêtre
        with G.at(4.35, 0, 0): bx(-.78, .78, -.14, .05, 0, 3.1, 'acajouF', .03); bx(-.62, .62, -.19, -.1, .02, 2.95, 'acajou', .02); [bx(a, b, -.225, -.17, c, d, 'noyer', .02) for a, b in ((-.52, -.05), (.05, .52)) for c, d in ((.2, 1.15), (1.35, 2.8))]; ball(.5, -.27, 1.28, .05, 'ivoireT'); bx(-.86, .86, -.22, .02, 3.08, 3.22, 'acajou', .02)
    # la grande armoire bretonne sculptée, à gauche au fond
    with G.at(-6.15, YB-.05, 0):
        bx(-1.0, 1.0, -.7, 0, .1, 3.55, 'acajou', .03); bx(-1.12, 1.12, -.82, 0, 3.5, 3.72, 'acajouF', .04); bx(-1.06, 1.06, -.76, 0, 0, .16, 'acajouF', .03); bx(-1.04, 1.04, -.75, 0, 1.72, 1.84, 'acajouF', .02)
        for z0, z1 in ((.28, 1.6), (1.96, 3.36)):
            for q in (-1, 1):
                x = q*.48; bx(x-.42, x+.42, -.74, -.68, z0, z1, 'noyer', .02); zc = (z0+z1)/2; [lathe(x, 0, 0, [(0, 0)], 'noyer', 3)] if False else None
                tube([(x+.27*math.cos(t), -.755, zc+.27*math.sin(t)) for t in np.linspace(0, 2*pi, 25)], .025, 'acajou', 6); [line((x+.05*math.cos(t), -.755, zc+.05*math.sin(t)), (x+.25*math.cos(t), -.755, zc+.25*math.sin(t)), .02, 'cheneC', 6) for t in np.arange(12)*pi/6]; ball(x, -.76, zc, .06, 'laiton')
                for zz in (z0+.17, z1-.17): [(lathe(x-.33+k*.11, -.77, zz-.12, [(.018, 0), (.035, .06), (.018, .12), (.035, .18), (.018, .24)], 'cheneC', 8)) for k in range(7)]
            ball(0, -.77, (z0+z1)/2, .035, 'laiton')
        [lathe(q*.62, -.35, 3.72, [(.1, 0), (.2, .16), (.15, .38), (.09, .46), (.12, .52)], m, 18) for q, m in ((-1, 'faBl'), (1, 'cuivreP'))]
    S['block'] += [(-6.7, 4.4, .75), (-5.6, 4.4, .75)]
    # l'arbalétrier de la tour qui traverse la pièce : poutre-caisson de fer riveté, patères de laiton
    A = np.array([2.15, 3.55, H+.1]); B = np.array([5.6, 2.5, 0.]); d = B-A; L_ = np.linalg.norm(d); d /= L_; ex = np.cross(d, (0, 1, 0)); ex /= np.linalg.norm(ex); ey = np.cross(d, ex); hw, hd = .46, .3
    def pt(t, i, j): return A+d*t+ex*i+ey*j
    c = [tuple(pt(t, i*hw, j*hd)) for t in (0, L_+.3) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; F_ = np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]); G.add(c, [np.concatenate([F_, F_[:, ::-1]])], 'ferT')
    for i in (-1, 1):
        for j in (-1, 1): line(pt(0, i*hw, j*hd), pt(L_+.2, i*hw, j*hd), .045, 'ferT', 6)
        for jj in (-1, 1): blobs([tuple(pt(t, i*hw*.8, jj*(hd+.01))) for t in np.arange(.2, L_, .2)], .055, 'ferT')
        for jj in (-1, 1): blobs([tuple(pt(t, i*(hw+.01), jj*hd*.7)) for t in np.arange(.2, L_, .2)], .055, 'ferT')
    bx(5.0, 6.5, 1.85, 3.15, 0, .14, 'ferT', .02); S['block'] += [(5.5, 2.5, .75), (4.8, 2.75, .5)]
    # la colonne de fonte
    lathe(-3.95, 1.9, 0, [(.24, 0), (.24, .12), (.16, .2), (.14, .3), (.13, 2.6), (.135, H-.7), (.2, H-.55), (.17, H-.48), (.28, H-.4), (.28, H-.3)], 'ferT', 24); [lathe(-3.95, 1.9, z, [(.15, 0), (.18, .03), (.15, .06)], 'or_', 24, cap=False) for z in (.34, H-.74)]; S['block'].append((-3.95, 1.9, .4))
    # le mobilier de velours à galons et à franges, comme sur la photo
    def franges(P, z=.3, h=.24):
        for a, b in zip(P[:-1], P[1:]): a, b = np.array(a), np.array(b); n = int(np.linalg.norm(b-a)/.032); [line((*(a+(b-a)*(k+.5)/n), z), (*(a+(b-a)*(k+.5)/n), z-h+.012*((k*7) % 3)), .011, 'frange', 4) for k in range(n)]; line((*a, z), (*b, z), .022, 'galon', 6)
    def coussinV(x0, x1, y0, y1, z0, z1, m): blobs([((x0+x1)/2, (y0+y1)/2, (z0+z1)/2)], [(x1-x0, y1-y0, z1-z0)], m)
    def club(x, y, rz, m='vR', bras=True, w=.86):
        with G.at(x, y, 0, rz=rz):
            [lathe(a, b, 0, [(.03, 0), (.045, .1)], 'acajouF', 8) for a in (-w*.42, w*.42) for b in (-.36, .34)]; bx(-w/2, w/2, -.42, .4, .1, .36, m, .06); coussinV(-w/2+.02, w/2-.02, -.46, .3, .3, .6, m); franges([(-w/2, -.45), (w/2, -.45)], .32); franges([(-w/2-.01, .38), (-w/2-.01, -.45)], .32); franges([(w/2+.01, -.45), (w/2+.01, .38)], .32)
            with G.at(0, .34, .5, rx=-.2):
                bx(-w/2+.02, w/2-.02, -.08, .1, 0, .84, m, .08); [bx(a, b, -.105, -.07, c_, d_, 'galon', .006) for a, b, c_, d_ in ((-w/2+.1, w/2-.1, .68, .74), (-w/2+.1, w/2-.1, .12, .17), (-w/2+.1, -w/2+.15, .12, .74), (w/2-.15, w/2-.1, .12, .74))]
            if bras: [(bx(s*w/2-.07, s*w/2+.07, -.4, .34, .3, .74, m, .06), bx(s*w/2-.085, s*w/2+.085, -.44, .36, .72, .8, 'acajou', .03)) for s in (-1, 1)]
    club(-3.2, -.2, 1.05); club(-3.0, 3.35, .5, 'vV'); club(-.75, 3.7, 0, 'vR', False, .78); club(1.75, -1.75, 2.75, 'vV', False, .84)
    for x, y in ((-3.2, -.2), (-3.0, 3.35), (-.75, 3.7), (1.75, -1.75)): S['block'].append((x, y, .55))
    # le divan, contre le mur de gauche
    with G.at(-6.75, .35, 0, rz=pi/2):
        bx(-1.7, 1.7, -.62, .55, .08, .36, 'vR', .06); coussinV(-1.72, 1.72, -.66, .42, .28, .62, 'vR'); franges([(-1.7, -.64), (1.7, -.64)], .33); franges([(1.71, -.64), (1.71, .5)], .33); franges([(-1.71, .5), (-1.71, -.64)], .33)
        for x in (-1.13, 0, 1.13):
            with G.at(x, .4, .56, rx=-.22): bx(-.55, .55, -.1, .14, 0, .8, 'vR', .09); [bx(a, b, -.125, -.09, c_, d_, 'galon', .006) for a, b, c_, d_ in ((-.45, .45, .62, .68), (-.45, .45, .1, .15), (-.45, -.4, .1, .68), (.4, .45, .1, .68))]
        [lathe(s*1.52, -.42, .72, [(.0, -.17), (.14, -.15), (.17, 0), (.14, .15), (0, .17)], 'vV', 16) for s in (-1, 1)]
    S['block'] += [(-6.7, .35+q, .7) for q in (-1.3, -.45, .45, 1.3)]; S['pts']['banc0'] = [-6.4, .35, 0, pi/2]
    # la table à abattants, ses livres et ses plans roulés
    with G.at(-1.15, .15, 0, rz=.12):
        lathe(0, 0, .74, [(.72, 0), (.75, .03), (.72, .06)], 'acajou', 44); bx(-.42, .42, -.42, .42, .58, .75, 'acajouF', .02); [lathe(a, b, 0, [(.03, 0), (.055, .05), (.03, .12), (.045, .3), (.03, .5), (.05, .6)], 'acajou', 12) for a in (-.36, .36) for b in (-.36, .36)]
        [bx(-.42+k*.02, .02+k*.015, -.1, .24, .8+k*.055, .85+k*.055, m, .008) for k, m in enumerate(('lvR', 'lvC', 'lvN', 'lvV'))]; ouvert(.32, -.22, .8, .3, 1.1); lathe(.28, .3, .8, [(.05, 0), (.09, .08), (.06, .2), (.08, .24)], 'faBl', 16); bush(.28, .3, 1.2, .2, 'leaf', fl='flower')
    S['block'].append((-1.15, .15, .85))
    tp = lambda nm, x, y, w, h: (bx(x-w/2, x+w/2, y-h/2, y+h/2, 0, .022, 'lvR', .006), E_._quad(nm, [(x-w/2, y-h/2, .026), (x+w/2, y-h/2, .026), (x+w/2, y+h/2, .026), (x-w/2, y+h/2, .026)], .02), [line((x+q*w/2, y-h/2+k*h/70, .012), (x+q*(w/2+.12), y-h/2+k*h/70, .008), .007, 'galon', 4) for q in (-1, 1) for k in range(71)])
    tp('tapB', -1.9, .9, 7.0, 4.5); tp('tapC', 5.0, -.6, 3.9, 2.5)
    # à droite : le bureau de Gustave Eiffel, sa lampe, la maquette de la tour, les plans roulés
    with G.at(5.35, -.75, 0, rz=0):
        bureau_m(0, 0, 2.5, 1.05, m='acajou', dessus='cuirV'); lampe_v(-.95, .18, .787, 'L0', 90, 1.3); E_._quad('planT', [(-.5, -.42, .795), (.35, -.36, .795), (.3, .26, .795), (-.55, .2, .795)], .12); [line((.45, .28+k*.075, .83), (1.1, .34+k*.075, .83), .035, 'paper', 12) for k in range(2)]; line((.5, .32, .9), (1.12, .36, .9), .035, 'paper', 12)
        with G.at(.88, -.12, .787):   # la maquette de fer doré
            f = lambda q: .27*(math.exp(-3.0*q)*.97+.03); bx(-.3, .3, -.3, .3, 0, .035, 'acajouF', .008)
            for sx in (-1, 1):
                for sy in (-1, 1): tube([(sx*f(q), sy*f(q), .035+1.15*q) for q in np.linspace(0, 1, 14)], np.linspace(.02, .007, 14), 'cuivreP', 6); tube([(sx*f(q)*.66, sy*f(q)*.66, .035+1.15*q) for q in np.linspace(0, .34, 6)], .01, 'cuivreP', 5)
            for q in np.arange(0, .9, .06):
                a, b = f(q), f(q+.06); [(line((s*a, -a, .035+1.15*q), (s*b*(.6 if q < .34 else -1), -b, .035+1.15*(q+.06)), .006, 'cuivreP', 4), line((s*a, a, .035+1.15*q), (s*b*(.6 if q < .34 else -1), b, .035+1.15*(q+.06)), .006, 'cuivreP', 4), line((-a, s*a, .035+1.15*q), (-b, s*b*(.6 if q < .34 else -1), .035+1.15*(q+.06)), .006, 'cuivreP', 4), line((a, s*a, .035+1.15*q), (b, s*b*(.6 if q < .34 else -1), .035+1.15*(q+.06)), .006, 'cuivreP', 4)) for s in (-1, 1)]
            [bx(-f(q)-.025, f(q)+.025, -f(q)-.025, f(q)+.025, .035+1.15*q, .055+1.15*q, 'or_', .004) for q in (.19, .4, .94)]; lathe(0, 0, 1.18, [(.02, 0), (.025, .03), (0, .09)], 'or_', 10); [tube([(f(0)*.72*math.cos(t), s*f(.02), .035+.16*math.sin(t)) for t in np.linspace(0, pi, 13)], .009, 'or_', 5) for s in (-1, 1)]
        lathe(-.62, -.3, .787, [(.05, 0), (.055, .04), (.03, .06)], 'marbreN', 14); line((-.62, -.3, .84), (-.74, -.24, 1.08), .007, 'lin', 5)
    S['block'] += [(5.35+q, -.75, .7) for q in (-.95, -.3, .3, .95)]; fauteuil(5.35, .55, 0, 'acajou', 'cuirB'); S['block'].append((5.35, .55, .5))
    # le phonographe de Monsieur Edison, sur sa petite table, contre le mur de droite
    with G.at(XW, 0, 0, rz=-pi/2):
        mur_e(19); D.applique(-2.9, 2.75, -.1, 40); D.applique(.75, 2.75, -.1, 40)
        with G.at(-1.05, -.03, 0): bx(-.78, .78, -.07, 0, 2.05, 3.15, 'or_', .02); E_._quad('eif_vent', [(-.71, -.08, 2.12), (.71, -.08, 2.12), (.71, -.08, 3.08), (-.71, -.08, 3.08)], .3)
        with G.at(-2.3, -.5, 0):
            bx(-.62, .62, -.38, .38, .74, .8, 'acajou', .02); [lathe(a, b, 0, [(.03, 0), (.05, .06), (.03, .14), (.045, .45), (.035, .74)], 'acajou', 10) for a in (-.52, .52) for b in (-.28, .28)]; bx(-.5, .5, -.28, .28, .2, .24, 'acajou', .01); [bx(-.35+k*.03, .1+k*.02, -.2, .15, .24+k*.05, .285+k*.05, m, .006) for k, m in enumerate(('lvN', 'lvR', 'lvC'))]
            bx(-.36, .36, -.22, .22, .8, 1.0, 'noyer', .02); bx(-.38, .38, -.24, .24, .98, 1.02, 'acajou', .01); line((-.24, 0, 1.13), (.24, 0, 1.13), .022, 'laiton', 8); [bx(q-.02, q+.02, -.06, .06, 1.0, 1.16, 'laiton', .01) for q in (-.24, .24)]
            with G.at(-.13, 0, 1.13, ry=pi/2): lathe(0, 0, 0, [(.075, 0), (.075, .26)], 'cireP', 24)
            lathe(.38, 0, 1.13, [(0, -.1), (.1, -.08), (.1, .08), (0, .1)], 'laiton', 3) if False else tube([(.24, 0, 1.13), (.36, 0, 1.13), (.36, 0, 1.03), (.44, 0, 1.03)], .012, 'laiton', 6)
            P = [(0, -.02, 1.24), (0, -.06, 1.34), (0, -.2, 1.5), (0, -.4, 1.64), (0, -.55, 1.72)]; tube(P, [.02, .03, .07, .16, .29], 'laiton', 24); tube([(.29*math.cos(t), -.55+.29*.35*math.sin(t), 1.72+.29*.93*math.sin(t)) for t in np.linspace(0, 2*pi, 30)], .014, 'or_', 6)
        with G.at(.05, -.02, 0):   # la bibliothèque basse et les instruments sous leur cage de verre
            rayonnage(-.85, 1.15, .12, 1.45, 3, .42, 'acajou', rr=r, pas=1.0); bx(-.92, 1.22, -.5, 0, 1.45, 1.53, 'acajou', .02); bx(-.9, 1.2, -.46, 0, 0, .14, 'acajouF', .02)
            with G.at(-.3, -.24, 1.53): bx(-.42, .42, -.17, .17, 0, .05, 'acajouF', .01); [line((a, b, .05), (a, b, .55), .014, 'acajou', 6) for a in (-.4, .4) for b in (-.15, .15)]; bx(-.43, .43, -.18, .18, .55, .59, 'acajouF', .01); lathe(-.2, 0, .05, [(.09, 0), (.09, .3)], 'paper', 20); lathe(-.2, 0, .35, [(.1, 0), (.1, .03)], 'laiton', 20); lathe(.15, 0, .05, [(.1, 0), (.06, .03), (.02, .06), (.02, .24)], 'laiton', 16); [lathe(.15, 0, .27+k*.035, [(.07, 0), (.09, .015), (.07, .03)], 'cuivreP', 18) for k in range(4)]; line((-.09, 0, .22), (.12, 0, .3), .008, 'laiton', 4)
            globe_t(.72, -.24, 1.53, .42) if False else (lathe(.72, -.24, 1.53, [(.13, 0), (.1, .04), (.025, .08), (.02, .3)], 'laiton', 18), line((.45, -.24, 1.86), (.99, -.24, 1.86), .012, 'laiton', 6), [ball(q, -.24, 1.86, .07, 'cuivreP') for q in (.45, .99)], line((.72, -.24, 1.6), (.72, -.24, 2.02), .016, 'laiton', 6))
    S['block'] += [(7.2, 2.3, .6), (7.2, .3, .5), (7.2, -.6, .5)]
    # à gauche : un piano droit, une lunette d'astronomie devant
    with G.at(-XW, 0, 0, rz=pi/2):
        mur_e(19); D.applique(-1.35, 2.75, -.1, 40); D.applique(2.15, 2.75, -.1, 40); tableau(.4, 3.0, 2.0, 1.3, 'lv_paysage')
        with G.at(-2.75, -.05, 0):
            bx(-.95, .95, -.42, 0, .1, 1.62, 'acajou', .03); bx(-1.02, 1.02, -.5, 0, 1.6, 1.7, 'acajou', .03); bx(-.95, .95, -.8, -.38, .88, 1.0, 'acajou', .03); bx(-.86, .86, -.78, -.52, 1.0, 1.03, 'ivoireT', .004); [bx(-.86+k*.0573*1.0+.036, -.86+k*.0573+.066, -.66, -.52, 1.03, 1.055, 'black', .004) for k in range(30) if k % 7 not in (2, 6)]; bx(-.86, .86, -.52, -.44, 1.0, 1.1, 'vR', .01); [lathe(q*.86, -.7, 0, [(.05, 0), (.07, .1), (.04, .3), (.07, .7), (.06, .88)], 'acajou', 12) for q in (-1, 1)]; [bx(q*.45-.36, q*.45+.36, -.45, -.41, 1.16, 1.54, 'noyer', .015) for q in (-1, 1)]; bx(-.3, .3, -.5, -.44, 1.14, 1.5, 'paper', .005)
            [(tube([(q*.68, -.44, 1.36), (q*.68, -.6, 1.33), (q*.68, -.62, 1.42)], .014, 'laiton', 6), D.bougie(q*.68, -.62, 1.42, .14, 6)) for q in (-1, 1)]; lathe(0, -1.25, 0, [(.24, 0), (.2, .05), (.05, .1), (.045, .46), (.2, .5)], 'acajou', 20); lathe(0, -1.25, .5, [(.23, 0), (.24, .05), (.2, .1), (0, .12)], 'vR', 22); [ball(q, -.3, 1.8, .001, 'or_') for q in ()]; pendule_c(0, -.24, 1.7, .8)
    S['block'] += [(-7.3, -2.75+q, .55) for q in (-.7, 0, .7)]+[(-6.5, -2.75, .4)]
    with G.at(2.85, 3.7, 0): [line((.42*math.cos(a), .42*math.sin(a), 0), (.05*math.cos(a), .05*math.sin(a), 1.35), .028, 'acajou', 8) for a in (.5, 2.6, 4.7)]; lathe(0, 0, 1.33, [(.07, 0), (.05, .1)], 'laiton', 14); u = np.array([-.42, .52, .30]); u /= np.linalg.norm(u); o = np.array([0, 0, 1.5]); tube([o-u*.55, o-u*.2, o-u*.19, o+u*.5, o+u*.51, o+u*.66], [.045, .045, .062, .062, .078, .078], 'laiton', 18); line(o-u*.68, o-u*.55, .03, 'cireP', 12)
    S['block'].append((2.85, 3.7, .55))
    suspend = lambda x, y, z, nm, E: (line((x, y, H-.02), (x, y, z+.42), .014, 'laiton', 6), lathe(x, y, z+.06, [(.05, 0), (.34, .0), (.3, .06), (.1, .2), (.06, .3)], 'ivoireT', 32, cap=False), lathe(x, y, z+.055, [(.33, 0), (.355, .015), (.33, .03)], 'laiton', 32, cap=False), globe_op(x, y, z-.12, .13, nm), lamp_light(x, y, z-.25, nm, E, (1, .74, .44), .4))
    suspend(-1.7, .3, 3.55, 'L1', 330); suspend(4.9, -.9, 3.55, 'L1', 330)
    S['walk'] += [[(-5.0, -5.0, 0), (5.0, -5.0, 0), (7.5, .2, 0), (7.5, 4.6, 0), (-7.5, 4.6, 0), (-7.5, .2, 0)]]
    S['pts'].update(start=[0, -4.0, 0], eiffel=[3.3, -1.6, 0], fenetre=[1.05, 4.2, 0], phono=[6.5, 1.6, 0], maquette=[5.6, -1.9, 0])
    go('eif_b', dict(pos=(0, -11.9, 4.6), look=(0, 1.5, 1.72), fov=42), ['L0', 'L1'], fog=('#c8843e', 14, 30, .06))
