from kit import *; from mon import *
reset(96); std(); lampmat(); S = G.sem
sky('#1a2864', '#7266a4', '#f0a078', sun=(.55, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d090a0', .8), cscale=1.5, hor=.17, stars=2); arealight(-3, -16, 14, 14, 540, (.55, .62, 1), (0, 2, 0))
paving(-22, 22, -12, 10.6, 0, 1.25, .9, 'stone'); bx(-24, 24, -14, 40, -.4, -.11, 'joint')
bx(-60, 60, 10.6, 80, -.3, -.02, 'stone', 0); ville_fond(20, 46, 34, lambda x: abs(x) < 7.5)
src = open(os.path.join(HERE, 'quais.py')).read(); a = src.index('def tower'); b = src.index('for k in range(26):'); code = src[a:b].replace('with G.at(8.5, 44, -.4, sc=.7):', 'with G.at(0, 11.2, 0, sc=.62):').replace("bx(-30, 30, -4, 30, -2.6, 0, 'stone', .1)", "pass"); exec(code, globals())
bx(-5.4, 5.4, 11.6, 34, 0, 10.5, 'lime', .1); tiled((-5.6, 12, 10.5), (-5.6, 34, 10.5), (0, 34, 15), (0, 12, 15), 'zinc', .8, .9); tiled((5.6, 34, 10.5), (5.6, 12, 10.5), (0, 12, 15), (0, 34, 15), 'zinc', .8, .9)
stairs(-6, 6, 9.9, 0, 2, .14, .5, 'lime', -1) if False else None
for q, yy in ((0, 9.4), (1, 9.9), (2, 10.4)): bx(-7+q*.5, 7-q*.5, yy, yy+.6, 0, .13*(q+1), 'lime', .03)
# immeubles autour du parvis
for s in (-1, 1):
    for q, (yy, w, fl) in enumerate(((-4.5, 8, 3), (4.5, 8.4, 4), (14, 8, 3))):
        with G.at(s*(14.6+q*.9), yy, 0, rz=s*-1.3): house(w, 5, fl, ['plasterD', 'lime', 'plasterA', 'plasterB'][q+(s > 0)], q == 0, 'mansard' if q else 'gable', 'slate', 2.6, shut=['woodB', None, 'woodG'][q], dorm=2, jetty=.04, balc=.4)
    tree(s*10.2, 5.6, 0, 5.4, 2.0, 'leafA', 7000, 150+s); S['block'].append((s*10.2, 5.6, 1.1))
# étals du marché
def etal(x, y, rz, kind, a='clothR', b='clothW'):
    with G.at(x, y, 0, rz):
        bx(-1.2, 1.2, -.5, .5, .72, .8, 'woodL', .02); [box(p, q, .36, .08, .08, .72, 'wood', .01) for p in (-1.1, 1.1) for q in (-.4, .4)]; bx(-1.2, 1.2, -.52, -.48, .3, .72, a, .01)
        for p in (-1.25, 1.25): line((p, .55, 0), (p, .55, 2.5), .03, 'wood', 6); line((p, -.75, 0), (p, -.75, 2.05), .03, 'wood', 6)
        n = 8
        for i in range(n): x0 = -1.4+i*2.8/n; x1 = x0+2.8/n; m = a if i % 2 else b; quad((x0, -.95, 2.0), (x1, -.95, 2.0), (x1, .7, 2.55), (x0, .7, 2.55), m); quad((x1, -.95, 2.0), (x0, -.95, 2.0), (x0, .7, 2.55), (x1, .7, 2.55), m); quad((x0, -.95, 1.78), (x1, -.95, 1.78), (x1, -.95, 2.0), (x0, -.95, 2.0), m)
        if kind == 'fleurs':
            for i in range(5): lathe(-1+i*.5, 0, .8, [(.12, 0), (.16, .22)], 'pot', 10); bush(-1+i*.5, 0, 1.2, .24, 'leaf', n=200, size=.09, fl=['flower', 'flowerV'][i % 2])
            for p in (-1.7, 1.75): lathe(p, -.3, 0, [(.2, 0), (.28, .4)], 'zinc', 12); bush(p, -.3, .7, .34, 'leaf', n=260, size=.1, fl='flowerV' if p < 0 else 'flower')
        elif kind == 'livres':
            xx = -1.1
            while xx < 1.05: w = R.uniform(.05, .1); h = R.uniform(.22, .34); box(xx+w/2, .2, .8+h/2, w-.006, .2, h, 'book', .008, rx=-.12); xx += w
            for i in range(6): box(-.9+i*.36, -.22, .84+R.uniform(0, .04), .3, .22, .06, 'book', .01, rz=R.uniform(-.3, .3))
        elif kind == 'fruits':
            for i in range(4): bx(-1.1+i*.56, -.6+i*.56, -.4, .1, .8, .92, 'woodL', .01); blobs([(-.85+i*.56+R.uniform(-.2, .2), -.15+R.uniform(-.2, .2), .97+R.uniform(0, .08)) for _ in range(14)], .14, ['flower', 'leafA', 'leaf', 'flowerV'][i])
            lathe(.9, .3, .8, [(.16, 0), (.2, .3), (.1, .34)], 'copper', 12)
        else:  # marrons chauds
            lathe(0, 0, .8, [(.34, 0), (.4, .28), (.36, .32)], 'iron', 14); Glow('braise', '#ff7a2a', 3, .5); blobs([(R.uniform(-.25, .25), R.uniform(-.25, .25), 1.1) for _ in range(12)], .13, 'braise'); lamp_light(0, -.2, 1.5, None, 90, (1, .5, .2)); [lathe(-.8+i*.3, .1, .8, [(.07, 0), (.1, .18)], 'paper', 6) for i in range(3)]
    for q in (-.8, 0, .8): p = G.xf(np.array([[q, 0, 0]]))[0]; S['block'].append((p[0], p[1], .78))
E_ = [(-5.6, 3.4, .5, 'fleurs', 'clothR'), (-6.4, -1.6, 1.1, 'livres', 'woodG'), (5.2, 4.6, -.45, 'fruits', 'clothB'), (-2.0, 6.6, .1, 'marrons', 'clothR')]
M('toileV', '#3f7d5c', '#28543e', scale=2, bump=.3, var=.1)
for x, y, rz, k, a in E_: etal(x, y, rz, k, a if a.startswith('cloth') else 'toileV'); S['pts']['etal_'+k] = [float(x-1.35*math.sin(-rz)*-1) if False else float(x+1.3*math.sin(rz)), float(y+1.3*math.cos(rz)), float(rz)]
# la montgolfière amarrée
a = src.index('def balloon'); b = src.index("M('silkB'"); exec(src[a:b], globals()); M('silkB', '#2d4f9a', '#1c3068', scale=2, bump=.2, var=.05)
BX, BY, BR = 6.3, -2.6, 1.55; balloon(BX, BY, 2.75*BR, BR)
for k in range(4): an = k*pi/2+.6; lathe(BX+1.5*math.cos(an), BY+1.5*math.sin(an), 0, [(.09, 0), (.06, .3), (.1, .34)], 'iron', 8); line((BX+1.5*math.cos(an), BY+1.5*math.sin(an), .3), (BX+.6*math.cos(an), BY+.6*math.sin(an), 1.0), .014, 'cloth', 4); sack(BX+.95*math.cos(an+.6), BY+.95*math.sin(an+.6), 0, .2)
S['block'].append((BX, BY, 1.15)); S['pts']['ballon'] = [BX, BY, 0]
lamppost(-3.6, 8.2, 0, 3.3, 'L0', 620); lamppost(3.6, 8.2, 0, 3.3, 'L1', 620); lamppost(-1.6, -5.2, 0, 3.3, 'L2', 620)
bench(1.8, -6.6, .1); bench(-8.2, 6.6, 2.2); morris(8.6, 7.4); bassin(1.2, .8, 1.25); 
for x in (-8.9, 8.9): potplant(x, -6.4, 0, .34, 'leaf', 'flower', .9); S['block'].append((x, -6.4, .5))
S['walk'] += [[(-7, -8.2, 0), (7, -8.2, 0), (9.2, -1, 0), (-9.2, -1, 0)], [(-9.2, -1, 0), (9.2, -1, 0), (9.2, 9.0, 0), (-9.2, 9.0, 0)]]
S['pts'].update(start=[0, -6.6, 0], porte=[0, 9.0, 0])
bouche(-9.25, -3.25, pi/2)
go('parvis', dict(pos=(0, -24, 11.6), look=(0, 4, 6.2), fov=40), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 36, 110, .45, 0))
