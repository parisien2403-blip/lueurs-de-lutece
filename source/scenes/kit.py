from lib import *
import lib
# ---------------------------------------------------------------- facade pieces : facade plane y=0, looking to -Y
def glasspane(x, z, w, h, lit, y=-.03, arched=False, mat=None):
    m = mat or ('win' if lit else 'glass')
    if arched: plate(arch(w, h, x=x, z=z), y, y+.02, m)
    else: plate([(x-w/2, z), (x+w/2, z), (x+w/2, z+h), (x-w/2, z+h)], y, y+.02, m)

def window(x, z, w=.8, h=1.3, lit=None, frame='lime', bar='woodL', shut=None, sill=True, flowers=None, arched=False, balcony=False, nx=2, nz=3, ped=False, open_=None):
    lit = R.random() < .55 if lit is None else lit
    t = .13
    if arched: ring(w, h, t, -.12, .05, frame, x, z, n=8)
    else:
        for s in (-1, 1): bx(x+s*(w/2+t/2)-t/2, x+s*(w/2+t/2)+t/2, -.12, .05, z, z+h, frame, .02)
        bx(x-w/2-t-.04, x+w/2+t+.04, -.15, .05, z+h, z+h+.17, frame, .03)
        plate([(x-.1, z+h-.02), (x+.1, z+h-.02), (x+.14, z+h+.22), (x-.14, z+h+.22)], -.2, 0, frame)
    if ped: plate([(x-w/2-.28, z+h+.2), (x+w/2+.28, z+h+.2), (x, z+h+.55)], -.22, .05, frame)
    glasspane(x, z, w, h, lit, arched=arched)
    hh = h-(w/2 if arched else 0)
    for i in range(1, nx): bx(x-w/2+w*i/nx-.022, x-w/2+w*i/nx+.022, -.075, -.02, z, z+(h if i*2 == nx else hh), bar, .008)
    for i in range(1, nz): bx(x-w/2, x+w/2, -.07, -.02, z+hh*i/nz-.018, z+hh*i/nz+.018, bar, .006)
    for s in (-1, 1): bx(x+s*(w/2-.02)-.025, x+s*(w/2-.02)+.025, -.08, 0, z, z+hh, bar, .008)
    if sill: bx(x-w/2-.2, x+w/2+.2, -.26, .03, z-.12, z, frame, .03)
    if shut:
        for s in (-1, 1):
            a = open_ if open_ is not None else R.choice([.12, .2, .3, .55]); sw = w/2+.02
            with G.at(x+s*(w/2+t*.6), -.14, z, rz=-s*a if s > 0 else pi+a):
                bx(0, sw, -.025, .025, 0, hh, shut, .012)
                k = int(hh/.11); C = [(sw/2, -.035 if s > 0 else .035, .08+(i+.5)*(hh-.16)/k) for i in range(k)]
                boxes(C, (sw*.78, .035, .05), shut, .008, rx=.5 if s > 0 else -.5)
    if flowers: flowerbox(x, z-.02, w*1.15, flowers)
    if balcony: railing([(x-w/2-.3, 0, z-.12), (x-w/2-.3, -.42, z-.12), (x+w/2+.3, -.42, z-.12), (x+w/2+.3, 0, z-.12)], .85); bx(x-w/2-.38, x+w/2+.38, -.5, 0, z-.28, z-.12, frame, .03)

def leaves(C, size, mat, flat=.0):
    """cloud of small folded leaves"""
    C = np.atleast_2d(C); n = len(C)
    T = np.array([(-.5, 0, 0), (0, -.32, .12), (.5, 0, 0), (0, .32, .12)]); S = size*NR.uniform(.6, 1.3, n)
    Rm = rotm(NR.uniform(-1, 1, n)*(1-flat)+.2, NR.uniform(-1, 1, n)*(1-flat), NR.uniform(0, 6.3, n))
    V = np.einsum('nij,kj->nki', Rm, T)*S[:, None, None]+C[:, None, :]
    i = np.arange(n)[:, None]*4; G.add(V.reshape(-1, 3), [np.concatenate([i+[0, 1, 2], i+[0, 2, 3]])], mat)

def bush(x, y, z, r, mat='leaf', n=None, size=.11, s=(1, 1, .8), fl=None):
    n = n or int(900*r*r/.25); d = NR.normal(0, 1, (n, 3)); d /= np.linalg.norm(d, axis=1)[:, None]
    P = d*(r*NR.uniform(.55, 1.05, n)**.5)[:, None]*s+(x, y, z); leaves(P, size, mat)
    if fl: k = n//7; q = NR.normal(0, 1, (k, 3)); q /= np.linalg.norm(q, axis=1)[:, None]; blobs(q*r*1.0*np.array(s)+(x, y, z), size*.75, fl)

def flowerbox(x, z, w, fl='flower', y=-.28):
    bx(x-w/2, x+w/2, y-.13, y+.11, z, z+.2, 'pot', .03)
    n = int(w*150); P = np.stack([NR.uniform(x-w/2, x+w/2, n), NR.uniform(y-.22, y+.12, n), z+.2+np.abs(NR.normal(0, .11, n))], 1)
    P[::4, 2] -= .25; P[::4, 1] = y-.18; leaves(P, .1, 'leaf')
    k = int(w*38); blobs(np.stack([NR.uniform(x-w/2, x+w/2, k), NR.uniform(y-.24, y+.1, k), z+.26+NR.normal(.04, .08, k)], 1), .085, fl)

def ivy(x0, x1, z0, z1, n=2500, y=-.06, shape=None):
    X = NR.uniform(x0, x1, n); Z = z0+(z1-z0)*NR.uniform(0, 1, n)**1.2
    keep = NR.uniform(0, 1, n) < (shape(X, Z) if shape else (1-((Z-z0)/(z1-z0))**2*np.abs(np.sin(X*3+1))))
    P = np.stack([X, y-NR.uniform(0, .16, n), Z], 1)[keep]; leaves(P, .15, 'ivy')

def railing(P, h=.95, mat='iron', gap=.14, r=.014, deco=True):
    P = [np.array(p, float) for p in P]
    for a, b in zip(P[:-1], P[1:]):
        L = np.linalg.norm(b-a); u = np.array([0, 0, 1.])
        line(a+u*h, b+u*h, .03, mat); line(a+u*.1, b+u*.1, .02, mat); line(a+u*(h-.14), b+u*(h-.14), .014, mat)
        n = max(1, int(L/gap))
        for i in range(n+1):
            p = a+(b-a)*i/n; line(p+u*.1, p+u*(h-.14), r, mat, 5)
            if deco and i < n:
                q = a+(b-a)*(i+.5)/n; w = (b-a)/L; an = np.linspace(0, 2*pi, 9); rr = min(L/n*.42, .07)
                tube([q+u*(h*.45)+w*math.cos(t)*rr+u*math.sin(t)*rr*1.8 for t in an], .009, mat, 4)
        for p in (a, b): line(p, p+u*(h+.06), .032, mat, 8); ball(*(p+u*(h+.1)), .055, 'brass' if mat == 'iron' else mat)

def door(x, w=1.0, h=2.0, mat='woodR', frame='stone', lit=True, z=0, steps=1):
    ring(w, h, .2, -.16, .05, frame, x, z, n=9)
    plate(arch(w, h, x=x, z=z), -.05, 0, mat)
    for s in (-1, 1):
        for a, b in ((.08, .38), (.44, .68)): bx(x+s*w*.25-w*.17, x+s*w*.25+w*.17, -.085, -.03, z+h*a, z+h*b, mat, .025)
    plate(arch(w*.7, w*.35+.12, x=x, z=z+h-w/2-.12), -.07, -.03, 'win' if lit else 'glass')
    bx(x-.015, x+.015, -.09, -.04, z, z+h-w/2, 'iron', .005); ball(x+.09, -.12, z+h*.42, .045, 'brass')
    for i in range(steps): bx(x-w/2-.3+i*.12, x+w/2+.3-i*.12, -.5+i*.2, 0, z-.17*(steps-i), z-.17*(steps-i-1)-.01, frame, .03)

def awning(x, z, w, d=1.1, drop=.5, a='clothR', b='clothW', y=-.1):
    n = int(w/.28); s = w/n
    for i in range(n):
        x0 = x-w/2+i*s; m = a if i % 2 == 0 else b
        k = 6; P = [(y-d*t, z-drop*t-.09*math.sin(pi*t)) for t in np.linspace(0, 1, k)]
        for (ya, za), (yb, zb) in zip(P[:-1], P[1:]): quad((x0, yb, zb), (x0+s, yb, zb), (x0+s, ya, za), (x0, ya, za), m)
        pts = [(x0+s*(.5+.5*math.cos(t)), z-drop-.2-.09*math.sin(t)) for t in np.linspace(0, pi, 6)]
        plate([(x0, z-drop-.2)]+pts[::-1][1:-1]+[(x0+s, z-drop-.2), (x0+s, z-drop), (x0, z-drop)], y-d-.012, y-d+.006, m)
    for s_ in (-1, 1): line((x+s_*w/2, y, z-drop*1.1), (x+s_*w/2, y-d, z-drop-.02), .018, 'iron')
    line((x-w/2, y-d, z-drop-.01), (x+w/2, y-d, z-drop-.01), .022, 'iron')

def shop(x, w, h=2.5, mat='woodG', sign=None, aw=None, doorx=None, goods='book', tcol='brass', z=0):
    """painted wooden shop front"""
    bx(x-w/2, x+w/2, -.16, .05, z, z+.55, mat, .03); bx(x-w/2-.06, x+w/2+.06, -.28, .05, z+h, z+h+.5, mat, .03)
    bx(x-w/2-.14, x+w/2+.14, -.38, .05, z+h+.5, z+h+.6, mat, .03)
    if sign: text(sign, x, -.3, z+h+.24, .36, tcol)
    dw = .95; dx = x+w/2-.75 if doorx is None else doorx
    xs = [x-w/2]+([dx-dw/2, dx+dw/2] if True else [])+[x+w/2]
    for a, b, isd in ((xs[0], xs[1], 0), (xs[1], xs[2], 1), (xs[2], xs[3], 0)):
        if b-a < .25: 
            bx(a, b, -.2, 0, z, z+h, mat, .02); continue
        for p in (a, b): bx(p-.06, p+.06, -.22, 0, z, z+h, mat, .02); bx(p-.09, p+.09, -.26, 0, z+h-.18, z+h, mat, .03)
        z0 = z+.55; bx(a, b, -.06, -.04, z0, z+h, 'glass' if goods == 'key' else 'winS', 0)
        if goods == 'key': bx(a, b, .02, .04, z0, z+h, 'woodG', 0); lamp_light((a+b)/2, .3, z+h-.4, None, 35, (1, .75, .45), .2)
        if isd:
            bx(a+.06, b-.06, -.12, -.02, z+.02, z+.8, mat, .03); 
            for p in (a+.1, b-.1): bx(p-.05, p+.05, -.12, -.03, z+.6, z+h, mat, .02)
            ball(b-.17, -.16, z+1.05, .04, 'brass')
        else:
            n = max(1, round((b-a)/.45))
            for i in range(1, n): xx = a+(b-a)*i/n; bx(xx-.018, xx+.018, -.1, -.04, z0, z+h, mat, .006)
            bx(a, b, -.1, -.04, z+h-.5, z+h-.46, mat, .006)
            k = int((b-a)/.13)  # silhouettes of goods behind glass
            for zz in (z0+.0, z0+.62):
                bx(a, b, -.09, -.05, zz+.0, zz+.03, mat, .005)
                for i in range(k):
                    if R.random() < .82:
                        hh = R.uniform(.14, .42); xx = a+(i+.5)*(b-a)/k
                        if goods == 'book': bx(xx-.05, xx+.05, -.1, -.065, zz+.03, zz+.03+hh, 'book', .005)
                        elif goods == 'key':
                            if i % 3 == 0: lathe(xx, -.1, zz+.05, [(.05, 0), (.06, .02), (.06, .1), (.05, .12)], 'iron', 10); tube([(xx-.035, -.1, zz+.12), (xx-.035, -.1, zz+.19), (xx+.035, -.1, zz+.19), (xx+.035, -.1, zz+.12)], .012, 'iron', 6)
                            else: line((xx, -.1, zz+.36), (xx, -.1, zz+.36-hh*.6), .006, 'iron', 4); lathe(xx, -.1, zz+.36-hh*.6-.02, [(.012, 0), (.03, 0), (.03, .02), (.012, .02)], R.choice(['brass', 'iron']), 8); line((xx, -.1, zz+.33-hh*.6), (xx, -.1, zz+.2-hh*.6), .008, R.choice(['brass', 'iron']), 4)
                        elif goods == 'habit':
                            if i % 3 == 1: lathe(xx, -.1, zz+.03, [(.012, 0), (.012, .18), (.07, .2), (.09, .3), (.07, .4), (.09, .5), (.06, .56), (.02, .6)], R.choice(['clothR', 'clothB', 'clothW', 'woodG']), 10)
                        elif goods == 'chapeau':
                            if i % 2 == 0: line((xx, -.1, zz+.03), (xx, -.1, zz+.22), .008, 'woodL', 4); lathe(xx, -.1, zz+.22, [(.11, 0), (.11, .015), (.06, .02), (.06, .14), (.0, .15)], R.choice(['black', 'clothB', 'woodG', 'clothR']), 12)
                        elif goods == 'clock': lathe(xx, -.1, zz+.03, [(.05, 0), (.06, .05), (.035, .1), (.07, .2), (.03, .28)], 'brass', 8)
                        else: lathe(xx, -.1, zz+.03, [(.04, 0), (.05, hh*.5), (.02, hh*.7), (.02, hh)], R.choice(['woodG', 'pot', 'woodR', 'brass']), 8)
    if aw: awning(x, z+h+.05, w+.2, *aw)

def beams(x0, x1, z0, z1, mat='wood', step=1.1, y=-.05, diag=True, t=.16):
    bx(x0, x1, y-.06, 0, z0, z0+t, mat, .025); bx(x0, x1, y-.06, 0, z1-t, z1, mat, .025)
    n = max(1, round((x1-x0)/step))
    for i in range(n+1): x = x0+(x1-x0)*i/n; x = min(max(x, x0+t/2), x1-t/2); box(x, y/2-.03, (z0+z1)/2, t, abs(y)+.06, z1-z0, mat, .025, ry=R.gauss(0, .015))
    if diag:
        for i in (0, n-1):
            a = x0+(x1-x0)*i/n; b = a+(x1-x0)/n; s = 1 if i else -1; L = math.hypot(b-a, z1-z0)
            box((a+b)/2, y/2-.02, (z0+z1)/2, .13, abs(y)+.04, L*.97, mat, .02, ry=s*math.atan2(b-a, z1-z0))

def chimney(x, y, z, w=.9, h=1.5, d=.5, n=3, smoke=False):
    C = []; S = []
    for k in range(int(h/.16)):
        for i in range(3): C.append((x-w/2+w/3*(i+.5)+(.04 if k % 2 else -.04), y, z+.16*k+.08)); S.append((w/3-.015, d, .145))
    boxes(C, S, 'tile', .02); bx(x-w/2+.04, x+w/2-.04, y-d/2+.04, y+d/2-.04, z, z+h, 'joint')
    bx(x-w/2-.07, x+w/2+.07, y-d/2-.07, y+d/2+.07, z+h, z+h+.12, 'stone', .03)
    for i in range(n): 
        hh = R.uniform(.3, .6); xx = x-w/2+w*(i+.5)/n; lathe(xx, y, z+h+.1, [(.1, 0), (.12, .05), (.09, .1), (.085, hh), (.12, hh+.03), (.11, hh+.08), (.06, hh+.08)], 'pot', 12)
        if R.random() < .4: lathe(xx, y, z+h+.2+hh, [(.02, .0), (.14, .04), (.0, .16)], 'zinc', 10)

def dormer(x, y, z, w=.8, h=1.1, d=1.4, roof='slate', lit=None, round_=False):
    """small roof window, front plane y, going +Y"""
    with G.at(x, y, z):
        bx(-w/2-.12, w/2+.12, 0, d, 0, h, 'plasterD', .03)
        window(0, .12, w*.72, h*.85, lit, frame='woodL', sill=False, arched=round_, nz=2)
        t = .5
        for s in (-1, 1):
            a, b = (s*(w/2+.28), -.22, h-.02), (0, -.22, h+t); c, e = (0, d, h+t), (s*(w/2+.28), d, h-.02)
            if s < 0: tiled(e, a, b, c, roof, .2, .2, .03) if False else tiled((-w/2-.28, d, h-.02), (-w/2-.28, -.22, h-.02), (0, -.22, h+t), (0, d, h+t), roof, .2, .2, .03)
            else: tiled((w/2+.28, -.22, h-.02), (w/2+.28, d, h-.02), (0, d, h+t), (0, -.22, h+t), roof, .2, .2, .03)
        plate([(-w/2-.12, h), (w/2+.12, h), (0, h+t-.05)], -.02, .06, 'plasterD'); line((0, -.26, h+t+.03), (0, d, h+t+.03), .05, 'zinc')
        for s in (-1, 1): line((s*(w/2+.3), -.24, h-.05), (0, -.24, h+t), .045, 'wood')

def roof(w, d, z, h, kind='gable', mat='slate', ov=.35, dorm=0, chim=2, tw=.28, lit=None):
    """over rectangle x +-w/2 , y 0..d ; ridge along X"""
    X = w/2+ov; y0 = -ov; y1 = d+ov
    if kind == 'gable':
        m = d/2; tiled((-X, y0, z), (X, y0, z), (X, m, z+h), (-X, m, z+h), mat, tw); tiled((X, y1, z), (-X, y1, z), (-X, m, z+h), (X, m, z+h), mat, tw)
        for s in (-1, 1): G.add([(s*w/2, 0, z), (s*w/2, d, z), (s*w/2, m, z+h*.93)], [np.array([[0, 1, 2] if s > 0 else [0, 2, 1]])], 'plasterD')
        for s in (-1, 1): line((s*X, y0, z), (s*X, m, z+h+.03), .07, 'wood'); line((s*X, y1, z), (s*X, m, z+h+.03), .07, 'wood')
        boxes([(x, m, z+h+.05) for x in np.arange(-X+.15, X, .33)], (.34, .3, .09), 'tile' if mat == 'tile' else 'zinc', .04)
    elif kind == 'mansard':
        i = h*.28; zz = z+h*.8; k = (-X+i, y0+i, zz), (X-i, y0+i, zz), (X-i, y1-i, zz), (-X+i, y1-i, zz); a = (-X, y0, z), (X, y0, z), (X, y1, z), (-X, y1, z)
        for q in range(4): tiled(a[q], a[(q+1) % 4], k[(q+1) % 4], k[q], mat, tw); line(k[q], k[(q+1) % 4], .06, 'zinc'); line(a[q], k[q], .05, 'zinc')
        m = d/2; r = min(w, d)*.3
        A_, B_ = (-X+i+r, m, z+h), (X-i-r, m, z+h); t_ = 'zinc'
        quad(k[0], k[1], B_, A_, t_); quad(k[2], k[3], A_, B_, t_); G.add([k[1], k[2], B_], [np.array([[0, 1, 2]])], t_); G.add([k[3], k[0], A_], [np.array([[0, 1, 2]])], t_)
        for s_ in np.linspace(.08, .92, 9):
            f = lambda p, q: tuple(np.array(p)*(1-s_)+np.array(q)*s_); line(f(k[0], k[1]), f(A_, B_), .025, t_, 5)
        line(A_, B_, .06, t_); [line(k[q], (A_ if q in (0, 3) else B_), .05, t_) for q in range(4)]
    bx(-X, X, y0-.06, y0+.1, z-.12, z+.03, 'zinc', .03)
    for q in range(dorm):
        x = -w/2+w*(q+.5)/dorm; s = h*.12; dormer(x, -.05 if kind == 'mansard' else d*.12, z+(0.1 if kind == 'mansard' else h*.2), min(.85, w/dorm*.6), 1.05, 1.5, mat, lit, round_=kind == 'mansard')
    for q in range(chim): chimney((-w/2+.55 if q % 2 == 0 else w/2-.55)*(1 if q < 2 else .2), d*R.uniform(.45, .7), z+h*.5, R.uniform(.7, 1.1), h*.5+R.uniform(.5, 1.0), n=R.choice([2, 3]))

def lean(ax=0, ay=0, bulge=0, tw=0, h=8):
    """crooked fairy-tale deformation"""
    def f(V):
        V = V.copy(); t = V[:, 2]/h; c, s = np.cos(tw*t), np.sin(tw*t); x, y = V[:, 0]*c-V[:, 1]*s, V[:, 0]*s+V[:, 1]*c
        k = 1+bulge*np.sin(np.clip(t, 0, 1.3)*2.4)*.5+bulge*.35*t; V[:, 0] = x*k+ax*t*t*h+.05*np.sin(V[:, 2]*1.3); V[:, 1] = y+ay*t*t*h; return V
    return f

def house(w, d, floors, wall='plasterA', timber=False, roofk='gable', rmat='slate', rh=2.6, fh=2.6, gh=2.9, nw=None, shut='woodB', jetty=.14, dorm=1, chim=2, ground=None, lit=None, flowers=.4, arched=False, sides=True, frame='lime', gmat='stone', balc=.0):
    """facade at y=0 ; ground = callable"""
    masonry(-w/2, w/2, 0, gh, 0, gmat, .6, .34) if ground is None else bx(-w/2, w/2, 0, .1, 0, gh, wall)
    bx(-w/2, w/2, .08, d, 0, gh, wall, .04)
    if ground: ground()
    z = gh; yo = 0; W = w
    for f in range(floors):
        yo -= jetty; W += jetty*.8
        with G.at(0, yo, 0):
            bx(-W/2, W/2, 0, d-yo, z, z+fh, wall, .05)
            if timber:
                beams(-W/2, W/2, z, z+fh); 
                for i in range(int(W/.7)+1): box(-W/2+.2+i*(W-.4)/max(1, int(W/.7)), -.02, z-.1, .15, .4, .17, 'wood', .03)
            else:
                bx(-W/2-.08, W/2+.08, -.14, d, z-.12, z+.07, frame, .04)
                for s in (-1, 1):
                    boxes([(s*(W/2-.16), -.02, z+.25+k*.36) for k in range(int(fh/.36)-0)], [(.42 if k % 2 else .3, .12, .33) for k in range(int(fh/.36))], frame, .03)
            n = nw or max(1, int(W/1.65))
            for i in range(n):
                x = -W/2+W*(i+.5)/n
                window(x, z+.62, .78, 1.28 if fh > 2.4 else 1.1, lit, frame='woodL' if timber else frame, shut=shut if shut and W/n > 1.5 else None, flowers=R.choice(['flower', 'flowerV']) if R.random() < flowers else None, arched=arched, balcony=R.random() < balc)
        z += fh
    with G.at(0, yo, 0): roof(W, d-yo, z, rh, roofk, rmat, dorm=dorm, chim=chim, lit=lit)
    return z+rh

# ---------------------------------------------------------------- props
def flamme_gaz(x, y, z, s=1, group=None):
    """le bec de gaz : petit brûleur de laiton et sa flamme jaune en papillon, bien visible derrière la vitre"""
    lathe(x, y, z, [(.022*s, 0), (.022*s, .05*s), (.012*s, .07*s), (.008*s, .09*s)], 'brass', 10)
    with G.grp(group):
        lathe(x, y, z+.085*s, [(0, 0), (.026*s, .012*s), (.042*s, .04*s), (.044*s, .07*s), (.032*s, .1*s), (.014*s, .13*s), (0, .155*s)], 'flammeG', 12)
        lathe(x, y, z+.088*s, [(0, 0), (.018*s, .006*s), (.02*s, .022*s), (0, .03*s)], 'flammeB', 10)
def lantern_glass(x, y, z, s=1, group=None, mat='lampG'):
    with G.grp(group): lathe(x, y, z, [(.10*s, 0), (.17*s, .34*s)], mat, 6, False)
    flamme_gaz(x, y, z+.06*s, s, group)
def lamppost(x, y, z=0, h=3.1, name=None, energy=220, mat='ironG', s=1.25, col=(1, .62, .26), off=(0, 0)):
    """Paris style street lamp ; name => own light group (switchable)"""
    lathe(x, y, z, [(.26, 0), (.26, .1), (.2, .14), (.17, .45), (.19, .5), (.12, .56), (.09, .9), (.11, .95), (.07, 1.0), (.05, h-.5), (.08, h-.45), (.05, h-.38), (.045, h-.1), (.1, h-.04), (.06, h)], mat, 14)
    for a in (0, pi): tube([(x+math.cos(a)*r, y, z+h-.62+q) for r, q in ((.04, 0), (.22, .02), (.34, .1), (.3, .2), (.22, .18))], .018, mat, 6); 
    for k in range(6):
        a = k*pi/3; line((x+.1*s*math.cos(a), y+.1*s*math.sin(a), z+h), (x+.175*s*math.cos(a), y+.175*s*math.sin(a), z+h+.36*s), .014*s, mat, 5)
    lathe(x, y, z+h+.35*s, [(.2*s, 0), (.21*s, .03*s), (.1*s, .15*s), (.06*s, .17*s), (.075*s, .22*s), (.03*s, .28*s), (.035*s, .33*s), (.0, .38*s)], mat, 12)
    lathe(x, y, z+h-.01, [(.12*s, 0), (.12*s, .03)], mat, 12)
    lantern_glass(x, y, z+h+.01, s, name); lamp_light(x, y, z+h+.2, name, energy, col)
    G.sem['block'].append((x, y, .32))
def flamme_huile(x, y, z, s=1, group=None):
    """mèche de lampe à pétrole : flamme plate et haute dans son verre de lampe (cheminée de verre clair)"""
    lathe(x, y, z, [(.04*s, 0), (.045*s, .02*s), (.03*s, .04*s)], 'brass', 12)
    with G.grp(group):
        lathe(x, y, z+.04*s, [(0, 0), (.02*s, .01*s), (.03*s, .04*s), (.026*s, .08*s), (.012*s, .12*s), (0, .15*s)], 'flammeG', 12)
        lathe(x, y, z+.03*s, [(.038*s, 0), (.042*s, .05*s), (.06*s, .1*s), (.04*s, .16*s), (.032*s, .3*s)], 'lampG', 12, cap=False)
def lampe_huile(x, y, z, name=None, E=120, s=1):
    """lampe à pétrole de table : pied de laiton, réservoir de verre ambré, verre de lampe, abat-jour en tulipe opaline"""
    lathe(x, y, z, [(.11*s, 0), (.12*s, .02*s), (.05*s, .05*s), (.035*s, .18*s), (.05*s, .22*s)], 'brass', 16)
    lathe(x, y, z+.22*s, [(.05*s, 0), (.11*s, .05*s), (.11*s, .1*s), (.05*s, .14*s)], 'brass', 16)
    flamme_huile(x, y, z+.36*s, s, name)
    with G.grp(name): lathe(x, y, z+.4*s, [(.07*s, 0), (.16*s, .06*s), (.2*s, .16*s), (.17*s, .2*s)], 'opale', 18, cap=False)
    lamp_light(x, y, z+.46*s, name, E, (1, .6, .26), .08)
def suspension(x, y, z, n=None, E=420, h=None, s=1.25):
    """suspension à pétrole : chaînes de laiton, réservoir, verre de lampe avec sa flamme, grand abat-jour d'opaline blanche au-dessus"""
    if h:
        for k in range(3): a = k*2*pi/3; line((x+.22*s*math.cos(a), y+.22*s*math.sin(a), z+.32*s), (x, y, h), .009, 'brass', 4)
        line((x, y, z+.9*s), (x, y, h), .012, 'brass', 5)
    lathe(x, y, z-.12*s, [(0, 0), (.09*s, .03*s), (.12*s, .1*s), (.08*s, .16*s), (.06*s, .18*s)], 'brass', 16)
    lathe(x, y, z+.04*s, [(.24*s, 0), (.25*s, .02*s), (.07*s, .05*s)], 'brass', 18)
    flamme_huile(x, y, z+.04*s, s*1.1, n)
    with G.grp(n): lathe(x, y, z+.3*s, [(.34*s, 0), (.35*s, .02*s), (.26*s, .1*s), (.12*s, .2*s), (.07*s, .24*s)], 'opale', 22, cap=False)
    lamp_light(x, y, z+.2*s, n, E, (1, .62, .3), .18)
def lamp_light(x, y, z, name, energy=200, col=(1, .62, .26), r=.12):
    P = G.xf(np.array([[x, y, z]]))[0]; li = bpy.data.lights.new('l', 'POINT'); li.energy = energy; li.color = col; li.shadow_soft_size = r
    o = bpy.data.objects.new('l', li); o.location = P; bpy.context.scene.collection.objects.link(o)
    o.visible_camera = False
    if name: o.lightgroup = name; G.sem['lamps'].append(dict(g=name, p=[float(q) for q in P]))
    return o
def wall_lantern(x, z, y=-.1, mat='iron', name=None, energy=35, s=.8):
    tube([(x, y, z+.5), (x, y-.2, z+.62), (x, y-.42, z+.5), (x, y-.42, z+.36*s+.1)], .02, mat, 6); 
    lathe(x, y-.42, z+.3*s, [(.19*s, 0), (.08*s, .13*s), (.02, .2*s)], mat, 8); lathe(x, y-.42, z-.03, [(.09*s, 0), (.11*s, .03)], mat, 8)
    with G.grp(name): lathe(x, y-.42, z, [(.09*s, 0), (.15*s, .3*s)], 'lampG', 6, False)
    flamme_gaz(x, y-.42, z+.04*s, s*.9, name)
    lamp_light(x, y-.42, z+.14, name, energy)

def barrel(x, y, z=0, r=.32, h=.85, rz=0):
    lathe(x, y, z, [(r*.8, 0), (r*.95, h*.2), (r, h*.5), (r*.95, h*.8), (r*.8, h), (r*.74, h), (r*.74, h-.04)], 'woodL', 18, False)
    for q in (.13, .34, .66, .87): rr = r*(1-.2*(abs(q-.5)*2)**2)+.012; lathe(x, y, z+h*q-.02, [(rr, 0), (rr, .045)], 'iron', 18, cap=False)
def crate(x, y, z=0, s=.6, rz=0, fill=None):
    with G.at(x, y, z, rz):
        bx(-s/2, s/2, -s/2, s/2, 0, s*.1, 'woodL', .01)
        for k in range(3):
            zz = s*(.08+k*.31)
            for t in (-1, 1): bx(-s/2, s/2, t*s/2-.02, t*s/2+.02, zz, zz+s*.25, 'woodL', .012); bx(t*s/2-.02, t*s/2+.02, -s/2, s/2, zz, zz+s*.25, 'woodL', .012)
        for a in (-1, 1):
            for b in (-1, 1): box(a*s*.46, b*s*.46, s/2, .07, .07, s, 'wood', .01)
        if fill:
            n = int(60*s); blobs(np.stack([NR.uniform(-.42, .42, n)*s, NR.uniform(-.42, .42, n)*s, s*.85+NR.uniform(0, .1, n)], 1), .16, fill)
        else: bx(-s*.46, s*.46, -s*.46, s*.46, s*.9, s*.97, 'woodL', .01)
def sack(x, y, z=0, r=.3, mat='cloth'): lathe(x, y, z, [(r*.8, 0), (r, r*.35), (r*.95, r*.9), (r*.5, r*1.35), (r*.22, r*1.5), (r*.4, r*1.75)], mat, 14)
def potplant(x, y, z=0, r=.22, mat='leaf', fl=None, h=.5):
    lathe(x, y, z, [(r*.7, 0), (r, r*1.3), (r*1.12, r*1.35), (r*1.12, r*1.6), (r*.9, r*1.6), (r*.9, r*1.4)], 'pot', 16); bush(x, y, z+r*1.5+h*.45, h*.55, mat, size=.1, fl=fl)
def table(x, y, z=0, r=.42, set_=True):
    lathe(x, y, z, [(.24, 0), (.22, .04), (.04, .08), (.035, .7), (.1, .72)], 'iron', 12); lathe(x, y, z+.72, [(r, 0), (r+.02, .02), (r, .04)], 'stone', 22)
    if set_:
        lathe(x+.1, y+.05, z+.76, [(.05, 0), (.055, .2), (.02, .27), (.02, .36)], 'woodG', 10); lathe(x-.14, y-.08, z+.76, [(.035, 0), (.01, .02), (.01, .07), (.045, .1), (.04, .17)], 'clothW', 10)
def chair(x, y, z=0, rz=0):
    P = G.xf(np.array([[x, y, z], [x + math.cos(rz), y + math.sin(rz), z]])); G.sem['pts']['chaise%d' % len([k for k in G.sem['pts'] if k.startswith('chaise')])] = [P[0][0], P[0][1], P[0][2], math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0])]
    with G.at(x, y, z, rz):
        lathe(0, 0, .42, [(.2, 0), (.21, .02), (.2, .045)], 'woodL', 14)
        for a in (.8, 2.35, 3.93, 5.5): line((.15*math.cos(a), .15*math.sin(a), .43), (.2*math.cos(a), .2*math.sin(a), 0), .016, 'iron')
        tube([(-.17, .12, .43), (-.18, .18, .8), (0, .21, .95), (.18, .18, .8), (.17, .12, .43)], .016, 'iron'); tube([(-.1, .15, .46), (-.1, .19, .78), (0, .2, .86), (.1, .19, .78), (.1, .15, .46)], .011, 'iron')
def tree(x, y, z=0, h=5, r=1.9, mat='leaf', n=9000, seed=1, ring_=True):
    rr = random.Random(seed); P = [(x, y, z)]; 
    for k in range(1, 7): P.append((x+rr.uniform(-.12, .12)*k*.6, y+rr.uniform(-.1, .1)*k*.5, z+h*.62*k/6))
    tube(P, np.linspace(.27, .14, 7), 'bark', 12); top = np.array(P[-1])
    for k in range(5): a = k*1.257+rr.random(); line(P[0], (x+math.cos(a)*.5, y+math.sin(a)*.5, z-.05), .09, 'bark', 7)
    C = []
    for k in range(13):
        a = k*2.4; t = rr.uniform(.35, 1); e = top+(math.cos(a)*r*t*.8, math.sin(a)*r*t*.8, rr.uniform(.0, 1)*h*.36); s = np.array(P[rr.choice([4, 5, 6])]); m = (s+e)/2+(0, 0, .2)
        tube([s, m, e], [.08, .05, .025], 'bark', 7); C.append((e, rr.uniform(.55, .95)*r*.5))
    tot = sum(c[1]**2 for c in C)
    for e, q in C: k = int(n*q*q/tot); d = NR.normal(0, 1, (k, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; leaves(e+d*(q*NR.uniform(.3, 1.05, k)**.4)[:, None]*(1, 1, .75), .17, mat)
    if ring_:
        an = np.arange(0, 2*pi, .34); boxes(np.stack([x+.85*np.cos(an), y+.85*np.sin(an), np.full(len(an), z+.06)], 1), (.2, .28, .2), 'stone', .03, rz=an); lathe(x, y, z-.06, [(.8, 0), (.8, .1)], 'dirtG', 20)
def hangsign(x, z, txt=None, mat='woodR', y=-.1, shape='round', sz=.42):
    line((x, y, z+.5), (x, y-1.0, z+.5), .022, 'iron'); tube([(x, y, z+.2), (x, y-.3, z+.26), (x, y-.5, z+.5)], .014, 'iron')
    for q in (-.75, -.35): line((x, y+q-.1, z+.5), (x, y+q-.1, z+.3), .008, 'iron', 4)
    with G.at(x, y-.62, z-.06, rz=pi/2):
        plate([(sz*.95*math.cos(a), sz*.8*math.sin(a)) for a in np.linspace(0, 2*pi, 20)[:-1]], -.035, .035, mat)
        if txt: text(txt, 0, -.045, 0, .34, 'brass')

# ---------------------------------------------------------------- sky + render
def sky(top, mid, low, sun=None, sunE=3, suncol=(1, .75, .5), strength=1, clouds=('#ffffff', .5), cscale=2.2, stars=0, hor=.12, size=.03):
    sc = bpy.context.scene; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; N = w.node_tree.nodes; L = w.node_tree.links; N.clear()
    o = N.new('ShaderNodeOutputWorld'); bg = N.new('ShaderNodeBackground'); L.new(bg.outputs[0], o.inputs[0]); bg.inputs[1].default_value = strength
    tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sp.inputs[0])
    cr = N.new('ShaderNodeValToRGB'); e = cr.color_ramp.elements; e[0].position = 0; e[0].color = rgb(low); e[1].position = .6; e[1].color = rgb(top); m = e.new(hor); m.color = rgb(mid)
    cr.color_ramp.interpolation = 'EASE'; L.new(sp.outputs[2], cr.inputs[0]); out = cr.outputs[0]
    dv = N.new('ShaderNodeVectorMath'); dv.operation = 'DIVIDE'; cb = N.new('ShaderNodeCombineXYZ'); ad = N.new('ShaderNodeMath'); ad.inputs[1].default_value = .18; L.new(sp.outputs[2], ad.inputs[0])
    for i in range(3): L.new(ad.outputs[0], cb.inputs[i])
    L.new(tc.outputs['Generated'], dv.inputs[0]); L.new(cb.outputs[0], dv.inputs[1])
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = cscale; n.inputs['Detail'].default_value = 9; n.inputs['Roughness'].default_value = .58; n.inputs['Distortion'].default_value = .5; L.new(dv.outputs[0], n.inputs['Vector'])
    mr = N.new('ShaderNodeMapRange'); mr.interpolation_type = 'SMOOTHSTEP'; mr.inputs[1].default_value = .47; mr.inputs[2].default_value = .68; mr.inputs[4].default_value = clouds[1]; L.new(n.outputs[0], mr.inputs[0])
    if stars:
        v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 90; L.new(tc.outputs['Generated'], v.inputs['Vector']); r2 = N.new('ShaderNodeMapRange'); r2.inputs[1].default_value = .01; r2.inputs[2].default_value = .05; r2.inputs[3].default_value = stars; r2.inputs[4].default_value = 0
        L.new(v.outputs['Distance'], r2.inputs[0]); a = N.new('ShaderNodeMix'); a.data_type = 'RGBA'; a.blend_type = 'ADD'; a.inputs[0].default_value = 1; L.new(out, a.inputs[6]); L.new(r2.outputs[0], a.inputs[7]); out = a.outputs[2]
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(mr.outputs[0], mx.inputs[0]); L.new(out, mx.inputs[6]); mx.inputs[7].default_value = rgb(clouds[0]); L.new(mx.outputs[2], bg.inputs[0])
    if sun:
        li = bpy.data.lights.new('sun', 'SUN'); li.energy = sunE; li.color = suncol; li.angle = size; so = bpy.data.objects.new('sun', li); so.rotation_euler = Vector(sun).to_track_quat('Z', 'Y').to_euler(); sc.collection.objects.link(so); G.sem['sun'] = list(sun)
def arealight(x, y, z, size, E, col, look=(0, 0, 0)):
    li = bpy.data.lights.new('a', 'AREA'); li.energy = E; li.color = col; li.size = size; o = bpy.data.objects.new('a', li); o.location = (x, y, z); o.rotation_euler = (Vector((x, y, z))-Vector(look)).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o)

def camera(pos, look, fov=42):
    c = bpy.data.cameras.new('c'); c.sensor_fit = 'VERTICAL'; c.angle_y = math.radians(fov) if hasattr(c, 'angle_y') else 0; c.clip_end = 2000; o = bpy.data.objects.new('c', c); o.location = pos
    o.rotation_euler = (Vector(pos)-Vector(look)).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o; return dict(pos=list(pos), look=list(look), fov=fov)

def _sans_ombre(nom, voile=0.):
    # ne projette pas d'ombre ; voile > 0 : verre en partie transparent (on voit la flamme au travers)
    nt = MATS[nom].node_tree; N = nt.nodes; L = nt.links
    o = [n for n in N if n.type == 'OUTPUT_MATERIAL'][0]; e = [n for n in N if n.type == 'EMISSION'][0]
    lp = N.new('ShaderNodeLightPath'); tr = N.new('ShaderNodeBsdfTransparent'); mx = N.new('ShaderNodeMixShader'); src = e.outputs[0]
    if voile:
        tv = N.new('ShaderNodeBsdfTransparent'); tv.inputs['Color'].default_value = (1, .93, .82, 1); mv = N.new('ShaderNodeMixShader'); mv.inputs[0].default_value = voile
        L.new(e.outputs[0], mv.inputs[1]); L.new(tv.outputs[0], mv.inputs[2]); src = mv.outputs[0]
    L.new(lp.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(src, mx.inputs[1]); L.new(tr.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0])
def lampmat():
    # 1881 : le gaz. La vitre de la lanterne n'est qu'à peine teintée par la flamme ; c'est la flamme qu'on voit.
    Glow('lampG', '#ffa850', .9, .05, '#ffc080'); _sans_ombre('lampG', .78)
    Glow('flammeG', '#ffa22c', 13, .08, '#ffd27a'); _sans_ombre('flammeG')
    Glow('flammeB', '#7aa8ff', 14, .1); _sans_ombre('flammeB')
    Glow('opale', '#ffe2b8', 1.9, .08, '#fff0d8'); _sans_ombre('opale')
    Glow('lampE', '#ff9a3a', 5, .0); _sans_ombre('lampE')  # électricité : réservée aux grands monuments et au labo de Tesla  # opaline éclairée par la flamme au-dessous

os.environ['OPENCV_IO_ENABLE_OPENEXR'] = '1'
# ------------------------------------------------------------------ flaques : il a plu un peu plus tôt (reflets des façades et des lanternes)
FLAQ = {'salpe_f', 'arc', 'avenue', 'berges', 'butte', 'lachaise', 'lepic', 'louvre', 'marais', 'opera', 'parvis', 'pigalle', 'pont', 'quais', 'quais_t', 'rivoli', 'sacre', 'tertre', 'vosges'}
_FLAQ_NON = ('leaf', 'mousse', 'grass', 'herbe', 'gazon', 'water', 'flower', 'ivy', 'cloth', 'toile', 'win', 'lamp', 'wood', 'bois')
def _flaque_mats():
    if 'waterFlaque' in bpy.data.materials: return bpy.data.materials['waterFlaque'], bpy.data.materials['waterMouille']
    def mk(name, see, rough, refl0, refl1, edge, bumpk):
        # l'eau : on voit le sol mouillé au travers (assombri), et le décor s'y reflète, de plus en plus en rasant (Fresnel exagéré façon peinture)
        m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; N.remove(N['Principled BSDF']); out = N['Material Output']
        tr = N.new('ShaderNodeBsdfTransparent'); tr.inputs['Color'].default_value = (*see, 1); gl = N.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = rough; gl.inputs['Color'].default_value = (.92, .95, 1, 1)
        lw = N.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value = .5; mr = N.new('ShaderNodeMapRange'); L.new(lw.outputs['Facing'], mr.inputs['Value']); mr.inputs['To Min'].default_value = refl0; mr.inputs['To Max'].default_value = refl1
        ca = N.new('ShaderNodeVertexColor'); ca.layer_name = 'bord'; mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L.new(mr.outputs[0], mu.inputs[0]); L.new(ca.outputs['Color'], mu.inputs[1])
        mx = N.new('ShaderNodeMixShader'); L.new(mu.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(gl.outputs[0], mx.inputs[2])
        # le bord se fond dans le sol : transparent pur au bord
        tr2 = N.new('ShaderNodeBsdfTransparent'); mr2 = N.new('ShaderNodeMapRange'); L.new(ca.outputs['Color'], mr2.inputs['Value']); mr2.inputs['From Max'].default_value = edge
        mx2 = N.new('ShaderNodeMixShader'); L.new(mr2.outputs[0], mx2.inputs[0]); L.new(tr2.outputs[0], mx2.inputs[1]); L.new(mx.outputs[0], mx2.inputs[2]); L.new(mx2.outputs[0], out.inputs['Surface'])
        if bumpk:
            tc = N.new('ShaderNodeNewGeometry'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 2.6; nz.inputs['Detail'].default_value = 2; L.new(tc.outputs['Position'], nz.inputs['Vector'])
            bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bumpk; bp.inputs['Distance'].default_value = .01; L.new(nz.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs['Normal'], gl.inputs['Normal'])
        m.blend_method = 'HASHED' if hasattr(m, 'blend_method') else None
        return m
    if os.environ.get('RICHE'): return mk('waterFlaque', (.62, .61, .64), .015, .16, .5, 1.0, .06), mk('waterMouille', (.86, .85, .87), .3, .04, .14, 1.0, 0)
    return mk('waterFlaque', (.28, .28, .31), .012, .24, .58, .5, .03), mk('waterMouille', (.5, .5, .53), .25, .06, .22, 1.0, 0)
def flaques(name):
    import random as _r
    from bpy_extras.object_utils import world_to_camera_view as w2c
    sc = bpy.context.scene; cam = sc.camera; dg = bpy.context.evaluated_depsgraph_get(); R = _r.Random(hash(name) % 9973); mf, mm = _flaque_mats(); pts = []
    C = cam.location; cand = []
    for l in G.sem.get('lamps', []):  # là où chaque lanterne se reflète, vue de la caméra
        lx, ly, lz = l['p']; t = C.z/(C.z+lz); cand += [(C.x+t*(lx-C.x)+R.uniform(-.3, .3), C.y+t*(ly-C.y)+R.uniform(-.3, .3))]
    for k in range(5000):
        x, y = cand[k] if k < len(cand) else (R.uniform(-24, 24), R.uniform(-20, 30)); ok, loc, nor, i, ob, mw = sc.ray_cast(dg, Vector((x, y, 60)), Vector((0, 0, -1)))
        if not ok or nor.z < .985 or loc.z > .7 or loc.z < -.6: continue
        mn = (ob.active_material.name if ob and ob.active_material else ob.name if ob else '').lower()
        if any(k in mn for k in _FLAQ_NON): continue
        v = w2c(sc, cam, loc)
        if not (.04 < v.x < .96 and .02 < v.y < .62 and v.z > 0): continue
        if any((loc.x-p.x)**2+(loc.y-p.y)**2 < 3.4**2 for p in pts): continue
        # jamais à cheval sur deux sols (trottoir / chaussée, bordure, marche) : tout le pourtour doit tomber sur la même matière, à la même hauteur
        bon = True
        for j in range(24):
            for rr in (1.2, 2.0, 2.9):
                t = j*math.pi/12; ok2, l2, n2, i2, ob2, mw2 = sc.ray_cast(dg, Vector((loc.x+math.cos(t)*rr, loc.y+math.sin(t)*rr, 60)), Vector((0, 0, -1)))
                m2 = (ob2.active_material.name if ob2 and ob2.active_material else ob2.name if ob2 else '').lower()
                if not ok2 or m2.split('.')[0] not in (mn.split('.')[0], 'joint') or abs(l2.z-loc.z) > .14: bon = False; break
            if not bon: break
        if not bon: continue
        pts.append(loc.copy())
        if len(pts) >= {'champ': 5}.get(name, int(os.environ.get('NFLAQ', 13))): break
    for k, p in enumerate(pts):
        r0 = R.uniform(.45, 1.25) * (.7 if name == 'champ' else 1); el = R.uniform(1.0, 1.9); a0 = R.uniform(0, math.pi); ph = [R.uniform(0, 6.3) for _ in range(4)]; am = [R.uniform(.08, .2), R.uniform(.05, .14), R.uniform(.03, .08), R.uniform(.02, .05)]
        def rad(t): return r0*(1+sum(am[j]*math.sin((j+2)*t+ph[j]) for j in range(4)))
        zs = [p.z]  # posée sur le haut des pavés autour, sinon les pierres la cachent
        for j in range(12):
            t = j*math.pi/6; ok, l2, n2, *_ = sc.ray_cast(dg, Vector((p.x+math.cos(t)*r0*1.2, p.y+math.sin(t)*r0*1.2, 60)), Vector((0, 0, -1)))
            if ok and abs(l2.z-p.z) < .2: zs.append(l2.z)
        p = Vector((p.x, p.y, max(zs))); G.sem.setdefault('flaques', []).append([round(p.x, 3), round(p.y, 3), round(p.z, 3), round(r0*1.25*el, 3)])
        for (mat, kk, dz) in ((mm, 1.35 if os.environ.get('RICHE') else 1.45, .004), (mf, 1.0, .009)):
            n = 64; V = [(0, 0, 0)]; F = []; C = [1.0]
            for ring_, (f, c) in enumerate((((.7 if mat is mf else .55) if os.environ.get('RICHE') else .86, 1.0), (1.0, 0.0))):
                for j in range(n):
                    t = 2*math.pi*j/n; rr = rad(t)*kk*f; u, w = rr*math.cos(t)*el, rr*math.sin(t)
                    V.append((u*math.cos(a0)-w*math.sin(a0), u*math.sin(a0)+w*math.cos(a0), 0)); C.append(c)
            for j in range(n):
                F.append((0, 1+j, 1+(j+1) % n)); F.append((1+j, 1+n+j, 1+n+(j+1) % n, 1+(j+1) % n))
            me = bpy.data.meshes.new('waterFlaque'); me.from_pydata(V, [], F); me.update()
            col = me.color_attributes.new('bord', 'FLOAT_COLOR', 'POINT')
            for vi, c in enumerate(C): col.data[vi].color = (c, c, c, 1)
            me.materials.append(mat); ob = bpy.data.objects.new('waterFlaque', me); ob.location = (p.x, p.y, p.z+dz); sc.collection.objects.link(ob)
            if mat is mf: G.sem.setdefault('flaq_poly', []).append([(p.x+V[1+n+j][0]*.92, p.y+V[1+n+j][1]*.92, p.z+dz) for j in range(0, n, 2)])
    print('flaques', name, len(pts), flush=True)

def trous():
    """perce le sol (pavés, trottoirs, herbe…) au-dessus des escaliers de métro : coupe nette le long du rectangle, puis retire ce qui est dedans"""
    import bmesh
    T = G.sem.get('trous') or []
    if not T: return
    GARDE = ('metroM', 'metroN', 'metroP', 'metroL', 'verreG')
    def dedans(P, c, m=0.0):
        for i in range(4):
            a, b = P[i], P[(i+1) % 4]; cr = (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
            if cr < -m: return False
        return True
    for P in T:
        # sens trigonométrique
        ar = sum(P[i][0]*P[(i+1) % 4][1]-P[(i+1) % 4][0]*P[i][1] for i in range(4))
        if ar < 0: P = P[::-1]
        for ob in [o for o in bpy.context.scene.objects if o.type == 'MESH']:
            if any(m and (m.name.split('.')[0] in GARDE or m.name.startswith('metro')) for m in ob.data.materials): continue
            mw = ob.matrix_world; bb = [mw @ Vector(c) for c in ob.bound_box]
            if max(v.z for v in bb) < -.9 or min(v.z for v in bb) > .45: continue
            if max(v.x for v in bb) < min(p[0] for p in P)-.5 or min(v.x for v in bb) > max(p[0] for p in P)+.5: continue
            if max(v.y for v in bb) < min(p[1] for p in P)-.5 or min(v.y for v in bb) > max(p[1] for p in P)+.5: continue
            bm = bmesh.new(); bm.from_mesh(ob.data); bm.transform(mw)
            X0, X1, Y0, Y1 = min(p[0] for p in P)-.05, max(p[0] for p in P)+.05, min(p[1] for p in P)-.05, max(p[1] for p in P)+.05
            def pres():
                R_ = []
                for f in bm.faces:
                    vs = [v.co for v in f.verts]
                    if max(v.x for v in vs) < X0 or min(v.x for v in vs) > X1 or max(v.y for v in vs) < Y0 or min(v.y for v in vs) > Y1: continue
                    if max(v.z for v in vs) < -.9 or min(v.z for v in vs) > .45: continue
                    R_.append(f)
                return R_
            F = pres()
            if not F: bm.free(); continue
            for i in range(4):
                a, b = P[i], P[(i+1) % 4]; nx, ny = b[1]-a[1], -(b[0]-a[0]); L = math.hypot(nx, ny)
                G_ = list({v for f in F for v in f.verts}) + list({e for f in F for e in f.edges}) + F
                bmesh.ops.bisect_plane(bm, geom=G_, plane_co=(a[0], a[1], 0), plane_no=(nx/L, ny/L, 0)); F = pres()
            D = [f for f in bm.faces if -.9 < f.calc_center_median().z < .45 and dedans(P, f.calc_center_median(), -.002)]
            if D:
                bmesh.ops.delete(bm, geom=D, context='FACES'); bm.transform(mw.inverted()); bm.to_mesh(ob.data); ob.data.update()
            bm.free()
    print('trous', len(T), flush=True)

# les affiches de Germain sur les colonnes Morris : quatre feuilles courbes autour du fût ; celle de devant change d'une colonne à l'autre
FACE_ = dict(pigalle=[0], opera=[2, 3], rivoli=[3], avenue=[1, 2], marais=[1], parvis=[3], gare_n_f=[0], gare_sl_f=[1], salpe_f=[2])
def affiches(name, sc):
    cp = sc.camera.matrix_world.translation
    for i, (x, y) in enumerate(G.sem['morris']):
        f0 = FACE_.get(name, [0])[i % len(FACE_.get(name, [0]))]; a0 = math.atan2(cp.y-y, cp.x-x)
        for k in range(4):
            n = (f0+k) % 4+1; nm = f'morris{n}'; R_, W_, H_ = .634, .955, 1.336; zc = 1.5; ac = a0+k*pi/2; N_ = 14; vs = []; fs = []; uv = []
            for j in range(N_+1):
                t = j/N_; a = ac+(t-.5)*W_/R_
                for q in (0, 1): vs.append((x+R_*math.cos(a), y+R_*math.sin(a), zc+(q-.5)*H_)); uv.append((t, q))
            for j in range(N_): fs.append((2*j, 2*j+2, 2*j+3, 2*j+1))
            me = bpy.data.meshes.new(nm); me.from_pydata(vs, [], fs); L = me.uv_layers.new()
            for l in me.loops: L.data[l.index].uv = uv[l.vertex_index]
            for p in me.polygons: p.use_smooth = True
            m = bpy.data.materials.get(nm)
            if not m:
                m = bpy.data.materials.new(nm); m.use_nodes = True; N = m.node_tree.nodes; P = N['Principled BSDF']; T = N.new('ShaderNodeTexImage'); T.image = bpy.data.images.load(f'{HERE}/{nm}.png'); T.extension = 'EXTEND'; m.node_tree.links.new(T.outputs[0], P.inputs['Base Color']); P.inputs['Roughness'].default_value = .85
                m.node_tree.links.new(T.outputs[0], P.inputs['Emission Color']); P.inputs['Emission Strength'].default_value = .035  # le papier clair garde un peu de jour
            me.materials.append(m); o = bpy.data.objects.new(nm, me); sc.collection.objects.link(o); o.pass_index = 0
def partiel(name, sc, tmp, groups):
    """ne recalcule que les colonnes Morris et les recolle dans l'image déjà calculée"""
    import cv2
    from bpy_extras.object_utils import world_to_camera_view as w2c
    bpy.context.view_layer.update(); D = dict(np.load(f'{HERE}/out/{name}.npz')); H, W = D['z'].shape; assert (W, H) == (sc.render.resolution_x, sc.render.resolution_y), (W, H)
    if not os.path.exists(f'{HERE}/avant/{name}.npz'): os.makedirs(f'{HERE}/avant', exist_ok=True); np.savez(f'{HERE}/avant/{name}.npz', **D)
    for x, y in G.sem['morris']:
        pts = [w2c(sc, sc.camera, Vector((x+.74*math.cos(a), y+.74*math.sin(a), z))) for a in np.linspace(0, 2*pi, 24) for z in (.62, 2.3)]
        px = np.array([[p.x*W, (1-p.y)*H] for p in pts], 'f4'); x0, y0 = px.min(0)-14; x1, y1 = px.max(0)+14
        if x1 < 4 or y1 < 4 or x0 > W-4 or y0 > H-4: print(name, 'colonne hors image', x, y); continue
        r = sc.render; r.use_border = True; r.use_crop_to_border = False; r.border_min_x = max(0, x0/W); r.border_max_x = min(1, x1/W); r.border_min_y = max(0, 1-y1/H); r.border_max_y = min(1, 1-y0/H)
        for f in os.listdir(tmp) if os.path.isdir(tmp) else []: os.path.isfile(f'{tmp}/{f}') and os.remove(f'{tmp}/{f}')
        bpy.ops.render.render(write_still=False)
        import subprocess, shutil; t2 = tmp+'_m'; shutil.rmtree(t2, ignore_errors=True); os.makedirs(t2); X0, Y0, X1, Y1 = max(0, int(x0)+2), max(0, int(y0)+2), min(W, int(x1)-1), min(H, int(y1)-1); f2 = [cv2.IMWRITE_EXR_TYPE, cv2.IMWRITE_EXR_TYPE_FLOAT]; NG = ['all'] + ['g_'+g for g in groups]
        for n in NG+['nor', 'alb']: cv2.imwrite(f'{t2}/{n}0001.exr', cv2.imread(f'{tmp}/{n}0001.exr', cv2.IMREAD_UNCHANGED)[Y0:Y1, X0:X1, :3].astype('f4'), f2)
        subprocess.run([sys.executable, f'{HERE}/debruite.py', t2, *NG], check=True)
        def rd(n):
            if n == 'z': return cv2.imread(f'{tmp}/z0001.exr', cv2.IMREAD_UNCHANGED)
            o = np.zeros((H, W, 3), 'f4'); o[Y0:Y1, X0:X1] = cv2.imread(f'{t2}/{n}0001.exr', cv2.IMREAD_UNCHANGED)[..., :3]; return o
        mk = np.zeros((H, W), 'u1'); hull = cv2.convexHull(px.round().astype('i4')); cv2.fillConvexPoly(mk, hull, 1); z = rd('z'); z = z[..., 0] if z.ndim == 3 else z
        dc = [p.z for p in pts]; dd = lambda q: (q > min(dc)-.05) & (q < max(dc)+.05); col = (mk > 0) & (dd(z) | dd(D['z']))
        col = cv2.dilate(col.astype('u1'), np.ones((9, 9), 'u1')) > 0; col[:Y0] = 0; col[Y1:] = 0; col[:, :X0] = 0; col[:, X1:] = 0; s = cv2.GaussianBlur(col.astype('f4'), (0, 0), 1.)[..., None]*col[..., None]
        A = np.maximum(rd('all')[..., :3], 0)
        for g in groups: q = np.maximum(rd('g_'+g)[..., :3], 0); A = np.maximum(A-q, 0); D['g_'+g] = (D['g_'+g]*(1-s)+q*s).astype('f2')
        D['A'] = (D['A']*(1-s)+A*s).astype('f2'); D['z'] = np.where(col, z, D['z']).astype('f4'); print(name, 'colonne', x, y, 'pixels', int(col.sum()), [int(v) for v in (x0, y0, x1, y1)], flush=True)
    np.savez(f'{HERE}/out/{name}.npz', **D); preview(name)
def render(name, cam, W=2048, H=1152, spp=64, groups=(), prev=1.0, fog=None, sem=True):
    """fog=(color, start, end, max)"""
    import cv2
    if name.startswith(('gare_', 'quai_')) or name == 'seine': groups = ()  # lumières fondues dans l'image
    t0 = time.time(); sc = bpy.context.scene; G.flush()
    if os.environ.get('LG') and not name.startswith('b_'): W = int(os.environ['LG']); H = W*9//16; prev = 1.
    if name in ASP: H = int(W*9/16*(.834 if W > 2000 else .7))//4*4; W = int(H*16/9*ASP[name])//4*4   # décor panoramique
    if os.environ.get('STATP'):
        G.flush(); L = sorted(((len(o.data.polygons), len(o.data.vertices), o.name) for o in bpy.data.objects if o.type == 'MESH'), reverse=True)[:14]; print('\n'.join(map(str, L)), flush=True); os._exit(0)
    c = camera(**cam); trous()
    if name in FLAQ and not os.environ.get('SANSFLAQUES'): flaques(name)
    if G.sem.get('morris'): affiches(name, sc)
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = spp; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .05
    cy.max_bounces = 5; cy.diffuse_bounces = 3; cy.glossy_bounces = 2; cy.transmission_bounces = 2; cy.caustics_reflective = False; cy.caustics_refractive = False; cy.sample_clamp_indirect = 6; cy.use_denoising = False
    sc.render.resolution_x = int(W*prev); sc.render.resolution_y = int(H*prev); sc.render.resolution_percentage = 100; sc.render.film_transparent = False; sc.render.use_persistent_data = False
    vl = sc.view_layers[0]; vl.use_pass_z = True; vl.use_pass_object_index = True; vl.cycles.denoising_store_passes = True
    for g in groups: vl.lightgroups.add(name=g)
    sc.use_nodes = True; T = sc.node_tree; T.nodes.clear(); rl = T.nodes.new('CompositorNodeRLayers'); fo = T.nodes.new('CompositorNodeOutputFile'); tmp = f'/tmp/r_{name}'; fo.base_path = tmp; fo.format.file_format = 'OPEN_EXR'; fo.format.color_depth = '16'
    fo.file_slots.clear(); outs = {o.name: o for o in rl.outputs}
    def slot(n, s, dn=False, bits=None):
        fo.file_slots.new(n)
        if dn and not os.environ.get('RAW'):
            d = T.nodes.new('CompositorNodeDenoise'); d.use_hdr = True; T.links.new(s, d.inputs['Image']); T.links.new(outs['Denoising Normal'], d.inputs['Normal']); T.links.new(outs['Denoising Albedo'], d.inputs['Albedo']); s = d.outputs[0]
        T.links.new(s, fo.inputs[n])
    slot('all', outs['Image'], True); slot('z', outs['Depth']); slot('id', outs['IndexOB'])
    for g in groups: slot('g_'+g, outs['Combined_'+g], True)
    if os.environ.get('RAW'):   # sans débruitage ici (trop de mémoire en 4096) : on garde tout, puis debruite.py finit par bandes
        _x = T.nodes.new('CompositorNodeSeparateXYZ'); _c = T.nodes.new('CompositorNodeCombineColor'); T.links.new(outs['Denoising Normal'], _x.inputs[0]); [T.links.new(_x.outputs[i], _c.inputs[i]) for i in range(3)]
        slot('nor', _c.outputs[0]); slot('alb', outs['Denoising Albedo'])
        for o in bpy.data.objects:
            m = [q.material.name for q in getattr(o, 'material_slots', []) if q.material]
            if m and all(n.startswith(('leaf', 'ivy', 'feuille')) for n in m): o.pass_index = 3; print('feuillage', o.name, m, flush=True)
    fs = fo.file_slots['z']; fs.use_node_format = False; fs.format.file_format = 'OPEN_EXR'; fs.format.color_depth = '32'
    if os.environ.get('MORRIS'): return partiel(name, sc, tmp, groups)
    FINIR = os.environ.get('FINIR')  # reprendre après une coupure : les images déjà calculées et débruitées sont gardées
    if not FINIR:
        for f in os.listdir(tmp) if os.path.isdir(tmp) else []: os.path.isfile(f'{tmp}/{f}') and os.remove(f'{tmp}/{f}')
        bpy.ops.render.render(write_still=False)
        if os.environ.get('SEUL'): print('GROUPES', 'all', *['g_'+g for g in groups], flush=True); print('IMAGES FAITES', flush=True); os._exit(0)  # lieux lourds : on rend la mémoire avant de débruiter
    if os.environ.get('RAW') and not FINIR:
        import shutil, subprocess; shutil.rmtree(tmp+'/b', ignore_errors=True); subprocess.run([sys.executable, f'{HERE}/debruite.py', tmp, *(['all'] + ['g_'+g for g in groups])], check=True)
    rd = lambda n: cv2.imread(f'{tmp}/{n}0001.exr', cv2.IMREAD_UNCHANGED)
    A = np.maximum(rd('all')[..., :3], 0); gs = {g: np.maximum(rd('g_'+g)[..., :3], 0) for g in groups}
    for g in gs: A = np.maximum(A-gs[g], 0)
    z = rd('z'); z = z[..., 0] if z.ndim == 3 else z; idm = rd('id'); idm = idm[..., 0] if idm.ndim == 3 else idm
    idm = np.round(idm).astype('u1')
    if G.sem.get('flaq_poly'):   # le masque des flaques (pour les reflets en jeu) : projeté depuis la caméra, caché derrière ce qui passe devant
        from bpy_extras.object_utils import world_to_camera_view as w2c
        Hh, Ww = z.shape; mk = np.zeros((Hh, Ww), 'u1')
        for P in G.sem['flaq_poly']:
            vs = [w2c(sc, sc.camera, Vector(q)) for q in P]
            if all(v.z <= 0 for v in vs): continue
            pol = np.array([[v.x*Ww, (1-v.y)*Hh] for v in vs], 'f4').round().astype('i4'); one = np.zeros_like(mk); cv2.fillPoly(one, [pol], 1)
            dz = [v.z for v in vs]; ok = (z > min(dz)-.6) & (z < max(dz)+.6); mk |= one & ok.astype('u1')
        idm = np.where((mk > 0) & (idm == 0), 2, idm).astype('u1')
    np.savez(f'{HERE}/out/{name}.npz', A=A.astype('f2'), z=z.astype('f4'), id=idm, **{'g_'+g: v.astype('f2') for g, v in gs.items()})
    c.update(asp=ASP[name]) if name in ASP else None; meta = dict(cam=c, lamps=G.sem['lamps'], groups=list(groups), fog=fog); 
    if sem: meta.update({k: G.sem[k] for k in ('walk', 'block', 'pts', 'exits')}); meta['sun'] = G.sem.get('sun'); meta['flaques'] = G.sem.get('flaques', [])
    json.dump(meta, open(f'{HERE}/out/{name}.json', 'w'), default=float); preview(name); print(name, 'OK %.0fs' % (time.time()-t0), flush=True)

def tone(x): # same curve as the shader
    x = x*1.0; a, b, c_, d, e = 2.51, .03, 2.43, .59, .14; return np.clip((x*(a*x+b))/(x*(c_*x+d)+e), 0, 1)**(1/2.2)
def grade(name):
    """fog + glow, linear BGR"""
    import cv2
    D = np.load(f'{HERE}/out/{name}.npz'); m = json.load(open(f'{HERE}/out/{name}.json')); A = D['A'].astype('f4'); z = D['z']; gs = [D['g_'+g].astype('f4') for g in m['groups']]
    h = A.shape[0]
    def glow(X, k=.10):
        q = cv2.resize(np.minimum(X, 6), None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA); q = np.maximum(q-.5, 0); o = 0
        for s, w in ((h/4*.008, .5), (h/4*.025, .3), (h/4*.07, .2)): o = o+w*cv2.GaussianBlur(q, (0, 0), s)
        return X+cv2.resize(o, (X.shape[1], X.shape[0]), interpolation=cv2.INTER_LINEAR)*k*6
    if m['fog']:
        col, s, e, mx = m['fog'][:4]; f = np.clip((z-s)/(e-s), 0, 1)**1.2*mx; fs = f.copy(); fs[z > 1500] = 0; f = np.where(z > 1500, cv2.dilate(fs.astype('f4'), np.ones((5, 5)))*.9, fs); f = f[..., None]; C = np.array(rgb(col)[:3][::-1], 'f4'); sk = z > 1500
        if len(m['fog']) > 4 and sk.sum() > 500:
            ys = np.where(sk.any(1))[0]; low = np.zeros_like(sk); yb = np.percentile(np.where(sk)[0], 97); low[int(yb-h*.03):int(yb)+1] = 1; C = np.median(A[sk & low], 0) if (sk & low).sum() > 50 else C
        A = A*(1-f)+C*f; gs = [g*(1-f*.8) for g in gs]
    return glow(A), [glow(g, .2) for g in gs], z, D['id'], m
def preview(name):
    import cv2
    A, gs, z, idm, m = grade(name); L = A+sum(gs) if gs else A
    cv2.imwrite(f'{HERE}/out/{name}_off.jpg', tone(A)*255); cv2.imwrite(f'{HERE}/out/{name}_on.jpg', tone(L)*255)
ASP = dict(elysees=1.8, parc=1.8)   # décors plus larges que l'écran : la vue suit le héros de gauche à droite
PREV = '--final' not in sys.argv
def go(name, cam, groups=(), **k):
    if os.environ.get('ZOOM'):  # vérif : gros plan sur un point (x,y,z,fov)
        x, y, z, f = map(float, os.environ['ZOOM'].split(',')); cam = dict(cam, look=(x, y, z), fov=f); name = name+'_zoom'
    if PREV: render(name, cam, spp=20, prev=.42, groups=groups, **k)
    else: render(name, cam, spp=int(os.environ.get('SPP', 16)), groups=groups, **k)

# ------------------------------------------------------------------ grille de marche calculée sur le décor
HCHK = dict(lachaise=(.3, .42, 1.05))  # au Père-Lachaise, les dalles basses des tombes bloquent aussi le passage
ZMAX = dict(hdv_a=2.3, lachaise=.15, quai_sl_1=1, quai_sl_2=1, quai_sl_3=1, quai_n_1=1, quai_n_2=1, quai_n_3=1, butte=3.9, sacre=3.9, opera=1.6, opint=2.5, nef=.95, metro=1.3, berges=1.3)
_NOFLOOR = ('leaf', 'ivy', 'flower', 'cloth', 'win', 'lamp', 'rose', 'vit', 'pyr', 'water', 'spark', 'or', 'cad', 'flam', 'braise', 'feu', 'crys', 'mush', 'toile', 'silk', 'glass')
_NOSEE = ('leaf', 'ivy', 'flower', 'cloth', 'toile', 'win', 'lamp', 'spark', 'silk')
_NOHIT = ('win', 'lamp', 'water', 'spark', 'rose', 'vit', 'cad', 'or')
def walkgrid(name, c):
    import base64
    from bpy_extras.object_utils import world_to_camera_view
    t0 = time.time(); sc = bpy.context.scene; sc.render.resolution_x = int(1920*ASP.get(name, 1)); sc.render.resolution_y = 1080; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); camo = sc.camera; cp = Vector(c['pos']); zmax = ZMAX.get(name, .5)
    q = .25; X0, Y0, X1, Y1 = (-24., -19., 24., 24.) if os.environ.get('LARGE') else (-20., -13., 20., 24.); X0, Y0, X1, Y1 = {'elysees': (-52., -13., 52., 19.), 'parc': (-52., -13., 52., 25.), 'versailles': (-22., -13., 22., 48.)}.get(name, (X0, Y0, X1, Y1)); cx_ = round(c['look'][0]); X0, X1 = X0+cx_, X1+cx_; nx = int((X1-X0)/q); ny = int((Y1-Y0)/q); Fz = np.full((ny, nx), np.nan, 'f4'); Hd = np.zeros((ny, nx), bool); Hb = np.zeros((ny, nx), bool); Hv = np.zeros((ny, nx), bool)
    # l'herbe : le sol touché a une matière gazon/herbe (les passants n'y marchent pas)
    def herbe(ob, fi):
        try:
            me = ob.data; mi = me.polygons[fi].material_index; m = ob.material_slots[mi].material if mi < len(ob.material_slots) else None
            return bool(m) and any(k in m.name.lower() for k in ('grass', 'gazon', 'herbe', 'pelouse', 'mousse'))
        except Exception: return False
    def first(o, d, L, skip):
        t = 0.
        while t < L:
            h, loc, n, i, ob, m = sc.ray_cast(dg, o+d*t, d, distance=L-t)
            if not h: return None
            if not ob.name.startswith(skip): return loc, n
            t = (loc-o).length+2e-3
        return None
    DN = Vector((0, 0, -1)); H8 = [Vector((math.cos(a), math.sin(a), 0)) for a in np.arange(8)*pi/4]
    lat = Vector((1, 0, 0))
    for j in range(ny):
        y = Y0+(j+.5)*q
        for i in range(nx):
            x = X0+(i+.5)*q
            # sol : la plus haute surface tournée vers le haut sous zmax
            # JOINT : le milieu de la case peut tomber dans un joint entre deux dalles ; on prend alors la dalle voisine
            if os.environ.get('JOINT'):
                bz = -9; bp = (x, y)
                for ax, ay in ((0, 0), (.07, 0), (-.07, 0), (0, .07), (0, -.07), (.07, .07), (-.07, -.07)):
                    h, loc, n, fi, ob, _ = sc.ray_cast(dg, Vector((x+ax, y+ay, zmax+.02)), DN, distance=zmax+1.5)
                    if h and n.z > .7 and not ob.name.startswith(_NOFLOOR) and loc.z > bz+.05: bz = loc.z; bp = (x+ax, y+ay)
                x, y = bp
            o = Vector((x, y, zmax+.02)); t = 0.; zf = None
            while t < zmax+1.5:
                h, loc, n, fi, ob, _ = sc.ray_cast(dg, o+DN*t, DN, distance=zmax+1.5-t)
                if not h: break
                if n.z > .7 and not ob.name.startswith(_NOFLOOR): zf = loc.z; hb = herbe(ob, fi); break
                t = (loc-o).length+2e-3
            if zf is None: continue
            P = Vector((x, y, zf))
            v = world_to_camera_view(sc, camo, P+Vector((0, 0, .9)))
            if not (.015 < v.x < .985 and .0 < v.y < .97): continue
            # visible depuis la caméra (majorité de 6 points)
            vis = 0
            for dz in (.1, 1.3):
                for dx in (-.28, 0, .28):
                    T = P+Vector((dx, 0, dz)); d = T-cp; L = d.length; d = d/L; r = first(cp, d, L-.1, _NOSEE)
                    if r is None: vis += 1
            caché = vis < 4
            # vu en entier (des pieds à la tête d'un grand personnage) : sinon, pas de passant ni de figurant posé là
            entier = vis == 6
            if entier:
                for dz in (.55, .9, 1.65):
                    for dx in (-.28, .28):
                        T = P+Vector((dx, 0, dz)); d = T-cp; L = d.length; d = d/L
                        if first(cp, d, L-.1, _NOSEE) is not None: entier = False; break
                    if not entier: break
            # dégagement vertical puis horizontal (rayon du personnage)
            if first(P+Vector((0, 0, 1.7)), DN, 1.45, _NOHIT) is not None: continue
            ok = True
            for hh in HCHK.get(name, (.25, .42, .62, .8, 1.05)):  # chaises et tables de café (assise, plateau) bloquent aussi
                o2 = P+Vector((0, 0, hh))
                for d in H8:
                    if first(o2, d, .3, _NOHIT) is not None: ok = False; break
                if not ok: break
            if ok: Fz[j, i] = zf; Hd[j, i] = caché; Hb[j, i] = hb; Hv[j, i] = not entier
    # derrière un objet mince (kiosque, réverbère, tronc) on passe : les cases cachées restent ouvertes si elles touchent
    # de près une case visible ; derrière un mur, seule une étroite lisière reste ouverte
    if os.environ.get('WDUMP'): np.save('/tmp/wd_fz.npy', Fz); np.save('/tmp/wd_hd.npy', Hd)
    libre = ~np.isnan(Fz); V = libre & ~Hd
    for _ in range(5):
        D = V.copy(); D[1:] |= V[:-1]; D[:-1] |= V[1:]; D[:, 1:] |= V[:, :-1]; D[:, :-1] |= V[:, 1:]; V = D & libre
    Fz[~V] = np.nan
    # zone atteignable depuis le départ
    st = G.sem['pts'].get('start', [0, 0, 0]); ci = int((st[0]-X0)/q); cj = int((st[1]-Y0)/q)
    if np.isnan(Fz[cj, ci]):
        J, I = np.where(~np.isnan(Fz)); k = np.argmin((I-ci)**2+(J-cj)**2); ci, cj = int(I[k]), int(J[k])
    R_ = np.zeros((ny, nx), bool); R_[cj, ci] = True; stack = [(cj, ci)]
    while stack:
        a, b = stack.pop()
        for da, db in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            u, w = a+da, b+db
            if 0 <= u < ny and 0 <= w < nx and not R_[u, w] and not np.isnan(Fz[u, w]) and abs(Fz[u, w]-Fz[a, b]) < (.38 if name == 'sacre' else .3): R_[u, w] = True; stack.append((u, w))
    J, I = np.where(R_); j0, j1, i0, i1 = J.min(), J.max()+1, I.min(), I.max()+1
    Bq = np.zeros((ny, nx), 'u1'); Bq[R_] = np.clip(np.round((Fz[R_]+.5)*50)+1, 1, 255).astype('u1'); Bq = Bq[j0:j1, i0:i1]
    print(name, 'grille %dx%d, %d cases, %.0fs' % (Bq.shape[1], Bq.shape[0], R_.sum(), time.time()-t0), flush=True)
    Hq = (Hb & R_)[j0:j1, i0:i1]; print(name, 'herbe : %d cases' % Hq.sum(), flush=True)
    return dict(x0=float(X0+i0*q), y0=float(Y0+j0*q), q=q, nx=int(Bq.shape[1]), ny=int(Bq.shape[0]), d=base64.b64encode(Bq.tobytes()).decode(), h=base64.b64encode(np.packbits(Hq.ravel())).decode() if Hq.any() else '', v=base64.b64encode(np.packbits((Hv & R_)[j0:j1, i0:i1].ravel())).decode())
_go0 = go
def go(name, cam, groups=(), **kw):
    if os.environ.get('GRIDONLY'):
        G.flush(); c = camera(**cam); p = f'{HERE}/out/{name}.json'; m = json.load(open(p))
        if not name.startswith('b_') and kw.get('sem', True): m['grid'] = walkgrid(name, c); m['pts'] = G.sem['pts']
        json.dump(m, open(p, 'w'), default=float); return
    _go0(name, cam, groups, **kw)
    if os.environ.get('MORRIS'): return
    if not name.startswith('b_') and kw.get('sem', True) and not PREV:
        p = f'{HERE}/out/{name}.json'; m = json.load(open(p)); m['grid'] = walkgrid(name, m['cam']); json.dump(m, open(p, 'w'), default=float)
