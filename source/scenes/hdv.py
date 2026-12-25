import bpy
from savoir import *; import savoir as SV
V = [a for a in sys.argv if a in ('hall', 'bureau')][0]
reset(321 if V == 'hall' else 322); std(); lampmat(); Glow('horl', '#ffe2a0', 1.5, .1, '#fff0c8'); mats_h(); matieres_h(); mats_l(); S = G.sem; r = random.Random(21); nuit_h(); statue, blason = SV.statue, SV.blason
marbre('mbRo', '#a8483e', '#7a2c26', '#e0b0a0', .16); marbre('mbVe', '#3f7a5e', '#23503c', '#a8d8bc', .16); marbre('solB', '#efe6d6', '#d4c6ae', '#b0a088', .55); marbre('solV', '#3f7a5e', '#23503c', '#a8d8bc', .55)
for k_ in ('solB', 'solV'):
    for n_ in bpy.data.materials:
        if n_.name.startswith(k_):
            for q_ in n_.node_tree.nodes:
                if q_.type == 'BSDF_PRINCIPLED':
                    for i_ in q_.inputs:
                        if i_.name == 'Coat Weight': [n_.node_tree.links.remove(l_) for l_ in list(i_.links)]; i_.default_value = 0.
                        if i_.name == 'Specular IOR Level' and not i_.links: i_.default_value = .3
marbre('mbBl', '#efe6d6', '#d4c6ae', '#b0a088', .12); Glow('ens_or', '#ffc860', 1.4, .1, '#ffe0a0'); pierre('pilB', '#dccfb6', '#bcac90', '#e8dcc6', '#f2e8d4', '#8a7a60', var=.06, sc=1.1, mq=.1)
if V == 'hall':
    # le hall d'accueil de l'Hôtel de Ville : arcades de pierre, grand escalier d'honneur à double volée, comptoir d'accueil, nef de Paris en mosaïque
    XW = 10.4; YB = 9.6; H1 = 5.6; H2 = 11.6
    arealight(0, -21, 12, 15, 760, (1, .86, .68), (0, 0, 1)); arealight(0, -2, 11, 15, 560, (1, .82, .6), (0, 0, 0)); arealight(0, 6, 10.5, 8, 260, (1, .8, .56), (0, 9, 3))
    # le dallage de marbre et la nef de Paris
    a = 1.04; n = 11; P1 = [(i*a, j*a, -.03) for i in range(-n, n+1) for j in range(-13, 10)]; boxes([p for p in P1 if (round(p[0]/a)+round(p[1]/a)) % 2], (a-.01, a-.01, .06), 'solB', .008); boxes([p for p in P1 if not (round(p[0]/a)+round(p[1]/a)) % 2], (a-.01, a-.01, .06), 'solV', .008); bx(-14, 14, -15, 12, -.2, -.05, 'joint')
    cy = -5.0
    for q0, q1, m, z_ in ((2.5, 2.75, 'or_', .008), (2.3, 2.5, 'mbRo', .008), (0, 2.3, 'lvN', .006)):
        T = np.linspace(0, 2*pi, 73)[:-1]; n_ = len(T)
        if q0: G.add([(q*math.cos(t), cy+q*math.sin(t), z_) for q in (q0, q1) for t in T], [np.array([[k, (k+1) % n_, n_+(k+1) % n_, n_+k][::-1] for k in range(n_)])], m)
        else: G.add([(q1*math.cos(t), cy+q1*math.sin(t), z_) for t in T], [np.array([list(range(n_))])], m)
    nef = lambda P, m, z_=.012: G.add([(x, cy+y, z_) for x, y in P], [np.array([list(range(len(P)))])], m)
    nef([(-1.4, -.5), (-1.0, -1.05), (1.0, -1.05), (1.4, -.5)], 'mbBl'); nef([(-.05, -.45), (.05, -.45), (.05, 1.5), (-.05, 1.5)], 'mbBl'); nef([(.12, -.35), (1.15, -.35), (.12, 1.35)], 'mbBl'); nef([(-.12, -.35), (-.12, 1.1), (-.95, -.35)], 'mbBl'); nef([(.05, 1.5), (.6, 1.62), (.05, 1.78)], 'mbRo'); [nef([(-1.55+k*.55, -1.32), (-1.27+k*.55, -1.22), (-1.0+k*.55, -1.32), (-1.27+k*.55, -1.42)], 'or_') for k in range(6)]
    def colm(x, y, z, h, rr=.24, m='mbRo'):
        bx(x-rr*1.6, x+rr*1.6, y-rr*1.6, y+rr*1.6, z, z+.3, 'pilB', .03); lathe(x, y, z+.3, [(rr*1.4, 0), (rr*1.45, .07), (rr*1.15, .12), (rr*1.25, .2), (rr*1.02, .26)], 'or_', 26); lathe(x, y, z+.54, [(rr, 0), (rr*.99, (h-1.4)*.4), (rr*.86, h-1.3)], m, 28); lathe(x, y, z+h-.78, [(rr*.9, 0), (rr*1.05, .05), (rr*.92, .1), (rr*1.1, .3), (rr*1.6, .56), (rr*1.5, .6)], 'or_', 22); [tube([(x+rr*math.cos(t), y+rr*math.sin(t), z+h-.6), (x+rr*1.5*math.cos(t), y+rr*1.5*math.sin(t), z+h-.36), (x+rr*1.8*math.cos(t), y+rr*1.8*math.sin(t), z+h-.26)], [.05, .05, .02], 'or_', 6) for t in np.arange(8)*pi/4]; bx(x-rr*1.75, x+rr*1.75, y-rr*1.75, y+rr*1.75, z+h-.2, z+h, 'pilB', .03)
    def mur(w, n, bas=True, fen=True, pas_=None):
        """mur à deux ordres : arcades aveugles et panneaux en bas, galerie à fenêtres en haut (local)"""
        bx(-w/2, w/2, 0, .5, 0, H2+.8, 'pilB', .02); p = w/n; bx(-w/2, w/2, -.14, .02, 0, .4, 'marbreN', .02)
        for i in range(n):
            x = -w/2+p*(i+.5)
            if bas and not (pas_ and pas_(x)): ring(p*.62, 4.4, .24, -.2, .02, 'pilB', x, .4, n=16); plate(arch(p*.62, 4.4, n=16, x=x, z=.4), -.02, .0, 'mur_h'); ring(p*.62+.1, 4.45, .05, -.23, -.1, 'or_', x, .4, n=16); bx(x-.18, x+.18, -.34, 0, 4.7, 5.3, 'pilB', .04)
            if fen: fen_nuit(x, 6.75, p*.42, 3.3, 'pilB', 'velours'); balustre([(x-p*.32, -.3, 6.06), (x+p*.32, -.3, 6.06)], .5, 'pilB', .22)
        for i in range(n+1):
            x = min(max(-w/2+p*i, -w/2+.4), w/2-.4)
            if not (pas_ and pas_(x)): colm(x, -.42, 0, H1-.2)
            colm(x, -.42, 6.06, 4.6, .2, 'mbVe')
        bx(-w/2, w/2, -.8, .02, H1-.2, H1+.1, 'pilB', .03); bx(-w/2, w/2, -.95, .02, H1+.1, H1+.32, 'pilB', .03); bx(-w/2, w/2, -.98, .02, H1+.32, H1+.4, 'or_', .01); bx(-w/2, w/2, -.8, .02, H1+.4, H1+.48, 'pilB', .01); corniche(w, H2-1.0, .8, 'pilB')
    for s_ in (-1, 1):
        with G.at(s_*XW, -2.4, 0, rz=-s_*pi/2): mur(24, 5)
        for y in (-12.0, -7.2, -2.4, 2.4, 7.2):
            with G.at(s_*(XW-.02), y, 0, rz=-s_*pi/2):
                k = int((y+12.1)/4.8)+(5 if s_ > 0 else 0)
                if k in (1, 3, 6, 8): bx(-.42, .42, -.62, 0, .0, 1.3, 'mbVe', .03); bx(-.5, .5, -.7, 0, 1.3, 1.4, 'or_', .02); statue(0, -.32, 1.4, 1.9, 'statue', bras=1+k % 2)
                else: tableau(0, 2.75, 2.0, 1.45, ('pt11', 'pt08', 'lv_paysage', 'pt02')[k % 4])
        for y in (-9.6, -4.8, 0, 4.8):
            with G.at(s_*(XW-.72), y, 0, rz=-s_*pi/2): D.applique(0, 3.3, -.02, 95)
    with G.at(0, YB, 0): mur(2*XW+.6, 5, bas=False, pas_=lambda x: abs(x) < 7)
    # l'escalier d'honneur : volée centrale, palier, double volée vers les galeries
    ZP = 1.98; NM = 9; mr, mg = .22, .489; stairs(-2.6, 2.6, 2.2, 0, NM, mr, mg, 'mbBl'); bx(-2.6, 2.6, 6.55, YB, 0, ZP-.06, 'pilB', .02); bx(-2.6, 2.6, 6.56, YB, ZP-.06, ZP, 'mbBl', .01); dz = (H1+.42-ZP)/14; dx = 4.6/14
    for s_ in (-1, 1):
        for k in range(14):   # volées latérales
            x0, x1 = sorted((s_*(2.6+k*dx), s_*(2.6+(k+1)*dx+.02))); bx(x0, x1, 6.9, YB, 0, ZP+(k+1)*dz, 'pilB', .01); bx(x0, x1, 6.8, YB, ZP+(k+1)*dz-.05, ZP+(k+1)*dz, 'mbBl', .01); bx(x0, x1, 7.35, YB-.4, ZP+(k+1)*dz, ZP+(k+1)*dz+.02, 'velours', .004)
        x0, x1 = sorted((s_*7.2, s_*(XW+.1))); bx(x0, x1, 6.9, YB, H1-.1, H1+.42, 'pilB', .02)
        balustre([(s_*2.8, 6.95, ZP), (s_*7.25, 6.95, H1+.42), (s_*9.8, 6.95, H1+.42)], .8, 'mbBl', .26); balustre([(s_*2.8, 2.3, .1), (s_*2.8, 6.5, ZP)], .8, 'mbBl', .26)
        bx(min(s_*2.6, s_*3.0), max(s_*2.6, s_*3.0), 2.1, 6.9, 0, .12, 'pilB', .02); [bx(min(s_*2.62, s_*2.98), max(s_*2.62, s_*2.98), 2.2+k*mg, 6.9, k*mr, (k+1)*mr, 'pilB', .01) for k in range(NM)]
        # les porte-lumières de bronze au départ de l'escalier
        bx(min(s_*2.45, s_*3.15), max(s_*2.45, s_*3.15), 1.5, 2.2, 0, 1.15, 'mbVe', .03); bx(min(s_*2.4, s_*3.2), max(s_*2.4, s_*3.2), 1.45, 2.25, 1.15, 1.25, 'or_', .02); statue(s_*2.8, 1.85, 1.25, 1.7, 'bronzeD', bras=2); x_ = s_*2.8+.34; [globe_op(x_+.24*math.cos(t), 1.75+.24*math.sin(t), 3.35, .13, 'L0') for t in np.arange(5)*2*pi/5]; globe_op(x_, 1.75, 3.65, .15, 'L0'); lamp_light(x_, 1.4, 3.3, 'L0', 210, (1, .74, .44), .3); S['block'].append((s_*2.8, 1.85, .62))
        # sous les volées : arcade et porte
        with G.at(s_*5.3, 6.88, 0): ring(1.5, 2.5, .2, -.12, .02, 'pilB', 0, 0, n=14); plate(arch(1.5, 2.5, n=14), -.04, -.01, 'chene'); [bx(q*.36-.3, q*.36+.3, -.08, -.03, .2, 1.75, 'cheneC', .02) for q in (-1, 1)]; bx(-.9, .9, -.14, 0, 2.72, 3.1, 'or_', .01) if False else None
    for k in range(NM): bx(-1.25, 1.25, 2.2+k*mg-.02, 2.2+k*mg+mg+.02, (k+1)*mr, (k+1)*mr+.02, 'velours', .005); bx(-1.25, 1.25, 2.2+k*mg-.025, 2.2+k*mg, k*mr, (k+1)*mr+.02, 'velours', .004); line((-1.25, 2.2+k*mg-.035, k*mr+.04), (1.25, 2.2+k*mg-.035, k*mr+.04), .012, 'laiton', 6)
    bx(-1.25, 1.25, 6.6, YB-.2, ZP, ZP+.02, 'velours', .004); bx(-1.25, 1.25, -12.5, -7.9, 0, .02, 'velours', .004); bx(-1.25, 1.25, -2.1, 2.2, 0, .02, 'velours', .004); [bx(q*1.16-.03, q*1.16+.03, a_, b_, .018, .025, 'or_', .001) for q in (-1, 1) for a_, b_ in ((-12.5, -7.9), (-2.1, 2.2))]
    # au palier : la porte du cabinet du préfet, sous les armes de Paris
    with G.at(0, YB-.02, ZP):
        bx(-1.3, 1.3, -.3, .02, 0, 2.62, 'mbRo', .03); bx(-1.36, 1.36, -.33, .02, 2.55, 2.66, 'or_', .02); bx(-1.0, 1.0, -.32, -.1, 0, 2.42, 'joint', .01); [(bx(min(q*.02, q*.96), max(q*.02, q*.96), -.36, -.28, 0, 2.4, 'chene', .02), bx(min(q*.14, q*.84), max(q*.14, q*.84), -.4, -.34, .2, 1.0, 'cheneC', .02), bx(min(q*.14, q*.84), max(q*.14, q*.84), -.4, -.34, 1.2, 2.25, 'cheneC', .02), ball(q*.1, -.44, 1.1, .045, 'laiton')) for q in (-1, 1)]
        bx(-2.15, 2.15, -.46, 0, 2.74, 3.3, 'or_', .02); bx(-2.08, 2.08, -.5, 0, 2.8, 3.24, 'marbreN', .01); text('CABINET DU PRÉFET', 0, -.53, 3.02, .32, 'horl'); blason(0, 4.75, 1.05, y=-1.1)
        for q in (-1, 1): D.applique(q*1.95, 1.75, -.02, 90, 'L1') if False else D.applique(q*1.95, 1.75, -.02, 90)
    # le comptoir d'accueil, à gauche
    with G.at(-6.3, -1.6, 0, rz=0):
        for (x0, x1, y0, y1) in ((-2.3, 2.3, -.7, -.05), (-2.3, -1.7, -.7, 1.6), (1.7, 2.3, -.7, 1.6)): bx(x0, x1, y0, y1, 0, 1.04, 'chene', .02); bx(x0-.06, x1+.06, y0-.06, y1+.06, 0, .14, 'cheneF', .02); bx(x0-.12, x1+.12, y0-.12, y1+.08, 1.04, 1.12, 'mbRo', .02)
        for i in range(5): x = -1.84+i*.92; bx(x-.38, x+.38, -.75, -.68, .24, .92, 'or_', .01); bx(x-.35, x+.35, -.77, -.7, .27, .89, 'cheneC', .02); bx(x-.26, x+.26, -.79, -.75, .36, .8, 'chene', .02)
        with G.at(0, -.8, .58): blason(0, 0, .52, y=0)
        for q in (-1, 1): lathe(q*2.05, -.4, 1.12, [(.07, 0), (.05, .1), (.045, 1.4), (.07, 1.5)], 'laiton', 12)
        bx(-2.3, 2.3, -.5, -.3, 2.62, 2.7, 'chene', .02); bx(-1.5, 1.5, -.55, -.25, 2.7, 3.22, 'or_', .02); bx(-1.44, 1.44, -.58, -.3, 2.76, 3.16, 'marbreN', .01); text('ACCUEIL', 0, -.61, 2.96, .34, 'horl'); lampe_v(1.35, -.4, 1.12, 'L0', 60, 1.25); bx(-.9, -.3, -.55, -.2, 1.12, 1.17, 'lvR', .01); ouvert(.2, -.4, 1.12, 0, 1.2); ball(-1.2, -.45, 1.16, .07, 'laiton'); cyl(-1.2, -.45, 1.12, .09, .02, 'marbreN', 14); pile(1.95, .3, 1.12, 4, r); [bx(-2.2+k*.02, -1.85+k*.02, .2, .45, 1.12+k*.02, 1.138+k*.02, 'paper', .002) for k in range(8)]
        bx(-2.2, 2.2, 1.95, 2.25, 0, 2.5, 'cheneF', .02); [bx(-2.15+i*.43, -1.76+i*.43, 1.9, 1.96, .12+j*.4, .47+j*.4, 'chene' if (i+j) % 3 else 'cheneC', .015) for i in range(10) for j in range(6)]; [ball(-1.955+i*.43, 1.88, .3+j*.4, .02, 'laiton') for i in range(10) for j in range(6)]
    S['block'] += [(-6.3+x, -2.0, .55) for x in (-2, -1, 0, 1, 2)]+[(-8.4, -.6, .6), (-4.2, -.6, .6), (-6.3, .5, 1.2), (-7.6, .4, .8), (-5, .4, .8)]
    # à droite : banquettes de velours, plan de Paris, urne et drapeaux
    for y in (-8.2, -4.6):
        with G.at(8.7, y, 0, rz=-pi/2): blobs([(0, -.1, .42)], [(2.3, .74, .26)], 'velours'); bx(-1.12, 1.12, -.44, .24, .1, .32, 'or_', .03); [lathe(q, e, 0, [(.02, 0), (.05, .06), (.035, .12)], 'or_', 10) for q in (-1, 1) for e in (-.36, .16)]; blobs([(0, .26, .8)], [(2.3, .22, .66)], 'velours'); [ball(q, .14, .82, .018, 'or_') for q in np.linspace(-.9, .9, 7)]
        S['block'] += [(8.7, y+q, .55) for q in (-.8, 0, .8)]; S['pts']['banc%d' % (0 if y < -6 else 1)] = [8.45, y, 0, -pi/2]
    with G.at(6.2, -.6, 0, rz=-.35):   # le grand plan de Paris sur chevalet
        [line((q*.95, .35, 0), (q*.8, 0, 2.9), .04, 'chene', 7) for q in (-1, 1)]; line((0, .95, 0), (0, .05, 2.8), .035, 'chene', 7); bx(-1.35, 1.35, -.09, 0, .95, 2.75, 'or_', .02)
        E_._quad('plan_ville', [(-1.25, -.1, 1.03), (1.25, -.1, 1.03), (1.25, -.1, 2.67), (-1.25, -.1, 2.67)], .35); bx(-1.0, 1.0, -.12, 0, 2.8, 3.06, 'marbreN', .01); text('VILLE DE PARIS', 0, -.14, 2.93, .17, 'or_')
    S['block'] += [(6.2, -.6, .7), (5.5, -.3, .5), (6.9, -.9, .5)]
    M('drB', '#22408c', '#162a62', scale=4, bump=.2, var=.08, rough=.85); M('drW', '#f0ead8', '#d8d0bc', scale=4, bump=.2, var=.05, rough=.85); M('drR', '#b8262a', '#86161a', scale=4, bump=.2, var=.08, rough=.85)
    for s_ in (-1, 1):   # les drapeaux au pied de l'escalier
        for e, (dx, dy) in enumerate(((.0, 0), (.5, .25))):
            x, y = s_*(3.9+dx), 5.9+dy*.6; lathe(x, y, 0, [(.2, 0), (.16, .1), (.06, .2)], 'laiton', 14); line((x, y, 0), (x+s_*.12, y, 3.5), .022, 'chene', 6); lathe(x+s_*.12, y, 3.5, [(.03, 0), (.06, .06), (0, .24)], 'or_', 8)
            for k, m in enumerate(('drB', 'drW', 'drR')): U = np.linspace(0, 1, 9); P = [(x+s_*(.12-.02*v*1)+s_*(k*.17+u*.17)*(1-.45*v), y-.05*math.sin((k+u)*5+v*2)*(1+v), 3.4-1.9*v-.35*(k+u)*(.35)) for v in np.linspace(0, 1, 7) for u in U]; G.add(P, [np.array([[a_*9+b_, a_*9+b_+1, (a_+1)*9+b_+1, (a_+1)*9+b_] for a_ in range(6) for b_ in range(8)])], m, True)
        S['block'] += [(s_*4.1, 6.0, .55)]
        lathe(s_*9.3, 4.6, 0, [(.34, 0), (.4, .1), (.46, .55), (.54, .6), (.5, .7)], 'mbVe', 24); bush(s_*9.3, 4.6, 1.2, .62, 'leaf', s=(1, 1, 1.25)); S['block'].append((s_*9.3, 4.6, .6)); lathe(s_*9.3, -12.2, 0, [(.34, 0), (.4, .1), (.46, .55), (.54, .6), (.5, .7)], 'mbVe', 24); bush(s_*9.3, -12.2, 1.2, .62, 'leaf', s=(1, 1, 1.25))
    couronne_gaz(-5.4, -4.6, 6.6, H2+.4, 'L1', 1.15, 9, 640); couronne_gaz(5.4, -4.6, 6.6, H2+.4, 'L1', 1.15, 9, 640)
    S['walk'] += [[(-9.6, -11.6, 0), (9.6, -11.6, 0), (9.6, 6.4, 0), (-9.6, 6.4, 0)], [(-2.5, 2.2, 0), (2.5, 2.2, 0), (2.5, 9.0, 0), (-2.5, 9.0, 0)]]
    S['pts'].update(start=[0, -9.4, 0], accueil=[-6.3, -3.0, 0], porte=[0, 8.6, ZP], escalier=[0, 1.6, 0], boite=[3.6, -1.2, 0])
    go('hdv_a', dict(pos=(0, -21.8, 12.0), look=(0, 3.2, 2.2), fov=43), ['L0', 'L1'], fog=('#9a8ca8', 28, 120, .4))
else:
    # le bureau d'Eugène Poubelle, préfet de la Seine : boiseries blanc et or, tentures bleues, plan de Paris, l'arrêté du 7 mars 1884,
    # et ses trois boîtes à ordures alignées comme des modèles réduits
    H = 6.0; XW = 8.4; YB = 5.2
    M('tenB', '#2f4a72', '#1e3252', scale=1.6, bump=.12, var=.07, rough=.8); M('blancP', '#efe6d0', '#d4c6a6', scale=1.4, bump=.07, var=.05, rough=.6); M('veloursB', '#22407a', '#122448', scale=3, bump=.35, var=.1, rough=.92); M('plafP', '#f0e6d0', '#d8c8a6', scale=1.2, bump=.08, var=.04, rough=.85); M('tapB', '#24406c', '#162a4a', scale=5, bump=.35, var=.06, rough=.95); M('drR2', '#c4303a', '#8c1a24', scale=4, bump=.1, var=.1, rough=.7); M('drW2', '#f4e6d2', '#dcc8a8', scale=4, bump=.1, var=.1, rough=.7); M('zincP', '#aeb8c0', '#7c8892', scale=2, bump=.15, var=.12, rough=.35, metal=.55); Glow('villeN', '#ffb050', 1.6, .3, '#ffd890')
    arealight(-1, -13, 8, 8, 640, (1, .84, .64), (0, 1, .8)); arealight(4, -3, 5.6, 5, 150, (1, .8, .58), (4, 1, 0)); arealight(-4, -3, 5.6, 5, 150, (1, .8, .58), (-4, 1, 0))
    hongrie(-XW-.2, XW+.2, -8.8, YB+.2, 1.0, .18)
    def mur_p(w, n):
        bx(-w/2, w/2, 0, .25, 0, H, 'blancP', .02); bx(-w/2, w/2, -.14, .02, 0, .22, 'marbreN', .02); bx(-w/2, w/2, -.12, .02, 1.12, 1.24, 'blancP', .02); bx(-w/2, w/2, -.13, .02, 1.22, 1.25, 'or_', .005); p = w/n
        for i in range(n):
            x = -w/2+(i+.5)*p; bx(x-p*.43, x+p*.43, -.05, 0, .32, 1.02, 'or_', .008); bx(x-p*.43+.03, x+p*.43-.03, -.065, 0, .35, .99, 'blancP', .01); bx(x-p*.43, x+p*.43, -.05, 0, 1.4, H-1.0, 'or_', .008); bx(x-p*.43+.03, x+p*.43-.03, -.06, 0, 1.43, H-1.03, 'blancP', .01); bx(x-p*.43+.12, x+p*.43-.12, -.068, 0, 1.52, H-1.12, 'or_', .006); bx(x-p*.43+.14, x+p*.43-.14, -.074, 0, 1.54, H-1.14, 'tenB', .008)
        for z0, z1, d, m in ((.0, .1, -.12, 'or_'), (.1, .34, -.1, 'blancP'), (.34, .46, -.3, 'blancP'), (.46, .6, -.42, 'blancP'), (.6, .72, -.5, 'or_')): bx(-w/2, w/2, d, .05, H-.72+z0, H-.72+z1, m, .02)
        boxes([(x, -.22, H-.33) for x in np.arange(-w/2+.1, w/2, .2)], (.1, .16, .1), 'blancP', .012)
    bx(-XW-1, XW+1, -9.4, YB+1, H+.02, H+.3, 'plafP', .02)
    with G.at(0, YB, 0):
        mur_p(2*XW+.4, 7)
        for x in (-4.9, 4.9):   # les hautes fenêtres sur la place, la nuit
            fen_nuit(x, 1.3, 1.8, 3.4, 'blancP', 'veloursB', lune=x > 0); [box(x+q, -.028, 1.5+h_/2, .16, .006, h_, 'encre', 0) for q, h_ in ((-.7, .9), (-.5, .62), (-.3, 1.05), (.2, .7), (.42, .95), (.66, .55))]; [box(x+q, -.036, z_, .035, .004, .05, 'villeN', 0) for q, z_ in ((-.72, 1.9), (-.66, 2.15), (-.3, 2.2), (-.33, 1.8), (.42, 2.0), (.45, 1.7), (.2, 1.85))]
        with G.at(0, -.05, 0):   # le grand plan de Paris derrière le bureau
            bx(-1.9, 1.9, -.1, 0, 1.75, 4.3, 'or_', .03); bx(-1.78, 1.78, -.12, 0, 1.87, 4.18, 'cheneF', .01); E_._quad('plan_ville', [(-1.7, -.13, 1.95), (1.7, -.13, 1.95), (1.7, -.13, 4.1), (-1.7, -.13, 4.1)], .4); blason(0, 4.72, .62, y=-.08)
        for x in (-2.35, 2.35): D.applique(x, 3.0, -.1, 60)
        for q in (-1, 1): bx(q*2.35-.28, q*2.35+.28, -.5, 0, 0, 1.15, 'mbVe', .03); bx(q*2.35-.33, q*2.35+.33, -.55, 0, 1.15, 1.23, 'or_', .02); statue(q*2.35, -.26, 1.23, 1.0, 'bronzeD', bras=2 if q > 0 else 1)
        with G.at(-7.22, -.08, .35):
            bx(-.95, .95, -.07, 0, 1.45, 3.95, 'or_', .02); bx(-.85, .85, -.09, 0, 1.55, 3.85, 'paper', .005); [text(t_, 0, -.1, z_, s__, 'encre', ext=.003) for t_, z_, s__ in (('PRÉFECTURE DE LA SEINE', 3.66, .1), ('ARRÊTÉ', 3.4, .24), ('DU 7 MARS 1884', 3.16, .12), ('DES BOÎTES À ORDURES', 2.9, .105))]; [bx(-.7, .7-(.35 if k % 5 == 4 else r.uniform(0, .06)), -.096, -.09, 2.66-k*.075, 2.676-k*.075, 'encre', 0) for k in range(12)]; text('Le Préfet : E. Poubelle', .2, -.1, 1.66, .085, 'encre', ext=.003)
    with G.at(-XW, 0, 0, rz=pi/2):   # à gauche : la porte, l'arrêté encadré, la bibliothèque
        mur_p(19, 8); door(-4.8, 1.4, 2.9, 'acajou', 'blancP', True); bx(-5.75, -3.85, -.2, 0, 3.1, 3.25, 'or_', .02)
        rayonnage(.4, 3.9, .3, 3.5, 6, .46, 'acajou', rr=r, pas=1.17); bx(.3, 4.0, -.54, 0, 0, .3, 'acajou', .02); bx(.25, 4.05, -.58, 0, 3.5, 3.66, 'acajou', .03); bx(.25, 4.05, -.6, 0, 3.64, 3.68, 'or_', .008); statue(2.15, -.3, 3.68, .8, 'statue')
        D.applique(-.45, 3.0, -.1, 42)
    S['block'] += [(-7.9, 2.2+q, .5) for q in (-1.5, -.6, .3, 1.2)]
    with G.at(XW, 0, 0, rz=-pi/2):   # à droite : la cheminée, les portraits
        mur_p(19, 8)
        with G.at(-.6, -.02, 0): cheminee_m(2.2, 1.35, 'mbRo'); pendule_c(0, -.3, 1.44, 1.15); [(lathe(q*.76, -.3, 1.44, [(.07, 0), (.03, .05), (.025, .3), (.055, .34)], 'or_', 12), D.bougie(q*.76, -.3, 1.78, .16, 7)) for q in (-1, 1)]
        D.applique(-2.25, 2.7, -.1, 40); D.applique(1.05, 2.7, -.1, 40); tableau(2.9, 2.9, 1.5, 1.8, 'lv_dame1'); tableau(-3.7, 2.9, 1.5, 1.8, 'lv_portrait')
    S['block'] += [(7.8, .6+q, .55) for q in (-.8, 0, .8)]
    # le tapis, le grand bureau d'apparat, le fauteuil
    D.tapis(0, .7, 7.2, 4.2, 'tapB', 'or_', 'velours'); bureau_m(0, 1.7, 3.3, 1.25, m='acajou', dessus='cuirV'); S['block'] += [(q, 1.7, .82) for q in (-1.45, -.75, 0, .75, 1.45)]
    lampe_v(-1.2, 1.95, .787, 'L0', 100, 1.4); lampe_v(1.2, 1.95, .787, 'L0', 100, 1.4); bx(-.36, .36, 1.35, 1.85, .787, .8, 'cuirB', .003); bx(-.3, .3, 1.4, 1.8, .8, .806, 'paper', .001); lathe(.55, 1.95, .787, [(.08, 0), (.08, .04), (.035, .07), (.03, .1)], 'or_', 14); line((.55, 1.95, .86), (.67, 2.03, 1.14), .009, 'lin', 5); pile(-.75, 1.98, .787, 3, r); [bx(.72+k*.012, 1.02+k*.012, 1.35, 1.75, .787+k*.012, .798+k*.012, 'paper', .002) for k in range(9)]; ball(-.55, 1.5, .82, .04, 'laiton')
    # sur le devant du bureau, les trois boîtes modèles
    fauteuil(0, 3.15, 0, 'or_', 'velours'); S['block'].append((0, 3.15, .55)); S['pts']['chaise0'] = [0, 3.0, 0, 0.]
    for q in (-1, 1): fauteuil(q*1.9, -.5, pi+q*.5, 'or_', 'veloursB'); S['block'].append((q*1.9, -.5, .52))
    with G.at(-4.7, 1.2, 0, rz=.25):   # la table des boîtes à ordures : papiers, verre et coquilles, restes
        bx(-1.35, 1.35, -.45, .45, .62, .7, 'acajou', .02); bx(-1.36, 1.36, -.46, .46, .7, .72, 'or_', .004); [lathe(p, q, 0, [(.04, 0), (.07, .06), (.04, .16), (.06, .55), (.05, .62)], 'acajou', 12) for p in (-1.22, 1.22) for q in (-.34, .34)]
        for k, (x, m, t_) in enumerate(((-.88, 'lvV', '1'), (0, 'lvN', '2'), (.88, 'lvR', '3'))):
            lathe(x, 0, .72, [(.23, 0), (.28, .56), (.3, .6), (.28, .62)], 'zincP', 28, cap=k == 1); [lathe(x, 0, .72+z_, [(.236+.09*z_, 0), (.256+.09*z_, .03), (.236+.09*z_, .06)], m, 28, cap=False) for z_ in (.08, .4)]; bx(x-.09, x+.09, -.285, -.26, .92, 1.1, 'or_', .01); text(t_, x, -.29, 1.01, .13, 'encre', ext=.004)
            if k == 1: lathe(x, 0, 1.34, [(.31, 0), (.29, .05), (.1, .12), (0, .13)], 'zincP', 28); tube([(x-.07, 0, 1.45), (x-.06, 0, 1.54), (x+.06, 0, 1.54), (x+.07, 0, 1.45)], .013, 'laiton', 6)
            elif k == 0: blobs([(x+.12*math.cos(a_), .12*math.sin(a_), 1.33+.03*(i_ % 3)) for i_, a_ in enumerate(np.arange(7)*.9)], (.16, .12, .1), 'paper')
            else: [lathe(x+.1*math.cos(a_), .1*math.sin(a_), 1.26, [(.045, 0), (.05, .16), (.02, .22), (.02, .3)], ('verreV', 'verreA', 'verreV')[i_ % 3], 10) for i_, a_ in enumerate(np.arange(4)*1.6)]
    S['block'] += [(-5.6, 1.0, .6), (-4.7, 1.2, .62), (-3.8, 1.4, .6)]; S['pts']['boites'] = [-4.6, .3, 0]
    globe_t(4.7, 1.6, 0, 1.3); S['block'].append((4.7, 1.6, .62)); comtoise(7.6, -5.2, rz=-pi/2, s=1.1); S['block'].append((7.6, -5.2, .5))
    for x, y in ((-7.6, 4.4), (7.6, 4.4)): lathe(x, y, 0, [(.3, 0), (.36, .1), (.42, .55), (.48, .6), (.46, .68)], 'faBl', 24); bush(x, y, 1.15, .52, 'leaf', s=(1, 1, 1.4)); S['block'].append((x, y, .55))
    couronne_gaz(-4.0, -1.0, 4.1, H, 'L1', .72, 6, 360); couronne_gaz(4.0, -1.0, 4.1, H, 'L1', .72, 6, 360)
    # sur le devant : un guéridon fleuri et un canapé de visiteurs
    with G.at(5.9, -3.4, 0, rz=-pi/2+.12): blobs([(0, -.08, .42)], [(2.1, .74, .26)], 'veloursB'); bx(-1.04, 1.04, -.44, .24, .1, .32, 'or_', .03); [lathe(q, e, 0, [(.02, 0), (.05, .06), (.035, .12)], 'or_', 10) for q in (-1, 1) for e in (-.36, .16)]; blobs([(0, .26, .78)], [(2.1, .22, .62)], 'veloursB'); [ball(q, .14, .8, .018, 'or_') for q in np.linspace(-.8, .8, 7)]
    S['block'] += [(5.9, -3.4+q, .5) for q in (-.7, 0, .7)]; S['pts']['banc0'] = [5.7, -3.4, 0, -pi/2+.12]
    lathe(4.3, -3.2, 0, [(.26, 0), (.2, .06), (.05, .14), (.06, .62), (.4, .68), (.42, .72)], 'acajou', 28); lathe(4.3, -3.2, .72, [(.07, 0), (.11, .14), (.06, .28), (.08, .32)], 'faBl', 20); bush(4.3, -3.2, 1.2, .24, 'leaf'); [ball(4.3+.2*math.cos(a_), -3.2+.2*math.sin(a_), 1.24+.1*math.sin(a_*2.3), .055, ('drR2', 'drW2')[i_ % 2]) for i_, a_ in enumerate(np.arange(9)*.7)]; S['block'].append((4.3, -3.2, .48))
    S['walk'] += [[(-5.4, -4.9, 0), (5.4, -4.9, 0), (7.9, 0.4, 0), (7.9, 4.8, 0), (-7.9, 4.8, 0), (-7.9, 0.4, 0)]]
    S['pts'].update(start=[0, -4.0, 0], poubelle=[1.75, 2.9, 0])
    go('hdv_b', dict(pos=(0, -12.9, 5.0), look=(0, 1.5, 2.25), fov=42), ['L0', 'L1'], fog=('#c8843e', 14, 30, .06))
