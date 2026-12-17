from kit import *; from deco import *
reset(61); std(); lampmat(); mats()
S = G.sem
sky('#2a3a70', '#8a5a7a', '#c07a5a', strength=.03, clouds=('#000000', 0))
M('parq', '#9a6236', '#633a1f', scale=1.5, bump=.4, var=.3, grain=(6, .6), rough=.42); M('mur', '#b0614a', '#8a4438', scale=1.1, bump=.4, dirt=('#5a2c28', .7, .35), var=.04); M('tapis', '#a3302f', '#7a1f2a', scale=6, bump=.4, var=.05)
Glow('feu', '#ff7a1c', 9, .4, '#ffc04a')
arealight(-1, -12, 9, 6, 300, (1, .7, .45), (0, 1, 0)); arealight(5, -3, 8, 4, 60, (1, .72, .5), (1, 1, 0))
# floor
y = -6.5; k = 0
while y < 5: 
    x = -8-(k % 3)*.6
    while x < 8: w = R.uniform(1.6, 2.6); a, b = max(x, -8), min(x+w, 8); (b-a > .1) and bx(a+.008, b-.008, y, y+.27, -.08, R.gauss(0, .004), 'parq', .012); x += w
    y += .28; k += 1
bx(-8, 8, -6.6, 5, -.3, -.08, 'joint')

def gear(x, z, r, n, m='brass', y=-.1, t=.09):
    an = np.linspace(0, 2*pi, 29)
    for a, b in zip(an[:-1], an[1:]): plate([(x+r*.74*math.cos(a), z+r*.74*math.sin(a)), (x+r*math.cos(a), z+r*math.sin(a)), (x+r*math.cos(b), z+r*math.sin(b)), (x+r*.74*math.cos(b), z+r*.74*math.sin(b))], y-t/2, y+t/2, m)
    for q in range(n): a = q*2*pi/n; box(x+(r+.04)*math.cos(a), y, z+(r+.04)*math.sin(a), .12, t, r*3.0/n, m, .01, ry=-a)
    for q in range(5): a = q*2*pi/5; box(x+r*.4*math.cos(a), y, z+r*.4*math.sin(a), r*.75, t*.6, .07, m, .01, ry=-a)
    ball(x, y, z, r*.16, m)
def clock(x, z, r, rim='brass', y=-.08, kind=0):
    f = lambda q: [(x+q*math.cos(a), z+q*math.sin(a)) for a in np.linspace(0, 2*pi, 25)[:-1]]
    if kind == 1: bx(x-r*1.25, x+r*1.25, y-.14, 0, z-r*3.1, z+r*1.25, 'wood', .03); plate([(x-r*1.5, z+r*1.2), (x+r*1.5, z+r*1.2), (x, z+r*2.1)], y-.18, 0, 'woodL'); bx(x-r*.85, x+r*.85, y-.16, y-.13, z-r*2.9, z-r*1.2, 'black', .01); line((x, y-.18, z-r*1.1), (x+.05, y-.18, z-r*2.2), .012, 'brass'); ball(x+.05, y-.19, z-r*2.3, r*.3, 'brass', (1, .4, 1)); y -= .14
    if kind == 2: plate([(x-r*1.4, z-r*1.3), (x+r*1.4, z-r*1.3), (x+r*1.5, z+r*.9), (x, z+r*2.2), (x-r*1.5, z+r*.9)], y-.12, 0, 'woodL'); [line((x+s*r*.5, y-.05, z-r*1.3), (x+s*r*.5, y-.05, z-r*R.uniform(2.6, 3.6)), .008, 'brass', 4) for s in (-1, 1)]; y -= .12
    plate(f(r*1.12), y-.06, 0, rim); plate(f(r*.95), y-.08, y, 'clothW'); 
    for q in range(12): a = q*pi/6; box(x+r*.78*math.sin(a), y-.085, z+r*.78*math.cos(a), r*.06, .01, r*.2, 'iron', .002, ry=a)
    a, b = R.uniform(0, 6), R.uniform(0, 6); box(x+r*.22*math.sin(a), y-.09, z+r*.22*math.cos(a), r*.09, .012, r*.5, 'iron', .004, ry=a); box(x+r*.3*math.sin(b), y-.1, z+r*.3*math.cos(b), r*.06, .012, r*.72, 'iron', .004, ry=b)
def wall(w, h, ops=()):
    bx(-w/2, w/2, 0, .2, 0, h, 'mur', .02); bx(-w/2, w/2, -.07, .02, 0, 1.05, 'woodL', .02); bx(-w/2, w/2, -.11, .02, 1.05, 1.15, 'wood', .02); bx(-w/2, w/2, -.1, .02, 0, .18, 'wood', .02)
    boxes([(x, -.085, .62) for x in np.arange(-w/2+.35, w/2, .7)], (.56, .05, .72), 'woodL', .03)
    for x in np.linspace(-w/2+.12, w/2-.12, 5): bx(x-.12, x+.12, -.16, .05, 0, h, 'wood', .03)
    bx(-w/2, w/2, -.2, .05, h-.3, h, 'wood', .04)
# back wall
with G.at(0, 5, 0):
    wall(12.4, 5.4)
    # fireplace
    with G.at(-3.2, -.1, 0):
        bx(-1.25, 1.25, -.55, .1, 0, 1.75, 'stone', .05); bx(-.8, .8, -.58, -.5, .12, 1.25, 'black', .0); bx(-1.5, 1.5, -.75, .1, 1.75, 1.95, 'wood', .04); bx(-.95, .95, -.45, .1, 1.95, 5.2, 'stone', .06)
        ring(1.6, 1.35, .2, -.66, -.5, 'stoneD', 0, 0, n=9); bx(-1.4, 1.4, -1.3, -.5, 0, .1, 'stoneD', .04)
        for q in range(4): tube([(-.5+q*.1, -.75, .2+.09*(q % 2)), (.4+q*.05, -.68, .22+.1*(q % 2))], .08, 'bark', 8)
        with G.grp('L0'): blobs([(R.uniform(-.4, .4), -.75, .34+R.uniform(0, .12)) for _ in range(14)], .13, 'feu')
        lamp_light(0, -1.0, .75, 'L0', 190, (1, .5, .18), .3); clock(0, 2.9, .5, 'brass', -.5, 0); lathe(-1.1, -.4, 1.95, [(.1, 0), (.12, .2), (.05, .3), (.07, .4)], 'copper', 12); lathe(1.1, -.4, 1.95, [(.08, 0), (.1, .1), (.04, .25), (.1, .3)], 'brass', 12)
    S['block'].append((-3.2, 4.2, 1.4))
    for a in ((.2, 3.6, .55, 'brass', -.08, 0), (1.65, 2.9, .28, 'copper', -.08, 2), (2.5, 3.9, .36, 'brass', -.08, 1), (3.5, 3.1, .42, 'woodR', -.08, 0), (4.6, 4.1, .34, 'brass', -.08, 2), (-5.2, 3.9, .4, 'brass', -.08, 1), (-1.45, 4.3, .25, 'copper', -.08, 0), (1.3, 4.4, .24, 'brass', -.08, 0), (-.9, 2.5, .24, 'brass', -.08, 2), (4.9, 2.6, .25, 'copper', -.08, 0)): clock(*a)
    # work bench
    bx(.2, 5.0, -1.2, -.1, .85, .98, 'woodL', .03); [bx(x-.08, x+.08, y_-.08, y_+.08, 0, .85, 'wood', .02) for x in (.35, 4.85, 2.6) for y_ in (-1.1, -.2)]; bx(.4, 4.8, -1.1, -.2, .22, .3, 'wood', .02)
    with G.at(0, -.45, 0): gear(1.2, 1.5, .42, 14, 'brass', 0); gear(1.92, 1.3, .26, 10, 'copper', .02)
    for q in range(26): x, yy = R.uniform(.4, 4.8), R.uniform(-1.1, -.3); lathe(x, yy, .98, [(R.uniform(.03, .1), 0), (.04, R.uniform(.02, .08))], R.choice(['brass', 'copper', 'iron']), 12)
    lathe(3.4, -.6, .98, [(.16, 0), (.14, .05), (.03, .1), (.03, .5), (.06, .52)], 'brass', 12); lathe(3.4, -.6, 1.48, [(.2, 0), (.12, .2), (.04, .24)], 'woodG', 14); lamp_light(3.4, -.65, 1.5, None, 22)
    for q in range(5): box(4.4, -.65, 1.03+q*.075, .42, .3, .065, 'book', .01, rz=R.uniform(-.3, .3))
    S['block'] += [(1, 4.3, .9), (2, 4.3, .9), (3, 4.3, .9), (4, 4.3, .9), (4.8, 4.3, .9)]
for s in (-1, 1):
    with G.at(s*6.6, .2, 0, rz=-s*1.28):
        wall(10.5, 5.4)
        if s < 0:
            # door to the square + window
            door(-1.6, 1.15, 2.4, 'woodB', 'wood', True); p = G.xf(np.array([[-1.6, -.7, 0]]))[0]; S['exits']['butte'] = [p[0], p[1], 1.0]; window(1.6, 1.4, 1.1, 1.7, True, frame='wood', bar='wood', arched=True); clock(3.3, 3.2, .4, 'brass'); clock(-3.4, 3.0, .45, 'copper'); clock(.1, 3.7, .26); bx(.9, 2.3, -.9, -.1, 0, .5, 'woodR', .06); bx(.95, 2.25, -.85, -.15, .5, .62, 'clothR', .06); p = G.xf(np.array([[1.6, -.5, 0]]))[0]; S['block'].append((p[0], p[1], .85))
        else:
            # shelf with books, grandfather clock
            bx(-2.6, .6, -.5, 0, 0, 3.5, 'wood', .03)
            for q in range(5):
                bx(-2.5, .5, -.53, -.1, .25+q*.64, .3+q*.64, 'woodL', .01); bx(-2.5, .5, -.5, -.48, .3+q*.64, .85+q*.64, 'black', 0); x = -2.45
                while x < .35:
                    w = R.uniform(.05, .12); h = R.uniform(.3, .5)
                    if R.random() < .86: box(x+w/2, -.56, .3+q*.64+h/2, w-.008, .2, h, 'book', .01, ry=R.gauss(0, .04))
                    else: lathe(x+.1, -.56, .3+q*.64, [(.07, 0), (.09, .1), (.03, .25), (.05, .3)], R.choice(['brass', 'copper', 'pot']), 12); w = .2
                    x += w
            bx(1.5, 2.6, -.6, 0, 0, 2.6, 'wood', .05); bx(1.7, 2.4, -.64, -.55, .4, 1.7, 'black', .01); line((2.05, -.66, 1.6), (2.15, -.66, .8), .014, 'brass'); ball(2.16, -.67, .75, .13, 'brass', (1, .4, 1)); clock(2.05, 2.15, .38, 'brass', -.6); plate([(1.4, 2.6), (2.7, 2.6), (2.5, 2.95), (2.05, 3.2), (1.6, 2.95)], -.66, 0, 'woodL'); clock(3.7, 3.3, .42); clock(-3.4, 2.8, .4, 'brass', -.08, 1)
            p = G.xf(np.array([[-1, -.4, 0], [2, -.3, 0], [-2.2, -.4, 0], [.3, -.4, 0]])); S['block'] += [(q[0], q[1], .7) for q in p]
            # la porte de l'arrière-boutique, à serrure électrique (boîtier de cuivre, voyant bleu, câbles)
            door(-4.0, 1.05, 2.3, 'woodR', 'wood', False); bx(-3.58, -3.3, -.16, -.06, 1.0, 1.45, 'copper', .02); bx(-3.52, -3.36, -.18, -.15, 1.32, 1.4, 'iron', .01)
            Glow('voyant', '#5ab0ff', 14, .2, '#d8ecff')
            # la serrure électrique de Tesla : le boîtier brille d'un bleu vivant (groupe L1, éteint dans le jeu une fois la porte ouverte)
            with G.grp('L1'):
                ball(-3.44, -.18, 1.12, .05, 'voyant'); bx(-3.56, -3.32, -.165, -.155, 1.02, 1.04, 'voyant', .002); bx(-3.56, -3.32, -.165, -.155, 1.41, 1.43, 'voyant', .002)
                for q in range(3): ball(-3.5 + q * .06, -.17, 1.25, .014, 'voyant')
            lamp_light(-3.44, -.45, 1.2, 'L1', 60, (.35, .62, 1), .06)
            p = G.xf(np.array([[-3.44, -.2, 1.22]]))[0]; S['pts']['serrure'] = [p[0], p[1], p[2]]
            for q in range(3): tube([(-3.44+q*.05, -.12, 1.45), (-3.4+q*.05, -.1, 2.6), (-3.0+q*.1, -.08, 3.4)], .014, 'black', 4)
            p = G.xf(np.array([[-4.0, -.9, 0]]))[0]; S['pts']['porte'] = [p[0], p[1], 0]
# ceiling beams with hanging gears and lantern
for x in (-5, -1.7, 1.7, 5): box(x, 3.6, 5.5, .32, 3, .34, 'wood', .05)
with G.at(1.7, 2.4, 0): gear(-.1, 4.2, .8, 18, 'brass'); gear(1.35, 4.45, .55, 13, 'copper'); line((-.1, 0, 5.3), (-.1, 0, 4.2), .03, 'iron'); line((1.35, 0, 5.3), (1.35, 0, 4.4), .03, 'iron')
for x, y, n in ((-1.2, 1.4, None), ): line((x, y, 5.4), (x, y, 4.15), .015, 'iron'); lathe(x, y, 3.7, [(.1, 0), (.2, .32)], 'lampG', 6, False); lathe(x, y, 4.0, [(.28, 0), (.08, .2)], 'brass', 12); lamp_light(x, y, 3.8, None, 260)
# table, armchair, cat basket
table(2.9, -1.4, 0, .75); S['block'].append((2.9, -1.4, 1.0)); chair(3.9, -1.3, rz=-1.6); chair(2.3, -2.4, rz=2.6); lathe(2.8, -1.5, .78, [(.1, 0), (.16, .08), (.14, .2), (.05, .24), (.03, .3)], 'copper', 14); S['block'].append((3.9, -1.3, .4))
with G.at(-2.3, 2.55, 0, rz=pi + .45): bx(-.6, .6, -.5, .5, .15, .55, 'woodR', .12); bx(-.7, .7, .35, .62, .2, 1.4, 'clothR', .14); [bx(s*.68-.14, s*.68+.14, -.5, .5, .2, .85, 'clothR', .1) for s in (-1, 1)]; bx(-.5, .5, -.45, .35, .5, .68, 'clothR', .08)
S['block'].append((-2.3, 2.55, .85))
# le repose-pied capitonné, entre le fauteuil et le feu
with G.at(-2.75, 3.4, 0, rz=.45): [bx(x - .05, x + .05, y - .05, y + .05, 0, .16, 'woodR', .02) for x in (-.28, .28) for y in (-.2, .2)]; bx(-.36, .36, -.26, .26, .16, .36, 'clothR', .1); [ball(x, y, .37, .025, 'brass') for x in (-.18, 0, .18) for y in (-.1, .1)]
S['block'].append((-2.75, 3.4, .4)); crate(4.2, 3.9, 0, .6, .2, 'brass'); S['block'].append((4.2, 3.9, .6)); potplant(-5.6, 3.9, h=.8)

# ---- la touche de magie : appliques, bougies sur la cheminée, lustre, guirlande, vitrine de montres, horloge comtoise dorée
with G.at(0, 5, 0):
    for x in (-5.4, -1.3, 5.7): applique(x, 2.6, -.12, 60)
    for x in (-4.1, -3.7, -2.7, -2.3): bougie(x, -.45, 1.95, .14 + .05 * (x % 2), 6)
    cadre(-3.2, 2.35, .9, .55, 'toileA', -.5)
    guirlande_int((-6.0, -.4, 5.0), (6.0, -.4, 5.0), 22, .55, 3)
with G.at(-6.6, .2, 0, rz=1.28):
    rideau(1.6, 1.15, 1.6, 2.2)
    applique(-.2, 2.5, -.12, 45); applique(3.0, 2.5, -.12, 45)
    etagere(2.6, 4.6, 1.35, 3, .5, 0, .3, 'mix', 3)
with G.at(6.6, .2, 0, rz=-1.28):
    applique(-.95, 2.75, -.12, 40); applique(3.1, 2.6, -.12, 40)
chandelier(0, .3, 3.9, 8, .6, 30, None, 5.5)
suspendue(-4.6, -2.6, 3.7, 5.5)
tapis(0, -.7, 5.0, 3.4, 'velours', 'dore', 'clothW')
bougie(2.75, -1.35, .78, .14, 8); bougie(3.05, -1.5, .78, .1, 6)
# gramophone et piles de livres près de la bibliothèque, palmier en pot, échelle de bibliothèque
with G.at(5.1, -1.9, 0): bx(-.3, .3, -.25, .25, 0, .7, 'woodR', .03); bx(-.26, .26, -.22, .22, .7, .82, 'wood', .02); lathe(0, 0, .82, [(.18, 0), (.18, .02)], 'black', 18); tube([(.15, .05, .86), (.1, .05, 1.05), (-.05, .05, 1.2)], .025, 'dore', 6); lathe(-.2, .05, 1.2, [(.03, 0), (.12, .15), (.3, .38)], 'dore', 18, cap=False)
S['block'].append((5.1, -1.9, .6))
for k in range(6): box(-5.6 + (k % 2) * .05, -3.9, .05 + k * .07, .36, .26, .065, 'book', .01, rz=random.uniform(-.4, .4))
potplant(-5.9, -4.6, 0, .3, 'leaf', None, 1.6); S['block'].append((-5.9, -4.6, .5))
S['walk'] += [[(-4.2, -5.6, 0), (4.2, -5.6, 0), (5.6, 0, 0), (-5.6, 0, 0)], [(-5.6, 0, 0), (5.6, 0, 0), (5.9, 3.6, 0), (-5.9, 3.6, 0)]]
S['pts'].update(start=[-3.9, -.9, 0], mere=[1.6, 1.9, 0], coffre=[-4.6, 3.6, 0])
go('atelier', dict(pos=(0, -14.6, 7.6), look=(0, 1.0, 1.55), fov=31), ['L0', 'L1'], fog=('#c8843e', 13, 26, .16))
