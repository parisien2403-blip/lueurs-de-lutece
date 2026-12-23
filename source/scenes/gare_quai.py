from gare_kit import *
# Le quai de Saint-Lazare, vu de côté : on longe le train de gauche à droite (locomotive, voitures numérotées, fourgon de queue).
# Un même train pour les trois tronçons ; seul le cadrage change.  usage : gare_quai.py 1|2|3
SEG = int([a for a in sys.argv if a in ('1', '2', '3')][0]); CX = {1: 11.0, 2: 36.5, 3: 62.0}[SEG]
GARE = 'n' if 'nord' in sys.argv else 'sl'
SL = GARE == 'sl'
reset(50+SEG); std(); lampmat(); mats(); S = G.sem
nuit_gare()
arealight(CX, -9, 13, 24, 330, (.6, .68, 1), (CX, 2, 0)); arealight(CX, 12, 15, 34, 260, (.55, .64, 1), (CX, 8, 0))
M('ombre', '#2a1e18', '#1a120e', scale=3, bump=.2, var=.1); Glow('rideau', '#ffc078', 1.8, .3, '#f0a060'); Glow('lanterneR', '#ff3a2a', 8, .1)
RR = random.Random(SEG+(0 if SL else 10))
Y = 4.4; ZQ = .5            # axe de la voie, hauteur du quai
X0, X1 = -30, 110
# le quai : dalles, bordure blanche, voie en contrebas, quai d'en face, colonnes et verrière
paving(X0, X1, -12, 2.2, ZQ, 1.1, .8, 'stone'); bx(X0, X1, -12, 2.2, 0, ZQ-.12, 'stone', .02); bx(X0, X1, 2.15, 2.45, ZQ-.02, ZQ+.01, 'clothW', .01); bx(X0, X1, 2.2, 2.6, 0, ZQ, 'stoneD', .03)
bx(X0, X1, 2.4, 13, -.08, 0, 'ballast', 0)
boxes([(x, Y, .03) for x in np.arange(X0, X1, .62)], (.26, 2.6, .08), 'wood', .02)
for s in (-1, 1): bx(X0, X1, Y+s*.72-.04, Y+s*.72+.04, .07, .2, 'rail', .01)
paving(X0, X1, 7.4, 16, ZQ, 1.1, .8, 'stone'); bx(X0, X1, 7.2, 7.4, 0, ZQ, 'stoneD', .03)
for x in np.arange(X0+2, X1, 7.0):
    cyl(x, 9.2, ZQ, .26, 8.5, 'ironG', 14); lathe(x, 9.2, ZQ, [(.42, 0), (.42, .4), (.3, .55)], 'ironG', 14, cap=False); lathe(x, 9.2, ZQ+8.1, [(.3, 0), (.6, .45)], 'ironG', 14, cap=False)
    tube([(x, 9.2, 9.0), (x, 4.0, 12.5), (x, -4.0, 14.0)], .09, 'ironG', 6); tube([(x, 9.2, 9.0), (x, 4.0, 11.4), (x, -4, 12.6)], .05, 'ironG', 5)
    for k in range(6): t = k/5; line((x, 9.2-t*13.2, 9.0+t*5.0), (x, 9.2-(t+.1)*13.2, 9.0+t*3.6), .03, 'ironG', 4)
for y, z in ((9.2, 9.0), (4.0, 12.5), (-4, 14)): line((X0, y, z), (X1, y, z), .07, 'ironG', 5)
for xa in np.arange(X0, X1, 3.5): quad((xa, 9.2, 9.05), (xa+3.5, 9.2, 9.05), (xa+3.5, -4, 14.05), (xa, -4, 14.05), 'verre')
# le mur de la halle : pierre, pilastres, baies allumées, affiches de voyage, becs de gaz ; la marquise de l'autre quai
with G.at(0, 18, 0): mur_gare(CX-32, CX+32, 9.6, 5.3, SEG)
bx(X0, X1, 14.6, 18, 4.9, 5.05, 'ironG', .03); [quad((xa, 14.4, 5.0), (xa+1.9, 14.4, 5.0), (xa+1.9, 17.9, 5.9), (xa, 17.9, 5.9), 'verre') for xa in np.arange(CX-32, CX+32, 2.0)]; [tube([(xa, 14.4, 5.0), (xa, 17.9, 5.9)], .04, 'ironG', 5) for xa in np.arange(CX-32, CX+32, 2.0)]
for xa in np.arange(CX-32, CX+32, .5): plate([(xa, 5.0), (xa+.46, 5.0), (xa+.23, 4.62)], 14.36, 14.42, 'vertM')
# ------------------------------------------------------------------ le train, de profil, locomotive à gauche
def voiture_cote(xa, xb, num, classe, cl='teck'):
    L = xb-xa; f = Y-1.45  # face côté quai
    bx(xa, xb, Y-1.2, Y+1.2, .78, 1.08, 'fume', .03)
    bx(xa, xb, Y-1.42, Y+1.42, 1.08, 3.2, cl, .06)
    bx(xa-.02, xb+.02, f-.04, f+.02, 1.08, 1.32, 'teckF', .03)                               # soubassement
    bx(xa, xb, f-.06, f, 2.98, 3.06, 'brass', .006); bx(xa, xb, f-.06, f, 1.36, 1.42, 'brass', .006)
    n = 8; w = L/n
    for i in range(n):
        x = xa+(i+.5)*w; porte = i % 2 == 0
        bx(x-w/2+.04, x-w/2+.1, f-.06, f, 1.42, 2.98, 'teckF', .01)
        if porte:
            bx(x-.48, x+.48, f-.05, f, 1.42, 2.96, cl, .02); bx(x-.5, x-.44, f-.08, f-.03, 1.42, 2.96, 'teckF', .01); bx(x+.44, x+.5, f-.08, f-.03, 1.42, 2.96, 'teckF', .01)
            bx(x-.34, x+.34, f-.07, f-.03, 2.2, 2.85, 'fen', .01); bx(x-.34, x+.34, f-.08, f-.04, 2.18, 2.22, 'teckF', .005)
            line((x+.38, f-.1, 1.95), (x+.38, f-.1, 2.15), .018, 'brass', 6); ball(x+.38, f-.12, 1.95, .03, 'brass')
            bx(x-.3, x+.3, f-.07, f-.03, 1.6, 1.95, 'teckF', .01); text(classe, x, f-.08, 1.78, .22, 'brass')
        else:
            bx(x-.6, x+.6, f-.04, f, 2.05, 2.85, 'rideau', .01); bx(x-.62, x+.62, f-.07, f-.03, 2.0, 2.06, 'teckF', .005); bx(x-.62, x+.62, f-.07, f-.03, 2.84, 2.9, 'teckF', .005)
            bx(x-.6, x+.6, f-.06, f-.02, 2.6, 2.85, 'clothR', .005) if classe == '1' else None
            bx(x-.55, x+.55, f-.07, f-.03, 1.5, 1.9, 'teckF', .01)
    # les marchepieds sur toute la longueur, les plaques de numéro aux deux bouts
    bx(xa+.2, xb-.2, f-.42, f-.05, .82, .88, 'wood', .02); bx(xa+.2, xb-.2, f-.28, f-.05, 1.12, 1.16, 'wood', .02)
    # la plaque de numéro, émaillée et cerclée de laiton, bien centrée sur le panneau bas de deux compartiments vitrés
    for k in (1, 5):
        xx = xa+(k+.5)*w; bx(xx-.56, xx+.56, f-.075, f-.045, 1.45, 1.97, 'brass', .01); bx(xx-.5, xx+.5, f-.085, f-.07, 1.49, 1.93, 'emailB', .005)
        text(str(num), xx, f-.09, 1.71, .38, 'email')
    # le toit bombé et ses lanternes à huile
    for k in range(9): t = k/8*pi; box((xa+xb)/2, Y-1.45*math.cos(t), 3.2+.36*math.sin(t), L, .55, .07, 'zinc', .02, rx=t-pi/2)
    for x in np.arange(xa+1.6, xb-1, 3.2): lathe(x, Y, 3.5, [(.14, 0), (.12, .2), (.16, .24), (.05, .34), (0, .36)], 'fume', 10)
    # le châssis : trois essieux, roues à rayons, ressorts à lames, boîtes d'essieu
    for xx in (xa+2.0, (xa+xb)/2, xb-2.0):
        with G.at(xx, f+.35, .5, rz=pi/2): roue(0, 0, 0, .5, 'fume', 10)
        for k in range(5): bx(xx-.9+k*.08, xx+.9-k*.08, f+.25, f+.35, .95+k*.035, .99+k*.035, 'iron', .01)
        bx(xx-.14, xx+.14, f+.2, f+.36, .38, .62, 'iron', .02)
    for xx in (xa, xb):  # tampons et attelage
        for d in (-.9, .9): tube([(xx, Y+d, 1.0), (xx+(-.35 if xx == xa else .35), Y+d, 1.0)], .09, 'iron', 10)
def fourgon(xa, xb):
    f = Y-1.45; bx(xa, xb, Y-1.2, Y+1.2, .78, 1.08, 'fume', .03); bx(xa, xb, Y-1.42, Y+1.42, 1.08, 3.2, 'locoM', .06)
    bx(xb-3.2, xb-.2, Y-1.5, Y+1.5, 3.2, 4.2, 'locoM', .05); bx(xb-3.1, xb-.3, f-.12, f-.08, 3.4, 3.95, 'fen', .01)
    for x in (xa+2.2, xa+5.0): bx(x-.9, x+.9, f-.05, f, 1.4, 2.95, 'teckF', .02); line((x, f-.1, 1.5), (x, f-.1, 2.9), .02, 'iron')
    text('FOURGON', (xa+xb)/2-1.5, f-.07, 2.4, .34, 'brass'); bx(xa+.2, xb-.2, f-.42, f-.05, .82, .88, 'wood', .02)
    for xx in (xa+2.0, xb-2.0):
        with G.at(xx, f+.35, .5, rz=pi/2): roue(0, 0, 0, .5, 'fume', 10)
    lathe(xb+.1, Y-1.0, 2.2, [(.12, 0), (.14, .2), (.05, .32)], 'fume', 10); ball(xb+.18, Y-1.0, 2.3, .08, 'lanterneR')
    lamp_light(xb+.4, Y-1.0, 2.3, None, 30, (1, .2, .15), .05)

# la seconde rame, à quai de l'autre côté, fenêtres allumées dans la vapeur
with G.at(0, 8.9, -.0):
    for q in range(-3, 4): voiture_cote(CX+q*12.8-6.2, CX+q*12.8+6.3, 7+q, '2', 'locoM')
# locomotive et tender (construits le long de y, tournés pour courir le long de x, avant à gauche)
XL = 0.0
with G.at(XL, Y, 0, rz=-pi/2): locomotive(0, 0, 'locoV' if SL else 'locoM', '120' if SL else '2.121', 'BRETAGNE' if SL else 'NORD-EXPRESS')
x = XL+14.8+.3; NUM = []
for k, (num, cl) in enumerate(((1, '1'), (2, '1'), (3, '2'), (4, '2'))):
    voiture_cote(x, x+12.5, num, cl); NUM.append((num, x+6.25)); x += 12.8
fourgon(x, x+8.0)
S['pts'].update({'voiture%d' % n: [xc, 2.0, ZQ] for n, xc in NUM})
# la vapeur : la cheminée, les cylindres, et une brume qui traîne le long du train
if SEG == 1:
    for k in range(8): vapeur(XL+.85+k*.35+RR.uniform(-.3, .3), Y+.2*k, 4.6+k*.8, .6*(1+k*.5), 7.0*(1-k*.09), 1.25, 1.1, .9)
    for d in (-1, 1): vapeur(XL+1.4, Y+d*1.4, .7, .8, 2.4, 1.6, 1.3, .6)
for k in range(10): vapeur(CX+RR.uniform(-18, 18), Y+RR.uniform(1, 3), RR.uniform(.3, 1.0), RR.uniform(.8, 1.6), .7, 2.4, 1.4, .5)
for k in range(6): vapeur(CX+RR.uniform(-18, 18), RR.uniform(6, 12), RR.uniform(5, 9), RR.uniform(2.2, 3.6), .7, 2.2, 1.6, .7)
# le quai : bancs, réverbères suspendus, bagages, horloge, plaque de voie, porteur
for x in (CX-9, CX, CX+9): globe(x, .6, 5.2, None, 950, 12.0)
for x in np.arange(CX-27, CX+28, 9): globe(x, 11.4, 5.4, None, 300, 11.0)
for x in (CX-14, CX+5): bench(x, -1.6, vers=(x, -8)) if False else None
with G.at(0, 0, ZQ):
    OB = {1: ((CX-13.5, CX+4.5), (CX-4.2, CX+9.0)), 2: ((CX-6.0, CX+10.5), (CX+2.5,)), 3: ((CX-12.0, CX+2.0), (CX-3.5, CX+12.0))}[SEG]
    for x in OB[0]: bench(x, -1.2, vers=(x, -8))
    for x in OB[1]: bagages(x, -.5)
    if SEG == 2: fleuriste(CX-12.5, -5.5)
    if SEG == 3: charrette_b(CX+8.0, -5.0)
    for x in (CX+12.5,):
        cyl(x, -3.0, 0, .12, 3.4, 'ironG', 12); horloge_belle(x, -3.2, 3.9, .46, 'ironG'); M('doreH', '#e6b24c', '#8e5a1a', metal=1, rough=.26, scale=2.2, bump=.12, var=.18); sculpture('horloge', x, -3.27, 3.9, 'doreH', .44); S['block'].append((x, -3.0, .4))
    panneau(CX+8.0, 1.2, 3.2, 'VOIE 1 · GARE DU NORD' if SL else 'VOIE 1 · MONTPARNASSE', 3.8); [line((CX+8.0+s*1.5, 1.23, 3.7), (CX+8.0+s*1.5, 1.23, 12.0), .02, 'iron') for s in (-1, 1)]
    for x in (CX-8.5, CX+15): bx(x-.35, x+.35, -.3, .3, 0, .55, 'woodR', .03); bx(x-.3, x+.3, -.25, .25, .55, .85, 'woodL', .03); S['block'].append((x, 0, .5))
S['walk'] += [[(CX-20, -10, ZQ), (CX+20, -10, ZQ), (CX+20, 1.9, ZQ), (CX-20, 1.9, ZQ)]]
S['pts'].update(start=[CX-14, -4, ZQ])
go(('quai_sl_%d' if SL else 'quai_n_%d') % SEG, dict(pos=(CX, -14.5, 6.4), look=(CX, 4.0, 2.5), fov=42), [], fog=('#3a4078', 24, 90, .5))
