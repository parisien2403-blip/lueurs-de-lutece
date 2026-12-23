from riche import *
def eiffel(x, y, z=0, H=30, mat='iron', r=1.0, lights=None):
    s = H/300
    prof = [(0, 62, 26), (28, 47, 21), (57, 35, 16.5), (86, 26.5, 13), (115, 20, 10.5), (150, 14, 8.6), (190, 9.8, 7.5), (230, 7.2, 6.6), (276, 5.2, 5.2)]
    hs = np.array([p[0] for p in prof]); hw = np.array([p[1] for p in prof]); lw = np.array([p[2] for p in prof])
    zz = np.concatenate([np.linspace(0, 57, 9), np.linspace(57, 115, 9)[1:], np.linspace(115, 276, 22)[1:]])
    f = lambda q: (float(np.interp(q, hs, hw)), float(np.interp(q, hs, lw)))
    with G.at(x, y, z, sc=s):
        for a in (-1, 1):
            for b in (-1, 1):
                def c(q, i, j): o, w = f(q); return (a*(o-w*i), b*(o-w*j), q)
                for i in (0, 1):
                    for j in (0, 1): tube([c(q, i, j) for q in zz], np.linspace(1.5, .8, len(zz))*r, mat, 5)
                for q0, q1 in zip(zz[:-1], zz[1:]):
                    for (i0, j0), (i1, j1) in (((0, 0), (1, 0)), ((0, 0), (0, 1)), ((1, 1), (1, 0)), ((1, 1), (0, 1))):
                        line(c(q0, i0, j0), c(q1, i1, j1), .5*r, mat, 4); line(c(q0, i1, j1), c(q1, i0, j0), .5*r, mat, 4); line(c(q1, i0, j0), c(q1, i1, j1), .5*r, mat, 4)
        # résille secondaire sur chaque face des arêtiers (losanges plus fins) et frise d'arcatures sous le 1er étage
        for a in (-1, 1):
            for b in (-1, 1):
                def c2(q, i, j): o, w = f(q); return (a*(o-w*i), b*(o-w*j), q)
                for q0, q1 in zip(zz[:-1], zz[1:]):
                    qm = (q0+q1)/2
                    for (i0, j0), (i1, j1) in (((0, 0), (1, 0)), ((0, 0), (0, 1))):
                        P0 = np.array(c2(q0, i0, j0)); P1 = np.array(c2(q0, i1, j1)); Q0 = np.array(c2(q1, i0, j0)); Q1 = np.array(c2(q1, i1, j1))
                        line(tuple((P0+P1)/2), tuple((Q0+Q1)/2), .25*r, mat, 4); line(tuple((P0+Q0)/2), tuple((P1+Q1)/2), .25*r, mat, 4)
        o1 = f(57)[0]+6
        for ax in (0, 1):
            for sx in (-1, 1):
                for k in range(10):
                    u0 = -o1+k*2*o1/10; u1 = u0+2*o1/10
                    P = [((u0+u1)/2+(u1-u0)/2*math.cos(t), sx*o1, 57-2.5-3.2+3.2*math.sin(t)) for t in np.linspace(0, pi, 9)]
                    if ax: P = [(p[1], p[0], p[2]) for p in P]
                    tube(P, .35*r, mat, 4)
        for q, e, t in ((57, 6, 5), (115, 4, 4), (276, 3.2, 3)):
            o = f(q)[0]+e; bx(-o, o, -o, o, q-t/2, q+t/2, mat, .3); bx(-o-.8, o+.8, -o-.8, o+.8, q+t/2, q+t/2+1, 'brass', .2)
            boxes([(sx*o if ax else k, k if ax else sx*o, q+t/2+3) for ax in (0, 1) for sx in (-1, 1) for k in np.linspace(-o, o, 14)], (.5, .5, 4), mat, .05)
        for rz in range(4):
            with G.at(0, 0, 0, rz=rz*pi/2):
                for R_ in (1.0, .93): tube([(37*R_*math.cos(t), -50+7*math.sin(t), 8+38*R_*math.sin(t)) for t in np.linspace(.0, pi, 24)], .9*r, mat, 5)
                for t in np.linspace(.1, pi-.1, 22): line((37*math.cos(t), -50+7*math.sin(t), 8+38*math.sin(t)), (34.4*math.cos(t+.07), -50+7*math.sin(t), 8+35.4*math.sin(t+.07)), .4*r, mat, 4)
        lathe(0, 0, 277, [(4.5, 0), (4.5, 7), (5, 7.5), (3, 12), (1.6, 14), (1.2, 20), (.5, 22), (.3, 34)], mat, 10)
        if lights:
            for a in (-1, 1):
                for b in (-1, 1): boxes([(a*(f(q)[0]+.8), b*(f(q)[0]+.8), q) for q in np.linspace(2, 274, 70)], (1.5, 1.5, 1.7), lights, .1)
            for q in (57, 115): o = f(q)[0]+7; boxes([(sx*o if ax else k, k if ax else sx*o, q+1) for ax in (0, 1) for sx in (-1, 1) for k in np.linspace(-o, o, 16)], (1.2, 1.2, 1.4), lights, .1)
CITYW = ['plasterD', 'plasterA', 'lime', 'plasterB', 'plasterE']
def city(x0, x1, y0, y1, z=0, step=3.0, skip=None, seed=3, lit=.5, hmul=1.0, grp=None, s=1.0):
    """roofscape : simple houses with real tiles replaced by slopes, chimneys, dormers, lit windows"""
    r = random.Random(seed); y = y0
    while y < y1:
        x = x0+r.uniform(0, step)
        while x < x1:
            w = r.uniform(.8, 1.4)*step; h = r.uniform(1.0, 2.1)*step*.8*hmul; d = step*.95
            if not (skip and skip(x, y)):
                with G.at(x, y, z, rz=r.gauss(0, .12)):
                    m = r.choice(CITYW); bx(-w/2, w/2, 0, d, 0, h, m, .03); rh = r.uniform(.45, .9)*step*.8; i = .24*step*.5; rf = 'slate' if r.random() < .78 else 'tile'
                    if r.random() < .6:
                        a = [(-w/2-.08, -.1, h), (w/2+.08, -.1, h), (w/2+.08, d+.1, h), (-w/2-.08, d+.1, h)]; k = [(-w/2+i, i, h+rh*.8), (w/2-i, i, h+rh*.8), (w/2-i, d-i, h+rh*.8), (-w/2+i, d-i, h+rh*.8)]
                        for q in range(4): tiled(a[q], a[(q+1) % 4], k[(q+1) % 4], k[q], rf, .3*s, .26*s, .03)
                        bx(-w/2+i, w/2-i, i, d-i, h+rh*.7, h+rh*.86, 'zinc', .03)
                    else:
                        tiled((-w/2-.1, -.12, h), (w/2+.1, -.12, h), (w/2+.1, d/2, h+rh), (-w/2-.1, d/2, h+rh), rf, .3*s, .26*s, .03); tiled((w/2+.1, d+.12, h), (-w/2-.1, d+.12, h), (-w/2-.1, d/2, h+rh), (w/2+.1, d/2, h+rh), rf, .3*s, .26*s, .03)
                        for q in (-1, 1): G.add([(q*w/2, 0, h), (q*w/2, d, h), (q*w/2, d/2, h+rh*.95)], [np.array([[0, 1, 2], [0, 2, 1]])], m)
                    for q in range(r.choice([1, 2, 2])):
                        cx = r.uniform(-w*.38, w*.38); bx(cx-.16*s, cx+.16*s, d*.5, d*.5+.2, h+rh*.4, h+rh+.35, 'tile', .02)
                        for p in (-.09, .03): lathe(cx+p*s+.02, d*.5+.1, h+rh+.35, [(.04, 0), (.045, .22)], 'pot', 6)
                    n = max(1, int(w/.75)); fl = max(1, int(h/.85))
                    for f in range(fl):
                        for q in range(n):
                            xx = -w/2+w*(q+.5)/n; zz = h-.75-f*.85
                            if zz < .05: continue
                            L = r.random() < lit
                            if L and grp and r.random() < .8:
                                bx(xx-.13, xx+.13, -.03, .0, zz, zz+.46, 'glass', .0)
                                with G.grp(grp): bx(xx-.13, xx+.13, -.04, -.031, zz, zz+.46, 'win', 0)
                            else: bx(xx-.13, xx+.13, -.03, .0, zz, zz+.46, 'win' if L else 'glass', .0)
                            bx(xx-.19, xx+.19, -.06, 0, zz-.06, zz, 'lime', .01)
                    if r.random() < .5: dormer(r.uniform(-w*.2, w*.2), .02, h+.06, .42, .42, .7, rf, r.random() < lit)
            x += w+.12
        y += step*1.25

# très loin : pavés et tuiles sans arêtes arrondies (cinq fois moins de facettes, différence invisible à cette distance)
import lib as _lb, os as _os
if _os.environ.get('LOIN'):
    _city0 = city
    def city(*a, **k):
        q, t = _lb._CQ, _lb._CT; V = _lb._SG; gr = [f for f in q if (np.ptp(V[list(f)], axis=0) > 1.2).sum() == 2]; _lb._CQ = np.array(gr); _lb._CT = np.zeros((0, 3), int)
        try: return _city0(*a, **k)
        finally: _lb._CQ, _lb._CT = q, t
