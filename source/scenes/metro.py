from inter import *; from mon import *; import gare_kit as GK, ens as E_
from int89 import marbre
# la station du Métropolitain, version 1889 : grande voûte de carreaux blancs biseautés, globes à gaz, rame de bois verni, quai de pierre.
# Les murs restent blancs : la couleur, le nom en céramique et la fresque de chaque station sont peints par le jeu (visite.js, STATION).
reset(172); std(); lampmat(); D.mats(); matieres_h(); S = G.sem; GK.mats()
sky('#05060c', '#0a0c16', '#0c0e18', strength=.02, clouds=('#000000', 0))
arealight(0, -13, 10, 11, 190, (1, .9, .76), (0, 1, 0)); arealight(0, -1, 5.4, 18, 260, (1, .84, .62), (0, 4.5, 9)); arealight(0, -2.5, 1.2, 16, 70, (1, .8, .58), (0, 6, 6))
def carreau(n_, a, b, joint_):
    r_ = __import__('riche'); m, N, L, P = r_._mk(n_); geo = N.new('ShaderNodeNewGeometry'); n1 = r_._noise(N, L, geo.outputs['Position'], .5, 7, .6); n2 = r_._noise(N, L, geo.outputs['Position'], 6, 6, .7); col = r_._mix(N, L, r_._rg(N, L, n1, .3, .7), a, b); col = r_._iles(N, L, geo, col, .07, .008); col = r_._mix(N, L, r_._op(N, L, 'MULTIPLY', r_._rg(N, L, r_._ao(N, .05), .35, .95, 1, 0), .7), col, joint_); col = r_._mix(N, L, r_._rg(N, L, n2, .62, .8, 0, .25), col, joint_)
    L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = .16; P.inputs['Specular IOR Level'].default_value = .6; P.inputs['Coat Weight'].default_value = .8; P.inputs['Coat Roughness'].default_value = .06
carreau('carr', '#f4f0e4', '#e2dccb', '#8a8270'); carreau('carrM', '#ebe4d2', '#d2c8b0', '#7a705c')
MATS.pop('quai', None); pierre('quai', '#aca090', '#867c6e', '#bcb09e', '#d4c8b4', '#38322a', var=.18, sc=1.4, mq=.05, humide=.55); pierre('nez', '#d6cab4', '#b4a88e', '#e4d8c2', '#f4ead6', '#5a5040', var=.12, sc=1.4, mq=.0)
bois('teckV', '#9a5a2e', '#6a3818', '#3c1e0c', var=.14, us=.05, ru=.26); bois('teckS', '#5c3018', '#3c1c0c', '#200e06', var=.14, us=.05, ru=.26); bois('vertV', '#7a5636', '#4c3320', '#2c1c10', peint=('#1f5a42', '#123a2a'), var=.08, us=.05, ru=.28, ec=.2)
[MATS.pop(k_, None) for k_ in ('email', 'emailB', 'fen', 'ballast')]
M('fonteV', '#23463a', '#142c24', scale=3, bump=.25, var=.1, metal=.4, rough=.4); Glow('globeG', '#ffdba0', 5.5, .08, '#fff0cc'); Glow('fen', '#ffc070', 2.3, .3, '#ffd898'); Glow('fanal', '#ffe8b0', 14, .1, '#ffffff'); M('ballast', '#3a3632', '#22201e', scale=9, bump=.9, var=.4); M('email', '#1e3f8a', '#14306a', scale=2, bump=.03, var=.05, rough=.15); M('emailB', '#f6f2e6', '#e0dac8', scale=2, bump=.03, var=.05, rough=.15)
# ---- le quai, son nez de pierre, la fosse
paving(-22, 22, -11, 1.75, 0, 1.15, .82, 'quai'); [bx(x + .008, x + 1.392, 1.76, 2.45, -.32, .02, 'nez', .03) for x in np.arange(-22.4, 22, 1.4)]; bx(-22, 22, -12, 2.4, -1.2, -.12, 'joint'); bx(-22, 22, 2.45, 7.2, -1.3, -1.0, 'ballast', 0); masonry(-22, 22, -1.0, -.3, 2.5, 'quai', .8, .34, .1)
for y in (3.3, 4.75): bx(-22, 22, y - .04, y + .04, -1.0, -.84, 'iron', .01)
boxes([(x, 4.02, -.96) for x in np.arange(-21.6, 22, .75)], (.24, 2.3, .12), 'wood', .02)
bx(-22, 22, -1.6, -1.44, -.01, .012, 'nez', .004); bx(-22, 22, -9.6, -9.44, -.01, .012, 'nez', .004)
# ---- la voûte en anse de panier, carreaux biseautés posés en quinconce, moulures de céramique
YC, ZC, RV = -1.2, 2.6, 8.2; pas = .0395; nr = 52
def rang(t, r, mat, w=.32, h=.31, dec=0, d=.08): boxes([(x + dec, YC + r * math.cos(t), ZC + r * math.sin(t)) for x in np.arange(-21.8, 22, w + .008)], (w, d, h), mat, .022, rx=t)
for k in range(nr): rang((k + .5) * pas, RV, 'carr', dec=(k % 2) * .164)
for k in range(nr): t = (k + .5) * pas; bx(-22, 22, YC + (RV + .3) * math.cos(t) - .2, YC + (RV + .3) * math.cos(t) + .2, ZC + (RV + .3) * math.sin(t) - .2, ZC + (RV + .3) * math.sin(t) + .2, 'joint', 0)
masonry(-22, 22, -1.0, 2.6, 7.0, 'carr', .33, .164, .07, jit=.0); bx(-22, 22, 7.0, 7.4, -1.2, 2.6, 'joint')
def boudin(t, r=.07, e=.05): tube([(x, YC + (RV - e) * math.cos(t), ZC + (RV - e) * math.sin(t)) for x in np.linspace(-22, 22, 45)], r, 'carrM', 10)
for t in (.035, .115, .93, 1.01): boudin(t)            # les deux frises, que chaque station colore
def cadre_c(x0, x1, t0, t1):                             # cadre de céramique à oves pour la fresque et les noms
    for t in (t0, t1): tube([(x, YC + (RV - .08) * math.cos(t), ZC + (RV - .08) * math.sin(t)) for x in np.linspace(x0, x1, 24)], .1, 'carrM', 10); [ball(x, YC + (RV - .16) * math.cos(t), ZC + (RV - .16) * math.sin(t), .055, 'carrM') for x in np.arange(x0 + .15, x1, .3)]
    for x in (x0, x1): tube([(x, YC + (RV - .08) * math.cos(t), ZC + (RV - .08) * math.sin(t)) for t in np.linspace(t0, t1, 14)], .1, 'carrM', 10); [ball(x, YC + (RV - .08) * math.cos(t), ZC + (RV - .08) * math.sin(t), .17, 'carrM') for t in (t0, t1)]
CAD = dict(fresque=(-3.3, 3.3, .17, .62), nomG=(-10.6, -4.3, .22, .47), nomD=(4.3, 10.6, .22, .47))
for k, v in CAD.items(): cadre_c(*v); S['pts'][k] = list(v)
S['pts']['voute'] = [YC, ZC, RV]
for x in (-14.2, -3.8, 3.8, 14.2): # doubleaux de céramique
    if abs(x) > 5: tube([(x, YC + (RV - .05) * math.cos(t), ZC + (RV - .05) * math.sin(t)) for t in np.linspace(0, 1.9, 40)], .16, 'carrM', 10)
# ---- la rame de bois verni : bas de caisse vert, lambris de teck, filets de cuivre, portes à poignées, toit bombé à lanternes
def voiture(x0, x1, tete=False):
    f = 2.55; bx(x0, x1, 2.7, 5.4, -.55, .1, 'iron', .04); bx(x0, x1, f, 5.45, .0, 1.12, 'vertV', .05); bx(x0, x1, f + .02, 5.43, 1.12, 2.55, 'teckV', .04); bx(x0, x1, f - .04, 5.48, 2.55, 2.78, 'teckS', .05)
    for k in range(12): t = (k + .5) / 12 * pi; box((x0 + x1) / 2, 4.0 - 1.46 * math.cos(t), 2.78 + .5 * math.sin(t), x1 - x0, .44, .06, 'zinc', .02, rx=t - pi / 2)
    L = x1 - x0; n = int(L / 1.55); w = L / n
    for i in range(n):
        x = x0 + (i + .5) * w; porte = i in (1, n // 2, n - 2)
        if porte:
            bx(x - .64, x + .64, f - .05, f + .02, .04, 2.5, 'teckS', .03); [bx(x + s * .31 - .28, x + s * .31 + .28, f - .075, f - .04, .1, 2.44, 'teckV', .02) for s in (-1, 1)]; [bx(x + s * .31 - .2, x + s * .31 + .2, f - .09, f - .07, 1.25, 2.28, 'fen', .02) for s in (-1, 1)]; [bx(x + s * .31 - .2, x + s * .31 + .2, f - .09, f - .07, .28, 1.0, 'vertV', .02) for s in (-1, 1)]; [tube([(x + s * .07, f - .09, .95), (x + s * .07, f - .16, 1.0), (x + s * .07, f - .16, 1.3), (x + s * .07, f - .09, 1.35)], .016, 'brass', 7) for s in (-1, 1)]; bx(x - .7, x + .7, f - .3, f - .02, -.1, -.04, 'teckS', .015)
        else:
            bx(x - w / 2 + .06, x + w / 2 - .06, f - .04, f + .02, 1.2, 2.46, 'teckS', .03); bx(x - w / 2 + .15, x + w / 2 - .15, f - .06, f - .03, 1.3, 2.36, 'fen', .02); bx(x - .015, x + .015, f - .075, f - .05, 1.3, 2.36, 'teckS', .005); bx(x - w / 2 + .14, x + w / 2 - .14, f - .075, f - .05, 2.08, 2.12, 'teckS', .005); bx(x - w / 2 + .1, x + w / 2 - .1, f - .03, f + .01, .18, .98, 'vertV', .03); [bx(a, b, f - .045, f - .02, c, d, 'brass', .003) for a, b, c, d in ((x - w / 2 + .16, x + w / 2 - .16, .24, .26), (x - w / 2 + .16, x + w / 2 - .16, .9, .92), (x - w / 2 + .16, x - w / 2 + .18, .24, .92), (x + w / 2 - .18, x + w / 2 - .16, .24, .92))]
    bx(x0, x1, f - .05, f, 1.1, 1.16, 'brass', .01); bx(x0, x1, f - .07, f - .03, 2.6, 2.64, 'brass', .008); text('MÉTROPOLITAIN', x0 + w * (n * .5 - 1.5 + .0), f - .055, 2.71, .13, 'brass') if False else None
    for x in np.arange(x0 + 1.6, x1 - .8, 3.1): lathe(x, 4.0, 3.24, [(.16, 0), (.13, .16), (.18, .2), (.06, .32), (0, .34)], 'iron', 12)
    for x in (x0 + 1.4, x1 - 1.4):
        bx(x - 1.0, x + 1.0, 2.72, 2.92, -.85, -.4, 'iron', .03)
        for q in (-.55, .55):
            with G.at(x + q, 2.7, -.55, rx=pi / 2): lathe(0, 0, 0, [(0, 0), (.32, 0), (.34, .06), (.3, .1)], 'iron', 20)
for x0, x1 in ((-9.3, 9.3), (-28.3, -9.7), (9.7, 28.3)): voiture(x0, x1)
S['pts']['noms_rame'] = [2.49, .58]
# ---- globes à gaz sur potences de fonte, panneau « tête des trains », plaques, bancs, réclames
def globe(x, y, z, n, E=640):
    line((x, y, 10.4), (x, y, z + .95), .022, 'brass', 7); lathe(x, y, z + .5, [(.02, 0), (.09, .05), (.05, .15), (.12, .3), (.04, .45)], 'brass', 14); [tube([(x, y, z + .72), (x + .3 * math.cos(a), y + .3 * math.sin(a), z + .85), (x + .52 * math.cos(a), y + .52 * math.sin(a), z + .6), (x + .52 * math.cos(a), y + .52 * math.sin(a), z + .42)], .018, 'brass', 7) for a in (.5, 2.6, 4.7)]
    for a in (.5, 2.6, 4.7):
        X, Y = x + .52 * math.cos(a), y + .52 * math.sin(a); lathe(X, Y, z + .34, [(.09, 0), (.1, .05), (.04, .09)], 'brass', 14)
        D.bec(X, Y, z + .2, .19, n)
    lamp_light(x, y, z - .05, n, E, (1, .78, .48), .3)
globe(-8.5, -2.4, 3.9, 'L0'); globe(0, -2.4, 3.9, 'L1'); globe(8.5, -2.4, 3.9, 'L2')
for x in (-13, -4.25, 4.25, 13):
    ty = .72 if abs(x) < 5 else .3; t = .72; p = (x, YC + (RV - .06) * math.cos(t), ZC + (RV - .06) * math.sin(t)); tube([p, (x, p[1] - .4, p[2] - .05), (x, p[1] - .55, p[2] - .3)], .03, 'brass', 7); D.bec(x, p[1] - .55, p[2] - .46, .17); lamp_light(x, p[1] - .9, p[2] - .6, None, 130, (1, .78, .48), .2)
for k, x in enumerate((-6.5, 6.5)):
    bx(x - 1.95, x + 1.95, -.6, -.5, 3.45, 4.35, 'fonteV', .03); bx(x - 1.9, x + 1.9, -.62, -.48, 3.5, 4.3, 'email', .02); S['pts']['plaque%d' % k] = [x, -.62, 3.9]; [line((x + s * 1.7, -.55, 4.35), (x + s * 1.7, -.55, 9.6), .018, 'iron') for s in (-1, 1)]; [tube([(x + s * 1.95, -.55, 4.0), (x + s * 2.15, -.55, 4.2), (x + s * 2.05, -.55, 4.45), (x + s * 1.85, -.55, 4.4)], .025, 'fonteV', 7) for s in (-1, 1)]
with G.at(11.0, -1.6, 4.7): bx(-1.15, 1.15, -.05, .05, -.38, .38, 'emailB', .02); bx(-1.1, 1.1, -.065, .0, -.33, .33, 'email', .01); text('TÊTE', 0, -.075, .14, .27, 'emailB'); text('DES TRAINS', 0, -.075, -.15, .27, 'emailB'); [line((s * .9, 0, .38), (0, 0, 1.1), .014, 'iron') for s in (-1, 1)]; line((0, 0, 1.1), (0, 0, 5.5), .014, 'iron')
bench(-4.6, -1.0, vers=(-4.6, -6)); bench(4.6, -1.0, vers=(4.6, -6))
# le guichet de bois du bout du quai
with G.at(11.2, -.9, 0):
    bx(-1.3, 1.3, -1, 1, 0, .95, 'teckV', .04); [bx(-1.15 + q * .78, -.5 + q * .78, -1.05, -.98, .15, .82, 'teckS', .02) for q in range(3)]; bx(-1.45, 1.45, -1.2, 1, .95, 1.04, 'teckS', .03); [lathe(x, -.9, 1.04, [(.07, 0), (.05, .08), (.045, 1.2), (.08, 1.35)], 'teckV', 12) for x in (-1.2, 0, 1.2)]; bx(-1.2, 1.2, -.86, -.82, 1.1, 2.3, 'fen', .01); [line((x, -.92, 1.05), (x, -.92, 2.3), .012, 'brass') for x in np.arange(-1.1, 1.15, .14) if abs(x) > .1]; bx(-1.5, 1.5, -1.15, 1.1, 2.4, 2.7, 'teckS', .04); bx(-1.35, 1.35, -1.2, -1.14, 2.45, 2.66, 'email', .01); text('JOURNAUX', 0, -1.215, 2.565, .2, 'emailB'); lathe(0, 0, 2.7, [(1.3, 0), (1.0, .2), (.2, .5), (0, .7)], 'fonteV', 8, False); lamp_light(0, -1.5, 2.2, None, 45, (1, .74, .42), .15)
S['block'] += [(10.4, -.9, 1.0), (12.0, -.9, 1.0)]
# le guichet des billets : petit comptoir de bois verni à colonnettes tournées (le furet se tient derrière)
with G.at(-3.3, -3.5, 0):
    bx(-.78, .78, -.27, .27, 0, .54, 'teckV', .03); bx(-.84, .84, -.33, .32, .54, .6, 'teckS', .02); bx(-.82, .82, -.31, .3, 0, .07, 'teckS', .02); [(bx(x - .2, x + .2, -.29, -.26, .12, .47, 'brass', .01), bx(x - .175, x + .175, -.3, -.27, .145, .445, 'teckS', .012), ball(x, -.3, .295, .035, 'brass', (1, .5, 1))) for x in (-.5, 0, .5)]; line((-.84, -.34, .57), (.84, -.34, .57), .014, 'brass', 8)
    for q in (-1, 1): lathe(q * .74, .2, .6, [(.06, 0), (.045, .06), (.035, .9), (.06, 1.02)], 'teckV', 14); ball(q * .74, .2, 2.16, .06, 'brass')
    bx(-.86, .86, .13, .27, 1.62, 1.68, 'teckS', .02); bx(-.82, .82, .15, .25, 1.68, 2.02, 'teckV', .02); bx(-.76, .76, .13, .17, 1.72, 1.98, 'emailB', .01); bx(-.73, .73, .12, .16, 1.75, 1.95, 'email', .008); text('BILLETS', 0, .11, 1.85, .2, 'emailB'); bx(-.88, .88, .12, .28, 2.02, 2.08, 'teckS', .02); plate([(-.6, 2.08), (.6, 2.08), (.3, 2.2), (0, 2.26), (-.3, 2.2)], .16, .24, 'teckV')
    line((-.5, .1, 1.62), (-.5, .1, 1.5), .012, 'brass', 6); D.bec(-.5, .1, 1.4, .07); lamp_light(-.5, -.1, 1.4, None, 18, (1, .76, .44), .08); lathe(-.52, -.12, .6, [(.07, 0), (.065, .03), (.03, .065), (0, .075)], 'brass', 16); [box(.42 + k * .03, -.08 - k * .02, .607 + k * .012, .17, .1, .01, 'paper', .002, rz=.2 + k * .15) for k in range(4)]; lathe(.1, -.02, .6, [(.0, 0), (.1, .005), (.11, .03), (.1, .03), (.09, .01)], 'brass', 20)
S['block'] += [(-3.85, -3.5, .42), (-3.3, -3.5, .42), (-2.75, -3.5, .42)]
# ---- l'escalier de sortie, mur de carreaux, rampe de cuivre, affiches de voyage
with G.at(-8.4, -4.8, 0):
    for k in range(14): bx(-9, -k * .42, -1.6, 1.6, k * .2, (k + 1) * .2 - .012, 'quai', .02); bx(-9, -k * .42 + .03, -1.6, 1.6, (k + 1) * .2 - .06, (k + 1) * .2, 'nez', .015)
    masonry(-9, .6, 0, 3.4, 1.7, 'carr', .33, .164, .07, jit=0); bx(-9, .6, 1.7, 2.0, 0, 3.4, 'joint'); bx(-9, .7, 1.58, 2.08, 3.4, 3.6, 'carrM', .05); bx(-9, .3, -1.85, -1.6, 0, .3, 'nez', .03); tube([(.2, -1.72, .0), (.2, -1.72, .95), (.05, -1.72, 1.08), (-5.6, -1.72, 3.8)], .035, 'brass', 9); [line((-k * .7, -1.72, k * .333), (-k * .7, -1.72, 1.05 + k * .333), .018, 'brass') for k in range(8)]
    bx(-3.65, -.75, 1.56, 1.64, 2.32, 3.02, 'emailB', .02); bx(-3.6, -.8, 1.54, 1.62, 2.37, 2.97, 'email', .01); text('SORTIE', -2.2, 1.53, 2.67, .38, 'emailB'); lathe(.6, 1.0, 0, [(.2, 0), (.2, .1), (.12, .2), (.1, 1.2), (.16, 1.3)], 'fonteV', 14); D.bec(.6, 1.0, 1.52, .2); lamp_light(.6, .7, 1.6, None, 90, (1, .76, .44), .2)
S['walk'] += [[(-12, -8, 0), (12, -8, 0), (12, 1.7, 0), (-12, 1.7, 0)]]; S['pts'].update(start=[-7.0, -4.8, 0], rame=[-6.2, 1.5, 0])
go('metro', dict(pos=(0, -21.5, 10.0), look=(0, 2.6, 2.35), fov=37), ['L0', 'L1', 'L2'], fog=('#2a2418', 30, 80, .3))
