from riche import *
import ens as E; from mon import *; from far import *
from nuit89 import *
reset(88); std(); lampmat(); S = G.sem
sky('#3d5cae', '#dc8a8c', '#ffb680', sun=(-.72, .36, .44), sunE=3.3, suncol=(1, .62, .36), strength=.52, clouds=('#ffc7a4', .85), cscale=1.6, hor=.2); arealight(0, -16, 12, 12, 420, (.6, .66, 1), (0, 2, 0))
M('gravier', '#cdb892', '#a08a66', scale=9, bump=.9, var=.1, bscale=40); M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30)
briques('brique', '#b0543a', '#8a3a28', '#cbb89a'); M('marbre', '#c9c2b2', '#a39a88', scale=1.2, bump=.15, var=.08, rough=.4)
def mur_arcade(x0, x1, z1, xs, aw, ah, mat='lime', sx=.8, sz=.42, d=.12):
    """parement de pierre découpé net autour des arches (aucune pierre ne dépasse dans les ouvertures)"""
    C = []; S_ = []; z = 0; rr = 0
    while z < z1-.02:
        h = min(sz*R.uniform(.8, 1.2), z1-z); x = x0-(rr % 2)*sx*.45
        trous = []
        for c in xs:
            zc = ah-aw/2
            if z < zc: hw = aw/2
            elif z < ah: hw = math.sqrt(max(0, (aw/2)**2-(z-zc)**2))
            else: continue
            trous.append((c-hw, c+hw))
        while x < x1:
            w = sx*R.uniform(.6, 1.35); segs = [(max(x, x0), min(x+w, x1))]
            for ta, tb in trous: segs = [p for (a, b) in segs for p in ((a, min(b, ta)), (max(a, tb), b)) if p[1]-p[0] > .06]
            for a, b in segs: C.append(((a+b)/2, -d/2+R.uniform(-.03, .03), z+h/2)); S_.append((b-a-.015, d, h-.015))
            x += w
        z += h; rr += 1
    boxes(C, S_, mat, .03)
# pavillon à galerie couverte : arcades ouvertes sur la place, piliers épais, voûtes de brique à doubleaux de pierre,
# boutiques au fond de la galerie, lanternes suspendues ; on peut marcher dessous
def galerie(w, n, h1=4.0, h2=4.9, d=6, mat='brique', roofh=4.4, lit=.7, roofm='slate', prof=4.0, dorm=True, shops=None, seed=0):
    r = random.Random(seed); bw = w/n; xs = [-w/2+bw*(i+.5) for i in range(n)]; aw = bw*.56; ah = h1*.8; ep = .75
    def skip(x, z):
        for c in xs:
            if abs(x-c) < aw/2 and z < ah-aw/2: return True
            if (x-c)**2+(z-(ah-aw/2))**2 < (aw/2)**2: return True
        return False
    mur_arcade(-w/2, w/2, h1, xs, aw, ah)
    # piliers pleins entre les arches, intrados de pierre, maçonnerie au-dessus des arcs
    bords = [-w/2]+[v for c in xs for v in (c-aw/2, c+aw/2)]+[w/2]
    for a, b in zip(bords[::2], bords[1::2]): bx(a, b, .02, ep, 0, h1, 'lime', .02); bx(a-.02, b+.02, -.04, ep+.02, 0, .45, 'stone', .03); bx(a-.04, b+.04, -.06, ep+.04, ah-aw/2-.18, ah-aw/2, 'stone', .03)
    for c in xs: ring(aw, ah, .22, -.2, .02, 'stone', c, 0, n=9); ring(aw, ah, .14, .02, ep, 'stone', c, 0, n=9)
    bx(-w/2, w/2, .02, ep, ah+.12, h1, 'lime', .02)
    # la galerie : dallage, plafond de brique, doubleaux de pierre d'un pilier au mur du fond
    paving(-w/2, w/2, 0, prof, 0, 1.0, .7, 'stone')
    bx(-w/2, w/2, ep, prof+.1, h1-.2, h1+.3, 'brique', .02)
    for i in range(n+1):
        xp = -w/2+bw*i; xp = min(max(xp, -w/2+.25), w/2-.25)
        bx(xp-.24, xp+.24, ep, prof, h1-.55, h1-.2, 'stone', .03); bx(xp-.28, xp+.28, prof-.14, prof, 0, h1-.2, 'stone', .03)
    for c in xs:  # chevrons de pierre dans la voûte, comme sous les vraies arcades
        for k in range(3): yy = ep+.5+k*(prof-ep-.7)/2; bx(c-bw*.35, c+bw*.35, yy-.12, yy+.12, h1-.24, h1-.2, 'stone', .01)
    # le mur du fond et ses boutiques
    masonry(-w/2, w/2, 0, h1, prof, 'lime', .8, .42)
    bx(-w/2, w/2, prof+.08, d, 0, h1, mat)
    for k, c in enumerate(xs):
        if shops and k in shops: continue
        bwd = bw*.7; wm = r.choice(['woodR', 'woodG', 'woodB', 'woodP'])
        with G.at(c, prof, 0):
            bx(-bwd/2, bwd/2, -.12, 0, 0, 2.75, wm, .03); bx(-bwd/2-.06, bwd/2+.06, -.2, 0, 2.75, 3.05, wm, .03)
            dx = r.choice([-1, 1])*bwd*.28
            bx(dx-.38, dx+.38, -.15, -.1, 0, 2.3, wm, .02); ball(dx+.26, -.17, 1.1, .035, 'brass')
            wx0, wx1 = (-bwd/2+.12, dx-.48) if dx > 0 else (dx+.48, bwd/2-.12)
            bx(wx0, wx1, -.13, -.09, .6, 2.45, 'win' if r.random() < lit else 'glass', .005)
            for q in np.linspace(wx0, wx1, 4)[1:-1]: bx(q-.02, q+.02, -.15, -.12, .6, 2.45, wm, .004)
            bx(wx0, wx1, -.16, -.12, 1.5, 1.54, wm, .004)
    # lanternes suspendues au milieu de chaque travée
    for k, c in enumerate(xs):
        yl = (ep+prof)/2; line((c, yl, h1-.2), (c, yl, 3.15), .012, 'iron')
        lathe(c, yl, 2.72, [(.0, 0), (.09, .02), (.12, .1), (.13, .36), (.16, .4), (.04, .5)], 'iron', 8)
        flamme_gaz(c, yl, 2.8, .8); ball(c, yl, 2.92, .11, 'lampG', (1, 1, 1.5))
        if k % 2 == 0: lamp_light(c, yl, 2.7, None, 70, (1, .7, .4), .1)
    # étages : comme les autres pavillons de la place
    bx(-w/2-.15, w/2+.15, -.3, .1, h1, h1+.3, 'stone', .05); z = h1+.3
    bx(-w/2, w/2, 0, d, z, z+h2, mat, .03)
    for i in range(n+1):
        x = min(max(-w/2+bw*i, -w/2+.2), w/2-.2); bx(x-.2, x+.2, -.16, 0, z, z+h2, 'stone', .03); bx(x-.27, x+.27, -.22, 0, z+h2-.3, z+h2, 'stone', .03); bx(x-.27, x+.27, -.22, 0, z, z+.25, 'stone', .03)
    for c in xs: window(c, z+.75, bw*.36, h2*.52, r.random() < lit, frame='stone', bar='woodL', ped=True)
    z += h2; bx(-w/2-.25, w/2+.25, -.4, .1, z, z+.35, 'stone', .06)
    boxes([(x, -.25, z+.65) for x in np.arange(-w/2, w/2, .35)], (.12, .12, .55), 'stone', .03); bx(-w/2, w/2, -.33, -.17, z+.9, z+1.0, 'stone', .03)
    roof(w, d, z+.35, roofh, 'mansard', roofm, ov=.0, dorm=n if dorm else 0, chim=0)
    P = G.xf(np.array([[c, ep*.5, 0] for c in [(a+b)/2 for a, b in zip(bords[::2], bords[1::2])]]))
    for p_ in P: S['block'].append((p_[0], p_[1], .55))
    return xs

Glow('lantG', '#ffcf86', 9, .2, '#fff0d0')
# le sol : allées de gravier en croix et en tour, quatre pelouses bordées de pierre
bx(-60, 60, -14, 60, -.4, 0, 'gravier', 0)
for sx in (-1, 1):
    for y0, y1 in ((-7.6, -1.2), (2.0, 9.4)):
        x0, x1 = sorted((sx*1.9, sx*12.6)); bx(x0, x1, y0, y1, 0, .07, 'gazon', .03); bx(x0-.12, x1+.12, y0-.12, y1+.12, 0, .05, 'stoneD', .02)
# au centre : Louis XIII à cheval, marbre blanc, sur un haut piédestal à moulures, entouré d'une grille basse
m = 'marbre'
with G.at(0, .5, 0):
    bx(-2.1, 2.1, -1.35, 1.35, 0, .2, 'stone', .04); bx(-1.85, 1.85, -1.1, 1.1, .2, .45, 'stone', .05); bx(-1.5, 1.5, -.82, .82, .45, .72, m, .05); bx(-1.32, 1.32, -.68, .68, .72, 2.55, m, .04)
    bx(-1.42, 1.42, -.76, .76, 2.4, 2.55, m, .03); bx(-1.55, 1.55, -.88, .88, 2.55, 2.72, m, .05); bx(-1.45, 1.45, -.78, .78, 2.72, 2.84, m, .03)
    bx(-.95, .95, -.72, -.68, 1.0, 2.15, 'stoneD', .02); bx(-1.02, 1.02, -.7, -.67, .93, 2.22, m, .02); [bx(q-.04, q+.04, -.72, -.68, .8, 2.3, m, .01) for q in (-1.2, 1.2)]
    railing([(-2.05, -1.3, .2), (2.05, -1.3, .2), (2.05, 1.3, .2), (-2.05, 1.3, .2), (-2.05, -1.3, .2)], .55, 'ironG', .14, .012)
    with G.at(0, 0, 2.84, sc=1.12):
        # le cheval, de profil, antérieur levé
        ball(0, 0, 1.3, .5, m, (1.45, .8, .86)); ball(.58, 0, 1.38, .47, m, (1.0, .84, .98)); ball(-.62, 0, 1.4, .5, m, (1.02, .86, .98))
        tube([(.72, 0, 1.52), (.98, 0, 1.92), (1.14, 0, 2.28), (1.22, 0, 2.5)], [.38, .28, .2, .17], m, 12)
        tube([(1.16, 0, 2.52), (1.42, 0, 2.46), (1.66, 0, 2.26), (1.75, 0, 2.12)], [.19, .18, .125, .1], m, 10); ball(1.76, 0, 2.1, .1, m, (1, 1, .85))
        for q in (-1, 1): tube([(1.14, q*.1, 2.64), (1.1, q*.12, 2.82)], [.05, .012], m, 6); ball(1.4, q*.14, 2.5, .03, 'stoneD')
        tube([(1.06, 0, 2.74), (.9, 0, 2.42), (.72, 0, 2.02), (.56, 0, 1.8)], [.05, .1, .1, .05], m, 6)
        tube([(-1.08, 0, 1.62), (-1.36, 0, 1.52), (-1.52, 0, 1.1), (-1.44, 0, .6), (-1.5, 0, .35)], [.1, .13, .12, .08, .02], m, 8)
        for q in (-1, 1):
            tube([(-.7, q*.25, 1.3), (-.92, q*.26, .86), (-.74, q*.26, .44), (-.8, q*.26, .12)], [.21, .13, .075, .07], m, 8); lathe(-.8, q*.26, 0, [(.1, 0), (.085, .12)], m, 8)
        tube([(.62, .23, 1.25), (.67, .24, .8), (.64, .24, .42), (.67, .24, .12)], [.17, .11, .07, .065], m, 8); lathe(.67, .24, 0, [(.1, 0), (.085, .12)], m, 8)
        tube([(.64, -.23, 1.25), (1.0, -.24, 1.06), (1.04, -.24, .68), (.86, -.24, .52)], [.17, .11, .07, .06], m, 8); ball(.83, -.24, .47, .085, m)
        # tapis de selle, cavalier en cuirasse et manteau, bras tendu, bâton de commandement
        ball(-.05, 0, 1.52, .42, m, (1.15, 1.02, .62)); [bx(-.5, .42, q*.4-.02, q*.4+.02, 1.2, 1.6, m, .02) for q in (-1, 1)]
        for q in (-1, 1): tube([(-.04, q*.26, 1.78), (.24, q*.42, 1.5), (.22, q*.44, 1.08), (.34, q*.44, .96)], [.15, .125, .085, .07], m, 8)
        lathe(-.06, 0, 1.72, [(.24, 0), (.27, .22), (.31, .5), (.24, .66), (.11, .74), (.09, .8)], m, 12); tube([(-.12, 0, 2.44), (-.4, 0, 2.05), (-.6, 0, 1.66), (-.78, 0, 1.5)], [.2, .3, .28, .1], m, 10)
        ball(-.04, 0, 2.68, .165, m, (1, .95, 1.08)); ball(-.12, 0, 2.63, .2, m, (.9, 1.08, 1.1)); ball(.11, 0, 2.66, .035, m); [tube([(-.12, q*.14, 2.6), (-.2, q*.17, 2.42), (-.16, q*.2, 2.3)], [.09, .08, .05], m, 6) for q in (-1, 1)]
        lathe(-.04, 0, 2.8, [(.19, 0), (.2, .03), (.06, .08)], m, 12)
        tube([(-.04, -.3, 2.34), (.28, -.42, 2.22), (.64, -.46, 2.36)], [.095, .078, .06], m, 8); ball(.68, -.46, 2.38, .065, m); tube([(.6, -.46, 2.3), (.98, -.48, 2.56)], .028, m, 6)
        tube([(-.04, .3, 2.34), (.26, .3, 2.02), (.5, .16, 1.96)], [.095, .078, .06], m, 8); tube([(.5, .1, 1.98), (1.0, .14, 2.12), (1.62, .1, 2.22)], .012, m, 5); tube([(.5, -.1, 1.98), (1.0, -.14, 2.12), (1.62, -.1, 2.22)], .012, m, 5)
S['block'].append((0, .5, 2.3))
# les fontaines à vasques
def fontaine(x, y):
    bassin(x, y, 1.7); lathe(x, y, .4, [(.3, 0), (.22, .5), (.2, .85), (.95, 1.0), (1.0, 1.08), (.9, 1.08), (.2, .98)], 'stone', 22); lathe(x, y, 1.36, [(.16, 0), (.12, .4), (.5, .5), (.52, .56), (.1, .52)], 'stone', 18)
    S['pts'][[k for k in S['pts'] if k.startswith('eau')][-1]] = [x, y, 2.0, 1.6]
fontaine(-7.2, -4.4); fontaine(7.2, -4.4); fontaine(-7.2, 5.6); fontaine(7.2, 5.6)
# tilleuls taillés, bancs, réverbères
for k, (x, y) in enumerate(((-11.6, -1.0), (13.1, -2.2), (-11.4, 9.6), (11.4, 9.6), (-13.2, 4.6), (13.2, 4.6), (-12.6, -7.4))): tree(x, y, 0, 5.0, 1.9, 'leafA' if k % 3 == 0 else 'leaf', 7000, 200+k, ring_=False); S['block'].append((x, y, .5))
for x, y in ((-6.5, 10.6), (6.5, 10.6)): bench(x, y)
lamppost(-1.6, -1.7, 0, 3.2, 'L0', 560); lamppost(1.7, 2.6, 0, 3.2, 'L1', 560); lamppost(0, 10.6, 0, 3.2, 'L2', 560); [lamppost(x, y, 0, 3.2, None, 420) for x, y in ((-13.4, -4), (-8.5, 10.8), (8.5, 10.8))]
# la grille du square, ouverte au milieu
# deux autres portillons ouverts, de part et d'autre de la statue, pour rejoindre les arcades
for s in (-1, 1):
    for a, b in ((1.6, 10.0), (11.8, 15.5)): railing([(s*a, 11.6, 0), (s*b, 11.6, 0)], 1.1, 'ironG', .2, .018)
    for x in (1.6, 10.0, 11.8): lathe(s*x, 11.6, 0, [(.16, 0), (.14, 1.3), (.2, 1.4), (0, 1.7)], 'ironG', 8)
# les pavillons de brique et de pierre, arcades au rez-de-chaussée, hauts toits d'ardoise
paving(-40, 40, 11.9, 15.4, 0, 1.2, .8, 'stone')
# le fond : deux ailes à galerie de part et d'autre du pavillon du Roi, qui a lui aussi son passage voûté
for s_, x0, x1 in ((-1, -23, -4.2), (1, 4.2, 23)):
    with G.at((x0+x1)/2, 15.4, 0): xs = galerie(x1-x0, 7, prof=4.0, shops=[6] if s_ < 0 else None, seed=3+s_)
with G.at(0, 14.9, 0): galerie(8.4, 3, h1=4.6, h2=6.6, d=7, roofh=6.2, lit=1, prof=4.5, seed=9)
for s in (-1, 1):
    with G.at(s*18.6, 2.6, 0, rz=s*-1.32): galerie(28, 11, prof=4.0, seed=12+s)
# la boutique de la Comtesse, au fond de la galerie, dans la travée la plus proche du pavillon du Roi
BX = -23+18.8/7*6.5
with G.at(BX, 15.4, 0):
    E.bandeau('b_comt', 0, -.33, 3.95, .45, glow=0); E.potence_plat('p_comt', -1.92, -.1, 3.7, .8)
    M('soieV', '#d8483a', '#f0c050', scale=1.2, bump=.05, var=.6, rough=.5)
    with G.at(0, 4.0, 0):  # la devanture, contre le mur du fond
        # devanture en bois qui avance dans la galerie, l'enseigne peinte au-dessus de la porte et de la vitrine
        bx(-1.0, 1.0, -.85, 0, 0, 2.6, 'woodR', .03); bx(-1.06, 1.06, -.93, 0, 2.27, 2.6, 'woodR', .03); bx(-1.1, 1.1, -.97, 0, 2.6, 2.68, 'woodL', .02)
        E.bandeau('b_comt', 0, -.94, 1.99, .26, glow=0)
        bx(-.9, -.08, -.87, -.83, .5, 1.92, 'win', .01); bx(.1, .88, -.88, -.84, 0, 1.94, 'woodG', .02); ball(.76, -.9, 1.0, .035, 'brass')
        for q in (-.5, ): bx(q-.02, q+.02, -.89, -.85, .5, 1.92, 'woodR', .004)
        for s_ in (-1, 1): lathe(s_*1.15, -.5, 1.9, [(.0, 0), (.11, .05), (.13, .28), (.08, .42), (0, .5)], 'brass', 12); lamp_light(s_*1.15, -.65, 2.14, None, 70, (1, .72, .38), .12)
        line((-.45, -.95, 3.2), (-.45, -1.25, 3.2), .02, 'iron'); lathe(-.45, -1.25, 2.7, [(.04, 0), (.2, .13), (.27, .37), (.23, .53), (.11, .64), (0, .66)], 'soieV', 18); lathe(-.45, -1.25, 2.43, [(.07, 0), (.08, .11)], 'woodL', 10)
        lamp_light(-.4, -.8, 1.4, None, 60, (1, .7, .4), .2)
S['pts']['boutique'] = [BX, 18.0, 0]
ville_fond(26, 60, 26)
bouche(7.4, .4, -pi/2)
PEL = ((-7.6, -1.2), (2.0, 9.4))
# les pelouses : brins d'herbe, feuilles mortes, plates-bandes fleuries le long des allées
for sx in (-1, 1):
    n = 5200; X = NR.uniform(2.1, 12.4, n)*sx; Y = NR.uniform(-7.5, 8.5, n); ok = np.array([any(a+.1 < y < b-.1 and math.hypot(abs(x)-7.25, y-(a+b)/2) > 2.1 for a, b in PEL) for x, y in zip(X, Y)]); leaves(np.stack([X[ok], Y[ok], np.full(ok.sum(), .11)], 1), .13, 'leaf', flat=.6)
    for a, b in PEL:
        for y in np.arange(a+.55, b-.4, .8): bush(sx*2.35, y, .2, .34, 'leaf', s=(.8, 1.2, .6), fl=('flower', 'flowerV')[int(y*3) % 2])
        n = 260; X = NR.uniform(2.2, 12.3, n)*sx; Y = NR.uniform(a, b, n); q = np.hypot(np.abs(X)-7.25, Y-(a+b)/2) > 2.1; X, Y = X[q], Y[q]; n = len(X); leaves(np.stack([X, Y, np.full(n, .13)], 1), .15, 'leafA', flat=.9)
S['walk'] += [[(-13, -9, 0), (13, -9, 0), (13, 11, 0), (-13, 11, 0)], [(-20, 11.6, 0), (20, 11.6, 0), (20, 19.4, 0), (-20, 19.4, 0)]]; S['pts'].update(start=[0, -6, 0])
paving(-30, 30, -21, -9.6, 0, 1.2, .8, 'stone'); bx(-31, 31, -22, -9.6, -.4, -.11, 'joint')
go('vosges', dict(pos=(0, -27, 12.6), look=(0, 2.2, 3.2), fov=38), ['L0', 'L1', 'L2'], fog=('#d88f8c', 36, 130, .6, 0))
