from gare_kit import *
# La gare Saint-Lazare, l'intérieur : le hall et la grande verrière où fument deux locomotives (Monet, 1877)
reset(31); std(); lampmat(); mats(); S = G.sem
nuit_gare()
arealight(0, 30, 22, 30, 520, (.55, .64, 1), (0, 30, 0)); arealight(0, -13, 12, 20, 250, (.7, .74, 1), (0, -4, 0)); arealight(0, 60, 14, 20, 260, (.55, .64, 1), (0, 60, 0))
RR = random.Random(5)
# le sol du hall, les quais, les voies
paving(-24, 24, -26, 2.2, 0, 1.0, 1.0, 'marbreG'); bx(-60, 60, -28, 120, -.4, -.12, 'joint')
for x in (-5.6, 5.6): voie(x, 2.0, 110)
paving(-3.85, 3.85, 2.2, 100, 0, 1.2, .8, 'stone'); [paving(s*7.4-(s > 0)*0, s*7.4+s*6, 2.2, 100, 0, 1.2, .8, 'stone') for s in ()]
for s in (-1, 1): paving(min(s*7.45, s*14), max(s*7.45, s*14), 2.2, 100, 0, 1.2, .8, 'stone'); bx(s*3.85-.03, s*3.85+.03, 2.2, 100, -.01, .02, 'clothW', 0); bx(s*7.45-.03, s*7.45+.03, 2.2, 100, -.01, .02, 'clothW', 0)
# les deux trains au départ, locomotives face au hall
train(-5.6, 3.0, 'locoV', '120', 'BRETAGNE', 5)
train(5.6, 3.6, 'locoM', '231', 'LE HAVRE', 5, 'teck')
# la grande verrière à deux pans, le lanterneau, les murs latéraux à arcades
verriere(-14, 14, 2.4, 92.4, 8.0, 15.5, 5.0, 'gable')
for s in (-1, 1):
    with G.at(s*14.3, 0, 0, rz=-s*pi/2):
        for y in np.arange(-3, 92, 5.0):
            pass
    masonry(2.4, 92, 0, 8.2, 0, 'pierreG', .7, .38, .12) if False else None
    bx(min(s*14.6, s*15.6), max(s*14.6, s*15.6), -26, 92, 0, 8.4, 'joint', 0); bx(min(s*14.1, s*14.7), max(s*14.1, s*14.7), 44, 92, 0, 8.4, 'pierreG', 0)
    with G.at(s*14.15, 0, 0, rz=-s*pi/2): mur_gare(*((-44, 25.4) if s > 0 else (-25.4, 44)), 8.4, 5.3, 1 if s > 0 else 0)
# le fond : la verrière s'ouvre sur le soir, le pont de l'Europe et ses poutres de fer, la ville
with G.at(0, 74, 0):
    for s in (-1, 1): bx(s*15-3, s*15+3, -2, 2, 0, 9, 'pierreG', .05)
    bx(-40, 40, -1.6, 1.6, 8.6, 9.4, 'iron', .05); bx(-40, 40, -1.6, 1.6, 11.6, 12.0, 'iron', .05)
    for x in np.arange(-40, 40, 1.6): line((x, -1.6, 9.4), (x+1.6, -1.6, 11.6), .07, 'iron'); line((x+1.6, -1.6, 9.4), (x, -1.6, 11.6), .07, 'iron')
ville_fond(95, 140, 30)
# de part et d'autre de la halle, les immeubles de la Compagnie et de l'hôtel Terminus, fenêtres éclairées
for s in (-1, 1):
    for k, y in enumerate((-12, 2, 16, 30)):
        with G.at(s*(15.4+3), y+7, 0, rz=-s*pi/2): palais(14, 5, 4.6, 3.9, 5, 'pierreG', 2.6, .75)
# le hall : grande horloge, tableau des départs, panneaux de voies
horloge_reine(0, 2.3, 10.5, 1.05, 8.52, 2.3)
line((0, 2.4, 12.6), (0, 2.4, 15.2), .05, 'ironG'); bx(-14, 14, 2.2, 2.7, 7.4, 8.5, 'ironG', .04)
for z in (7.47, 8.43): bx(-14, 14, 2.14, 2.2, z-.04, z+.04, 'brass', .01)
text('GARE MONTPARNASSE', 0, 2.12, 7.95, .54, 'brass')
tableau(-10.4, -1.0, 2.4, 'DÉPARTS', ('Le Havre  ·  Voie 2  ·  7 h 15', 'Rouen  ·  Voie 1  ·  7 h 40', 'Versailles  ·  Voie 3  ·  8 h 05'))
panneau(-5.6, 2.15, 6.2, 'VOIE 1', 1.6); panneau(5.6, 2.15, 6.2, 'VOIE 2', 1.6)
for s in (-1, 1): line((s*5.6-.7, 2.18, 6.7), (s*5.6-.7, 2.18, 7.6), .02, 'iron'); line((s*5.6+.7, 2.18, 6.7), (s*5.6+.7, 2.18, 7.6), .02, 'iron')
# fleuriste, charrette, kiosque, bancs, bagages
fleuriste(-8.4, -3.6); charrette_b(8.6, -3.8); kiosque(-11.8, -13.4); guichet_gare(-9.0, -8.0)
bench(-4.2, -6.6, vers=(-4.2, -10)); bench(4.2, -6.6, vers=(4.2, -10)); bagages(2.2, .2); bagages(11.8, -.6)
for i in range(6): bx(-.35+RR.uniform(-.1, .1), .35, -.25, .25, 0, .4+RR.random()*.2, RR.choice(['woodR', 'woodL', 'cloth', 'woodB']), .03) if False else None
with G.at(-1.8, -1.2, 0): bx(-.4, .4, -.3, .3, 0, .55, 'woodR', .03); bx(-.42, .42, -.32, .32, .3, .34, 'brass', .01); bx(-.25, .35, -.2, .2, .55, .85, 'woodL', .03)
S['block'] += [(-1.8, -1.2, .6)]
with G.at(-15.2, -4.5, 0, rz=pi/2):
    bx(-3.4, 3.4, -.6, .6, 0, 3.0, 'woodR', .05); bx(-3.5, 3.5, -.7, .7, 3.0, 3.25, 'woodL', .04)
    for i in range(3): x = -2.2+i*2.2; bx(x-.75, x+.75, -.66, -.6, 1.2, 2.5, 'fen', .01); bx(x-.8, x+.8, -.75, -.6, 1.05, 1.15, 'woodL', .02); text('GUICHET %d' % (i+1), x, -.64, 2.75, .2, 'brass')
    text('BILLETS', 0, -.72, 3.12, .22, 'brass')
for x, y in ((-12.6, -1.2), (12.6, -9.0), (-6.8, 1.4), (6.8, 1.4)): cyl(x, y, 0, .34, .55, 'pot', 16); leaves([(x+RR.uniform(-.5, .5), y+RR.uniform(-.5, .5), .7+RR.uniform(0, 1.0)) for _ in range(160)], .16, 'leafA'); S['block'].append((x, y, .55))
for x, n in ((-6.5, 'L0'), (0, 'L1'), (6.5, 'L2')): globe(x, -2.5, 6.2, n, 900, 8.4)
for x in (-11.5, 11.5): globe(x, -9.0, 5.0, None, 560, 8.4)
# la brume de vapeur sous la verrière
for k in range(14): vapeur(RR.uniform(-10, 10), RR.uniform(14, 60), RR.uniform(6, 11), RR.uniform(2.2, 4), .9, 2.2, 1.6, .7)
# la rose des vents incrustée dans le dallage du hall
__import__('int89').marbre('marbreN', '#3a3430', '#1e1814', '#8a7e70', .2)
for r0, r1, m in ((2.5, 2.62, 'brass'), (3.3, 3.42, 'brass'), (2.62, 3.3, 'marbreN')): lathe(0, -9.6, .012, [(r0, 0), (r1, 0), (r1, .005), (r0, .005)], m, 64, cap=False)
for q in range(16):
    a = q*pi/8; L_ = 2.45 if q % 4 == 0 else (1.75 if q % 2 == 0 else 1.15); w = .17
    for e, m in ((-w, 'stone'), (w, 'marbreN')): slab([(0, -9.6), ((.42*math.cos(a+e*2.2)), -9.6+.42*math.sin(a+e*2.2)), (L_*math.cos(a), -9.6+L_*math.sin(a))][::1 if e > 0 else -1], .012, .02+.001*(q % 4 == 0), m)
for q, t in enumerate(('E', 'N', 'O', 'S')): a = q*pi/2; text(t, 2.96*math.cos(a), -9.6+2.96*math.sin(a), .024, .4, 'brass', rx=0)
S['walk'] += [[(-13, -15.5, 0), (13, -15.5, 0), (13, 1.8, 0), (-13, 1.8, 0)], [(-3.7, 1.8, 0), (3.7, 1.8, 0), (3.7, 16, 0), (-3.7, 16, 0)]]
S['pts'].update(start=[0, -10, 0])
go('gare_sl', dict(pos=(0, -31.0, 13.2), look=(0, 5.0, .6), fov=42), ['L0', 'L1', 'L2'], fog=('#3a4078', 26, 120, .55))
