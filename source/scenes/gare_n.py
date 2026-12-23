from gare_kit import *
# La gare du Nord, l'intérieur : la nef de fonte et de verre en berceau, ses colonnes, deux trains sous pression
reset(42); std(); lampmat(); mats(); S = G.sem
nuit_gare()
arealight(0, 30, 22, 30, 520, (.55, .64, 1), (0, 30, 0)); arealight(0, -10, 12, 16, 250, (.7, .74, 1), (0, -4, 0)); arealight(0, 60, 14, 20, 260, (.55, .64, 1), (0, 60, 0))
pierre('pierreN', '#c4b698', '#a08e70', '#d6c8a8', '#ecdfc2', '#4c4234', var=.15, sc=1.1, mq=.3)
RR = random.Random(15)
paving(-26, 26, -26, 2.2, 0, 1.0, 1.0, 'marbreG'); bx(-60, 60, -28, 120, -.4, -.12, 'joint')
for i, x in enumerate((-6.0, 6.0)): voie(x, 2.0, 110)
paving(-4.2, 4.2, 2.2, 100, 0, 1.2, .8, 'stone')
for s in (-1, 1): paving(min(s*7.8, s*16), max(s*7.8, s*16), 2.2, 100, 0, 1.2, .8, 'stone'); bx(min(s*4.2, s*4.26), max(s*4.2, s*4.26), 2.2, 100, -.01, .02, 'clothW', 0); bx(min(s*7.8, s*7.86), max(s*7.8, s*7.86), 2.2, 100, -.01, .02, 'clothW', 0)
train(-6.0, 3.4, 'locoM', '2.121', 'NORD-EXPRESS', 5)
train(6.0, 4.0, 'fume', '701', 'CALAIS', 5)
# la nef en berceau, sur deux rangées de colonnes de fonte
verriere(-16, 16, 2.4, 92.4, 9.0, 19.0, 6.0, 'arc')
for s in (-1, 1):
    for y in np.arange(2.4, 92.5, 6.0):
        cyl(s*9.6, y, 0, .28, 9.0, 'ironG', 14); lathe(s*9.6, y, 0, [(.42, 0), (.42, .4), (.3, .55)], 'ironG', 14, cap=False); lathe(s*9.6, y, 8.6, [(.3, 0), (.55, .4)], 'ironG', 14, cap=False)
        tube([(s*9.6, y, 8.8), (s*12.8, y, 11.6), (s*16, y, 9.0)], .07, 'ironG', 6)
    bx(min(s*9.5, s*9.7), max(s*9.5, s*9.7), 2.4, 92.4, 8.8, 9.3, 'ironG', .02)
    bx(min(s*16.5, s*17.5), max(s*16.5, s*17.5), -26, 92, 0, 9.2, 'joint', 0); bx(min(s*15.9, s*16.6), max(s*15.9, s*16.6), 44, 92, 0, 9.2, 'pierreN', 0)
    with G.at(s*15.95, 0, 0, rz=-s*pi/2): mur_gare(*((-44, 25.4) if s > 0 else (-25.4, 44)), 9.2, 5.3, 1 if s > 0 else 0)
# le pignon du fond, la grande rosace vitrée qui s'ouvre sur la nuit
with G.at(0, 92.4, 0):
    for t in np.linspace(.15, pi-.15, 11): line((0, 0, 9), (15.5*math.cos(t), 0, 9+9.5*math.sin(t)), .08, 'ironG', 5)
    for rr in (4, 8, 12): tube([(rr*math.cos(t)*1.3, 0, 9+rr*.78*math.sin(t)) for t in np.linspace(0, pi, 24)], .07, 'ironG', 6)
ville_fond(100, 150, 30)
for s in (-1, 1):
    for k, y in enumerate((-12, 2, 16, 30)):
        with G.at(s*(17.2+3), y+7, 0, rz=-s*pi/2): palais(14, 5, 4.8, 4.0, 5, 'pierreN', 2.6, .75)
# le hall : poutre d'enseigne, horloge sur colonne, tableau, panneaux, buffet, fleuriste, charrette, kiosque, bagages
bx(-16, 16, 2.1, 2.6, 8.3, 9.4, 'ironG', .04)
for z in (8.37, 9.33): bx(-16, 16, 2.04, 2.1, z-.04, z+.04, 'brass', .01)
text('CHEMIN DE FER DU NORD', 0, 2.02, 8.85, .56, 'brass')
horloge_reine(0, 2.3, 11.3, 1.0, 9.42, 2.3); line((0, 2.4, 13.4), (0, 2.4, 16.5), .05, 'ironG')
CX, CY = -12.2, -5.6
cyl(CX, CY, 0, .22, 4.2, 'ironG', 14); lathe(CX, CY, 0, [(.55, 0), (.55, .3), (.28, .7)], 'ironG', 14, cap=False)
lathe(CX, CY, 4.1, [(.5, 0), (.62, .12), (.62, 1.5), (.5, 1.62), (.0, 2.1)], 'ironG', 4, smooth=False)
for a in range(4):
    with G.at(CX, CY, 4.95, rz=a*pi/2): horloge_belle(0, -.52, 0, .42, 'ironG'); sculpture('horloge', 0, -.58, 0, 'doreH', .38)
S['block'].append((CX, CY, .7))
tableau(10.6, -1.2, 2.4, 'DÉPARTS', ('Calais  ·  Voie 2  ·  21 h 10', 'Lille  ·  Voie 1  ·  21 h 35', 'Bruxelles  ·  Voie 4  ·  22 h 05'))
panneau(-6.0, 2.0, 6.6, 'VOIE 1', 1.6); panneau(6.0, 2.0, 6.6, 'VOIE 2', 1.6)
for s in (-1, 1): line((s*6.0-.7, 2.03, 7.1), (s*6.0-.7, 2.03, 8.4), .02, 'iron'); line((s*6.0+.7, 2.03, 7.1), (s*6.0+.7, 2.03, 8.4), .02, 'iron')
with G.at(-16.0, -5.0, 0, rz=pi/2):   # le buffet de la gare
    bx(-4, 4, -.3, .3, 0, 4.2, 'woodR', .05)
    for x in (-2.2, 0, 2.2): bx(x-.9, x+.9, -.34, -.3, .4, 3.2, 'fen', .01); bx(x-.95, x+.95, -.4, -.3, 3.2, 3.35, 'woodL', .02)
    bx(-3.2, 3.2, -.5, -.3, 3.55, 4.1, 'ardoise', .02); text('BUFFET DE LA GARE', 0, -.52, 3.82, .3, 'brass')
    for x in (-1.6, 1.6): table(x, -2.0); chair(x-.6, -2.0, rz=1.5); chair(x+.6, -2.0, rz=-1.5)
fleuriste(9.0, -4.4); charrette_b(-8.4, -4.6); kiosque(12.4, -13.4); guichet_gare(9.2, -9.0)
bench(-3.8, -7.0, vers=(-3.8, -12)); bench(3.8, -7.0, vers=(3.8, -12)); bagages(2.6, .4); bagages(-11.6, .4)
for x, y in ((-13.0, -1.0), (13.0, -1.0), (-4.8, 1.4), (4.8, 1.4)): cyl(x, y, 0, .34, .55, 'pot', 16); leaves([(x+RR.uniform(-.5, .5), y+RR.uniform(-.5, .5), .7+RR.uniform(0, 1.0)) for _ in range(160)], .16, 'leaf'); S['block'].append((x, y, .55))
for x, n in ((-7, 'L0'), (0, 'L1'), (7, 'L2')): globe(x, -4.5, 6.4, n, 900, 9.0)
for x in (-12.5, 12.5): globe(x, -10.0, 5.2, None, 560, 9.0)
for k in range(16): vapeur(RR.uniform(-12, 12), RR.uniform(14, 62), RR.uniform(6.5, 13), RR.uniform(2.4, 4.2), .9, 2.2, 1.6, .7)
# la rose des vents incrustée dans le dallage du hall
__import__('int89').marbre('marbreN', '#3a3430', '#1e1814', '#8a7e70', .2)
for r0, r1, m in ((2.5, 2.62, 'brass'), (3.3, 3.42, 'brass'), (2.62, 3.3, 'marbreN')): lathe(0, -9.6, .012, [(r0, 0), (r1, 0), (r1, .005), (r0, .005)], m, 64, cap=False)
for q in range(16):
    a = q*pi/8; L_ = 2.45 if q % 4 == 0 else (1.75 if q % 2 == 0 else 1.15); w = .17
    for e, m in ((-w, 'stone'), (w, 'marbreN')): slab([(0, -9.6), ((.42*math.cos(a+e*2.2)), -9.6+.42*math.sin(a+e*2.2)), (L_*math.cos(a), -9.6+L_*math.sin(a))][::1 if e > 0 else -1], .012, .02+.001*(q % 4 == 0), m)
for q, t in enumerate(('E', 'N', 'O', 'S')): a = q*pi/2; text(t, 2.96*math.cos(a), -9.6+2.96*math.sin(a), .024, .4, 'brass', rx=0)
S['walk'] += [[(-14, -15.5, 0), (14, -15.5, 0), (14, 1.8, 0), (-14, 1.8, 0)], [(-4, 1.8, 0), (4, 1.8, 0), (4, 16, 0), (-4, 16, 0)]]
S['pts'].update(start=[0, -10, 0])
go('gare_n', dict(pos=(0, -31.5, 14.0), look=(0, 5.0, 1.4), fov=44), ['L0', 'L1', 'L2'], fog=('#3a4078', 26, 120, .55))
