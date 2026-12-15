from kit import *
reset(41); std(); lampmat()
S = G.sem
sky('#0a1c22', '#0a1c22', '#0a1c22', strength=.5, clouds=('#0a1c22', 0))
M('rock', '#7d8478', '#4b5450', scale=.9, bump=.9, dirt=('#33483a', .9, .5), var=.25); M('skull', '#e2d3ac', '#b09a70', scale=4, bump=.3, var=.22, hue=.02, dirt=('#6b5a40', 2.4, .25)); M('femur', '#cfbd90', '#927c52', scale=5, bump=.3, var=.35, hue=.02)
Glow('crys', '#39e0c8', 2.6, .4, '#2a8cff'); Glow('mush', '#7dffb0', 1.8, .4, '#30c8d8'); Water('waterC', '#0b3a3a', .04, 1.4, .3)
arealight(-2, -14, 11, 9, 300, (.45, .85, .95), (0, 2, 0)); arealight(4, -4, 14, 10, 260, (.4, .7, .9), (0, 2, 0)); 
pool = lambda X, Y: ((X-4.6)/2.6)**2+((Y+3.4)/1.5)**2
paving(-12, 12, -10, 6.5, 0, 1.0, .75, 'rock', mask=lambda x, y: pool(x, y) > 1); bx(-13, 13, -11, 6.8, -.9, -.5, 'joint'); quad((1.4, -5.6, -.14), (8, -5.6, -.14), (8, -1.2, -.14), (1.4, -1.2, -.14), 'waterC')
an = np.linspace(0, 2*pi, 26)[:-1]; blobs(np.stack([4.6+2.65*np.cos(an), -3.4+1.55*np.sin(an), np.full(25, -.02)], 1), np.stack([NR.uniform(.5, .8, 25), NR.uniform(.4, .6, 25), NR.uniform(.3, .5, 25)], 1), 'rock', rz=an)
S['block'] += [(3.4, -3.4, 1.55), (4.6, -3.4, 1.7), (5.8, -3.4, 1.55)]
def skull(x, y, z, s=.13):
    ball(x, y, z, s, 'skull', (.92, 1.05, 1)); box(x, y-s*.75, z-s*.75, s*1.0, s*.7, s*.6, 'skull', .02)
    for q in (-1, 1): ball(x+q*s*.4, y-s*.9, z-s*.02, s*.28, 'black')
    ball(x, y-s*1.08, z-s*.35, s*.13, 'black')
def bonewall(x0, x1, z0, z1, rows=(.36, .74)):
    """femur heads + rows of skulls, like the real ossuary"""
    X, Z = np.meshgrid(np.arange(x0+.07, x1, .13), np.arange(z0+.06, z1, .115)); X = X+(np.arange(X.shape[0]) % 2)[:, None]*.065; X, Z = X.ravel(), Z.ravel(); sk = [z0+(z1-z0)*r for r in rows]
    k = np.ones(len(X), bool)
    for s in sk: k &= np.abs(Z-s) > .12
    X, Z = X[k], Z[k]; n = len(X); Y = NR.uniform(-.08, .05, n)
    blobs(np.stack([X-.026, Y, Z], 1), (.07, .16, .085), 'femur'); blobs(np.stack([X+.03, Y, Z], 1), (.07, .16, .085), 'femur'); bx(x0, x1, .0, .4, z0, z1, 'joint')
    for s in sk:
        for x in np.arange(x0+.14, x1-.06, .255): skull(x+R.gauss(0, .01), -.03+R.uniform(-.03, .03), s+R.gauss(0, .012))
def vault(w, h, y0, y1, n=14, t=.45, x=0, z=0): ring(w, h, t, y0, y1, 'stoneD', x, z, n=n)
# back wall : bone panels between stone pillars, centre gate
with G.at(0, 6, 0):
    for a, b in ((-10.5, -7.0), (-6.2, -2.2), (2.2, 6.2), (7.0, 10.5)): bx(a, b, -.2, .3, 0, .3, 'stoneD', .04); bonewall(a, b, .3, 2.9); bx(a, b, -.25, .3, 2.9, 3.12, 'stoneD', .05)
    for x in (-6.6, -1.95, 1.95, 6.6): bx(x-.36, x+.36, -.5, .4, 0, 3.4, 'stoneD', .07); bx(x-.48, x+.48, -.62, .4, 3.3, 3.6, 'stoneD', .06); bx(x-.48, x+.48, -.62, .4, 0, .3, 'stoneD', .06)
    masonry(-12, -1.6, 3.4, 8, .1, 'rock', .9, .5); masonry(1.6, 12, 3.4, 8, .1, 'rock', .9, .5); masonry(-1.7, 1.7, 3.9, 8, .1, 'rock', .9, .5)
    ring(3.1, 3.6, .5, -.45, .5, 'stoneD', 0, 0, n=12); bx(-3, 3, 2.2, 2.4, 0, 5, 'joint')
    for s in (-1, 1): bx(s*1.75-.25, s*1.75+.25, .3, 2.4, 0, 4, 'stoneD')
    bx(-1.9, 1.9, -.6, -.35, 4.0, 4.55, 'stone', .05); text('EMPIRE DES OMBRES', 0, -.62, 4.27, .29, 'iron', font='old')
    # heart made of skulls in the side panels
    for c in (-4.2, 4.2):
        for t in np.linspace(0, 2*pi, 19)[:-1]: skull(c+.62*16*math.sin(t)**3/16, -.17, 1.62+.62*(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/16, .115)
paving(-1.6, 1.6, 6.2, 8.3, 0, .8, .6, 'rock')
# side walls
for s in (-1, 1):
    with G.at(s*9.3, -.5, 0, rz=-s*1.2):
        op = (lambda x, z: False) 
        for a, b in ((-7, -3.3) if s > 0 else (-7, -.5), (-2.5, 1.2) if s > 0 else (2.75, 4.2), (2.0, 5.6) if s > 0 else (4.2, 6.2)): bx(a, b, -.2, .3, 0, .3, 'stoneD', .04); bonewall(a, b, .3, 2.7); bx(a, b, -.25, .3, 2.7, 2.95, 'stoneD', .05)
        for x in (-2.9, 1.6, 6.2) if s > 0 else (-3.4, -.15, 2.4, 6.2): bx(x-.36, x+.36, -.5, .4, 0, 4.0, 'stoneD', .07); bx(x-.5, x+.5, -.62, .4, 3.0, 3.35, 'stoneD', .06)
        masonry(-8, 7, 2.95, 8, .1, 'rock', .9, .5)
        if s < 0:
            for q in range(9): bx(.2, 2.05, .0+q*.32, .5+q*.32, q*.2, q*.2+.2, 'stone', .03)
            ring(1.7, 2.9, .3, -.3, .2, 'stone', 1.13, 0, n=9); p = G.xf(np.array([[1.13, -.5, 0]]))[0]; S['exits']['quais'] = [p[0], p[1], 1.2]
            bx(.2, 2.05, .1, 3.2, 2.9, 3.1, 'joint')
# big ribs overhead + pillars in foreground
for x in (-7.6, 7.6): 
    lathe(x, -6.6, 0, [(.75, 0), (.75, .3), (.5, .45), (.46, 2.8), (.7, 3.2), (.8, 3.5), (.8, 8)], 'rock', 10, False); S['block'].append((x, -6.6, 1))
# crystals / mushrooms
def crystal(x, y, z, n=7, s=1):
    for k in range(n):
        a = k*2.4; l = R.uniform(.4, 1.1)*s; t = R.uniform(.1, .55); d = np.array([math.cos(a)*t, math.sin(a)*t, 1]); d /= np.linalg.norm(d); p = np.array([x+math.cos(a)*.12*s, y+math.sin(a)*.12*s, z-.05]); tube([p, p+d*l*.75, p+d*l], [.11*s, .1*s, .005], 'crys', 6, False)
    li = lamp_light(x, y-.3, z+.8*s, None, 45*s, (.2, .9, .85), .3)
for a in ((-8.2, 3.9, 0, 9, 1.2), (7.6, -1.3, 0, 8, 1.0), (8.2, 4.4, 0, 8, 1.3), (-7.2, -5.2, 0, 6, .8), (2.6, -5.2, 0, 4, .5)): crystal(*a); S['block'].append((a[0], a[1], .55*a[4]))
for k in range(34):
    x, y = R.choice([(-8, 2), (7.9, 2.5), (6.6, -1.6), (-7.6, -3.8)]); x += R.gauss(0, .6); y += R.gauss(0, .7); h = R.uniform(.15, .5); tube([(x, y, 0), (x+.03, y, h)], .03, 'bone', 6); lathe(x+.03, y, h-.03, [(.16*h/.35, 0), (.13*h/.35, .07), (0, .13)], 'mush', 10)
# altar of the flame in the recess
lathe(0, 7.1, 0, [(.75, 0), (.75, .2), (.5, .3), (.42, .85), (.62, 1.0), (.62, 1.12)], 'stone', 8, False); S['pts']['autel'] = [0, 7.1, 1.15]; S['block'].append((0, 7.1, .9))
# lamps
lamppost(-3.6, 2.6, 0, 2.7, 'L0', 620, 'iron'); lamppost(3.6, 2.6, 0, 2.7, 'L1', 620, 'iron'); lamppost(*((-6.6, -.8) if any(a.startswith('b_') for a in sys.argv) else (-3.4, -4.6)), 0, 2.7, 'L2', 620, 'iron')
for k in range(22):
    x, y = R.uniform(-7, 7), R.choice([R.uniform(4.6, 5.3), R.uniform(-9, -7.5)]); skull(x, y, .12, .13) if k % 3 else tube([(x, y, .05), (x+.3, y+.1, .05)], [.05, .05], 'femur', 7)
for k in range(5): x = -2.6+k*.16; lathe(x-3.6, 5.0+.05*(k % 2), 0, [(.05, 0), (.045, .2+.06*(k % 3))], 'clothW', 8); ball(x-3.6, 5.0, .27+.06*(k % 3), .035, 'winS', (1, 1, 1.8))
S['walk'] += [[(-5.6, -8.4, 0), (5.6, -8.4, 0), (6.9, -2, 0), (-6.9, -2, 0)], [(-6.9, -2, 0), (6.9, -2, 0), (7.7, 5.1, 0), (-7.7, 5.1, 0)]]
S['pts'].update(start=[-6.2, .6, 0], coffre=[5.6, 4.3, 0], grille=[0, 5.8, 0], coffre2=[-6.4, 4.2, 0])
if any(a.startswith('b_') for a in sys.argv): go('b_cata', dict(pos=(6.2, -8.6, 2.9), look=(-1.6, 3.4, 2.0), fov=42), ['L0', 'L1', 'L2'], fog=('#0f3a40', 10, 40, .5))
else: go('cata', dict(pos=(0, -18.6, 10.2), look=(0, 1.6, 1.4), fov=36), ['L0', 'L1', 'L2'], fog=('#0f3a40', 20, 45, .5))
