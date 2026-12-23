from gare_kit import *
# La gare du Nord, la façade d'Hittorff : grande baie centrale entre colonnes géantes, statues des villes du Nord au sommet
reset(41); std(); lampmat(); mats(); S = G.sem
nuit_gare()
arealight(0, -14, 14, 18, 360, (.55, .64, 1), (0, 4, 0)); arealight(0, 2, 6, 14, 300, (1, .74, .48), (0, 8, 3))
M('ombre', '#2a1e18', '#1a120e', scale=3, bump=.2, var=.1); pierre('pierreN', '#c4b698', '#a08e70', '#d6c8a8', '#ecdfc2', '#4c4234', var=.15, sc=1.1, mq=.3)
RR = random.Random(12); pierre('statP', '#e6dac0', '#bfae8e', '#f0e6d0', '#fbf4e2', '#7a6c56', var=.06, sc=2.0, mq=.03)
_nv = [0]
def cite(x, y, z, s, rz=0, nm=None): _nv[0] += 1; sculpture(nm or ('ville', 'ville2')[_nv[0] % 2], x, y, z, 'statP', s, rz)   # les vingt-trois statues des villes

bx(-90, 90, -26, 130, -.3, -.12, 'joint'); paving(-28, 28, 2.6, 8.0, 0, 1.0, .7, 'stone'); cobbles(-28, 28, -3.6, 2.6, 0, .36)
for yb in (-3.9, -11.1): bx(-32, 32, yb-.25, yb+.25, -.02, .12, 'stoneD', .03)
cobbles(-32, 32, -10.85, -4.15, -.06, .42, 'cobble'); paving(-32, 32, -22, -11.35, 0, 1.0, .7, 'stone')
stairs(-9, 9, 4.6, 0, 3, .15, .45, 'pierreN'); Z0 = .45
def baie(AW, AH, mat_v='fen', nv=6, nh=(3.4, 6.0, 8.6), rayons=7):   # une grande baie cintrée vitrée, sa résille de fonte et ses rayons
    ring(AW, AH, .75, -.3, .1, 'stone', 0, 0, n=21); plate(arch(AW, AH, x=0, z=0), .5, .55, mat_v)
    for i in range(1, nv): x = -AW/2+AW*i/nv; h = AH-AW/2+math.sqrt(max(0, (AW/2)**2-x**2)); bx(x-.06, x+.06, .3, .4, 0, h, 'ironG', .01)
    for zz in nh: bx(-AW/2, AW/2, .3, .4, zz-.06, zz+.06, 'ironG', .01)
    for t in np.linspace(.2, pi-.2, rayons): line((0, .35, AH-AW/2), (AW/2*.98*math.cos(t), .35, AH-AW/2+AW/2*.98*math.sin(t)), .05, 'ironG', 5)
def colonnes(xs, H, y=-.6):
    for xx in xs:
        bx(xx-.7, xx+.7, y-.7, y+.7, 0, 1.4, 'stone', .04); cyl(xx, y, 1.4, .5, H-2.6, 'pierreN', 24)
        for k in range(12): a = k*pi/6; line((xx+.5*math.cos(a), y+.5*math.sin(a), 1.5), (xx+.5*math.cos(a), y+.5*math.sin(a), H-1.3), .03, 'stone', 4)
        lathe(xx, y, H-1.2, [(.5, 0), (.66, .3), (.76, .55), (.76, .7)], 'stone', 20); bx(xx-.8, xx+.8, y-.8, y+.8, H-.5, H-.2, 'stone', .03)
with G.at(0, 8.0, Z0):
    # l'arc de triomphe central : la verrière immense, l'horloge posée dans le vitrage, colonnes jumelées, statues des villes
    W, H, AW, AH = 18.0, 15.0, 11.4, 13.4
    def skip(x, z): return abs(x) < AW/2+.4 and z < AH-AW/2 or (x**2+(z-(AH-AW/2))**2 < (AW/2+.36)**2)
    masonry(-W/2, W/2, 0, H, 0, 'pierreN', .8, .42, skip=skip, core=False)
    for a_, b_ in ((-W/2, -AW/2), (AW/2, W/2)): bx(a_, b_, .05, 1.2, 0, H, 'joint', 0)
    bx(-AW/2-1, AW/2+1, .6, 1.4, 0, H, 'ombre', 0)
    M('ombre', '#2a1e18', '#1a120e', scale=3, bump=.2, var=.1)
    baie(AW, AH, nv=8, nh=(3.6, 6.4))
    for x in (-3.6, 0, 3.6): door(x, 2.2, 3.4, 'woodR', 'stone', True, 0, 0)
    # l'horloge, au cœur du vitrage, entre deux rangs de statues
    horloge_belle(0, .12, 9.2, 1.05, 'ironG')
    for x in (-3.4, -1.7, 1.7, 3.4): cite(x, -.12, 6.4, .95)
    for x in (-4.4, -2.2, 2.2, 4.4): bx(x-.35, x+.35, -.3, .4, 6.0, 6.4, 'stone', .02)
    bx(-AW/2, AW/2, -.2, .4, 6.0, 6.12, 'stone', .02)
    colonnes((-W/2+.9, -AW/2-.9, AW/2+.9, W/2-.9), H)
    bx(-W/2-.5, W/2+.5, -1.4, .2, H-.2, H+.6, 'stone', .06); bx(-W/2-.3, W/2+.3, -1.2, .2, H+.6, H+1.1, 'pierreN', .04)
    bx(-5.5, 5.5, -1.46, -1.4, H, H+.5, 'ironG', .01)
    text('NORD', 0, -1.5, H+.06, .5, 'cadranE')
    # l'attique cintré : le nom de la Compagnie, Paris en majesté au sommet
    bx(-W/2+.6, W/2-.6, -.6, 1.0, H+1.1, H+3.0, 'pierreN', .04); bx(-W/2+.4, W/2-.4, -.8, 1.0, H+3.0, H+3.35, 'stone', .04)
    bx(-6.2, 6.2, -.66, -.6, H+1.5, H+2.6, 'ironG', .01); text('CHEMIN DE FER DU NORD', 0, -.7, H+1.82, .62, 'cadranE')
    plate([(-4.5, H+3.35)]+[(4.5*math.cos(t), H+3.35+1.9*math.sin(t)) for t in np.linspace(0, pi, 14)][::-1][1:-1]+[(4.5, H+3.35)], -.6, .9, 'pierreN')
    bx(-.8, .8, -.7, .8, H+5.0, H+5.5, 'pierreN', .04); cite(0, .0, H+5.5, 1.75, 0, 'paris'); [cite(q*5.6, -.35, H+3.35, 1.3, q*.1) for q in (-1, 1)]; [lamp_light(x_, -4.6, H+3.2, None, 330, (1, .72, .44), .8) for x_ in (-6.5, 0, 6.5)]
    for k, x in enumerate((-W/2+.9, -AW/2-.9, AW/2+.9, W/2-.9)): cite(x, -.5, H+3.35, 1.4)
# les baies latérales, plus basses, et les pavillons d'angle aux statues
for s_ in (-1, 1):
    with G.at(s_*13.6, 8.6, Z0):
        W2, H2, AW2, AH2 = 9.2, 11.8, 6.2, 9.4
        def skip2(x, z): return abs(x) < AW2/2+.4 and z < AH2-AW2/2 or (x**2+(z-(AH2-AW2/2))**2 < (AW2/2+.36)**2)
        masonry(-W2/2, W2/2, 0, H2, 0, 'pierreN', .8, .42, skip=skip2, core=False); bx(-AW2/2-1, AW2/2+1, .6, 1.4, 0, H2, 'ombre', 0)
        baie(AW2, AH2, nv=5, nh=(3.0, 5.4), rayons=5); door(0, 1.8, 3.0, 'woodR', 'stone', True, 0, 0)
        bx(-W2/2-.3, W2/2+.3, -.8, .2, H2, H2+.7, 'stone', .05); bx(-W2/2, W2/2, -.4, 1.0, H2+.7, H2+2.0, 'pierreN', .04)
        [cite(x_, -.1, H2+2.0, 1.2) for x_ in (-2.7, 2.7)]; lamp_light(0, -3.6, H2+1.4, None, 200, (1, .72, .44), .7)
        text('LILLE' if s_ < 0 else 'AMIENS', 0, -.45, H2+1.05, .45, 'cadranE')
    with G.at(s_*21.4, 8.6, Z0):
        W3, H3 = 6.4, 13.2
        bx(-W3/2, W3/2, .1, 8, 0, H3, 'pierreN', .03); masonry(-W3/2, W3/2, 0, H3, 0, 'pierreN', .8, .42, core=False, skip=lambda x, z: (abs(x) < 1.4 and 4.8 < z < 9.9) or (abs(x) < 1.15 and z < 3.6))
        colonnes((-W3/2+.6, W3/2-.6), H3, -.5)
        door(0, 1.8, 3.4, 'woodR', 'stone', True, 0, 0); window(0, 5.0, 2.2, 4.6, True, frame='stone', bar='ironG', arched=True, nx=3, nz=4)
        bx(-W3/2-.4, W3/2+.4, -1.3, .2, H3, H3+.7, 'stone', .05); bx(-W3/2, W3/2, -.4, 1.0, H3+.7, H3+2.2, 'pierreN', .04)
        cite(0, .2, H3+2.2, 1.35); lamp_light(0, -4.0, H3+1.6, None, 220, (1, .72, .44), .7)
        for x in (-W3/2+.6, W3/2-.6): cite(x, -.75, H3+.7, 1.05)
    with G.at(s_*32.0, 8.0, 0): palais(15, 5, 5.0, 4.2, 6, 'pierreN', 2.8, .8)
ville_fond(28, 70, 30)
# la place : réverbères doubles, arbres, kiosque, fleuriste ambulante, voiture de poste, bancs
for x, y, n in ((-7.6, -1.6, 'L0'), (7.6, -1.6, 'L1'), (0, -12.4, 'L2')): lamppost(x, y, 0, 3.4, n, 1000)
for x in (-14, 14): lamppost(x, -12.4, 0, 3.4, None, 800)
# l'arbre de devant à gauche décalé (-9.8 -> -14.6) : il cachait la bouche de métro
for x, y in ((-11.0, -1.6), (13.5, -1.4), (-14.6, -15.5), (9.8, -15.5)): tree(x, y, 0, 5.6, 2.2, 'leaf', 6000, int(70+x+y)); S['block'].append((x, y, .6))
kiosque(-6.4, -16.4); bouche(-15.2, -3.4); fleuriste(9.0, -0.6); morris(5.4, -16.0); bench(-4.2, -13.2, vers=(-4.2, -20)); bench(4.2, -13.2, vers=(4.2, -20)); bagages(-2.6, 1.6)
for x in np.linspace(-15, 15, 9): lamp_light(x, 6.4, .5, None, 230, (1, .64, .34), .3)   # la lumière du gaz au pied de la façade
S['walk'] += [[(-16, -20, 0), (16, -20, 0), (16, 4.4, 0), (-16, 4.4, 0)], [(-8.5, 4.4, 0), (8.5, 4.4, 0), (8.5, 7.2, 0), (-8.5, 7.2, 0)]]
S['pts'].update(start=[0, -17, 0], porte=[0, 6.6, 0])
go('gare_n_f', dict(pos=(0, -37.0, 15.5), look=(0, 2.0, 8.6), fov=47), ['L0', 'L1', 'L2'], fog=('#2e3670', 40, 140, .55))
