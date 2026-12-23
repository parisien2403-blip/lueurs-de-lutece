# Façade occidentale de Notre-Dame, sur le modèle de la vraie : trois portails gothiques à voussures sculptées,
# galerie des rois, rose centrale et baies jumelles, grande galerie ajourée, deux tours à hautes baies,
# contreforts, pinacles ; derrière : la nef, son toit de plomb et la flèche. Façade face à -Y, base à y=0.
from riche import *
from mon import *

ECL = 120
def _mats():
    M('pierreND', '#e2cfa6', '#b49a70', scale=1.3, bump=.3, var=.12, dirt=('#7a6648', .8, .35))
    M('pierreNDs', '#c9b088', '#9a8060', scale=1.6, bump=.35, var=.1, dirt=('#5e4c34', .8, .35))
    M('pierreNDc', '#ead9b4', '#b8a078', scale=1.6, bump=.2, var=.08, rough=.7); M('gargo', '#a8987c', '#6e6048', scale=1.8, bump=.4, var=.12, rough=.75)
    M('ombreND', '#1c1612', '#0e0a08', scale=3, bump=.1, var=.05)
    M('plomb', '#5e6a74', '#3e4850', scale=2, bump=.2, var=.1, rough=.5)
    M('porteND', '#4a2a1a', '#2e180e', scale=4, bump=.4, var=.1, grain=(1, 12))
    M('dore', '#e8b44c', '#8e5c1c', metal=1, rough=.3, scale=2, bump=.1, var=.15)
    Glow('rose1', '#5a7cff', 1.8, .7, '#b04cff'); Glow('rose2', '#ff5a6a', 2.0, .7, '#ffb04c'); Glow('vitrail', '#4a5ac8', 1.1, .6, '#8a4ad8')

def _fig(x, y, z, h, mat='pierreNDs', couronne=False):
    """statue debout ; les grandes sont de vraies sculptures"""
    if h >= .8 and not couronne:
        _fig.n = getattr(_fig, 'n', 0)+1; return sculpture(('vierge', 'eveque', 'apotre', 'saintlouis', 'ange')[_fig.n % 5]+'_p' if h != .95 else 'vierge_p', x, y, z, 'pierreNDc', h/1.9)
    lathe(x, y, z, [(h*.17, 0), (h*.15, h*.25), (h*.11, h*.62), (h*.14, h*.7), (h*.06, h*.78)], mat, 8)
    ball(x, y, z+h*.87, h*.09, mat)
    if couronne: lathe(x, y, z+h*.93, [(h*.07, 0), (h*.08, h*.06)], 'dore', 8)

def _portail(cx, w, h, prof=.75, z0=0):
    """portail gothique : voussures en retrait peuplées de statuettes, tympan sculpté, linteau, porte à pentures"""
    n = 5
    for k in range(n):
        f = 1+(n-1-k)*.13; ww, hh = w*f, h*f*.98+(f-1)*.4; y0 = -prof+k*(prof/n)
        ring(ww, hh, .16, y0, y0+prof/n+.02, 'pierreND', cx, z0, True, 9)
        # statuettes dans les voussures
        for t in np.linspace(.12, .88, 7):
            P = arch(ww+.16, hh+.08, x=cx, z=z0, pointed=True, n=40)
            q = P[2+int(t*(len(P)-3))]; ball(q[0], y0+.05, q[1], .055, 'pierreNDs', (1, 1, 1.5))
    # piédroits : statues-colonnes de chaque côté
    for s in (-1, 1):
        for k in range(3):
            xx = cx+s*(w/2+.12+k*.16); yy = -.1-k*.15; bx(xx-.07, xx+.07, yy-.07, yy+.07, 0, .8, 'pierreNDs', .02); _fig(xx, yy-.02, .8, 1.25)
    # tympan, linteau, trumeau, vantaux
    hd = h*.52
    plate(arch(w, h, x=cx, z=z0, pointed=True), .02, .06, 'pierreNDs')
    for row, zz in enumerate((hd+.15, hd+.6, hd+1.05)):
        m = max(1, 7-2*row)
        for j in range(m): _fig(cx+(j-(m-1)/2)*w*.11, -.02, zz, .38+.05*row)
    bx(cx-w/2, cx+w/2, -.08, .06, hd-.02, hd+.14, 'pierreND', .02)
    for s in (-1, 1):
        x0, x1 = sorted((cx+s*.05, cx+s*w/2))
        bx(x0, x1, -.02, .06, 0, hd-.02, 'porteND', .02)
        for zz in (.5, 1.1, 1.7): line((cx+s*.08, -.04, zz), (cx+s*(w/2-.08), -.04, zz+.04), .018, 'iron', 4); ball(cx+s*(w/2-.12), -.05, zz, .03, 'iron')
    bx(cx-.07, cx+.07, -.12, .06, 0, hd, 'pierreND', .02); _fig(cx, -.16, hd-1.1, 1.0)
    bx(cx-w/2-.1, cx+w/2+.1, -prof-.1, .1, -.02, .0, 'pierreNDs', 0)

def notre_dame(cx=0, y=0, sc=1.0):
    _mats()
    with G.at(cx, y, 0, sc=sc):
        W = 11.2; xb = [-5.6, -4.95, -2.25, -1.6, 1.6, 2.25, 4.95, 5.6]   # contreforts : [-5.6,-4.95] [-2.25,-1.6] [1.6,2.25] [4.95,5.6]
        Z1, Z2, Z3, Z4, Z5, ZT = 5.9, 7.1, 11.3, 11.6, 13.7, 18.9
        # masse de la façade et des tours
        bx(-W/2+.05, W/2-.05, 0, 3.2, 0, Z5, 'pierreND', .04)
        for s in (-1, 1): bx(s*4.95, s*2.25, 0, 3.2, Z5, ZT, 'pierreND', .04) if s < 0 else bx(2.25, 4.95, 0, 3.2, Z5, ZT, 'pierreND', .04)
        # contreforts en saillie, à ressauts, jusqu'en haut des tours
        for a, b in ((-5.6, -4.95), (-2.25, -1.6), (1.6, 2.25), (4.95, 5.6)):
            top = ZT if abs(a) > 3 or abs(b) > 3 else ZT
            for z0, z1, d in ((0, Z1, .55), (Z1, Z3, .42), (Z3, Z5, .32), (Z5, top, .24)): bx(a, b, -d, .1, z0, z1, 'pierreND', .03)
            for zz in (Z1, Z3): bx(a-.04, b+.04, -.6, .1, zz-.14, zz, 'pierreNDs', .02)
        # bandeaux horizontaux
        for zz in (Z1, Z2, Z3+.3, Z5): bx(-W/2-.05, W/2+.05, -.22, .05, zz-.1, zz+.06, 'pierreNDs', .02)
        # 1. les trois portails
        _portail(0, 2.05, 4.7); _portail(-3.6, 1.65, 4.25); _portail(3.6, 1.65, 4.25)
        for s in (-1, 1):  # niches à statue sur les contreforts
            for xx in (s*1.925, s*5.27): bx(xx-.22, xx+.22, -.6, -.5, 2.6, 3.7, 'ombreND', .01); _fig(xx, -.6, 2.6, 1.0)
        # 2. la galerie des rois : 28 rois couronnés dans leurs niches trilobées
        for k in range(28):
            xx = -W/2+.25+k*(W-.5)/27
            plate(arch(.3, .95, x=xx, z=Z1+.08, pointed=True), -.05, .0, 'ombreND'); bx(xx+.17, xx+.2, -.14, .0, Z1+.08, Z1+1.0, 'pierreNDs', .005)
            _fig(xx, -.1, Z1+.1, .78, couronne=True)
        # 3. étage de la rose : balustrade, rose centrale, Vierge et anges, baies jumelles sous arcs, petites roses
        balustre([(-W/2+.1, -.35, Z2), (W/2-.1, -.35, Z2)], .55, 'pierreND', .22)
        R0 = 1.65; zr = Z2+2.25
        plate([(R0*1.14*math.cos(a), zr+R0*1.14*math.sin(a)) for a in np.linspace(0, 2*pi, 41)[:-1]], -.12, .1, 'pierreNDs')
        plate([(R0*math.cos(a), zr+R0*math.sin(a)) for a in np.linspace(0, 2*pi, 41)[:-1]], -.15, -.12, 'ombreND')
        for rr, nn, sz, mm in ((.84, 24, .14, 'rose1'), (.6, 16, .15, 'rose2'), (.36, 12, .14, 'rose1'), (.14, 6, .12, 'rose2'), (0, 1, .1, 'rose1')):
            for k in range(nn): a = k*2*pi/nn; plate([(R0*rr*math.cos(a)+R0*sz*math.cos(t), zr+R0*rr*math.sin(a)+R0*sz*math.sin(t)) for t in np.linspace(0, 2*pi, 10)[:-1]], -.19, -.15, mm)
        for k in range(24): a = k*pi/12; line((R0*.22*math.cos(a), -.2, zr+R0*.22*math.sin(a)), (R0*.98*math.cos(a), -.2, zr+R0*.98*math.sin(a)), .022, 'pierreNDs', 4)
        for rr in (.48, .72): ring_ = [(R0*rr*math.cos(a), zr+R0*rr*math.sin(a)) for a in np.linspace(0, 2*pi, 33)]; [line((p[0], -.21, p[1]), (q[0], -.21, q[1]), .02, 'pierreNDs', 4) for p, q in zip(ring_[:-1], ring_[1:])]
        for s in (-1, 1):
            xc = s*3.6
            ring(2.1, 3.7, .16, -.2, .05, 'pierreND', xc, Z2+.15, True, 9)
            for q in (-.5, .5): ring(.68, 2.3, .09, -.16, .0, 'pierreND', xc+q, Z2+.25, True, 6); plate(arch(.68, 2.3, x=xc+q, z=Z2+.25, pointed=True), -.12, -.08, 'vitrail')
            plate([(xc+.42*math.cos(a), Z2+3.0+.42*math.sin(a)) for a in np.linspace(0, 2*pi, 21)[:-1]], -.15, -.1, 'vitrail')
            for xx in (s*1.9, s*5.27): plate([(xx+.3*math.cos(a), Z2+3.3+.3*math.sin(a)) for a in np.linspace(0, 2*pi, 17)[:-1]], -.62, -.55, 'pierreNDs')
        # 4. la grande galerie ajourée, sur toute la largeur
        bx(-W/2+.05, W/2-.05, -.1, .1, Z4-.05, Z4+.12, 'pierreNDs', .02)
        for k in range(29):
            xx = -W/2+.25+k*(W-.5)/28; col(xx, -.05, Z4+.1, .045, 1.55, 'pierreND', 6)
        for k in range(28):
            xx = -W/2+.25+(k+.5)*(W-.5)/28; ring(.32, 1.75, .05, -.1, .0, 'pierreND', xx, Z4+.1, True, 5)
        bx(-W/2+.1, W/2-.1, .25, .4, Z4, Z5-.2, 'ombreND', 0)  # l'ombre derrière les colonnettes
        bx(-W/2+.05, W/2-.05, -.2, .1, Z5-.35, Z5-.15, 'pierreNDs', .02)
        balustre([(-W/2+.1, -.25, Z5-.15), (W/2-.1, -.25, Z5-.15)], .5, 'pierreND', .16)
        # 5. les tours : deux hautes baies à abat-sons par face, pinacles, balustrade sommitale
        for s in (-1, 1):
            xc = s*3.6
            for q in (-.62, .62):
                ring(.95, 4.4, .14, -.26, .05, 'pierreND', xc+q, Z5+.3, True, 8); plate(arch(.95, 4.4, x=xc+q, z=Z5+.3, pointed=True), -.08, -.03, 'ombreND')
                for k in range(11): box(xc+q, -.1, Z5+.6+k*.33, .9, .05, .06, 'plomb', .005, rx=.6)
                ring(1.25, 4.8, .1, -.3, -.2, 'pierreNDs', xc+q, Z5+.15, True, 8)
            bx(xc-1.35, xc+1.35, -.35, .1, ZT-.25, ZT, 'pierreNDs', .03)
            balustre([(xc-1.35, -.3, ZT), (xc+1.35, -.3, ZT)], .55, 'pierreND', .16)
            for xx in (xc-1.6, xc+1.6): lathe(xx, -.2, ZT, [(.24, 0), (.2, .5), (.12, 1.1), (0, 1.6)], 'pierreND', 6)
            lathe(xc+s*1.2, 2.6, ZT, [(.3, 0), (.3, .7), (.18, 1.1), (0, 1.9)], 'pierreND', 8)  # tourelle d'escalier
        # le haut du pignon central derrière la galerie, et les gargouilles
        plate([(-1.6, Z5), (1.6, Z5), (0, Z5+2.4)], 2.8, 3.1, 'pierreND')
        for z_, sg, L_ in ((Z3+.05, 1.0, ((-5.6, -.5, -.75), (-2.0, -.45, -.12), (2.0, -.45, .12), (5.6, -.5, .75))), (Z5-.1, 1.15, ((-5.65, -.3, -.85), (-3.6, -.35, 0), (3.6, -.35, 0), (5.65, -.3, .85))), (ZT-.2, 1.15, ((-5.4, -.3, -.8), (-1.85, -.3, .5), (1.85, -.3, -.5), (5.4, -.3, .8)))):
            for x_, y_, r_ in L_: sculpture('gargouille', x_, y_, z_, 'gargo', sg, r_)
        for x_, r_ in ((-5.25, -.3), (-3.1, .12), (-1.35, -.15), (1.35, .15), (3.1, -.12), (5.25, .3)): sculpture('chimere', x_, -.18, Z5+.42, 'gargo', 1.0, r_)
        for x_, r_ in ((-3.6, 0), (3.6, 0)): sculpture('chimere', x_, -.25, ZT+.6, 'gargo', 1.05, r_)
        # la grande Vierge entre deux anges, devant la rose, et les statues des contreforts
        for x_, n_ in ((0, 'vierge'), (-.95, 'ange'), (.95, 'ange')): sculpture(n_, x_, -.62, Z2+.5, 'pierreNDc', .62 if x_ == 0 else .56)
        # éclairage : lumière chaude rasante sur la façade, lueur des portails
        for xx in (-3.6, 0, 3.6): lamp_light(xx, -1.4, 1.2, None, ECL, (1, .7, .42), .3)
        # la nef, le toit de plomb et la flèche
        bx(-4.4, 4.4, 3.2, 30, 0, 9.2, 'pierreND', .08)
        tiled((-4.6, 3.2, 9.2), (-4.6, 30, 9.2), (0, 30, 13.4), (0, 3.2, 13.4), 'plomb', .8, .9); tiled((4.6, 30, 9.2), (4.6, 3.2, 9.2), (0, 3.2, 13.4), (0, 30, 13.4), 'plomb', .8, .9)
        with G.at(0, 16, 13.2):
            lathe(0, 0, 0, [(.8, 0), (.8, 1.6), (.62, 1.8), (.5, 3.4), (.3, 3.6), (.22, 6.5), (.08, 9.5), (0, 10.8)], 'plomb', 8)
            for k in range(8): a = k*pi/4; line((.62*math.cos(a), .62*math.sin(a), 1.8), (.2*math.cos(a), .2*math.sin(a), 6.0), .025, 'plomb', 4)
            line((0, 0, 10.6), (0, 0, 11.4), .02, 'dore', 4); ball(0, 0, 11.0, .07, 'dore')
    S = G.sem; S['block'] += [(cx+x*sc, y-.8*sc, .45) for x in (-5.27, -1.925, 1.925, 5.27)]
