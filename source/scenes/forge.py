from kit import *; from mon import *; from deco import *
# la serrurerie-forge de Boulon, sur la place du Moulin : forge rougeoyante, soufflet, enclume, tableau de clés, établi aux serrures démontées
reset(61); std(); lampmat(); mats(); S = G.sem
def cadenas(x, y, z, s=1, m='brass'):
    bx(x - .07 * s, x + .07 * s, y - .03 * s, y + .03 * s, z, z + .12 * s, m, .02 * s); tube([(x - .045 * s, y, z + .12 * s), (x - .045 * s, y, z + .2 * s), (x + .045 * s, y, z + .2 * s), (x + .045 * s, y, z + .12 * s)], .012 * s, 'iron', 6); ball(x, y - .032 * s, z + .06 * s, .015 * s, 'black')
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
M('dalle', '#8a6a48', '#5e4630', scale=1.4, bump=.4, var=.15, hue=.0, grain=(6, .5), rough=.6, dirt=('#2a2018', .7, .3)); M('platre', '#d8bc8e', '#b0946a', scale=1.2, bump=.3, var=.08, hue=.0, dirt=('#5a4430', .8, .4)); M('brique', '#9a4a36', '#6a2e22', scale=2.4, bump=.7, var=.2, hue=.0, dirt=('#2a1a18', .9, .45))
M('suie', '#2a2420', '#1a1612', scale=3, bump=.4, var=.2, rough=.9); M('cuirF', '#6a3a1c', '#4a2410', scale=4, bump=.5, var=.2, rough=.6)
Glow('braise', '#ff5a12', 22, .5, '#ffb030'); Glow('ampoule', '#ffc870', 7, .3, '#ffe0a0')
arealight(-1, -12, 9, 7, 460, (1, .72, .46), (0, 1, 0)); arealight(5, -3, 8, 4, 90, (1, .74, .52), (1, 1, 0)); arealight(2, 1, 5.2, 5, 140, (1, .8, .58), (2, 1, 0))
y = -7.4; kk = 0
while y < 5.6:
    x = -9 - (kk % 3) * .6
    while x < 9: w = R.uniform(1.6, 2.6); a, b_ = max(x, -9), min(x + w, 9); (b_ - a > .1) and bx(a + .008, b_ - .008, y, y + .3, -.08, R.gauss(0, .004), 'dalle', .012); x += w
    y += .31; kk += 1
bx(-10, 10, -8, 6, -.4, -.06, 'joint')
def mur(w, h):
    bx(-w/2, w/2, 0, .2, 0, h, 'platre', .02); bx(-w/2, w/2, -.08, .02, 0, 1.2, 'woodG', .02); bx(-w/2, w/2, -.12, .02, 1.2, 1.28, 'wood', .02)
    bx(-w/2, w/2, -.1, .02, 0, .16, 'wood', .02); bx(-w/2, w/2, -.22, .05, h-.34, h, 'wood', .04)
    for x in np.linspace(-w/2+.1, w/2-.1, 6): bx(x-.12, x+.12, -.16, .05, 0, h, 'wood', .03)
with G.at(0, 5.4, 0):
    mur(17, 5.4)
    bx(-.4, 4.8, -.3, -.18, 4.3, 4.95, 'woodG', .03); text('SERRURERIE BOULON', 2.2, -.32, 4.5, .44, 'brass')
    # la forge : foyer de briques, hotte, braises, soufflet de cuir
    with G.at(-4.2, -.1, 0):
        masonry(-1.9, 1.9, 0, 5.4, -.02, 'brique', .42, .2)
        bx(-1.5, 1.5, -1.6, 0, 0, .95, 'brique', .04); bx(-1.0, 1.0, -1.25, -.25, .95, 1.0, 'suie', .02)
        with G.grp('L0'): blobs([(R.uniform(-.8, .8), R.uniform(-1.15, -.35), 1.02+R.uniform(0, .08)) for _ in range(26)], .12, 'braise')
        lamp_light(0, -.8, 1.4, 'L0', 420, (1, .45, .15), .4)
        lathe(0, -.8, 2.4, [(1.6, 0), (.5, 1.4), (.45, 3.0)], 'iron', 4, smooth=False); bx(-.5, .5, -1.3, -.3, 3.8, 5.4, 'suie', .03)
        with G.at(1.9, -.9, .5, rz=.2): ball(0, 0, .25, .42, 'cuirF', (1.2, .7, .35)); bx(-.6, .6, -.25, .25, .1, .14, 'wood', .02); line((.5, 0, .3), (1.0, 0, .6), .04, 'wood')
    S['block'] += [(-5.4, 4.6, .9), (-4.2, 4.6, .9), (-3.0, 4.6, .9), (-2.3, 4.5, .5)]
    # le tableau des clés
    with G.at(2.2, -.1, 0):
        bx(-2.0, 2.0, -.08, 0, 1.6, 3.8, 'woodL', .03); bx(-2.1, 2.1, -.12, 0, 1.5, 1.6, 'wood', .02); bx(-2.1, 2.1, -.12, 0, 3.8, 3.9, 'wood', .02)
        for i in range(9):
            for j in range(4):
                x, z = -1.7+i*.42, 1.9+j*.5; line((x, -.1, z+.32), (x, -.16, z+.32), .012, 'iron', 4); m = R.choice(['brass', 'iron', 'copper', 'brass'])
                lathe(x, -.17, z+.25, [(.03, 0), (.07, 0), (.07, .02), (.03, .02)], m, 10); line((x, -.17, z+.2), (x, -.17, z), .015, m, 4); box(x+.03, -.17, z+.03, .05, .02, .04, m, .005)
    # outils suspendus
    for k, x in enumerate(np.linspace(5.0, 7.4, 6)): line((x, -.08, 3.4), (x, -.08, 2.4-.2*(k % 2)), .025, 'wood'); box(x, -.1, 2.35-.2*(k % 2), .2, .05, .12, 'iron', .01)
# enclume au centre, sur son billot
with G.at(-2.2, -1.2, 0):
    cyl(0, 0, 0, .45, .55, 'wood', 14); bx(-.25, .25, -.18, .18, .55, .75, 'iron', .02); bx(-.5, .38, -.22, .22, .75, .98, 'iron', .03); lathe(.38, 0, .86, [(.12, 0), (0, .45)], 'iron', 10) if False else box(.55, 0, .88, .35, .2, .14, 'iron', .03, ry=.2)
    line((-.2, .1, 1.0), (.25, .3, 1.02), .025, 'wood'); box(-.25, .08, 1.02, .16, .1, .09, 'iron', .02)
S['block'].append((-2.2, -1.2, .6))
# le comptoir de la boutique : machine à tailler les clés, sonnette, présentoir de cadenas
with G.at(1.4, .9, 0):
    bx(-2.0, 2.0, -.35, .35, 0, 1.0, 'woodG', .04); bx(-2.1, 2.1, -.42, .42, 1.0, 1.07, 'woodL', .02); [bx(x-.5, x+.5, -.39, -.35, .15, .85, 'wood', .03) for x in (-1.3, 0, 1.3)]
    with G.at(-1.1, 0, 1.07): bx(-.3, .3, -.2, .2, 0, .25, 'iron', .03); cyl(0, -.05, .32, .14, .05, 'brass', 20) if False else None; lathe(-.1, 0, .25, [(.12, 0), (.12, .04)], 'brass', 20); line((.1, 0, .25), (.25, -.15, .45), .02, 'iron')
    lathe(1.4, 0, 1.07, [(.08, 0), (.08, .02), (.05, .06), (0, .08)], 'brass', 14)
    for q in range(6): xx = -.2+q*.25; lathe(xx, .05, 1.07, [(.06, 0), (.07, .02), (.07, .12), (.06, .14)], R.choice(['iron', 'brass', 'copper']), 10); tube([(xx-.045, .05, 1.21), (xx-.045, .05, 1.3), (xx+.045, .05, 1.3), (xx+.045, .05, 1.21)], .012, 'iron', 6)
S['block'] += [(x, .9, .6) for x in np.arange(-.5, 3.5, .5)]
# établi aux serrures démontées
with G.at(4.6, 2.6, 0):
    bx(-1.6, 1.6, -.5, .5, .85, .98, 'woodL', .03); [bx(x-.07, x+.07, y_-.07, y_+.07, 0, .85, 'wood', .02) for x in (-1.5, 1.5) for y_ in (-.4, .4)]
    for q in range(9): box(R.uniform(-1.4, 1.4), R.uniform(-.35, .35), 1.02, R.uniform(.12, .3), R.uniform(.1, .2), R.uniform(.05, .15), R.choice(['brass', 'iron', 'copper']), .02, rz=R.uniform(0, 3))
    bx(-1.5, -1.0, -.3, .3, .98, 1.4, 'iron', .03); line((-1.25, 0, 1.4), (-1.25, 0, 1.6), .03, 'iron')
S['block'] += [(3.4, 2.6, .7), (4.6, 2.6, .7), (5.8, 2.6, .7)]
for s in (-1, 1):
    with G.at(s*8.4, 0, 0, rz=-s*pi/2):
        mur(12.4, 5.4)
        if s < 0:
            door(-.6, 1.15, 2.4, 'woodB', 'wood', True); p = G.xf(np.array([[-.6, -.7, 0]]))[0]; S['exits']['butte'] = [p[0], p[1], 1.0]
            # la vitrine de la devanture, vue de l'intérieur : grande baie vitrée, présentoir de clés et de cadenas, la rue de nuit derrière
            M('rueNuit', '#22305a', '#121a36', scale=2, bump=0, var=.3); bx(1.2, 4.6, .0, .06, .75, 3.15, 'rueNuit', .005)
            for (xx, zz, r_) in ((1.8, 2.6, .25), (3.9, 2.2, .3), (2.9, 1.4, .18)): ball(xx, .02, zz, r_, 'ampoule', (1, .2, 1))
            bx(1.1, 4.7, -.12, .02, .65, .78, 'woodG', .02); bx(1.1, 4.7, -.12, .02, 3.12, 3.3, 'woodG', .02); [bx(x - .06, x + .06, -.12, .02, .75, 3.15, 'woodG', .01) for x in (1.14, 2.32, 3.48, 4.66)]
            bx(1.2, 4.6, -.04, -.02, .78, 3.12, 'glass', .002); bx(1.2, 4.6, -.08, -.05, 1.95, 2.0, 'woodG', .005)
            bx(1.15, 4.65, -.55, -.08, .62, .7, 'woodL', .02)
            for q in range(9): cadenas(1.4 + q * .38, -.3, .7, 1.2, R.choice(['brass', 'iron', 'copper', 'dore']))
            for q in range(7): xx = 1.5 + q * .48; line((xx, -.12, 1.95), (xx, -.12, 1.75), .006, 'iron', 3); C_ = [(xx + .05 * math.cos(t), -.12, 1.7 + .05 * math.sin(t)) for t in np.linspace(0, 2 * pi, 13)]; tube(C_, .012, 'dore', 5); box(xx, -.12, 1.52, .025, .02, .28, 'dore', .005)
            lamp_light(2.9, -.5, 2.9, None, 45, (1, .74, .42), .1)
        else:
            for k in range(3): barrel(-2.4+k*.8, -.5, 0); 
            p = G.xf(np.array([[-2.4, -.5, 0], [-1.6, -.5, 0], [-.8, -.5, 0]])); S['block'] += [(q[0], q[1], .5) for q in p]
crate(6.6, -4.6, 0, .7, .3); crate(7.2, -4.0, 0, .6, .8); S['block'] += [(6.8, -4.3, .7)]
bx(-10, 10, -8, 6, 5.4, 5.65, 'wood', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x-.16, x+.16, -8, 6, 5.08, 5.4, 'wood', .03)
for x, y_, n in ((-1.2, -1.4, 'L1'), (2.6, .6, 'L2')):
    line((x, y_, 5.4), (x, y_, 4.0), .012, 'iron'); lathe(x, y_, 3.85, [(.05, 0), (.35, .15), (.05, .2)], 'iron', 14)
    with G.grp(n): ball(x, y_, 3.82, .12, 'ampoule')
    lamp_light(x, y_, 3.7, n, 520, (1, .76, .48), .2)
# meule, seau d'eau, râtelier de barres de fer, chaînes, coffre-fort entrouvert
with G.at(-6.4, -3.6, 0):
    bx(-.5, .5, -.2, .2, 0, .7, 'wood', .02); cyl(0, -.25, .95, .45, .18, 'stoneD', 24) if False else None
    with G.at(0, 0, .95, rx=pi/2): cyl(0, 0, -.09, .48, .18, 'stoneD', 28)
    line((.0, -.3, .95), (.0, .3, .95), .04, 'iron'); line((0, .3, .95), (.3, .5, .7), .03, 'iron')
S['block'].append((-6.4, -3.6, .6))
lathe(-3.6, -4.8, 0, [(.28, 0), (.32, .5), (.33, .52)], 'wood', 16); cyl(-3.6, -4.8, .4, .29, .1, 'water' if False else 'iron', 16); S['block'].append((-3.6, -4.8, .4))
with G.at(7.0, -1.2, 0):
    bx(-.1, .1, -.5, .5, 0, 1.6, 'wood', .02); bx(-.6, .1, -.5, -.4, 0, .1, 'wood', .02); bx(-.6, .1, .4, .5, 0, .1, 'wood', .02)
    for k in range(7): line((-.5, -.42+k*.14, .05), (-.05, -.42+k*.14, 1.5), .025, 'iron', 5)
S['block'].append((6.8, -1.2, .6))
for x in (-.6, 1.2): tube([(x, 4.9, 5.4), (x+.2, 4.6, 4.2), (x+.5, 4.9, 3.2)], .03, 'iron', 4)
with G.at(6.6, 3.8, 0): bx(-.55, .55, -.5, .5, 0, 1.2, 'iron', .06); bx(-.45, .45, -.52, -.48, .1, 1.1, 'fer' if False else 'stoneD', .02); lathe(.2, -.56, .65, [(.12, 0), (.12, .04)], 'brass', 16)
S['block'].append((6.6, 3.8, .7))

# ---- la touche de magie : grande clé dorée suspendue, présentoirs de cadenas, appliques, bougies, guirlande, rideau
def grandecle(x, y, z, k=1):
    C = [(x - .55 * k + .26 * k * math.cos(t), y, z + .26 * k * math.sin(t)) for t in np.linspace(0, 2 * pi, 33)]; tube(C, .07 * k, 'dore', 10)
    C2 = [(x - .55 * k + .12 * k * math.cos(t), y, z + .12 * k * math.sin(t)) for t in np.linspace(0, 2 * pi, 25)]; tube(C2, .035 * k, 'dore', 8)
    box(x + .15 * k, y, z, 1.1 * k, .1 * k, .12 * k, 'dore', .02); box(x + .55 * k, y, z - .14 * k, .12 * k, .1 * k, .3 * k, 'dore', .02); box(x + .35 * k, y, z - .1 * k, .1 * k, .1 * k, .2 * k, 'dore', .02)
    for xx in (x - .7 * k, x + .5 * k): line((xx, y, z + .2 * k), (xx, y, 5.4), .012, 'iron')
grandecle(1.7, .2, 3.25, 1.7)
with G.at(0, 5.4, 0):
    for x in (-1.25, 4.6): applique(x, 3.5, -.12, 70)
    guirlande_int((-7.6, -.6, 5.0), (7.6, -.6, 5.0), 24, .5, 3)
    bx(5.15, 7.45, -.1, 0, 3.75, 4.55, 'woodR', .03); bx(5.2, 7.4, -.13, -.09, 3.8, 4.5, 'dore', .01); text('MAÎTRE SERRURIER', 6.3, -.15, 4.22, .2, 'black'); text('depuis 1852', 6.3, -.15, 3.92, .15, 'black')
    for k, x in enumerate((-7.1, -6.6)):
        lathe(x, -.15, 3.6 - k * .3, [(.0, -.02), (.16, -.02), (.16, .02), (0, .02)], 'iron', 20)
        for q in range(7): a = q * .5 - 1.5; line((x + .14 * math.sin(a), -.16, 3.6 - k * .3 - .14 * math.cos(a)), (x + .4 * math.sin(a), -.18, 3.6 - k * .3 - .4 * math.cos(a)), .014, R.choice(['brass', 'iron', 'copper']), 4)
with G.at(-8.4, 0, 0, rz=pi / 2):
    applique(-2.2, 2.6, -.12, 45); applique(4.4, 2.6, -.12, 45)
with G.at(8.4, 0, 0, rz=-pi / 2):
    etagere(-.2, 2.4, 1.25, 4, .52, 0, .3, 'boite', 7)
    for k in range(4):
        for q in range(6): cadenas(.0 + q * .4, -.15, 1.33 + k * .52, 1.1, R.choice(['brass', 'iron', 'copper', 'dore']))
    applique(3.4, 2.9, -.12, 50)
for x in (.4, 2.4): bougie(x, .75, 1.07, .14, 7)
lathe(4.0, 2.4, .98, [(.08, 0), (.1, .05), (.08, .3), (.12, .34), (.05, .4)], 'iron', 10); lamp_light(4.0, 2.4, 1.2, None, 25, (1, .66, .32), .08)
tapis(1.4, -1.0, 3.2, 1.6, 'velours', 'dore', 'clothW')
S['walk'] += [[(-7.6, -6.6, 0), (7.6, -6.6, 0), (7.6, 4.4, 0), (-7.6, 4.4, 0)]]
S['pts'].update(start=[-7.0, -.6, 0], boulon=[1.4, 1.9, 0], enclume=[-2.2, -1.2, 0], forge=[-4.2, 3.6, 0])
go('forge', dict(pos=(0, -12.8, 4.5), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1', 'L2'], fog=('#c8843e', 11, 24, .15))
