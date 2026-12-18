from kit import *
# le repaire du Baron : une halle d'usine à gaz désaffectée, brique éventrée, verrière crevée, flaques, gravats —
# la seule lumière : des halos verts (lampes à gaz, rais tombant de la verrière et des grandes baies)
import lib as L_
reset(55); std(); lampmat(); S = G.sem
sky('#04080a', '#081410', '#0e2418', strength=.06, clouds=('#000000', 0))
M('brique', '#6a3226', '#3a1810', scale=2.4, bump=.8, var=.3, dirt=('#141a12', .95, .55)); M('briqueN', '#2a1c18', '#120c0a', scale=2.4, bump=.9, var=.3)
M('rouille', '#7a4428', '#3a200e', scale=2, bump=.7, var=.35, metal=.25, rough=.7, dirt=('#1a1a10', .8, .4)); M('vanne', '#9a2a1e', '#5a1410', scale=3, bump=.3, var=.15, metal=.3, rough=.5)
M('fonte', '#1e2420', '#0e1210', scale=3, bump=.4, var=.2, metal=.6, rough=.5); M('gravat', '#5a4a40', '#2a2420', scale=5, bump=.9, var=.4)
M('mousse', '#2a4a22', '#14260e', scale=6, bump=.6, var=.4); M('planche', '#4a3624', '#22180e', scale=3, bump=.5, var=.3)
M('stoneF', '#4a4640', '#26241f', scale=1.6, bump=.7, var=.35, dirt=('#10140e', .9, .5))
Water('waterF', '#1a2a22', .02, 2.0, .04)
Glow('gaz', '#5aff7a', 9, .3, '#b8ff6a'); Glow('vitV', '#7ae890', 1.4, .6, '#c8ffb0'); Glow('cielV', '#3aa860', .9, .3, '#8ae0a0')
glass = Glass('vitre', '#1a2a20')

def haze(x0, x1, y0, y1, z0, z1, d=.045):
    m = bpy.data.materials.new('lampHaze'); m.use_nodes = True; N = m.node_tree.nodes; N.clear(); o = N.new('ShaderNodeOutputMaterial'); v = N.new('ShaderNodeVolumePrincipled')
    v.inputs['Color'].default_value = (.85, .9, .86, 1); v.inputs['Anisotropy'].default_value = .45
    nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .35; nz.inputs['Detail'].default_value = 3
    mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .3; mr.inputs[2].default_value = .75; mr.inputs[3].default_value = d * .45; mr.inputs[4].default_value = d * 1.4
    T = m.node_tree; T.links.new(nz.outputs[0], mr.inputs[0]); T.links.new(mr.outputs[0], v.inputs['Density']); T.links.new(v.outputs[0], o.inputs['Volume']); L_.MATS['lampHaze'] = m
    bx(x0, x1, y0, y1, z0, z1, 'lampHaze', 0)
def spot(x, y, z, E, col, look, deg=24, blend=.6, r=.4):
    li = bpy.data.lights.new('s', 'SPOT'); li.energy = E; li.color = col; li.spot_size = math.radians(deg); li.spot_blend = blend; li.shadow_soft_size = r
    o = bpy.data.objects.new('s', li); o.location = (x, y, z); o.rotation_euler = (Vector((x, y, z)) - Vector(look)).to_track_quat('Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o)

# ---- sol : dalles fendues, flaques, mousse dans les joints, gravats
paving(-12, 12, -10, 6.5, 0, 1.2, .9, 'stoneF'); bx(-13, 13, -11, 6.8, -.9, -.05, 'joint')
for (x, y, a, b) in ((-2.6, -3.2, 1.2, .55), (3.4, .6, .9, .45), (1.2, -6.0, 1.0, .45), (-5.6, .2, .7, .35)):
    P = [(x + a * math.cos(t) * (1 + .15 * math.sin(3 * t + x)), y + b * math.sin(t) * (1 + .12 * math.cos(2 * t + y))) for t in np.linspace(0, 2 * pi, 22)[:-1]]
    pass  # (flaques retirées : elles flottaient au-dessus des joints)
for _ in range(260):
    x, y = R.uniform(-11.5, 11.5), R.uniform(-9.5, 6)
    if abs(x) < 6.5 and -8 < y < 4.6 and R.random() < .8: continue
    if abs(x) > 8: ball(x, y, .1, R.uniform(.03, .07), 'mousse', (1.6, 1.6, .4))
def gravats(x, y, n, r, h=.5):
    C = [(x + R.gauss(0, r * .45), y + R.gauss(0, r * .35), 0) for _ in range(n)]; Sz = []
    for (cx, cy, _) in C: d = math.hypot(cx - x, cy - y) / r; s = R.uniform(.12, .3); Sz.append((s, s * R.uniform(.7, 1.3), max(.06, h * (1 - d) * R.uniform(.6, 1.2))))
    blobs(C, Sz, 'gravat')
    for _ in range(n // 2): box(x + R.gauss(0, r * .5), y + R.gauss(0, r * .4), .16, .22, .1, .07, 'brique', .01, rx=R.uniform(-.4, .4), rz=R.uniform(0, pi))
for (x, y, n, r, h) in ((-9.6, 4.6, 40, 2.4, 1.1), (9.4, 5.0, 34, 2.0, .9), (-9.8, -6.6, 18, 1.4, .5), (8.8, -7.4, 22, 1.6, .6), (0, 6.0, 12, 1.0, .3)):
    gravats(x, y, n, r, h)
for _ in range(14):  # briques éparses, peu hautes : restent franchissables
    x, y = R.uniform(-7, 7), R.uniform(-8.5, 4.5); box(x, y, .16, .22, .1, .07, 'brique', .01, rz=R.uniform(0, pi))

# ---- mur du fond éventré, trois grandes baies cintrées aux vitres crevées, éclairées de vert par derrière
with G.at(0, 6, 0):
    for (x0, x1) in ((-12, -7.9), (-4.1, -1.9), (1.9, 4.1), (7.9, 12)): bx(x0, x1, 0, .5, 0, 9, 'brique', .03)
    for x in (-6, 0, 6):
        bx(x - 1.9, x + 1.9, 0, .5, 0, 3.5, 'brique', .03)
        P = arch(3.0, 4.4, x=x, z=3.5); top = max(p[1] for p in P)
        bx(x - 1.9, x + 1.9, 0, .5, top + .05, 9, 'brique', .03)
        for s in (-1, 1): bx(x + s * 1.5 - (0 if s > 0 else .4), x + s * 1.5 + (.4 if s > 0 else 0), 0, .5, 3.5, top + .05, 'brique', .03)
        ring(3.0, 4.4, .16, -.05, .55, 'fonte', x, 3.5, n=14)
        for k in range(1, 4): line((x - 1.5 + k * .75, .25, 3.5), (x - 1.5 + k * .75, .25, 3.5 + (4.4 - .3 if k == 2 else 4.0)), .035, 'fonte')
        for zz in (4.4, 5.4, 6.4): line((x - 1.5, .25, zz), (x + 1.5, .25, zz), .03, 'fonte')
        for i in range(4):
            for j in range(4):
                if R.random() < .42: continue
                cx, cz = x - 1.5 + .375 + i * .75, 3.5 + .5 + j * 1.0
                if cz > 3.5 + 4.4 - .6 and abs(cx - x) > .8: continue
                box(cx, .25, cz, .66, .02, .9, 'vitV' if R.random() < .35 else 'vitre', .0)
    for x in (-8.3, -2.3, 2.3, 8.3): bx(x - .35, x + .35, -.35, .5, 0, 9, 'brique', .05)
    # pans de brique arrachés : trous noirs
    for (x, z, w, h) in ((-10.2, 2.0, 1.2, .8), (10.4, 5.6, 1.0, 1.2), (-3.0, 7.6, .8, .6), (3.2, 1.4, .6, .5)):
        bx(x - w / 2, x + w / 2, -.02, .02, z, z + h, 'briqueN', .0)
    # panneau aux trois vannes (inchangé pour le jeu), rouillé
    bx(-2.4, 2.4, -.3, 0, .6, 3.0, 'fonte', .04)
    for i, x in enumerate((-1.5, 0, 1.5)):
        line((x, -.3, 1.8), (x, -.65, 1.8), .07, 'fonte')
        ring(.9, .9, .08, -.75, -.6, 'vanne', x, 1.35, n=14); line((x - .4, -.68, 1.8), (x + .4, -.68, 1.8), .03, 'vanne'); line((x, -.68, 1.4), (x, -.68, 2.2), .03, 'vanne')
        lathe(x, -.2, 2.6, [(.16, 0), (.16, .05)], 'brass', 16)
    for k in range(4): tube([(-10 + k * 1.2, -.3, 8.6), (-10 + k * 1.2, -.6, 5), (-3 + k * .6, -.6, 3.2)], .14, 'rouille', 10)
    tube([(10.5, -.5, 8.6), (10.5, -.8, 5.4), (8.9, -1.6, 4.6)], .16, 'rouille', 10)  # conduite crevée qui pend
# derrière les baies : la nuit verte des cheminées
quad((-30, 16, -1), (30, 16, -1), (30, 16, 22), (-30, 16, 22), 'cielV')
for x in (-6, 0, 6): spot(x * 1.15, 15, 13, 45000, (.45, 1, .55), (x * .8, -3.5, 0), deg=22, blend=.55, r=.3)

# ---- murs latéraux, colonnes de fonte, poutres, chaînes
for s in (-1, 1):
    bx(s * 12.5 - .3, s * 12.5 + .3, -11, 6.5, 0, 9, 'brique', .03)
    for y in (-7, -1.6, 3.6):
        line((s * 10.2, y, 0), (s * 10.2, y, 8.4), .22, 'fonte', 10); lathe(s * 10.2, y, 0, [(.36, 0), (.3, .3), (.22, .4)], 'fonte', 12)
        lathe(s * 10.2, y, 8.0, [(.22, 0), (.38, .4)], 'fonte', 12)
# toiture : fermes de fonte, verrière centrale crevée
for y in np.arange(-10, 6.1, 3.2):
    line((-12.2, y, 8.4), (12.2, y, 8.4), .1, 'fonte'); line((-12.2, y, 8.4), (0, y, 10.6), .08, 'fonte'); line((12.2, y, 8.4), (0, y, 10.6), .08, 'fonte')
    for x in (-8, -4, 4, 8): line((x, y, 8.4), (x, y, 8.4 + 2.2 * (1 - abs(x) / 12.2)), .05, 'fonte')
for s in (-1, 1):
    for yi in range(8):
        y0 = -10 + yi * 2.05
        for xi in range(5):
            x0 = 1.4 + xi * 2.15; xa, xb = s * x0, s * (x0 + 2.1); za, zb = 10.6 - x0 / 12.2 * 2.2 + .05, 10.6 - (x0 + 2.1) / 12.2 * 2.2 + .05
            if xi < 2 and R.random() < .6: continue  # verrière : carreaux manquants
            quad((xa, y0, za), (xb, y0, zb), (xb, y0 + 2.0, zb), (xa, y0 + 2.0, za), 'vitre' if xi < 2 else 'rouille')
for (x, y) in ((-2.2, -5.0), (1.6, -1.2), (-.8, 2.6), (3.0, -6.6), (-3.6, .4)):
    spot(-x * .3, y - 1.2, 22, 90000, (.4, 1, .5), (x, y, 0), deg=5, blend=.5, r=.25)
for (x, y, L) in ((-4.0, -3.0, 3.2), (4.6, 1.0, 2.2), (-1.4, 4.2, 1.8), (6.8, -5.4, 2.8)):
    for k in range(int(L / .12)): ball(x, y, 8.4 - k * .12, .035, 'fonte', (1, .6, 1.4) if k % 2 else (.6, 1, 1.4))
    if L > 2: tube([(x, y, 8.4 - L), (x + .12, y, 8.4 - L - .2), (x, y, 8.4 - L - .34)], .025, 'fonte', 6)
line((-12.0, -3.4, 7.6), (-9.2, -5.2, 0.1), .16, 'rouille', 8)  # poutrelle tombée, en avant-plan
# ---- gazomètres rouillés
for (x, y, r) in ((-7.6, 2.0, 2.0), (7.6, 2.2, 2.2)):
    cyl(x, y, 0, r, 4.6, 'rouille', 28)
    for q in range(6): lathe(x, y, .5 + q * .75, [(r + .03, 0), (r + .03, .08)], 'fonte', 28)
    lathe(x, y, 4.6, [(r, 0), (r * .6, .5), (0, .7)], 'fonte', 28)
    for a in np.linspace(0, 2 * pi, 9)[:-1]: line((x + (r + .3) * math.cos(a), y + (r + .3) * math.sin(a), 0), (x + (r + .3) * math.cos(a), y + (r + .3) * math.sin(a), 5.2 if a > 1 else 3.6), .06, 'fonte', 6)
    S['block'].append((x, y, r + .3))
# ---- lampes à gaz vertes (groupe L0, même place) : seules lumières proches
for (x, y) in ((-3.8, -1), (3.8, -1), (0, -4.6)):
    line((x, y, 0), (x, y, 2.6), .05, 'fonte'); lathe(x, y, 2.6, [(.08, 0), (.14, .08)], 'fonte', 12); lathe(x, y, 3.08, [(.16, 0), (.06, .14), (.02, .2)], 'fonte', 12)
    with G.grp('L0'): ball(x, y, 2.86, .2, 'gaz', (1, 1, 1.15))
    lamp_light(x, y, 2.9, 'L0', 1300, (.45, 1, .5), .15)
    S['block'].append((x, y, .2))
# caisses éventrées, planches, tonneau couché, chaise de Tesla
for (x, y) in ((-4.6, -5.2), (-5.3, -4.6), (5.0, -5.4)): crate(x, y, 0, .7, R.uniform(0, 1)); S['block'].append((x, y, .55))
box(-5.2, -4.9, .05, 1.4, .16, .04, 'planche', .01, rz=.7); box(5.6, -6.1, .05, 1.2, .14, .04, 'planche', .01, rz=-.4)
with G.at(9.0, -2.6, .38, 1.2, rx=pi / 2): barrel(0, 0, -.42)
chair(1.6, 2.6, rz=pi)
haze(-12.2, 12.2, -10.8, 6.0, .02, 10.5, .016)
S['walk'] += [[(-5.6, -8.4, 0), (5.6, -8.4, 0), (6.9, -2, 0), (-6.9, -2, 0)], [(-6.9, -2, 0), (6.9, -2, 0), (5.2, 4.8, 0), (-5.2, 4.8, 0)]]
S['pts'].update(start=[0, -7.0, 0], vannes=[0, 4.6, 0], tesla=[1.6, 2.6, 0])
arealight(0, -14, 9, 10, 1500, (.5, .7, .62), (0, 2, 1))  # faible appoint pour lire le décor
bpy.context.scene.cycles.volume_step_rate = 4; bpy.context.scene.cycles.volume_max_steps = 256
go('repaire', dict(pos=(0, -17.0, 7.4), look=(0, 2.2, 2.4), fov=40), ['L0'], fog=('#0e2016', 24, 52, .35))
