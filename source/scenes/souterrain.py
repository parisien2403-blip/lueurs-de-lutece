from kit import *
# le labo secret de Tesla sous Paris : voûte de pierre, dynamo, petite bobine, bureau au journal, plan de la tour au mur
reset(77); std(); lampmat(); S = G.sem
sky('#0a1c22', '#0a1c22', '#0a1c22', strength=.5, clouds=('#0a1c22', 0))
M('rock', '#7d8478', '#4b5450', scale=.9, bump=.9, dirt=('#33483a', .9, .5), var=.25); M('papier', '#efe2c0', '#d8c79a', scale=3, bump=.2, var=.1); M('encre', '#2a2a3a', rough=.9, bump=0, var=0)
Glow('arc', '#9ac8ff', 14, .3, '#d8b8ff'); Glow('ampoule', '#ffc870', 7, .3, '#ffe0a0'); Glow('crys', '#39e0c8', 2.6, .4, '#2a8cff')
arealight(-2, -14, 11, 9, 260, (.55, .8, .95), (0, 2, 0)); arealight(4, -4, 14, 10, 200, (.6, .7, .9), (0, 2, 0))
paving(-12, 12, -10, 6.5, 0, 1.0, .75, 'rock'); bx(-13, 13, -11, 6.8, -.9, -.5, 'joint')
with G.at(0, 6, 0):
    masonry(-12, 12, 0, 6, .1, 'rock', .9, .5)
    for x in (-7, -2.4, 2.4, 7): bx(x - .4, x + .4, -.5, .4, 0, 4.4, 'stoneD', .07); bx(x - .55, x + .55, -.62, .4, 4.0, 4.4, 'stoneD', .06)
    # grand plan de la tour au mur, relié à Paris par des éclairs dessinés
    bx(-1.7, 1.7, -.12, 0, 1.2, 3.8, 'papier', .01)
    for (a, b) in [((-.7, 1.4), (-.1, 3.5)), ((.5, 1.4), (-.1, 3.5)), ((-.5, 2.1), (.3, 2.1)), ((-.35, 2.7), (.15, 2.7))]: line((a[0], -.14, a[1]), (b[0], -.14, b[1]), .014, 'encre', 4)
    for k in range(8): t = k * pi / 7; line((-.1 + .5 * math.cos(t), -.14, 3.5 + .5 * math.sin(t)), (-.1 + 1.1 * math.cos(t), -.14, 3.5 + 1.1 * math.sin(t) * .6), .01, 'encre', 4)
for s in (-1, 1):
    with G.at(s * 9.3, -.5, 0, rz=-s * 1.2):
        masonry(-8, 7, 0, 6, .1, 'rock', .9, .5)
        for x in (-3.4, 2.4): bx(x - .4, x + .4, -.5, .4, 0, 4.0, 'stoneD', .07)
        if s < 0: ring(1.7, 2.9, .3, -.3, .2, 'stone', 1.13, 0, n=9); bx(.28, 1.98, -.25, .2, 0, 2.9, 'black'); p = G.xf(np.array([[1.13, -.6, 0]]))[0]; S['exits']['cata'] = [p[0], p[1], 1.2]
# voûte au-dessus
for x in (-6, 0, 6): ring(18, 8, .5, x - .3, x + .3, 'stoneD', 0, 0, n=16) if False else None
# dynamo et petite bobine
with G.at(4.2, 3.0, 0):
    cyl(0, 0, 0, .9, .3, 'iron', 20); cyl(0, 0, .3, .6, 1.6, 'copper', 24)
    for q in range(16): lathe(0, 0, .35 + q * .09, [(.62, 0), (.62, .035)], 'brass', 24)
    lathe(0, 0, 1.9, [(.1, 0), (.5, .05), (.55, .15), (.5, .25), (.1, .28)], 'iron', 24)
    with G.grp('L1'):
        for a in range(5):
            t = a * 2 * pi / 5; P = [(.55 * math.cos(t), .55 * math.sin(t), 2.05)]
            for s_ in range(4): r = .75 + s_ * .25; P.append((r * math.cos(t + R.uniform(-.3, .3)), r * math.sin(t + R.uniform(-.3, .3)), 2.05 + R.uniform(-.3, .3) - s_ * .15))
            tube(P, .016, 'arc', 4, False)
        lamp_light(0, 0, 2.3, 'L1', 300, (.55, .7, 1), .3)
S['block'].append((4.2, 3.0, 1.1))
with G.at(-4.4, 2.8, 0, rz=.15):
    cyl(-1.2, 0, 0, .7, 1.0, 'iron', 18); cyl(-1.2, 0, 1.0, .25, .5, 'copper', 12); [line((-1.2 + .4, 0, .5), (1.2, 2.0, 3.4), .04, 'black', 6) for _ in range(1)]
    bx(.2, 2.6, -.5, .5, .75, .85, 'wood', .02); [bx(x - .06, x + .06, -.45, .45, 0, .75, 'wood', .02) for x in (.3, 2.5)]
    box(1.4, 0, .88, .6, .42, .06, 'woodR', .01); box(1.4, 0, .92, .56, .4, .02, 'papier', .005); lathe(2.2, .1, .85, [(.08, 0), (.08, .1)], 'iron', 10)
    with G.grp('L0'): ball(.6, .2, 1.3, .1, 'ampoule'); lamp_light(.6, .1, 1.5, 'L0', 140, (1, .78, .45), .15)
S['block'] += [(-5.6, 2.8, .8), (-3.0, 2.8, .9), (-4.0, 2.8, .9)]
def crystal(x, y, z, n=7, s=1):
    for k in range(n):
        a = k * 2.4; l = R.uniform(.4, 1.1) * s; t = R.uniform(.1, .55); d = np.array([math.cos(a) * t, math.sin(a) * t, 1]); d /= np.linalg.norm(d); p = np.array([x + math.cos(a) * .12 * s, y + math.sin(a) * .12 * s, z - .05]); tube([p, p + d * l * .75, p + d * l], [.11 * s, .1 * s, .005], 'crys', 6)
    lamp_light(x, y - .3, z + .8 * s, None, 45 * s, (.2, .9, .85), .3)
for a in ((-8.2, 3.9, 0, 9, 1.2), (8.2, 4.4, 0, 8, 1.3), (7.6, -4.6, 0, 6, .8)): crystal(*a); S['block'].append((a[0], a[1], .55 * a[4]))
for x, y in ((-3, -1), (3, -1)):
    line((x, y, 7), (x, y, 4.2), .012, 'iron')
    with G.grp('L0'): ball(x, y, 4.0, .14, 'ampoule'); lamp_light(x, y, 3.8, 'L0', 200, (1, .78, .45), .15)
S['walk'] += [[(-5.6, -8.4, 0), (5.6, -8.4, 0), (6.9, -2, 0), (-6.9, -2, 0)], [(-6.9, -2, 0), (6.9, -2, 0), (7.7, 5.1, 0), (-7.7, 5.1, 0)]]
S['pts'].update(start=[-6.4, .4, 0], journal=[-3.0, 2.0, 0], plan=[0, 5.0, 0], dynamo=[4.2, 1.8, 0])
go('souterrain', dict(pos=(0, -18.6, 10.2), look=(0, 1.6, 1.4), fov=36), ['L0', 'L1'], fog=('#0f3a40', 20, 45, .5))
