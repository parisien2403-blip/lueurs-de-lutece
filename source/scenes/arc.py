from riche import *; from far import *; from mon import *
from nuit89 import *
# la place de l'Étoile en 1889, d'après la photographie colorisée de Germain : l'Arc de Triomphe aux vraies proportions (45 m de large, 49,5 de haut, 22 de profondeur ; ici à l'échelle .56), vu de trois quarts, sur son terre-plein rond bordé de bornes et de chaînes. Pas de flamme : elle date de 1923
reset(84); std(); lampmat(); S = G.sem
sky('#1a2a66', '#7468a8', '#f2a878', sun=(.5, .55, .5), sunE=2.0, suncol=(.66, .72, 1), strength=.72, clouds=('#d898a0', .8), cscale=1.4, hor=.18, stars=2)
arealight(-4, -20, 18, 16, 1100, (.55, .62, 1), (0, 4, 0)); arealight(16, 0, 26, 14, 1500, (.6, .68, 1), (2, 20, 10))
pierre('pA', '#d8ccb2', '#b4a68a', '#e6dac0', '#f4ead2', '#5c4f3c', var=.09, sc=1.0, mq=.05); M('pS', '#cdbfa4', '#9c8d72', scale=1.5, bump=.14, var=.12, rough=.75); M('sab', '#bfae90', '#94836a', scale=12, bump=.4, var=.14, rough=.95)
cobbles(-34, 34, -7.2, 8, 0, .4, fan=True); [cobbles(a, b, -7.2, 8, 0, .8) for a, b in ((-48, -34), (34, 48))]; cobbles(-48, 48, 8, 62, 0, .9); bx(-80, 80, -30, 110, -.5, -.12, 'joint')
K = .56; W, D, H = 45 * K, 22.5 * K, 49.5 * K; aw, ah = 14.6 * K, 29.2 * K; bw_, bh = 8.4 * K, 18.7 * K; CY, ROT = 21.0, .40
# ---- le terre-plein rond : bordure, sable, bornes et chaînes, réverbères
RT = 21.5
A = np.linspace(0, 2 * pi, 97)[:-1]; EL = lambda r, a: (r * 1.16 * math.cos(a), CY + r * .86 * math.sin(a))
slab([EL(RT, a) for a in A], -.05, .16, 'stoneD'); slab([EL(RT - .35, a) for a in A], .16, .175, 'stone'); slab([EL(RT - 2.6, a) for a in A], .175, .19, 'sab')
nb = 64
for k in range(nb):
    a = k * 2 * pi / nb; x, y = EL(RT - 2.8, a); a2 = (k + 1) * 2 * pi / nb; x2, y2 = EL(RT - 2.8, a2)
    if min(abs(a - 1.5 * pi), 9) < .20: continue   # l'allée d'entrée
    lathe(x, y, .17, [(.2, 0), (.2, .12), (.15, .16), (.14, .72), (.17, .76), (.13, .84), (0, .9)], 'pA', 10)
    if abs(a2 - 1.5 * pi) >= .20: tube([(x + (x2 - x) * t, y + (y2 - y) * t, .86 - .34 * math.sin(pi * t)) for t in np.linspace(0, 1, 9)], .022, 'iron', 5)
def groupe(x, z, sens):   # les hauts-reliefs : le Départ des volontaires (à droite), le Triomphe (à gauche)
    m = 'pS'; bx(x - 2.5, x + 2.5, -1.25, .1, 0, z - .35, 'pA', .04); bx(x - 2.75, x + 2.75, -1.5, .1, z - .35, z, 'pS', .05); bx(x - 2.7, x + 2.7, -1.45, .1, 0, .7, 'pA', .05)
    sculpture('victoire', x + .1 * sens, -.55, z + 3.3, m, 1.95, .12 * sens); [tube([(x + q * .4, -.35, z + 5.2), (x + q * 1.4, -.25, z + 6.3), (x + q * 2.2, -.2, z + 5.9), (x + q * 1.6, -.2, z + 4.9)], [.28, .36, .30, .10], m, 8) for q in (-1, 1)]
    if sens > 0: L = (('neptune', -.95, -.75, 0, 1.75, .3), ('apotre', .0, -.55, .5, 1.75, 0), ('saintlouis', .95, -.7, .1, 1.7, -.3), ('venus', -1.75, -.4, .4, 1.5, .4), ('eveque', 1.75, -.35, .6, 1.5, -.3), ('neptune', .35, -.95, -.1, 1.25, -.2))
    else: sculpture('roi', x + .2, -.55, z + 1.0, m, 1.15, -.25); L = (('neptune', -.2, -1.0, 0, 1.55, .1), ('venus', 1.55, -.7, .0, 1.65, -.3), ('apotre', -1.6, -.6, .1, 1.7, .35), ('naiade', .85, -1.05, .0, 1.45, -.2), ('saintlouis', 1.9, -.3, 1.0, 1.4, -.4))
    for n, dx, dy, dz, s, rz in L: sculpture(n, x + dx, dy, z + dz, m, s, rz)
    for k in range(9): a = pi * (k + .5) / 9; tube([(x, -.1, z + 3.0), (x + 2.1 * math.cos(a), -.12, z + 3.4 + 2.9 * math.sin(a))], [.5, .12], m, 6)   # drapeaux et boucliers derrière
def panneau(x, z, w, h):
    for e, d, mm in ((0, -.16, 'pS'), (.18, -.06, 'pA'), (.30, -.24, 'pS')): bx(x - w / 2 + e, x + w / 2 - e, d, .05, z + e, z + h - e, mm, .03)
    r = random.Random(int(x * 10 + z)); [sculpture(r.choice(('apotre_p', 'vierge_p', 'saintlouis_p', 'eveque_p')), x + q, -.30 - r.uniform(0, .14), z + .34, 'pS', (h - .7) / 2.05 * r.uniform(.8, 1.0), r.uniform(-.7, .7)) for q in np.linspace(-w / 2 + .6, w / 2 - .6, int(w / .52))]; sculpture('roi', x + .2, -.32, z + .34, 'pS', (h - .8) / 3.0, 0)
def face(L_, dw, dh, piles, cote=False):   # une façade entière, tournée vers -y ; L_ largeur
    m = 'pA'; zi = dh - dw / 2   # imposte
    # soubassement mouluré, assises de pierre
    for x0, x1 in ((-L_ / 2, -dw / 2), (dw / 2, L_ / 2)): bx(x0 - .28, x1 + .28, -.34, .1, 0, 1.2, m, .05); bx(x0 - .18, x1 + .18, -.24, .1, 1.2, 1.5, 'pS', .05); bx(x0 - .1, x1 + .1, -.14, .1, 1.5, 5.0, m, .03); bx(x0 - .2, x1 + .2, -.26, .1, 5.0, 5.3, 'pS', .04); masonry(x0, x1, 5.3, 16.2 * 1.0, -.01, m, 1.15, .52, d=.06, core=False, jit=.008)
    # l'arche : tableaux, archivolte moulurée, clef sculptée
    for w_, t, d in ((dw, .62 if not cote else .4, -.20), (dw + (1.24 if not cote else .8), .16, -.30)): ring(w_, dh + (w_ - dw) / 2, t, d, .05, 'pS', 0, 0, n=23)
    lathe(0, -.35, dh - .1, [(.28, 0), (.42, .4), (.46, .9), (.30, 1.3)], 'pS', 12); ball(0, -.62, dh + .6, .3, 'pS', (1, .8, 1.3))
    # l'imposte à grecque, tout autour
    zc = 16.2 * .98 if not cote else 16.2 * .98; z_ = 10.35
    for x0, x1 in ((-L_ / 2, -dw / 2), (dw / 2, L_ / 2)):
        bx(x0 - .25, x1 + .25, -.38, .1, z_ + .62, z_ + .95, 'pS', .05); bx(x0 - .05, x1 + .05, -.14, .1, z_, z_ + .62, m, .03); bx(x0 - .1, x1 + .1, -.2, .1, z_ - .14, z_, 'pS', .02)
        for q in np.arange(x0 + .3, x1 - .1, .55): tube([(q - .2, -.17, z_ + .12), (q - .2, -.17, z_ + .5), (q + .2, -.17, z_ + .5), (q + .2, -.17, z_ + .25), (q, -.17, z_ + .25), (q, -.17, z_ + .36)], .028, 'pS', 4)
for k in range(4):   # quatre façades : deux grandes, deux petites
    grand = k % 2 == 0; L_ = W if grand else D; dd = D / 2 if grand else W / 2
    with G.at(0, CY, .17, rz=ROT):
        with G.at(0, 0, 0, rz=k * pi / 2):
            with G.at(0, -dd, 0):
                if grand: face(W, aw, ah, 0)
                else: face(D, bw_, bh, 0, True)
                if grand and k == 0:
                    xp = (aw / 2 + W / 2) / 2; groupe(-xp, 5.3 - 1.6, -1); groupe(xp, 5.3 - 1.6, 1)
                    for s in (-1, 1): panneau(s * xp, 12.0, 5.6, 3.3); sculpture('victoire', s * (aw / 2 - .1), -.35, ah - 1.9, 'pS', 1.55, s * .3); tube([(s * (aw / 2 + .3), -.2, ah - .2), (s * (aw / 2 - 1.3), -.2, ah + .75)], [.32, .10], 'pS', 7)
                elif k == 3 or k == 1: [panneau(s * (bw_ / 2 + D / 2) / 2, 12.0, 3.0, 3.3) for s in (-1, 1)] if False else panneau(0, 12.0, 6.6, 3.3)
                # le grand entablement : architrave, frise de figures, denticules, corniche à consoles
                z = 17.2; bx(-L_ / 2 - .1, L_ / 2 + .1, -.18, .1, z - .9, z - .55, 'pS', .03); bx(-L_ / 2 - .16, L_ / 2 + .16, -.26, .1, z - .3, z, 'pS', .04); bx(-L_ / 2, L_ / 2, -.10, .1, z, z + 1.35, 'pA', .02)
                r = random.Random(k); n = int(L_ / .44); [sculpture(r.choice(('apotre_p', 'vierge_p', 'saintlouis_p', 'eveque_p')), -L_ / 2 + .3 + i * (L_ - .6) / (n - 1), -.2, z + .06, 'pS', .56, r.uniform(-.8, .8)) for i in range(n)] if k in (0, 3, 1) else None
                z += 1.35; bx(-L_ / 2 - .2, L_ / 2 + .2, -.34, .1, z, z + .22, 'pS', .03); boxes([(x, -.42, z + .36) for x in np.arange(-L_ / 2 - .1, L_ / 2 + .2, .36)], (.18, .3, .24), 'pS', .02); bx(-L_ / 2 - .75, L_ / 2 + .75, -.92, .1, z + .48, z + .85, 'pA', .05); bx(-L_ / 2 - .9, L_ / 2 + .9, -1.06, .1, z + .85, z + 1.05, 'pS', .04); [ball(x, -1.08, z + .95, .17, 'pS', (1, .8, 1.1)) for x in np.arange(-L_ / 2 - .5, L_ / 2 + .6, 1.55)]
                # l'attique : boucliers aux noms de victoires entre des pilastres d'épées, corniche, acrotères à têtes
                z += 1.05; bx(-L_ / 2 + .1, L_ / 2 - .1, 0, .3, z, z + 4.2, 'pA', .03); bx(-L_ / 2, L_ / 2, -.1, .1, z, z + .9, 'pA', .03); bx(-L_ / 2 - .05, L_ / 2 + .05, -.2, .1, z + .9, z + 1.1, 'pS', .03)
                nb_ = 11 if grand else 5
                for i in range(nb_): x = -L_ / 2 + L_ * (i + .5) / nb_; plate([(x + .62 * math.cos(a), z + 2.35 + .62 * math.sin(a)) for a in np.linspace(0, 2 * pi, 25)[:-1]], -.26, .02, 'pS'); ball(x, -.24, z + 2.35, .46, 'pA', (1, .28, 1)); tube([(x + .54 * math.cos(a), -.27, z + 2.35 + .54 * math.sin(a)) for a in np.linspace(0, 2 * pi, 25)], .04, 'pA', 6)
                for i in range(nb_ + 1): x = min(max(-L_ / 2 + L_ * i / nb_, -L_ / 2 + .3), L_ / 2 - .3); bx(x - .26, x + .26, -.16, .05, z + 1.1, z + 3.55, 'pA', .03); bx(x - .08, x + .08, -.22, -.14, z + 1.35, z + 3.3, 'pS', .02); bx(x - .2, x + .2, -.22, -.14, z + 2.75, z + 2.88, 'pS', .02)
                bx(-L_ / 2 - .2, L_ / 2 + .2, -.35, .1, z + 3.55, z + 3.8, 'pS', .03); bx(-L_ / 2 - .55, L_ / 2 + .55, -.7, .3, z + 3.8, z + 4.2, 'pA', .05); bx(-L_ / 2 - .2, L_ / 2 + .2, -.3, .1, z + 4.2, z + 4.75, 'pA', .04)
                for x in np.linspace(-L_ / 2, L_ / 2, 12 if grand else 7): lathe(x, -.2, z + 4.7, [(.26, 0), (.30, .2), (.2, .45), (.12, .6), (0, .72)], 'pS', 12); [ball(x + q, -.24, z + 4.82, .13, 'pS') for q in (-.42, .42)]
ZT = 17.2 + 1.35 + 1.05
with G.at(0, CY, .17, rz=ROT):
    # le corps : quatre piles, la grande voûte à caissons et la traverse
    for sx in (-1, 1):
        for sy in (-1, 1): bx(*sorted((sx * aw / 2, sx * W / 2)), *sorted((sy * bw_ / 2, sy * D / 2)), 0, ah + .4, 'pA', .03)
    n = 22; T = np.linspace(0, pi, n + 1); zc = ah - aw / 2
    for sy in (-1, 1):
        for sx in (-1, 1):   # les écoinçons pleins des façades, de part et d'autre
            y0, y1 = sorted((sy * bw_ / 2, sy * D / 2)); Q = [(sx * aw / 2 * math.cos(a), zc + aw / 2 * math.sin(a)) for a in np.linspace(0, pi / 2, 14)] + [(0, 16.9), (sx * aw / 2, 16.9)]; plate(Q if sx > 0 else Q[::-1], y0, y1, 'pA')
    for a, b in zip(T[:-1], T[1:]): quad((aw / 2 * math.cos(a), -D / 2, zc + aw / 2 * math.sin(a)), (aw / 2 * math.cos(b), -D / 2, zc + aw / 2 * math.sin(b)), (aw / 2 * math.cos(b), D / 2, zc + aw / 2 * math.sin(b)), (aw / 2 * math.cos(a), D / 2, zc + aw / 2 * math.sin(a)), 'pA')
    for t in np.linspace(.09, pi - .09, 11):
        for y in np.linspace(-D / 2 + .7, D / 2 - .7, 9): cx, cz = (aw / 2 - .08) * math.cos(t), zc + (aw / 2 - .08) * math.sin(t); [ball(cx, y, cz, .2, 'pS', (.7, 1, .7))]
    for y in np.linspace(-D / 2 + .05, D / 2 - .05, 10): tube([((aw / 2 - .05) * math.cos(t), y, zc + (aw / 2 - .05) * math.sin(t)) for t in T], .11, 'pS', 6)
    for sx in (-1, 1):   # au-dessus des petites arches latérales
        x0, x1 = sorted((sx * aw / 2, sx * W / 2)); zb = bh - bw_ / 2
        for sy in (-1, 1): Q = [(sy * bw_ / 2 * math.cos(a), zb + bw_ / 2 * math.sin(a)) for a in np.linspace(0, pi / 2, 12)] + [(0, ah + .4), (sy * bw_ / 2, ah + .4)]; V = [(x0, y, z) for y, z in Q] + [(x1, y, z) for y, z in Q]; m_ = len(Q); G.add(V, [np.arange(m_)[None], np.arange(m_)[::-1][None] + m_, np.array([[i, (i + 1) % m_, (i + 1) % m_ + m_, i + m_] for i in range(m_)])], 'pA')
    bx(-W / 2, W / 2, -D / 2, D / 2, ah + .4, ZT + 4.2, 'pA', .02); bx(-W / 2 + 1, W / 2 - 1, -D / 2 + 1, D / 2 - 1, ZT + 4.2, ZT + 5.2, 'pA', .05)
    lamp_light(0, -1.5, 5.0, None, 1100, (1, .74, .44), .8); lamp_light(0, 3.5, 8.0, None, 700, (1, .76, .48), .8)
    for x, y, z, e in ((-9.6, -12.6, 3.0, 1500), (9.6, -12.6, 3.0, 1500), (-3.6, -12.8, 3.0, 800), (3.6, -12.8, 3.0, 800), (-17.6, -3, 3.0, 1300), (-17.6, 3.5, 3.0, 900)): lamp_light(x, y, z, None, e, (1, .74, .44), .6)
# ---- les réverbères de la place, les marronniers en couronne, les hôtels des Maréchaux entre les avenues
for a, nm in ((1.5 * pi - .42, 'L0'), (1.5 * pi + .42, 'L1'), (1.5 * pi - .95, 'L2'), (1.5 * pi + .95, 'L2'), (1.5 * pi - 1.5, None), (1.5 * pi + 1.5, None)): x, y = EL(RT - 1.0, a); lamppost(x, y, .17, 3.6, nm, 680)
for x, nm in ((-19, 'L0'), (19, 'L1'), (-7.9, None), (8.2, None)): lamppost(x, -8.4, 0, 3.6, nm, 640)
r = random.Random(11)
for k in range(34):   # une couronne d'arbres derrière la place
    a = -.18 + k * (pi + .36) / 33; x, y = 39 * 1.12 * math.cos(a), CY + 5 + 31 * math.sin(a)
    if abs(((a + .1) % .52) - .26) < .055: continue
    tree(x, y, 0, 7.2 + r.uniform(-.6, 1.2), 3.0, 'leafA' if k % 2 else 'leaf', 9000, 400 + k, ring_=False)
for k in range(11):
    a = .02 + k * (pi - .04) / 10; x, y = 55 * 1.1 * math.cos(a), CY + 8 + 40 * math.sin(a)
    with G.at(x, y, 0, rz=a + pi / 2 - pi): house(13, 8, 4, ['lime', 'plasterD', 'lime'][k % 3], False, 'mansard', 'slate', 3.0, shut=None, dorm=4, jetty=0, balc=.6)
city(-90, 90, 84, 130, 0, 6, lambda x, y: False, 5, .5, 1.0, None, 1.4)
[tree(s * 23.0, -10.4, 0, 5.4, 2.4, 'leafA', 9000, 470 + s, ring_=True) for s in (-1, 1)]; S['block'] += [(s * 23.0, -10.4, .7) for s in (-1, 1)]; bench(3.4, -9.2, 0); bench(11.2, -9.2, 0); morris(15.6, -9.6); S['block'].append((15.6, -9.6, .9))
paving(-38, 38, -20, -7.5, 0, 1.2, .8, 'stone', h=.24); boxes([(x, -7.4, -.03) for x in np.arange(-38, 38, 1.1)], (1.06, .28, .24), 'stoneD', .04)
bouche(-12.4, -11.6)
S['block'] += [(EL(RT - 2.8, k * 2 * pi / nb)[0], EL(RT - 2.8, k * 2 * pi / nb)[1], .3) for k in range(nb) if abs(k * 2 * pi / nb - 1.5 * pi) >= .2]
S['walk'] += [[(-19, -12.8, 0), (19, -12.8, 0), (20, 0, 0), (-20, 0, 0)], [(-3.4, -.5, 0), (3.4, -.5, 0), (3.4, 6, 0), (-3.4, 6, 0)], [(-15, 5.0, 0), (15, 5.0, 0), (17, 12, 0), (-17, 12, 0)]]
S['pts'].update(start=[0, -10.4, 0]); S['exits'].update(sortie=[0, -13.2, 1])
import bpy
[setattr(o, 'visible_glossy', False) for o in bpy.data.objects if o.type == 'LIGHT']
go('arc', dict(pos=(0, -41, 15.5), look=(0, 13, 8.0), fov=43), ['L0', 'L1', 'L2'], fog=('#9a80a8', 50, 150, .5, 0))
