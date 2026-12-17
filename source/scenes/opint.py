from kit import *; from mon import *
reset(83); std(); lampmat(); S = G.sem
sky('#2a1c30', '#3a2630', '#4a3028', strength=.05, clouds=('#000000', 0))
M('mb', '#eee4d2', '#cdbba0', scale=1.2, bump=.15, var=.06, rough=.3, dirt=('#b79a7a', 1.4, .3)); M('mbR', '#b5564a', '#7e2f30', scale=1.3, bump=.15, var=.08, rough=.3, dirt=('#e0c0a8', 2.2, .25)); M('mbV', '#5f8a74', '#33584a', scale=1.4, bump=.15, var=.08, rough=.3, dirt=('#d8e0c8', 2.4, .2)); M('tapis', '#a3262c', '#70151f', scale=5, bump=.4, var=.04)
Glow('or', '#ffc04a', .5, .2); import deco as D; D.mats()
M('mbJ', '#c9a06a', '#8e6a3e', scale=1.3, bump=.15, var=.1, rough=.25, dirt=('#e8d0a0', 2.0, .3)); M('ombreOp', '#6a4428', '#3e2616', scale=3, bump=.1, var=.08); M('bronzeOp', '#5a4a30', '#2e2418', metal=.7, rough=.35, scale=2, bump=.15, var=.1)
arealight(0, -13, 11, 8, 380, (1, .8, .6), (0, 1, 1)); arealight(0, 3, 13, 8, 260, (1, .75, .5), (0, 4, 2))
# sol en damier
C_, D_ = [], []
for i in range(-9, 9):
    for j in range(-11, 9): (C_ if (i+j) % 2 else D_).append((i+.5, j+.5, -.05))
boxes(C_, (.98, .98, .1), 'mb', .012); boxes(D_, (.98, .98, .1), 'mbR', .012); bx(-10, 10, -12, 9, -.4, -.1, 'joint')
# escalier central + palier
ZL = 2.2; stairs(-2.6, 2.6, 0, 0, 11, .2, .4, 'mb'); bx(-7, 7, 4.4, 8, 0, ZL-.1, 'mb', .04); paving(-7, 7, 4.4, 8, ZL, 1, 1, 'mb', h=.1)
for i in range(11): bx(-1.1, 1.1, i*.4-.01, i*.4+.47, (i+1)*.2+.0, (i+1)*.2+.025, 'tapis', .008); bx(-1.1, 1.1, i*.4-.02, i*.4, i*.2, (i+1)*.2+.02, 'tapis', .005)
bx(-1.1, 1.1, 4.4, 7.6, ZL, ZL+.025, 'tapis', .008); bx(-1.1, 1.1, -3.5, 0, 0, .025, 'tapis', .008)
for s in (-1, 1):
    bx(s*2.6-.2, s*2.6+.2, 0, 4.4, 0, .01, 'mb'); G.add([(s*2.45, 0, 0), (s*2.45, 4.4, 0), (s*2.45, 4.4, ZL), (s*2.75, 0, 0), (s*2.75, 4.4, 0), (s*2.75, 4.4, ZL)], [np.array([[0, 1, 2], [5, 4, 3]]), np.array([[0, 2, 5, 3], [1, 4, 5, 2]])], 'mbV')
    balustre([(s*2.6, -.1, 0), (s*2.6, 4.4, ZL)], .9, 'mbR'); balustre([(s*2.6, 4.4, ZL), (s*7, 4.4, ZL)], .9, 'mbR')
    # volées latérales (décor)
    with G.at(s*7, 6.2, ZL, rz=-s*pi/2): stairs(-1.7, 1.7, 0, 0, 9, .2, .4, 'mb')
    # torchères au pied
    box(s*2.6, -.5, .5, .7, .7, 1.0, 'mbV', .05); S['block'].append((s*2.6, -.5, .6)); S['block'] += [(s*2.6, y, .35) for y in (.6, 1.6, 2.6, 3.6)]
def torch(x, y, z, n, E=420):
    lathe(x, y, z, [(.16, 0), (.1, .1), (.05, .3), (.08, .9), (.04, 1.2), (.2, 1.35), (.24, 1.4)], 'brass', 12)
    for k in range(5): a = k*2*pi/5; tube([(x, y, z+1.3), (x+.3*math.cos(a), y+.3*math.sin(a), z+1.35), (x+.36*math.cos(a), y+.36*math.sin(a), z+1.6)], .02, 'brass', 5); 
    with G.grp(n):
        for k in range(5): a = k*2*pi/5; ball(x+.36*math.cos(a), y+.36*math.sin(a), z+1.7, .085, 'lampG')
        ball(x, y, z+1.62, .11, 'lampG')
    lamp_light(x, y, z+1.75, n, E, (1, .68, .34), .2)
torch(-2.6, -.5, 1.0, 'L0'); torch(2.6, -.5, 1.0, 'L1'); torch(0, 7.0, ZL, 'L2', 520); S['block'].append((0, 7.0, .45))
# murs : arcades sur deux niveaux, colonnes jumelées
def mur(w):
    n = int(w/3.2); bw = w/n
    for lv, z in ((0, 0), (1, 5.6)):
        bx(-w/2, w/2, 0, .5, z, z+5.6, 'mb', .03)
        for i in range(n):
            c = -w/2+bw*(i+.5); plate(arch(1.9, 4.3, x=c, z=z+.25), -.06, 0, 'ombreOp'); ring(1.9, 4.3, .2, -.14, .03, 'mbJ', c, z+.25, n=9)
            # au fond de chaque arcade : une loggia sombre, une applique dorée qui luit
            D.applique(c, z+2.4, y=-.08, E=28)
            plate([(c+.32*math.cos(t), z+4.95+.24*math.sin(t)) for t in np.linspace(0, 2*pi, 17)[:-1]], -.2, -.1, 'or')
            if lv: railing([(c-.95, -.25, z+.25), (c+.95, -.25, z+.25)], .85, 'bronzeOp', .14, .016)
        for i in range(n+1):
            x = -w/2+bw*i
            for q in (-.26, .26): col(x+q, -.4, z+.25, .17, 4.7, 'mbJ' if lv == 0 else 'mbR', 12); lathe(x+q, -.4, z+4.75, [(.17, 0), (.27, .18), (.3, .3)], 'or', 10)
            bx(x-.6, x+.6, -.7, 0, z, z+.25, 'mb', .04)
        bx(-w/2, w/2, -.75, .1, z+5.0, z+5.6, 'mb', .06); boxes([(x, -.6, z+5.3) for x in np.arange(-w/2+.3, w/2, .6)], (.3, .16, .3), 'or', .04)
with G.at(0, 8.6, 0): mur(16)
for s in (-1, 1):
    with G.at(s*9.2, 0, 0, rz=-s*1.3): mur(19)
for s in (-1, 1):
    potplant(s*5.6, -6.6, 0, .34, 'leaf', None, 1.2); S['block'].append((s*5.6, -6.6, .55))
    # torchères de bronze : femmes drapées portant un bouquet de lumières
    box(s*5.4, 1.6, .55, .9, .9, 1.1, 'mbR', .05); S['block'].append((s*5.4, 1.6, .75))
    with G.at(s*5.4, 1.6, 1.1):
        lathe(0, 0, 0, [(.32, 0), (.26, .5), (.18, 1.0), (.22, 1.25), (.1, 1.4)], 'bronzeOp', 12); ball(0, 0, 1.55, .13, 'bronzeOp')
        tube([(.15, 0, 1.25), (.3, 0, 1.6), (.25, 0, 2.05)], .05, 'bronzeOp', 6)
        for k in range(6): a_ = k*pi/3; tube([(.25, 0, 2.05), (.25+.32*math.cos(a_), .32*math.sin(a_), 2.15), (.25+.36*math.cos(a_), .36*math.sin(a_), 2.35)], .02, 'or', 5); ball(.25+.36*math.cos(a_), .36*math.sin(a_), 2.42, .07, 'lampG')
        lamp_light(.25, 0, 2.5, None, 220, (1, .68, .34), .2)
# deux grands lustres à bougies
for s in (-1, 1): D.chandelier(s*4.6, -2.8, 6.6, 10, .9, 34, None, 11.0)
# la porte du foyer en haut des marches, entre deux cariatides de bronze
with G.at(0, 8.15, ZL):
    bx(-1.5, 1.5, -.15, .1, 0, 3.6, 'mbR', .04); bx(-1.0, 1.0, -.2, -.12, 0, 2.7, 'woodR', .02); bx(-1.7, 1.7, -.4, .1, 3.6, 3.95, 'mbJ', .04)
    plate([(-1.4, 3.95), (1.4, 3.95), (0, 4.7)], -.35, -.1, 'mbJ'); plate([(.4*math.cos(t), 4.25+.3*math.sin(t)) for t in np.linspace(0, 2*pi, 17)[:-1]], -.4, -.35, 'or')
    for s in (-1, 1): box(s*1.25, -.35, .45, .6, .5, .9, 'mbR', .04); statue(s*1.25, -.35, .9, 1.15, 'bronzeOp', False)
S['walk'] += [[(-6, -8.2, 0), (6, -8.2, 0), (6.8, -2, 0), (-6.8, -2, 0)], [(-6.8, -2, 0), (6.8, -2, 0), (6.8, 0, 0), (-6.8, 0, 0)], [(-6.8, 0, 0), (-2.9, 0, 0), (-2.9, 3.8, 0), (-6.8, 3.8, 0)], [(2.9, 0, 0), (6.8, 0, 0), (6.8, 3.8, 0), (2.9, 3.8, 0)], [(-2.25, 0, 0), (2.25, 0, 0), (2.25, 4.4, ZL), (-2.25, 4.4, ZL)], [(-6.4, 4.4, ZL), (6.4, 4.4, ZL), (6.4, 7.6, ZL), (-6.4, 7.6, ZL)]]
S['pts'].update(start=[0, -6.4, 0]); S['exits'].update(sortie=[0, -8, 1])
go('opint', dict(pos=(0, -20, 11), look=(0, 2.2, 2.9), fov=36), ['L0', 'L1', 'L2'])
