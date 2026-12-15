from kit import *; from mon import *
reset(85); std(); lampmat(); S = G.sem
sky('#3a5aac', '#d88a90', '#ffb880', sun=(-.7, .35, .45), sunE=3.2, suncol=(1, .62, .38), strength=.52, clouds=('#ffc7a8', .85), cscale=1.6, hor=.2)
arealight(0, -16, 12, 12, 420, (.6, .66, 1), (0, 2, 0))
M('white', '#efe8de', '#d2c4b6', scale=.6, bump=.25, var=.08, dirt=('#a89684', .5, .3))
paving(-21, 21, -12, 3.1, 0, 1.2, .8, 'stone'); bx(-80, 80, -14, 3.2, -.4, -.11, 'joint'); paving(-34, -21, -12, 3.1, 0, 1.2, .8, 'stone'); paving(21, 34, -12, 3.1, 0, 1.2, .8, 'stone')
ZT = 2.34; stairs(-5.5, 5.5, 3, 0, 13, .18, .38, 'white'); paving(-9, 9, 7.94, 11.2, ZT, 1.2, .8, 'white'); bx(-9, 9, 7.94, 12, 0, ZT-.11, 'stone')
for s in (-1, 1):
    balustre([(s*5.7, 3.1, 0), (s*5.7, 7.94, ZT)], .9, 'white'); balustre([(s*5.7, 7.94, ZT), (s*9, 7.94, ZT)], .9, 'white')
    # colline : talus en pente douce, terrasse de jardin, haies et arbres
    G.add([(s*5.9, 3.2, 0), (s*60, 3.2, 0), (s*60, 8.2, ZT), (s*5.9, 8.2, ZT)], [np.array([[0, 1, 2, 3] if s > 0 else [3, 2, 1, 0]])], 'grass')
    for k in range(7): bush(s*(7.2+k*2.3), 4.3+(k % 2)*1.7, .95+(k % 2)*.75, .8, 'leaf', fl='flower' if k % 2 else 'flowerV')
    for k in range(9): bush(s*(9.8+k*1.5), 9.0, ZT+.45, .8, 'leaf', s=(1, .7, .7))
    for k, (tx, ty) in enumerate(((12.4, 5.4), (17.5, 6.2), (15, 11.5), (21, 12.5), (26, 9), (11.5, 16), (18, 19), (25, 18))): tree(s*tx, ty, ZT*min(1, max(0, (ty-3.2)/5)), 5.4+(k % 3)*.5, 2.1, 'leafA' if k % 2 else 'leaf', 6000, 20+k+s*3, ring_=False)
    tree(s*11.4, -3.6, 0, 5.6, 2.1, 'leaf', 8000, 30+s); S['block'].append((s*11.4, -3.6, 1)); tree(s*17.5, -6.5, 0, 5.8, 2.2, 'leafA', 7000, 35+s); lamppost(s*14.6, .8, 0, 3.2, None, 420)
bx(-80, 80, 8.2, 120, 0, ZT-.02, 'grass', 0)
# la basilique
with G.at(0, 11.4, ZT, sc=.7):
    W = 12; n = 3; aw, ah = 2.3, 5.2
    xs = (-3.3, 0, 3.3)
    def skip(x, z):
        for c in xs:
            if abs(x-c) < aw/2 and z < ah-aw/2: return True
            if (x-c)**2+(z-(ah-aw/2))**2 < (aw/2)**2: return True
        return False
    masonry(-W/2, W/2, 0, 7, 0, 'white', .9, .45, skip=skip); bx(-W/2, W/2, .1, 14, 0, 7, 'white')
    for c in xs: ring(aw, ah, .3, -.25, .02, 'white', c, 0, n=10); plate(arch(aw, ah, x=c), -.07, -.055, 'wood'); plate(arch(aw*.6, ah*.34, x=c, z=ah*.62), -.09, -.07, 'win'); [col(c+q, -.45, 0, .16, 3.6, 'white', 10) for q in (-aw/2-.25, aw/2+.25)]
    bx(-W/2-.3, W/2+.3, -.5, .1, 7, 7.4, 'white', .07); plate([(-W/2, 7.4), (W/2, 7.4), (0, 10.4)], -.3, .2, 'white'); Glow('rosa', '#ffd070', 2.2, .4, '#ff9a50'); plate([(1.0*math.cos(a), 8.5+1.0*math.sin(a)) for a in np.linspace(0, 2*pi, 21)[:-1]], -.36, -.3, 'rosa')
    for s in (-1, 1): statue(s*4.2, -.2, 7.4, 1.3, 'copper', False); box(s*4.2, -.2, 7.2, 1.2, 1, .5, 'white', .05)
    def dome(x, y, z, r, k=1.0, drum=2.2):
        cyl(x, y, z, r, drum, 'white', 28)
        for q in range(14): a = q*2*pi/14; col(x+(r+.05)*math.cos(a), y+(r+.05)*math.sin(a), z+.1, r*.07, drum-.2, 'white', 8); 
        for q in range(14): a = (q+.5)*2*pi/14; box(x+r*math.cos(a), y+r*math.sin(a), z+drum*.5, .04, r*.2, drum*.55, 'win', .0, rz=a)
        lathe(x, y, z+drum, [(r*1.08, 0), (r*1.08, .2), (r*.98, .3), (r*1.0, r*.7*k), (r*.9, r*1.3*k), (r*.66, r*1.9*k), (r*.36, r*2.35*k), (r*.2, r*2.5*k), (r*.2, r*2.8*k), (r*.26, r*2.86*k), (r*.14, r*3.2*k), (0, r*3.7*k)], 'white', 28)
    dome(0, 8, 7, 4.2, .82, 3.0)
    for sx in (-1, 1):
        bx(sx*6-1.9, sx*6+1.9, -.3, 3.6, 0, 8.2, 'white', .06); window(sx*6, 2.2, 1.1, 3.4, True, frame='white', arched=True, sill=True); dome(sx*6, 1.7, 8.2, 1.7, .9, 1.4)
        dome(sx*5.2, 12, 7, 1.8, .9, 1.6)
    for sx in (-1, 1):  # bas-côtés
        bx(sx*7.9, sx*13.4, .6, 13, 0, 5.6, 'white', .06) if sx > 0 else bx(sx*13.4, sx*7.9, .6, 13, 0, 5.6, 'white', .06); tiled((sx*13.6 if sx < 0 else sx*7.9, .4, 5.6), (sx*7.9 if sx < 0 else sx*13.6, .4, 5.6), (sx*7.9 if sx < 0 else sx*13.6, 6, 7.2), (sx*13.6 if sx < 0 else sx*7.9, 6, 7.2), 'zinc', .7, .8)
        for q in (9.2, 10.9, 12.6): window(sx*q, 1.6, .8, 2.6, True, frame='white', arched=True, sill=True) if False else (ring(.9, 2.8, .16, .42, .62, 'white', sx*q, 1.5, n=8), plate(arch(.9, 2.8, x=sx*q, z=1.5), .52, .58, 'win'))
        dome(sx*10.6, 8, 5.6, 1.5, .85, 1.2)
    # campanile
    bx(-2, 2, 15, 19, 0, 17, 'white', .08); dome(0, 17, 17, 1.9, 1.0, 2.6)
    for zz in (9, 12.5): ring(1.2, 2.6, .2, 14.8, 15.1, 'white', 0, zz, n=8); plate(arch(1.2, 2.6, x=0, z=zz), 14.94, 15.0, 'black')
lamppost(-6.9, 1.2, 0, 3.2, 'L0', 560); lamppost(6.9, 1.2, 0, 3.2, 'L1', 560); lamppost(-3.4, -5.0, 0, 3.2, 'L2', 560)
bench(4.6, -5.4, -.2); bench(-8.2, -1.6, 1.3)
# longue-vue et kiosque à cartes
lathe(7.6, -6.2, 0, [(.3, 0), (.26, .06), (.06, .12), (.05, 1.2), (.1, 1.25)], 'ironG', 12); tube([(7.6, -6.5, 1.36), (7.6, -5.9, 1.3)], .09, 'brass', 10); S['block'].append((7.6, -6.2, .45))
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.4, -2, 0), (-8.4, -2, 0)], [(-8.4, -2, 0), (8.4, -2, 0), (8.4, 3, 0), (-8.4, 3, 0)], [(-5.2, 3, 0), (5.2, 3, 0), (5.2, 7.94, ZT), (-5.2, 7.94, ZT)], [(-8, 7.94, ZT), (8, 7.94, ZT), (8, 10.6, ZT), (-8, 10.6, ZT)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
go('sacre', dict(pos=(0, -24, 11.6), look=(0, 4, 6.2), fov=40), ['L0', 'L1', 'L2'], fog=('#d88f8c', 34, 120, .55, 0))
