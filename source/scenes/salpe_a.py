from hopital import *
# La Salpêtrière, le hall d'accueil (1881) : plancher ciré, guichet des admissions, bancs d'attente, grand escalier vers les salles
reset(45); std(); lampmat(); mats(); S = G.sem
nuit_h()
arealight(0, -10, 12, 16, 380, (1, .86, .7), (0, -2, 0)); arealight(0, 4, 10, 14, 260, (1, .8, .6), (0, 4, 0))
M('platre', '#efe4cc', '#d6c8a8', scale=4, bump=.15, var=.15, rough=.8); M('chene', '#8a5a34', '#5e3a20', scale=6, bump=.3, var=.25, rough=.55)
mats_h(); M('noyer', '#6a4428', '#432816'); RR = random.Random(7)
# le sol et les murs
M('marbreN', '#3a3430', '#241e1a', scale=3, bump=.1, var=.2, rough=.25); M('marbreB', '#ece4d4', '#cfc4b0', scale=3, bump=.1, var=.15, rough=.25)
bx(-30, 30, -14, 20, -.4, -.02, 'joint')
hongrie(-9.5, 9.5, -14, 9.2)
WX = 9.5
M('cheneC', '#a6784a', '#7e5532', scale=6, bump=.25, var=.12, rough=.5); M('acajou', '#5c2c1a', '#3a170c', scale=5, bump=.15, var=.12, rough=.28)
marbre('marbreV', '#4f8a72', '#2c5a48', '#a8d0b8', .2); M('moulure', '#f6eedc', '#ddd0b4', scale=4, bump=.1, var=.08, rough=.75); M('doreA', '#e2b04a', '#8a5a1a', metal=1, rough=.3, scale=2, bump=.1, var=.15)
def lambris(L, h=1.62):
    """lambris de chêne à panneaux moulurés : plinthe, montants, panneaux en relief, cimaise (local : x le long du mur, -y vers la pièce)"""
    bx(-L/2, L/2, -.13, 0, 0, .22, 'chene', .02); bx(-L/2, L/2, -.07, 0, .22, h, 'chene', .01)
    n = max(1, round(L/1.05)); w = L/n
    for k in range(n):
        x0 = -L/2+k*w; x1 = x0+w
        bx(x0+.1, x1-.1, -.1, -.07, .34, h-.2, 'chene', .01); bx(x0+.16, x1-.16, -.115, -.1, .4, h-.26, 'cheneC', .015)
        bx(x0+.24, x1-.24, -.125, -.115, .48, h-.34, 'cheneC', .01)
    bx(-L/2, L/2, -.15, 0, h, h+.07, 'chene', .02); bx(-L/2, L/2, -.11, 0, h+.07, h+.12, 'cheneC', .01)
def cadre_moulure(x0, x1, z0, z1, d=-.03):
    """panneau mouluré de plâtre sur le mur (local, -y vers la pièce)"""
    for (a, b, c, e) in ((x0, x1, z0, z0+.08), (x0, x1, z1-.08, z1), (x0, x0+.08, z0, z1), (x1-.08, x1, z0, z1)): bx(a, b, d-.05, 0, c, e, 'moulure', .015)
# les deux longs murs : lambris de chêne, hautes fenêtres sur la nuit, pilastres à chapiteaux dorés, corniche, galerie de petites fenêtres
for s in (-1, 1):
    with G.at(s*WX, -1.4, 0, rz=-s*pi/2):
        bx(-14, 14, 0, .6, 0, 11.2, 'mur_h', .03); bx(-14, 14, -.012, 0, 1.75, 2.0, 'mur_v', .002)
        corniche(24, 7.5); bx(-12.6, 12.6, -.3, .05, 11.0, 11.25, 'stone', .04); bx(-12.6, 12.6, -.36, .05, 11.25, 11.4, 'or_', .03)
    for y0, y1 in ((-14.5, -10.6), (-10.0, -6.05), (-5.45, -1.55), (-.95, 2.95), (3.55, 7.45), (8.05, 9.2)):
        with G.at(s*(WX-.02), (y0+y1)/2, 0, rz=-s*pi/2): lambris(y1-y0)
    for y in (-12.4, -8, -3.5, 1.0, 5.5):
        with G.at(s*WX, y, 0, rz=-s*pi/2):
            fen_nuit(0, 2.35, 1.6, 4.1, 'stone', 'velours', lune=(y == 1.0 and s > 0)); fen_nuit(0, 8.55, 1.2, 1.7, 'stone')
            cadre_moulure(-1.85, 1.85, 8.3, 10.7) if False else [bx(q*1.35-.02, q*1.35+.02, -.05, 0, 8.4, 10.6, 'or_', .008) for q in (-1, 1)]
    for y in (-10.3, -5.75, -1.25, 3.25, 7.75):
        with G.at(s*WX, y, 0, rz=-s*pi/2):
            bx(-.42, .42, -.5, 0, 0, .7, 'stone', .04); bx(-.36, .36, -.44, 0, .7, .82, 'or_', .03); bx(-.3, .3, -.36, 0, .8, 6.6, 'marbreV', .03)
            bx(-.36, .36, -.44, 0, 6.6, 6.72, 'or_', .03); [lathe(q*.2, -.3, 6.7, [(.1, 0), (.17, .3), (.2, .5)], 'or_', 12) for q in (-1, 0, 1)]; bx(-.44, .44, -.54, 0, 7.2, 7.44, 'stone', .04); bx(-.26, .26, -.24, 0, 8.0, 11.0, 'stone', .03)
with G.at(0, 9.2, 0):
    bx(-10, 10, 0, .8, 0, 11.6, 'mur_h', .03); corniche(19, 7.5); bx(-9.5, 9.5, -.3, .05, 11.0, 11.25, 'stone', .04); bx(-9.5, 9.5, -.36, .05, 11.25, 11.4, 'or_', .03)
    # au-dessus de la corniche : la grande fenêtre en demi-lune et l'inscription de l'hôpital
    D_ = lambda r, z=8.35: [(r*math.cos(t), z+r*math.sin(t)) for t in np.linspace(0, pi, 33)]
    plate(D_(2.4), -.05, -.03, 'win'); [tube([(r*math.cos(t), -.1, 8.35+r*math.sin(t)) for t in np.linspace(0, pi, 33)], e, m, 8) for r, e, m in ((2.52, .15, 'stone'), (2.36, .05, 'boisBl'), (1.3, .035, 'boisBl'), (2.72, .05, 'or_'))]; bx(-2.7, 2.7, -.24, 0, 8.2, 8.36, 'stone', .03); [line((0, -.09, 8.35), (2.36*math.cos(t), -.09, 8.35+2.36*math.sin(t)), .03, 'boisBl', 6) for t in np.linspace(0, pi, 9)[1:-1]]
    for s in (-1, 1): fen_nuit(s*6.2, 8.55, 1.2, 1.7, 'stone'); [bx(s*6.2+q*1.5-.02, s*6.2+q*1.5+.02, -.05, 0, 8.4, 10.6, 'or_', .008) for q in (-1, 1)]
for cx, L in ((-6.15, 6.1), (6.15, 6.1)):
    with G.at(cx, 9.18, 0): lambris(L); cadre_moulure(-L/2+.4, L/2-.4, 2.3, 7.0)
# le grand escalier du fond, vers les salles des malades
stairs(-2.8, 2.8, 2.6, 0, 10, .26, .42, 'stone')
bx(-2.8, 2.8, 6.8, 9.0, 0, 2.6, 'stone', .02)
for s in (-1, 1):
    bx(min(s*2.8, s*3.1), max(s*2.8, s*3.1), 2.4, 9.0, 0, 2.7, 'stone', .03)
    railing([(s*2.95, 2.4, .9), (s*2.95, 6.8, 3.5), (s*2.95, 9.0, 3.5)], .9, 'ironG', .14, .014); ball(s*2.95, 2.4, 1.9, .12, 'brass')
with G.at(0, 9.05, 2.6):
    door(0, 2.4, 3.4, 'woodR', 'stone', True, 0, 0)
    bx(-2.0, 2.0, -.1, 0, 3.72, 4.4, 'or_', .02); bx(-1.93, 1.93, -.12, 0, 3.79, 4.33, 'faBl', .015); Glow('ens_or', '#ffc860', 1.4, .1, '#ffe0a0'); text('SALLES DES MALADES', 0, -.135, 4.06, .27, 'ens_or')
with G.at(0, 9.1, 7.0, rx=0): bx(-.05, .05, -.1, 0, -.6, .6, 'chene', .01); bx(-.35, .35, -.1, 0, .15, .25, 'chene', .01)
horloge_belle(-6.5, 9.05, 5.6, .7, 'chene'); horloge_belle(6.5, 9.05, 5.6, .7, 'chene') if False else None
bx(5.2, 8.4, 9.06, 9.12, 3.0, 5.0, 'chene', .02); bx(5.35, 8.25, 9.05, 9.08, 3.15, 4.85, 'liege', .01) if 'liege' in MATS else bx(5.35, 8.25, 9.05, 9.08, 3.15, 4.85, 'paper', .01)
text('VISITES', 6.8, 9.03, 4.55, .2, 'black'); text('le jeudi et le dimanche', 6.8, 9.03, 4.2, .12, 'black'); text('de midi à deux heures', 6.8, 9.03, 3.95, .12, 'black')
# le guichet des admissions, à gauche : grand comptoir de chêne à panneaux moulurés, dessus d'acajou ciré,
# colonnettes tournées, entablement avec l'enseigne dorée, horloge au fronton, casiers à dossiers au fond
with G.at(-6.2, -1.2, 0):
    bx(-2.72, 2.72, -.66, -.5, 0, .2, 'acajou', .02)
    for x in np.linspace(-2.6, 2.6, 6): bx(x-.08, x+.08, -.62, -.5, .2, 1.0, 'chene', .02); lathe(x, -.64, .82, [(.0, 0), (.06, .02), (.07, .1), (.05, .16)], 'cheneC', 10)
    for x0, x1 in zip(np.linspace(-2.6, 2.6, 6)[:-1], np.linspace(-2.6, 2.6, 6)[1:]):
        bx(x0+.08, x1-.08, -.56, -.5, .2, 1.0, 'chene', .01); bx(x0+.16, x1-.16, -.58, -.56, .3, .9, 'cheneC', .01); bx(x0+.24, x1-.24, -.595, -.58, .38, .82, 'cheneC', .01)
        cx_ = (x0+x1)/2; ball(cx_, -.6, .6, .05, 'doreA', (1, .4, 1))
    for s_ in (-1, 1):
        bx(min(s_*2.6, s_*2.45), max(s_*2.6, s_*2.45), -.55, 1.6, 0, 1.0, 'chene', .03)
        for y0 in (-.3, .65): bx(min(s_*2.62, s_*2.61), max(s_*2.62, s_*2.61)+.02, y0, y0+.75, .3, .85, 'cheneC', .01)
    bx(-2.82, 2.82, -.78, .2, 1.0, 1.08, 'acajou', .03); bx(-2.84, 2.84, -.8, -.72, .94, 1.0, 'cheneC', .02)
    for s_ in (-1, 1): bx(min(s_*2.84, s_*2.4), max(s_*2.84, s_*2.4), -.8, 1.75, 1.0, 1.08, 'acajou', .03)
    # petite galerie de laiton sur le comptoir
    line((-2.7, -.7, 1.3), (2.7, -.7, 1.3), .012, 'brass', 6)
    for x in np.arange(-2.7, 2.71, .45): line((x, -.7, 1.08), (x, -.7, 1.3), .01, 'brass', 5)
    # colonnettes et entablement (laissent bien voir l'employée)
    for x in (-2.62, -1.1, 1.1, 2.62):
        lathe(x, -.45, 1.08, [(.09, 0), (.09, .06), (.055, .12), (.045, 1.3), (.06, 1.36), (.085, 1.5)], 'chene', 14)
    bx(-2.8, 2.8, -.62, -.28, 2.58, 2.7, 'chene', .02); bx(-2.78, 2.78, -.6, -.3, 2.7, 3.12, 'acajou', .02)
    bx(-2.86, 2.86, -.66, -.22, 3.12, 3.2, 'cheneC', .02); bx(-2.9, 2.9, -.68, -.18, 3.2, 3.27, 'chene', .02)
    for x in np.arange(-2.7, 2.71, .2): bx(x, x+.1, -.64, -.6, 3.05, 3.12, 'cheneC', .003)
    bx(-2.2, 2.2, -.62, -.6, 2.76, 3.06, 'cadranE', .01); bx(-2.26, 2.26, -.615, -.6, 2.72, 3.1, 'doreA', .01); text('ACCUEIL · ADMISSIONS', 0, -.63, 2.91, .2, 'black')
    # fronton cintré et son horloge
    bx(-.85, .85, -.5, -.3, 3.3, 3.42, 'chene', .02); lathe(0, -.4, 3.3, [(.82, 0), (.82, .08)], 'chene', 32, cap=True) if False else None
    horloge_belle(0, -.42, 3.95, .42, 'chene')
    # le mur du fond du bureau : lambris, casiers à dossiers, registres
    bx(-2.6, 2.6, 1.9, 2.0, 0, 3.0, 'chene', .02); bx(-2.5, 2.5, 1.86, 1.9, .2, 1.0, 'cheneC', .01)
    bx(-2.45, 2.45, 1.6, 1.86, 1.1, 2.9, 'chene', .02)
    for i in range(4):
        bx(-2.45, 2.45, 1.6, 1.86, 1.14+i*.44, 1.17+i*.44, 'cheneC', .005)
        for j in range(9):
            x = -2.3+j*.53; bx(x-.02, x, 1.6, 1.86, 1.17+i*.44, 1.58+i*.44, 'cheneC', .003)
            for k in range(RR.randint(1, 4)): bx(x+.04+k*.1, x+.12+k*.1, 1.66, 1.84, 1.18+i*.44, 1.18+i*.44+RR.uniform(.22, .36), RR.choice(['paper', 'paper', 'clothR', 'clothB', 'woodL']), .005)
    bx(-.9, -.1, -.5, .0, 1.08, 1.14, 'paper', .005); bx(-.88, -.12, -.48, -.02, 1.14, 1.15, 'clothW', .002); ball(.6, -.35, 1.12, .07, 'brass'); cyl(.6, -.35, 1.08, .05, .03, 'brass', 12)
    for k in range(3): bx(-2.3+k*.06, -2.0+k*.06, -.4, -.05, 1.08+k*.06, 1.14+k*.06, RR.choice(['clothR', 'woodR', 'clothB']), .01)
    lampe_huile(1.9, -.2, 1.08, 'L0', 120)
S['block'] += [(-6.2+x, -1.6, .55) for x in (-2.2, -1.1, 0, 1.1, 2.2)] + [(-8.6, -.4, .55), (-3.8, -.4, .55)]
# les bancs d'attente de chêne ciré, à droite
for y in (-6.6, -4.2, -1.8):
    with G.at(8.62, y, 0, rz=-pi/2):
        bx(-1.05, 1.05, -.5, .1, .42, .5, 'chene', .02); [bx(-1.05, 1.05, .1, .15, .62+k*.17, .74+k*.17, 'cheneC', .02) for k in range(3)]; bx(-1.1, 1.1, .08, .18, 1.16, 1.24, 'chene', .03)
        for q in (-1, 1): bx(q*1.05-.05, q*1.05+.05, -.5, .16, 0, .74, 'chene', .03); bx(q*1.05-.07, q*1.05+.07, -.54, .16, .74, .8, 'cheneC', .02); lathe(q*1.05, .13, 1.24, [(.05, 0), (.07, .05), (.03, .1), (0, .14)], 'laiton', 12)
    S['pts']['banc%d' % ((y+6.6)/2.4+.5)] = [8.7, y, 0]; S['block'] += [(8.7, y+q, .55) for q in (-.7, 0, .7)]
with G.at(5.0, 1.4, 0):   # le fauteuil roulant d'osier, grandes roues de bois
    for s in (-1, 1): roue(s*.33, 0, .38, .38, 'woodR', 12)
    roue(0, -.62, .1, .1, 'iron', 6); bx(-.28, .28, -.45, .2, .42, .5, 'osier' if 'osier' in MATS else 'woodL', .02); bx(-.28, .28, .14, .22, .5, 1.05, 'woodL', .02); bx(-.22, .22, -.62, -.5, .1, .14, 'woodR', .01)
    for s in (-1, 1): line((s*.3, .2, 1.05), (s*.3, .45, 1.1), .018, 'chene', 5); line((s*.3, -.4, .65), (s*.3, .1, .65), .018, 'chene', 5)
S['block'] += [(5.0, 1.4, .6)]
with G.at(-8.6, 4.4, 0, rz=pi/2):  # une civière roulante
    bx(-1, 1, -.35, .35, .6, .7, 'clothW', .03); [line((x, y, .1), (x, y, .6), .02, 'ironG', 4) for x in (-.9, .9) for y in (-.3, .3)]; [roue(x, y, .1, .1, 'iron', 5) for x in (-.9, .9) for y in (-.3, .3)]
S['block'] += [(-8.6, 4.4, .6), (-8.6, 3.6, .6), (-8.6, 5.2, .6)]
for x, y in ((-8.5, -9.6), (8.5, -9.6), (-4, 8.4)):
    lathe(x, y, 0, [(.3, 0), (.36, .1), (.42, .55), (.48, .6), (.46, .68)], 'faBl', 24); lathe(x, y, .5, [(.43, 0), (.45, .03), (.43, .06)], 'or_', 24, cap=False)
    for k in range(13):   # un palmier kentia
        a = k*2.4; L_ = RR.uniform(.7, 1.1); P = [(x+L_*t*math.cos(a), y+L_*t*math.sin(a), .65+1.5*t*(1.35-t*.75)) for t in np.linspace(0, 1, 9)]; tube(P, .014, 'leaf', 5)
        for t, p in list(zip(np.linspace(0, 1, 9), P))[2:]:
            for q in (-1, 1): l = .42*math.sin(pi*min(1, t*.8+.12)); d_ = a+q*1.0; b_ = (p[0]+l*math.cos(d_), p[1]+l*math.sin(d_), p[2]-.14); n_ = (.035*math.cos(a), .035*math.sin(a)); G.add([(p[0]-n_[0], p[1]-n_[1], p[2]), (p[0]+n_[0], p[1]+n_[1], p[2]), b_], [np.array([[0, 1, 2], [2, 1, 0]])], 'leaf')
    S['block'].append((x, y, .55))
couronne_gaz(-4.7, -5.2, 5.4, 11.4, 'L1', 1.05, 8, 620); couronne_gaz(4.7, -5.2, 5.4, 11.4, 'L2', 1.05, 8, 620); couronne_gaz(-5.4, 4.6, 5.7, 11.4, None, .8, 6, 300); couronne_gaz(5.4, 4.6, 5.7, 11.4, None, .8, 6, 300)
# le poêle, l'armoire à pharmacie, la comtoise, la statue du docteur, le chariot de linge
matieres_h(); M('acajouF', '#3a170c', '#241008', scale=5, bump=.1, var=.1, rough=.3); M('fondN', '#241a14', '#140e0a', rough=.7); M('bronzeD', '#6a5434', '#3a2c18', metal=.75, rough=.34, scale=2, bump=.12, var=.12)
poele(8.3, 2.6, 1.15, 7.4); S['block'].append((8.3, 2.6, .8))
with G.at(6.4, 9.0, 0): pass
with G.at(9.3, 5.6, 0, rz=-pi/2): vitrine(2.6, 3.2)
S['block'] += [(8.9, 4.8, .6), (8.9, 5.6, .6), (8.9, 6.4, .6)]
comtoise(-8.95, -7.9, rz=pi/2, s=1.15); S['block'].append((-8.95, -7.9, .5))
with G.at(4.6, 7.9, 0):   # le buste du docteur sur sa colonne
    lathe(0, 0, 0, [(.42, 0), (.42, .12), (.32, .2), (.3, 1.25), (.38, 1.34), (.4, 1.44)], 'marbreV', 28); lathe(0, 0, 1.44, [(.16, 0), (.14, .1), (.34, .32), (.36, .46), (.12, .58), (.1, .66)], 'bronzeD', 24); ball(0, -.02, 2.26, .17, 'bronzeD', (.9, 1, 1.2)); ball(0, -.14, 2.14, .09, 'bronzeD', (1, .8, 1.2)); [ball(q*.15, .02, 2.34, .07, 'bronzeD') for q in (-1, 1)]
S['block'].append((4.6, 7.9, .5))
# la belle lumière du soir : appliques à gaz sur les pilastres, tapis d'escalier, portraits de médecins, statue de bronze, horloge
LAMPE[0] = 1.3
for s_ in (-1, 1):
    for y in (-10.3, -5.75, -1.25, 3.25, 7.75):
        with G.at(s_*(WX-.36), y, 0, rz=-s_*pi/2): D.applique(0, 3.3, -.04, 80)
for i in range(10): bx(-1.0, 1.0, 2.6+i*.42-.01, 2.6+i*.42+.48, (i+1)*.26+.0, (i+1)*.26+.022, 'velours', .006); bx(-1.0, 1.0, 2.6+i*.42-.02, 2.6+i*.42, i*.26, (i+1)*.26+.02, 'velours', .004); line((-1.0, 2.6+i*.42-.03, i*.26+.05), (1.0, 2.6+i*.42-.03, i*.26+.05), .012, 'brass', 6)
bx(-1.0, 1.0, -9.6, 2.55, 0, .02, 'velours', .004); [bx(q*.92-.03, q*.92+.03, -9.6, 2.55, .018, .024, 'dore', .001) for q in (-1, 1)]
with G.at(0, 9.1, 0): tableau(-7.75, 3.9, 1.5, 1.1, 'pt11'); tableau(-4.75, 3.9, 1.5, 1.1, 'pt08')
for s_ in (-1, 1): lathe(s_*2.95, 2.35, 0, [(.34, 0), (.34, .3), (.26, .36)], 'stone', 20)
S['walk'] += [[(-9.0, -11.5, 0), (9.0, -11.5, 0), (9.0, 2.4, 0), (-9.0, 2.4, 0)], [(-2.6, 2.4, 0), (2.6, 2.4, 0), (2.6, 3.4, 0), (-2.6, 3.4, 0)]]
S['pts'].update(start=[0, -8, 0], guichet=[-6.2, -.6, 0], escalier=[0, 3.0, 0], fauteuil=[5.0, 1.4, 0])
go('salpe_a', dict(pos=(0, -21.5, 12.6), look=(0, 3.4, 1.0), fov=44), ['L0', 'L1', 'L2'], fog=('#9a8ca8', 24, 110, .5))
