from kit import *; from deco import *
# le laboratoire secret de Tesla, dans l'arrière-boutique de l'horloger : grande bobine, établi, éclats de verre, tableau noir
reset(71); std(); lampmat(); mats()
S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
M('parq', '#7a5032', '#5a3820', scale=1.5, bump=.5, var=.12, hue=.0, grain=(6, .6), rough=.5); M('brique', '#9a4a36', '#6a2e22', scale=2.4, bump=.7, var=.25, dirt=('#2a1a18', .9, .4))
M('tableau', '#1e2a24', '#141c18', scale=3, bump=.2, var=.1); M('craie', '#e8e6dc', rough=.9, bump=0, var=0)
Glow('arc', '#9ac8ff', 14, .3, '#d8b8ff'); Glow('ampoule', '#ffc870', 7, .3, '#ffe0a0'); Glow('bleu', '#5aa0ff', 5, .3); Glow('feu', '#ff7a1c', 9, .4, '#ffc04a')
arealight(-1, -12, 9, 6, 240, (1, .7, .45), (0, 1, 0)); arealight(4, -4, 8, 4, 70, (.55, .62, 1), (0, 1, 0))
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
    with G.at(2.25, -.06, 0):
        bx(-1.05, 1.05, -.06, 0, 1.4, 3.4, 'tableau', .01); bx(-1.15, 1.15, -.1, 0, 1.3, 1.4, 'wood', .02); bx(-1.15, 1.15, -.1, 0, 3.4, 3.5, 'wood', .02)
        for (a, b) in [((-.6, 1.6), (-.15, 3.1)), ((.3, 1.6), (-.15, 3.1)), ((-.45, 2.1), (.15, 2.1)), ((-.3, 2.6), (0, 2.6))]: line((a[0], -.08, a[1]), (b[0], -.08, b[1]), .012, 'craie', 4)
        for q in range(7): line((.4, -.08, 3.1 - q * .2), (.4 + R.uniform(.3, .55), -.08, 3.1 - q * .2), .008, 'craie', 4)
        for q in range(5): line((-.98, -.08, 3.1 - q * .22), (-.98 + R.uniform(.2, .35), -.08, 3.1 - q * .22), .008, 'craie', 4)
    # la grande bobine de Tesla
    with G.at(0, -1.6, 0):
        cyl(0, 0, 0, .85, .35, 'wood', 24); cyl(0, 0, .35, .55, .1, 'iron', 24); cyl(0, 0, .45, .34, 2.4, 'copper', 28)
        for q in range(26): lathe(0, 0, .5 + q * .09, [(.35, 0), (.35, .035)], 'brass', 24)
        line((0, 0, 2.85), (0, 0, 3.15), .05, 'iron'); lathe(0, 0, 3.15, [(.12, 0), (.62, .05), (.7, .17), (.62, .3), (.12, .34)], 'iron', 32)
        with G.grp('L1'):
            lamp_light(0, 0, 3.5, 'L1', 520, (.4, .62, 1), .3); ball(0, 0, 3.5, .1, 'bleu')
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
with G.at(-4.7, 1.4, 0, rz=-.5):
    for sx in (-1, 1):
        for sy in (-1, 1): tube([(sx*.32, sy*.26, 0), (sx*.36, sy*.3, .12), (sx*.3, sy*.24, .26)], .035, 'iron', 6)
    bx(-.45, .45, -.38, .38, .26, 1.2, 'black', .06); bx(-.5, .5, -.43, .43, 1.2, 1.28, 'iron', .03); bx(-.5, .5, -.43, .43, .22, .28, 'iron', .03)
    for q in range(5): bx(-.46, .46, -.39+q*.19, -.37+q*.19, .3, 1.18, 'iron', .005) if False else bx(-.47, .47, -.4, .4, .4+q*.16, .42+q*.16, 'iron', .004)
    bx(-.3, .3, -.42, -.38, .42, .98, 'iron', .02); lathe(.22, -.45, .72, [(.03, 0), (.03, .06)], 'brass', 8)
    with G.grp('L0'): bx(-.22, .22, -.44, -.41, .5, .9, 'feu', .01); ball(0, -.2, .55, .24, 'feu', (1.4, .8, .5))
    lamp_light(0, -.8, .75, 'L0', 160, (1, .45, .15), .3)
    lathe(0, 0, 1.28, [(.14, 0), (.12, .2)], 'iron', 12); line((0, 0, 1.4), (0, 0, 3.6), .11, 'iron', 12); tube([(0, 0, 3.6), (0, .3, 3.9), (0, 1.4, 3.95)], .11, 'iron', 12)
    lathe(.0, 0, 1.28, [(.18, 0), (.18, .02)], 'brass', 16)
    for q in range(7): box(R.uniform(-.7, .7), R.uniform(-1.1, -.55), .01, .16, .12, .006, 'clothW' if q % 2 else 'paper', .002, rz=R.uniform(0, 3))
    for q in range(4): ball(R.uniform(-.6, .6), R.uniform(-1.0, -.6), .01, .07, 'black', (1.3, 1, .15))
    bx(.6, .95, -.2, .2, 0, .45, 'wood', .02); [line((.62+q*.08, -.18, .45), (.62+q*.08, .18, .5), .04, 'bark', 6) for q in range(4)]
S['block'] += [(-4.7, 1.4, .55)]
M('tapisL', '#6a2a24', '#2e1a2a', scale=2.5, bump=.3, var=.4, rough=.9); bx(-3.0, 1.6, -4.4, -.6, 0, .02, 'tapisL', .01)
for q in range(3): tube([(0, 2.6, .02), (-1.0 - q*.6, .4, .03), (-2.4 - q*.5, 3.0, .03), (-3.2 - q*.4, 4.3, .03)], .035, 'black', 6)
crate(5.0, 2.6, 0, .7, .3); crate(5.3, 3.4, 0, .6, .7); crate(5.1, 3.0, .7, .5, .1); S['block'] += [(5.1, 2.9, .9)]
M('drap', '#e8e2d2', '#c8bea8', scale=3, bump=.2, var=.1, rough=.8); M('couv', '#3a4a7a', '#24305a', scale=3, bump=.4, var=.2, rough=.9)
with G.at(4.9, -2.2, 0):
    for sx in (-.55, .55):
        line((sx, -1.15, 0), (sx, -1.15, .8), .03, 'iron'); line((sx, 1.05, 0), (sx, 1.05, 1.15), .03, 'iron')
    for zz in (.55, .8): line((-.55, -1.15, zz), (.55, -1.15, zz), .025, 'iron')
    for zz in (.6, .9, 1.15): line((-.55, 1.05, zz), (.55, 1.05, zz), .025, 'iron')
    for q in range(5): line((-.4+q*.2, 1.05, .45), (-.4+q*.2, 1.05, 1.15), .015, 'brass')
    bx(-.52, .52, -1.12, 1.02, .35, .45, 'iron', .01); bx(-.5, .5, -1.1, 1.0, .45, .6, 'drap', .06); ball(0, .7, .66, .22, 'drap', (1.6, .8, .4))
    box(.05, -.35, .64, 1.08, 1.3, .08, 'couv', .04, rz=.08); box(.5, -.2, .45, .06, 1.1, .3, 'couv', .02)
S['block'] += [(4.9, -3.0, .6), (4.9, -2.2, .6), (4.9, -1.4, .6)]
with G.at(2.4, -4.3, 0):
    bx(-.9, .9, -.4, .4, .76, .82, 'woodR', .02); bx(-.88, -.5, -.38, .38, 0, .76, 'woodR', .02); bx(.5, .88, -.38, .38, 0, .76, 'woodR', .02)
    for q in range(3): bx(.52, .86, -.4, -.36, .1+q*.22, .28+q*.22, 'wood', .01); ball(.69, -.42, .19+q*.22, .02, 'brass')
    for q in range(6): box(R.uniform(-.6, .3), R.uniform(-.25, .25), .83+q*.004, .3, .22, .004, 'paper', .001, rz=R.uniform(-.5, .5))
    lathe(-.55, .15, .82, [(.1, 0), (.08, .05), (.03, .1), (.03, .25), (.09, .3), (.08, .42), (.04, .48)], 'brass', 14)
    with G.grp('L2'): ball(-.55, .15, 1.18, .07, 'ampoule')
    lamp_light(-.55, .15, 1.2, 'L2', 50, (1, .75, .45), .1); line((.3, .1, .83), (.45, -.05, .86), .006, 'black', 4); lathe(.55, .2, .82, [(.04, 0), (.04, .05)], 'black', 8)
    chair(0, .65, rz=pi)
S['block'] += [(1.8, -4.3, .6), (3.0, -4.3, .6)]
with G.at(-5.4, -3.0, 0, rz=.3): bx(-.5, .5, -.3, .3, 0, .5, 'woodR', .05); bx(-.52, .52, -.32, .32, .45, .52, 'iron', .02); [bx(x-.04, x+.04, -.33, .33, 0, .52, 'brass', .01) for x in (-.3, .3)]
S['block'].append((-5.4, -3.0, .5))

# la porte du fond, forcée par les hommes du gaz : entrouverte, serrure arrachée, éclats de bois au sol
with G.at(0, 5, 0):
  with G.at(4.35, 0, 0):
        bx(-.62, .62, -.12, .02, 2.45, 2.6, 'wood', .02); [bx(x - .07, x + .07, -.12, .02, 0, 2.6, 'wood', .02) for x in (-.62, .62)]
        bx(-.55, .55, -.01, .06, 0, 2.45, 'black', .005)
        with G.at(-.55, -.02, 0, rz=-.62):
            bx(0, 1.08, -.06, 0, .02, 2.42, 'woodB', .02); [bx(.12, .96, -.08, -.06, z0, z0 + .9, 'wood', .02) for z0 in (.2, 1.35)]
            bx(.9, 1.0, -.09, -.06, 1.0, 1.2, 'iron', .01); line((.95, -.1, 1.1), (1.02, -.16, .95), .01, 'iron', 4)
        for q in range(7): box(.3 + R.uniform(-.3, .4), -.5 + R.uniform(-.4, .3), .01, R.uniform(.05, .16), .03, .02, 'woodL', .003, rz=R.uniform(0, 3))
        lathe(.62, -.04, 1.1, [(.04, 0), (.04, .1)], 'brass', 8)
# ---- la chambre d'un inventeur : bocaux et appareils sur les étagères, schémas encadrés, guirlande d'ampoules d'Edison, bougies, tapis
with G.at(0, 5, 0):
    applique(-5.6, 2.7, -.12, 45)
    cadre(-2.2, 3.3, 1.0, .7, 'plan', -.08); cadre(-1.0, 3.9, .7, .45, 'plan', -.08)
    guirlande_int((-6.2, -.5, 5.0), (6.2, -.5, 5.0), 18, .6, 4)
with G.at(-6.6, .2, 0, rz=1.28):
    etagere(2.45, 4.4, 1.3, 4, .55, 0, .3, 'bocal', 17); applique(-.3, 2.6, -.12, 40)
with G.at(6.6, .2, 0, rz=-1.28):
    cadre(-3.0, 2.6, .7, .9, 'plan', -.08); applique(-1.6, 2.7, -.12, 40)
for k in range(5): box(3.4, 3.9 - k * .02, .05 + k * .08, .4, .3, .075, 'book', .01, rz=R.uniform(-.4, .4))
tapis(-.6, -.9, 4.2, 2.6, 'veloursV', 'dore', 'clothW', .05)
suspendue(4.6, 1.0, 3.6, 5.4)
S['walk'] += [[(-4.2, -5.6, 0), (4.2, -5.6, 0), (5.6, 0, 0), (-5.6, 0, 0)], [(-5.6, 0, 0), (5.6, 0, 0), (5.9, 3.6, 0), (-5.9, 3.6, 0)]]
S['pts'].update(start=[-4.4, -1.0, 0], verre=[2.4, -1.6, 0], gant=[-1.6, -2.6, 0], lettre=[-4.2, .6, 0], bobine=[0, 2.4, 0])
bx(-10, 10, -8, 6, 5.4, 5.4+.25, 'wood', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x-.16, x+.16, -8, 6, 5.4-.32, 5.4, 'wood', .03)
go('labo', dict(pos=(0, -12.4, 4.4), look=(0, 1.8, 2.0), fov=40), ['L0', 'L1', 'L2'], fog=('#b07a4a', 11, 24, .14))
