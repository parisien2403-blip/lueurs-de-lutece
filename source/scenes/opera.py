from kit import *; from mon import *
reset(82); std(); lampmat(); S = G.sem
sky('#18245c', '#6a5c9c', '#e8907c', sun=(-.55, .4, .55), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#c888a0', .8), cscale=1.5, hor=.16, stars=2.5)
arealight(2, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
cobbles(-16, 16, -11, 3.2, 0, .36); bx(-90, 90, -14, 130, -.3, -.12, 'joint'); paving(-26, -16, -11, 14, 0, 1.2, .8, 'stone'); paving(16, 26, -11, 14, 0, 1.2, .8, 'stone'); bx(-90, 90, 9, 130, -.2, -.02, 'stone', 0)
for s_ in (-1, 1): cobbles(s_*10.2-2.2, s_*10.2+2.2, 9, 30, 0, .4); [lamppost(s_*12.9, yy, 0, 3.2, None, 420) for yy in (11, 19)]; tree(s_*13.6, 9.6, 0, 5.4, 2, 'leafA', 6000, 160+s_)
stairs(-8, 8, 3, 0, 8, .16, .4, 'lime'); Z0 = 1.28
paving(-10, 10, 6.2, 8.6, Z0, 1.2, .8, 'lime'); bx(-10, 10, 6.2, 9, 0, Z0-.11, 'stone'); bx(-16, -8, 3, 9, 0, Z0, 'stone', .05); bx(8, 16, 3, 9, 0, Z0, 'stone', .05)
for s in (-1, 1): balustre([(s*8.2, 3.1, 0), (s*8.2, 6.2, Z0)], .9); statue(s*8.2, 2.7, 1.1, .9, 'brass', False); box(s*8.2, 2.7, .55, .9, .9, 1.1, 'lime', .05); S['block'].append((s*8.2, 2.7, .8))
M('marb', '#d9a48c', '#b0705c', scale=1.5, bump=.2, var=.1, rough=.4); Glow('or', '#ffc04a', .5, .2)
with G.at(0, 8.8, Z0, sc=.74):
    W = 19; palais.__doc__
    # rez-de-chaussée : 7 arcades
    n = 7; bw = W/n; xs = [-W/2+bw*(i+.5) for i in range(n)]; aw, ah, h1 = 1.7, 3.5, 4.4
    def skip(x, z):
        for c in xs:
            if abs(x-c) < aw/2 and z < ah-aw/2: return True
            if (x-c)**2+(z-(ah-aw/2))**2 < (aw/2)**2: return True
        return False
    masonry(-W/2, W/2, 0, h1, 0, 'lime', .8, .42, skip=skip)
    for i, c in enumerate(xs):
        ring(aw, ah, .24, -.22, .02, 'stone', c, 0, n=9)
        if i == 3: continue
        plate(arch(aw, ah, x=c), -.07, -.055, 'winS' if abs(i-3) < 3 else 'win'); plate(arch(aw*.9, ah*.72, x=c), -.1, -.07, 'wood') if abs(i-3) < 3 else None
    # la grande porte d'entrée, au centre : deux battants de bois sombre à panneaux, poignées de laiton, imposte éclairée, deux lanternes
    door(0, w=aw*.98, h=ah, mat='woodR', frame='stone', lit=True, z=0, steps=0)
    for s_ in (-1, 1): bx(s_*.42-.03, s_*.42+.03, -.1, -.05, 1.1, 1.9, 'brass', .01); lathe(s_*1.32, -.35, 2.0, [(.0, 0), (.13, .05), (.16, .32), (.1, .5), (0, .58)], 'brass', 12); lamp_light(s_*1.32, -.45, 2.28, None, 140, (1, .72, .38), .14)
    text('ENTRÉE', 0, -.24, ah+.18, .3, 'brass')
    for i in range(n+1): x = -W/2+bw*i; statue(x, -.5, .0, .55, 'lime', False) if 0 < i < n else None
    bx(-W/2-.3, W/2+.3, -.5, .1, h1, h1+.4, 'stone', .06); balustre([(-W/2+2.7, -.4, h1+.4), (W/2-2.7, -.4, h1+.4)], .7)
    # loggia : colonnes jumelées, baies dorées
    z = h1+.4; h2 = 5.2; bx(-W/2, W/2, .5, 12, 0, z+h2+2.4, 'lime', .05); bx(-W/2, W/2, 0, .6, 0, h1, 'lime')
    for i in range(n+1):
        x = -W/2+bw*i
        if 0 < i < n:
            for q in (-.3, .3): col(x+q, -.2, z, .2, h2, 'marb' if True else 'lime')
    for c in xs[1:-1]:
        plate(arch(1.5, 3.9, x=c, z=z+.2), .42, .5, 'winS'); ring(1.5, 3.9, .18, .3, .52, 'stone', c, z+.2, n=8); col(c-.62, .2, z+.2, .09, 2.6, 'brass', 8); col(c+.62, .2, z+.2, .09, 2.6, 'brass', 8)
        lathe(c, .3, z+4.35, [(.34, 0), (.34, .05)], 'or', 16)
    for s in (-1, 1):  # pavillons d'angle
        x = s*(W/2-1.35); bx(x-1.5, x+1.5, -.25, .6, z, z+h2, 'lime', .05); window(x, z+.9, 1.0, 2.6, True, frame='stone', arched=True, sill=True)
        for q in (-1.25, 1.25): col(x+q, -.42, z, .2, h2, 'lime')
        P = [(x+1.7*math.cos(a), z+h2+.5+.9*math.sin(a)) for a in np.linspace(0, pi, 14)]; plate(P, -.5, .5, 'lime'); statue(x, -.2, z+h2+1.4, 1.5, 'brass', True)
    z += h2; bx(-W/2-.35, W/2+.35, -.6, .2, z, z+.5, 'stone', .06); bx(-W/2, W/2, -.3, .3, z+.5, z+2.2, 'lime', .04)
    for c in np.linspace(-W/2+3.6, W/2-3.6, 9): lathe(c, -.34, z+1.35, [(.42, 0), (.42, .06)], 'brass', 14) if False else plate([(c+.4*math.cos(a), z+1.35+.4*math.sin(a)) for a in np.linspace(0, 2*pi, 17)[:-1]], -.38, -.3, 'brass')
    bx(-W/2-.3, W/2+.3, -.5, .3, z+2.2, z+2.5, 'stone', .06); z += 2.5
    for k, x in enumerate(np.linspace(-W/2+3.2, W/2-3.2, 12)): lathe(x, -.3, z, [(.12, 0), (.16, .15), (.06, .3), (.14, .42), (0, .6)], 'brass', 8)
    # coupole de cuivre et pignon de scène
    lathe(0, 8, z-1, [(7.6, 0), (7.6, 1.2), (7.2, 1.4), (6.9, 2.6), (5.8, 4.2), (4, 5.4), (2, 6), (1.1, 6.1), (1.1, 6.9), (.7, 7.2), (.5, 8.2), (0, 9.4)], 'copper', 40)
    for k in range(16): a = k*pi/8; tube([(7.0*math.cos(a), 8+7.0*math.sin(a), z+1.6), (5.8*math.cos(a), 8+5.8*math.sin(a), z+3.25), (4*math.cos(a), 8+4*math.sin(a), z+4.45), (2*math.cos(a), 8+2*math.sin(a), z+5.05)], .1, 'brass', 6)
    plate([(-8, z+1), (8, z+1), (0, z+7.5)], 15, 16, 'lime'); statue(0, 15.5, z+7.4, 2, 'brass', True)
# place : candélabres, colonnes d'affiches
lamppost(-5.2, 1.4, 0, 3.3, 'L0', 620); lamppost(5.2, 1.4, 0, 3.3, 'L1', 620); lamppost(-3.4, -5.0, 0, 3.3, 'L2', 620)
def morris(x, y):
    cyl(x, y, 0, .62, 2.6, 'ironG', 18); lathe(x, y, 2.6, [(.75, 0), (.78, .1), (.5, .5), (.2, .75), (.1, 1.0), (0, 1.3)], 'ironG', 18)
    for k in range(6): a = k*pi/3; box(x+.63*math.cos(a), y+.63*math.sin(a), 1.45, .5, .02, 1.5, ['clothR', 'paper', 'clothB', 'paper', 'clothW', 'brass'][k], .003, rz=a+pi/2)
    S['block'].append((x, y, .8))
morris(6.6, -4.6); morris(-7.6, -1.2)
for s in (-1, 1):
    for q, (yy, w) in enumerate(((-3, 7), (6.5, 7))):
        with G.at(s*15.5, yy, 0, rz=s*-1.25): house(w, 5, 4, ['plasterD', 'lime', 'plasterA'][q+(s > 0)], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.5, lit=None)
# derrière et autour de l'Opéra : pavillons, rues et toits de Paris
from far import city
for s_ in (-1, 1):
    with G.at(s_*9.2, 15, Z0, sc=.74): cyl(0, 0, 0, 3.4, 9, 'lime', 24); [plate(arch(1.0, 3.2, x=q, z=4.6), -3.42+abs(q)*.5, -3.3+abs(q)*.5, 'winS') for q in (-1.5, 0, 1.5)]; lathe(0, 0, 9, [(3.6, 0), (3.6, .3), (3.3, .4), (3.0, 1.6), (2.0, 2.8), (.8, 3.4), (.3, 3.6), (0, 4.6)], 'copper', 24)
    bx(s_*7, s_*16, 12, 26, 0, Z0+6.6, 'lime', .06) if False else None
    for q, yy in enumerate((16.5, 26)):
        with G.at(s_*(17+q*2), yy, 0, rz=s_*-1.2): house(8, 5, 4+q % 2, ['lime', 'plasterD'][q], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.5)
    bassin(s_*4.7, -3.3, 1.35); tree(s_*11.6, -6.5, 0, 5.4, 2, 'leafA', 7000, 130+s_); tree(s_*11.2, 0.4, 0, 5.2, 1.9, 'leafA', 7000, 140+s_); bench(s_*6.9, -6.8, 0)
    guirlande((s_*5.2, 1.4, 3.6), (s_*11.2, .4, 3.4), 16, .5)
city(-70, 70, 30, 110, 0, 5.2, lambda x, y: abs(x) < 10 and y < 40, 6, .55, 1.7, None, 2.0)
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (7.6, -2, 0), (-7.6, -2, 0)], [(-7.6, -2, 0), (7.6, -2, 0), (7.6, 3, 0), (-7.6, 3, 0)], [(-7.6, 3, 0), (7.6, 3, 0), (7.6, 6.2, Z0), (-7.6, 6.2, Z0)], [(-7.6, 6.2, Z0), (7.6, 6.2, Z0), (7.6, 8.3, Z0), (-7.6, 8.3, Z0)]]
S['pts'].update(start=[0, -6.6, 0], porte=[0, 7.9, Z0]); S['exits'].update(sortie=[0, -9, 1])
bouche(-8.0, -4.0, pi/2)
go('opera', dict(pos=(0, -24, 11.6), look=(0, 4, 5.9), fov=40), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 100, .45, 0))
