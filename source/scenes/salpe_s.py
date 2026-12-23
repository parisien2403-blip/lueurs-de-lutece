from hopital import *
# La Salpêtrière, la salle Sainte-Marthe : dix lits de fer blanc, rideaux, hautes fenêtres, poêle, bureau de la sœur au fond
reset(46); std(); lampmat(); mats(); S = G.sem
nuit_h()
arealight(0, -8, 10, 14, 300, (1, .86, .7), (0, 0, 0)); arealight(0, 8, 10, 14, 240, (1, .8, .6), (0, 8, 0))
M('platre', '#efe6d0', '#d8ccb0', scale=4, bump=.15, var=.15, rough=.8); M('chene', '#8a5a34', '#5e3a20', scale=6, bump=.3, var=.25, rough=.55)
M('tole_b', '#e8e4dc', '#c8c2b6', scale=3, bump=.05, var=.05, rough=.45, metal=.2); M('drap', '#fbf8f0', '#e4ddd0', scale=3, bump=.35, var=.06, rough=.9); M('couverture', '#c8cbd4', '#a4a8b4', scale=7, bump=.45, var=.12, rough=.95)
M('rideau', '#e8ead8', '#c8ccb4', scale=3, bump=.3, var=.08, rough=.9)
RR = random.Random(3)
mats_h(); M('acajou', '#5c2c1a', '#3a170c'); M('noyer', '#6a4428', '#432816'); M('marbreB', '#ece4d4', '#cfc4b0'); M('couvB', '#4a6690', '#34496c', scale=7, bump=.45, var=.1, rough=.95); M('couvR', '#9a4440', '#70302c', scale=7, bump=.45, var=.1, rough=.95)
hongrie(-6.4, 6.4, -13, 14.2)
YL = (-6.6, -2.4, 1.8, 6.0, 10.2)
for s in (-1, 1):
    with G.at(s*6.4, 1, 0, rz=-s*pi/2):
        bx(-15, 15, 0, .7, 0, 10.6, 'mur_h', .03); faience(28, 1.65); bx(-14, 14, -.012, 0, 1.72, 2.05, 'mur_v', .002); corniche(28, 7.0); bx(-14, 14, -.25, .05, 10.4, 10.7, 'stone', .04); bx(-14, 14, -.3, .05, 10.7, 10.82, 'or_', .03)
    for k, y in enumerate((-10.8,)+YL):
        with G.at(s*6.4, y+.2, 0, rz=-s*pi/2):
            fen_nuit(0, 2.7, 1.5, 3.6, 'stone', 'linG', lune=(k == 3 and s < 0)); tube([(.62*math.cos(t), -.08, 8.9+.62*math.sin(t)) for t in np.linspace(0, 2*pi, 33)], .13, 'stone', 8); plate([(.6*math.cos(t), 8.9+.6*math.sin(t)) for t in np.linspace(0, 2*pi, 33)[:-1]], -.04, -.02, 'win'); [line((.58*math.cos(a), -.07, 8.9+.58*math.sin(a)), (-.58*math.cos(a), -.07, 8.9-.58*math.sin(a)), .025, 'boisBl', 6) for a in (0, pi/4, pi/2, 3*pi/4)]
    for y in (-8.7, -4.5, -.3, 3.9, 8.1, 12.2):   # colonnettes et consoles sous la corniche
        with G.at(s*6.4, y, 0, rz=-s*pi/2): bx(-.22, .22, -.16, 0, 1.72, 7.0, 'stone', .03); bx(-.3, .3, -.3, 0, 6.6, 7.0, 'stone', .04); bx(-.26, .26, -.24, 0, 6.48, 6.6, 'or_', .02); bx(-.2, .2, -.14, 0, 7.5, 10.4, 'stone', .03)
with G.at(0, 14.2, 0):
    bx(-7.2, 7.2, 0, .8, 0, 10.6, 'mur_h', .03); faience(12.8, 1.65); bx(-6.4, 6.4, -.012, 0, 1.72, 2.05, 'mur_v', .002); corniche(12.8, 7.0); bx(-6.4, 6.4, -.25, .05, 10.4, 10.7, 'stone', .04); bx(-6.4, 6.4, -.3, .05, 10.7, 10.82, 'or_', .03)
    # la niche de sainte Marthe, ses cierges et ses fleurs ; le grand vitrail bleu au-dessus
    plate(arch(1.7, 3.5, n=16, x=0, z=2.6), -.02, 0, 'faBl'); ring(1.7, 3.5, .24, -.26, .03, 'stone', 0, 2.6, n=16); ring(1.7, 3.5, .07, -.32, -.2, 'or_', 0, 2.6, n=16); bx(-1.1, 1.1, -.6, 0, 2.35, 2.6, 'stone', .05); bx(-.8, .8, -.45, 0, 2.1, 2.35, 'stone', .05)
    lathe(0, -.3, 2.6, [(.36, 0), (.33, .1), (.3, .6), (.22, 1.25), (.27, 1.55), (.24, 1.7), (.09, 1.84)], 'tole_b', 28); ball(0, -.32, 4.6, .16, 'ivoire', (.9, 1, 1.15)); lathe(0, -.26, 4.36, [(.26, 0), (.24, .25), (.19, .42), (0, .52)], 'faBl', 24); ball(0, -.36, 4.58, .135, 'ivoire', (.9, 1, 1.15)); tube([(.5*.0+.3*math.cos(t), -.12, 4.66+.3*math.sin(t)) for t in np.linspace(0, 2*pi, 25)], .022, 'or_', 6); [tube([(q*.24, -.3, 4.1), (q*.24, -.5, 3.8), (0, -.58, 3.95)], .06, 'tole_b', 8) for q in (-1, 1)]
    for q in (-1, 1): [D.bougie(q*(.5+k*.18), -.42, 2.6, .34-k*.08, 10) for k in range(3)]; fleurs(q*.42, -.5, 2.6, 'flower' if q > 0 else 'flowerV', 1.3)
    lamp_light(0, -1.1, 3.4, None, 60, (1, .78, .5), .3)
    plate([(1.15*math.cos(t), 8.95+1.15*math.sin(t)) for t in np.linspace(0, 2*pi, 41)[:-1]], -.05, -.03, 'win'); [tube([(r*math.cos(t), -.09, 8.95+r*math.sin(t)) for t in np.linspace(0, 2*pi, 41)], e, m, 8) for r, e, m in ((1.22, .15, 'stone'), (1.4, .045, 'or_'), (.45, .04, 'boisBl'))]; [line((.45*math.cos(t), -.08, 8.95+.45*math.sin(t)), (1.1*math.cos(t), -.08, 8.95+1.1*math.sin(t)), .03, 'boisBl', 6) for t in np.arange(8)*pi/4]
    with G.at(-4.3, -.02, 0): vitrine(3.0, 3.5, 4)
    with G.at(4.3, -.02, 0): vitrine(3.0, 3.5, 4)
# les dix lits : tête contre le mur, pied vers l'allée ; drap blanc, couverture grise, oreiller ; fiche au pied du lit
LITS = []
for s in (-1, 1):
    for k, y in enumerate((-6.6, -2.4, 1.8, 6.0, 10.2)):
        xh, xf = s*6.1, s*2.85; x0, x1 = min(xh, xf), max(xh, xf)
        for yy in (y-.55, y+.55):
            line((xh, yy, 0), (xh, yy, 1.45), .035, 'tole_b', 10); line((xf, yy, 0), (xf, yy, 1.05), .035, 'tole_b', 10); ball(xh, yy, 1.5, .06, 'laiton'); ball(xf, yy, 1.1, .06, 'laiton')
        tube([(xh, y+.55*math.cos(t), 1.4+.26*math.sin(t)) for t in np.linspace(0, pi, 17)], .028, 'laiton', 8); line((xh, y-.55, .95), (xh, y+.55, .95), .02, 'tole_b', 5)
        for q in np.linspace(-.4, .4, 5): line((xh, y+q, .55), (xh, y+q, 1.4+.24*math.sqrt(max(0, 1-(q/.55)**2))), .014, 'tole_b', 6)
        line((xf, y-.55, .95), (xf, y+.55, .95), .03, 'tole_b', 6); line((xf, y-.55, .62), (xf, y+.55, .62), .02, 'tole_b', 5)
        for yy in (y-.55, y+.55): line((xh, yy, .42), (xf, yy, .42), .025, 'tole_b', 5)
        bx(x0+.05, x1-.05, y-.5, y+.5, .42, .6, 'drap', .06)
        with G.at(xh-s*.42, y, .62): lathe(0, 0, 0, [(.001, 0), (.3, 0), (.34, .06), (.3, .14), (.001, .16)], 'drap', 20) if False else bx(-.28, .28, -.4, .4, 0, .16, 'drap', .07)
        # la couverture couvre le corps jusqu'aux épaules (le visage reste sur l'oreiller)
        xc0, xc1 = (xf+s*.0, xh-s*.85); bx(min(xc0, xc1), max(xc0, xc1), y-.56, y+.56, .6, .98, ('couvB', 'couverture', 'couvR')[(k+(s > 0))%3], .14); [bx(xf+s*q-.05, xf+s*q+.05, y-.565, y+.565, .7, .986, 'lin', .02) for q in (.35, .55)]
        bx(min(xc1, xc1-s*.25), max(xc1, xc1-s*.25), y-.56, y+.56, .62, 1.0, 'drap', .1)
        # la fiche médicale accrochée au pied du lit
        bx(xf-s*.04-.005, xf-s*.04+.005, y-.18, y+.18, .98, 1.38, 'paper', .005); bx(min(xf-s*.05, xf-s*.03), max(xf-s*.05, xf-s*.03), y-.2, y+.2, 1.36, 1.4, 'tole_b', .004)
        # table de chevet, paravent un lit sur deux
        bx(xh-s*.15-.25, xh-s*.15+.25, y+.75, y+1.2, 0, .7, 'chene', .02) if False else bx(min(xh-s*.1, xh-s*.6), max(xh-s*.1, xh-s*.6), y+.75, y+1.25, 0, .75, 'chene', .02)
        if k % 2 == 0: paravent(xh-s*1.05, y-1.35, 0, 3)
        [lathe(xh-s*.45, y+.92, .75, [(.05, 0), (.055, .1), (.02, .16), (.025, .2)], ('verreA', 'verreV', 'verreB')[k%3], 12), lathe(xh-s*.4, y+1.12, .75, [(.04, 0), (.05, .1)], 'tole_b', 12)]; bx(min(xh-s*.06, xh-s*.64), max(xh-s*.06, xh-s*.64), y+.71, y+1.29, .75, .79, 'marbreB', .01); line((xh, y+.4, 0), (xh, y+.4, .1), .01, 'laiton', 4)
        S['block'] += [((xh+xf)/2+s*.5*q2, y, .6) for q2 in (-1, 0, 1)]
        LITS.append([round((xh+xf)/2, 2), y, s])
        S['pts']['lit%d' % len(LITS)] = [xh-s*.55, y, .62, s]; S['pts']['fiche%d' % len(LITS)] = [xf-s*.55, y, 0]
# le poêle de fonte au milieu de l'allée, le bureau de la sœur au fond, lampes suspendues
poele(0, 3.9, 1.0, 7.0); S['block'].append((0, 3.9, .75))
with G.at(0, 12.6, 0):
    bx(-1.4, 1.4, -.4, .4, 0, .8, 'acajou', .03); [bx(-1.3+k*.68, -.74+k*.68, -.43, -.4, .1, .7, 'noyer', .02) for k in range(4)]; [ball(-1.02+k*.68, -.45, .4, .035, 'laiton') for k in range(4)]; bx(-1.5, 1.5, -.48, .48, .8, .88, 'noyer', .02); bx(-1.3, 1.3, -.36, .36, .875, .885, 'faV', .002); [bx(-1.25, -.9, -.2, .15, .88+k*.06, .94+k*.06, ('clothR', 'clothB', 'woodL')[k], .01) for k in range(3)]; lathe(-.62, -.1, .88, [(.05, 0), (.06, .06), (.03, .08)], 'verreB', 12); bx(-.5, .2, -.2, .2, .86, .9, 'paper', .004)
    lampe_huile(.9, 0, .86, 'L0', 120); chair(0, .8, rz=0)
S['block'] += [(-1, 12.6, .6), (0, 12.6, .6), (1, 12.6, .6)]
couronne_gaz(0, -5.2, 9.3, 11.5, None, 1.0, 8, 200); lamp_light(0, -4.6, 5.4, 'L1', 420, (1, .74, .44), .5); lamp_light(0, 7.4, 5.4, 'L2', 420, (1, .74, .44), .5); lamp_light(0, 1.4, 5.8, None, 220, (1, .74, .44), .5)
# veilleuses à gaz entre les fenêtres, rideaux blancs, tapis de l'allée, fleurs et bougies sur les chevets, crucifix, armoire à pharmacie
M('lino', '#7a3a34', '#5a2622', scale=5, bump=.15, var=.12, rough=.7)
bx(-1.0, 1.0, -10.6, 11.2, 0, .02, 'lino', .004); [bx(q*.92-.025, q*.92+.025, -10.6, 11.2, .018, .024, 'dore', .001) for q in (-1, 1)]
for s_ in (-1, 1):
    for k_, y in enumerate((-8.7, -4.5, -.3, 3.9, 8.1, 12.2)):
        with G.at(s_*6.24, y, 0, rz=-s_*pi/2): D.applique(0, 2.9, -.04, 60)
    for y in (-6.6, -2.4, 1.8, 6.0, 10.2):
        fleurs(s_*5.86, y+1.0, .79, 'flower' if y > 0 else 'flowerV', 1.15)
S['walk'] += [[(-2.4, -10.5, 0), (2.4, -10.5, 0), (2.4, 11.8, 0), (-2.4, 11.8, 0)]]
S['pts'].update(start=[0, -8.6, 0])
go('salpe_s', dict(pos=(0, -17.5, 11.0), look=(0, 3.4, .2), fov=44), ['L0', 'L1', 'L2'], fog=('#9a8ca8', 24, 110, .5))
