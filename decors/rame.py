from kit import *; from mon import *
reset(73); std(); lampmat(); S = G.sem
sky('#020204', '#030306', '#040408', strength=.01, clouds=('#000000', 0))
arealight(0, -7, 5, 8, 150, (1, .85, .7), (0, 0, 1))
M('latte', '#a8763c', '#74481e', scale=2, bump=.4, var=.25, grain=(6, .6), rough=.4); M('verni', '#8a4a22', '#5a2c12', scale=1.6, bump=.3, var=.2, grain=(5, .5), rough=.28); M('plaf', '#efe4c8', '#d2c29a', scale=2, bump=.15, var=.08, rough=.5)
M('nuit', '#06080e', '#020306', rough=.15, bump=0, var=0); M('cuirV', '#2e5a44', '#1c3c2e', scale=4, bump=.25, var=.08, rough=.45); M('affA', '#c9503a', '#8a2a20', scale=2, bump=.1, var=.2); M('affC', '#d8a83c', '#a8741c', scale=2, bump=.1, var=.2)
X = 6.6
# plancher à lattes
boxes([(0, y, -.03) for y in np.arange(-1.5, 1.36, .145)], (2*X, .135, .06), 'latte', .01); bx(-X-.2, X+.2, -1.7, 1.5, -.5, -.06, 'iron', .03); bx(-X-.2, X+.2, -1.72, -1.6, -.5, .02, 'verni', .02)
# paroi du fond : lambris, baies sur le tunnel, portes, filets à bagages, réclames
with G.at(0, 1.35, 0):
    bx(-X, X, 0, .12, 0, 1.0, 'verni', .02); bx(-X, X, 0, .12, 2.02, 2.5, 'verni', .02); boxes([(x, -.02, .52) for x in np.arange(-X+.3, X, .6)], (.5, .04, .8), 'wood', .03); bx(-X, X, -.05, .02, .98, 1.06, 'brass', .01)
    F = []
    for i, x in enumerate(np.arange(-5.5, 5.6, 1.375)):
        d = i in (2, 6)
        if d: bx(x-.6, x+.6, -.04, .1, 0, 2.05, 'verni', .03); bx(x-.012, x+.012, -.06, -.03, 0, 2.05, 'black', 0); [bx(x+s*.3-.2, x+s*.3+.2, -.06, .0, 1.1, 1.9, 'nuit', .01) for s in (-1, 1)]; [line((x+s*.07, -.07, .9), (x+s*.07, -.07, 1.2), .014, 'brass') for s in (-1, 1)]
        else: bx(x-.56, x+.56, -.03, .1, 1.04, 2.0, 'verni', .03); bx(x-.5, x+.5, -.05, .02, 1.1, 1.94, 'nuit', .01); F.append([float(x), 1.3, 1.52])
        if not d: bx(x-.6, x+.6, .1, .14, 1.0, 2.02, 'verni', 0)
    for k, x in enumerate(np.arange(-5.4, 5.5, 1.8)): bx(x-.7, x+.7, -.03, .0, 2.1, 2.42, ['affA', 'affC', 'plaf'][k % 3], .01)
    for x0, x1 in ((-6.3, -3.5), (-1.95, 1.95), (3.5, 6.3)):
        line((x0, -.34, 2.0), (x1, -.34, 2.0), .012, 'brass'); line((x0, -.06, 2.04), (x1, -.06, 2.04), .012, 'brass'); [line((x, -.34, 2.0), (x, -.02, 1.86), .01, 'brass') for x in np.arange(x0, x1+.01, (x1-x0)/4)]
        # banquette à lattes le long de la paroi
        bx(x0, x1, -.62, -.08, .42, .48, 'latte', .02); boxes([((x0+x1)/2, -.1, .56+q*.11) for q in range(4)], (x1-x0, .04, .09), 'latte', .015); [bx(x-.03, x+.03, -.6, -.1, 0, .42, 'iron', .01) for x in (x0+.1, (x0+x1)/2, x1-.1)]
S['pts']['fen'] = F
# plafond bombé (moitié fond), globes, barres et poignées
for k in range(9): t = k/8*(pi/2); box(0, 1.4*math.cos(t)-.02, 2.5+.42*math.sin(t), 2*X, .36, .05, 'plaf', .01, rx=-(pi/2-t))
for n, x in (('L0', -4.3), ('L1', 0), ('L2', 4.3)):
    lathe(x, .5, 2.62, [(.1, 0), (.14, .05), (.05, .2)], 'brass', 10)
    with G.grp(n): ball(x, .5, 2.52, .13, 'lampG')
    lamp_light(x, .4, 2.3, n, 46, (1, .78, .5), .12)
for x in (-2.75, 2.75): line((x, 0, 0), (x, 0, 2.78), .022, 'brass'); lathe(x, 0, 0, [(.07, 0), (.03, .04)], 'brass', 8)
line((-X, -.2, 2.25), (X, -.2, 2.25), .014, 'brass')
for x in np.arange(-5.6, 5.7, .8): line((x, -.2, 2.25), (x, -.2, 1.98), .006, 'iron'); tube([(x-.06, -.2, 1.98), (x, -.2, 1.86), (x+.06, -.2, 1.98), (x-.06, -.2, 1.98)], .012, 'cuirV', 5)
# cloisons d'extrémité avec porte d'intercirculation
for s in (-1, 1): bx(s*X-.06, s*X+.06, -1.6, 1.4, 0, 2.6, 'verni', .02); bx(s*X-.09, s*X+.09, -.45, .45, .05, 2.05, 'wood', .02); bx(s*X-.1, s*X+.1, -.3, .3, 1.1, 1.85, 'nuit', .01)
S['walk'] += [[(-6, -1.4, 0), (6, -1.4, 0), (6, .6, 0), (-6, .6, 0)]]; S['pts'].update(start=[0, -.45, 0])
go('rame', dict(pos=(0, -11.0, 4.6), look=(0, .3, 1.45), fov=31), ['L0', 'L1', 'L2'])
