from kit import *
reset(11); std(); lampmat()
S = G.sem
sky('#4565b4', '#e08a86', '#ffb27a', sun=(-.75, .35, .42), sunE=3.6, suncol=(1, .6, .34), strength=.5, clouds=('#ffc7a0', .85), cscale=1.7, hor=.2)
arealight(0, -16, 12, 12, 420, (.6, .66, 1), (0, 2, 0))
# ground
cobbles(-15, 15, -11, 8.2, 0, .36, mask=lambda X,Y:(Y<6.1)|(np.abs(X)>2.2)); bx(-16, 16, -12, 8.4, -.3, -.12, 'joint')
# circular paving around the fountain
# --- central stairs
stairs(-2.1, 2.1, 6, 0, 20)
for s in (-1, 1):
    with G.at(s*2.45, 0, 0):
        P = [(6, 0), (6.1, .75), (13.3, 4.35), (14.3, 4.35), (14.3, 0)]
        V = P; n = len(V)
        G.add([(-.25, y, z) for y, z in V]+[(.25, y, z) for y, z in V], [np.arange(n)[None], np.arange(n)[::-1][None]+n, np.array([[i, i+n, (i+1) % n+n, (i+1) % n] for i in range(n)])], 'stoneD')
        boxes([(0, 6.35+k*.8, .95+k*.4) for k in range(9)], (.66, .86, .14), 'stone', .03, rx=.464)
        box(0, 6.0, .6, .8, .8, 1.2, 'stone', .05); box(0, 6, 1.25, .95, .95, .14, 'stone', .04); ball(0, 6, 1.6, .3, 'stone')
for i in range(3): line((0, 7.5+i*2.6, .9+i*1.3), (0, 7.5+i*2.6, 1.75+i*1.3), .035, 'ironG')
line((0, 7.3, 1.55), (0, 13.2, 4.5), .04, 'ironG')
# retaining walls + terraces
for s in (-1, 1):
    a, b = (-13, -2.7) if s < 0 else (2.7, 13)
    with G.at(0, 8.2, 0): masonry(a, b, 0, 3.6, 0, 'stoneD', .75, .42)
    bx(a, b, 7.95, 8.5, 3.6, 3.75, 'stone', .04); bx(a, b, 8.4, 30, 3.3, 3.58, 'dirtG')
    railing([(a, 8.2, 3.75), (b, 8.2, 3.75)], .8, 'ironG')
    with G.at(0, 8.1, 0): ivy(a+1, b-1, 0.6, 3.9, 5200, shape=lambda X, Z: np.clip(np.sin(X*1.3+1)*.8+(Z-1.2)*.28, 0, 1))
paving(-13, 13, 13.2, 19, 3.6, .9, .6, 'stone')
cobbles(-2.7, 2.7, 18, 26, 3.6, .4)
# --- cafe left
def cafe():
    shop(.2, 5.0, 2.45, 'woodG', 'SERRURERIE BOULON', None, doorx=1.9, goods='key', tcol='brass')
    # enseigne de serrurier : une grosse clé dorée suspendue à une potence de fer forgé
    line((-1.6, -.05, 3.55), (-1.6, -1.45, 3.55), .035, 'iron'); tube([(-1.6, -.05, 3.15), (-1.6, -.5, 3.25), (-1.6, -.9, 3.55)], .018, 'iron')
    with G.at(-1.6, -1.05, 3.05, rz=pi/2, rx=pi/2, sc=2.1):
        lathe(0, 0, -.03, [(.14, 0), (.26, 0), (.26, .06), (.14, .06)], 'brass', 24, smooth=False)
        line((0, -.26, 0), (0, -1.0, 0), .05, 'brass', 10); box(.12, -.86, 0, .2, .07, .06, 'brass', .01); box(.1, -.98, 0, .16, .07, .06, 'brass', .01)
    for q in range(2): line((-1.6, -1.0+q*.0, 3.55), (-1.6, -1.0, 3.32), .008, 'iron', 4)
    # étal devant la vitrine : cadenas, chaînes, petit coffre-fort
    bx(-2.3, -.6, -.75, -.3, .0, .7, 'woodG', .03); bx(-2.4, -.5, -.8, -.25, .7, .76, 'wood', .02)
    for q in range(5): xx = -2.15+q*.35; lathe(xx, -.52, .76, [(.07, 0), (.08, .03), (.08, .14), (.07, .16)], R.choice(['iron', 'brass']), 10); tube([(xx-.05, -.52, .92), (xx-.05, -.52, 1.02), (xx+.05, -.52, 1.02), (xx+.05, -.52, .92)], .014, 'iron', 6)
    masonry(-3, -2.4, 0, 3, 0, 'stone'); masonry(2.8, 3, 0, 3, 0, 'stone')
with G.at(-8.1, 1.2, 0, rz=.95):
    with G.warp(lean(.02, -.012, .05, .05, 9)):
        house(5.9, 5, 2, 'plasterA', True, 'gable', 'tile', 3.3, 2.45, 3.0, ground=cafe, dorm=2, chim=3, shut='woodG', flowers=.9, nw=3)
        p = G.xf(np.array([[2.1, -.9, 0]]))[0]; S['pts']['forge'] = p.tolist()
        with G.at(-3.02, 2.5, 0, rz=-pi/2): window(-.9, 1.0, .8, 1.25, True, shut='woodG', flowers='flower'); ivy(-2.2, 2.4, 0, 6.8, 5200, -.04, lambda X, Z: np.clip(.9-Z/8-np.abs(X-1.2)*.28+np.sin(Z*2)*.15, 0, 1))
        with G.at(-3.3, 2.5, 0, rz=-pi/2): window(-.9, 3.6, .8, 1.2, True, shut='woodG', frame='woodL', flowers='flowerV'); window(.9, 3.6, .8, 1.2, False, shut='woodG', frame='woodL'); window(-.2, 6.1, .8, 1.2, True, frame='woodL', shut='woodG'); beams(-2.5, 2.5, 3.0, 5.45, y=.0); beams(-2.5, 2.5, 5.45, 7.9, y=.0)
    for x, y, s in ((-1.0, -1.9, .7), (-.2, -2.3, .6)): crate(x, y, 0, s, R.uniform(0, 1)); p = G.xf(np.array([[x, y, 0]]))[0]; S['block'].append((p[0], p[1], .6))
    p = G.xf(np.array([[-1.45, -.55, 0]]))[0]; S['block'].append((p[0], p[1], .7))
    barrel(.9, -1.6, 0); p = G.xf(np.array([[.9, -1.6, 0]]))[0]; S['block'].append((p[0], p[1], .45))
    potplant(-2.7, -.6, fl='flower'); potplant(2.75, -.6, fl='flowerV')
# --- clock shop right
def horl():
    shop(-.3, 4.6, 2.45, 'woodB', 'HORLOGERIE CADENCE', None, doorx=-1.6, goods='clock')
    masonry(-2.9, -2.6, 0, 3, 0); masonry(2.1, 2.9, 0, 3, 0)
with G.at(8.3, 1.3, 0, rz=-.92):
    with G.warp(lean(-.025, -.012, .06, -.05, 9)):
        house(5.6, 5, 2, 'plasterE', True, 'mansard', 'slate', 3.2, 2.5, 3.0, ground=horl, dorm=2, chim=3, shut=None, flowers=.5, nw=3)
        # great clock on the facade
        with G.at(0, -.5, 5.6):
            for r, m, y in ((1.02, 'wood', -.06), (.94, 'brass', -.12), (.84, 'clothW', -.15)): plate([(r*math.cos(a), r*math.sin(a)) for a in np.linspace(0, 2*pi, 40)[:-1]], y, .1, m)
            for k in range(12): a = k*pi/6; box(.7*math.sin(a), -.165, .7*math.cos(a), .05, .03, .17 if k % 3 == 0 else .09, 'iron', .005, ry=a)
            box(.16, -.18, .2, .06, .03, .55, 'iron', .01, ry=.7); box(-.28, -.2, .22, .045, .03, .75, 'iron', .01, ry=-.9); ball(0, -.2, 0, .07, 'brass')
            for k in range(16): a = k*pi/8; box(1.02*math.sin(a), -.04, 1.02*math.cos(a), .16, .1, .13, 'brass', .02, ry=a)
        hangsign(2.6, 3.4, None, 'woodP')
    with G.at(2.82, 2.5, 0, rz=pi/2): window(-.6, 1.0, .8, 1.25, False); ivy(-2.4, 2.4, 0, 7.5, 5200, -.04, lambda X, Z: np.clip(.95-Z/9-np.abs(X-.6)*.25+np.sin(Z*2)*.15, 0, 1))
    with G.at(3.05, 2.5, 0, rz=pi/2): window(-.6, 3.6, .8, 1.2, True, frame='woodL', flowers='flower'); window(-.6, 6.1, .8, 1.2, True, frame='woodL'); beams(-2.5, 2.5, 3.0, 5.5, y=.0); beams(-2.5, 2.5, 5.5, 8, y=.0)
    barrel(2.2, -.7); barrel(2.75, -1.1, r=.27, h=.7); potplant(-2.5, -.6, fl='flower')
    p = G.xf(np.array([[2.4, -.9, 0]]))[0]; S['block'].append((p[0], p[1], .6)); p = G.xf(np.array([[-1.6, -.9, 0]]))[0]; S['pts']['porte'] = p.tolist()
# --- upper town
with G.at(-7.6, 18.5, 3.6, rz=.18):
    with G.warp(lean(-.02, 0, .05, 0, 9)): house(5, 4, 2, 'plasterB', True, 'gable', 'slate', 3.0, dorm=1, shut='woodG')
with G.at(-12.6, 14.2, 3.6, rz=.5):
    with G.warp(lean(.02, 0, .05, 0, 9)): house(4.6, 4, 2, 'plasterD', False, 'gable', 'tile', 2.6, dorm=1)
with G.at(11.8, 15.5, 3.6, rz=-.45):
    with G.warp(lean(-.02, 0, .05, 0, 9)): house(5, 4, 2, 'plasterC', True, 'gable', 'tile', 2.8, dorm=1)
# windmill
MX, MY = 4.6, 21.5
with G.at(MX, MY, 3.6):
    bx(-1.9, 1.9, -1.9, 1.9, 0, 1.3, 'stoneD', .08)
    n = 22
    for k in range(int(5/.24)):
        t = k*.24/5; r = 1.85-.6*t
        for q in range(4):
            with G.at(0, 0, 1.3+k*.24, rz=q*pi/2): box(0, -r, .12, 2*r+.05, .07, .27, 'woodL', .015, rx=.09)
    lathe(0, 0, 1.3, [(1.75*1.2, 0), (1.2*1.2, 5)], 'wood', 4)
    with G.at(0, 0, 0):
        tiled((-1.6, -1.7, 6.25), (1.6, -1.7, 6.25), (0.05, 0, 8.3), (-.05, 0, 8.3), 'woodR', .22, .28); tiled((1.6, -1.7, 6.25), (1.6, 1.7, 6.25), (0, .05, 8.3), (0, -.05, 8.3), 'woodR', .22, .28); tiled((-1.6, 1.7, 6.25), (-1.6, -1.7, 6.25), (0, -.05, 8.3), (0, .05, 8.3), 'woodR', .22, .28)
    with G.at(0, -1.62, 0): window(0, 4.2, .6, .8, True, 'wood', sill=False)
    with G.at(0, -1.86, 0): window(0, 2.3, .6, .8, True, 'wood', sill=False)
    line((0, -1, 6.0), (0, -2.5, 6.0), .13, 'wood'); railing([(-2.2, -2.6, 1.3), (2.2, -2.6, 1.3)], .7, 'woodL', .4, .03, False); bx(-2.3, 2.3, -2.7, -1.8, 1.15, 1.3, 'woodL')
S['pts']['moulin'] = [MX, MY-2.55, 9.6]
# basilica-like white domes far behind
M('white', '#e9e2da', '#cdbfb6', scale=.5, bump=.1, var=.05)
bx(-90, 90, 26, 140, 2.2, 3.3, 'dirtG')
with G.at(-1.2, 52, 3.4, sc=.46):
    cyl(0, 0, 0, 5, 9, 'white', 28); lathe(0, 0, 9, [(4.4, 0), (4.3, 2.4), (4.5, 2.6), (4.3, 4.5), (3.5, 7), (2.2, 9), (1, 10.2), (.8, 10.4), (.75, 12), (.5, 12.6), (0, 13.8)], 'white', 28)
    for s in (-1, 1): cyl(s*6.3, -2, 0, 2, 8.5, 'white', 18); lathe(s*6.3, -2, 8.5, [(1.8, 0), (1.8, 1), (1.9, 1.1), (1.6, 2.7), (.9, 3.9), (.3, 4.4), (.25, 5), (0, 5.6)], 'white', 18)
    for k in range(9): plate(arch(.7, 1.9, x=-3.2+k*.8, z=9.6), -4.6+abs(k-4)*.12, -4, 'glass')
for k in range(110):
    x = R.uniform(-42, 42); y = R.uniform(30, 75); h = R.uniform(2, 4.5)
    if abs(x+1.2) < 6 and y > 44: continue
    with G.at(x, y, 3.0, rz=R.uniform(-.4, .4)): bx(-2, 2, 0, 3, 0, h, R.choice(['plasterA', 'plasterD', 'plasterB'])); tiled((-2.2, -.2, h), (2.2, -.2, h), (2.2, 1.5, h+2), (-2.2, 1.5, h+2), 'slate', .5, .6); [bx(-1.3+q*1.1, -.9+q*1.1, -.05, 0, h-1.6, h-.8, 'win') for q in range(3) if R.random() < .7]
# --- tree, bench, fountain
tree(-3.6, 2.9, 0, 5.6, 2.3, 'leafA', 9000, 3); S['block'].append((-3.6, 2.9, 1.15))
with G.at(4.1, 3.1, 0):
    lathe(0, 0, 0, [(1.15, 0), (1.15, .14), (1.0, .16), (.95, .5), (1.06, .56), (1.06, .66), (.86, .66), (.84, .45), (0, .45)], 'stone', 26); lathe(0, 0, .5, [(.85, 0), (.85, .02)], 'water1', 24) if Water('water1', '#1d4350') else 0
    lathe(0, 0, .4, [(.22, 0), (.18, .3), (.12, .4), (.14, .9), (.3, 1.05), (.5, 1.15), (.52, 1.22), (.1, 1.2), (.07, 1.5), (.2, 1.6), (.24, 1.66), (.05, 1.68), (.09, 1.9), (0, 2.1)], 'copper', 20)
S['block'].append((4.1, 3.1, 1.25)); S['pts']['fontaine'] = [4.1, 3.1, 1.6]
def bench(x, y, rz):
    with G.at(x, y, 0, rz):
        for q in range(3): bx(-.8, .8, -.2+q*.14, -.08+q*.14, .42, .47, 'woodG', .015); 
        for q in range(2): box(0, .27, .62+q*.16, 1.6, .05, .12, 'woodG', .015, rx=-.15)
        for s in (-.65, .65): tube([(s, -.18, 0), (s, -.12, .4), (s, .2, .42), (s, .3, .9)], .03, 'iron')
bench(-5.9, 4.9, 0); S['pts']['banc0'] = [-5.9, 4.9, 0]; S['block'] += [(-6.2, 4.8, .5), (-5.5, 5.1, .5)]
# crates, cart near right wall
crate(6.3, 5.4, 0, .7, .2, 'pot'); crate(7.1, 5.7, 0, .7, -.1); crate(6.75, 5.6, .7, .55, .3, 'leafA'); sack(5.4, 6.4); sack(5.9, 6.9, 0, .27); barrel(4.2, 7.2); barrel(4.95, 7.3, 0, .28, .75); S['block'] += [(6.6, 5.6, .85), (5.6, 6.6, .5), (4.5, 7.2, .6)]
barrel(-3.5, 7.2); crate(-4.5, 7.2, 0, .65, .3, 'flower'); S['block'] += [(-3.5, 7.2, .45), (-4.5, 7.2, .55)]
# lamps
lamppost(-2.9, 5.2, 0, 3.1, 'L0', 520); BT = any(a.startswith('b_') for a in sys.argv)
lamppost(*((6.9, 3.6) if BT else (3.0, -2.6)), 0, 3.1, 'L1', 520)
lamppost(-1.9, 15.2, 3.6, 2.9, 'L2', 420)
if BT:
    for hx, hy, hr, c in ((-14.6, -3.2, 1.25, 'plasterC'), (-15.5, 8.5, .9, 'plasterB')):
        with G.at(hx, hy, 0, rz=hr): house(6, 5, 2, c, True, 'gable', 'slate', 3)
# foreground frame
with G.at(-8.6, -8.2, 0): barrel(0, 0); barrel(.75, -.2, r=.28, h=.75)
for x in np.arange(-13, -2.2, 1.25): box(x, -8.9, .45, .34, .34, .9, 'stone', .05)
bx(-13, -2.2, -9.1, -8.7, .85, 1.02, 'stone', .04); bx(3.2, 13, -9.1, -8.7, .85, 1.02, 'stone', .04)
for x in np.arange(3.2, 13, 1.25): box(x, -8.9, .45, .34, .34, .9, 'stone', .05)
# garland of little flags & lights between houses
for (a, b) in (((-6.2, 1.2, 5.2), (5.6, 1.0, 5.4)), ((-6.3, 2.9, 5.6), (5.8, 3.4, 5.8))):
    P = [tuple(np.array(a)*(1-t)+np.array(b)*t-np.array([0, 0, 1.5*4*t*(1-t)])) for t in np.linspace(0, 1, 30)]; tube(P, .012, 'iron', 4)
    for i, p in enumerate(P[1:-1]):
        if i % 2: ball(p[0], p[1], p[2]-.09, .05, 'winS')
        else: G.add([(p[0]-.14, p[1], p[2]), (p[0]+.14, p[1], p[2]), (p[0], p[1]+.02, p[2]-.36)], [np.array([[0, 2, 1]])], ['clothR', 'clothW', 'clothB', 'brass'][(i//2) % 4])
# semantics
S['walk'] += [[(-5.6, -8, 0), (5.6, -8, 0), (6.4, 0, 0), (-6.2, 0, 0)], [(-6.2, 0, 0), (6.4, 0, 0), (7.6, 6, 0), (-7.4, 6, 0)], [(-1.9, 6, 0), (1.9, 6, 0), (1.9, 13.2, 3.6), (-1.9, 13.2, 3.6)], [(-7, 13.2, 3.6), (7, 13.2, 3.6), (7, 17.3, 3.6), (-7, 17.3, 3.6)], [(-7.4, 6, 0), (-2.8, 6, 0), (-2.8, 7.8, 0), (-7.4, 7.8, 0)], [(2.8, 6, 0), (7.6, 6, 0), (7.6, 7.8, 0), (2.8, 7.8, 0)], [(-2.4, -9.6, 0), (3, -9.6, 0), (3, -8, 0), (-2.4, -8, 0)]]
S['exits'] = dict(quais=[.3, -9.2, 1.6]); S['pts'].update(start=[0, 0, 0], coffre=[5.6, 16.4, 3.6], mere=[4.9, -.4, 0], pnj1=[-4.2, -1.6, 0], pnj2=[.9, 4.0, 0], pnj3=[-5.0, 15.6, 3.6])
which = [a for a in sys.argv if a.startswith('b_')]
if which: go('b_butte', dict(pos=(7.2, -9.5, 3.3), look=(-1.2, 1.9, 1.9), fov=40), ['L0', 'L1', 'L2'], fog=('#d88f8c', 22, 110, .6, 0))
else: go('butte', dict(pos=(0, -21.5, 10.6), look=(0, 3.2, 3.6), fov=36), ['L0', 'L1', 'L2'], fog=('#d88f8c', 30, 120, .7, 0))
