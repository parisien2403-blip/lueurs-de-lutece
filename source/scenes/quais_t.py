from riche import *
reset(21); std(); lampes()
S = G.sem
sky('#1d2c5c', '#6f6a9c', '#e79a7c', sun=(.55, .5, .5), sunE=1.5, suncol=(.62, .7, 1), strength=.6, clouds=('#c58a9a', .8), cscale=1.5, hor=.16, stars=2)
arealight(-4, -16, 14, 14, 900, (.5, .6, 1), (0, 2, 0)); arealight(9, -6, 12, 9, 260, (1, .68, .5), (0, 3, 0))
eau('waterS')
# quay level z=0 ; river z=-2.2 beyond y>6 ; upper wall on left
paving(-16, 14, -9, 5.4, 0, 1.15, .7, 'stoneD'); bx(-17, 14.5, -10, 5.5, -.4, -.11, 'joint')
boxes([(x, 5.75, -.06) for x in np.arange(-16, 14, 1.3)], (1.27, .75, .38), 'stone', .06)
with G.at(0, 6.05, 0): masonry(-16, 14, -2.8, -.22, 0, 'stoneD', .9, .42)
quad((-80, 5.8, -2.1), (80, 5.8, -2.1), (80, 90, -2.1), (-80, 90, -2.1), 'waterS')
# steps down to the water and the pontoon
for s in (9.5,):
    bx(s-1.4, s+3.2, 6.1, 8.4, -1.95, -1.8, 'woodL', .03); boxes([(s-1.3+k*.3, 7.25, -1.76) for k in range(16)], (.27, 2.35, .07), 'woodL', .015); [cyl(x, y, -3, .13, 1.9, 'wood') for x in (s-1.3, s+.9, s+3.1) for y in (6.3, 8.3)]
# boat : Seraphine's barge with balloon basket
def hull(x, y, L, W, H, mat, rz=0, z=-2.3):
    with G.at(x, y, z, rz):
        n = 24; m = 7; V = []
        for i in range(n+1):
            t = -1+2*i/n; w = W*(1-abs(t)**3.2)+.06; sh = H+.5*abs(t)**3
            for j in range(m): a = j/(m-1)*pi; V.append((t*L, -math.cos(a)*w, sh-math.sin(a)**.6*sh*.98))
        F = np.array([[i*m+j, (i+1)*m+j, (i+1)*m+j+1, i*m+j+1] for i in range(n) for j in range(m-1)]); G.add(V, [F], mat)
        bx(-L*.8, L*.8, -W*.85, W*.85, H*.7, H*.78, 'woodL', .02)
        for s in (0, m-1): tube([V[i*m+s] for i in range(n+1)], .07, 'woodL', 6)
hull(-.9, 8.6, 4.4, 1.35, 1.75, 'woodG')
with G.at(-3.2, 8.6, -.95):
    bx(-1.3, 1.1, -.95, .95, 0, 1.35, 'woodR', .04); bx(-1.45, 1.25, -1.1, 1.1, 1.35, 1.47, 'woodL', .03)
    with G.at(0, -.95, 0): window(-.6, .45, .5, .55, True, 'woodL', nz=2, sill=False); window(.45, .45, .5, .55, True, 'woodL', nz=2, sill=False)
    lathe(.6, .2, 1.45, [(.1, 0), (.1, .8), (.16, .82), (.16, .9), (.05, .95)], 'iron', 12); potplant(-.8, -.5, 1.47, .17, fl='flower')
crate(2.0, 8.9, -.95, .5, .2); tube([(2.6, 7.6, -.6), (2.9, 6.6, -.5), (3.0, 5.9, .25)], .03, 'cloth')
def balloon(x, y, z, r=2.1, basket=True):
    with G.at(x, y, z):
        seg = 32; pr = [(.42, -1.52), (.62, -1.3), (.86, -.95), (1.0, -.45), (1.04, 0), (.98, .42), (.8, .78), (.5, 1.03), (.2, 1.13), (0, 1.15)]
        from numpy import interp; hs = np.linspace(-1.52, 1.15, 26); rs = interp(hs, [p[1] for p in pr], [p[0] for p in pr]); an = np.arange(seg+1)*2*pi/seg
        for k in range(seg):
            V = []; 
            for rr, h in zip(rs, hs):
                for t in (0, .5, 1): a = an[k]+t*2*pi/seg; q = rr*(1+.03*math.sin(pi*t)); V.append((r*q*math.cos(a), r*q*math.sin(a), r*h))
            F = np.array([[i*3+j, i*3+j+1, i*3+j+4, i*3+j+3] for i in range(25) for j in range(2)]); G.add(V, [F[:24], F[34:]], ['clothR', 'clothW'][(k//2) % 2], True); G.add(V, [F[24:34]], 'silkB', True)
        for h_ in (-.36*r*.98, .34*r): lathe(0, 0, h_, [(r*1.055, 0), (r*1.06, .07), (r*1.04, .1)], 'brass', 40, cap=False)
        lathe(0, 0, r*1.13, [(.25, 0), (.18, .12), (.05, .2), (.06, .4), (0, .55)], 'brass', 14)
        for k in range(8): a = k*pi/4; ball(1.07*r*math.cos(a), 1.07*r*math.sin(a), 0, .13, 'brass'); b = (a+pi/8); tube([(1.06*r*math.cos(a+t*pi/4), 1.06*r*math.sin(a+t*pi/4), -.28*r*math.sin(pi*t)) for t in np.linspace(0, 1, 8)], .05, 'clothW', 5)
        if basket:
            for k in range(8): a = k*pi/4; line((.5*r*.85*math.cos(a), .5*r*.85*math.sin(a), -1.5*r), (.5*math.cos(a), .5*math.sin(a), -2.25*r), .015, 'cloth', 4)
            lathe(0, 0, -2.75*r, [(.5, 0), (.6, .5), (.64, .95), (.69, 1.0), (.64, 1.06), (.58, 1.0), (.5, .3)], 'woodL', 16); lathe(0, 0, -1.95*r, [(.12, 0), (.2, .3), (.1, .34)], 'brass', 10)
M('silkB', '#2d4f9a', '#1c3068', scale=2, bump=.2, var=.05)
pass
for x in (-7.4, -.3, 7.2): lathe(x, 5.75, .12, [(.16, 0), (.13, .12), (.12, .3), (.2, .36), (.2, .46), (.05, .5)], 'iron', 12)
# --- bouquinistes : green boxes on the parapet, left
with G.at(-9.2, -.2, 0, rz=.98):
    masonry(-7, 7, 0, 1.15, 0, 'stone', .8, .38); bx(-7, 7, -.2, .5, 1.15, 1.3, 'stone', .04); masonry(-7, 7, 1.0, 6, 2.6, 'stoneD', .8, .42); bx(-7, 7, .3, 2.7, 1.0, 1.1, 'stoneD')
    for bxk, x in enumerate((-4.4, -1.9, .6, 3.1)):
        bx(x-1.08, x+1.08, -.62, .42, 1.3, 1.36, 'ironG', .015); 
        for s in (-1, 1): bx(x+s*1.08-.02, x+s*1.08+.02, -.62, .42, 1.3, 1.78, 'ironG', .01)
        bx(x-1.08, x+1.08, .38, .42, 1.3, 1.95, 'ironG', .01); box(x, .2, 2.28, 2.2, 1.12, .05, 'ironG', .015, rx=.55); bx(x-1.08, x+1.08, -.64, -.6, 1.3, 1.5, 'ironG', .01)
        for s in (-1, 1): line((x+s*1.0, -.55, 1.5), (x+s*1.0, -.2, 2.1), .012, 'iron', 5)
        for row, yy in enumerate((-.42, -.1, .2)):
            xx = x-1.0
            while xx < x+.95: w = R.uniform(.035, .09); h = R.uniform(.24, .36); box(xx+w/2, yy, 1.37+row*.09+h/2, w-.006, .2, h, 'book', .008, rx=-.15, ry=R.gauss(0, .05)); xx += w
        for q in range(4): box(x-.75+q*.5, -.67, 1.12, .3, .02, .4, 'paper', .004, ry=R.gauss(0, .06))
        S_ = G.xf(np.array([[x, -.3, 0], [x-.8, -.3, 0], [x+.8, -.3, 0]]))
        for p in S_: S['block'].append((p[0], p[1], .75))
    crate(-.65, -.9, 0, .5, .2); crate(-3.2, -1, 0, .5, -.3)
    for q in range(14): box(-.65+R.uniform(-.15, .15), -.9+R.uniform(-.1, .1), .52+q*.0, .3, .2, .05, 'book', .01, rz=R.uniform(0, 3)) if q < 3 else None
    chair(2.0, -1.5, rz=.3); tree(5.9, -1.4, 0, 6.5, 2.3, 'leafA', 11000, 5); p = G.xf(np.array([[5.9, -1.4, 0], [.6, -1.6, 0], [2.0, -1.5, 0]])); S['block'] += [(p[0][0], p[0][1], 1.1), (p[2][0], p[2][1], .35)]; S['pts']['libraire'] = p[1].tolist()
    # houses above the upper quay
    for q, (x, w) in enumerate(((-6.0, 4.6), (-1, 4.8), (4.1, 4.9), (9.2, 4.8))):
        with G.at(x, 7.4, 3.2):
            with G.warp(lean(R.uniform(-.015, .015), 0, .04, 0, 10)): house(w, 4, 3, ['plasterB', 'plasterD', 'plasterE', 'plasterA'][q], q % 2 == 0, 'mansard' if q % 2 else 'gable', 'slate', 2.6, shut=['woodG', None, 'woodB', 'woodR'][q], dorm=1, jetty=.06, balc=.3)
# --- catacomb gate right, in a stone bastion
with G.at(9.2, .6, 0, rz=-1.08):
    masonry(-5.5, 5.5, 0, 4.4, 0, 'stoneD', .85, .45, skip=lambda x, z: abs(x) < 1.0 and z < 2.6, core=False); bx(-5.5, -1.05, .02, 4, 0, 4.4, 'joint'); bx(1.05, 5.5, .02, 4, 0, 4.4, 'joint'); bx(-1.1, 1.1, 0, 4, 2.9, 4.4, 'joint'); bx(-1.1, 1.1, 1.8, 2, 0, 3, 'black')
    ring(1.9, 2.75, .42, -.3, .2, 'stone', n=10); bx(-5.6, 5.6, -.3, 4, 4.4, 4.65, 'stone', .05)
    for q in range(7): x = -.82+q*.273; line((x, .05, 0), (x, .05, 1.8+math.sqrt(max(0, .9-x*x))), .028, 'iron')
    for zz in (.5, 1.5): line((-.95, .05, zz), (.95, .05, zz), .03, 'iron')
    bx(-1.7, 1.7, -.36, .05, 3.35, 3.9, 'stone', .04); text('CATACOMBES', 0, -.38, 3.62, .36, 'iron', font='old')
    M('skull', '#e6d7b2', '#b29a70', scale=4, bump=.3, var=.15)
    ball(0, -.42, 3.02, .2, 'skull', (.9, .9, 1)); bx(-.1, .1, -.56, -.36, 2.75, 2.92, 'skull', .03); [ball(s*.08, -.58, 3.02, .055, 'black') for s in (-1, 1)]
    railing([(-5.5, -.1, 4.65), (5.5, -.1, 4.65)], .8, 'ironG'); ivy(-5.2, -1.6, 1, 4.5, 3800, -.14, lambda X, Z: np.clip((Z-1.2)*.3+np.sin(X*2)*.4, 0, 1)); ivy(4.6, 5.2, 1.5, 4.5, 900, -.14, lambda X, Z: np.clip((Z-2)*.35+np.sin(X*2)*.4, 0, 1))
    wall_lantern(-1.75, 2.2, -.1, 'iron', None, 60); wall_lantern(1.75, 2.2, -.1, 'iron', None, 60)
    # la petite porte de fer de la Compagnie du gaz (le dépôt secret du Baron), avec son cadenas à lettres
    bx(2.6, 4.2, -.2, .02, 0, 2.45, 'stone', .03); bx(2.78, 4.02, -.24, -.18, 0, 2.28, 'black', .01); bx(2.86, 3.94, -.28, -.22, .05, 2.2, 'ironG', .02)
    for zz in (.5, 1.15, 1.8): bx(2.86, 3.94, -.31, -.27, zz-.05, zz+.05, 'iron', .01)
    for xx in (2.95, 3.85):
        for zz in (.3, .8, 1.3, 1.8): ball(xx, -.31, zz, .03, 'iron')
    bx(3.6, 3.82, -.36, -.28, 1.0, 1.3, 'brass', .01); bx(2.5, 4.3, -.3, .02, 2.45, 2.6, 'stone', .02)
    bx(2.7, 4.1, -.34, -.3, 2.62, 3.0, 'ironG', .01); text('Cie DU GAZ', 3.4, -.35, 2.76, .17, 'brass')
    p_ = G.xf(np.array([[3.4, -.75, 0]]))[0]; S['pts']['depot'] = [float(p_[0]), float(p_[1]), 0]
    barrel(-3.1, -.7); barrel(-3.8, -.6, 0, .28, .7); sack(-2.6, -1.2, 0, .25)
    p = G.xf(np.array([[0, -.6, 0], [-3.3, -.7, 0], [3.2, -1.5, 0]])); S['exits']['cata'] = [p[0][0], p[0][1], 1.0]; S['block'].append((p[1][0], p[1][1], .9))
    for q, (x, w) in enumerate(((-3, 5), (2.6, 5.2))):
        with G.at(x, 4.4, 4.5): house(w, 4, 2, ['plasterD', 'plasterA'][q], q == 0, 'mansard', 'slate', 2.6, shut='woodB', dorm=1, jetty=.06)
# --- bridge and Notre-Dame across the water
def bridge(y, x0, x1, z, mat='stone'):
    W = 8.5; n = int((x1-x0)/W)
    for s, yy in ((-1, y), (1, y+4.5)):
        for k in range(n):
            xc = x0+(k+.5)*W; a = [(xc+W*.42*math.cos(t), -2.4+(z+1.4)*math.sin(t)) for t in np.linspace(0, pi, 15)]
            plate([(xc-W/2, -2.6)]+a[::-1]+[(xc+W/2, -2.6), (xc+W/2, z), (xc-W/2, z)][0:3], yy, yy+.5, mat) if False else None
            for (p, q) in zip(a[:-1], a[1:]): plate([p, (p[0], z), (q[0], z), q][::-1] if True else [], yy, yy+.5, mat)
            for t in np.linspace(0, pi, 12)[:-1]: t2 = t+pi/11; f = lambda r, t: (xc+W*r*math.cos(t), -2.4+(z+1.4)*r/.42*math.sin(t)); plate([f(.42, t), f(.46, t), f(.46, t2), f(.42, t2)], yy-.08, yy+.1, 'stoneD')
            cyl(xc-W/2, yy-.2 if s < 0 else yy+.6, -3, .75, 2.6+z*.4, mat, 14); 
        bx(x0, x1, yy-.15, yy+.6, z, z+.2, mat, .04); bx(x0, x1, yy+.05, yy+.4, z+.2, z+1.0, mat, .03); bx(x0, x1, yy-.05, yy+.5, z+1, z+1.13, mat, .03)
        for x in np.arange(x0, x1, W/2): box(x, yy+.2, z+.65, .5, .7, 1.1, mat, .05)
    bx(x0, x1, y, y+4.8, z-.3, z+.1, 'stoneD')
    for x in np.arange(x0+W/2, x1, W): bridgeL(x, y+.2, z+1.2)
def bridgeL(x, y, z): lathe(x, y, z, [(.14, 0), (.06, .2), (.05, 1.5), (.1, 1.55)], 'ironG', 8); lathe(x, y, z+1.58, [(.12, 0), (.2, .42)], 'winS', 6); lathe(x, y, z+2, [(.26, 0), (.1, .2), (0, .42)], 'ironG', 8)
bridge(23, -42, 43, 1.9)
def tower(x, y, z=0):
    with G.at(x, y, z):
        w = 5.4
        bx(-w/2, w/2, 0, w, 0, 27, 'lime', .1)
        for s in (-1, 1):
            for yy in (0, w): box(s*w/2, yy, 13, 1.0, 1.0, 26, 'lime', .08)
            lathe(s*w/2, 0, 26, [(.5, 0), (.5, .8), (.2, 1.6), (0, 2.6)], 'lime', 8)
        for zz in (8.5, 12.6, 17.5, 27): bx(-w/2-.55, w/2+.55, -.65, w, zz-.3, zz, 'stone', .06)
        for xx in (-1.15, 1.15): ring(1.15, 7.6, .28, -.35, .1, 'stone', xx, 18.4, True, 6); plate(arch(1.15, 7.6, x=xx, z=18.4, pointed=True), -.06, 0, 'black'); boxes([(xx, -.1, 18.8+k*.55) for k in range(10)], (1.15, .2, .1), 'stoneD', .01, rx=.5)
        for xx in (-1.4, 0, 1.4): ring(.8, 3, .16, -.25, .1, 'stone', xx, 13.2, True, 5); plate(arch(.8, 3, x=xx, z=13.2, pointed=True), -.05, 0, 'win')
        railing([(-w/2-.5, -.6, 27), (w/2+.5, -.6, 27)], 1.0, 'lime', .5, .06, False)
        for dd in (1.0, .7, .4): ring(2.2*dd+1, 4.6*dd+1.6, .3, -.2-dd*.5, .1, 'stone', 0, 0, True, 7)
        plate(arch(1.9, 4.2, pointed=True), -.2, 0, 'wood')
with G.at(8.5, 44, -.4, sc=.7):
    tower(-5.6, 0); tower(5.6, 0); bx(-3, 3, .5, 5, 0, 19, 'lime', .1); bx(-3, 3, -.1, .5, 8.2, 8.5, 'stone', .05)
    for r, m, y in ((2.35, 'stone', .0), (2.05, 'black', -.05)): plate([(r*math.cos(a), 12.6+r*math.sin(a)) for a in np.linspace(0, 2*pi, 33)[:-1]], y, .6, m)
    Glow('rose1', '#5a7cff', 2.2, .7, '#b04cff'); Glow('rose2', '#ff5a6a', 2.4, .7, '#ffb04c')
    for rr, n, sz, m in ((1.72, 24, .3, 'rose1'), (1.18, 16, .32, 'rose2'), (.62, 8, .34, 'rose1'), (0, 1, .4, 'rose2')):
        for k in range(n): a = k*2*pi/n; plate([(rr*math.cos(a)+sz*.72*math.cos(t), 12.6+rr*math.sin(a)+sz*.72*math.sin(t)) for t in np.linspace(0, 2*pi, 9)[:-1]], -.12, -.02, m)
    for dd in (1.0, .7, .4): ring(2.6*dd+1, 5*dd+1.8, .34, -.3-dd*.5, .6, 'stone', 0, 0, True, 7)
    plate(arch(2.2, 4.6, pointed=True), -.2, .3, 'win'); bx(-3, 3, 0, .6, 18.8, 19.2, 'stone', .05); [ring(.7, 2.6, .12, .0, .3, 'stone', -2.4+k*.96, 15.8, True, 4) for k in range(6)]
    tiled((-3.5, 5, 18), (3.5, 5, 18), (0, 14, 25), (0, 14, 25.01), 'zinc', .8, .9); lathe(0, 20, 20, [(1, 0), (.7, 6), (.5, 8), (0, 22)], 'zinc', 8)
    bx(-30, 30, -4, 30, -2.6, 0, 'stone', .1)
for k in range(26):
    x = -44+k*3.6+R.uniform(-.4, .4)
    if abs(x-8.5) < 8.6: continue
    with G.at(x, R.uniform(43, 47), -.4): house(3.6, 4, 2 if R.random() < .5 else 3, R.choice(['plasterA', 'plasterB', 'plasterD', 'plasterE', 'plasterC']), R.random() < .5, 'mansard' if R.random() < .6 else 'gable', 'slate', 2.8, dorm=1, shut=None, flowers=0, jetty=.02, nw=2)
bx(-60, -5, 41, 48, -3, -.4, 'stone', .1); bx(16, 60, 41, 48, -3, -.4, 'stone', .1)
# lamps & props on the quay
lamppost(-3.6, 4.7, 0, 3.2, 'L0', 760); lamppost(5.9, 4.6, 0, 3.2, 'L1', 760); lamppost(*((-6.3, -2.6) if any(a.startswith('b_') for a in sys.argv) else (-7.4, -1.2)), 0, 3.2, 'L2', 760)
crate(2.2, 4.5, 0, .7, .2, 'flower'); crate(3.0, 4.6, 0, .6, -.2); barrel(-5.4, 4.6); barrel(-6.1, 4.4, 0, .28, .72); sack(3.6, 4.2, 0, .27); S['block'] += [(2.6, 4.5, .8), (-5.7, 4.5, .7), (3.6, 4.2, .4)]
for q in range(2): tube([(7.9+.35*(1-k*.0)*math.cos(t), 4.4+.35*math.sin(t), .04+t*.006) for k in (0,) for t in np.linspace(0, 25, 90)], .03, 'cloth', 5)
S['walk'] += [[(-5.2, -8.4, 0), (6.2, -8.4, 0), (7.6, -2, 0), (-7.6, -2, 0)], [(-7.6, -2, 0), (7.6, -2, 0), (8.6, 5.2, 0), (-10.2, 5.2, 0)]]
S['exits'].update(butte=[-.5, -8.6, 1.5]); S['pts'].update(start=[0, -6.4, 0], seraphine=[-1.4, 4.4, 0], pecheur=[4.6, 5.1, 0], bateau=[-2.2, 5.0, 0], coffre=[-8.6, 4.4, 0], enfant=[-4.6, -4.2, 0], passage=[8.0, 4.7, 0])

# --- le bout du bastion et la suite du quai à droite (avant : un pan noir et un trou vers le ciel)
with G.at(9.2, .6, 0, rz=-1.08):
    with G.at(5.5, 0, 0, rz=pi/2): masonry(0, 4.2, 0, 4.4, 0, 'stoneD', .85, .45); bx(-.3, 4.4, -.32, .1, 4.4, 4.65, 'stone', .05)
paving(14, 30, -9, 5.4, 0, 1.15, .7, 'stoneD'); bx(14, 31, -10, 5.5, -.4, -.11, 'joint')
with G.at(19.5, 1.5, 0, rz=-1.2): masonry(-9, 9, 0, 9, 0, 'stoneD', .85, .45)
# --- l'automne : feuilles tombées autour de l'arbre et poussées par le vent contre les murs ; herbes entre les pierres
p = (lambda q: q)(None)
with G.at(-9.2, -.2, 0, rz=.98): A_ = G.xf(np.array([[5.9, -1.4, 0]]))[0]; Bo = G.xf(np.stack([RN.uniform(-6.5, 6.5, 260), -.72-np.abs(RN.normal(0, .22, 260)), np.full(260, .015)], 1)); H1 = G.xf(np.stack([RN.uniform(-6.8, 6.8, 26), np.full(26, -.16), np.zeros(26)], 1))
tombees(A_[0], A_[1], 3.6, 520); tombees(A_[0]+1, A_[1]-3, 8, 260); tombees(0, -6, 13, 170); leaves(Bo, .14, 'leafA', .85)
with G.at(9.2, .6, 0, rz=-1.08): H2 = G.xf(np.stack([np.concatenate([RN.uniform(-5.4, -1.3, 14), RN.uniform(1.3, 5.4, 14)]), np.full(28, -.16), np.zeros(28)], 1)); leaves(G.xf(np.stack([RN.uniform(-5.4, 5.4, 110), -.3-np.abs(RN.normal(0, .2, 110)), np.full(110, .015)], 1)), .13, 'leafA', .85)
touffes(H1); touffes(H2); touffes(np.stack([RN.uniform(-15, 13, 34), RN.uniform(5.3, 5.42, 34), np.zeros(34)], 1)); touffes(np.stack([RN.uniform(-13, 13, 46), RN.uniform(-11, 5, 46), np.full(46, -.03)], 1), 12, .07)
# le quai se prolonge vers le spectateur, dégagé : on sort à gauche (Rivoli) ou à droite (le pont) par le bas de l'image
paving(-26, 24, -19, -9, 0, 1.15, .7, 'stoneD'); bx(-27, 25, -20, -9, -.4, -.11, 'joint')
if any(a.startswith('b_') for a in sys.argv): go('b_quais', dict(pos=(6.6, -10.2, 3.2), look=(-1.6, 3.2, 2.5), fov=42), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 25, 90, .55, 0))
else: go('quais_t', dict(pos=(0, -26, 12.2), look=(0, 2.4, 2.8), fov=37), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 110, .52, 0), W=int(os.environ.get('LG', 2048)), H=int(os.environ.get('LG', 2048))*9//16)
