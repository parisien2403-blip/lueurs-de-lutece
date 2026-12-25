# L'Exposition universelle de 1889 : palais latéraux à dôme bleu, Dôme central polychrome, verrière de la Galerie des Machines
from gare_kit import *; from far import *; from nuit89 import *; from mon import *
def mats_x():
    M('ferB', '#7fa8b8', '#4e7888', scale=2, bump=.1, var=.06, rough=.45, metal=.15); M('terre', '#c8764c', '#94482a', scale=2.2, bump=.35, var=.12, rough=.75); M('creme', '#ecdcb8', '#cbb488', scale=1.8, bump=.15, var=.08, rough=.7); M('faiT', '#2f8fa0', '#17606e', scale=2.6, bump=.12, var=.3, rough=.18); M('faiB', '#2a5aa0', '#183a70', scale=2.6, bump=.12, var=.3, rough=.18); M('faiJ', '#e0a83a', '#a87418', scale=2.6, bump=.1, var=.2, rough=.2); M('faiR', '#a83a2c', '#74201a', scale=2.6, bump=.1, var=.2, rough=.2)
    M('orE', '#e8b850', '#a06c1c', metal=.8, rough=.32, scale=3, bump=.2, var=.12); Glow('verriere', '#ffb454', 1.7, .35, '#ffd98a'); Glow('vitN', '#ffc470', .62, .5, '#ffdc9a'); Glow('verT', '#54649c', .42, .35, '#7a88bc'); Glow('horl', '#ffe2a0', 1.5, .1, '#fff0c8')
def coupole(x, y, z, r, k=1.05, n=16, m='faiT', cotes='orE', bandes=True):
    """coupole de tuiles émaillées, côtes dorées, écailles de couleur, lanternon"""
    P = [(1.0, 0), (1.03, .28), (.99, .58), (.87, .9), (.66, 1.18), (.4, 1.38), (.18, 1.46)]; lathe(x, y, z, [(r*1.12, 0), (r*1.16, .1*r), (r*1.04, .15*r)], 'orE', 48); Z0 = z+.14*r
    if bandes:   # les écailles, en rangs de couleurs alternées
        U = np.linspace(0, 1, 15); q = np.interp(U*1.46, [p[1] for p in P], [p[0] for p in P])
        for i in range(14): lathe(x, y, 0, [(q[i]*r, Z0+U[i]*1.46*r*k), (q[i+1]*r, Z0+U[i+1]*1.46*r*k)], (m, m, 'faiB', m, 'faiJ')[i % 5], 48, cap=False)
    else: lathe(x, y, Z0, [(p*r, q_*r*k) for p, q_ in P], m, 40)
    for q_ in range(n): a = q_*2*pi/n; tube([(x+p*r*1.015*math.cos(a), y+p*r*1.015*math.sin(a), Z0+h*r*k) for p, h in P], r*.024, cotes, 6)
    lathe(x, y, Z0+1.42*r*k, [(r*.2, 0), (r*.2, r*.24), (r*.27, r*.29), (r*.13, r*.46), (r*.035, r*.6), (0, r*.9)], 'orE', 18)
    for q_ in range(n//2):   # œils-de-bœuf allumés
        a = (q_+.5)*4*pi/n
        with G.at(x+r*1.0*math.cos(a), y+r*1.0*math.sin(a), Z0+.36*r, rz=a+pi/2): lathe(0, 0, 0, [(0, 0)], 'orE', 3) if False else (tube([(r*.1*math.cos(t), -.03*r, r*.1*math.sin(t)) for t in np.linspace(0, 2*pi, 17)], r*.025, 'orE', 6), plate([(r*.09*math.cos(t), r*.09*math.sin(t)) for t in np.linspace(0, 2*pi, 15)[:-1]], -.03*r, .02, 'verriere'))
def galerie_p(L, n, h=6.4, dome=True, r=3.4):
    """façade d'un palais (local : x le long, -y vers le jardin) : arcades de terre cuite, vitrages allumés, frise de faïence, loggia, grand pavillon à dôme au milieu"""
    p = L/n; bx(-L/2, L/2, .5, 8, 0, h, 'creme', .03); bx(-L/2, L/2, -.1, .6, 0, .5, 'stone', .03)
    for i in range(n):
        x = -L/2+p*(i+.5)
        if dome and abs(x) < 4.6: continue
        ring(p*.66, h*.68, .26, -.12, .52, 'terre', x, .5, n=12); plate(arch(p*.66, h*.68, x=x, z=.5), .36, .42, 'vitN'); [bx(x+q-.04, x+q+.04, .28, .36, .5, h*.7, 'ferB', 0) for q in (-p*.17, 0, p*.17)]; bx(x-p*.33, x+p*.33, .28, .36, h*.42, h*.42+.08, 'ferB', 0); lathe(x, 0, 0, [(0, 0)], 'orE', 3) if False else ball(x, -.14, .5+h*.68+.1, .16, 'faiJ')
    for i in range(n+1):
        x = -L/2+p*i
        if dome and abs(x) < 4.2: continue
        bx(x-.26, x+.26, -.25, .5, 0, h, 'ferB', .03); bx(x-.17, x+.17, -.29, -.24, .9, h-.7, 'terre', .01); [bx(x-.1, x+.1, -.32, -.28, q, q+.34, m, .01) for q, m in zip(np.arange(1.2, h-1.1, .62), ('faiT', 'faiJ', 'faiB')*4)]; line((x, .1, h+.9), (x, .1, h+2.6), .03, 'ferB', 5); lathe(x, .1, h+.75, [(.2, 0), (.24, .12), (.08, .3), (.12, .4), (0, .55)], 'orE', 10)
    bx(-L/2-.2, L/2+.2, -.35, .6, h, h+.16, 'orE', .02); bx(-L/2, L/2, -.2, .6, h+.16, h+.72, 'faiB', .01); boxes([(x, -.22, h+.44) for x in np.arange(-L/2+.3, L/2, .6)], (.3, .05, .3), 'faiJ', .01, ry=pi/4); bx(-L/2-.25, L/2+.25, -.45, .6, h+.72, h+.9, 'creme', .03)
    G.add([(-L/2, .2, h+.9), (L/2, .2, h+.9), (L/2, 5, h+3.2), (-L/2, 5, h+3.2)], [np.array([[0, 1, 2, 3]])], 'vitN'); [line((x, .15, h+.95), (x, 5, h+3.25), .05, 'ferB', 4) for x in np.arange(-L/2, L/2+.1, p/2)]
    for q in (-1, 1):   # les bouts : une grande baie en arc, bandeau et pignon
        with G.at(q*L/2, 4.2, 0, rz=q*pi/2): ring(3.6, h*.8, .3, -.22, .05, 'terre', 0, .5, n=16); plate(arch(3.6, h*.8, n=16, z=.5), -.08, .0, 'vitN'); [bx(x_-.05, x_+.05, -.16, -.06, .5, h*.8, 'ferB', 0) for x_ in (-.9, 0, .9)]; [bx(x_-.3, x_+.3, -.3, .05, 0, h, 'ferB', .03) for x_ in (-3.3, 3.3)]; bx(-3.8, 3.8, -.26, .05, h, h+.16, 'orE', .02); bx(-3.8, 3.8, -.2, .05, h+.16, h+.72, 'faiB', .01); boxes([(x_, -.22, h+.44) for x_ in np.arange(-3.4, 3.5, .6)], (.3, .05, .3), 'faiJ', .01, ry=pi/4); G.add([(-4.0*q, .02, h+.7), (4.0*q, .02, h+.7), ((.8 if q > 0 else -.8)*1, .02, h+3.2), (4.0*q if False else 4.0*q, .02, h+3.2)], [np.array([[0, 1, 3, 2], [2, 3, 1, 0]])], 'creme')
    if dome:
        bx(-4.6, 4.6, -1.2, 9, 0, h+3.4, 'creme', .05); ring(4.6, h+1.6, .6, -1.7, -1.1, 'terre', 0, .4, n=18); ring(4.0, h+1.3, .22, -1.6, -1.1, 'faiT', 0, .4, n=18); plate(arch(3.8, h+1.2, n=18, z=.4), -1.32, -1.26, 'verriere'); [bx(q-.06, q+.06, -1.42, -1.32, .4, h+.4, 'orE', 0) for q in (-1.2, -.4, .4, 1.2)]; bx(-1.9, 1.9, -1.44, -1.32, h*.52, h*.52+.14, 'orE', 0)
        for s in (-1, 1): bx(s*3.7-.55, s*3.7+.55, -1.6, 0, 0, h+3.6, 'ferB', .04); [bx(s*3.7-.34, s*3.7+.34, -1.66, -1.58, q, q+.7, m, .02) for q, m in zip(np.arange(.9, h+2.6, 1.05), ('faiT', 'faiR', 'faiB', 'faiJ')*3)]; coupole(s*3.7, -.8, h+3.7, .62, 1.1, 8, 'faiB', bandes=False)
        bx(-4.8, 4.8, -1.75, 9, h+3.2, h+3.7, 'orE', .04); lathe(0, 3.6, h+3.6, [(r*1.05, 0), (r*1.05, 1.5), (r*1.12, 1.6)], 'creme', 32)
        for q in range(16):
            a = q*pi/8
            with G.at(r*1.06*math.cos(a), 3.6+r*1.06*math.sin(a), h+3.8, rz=a+pi/2): plate(arch(.62, 1.05), -.05, .0, 'verriere'); ring(.62, 1.05, .1, -.1, .02, 'terre', n=8)
        coupole(0, 3.6, h+5.2, r, 1.05, 16)
def dome_central(k=1.0, detail=True):
    """le Dôme central (local, façade en y=0) : porche monumental à verrière, tours à pans, tambour, grande coupole, la France au sommet"""
    W = 9.0; H = 11.5
    bx(-W, W, 0, 14, 0, H, 'creme', .06); bx(-W-.3, W+.3, -.5, .3, 0, .7, 'stone', .04)
    # le grand arc : anneaux de fer bleu, faïence, or, terre cuite
    for w, h, t, y0, m in ((10.4, 10.2, .8, -1.5, 'ferB'), (9.6, 9.75, .42, -1.3, 'faiB'), (9.0, 9.4, .3, -1.15, 'orE'), (8.4, 9.05, .5, -.95, 'terre')): ring(w, h, t, y0, .1, m, 0, 0, n=30)
    [ball(5.05*math.cos(t), -1.36, 5.0+5.05*math.sin(t), .17, 'faiJ') for t in np.linspace(0, pi, 25)]; [ball(q*5.05, -1.36, z, .17, 'faiJ') for q in (-1, 1) for z in np.arange(.9, 5, .66)]
    plate(arch(8.4, 9.05, n=30), -.25, -.15, 'verriere'); R_ = 4.2; zc = 9.05-4.2
    for t in np.linspace(.0, pi, 13): line((R_*.28*math.cos(t), -.4, zc+R_*.28*math.sin(t)), (R_*.99*math.cos(t), -.4, zc+R_*.99*math.sin(t)), .07, 'ferB', 6)
    for q in (.28, .62, .985): tube([(R_*q*math.cos(t), -.42, zc+R_*q*math.sin(t)) for t in np.linspace(0, pi, 33)], .08, 'orE', 6)
    [plate([(R_*.78*math.cos(t)+.3*math.cos(u), zc+R_*.78*math.sin(t)+.3*math.sin(u)) for u in np.linspace(0, 2*pi, 13)[:-1]], -.5, -.36, m) for t, m in zip(np.linspace(.26, pi-.26, 9), ('faiB', 'faiR', 'faiJ', 'faiT')*3)]
    bx(-4.2, 4.2, -.62, -.2, zc-.22, zc+.22, 'orE', .02); bx(-4.1, 4.1, -.66, -.6, zc-.14, zc+.14, 'faiB', .01); [bx(x-.07, x+.07, -.42, -.2, 3.3, zc, 'ferB', 0) for x in np.arange(-3.5, 3.6, 1.0)]; bx(-4.2, 4.2, -.55, -.2, 3.2, 3.42, 'orE', .02)
    for x in (-2.7, 0, 2.7):   # trois portes
        ring(1.9, 3.0, .2, -.7, -.2, 'terre', x, 0, n=10); [(bx(min(x+q*.03, x+q*.92), max(x+q*.03, x+q*.92), -.46, -.36, .08, 2.1, 'woodR', .02), bx(min(x+q*.18, x+q*.78), max(x+q*.18, x+q*.78), -.5, -.44, .9, 1.95, 'verriere', .01), ball(x+q*.12, -.52, 1.05, .05, 'orE')) for q in (-1, 1)]; bx(x-.95, x+.95, -.5, -.36, 2.1, 2.2, 'orE', .01)
    # les pylônes : fer bleu, panneaux de faïence, blasons, et leurs lanternons
    for s in (-1, 1):
        bx(s*7.3-1.5, s*7.3+1.5, -1.9, .2, 0, H+1.4, 'ferB', .06); bx(s*7.3-1.7, s*7.3+1.7, -2.1, .3, 0, 1.0, 'stone', .05)
        for z0, z1, m, m2 in ((1.5, 4.4, 'faiT', 'faiJ'), (4.9, 7.6, 'faiR', 'creme'), (8.1, 10.9, 'faiB', 'faiJ')):
            bx(s*7.3-1.12, s*7.3+1.12, -1.98, -1.88, z0, z1, 'orE', .02); bx(s*7.3-1.02, s*7.3+1.02, -2.02, -1.94, z0+.1, z1-.1, m, .02); zc_ = (z0+z1)/2; [plate([(s*7.3+q*math.cos(u), zc_+q*1.15*math.sin(u)) for u in np.linspace(0, 2*pi, 25)[:-1]], y_, y_+.05, mm) for q, y_, mm in ((.78, -2.07, 'orE'), (.66, -2.1, m2), (.36, -2.14, m))]; [ball(s*7.3+a*.82, -2.04, zc_+b*(z1-z0)*.36, .1, 'orE') for a in (-1, 1) for b in (-1, 1)]
        bx(s*7.3-1.75, s*7.3+1.75, -2.15, .3, H+1.2, H+1.6, 'orE', .04); lathe(s*7.3, -.8, H+1.5, [(1.3, 0), (1.3, 1.5), (1.42, 1.6)], 'creme', 8, smooth=False); [plate_v(s*7.3, -.8, H+1.7, 1.24, a) for a in np.arange(8)*pi/4+pi/8]; coupole(s*7.3, -.8, H+3.1, 1.32, 1.15, 8, 'faiT', bandes=detail)
        if detail: lathe(s*7.3, -2.7, 0, [(.75, 0), (.75, .9), (.85, 1.0)], 'stone', 8, smooth=False); sculpture('assise' if s > 0 else 'assise', s*7.3, -2.7, 1.0, 'statM', 1.15, 0)
    bx(-W-.2, W+.2, -1.6, .3, H, H+.3, 'orE', .03); bx(-5.75, 5.75, -1.62, 0, 10.45, H+.1, 'faiB', .02); text('EXPOSITION UNIVERSELLE', 0, -1.66, 10.98, .86, 'horl') if detail else None; bx(-W, W, -1.3, .3, H+.3, H+1.0, 'creme', .03); balustre([(-5.6, -1.1, H+1.0), (5.6, -1.1, H+1.0)], .7, 'orE', .5)
    # le tambour et la grande coupole
    cyl(0, 7, H, 7.0, 3.4, 'creme', 48); lathe(0, 7, H+3.3, [(7.15, 0), (7.3, .2), (7.1, .4)], 'orE', 48)
    for q in range(24):
        a = q*2*pi/24
        if math.sin(a) < .4:
            with G.at(7.02*math.cos(a), 7+7.02*math.sin(a), H+.5, rz=a+pi/2): ring(1.15, 2.5, .18, -.2, .05, 'terre', 0, 0, n=10); plate(arch(1.15, 2.5), -.08, .02, 'verriere'); bx(.68, .98, -.18, .05, 0, 2.7, 'faiT', .02)
    coupole(0, 7, H+3.6, 6.6, .98, 24, 'faiT')
    lathe(0, 7, H+13.6, [(.9, 0), (.7, .3), (.6, .9), (.9, 1.05)], 'orE', 16); sculpture('victoire', 0, 7, H+14.6, 'orE', 1.7, 0)
def plate_v(x, y, z, r, a):
    with G.at(x+r*math.cos(a), y+r*math.sin(a), z, rz=a+pi/2): plate(arch(.55, 1.0), -.06, .0, 'verriere')
def machines_toit(y, w=60, h=21, d=26):
    """la verrière de la Galerie des Machines, qui dépasse derrière le Dôme"""
    U = np.linspace(-1, 1, 41); f = lambda u: h*(1-abs(u)**1.5*.62)
    for i in range(40): a, b = U[i], U[i+1]; G.add([(a*w, y, f(a)), (b*w, y, f(b)), (b*w, y+d, f(b)), (a*w, y+d, f(a))], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'verT'); quad((a*w, y, 0), (b*w, y, 0), (b*w, y, f(b)), (a*w, y, f(a)), 'verT')
    for u in U: line((u*w, y-.1, 0), (u*w, y-.1, f(u)), .14, 'ferB', 5); line((u*w, y, f(u)+.08), (u*w, y+d, f(u)+.08), .14, 'ferB', 5)
    [tube([(u*w, y-.12, f(u)*q) for u in U], .2 if q == 1 else .1, 'ferB', 6) for q in (1, .93, .82, .7, .58, .46)]
