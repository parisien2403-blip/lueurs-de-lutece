from riche import *; from mon import *
from nuit89 import *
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
    # façade sur le modèle du Palais Garnier : 7 arcades profondes, groupes sculptés au pied des piliers,
    # loggia à colonnes jumelées et bustes dorés, attique doré à masques, groupes dorés aux angles, dôme bas, Apollon
    M('dore', '#e8b44c', '#8e5c1c', metal=1, rough=.3, scale=2, bump=.1, var=.15); M('marbV', '#5e7a62', '#34483a', scale=1.6, bump=.15, var=.12, rough=.35)
    M('ombre', '#2a1e18', '#1a120e', scale=3, bump=.2, var=.1)
    W = 19; n = 7; bw = W/n; xs = [-W/2+bw*(i+.5) for i in range(n)]; aw, ah, h1, ep = 1.7, 3.5, 4.4, .95
    # rez-de-chaussée en pierre à refends, arches nettes et profondes
    bords = [-W/2]+[v for c in xs for v in (c-aw/2, c+aw/2)]+[W/2]
    for a_, b_ in zip(bords[::2], bords[1::2]):
        bx(a_, b_, 0, ep, 0, h1, 'lime', .02)
        for zz in np.arange(.45, h1-.1, .45): bx(a_+.01, b_-.01, -.02, .02, zz-.02, zz+.02, 'stoneD', .004)
        bx(a_-.03, b_+.03, -.06, ep, 0, .5, 'stone', .03)
    bx(-W/2, W/2, 0, ep, ah+.25, h1, 'lime', .02)
    for zz in np.arange(ah+.45, h1-.1, .45): bx(-W/2, W/2, -.02, .02, zz-.02, zz+.02, 'stoneD', .004)
    for i, c in enumerate(xs):
        ring(aw, ah, .26, -.08, .02, 'stone', c, 0, n=11); ring(aw, ah, .12, .02, ep, 'lime', c, 0, n=11)
        box(c, -.12, ah+.12, .34, .22, .5, 'stone', .03); ball(c, -.22, ah+.12, .13, 'dore', (1, .5, 1.1))  # clé de voûte et mascaron
        bx(c-aw/2, c+aw/2, ep-.05, ep+.4, 0, ah, 'ombre', .01)  # le vestibule sombre derrière
        if i == 3: continue
        with G.at(c, ep-.06, 0):  # porte vitrée : battants de bois sombre, imposte en éventail de fer forgé éclairée
            dw, dh = aw*.82, ah-aw/2
            bx(-dw/2, dw/2, -.08, 0, 0, dh, 'woodR', .02)
            for s_ in (-1, 1):
                bx(s_*dw*.25-dw*.2, s_*dw*.25+dw*.2, -.12, -.08, .25, dh*.42, 'woodR', .02); bx(s_*dw*.25-dw*.17, s_*dw*.25+dw*.17, -.13, -.09, dh*.5, dh-.15, 'glass', .005)
                bx(s_*.06-.015, s_*.06+.015, -.15, -.12, 1.0, 1.35, 'brass', .005)
            plate([(dw/2*math.cos(t), dh+dw/2*math.sin(t)) for t in np.linspace(0, pi, 15)]+[(-dw/2, dh)], -.05, -.03, 'winS')
            for t in np.linspace(.2, pi-.2, 7): line((0, -.07, dh), (dw/2*.95*math.cos(t), -.07, dh+dw/2*.95*math.sin(t)), .012, 'iron', 4)
            lathe(0, -.07, dh, [(.18, 0), (.18, .02)], 'iron', 12, rx=pi/2) if False else bx(-dw/2, dw/2, -.09, -.05, dh-.04, dh+.04, 'iron', .004)
            lamp_light(0, -.5, dh-.2, None, 40, (1, .7, .4), .1)
    # la grande porte du bal, au centre, écusson doré au-dessus
    door(0, w=aw*.98, h=ah, mat='woodR', frame='stone', lit=True, z=0, steps=0)
    for s_ in (-1, 1): bx(s_*.42-.03, s_*.42+.03, -.1, -.05, 1.1, 1.9, 'brass', .01); lathe(s_*1.32, -.35, 2.0, [(.0, 0), (.13, .05), (.16, .32), (.1, .5), (0, .58)], 'brass', 12); lamp_light(s_*1.32, -.45, 2.28, None, 140, (1, .72, .38), .14)
    plate([(.42*math.cos(t), ah+.62+.34*math.sin(t)) for t in np.linspace(0, 2*pi, 21)[:-1]], -.3, -.2, 'dore'); plate([(.3*math.cos(t), ah+.62+.24*math.sin(t)) for t in np.linspace(0, 2*pi, 21)[:-1]], -.34, -.3, 'marbV')
    # groupes sculptés au pied des piliers des avant-corps
    for i in (1, 2, 5, 6):
        x = -W/2+bw*i; bx(x-.55, x+.55, -1.15, -.1, 0, .9, 'stone', .04); bx(x-.6, x+.6, -1.2, -.05, .85, 1.0, 'stone', .03)
        statue(x, -.62, 1.0, .82, 'lime', i % 2 == 1); statue(x-.38, -.72, 1.0, .58, 'lime', False); statue(x+.38, -.72, 1.0, .62, 'lime', False)
        S['block'].append(tuple(G.xf(np.array([[x, -.6, 0]]))[0][:2])+(.75,))
    bx(-W/2-.3, W/2+.3, -.5, .1, h1, h1+.4, 'stone', .06); balustre([(-W/2+2.7, -.4, h1+.4), (W/2-2.7, -.4, h1+.4)], .7)
    # loggia : grandes colonnes jumelées de marbre, petites colonnes, fenêtres, médaillons à bustes dorés
    z = h1+.4; h2 = 5.2; bx(-W/2, W/2, ep+.35, 12, 0, h1, 'lime', .05); bx(-W/2, W/2, .5, 12, h1, z+h2+2.4, 'lime', .05)
    for i in range(1, n):
        x = -W/2+bw*i
        for q in (-.3, .3): col(x+q, -.25, z, .2, h2, 'marb'); lathe(x+q, -.25, z+h2-.35, [(.2, 0), (.3, .2), (.32, .35)], 'dore', 12); lathe(x+q, -.25, z, [(.3, 0), (.3, .15), (.21, .25)], 'stone', 12)
    for c in xs[1:-1]:
        bx(c-.95, c+.95, .42, .5, z+.2, z+3.1, 'winS', .005); bx(c-1.0, c+1.0, .3, .5, z+3.1, z+3.35, 'stone', .02)
        for q in (-.62, 0, .62): col(c+q, .2, z+.2, .09, 2.9, 'marbV', 8); lathe(c+q, .2, z+2.95, [(.09, 0), (.15, .15)], 'dore', 8)
        plate([(c+.42*math.cos(t), z+4.1+.42*math.sin(t)) for t in np.linspace(0, 2*pi, 21)[:-1]], .26, .34, 'dore'); plate([(c+.33*math.cos(t), z+4.1+.33*math.sin(t)) for t in np.linspace(0, 2*pi, 21)[:-1]], .2, .26, 'ombre')
        ball(c, .2, z+4.15, .13, 'dore', (1, .9, 1.15)); ball(c, .21, z+3.86, .2, 'dore', (1.4, .7, .5))  # buste doré
    for s in (-1, 1):  # avant-corps d'angle : colonnes, grand oculus, fronton cintré, groupe doré
        x = s*(W/2-1.35); bx(x-1.5, x+1.5, -.45, .6, z, z+h2, 'lime', .05); window(x, z+.9, 1.0, 2.4, True, frame='stone', arched=True, sill=True)
        for q in (-1.25, -.95, .95, 1.25): col(x+q, -.6, z, .17, h2, 'marb'); lathe(x+q, -.6, z+h2-.3, [(.17, 0), (.26, .18), (.28, .3)], 'dore', 10)
        plate([(x+.55*math.cos(t), z+4.2+.55*math.sin(t)) for t in np.linspace(0, 2*pi, 21)[:-1]], -.52, -.45, 'dore'); plate([(x+.44*math.cos(t), z+4.2+.44*math.sin(t)) for t in np.linspace(0, 2*pi, 21)[:-1]], -.56, -.52, 'ombre'); ball(x, -.58, z+4.2, .2, 'dore', (1, .8, 1.2))
    # entablement, attique doré à masques et frise
    z += h2; bx(-W/2-.35, W/2+.35, -.6, .2, z, z+.5, 'stone', .06); bx(-W/2, W/2, -.3, .3, z+.5, z+2.2, 'lime', .04)
    bx(-W/2+.2, W/2-.2, -.34, -.3, z+1.55, z+1.75, 'dore', .01); bx(-W/2+.2, W/2-.2, -.34, -.3, z+.75, z+.85, 'dore', .01)
    for c in np.linspace(-W/2+1.2, W/2-1.2, 13):
        plate([(c+.28*math.cos(t), z+1.2+.32*math.sin(t)) for t in np.linspace(0, 2*pi, 17)[:-1]], -.38, -.3, 'dore'); ball(c, -.4, z+1.22, .12, 'dore', (1.2, .6, 1))
    bx(-W/2-.3, W/2+.3, -.5, .3, z+2.2, z+2.5, 'stone', .06); z += 2.5
    for k, x in enumerate(np.linspace(-W/2+3.2, W/2-3.2, 10)): lathe(x, -.3, z, [(.12, 0), (.16, .15), (.06, .3), (.14, .42), (0, .6)], 'dore', 8)
    for s in (-1, 1):  # les deux grands groupes dorés aux angles
        x = s*(W/2-1.3); bx(x-1.0, x+1.0, -.6, .6, z, z+.6, 'stone', .05)
        statue(x, -.1, z+.6, 1.55, 'dore', True); statue(x-s*.65, .05, z+.6, 1.05, 'dore', False); statue(x+s*.55, .15, z+.6, .9, 'dore', False)
    # dôme bas de cuivre vert, couronne dorée, pignon de scène et Apollon
    lathe(0, 9, z-1.2, [(6.8, 0), (6.8, .8), (6.5, 1.0), (6.1, 1.9), (5.0, 2.9), (3.4, 3.6), (1.6, 3.9), (.9, 4.0), (.9, 4.4), (.6, 4.6), (0, 5.0)], 'copper', 44)
    for k in range(20): a = k*pi/10; tube([(6.3*math.cos(a), 9+6.3*math.sin(a), z-.1), (5.2*math.cos(a), 9+5.2*math.sin(a), z+1.6), (3.4*math.cos(a), 9+3.4*math.sin(a), z+2.4), (1.6*math.cos(a), 9+1.6*math.sin(a), z+2.7)], .08, 'dore', 6)
    lathe(0, 9, z+3.2, [(.8, 0), (.95, .25), (.6, .5), (.3, .9), (0, 1.2)], 'dore', 16)
    plate([(-7.5, z-1), (7.5, z-1), (0, z+5.6)], 16, 17, 'lime'); plate([(-6.8, z-.6), (6.8, z-.6), (0, z+5.0)], 15.9, 16, 'copper'); statue(0, 16.5, z+5.5, 2.2, 'dore', True)
    for s in (-1, 1): statue(s*6.6, 16.5, z-1, 1.4, 'dore', False)
# place : candélabres, colonnes d'affiches
lamppost(-5.2, 1.4, 0, 3.3, 'L0', 620); lamppost(5.2, 1.4, 0, 3.3, 'L1', 620); lamppost(-7.0, -3.6, 0, 3.3, 'L2', 620)
def morris(x, y):
    cyl(x, y, 0, .62, 2.6, 'ironG', 18); lathe(x, y, 2.6, [(.75, 0), (.78, .1), (.5, .5), (.2, .75), (.1, 1.0), (0, 1.3)], 'ironG', 18)
    G.sem.setdefault('morris', []).append((x, y))
    S['block'].append((x, y, .8))
morris(8.6, 1.0); morris(-8.6, 1.0)
for s in (-1, 1):
    for q, (yy, w) in enumerate(((-3, 7), (6.5, 7))):
        with G.at(s*15.5, yy, 0, rz=s*-1.25): house(w, 5, 4, ['plasterD', 'lime', 'plasterA'][q+(s > 0)], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.5, lit=None)
# derrière et autour de l'Opéra : pavillons, rues et toits de Paris
from far import city
for s_ in (-1, 1):
    bx(s_*7, s_*16, 12, 26, 0, Z0+6.6, 'lime', .06) if False else None
    for q, yy in enumerate((16.5, 26)):
        with G.at(s_*(17+q*2), yy, 0, rz=s_*-1.2): house(8, 5, 4+q % 2, ['lime', 'plasterD'][q], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.5)
    tree(s_*11.6, -6.5, 0, 5.4, 2, 'leafA', 7000, 130+s_); tree(s_*11.2, 0.4, 0, 5.2, 1.9, 'leafA', 7000, 140+s_)
    guirlande((s_*5.2, 1.4, 3.6), (s_*11.2, .4, 3.4), 16, .5)
lamp_light(1.2, -5.6, 1.9, None, 150, (1, .8, .54), .6); bassin(0, -3.3, 1.35)  # une seule fontaine, au centre de la place
city(-70, 70, 30, 110, 0, 5.2, lambda x, y: abs(x) < 10 and y < 40, 6, .3, 1.5, None, 2.0)
pied([(x, 7.6, 1.7) for x in np.linspace(-7, 7, 8)], 200)
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (7.6, -2, 0), (-7.6, -2, 0)], [(-7.6, -2, 0), (7.6, -2, 0), (7.6, 3, 0), (-7.6, 3, 0)], [(-7.6, 3, 0), (7.6, 3, 0), (7.6, 6.2, Z0), (-7.6, 6.2, Z0)], [(-7.6, 6.2, Z0), (7.6, 6.2, Z0), (7.6, 8.3, Z0), (-7.6, 8.3, Z0)]]
S['pts'].update(start=[0, -6.6, 0], porte=[0, 7.9, Z0]); S['exits'].update(sortie=[0, -9, 1])
bouche(-8.0, -4.0, pi/2)
cobbles(-30, 30, -21, -11, 0, .36)
go('opera', dict(pos=(0, -28.5, 12.8), look=(0, 2.8, 5.4), fov=40), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 100, .45, 0))
