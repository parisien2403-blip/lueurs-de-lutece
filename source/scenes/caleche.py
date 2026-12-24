# la calèche de Paris : coupé bordeaux laqué, filets d'or, cheval bai au trot, cocher en carrick ; même dessin que celle de Germain, refaite en volume ; 8 images vers la gauche
import sys, os; SPP = int(sys.argv[1]) if len(sys.argv) > 1 else 24; PASSE = os.environ.get('PASSE', 'tout'); LI = [int(k) for k in sys.argv[2].split(',')] if len(sys.argv) > 2 else range(8); sys.argv = sys.argv[:1]
from riche import *; from int89 import M as _Mi
import bpy; from mathutils import Vector
_M = M
def M(*a, **k): k['hue'] = 0.; k['var'] = min(k.get('var', .1), .07); return _M(*a, **k)   # couleurs franches, sans nuances parasites
K = 5.2 / 803; CEL_L, CEL_H, SOL_ = 1656, 880, 12; PXM = 2 / K   # deux fois la taille du jeu, réduit ensuite
def monte(i):
    reset(400); std(); lampmat(); u = i / 8; ph = u * 2 * pi; vib = .007 * math.sin(ph * 2); dz = .016 * math.cos(4 * pi * u + .6)
    M('laque', '#6e0f22', '#4c0716', scale=2, bump=.0, var=.05, hue=.0, rough=.10); M('laqueN', '#1e1a20', '#120f14', scale=2, bump=0, var=.05, rough=.12); M('laqueT', '#43152c', '#2c0c1e', scale=2, bump=.015, var=.06, rough=.85); M('orC', '#f0bc58', '#b8842c', metal=1, rough=.18, scale=2, bump=.02, var=.06); M('acier', '#b8bcc2', '#8a8e94', metal=1, rough=.28, scale=2, bump=.03, var=.08); M('fer_', '#2c2a2e', '#1c1a1e', metal=.8, rough=.42, scale=3, bump=.05, var=.1)
    M('rouR', '#9c1e1a', '#741210', scale=3, bump=.02, var=.08, rough=.26); M('brancard', '#9a4a28', '#70301a', scale=3, bump=.04, var=.16, rough=.3); M('cuirH', '#4a2418', '#2c140c', scale=6, bump=.10, var=.12, rough=.38); M('velR', '#a81c2c', '#7a0e1c', scale=20, bump=.2, var=.05, rough=.8); M('tapis', '#6a1a30', '#4c0e20', scale=24, bump=.2, var=.04, rough=.85)
    M('robe', '#8e4520', '#6c3014', scale=9, bump=.03, var=.07, rough=.42); M('bas_', '#2c1810', '#1a0d08', scale=20, bump=.05, rough=.5); M('balz', '#f0e8da', '#d8ccb8', scale=30, bump=.1, var=.05, rough=.8); M('sabot', '#4a3a30', '#30241c', scale=8, bump=.06, var=.12, rough=.4); M('crin', '#452a18', '#24130a', scale=16, bump=.12, var=.07, rough=.42); M('oeilN', '#160c08', '#0c0604', rough=.05, bump=0, var=0)
    M('poilC', '#dba45c', '#bc8240', scale=30, bump=.4, var=.0, rough=.9); M('oreC', '#b87634', '#94581f', scale=30, bump=.4, var=.0, rough=.9); M('nezA', '#241a1a', '#140e0e', rough=.3, bump=.02); M('oeilA', '#fbf6ec', '#ece4d6', rough=.12, bump=0, var=.02); M('pupA', '#1a0f0c', '#0e0806', rough=.08, bump=0, var=0); M('mousA', '#f4e8d0', '#dccaa8', scale=20, bump=.4, var=.1, rough=.9)
    M('drapV', '#24603a', '#174428', scale=26, bump=.2, var=.0, rough=.86); M('drapV2', '#153f28', '#0c2a18', scale=26, bump=.2, var=.0, rough=.86); M('panC', '#4a3428', '#33221a', scale=22, bump=.2, var=.08, rough=.9); M('botC', '#241a18', '#15100e', scale=4, bump=.05, var=.1, rough=.18); M('melon', '#3c2622', '#281614', scale=24, bump=.12, var=.04, rough=.62); M('cravC', '#c4282c', '#a01c22', scale=24, bump=.2, var=0, rough=.8); M('gantC', '#d8b888', '#b89460', scale=6, bump=.1, var=.1, rough=.6)
    Glow('flA', '#ffb84e', 3.2, .2, '#fff0c0'); Glow('dedans', '#ff9c46', 1.0, .3, '#ffc880'); M('verreL', '#e8f0ea', '#d4ded8', rough=.05, bump=0, var=.02)
    # ------------------------------------------------ les roues de bois rouge, cerclées de fer, moyeux dorés
    def roue(x, y, r, n):
        T = np.linspace(0, 2 * pi, 65); rot = i * .25 * 2 * pi / n
        for q in (-.022, .022): tube([(x + (r - .012) * math.cos(t), y + q, r + (r - .012) * math.sin(t)) for t in T], .0135, 'fer_', 8)
        tube([(x + (r - .012) * math.cos(t), y, r + (r - .012) * math.sin(t)) for t in T], .0165, 'fer_', 8); [tube([(x + (r - .046) * math.cos(t), y + q, r + (r - .046) * math.sin(t)) for t in T], .021, 'rouR', 8) for q in (-.016, .016)]; tube([(x + (r - .046) * math.cos(t), y - .036, r + (r - .046) * math.sin(t)) for t in T], .0045, 'orC', 6)
        for k in range(n): a = k * 2 * pi / n + rot; ca, sa = math.cos(a), math.sin(a); tube([(x + .05 * ca, y, r + .05 * sa), (x + r * .5 * ca, y, r + r * .5 * sa), (x + (r - .055) * ca, y, r + (r - .055) * sa)], [.021, .0165, .014], 'rouR', 8); line((x + .10 * ca, y - .020, r + .10 * sa), (x + r * .60 * ca, y - .0175, r + r * .60 * sa), .0028, 'orC', 4)
        with G.at(x, y, r, rx=pi / 2): lathe(0, 0, -.07, [(.03, 0), (.066, .012), (.072, .05), (.066, .10), (.05, .118), (.05, .150), (.040, .168), (0, .176)], 'orC', 20)
    for s in {'pres': (-1,), 'loin': (1,), 'voiture': ()}.get(PASSE, (1, -1)): roue(2.08, s * .60, .50, 14); roue(1.02, s * .60, .39, 12)
    if PASSE in ('pres', 'loin'): G.flush(); return
    for x, r in ((2.08, .50), (1.02, .39)): line((x, -.58, r), (x, .58, r), .026, 'fer_', 10)
    # ------------------------------------------------ le train : flèche, ressorts, brancards jusqu'au poitrail
    tube([(2.08, 0, .56), (1.6, 0, .52), (1.02, 0, .47)], .032, 'rouR', 9)
    for s in (-1, 1):
        for x, z in ((2.08, .56), (1.02, .45)): tube([(x - .27, s * .44, z + .085), (x - .13, s * .44, z + .02), (x, s * .44, z), (x + .13, s * .44, z + .02), (x + .27, s * .44, z + .085)], .015, 'fer_', 8); tube([(x - .27, s * .44, z + .085), (x - .13, s * .44, z + .15), (x, s * .44, z + .165), (x + .13, s * .44, z + .15), (x + .27, s * .44, z + .085)], .014, 'fer_', 8)
        if PASSE == 'tout': tube([(1.06, s * .40, .50), (.72, s * .40, .60), (.40, s * .41, .76), (-.1, s * .41, .92), (-.8, s * .40, 1.02 + dz * .5), (-1.4, s * .39, 1.10 + dz), (-1.80, s * .375, 1.17 + dz), (-1.90, s * .36, 1.20 + dz)], [.030, .030, .029, .028, .026, .024, .021, .013], 'brancard', 11)
        for x, z in () if PASSE != 'tout' else ((.40, .76), (-.8, 1.02 + dz * .5), (-1.78, 1.166 + dz)): lathe_ = [(x + .03 * k, s * (.41 if x > -.5 else .39), z - .009 * k) for k in (-1, 1)]; tube(lathe_, .034, 'orC', 10)
    if PASSE == 'tout': line((.36, -.42, .78), (.36, .42, .78), .022, 'brancard', 8); [ball(.33, s * .28, .78, .032, 'orC') for s in (-1, 1)]
    # ------------------------------------------------ la caisse
    with G.at(0, 0, vib):
        sculpture('ca_bas', 0, 0, .0, 'laque'); sculpture('ca_toit', 0, 0, .0, 'laqueT')
        T = np.linspace(0, 2 * pi, 73); se = lambda a, b, c, t, e: (a + b * math.copysign(abs(math.cos(t)) ** e, math.cos(t)), c * math.copysign(abs(math.sin(t)) ** e, math.sin(t)))
        tube([(*se(1.67, .868, .642, t, 2 / 3.2), 1.806) for t in T], .021, 'orC', 9); tube([(*se(1.67, .855, .63, t, 2 / 3.2), 1.775) for t in T], .017, 'laqueN', 8)
        for s in (-1, 1):
            y = s * .565; yo = s * .578
            # les moulures dorées : ceinture, contour galbé du panneau, porte
            tube([(.90, yo, 1.235), (2.43, yo, 1.235)], .013, 'orC', 8); tube([(.96, yo - s * .004, 1.185), (2.375, yo - s * .004, 1.185)], .0055, 'orC', 6)
            gal = [(.912 + .24 * t ** 2.6, y - s * .13 * t * t + s * .006, 1.24 - .62 * t) for t in np.linspace(.09, .97, 14)]; gar = [(2.418 - .40 * t ** 2.2, y - s * .13 * t * t + s * .006, 1.24 - .62 * t) for t in np.linspace(.09, .97, 14)]; tube(gal + gar[::-1], .0085, 'orC', 7)
            for x in (1.17, 1.77): tube([(x, y - s * .13 * t * t + s * .006, 1.24 - .62 * t) for t in np.linspace(0, .9, 10)], .007, 'orC', 6)
            tube([(1.70, s * .60, 1.12), (1.63, s * .605, 1.12)], .013, 'orC', 8); ball(1.62, s * .605, 1.12, .019, 'orC')
            # l'étage des vitres : montants noirs, baguettes d'or, stores à glands
            for x0, x1 in ((.90, .99), (1.13, 1.21), (1.73, 1.81), (2.34, 2.43)): bx(x0, x1, min(y, y - s * .05), max(y, y - s * .05), 1.24, 1.80, 'laqueN', .008)
            bx(.90, 2.43, min(y, y - s * .05), max(y, y - s * .05), 1.735, 1.81, 'laqueN', .006)
            for x0, x1 in ((.99, 1.13), (1.21, 1.73), (1.81, 2.34)): tube([(x0, yo - s * .01, 1.25), (x0, yo - s * .01, 1.735), (x1, yo - s * .01, 1.735), (x1, yo - s * .01, 1.25), (x0, yo - s * .01, 1.25)], .0065, 'orC', 6)
            if s > 0: bx(.95, 2.40, y - .09, y - .06, 1.24, 1.78, 'velR', 0)   # côté opposé : rideaux tirés, l'intérieur reste chaud et plein
        [tube([(x + .012 * math.sin(k * 1.7), .47 - .02 * math.cos(k * pi), 1.24), (x, .47 - .02 * math.cos(k * pi), 1.76)], .032, 'velR', 8) for k, x in enumerate(np.arange(.98, 2.4, .062))]
        # le devant et le dos de la caisse, les banquettes capitonnées, la petite lampe du plafond
        bx(.90, .95, -.54, .54, 1.24, 1.80, 'laque', .01); bx(2.38, 2.43, -.54, .54, 1.24, 1.80, 'laque', .01); bx(.95, 2.38, -.52, .52, 1.10, 1.14, 'velR', 0)
        for x0, x1, xd in ((.96, 1.28, .97), (1.92, 2.36, 2.33)):
            bx(x0, x1, -.50, .46, 1.13, 1.30, 'velR', .06); [ball(xd + (.03 if xd < 1.5 else -.03), yy, zz, .078, 'velR', (.55, 1, 1)) for yy in np.arange(-.42, .45, .14) for zz in (1.38, 1.51, 1.64)]; [ball(xd + (.065 if xd < 1.5 else -.065), yy + .07, zz + .065, .010, 'orC') for yy in np.arange(-.42, .35, .14) for zz in (1.38, 1.51)]
        lamp_ = lathe(1.62, .1, 1.70, [(0, 0), (.035, .02), (.04, .05), (.02, .08)], 'flA', 12)
        # la lanterne de cuivre, grosse, à bec de gaz
        for s in (-1, 1):
            with G.at(.955, s * .655, 1.33, sc=1.25): bx(-.055, .055, -.055, .055, 0, .022, 'orC', .006); [bx(a * .048 - .007, a * .048 + .007, b * .048 - .007, b * .048 + .007, .02, .22, 'orC', .002) for a in (-1, 1) for b in (-1, 1)]; bx(-.036, .036, -.036, .036, .03, .20, 'flA', .012); bx(-.064, .064, -.064, .064, .22, .245, 'orC', .008); lathe(0, 0, .245, [(.055, 0), (.04, .045), (.044, .062), (.016, .10), (.02, .115), (0, .14)], 'orC', 16); lathe(0, 0, -.09, [(0, 0), (.02, .02), (.016, .05), (.04, .09)], 'orC', 14)
            line((.955, s * .56, 1.40), (.955, s * .655, 1.40), .014, 'orC', 6)
        # le marchepied
        tube([(1.47, -.50, .70), (1.47, -.60, .52), (1.47, -.68, .47)], .012, 'fer_', 7); bx(1.34, 1.60, -.76, -.60, .455, .475, 'fer_', .006)
        if PASSE == 'voiture': G.flush(); return
        # ------------------------------------------------ le siège du cocher
        bx(.28, .86, -.40, .40, 1.40, 1.46, 'laqueN', .015); bx(.28, .84, -.39, .39, 1.455, 1.545, 'velR', .04); [ball(.38 + a * .13, -.31 + b * .155, 1.548, .011, 'orC', (1, 1, .5)) for a in range(4) for b in range(5)]; tube([(.27, -.41, 1.43), (.87, -.41, 1.43)], .009, 'orC', 7)
        bx(.80, .90, -.40, .40, 1.24, 1.72, 'laque', .03); tube([(.80, -.41, 1.45), (.80, -.41, 1.72), (.90, -.41, 1.74)], .010, 'orC', 7)
        for s in (-1, 1): tube([(.34, s * .37, 1.40), (.30, s * .37, 1.15), (.20, s * .36, .92)], .018, 'fer_', 8); tube([(.80, s * .37, 1.40), (.84, s * .38, 1.1), (.92, s * .40, .86), (1.06, s * .42, .74)], .020, 'fer_', 8); tube([(.36, s * .40, 1.52), (.42, s * .42, 1.68), (.62, s * .42, 1.72), (.82, s * .40, 1.70)], .012, 'orC', 8)
        with G.at(.02, 0, .855, ry=-.30): bx(-.10, .34, -.38, .38, -.02, .015, 'laqueN', .01); bx(-.09, .33, -.37, .37, .014, .024, 'cuirH', .004)
        tube([(-.09, -.38, .83), (-.12, -.38, 1.06), (-.10, -.38, 1.12)], .012, 'orC', 7); tube([(-.09, .38, .83), (-.12, .38, 1.06), (-.10, .38, 1.12)], .012, 'orC', 7); bx(-.125, -.10, -.38, .38, .84, 1.08, 'laque', .008); tube([(-.115, -.38, 1.085), (-.115, .38, 1.085)], .010, 'orC', 7)
        # le cocher
        inc = .022 * math.sin(ph * 2 + 1)
        with G.at(.54, 0, 1.535 + vib * .6, ry=inc):
            for n, m in (('au_manteau', 'drapV'), ('au_pantalon', 'panC'), ('au_bottines', 'botC'), ('au_gants', 'gantC'), ('co_collet', 'drapV2'), ('co_cravate', 'cravC')): sculpture(n, 0, 0, 0, m)
            with G.at(0, 0, .6, rz=.42, ry=-.03 + inc, sc=1.10):
                for n, m in (('poil', 'poilC'), ('oreilles', 'oreC'), ('nez', 'nezA'), ('oeil', 'oeilA'), ('pupille', 'pupA'), ('melon', 'melon'), ('ruban', 'laqueN')): sculpture('co_' + n, 0, 0, -.64, m)
            [ball(-.205 + .02 * k, s * .085, .16 + .085 * k, .016, 'orC', (.6, 1, 1)) for s in (-1, 1) for k in range(3)]; tube([(.02 + .226 * math.cos(t), .224 * math.sin(t) * 1.04, .12) for t in np.linspace(0, 2 * pi, 41)], .012, 'drapV2', 8)
            tube([(-.005 + .118 * math.cos(t), .118 * math.sin(t), .592 + .012 * math.cos(t)) for t in np.linspace(0, 2 * pi, 33)], .026, 'drapV2', 10)   # col de velours noir
            # les pans du carrick qui retombent derrière le siège
            for k in range(7): yy = -.21 + .07 * k; tube([(.16, yy, .12), (.27, yy, .02), (.30 + .012 * math.sin(ph + k), yy * 1.08, -.20), (.30 + .02 * math.sin(ph + k), yy * 1.12, -.40)], [.05, .052, .055, .05], 'drapV', 8)
            # le fouet, tenu droit
            tube([(-.50, -.13, .22), (-.47, -.14, .45), (-.40, -.16, .80), (-.36, -.17, 1.02)], [.012, .010, .007, .004], 'cuirH', 7); tube([(-.36, -.17, 1.02), (-.42, -.17, 1.10), (-.58, -.17, 1.06 + .02 * math.sin(ph)), (-.68, -.17, .92 + .03 * math.sin(ph)), (-.70, -.17, .80 + .03 * math.sin(ph))], .0032, 'cuirH', 5); [tube([(-.505, -.13, z), (-.48, -.135, z)], .017, 'orC', 8) for z in (.24, .40)]
    # ------------------------------------------------ le cheval et son harnais
    for n, m in (('robe', 'robe'), ('bas', 'bas_'), ('balz', 'balz'), ('sabot', 'sabot'), ('crin', 'crin'), ('oeilc', 'oeilN')): sculpture(f'cl_{n}_{i}', 0, 0, 0, m)
    h = .02 * math.sin(4 * pi * u); 
    with G.at(0, 0, dz):
        an = lambda x, zc, ry, rz_, r, m, inc=0., t0=0, t1=2 * pi, n=41: tube([(x + inc * math.sin(t), (ry + .012) * math.cos(t), zc + rz_ * math.sin(t)) for t in np.linspace(t0, t1, n)], r, m, 8)
        # la sellette et son tapis bordeaux, la sangle
        V, F = [], []; X_ = np.linspace(-1.55, -1.12, 13); A_ = np.linspace(-.08 * pi, 1.08 * pi, 27)
        for x in X_:
            for t in A_: V.append((x, .312 * math.cos(t), 1.135 + .345 * math.sin(t) + .004))
        for a in range(12):
            for b in range(26): F.append([a * 27 + b, a * 27 + b + 1, (a + 1) * 27 + b + 1, (a + 1) * 27 + b])
        G.add(V, [np.array(F)], 'tapis', True); [an(x, 1.139, .303, .348, .0075, 'orC', 0, A_[0], A_[-1]) for x in (-1.545, -1.125)]; [line((-1.55, s * .316, 1.06), (-1.12, s * .316, 1.06), .0075, 'orC', 6) for s in (-1, 1)]
        for x in (-1.40, -1.36, -1.32): an(x, 1.128, .310, .352, .021, 'cuirH')
        for s in (-1, 1): bx(-1.44, -1.28, s * .20 - .05, s * .20 + .05, 1.36, 1.43, 'cuirH', .03); ball(-1.36, s * .12, 1.50, .026, 'orC'); bx(-1.40, -1.32, min(s * .30, s * .325), max(s * .30, s * .325), .98, 1.06, 'orC', .006)
        # le collier d'attelage : bourrelet de cuir, attelles dorées, traits
        cl = [(-1.70 - .20 * (.5 - .5 * math.sin(t)) + 0, .292 * math.cos(t) * (1 - .26 * math.sin(t)), 1.30 + .335 * math.sin(t)) for t in np.linspace(-pi / 2, 1.5 * pi, 45)]; tube(cl, .052, 'cuirH', 12); tube([(x - .018, y * 1.13, z + .008) for x, y, z in cl[2:-2]], .014, 'orC', 8); lathe(-1.70, 0, 1.655, [(.02, 0), (.028, .02), (.012, .05), (.022, .07), (0, .095)], 'orC', 14)
        for s in (-1, 1):
            tube([(-1.80, s * .255, 1.17), (-1.3, s * .335, 1.12), (-.6, s * .335, 1.06), (.0, s * .38, .92), (.36, s * .28, .78)], .012, 'cuirH', 7); line((-1.36, s * .30, 1.20), (-1.36, s * .39, 1.10), .015, 'cuirH', 7)
            # l'avaloire autour de la croupe, la croupière
            tube([(-1.30, s * .33, 1.10), (-.95, s * .345, 1.12), (-.62, s * .345, 1.10), (-.40, s * .28, 1.09), (-.285, s * .13, 1.09), (-.27, 0, 1.09)], .016, 'cuirH', 7); tube([(-.70, s * .345, 1.11), (-.70, s * .325, 1.26), (-.70, s * .245, 1.43), (-.70, s * .10, 1.535), (-.70, 0, 1.548)], .013, 'cuirH', 7)
        tube([(-1.30, 0, 1.480), (-1.0, 0, 1.462), (-.72, 0, 1.55), (-.46, 0, 1.50), (-.375, 0, 1.40)], .015, 'cuirH', 7)
        # la bride : têtière, frontal, œillères, montants, mors, plumet bordeaux
        with G.at(0, 0, h):
            for s in (-1, 1):
                tube([(-2.045, 0, 1.998), (-2.075, s * .075, 1.955), (-2.14, s * .098, 1.86), (-2.27, s * .083, 1.735), (-2.425, s * .064, 1.605)], .0105, 'cuirH', 7); tube([(-2.075, s * .075, 1.955), (-2.20, s * .072, 1.945), (-2.235, 0, 1.935)], .0105, 'cuirH', 7); tube([(-2.33, 0, 1.835), (-2.345, s * .058, 1.795), (-2.325, s * .074, 1.70), (-2.30, 0, 1.63)], .0105, 'cuirH', 7); tube([(-2.075, s * .085, 1.94), (-2.06, s * .098, 1.80), (-2.11, 0, 1.70)], .0095, 'cuirH', 7)
                ball(-2.075, s * .088, 1.95, .021, 'orC', (1, .5, 1)); T2 = np.linspace(0, 2 * pi, 21); tube([(-2.445 + .034 * math.cos(t), s * .070, 1.592 + .034 * math.sin(t)) for t in T2], .0065, 'orC', 6); 
                # les guides, du mors à la sellette, puis aux gants
                g0 = Vector((-2.445, s * .070, 1.595)); g1 = Vector((-1.74, s * .20, 1.60 - h)); g2 = Vector((-1.36, s * .125, 1.52 - h)); g3 = Vector((.05, s * .13 - .0, 1.85 - dz - h + vib)); mil = (g2 + g3) / 2 + Vector((0, 0, -.045 + .012 * math.sin(ph * 2))); tube([tuple(g0), tuple((g0 + g1) / 2 + Vector((0, s * .05, -.03))), tuple(g1), tuple(g2), tuple((g2 * 3 + g3) / 4 + Vector((0, 0, -.035))), tuple(mil), tuple((g2 + g3 * 3) / 4 + Vector((0, 0, -.03))), tuple(g3)], .0085, 'cuirH', 6)
            tube([(-2.05, 0, 2.02), (-2.05, 0, 2.10)], .012, 'orC', 7); [tube([(-2.05, 0, 2.09), (-2.045 + .02 * math.cos(k), .02 * math.sin(k), 2.18), (-2.00 + .035 * math.cos(k), .035 * math.sin(k), 2.265 + .012 * math.sin(ph + k))], [.010, .016, .004], 'cravC', 6) for k in np.arange(9) * .7]
    G.flush()
def scene(i):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    monte(i); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.film_transparent = True; sc.use_nodes = False; sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = CEL_L, CEL_H, 100; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.62, .66, .8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .42
    ce = Vector((0, 0, .9)); e = math.radians(9); co = bpy.data.objects.new('c', bpy.data.cameras.new('c')); co.data.type = 'ORTHO'; co.data.sensor_fit = 'HORIZONTAL'; co.data.ortho_scale = CEL_L / PXM; d = Vector((.0, -math.cos(e), math.sin(e))); co.location = ce + d * 12; co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(co); sc.camera = co
    bas = -(SOL_ - CEL_H / 2) / PXM; co.location = Vector((0, 0, bas / math.cos(e) - .6 * math.tan(e))) + d * 12
    for p, en, s, c in (((-3.6, -5.0, 4.8), 330, 1.6, (1, .9, .74)), ((3.8, -4.2, 2.4), 120, 2.4, (.78, .84, 1)), ((1.5, 4.2, 4.6), 170, 2.0, (1, .84, .62)), ((-1.5, -5, .6), 34, 2.0, (1, .86, .7))): l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = en; l.data.size = s; l.data.color = c; l.location = p; l.rotation_euler = (ce - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(l)
    os.makedirs('at/caleche', exist_ok=True); sc.render.filepath = os.path.abspath(f'at/caleche/{PASSE}_{i}.png'); bpy.ops.render.render(write_still=True); print('IMG', i, flush=True)
if __name__ == '__main__': [scene(i) for i in LI]
