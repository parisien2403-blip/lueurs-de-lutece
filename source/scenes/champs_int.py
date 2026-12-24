import bpy
from hopital import *; from deco import *; from hopital import vitrine as armoire
import ens as E_
# les intérieurs des Champs-Élysées en 1889 : le Grand Café du Rond-Point, la confiserie, le magasin de jouets, la parfumerie (tout au gaz)
V = [a for a in sys.argv if a in ('gcafe', 'confiseur', 'jouets', 'parfums')][0]; K = ('gcafe', 'confiseur', 'jouets', 'parfums').index(V); CAFE = K == 0
reset(171 + K); std(); lampmat(); mats_h(); matieres_h(); S = G.sem; r = random.Random(40 + K)
sky('#070a18', '#0a0e20', '#0c1024', strength=.05, clouds=('#000000', 0))
T1, T2, T3 = (('#ead9b4', '#c9b285', '#7a2226'), ('#e9c3bb', '#cf9f98', '#8a3a4a'), ('#7fa0a8', '#5b7c86', '#7a3a20'), ('#b9cdb4', '#93ac90', '#3c5a48'))[K]
M('toile_', T1, T2, scale=1.6, bump=.10, var=.05, rough=.8); M('moul', '#f1e4c8', '#d8c7a2', scale=1.4, bump=.08, var=.05, rough=.6); M('sous', T3, T3, scale=2, bump=.1, var=.14, rough=.45); M('plafP', '#f2e7cd', '#dccba6', scale=1.2, bump=.08, var=.04, rough=.85); M('miroir', '#cdd3d4', '#b4bcc0', metal=1, rough=.05, bump=0, var=.03)
[[MATS['miroir'].node_tree.links.remove(l) for l in list(n_.inputs['Normal'].links)] for n_ in MATS['miroir'].node_tree.nodes if n_.type == 'BSDF_PRINCIPLED']   # une glace bien plane
M('acajou', '#7a3a20', '#4a1e10', rough=.35); M('noyer', '#5a3420', '#361c10', rough=.4); marbre('mbB', '#f2e8d8', '#d8cab2', '#b0a08a'); marbre('mbR', '#8a3a30', '#5a2420', '#e0b8a8', .16); marbre('mbN', '#2a2a2e', '#141418', '#8a8a90', .14); marbre('mbV', '#4a7a62', '#2c5240', '#b8d8c4', .16); marbre('mbP', '#e2b4ac', '#c08a84', '#f6e2dc', .16)
M('banq', '#9a2a2c', '#6a181c', scale=4, bump=.22, var=.08, rough=.45); M('zinc_', '#b8bcc0', '#8a8e94', metal=.9, rough=.28, scale=2, bump=.05, var=.1)
C_ = dict(bRo='#e07a8a', bRg='#c8343a', bJa='#f0c040', bVe='#7ab060', bBl='#6a9ac8', bCh='#5a3018', bCr='#f4e6cc', bOr='#e88a3a', bVi='#8a5a9a', bNo='#26222a', bCa='#c08040')
for n_, c_ in C_.items(): M(n_, c_, c_, scale=5, bump=.04, var=.12, rough=.35)
M('peau', '#eec3a4', '#dca888', rough=.5); M('chocl', '#6a3820', '#4a2412', rough=.3); M('cara', '#d08a34', '#a05a18', rough=.22, bump=.05); M('papB', '#d8c49a', '#bfa878', rough=.9); Glow('ens_or', '#ffc860', 1.4, .1, '#ffe0a0'); M('cristal', '#eef2f4', '#d4dce2', rough=.06, metal=.6, scale=1, bump=0, var=.05)
CL = tuple(k for k in C_ if k not in ('bNo',))
XW, Y1, H = (10.4, 6.6, 6.4) if CAFE else (7.7, 5.2, 5.3)
arealight(-1, -14, 6, 8, 300 if CAFE else 230, (1, .82, .6), (0, 1, 0)); arealight(4, -4, H - .6, 6, 110, (1, .82, .6), (1, 1, 0))
# ---- le sol
bx(-14, 14, -13, 9, -.2, -.05, 'joint')
if K == 2: hongrie(-XW - .2, XW + .2, -9.5, Y1, 1.0, .18)
else:
    a = .92 if CAFE else .74; m1, m2 = (('mbB', 'mbN'), ('mbB', 'mbP'), None, ('mbB', 'mbV'))[K]; n = int(XW / a) + 1; P1 = [(i * a, j * a, -.03) for i in range(-n, n + 1) for j in range(int(-10 / a), int(Y1 / a) + 1)]
    boxes(P1, (a - .012, a - .012, .06), 'mbB', .008) if CAFE or K == 3 else (boxes([p for p in P1 if (round(p[0] / a) + round(p[1] / a)) % 2], (a - .01, a - .01, .06), m1, .008), boxes([p for p in P1 if not (round(p[0] / a) + round(p[1] / a)) % 2], (a - .01, a - .01, .06), m2, .008))
    if CAFE or K == 3: [slab([(x + a / 2 + .17 * math.cos(t), y + a / 2 + .17 * math.sin(t)) for t in np.arange(4) * pi / 2], -.01, .003, m2) for x, y, _ in P1]
# ---- les boiseries : soubassement, grands panneaux moulurés filetés d'or, corniche
def mur(w, h=H):
    bx(-w / 2, w / 2, 0, .2, 0, h, 'toile_', .02); bx(-w / 2, w / 2, -.07, .02, 0, 1.08, 'moul', .02); bx(-w / 2, w / 2, -.12, .02, 0, .22, 'sous', .02); bx(-w / 2, w / 2, -.13, .02, 1.08, 1.2, 'moul', .03); bx(-w / 2, w / 2, -.14, .02, 1.17, 1.2, 'or_', .006)
    n = max(1, round(w / 1.7)); p = w / n
    for i in range(n):
        x = -w / 2 + (i + .5) * p; bx(x - p * .42, x + p * .42, -.09, -.06, .34, .98, 'or_', .008); bx(x - p * .42 + .025, x + p * .42 - .025, -.105, -.06, .365, .955, 'sous', .015)
        for e, d, m in ((0, -.05, 'moul'), (.05, -.06, 'or_'), (.075, -.066, 'toile_')): bx(x - p * .42 + e, x + p * .42 - e, d, .0, 1.42 + e, h - 1.0 - e, m, .008)
        [tube([(x + q * p * .1, -.08, h - 1.12), (x + q * p * .2, -.09, h - 1.24), (x + q * p * .3, -.08, h - 1.10)], .022, 'or_', 6) for q in (-1, 1)]; ball(x, -.08, h - 1.14, .06, 'or_', (1.2, .5, 1))
    z = h - .72
    for z0, z1, d, m in ((0, .08, -.12, 'or_'), (.08, .34, -.10, 'moul'), (.34, .44, -.30, 'moul'), (.44, .58, -.40, 'moul'), (.58, .72, -.52, 'moul')): bx(-w / 2, w / 2, d, .05, z + z0, z + z1, m, .02)
    boxes([(x, -.22, z + .39) for x in np.arange(-w / 2 + .1, w / 2, .2)], (.1, .16, .1), 'moul', .012); [ball(x, -.115, z + .21, .055, 'or_', (1.2, .5, 1)) for x in np.arange(-w / 2 + .3, w / 2, .6)]
def col(x, h=H - .72, m='mbR', y=-.05, r_=.2):
    bx(x - .3, x + .3, y - .3, .05, 0, .5, 'moul', .03); lathe(x, y - .02, .5, [(r_ + .09, 0), (r_ + .09, .06), (r_ + .03, .12), (r_ + .06, .18), (r_, .24)], 'or_', 26); lathe(x, y - .02, .72, [(r_, 0), (r_ * .98, (h - 1.4) * .5), (r_ * .88, h - 1.35)], m, 30)
    lathe(x, y - .02, h - .64, [(r_ * .9, 0), (r_ * 1.08, .05), (r_ * .92, .1), (r_ * 1.2, .34), (r_ * 1.6, .52), (r_ * 1.5, .56)], 'or_', 24); [tube([(x + r_ * 1.0 * math.cos(t), y - .02 + r_ * math.sin(t), h - .5), (x + r_ * 1.45 * math.cos(t), y - .02 + r_ * 1.45 * math.sin(t), h - .28), (x + r_ * 1.75 * math.cos(t), y - .02 + r_ * 1.75 * math.sin(t), h - .2)], [.05, .05, .02], 'or_', 6) for t in np.arange(8) * pi / 4]; bx(x - .36, x + .36, y - .36, .05, h - .1, h + .02, 'moul', .02)
def glace(x, w, z0, z1): plate(arch(w, z1 - z0, n=20, x=x, z=z0), -.10, -.06, 'miroir'); ring(w, z1 - z0, .13, -.2, 0, 'or_', x, z0, n=20); bx(x - w / 2 - .14, x + w / 2 + .14, -.22, 0, z0 - .13, z0, 'or_', .02); lathe(x, -.14, z1 - .03, [(0, 0), (.2, .08), (.26, .22), (.1, .38), (0, .46)], 'or_', 14); [tube([(x + q * .18, -.14, z1 + .12), (x + q * .5, -.16, z1 + .14), (x + q * .66, -.15, z1 - .08)], [.06, .05, .02], 'or_', 7) for q in (-1, 1)]
def enseigne(t, x, z, w, sz, y=-.12): bx(x - w / 2, x + w / 2, y - .1, .0, z - .32, z + .32, 'or_', .03); bx(x - w / 2 + .06, x + w / 2 - .06, y - .14, .0, z - .26, z + .26, 'noyer', .02); text(t, x, y - .17, z, sz, 'ens_or')
def comptoir(x0, x1, y0, y1, dessus='mbB', h=1.02, m='acajou', pan='sous'):
    bx(x0, x1, y0, y1, 0, h, m, .04); bx(x0 - .12, x1 + .12, y0 - .14, y1 + .1, h, h + .08, dessus, .03); bx(x0 - .05, x1 + .05, y0 - .07, y0, h - .07, h, 'or_', .01); bx(x0 - .04, x1 + .04, y0 - .08, y0, 0, .16, 'noyer', .02); n = max(1, round((x1 - x0) / .85)); p = (x1 - x0) / n
    for i in range(n): x = x0 + (i + .5) * p; bx(x - p * .4, x + p * .4, y0 - .05, y0, .24, h - .14, 'or_', .012); bx(x - p * .4 + .035, x + p * .4 - .035, y0 - .07, y0, .275, h - .175, pan, .02); ball(x, y0 - .08, h * .52, .055, 'or_', (1, .4, 1))
    S['block'] += [(x, (y0 + y1) / 2, .5) for x in np.arange(x0 + .2, x1, .5)]
def caisse(x, y, z):
    with G.at(x, y, z): bx(-.3, .3, -.24, .24, 0, .08, 'noyer', .02); bx(-.27, .27, -.2, .22, .08, .34, 'laiton', .04); bx(-.27, .27, -.05, .22, .34, .56, 'laiton', .05); lathe(0, .08, .56, [(.16, 0), (.12, .06), (.0, .1)], 'laiton', 18); [ball(-.2 + q * .1, -.2 + e * .05, .2 + e * .08, .026, 'ivoire') for q in range(5) for e in (0, 1)]; bx(-.16, .16, -.065, -.04, .39, .5, 'ivoire', .005)
def boite(x, y, z, w, h, c, ru, rz=0):   # une boîte et son ruban noué
    with G.at(x, y, z, rz=rz): bx(-w / 2, w / 2, -w * .36, w * .36, 0, h, c, .015); bx(-w / 2 - .012, w / 2 + .012, -w * .37, w * .37, h * .72, h + .01, c, .01); bx(-.02, .02, -w * .375, w * .375, -.0, h + .018, ru, .003); bx(-w / 2 - .016, w / 2 + .016, -.02, .02, 0, h + .018, ru, .003); [tube([(0, 0, h + .02), (q * .07, 0, h + .09), (q * .13, 0, h + .05), (0, 0, h + .02)], .014, ru, 5) for q in (-1, 1)]
def rayons(w, h, rang, fill, prof=.42, m='moul'):   # étagères murales à colonnettes et fronton
    bx(-w / 2, w / 2, -prof - .06, 0, 0, .62, m, .03); bx(-w / 2 - .05, w / 2 + .05, -prof - .12, 0, .62, .69, 'mbB', .02); bx(-w / 2, w / 2, -.05, 0, .69, h, 'sous', .01); n = max(2, round(w / 1.5) + 1); [bx(x - .05, x + .05, -prof, 0, .69, h, m, .02) for x in np.linspace(-w / 2 + .05, w / 2 - .05, n)]; bx(-w / 2 - .08, w / 2 + .08, -prof - .1, 0, h, h + .14, m, .03); bx(-w / 2 - .1, w / 2 + .1, -prof - .12, 0, h + .14, h + .18, 'or_', .01)
    [bx(-w / 2 + i * w / (n - 1) + .1, -w / 2 + (i + 1) * w / (n - 1) - .1, -prof - .08, -prof - .05, .1, .54, 'sous', .015) for i in range(n - 1)]; [ball(-w / 2 + (i + .5) * w / (n - 1), -prof - .1, .33, .035, 'or_') for i in range(n - 1)]
    for q in range(rang): z = .69 + q * (h - .69) / rang; q and bx(-w / 2 + .05, w / 2 - .05, -prof + .02, 0, z - .035, z, m, .008); fill(-w / 2 + .16, w / 2 - .16, -prof * .52, z, (h - .69) / rang - .08, q)
    lamp_light(0, -prof - .55, h - .2, None, 34 * w / 2.5, (1, .8, .5), .3)
def lustre(x, y, z, sc=1.0, nm=None, E=0, top=H):
    'cire' in MATS or M('cire', '#f4ead0', '#e0d0a8', rough=.6); 'fl' in MATS or Glow('fl', '#ffc060', 14, .4, '#fff0c0')
    line((x, y, z + 1.0 * sc), (x, y, top), .028, 'or_', 7)
    with G.at(x, y, z, sc=sc):
        lathe(0, 0, -.55, [(0, 0), (.07, .05), (.03, .16), (.06, .3), (.03, .5), (.09, .7), (.04, .95), (.07, 1.2), (.02, 1.55)], 'or_', 12); ball(0, 0, -.62, .085, 'cristal')
        for R0, zz, n in ((.62, -.1, 10), (.40, .42, 7)):
            tube([(R0 * math.cos(t), R0 * math.sin(t), zz - .04) for t in np.linspace(0, 2 * pi, 25)], .014, 'or_', 5)
            for i in range(n): a = 2 * pi * i / n; c, d = math.cos(a), math.sin(a); tube([(.05 * c, .05 * d, zz + .05), (R0 * .6 * c, R0 * .6 * d, zz - .14), (R0 * c, R0 * d, zz)], .013, 'or_', 5); lathe(R0 * c, R0 * d, zz, [(.02, 0), (.055, .02), (.03, .04)], 'or_', 8); cyl(R0 * c, R0 * d, zz + .03, .015, .15, 'cire', 6); lathe(R0 * c, R0 * d, zz + .18, [(0, 0), (.022, .03), (.015, .07), (0, .12)], 'fl', 7)
        P_ = [(R0 * math.cos(a), R0 * math.sin(a), zz - .02 - j * .085) for R0, zz, n, h in ((.62, -.14, 40, 3), (.46, -.34, 26, 2), (.26, -.52, 14, 1), (.40, .36, 26, 2), (.2, .75, 14, 1)) for a in np.arange(n) * 2 * pi / n for j in range(h)] + [(rr * math.cos(a), rr * math.sin(a), .95 - 1.45 * t) for a in np.arange(16) * pi / 8 for t in np.linspace(.05, .95, 9) for rr in (.06 + .52 * math.sin(pi * t) ** .8 * (.55 + .45 * (1 - t)),)]
        blobs(P_, [(.036, .036, .058)] * len(P_), 'cristal')
    E and lamp_light(x, y, z + .1, nm, E, (1, .74, .42), .45 * sc)
def palmier(x, y, s=1.0, pot='or_'):
    lathe(x, y, 0, [(.24 * s, 0), (.3 * s, .06), (.26 * s, .12), (.36 * s, .5 * s), (.38 * s, .56 * s), (.32 * s, .56 * s), (0, .5 * s)], pot, 26); [tube([(x, y, .5 * s), (x + .1 * s * math.cos(a), y + .1 * s * math.sin(a), 1.1 * s), (x + .5 * s * math.cos(a), y + .5 * s * math.sin(a), 1.75 * s), (x + .95 * s * math.cos(a), y + .95 * s * math.sin(a), 1.55 * s)], [.02, .016, .012, .004], 'leafS' if 'leafS' in MATS else 'woodG', 6) for a in np.arange(9) * .698]
    for a in np.arange(9) * .698:
        for t in np.linspace(.25, 1, 11):
            px, pz = (.1 + .85 * t) * s, (1.1 + .9 * t - .45 * t * t) * s; c, d = math.cos(a), math.sin(a)
            for q in (-1, 1): L = .34 * s * math.sin(pi * min(1, t * .9 + .1)) + .05; G.add([(x + px * c, y + px * d, pz), (x + (px + .1 * s) * c - q * d * L * .5, y + (px + .1 * s) * d + q * c * L * .5, pz + .03), (x + (px + .22 * s) * c - q * d * L, y + (px + .22 * s) * d + q * c * L, pz - .1 * s), (x + (px + .05 * s) * c - q * d * L * .4, y + (px + .05 * s) * d + q * c * L * .4, pz - .03)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'leaf')
    S['block'].append((x, y, .45 * s))
def porte_rue():
    mur(20); door(-.8, 1.4, 2.8, 'acajou', 'moul', True); p = G.xf(np.array([[-.8, -.7, 0]]))[0]; S['exits']['elysees'] = [p[0], p[1], 1.0]; bx(-1.7, .1, -.16, 0, 3.6, 3.78, 'or_', .03)
    for x in (-4.0, 2.4) if not CAFE else (-4.2, 2.4, 5.4): fen_nuit(x, 1.4, 2.0 if CAFE else 1.9, 3.0 if CAFE else 2.6, 'moul', 'velours')
    applique(.7, 3.0, -.1, 40); applique(-2.4, 3.0, -.1, 34)
def tapis_bord(x0, x1, y0, y1, c, b): bx(x0, x1, y0, y1, 0, .02, c, .008); bx(x0 + .16, x1 - .16, y0 + .16, y1 - .16, .018, .026, 'or_', .002); bx(x0 + .2, x1 - .2, y0 + .2, y1 - .2, .02, .03, b, .003); bx(x0 + .42, x1 - .42, y0 + .42, y1 - .42, .026, .034, c, .003)
# ---- le plafond : poutres moulurées, rosaces, grande toile peinte au milieu
bx(-XW - 1, XW + 1, -13, Y1 + 1, H + .1, H + .3, 'plafP', .02)
for x in np.linspace(-XW, XW, 6 if CAFE else 5): bx(x - .16, x + .16, -13, Y1, H - .14, H + .12, 'moul', .03); bx(x - .05, x + .05, -13, Y1, H - .165, H - .13, 'or_', .008)
for y in np.arange(Y1 - .2, -12, -2.9): bx(-XW, XW, y - .16, y + .16, H - .14, H + .12, 'moul', .03); bx(-XW, XW, y - .05, y + .05, H - .16, H - .13, 'or_', .008)
sp = 2 * XW / (5 if CAFE else 4)
for i in range(5 if CAFE else 4):
    for j in range(6 if CAFE else 4):
        x, y = -XW + (i + .5) * sp, Y1 - .2 - (j + .5) * 2.9
        if CAFE: E_._quad(('lv_assomption', 'lv_concert', 'lv_archange')[(i + j) % 3], [(x - sp * .38, y + 1.1, H + .08), (x - sp * .38, y - 1.1, H + .08), (x + sp * .38, y - 1.1, H + .08), (x + sp * .38, y + 1.1, H + .08)], .22); [bx(a, b, c, d, H + .0, H + .09, 'or_', .01) for a, b, c, d in ((x - sp * .4, x + sp * .4, y - 1.17, y - 1.1), (x - sp * .4, x + sp * .4, y + 1.1, y + 1.17), (x - sp * .4, x - sp * .38, y - 1.17, y + 1.17), (x + sp * .38, x + sp * .4, y - 1.17, y + 1.17))]
        else: lathe(x, y, H - .02, [(0, 0), (.14, .02), (.2, .06), (.34, .06), (.42, .12)], 'moul', 30); lathe(x, y, H - .04, [(0, 0), (.09, .02), (.1, .06)], 'or_', 16); [ball(x + .28 * math.cos(a), y + .28 * math.sin(a), H + .03, .05, 'or_') for a in np.arange(8) * pi / 4]
if CAFE:   # ================= LE GRAND CAFÉ
    with G.at(0, Y1, 0):
        mur(2 * XW + .4)
        for x in (-10.0, -7.2, -4.3, 4.3, 7.2, 10.0): col(x)
        glace(-5.75, 2.1, 1.5, 4.7); glace(5.75, 2.1, 1.5, 4.7); glace(-8.6, 2.1, 1.5, 4.7); glace(8.6, 2.1, 1.5, 4.7)
        # le grand buffet derrière le zinc : trois arcades de miroirs, étagères de bouteilles, l'horloge
        bx(-3.9, 3.9, -.5, 0, 0, 1.0, 'acajou', .04); bx(-3.9, 3.9, -.16, 0, 1.0, 4.5, 'acajou', .03); bx(-4.05, 4.05, -.62, 0, 4.42, 4.62, 'acajou', .04); bx(-4.1, 4.1, -.66, 0, 4.62, 4.68, 'or_', .01)
        for x in (-2.55, 0, 2.55): plate(arch(2.1, 3.0, n=18, x=x, z=1.2), -.2, -.15, 'miroir'); ring(2.1, 3.0, .1, -.26, -.1, 'or_', x, 1.2, n=18)
        for x in (-3.85, -1.28, 1.28, 3.85): lathe(x, -.42, 1.0, [(.11, 0), (.12, .06), (.08, .12), (.075, 2.9), (.12, 3.1), (.16, 3.4)], 'mbV', 20); lathe(x, -.42, 4.05, [(.09, 0), (.13, .1), (.19, .36)], 'or_', 16)
        for q, z in enumerate((1.35, 2.05, 2.75)):
            for x in (-2.55, 0, 2.55): bx(x - .98, x + .98, -.42, -.2, z - .04, z, 'acajou', .008); [lathe(x + d, -.31, z, [(.052, 0), (.058, .22 + .04 * ((k + q) % 3)), (.02, .32 + .04 * ((k + q) % 3)), (.02, .44 + .03 * (k % 3)), (0, .45)], ('verreV', 'bRg', 'cara', 'verreB', 'chocl', 'bJa', 'verreA')[(k * 5 + q * 3 + int(x)) % 7], 10) for k, d in enumerate(np.linspace(-.88, .88, 11))]
        lathe(0, 0, 0, [(0, 0)], 'or_', 4) if False else None
        with G.at(0, -.35, 5.02):   # l'horloge
            cyl_ = [(.44 * math.cos(t), .44 * math.sin(t)) for t in np.linspace(0, 2 * pi, 41)[:-1]]; plate(cyl_, -.06, .1, 'or_'); plate([(a * .84, b * .84) for a, b in cyl_], -.09, -.05, 'ivoire'); [line((.3 * math.sin(a), -.1, .3 * math.cos(a)), (.345 * math.sin(a), -.1, .345 * math.cos(a)), .012, 'bNo', 5) for a in np.arange(12) * pi / 6]; line((0, -.11, 0), (.12, -.11, .17), .014, 'bNo', 5); line((0, -.11, 0), (-.13, -.11, .26), .01, 'bNo', 5); [tube([(q * .45, 0, -.1), (q * .8, 0, .06), (q * 1.05, 0, -.22), (q * 1.4, 0, -.26)], [.09, .08, .06, .02], 'or_', 8) for q in (-1, 1)]
        for x in (-7.2, 7.2, -4.3, 4.3): applique(x, 3.0, -.36, 44)
    # le zinc, son percolateur, les tabourets
    comptoir(-3.9, 3.9, 3.4, 4.3, 'zinc_', 1.08, 'acajou', 'mbV'); line((-3.9, 3.2, .26), (3.9, 3.2, .26), .026, 'laiton', 8)
    with G.at(-2.7, 3.9, 1.16): lathe(0, 0, 0, [(.28, 0), (.3, .06), (.2, .12), (.24, .2), (.25, .7), (.16, .9), (.05, 1.0), (.08, 1.1), (0, 1.2)], 'laiton', 26); [lathe(q * .32, -.06, .22, [(.03, 0), (.045, .03), (.03, .08)], 'or_', 10) for q in (-1, 1)]; [line((q * .2, 0, .3), (q * .34, -.05, .28), .018, 'or_', 6) for q in (-1, 1)]
    [(lathe(x, 3.8, 1.16, [(.075, 0), (.08, .012)], 'ivoire', 14), lathe(x, 3.8, 1.17, [(.035, 0), (.05, .06), (.045, .065)], 'ivoire', 12)) for x in (-1.6, -1.2, -.8, 1.9, 2.3)]; lathe(.3, 3.9, 1.16, [(.05, 0), (.03, .02), (.03, .2), (.26, .24), (.27, .26)], 'laiton', 22); [ball(.3 + .13 * math.cos(a), 3.9 + .13 * math.sin(a), 1.47, .062, c) for a, c in zip(np.arange(6) * pi / 3, ('bOr', 'bRg', 'bVe', 'bOr', 'bJa', 'bRg'))]; ball(.3, 3.9, 1.54, .062, 'bOr'); caisse(3.2, 3.9, 1.16); fleurs(1.2, 3.95, 1.16)
    for x in (-3.0, -1.8, -.6, .6, 1.8, 3.0): lathe(x, 2.72, 0, [(.2, 0), (.18, .03), (.03, .06), (.03, .72), (.17, .75), (.19, .8), (.17, .84)], 'laiton', 14); lathe(x, 2.72, .8, [(.19, 0), (.2, .04), (.17, .08), (0, .09)], 'banq', 16); S['block'].append((x, 2.72, .3))
    with G.at(-XW, 0, 0, rz=pi / 2): porte_rue(); [col(x) for x in (-2.6, .95, 3.9, 6.4)]
    # à droite, la longue banquette sous les miroirs
    with G.at(XW, 0, 0, rz=-pi / 2):
        mur(24); [col(x) for x in (-5.6, -2.2, 1.2, 4.6, 8.0)]; [glace(x, 2.3, 1.75, 4.7) for x in (-3.9, -.5, 2.9, 6.3)]; [applique(x, 3.0, -.36, 40) for x in (-2.2, 1.2, 4.6)]
        bx(-5.4, 7.4, -.95, -.1, .08, .3, 'acajou', .03); bx(-5.45, 7.45, -.2, -.05, 1.42, 1.52, 'acajou', .02); line((-5.4, -.16, 1.62), (7.4, -.16, 1.62), .025, 'or_', 8)
        for k in range(22): x = -5.4 + k * .58; bx(x + .01, x + .57, -.95, -.14, .28, .5, 'banq', .07); [bx(x + .01 + q * .29, x + .28 + q * .29, -.3, -.1, .5 + j * .3, .8 + j * .3, 'banq', .06) for q in (0, 1) for j in range(3)]; [ball(x + q * .29, -.31, .8 + j * .3, .022, 'or_') for q in (0, 1) for j in (0, 1)]
    S['block'] += [(XW - .5, y, .55) for y in np.arange(-7, 6, .6)]
    # la borne : canapé rond de velours et son palmier
    lathe(0, -1.2, 0, [(1.25, 0), (1.25, .12), (1.2, .14)], 'acajou', 44); lathe(0, -1.2, .14, [(1.2, 0), (1.26, .12), (1.2, .28), (.7, .32)], 'banq', 44); lathe(0, -1.2, .42, [(.62, 0), (.6, .4), (.5, .72), (.36, .76)], 'banq', 40); [ball(1.0 * .6 * math.cos(a), -1.2 + .6 * math.sin(a), .82, .025, 'or_') for a in np.arange(18) * pi / 9]; lathe(0, -1.2, 1.16, [(.38, 0), (.42, .04), (.36, .06)], 'or_', 30)
    n_ = len(S['block']); 
    with G.at(0, -1.2, 1.0): palmier(0, 0, 1.0)
    del S['block'][n_:]; S['block'].append((0, -1.2, 1.35))
    SG = []
    for k, (x, y) in enumerate(((-4.4, .6), (4.0, .7), (-4.9, -3.0), (3.4, -3.6), (7.6, 2.3), (7.6, -1.0), (7.6, -4.4), (-7.4, 3.0), (-1.5, -5.9), (-8.0, -3.6))):
        table(x, y, r=.46); chair(x, y + .7); chair(x - .74, y - .1, rz=1.5); (k % 2 == 0) and chair(x + .74, y - .1, rz=-1.5); SG.append([x, y + .62, 0]); bougie(x + .13, y - .05, .77, .1, 5); lathe(x - .14, y + .1, .77, [(.03, 0), (.045, .1), (.02, .15)], 'verreB', 10); ball(x - .14, y + .1, .97, .055, ('flower', 'flowerV')[k % 2]); lathe(x - .05, y - .2, .77, [(.09, 0), (.1, .012)], 'ivoire', 16); lathe(x - .05, y - .2, .78, [(.035, 0), (.05, .06), (.045, .065)], 'ivoire', 12); S['block'].append((x, y, .6))
    for k, p in enumerate(SG): S['pts']['siege%d' % k] = p
    lustre(-5.2, .4, 4.35, 1.15, 'L0', 420); lustre(0, 1.4, 4.5, 1.3, 'L1', 520); lustre(5.2, .4, 4.35, 1.15, 'L2', 420); lamp_light(-4, -6.5, 4.4, None, 260, (1, .76, .46), .8); lamp_light(4, -6.5, 4.4, None, 260, (1, .76, .46), .8)
    lathe(0, -1.2, 0, [(2.45, 0), (2.45, .015), (0, .016)], 'bRg', 60); lathe(0, -1.2, .012, [(2.3, 0), (2.3, .008), (0, .009)], 'or_', 60); lathe(0, -1.2, .016, [(2.22, 0), (2.22, .008), (0, .009)], 'bRg', 60)
    palmier(-9.5, 5.6, 1.15, 'mbV'); palmier(9.4, -7.6, 1.15, 'mbV'); palmier(-9.4, -6.0, 1.15, 'mbV')
    with G.at(0, Y1, 0): enseigne('GRAND CAFÉ DU ROND-POINT', 0, 4.0, 0, .3) if False else None
    lathe(-9.4, 1.9, 0, [(.24, 0), (.2, .05), (.035, .1), (.03, 1.95), (.06, 2.02)], 'acajou', 14); [tube([(-9.4, 1.9, 1.75), (-9.4 + .2 * math.cos(a), 1.9 + .2 * math.sin(a), 1.8), (-9.4 + .28 * math.cos(a), 1.9 + .28 * math.sin(a), 1.95)], .016, 'laiton', 6) for a in np.arange(6) * pi / 3]; S['block'].append((-9.4, 1.9, .4))
    S['walk'] += [[(-9.8, -8.6, 0), (9.2, -8.6, 0), (9.2, 5.8, 0), (-9.8, 5.8, 0)]]; S['pts'].update(start=[-8.6, .8, 0], bar=[1.0, 5.0, 0]); cam = dict(pos=(0, -16.2, 5.6), look=(0, 2.0, 2.35), fov=42.5)
else:
    TT = (None, 'À LA MARQUISE', 'AU POLICHINELLE', 'FLEURS D’ORIENT')[K]
    with G.at(-XW, 0, 0, rz=pi / 2): porte_rue()
    with G.at(0, Y1, 0): mur(2 * XW + .4); enseigne(TT, 0, 3.92, 4.4, .36); [applique(x, 3.1, -.1, 42) for x in (-7.2, -1.95, 1.95, 7.2)]
    with G.at(XW, 0, 0, rz=-pi / 2): mur(18)
    comptoir(-6.0, -2.3, 2.0, 2.9, 'mbB', 1.0, 'moul', 'sous'); caisse(-5.55, 2.45, 1.08)
    lustre(-3.5, .2, 3.62, .95, 'L0', 330); lustre(3.5, .2, 3.62, .95, 'L1', 330); lamp_light(0, -6.0, 3.8, None, 170, (1, .76, .46), .8)
    potplant(-7.0, 4.4, 0, .3, 'leaf', None, 1.3); S['block'].append((-7.0, 4.4, .5))
    S['walk'] += [[(-7.0, -6.4, 0), (7.0, -6.4, 0), (7.0, 4.2, 0), (-7.0, 4.2, 0)]]; S['pts'].update(start=[-6.0, -.8, 0], vendeur=[-4.0, 1.25, 0]); cam = dict(pos=(0, -12.6, 4.4), look=(0, 1.8, 2.05), fov=42)
if K == 1:   # ================= LA CONFISERIE
    def bocaux(x0, x1, y, z, h, q):
        n = int((x1 - x0) / .36)
        for k in range(n):
            x = x0 + (k + .5) * (x1 - x0) / n; c = CL[(k * 3 + q * 4) % len(CL)]; e = min(h * .8, .5); P = [(x + r.uniform(-.09, .09), y + r.uniform(-.09, .09), z + .05 + r.uniform(0, e * .68)) for _ in range(46)]; blobs(P, .036, c); lathe(x, y, z, [(.13, 0), (.14, .02), (.13, .025)], 'cristal', 18); [tube([(x + .135 * math.cos(a), y + .135 * math.sin(a), z), (x + .14 * math.cos(a), y + .14 * math.sin(a), z + e * .5), (x + .12 * math.cos(a), y + .12 * math.sin(a), z + e * .8)], .006, 'cristal', 4) for a in np.arange(6) * pi / 3 + .3]; lathe(x, y, z + e * .8, [(.125, 0), (.13, .03), (.05, .07), (.02, .09), (.03, .12), (0, .14)], 'or_', 16)
    def boites(x0, x1, y, z, h, q):
        n = int((x1 - x0) / .46); [boite(x0 + (k + .5) * (x1 - x0) / n, y, z, .34, min(.2, h * .5) * r.uniform(.7, 1.1), CL[(k * 2 + q * 3) % len(CL)], ('or_', 'bRg', 'bCr')[(k + q) % 3], r.uniform(-.1, .1)) for k in range(n)]
        [boite(x0 + (k + .5) * (x1 - x0) / n + .02, y, z + .2, .24, .12, CL[(k * 5 + q) % len(CL)], 'or_', r.uniform(-.2, .2)) for k in range(n) if k % 2]
    with G.at(0, Y1, 0):
        with G.at(-4.6, 0, 0): rayons(4.6, 3.2, 4, bocaux)
        with G.at(4.6, 0, 0): rayons(4.6, 3.2, 4, lambda *a: bocaux(*a) if a[5] % 2 == 0 else boites(*a))
        with G.at(0, 0, 0): glace(0, 1.7, 1.3, 3.5)
    S['block'] += [(x, Y1 - .5, .55) for x in np.arange(-6.7, -2.2, .5)] + [(x, Y1 - .5, .55) for x in np.arange(2.4, 6.9, .5)]
    def montee(x, y, z, h, rb, c, deco='bCr'):   # une pièce montée de choux au caramel
        lathe(x, y, z, [(rb + .16, 0), (rb + .18, .03), (rb + .1, .05)], 'or_', 30); zz = z + .08; k = 0
        while zz < z + h:
            t = (zz - z) / h; q = rb * (1 - t) + .03; n = max(1, int(2 * pi * q / .125)); [ball(x + q * math.cos(a), y + q * math.sin(a), zz, .068, c if (k + j) % 5 else deco) for j, a in enumerate(np.arange(n) * 2 * pi / n + k * .3)]; zz += .108; k += 1
        ball(x, y, z + h + .04, .06, 'bRg'); [ball(x + (rb + .1) * math.cos(a), y + (rb + .1) * math.sin(a), z + .09, .04, 'bRo') for a in np.arange(14) * pi / 7]
    def etages(x, y, z, c3):   # un présentoir à trois étages garni de petits gâteaux
        line((x, y, z), (x, y, z + 1.0), .018, 'or_', 8); ball(x, y, z + 1.04, .04, 'or_')
        for rr, dz, c in zip((.42, .31, .2), (.06, .42, .76), c3): lathe(x, y, z + dz, [(rr, 0), (rr + .02, .015), (rr, .02)], 'ivoire', 30); [lathe(x + rr * .74 * math.cos(a), y + rr * .74 * math.sin(a), z + dz + .02, [(.055, 0), (.062, .03), (.05, .04), (.05, .05), (.06, .06), (.045, .095), (0, .1)], c if i % 2 else 'bCr', 12) for i, a in enumerate(np.arange(int(rr * 22)) * 2 * pi / int(rr * 22))]
    # la grande table ronde du milieu : pièce montée géante, présentoirs, boîtes
    lathe(0, .2, 0, [(.7, 0), (.72, .08), (.3, .16), (.2, .4), (.26, .62), (.6, .78)], 'moul', 40); lathe(0, .2, .78, [(1.5, 0), (1.55, .04), (1.5, .08)], 'mbB', 54); lathe(0, .2, .74, [(1.44, 0), (1.46, .05)], 'or_', 54); montee(0, .35, .86, 1.75, .5, 'cara'); etages(-.95, .1, .86, ('bRo', 'bVe', 'bJa')); etages(.95, .1, .86, ('bCh', 'bVi', 'bRo')); boite(-.4, -.85, .86, .34, .16, 'bBl', 'or_', .2); boite(.35, -.95, .86, .3, .14, 'bRg', 'or_', -.25); S['block'].append((0, .2, 1.6))
    # sur le comptoir : plateaux de chocolats, balance, cloches
    for k, x in enumerate((-4.75, -4.1)): bx(x - .28, x + .28, 2.12, 2.72, 1.08, 1.11, 'or_', .008); [lathe(x - .2 + (i % 5) * .1, 2.2 + (i // 5) * .11, 1.11, [(.036, 0), (.034, .03), (.018, .045), (0, .05)], ('chocl', 'bCr', 'bCh')[(i + k) % 3], 10) for i in range(25)]
    with G.at(-3.3, 2.45, 1.08): bx(-.3, .3, -.12, .12, 0, .05, 'noyer', .015); lathe(0, 0, .05, [(.06, 0), (.025, .06), (.02, .42), (.04, .46), (0, .5)], 'laiton', 14); line((-.3, 0, .44), (.3, 0, .44), .013, 'laiton', 6); [(line((q * .3, 0, .44), (q * .3 + e * .1, 0, .18), .004, 'laiton', 4), lathe(q * .3, 0, .16, [(.03, 0), (.12, .02), (.13, .04)], 'laiton', 18)) for q in (-1, 1) for e in (-1, 1)]; blobs([(.3 + r.uniform(-.06, .06), r.uniform(-.06, .06), .2) for _ in range(14)], .024, 'bRo')
    # à droite : le comptoir de verre et ses gâteaux, la fontaine à chocolat en cuivre
    comptoir(3.4, 6.6, -2.9, -2.1, 'mbB', .95, 'moul', 'sous'); montee(4.0, -2.5, 1.03, .85, .24, 'bRo', 'bCr'); etages(5.0, -2.5, 1.03, ('bJa', 'bRo', 'bVe')); montee(6.0, -2.5, 1.03, .85, .24, 'bVe', 'bCr')
    with G.at(XW, 0, 0, rz=-pi / 2): tableau(-2.4, 2.75, 1.5, 1.1, 'pt06'); applique(-.6, 3.0, -.1, 42); glace(2.4, 1.8, 1.5, 3.7); applique(4.0, 3.0, -.1, 34)
    tapis_bord(-2.2, 2.2, -5.0, -2.4, 'bRo', 'bCr')
elif K == 2:   # ================= LES JOUETS
    def poupee(x, y, z, s, c, ch, rz=0):
        with G.at(x, y, z, sc=s): lathe(0, 0, 0, [(.17, 0), (.18, .03), (.13, .16), (.055, .27), (.075, .36), (.06, .41), (.025, .43)], c, 22); lathe(0, 0, .0, [(.182, 0), (.186, .035)], 'bCr', 22, cap=False); ball(0, -.005, .51, .075, 'peau', (1, .95, 1.08)); ball(0, .02, .535, .082, ch, (1.05, .95, 1)); [ball(q * .07, .0, .49, .035, ch) for q in (-1, 1)]; [ball(q * .026, -.072, .515, .01, 'bNo') for q in (-1, 1)]; ball(0, -.075, .482, .008, 'bRg', (1.4, .6, .7)); [tube([(q * .06, 0, .38), (q * .12, -.03, .3), (q * .12, -.07, .22)], [.024, .02, .018], c, 8) for q in (-1, 1)]; [ball(q * .12, -.075, .21, .02, 'peau') for q in (-1, 1)]; lathe(0, 0, .56, [(.09, 0), (.1, .01), (.05, .03), (.045, .06), (0, .065)], c, 18)
    def loco(x, y, z, s, c, rz=0, w=3):
        with G.at(x, y, z, rz=rz, sc=s):
            bx(-.24, .22, -.09, .09, .07, .11, 'bNo', .01); line((-.05, 0, .2), (.22, 0, .2), .075, c, 18); bx(-.24, -.05, -.09, .09, .11, .34, c, .012); bx(-.27, -.03, -.11, .11, .34, .37, 'bNo', .01); lathe(.15, 0, .26, [(.022, 0), (.022, .1), (.04, .14), (.035, .15)], 'bNo', 12); ball(.04, 0, .28, .032, 'or_'); [(line((px, q * .1, .07), (px, q * .115, .07), .062, 'bRg', 16), line((px, q * .1, .07), (px, q * .12, .07), .02, 'or_', 8)) for px in (-.16, .0, .15) for q in (-1, 1)]
            for k in range(w): X = -.52 - k * .44; cc = ('bRg', 'bJa', 'bBl', 'bVe')[k % 4]; bx(X - .18, X + .18, -.09, .09, .08, .27, cc, .012); bx(X - .2, X + .2, -.1, .1, .27, .3, 'bCr', .01); [bx(X + q - .03, X + q + .03, -.095, -.085, .16, .23, 'bCr', .003) for q in (-.1, 0, .1)]; [line((X + p, q * .09, .055), (X + p, q * .105, .055), .05, 'bNo', 14) for p in (-.11, .11) for q in (-1, 1)]; line((X + .18, 0, .09), (X + .26, 0, .09), .012, 'bNo', 5)
    def tambour(x, y, z, s): lathe(x, y, z, [(.13 * s, 0), (.13 * s, .2 * s)], 'bRg', 24); lathe(x, y, z + .0, [(.137 * s, 0), (.137 * s, .025 * s)], 'or_', 24); lathe(x, y, z + .18 * s, [(.137 * s, 0), (.137 * s, .025 * s), (0, .027 * s)], 'bCr', 24); [line((x + .134 * s * math.cos(a), y + .134 * s * math.sin(a), z + .02), (x + .134 * s * math.cos(a + .26), y + .134 * s * math.sin(a + .26), z + .18 * s), .005, 'bCr', 4) for a in np.arange(12) * pi / 6]
    def toupie(x, y, z, s, c): lathe(x, y, z, [(0, 0), (.02 * s, .03 * s), (.11 * s, .11 * s), (.1 * s, .15 * s), (.03 * s, .18 * s), (.02 * s, .26 * s), (.03 * s, .28 * s), (0, .29 * s)], c, 20); lathe(x, y, z + .1 * s, [(.112 * s, 0), (.113 * s, .02 * s)], 'or_', 20, cap=False)
    def joujoux(x0, x1, y, z, h, q):
        n = int((x1 - x0) / .42)
        for k in range(n):
            x = x0 + (k + .5) * (x1 - x0) / n; t = (k * 3 + q * 2) % 7; c = CL[(k * 5 + q * 3) % len(CL)]; s = min(1, h / .62)
            if t in (0, 3): poupee(x, y, z, s * .95, c, ('bCh', 'bCa', 'bNo', 'bJa')[(k + q) % 4])
            elif t == 1: tambour(x, y, z, 1.1)
            elif t == 2: lathe(x, y, z, [(0, 0), (.09, .03), (.15, .15), (.09, .27), (0, .3)], c, 22); lathe(x, y, z + .135, [(.151, 0), (.151, .03)], 'bCr', 22, cap=False)
            elif t == 4: loco(x + .05, y, z, .72, c, 0, 0)
            elif t == 5: [bx(x - .14 + (i % 2) * .14, x - .01 + (i % 2) * .14, y - .065, y + .065, z + (i // 2) * .13, z + .13 + (i // 2) * .13, CL[(i * 3 + k) % len(CL)], .008) for i in range(4)]; bx(x - .07, x + .06, y - .065, y + .065, z + .26, z + .39, CL[(k + 5) % len(CL)], .008)
            else: toupie(x, y, z, 1.2, c)
    with G.at(0, Y1, 0):
        with G.at(-4.6, 0, 0): rayons(4.6, 3.2, 4, joujoux, .46, 'acajou')
        with G.at(4.6, 0, 0): rayons(4.6, 3.2, 4, joujoux, .46, 'acajou')
        # le théâtre de marionnettes
        bx(-1.25, 1.25, -.95, -.1, 0, 1.25, 'bRg', .03); [bx(-1.25 + k * .25, -1.25 + k * .25 + .125, -.965, -.94, .04, 1.2, 'bCr', .004) for k in range(10)]; bx(-1.35, 1.35, -1.05, -.05, 1.25, 1.34, 'or_', .02); [bx(q * 1.2 - .1, q * 1.2 + .1, -.95, -.75, 1.34, 2.75, 'bBl', .02) for q in (-1, 1)]; bx(-1.3, 1.3, -.14, -.1, 1.34, 2.8, 'bBl', 0); plate([(-1.4, 2.7), (1.4, 2.7), (1.4, 2.95), (.9, 3.05), (.5, 3.35), (0, 3.45), (-.5, 3.35), (-.9, 3.05), (-1.4, 2.95)], -1.0, -.8, 'bRg'); text('GUIGNOL', 0, -1.02, 2.98, .28, 'ens_or'); [rideau_plis(q * .8, 1.36, 2.72, .62, 'velours', 5, -.8, q, True) for q in (-1, 1)]
        for x, c, cc in ((-.32, 'bVe', 'bNo'), (.34, 'bJa', 'bRg')): lathe(x, -.62, 1.3, [(.17, 0), (.13, .22), (.09, .36), (.04, .4)], c, 20); ball(x, -.64, 1.82, .12, 'peau'); ball(x, -.76, 1.81, .03, 'peau'); [ball(x + q * .04, -.745, 1.85, .014, 'bNo') for q in (-1, 1)]; lathe(x, -.62, 1.88, [(.13, 0), (.14, .02), (.09, .1), (.02, .26), (0, .28)], cc, 18); [tube([(x + q * .1, -.62, 1.62), (x + q * .22, -.68, 1.66), (x + q * .27, -.74, 1.78)], [.045, .04, .035], c, 10) for q in (-1, 1)]; [ball(x + q * .27, -.75, 1.81, .04, 'peau') for q in (-1, 1)]
        lamp_light(0, -1.3, 2.3, None, 55, (1, .78, .48), .2)
    S['block'] += [(x, Y1 - .5, .55) for x in np.arange(-6.7, 6.9, .5)] + [(x, Y1 - .9, .5) for x in (-1, -.5, 0, .5, 1)]
    tapis_bord(-3.6, 3.6, -4.2, .8, 'bBl', 'bCr')
    # le cheval à bascule
    with G.at(-1.0, -1.7, .30, rz=.35, sc=.62):
        [sculpture('cl_%s_0' % n_, 1.2, 0, 0, m, 1.0, 0) for n_, m in (('robe', 'bCr'), ('crin', 'bCa'), ('bas', 'bCr'), ('sabot', 'bNo'), ('balz', 'bCr'), ('oeilc', 'bNo'))]
        for q in (-1, 1): P = [(x, q * .27, -.40 + .15 * x * x) for x in np.linspace(-1.75, 1.75, 25)]; tube(P, .055, 'bRg', 10); tube([(a, b - q * .0, c + .05) for a, b, c in P], .02, 'or_', 6); ball(P[0][0], q * .27, P[0][2], .085, 'or_'); ball(P[-1][0], q * .27, P[-1][2], .085, 'or_')
        [bx(x - .11, x + .11, -.36, .36, z - .05, z, 'acajou', .015) for x, z in ((-.95, -.0), (-.45, -.0), (.55, .0), (1.0, .0))]; [tube([(x, q * .27, -.40 + .15 * x * x), (x, q * .27, -.03)], .03, 'bRg', 8) for x in (-.95, 1.0) for q in (-1, 1)]
        A_ = np.linspace(-.25, pi + .25, 19); [tube([(x, .345 * math.cos(a), 1.16 + .385 * math.sin(a)) for a in A_], .035, 'bRg' if .02 < k < 9 else 'or_', 8) for k, x in enumerate(np.linspace(-.28, .3, 10))]
        lathe(.0, 0, 1.50, [(.26, 0), (.27, .06), (.18, .12), (0, .13)], 'acajou', 22); tube([(-.22, -.1, 1.56), (-.27, 0, 1.70), (-.22, .1, 1.56)], .035, 'acajou', 8); tube([(.22, -.16, 1.56), (.27, 0, 1.72), (.22, .16, 1.56)], .04, 'acajou', 8)
        [tube([(-.75, q * .13, 1.86), (-.5, q * .2, 1.66), (-.24, q * .12, 1.62)], .018, 'bRg', 6) for q in (-1, 1)]; [tube([(.02, q * .36, 1.2), (.0, q * .37, .92)], .014, 'acajou', 5) for q in (-1, 1)]; [tube([(.0 + .07 * math.cos(t), q * .37, .85 + .07 * math.sin(t)) for t in np.linspace(0, 2 * pi, 15)], .014, 'or_', 5) for q in (-1, 1)]
    S['pts']['cheval'] = [-1.0, -1.7, 0]; S['block'] += [(-1.5, -1.9, .6), (-.6, -1.5, .6)]
    # le petit train sur ses rails, en rond sur le tapis
    for rr in (1.02, 1.16): tube([(2.35 + rr * math.cos(t), -2.3 + rr * .8 * math.sin(t), .05) for t in np.linspace(0, 2 * pi, 61)], .012, 'laiton', 5)
    [bx(*sorted((2.35 + 1.09 * math.cos(t) - .05, 2.35 + 1.09 * math.cos(t) + .05)), *sorted((-2.3 + .87 * math.sin(t) - .05, -2.3 + .87 * math.sin(t) + .05)), .034, .042, 'noyer', .002) for t in np.linspace(0, 2 * pi, 41)[:-1]]
    for k, t in enumerate((-1.2, -1.62, -2.04, -2.46)):
        x, y = 2.35 + 1.09 * math.cos(t), -2.3 + .87 * math.sin(t); rz = math.atan2(.87 * math.cos(t), -1.09 * math.sin(t))
        if k == 0: loco(x, y, .05, .95, 'bVe', rz, 0)
        else:
            with G.at(x, y, .05, rz=rz): bx(-.17, .17, -.09, .09, .07, .25, ('bRg', 'bJa', 'bBl')[k - 1], .012); bx(-.19, .19, -.1, .1, .25, .28, 'bCr', .01); [line((p, q * .09, .05), (p, q * .105, .05), .045, 'bNo', 14) for p in (-.1, .1) for q in (-1, 1)]
    S['block'].append((2.35, -2.3, 1.3)); poupee(2.35, -2.2, .03, .9, 'bRo', 'bCa')
    # sur le comptoir et à droite : l'arche, les quilles, la maison de poupée
    poupee(-4.8, 2.45, 1.08, .9, 'bVi', 'bNo'); loco(-3.6, 2.4, 1.08, .9, 'bRg', 0, 1); toupie(-2.75, 2.3, 1.08, 1.0, 'bJa'); tambour(-4.3, 2.5, 1.08, 1.0)
    with G.at(6.3, -1.9, 0, rz=-pi / 2 + .2):   # la maison de poupée ouverte
        bx(-.9, .9, -.35, .35, 0, .5, 'acajou', .03); bx(-.8, .8, .22, .28, .5, 1.9, 'bCr', .01); [bx(-.8, .8, -.28, .28, z, z + .04, 'bCr', .005) for z in (.5, .96, 1.42, 1.88)]; [bx(x - .02, x + .02, -.28, .28, .5, 1.9, 'bCr', .005) for x in (-.8, 0, .8)]; [bx(a, b, .2, .22, z, z + .42, c, 0) for a, b, z, c in ((-.78, -.02, .54, 'bRo'), (.02, .78, .54, 'bBl'), (-.78, -.02, 1.0, 'bJa'), (.02, .78, 1.0, 'bVe'), (-.78, -.02, 1.46, 'bBl'), (.02, .78, 1.46, 'bRo'))]; G.add([(-.95, -.36, 1.9), (.95, -.36, 1.9), (.95, 0, 2.5), (-.95, 0, 2.5), (-.95, .36, 1.9), (.95, .36, 1.9)], [np.array([[0, 1, 2, 3], [5, 4, 3, 2], [3, 2, 1, 0], [2, 3, 4, 5]])], 'bRg'); [G.add([(q * .82, -.3, 1.9), (q * .82, .3, 1.9), (q * .82, 0, 2.42)], [np.array([[0, 1, 2], [2, 1, 0]])], 'bCr') for q in (-1, 1)]
        [(bx(x - .12, x + .12, -.02, .16, z, z + .1, 'acajou', .01), bx(x - .12, x + .12, .12, .16, z, z + .22, 'acajou', .01)) for x, z in ((-.5, .54), (.35, 1.0), (-.3, 1.46))]; [lathe(x, 0, z, [(.02, 0), (.02, .12), (.09, .13), (.09, .14)], 'noyer', 12) for x, z in ((.4, .54), (-.45, 1.0))]; poupee(.45, -.12, 1.46, .5, 'bVi', 'bCh'); poupee(-.2, -.12, .54, .5, 'bVe', 'bNo')
    S['block'] += [(6.3, y, .7) for y in (-2.6, -1.9, -1.2)]
    for k, (x, c) in enumerate(((3.6, 'bRg'), (4.0, 'bJa'), (4.4, 'bVe'), (3.8, 'bBl'), (4.2, 'bRg'))): y = .6 if k < 3 else .95; lathe(x, y, 0, [(.07, 0), (.1, .1), (.09, .22), (.045, .36), (.05, .42), (0, .5)], 'bCr', 18); lathe(x, y, .3, [(.066, 0), (.058, .04)], c, 18, cap=False); S['block'].append((x, y, .2))
    # suspendus : la montgolfière et les cerfs-volants
    with G.at(5.5, 1.2, 0): line((0, 0, 4.7), (0, 0, H), .008, 'noyer', 4); lathe(0, 0, 3.75, [(.1, 0), (.34, .3), (.46, .6), (.36, .88), (.14, .98), (0, 1.0)], 'bBl', 32); [tube([(.105 * math.cos(a), .105 * math.sin(a), 3.76), (.345 * math.cos(a), .345 * math.sin(a), 4.05), (.468 * math.cos(a), .468 * math.sin(a), 4.35), (.365 * math.cos(a), .365 * math.sin(a), 4.63), (.0, 0, 4.76)], .014, 'or_', 5) for a in np.arange(12) * pi / 6]; bx(-.11, .11, -.11, .11, 3.3, 3.46, 'papB', .02); [line((q * .1, e * .1, 3.46), (q * .09, e * .09, 3.77), .006, 'noyer', 4) for q in (-1, 1) for e in (-1, 1)]
    for x, c, c2, a in ((-5.4, 'bRg', 'bJa', .25),):
        with G.at(x, 1.6, 4.0, rz=a): plate([(0, .75), (.5, .12), (0, -.7), (-.5, .12)], -.01, .01, c); plate([(0, .75), (.5, .12), (0, .12)], -.02, -.01, c2); plate([(0, -.7), (-.5, .12), (0, .12)], -.02, -.01, c2); P = [(.12 * math.sin(t * 5), 0, -.7 - t * .55) for t in np.linspace(0, 1.6, 14)]; tube(P, .008, 'noyer', 4); [bx(p[0] - .07, p[0] + .07, -.01, .01, p[2] - .02, p[2] + .02, c2, .003) for p in P[2::3]]; line((0, 0, .7), (0, 0, H - 4.0), .005, 'noyer', 4)
    with G.at(XW, 0, 0, rz=-pi / 2): tableau(-3.6, 2.9, 1.4, 1.05, 'pt08'); applique(-1.0, 3.1, -.1, 42); applique(3.4, 3.0, -.1, 34)
elif K == 3:   # ================= LA PARFUMERIE
    def flac(x, y, z, s, c, t=0):
        if t == 0: lathe(x, y, z, [(.05 * s, 0), (.06 * s, .02 * s), (.06 * s, .15 * s), (.02 * s, .19 * s), (.022 * s, .23 * s)], c, 6 if s > .9 else 14); ball(x, y, z + .265 * s, .034 * s, 'cristal')
        elif t == 1: lathe(x, y, z, [(.02 * s, 0), (.07 * s, .05 * s), (.075 * s, .1 * s), (.02 * s, .17 * s), (.02 * s, .21 * s)], c, 16); lathe(x, y, z + .21 * s, [(.03 * s, 0), (.012 * s, .03 * s), (.03 * s, .07 * s), (0, .1 * s)], 'or_', 12)
        else: lathe(x, y, z, [(.045 * s, 0), (.05 * s, .02 * s), (.04 * s, .22 * s), (.018 * s, .27 * s)], c, 14); lathe(x, y, z + .27 * s, [(.025 * s, 0), (.025 * s, .05 * s), (0, .06 * s)], 'or_', 12)
    VR = ('verreA', 'verreV', 'verreB', 'bRo', 'bJa', 'bVi', 'cristal', 'bOr')
    def parf(x0, x1, y, z, h, q):
        n = int((x1 - x0) / .19); [flac(x0 + (k + .5) * (x1 - x0) / n, y + (k % 2) * .08 - .04, z, min(1.7, h / .32) * r.uniform(.8, 1.0), VR[(k * 3 + q) % 8], (k // 3 + q) % 3) for k in range(n)]
    with G.at(0, Y1, 0):
        for x in (-4.6, 4.6):
            with G.at(x, 0, 0): rayons(4.6, 3.2, 5, parf, .4)
        glace(0, 1.8, 1.3, 3.5); bx(-1.1, 1.1, -.6, -.1, .86, .94, 'mbB', .02); [tube([(q * .85, -.5, .86), (q * .95, -.55, .5), (q * .75, -.45, 0)], [.05, .06, .04], 'or_', 10) for q in (-1, 1)]; [flac(x, -.35, .94, 1.5, c, t) for x, c, t in ((-.75, 'bRo', 1), (-.45, 'verreB', 0), (.5, 'bJa', 2), (.8, 'verreV', 1))]; fleurs(.05, -.35, .94, 'flower', 1.1)
    S['block'] += [(x, Y1 - .5, .55) for x in np.arange(-6.7, 6.9, .5)]
    # le grand présentoir rond : gradins de marbre, flacons géants
    for rr, z0, z1 in ((1.45, 0, .72), (.95, .8, 1.08), (.5, 1.16, 1.42)): lathe(0, .1, z0, [(rr - .08, 0), (rr - .08, z1 - z0)], 'moul', 54); lathe(0, .1, z1, [(rr, 0), (rr + .03, .04), (rr, .08), (0, .08)], 'mbB', 54); lathe(0, .1, z1 - .05, [(rr - .05, 0), (rr - .04, .05)], 'or_', 54, cap=False)
    for rr, z, n, s in ((1.2, .8, 22, 1.25), (.72, 1.16, 13, 1.35)): [flac(rr * math.cos(a), .1 + rr * math.sin(a), z, s, VR[i % 8], i % 3) for i, a in enumerate(np.arange(n) * 2 * pi / n)]
    lathe(0, .1, 1.5, [(.16, 0), (.26, .1), (.3, .32), (.2, .5), (.07, .6), (.08, .72)], 'bVi', 8); ball(0, .1, 2.33, .13, 'cristal'); lathe(0, .1, 1.66, [(.275, 0), (.31, .03), (.31, .12), (.3, .15)], 'or_', 8, cap=False); S['block'].append((0, .1, 1.55))
    # la coiffeuse et son miroir à trois faces, un tabouret de velours
    with G.at(5.9, -2.4, 0, rz=-pi / 2 + .45):
        bx(-.8, .8, -.32, .32, .72, .8, 'mbP', .02); bx(-.76, .76, -.28, .3, .56, .72, 'moul', .02); [tube([(a * .7, b * .24, .56), (a * .76, b * .28, .3), (a * .66, b * .22, 0)], [.045, .04, .025], 'moul', 10) for a in (-1, 1) for b in (-1, 1)]; [bx(x - .2, x + .2, -.3, -.27, .6, .69, 'or_', .008) for x in (-.45, 0, .45)]
        for x, a, w, h in ((-.62, .5, .5, .95), (0, 0, .7, 1.2), (.62, -.5, .5, .95)):
            with G.at(x, .2 if x == 0 else .06, .8, rz=a): plate(arch(w, h, n=14), -.04, -.02, 'miroir'); ring(w, h, .06, -.07, .02, 'or_', 0, 0, n=14)
        [flac(x, -.1, .8, 1.0, c, t) for x, c, t in ((-.55, 'verreA', 0), (-.35, 'bRo', 1), (.4, 'bJa', 2), (.6, 'bVi', 0))]; bougie(-.7, .1, .8, .16, 8); bougie(.72, .1, .8, .16, 8)
        lathe(0, -.85, 0, [(.2, 0), (.06, .06), (.06, .36), (.24, .42)], 'or_', 22); lathe(0, -.85, .42, [(.26, 0), (.29, .05), (.25, .12), (0, .14)], 'banq', 26)
    S['block'] += [(5.9, -2.4, 1.0), (5.2, -2.7, .5)]
    # l'alambic de cuivre et les bouquets
    'copper' in MATS or M('copper', '#c87a4a', '#8a4a26', metal=1, rough=.25)
    with G.at(-3.4, 2.45, 1.08): lathe(0, 0, 0, [(.14, 0), (.14, .05), (.05, .08), (.2, .2), (.23, .34), (.15, .48), (.07, .55), (.09, .66), (.04, .74)], 'copper', 24); tube([(0, 0, .8), (.1, 0, .88), (.35, 0, .72), (.5, 0, .3)], [.04, .035, .025, .02], 'copper', 10); lathe(.5, 0, 0, [(.08, 0), (.1, .1), (.04, .2), (.045, .26)], 'verreA', 16)
    [flac(x, 2.4, 1.08, 1.3, c, t) for x, c, t in ((-4.9, 'bRo', 1), (-4.65, 'verreV', 0), (-4.4, 'bJa', 2), (-4.15, 'bVi', 1))]
    for x, y, m in ((-2.6, -3.6, 'flower'), (3.0, -4.4, 'flowerV')): lathe(x, y, 0, [(.2, 0), (.24, .05), (.12, .12), (.1, .5), (.22, .8), (.24, .84), (.18, .84)], 'mbV', 24); [ball(x + .24 * math.cos(a) * q, y + .24 * math.sin(a) * q, 1.02 + .2 * (1 - q), .085, m if i % 3 else 'bCr') for i, a in enumerate(np.arange(16) * .8) for q in (r.uniform(.2, 1.1),)]; bush(x, y, .95, .3, 'leaf', 900, .1); S['block'].append((x, y, .45))
    with G.at(XW, 0, 0, rz=-pi / 2): tableau(-3.4, 2.8, 1.5, 1.1, 'pt04'); applique(-1.2, 3.0, -.1, 42); applique(4.2, 3.0, -.1, 34)
    tapis_bord(-2.4, 2.4, -5.2, -2.5, 'sous', 'bCr')
[setattr(o, 'visible_glossy', False) for o in bpy.data.objects if o.type == 'LIGHT' and o.data.type != 'AREA']
go(V, cam, ['L0', 'L1', 'L2'] if CAFE else ['L0', 'L1'], fog=('#c8843e', 18 if CAFE else 14, 36 if CAFE else 30, .1))
