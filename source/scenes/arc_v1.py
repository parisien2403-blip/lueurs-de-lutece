from riche import *; from mon import *
from nuit89 import *
reset(84); std(); lampmat(); S = G.sem
sky('#1a2a66', '#7468a8', '#f2a878', sun=(.5, .55, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.62, clouds=('#d898a0', .8), cscale=1.4, hor=.18, stars=2)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
cobbles(-17, 17, -11, 26, 0, .4, fan=True); bx(-40, 40, -12, 40, -.3, -.12, 'joint')
for s in (-1, 1): paving(s*10.5-3.5, s*10.5+3.5, -11, 11, .12, 1.1, .8, 'stone', h=.24); boxes([(s*7.0, y, .08) for y in np.arange(-11, 11, 1.2)], (.3, 1.16, .3), 'stoneD', .05)
# l'Arc de Triomphe, sur le modèle du vrai : pierre de taille lisse, hauts-reliefs sur les piliers, panneaux sculptés,
# Renommées dans les écoinçons, frise du grand entablement, attique à boucliers, voûte à caissons
W, H, D, aw, ah = 11.5, 12.8, 5.5, 3.9, 8.0; AY = 17
Glow('flam', '#ffb050', 6, .3); M('pierreArc', '#e6dccb', '#c4b8a4', scale=.9, bump=.18, var=.05, dirt=('#9a8e7c', .6, .3)); M('pierreArcS', '#d4c8b4', '#aea28c', scale=1.4, bump=.3, var=.08)
def _figure(x, y, z, h, ailes=False, bras=1):
    m = 'pierreArcS'
    lathe(x, y, z, [(h*.2, 0), (h*.17, h*.3), (h*.12, h*.6), (h*.16, h*.7), (h*.07, h*.8)], m, 10); ball(x, y, z+h*.88, h*.09, m)
    tube([(x+h*.12, y, z+h*.68), (x+h*.3*bras, y-.05, z+h*.85), (x+h*.38*bras, y-.08, z+h*1.05)], [h*.04, h*.035, h*.03], m, 6)
    if ailes:
        for q in (-1, 1): G.add([(x+q*h*.08, y+.06, z+h*.7), (x+q*h*.55, y+.12, z+h*1.15), (x+q*h*.7, y+.12, z+h*.85), (x+q*h*.35, y+.1, z+h*.45)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], m)
with G.at(0, AY, 0):
    # les quatre piliers pleins, pierre de taille à joints fins
    for x0, x1 in ((-W/2, -aw/2), (aw/2, W/2)):
        bx(x0, x1, 0, D, 0, ah+.6, 'pierreArc', .04)
        for zz in np.arange(.9, ah, .62): bx(x0+.02, x1-.02, -.015, .0, zz-.012, zz+.012, 'pierreArcS', .003)
        bx(x0-.12, x1+.12, -.16, D+.16, 0, .9, 'pierreArc', .04); bx(x0-.16, x1+.16, -.2, D+.2, .85, 1.0, 'pierreArcS', .03)
    bx(-aw/2, aw/2, 0, D, ah, ah+.6, 'pierreArc', .03); ring(aw, ah, .32, -.12, .02, 'pierreArcS', 0, 0, n=16)
    # imposte à grecque, voûte à caissons
    for s in (-1, 1): bx(s*aw/2 if s > 0 else -W/2-.1, W/2+.1 if s > 0 else -aw/2, -.16, D+.16, ah-aw/2-.35, ah-aw/2-.12, 'pierreArcS', .02)
    for k in range(10):
        t = (k+.5)/10*pi; cx, cz = (aw/2-.05)*math.cos(t), ah-aw/2+(aw/2-.05)*math.sin(t)
        for yy in np.linspace(.5, D-.5, 6): ball(cx, yy, cz, .12, 'pierreArcS', (1, 1, 1))
    bx(-W/2, W/2, 0, D, ah+.6, 10.3, 'pierreArc', .03)
    # Renommées ailées dans les écoinçons
    for s in (-1, 1): G.add([(s*.6, -.05, ah+.35), (s*1.9, -.05, ah-.6), (s*2.4, -.05, ah+.1), (s*1.2, -.05, ah+.9)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'pierreArcS'); _figure(s*1.5, -.12, ah-.55, 1.1, True, s)
    # les grands hauts-reliefs (le Départ, le Triomphe) et les panneaux sculptés au-dessus
    for s in (-1, 1):
        x = s*(aw/2+(W-aw)/4)
        bx(x-1.35, x+1.35, -.55, 0, 1.0, 1.3, 'pierreArcS', .03)
        _figure(x-.5, -.32, 1.3, 2.4, False, -1); _figure(x+.45, -.32, 1.3, 2.2, False, 1); _figure(x, -.22, 1.35, 2.6, False, 1)
        _figure(x, -.4, 3.9, 2.0, True, s)
        bx(x-1.45, x+1.45, -.12, .0, 6.4, 8.1, 'pierreArcS', .02); bx(x-1.3, x+1.3, -.16, -.12, 6.55, 7.95, 'pierreArc', .01)
        for k in range(5): _figure(x-1.0+k*.5, -.18, 6.6, 1.15, k == 2, 1 if k % 2 else -1)
    # grand entablement : corniche, frise sculptée, attique à boucliers, corniche sommitale
    bx(-W/2-.25, W/2+.25, -.35, D+.35, 10.3, 10.55, 'pierreArcS', .03)
    bx(-W/2, W/2, -.12, D, 10.55, 11.35, 'pierreArc', .02)
    for k in range(26): _figure(-W/2+.35+k*(W-.7)/25, -.14, 10.6, .7, False, 1 if k % 2 else -1)
    bx(-W/2-.35, W/2+.35, -.45, D+.45, 11.35, 11.75, 'pierreArcS', .03); boxes([(x, -.38, 11.3) for x in np.arange(-W/2+.15, W/2, .32)], (.14, .2, .14), 'pierreArcS', .02)
    bx(-W/2+.1, W/2-.1, -.1, D, 11.75, H, 'pierreArc', .03)
    for x in np.linspace(-W/2+.6, W/2-.6, 15):
        plate([(x+.27*math.cos(a), 12.27+.27*math.sin(a)) for a in np.linspace(0, 2*pi, 17)[:-1]], -.2, -.1, 'pierreArcS'); plate([(x+.18*math.cos(a), 12.27+.18*math.sin(a)) for a in np.linspace(0, 2*pi, 13)[:-1]], -.24, -.2, 'pierreArc')
    bx(-W/2-.2, W/2+.2, -.35, D+.35, H, H+.3, 'pierreArcS', .03)
    for x in np.linspace(-W/2+.2, W/2-.2, 23): lathe(x, -.2, H+.3, [(.1, 0), (.08, .15), (0, .3)], 'pierreArcS', 6)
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
bench(-8.4, 0, pi/2, .24); S['block'] = [b for b in S['block'] if abs(b[0]) != 8.4]
pied([(x, AY-1.3, .4) for x in (-4.6, -3.0, 3.0, 4.6)], 420); pied([(s*1.4, AY+D/2, .5) for s in (-1, 1)], 260); pied([(s*4, AY-1.0, 10.9) for s in (-1, 0, 1)], 120)
for s_ in (-1, 1):
    for yy, n_ in ((-6.6, 'L0' if s_ < 0 else 'L1'), (11.5, 'L2')): lamppost(s_*7.5, yy, .12, 3.3, n_, 560)
S['walk'] += [[(-6.3, -8.4, 0), (6.3, -8.4, 0), (6.5, -2, 0), (-6.5, -2, 0)], [(-6.5, -2, 0), (6.5, -2, 0), (6.5, 9.5, 0), (-6.5, 9.5, 0)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
bouche(-4.5, 1.5)
paving(-30, 30, -21, -9.6, 0, 1.2, .8, 'stone'); bx(-31, 31, -22, -9.6, -.4, -.11, 'joint')
go('arc', dict(pos=(0, -27, 12.6), look=(0, 3.0, 4.0), fov=38), ['L0', 'L1', 'L2'], fog=('#9a80a8', 36, 110, .6, 0))
