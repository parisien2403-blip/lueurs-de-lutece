from gare_kit import *
from nuit89 import *
# L'hôpital de la Salpêtrière, 1881 : la grande cour plantée, l'allée pavée, la chapelle à dôme au fond, les ailes à la Mansart
reset(44); std(); lampmat(); mats(); S = G.sem
sky('#1a2660', '#6c64a4', '#f0a07a', sun=(-.4, .8, .3), sunE=1.4, suncol=(1, .72, .5), strength=.65, clouds=('#e0a4a8', .8), cscale=1.5, hor=.15, stars=1.5)
arealight(0, -14, 16, 20, 560, (.62, .68, 1), (0, 6, 0)); arealight(0, 4, 8, 14, 300, (1, .74, .48), (0, 12, 2))
M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30)
RR = random.Random(12)
# la rue devant l'hôpital, puis la grande cour : allée centrale pavée, pelouses, contre-allées sablées
bx(-90, 90, -26, 130, -.3, -.12, 'joint')
for yb in (-3.9, -11.1): bx(-32, 32, yb-.25, yb+.25, -.02, .12, 'stoneD', .03)
cobbles(-32, 32, -10.85, -4.15, -.06, .42, 'cobble'); paving(-32, 32, -22, -11.35, 0, 1.0, .7, 'stone')
paving(-32, 32, -3.65, -1.6, 0, 1.0, .7, 'stone')
cobbles(-4.2, 4.2, -1.6, 9.6, 0, .36)
for s in (-1, 1): bx(min(s*4.2, s*4.45), max(s*4.2, s*4.45), -1.6, 9.6, -.02, .1, 'stoneD', .02)
for s in (-1, 1):
    bx(min(s*4.45, s*16), max(s*4.45, s*16), -1.6, 9.6, -.1, .04, 'gazon', 0)
    paving(min(s*16, s*20), max(s*16, s*20), -1.6, 9.6, 0, 1.0, .7, 'stone'); bx(min(s*20, s*32), max(s*20, s*32), -1.6, 9.6, -.1, .04, 'gazon', 0)
    for y in np.arange(-.6, 9.4, .9): line((s*15.9, y, .04), (s*15.9, y, .5), .015, 'ironG', 4)
    line((s*15.9, -.6, .45), (s*15.9, 9.4, .45), .012, 'ironG', 4)
paving(-32, 32, 9.6, 12.4, 0, 1.0, .7, 'stone')
with G.at(0, 12.4, 0):
    # le pavillon central : trois arcades entre colonnes jumelées, l'inscription, le fronton, la chapelle à dôme derrière
    W, H = 14.0, 11.6
    bx(-W/2, W/2, 0, 9, 0, H, 'pierreG', .03)
    for x in (-3.4, 0, 3.4):
        ring(2.6, 4.4, .3, -.25, .02, 'stone', x, 0, n=11); plate(arch(2.6, 4.4, x=x), -.12, -.08, 'fen'); door(x, 1.7, 3.0, 'woodR', 'stone', True, 0, 0)
    for x in (-5.4, -1.7, 1.7, 5.4):
        for q in (-.35, .35): cyl(x+q, -.5, 0, .28, 5.6, 'stone', 18)
        bx(x-.75, x+.75, -.9, 0, 5.6, 6.0, 'stone', .03)
    bx(-W/2-.3, W/2+.3, -1.0, 0, 5.9, 7.3, 'stone', .04); bx(-W/2-.4, W/2+.4, -1.15, 0, 7.3, 7.6, 'stone', .04)
    bx(-5.6, 5.6, -1.04, -1.0, 6.15, 7.05, 'pierreG', .01); text('HÔPITAL DE LA SALPÊTRIÈRE', 0, -1.08, 6.3, .7, 'cadranE')
    for s in (-1, 1): text('LIBERTÉ ÉGALITÉ', s*(W/2-.55), -1.08, 6.8, .14, 'ironG'); text('FRATERNITÉ', s*(W/2-.55), -1.08, 6.58, .14, 'ironG')
    for x in (-3.4, 0, 3.4): window(x, 8.0, 1.3, 2.2, True, frame='stone', bar='ironG', arched=True, nz=3)
    bx(-W/2-.2, W/2+.2, -.6, 0, H-.4, H, 'stone', .04)
    plate([(-4.6, H), (4.6, H), (0, H+2.3)], -.7, .2, 'stone'); plate([(-3.8, H+.2), (3.8, H+.2), (0, H+1.95)], -.75, -.7, 'pierreG')
    oeil_ = lambda x, z, r: (lathe(x, -.8, z, [(r, 0), (r*1.4, 0)], 'stone', 20) if False else None)
    with G.at(0, -.78, H+.9, rx=pi/2): lathe(0, 0, 0, [(.45, 0), (.62, 0), (.64, .1), (.45, .12)], 'stone', 24); lathe(0, 0, .02, [(.001, 0), (.45, 0)], 'win', 24)
    # la chapelle Saint-Louis : tambour octogonal, dôme d'ardoise, lanterneau
    with G.at(0, 9.0, H-1.0):
        lathe(0, 0, 0, [(5.2, 0), (5.2, 3.6), (5.5, 3.7), (5.5, 4.0)], 'pierreG', 8, smooth=False)
        for k in range(8):
            a = k*pi/4+pi/8; 
            with G.at(4.9*math.sin(a), -4.9*math.cos(a)*.98, .7, rz=a): window(0, 0, 1.0, 2.2, True, frame='stone', bar='ironG', arched=True, nz=2, sill=False)
        lathe(0, 0, 4.0, [(5.3, 0), (5.1, 1.2), (4.4, 2.8), (3.2, 4.2), (1.6, 5.2), (.7, 5.5)], 'slate', 32)
        for_ = [line((5.25*math.sin(k*pi/8), 5.25*math.cos(k*pi/8), 4.0), (.75*math.sin(k*pi/8), .75*math.cos(k*pi/8), 9.4), .06, 'zinc', 4) for k in range(16)]
        lathe(0, 0, 9.4, [(.8, 0), (.8, 1.6), (.95, 1.7), (.95, 1.85)], 'stone', 12); lathe(0, 0, 11.25, [(1.0, 0), (.6, .6), (.15, 1.2), (.04, 2.2)], 'slate', 16); ball(0, 0, 13.5, .12, 'brass')
    # les ailes à la Mansart et les pavillons d'angle à fronton
    for s in (-1, 1):
        with G.at(s*15.5, .6, 0):
            Wl = 17.0; bx(-Wl/2, Wl/2, 0, 8, 0, 9.0, 'pierreG', .03)
            for i in range(7):
                x = -Wl/2+1.2+i*(Wl-2.4)/6
                window(x, 1.2, .95, 2.4, RR.random() < .6, frame='stone', bar='ironG', nz=3); window(x, 5.2, .95, 2.4, RR.random() < .7, frame='stone', bar='ironG', nz=3)
            bx(-Wl/2-.15, Wl/2+.15, -.5, 0, 4.1, 4.4, 'stone', .03); bx(-Wl/2-.2, Wl/2+.2, -.7, 0, 8.6, 9.0, 'stone', .04)
            with G.at(0, 0, 0): roof(Wl, 8, 9.0, 3.6, 'mansard', 'slate', ov=.1, dorm=6, chim=2, lit=.6)
        with G.at(s*27.0, -.6, 0):
            Wp = 6.5; bx(-Wp/2, Wp/2, 0, 9, 0, 10.2, 'pierreG', .03)
            for x in (-1.6, 1.6): window(x, 1.2, .95, 2.4, True, frame='stone', bar='ironG', nz=3); window(x, 5.4, .95, 2.4, True, frame='stone', bar='ironG', nz=3)
            bx(-Wp/2-.2, Wp/2+.2, -.6, 0, 9.6, 10.2, 'stone', .04); plate([(-Wp/2-.2, 10.2), (Wp/2+.2, 10.2), (0, 12.0)], -.6, .2, 'stone')
            roof(Wp, 9, 10.2, 4.2, 'mansard', 'slate', ov=.1, dorm=0, chim=2)
ville_fond(32, 80, 30)
# les immeubles du boulevard de l'Hôpital et des rues voisines, de chaque côté de la place : façades éclairées, toits d'ardoise
def ilot(x0, x1, y0, y1, h, mur):
    bx(x0, x1, y0, y1, 0, h, mur, .03); bx(x0-.15, x1+.15, y0-.15, y1+.15, h-.35, h, 'stone', .02)
    tiled((x0-.2, y0-.2, h), (x1+.2, y0-.2, h), (x1-1.2, y0+1.4, h+2.6), (x0+1.2, y0+1.4, h+2.6), 'slate', .6, .6)
    tiled((x1+.2, y0-.2, h), (x1+.2, y1+.2, h), (x1-1.2, y1-1.4, h+2.6), (x1-1.2, y0+1.4, h+2.6), 'slate', .6, .6)
    tiled((x0-.2, y1+.2, h), (x0-.2, y0-.2, h), (x0+1.2, y0+1.4, h+2.6), (x0+1.2, y1-1.4, h+2.6), 'slate', .6, .6)
    bx(x0+1.2, x1-1.2, y0+1.4, y1-1.4, h, h+2.62, 'slate', .02)
    for xx in np.arange(x0+.9, x1-.8, 1.5):
        for f in range(int((h-1.2)//2.6)):
            z = 3.0+f*2.6
            if z+1.6 > h-.4: break
            bx(xx-.36, xx+.36, y0-.06, y0, z, z+1.5, 'win' if RR.random() < .6 else 'black', .005); bx(xx-.42, xx+.42, y0-.22, y0-.05, z-.12, z-.02, 'stone', .01)
        bx(xx-.55, xx+.55, y0-.06, y0, .3, 2.3, 'win' if RR.random() < .45 else 'woodG', .005)
    sx = x1 if x0 < 0 else x0; d = .06 if x0 < 0 else -.06
    for yy in np.arange(y0+.9, y1-.8, 1.5):
        for f in range(int((h-1.2)//2.6)):
            z = 3.0+f*2.6
            if z+1.6 > h-.4: break
            bx(min(sx, sx+d), max(sx, sx+d), yy-.36, yy+.36, z, z+1.5, 'win' if RR.random() < .6 else 'black', .005)
    for xx in np.arange(x0+.5, x1, 4.0):
        if RR.random() < .7: bx(xx, xx+.5, y0+1.6, y0+2.4, h+2.0, h+3.4, 'tile', .02)
for sg in (-1, 1):
    for (a, b, y0, y1, h) in ((33.5, 44, -15.0, -4.0, 11.5), (46, 58, -15.0, -3.0, 13), (33.5, 46, 6.0, 20.0, 12.5), (36, 50, 22.0, 34.0, 14), (48, 62, 4.0, 20.0, 12)):
        x0, x1 = (sg*a, sg*b) if sg > 0 else (sg*b, sg*a); ilot(x0, x1, y0, y1, h, RR.choice(['lime', 'plasterA', 'plasterD']))

for x in np.arange(-44, 45, 5.5):
    if abs(x) > 31: tree(x, RR.uniform(2, 10), 0, 7, 2.6, 'leaf', 4000, 300+int(x), ring_=False)
for x in np.arange(-30, 31, 6): tree(x, 26+RR.uniform(0, 3), 0, 8, 2.8, 'leaf', 4000, 400+int(x), ring_=False)
# la cour : candélabres, rangées d'arbres taillés, bancs, la bouche du métro
for x, y, n in ((-5.0, -2.6, 'L0'), (5.0, -2.6, 'L1'), (0, -12.4, 'L2')): lamppost(x, y, 0, 3.4, n, 460)
for x in (-14, 14): lamppost(x, -12.4, 0, 3.4, None, 380)
for s in (-1, 1):
    for y in (2.0, 5.6, 9.0): lamppost(s*4.9, y, 0, 3.2, None, 260)
    for y in (.4, 3.8, 7.2): tree(s*5.6, y, 0, 4.2, 1.3, 'leafA', 2600, int(60+s*7+y*3)); S['block'].append((s*5.6, y, .5))
    for y in (-14.8,): tree(s*9.8, y, 0, 5.4, 2.0, 'leafA', 5000, int(80+s)); S['block'].append((s*9.8, y, .6))
bench(-3.4, 1.4, vers=(0, 1.4)); bench(3.4, 4.6, vers=(0, 4.6)); bench(-4.4, -13.2, vers=(-4.4, -20)); bench(4.4, -13.2, vers=(4.4, -20))
morris(6.4, -16.0); kiosque(-6.4, -16.4); bouche(12.6, -3.0)
# les pelouses : brins d'herbe, feuilles mortes, massifs taillés
for s_ in (-1, 1):
    for a, b in ((4.7, 15.8), (20.2, 31.8)):
        n = 4200; X = NR.uniform(a, b, n)*s_; Y = NR.uniform(-1.4, 9.4, n); leaves(np.stack([X, Y, np.full(n, .09)], 1), .15, 'leaf', flat=.6); n = 260; X = NR.uniform(a, b, n)*s_; Y = NR.uniform(-1.4, 9.4, n); leaves(np.stack([X, Y, np.full(n, .11)], 1), .16, 'leafA', flat=.9)
        for x in np.arange(a+.8, b-.4, 1.6): bush(s_*x, 9.0, .32, .55, 'leaf', s=(1.4, .8, .7), fl=(None, 'flower', None, 'flowerV')[int(x) % 4])
S['walk'] += [[(-17, -20, 0), (17, -20, 0), (17, 11.4, 0), (-17, 11.4, 0)]]
S['pts'].update(start=[0, -17, 0], porte=[0, 11.6, 0])
go('salpe_f', dict(pos=(0, -37.0, 16.0), look=(0, 3.0, 7.6), fov=47), ['L0', 'L1', 'L2'], fog=('#4a4c80', 34, 120, .55))
