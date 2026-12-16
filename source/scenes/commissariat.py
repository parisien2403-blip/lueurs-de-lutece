from kit import *; from mon import *
# le commissariat de la rue de Rivoli : comptoir du Sergent Médor, avis de recherche, grand plan de Paris,
# bureau de l'Inspecteur Truffe (lampe verte, tiroirs), cellule à barreaux, poêle, portemanteau
reset(83); std(); lampmat(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
M('carreau', '#b8a88a', '#8a7a5e', scale=2.5, bump=.2, var=.2, rough=.5, dirt=('#5a4a3a', .7, .3)); M('carreauN', '#3a3a46', '#24242c', scale=3, bump=.2, var=.1, rough=.5)
M('murB', '#5a6e8a', '#3e4e6a', scale=1.4, bump=.3, var=.1, dirt=('#2a2a3a', .8, .35)); M('murH', '#d8c8a8', '#b8a482', scale=1.2, bump=.3, var=.08, dirt=('#7a6a4e', .7, .35))
M('cuir', '#5a2e1a', '#3a1a0e', scale=4, bump=.5, var=.2, rough=.5); M('plan', '#e8d8b0', '#c8b48a', scale=2, bump=.05, var=.3, dirt=('#8a6a3a', .7, .4))
M('affiche', '#efe2c0', '#d4c098', scale=2, bump=.05, var=.2); M('vert', '#2e7a4a', '#1a4a2c', scale=3, bump=.1, var=.1, rough=.2)
Glow('ampoule', '#ffc870', 7, .3, '#ffe0a0'); Glow('bleuP', '#4a8aff', 9, .2); Glow('vertL', '#8aff9a', 5, .3); Glow('feu', '#ff7a1c', 9, .4, '#ffc04a')
arealight(-1, -12, 9, 7, 430, (1, .8, .6), (0, 1, 0)); arealight(5, -3, 8, 4, 140, (.55, .65, 1), (1, 1, 0))
# carrelage en damier usé
A, B = [], []
for i in range(-14, 14):
    for j in range(-12, 9): (A if (i+j) % 2 else B).append((i*.6+.3, j*.6+.3, -.04))
boxes(A, (.59, .59, .08), 'carreau', .008); boxes(B, (.59, .59, .08), 'carreauN', .008); bx(-9, 9, -7.4, 5.6, -.3, -.07, 'joint')
def mur(w, h):
    bx(-w/2, w/2, 0, .2, 0, h, 'murH', .02); bx(-w/2, w/2, -.06, .02, 0, 1.5, 'murB', .02); bx(-w/2, w/2, -.1, .02, 1.5, 1.58, 'wood', .02)
    bx(-w/2, w/2, -.1, .02, 0, .16, 'wood', .02); bx(-w/2, w/2, -.22, .05, h-.34, h, 'wood', .04)
with G.at(0, 5.2, 0):
    mur(17, 5.6)
    text('COMMISSARIAT DE POLICE', 0, -.24, 4.62, .46, 'brass')
    # grand plan de Paris, punaises rouges
    bx(-2.2, 2.2, -.1, .02, 1.9, 4.2, 'wood', .03); bx(-2.05, 2.05, -.13, -.08, 2.0, 4.1, 'plan', .01)
    tube([(-1.9, -.14, 3.2), (-.8, -.14, 3.4), (.2, -.14, 3.0), (1.1, -.14, 3.3), (1.9, -.14, 2.9)], .03, 'clothB', 6)
    for q in range(9): ball(R.uniform(-1.8, 1.8), -.15, R.uniform(2.2, 3.9), .04, 'clothR')
    # avis de recherche
    for x, z in ((-5.2, 2.6), (-4.0, 2.4), (-6.3, 2.3), (4.2, 2.5), (5.4, 2.7)):
        bx(x-.42, x+.42, -.1, -.08, z, z+1.1, 'affiche', .005); ball(x, -.11, z+.72, .11, 'wood', (1, .1, 1.15)); ball(x, -.11, z+.42, .2, 'wood', (1.2, .1, .8)); bx(x-.32, x+.32, -.11, -.1, z+.93, z+1.02, 'clothR', .002); bx(x-.28, x+.28, -.11, -.1, z+.1, z+.16, 'wood', .002)
    # horloge murale et lanterne bleue
    lathe(7.0, -.1, 3.6, [(.4, 0), (.4, .06)], 'woodR', 24); plate([(.33*math.cos(a)+7.0, 3.6+.33*math.sin(a)) for a in np.linspace(0, 2*pi, 25)[:-1]], -.18, -.12, 'clothW')
# murs latéraux : porte côté rue, cellule côté droit
for s in (-1, 1):
    with G.at(s*8.4, 0, 0, rz=-s*pi/2):
        mur(12.4, 5.6)
        if s < 0:
            door(-.4, 1.2, 2.5, 'woodR', 'wood', True); p = G.xf(np.array([[-.4, -.7, 0]]))[0]; S['exits']['rivoli'] = [p[0], p[1], 1.0]
            for x in (2.2, 4.2): window(x, 1.4, .9, 1.6, 'win', 'wood', 'woodL', None, True)
# cellule à barreaux dans le coin droit
with G.at(6.4, 1.6, 0):
    for q in np.linspace(-1.8, 1.8, 13): line((q, -1.4, 0), (q, -1.4, 3.0), .03, 'iron')
    bx(-1.9, 1.9, -1.46, -1.34, 2.9, 3.05, 'iron', .01); bx(-1.9, 1.9, -1.46, -1.34, 0, .1, 'iron', .01); lathe(.3, -1.5, 1.2, [(.08, 0), (.08, .1)], 'brass', 10)
    bx(-1.6, .4, .9, 1.6, .4, .55, 'wood', .02); bx(-1.6, .4, .9, 1.6, .55, .62, 'cloth', .03)
S['block'] += [(x, .2, .15) for x in np.arange(4.6, 8.3, .35)]
# comptoir d'accueil du sergent, registre, encrier, sonnette
bx(-1.6, 2.6, 1.2, 2.0, 0, 1.1, 'woodR', .04); bx(-1.7, 2.7, 1.1, 2.1, 1.1, 1.17, 'wood', .02); [bx(x-.6, x+.6, 1.16, 1.2, .15, .95, 'wood', .03) for x in (-.9, .5, 1.9)]
box(.2, 1.6, 1.2, .7, .5, .06, 'cuir', .02); box(.2, 1.6, 1.24, .62, .44, .02, 'paper', .005); lathe(1.4, 1.6, 1.17, [(.1, 0), (.1, .03), (.06, .1), (0, .12)], 'brass', 14)
lathe(-1.0, 1.55, 1.17, [(.05, 0), (.05, .08)], 'black', 10); line((-.95, 1.55, 1.25), (-.85, 1.5, 1.45), .006, 'clothW', 4)
S['block'] += [(x, 1.6, .5) for x in np.arange(-1.4, 2.6, .5)]
# bureau de l'Inspecteur Truffe : lampe verte, dossiers, tiroir entrouvert
with G.at(-4.6, -1.2, 0):
    bx(-1.1, 1.1, -.6, .6, .74, .82, 'woodR', .03); bx(-1.05, -.45, -.55, .55, 0, .74, 'woodR', .03); bx(.45, 1.05, -.55, .55, 0, .74, 'woodR', .03)
    bx(.5, 1.0, -.66, -.56, .45, .62, 'wood', .02); bx(.5, 1.0, -.95, -.6, .44, .6, 'woodR', .02); box(.75, -.78, .6, .4, .28, .01, 'paper', .002)
    cyl(-.7, .3, .82, .12, .03, 'brass', 12); line((-.7, .3, .85), (-.7, .3, 1.15), .015, 'brass')
    with G.grp('L2'): lathe(-.7, .2, 1.12, [(.03, 0), (.22, .05), (.24, .12), (.03, .16)], 'vertL', 16)
    lamp_light(-.7, .2, 1.05, 'L2', 70, (.7, 1, .7), .1)
    for q in range(4): box(.1+q*.05, .1, .84+q*.04, .5, .36, .035, R.choice(['clothR', 'woodL', 'paper']), .005, rz=R.uniform(-.2, .2))
    chair(0, .95, rz=pi)
S['block'] += [(-5.6, -1.2, .7), (-4.6, -1.2, .7), (-3.6, -1.2, .7)]
# armoire à dossiers, poêle, portemanteau, banc d'attente
with G.at(-7.4, 3.6, 0):
    bx(-.6, .6, -.4, .4, 0, 2.4, 'woodR', .04)
    for q in range(4): bx(-.5, .5, -.42, -.38, .2+q*.55, .62+q*.55, 'wood', .02); ball(0, -.45, .42+q*.55, .03, 'brass')
S['block'].append((-7.4, 3.6, .6))
with G.at(3.4, 4.3, 0):
    cyl(0, 0, 0, .35, .9, 'iron', 16); cyl(0, 0, .9, .08, 4.7, 'iron', 10)
    with G.grp('L0'): ball(0, -.33, .45, .14, 'feu')
    lamp_light(0, -.6, .5, 'L0', 60, (1, .55, .25), .1)
S['block'].append((3.4, 4.3, .5))
lathe(-7.6, -4.6, 0, [(.22, 0), (.2, .04), (.03, .08), (.028, 1.85), (.05, 1.9)], 'wood', 10); [line((-7.6, -4.6, 1.8), (-7.6+.22*math.cos(a), -4.6+.22*math.sin(a), 1.92), .012, 'brass') for a in (0, 2.1, 4.2)]
lathe(-7.6+.2, -4.6, 1.92, [(.15, 0), (.15, .1), (.1, .2)], 'black', 12); S['block'].append((-7.6, -4.6, .3))
bench(-2.2, 4.6, 0); potplant(7.4, -5.8, 0, .3, 'leaf', None, 1.1)
# suspensions
for x, y_, n in ((-3.6, -.6, 'L0'), (2.6, -.6, 'L1')):
    line((x, y_, 5.6), (x, y_, 4.1), .012, 'iron'); lathe(x, y_, 3.95, [(.05, 0), (.45, .15), (.05, .2)], 'vert', 16)
    with G.grp(n): ball(x, y_, 3.92, .12, 'ampoule')
    lamp_light(x, y_, 3.8, n, 300, (1, .78, .5), .2)
S['walk'] += [[(-7.6, -6.6, 0), (7.6, -6.6, 0), (7.6, -.2, 0), (-7.6, -.2, 0)], [(-7.6, -.2, 0), (4.2, -.2, 0), (4.2, 4.4, 0), (-7.6, 4.4, 0)]]
S['pts'].update(start=[-7.2, -.4, 0], medor=[.6, 2.6, 0], bureau=[-4.6, -1.2, 0], cellule=[6.4, 2.6, 0])
bx(-10, 10, -8, 6, 5.6, 5.6+.25, 'woodL', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x-.16, x+.16, -8, 6, 5.6-.32, 5.6, 'wood', .03)
go('commissariat', dict(pos=(0, -12.8, 4.5), look=(0, 1.8, 2.05), fov=42), ['L0', 'L1', 'L2'])
