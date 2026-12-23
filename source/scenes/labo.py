from riche import *; from deco import *
# la chambre-atelier de Tesla APRÈS la bagarre du chapitre 2 (globe éclaté, bobine morte, ampoules éteintes, verre et papiers au sol) ; elle touche le mur droit de l'horlogerie : murs rouges à colombages, grande bobine et son globe, poêle, établi, tableaux noirs, lit bleu, bureau rouge
reset(71); std(); lampmat(); mats(); S = G.sem
sky('#1a2350', '#3a3a6a', '#5a4a6a', strength=.03, clouds=('#000000', 0))
enduit('murR', '#a8432f', '#872e23', '#5c2018'); enduit('plafond', '#8a5a3c', '#6c4028', '#3c2214')
M('parq', '#9a6238', '#6e4022', scale=1.5, bump=.5, var=.2, hue=.012, grain=(6, .6), rough=.38, dirt=('#3a2214', 1.1, .3))
M('tableau', '#20342e', '#16241f', scale=2.2, bump=.1, var=.05, rough=.7, dirt=('#4a5c54', 1.3, .3)); M('craie', '#e8e6dc', rough=.9, bump=0, var=0)
M('tapisR', '#8a001c', '#520014', scale=3.2, bump=.4, var=.1, rough=.95); M('tapisV', '#2c6a40', '#1a4428', scale=3.2, bump=.4, var=.1, rough=.95); M('beige', '#d8c49a', '#b89c6c', scale=4, bump=.3, var=.1, rough=.95)
M('drap', '#efe8d8', '#cfc4ac', scale=3, bump=.2, var=.06, rough=.85); M('couv', '#2c4a9a', '#1a2c66', scale=4, bump=.4, var=.08, rough=.95)
M('bleuA', '#4a7a9a', '#2c5068', metal=.6, rough=.3, var=.15, scale=3, bump=.1); M('cuivreV', '#c8683a', '#8a3c1e', metal=.7, rough=.28, var=.15, scale=3, bump=.1); M('caout', '#1c1a20', '#100e14', rough=.35, scale=3, bump=.1, var=.1)
for n, c in (('tasseV', '#2c8a5c'), ('tasseB', '#2c66a8'), ('tasseR', '#b8322a'), ('tasseJ', '#d89a2c'), ('tasseN', '#26364a')): M(n, c, rough=.25, bump=.03, var=.12, scale=2, spec=.7)
Glow('ampoule', '#ffc870', 9, .2, '#ffe9b0'); Glow('feu', '#ff7a1c', 9, .4, '#ffc04a'); Glow('nuitB', '#2f7ae0', 1.6, .25, '#7ab8ff'); Glow('orbe', '#8ec8ff', 1.5, .1, '#f0b8f0'); Glow('coeur', '#dff0ff', 9, .1); Glow('fil', '#ffe0a0', 12, .1)
arealight(1, -12, 9, 7, 330, (.62, .72, 1), (0, 1, .6)); arealight(2.6, -1.8, 4.0, 2.4, 100, (.5, .64, 1), (1.6, -.6, 0)); arealight(-3.5, -4.5, 4.9, 3, 40, (1, .66, .4), (-4, 1, 0))
Glow('bout', '#ff9a34', 1.9, .3, '#ffc060'); M('silh', '#3a1c0c', rough=1, bump=0, var=0); M('grille_', '#ffffff', rough=1, bump=0, var=0); M('ampE', '#8a8478', '#5a564e', rough=.12, bump=0, var=.1, scale=2); M('roussi', '#16100e', '#0a0706', scale=5, bump=.3, var=.3, rough=1)
H = 5.4
# ---- le parquet ciré
y = -6.6; k = 0
while y < 5:
    x = -8.4 - (k % 3) * .6
    while x < 8.4: w = R.uniform(1.3, 2.4); a, b = max(x, -8.4), min(x + w, 8.4); (b - a > .1) and bx(a + .007, b - .007, y, y + .27, -.08, R.gauss(0, .004), 'parq', .014); x += w
    y += .28; k += 1
bx(-8.6, 8.6, -6.8, 5, -.3, -.08, 'joint')
def mur(w, posts):
    bx(-w / 2, w / 2, 0, .2, 0, H, 'murR', .02); bx(-w / 2, w / 2, -.07, .02, 0, .24, 'wood', .02); bx(-w / 2, w / 2, -.16, .05, H - .34, H, 'wood', .04)
    for x in posts: bx(x - .13, x + .13, -.13, .05, 0, H, 'wood', .035)
def ecrit(x0, x1, z0, z1, seed):  # des formules à la craie, d'une écriture penchée
    r = random.Random(seed); z = z1 - .16
    while z > z0 + .12:
        x = x0 + .14 + r.uniform(0, .12); fin = x1 - r.uniform(.12, (x1 - x0) * .5)
        while x < fin:
            w = r.uniform(.12, .34); n = max(4, int(w / .03)); P = [(x + q * w / n, -.075, z + (.034 if q % 2 else -.022) * r.uniform(.35, 1.25)) for q in range(n + 1)]; tube(P, .0062, 'craie', 3); x += w + .07
        z -= .19
def tableau(x0, x1, z0, z1, seed, dessin=None):
    bx(x0, x1, -.065, 0, z0, z1, 'tableau', .008)
    for a, b, c, d in ((x0 - .07, x1 + .07, z0 - .07, z0), (x0 - .07, x1 + .07, z1, z1 + .07), (x0 - .07, x0, z0, z1), (x1, x1 + .07, z0, z1)): bx(a, b, -.1, 0, c, d, 'woodL', .012)
    bx(x0, x1, -.17, -.06, z0 - .09, z0 - .05, 'woodL', .01); [box(x0 + .3 + q * .13, -.13, z0 - .035, .08, .02, .02, 'craie', .005) for q in range(3)]
    (dessin or (lambda: ecrit(x0, x1, z0, z1, seed)))()
def bocal(x, y, z, r, h, m, c='brass'): lathe(x, y, z, [(r, 0), (r * 1.02, h * .1), (r, h * .72), (r * .66, h * .84), (r * .68, h * .94)], m, 16); lathe(x, y, z + h * .94, [(r * .74, 0), (r * .74, h * .09), (0, h * .11)], c, 14)
def tasse(x, y, z, s, m):
    lathe(x, y, z, [(.075 * s, 0), (.088 * s, .02 * s), (.09 * s, .2 * s), (.075 * s, .2 * s), (.07 * s, .05 * s)], m, 16); tube([(x + s * (.085 + .055 * math.sin(t)), y - .02, z + s * (.1 + .06 * math.cos(t))) for t in np.linspace(0, pi, 8)], .013 * s, m, 5)
def cornue(x, y, z, s=1):  # une cornue de verre noir, son bec tendu, sur un petit trépied
    for q in range(3): a = q * 2.1 + .4; line((x + .1 * s * math.cos(a), y + .1 * s * math.sin(a), z), (x + .06 * s * math.cos(a), y + .06 * s * math.sin(a), z + .14 * s), .009, 'iron', 4)
    ball(x, y, z + .24 * s, .12 * s, 'caout', (1, 1, .95)); tube([(x, y, z + .32 * s), (x + .03 * s, y, z + .42 * s), (x + .14 * s, y, z + .44 * s), (x + .27 * s, y, z + .33 * s)], [.045 * s, .035 * s, .026 * s, .014 * s], 'caout', 7)
def lampeE(x, z, y=-.12):  # applique éteinte
    lathe(x, y + .06, z - .05, [(.06, 0), (.08, .03), (.06, .16), (.0, .2)], 'brass', 12); tube([(x, y + .03, z + .06), (x, y - .14, z + .1), (x, y - .26, z + .22)], .018, 'brass', 6); lathe(x, y - .26, z + .1, [(0, 0), (.06, .02), (.075, .07), (.05, .11), (.04, .12)], 'brass', 14); lathe(x, y - .26, z + .42, [(.06, 0), (.13, .05), (.15, .1), (.13, .12)], 'beige', 14, cap=False); lathe(x, y - .26, z + .22, [(.03, 0), (.035, .2)], 'glass', 10, cap=False)
# ---- le mur du fond
with G.at(0, 5, 0):
    mur(12.8, (-6.1, -4.3, -1.9, 1.55, 4.1, 6.1))
    tableau(-1.35, .95, 1.75, 3.3, 3); 
    def tour():
        for (a, b) in [((1.98, 1.72), (2.38, 3.1)), ((2.78, 1.72), (2.38, 3.1)), ((2.14, 2.2), (2.62, 2.2)), ((2.24, 2.6), (2.52, 2.6))]: line((a[0], -.075, a[1]), (b[0], -.075, b[1]), .009, 'craie', 4)
        for q in range(5): a = pi * q / 4; line((2.38 + .1 * math.cos(a), -.075, 3.12 + .08 * math.sin(a)), (2.38 + .3 * math.cos(a), -.075, 3.12 + .2 * math.sin(a)), .007, 'craie', 3)
        ecrit(1.82, 2.2, 2.7, 3.36, 4)
    tableau(1.82, 2.95, 1.62, 3.42, 0, tour); tableau(3.1, 4.95, 1.42, 3.42, 9) if False else None
    tableau(3.08, 3.96, 1.62, 3.42, 9); tableau(4.26, 5.3, 1.62, 3.3, 12)
    cadre(-3.1, 3.25, .95, .62, 'plan', -.08); cadre(2.4, 4.05, .8, .36, 'plan', -.08); cadre(-5.2, 3.3, .8, 1.0, 'toileB', -.08)
    # la longue tablette aux cornues, à gauche
    bx(-6.0, -2.25, -.55, 0, 1.0, 1.08, 'woodL', .02); [bx(x - .05, x + .05, -.5, -.02, 0, 1.0, 'wood', .02) for x in (-5.9, -4.1, -2.35)]; bx(-5.9, -2.35, -.45, -.05, .3, .35, 'wood', .015)
    for q, x in enumerate(np.arange(-5.6, -2.5, .52)): cornue(x, -.28, 1.08, R.uniform(.85, 1.1))
    for q in range(5): crate_x = -5.5 + q * .72; bx(crate_x - .24, crate_x + .24, -.4, -.06, .35, .35 + R.uniform(.24, .42), R.choice(['woodL', 'woodR', 'book']), .02)
    # l'établi, ses bocaux, son petit globe
    with G.at(.15, -1.0, 0):
        bx(-1.55, 1.55, -.45, .45, .88, .99, 'woodL', .025); [bx(x - .09, x + .09, y_ - .09, y_ + .09, 0, .9, 'wood', .02) for x in (-1.4, 1.4) for y_ in (-.34, .34)]; bx(-1.4, 1.4, -.3, .34, .25, .32, 'wood', .015); bx(-1.45, 1.45, -.4, -.34, .66, .86, 'wood', .015)
        for q, (x, r, h, m) in enumerate(((-1.2, .15, .42, 'verreV'), (-.82, .14, .38, 'glass'), (-.46, .12, .5, 'verreA'), (.48, .12, .46, 'verreB'), (.8, .15, .38, 'glass'), (1.2, .13, .5, 'verreV'))): bocal(x, R.uniform(-.1, .15), .99, r, h, m)
        lathe(.0, .1, .99, [(.1, 0), (.03, .06), (.03, .3)], 'brass', 12); ball(0, .1, 1.44, .15, 'glass')
        crate(-.75, 0, .32, .4, .1); crate(.5, .02, .32, .36, -.1); sack(1.05, .05, .32, .14)
    S['block'] += [(x, 4.0, .72) for x in (-1.1, -.4, .3, 1.0, 1.4)]; S['block'] += [(x, 4.7, .45) for x in (-5.4, -4.6, -3.8, -3.0, -2.4)]
    for x in (-5.7, 5.75): applique(x, 2.75, -.12, 55)
    # la guirlande de petites ampoules, d'un mur à l'autre
    P = [(-6.2 + 12.4 * t, -.45, 4.55 - .42 * math.sin(pi * t) + .05 * math.sin(t * 31)) for t in np.linspace(0, 1, 44)]; tube(P, .01, 'black', 4)
    for q in range(1, 43, 2): x, y_, z = P[q]; line((x, y_, z), (x, y_, z - .06), .012, 'brass', 5); ball(x, y_, z - .1, .04, 'ampE', (1, 1, 1.25)); None
    for k in range(9): box(4.72 + R.uniform(-.04, .04), -.55, .06 + k * .11, .62, .44, .1, R.choice(['book', 'woodL', 'plan', 'beige']), .012, rz=R.uniform(-.16, .16))
    S['block'].append((4.72, 4.4, .5))
# ---- les murs de côté
for s in (-1, 1):
    with G.at(s * 6.6, .2, 0, rz=-s * 1.28):
        mur(10.8, (-5.0, -.35, 3.0, 4.9) if s < 0 else (-4.6, -1.35, 1.3, 4.6))
        if s < 0:
            door(-1.6, 1.3, 2.55, 'woodG', 'stone', True); p = G.xf(np.array([[-1.6, -.7, 0]]))[0]; S['exits']['atelier'] = [p[0], p[1], 1.0]
            # la fenêtre intérieure : de l'autre côté, la boutique éclairée de Maître Tocante et ses pendules, en ombre
            bx(1.0, 2.4, -.02, 0, 1.55, 3.15, 'bout', .003)
            plate([(1.12, 1.55), (1.5, 1.55), (1.5, 2.55), (1.42, 2.72), (1.31, 2.82), (1.2, 2.72), (1.12, 2.55)], -.026, -.021, 'silh'); G.st.append(G.st[-1]) if False else None
            for cx, cz, q in ((2.05, 2.72, .19), (1.31, 2.5, .1), (2.13, 2.1, .12)): tube([(cx + q * math.cos(t), -.03, cz + q * math.sin(t)) for t in np.linspace(0, 2 * pi, 30)], .022, 'silh', 5); line((cx, -.03, cz), (cx + q * .3, -.03, cz + q * .5), .012, 'silh', 4); line((cx, -.03, cz), (cx - q * .6, -.03, cz + q * .25), .01, 'silh', 4)
            plate([(1.85, 1.55), (2.38, 1.55), (2.38, 1.72), (1.85, 1.72)], -.026, -.021, 'silh')
            for a, b, c, d in ((.88, 2.52, 1.43, 1.55), (.88, 2.52, 3.15, 3.27), (.88, 1.0, 1.43, 3.27), (2.4, 2.52, 1.43, 3.27), (1.65, 1.75, 1.55, 3.15)): bx(a, b, -.12, 0, c, d, 'woodB', .015)
            bx(1.0, 2.4, -.08, 0, 2.6, 2.65, 'woodB', .006); bx(.8, 2.6, -.26, 0, 1.36, 1.44, 'woodL', .015); potplant(1.25, -.16, 1.44, .07, 'leaf', None, .2)
            lampeE(.2, 2.7); lamp_light(1.7, -.75, 2.3, None, 190, (1, .6, .26), .5); lamp_light(-1.6, -.75, 2.1, None, 110, (1, .6, .26), .4)
            etagere(3.2, 4.75, 1.3, 5, .5, 0, .3, 'bocal', 17); etagere(3.2, 4.75, .3, 2, .5, 0, .34, 'livre', 5)
            for zz in (1.6, 2.9):  # l'outillage accroché
                pass
        else:
            # la grande étagère aux tasses de couleurs
            bx(-1.2, 1.15, -.05, 0, .1, 3.35, 'wood', .02); [bx(x - .05, x + .05, -.55, 0, 0, 3.4, 'wood', .02) for x in (-1.2, 1.15)]; bx(-1.3, 1.25, -.6, 0, 3.36, 3.44, 'wood', .02)
            for q in range(5):
                z = .32 + q * .62; bx(-1.15, 1.1, -.54, -.04, z - .05, z, 'woodL', .012); x = -1.0
                while x < 1.0:
                    if R.random() < .84: tasse(x, -.3 + R.uniform(-.06, .06), z, 1.15, R.choice(['tasseV', 'tasseB', 'tasseR', 'tasseJ', 'tasseN', 'tasseV']))
                    else: bocal(x, -.28, z, .08, .34, 'verreA')
                    x += .255
            for q in range(6): tasse(-.95 + q * .36, -.3, 3.44, 1.15, ['tasseR', 'tasseV', 'tasseJ', 'tasseB', 'tasseN', 'tasseV'][q])
            p = G.xf(np.array([[-1, -.4, 0], [0, -.4, 0], [1.0, -.4, 0]])); S['block'] += [(q[0], q[1], .6) for q in p]
            lampeE(2.1, 2.75); cadre(-2.6, 2.7, .7, .95, 'plan', -.08); cadre(-3.6, 2.9, .6, .5, 'toileA', -.08)
            # le bouquet de roses séchées, pendu tête en bas
            for q in range(9): x, z = 3.4 + R.uniform(-.3, .3), 3.2 + R.uniform(-.35, .25); line((3.4, -.12, 3.75), (x, -.16, z), .008, 'woodG', 3); ball(x, -.17, z, .065, 'tasseR', (1, 1, .85)); leaves([(x + R.uniform(-.08, .08), -.17, z + .1) for _ in range(4)], .09, 'leaf')
# ---- le plafond à grosses poutres
bx(-10, 10, -9, 6, H, H + .2, 'plafond', .02)
for x in np.arange(-8, 8.1, 2.0): bx(x - .17, x + .17, -9, 5.1, H - .36, H, 'wood', .035)
bx(-10, 10, -2.6, -2.25, H - .5, H - .2, 'wood', .04)
# ---- les tapis : le grand rouge, le vert à l'anneau
with G.at(-.55, -2.35, 0, rz=.0): bx(-3.1, 3.1, -1.95, 1.95, 0, .02, 'tapisR', .006); [bx(-3.0, 3.0, s * 1.84 - .02, s * 1.84 + .02, .018, .024, 'dore', .002) for s in (-1, 1)]; [bx(s * 2.98 - .02, s * 2.98 + .02, -1.84, 1.84, .018, .024, 'dore', .002) for s in (-1, 1)]
with G.at(-.75, .35, 0, rz=-.03):
    bx(-1.75, 1.75, -1.15, 1.15, 0, .032, 'tapisV', .006); [bx(-1.68, 1.68, s * 1.08 - .025, s * 1.08 + .025, .03, .036, 'beige', .002) for s in (-1, 1)]; [bx(s * 1.68 - .025, s * 1.68 + .025, -1.08, 1.08, .03, .036, 'beige', .002) for s in (-1, 1)]
    lathe(0, 0, .03, [(.62, 0), (.62, .008), (.8, .008), (.8, 0)], 'beige', 40, cap=False)
# ---- la grande bobine
def tri(x, y, z, t, m='verreC'):
    """un éclat de verre courbe, à trois ou quatre pointes, posé de travers"""
    n = R.choice((3, 3, 4)); a0 = R.uniform(0, 6); P = [(t * R.uniform(.45, 1.1) * math.cos(a0 + k * 2 * pi / n + R.uniform(-.4, .4)), t * R.uniform(.45, 1.1) * math.sin(a0 + k * 2 * pi / n + R.uniform(-.4, .4))) for k in range(n)]
    with G.at(x, y, z, rx=R.gauss(0, .22), ry=R.gauss(0, .22)): slab(P, 0, .014, m)
BX, BY = .15, -1.35
with G.at(BX, BY, 0):
    lathe(0, 0, 0, [(.86, 0), (.9, .04), (.9, .36), (.84, .42), (0, .42)], 'woodL', 40); [lathe(0, 0, z, [(.905, 0), (.905, .05)], 'iron', 40, cap=False) for z in (.05, .32)]
    for q in range(26): a = q * 2 * pi / 26; box(.895 * math.cos(a), .895 * math.sin(a), .21, .012, .02, .24, 'wood', .002, rz=a)
    lathe(0, 0, .42, [(.55, 0), (.57, .03), (.52, .1), (.42, .12)], 'caout', 36); cyl(0, 0, .5, .31, 2.1, 'wood', 28)
    for q in range(27): lathe(0, 0, .56 + q * .076, [(.33, 0), (.4, .008), (.425, .032), (.4, .056), (.33, .064)], ('cuivreV', 'bleuA', 'cuivreV', 'beige')[q % 4], 40, cap=False)
    for a in (.5, 2.6, 4.7): line((.46 * math.cos(a), .46 * math.sin(a), .5), (.46 * math.cos(a), .46 * math.sin(a), 2.62), .022, 'brass', 8); [box(.46 * math.cos(a), .46 * math.sin(a), z, .09, .09, .05, 'brass', .01, rz=a) for z in (.95, 1.65, 2.35)]
    # le verre du globe : pâle, visible surtout par la tranche
    m = bpy.data.materials.new('verreC'); m.use_nodes = True; N = m.node_tree.nodes; L_ = m.node_tree.links; N.clear(); o_ = N.new('ShaderNodeOutputMaterial'); mx = N.new('ShaderNodeMixShader'); fr = N.new('ShaderNodeLayerWeight'); fr.inputs[0].default_value = .5; tr = N.new('ShaderNodeBsdfTransparent'); tr.inputs[0].default_value = (.72, .86, 1, 1); ad = N.new('ShaderNodeAddShader'); em = N.new('ShaderNodeEmission'); em.inputs[0].default_value = (.42, .66, 1, 1); em.inputs[1].default_value = .34; gl = N.new('ShaderNodeBsdfGlossy'); gl.inputs[0].default_value = (.8, .9, 1, 1); gl.inputs[1].default_value = .08
    mr = N.new('ShaderNodeMapRange'); mr.inputs[3].default_value = .38; mr.inputs[4].default_value = .95; L_.new(fr.outputs['Facing'], mr.inputs[0]); L_.new(mr.outputs[0], mx.inputs[0]); L_.new(tr.outputs[0], mx.inputs[1]); L_.new(em.outputs[0], ad.inputs[0]); L_.new(gl.outputs[0], ad.inputs[1]); L_.new(ad.outputs[0], mx.inputs[2]); L_.new(mx.outputs[0], o_.inputs[0]); MATS['verreC'] = m
    blobs([(R.gauss(0, .3), -.8 + R.gauss(0, .08), .425) for _ in range(9)], [(.4, .22, .012)] * 9, 'roussi')
    lathe(0, 0, 2.6, [(.44, 0), (.46, .03), (.3, .08), (.09, .12), (.07, .3)], 'caout', 32)
    for q, (h, a) in enumerate(((.74, 5.0), (1.5, 4.2), (2.05, 5.6))): tube([(.43 * math.cos(a), .43 * math.sin(a), h), (.6 * math.cos(a + .2), .6 * math.sin(a + .2), h + .12), (.72 * math.cos(a + .5), .72 * math.sin(a + .5), h - .1), (.66 * math.cos(a + .8), .66 * math.sin(a + .8), h - .42), (.76 * math.cos(a + 1.0), .76 * math.sin(a + 1.0), h - .6)], .024, ('cuivreV', 'bleuA', 'cuivreV')[q], 7)
    with G.at(.05, 0, 2.93, ry=.17, rx=-.09):
        lathe(0, 0, 0, [(.05, .0), (.34, .02), (.6, .0), (.72, .06), (.76, .14), (.72, .22), (.6, .28), (.34, .25), (.14, .3), (.14, .34)], 'caout', 48); lathe(0, 0, .13, [(.765, 0), (.765, .02)], 'brass', 48, cap=False); lathe(0, 0, .32, [(.15, 0), (.17, .03), (.12, .07)], 'brass', 24); blobs([(.3 * math.cos(a), .3 * math.sin(a) - .1, .27) for a in (3.6, 4.4, 5.2)], [(.34, .22, .02)] * 3, 'roussi')
        # le bas du globe, resté pris dans sa bague : une coupe aux bords en dents
        nA = 44; Rg = .36; V = []; F = []; haut = [R.uniform(-.62, -.15) + (.55 if q % 11 in (3, 4) else 0) + (.95 if q % 17 == 8 else 0) for q in range(nA)]
        for a_ in range(nA):
            a = a_ * 2 * pi / nA; e1 = min(.55, haut[a_])
            for k in range(6): e = -1.35 + (e1 + 1.35) * k / 5; V.append((Rg * math.cos(e) * math.cos(a), Rg * math.cos(e) * math.sin(a), .72 + Rg * math.sin(e)))
        for a_ in range(nA):
            for k in range(5): p, q = a_ * 6 + k, ((a_ + 1) % nA) * 6 + k; F.append([p, q, q + 1, p + 1])
        G.add(V, [np.array(F)], 'verreC', True); line((0, 0, .36), (.02, 0, .62), .018, 'brass', 8); ball(.02, 0, .64, .045, 'roussi')
        for q in range(9): a, d = R.uniform(3.4, 6.0), R.uniform(.3, .62); tri(d * math.cos(a), d * math.sin(a), .275, R.uniform(.05, .12))
S['block'].append((BX, BY, .95))
for (P) in ([(.1, -.5, .03), (-.6, 1.6, .03), (-1.9, 2.6, .03), (-2.6, 4.2, .03)], [(-.2, -.5, .03), (-1.8, 1.9, .03), (-3.0, 3.4, .03)], [(.3, -.4, .03), (.1, 1.8, .03), (-1.4, 3.2, .03), (-3.6, 4.3, .03)], [(.5, -.5, .03), (1.6, 1.7, .03), (1.2, 3.4, .03)]):
    PA = np.array(P); T = np.linspace(0, 1, 26)[:, None]; n = len(PA) - 1; C = sum(math.comb(n, k) * T ** k * (1 - T) ** (n - k) * PA[k] for k in range(n + 1)); C[:, 0] += .07 * np.sin(T[:, 0] * 17 + PA[0][0]); tube([tuple(p) for p in C], .04, 'caout', 8)
# ---- les ampoules suspendues
for x, y in ((-2.3, 1.6), (2.55, 1.6)):
    line((x, y, H - .3), (x, y, 4.16), .014, 'black'); lathe(x, y, 4.02, [(.035, 0), (.075, .02), (.07, .12), (.03, .17)], 'brass', 14)
    ball(x, y, 3.92, .115, 'ampE', (1, 1, 1.2))
# ---- le poêle et sa lueur, la caisse à bois, les lettres brûlées
with G.at(-4.7, 1.4, 0, rz=-.5):
    for sx in (-1, 1):
        for sy in (-1, 1): tube([(sx * .34, sy * .28, 0), (sx * .4, sy * .33, .1), (sx * .32, sy * .26, .26)], .04, 'iron', 6)
    bx(-.48, .48, -.4, .4, .26, 1.24, 'iron', .06); bx(-.55, .55, -.47, .47, 1.22, 1.31, 'iron', .03); bx(-.55, .55, -.47, .47, .22, .3, 'iron', .03)
    for z in (.36, 1.1): bx(-.5, .5, -.43, .43, z, z + .05, 'iron', .01)
    bx(-.33, .33, -.45, -.4, .46, 1.02, 'iron', .03)
    with G.grp('L0'): bx(-.25, .25, -.462, -.44, .53, .95, 'feu', .01); ball(0, -.2, .6, .24, 'feu', (1.4, .8, .5))
    [line((-.25 + q * .1, -.475, .53), (-.25 + q * .1, -.475, .95), .011, 'iron', 4) for q in range(6)]; line((.36, -.5, .7), (.36, -.5, .82), .018, 'brass')
    lamp_light(0, -.85, .8, 'L0', 420, (1, .45, .15), .3)
    lathe(-.0, .05, 1.3, [(.17, 0), (.15, .1), (.13, .12)], 'iron', 16); line((0, .05, 1.4), (0, .05, 3.5), .12, 'iron', 16); tube([(0, .05, 3.45), (0, .1, 3.72), (.1, .35, 3.85), (.75, 1.9, 3.95), (1.1, 2.9, 4.0)], .12, 'iron', 16); [lathe(0, .05, z, [(.135, 0), (.135, .05)], 'iron', 16, cap=False) for z in (2.0, 2.9)]
    lathe(.25, .1, 1.31, [(.12, 0), (.15, .06), (.14, .16), (.07, .22), (.03, .24)], 'copper', 16); tube([(.38, .1, 1.4), (.47, .1, 1.45), (.5, .1, 1.53)], .02, 'copper', 6)
    for q in range(7): box(R.uniform(-.7, .7), R.uniform(-1.15, -.6), .012, .17, .12, .006, 'paper', .002, rz=R.uniform(0, 3))
    for q in range(5): ball(R.uniform(-.6, .6), R.uniform(-1.0, -.6), .012, .06, 'black', (1.3, 1, .15))
    bx(.72, 1.3, -.28, .28, 0, .5, 'woodL', .025); [line((.78 + (q % 4) * .14, -.26, .5 + (q // 4) * .1), (.78 + (q % 4) * .14, .26, .5 + (q // 4) * .1), .06, 'bark', 7) for q in range(7)]
S['block'] += [(-4.7, 1.4, .7), (-3.85, .95, .45)]
# ---- la malle de voyage, au premier plan à gauche
with G.at(-5.0, -3.1, 0, rz=.22):
    bx(-.68, .68, -.38, .38, .02, .5, 'woodR', .04); bx(-.7, .7, -.4, .4, .5, .66, 'woodR', .07); [bx(x - .045, x + .045, -.415, .415, 0, .68, 'brass', .012) for x in (-.42, .42)]; [bx(x - .05, x + .05, -.42, -.33, 0, .67, 'iron', .015) for x in (-.66, .66)]; bx(-.07, .07, -.43, -.39, .42, .58, 'brass', .01); bx(-.7, .7, -.41, -.38, .49, .52, 'iron', .006)
S['block'] += [(-5.4, -3.2, .5), (-4.7, -3.0, .5)]
# ---- le lit de fer à la couverture bleue
with G.at(4.75, -1.55, 0, rz=.12):
    for sx in (-.62, .62):
        line((sx, -1.25, 0), (sx, -1.25, .92), .036, 'iron', 8); line((sx, 1.15, 0), (sx, 1.15, 1.3), .036, 'iron', 8); ball(sx, -1.25, .95, .05, 'brass'); ball(sx, 1.15, 1.33, .05, 'brass')
    for zz in (.5, .86): line((-.62, -1.25, zz), (.62, -1.25, zz), .026, 'iron')
    for zz in (.6, 1.22): line((-.62, 1.15, zz), (.62, 1.15, zz), .026, 'iron')
    for q in range(5): x = -.4 + q * .2; line((x, 1.15, .6), (x, 1.15, 1.22), .014, 'iron'); line((x, -1.25, .5), (x, -1.25, .86), .014, 'iron')
    bx(-.6, .6, -1.22, 1.12, .34, .42, 'iron', .01); bx(-.58, .58, -1.18, 1.1, .42, .62, 'drap', .07); blobs([(0, .78, .72)], [(.92, .46, .26)], 'drap')
    # la couverture tombe en plis sur les côtés
    nx, ny = 30, 26; V = []; F = []
    for j in range(ny):
        for i in range(nx):
            u, v = -1 + 2 * i / (nx - 1), j / (ny - 1); X = u * .86; Yy = -1.16 + v * 1.62; z = .655 + .014 * math.sin(v * 9 + u * 4)
            if abs(X) > .6: d = abs(X) - .6; z -= d * 1.45; X = math.copysign(.6 + d * .16 + .022 * math.sin(v * 24), X)
            V.append((X, Yy, z))
    for j in range(ny - 1):
        for i in range(nx - 1): a = j * nx + i; F.append([a, a + 1, a + nx + 1, a + nx])
    G.add(V, [np.array(F)], 'couv', True); blobs([(0, .47, .68)], [(1.22, .16, .07)], 'drap')
S['block'] += [(4.85, -2.5, .75), (4.75, -1.6, .75), (4.65, -.7, .75)]
# ---- le bureau rouge : lampe de laiton, casque de cuir, lettres
with G.at(2.75, -3.85, 0, rz=-.02):
    bx(-1.05, 1.05, -.5, .5, .8, .88, 'woodR', .025); bx(-1.0, -.5, -.45, .45, 0, .8, 'woodR', .025); bx(.5, 1.0, -.45, .45, 0, .8, 'woodR', .025); bx(-.5, .5, .38, .44, .3, .8, 'woodR', .015)
    for s in (-1, 1):
        for q in range(3): bx(s * .75 - .2, s * .75 + .2, -.475, -.45, .08 + q * .24, .28 + q * .24, 'woodR', .012); ball(s * .75, -.49, .18 + q * .24, .024, 'brass')
    for q in range(8): box(R.uniform(-.6, .5), R.uniform(-.32, .2), .884 + q * .003, .3, .21, .003, 'paper', .001, rz=R.uniform(-.6, .6))
    lathe(-.72, .1, .88, [(.13, 0), (.13, .02), (.04, .06), (.03, .2), (.07, .26), (.07, .32), (.03, .36)], 'brass', 18); lathe(-.72, .1, 1.22, [(.05, 0), (.075, .08), (.05, .2), (.04, .32)], 'glass', 14, cap=False); lathe(-.72, .1, 1.5, [(.1, 0), (.06, .06), (0, .1)], 'brass', 16)
    ball(-.22, .24, 1.04, .2, 'caout', (1, 1.05, .85)); tube([(-.42, .1, .96), (-.22, -.02, .95), (-.02, .1, .96)], .03, 'caout', 6); [lathe(-.3 + q * .16, .02, 1.0, [(.05, 0), (.055, .02)], 'brass', 12) for q in range(2)]
    lathe(.78, .22, .88, [(.045, 0), (.05, .05), (.03, .07)], 'caout', 12); line((.78, .22, .92), (.9, .3, 1.2), .008, 'beige', 4); box(.55, .1, .92, .26, .34, .07, 'book', .01, rz=.3)
S['block'] += [(2.0, -3.85, .62), (2.75, -3.85, .62), (3.5, -3.85, .62)]
# ---- les indices : éclats de verre, gant noir
def bout_verre(cx, cy, sx, sy, n, t0, t1):
    for _ in range(n):
        x, y = cx + R.gauss(0, sx), cy + R.gauss(0, sy)
        if math.hypot(x - BX, y - BY) > .98 and y > -5.2: tri(x, y, .04, R.uniform(t0, t1))
bout_verre(BX, BY - .8, 1.25, .75, 95, .035, .13); bout_verre(2.45, -1.6, .55, .35, 34, .06, .2); bout_verre(BX - 1.2, BY + 1.0, .8, .5, 26, .03, .1)
with G.at(1.55, -2.55, .05, rz=.6): V = [(.3 * math.cos(e) * math.cos(a), .3 * math.cos(e) * math.sin(a), .3 - .3 * math.sin(e) - .02) for a in np.linspace(0, 1.9, 9) for e in np.linspace(.35 + .1 * 0, 1.3, 6)]; G.add(V, [np.array([[a * 6 + k, (a + 1) * 6 + k, (a + 1) * 6 + k + 1, a * 6 + k + 1] for a in range(8) for k in range(5)])], 'verreC', True)
# les papiers envolés : plans, lettres, feuilles de calcul
M('plume', '#3a2a1c', rough=1, bump=0, var=0)
for _ in range(44):
    x, y = R.choice([(1.6, -3.0), (-2.6, -2.0), (.6, .9), (3.0, -2.6), (-1.0, -4.4), (3.0, 1.4)]); x += R.gauss(0, .85); y += R.gauss(0, .55)
    if math.hypot(x - BX, y - BY) < 1.1 or not (-5.4 < y < 3.4 and abs(x) < 5.2) or (1.6 < x < 3.9 and -4.5 < y < -3.3) or (abs(x - 4.8) < .9 and abs(y + 1.6) < 1.4): continue
    with G.at(x, y, .042, rz=R.uniform(0, 6), rx=R.gauss(0, .05), ry=R.gauss(0, .05)):
        w, h_ = R.choice([(.2, .28), (.24, .32), (.16, .22)]); nx = 7; V = [(-w + 2 * w * i / (nx - 1), sy * h_, .05 * (abs(i - 3) / 3) ** 2 * (1 if _ % 3 else 2.2)) for i in range(nx) for sy in (-1, 1)]; V = [(a * .72, b * .72, c) for a, b, c in V]; G.add(V, [np.array([[2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1] for i in range(nx - 1)])], R.choice(['paper', 'paper', 'plan']), True)
        [line((-w * .42, -h_ * .5 + q * h_ * .17, .008), (w * R.uniform(.1, .45), -h_ * .5 + q * h_ * .17, .008), .004, 'plume', 3) for q in range(6)] if _ % 4 else tube([(w * .35 * math.cos(t), h_ * .35 * math.sin(t), .01) for t in np.linspace(0, 2 * pi, 14)], .004, 'plume', 3)
# la chaise renversée, l'encrier versé
with G.at(3.95, -2.95 + .55, .24, rz=.7):
    with G.at(0, 0, 0, rx=-1.42): chair(0, 0)
S['block'].append((4.0, -2.35, .4))

with G.at(-1.75, -2.75, .02, rz=.6, sc=1.35): box(0, 0, .04, .28, .16, .06, 'caout', .03); [tube([(.12, -.06 + q * .045, .045), (.22, -.07 + q * .055, .05), (.3, -.075 + q * .06, .03)], .02, 'caout', 6) for q in range(4)]; tube([(.02, .08, .04), (.1, .15, .04), (.17, .17, .03)], .021, 'caout', 6); box(-.17, 0, .045, .07, .19, .07, 'caout', .02); ball(-.17, -.05, .085, .026, 'brass')
suspendue(5.0, 1.4, 3.7, H - .2)
S['walk'] += [[(-4.4, -5.6, 0), (4.4, -5.6, 0), (5.6, 0, 0), (-5.6, 0, 0)], [(-5.6, 0, 0), (5.6, 0, 0), (5.9, 3.6, 0), (-5.9, 3.6, 0)]]
S['pts'].update(start=[-4.4, -1.0, 0], verre=[2.4, -1.6, 0], gant=[-1.6, -2.6, 0], lettre=[-4.2, .6, 0], bobine=[BX, BY + .1, 0])
go('labo', dict(pos=(0, -12.4, 4.4), look=(0, 1.8, 2.0), fov=40), ['L0'], fog=('#4a5a8a', 11, 24, .12))
