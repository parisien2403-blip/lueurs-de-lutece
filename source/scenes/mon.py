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
def bench(x, y, rz=None, z=0, vers=(0, 0)):
    rz = 0  # toujours droit, l'assise face à nous
    P = G.xf(np.array([[x, y, z]]))[0]; G.sem['pts']['banc%d' % len([k for k in G.sem['pts'] if k.startswith('banc')])] = [P[0], P[1], P[2]]
    with G.at(x, y, z, rz):
        for q in range(3): bx(-.8, .8, -.2+q*.14, -.08+q*.14, .42, .47, 'woodG', .015)
        for q in range(2): box(0, .27, .62+q*.16, 1.6, .05, .12, 'woodG', .015, rx=-.15)
        for s in (-.65, .65): tube([(s, -.18, 0), (s, -.12, .4), (s, .2, .42), (s, .3, .9)], .03, 'iron')
    G.sem['block'].append((P[0], P[1], .75))
def bassin(x, y, r=1.6, z=0, jet=True):
    lathe(x, y, z, [(r+.25, 0), (r+.25, .14), (r+.1, .16), (r+.05, .45), (r+.16, .5), (r+.16, .6), (r-.05, .6), (r-.08, .4), (0, .4)], 'stone', 30); Water('waterB', '#1d4350'); lathe(x, y, z+.46, [(r-.07, 0), (r-.07, .02)], 'waterB', 28)
    if jet: lathe(x, y, z+.4, [(.2, 0), (.16, .3), (.1, .4), (.12, .8), (.34, .95), (.36, 1.0), (.08, 1.0), (.06, 1.25), (0, 1.4)], 'copper', 16)
    G.sem['block'].append((x, y, r+.4)); G.sem['pts']['eau%d' % len([k for k in G.sem['pts'] if k.startswith('eau')])] = [x, y, z+(1.75 if jet else .5)]
def statue(x, y, z, s=1, mat='brass', wings=True):
    with G.at(x, y, z, sc=s):
        lathe(0, 0, 0, [(.3, 0), (.22, .5), (.16, .9), (.2, 1.2), (.1, 1.45)], mat, 10); ball(0, 0, 1.6, .15, mat); tube([(.15, 0, 1.2), (.4, -.1, 1.6), (.45, -.1, 2.1)], [.07, .05, .04], mat, 6); ball(.45, -.1, 2.2, .1, 'winS')
        if wings:
            for q in (-1, 1): W = [(q*.1, .15, 1.2), (q*.7, .3, 1.9), (q*1.0, .3, 1.5), (q*.6, .25, 1.0)]; G.add(W, [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], mat)

def morris(x, y):
    cyl(x, y, 0, .62, 2.6, 'ironG', 18); lathe(x, y, 2.6, [(.75, 0), (.78, .1), (.5, .5), (.2, .75), (.1, 1.0), (0, 1.3)], 'ironG', 18)
    for k in range(6): a = k*pi/3; box(x+.63*math.cos(a), y+.63*math.sin(a), 1.45, .5, .02, 1.5, ['clothR', 'paper', 'clothB', 'paper', 'clothW', 'brass'][k], .003, rz=a+pi/2)
    G.sem['block'].append((x, y, .8))
def parasol(x, y, a='clothR', b='clothW', r=1.25):
    table(x, y); chair(x-.62, y+.1, rz=1.4); chair(x+.58, y-.15, rz=-1.8); line((x, y, .7), (x, y, 2.5), .025, 'wood', 6)
    for k in range(8):
        a0, a1 = k*pi/4, (k+1)*pi/4; G.add([(x, y, 2.62), (x+r*math.cos(a0), y+r*math.sin(a0), 2.12), (x+r*math.cos(a1), y+r*math.sin(a1), 2.12)], [np.array([[0, 1, 2], [0, 2, 1]])], a if k % 2 else b)
        G.add([(x+r*math.cos(a0), y+r*math.sin(a0), 2.12), (x+r*math.cos(a1), y+r*math.sin(a1), 2.12), (x+r*math.cos(a1), y+r*math.sin(a1), 1.96), (x+r*math.cos(a0), y+r*math.sin(a0), 1.96)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], a if k % 2 else b)
    G.sem['block'].append((x, y, .85))
def chevalet(x, y, rz=0, k=0):
    with G.at(x, y, 0, rz):
        for p in ((-.3, -.12), (.3, -.12), (0, .35)): line((p[0], p[1], 0), (0, .02, 1.75), .02, 'woodL', 5)
        box(0, -.1, .72, .7, .05, .05, 'woodL', .01); box(0, -.11, 1.15, .62, .03, .8, 'clothW', .008, rx=-.12)
        cs = [['clothB', 'leaf', 'flower'], ['flowerV', 'clothR', 'brass'], ['leafA', 'clothB', 'clothW']][k % 3]
        for q in range(7): blobs([(R.uniform(-.22, .22), -.145-.012*q*0, 1.15+R.uniform(-.28, .28))], [(R.uniform(.12, .3), .012, R.uniform(.1, .26))], cs[q % 3], rx=-.12)
        lathe(.55, .1, 0, [(.14, 0), (.14, .42), (.12, .45)], 'wood', 8)
    G.sem['block'].append((x, y, .5))
def sol_rue(pave=True):
    cobbles(-25, 25, -6.3, 2.3, 0, .38); bx(-27, 27, -14, 14, -.4, -.12, 'joint')
    if pave:
        paving(-25, 25, 2.5, 6.9, 0, 1.1, .8, 'stone'); paving(-25, 25, -12, -6.5, 0, 1.1, .8, 'stone')
        boxes([(x, 2.4, -.04) for x in np.arange(-25, 25, 1.1)], (1.06, .26, .22), 'stoneD', .04); boxes([(x, -6.4, -.04) for x in np.arange(-25, 25, 1.1)], (1.06, .26, .22), 'stoneD', .04)
def guirlande(a, b, n=22, sag=1.2):
    P = [tuple(np.array(a)*(1-t)+np.array(b)*t-np.array([0, 0, sag*4*t*(1-t)])) for t in np.linspace(0, 1, n)]; tube(P, .011, 'iron', 4)
    for p in P[1:-1]: ball(p[0], p[1], p[2]-.08, .055, 'winS')
def ville_fond(y0=30, y1=70, n=40, skip=None, z=0):
    for k in range(n):
        x = R.uniform(-70, 70)
        if skip and skip(x): continue
        with G.at(x, R.uniform(y0, y1), z): h = R.uniform(7, 12); bx(-4, 4, 0, 5, 0, h, R.choice(['lime', 'plasterD', 'plasterA'])); tiled((-4.2, -.2, h), (4.2, -.2, h), (4.2, 2.5, h+2.5), (-4.2, 2.5, h+2.5), 'slate', .6, .6); [bx(-3+q*1.2, -2.5+q*1.2, -.05, 0, h-1.4-f*1.7, h-.6-f*1.7, 'win') for q in range(6) for f in range(4) if R.random() < .5]

def pyramide(PX, PY, PB=2.5, PH=3.5):
    Glow('pyr', '#ffb86a', .38, .7, '#ffd9a0'); ap = (PX, PY, PH); C4 = [(PX-PB, PY-PB, .12), (PX+PB, PY-PB, .12), (PX+PB, PY+PB, .12), (PX-PB, PY+PB, .12)]
    bx(PX-PB-.3, PX+PB+.3, PY-PB-.3, PY+PB+.3, 0, .12, 'stoneD', .04)
    for i in range(4):
        a, b = np.array(C4[i]), np.array(C4[(i+1) % 4]); G.add([a, b, ap], [np.array([[0, 1, 2]])], 'pyr'); line(a, ap, .045, 'brass', 6); line(a, b, .05, 'brass', 6)
        for k in range(1, 7): t = k/7; line(a+(np.array(ap)-a)*t, b+(np.array(ap)-b)*t, .018, 'brass', 4); p = a+(b-a)*t; line(p, np.array(ap), .012, 'brass', 4)
def cour_louvre(y0=0):
    """la cour telle qu'on la voit dans le décor du Louvre, décalée de y0"""
    with G.at(0, y0+9.2, 0): palais(34, 13, lit=.7)
    with G.at(0, y0+8.4, 0): z = palais(7.4, 3, h1=4.7, h2=4.4, d=6, roofh=4.6, lit=1, dorm=False)
    for s in (-1, 1):
        with G.at(s*13.6, y0+1.2, 0, rz=s*-1.32): palais(18, 7, lit=.6)
    pyramide(0, y0+1.6); bassin(-5.6, y0-1.6, 1.5); bassin(5.6, y0-1.6, 1.5)
def rosace(x, y, z, r, yd=-.12):
    """rosace en vitrail : pétales colorés sur pierre sombre"""
    Glow('rose1', '#5a7cff', 1.5, .7, '#b04cff'); Glow('rose2', '#ff5a6a', 1.6, .7, '#ffb04c')
    plate([(x+r*1.12*math.cos(a), z+r*1.12*math.sin(a)) for a in np.linspace(0, 2*pi, 33)[:-1]], y+yd+.06, y+.3, 'stone'); plate([(x+r*math.cos(a), z+r*math.sin(a)) for a in np.linspace(0, 2*pi, 33)[:-1]], y+yd+.03, y+.3, 'black')
    for rr, n, sz, mm in ((.82, 16, .17, 'rose1'), (.52, 10, .17, 'rose2'), (.24, 6, .13, 'rose1'), (0, 1, .12, 'rose2')):
        for k in range(n): a = k*2*pi/n; plate([(x+r*rr*math.cos(a)+r*sz*math.cos(t), z+r*rr*math.sin(a)+r*sz*math.sin(t)) for t in np.linspace(0, 2*pi, 9)[:-1]], y+yd, y+yd+.04, mm)
    for k in range(16): a = k*pi/8; line((x+r*.3*math.cos(a), y+yd, z+r*.3*math.sin(a)), (x+r*math.cos(a), y+yd, z+r*math.sin(a)), r*.018, 'stone', 4)

def bouche(x, y, rz=0, nom='metro'):
    """entrée de métro à la Guimard : escalier qui descend, garde-corps, deux tiges à globe orangé, enseigne ; rz l'oriente dans le sens de la marche"""
    Glow('metroL', '#ff5a1c', 2.6, .4, '#ff9a3a'); M('metroP', '#f2e6c0', '#d8c690', scale=3, bump=.1, var=.1, rough=.5)
    with G.at(x, y, 0, rz=rz):
        bx(-1.22, 1.22, .12, 3.42, .0, .03, 'black', 0)
        for k in range(6): bx(-1.12, 1.12, .16+k*.5, .6+k*.5, .01, .05-k*.004, ['stone', 'stone', 'stoneD', 'stoneD', 'joint', 'joint'][k], .01)
        bx(-1.36, -1.22, 0, 3.56, 0, .16, 'stoneD', .02); bx(1.22, 1.36, 0, 3.56, 0, .16, 'stoneD', .02); bx(-1.36, 1.36, 3.42, 3.56, 0, .16, 'stoneD', .02)
        railing([(-1.29, .1, .16), (-1.29, 3.49, .16), (1.29, 3.49, .16), (1.29, .1, .16)], 1.0, 'ironG', .16, .016)
        for s in (-1, 1):
            tube([(s*1.29, 0, 0), (s*1.3, 0, 1.4), (s*1.34, 0, 2.5), (s*1.2, 0, 3.25), (s*.92, 0, 3.62), (s*.78, 0, 3.5)], [.075, .06, .05, .04, .032, .028], 'ironG', 10)
            lathe(s*1.29, 0, 0, [(.16, 0), (.15, .1), (.09, .2), (.08, .5)], 'ironG', 10); ball(s*.76, 0, 3.36, .17, 'metroL', (1, 1, 1.25)); lamp_light(s*.76, -.15, 3.3, None, 160, (1, .5, .22))
            tube([(s*1.3, 0, 2.2), (s*1.0, 0, 2.52), (s*.9, 0, 2.5)], .03, 'ironG', 8)
        bx(-1.02, 1.02, -.05, .05, 2.36, 2.94, 'ironG', .04); bx(-.94, .94, -.075, .0, 2.44, 2.86, 'metroP', .02); bx(-.94, .94, .0, .075, 2.44, 2.86, 'metroP', .02); text('MÉTROPOLITAIN', 0, -.085, 2.65, .21, 'ironG')
        tube([(-1.02, 0, 2.94), (-.5, 0, 3.06), (0, 0, 3.1), (.5, 0, 3.06), (1.02, 0, 2.94)], .03, 'ironG', 8)
    c, s_ = math.cos(rz), math.sin(rz); G.sem['pts'][nom] = [x-.5*s_, y+.5*c, 0]; G.sem['pts'][nom+'F'] = [x+1.5*s_, y-1.5*c, 0]
