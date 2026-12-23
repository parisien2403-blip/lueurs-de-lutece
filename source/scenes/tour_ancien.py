from riche import *; from far import *; from mon import guirlande
reset(51); std(); lampmat()
S = G.sem
sky('#0b1030', '#2c2a66', '#7a3a7c', sun=(.4, -.5, .7), sunE=1.7, suncol=(.66, .68, 1), strength=.75, clouds=('#5a3f86', .9), cscale=1.3, hor=.2, stars=3)
arealight(0, -16, 12, 12, 620, (.62, .6, 1), (0, 2, 0)); arealight(0, 12, 12, 8, 500, (.8, .35, 1), (0, 2, 0))
M('fer', '#7a4630', '#4a281a', scale=2, bump=.3, var=.18, rough=.42, metal=.5, dirt=('#9a5a34', 1.6, .3)); M('ferP', '#6d5a56', '#463839', scale=1.6, bump=.4, var=.2, rough=.42, metal=.5, dirt=('#7a4630', 1.2, .35))
paving(-11, 11, -10, 8, 0, 1.5, 1.5, 'ferP', h=.1, gap=.03, mask=lambda x, y: math.hypot(x, (y-.5)) > 4.3); bx(-11.5, 11.5, -10.5, 8.3, -.8, -.1, 'fer')
# rivets
X, Y = np.meshgrid(np.arange(-10.8, 11, .5), np.arange(-9.8, 8, 1.5)); k = np.hypot(X, Y-.5) > 4.5; blobs(np.stack([X[k], Y[k]+.1, np.full(k.sum(), .005)], 1), .075, 'fer')
# inlaid compass rose of brass
with G.at(0, .5, 0):
    lathe(0, 0, -.1, [(4.35, 0), (4.35, .1)], 'fer', 64); 
    for r, w, m in ((4.25, .16, 'brass'), (3.3, .07, 'brass'), (1.5, .12, 'brass')): 
        n = 64; an = np.linspace(0, 2*pi, n+1)
        for a, b in zip(an[:-1], an[1:]): slab([(r*math.cos(a), r*math.sin(a)), (r*math.cos(b), r*math.sin(b)), ((r-w)*math.cos(b), (r-w)*math.sin(b)), ((r-w)*math.cos(a), (r-w)*math.sin(a))][::1], -.02, .018, m)
    M('inl', '#8d2c34', '#541a28', scale=2, bump=.2, rough=.3); M('inl2', '#31588f', '#1c3362', scale=2, bump=.2, rough=.3)
    for q in range(16):
        a = q*pi/8; L = 3.2 if q % 4 == 0 else (2.7 if q % 2 == 0 else 2.2); w = .42 if q % 2 == 0 else .22
        for s, m in ((-1, 'inl' if q % 2 == 0 else 'brass'), (1, 'brass' if q % 2 == 0 else 'inl2')):
            P = [(1.5*math.cos(a), 1.5*math.sin(a)), (L*math.cos(a), L*math.sin(a)), (1.55*math.cos(a+s*w), 1.55*math.sin(a+s*w))]; slab(P if s < 0 else P[::-1], 0, .016, m) if False else slab(P if s > 0 else P[::-1], -.02, .016, m)
    for q in range(48): a = q*2*pi/48; box(3.75*math.cos(a), 3.75*math.sin(a), .0, .3 if q % 4 == 0 else .14, .06, .03, 'brass', .005, rz=a)
# railing
P = [(-10.5, 7.4, 0), (10.5, 7.4, 0)]; railing(P, 1.25, 'fer', .22, .022); railing([(-10.5, -6, 0), (-10.5, 7.4, 0)], 1.25, 'fer', .22, .022); railing([(10.5, 7.4, 0), (10.5, -6, 0)], 1.25, 'fer', .22, .022)
def girder(A, B, w0, w1, n, m='fer', r=.1):
    """lattice leg between two points"""
    A, B = np.array(A, float), np.array(B, float); d = (B-A)/np.linalg.norm(B-A); u = np.cross(d, (0, 1, 0)); u /= np.linalg.norm(u); v = np.cross(d, u)
    c = lambda t, i, j: A+(B-A)*t+(u*i+v*j)*(w0+(w1-w0)*t)/2
    for i in (-1, 1):
        for j in (-1, 1): 
            p, q = c(0, i, j), c(1, i, j); box(*((p+q)/2), r*2.2, r*2.2, np.linalg.norm(q-p), m, .03, ry=math.atan2(d[0], d[2]), rx=-math.asin(d[1]))
    for k in range(n):
        a, b = k/n, (k+1)/n
        for (i0, j0), (i1, j1) in (((-1, -1), (1, -1)), ((-1, -1), (-1, 1)), ((1, -1), (1, 1)), ((-1, 1), (1, 1))):
            line(c(a, i0, j0), c(b, i1, j1), r*.5, m, 6); line(c(a, i1, j1), c(b, i0, j0), r*.5, m, 6); line(c(b, i0, j0), c(b, i1, j1), r*.62, m, 6)
            ball(*((c(a, i0, j0)+c(b, i1, j1))/2), r*1.0, m)
for s in (-1, 1):
    girder((s*8.8, 4.6, 0), (s*3.6, 5.6, 17), 2.3, 1.3, 11); girder((s*10.4, -4.6, 0), (s*5.4, -3, 17), 2.3, 1.3, 11); S['block'] += [(s*8.8, 4.6, 1.9)]
    box(s*8.8, 4.6, .3, 2.9, 2.9, .6, 'fer', .08); box(s*10.4, -4.6, .3, 2.9, 2.9, .6, 'fer', .08)
# decorative arch between legs
for rr in (1.0, .9): tube([(7.2*rr*math.cos(t), 5.4, 3.4+5.4*rr*math.sin(t)) for t in np.linspace(0, pi, 40)], .12, 'fer', 8)
for t in np.linspace(.05, pi-.05, 34): line((7.2*math.cos(t), 5.4, 3.4+5.4*math.sin(t)), (6.48*math.cos(t+.06), 5.4, 3.4+4.86*math.sin(t+.06)), .04, 'fer', 6); line((7.2*math.cos(t), 5.4, 3.4+5.4*math.sin(t)), (6.48*math.cos(t-.06), 5.4, 3.4+4.86*math.sin(t-.06)), .04, 'fer', 6)
# la lanterne sommitale comme sur la vraie tour : quatre arcs de treillis qui se croisent au-dessus du phare
for rz_ in (0, pi/2):
    with G.at(0, 5.0, 0, rz=rz_):
        for rr in (1.0, .93): tube([(6.2*rr*math.cos(t), 0, 6.5+5.0*rr*math.sin(t)) for t in np.linspace(0, pi, 30)], .1, 'fer', 6)
        for t in np.linspace(.08, pi-.08, 20): line((6.2*math.cos(t), 0, 6.5+5.0*math.sin(t)), (5.77*math.cos(t+.07), 0, 6.5+4.65*math.sin(t+.07)), .035, 'fer', 4)
lathe(0, 5.0, 11.4, [(.7, 0), (.7, .6), (.45, .9), (.12, 2.2), (0, 2.6)], 'fer', 12); line((0, 5.0, 13.9), (0, 5.0, 15.0), .04, 'fer', 4)
# the Great Beacon
with G.at(0, 5.0, 0):
    lathe(0, 0, 0, [(2.1, 0), (2.1, .2), (1.85, .24), (1.85, .5), (1.5, .55), (1.3, .9), (.75, 1.3), (.6, 2.0), (.8, 2.2), (1.2, 2.4), (1.25, 2.6), (.9, 2.65)], 'brass', 32)
    for k in range(12): a = k*pi/6; ball(1.97*math.cos(a), 1.97*math.sin(a), .22, .09, 'fer'); tube([(1.6*math.cos(a), 1.6*math.sin(a), .5), (1.35*math.cos(a), 1.35*math.sin(a), 1.2), (.95*math.cos(a), .95*math.sin(a), 1.7), (1.15*math.cos(a), 1.15*math.sin(a), 2.4)], .05, 'copper', 8)
    M('verre', '#26304a', '#141b30', rough=.06, bump=.05, spec=1, coat=1)
    lathe(0, 0, 2.6, [(.85, 0), (1.15, .3), (1.3, .9), (1.2, 1.5), (.8, 1.95), (.45, 2.1)], 'verre', 32)
    for k in range(8): a = k*pi/4+.2; tube([(1.2*math.cos(a), 1.2*math.sin(a), 2.5), (1.36*math.cos(a), 1.36*math.sin(a), 3.5), (1.2*math.cos(a), 1.2*math.sin(a), 4.2), (.5*math.cos(a), .5*math.sin(a), 4.8)], .05, 'brass', 8)
    for h, r in ((2.9, 1.16), (3.5, 1.36), (4.1, 1.26)): lathe(0, 0, h, [(r, 0), (r+.03, .05), (r, .1)], 'brass', 32, cap=False)
    lathe(0, 0, 4.7, [(.6, 0), (.75, .1), (.5, .3), (.3, .7), (.1, .9), (.12, 1.1), (0, 1.9)], 'brass', 20)
def gear(x, y, z, r, n, m='brass', rx=0, rz=0, t=.16):
    with G.at(x, y, z, rz, rx=rx):
        an = np.linspace(0, 2*pi, 33)
        for a, b in zip(an[:-1], an[1:]): plate([(r*.72*math.cos(a), r*.72*math.sin(a)), (r*math.cos(a), r*math.sin(a)), (r*math.cos(b), r*math.sin(b)), (r*.72*math.cos(b), r*.72*math.sin(b))], -t/2, t/2, m)
        for q in range(n): a = q*2*pi/n; box((r+.07)*math.cos(a), 0, (r+.07)*math.sin(a), .2, t, r*3.0/n, m, .02, ry=-a)
        for q in range(5): a = q*2*pi/5; box(r*.4*math.cos(a), 0, r*.4*math.sin(a), r*.7, t*.6, .12, m, .02, ry=-a)
        ball(0, 0, 0, r*.17, m, (1, .9, 1))
gear(-3.2, 5.7, 1.6, 1.15, 18); gear(-4.75, 5.85, .75, .62, 11, 'copper'); gear(3.3, 5.7, 1.4, .95, 16, 'copper'); gear(4.7, 5.8, 2.0, .7, 12); S['block'] += [(0, 5, 2.4), (-3.6, 5.6, 1.1), (3.8, 5.6, 1.1), (-4.9, 5.7, .7), (4.9, 5.7, .7)]
for s in (-1, 1): tube([(s*1.9, 5, .5), (s*3, 4.6, .25), (s*5.5, 4.5, .2), (s*7, 5.4, .3)], .13, 'copper', 10)
def desk(x, y, n):
    lathe(x, y, 0, [(.55, 0), (.55, .14), (.3, .24), (.2, 1.0), (.36, 1.15), (.4, 1.25)], 'brass', 16); lathe(x, y, 1.25, [(.3, 0), (.36, .2), (.3, .55), (.16, .68)], 'lampG', 16) if False else None
    with G.grp(n): lathe(x, y, 1.25, [(.26, 0), (.32, .2), (.26, .5), (.12, .62)], 'lampG', 16)
    for k in range(6): a = k*pi/3; tube([(x+.34*math.cos(a), y+.34*math.sin(a), 1.2), (x+.4*math.cos(a), y+.4*math.sin(a), 1.5), (x+.12*math.cos(a), y+.12*math.sin(a), 1.95)], .03, 'brass', 6)
    lamp_light(x, y, 1.6, n, 620); S['block'].append((x, y, .62))
desk(-6.0, -.4, 'L0'); desk(6.0, -.4, 'L1'); desk(0, -6.4, 'L2')
# habillage de l'inauguration : tapis rouge, oriflammes tricolores, guirlandes d'ampoules, la bobine de Tesla couronnant le phare
M('tapisR', '#a01a1e', '#6a0e12', scale=3, bump=.2, var=.1, rough=.8); M('bleuF', '#1e3a8a', '#12245a', scale=3, bump=.1, var=.1); M('blancF', '#f2ede0', '#d8d0bc', scale=3, bump=.1, var=.1); M('rougeF', '#c81e24', '#8a1014', scale=3, bump=.1, var=.1)
bx(-1.1, 1.1, -7.6, 2.6, 0, .03, 'tapisR', .01); bx(-1.2, -1.1, -7.6, 2.6, 0, .04, 'brass', .005); bx(1.1, 1.2, -7.6, 2.6, 0, .04, 'brass', .005)
for x, y in ((-2.2, -6.6), (2.2, -6.6), (-3.6, 2.2), (3.6, 2.2)):
    line((x, y, 0), (x, y, 3.2), .04, 'brass'); ball(x, y, 3.25, .07, 'brass')
    for k, m in enumerate(('bleuF', 'blancF', 'rougeF')): quad((x+.05, y, 3.1-k*0.0), (x+.05+.32, y, 3.1), (x+.05+.32, y, 2.2), (x+.05, y, 2.2), m) if False else bx(x+.05+k*.3, x+.05+(k+1)*.3, y-.01, y+.01, 2.15+.06*math.sin(k), 3.1, m, .003)
guirlande((-6.6, 4.6, 5.2), (0, 5.4, 6.6), 18, .8); guirlande((0, 5.4, 6.6), (6.6, 4.6, 5.2), 18, .8)
guirlande((-6.8, -3, 4.6), (-6.4, 4.4, 5.0), 16, .6); guirlande((6.8, -3, 4.6), (6.4, 4.4, 5.0), 16, .6)
with G.at(0, 5.0, 6.6):
    line((0, 0, 0), (0, 0, .5), .08, 'copper'); lathe(0, 0, .5, [(.08, 0), (.55, .05), (.75, .25), (.55, .45), (.08, .5)], 'copper', 32)
    for k in range(14): lathe(0, 0, -.2-k*.09, [(.2, 0), (.2, .04)], 'copper', 16) if False else None
S['pts']['bobine'] = [0, 5.0, 7.1]
# Paris far below
bx(-300, 300, 10, 500, -31, -30.6, 'dirtG'); Water('waterS', '#1a3a5a', .1, .4, .4); pts = [(-90, 60), (-30, 62), (0, 52), (30, 60), (90, 90)]; V = []
for a, b in pts: V += [(a, b-5, -30.3), (a, b+5, -30.3)]
G.add(V, [np.array([[2*i, 2*i+2, 2*i+3, 2*i+1] for i in range(len(pts)-1)])], 'waterS')
city(-75, 75, 22, 150, -30.6, 6.5, lambda x, y: abs(y-np.interp(x, [p[0] for p in pts], [p[1] for p in pts])) < 9, 8, .5, .9, None, 2.4)
S['walk'] += [[(-7.6, -7.6, 0), (7.6, -7.6, 0), (8.6, -1, 0), (-8.6, -1, 0)], [(-8.6, -1, 0), (8.6, -1, 0), (7.4, 4.2, 0), (-7.4, 4.2, 0)]]
S['exits'].update(descendre=[0, -8.2, 1.2]); S['pts'].update(start=[0, -4.6, 0], baron=[0, 1.6, 0], phare=[0, 5, 3.6])
if any(a.startswith('b_') for a in sys.argv): go('b_tour', dict(pos=(5.8, -10.4, 2.9), look=(-1.0, 3.6, 2.9), fov=44), ['L0', 'L1', 'L2'], fog=('#5a3478', 30, 170, .8, 0))
else: go('tour', dict(pos=(0, -20.5, 9.4), look=(0, 3.4, 2.9), fov=37), ['L0', 'L1', 'L2'], fog=('#5a3478', 36, 190, .8, 0))
