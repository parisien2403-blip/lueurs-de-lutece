from riche import *; from mon import *; from far import *; import ens as E
from nuit89 import *
NAME = [a for a in sys.argv if a in ('rivoli', 'avenue', 'lepic', 'tertre', 'pont', 'pigalle', 'marais')][0]
reset(dict(rivoli=91, avenue=92, lepic=93, tertre=94, pont=95, pigalle=96, marais=97)[NAME]); std(); lampmat(); S = G.sem
CAM = dict(pos=(0, -21.5, 10.6), look=(0, 3.4, 3.3), fov=37); FOG = ('#8a7aa8', 34, 110, .5, 0)
def nuit(): sky('#1a2864', '#7266a4', '#f0a078', sun=(.55, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#d090a0', .8), cscale=1.5, hor=.17, stars=2); arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
def soir(): sky('#3d5cae', '#dc8a8c', '#ffb680', sun=(-.72, .36, .44), sunE=3.3, suncol=(1, .62, .36), strength=.52, clouds=('#ffc7a4', .85), cscale=1.6, hor=.2); arealight(0, -16, 12, 12, 420, (.6, .66, 1), (0, 2, 0))
RUE = [[(-10, -7.6, 0), (10, -7.6, 0), (10, 5.6, 0), (-10, 5.6, 0)]]
def immeuble(cx, w, fl, wall, sign, mat, aw=None, goods='bottle', doorx=None, y=6.9, balc=.6, plus=None):
    def gr():
        shop(0, w-.5, 2.5, mat, None if plus else sign, aw, doorx=doorx, goods=goods)
        if plus: plus()
    with G.at(cx, y, 0): house(w, 6, fl, wall, False, 'mansard', 'slate', 2.6, gh=3.25, shut=None, dorm=max(2, int(w/2.6)), jetty=0, balc=balc, chim=2, ground=gr)

if NAME == 'rivoli':
    nuit(); sol_rue()
    for x0, x1 in ((-25, -2.6), (2.6, 25)):
        with G.at((x0+x1)/2, 6.9, 0): arcades_rivoli(x1-x0, 8, seed=int(x0), sauf=(1,) if x0 > 0 else ())
    with G.at(0, 6.9, 0):  # le guichet vers la cour du Louvre
        ring(4.2, 6.3, .5, -.35, 5.2, 'stone', 0, 0, n=14); bx(-2.6, 2.6, -.1, 5, 6.55, 9.2, 'lime', .05); bx(-2.9, 2.9, -.45, .1, 9.2, 9.6, 'stone', .06); plate([(-2.9, 9.6), (2.9, 9.6), (0, 11.3)], -.4, .2, 'lime')
        Glow('cad', '#fff0c0', 3, 0); plate([(.62*math.cos(a), 7.9+.62*math.sin(a)) for a in np.linspace(0, 2*pi, 25)[:-1]], -.2, -.1, 'stone'); plate([(.5*math.cos(a), 7.9+.5*math.sin(a)) for a in np.linspace(0, 2*pi, 25)[:-1]], -.24, -.2, 'cad'); __import__('inter').matieres_h(); __import__('deco').mats(); __import__('inter').cadran(0, -.25, 7.9, .5, 'dore')
        for s in (-1, 1): statue(s*2.35, -.5, 0, .8, 'lime', False); wall_lantern(s*1.95, 3.2, 1.0, 'iron', None, 50)
    paving(-16, 16, 12.2, 38.6, 0, 1.3, .9, 'stone'); paving(-2.1, 2.1, 6.9, 12.2, 0, 1.2, .9, 'stone'); bx(-40, 40, 7, 60, -.4, -.11, 'joint'); _mn = __import__('mon'); _mn.pyramide = _mn.pyramidion = _mn.bassin_tri = lambda *a, **k: None; cour_louvre(30.5); lamppost(-1.5, 16, 0, 3.3, None, 420); lamppost(1.7, 23, 0, 3.3, None, 420)   # la place du Palais-Royal, derrière le passage
    lamppost(-6.4, 3.4, 0, 3.3, 'L0', 600); lamppost(4.9, 3.4, 0, 3.3, 'L1', 600); lamppost(-2.6, -6.9, 0, 3.3, 'L2', 600)
    for x in (-14, 14): lamppost(x, 3.4, 0, 3.3, None, 500)
    morris(4.2, -6.9); bench(-3.9, 4.9, pi); bench(9.4, 4.9, pi)
    # le commissariat, sous les arcades de droite : porte, plaque et lanterne bleue
    with G.at(6.8, 6.9, 0):
        E.bandeau('b_comm', 0, -.25, 3.45, .37); E.potence_plat('p_comm', 1.97, -.25, 3.42, .76, mur_gauche=False)
        Glow('bleuP', '#7ab4ff', 26, .2)
        with G.at(0, 4.0, 0):  # la porte du commissariat au fond de la galerie, ses deux lanternes bleues
            bx(-1.0, 1.0, -.14, 0, 0, 2.85, 'woodB', .03); bx(-.75, .75, -.18, -.12, 0, 2.4, 'woodB', .02); bx(-.03, .03, -.2, -.17, 0, 2.35, 'iron', .005); [ball(s*.22, -.21, 1.2, .04, 'brass') for s in (-1, 1)]
            bx(-.6, .6, -.2, -.16, 2.45, 2.75, 'clothB', .01)
            for s in (-1, 1): line((s*1.2, -.1, 2.4), (s*1.2, -.5, 2.4), .025, 'iron'); lathe(s*1.2, -.5, 2.0, [(.07, 0), (.16, .1), (.17, .38), (.08, .48)], 'iron', 10); ball(s*1.2, -.5, 2.23, .11, 'bleuP')
    S['pts']['commissariat'] = [6.8, 10.1, 0]
    # grille et jardin côté caméra
    railing([(-25, -9.6, 0), (25, -9.6, 0)], 1.3, 'ironG', .22, .02)
    for x in (-12, -4, 4, 12): bush(x, -11, .6, 1.2, 'leaf', s=(1.6, 1, .6), fl='flower' if x % 8 else 'flowerV')
    S['walk'] += RUE+[[(-1.7, 5.6, 0), (1.7, 5.6, 0), (1.7, 11, 0), (-1.7, 11, 0)]]; S['pts'].update(fond=[0, 9.8, 0])
elif NAME == 'avenue':
    nuit(); sol_rue(); G1, G2 = .9, 5.3
    immeuble(-20.3, 9, 5, 'lime', 'CHAPELLERIE LUNE', 'woodP', goods='bottle'); immeuble(-11.3, 8.6, 4, 'plasterD', 'CAFÉ DU GRAND BAL', 'woodR', (1.3, .5), doorx=2.6, plus=lambda: (E.bandeau('b_cafe', 0, -.295, 2.49, .56), E.potence('p_cafe', -3.7, -.02, 4.35, 1.15)))
    immeuble(-3.05, 7.7, 5, 'lime', 'LIBRAIRIE DES PASSAGES', 'woodG', goods='book', doorx=-2.4); immeuble(9.7, 8.6, 4, 'plasterA', 'PÂTISSERIE MIRABELLE', 'woodB', (1.3, .5), doorx=-2.8); immeuble(19.3, 10.4, 5, 'lime', 'FLEURS DE MINUIT', 'woodG', (1.2, .5))
    cobbles(G1, G2, 6.7, 30, 0, .38); bx(-60, 60, 7, 90, -.4, -.11, 'joint'); cobbles(-12, 18, 30, 37, 0, .4)
    for s, x in ((-1, G1), (1, G2)):
        for q, yy in enumerate((15.6, 24.6)):
            with G.at(x+s*.05, yy, 0, rz=s*-pi/2): house(8.6, 6, 4+q % 2, ['lime', 'plasterD'][(q+(s > 0)) % 2], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.6)
        lamppost(x+s*-.9, 20, 0, 3.2, None, 420); S['block'].pop()
    osrc = open(os.path.join(HERE, 'opera.py')).read(); a_ = osrc.index("M('marb'"); b_ = osrc.index("with G.at(0, 8.8, Z0, sc=.74):"); c_ = osrc.index("# place : candélabres"); Z0 = 1.28
    exec(osrc[a_:b_]+"def opera_bat():\n"+osrc[b_:c_].split('\n', 1)[1], globals())
    with G.at((G1+G2)/2, 41, 0):
        stairs(-8, 8, -3.2, 0, 8, .16, .4, 'lime'); bx(-10, 10, 0, 3, 0, Z0, 'lime', .04)
        with G.at(0, 2.6, Z0, sc=.74): opera_bat()
    ville_fond(52, 80, 30)
    for s, x in ((-1, G1-.25), (1, G2+.25)): wall_lantern(x-s*.3, 3.3, 6.5, 'iron', None, 40)
    lamppost(-6.6, 3.3, 0, 3.3, 'L0', 600); lamppost(7.6, 3.3, 0, 3.3, 'L1', 600); lamppost(-1.4, -6.9, 0, 3.3, 'L2', 600)
    for x in (-15.5, 15.5): lamppost(x, 3.3, 0, 3.3, None, 500)
    for x in (-13.2, -11.2, -9.4): table(x, 4.6); chair(x-.6, 4.7, rz=1.4); chair(x+.55, 4.4, rz=-1.9); S['block'].append((x, 4.6, .75))
    for x in (8.2, 10.4): table(x, 4.7); chair(x-.6, 4.8, rz=1.4); chair(x+.55, 4.5, rz=-1.9); S['block'].append((x, 4.7, .75))
    morris(-4.6, -7.0); morris(12.4, 3.6); bench(5.2, -7.0, 0); bench(-8.6, -7.0, 0)
    for x in (17.6, 19.2, 20.8): potplant(x, 5.9, 0, .3, 'leaf', ['flower', 'flowerV', 'flower'][int(x) % 3], .7)
    crate(16.6, 5.7, 0, .6, .2, 'flower'); crate(22, 5.8, 0, .6, -.2, 'flowerV'); S['block'] += [(16.6, 5.7, .6)]
    for x in (-18, -6, 8, 20): guirlande((x, 6.6, 6.4), (x+2.5, -9.5, 6.2), 26, 1.0)
    for x in (-21, 21): tree(x, -9.6, 0, 5.4, 1.9, 'leafA', 6000, 90+x, ring_=True)
    railing([(-18, -9.8, 0), (18, -9.8, 0)], 1.1, 'ironG', .22, .02)
    S['walk'] += RUE+[[(G1+.5, 5.6, 0), (G2-.5, 5.6, 0), (G2-.5, 11.5, 0), (G1+.5, 11.5, 0)]]; S['pts'].update(fond=[(G1+G2)/2, 10.2, 0])
elif NAME == 'lepic':
    soir(); cobbles(-25, 25, -12, 7, 0, .36); bx(-27, 27, -14, 8, -.4, -.12, 'joint'); FOG = ('#d88f8c', 30, 120, .6, 0)
    def maison(cx, w, wall, sign, mat, aw=None, goods='bottle', tim=True, rk='gable', rm='tile', fl=2, sh='woodG', lx=.015, doorx=None):
        with G.at(cx, 6.9, 0):
            with G.warp(lean(lx, 0, .045, 0, 9)): house(w, 5, fl, wall, tim, rk, rm, 3.0, 2.45, 3.0, ground=(lambda: shop(0, w-.6, 2.4, mat, sign, aw, doorx=doorx, goods=goods)) if sign else None, dorm=1, chim=2, shut=sh, flowers=.8)
    maison(-21, 6.6, 'plasterC', None, None, tim=False, rm='slate'); maison(-14.3, 6.4, 'plasterA', 'BOULANGERIE', 'woodR', (1.1, .45), lx=-.012); maison(-8.3, 5.4, 'plasterB', 'CRÉMERIE', 'woodB', tim=False, rm='slate', lx=.02, sh='woodB')
    maison(1.5, 6.0, 'plasterD', 'AU RAISIN D’OR', 'woodG', (1.2, .5), lx=-.015, doorx=-1.9); maison(8.0, 6.6, 'plasterE', 'FROMAGER', 'woodP', tim=True, rk='mansard', rm='slate', lx=.012); maison(14.8, 6.4, 'plasterA', None, None, lx=-.01, fl=3); maison(21.4, 6.4, 'plasterB', 'ÉPICERIE', 'woodR', (1.1, .45), tim=False)
    # l'escalier qui monte vers le moulin
    stairs(-5.4, -1.6, 7.0, 0, 16, .18, .36, 'stone')
    for s, x in ((-1, -5.55), (1, -1.45)): line((x, 7.1, .9), (x, 12.6, 3.75), .035, 'ironG'); [line((x, 7.1+k*1.8, .0+k*.9), (x, 7.1+k*1.8, .9+k*.9), .03, 'ironG') for k in range(4)]
    # le haut de la butte : palier, ruelle pavée, maisons, murs à lierre, arbres
    ZH = 16*.18; bx(-40, 40, 12.7, 70, ZH-.5, ZH-.02, 'joint'); cobbles(-9, 4, 12.76, 21, ZH, .38); bx(-5.6, -1.4, 12.5, 12.9, 0, ZH, 'stone', .03)
    for s, x in ((-1, -5.75), (1, -1.25)): bx(x-.2, x+.2, 11.9, 12.8, 0, ZH+1.0, 'stone', .04); lathe(x, 12.9, ZH+1.0, [(.25, 0), (.3, .1), (.2, .2), (.2, .3), (0, .6)], 'stone', 8)
    lamppost(-6.4, 13.6, ZH, 3.1, None, 420); lamppost(-.6, 13.6, ZH, 3.1, None, 420)
    for k, (cx, w, wall, fl) in enumerate(((-14.5, 6.0, 'plasterA', 2), (-8.4, 5.6, 'plasterD', 3), (2.6, 6.2, 'plasterB', 2), (9.2, 6.0, 'plasterE', 3), (15.6, 6.0, 'plasterC', 2))):
        with G.at(cx, 21.5, ZH): house(w, 5, fl, wall, k % 2 == 0, 'gable' if k % 2 else 'mansard', 'tile' if k % 2 else 'slate', 3.0, 2.45, 3.0, dorm=1, chim=1, shut=['woodG', 'woodB'][k % 2], flowers=.6)
    for k, (x, y) in enumerate(((-11.5, 15.5), (5.6, 15.8), (11.5, 17), (-17, 17.5))): tree(x, y, ZH, 5.0, 1.9, 'leafA' if k % 2 else 'leaf', 6000, 140+k, ring_=False)
    ville_fond(34, 66, 26, None, ZH)
    with G.at(-3.5, 30, ZH+.6):  # le moulin au-dessus des toits
        lathe(0, 0, 0, [(2.1, 0), (1.45, 5)], 'woodL', 4); lathe(0, 0, 5, [(1.9, 0), (0, 2.2)], 'woodR', 4)
        for k in range(4): a = k*pi/2+.5; box(2.0*math.cos(a), -1.7, 4.6+2.0*math.sin(a), .12, .1, 4.0, 'wood', .02, ry=pi/2-a); box(2.0*math.cos(a)+.3*math.cos(a+pi/2), -1.72, 4.6+2.0*math.sin(a)+.3*math.sin(a+pi/2), .6, .04, 3.0, 'clothW', .01, ry=pi/2-a)
    lamppost(-6.6, 5.0, 0, 3.1, 'L0', 520); lamppost(5.2, 5.0, 0, 3.1, 'L1', 520); lamppost(-1.2, -5.4, 0, 3.1, 'L2', 520)
    for x in (0.2, 2.4): table(x, 4.3); chair(x-.6, 4.4, rz=1.4); chair(x+.55, 4.1, rz=-1.9); S['block'].append((x, 4.3, .75))
    barrel(11.4, 6.0); barrel(12.1, 5.8, 0, .28, .72); crate(18.6, 5.8, 0, .7, .2, 'pot'); crate(19.5, 5.9, 0, .6, -.2, 'leafA'); crate(-16.6, 5.9, 0, .6, .2, 'flower'); sack(-11.6, 5.9); S['block'] += [(11.7, 5.9, .7), (-11.6, 5.9, .4)]
    for x, m in ((-17.6, 'woodB'), (-5.9, 'woodR'), (4.9, 'woodP'), (11.6, 'woodG')): 
        with G.at(0, 6.8, 0): hangsign(x, 3.5, None, m)
    for k, (a, b) in enumerate((((-12, 6.6, 5.6), (-6, -9, 5.2)), ((4, 6.6, 5.8), (10, -9, 5.4)))):
        P = [tuple(np.array(a)*(1-t)+np.array(b)*t-np.array([0, 0, 1.2*4*t*(1-t)])) for t in np.linspace(0, 1, 30)]; tube(P, .012, 'iron', 4)
        # le mât de fonte qui tient la guirlande côté rue, posé sur le muret
        bx_, by_, bz_ = b; line((bx_, by_-.4, 1.0), (bx_, by_-.4, bz_+.35), .06, 'ironG', 8); lathe(bx_, by_-.4, 1.0, [(.14, 0), (.1, .25), (.07, .4)], 'ironG', 10); ball(bx_, by_-.4, bz_+.42, .09, 'brass'); line((bx_, by_-.4, bz_), (bx_, by_, bz_), .025, 'ironG', 6)
        for i, p in enumerate(P[1:-1]):
            if i % 2: ball(p[0], p[1], p[2]-.09, .05, 'winS')
            else: G.add([(p[0]-.14, p[1], p[2]), (p[0]+.14, p[1], p[2]), (p[0], p[1]+.02, p[2]-.36)], [np.array([[0, 2, 1], [0, 1, 2]])], ['clothR', 'clothW', 'clothB', 'brass'][(i//2) % 4])
    # muret et jardins côté caméra
    for x in np.arange(-25, 25, 1.3): box(x, -9.4, .45, .36, .36, .9, 'stone', .05)
    bx(-25, 25, -9.6, -9.2, .85, 1.02, 'stone', .04); 
    for x in (-15, -6, 24): tree(x, -11.6, 0, 5.2, 2, 'leafA' if x % 2 else 'leaf', 6000, 100+x, ring_=False)
    S['walk'] += RUE+[[(-4.9, 5.6, 0), (-2.1, 5.6, 0), (-2.1, 6.9, 0), (-4.9, 6.9, 0)]]; S['pts'].update(fond=[-3.5, 6.2, 0])
elif NAME == 'tertre':
    soir(); cobbles(-30, 30, -21, 11, 0, .36); bx(-31, 31, -22, 12, -.4, -.12, 'joint'); FOG = ('#d88f8c', 30, 120, .6, 0)
    def maison(cx, w, wall, sign, mat, aw=None, tim=True, rk='gable', rm='tile', fl=2, sh='woodG', lx=.015, doorx=None):
        with G.warp(lean(lx, 0, .045, 0, 9)): house(w, 5, fl, wall, tim, rk, rm, 3.0, 2.45, 3.0, ground=lambda: shop(0, w-.6, 2.4, mat, sign, aw, doorx=doorx, goods='bottle'), dorm=1, chim=2, shut=sh, flowers=.9)
    for cx, w, a in ((-11.5, 6.4, ('plasterB', 'LA BONNE PALETTE', 'woodR', (1.4, .5, 'clothR', 'clothR'))), (-5.15, 6.1, ('plasterA', 'AU CHAT QUI PEINT', 'woodR', (1.4, .5, 'clothR', 'clothR'))), (5.3, 6.4, ('plasterD', 'CAFÉ DES ARTISTES', 'woodG', (1.3, .5))), (11.8, 6.4, ('plasterE', 'CHEZ MARCELINE', 'woodP', (1.3, .5)))):
        with G.at(cx, 8.6, 0): maison(0, w, *a, lx=R.choice([-.015, .015]), tim=cx*cx > 40, rk='gable' if abs(cx) < 8 else 'mansard', rm='tile' if abs(cx) < 8 else 'slate')
    for s in (-1, 1):
        with G.at(s*11.2, 1.6, 0, rz=s*-1.05): maison(0, 6.6, ['plasterC', 'plasterA'][s > 0], ['LE PETIT ZINC', 'À LA BUTTE'][s > 0], ['woodR', 'woodB'][s > 0], (1.4, .5, 'clothR', 'clothR') if s < 0 else (1.3, .5), lx=s*.02)
        # plus bas, de chaque côté, une ruelle s'ouvre (sortie) entre la maison d'angle et une autre maison plus loin, vers le spectateur
        with G.at(s*17.6, -10.4, 0, rz=s*-1.35): maison(0, 6.4, ['plasterD', 'plasterB'][s > 0], ['GALERIE', 'TABAC'][s > 0], ['woodG', 'woodR'][s > 0], tim=False, rm='slate')
        with G.at(s*19.5, 6.5, 0, rz=s*-1.45): maison(0, 7.0, ['plasterA', 'plasterE'][s > 0], ['BOULANGERIE', 'MERCERIE'][s > 0], ['woodB', 'woodG'][s > 0], tim=True, rm='tile')
    # le Sacré-Cœur, au-dessus des toits, au bout de la rue
    import sacrecoeur as SC
    with G.at(0, 44, 5.6, sc=.72): SC.basilique()
    cobbles(-1.9, 1.9, 11, 26, 0, .36); bx(-60, 60, 12, 80, -.4, -.04, 'joint'); bx(-60, 60, 13.7, 80, -.04, .0, 'grass', 0)
    for s in (-1, 1):
        bx(s*2.1-.2, s*2.1+.2, 13.6, 26, 0, 2.3, 'stone', .04); bx(s*2.1-.26, s*2.1+.26, 13.6, 26, 2.3, 2.45, 'stoneD', .03)
        for k, (yy, w, wall) in enumerate(((17.5, 5.6, 'plasterA'), (23.6, 5.4, 'plasterD'))):
            with G.at(s*5.6, yy, 0, rz=s*-pi/2): house(w, 5, 2+k, [wall, 'plasterB'][s > 0], k == 0, 'gable', 'tile' if k else 'slate', 3.0, 2.45, 3.0, dorm=1, chim=1, shut=['woodG', 'woodB'][k], flowers=.6)
        tree(s*3.4, 15.0, 0, 4.6, 1.7, 'leafA', 5000, 160+s, ring_=False); lamppost(s*1.5, 19.5, 0, 3.0, None, 380)
    stairs(-2.6, 2.6, 26, 0, 14, .18, .4, 'stone'); bx(-30, 30, 31.6, 80, 0, 2.5, 'grass', 0)
    ville_fond(30, 60, 24, lambda x: abs(x) < 16)
    # arbres, guirlandes, peintres et terrasses
    T = [(-3.3, 3.0), (3.3, 3.0), (-3.9, -2.6), (3.9, -2.6)]
    for k, (x, y) in enumerate(T):
        tree(x, y, 0, 5.2, 1.9, 'leafA', 7000, 110+k, ring_=False); S['block'].append((x, y, 1.1))
        lathe(x, y, 0, [(1.05, 0), (1.05, .03), (.18, .03)], 'ironG', 28)  # grille d'arbre en fonte
        for q in range(16): a_ = q*pi/8; line((x+.22*math.cos(a_), y+.22*math.sin(a_), .04), (x+1.0*math.cos(a_), y+1.0*math.sin(a_), .04), .015, 'ironG', 4)
        for rr in (.45, .75): lathe(x, y, .03, [(rr+.02, 0), (rr+.02, .02), (rr-.02, .02)], 'ironG', 24)
    for a, b in ((0, 1), (0, 2), (1, 3), (2, 3)): guirlande((*T[a], 3.3), (*T[b], 3.3), 18, .5)
    for k, (x, y, rz) in enumerate(((-1.3, 1.0, .5), (1.4, 1.6, -.6), (-2.6, -.6, .8), (2.8, .2, -.9), (-4.6, 3.9, .3), (4.8, 3.6, -.3))): chevalet(x, y, rz, k)
    for x, y, a in ((-6.4, 5.5, 'clothR'), (-4.2, 6.3, 'clothR'), (4.3, 6.3, 'clothR'), (6.5, 5.4, 'clothB'), (-7.0, 1.6, 'clothR'), (7.0, 1.6, 'clothR'), (-7.4, -1.2, 'clothR')): parasol(x, y, a, a)
    lamppost(-2.4, 6.1, 0, 3.1, 'L0', 520); lamppost(2.4, 6.1, 0, 3.1, 'L1', 520); lamppost(-7.6, -1.6, 0, 3.1, 'L2', 520)
    for x in (-8.4, 8.4): potplant(x*.92, 7.9, 0, .3, 'leaf', 'flower', .8); barrel(x, 4.9, 0, .28, .72); S['block'].append((x, 4.9, .45))
    S['walk'] += [[(-6.6, -8.2, 0), (6.6, -8.2, 0), (8.4, -1, 0), (-8.4, -1, 0)], [(-8.4, -1, 0), (8.4, -1, 0), (8.0, 7.2, 0), (-8.0, 7.2, 0)], [(-1.5, 7.2, 0), (1.5, 7.2, 0), (1.5, 11.5, 0), (-1.5, 11.5, 0)]]; S['pts'].update(fond=[0, 10.2, 0])
    CAM = dict(pos=(0, -25.5, 10.4), look=(0, 3.8, 6.2), fov=40)
elif NAME == 'pigalle':
    nuit(); sol_rue(); CAM = dict(pos=(0, -24, 11.6), look=(0, 4, 5.6), fov=40)
    M('mrouge', '#b4262c', '#74131a', scale=1.4, bump=.3, var=.12, dirt=('#3a0a0e', .8, .3)); Glow('neonR', '#ffb648', 5.5, .25, '#ffe49a')  # 1889 : des rampes de gaz, pas de néon
    Glow('ampoule', '#ffd27a', 3.2, .3, '#ffb04a')
    immeuble(-20.6, 9, 5, 'lime', 'CABARET DU CHAT BLEU', 'woodB', (1.3, .5)); immeuble(-11.6, 8.6, 4, 'plasterD', 'TABAC DE LA PLACE', 'woodG', goods='bottle')
    immeuble(11.6, 8.6, 4, 'plasterA', 'CAFÉ BLANCHE', 'woodR', (1.3, .5), doorx=-2.6); immeuble(20.6, 9, 5, 'lime', 'BAL DE LA CIGALE', 'woodP', (1.2, .5))
    with G.at(0, 6.9, 0):  # le Moulin Rouge
        bx(-7.0, 7.0, 0, 7, 0, 6.2, 'mrouge', .04); bx(-7.15, 7.15, -.2, .1, 6.2, 6.5, 'lime', .05); boxes([(x, -.1, 6.85) for x in np.arange(-7, 7.01, .4)], (.13, .13, .6), 'lime', .03); bx(-7.1, 7.1, -.18, -.02, 7.15, 7.27, 'lime', .03)
        for x in (-5.6, -2.8, 0, 2.8, 5.6): bx(x-.22, x+.22, -.14, 0, 0, 3.1, 'lime', .03)
        for k, x in enumerate((-4.2, -1.4, 1.4, 4.2)):
            if k in (1, 2): ring(2.0, 2.9, .16, -.12, .02, 'brass', x, 0, n=9); plate(arch(2.0, 2.9, x=x), -.05, -.03, 'black'); bx(x-.03, x+.03, -.09, -.05, 0, 2.6, 'brass', .005); [bx(x+q*.5-.34, x+q*.5+.34, -.08, -.05, 1.1, 2.3, 'win', .01) for q in (-1, 1)]
            else: bx(x-1.0, x+1.0, -.1, 0, .5, 2.9, 'brass', .03); bx(x-.9, x+.9, -.13, -.08, .6, 2.8, ['affA', 'affC'][k > 1] if False else 'win', .01)
        # marquise à ampoules
        bx(-7.2, 7.2, -1.7, .1, 3.15, 3.42, 'mrouge', .05); bx(-7.25, 7.25, -1.75, -1.62, 3.05, 3.5, 'brass', .03)
        for x in np.arange(-7.0, 7.01, .35): ball(x, -1.78, 3.27, .065, 'ampoule')
        for x in np.arange(-6.8, 6.81, .7):
            for y in (-1.3, -.8, -.3): ball(x, y, 3.13, .055, 'ampoule')
        # l'enseigne au néon
        bx(-6.0, 6.0, -.16, 0, 3.75, 5.75, 'black', .03); bx(-6.12, 6.12, -.2, -.1, 3.63, 3.75, 'brass', .02); bx(-6.12, 6.12, -.2, -.1, 5.75, 5.87, 'brass', .02); text('MOULIN ROSE', 0, -.2, 4.72, 1.02, 'neonR')
        for x in np.arange(-5.85, 5.86, .39):
            for z in (3.9, 5.6): ball(x, -.19, z, .06, 'ampoule')
        # le moulin sur le toit : tour rouge, galerie, calotte, fenêtres
        with G.at(0, 3.2, 6.5):
            lathe(0, 0, 0, [(2.5, 0), (2.5, .3), (2.25, .4), (1.7, 4.4), (1.9, 4.5), (1.9, 4.7)], 'mrouge', 10); lathe(0, 0, 4.7, [(2.05, 0), (1.5, .9), (.7, 1.7), (.12, 2.1), (0, 2.5)], 'mrouge', 10); ball(0, 0, 7.25, .16, 'brass')
            for a in np.arange(10)*pi/5: bx(2.3*math.cos(a)-.05, 2.3*math.cos(a)+.05, 2.3*math.sin(a)-.05, 2.3*math.sin(a)+.05, .4, 1.1, 'lime', .01)
            for z in (1.3, 2.9): bx(-.4, .4, -2.3+z*.13, -1.9+z*.13, z, z+.8, 'win', .02)
            cyl(0, -2.0, 3.25, .22, .7, 'brass', 10) if False else tube([(0, -1.5, 3.3), (0, -2.45, 3.3)], .2, 'brass', 10)
            for a in np.arange(20)*pi/10: ball(2.0*math.cos(a), 2.0*math.sin(a), 4.72, .06, 'ampoule')
        S['pts']['ailes'] = [0, 6.9+3.2-2.5, 6.5+3.3]
    lamppost(-6.4, 3.4, 0, 3.3, 'L0', 600); lamppost(6.4, 3.4, 0, 3.3, 'L1', 600); lamppost(0, -6.9, 0, 3.3, 'L2', 600); lamppost(-16, 3.4, 0, 3.3, None, 460); lamppost(16, 3.4, 0, 3.3, None, 460)
    morris(8.6, -7.0); bench(-3.4, 4.6, 0); bench(3.4, 4.6, 0); bench(-6.5, -7.2, 0)
    for k, x in enumerate((-12.5, 12.5)): tree(x, -7.6, 0, 5.4, 2.0, 'leafA', 7000, 170+k); S['block'].append((x, -7.6, .6))
    for x in (9.0, 11.0, 13.2): table(x, 4.3); chair(x, 4.95); chair(x-.68, 4.25, rz=pi/2); S['block'].append((x, 4.3, .5))
    S['walk'] += RUE
elif NAME == 'pont':
    nuit(); Water('waterS', '#0d2a3c', .05, 1.1, .5); quad((-90, -40, -4.6), (90, -40, -4.6), (90, 120, -4.6), (-90, 120, -4.6), 'waterS'); FOG = ('#75669c', 32, 110, .6, 0)
    paving(-26, 26, -3.4, 3.4, 0, 1.2, .85, 'stone'); bx(-26, 26, -3.9, 3.9, -1.1, -.11, 'stoneD', .05)
    for x in np.arange(-22, 23, 11):  # piles et arches
        bx(x-1.1, x+1.1, -4.4, 4.4, -5, -.9, 'stoneD', .12); lathe(x, -4.4, -5, [(1.1, 0), (1.1, 3.6), (.9, 4.0)], 'stoneD', 12); lathe(x, 4.4, -5, [(1.1, 0), (1.1, 3.6), (.9, 4.0)], 'stoneD', 12)
    for x in np.arange(-27.5, 28, 11):
        for yy in (-3.95, 3.85): 
            for t in np.linspace(0, pi, 13)[:-1]: f = lambda r, t: (x+r*math.cos(t), -4.4+r*.72*math.sin(t)); plate([f(4.4, t), f(4.9, t), f(4.9, t+pi/12), f(4.4, t+pi/12)], yy, yy+.1, 'stone')
    for yy, hh in ((3.4, 1.05), (-3.75, 1.05)):
        for x0, x1 in (((-26, 26),) if yy > 0 else ((-26, 7.9), (9.9, 26))): bx(x0, x1, yy, yy+.35, 0, hh, 'stone', .04); bx(x0, x1, yy-.06, yy+.41, hh, hh+.14, 'stone', .04); boxes([(x, yy+.17, hh*.5) for x in np.arange(x0+.3, x1, 2.2)], (.5, .44, hh), 'stoneD', .04)
    # l'escalier qui descend à la berge, plaqué contre le flanc du pont
    bx(7.6, 10.2, -5.6, -3.4, -1.0, 0, 'stone', .04); bx(7.6, 10.2, -5.6, -3.9, -5, -1.0, 'stoneD', .05)
    for k in range(22): bx(10.2+k*.42, 30, -5.6, -4.1, -(k+1)*.2-.2, -(k+1)*.2, 'stone', .02)
    for k in range(22): bx(10.2+k*.42, 10.2+(k+1)*.42, -5.6, -4.1, -5, -(k+1)*.2-.2, 'stoneD', 0)
    railing([(7.7, -5.5, 0), (10.2, -5.5, 0)], 1.0, 'ironG', .2, .016); line((10.2, -5.5, 1.0), (19.4, -5.5, -3.4), .03, 'ironG'); [line((10.2+k*1.84, -5.5, -k*.88), (10.2+k*1.84, -5.5, 1.0-k*.88), .022, 'ironG') for k in range(6)]; railing([(7.7, -5.5, 0), (7.7, -3.9, 0)], 1.0, 'ironG', .2, .016)
    S['pts']['escalier'] = [8.9, -4.6, 0]
    for i, x in enumerate((-7, 0, 7)): box(x, 3.57, .9, .7, .6, 1.8, 'stone', .05); lamppost(x, 3.57, 1.75, 2.5, 'L%d' % i, 620); 
    S['block'] = [b for b in S['block'] if abs(b[1]-3.57) > .1]
    for x in (-18, 18): box(x, 3.57, .9, .7, .6, 1.8, 'stone', .05); lamppost(x, 3.57, 1.75, 2.5, None, 500); S['block'].pop()
    for x in (-3.6, 4.2): bench(x, 2.6, 0)
    # Notre-Dame et l'île
    import nd
    with G.at(0, 0, -2.2): nd.notre_dame(6, 30, .82)
    pied([(6+x, 28.2, -1.6) for x in (-4, -1.5, 1.5, 4)], 520, r=.5); pied([(6+x, 28, 7) for x in (-2.8, 2.8)], 420, r=.6)
    bx(-80, 80, 26.5, 60, -4.8, -2.2, 'stone', .1)
    for k in range(26):
        x = -46+k*3.6+R.uniform(-.4, .4)
        if abs(x-6) < 7.4: continue
        with G.at(x, R.uniform(30, 33), -2.2): house(3.6, 4, R.choice([2, 3]), R.choice(['plasterA', 'plasterB', 'plasterD', 'plasterE', 'plasterC']), R.random() < .5, 'mansard' if R.random() < .6 else 'gable', 'slate', 2.8, dorm=1, shut=None, flowers=0, jetty=.02, nw=2)
    for x in (-30, -18, 22, 34): tree(x, 28.2, -2.2, 6, 2.2, 'leafA', 5000, 120+x, ring_=False)
    # péniche
    with G.at(-13, 14, -4.6, rz=.25): bx(-5, 5, -1.3, 1.3, 0, 1.0, 'woodG', .2); bx(-2, 3.4, -1, 1, 1.0, 2.1, 'woodR', .06); [bx(-1.4+q*1.2, -.8+q*1.2, -1.03, -1.0, 1.3, 1.8, 'win') for q in range(4)]; lathe(-3.6, 0, 1, [(.14, 0), (.14, 1.2), (.2, 1.25)], 'iron', 10)
    S['walk'] += [[(-10, -3.0, 0), (10, -3.0, 0), (10, 2.9, 0), (-10, 2.9, 0)]]
    CAM = dict(pos=(0, -21.5, 10.6), look=(0, 3.6, 2.6), fov=37)
elif NAME == 'marais':
    # la rue des Francs-Bourgeois, au Marais : les boutiques de vêtements, guirlandes et vitrines éclairées
    soir(); sol_rue(); FOG = ('#c88a8c', 32, 120, .55, 0)
    M('clothY', '#e8b830', '#b88a1a', scale=2, bump=.3, var=.1); M('velours', '#8e1c26', '#4a0a12', scale=3, bump=.35, var=.1, rough=.92)
    immeuble(-20.3, 8.6, 4, 'plasterA', 'MERCERIE', 'woodB', (1.2, .5, 'clothB', 'clothW'), goods='habit')
    immeuble(-11.6, 8.8, 5, 'lime', 'TAILLEUR FIL-D’OR', 'woodP', (1.3, .5, 'velours', 'clothW'), goods='habit', doorx=0)
    immeuble(-2.6, 9.2, 4, 'plasterD', 'AUX MILLE AVENTURES', 'woodG', (1.3, .5, 'leafA', 'clothW'), goods='chapeau', doorx=0)
    immeuble(6.8, 9.6, 5, 'plasterA', 'LE CIRÉ PARISIEN', 'woodR', (1.3, .5, 'clothY', 'clothW'), goods='habit', doorx=0)
    immeuble(16.4, 9.6, 4, 'lime', 'CHAPELLERIE', 'woodB', (1.2, .5), goods='chapeau')
    S['pts'].update(mag1=[-11.6, 5.9, 0], mag2=[-2.6, 5.9, 0], mag3=[6.8, 5.9, 0])
    for x, s_ in ((-11.6, 'p_tail'), (-2.6, 'p_av'), (6.8, 'p_cire')): pass
    ville_fond(40, 80, 30)
    lamppost(-7.0, 3.6, 0, 3.3, 'L0', 600); lamppost(2.2, 3.6, 0, 3.3, 'L1', 600); lamppost(11.6, 3.6, 0, 3.3, 'L2', 600)
    for x in (-16.2, 20.5): lamppost(x, 3.6, 0, 3.3, None, 500)
    for x in (-20, -8, 4, 16): guirlande((x, 6.6, 6.2), (x+3, -9.5, 6.0), 26, 1.0)
    for x in (-14.6, 0.6, 12.0): potplant(x, 6.0, 0, .3, 'leaf', 'flower', .7)
    bench(-4.6, -7.0, 0); bench(8.6, -7.0, 0); morris(-14.0, -7.0)
    for x in (-21, 21): tree(x, -9.6, 0, 5.4, 1.9, 'leafA', 6000, 70+x, ring_=True)
    railing([(-18, -9.8, 0), (18, -9.8, 0)], 1.1, 'ironG', .22, .02)
    S['walk'] += RUE
S['pts'].update(start=[-8.4, -1, 0])
if NAME == 'rivoli': bouche(-9.5, 4.1, pi/2)
if NAME == 'pigalle': bouche(-9.5, 4.1, pi/2)
if NAME == 'lepic':
    bouche(7.5, 3.7, -pi/2)
    # l'immeuble des appartements de Monsieur Eiffel : porte cochère laquée, encadrement de pierre, fronton, plaque de cuivre, deux lanternes, buis taillés
    import deco as D_; D_.mats(); pierre('pierreE', '#d8c8a8', '#b09c7c', '#e6d8ba', '#f6ead0', '#5a4e3c', var=.1, sc=1.2, mq=.1); M('laqueV', '#1f5a44', '#123a2c', scale=2, bump=.05, var=.05, rough=.22); M('cuivreP', '#d8a448', '#96682a', metal=1, rough=.24, bump=.03, var=.08)
    with G.at(14.4, 6.72, 0):
        bx(-1.75, 1.75, -.12, .3, 0, 3.95, 'pierreE', .03); plate(arch(2.0, 3.05, n=16, z=.18), -.15, -.1, 'black'); ring(2.0, 3.05, .3, -.28, .05, 'pierreE', 0, .18, n=16); ring(2.0, 3.05, .07, -.33, -.2, 'cuivreP', 0, .18, n=16)
        for q in (-1, 1):
            a, b = sorted((q*.02, q*.98)); bx(a, b, -.24, -.14, .18, 2.25, 'laqueV', .02)
            for z0, z1 in ((.32, .95), (1.1, 2.1)): bx(a+.13, b-.13, -.27, -.22, z0, z1, 'laqueV', .03); bx(a+.2, b-.2, -.29, -.24, z0+.07, z1-.07, 'laqueV', .03); [bx(c, d, -.285, -.25, e, f, 'cuivreP', .003) for c, d, e, f in ((a+.13, b-.13, z0, z0+.015), (a+.13, b-.13, z1-.015, z1), (a+.13, a+.145, z0, z1), (b-.145, b-.13, z0, z1))]
            tube([(q*.5+.09*math.cos(t), -.33, 1.0+.09*math.sin(t)) for t in np.linspace(0, 2*pi, 17)], .017, 'cuivreP', 7); ball(q*.5, -.3, 1.1, .04, 'cuivreP')
            bx(q*1.52-.2, q*1.52+.2, -.3, 0, 0, .55, 'pierreE', .04); bx(q*1.52-.15, q*1.52+.15, -.24, 0, .55, 3.3, 'pierreE', .03); bx(q*1.52-.22, q*1.52+.22, -.32, 0, 3.3, 3.5, 'pierreE', .04)
            with G.at(q*2.15, -.05, 0): wall_lantern(0, 2.35, -.1, 'cuivreP', None, 120, 1.15)
            lathe(q*1.95, -.85, 0, [(.26, 0), (.3, .06), (.24, .14), (.34, .5), (.36, .56)], 'pierreE', 20); bush(q*1.95, -.85, .98, .42, 'leaf', n=900); S['block'].append((14.4+q*1.95, 5.87, .42))
        plate([(x, z) for x, z in arch(1.92, 3.0, n=16, z=.2) if z > 2.2] + [(-.96, 2.27), (.96, 2.27)][:0], -.2, -.16, 'win'); bx(-1.0, 1.0, -.27, -.14, 2.22, 2.34, 'laqueV', .02); [line((0, -.22, 2.3), (.94*math.cos(t), -.22, 2.27+.9*math.sin(t)), .02, 'cuivreP', 6) for t in np.linspace(.35, pi-.35, 5)]
        bx(-1.9, 1.9, -.42, .1, 3.5, 3.72, 'pierreE', .04); bx(-2.0, 2.0, -.5, .1, 3.72, 3.84, 'pierreE', .03); lathe(0, -.3, 3.1, [(0, 0), (.2, .1), (.24, .26), (.1, .42), (0, .46)], 'pierreE', 16)
        bx(-1.3, 1.3, -.75, -.1, 0, .16, 'pierreE', .03); bx(1.12, 1.44, -.34, -.27, 1.45, 1.72, 'cuivreP', .015); text('G. EIFFEL', 1.28, -.35, 1.585, .065, 'black')
    S['pts']['appart'] = [14.4, 5.4, 0]
if NAME == 'marais': bouche(12.7, 4.4, -pi/2)
if NAME == 'lepic': CAM = dict(pos=(2.6, -22.0, 10.9), look=(2.6, 3.4, 3.3), fov=40.5)   # la rue se prolonge à droite, après la porte de Monsieur Eiffel
if os.environ.get('PORTE'): CAM = dict(pos=(12.6, -4.6, 3.0), look=(14.3, 6.8, 2.1), fov=34)
go('porte' if os.environ.get('PORTE') else NAME, CAM, ['L0', 'L1', 'L2'], fog=FOG)
