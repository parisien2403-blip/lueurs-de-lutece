from riche import *
# le repaire du Baron : l'usine à gaz, gazomètres, tuyaux, panneau aux trois vannes, flammes vertes
reset(55); std(); lampmat(); S = G.sem
sky('#1a1418', '#2a1a18', '#3a2218', strength=.05, clouds=('#000000', 0))
M('brique', '#7a3a2c', '#4a2018', scale=2.4, bump=.7, var=.25, dirt=('#1a1010', .9, .5)); M('rouille', '#8a5032', '#4a2a1a', scale=2, bump=.6, var=.3, metal=.3, rough=.6); M('vanne', '#b02a22', '#701812', scale=3, bump=.2, var=.1, metal=.3, rough=.4)
Glow('gaz', '#5aff7a', 9, .3, '#b8ff6a'); Glow('ampoule', '#ffc870', 7, .3)
arealight(-1, -13, 10, 8, 1500, (1, .74, .5), (0, 1, 1)); arealight(4, -2, 10, 6, 700, (.6, 1, .6), (0, 2, 0)); arealight(0, 0, 9, 4, 650, (1, .8, .6), (0, 6, 2))
paving(-12, 12, -10, 6.5, 0, 1.2, .9, 'stoneD'); bx(-13, 13, -11, 6.8, -.9, -.05, 'joint')
with G.at(0, 6, 0):
    bx(-12, 12, 0, .4, 0, 8, 'brique', .03)
    for x in np.arange(-10, 11, 4): bx(x - .3, x + .3, -.3, .4, 0, 8, 'brique', .05)
    # panneau aux trois vannes
    bx(-2.4, 2.4, -.3, 0, .6, 3.0, 'iron', .04)
    for i, x in enumerate((-1.5, 0, 1.5)):
        cyl(x, -.35, 1.8, .12, .3, 'iron', 10) if False else line((x, -.3, 1.8), (x, -.65, 1.8), .07, 'iron')
        ring(.9, .9, .08, -.75, -.6, 'vanne', x, 1.35, n=14); line((x - .4, -.68, 1.8), (x + .4, -.68, 1.8), .03, 'vanne'); line((x, -.68, 1.4), (x, -.68, 2.2), .03, 'vanne')
        lathe(x, -.2, 2.6, [(.16, 0), (.16, .05)], 'brass', 16)
    for k in range(4): tube([(-10 + k * 1.2, -.3, 8), (-10 + k * 1.2, -.6, 5), (-3 + k * .6, -.6, 3.2)], .14, 'rouille', 10)
# gazomètres
for (x, y, r) in ((-7.6, 2.0, 2.0), (7.6, 2.2, 2.2)):
    cyl(x, y, 0, r, 4.6, 'rouille', 28)
    for q in range(6): lathe(x, y, .5 + q * .75, [(r + .03, 0), (r + .03, .08)], 'iron', 28)
    lathe(x, y, 4.6, [(r, 0), (r * .6, .5), (0, .7)], 'iron', 28)
    for a in np.linspace(0, 2 * pi, 9)[:-1]: line((x + (r + .3) * math.cos(a), y + (r + .3) * math.sin(a), 0), (x + (r + .3) * math.cos(a), y + (r + .3) * math.sin(a), 5.2), .06, 'iron', 6)
    S['block'].append((x, y, r + .3))
# lampes à gaz vertes
for (x, y) in ((-3.8, -1), (3.8, -1), (0, -4.6)):
    line((x, y, 0), (x, y, 2.6), .05, 'iron'); lathe(x, y, 2.6, [(.08, 0), (.14, .08)], 'iron', 12); lathe(x, y, 3.08, [(.16, 0), (.06, .14), (.02, .2)], 'iron', 12)
    with G.grp('L0'): ball(x, y, 2.86, .2, 'gaz', (1, 1, 1.15))
    lamp_light(x, y, 2.9, 'L0', 1100, (.5, 1, .55), .15)
    S['block'].append((x, y, .2))
# caisses, chaise de Tesla prisonnier
for (x, y) in ((-4.6, -5.2), (-5.3, -4.6), (5.0, -5.4)): crate(x, y, 0, .7, R.uniform(0, 1)); S['block'].append((x, y, .55))
chair(1.6, 2.6, rz=pi)
S['walk'] += [[(-5.6, -8.4, 0), (5.6, -8.4, 0), (6.9, -2, 0), (-6.9, -2, 0)], [(-6.9, -2, 0), (6.9, -2, 0), (5.2, 4.8, 0), (-5.2, 4.8, 0)]]
S['pts'].update(start=[0, -7.0, 0], vannes=[0, 4.6, 0], tesla=[1.6, 2.6, 0])
bx(-13, 13, -11, 7, 8, 8.3, 'rouille', .02)
for x in np.arange(-11, 11.1, 2.75): bx(x-.12, x+.12, -11, 7, 7.5, 8, 'iron', .02); line((x, -11, 7.5), (x, 6, 7.5), .05, 'iron')
go('repaire', dict(pos=(0, -17.0, 7.4), look=(0, 2.2, 2.4), fov=40), ['L0'], fog=('#2a1a14', 22, 50, .4))
