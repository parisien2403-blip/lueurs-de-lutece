from kit import *
def col(x, y, z, r, h, mat='lime', seg=14):
    lathe(x, y, z, [(r*1.5, 0), (r*1.5, .12), (r*1.25, .16), (r*1.3, .26), (r*1.05, .32), (r, .5), (r*.9, h-.45), (r*1.0, h-.4), (r*.95, h-.34), (r*1.35, h-.18), (r*1.45, h-.1), (r*1.45, h)], mat, seg)
def balustre(P, h=.9, mat='lime', gap=.32):
    P = [np.array(p, float) for p in P]
    for a, b in zip(P[:-1], P[1:]):
        L = np.linalg.norm(b-a); n = max(1, int(L/gap)); u = np.array([0, 0, 1.]); w = (b-a)/L; an = math.atan2(w[1], w[0])
        for i in range(n): p = a+(b-a)*(i+.5)/n; lathe(p[0], p[1], p[2]+.1, [(.06, 0), (.09, .08), (.05, .2), (.1, h*.45), (.05, h-.25), (.08, h-.16)], mat, 8)
        m = (a+b)/2; sl = math.atan2(b[2]-a[2], np.hypot(*(b-a)[:2]))
        box(m[0], m[1], m[2]+h, L+.1, .22, .12, mat, .03, rz=an, ry=-sl); box(m[0], m[1], m[2]+.05, L+.1, .2, .1, mat, .03, rz=an, ry=-sl)
    for p in P: box(p[0], p[1], p[2]+(h+.16)/2, .3, .3, h+.16, mat, .04); ball(p[0], p[1], p[2]+h+.3, .13, mat)
def palais(w, n, h1=4.4, h2=3.8, d=5, mat='lime', roofh=2.8, lit=.6, dorm=True, glow='win', roofm='slate'):
    bw = w/n; xs = [-w/2+bw*(i+.5) for i in range(n)]; aw = bw*.56; ah = h1*.8
    def skip(x, z):
        for c in xs:
            if abs(x-c) < aw/2 and z < ah-aw/2: return True
            if (x-c)**2+(z-(ah-aw/2))**2 < (aw/2)**2: return True
        return False
    masonry(-w/2, w/2, 0, h1, 0, mat, .8, .42, skip=skip)
    for c in xs:
        ring(aw, ah, .22, -.2, .02, 'stone', c, 0, n=9); plate(arch(aw, ah, x=c), -.07, -.055, glow if R.random() < lit else 'glass')
        for q in (-1, 0, 1): bx(c+q*aw*.25-.025, c+q*aw*.25+.025, -.1, -.07, 0, ah-aw/2+(aw*.42 if q == 0 else aw*.3), 'iron', .005)
        bx(c-aw/2, c+aw/2, -.1, -.07, ah-aw/2-.03, ah-aw/2+.03, 'iron', .005)
    bx(-w/2-.15, w/2+.15, -.3, .1, h1, h1+.3, 'stone', .05); z = h1+.3
    bx(-w/2, w/2, 0, d, z, z+h2, mat, .03); bx(-w/2, w/2, .1, d, 0, h1, mat)
    for i in range(n+1):
        x = min(max(-w/2+bw*i, -w/2+.2), w/2-.2); bx(x-.2, x+.2, -.16, 0, z, z+h2, 'stone', .03); bx(x-.27, x+.27, -.22, 0, z+h2-.3, z+h2, 'stone', .03); bx(x-.27, x+.27, -.22, 0, z, z+.25, 'stone', .03)
    for c in xs: window(c, z+.75, bw*.36, h2*.52, R.random() < lit, frame='stone', bar='woodL', ped=True)
    z += h2; bx(-w/2-.25, w/2+.25, -.4, .1, z, z+.35, 'stone', .06)
    boxes([(x, -.25, z+.65) for x in np.arange(-w/2, w/2, .35)], (.12, .12, .55), 'stone', .03); bx(-w/2, w/2, -.33, -.17, z+.9, z+1.0, 'stone', .03)
    roof(w, d, z+.35, roofh, 'mansard', roofm, ov=.0, dorm=n if dorm else 0, chim=0)
    return z+.35+roofh
def bench(x, y, rz=0, z=0):
    with G.at(x, y, z, rz):
        for q in range(3): bx(-.8, .8, -.2+q*.14, -.08+q*.14, .42, .47, 'woodG', .015)
        for q in range(2): box(0, .27, .62+q*.16, 1.6, .05, .12, 'woodG', .015, rx=-.15)
        for s in (-.65, .65): tube([(s, -.18, 0), (s, -.12, .4), (s, .2, .42), (s, .3, .9)], .03, 'iron')
    G.sem['block'].append((x, y, .75))
def bassin(x, y, r=1.6, z=0, jet=True):
    lathe(x, y, z, [(r+.25, 0), (r+.25, .14), (r+.1, .16), (r+.05, .45), (r+.16, .5), (r+.16, .6), (r-.05, .6), (r-.08, .4), (0, .4)], 'stone', 30); Water('waterB', '#1d4350'); lathe(x, y, z+.46, [(r-.07, 0), (r-.07, .02)], 'waterB', 28)
    if jet: lathe(x, y, z+.4, [(.2, 0), (.16, .3), (.1, .4), (.12, .8), (.34, .95), (.36, 1.0), (.08, 1.0), (.06, 1.25), (0, 1.4)], 'copper', 16)
    G.sem['block'].append((x, y, r+.4))
def statue(x, y, z, s=1, mat='brass', wings=True):
    with G.at(x, y, z, sc=s):
        lathe(0, 0, 0, [(.3, 0), (.22, .5), (.16, .9), (.2, 1.2), (.1, 1.45)], mat, 10); ball(0, 0, 1.6, .15, mat); tube([(.15, 0, 1.2), (.4, -.1, 1.6), (.45, -.1, 2.1)], [.07, .05, .04], mat, 6); ball(.45, -.1, 2.2, .1, 'winS')
        if wings:
            for q in (-1, 1): W = [(q*.1, .15, 1.2), (q*.7, .3, 1.9), (q*1.0, .3, 1.5), (q*.6, .25, 1.0)]; G.add(W, [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], mat)
