from kit import *
# le laboratoire secret de Tesla, dans l'arrière-boutique de l'horloger : grande bobine, établi, éclats de verre, tableau noir
reset(71); std(); lampmat()
S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
M('parq', '#7a5032', '#5a3820', scale=1.5, bump=.5, var=.12, hue=.0, grain=(6, .6), rough=.5); M('brique', '#9a4a36', '#6a2e22', scale=2.4, bump=.7, var=.25, dirt=('#2a1a18', .9, .4))
M('tableau', '#1e2a24', '#141c18', scale=3, bump=.2, var=.1); M('craie', '#e8e6dc', rough=.9, bump=0, var=0)
Glow('arc', '#9ac8ff', 14, .3, '#d8b8ff'); Glow('ampoule', '#ffc870', 7, .3, '#ffe0a0'); Glow('bleu', '#5aa0ff', 5, .3); Glow('feu', '#ff7a1c', 9, .4, '#ffc04a')
arealight(-1, -12, 9, 6, 300, (1, .78, .55), (0, 1, 0)); arealight(4, -4, 8, 4, 90, (.5, .6, 1), (0, 1, 0))
y = -6.5; k = 0
while y < 5:
    x = -8 - (k % 3) * .6
    while x < 8: w = R.uniform(1.6, 2.6); a, b = max(x, -8), min(x + w, 8); (b - a > .1) and bx(a + .008, b - .008, y, y + .27, -.08, R.gauss(0, .004), 'parq', .012); x += w
    y += .28; k += 1
bx(-8, 8, -6.6, 5, -.3, -.08, 'joint')
def mur(w, h):
    bx(-w/2, w/2, 0, .2, 0, h, 'brique', .02); bx(-w/2, w/2, -.08, .02, 0, .2, 'wood', .02); bx(-w/2, w/2, -.2, .05, h - .3, h, 'wood', .04)
    for x in np.linspace(-w/2 + .12, w/2 - .12, 5): bx(x - .12, x + .12, -.16, .05, 0, h, 'wood', .03)
with G.at(0, 5, 0):
    mur(12.4, 5.4)
    # tableau noir couvert de calculs et du croquis d'une tour
    with G.at(3.6, -.06, 0):
        bx(-1.6, 1.6, -.06, 0, 1.4, 3.4, 'tableau', .01); bx(-1.7, 1.7, -.1, 0, 1.3, 1.4, 'wood', .02); bx(-1.7, 1.7, -.1, 0, 3.4, 3.5, 'wood', .02)
        for (a, b) in [((-.6, 1.6), (-.15, 3.1)), ((.3, 1.6), (-.15, 3.1)), ((-.45, 2.1), (.15, 2.1)), ((-.3, 2.6), (0, 2.6))]: line((a[0], -.08, a[1]), (b[0], -.08, b[1]), .012, 'craie', 4)
        for q in range(7): line((.6, -.08, 3.1 - q * .2), (.6 + R.uniform(.4, .8), -.08, 3.1 - q * .2), .008, 'craie', 4)
        for q in range(5): line((-1.4, -.08, 3.1 - q * .22), (-1.4 + R.uniform(.3, .6), -.08, 3.1 - q * .22), .008, 'craie', 4)
    # la grande bobine de Tesla
    with G.at(0, -1.6, 0):
        cyl(0, 0, 0, .85, .35, 'wood', 24); cyl(0, 0, .35, .55, .1, 'iron', 24); cyl(0, 0, .45, .34, 2.4, 'copper', 28)
        for q in range(26): lathe(0, 0, .5 + q * .09, [(.35, 0), (.35, .035)], 'brass', 24)
        line((0, 0, 2.85), (0, 0, 3.15), .05, 'iron'); lathe(0, 0, 3.15, [(.12, 0), (.62, .05), (.7, .17), (.62, .3), (.12, .34)], 'iron', 32)
        with G.grp('L1'):
            for a in range(7):
                t = a * 2 * pi / 7; P = [(.7 * math.cos(t), .7 * math.sin(t), 3.32)]
                for s in range(5): r = .9 + s * .28; P.append((r * math.cos(t + R.uniform(-.25, .25)), r * math.sin(t + R.uniform(-.25, .25)), 3.32 + R.uniform(-.35, .35) - s * .18))
                tube(P, .018, 'arc', 4, False)
            lamp_light(0, 0, 3.5, 'L1', 420, (.55, .7, 1), .3)
    S['block'].append((0, 3.4, 1.1))
    # établi et bocaux (dont un cassé)
    bx(-5.6, -1.6, -1.1, -.1, .85, .98, 'woodL', .03); [bx(x - .08, x + .08, y_ - .08, y_ + .08, 0, .85, 'wood', .02) for x in (-5.4, -1.8, -3.6) for y_ in (-1.0, -.2)]
    for q in range(6): x = -5.2 + q * .62; lathe(x, -.55, .98, [(.17, 0), (.18, .3), (.1, .38), (.1, .45)], 'glass', 16); (q % 2 == 0) and ball(x, -.55, 1.12, .09, 'bleu')
    for q in range(4): line((-5.4 + q * .9, -.4, .98), (-5 + q * .9, -.3, 1.6), .012, 'copper', 4)
    S['block'] += [(-5, 4.3, .9), (-4, 4.3, .9), (-3, 4.3, .9), (-2, 4.3, .9)]
for s in (-1, 1):
    with G.at(s * 6.6, .2, 0, rz=-s * 1.28):
        mur(10.5, 5.4)
        if s < 0:
            door(-1.6, 1.15, 2.4, 'woodB', 'wood', True); p = G.xf(np.array([[-1.6, -.7, 0]]))[0]; S['exits']['atelier'] = [p[0], p[1], 1.0]
            with G.grp('L2'): bx(1.0, 2.4, -.04, 0, 1.4, 2.9, 'bleu', .01)
            bx(.9, 2.5, -.1, 0, 1.3, 1.4, 'wood', .02); bx(.9, 2.5, -.1, 0, 2.9, 3.0, 'wood', .02); bx(1.65, 1.75, -.1, 0, 1.4, 2.9, 'wood', .01)
        else:
            # étagère de piles et de lampes
            bx(-2.6, .6, -.06, 0, 0, 3.0, 'wood', .03); [bx(x - .05, x + .05, -.55, 0, 0, 3.0, 'wood', .02) for x in (-2.6, .6)]
            for q in range(4):
                bx(-2.5, .5, -.53, -.1, .3 + q * .7, .35 + q * .7, 'woodL', .01)
                for i in range(6): cyl(-2.3 + i * .48, -.3, .35 + q * .7, .12, .3, R.choice(['copper', 'brass', 'iron']), 12)
            p = G.xf(np.array([[-1, -.4, 0], [.3, -.4, 0]])); S['block'] += [(q[0], q[1], .7) for q in p]
# ampoules suspendues
for x, y in ((-3, 1), (3, 1), (0, -2.5)):
    line((x, y, 5.4), (x, y, 4.2), .012, 'iron'); lathe(x, y, 4.05, [(.1, 0), (.08, .15)], 'brass', 12)
    with G.grp('L0'): ball(x, y, 3.95, .12, 'ampoule'); lamp_light(x, y, 3.8, 'L0', 120, (1, .78, .45), .15)
# indices : éclats de verre, gant noir, poêle aux lettres déchirées
for q in range(16): box(2.4 + R.uniform(-.7, .7), -1.6 + R.uniform(-.5, .5), .01, R.uniform(.06, .18), R.uniform(.05, .14), .012, 'glass', .002, rz=R.uniform(0, 3))
lathe(2.9, -1.3, 0, [(.18, 0), (.2, .25), (.12, .34)], 'glass', 14)
with G.at(-1.6, -2.6, 0, rz=.6): box(0, 0, .03, .26, .14, .05, 'black', .02); [box(.1 + q * .05, .07 + (q % 2) * .02, .03, .1, .04, .04, 'black', .015, rz=.3) for q in range(4)]; ball(-.05, 0, .06, .025, 'brass')
with G.at(-4.6, 3.4, 0):
    cyl(0, 0, 0, .4, 1.0, 'iron', 16); cyl(0, 0, 1.0, .1, 3.4, 'iron', 10)
    with G.grp('L0'): ball(0, -.35, .5, .16, 'feu')
    for q in range(5): box(R.uniform(-.6, .6), R.uniform(-.8, -.4), .01, .14, .1, .006, 'clothW', .002, rz=R.uniform(0, 3))
S['block'] += [(-4.6, 3.4, .5)]
M('tapisL', '#6a2a24', '#2e1a2a', scale=2.5, bump=.3, var=.4, rough=.9); bx(-3.0, 1.6, -4.4, -.6, 0, .02, 'tapisL', .01)
for q in range(3): tube([(0, 2.6, .02), (-1.0 - q*.6, .4, .03), (-2.4 - q*.5, 3.0, .03), (-3.2 - q*.4, 4.3, .03)], .035, 'black', 6)
crate(5.0, 2.6, 0, .7, .3); crate(5.3, 3.4, 0, .6, .7); crate(5.1, 3.0, .7, .5, .1); S['block'] += [(5.1, 2.9, .9)]
table(2.9, -3.6, 0, .6); S['block'].append((2.9, -3.6, .8)); chair(3.8, -3.3, rz=-1.6)
S['walk'] += [[(-4.2, -5.6, 0), (4.2, -5.6, 0), (5.6, 0, 0), (-5.6, 0, 0)], [(-5.6, 0, 0), (5.6, 0, 0), (5.9, 3.6, 0), (-5.9, 3.6, 0)]]
S['pts'].update(start=[-4.4, -1.0, 0], verre=[2.4, -1.6, 0], gant=[-1.6, -2.6, 0], lettre=[-4.4, 2.6, 0], bobine=[0, 2.4, 0])
bx(-10, 10, -8, 6, 5.4, 5.4+.25, 'wood', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x-.16, x+.16, -8, 6, 5.4-.32, 5.4, 'wood', .03)
go('labo', dict(pos=(0, -12.4, 4.4), look=(0, 1.8, 2.0), fov=40), ['L0', 'L1', 'L2'])
