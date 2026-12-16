from kit import *; from mon import *
reset(84); std(); lampmat(); S = G.sem
sky('#1a2a66', '#7468a8', '#f2a878', sun=(.5, .55, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d898a0', .8), cscale=1.4, hor=.18, stars=2)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
cobbles(-17, 17, -11, 26, 0, .4, fan=True); bx(-40, 40, -12, 40, -.3, -.12, 'joint')
for s in (-1, 1): paving(s*10.5-3.5, s*10.5+3.5, -11, 11, .12, 1.1, .8, 'stone', h=.24); boxes([(s*7.0, y, .08) for y in np.arange(-11, 11, 1.2)], (.3, 1.16, .3), 'stoneD', .05)
# l'Arc
W, H, D, aw, ah = 11.5, 12.6, 5.5, 4.4, 8.4; AY = 17
Glow('flam', '#ffb050', 6, .3)
with G.at(0, AY, 0):
    def skip(x, z): return (abs(x) < aw/2 and z < ah-aw/2) or (x*x+(z-(ah-aw/2))**2 < (aw/2)**2)
    for yy, rz in ((0, 0),):
        masonry(-W/2, W/2, 0, 9.6, 0, 'lime', 1.0, .5, skip=skip, core=False)
    for s in (-1, 1): bx(s*aw/2 if s > 0 else -W/2, W/2 if s > 0 else -aw/2, .02, D, 0, 9.6, 'lime', .05)
    bx(-aw/2, aw/2, .02, D, ah, 9.6, 'lime'); ring(aw, ah, .42, -.3, D+.2, 'stone', 0, 0, n=14)
    for k in range(9): a = (k+.5)/9*pi; lathe((aw/2-.12)*math.cos(a), D/2, ah-aw/2+(aw/2-.12)*math.sin(a)-.0, [(.0, 0), (.3, .02)], 'stoneD', 8) if False else None
    bx(-W/2-.3, W/2+.3, -.45, D+.4, 9.6, 10.0, 'stone', .08); boxes([(x, -.35, 9.45) for x in np.arange(-W/2+.2, W/2, .5)], (.26, .3, .26), 'stone', .04)
    bx(-W/2, W/2, -.1, D, 10.0, H, 'lime', .06); bx(-W/2-.35, W/2+.35, -.5, D+.4, H, H+.4, 'stone', .08)
    for x in np.linspace(-W/2+.8, W/2-.8, 13): plate([(x+.3*math.cos(a), 11.2+.36*math.sin(a)) for a in np.linspace(0, 2*pi, 13)[:-1]], -.22, -.08, 'stone'); bx(x-.05, x+.05, -.2, -.08, 10.3, 12.2, 'stone', .01) if False else None
    for s in (-1, 1):  # groupes sculptés sur les piliers
        x = s*(aw/2+(W-aw)/4); bx(x-1.5, x+1.5, -.7, 0, 0, 1.6, 'stone', .08)
        for k in range(9): blobs([(x+R.uniform(-.9, .9), -.5+R.uniform(-.1, .2), 1.9+R.uniform(0, 3.2))], [(R.uniform(.5, .9), .6, R.uniform(.8, 1.6))], 'lime', rz=R.uniform(-.4, .4))
        statue(x, -.45, 1.6, 1.7, 'lime', True); plate([(x-1.4, 6.6), (x+1.4, 6.6), (x+1.4, 8.6), (x-1.4, 8.6)], -.12, 0, 'stone'); 
        for k in range(5): blobs([(x-1+k*.5, -.16, 7.5+R.uniform(-.2, .3))], [(.4, .2, 1.1)], 'lime')
        for q in (-1, 1): plate([(q*(aw/2+.2)+s*0, 0)], 0, 0, 'lime') if False else None
    # flamme sous la voûte
    lathe(0, D/2, 0, [(1.3, 0), (1.3, .08), (.5, .12), (.45, .3), (.6, .36)], 'brass', 20)
    blobs([(R.uniform(-.2, .2), D/2+R.uniform(-.2, .2), .5+R.uniform(0, .5)) for _ in range(9)], .3, 'flam'); l = lamp_light(0, D/2, 1.2, None, 900, (1, .6, .25), .4)
    for k in range(20): a = k*pi/10; cyl(9.5*math.cos(a), D/2+9.5*math.sin(a), 0, .16, .9, 'stoneD', 8); 
# immeubles haussmanniens et arbres de l'avenue
for s in (-1, 1):
    for q, (yy, w, fl) in enumerate(((-5.5, 8, 4), (3.5, 8, 5), (13, 9, 4), (24, 9, 5))):
        with G.at(s*17.5+s*q*1.2, yy, 0, rz=s*-pi/2*.93): house(w, 6, fl, ['lime', 'plasterD', 'lime', 'plasterA'][q], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.6)
    for k, yy in enumerate((-7.5, -2.5, 2.5, 7.5)):
        tree(s*9.2, yy, .24, 5.2, 1.9, 'leafA', 7000, 10+k+s, ring_=False); S['block'].append((s*9.2, yy, .6))
        if k < 3: P = [(s*9.2, yy+t*5, 3.6-1.0*math.sin(pi*t)) for t in np.linspace(0, 1, 16)]; tube(P, .01, 'iron', 4); [ball(p[0], p[1], p[2]-.07, .055, 'winS') for p in P[1:-1]]
for k in range(40):
    x = R.uniform(-60, 60); 
    if abs(x) < 9: continue
    with G.at(x, R.uniform(34, 60), 0): h = R.uniform(8, 13); bx(-4, 4, 0, 5, 0, h, R.choice(['lime', 'plasterD'])); tiled((-4.2, -.2, h), (4.2, -.2, h), (4.2, 2.5, h+2.5), (-4.2, 2.5, h+2.5), 'slate', .6, .6); [bx(-3+q*1.2, -2.5+q*1.2, -.05, 0, h-1.4-f*1.7, h-.6-f*1.7, 'win') for q in range(6) for f in range(4) if R.random() < .5]
lamppost(-5.6, -3.4, 0, 3.3, 'L0', 620); lamppost(5.6, 1.6, 0, 3.3, 'L1', 620); lamppost(-5.6, 6.4, 0, 3.3, 'L2', 620)
bench(8.4, -5, -pi/2, .24); bench(-8.4, 0, pi/2, .24); S['block'] = [b for b in S['block'] if abs(b[0]) != 8.4]
S['walk'] += [[(-6.3, -8.4, 0), (6.3, -8.4, 0), (6.5, -2, 0), (-6.5, -2, 0)], [(-6.5, -2, 0), (6.5, -2, 0), (6.5, 9.5, 0), (-6.5, 9.5, 0)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
bouche(-4.5, 1.5)
go('arc', dict(pos=(0, -22, 10.8), look=(0, 4.2, 4.4), fov=38), ['L0', 'L1', 'L2'], fog=('#9a80a8', 36, 110, .6, 0))
