# La nuit des toits : le zinc, les cheminées et la lune, avec la tour Eiffel et Notre-Dame au loin (décor du jour 6, et des cinématiques)
from nuit89 import *
import os, kit as _kit, far
from far import eiffel, city
PLAN = next((a for a in sys.argv[1:] if not a.startswith('-')), 'large')
PART = os.environ.get('PART', '')   # '' tout ; fond : sans le toit de devant ; avant : lui seul
LUNEP = dict(large=(-62, 205, 38, 7.5), course=(-40, 205, 32, 8), griffe=(-92, 205, 60, 13), gouttiere=(-60, 205, 40, 8))[PLAN]
reset(61); std(); lampmat(); S = G.sem; LUNE['x'] = -.62
sky(cscale=1.35)
_kit.arealight(-26, 30, 34, 16, 8200, (.55, .68, 1), (0, 4, 0))      # la lune, de trois quarts arrière : elle ourle le zinc et les cheminées
_kit.arealight(6, -20, 15, 14, 420, (.42, .5, .95), (0, 2, 0))
Glow('lune', '#fff3d6', 5.2, .05)
M('zincN', '#8b9bb0', '#5b6a80', scale=1.1, bump=.16, var=.16, rough=.33, metal=.62, dirt=('#3c4654', .9, .45)); M('plombN', '#56627a', '#3a4458', scale=1.4, bump=.2, var=.1, rough=.42, metal=.5)
T = 'zincN'
def zinc(x0, x1, y0, y1, za, zb, pas=.62):
    """un pan de zinc à tasseaux, de l'avant (za) vers l'arrière (zb)"""
    n = max(1, round((x1-x0)/pas)); X = np.linspace(x0, x1, n+1)
    for a, b in zip(X[:-1], X[1:]): quad((a+.01, y0, za), (b-.01, y0, za), (b-.01, y1, zb), (a+.01, y1, zb), T)
    quad((x0, y0, za-.012), (x1, y0, za-.012), (x1, y1, zb-.012), (x0, y1, zb-.012), 'plombN')
    for x in X: tube([(x, y0-.02, za+.03), (x, y1, zb+.03)], .035, T, 6)
    m = int(abs(y1-y0)/1.6)
    for q in range(1, m+1): t = q/(m+1); line((x0, y0+(y1-y0)*t, za+(zb-za)*t+.012), (x1, y0+(y1-y0)*t, za+(zb-za)*t+.012), .014, T, 5)
def souche(x, y, z, w=1.5, h=1.7, d=.62, n=5):
    """une souche de cheminées parisienne : briques, bandeau de pierre, mitrons de terre cuite"""
    k = int(h/.15); C, Q = [], []; ny = max(2, round(d/.3)); nx = max(2, round(w/.3))
    for j in range(k):
        o = .5 if j % 2 else 0
        for i in range(nx):
            for s_ in (-1, 1): C.append((x-w/2+w*(i+.5)/nx+(.05 if j % 2 else -.05)*0, y+s_*(d/2-.06), z+.15*j+.075)); Q.append((w/nx-.014, .13, .136))
        for i in range(ny):
            for s_ in (-1, 1): C.append((x+s_*(w/2-.06), y-d/2+d*(i+.5)/ny, z+.15*j+.075)); Q.append((.13, d/ny-.014, .136))
    boxes(C, Q, 'tile', .012); bx(x-w/2+.05, x+w/2-.05, y-d/2+.05, y+d/2-.05, z-1.2, z+h, 'joint')
    for zz, e, hh in ((h*.72, .04, .1), (h, .1, .13), (h+.13, .05, .07)): bx(x-w/2-e, x+w/2+e, y-d/2-e, y+d/2+e, z+zz, z+zz+hh, 'stone', .025)
    for i in range(n):
        xx = x-w/2+w*(i+.5)/n; q = R.uniform(.42, .72); r = .1; lathe(xx, y, z+h+.18, [(r*1.05, 0), (r*1.2, .05), (r*.95, .1), (r*.85, q), (r*1.2, q+.03), (r*1.15, q+.09), (r*.7, q+.09)], 'pot', 14)
        if R.random() < .3: lathe(xx, y, z+h+.26+q, [(.02, 0), (.15, .05), (.0, .17)], 'zinc', 12)
def lucarne(x, y, z, lit=True, w=.95, h=1.25):
    dormer(x, y, z, w, h, 1.7, 'slate', lit, round_=True)
    if lit: lamp_light(x, y-.55, z+.75, None, 34, (1, .62, .28), .2)
def immeuble(x0, x1, y0, d, zt, etages=2, dorm=2, ch=(.2, .85), mur='plasterD', lit=.55, haut=1.9):
    """un immeuble haussmannien vu d'en haut : façade, brisis d'ardoise et lucarnes, terrasson de zinc ; zt : hauteur du terrasson"""
    w = x1-x0; zb = zt-haut; bx(x0, x1, y0, y0+d, zb-etages*2.7-1, zb, mur, .04); bx(x0-.16, x1+.16, y0-.22, y0+d+.2, zb-.18, zb+.02, 'lime', .03)
    tiled((x0-.1, y0-.14, zb), (x1+.1, y0-.14, zb), (x1-.15, y0+.75, zt-.05), (x0+.15, y0+.75, zt-.05), 'slate', .26, .24)
    for s_, a, b in ((-1, x0-.1, x0+.15), (1, x1+.1, x1-.15)):
        P = (a, y0+d+.1, zb), (a, y0-.14, zb), (b, y0+.75, zt-.05), (b, y0+d-.6, zt-.05); tiled(*(P if s_ < 0 else (P[1], P[0], P[3], P[2])), 'slate', .26, .24)
    line((x0+.1, y0+.74, zt), (x1-.1, y0+.74, zt), .07, T); tube([(x0-.12, y0-.24, zb+.05), (x1+.12, y0-.24, zb+.05)], .085, 'zinc', 8)
    m = y0+.75+(d-1.35)*.5; zinc(x0+.15, x1-.15, y0+.75, m, zt, zt+.42); zinc(x0+.15, x1-.15, y0+d-.6, m, zt, zt+.42); line((x0+.1, m, zt+.47), (x1-.1, m, zt+.47), .06, T)
    for e in range(etages):
        n = max(1, int(w/1.75))
        for i in range(n):
            with G.at(x0+w*(i+.5)/n, y0, 0): window(0, zb-2.55-e*2.7, .85, 1.75, R.random() < lit, frame='lime', balcony=e == 0, shut=None)
    for i in range(dorm): lucarne(x0+w*(i+.5)/dorm, y0-.02, zb+.12, R.random() < lit+.15)
    for c in ch: souche(x0+w*c, m+.05, zt+.3, R.uniform(1.2, 1.9), R.uniform(1.2, 2.0), .62, R.choice([4, 5, 6]))
def antenne_girouette(x, y, z):
    line((x, y, z), (x, y, z+1.5), .02, 'iron'); [line((x-.3*a, y-.3*b, z+1.05), (x+.3*a, y+.3*b, z+1.05), .013, 'iron') for a, b in ((1, 0), (0, 1))]
    plate([(x-.42, z+1.45), (x-.1, z+1.5), (x+.05, z+1.72), (x+.16, z+1.86), (x+.3, z+1.72), (x+.2, z+1.56), (x+.42, z+1.42), (x+.1, z+1.4)], y-.012, y+.012, 'iron')
# ------------------------------------------------ le toit où l'on court : deux immeubles, une ruelle entre les deux
AV = PART != 'fond'
if AV:
    immeuble(-15, -1.6, 0, 6.2, 0, 2, 6, (), lit=.6); immeuble(1.0, 15, .2, 6.0, .35, 2, 6, (), 'plasterA', lit=.6)
    for x, y, w, h in ((-12.4, 4.4, 1.9, 2.0), (-6.9, 4.6, 2.2, 1.6), (4.9, 4.7, 1.7, 2.1), (11.2, 4.4, 2.2, 1.7)): souche(x, y, .2 if x < 0 else .55, w, h, .66, 6 if w > 2 else 5)
    antenne_girouette(-9.6, 3.2, .4); antenne_girouette(8.3, 3.1, .8)
    # une lucarne à tabatière éclairée, posée dans le zinc
    for x, y, z in ((-4.4, 2.0, .16), (6.9, 1.9, .5)): bx(x-.5, x+.5, y-.42, y+.42, z, z+.16, 'zinc', .03); bx(x-.4, x+.4, y-.32, y+.32, z+.15, z+.175, 'win', 0); [bx(x+q-.015, x+q+.015, y-.33, y+.33, z+.17, z+.2, 'zinc', 0) for q in (-.13, .13)]; lamp_light(x, y, z+.7, None, 26, (1, .66, .32), .25)
    # le linge qui sèche entre deux cheminées
    A, B = (-11.4, 4.4, 1.9), (-8.05, 4.6, 1.7); f = lambda t: tuple(np.array(A)*(1-t)+np.array(B)*t-np.array([0, 0, .55*4*t*(1-t)*.5])); tube([f(t) for t in np.linspace(0, 1, 14)], .012, 'wood', 5)
    for t, w, h, m_ in ((.16, .5, .72, 'clothW'), (.36, .42, .5, 'clothB'), (.55, .6, .8, 'clothW'), (.76, .4, .55, 'clothR')):
        nx = 9; P = [];
        for j in range(6):
            for i in range(nx): u = i/(nx-1)-.5; p = f(t+u*w/3.35); P.append((p[0], p[1]+.05*math.sin(i*1.3+j*.5)*(j/5)+.12*(j/5)**2, p[2]-h*j/5))
        G.add(P, [np.array([[j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i] for j in range(5) for i in range(nx-1)])], m_, True)
# ------------------------------------------------ les toits derrière, de plus en plus loin
if PART != 'avant':
    y = 10.5
    for r_, (zt, d) in enumerate(((-.9, 6.4), (-1.7, 6.8), (-2.2, 7.4), (-3.2, 8.))):
        x = -30-r_*9+R.uniform(-2, 0)
        while x < 30+r_*9:
            w = R.uniform(6.5, 12); z_ = zt+R.uniform(-1.3, .9)
            if not (r_ < 2 and abs(x+w/2-3) < 5): z_ += R.uniform(0, .6)
            immeuble(x, x+w, y+R.uniform(-.4, .4), d, z_, 2 if r_ < 2 else 1, max(1, int(w/2.6)), (.14, .88) if w > 8 else (.8,), R.choice(['plasterA', 'plasterB', 'plasterC', 'plasterD', 'plasterE']), .5); x += w+R.choice([.12, .12, 2.0])
        y += d+2.4
    city(-95, 95, 46, 175, -11.5, 5.2, lambda x, y: math.hypot(x-26, y-128) < 26 or (abs(x+34) < 11 and 74 < y < 118), 12, .55, 1.15, None, 1.5)
    bx(-400, 400, 44, 700, -12, -11.6, 'dirtG')
    eiffel(26, 128, -11.5, 42, 'iron', 1.2)
    f = lambda q: float(np.interp(q, [0, 28, 57, 86, 115, 150, 190, 230, 276], [62, 47, 35, 26.5, 20, 14, 9.8, 7.2, 5.2])); s = 42/300; Glow('becs', '#ffab4a', 5.5, .4)   # les becs de gaz de la tour, en 1889
    for q in (57, 115, 276):
        o = f(q)+7
        for k in np.linspace(-o, o, 15 if q < 200 else 5): [ball(26+s*p, 128+s*v, -11.5+s*(q+3),   .16, 'becs') for p, v in ((k, -o), (-o, k), (o, k))]
    ball(26, 128, -11.5+s*296, .5, 'becs')
    import nd; nd._mats(); nd.ECL = 26; nd.notre_dame(-34, 84, .62) if False else None
    ball(*LUNEP, 'lune')
CAM = dict(large=dict(pos=(0, -13.5, 5.6), look=(.6, 12, 1.9), fov=42), course=dict(pos=(-1, -15, 3.3), look=(-1, 8, 1.7), fov=36), griffe=dict(pos=(-5.2, -4.6, 1.3), look=(-7.3, 5, 2.5), fov=40), gouttiere=dict(pos=(-3.4, -5.2, 2.7), look=(-2.5, 2.2, .2), fov=40))
go('t_'+PLAN+('_'+PART if PART else ''), CAM[PLAN], (), fog=('#3c4688', 24, 210, .62, 0), sem=False)
