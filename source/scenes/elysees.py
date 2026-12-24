from riche import *; from far import *; from mon import *
from nuit89 import *
# les Champs-Élysées en 1889 : le palais de l'Industrie, d'après les photographies d'époque de Germain
reset(99); std(); lampmat(); S = G.sem
sky('#1a2864', '#7266a4', '#f0a078', sun=(.55, .5, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#d090a0', .8), cscale=1.5, hor=.17, stars=2.2); arealight(-3, -17, 15, 15, 620, (.55, .62, 1), (0, 3, 0))
pierre('pal', '#dccdae', '#b8a684', '#e8dabc', '#f6ecd2', '#5c4f3c', var=.1, sc=1.2, mq=.04); pierre('palS', '#c8b896', '#a08e6e', '#d6c8a6', '#ece0c2', '#4c4030', var=.1, sc=1.4, mq=.05); M('bronzV', '#4a6a5c', '#2c443a', metal=.55, rough=.42, scale=2, bump=.1, var=.28); M('orF', '#d8a848', '#94682a', metal=1, rough=.3, scale=2, bump=.05, var=.1); M('marbN', '#3c3236', '#221c20', scale=1.6, bump=.05, var=.3, rough=.25)
sol_rue(); paving(-34, -25, 2.5, 8.9, 0, 1.1, .8, 'stone'); paving(25, 34, 2.5, 8.9, 0, 1.1, .8, 'stone'); paving(-25, 25, 6.9, 9.9, 0, 1.1, .8, 'stone'); bx(-60, 60, 8, 40, -.4, -.1, 'joint')
Y0 = 9.2; H1, H2 = 4.9, 5.4   # rez-de-chaussée, étage
with G.at(0, Y0, 0):
    # ---- les ailes : arcades du bas, bandeau des grands noms, grandes baies cintrées, corniche, toit de zinc
    for s in (-1, 1):
        x0, x1 = 6.3, 30.0; bw = 2.96; n = 8; X = [x0 + bw * (i + .5) for i in range(n)]
        vide = lambda x, z: any(abs(x - s * c) < .98 and .8 < z < 3.05 or (x - s * c) ** 2 + (z - 3.02) ** 2 < .98 ** 2 or (x - s * (c + bw / 2)) ** 2 + (z - 3.55) ** 2 < .4 for c in X); masonry(*(sorted((s * x0, s * x1))), 0, H1, .0, 'pal', 1.05, .48, skip=vide, core=False); bx(*(sorted((s * x0, s * x1))), .06, 9, 0, H1 + H2 + 1.4, 'pal', .02); bx(*(sorted((s * x0, s * x1))), -.22, .1, 0, .9, 'palS', .04)
        for i, x in enumerate(X):
            x *= s; ring(1.35, 2.7, .22, -.2, .06, 'palS', x, 1.0, n=13); plate(arch(1.35, 2.7, x=x, z=1.0), -.08, -.02, 'win' if (i * 7 + s) % 5 < 3 else 'glass'); [bx(x + q - .025, x + q + .025, -.12, -.07, 1.0, 3.5, 'woodG', .004) for q in (-.32, .32)]; bx(x - .66, x + .66, -.12, -.07, 2.45, 2.52, 'woodG', .004); bx(x - .85, x + .85, -.26, .05, .9, 1.02, 'palS', .03)
            xm = x + s * bw / 2; [plate([(xm + r * math.cos(a), 3.55 + r * math.sin(a)) for a in np.linspace(0, 2 * pi, 25)[:-1]], -d, .05, m) for r, d, m in ((.42, .14, 'palS'), (.33, .08, 'pal'))]; ball(xm, -.1, 3.55, .2, 'palS', (.75, .5, 1.1))
            z = H1 + .95; ring(1.72, 3.55, .2, -.26, .06, 'palS', x, z, n=15); ring(2.12, 3.76, .1, -.18, .06, 'pal', x, z, n=17); plate(arch(1.72, 3.55, x=x, z=z), -.1, -.02, 'win' if (i * 5 + s * 2) % 7 < 4 else 'glass')
            [bx(x + q - .025, x + q + .025, -.15, -.09, z, z + 3.2 - abs(q) * .5, 'woodG', .004) for q in (-.45, 0, .45)]; [bx(x - .84, x + .84, -.15, -.09, zz, zz + .05, 'woodG', .004) for zz in (z + 1.2, z + 2.45)]
            bx(xm - .34, xm + .34, -.3, .05, z - .1, z + 2.7, 'pal', .03); bx(xm - .4, xm + .4, -.36, .05, z + 2.62, z + 2.85, 'palS', .03)
            text(('MONTHYON', 'VAUBAN', 'BERTHOUD', 'CANOVA', 'VITRUVE', 'PHIDIAS', 'APELLES', 'ARCHIMÈDE')[i % 4 + (4 if s > 0 else 0)], x, -.2, H1 + .36, .3, 'marbN'); lathe(xm, -.18, H1 + .3, [(.1, 0), (.12, .06), (.1, .12)], 'orF', 12)
            lathe(xm, -.12, z + 3.45, [(0, 0), (.22, .1), (.26, .4), (.18, .62), (0, .7)], 'palS', 14); [tube([(xm + q * .2, -.12, z + 3.7), (xm + q * .55, -.14, z + 3.95), (xm + q * .8, -.12, z + 3.8)], .06, 'palS', 6) for q in (-1, 1)]
        a, b = sorted((s * x0, s * x1)); bx(a, b, -.3, .1, H1 - .08, H1 + .1, 'palS', .03); bx(a, b, -.14, .1, H1 + .1, H1 + .66, 'pal', .01); bx(a, b, -.38, .1, H1 + .66, H1 + .86, 'palS', .03)
        zt = H1 + H2 + .4; bx(a, b, -.4, .1, zt, zt + .3, 'palS', .03); bx(a, b, -.24, .1, zt + .3, zt + .8, 'pal', .02); bx(a, b, -.7, .1, zt + .8, zt + 1.08, 'palS', .04); boxes([(x, -.42, zt + .7) for x in np.arange(a + .2, b, .42)], (.18, .34, .2), 'palS', .02); G.add([(a, -.5, zt + 1.08), (b, -.5, zt + 1.08), (b, 5.5, zt + 3.0), (a, 5.5, zt + 3.0)], [np.array([[0, 1, 2, 3]])], 'zinc'); boxes([(x, 2.5, zt + 2.07) for x in np.arange(a + .4, b, .8)], (.06, 6.25, .06), 'zinc', .01, rx=math.atan2(1.92, 6))
        chimney(s * 12, 5, zt + 2.6); chimney(s * 22, 5, zt + 2.6)
    # ---- le pavillon central : la grande arche, les colonnes jumelées, la frise, le groupe sculpté
    HA = 9.4; R_ = 3.9; zc = HA - R_; D = 2.2
    for s in (-1, 1):
        a, b = sorted((s * 3.9, s * 6.6)); bx(a, b, -D, 3, 0, 5.2, 'pal', .04); masonry(a, b, 0, 5.2, -D - .01, 'pal', .9, .48) ; bx(a - .16, b + .16, -D - .2, 3, 0, .9, 'palS', .05); bx(a - .22, b + .22, -D - .3, 3, 5.0, 5.5, 'palS', .05); bx(a - .1, b + .1, -D - .12, 3, 4.55, 4.7, 'palS', .03)
        c = (a + b) / 2; bx(c - .62, c + .62, -D - .1, -D + .05, 1.6, 4.1, 'palS', .04); bx(c - .42, c + .42, -D - .14, -D - .05, 1.85, 3.85, 'marbN', .02); bx(a, b, -D + .9, 3, 5.5, 12.6, 'pal', .03)
        for q in (-.72, .72): x = c + q; bx(x - .42, x + .42, -D - .1, -D + .8, 5.5, 5.75, 'palS', .03); lathe(x, -D + .38, 5.75, [(.42, 0), (.43, .1), (.36, .24), (.34, .3), (.335, 2.2), (.29, 4.7)], 'pal', 26); [line((x + .34 * math.cos(t), -D + .38 + .34 * math.sin(t), 6.1), (x + .3 * math.cos(t), -D + .38 + .3 * math.sin(t), 10.35), .025, 'palS', 5) for t in np.linspace(-pi, 0, 10)]; lathe(x, -D + .38, 10.4, [(.3, 0), (.36, .08), (.34, .3), (.5, .72), (.54, .8)], 'palS', 20); [tube([(x + .33 * math.cos(t), -D + .38 + .33 * math.sin(t), 10.5), (x + .48 * math.cos(t), -D + .38 + .48 * math.sin(t), 10.85), (x + .55 * math.cos(t), -D + .38 + .55 * math.sin(t), 11.0)], [.08, .08, .03], 'palS', 6) for t in np.arange(8) * pi / 4]
        bx(a - .15, b + .15, -D - .25, 3, 11.2, 12.4, 'pal', .04); bx(a - .4, b + .4, -D - .6, 3, 12.4, 12.8, 'palS', .05); bx(a, b, -D + .1, 3, 12.8, 15.2, 'pal', .03); bx(a - .25, b + .25, -D - .2, 3, 15.2, 15.55, 'palS', .04); plate([(c + .62 * math.cos(t), 14.0 + .62 * math.sin(t)) for t in np.linspace(0, 2 * pi, 29)[:-1]], -D + .0, -D + .2, 'palS'); plate([(c + .48 * math.cos(t), 14.0 + .48 * math.sin(t)) for t in np.linspace(0, 2 * pi, 29)[:-1]], -D - .06, -D + .1, 'bronzV'); text('RF', c, -D - .08, 14.0, .52, 'orF')
        # l'écusson couronné tenu par deux enfants
        lathe(c, -D + 1.0, 15.55, [(.9, 0), (.9, .2), (.6, .3), (.66, .9), (.5, 1.5), (.3, 1.7), (.42, 1.85), (.3, 2.05), (0, 2.25)], 'palS', 18); [sculpture('ange_p', c + q * .72, -D + .8, 15.7, 'palS', .72, -q * .5) for q in (-1, 1)]
    A = np.linspace(0, pi, 41); Pq = lambda q: [(q * R_ * math.cos(a), zc + R_ * math.sin(a)) for a in np.linspace(0, pi / 2, 21)] + [(0, 11.2), (q * R_, 11.2)]
    plate(Pq(1), -D + 1.0, 1.4, 'pal'); plate(Pq(-1)[::-1], -D + 1.0, 1.4, 'pal')
    for r0, r1, d, m in ((R_, R_ + .2, .85, 'palS'), (R_ + .2, R_ + .62, .93, 'pal'), (R_ + .62, R_ + .8, .8, 'palS')):
        for a, b in zip(A[:-1], A[1:]): plate([(r0 * math.cos(a), zc + r0 * math.sin(a)), (r1 * math.cos(a), zc + r1 * math.sin(a)), (r1 * math.cos(b), zc + r1 * math.sin(b)), (r0 * math.cos(b), zc + r0 * math.sin(b))], -D + d, -D + 1.1, m)
    [ball((R_ + .41) * math.cos(a), -D + .9, zc + (R_ + .41) * math.sin(a), .13, 'orF') for a in np.linspace(.1, pi - .1, 17)]; [bx(*(sorted((s * R_, s * (R_ + .1)))), -D + .9, 1.4, 5.5, zc, 'palS', 0) for s in (-1, 1)]
    for a, b in zip(A[:-1], A[1:]): quad((R_ * math.cos(a), -D + 1.0, zc + R_ * math.sin(a)), (R_ * math.cos(b), -D + 1.0, zc + R_ * math.sin(b)), (R_ * math.cos(b), 3.6, zc + R_ * math.sin(b)), (R_ * math.cos(a), 3.6, zc + R_ * math.sin(a)), 'palS')
    lathe(0, -D + .8, 9.35, [(0, 0), (.34, .15), (.42, .6), (.3, 1.05), (0, 1.2)], 'palS', 16)
    for s in (-1, 1): sculpture('ange', s * 3.35, -D + .88, 8.85, 'palS', 1.0, s * .3)
    # le fond de la niche : trois portes cintrées, le grand vitrail en demi-lune
    bx(-R_, R_, 3.5, 4, 0, 10, 'pal', 0); bx(-R_, R_, 3.25, 3.6, 5.0, 5.4, 'palS', .04)
    for x in (-2.45, 0, 2.45): ring(1.5, 4.2, .2, 3.3, 3.55, 'palS', x, 0, n=13); plate(arch(1.5, 4.2, x=x), 3.42, 3.5, 'win'); [bx(x + q - .03, x + q + .03, 3.36, 3.42, 0, 3.9, 'ironG', .005) for q in (-.4, 0, .4)]; bx(x - .72, x + .72, 3.36, 3.42, 2.6, 2.68, 'ironG', .005)
    plate([(3.1 * math.cos(a), 5.7 + 3.1 * math.sin(a)) for a in np.linspace(0, pi, 33)], 3.4, 3.48, 'win'); [tube([(r * math.cos(a), 3.36, 5.7 + r * math.sin(a)) for a in np.linspace(0, pi, 33)], .05, 'ironG', 6) for r in (1.1, 2.1, 3.1)]; [line((.3 * math.cos(a), 3.36, 5.7 + .3 * math.sin(a)), (3.1 * math.cos(a), 3.36, 5.7 + 3.1 * math.sin(a)), .035, 'ironG', 6) for a in np.linspace(0, pi, 9)]
    lamp_light(0, 1.6, 3.6, 'L0', 900, (1, .7, .38), .5); lamp_light(0, .8, 7.4, None, 420, (1, .74, .44), .5)
    # l'entablement, l'inscription, la frise des arts et des métiers
    bx(-4.1, 4.1, -D + .4, 3, 11.2, 12.4, 'pal', .02); bx(-4.1, 4.1, -D + .0, 3, 12.4, 12.8, 'palS', .04); boxes([(x, -D + .2, 12.3) for x in np.arange(-3.9, 4, .36)], (.17, .4, .2), 'palS', .02); bx(-2.5, 2.5, -D + .3, -D + .5, 11.32, 12.02, 'palS', .03); bx(-2.38, 2.38, -D + .26, -D + .4, 11.42, 11.92, 'marbN', .01); text('PALAIS DE L’INDUSTRIE', 0, -D + .24, 11.67, .36, 'orF')
    bx(-4.1, 4.1, -D + .7, 3, 12.8, 15.2, 'palS', .02); bx(-4.1, 4.1, -D + .4, 3, 15.0, 15.4, 'palS', .04)
    for k, x in enumerate(np.linspace(-3.7, 3.7, 15)): sculpture(('apotre_p', 'vierge_p', 'saintlouis_p', 'eveque_p')[k % 4], x, -D + .62, 13.0, 'pal', .92, .5 * math.sin(k * 2.3))
    # la France, bras ouverts, entre l'Art et l'Industrie
    bx(-2.3, 2.3, -D + .7, 2, 15.4, 15.9, 'palS', .05); lathe(0, .1, 15.9, [(1.0, 0), (.9, .3), (.7, .5)], 'palS', 20); sculpture('france', 0, .0, 16.4, 'pal', 1.55); [sculpture('assise', q * 1.45, -.15, 15.9, 'pal', 1.25, -q * .5) for q in (-1, 1)]
    # la grille de l'entrée
    [(line((x, -1.1, 0), (x, -1.1, 1.75), .025, 'ironG', 6), lathe(x, -1.1, 1.75, [(.04, 0), (.05, .06), (0, .2)], 'orF', 8)) for x in np.arange(-3.7, 3.75, .19) if abs(x) > .95]; [bx(a, b, -1.14, -1.06, z, z + .06, 'ironG', .01) for a, b in ((-3.8, -.95), (.95, 3.8)) for z in (.2, 1.5)]
# ---- orangers en caisse, réverbères, bancs, affiches de l'Exposition
def oranger(x, y, s=1.0, sd=1):
    bx(x - .55 * s, x + .55 * s, y - .55 * s, y + .55 * s, .1, 1.05 * s, 'woodG', .03); [bx(x + a * .55 * s - .06, x + a * .55 * s + .06, y + b * .55 * s - .06, y + b * .55 * s + .06, 0, 1.18 * s, 'woodG', .02) for a in (-1, 1) for b in (-1, 1)]; [ball(x + a * .55 * s, y + b * .55 * s, 1.26 * s, .08 * s, 'woodG') for a in (-1, 1) for b in (-1, 1)]; bx(x - .5 * s, x + .5 * s, y - .5 * s, y + .5 * s, 1.0 * s, 1.06 * s, 'joint', .01)
    tube([(x, y, 1.0 * s), (x + .04, y, 1.8 * s), (x, y, 2.4 * s)], .09 * s, 'wood', 9); bush(x, y, 3.0 * s, 1.0 * s, 'leaf', 2600, .13, (1, 1, .82)); rr = random.Random(sd); [ball(x + .93 * s * math.cos(t) * math.cos(p), y + .93 * s * math.sin(t) * math.cos(p), 3.0 * s + .8 * s * math.sin(p), .06, 'orange_') for t, p in ((rr.uniform(-pi, 0), rr.uniform(-.7, .8)) for _ in range(16))]
    S['block'].append((x, y, .95 * s))
M('orange_', '#f08a28', '#c86414', scale=6, bump=.1, var=.1, rough=.5)
for k, x in enumerate((-19.5, -14.6, -9.4, 9.4, 14.6, 19.5)): oranger(x, 6.0, 1.0, k)
for k, x in enumerate((-4.9, 4.9)): oranger(x, 5.6, .92, 20 + k)
lamppost(-7.2, 3.3, 0, 3.4, 'L1', 620); lamppost(7.2, 3.3, 0, 3.4, 'L2', 620); lamppost(-17, 3.3, 0, 3.4, None, 520); lamppost(17, 3.3, 0, 3.4, None, 520); lamppost(1.5, -5.2, 0, 3.4, None, 560)
morris(-8.8, -5.0); S['block'].append((-8.8, -5.0, .9)); bench(-11.9, 4.6, 0); bench(11.9, 4.6, 0); bench(5.5, -5.6, 0)
[tree(x, -7.0, 0, 5.4, 2.0, 'leafA', 7000, 310 + k) for k, x in enumerate((-13.6, 12.9))]; S['block'] += [(-13.6, -7.0, .6), (12.9, -7.0, .6)]
pied([(x, Y0 - .6, .4) for x in (-24, -20, -16, -12, -8.5, 8.5, 12, 16, 20, 24)], 95); lamp_light(0, 4.6, 1.2, None, 420, (1, .72, .42), 1)
S['walk'] += [[(-13, -5.9, 0), (13, -5.9, 0), (15, 7.4, 0), (-15, 7.4, 0)]]; S['pts'].update(start=[0, -1, 0], palais=[0, 7.0, 0])
go('elysees', dict(pos=(0, -24, 11.0), look=(0, 5, 7.6), fov=45.5), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 40, 120, .5, 0))
