from kit import *; from mon import *
reset(72); std(); lampmat(); S = G.sem
sky('#05060c', '#0a0c16', '#0c0e18', strength=.02, clouds=('#000000', 0))
arealight(0, -12, 9, 10, 260, (.9, .85, .8), (0, 0, 0)); arealight(0, 2, 7.5, 6, 120, (1, .8, .55), (0, 4, 1)); arealight(0, 0, 3.2, 16, 380, (1, .86, .66), (0, 3.5, 9)); arealight(0, -3, 1.5, 14, 160, (1, .8, .6), (0, 6, 6))
M('carr', '#f2f1e8', '#d6d8cc', scale=3, bump=.08, var=.1, rough=.22, dirt=('#8a8a7a', .8, .25)); M('carrV', '#3a6a52', '#22483a', scale=3, bump=.08, var=.1, rough=.25)
M('quai', '#b8b0a2', '#8e8678', scale=1.6, bump=.35, var=.15, dirt=('#5a544a', .8, .35)); M('jaune', '#e2b23a', '#b8862a', scale=3, bump=.2, var=.1); M('rame', '#2e5a44', '#1c3c2e', scale=2, bump=.12, var=.08, rough=.35); M('rameC', '#e8dcc0', '#c9b890', scale=2, bump=.1, var=.08, rough=.4)
M('email', '#22468a', '#16306a', scale=2, bump=.05, var=.05, rough=.2); M('ballast', '#3a3632', '#22201e', scale=9, bump=.9, var=.4); Glow('fen', '#ffc878', 2.2, .3, '#f09040')
# quai, bord jaune, fosse et voies
paving(-22, 22, -10, 2.0, 0, 1.1, .8, 'quai'); bx(-22, 22, 2.0, 2.45, -.02, .0, 'jaune', .01); bx(-22, 22, -11, 2.45, -1.2, -.12, 'joint'); bx(-22, 22, 2.45, 7.2, -1.3, -1.0, 'ballast', 0)
for y in (3.3, 4.75): bx(-22, 22, y-.04, y+.04, -1.0, -.84, 'iron', .01)
boxes([(x, 4.02, -.96) for x in np.arange(-21.6, 22, .75)], (.24, 2.3, .12), 'wood', .02)
# mur du fond et voûte en carreaux biseautés
masonry(-22, 22, -1.0, 2.6, 7.0, 'carr', .32, .16, .05); bx(-22, 22, 7.0, 7.4, -1.2, 2.6, 'joint')
yc, zc, Rv = -1.2, 2.6, 8.2
for k in range(46):
    t = (k+.5)*.04; boxes([(x+(k % 2)*.16, yc+Rv*math.cos(t), zc+Rv*math.sin(t)) for x in np.arange(-21.8, 22, .325)], (.31, .1, .315), 'carr', .012, rx=t)
for k in range(46): t = (k+.5)*.04; bx(-22, 22, yc+(Rv+.34)*math.cos(t)-.2, yc+(Rv+.34)*math.cos(t)+.2, zc+(Rv+.34)*math.sin(t)-.2, zc+(Rv+.34)*math.sin(t)+.2, 'joint', 0)
masonry(-22, 22, 2.6, 2.92, 6.95, 'carrV', .32, .16, .06)
# la rame : caisses de bois vert et crème, baies éclairées, portes, toit bombé
def voiture(x0, x1):
    bx(x0, x1, 2.62, 5.4, -.55, .55, 'iron', .04); bx(x0, x1, 2.55, 5.45, .0, 1.25, 'rame', .05); bx(x0, x1, 2.57, 5.43, 1.25, 2.55, 'rameC', .04); bx(x0, x1, 2.52, 5.48, 2.55, 2.75, 'rame', .05)
    for k in range(9): t = k/8*pi; boxes([((x0+x1)/2, 4.0-1.42*math.cos(t), 2.75+.42*math.sin(t))], [(x1-x0, .52, .06)], 'zinc', .02, rx=pi/2-t if False else 0)
    lathe(0, 0, 0, [(.001, 0), (.001, .001)], 'iron', 3)
    L = x1-x0; n = int(L/1.55)
    for i in range(n):
        x = x0+(i+.5)*L/n; door_ = i in (1, n-2)
        if door_: bx(x-.62, x+.62, 2.53, 2.6, .02, 2.5, 'rame', .03); bx(x-.012, x+.012, 2.52, 2.56, .02, 2.5, 'black', 0); [bx(x+s*.3-.2, x+s*.3+.2, 2.51, 2.55, 1.35, 2.25, 'fen', .01) for s in (-1, 1)]; [line((x+s*.07, 2.5, 1.0), (x+s*.07, 2.5, 1.3), .014, 'brass') for s in (-1, 1)]
        else: bx(x-.56, x+.56, 2.53, 2.58, 1.33, 2.33, 'woodL', .03); bx(x-.5, x+.5, 2.51, 2.56, 1.39, 2.27, 'fen', .01); bx(x-.012, x+.012, 2.5, 2.53, 1.39, 2.27, 'woodL', 0)
    bx(x0, x1, 2.53, 2.57, 1.22, 1.28, 'brass', .01); text('MÉTROPOLITAIN', (x0+x1)/2, 2.535, .78, .3, 'brass')
    for x in (x0+1.4, x1-1.4): [lathe(x+q, 4.0, -.84, [(.001, 0), (.3, .0), (.3, .05)], 'iron', 12) for q in (-.5, .5)]; bx(x-1.0, x+1.0, 2.7, 2.9, -.85, -.4, 'iron', .03)
for x0, x1 in ((-9.3, 9.3), (-28.3, -9.7), (9.7, 28.3)): voiture(x0, x1)
for x0, x1 in ((-9.3, 9.3), (-28.3, -9.7), (9.7, 28.3)):
    for k in range(10): t = (k+.5)/10*pi; box((x0+x1)/2, 4.0-1.44*math.cos(t), 2.75+.46*math.sin(t), x1-x0, .5, .07, 'zinc', .02, rx=t-pi/2)
# quai : plaques émaillées, bancs, globes, guichet, escalier de sortie
for k, x in enumerate((-6.5, 6.5)): bx(x-1.9, x+1.9, -.6, -.5, 3.5, 4.3, 'email', .02); bx(x-1.97, x+1.97, -.58, -.52, 3.43, 4.37, 'carr', .02); S['pts']['plaque%d' % k] = [x, -.62, 3.9]; [line((x+s*1.7, -.55, 4.3), (x+s*1.7, -.55, 7.8), .015, 'iron') for s in (-1, 1)]
def globe(x, y, z, n, E=420):
    line((x, y, z+.2), (x, y, 8.5), .014, 'brass'); lathe(x, y, z+.14, [(.06, 0), (.2, .07), (.06, .12)], 'brass', 12)
    with G.grp(n): ball(x, y, z, .22, 'lampG')
    lamp_light(x, y, z-.05, n, E, (1, .74, .44), .2)
globe(-8.5, -2.4, 3.9, 'L0'); globe(0, -2.4, 3.9, 'L1'); globe(8.5, -2.4, 3.9, 'L2')
bench(-4.6, -1.0, vers=(-4.6, -6)); bench(4.6, -1.0, vers=(4.6, -6))
with G.at(11.2, -.6, 0): bx(-1.3, 1.3, -1, 1, 0, 2.5, 'wood', .04); bx(-1.0, 1.0, -1.06, -.98, 1.1, 2.0, 'fen', .01); bx(-1.4, 1.4, -1.1, 1.1, 2.5, 2.7, 'woodL', .04); text('BILLETS', 0, -1.08, 2.25, .2, 'brass'); bx(-1.1, 1.1, -1.2, -1.0, 1.0, 1.08, 'woodL', .02)
# l'escalier de sortie, au bout du quai, loin de la rame : il monte vers la gauche
with G.at(-8.4, -4.8, 0):
    for k in range(14): bx(-9, -k*.42, -1.6, 1.6, k*.2, (k+1)*.2, 'stone', .02)
    masonry(-9, .6, 0, 3.4, 1.7, 'carr', .32, .16, .05); bx(-9, .6, 1.7, 2.0, 0, 3.4, 'joint'); bx(-9, .7, 1.62, 2.08, 3.4, 3.56, 'carrV', .02); bx(-9, .3, -1.8, -1.6, 0, .25, 'stoneD', .02); line((.2, -1.7, 1.0), (-5.6, -1.7, 3.8), .03, 'brass'); [line((-k*1.4, -1.7, k*.667), (-k*1.4, -1.7, 1.0+k*.667), .022, 'brass') for k in range(5)]
    bx(-3.6, -.8, 1.6, 1.68, 2.3, 3.0, 'email', .02); text('SORTIE', -2.2, 1.58, 2.65, .36, 'carr')

S['walk'] += [[(-12, -8, 0), (12, -8, 0), (12, 1.9, 0), (-12, 1.9, 0)]]; S['pts'].update(start=[-7.0, -4.8, 0], rame=[-6.2, 1.5, 0])
go('metro', dict(pos=(0, -21.5, 10.6), look=(0, 2.6, 2.6), fov=37), ['L0', 'L1', 'L2'], fog=('#1a1c24', 30, 70, .5))
