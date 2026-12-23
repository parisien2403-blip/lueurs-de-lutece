from inter import *; from mon import *; from far import *
# l'usine à gaz du Baron, la nuit, comme dans les cinématiques du ballon : halles de brique rouge à pilastres, fenêtres cintrées vertes et orangées, trois hautes cheminées à fumée verte,
# gazomètres, quai de pierre au bord de la Seine (bittes d'amarrage, péniche de charbon, grue), et la grande porte qui mène à Tesla
reset(151); std(); lampmat(); S = G.sem
sky('#0c1436', '#24306c', '#5a4a86', sun=(.4, .8, .12), sunE=1.3, suncol=(.66, .76, 1), strength=.5, clouds=('#6a78b0', .75), cscale=1.5, hor=.14, stars=3)
arealight(-8, -30, 20, 16, 2300, (.6, .68, 1), (0, 8, 4)); arealight(20, -14, 12, 9, 420, (1, .6, .36), (4, 8, 4)); arealight(-20, -10, 9, 8, 260, (.5, 1, .62), (-6, 8, 4))
M('brique', '#a83c26', '#702212', scale=2.4, bump=.7, var=.26, hue=.012, dirt=('#2a1612', .9, .42)); M('briqueP', '#7e2c1c', '#521a10', scale=2.4, bump=.8, var=.22, hue=.01, dirt=('#1e100c', .9, .45)); M('briqueC', '#b85a34', '#8a3a20', scale=2.4, bump=.6, var=.2, hue=.01, dirt=('#3a1c14', 1, .36)); Glow('lettre', '#ffc860', 2.4, .15, '#ffe6a0'); M('fondN', '#161214', '#0e0c10', scale=3, bump=.1, var=.1, rough=.5)
pierre('quai', '#8a8478', '#645f58', '#9a9488', '#b0a898', '#2a2826', var=.2, sc=1.5, mq=.55, humide=.35); pierre('cour', '#6e6a68', '#4a4748', '#7e7a78', '#949088', '#201e20', var=.24, sc=1.6, mq=.4, humide=.75)
M('ardG', '#34404a', '#1e2830', scale=1.6, bump=.5, var=.2, rough=.5, dirt=('#4a3a34', 1.2, .35)); M('toleV', '#3e5a4c', '#263a32', scale=1.6, bump=.4, var=.12, metal=.35, rough=.5, dirt=('#7a4022', 1.0, .42)); M('tole', '#8a5434', '#5c321c', scale=1.6, bump=.5, var=.16, metal=.35, rough=.55, dirt=('#33201a', .9, .45)); M('fonte', '#2c3634', '#181f1e', scale=3, bump=.3, var=.12, metal=.45, rough=.45, dirt=('#6a3a20', 1.2, .25)); M('charbon', '#1c1a1c', '#0e0d0f', scale=5, bump=.8, var=.4, rough=.5); M('rougeV', '#c02a18', '#8a1c10', rough=.35, bump=.15, var=.08, scale=3, metal=.2); M('bache', '#5a6a78', '#3a4854', scale=3, bump=.4, var=.1, rough=.8); M('coque', '#2a3c4e', '#182634', scale=2, bump=.3, var=.15, rough=.55, dirt=('#7a4022', 1.0, .35)); M('dore', '#e2b04a', '#8a5a1a', metal=1, rough=.28, scale=2, bump=.1, var=.15); M('corde', '#a88a58', '#7a603a', scale=9, bump=.8, var=.15)
Glow('winV', '#52e070', 2.3, .35, '#a8f8a0'); Glow('winO', '#ff8a30', 2.2, .35, '#ffc060'); Glow('lanV', '#7aff98', 12, .2, '#d8ffd8'); Glow('braise', '#ff6a1c', 9, .4, '#ffc040'); Water('seineN', '#0c1c3c', .045, 1.3, .3)
# la fumée : gros bourrelets vert d'eau bien ronds, comme dans le film
def fumP():
    m = bpy.data.materials.new('fumP'); m.use_nodes = True; T = m.node_tree; N, L = T.nodes, T.links; N.clear()
    out = N.new('ShaderNodeOutputMaterial'); mx = N.new('ShaderNodeMixShader'); tr = N.new('ShaderNodeBsdfTransparent'); em = N.new('ShaderNodeEmission'); lw = N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5
    gm = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(gm.outputs['Normal'], sp.inputs[0]); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .75; nz.inputs['Detail'].default_value = 5; L.new(gm.outputs['Position'], nz.inputs['Vector'])
    def mt(op, a, b, c=None):
        o = N.new('ShaderNodeMath'); o.operation = op; o.use_clamp = op == 'MULTIPLY_ADD'
        for k, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): o.inputs[k].default_value = v
            else: L.new(v, o.inputs[k])
        return o.outputs[0]
    al = mt('POWER', mt('SUBTRACT', 1, lw.outputs['Facing']), 1.6); al = mt('MULTIPLY', al, mt('MULTIPLY_ADD', nz.outputs['Fac'], 2.6, -.85)); al = mt('MULTIPLY', al, .62)
    cr = N.new('ShaderNodeValToRGB'); E = cr.color_ramp.elements; E[0].position = 0; E[0].color = (.012, .07, .06, 1); E[1].position = 1; E[1].color = (.30, .78, .46, 1); e = E.new(.5); e.color = (.05, .26, .17, 1)
    L.new(mt('MULTIPLY_ADD', mt('ADD', mt('MULTIPLY', sp.outputs[2], .8), mt('MULTIPLY', sp.outputs[0], -.35)), .5, mt('MULTIPLY', nz.outputs['Fac'], .9)), cr.inputs[0]); L.new(cr.outputs[0], em.inputs[0]); em.inputs[1].default_value = .85
    L.new(al, mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(em.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0]); MATS['fumP'] = m
fumP(); bpy.context.scene.cycles.transparent_max_bounces = 40
def puff(x, y, z, r_):
    a = np.linspace(0, 2 * pi, 21)[:-1]; e = np.linspace(-pi / 2 + .01, pi / 2 - .01, 12); V = [(x + r_ * math.cos(b) * math.cos(c), y + r_ * math.cos(b) * math.sin(c), z + r_ * .92 * math.sin(b)) for b in e for c in a]
    G.add(V, [np.array([[i * 20 + k, i * 20 + (k + 1) % 20, (i + 1) * 20 + (k + 1) % 20, (i + 1) * 20 + k] for i in range(11) for k in range(20)])], 'fumP', True)
QY = -7.4   # l'arête du quai
# ---- la cour pavée, le couronnement du quai, la Seine
cobbles(-32, 32, QY + .95, 7.2, 0, .36, 'cour'); paving(-32, 32, QY, QY + .95, .04, 1.5, .95, 'quai', h=.2)
with G.at(0, QY, 0): masonry(-32, 32, -2.4, -.12, 0, 'quai', 1.3, .52, .3, core=False); bx(-32, 32, .3, .6, -2.4, 0, 'joint')
quad((-60, -40, -1.55), (60, -40, -1.55), (60, QY + .1, -1.55), (-60, QY + .1, -1.55), 'seineN')
bx(-33, 33, 7.0, 7.3, -.5, -.02, 'joint')
def bitte(x, y): lathe(x, y, .1, [(.26, 0), (.24, .05), (.15, .1), (.14, .38), (.25, .46), (.26, .54), (.16, .6), (0, .62)], 'fonte', 20)
for x in (-13, -8.2, 3.6, 8.6, 13.4): bitte(x, QY + .5); S['block'].append((x, QY + .5, .35))
for x in (-10.6, 6.2): [tube([(x + d * .3, QY - .06, .1), (x + d * .3, QY - .06, -2.0)], .035, 'fonte', 6) for d in (-1, 1)]; [line((x - .3, QY - .06, z), (x + .3, QY - .06, z), .028, 'fonte', 6) for z in np.arange(-1.9, .1, .3)]
for x in (-4, 0, 11): tube([(x + .22 * math.cos(t), QY - .1, -.75 + .22 * math.sin(t)) for t in np.linspace(0, 2 * pi, 24)], .035, 'fonte', 6)
# ---- les rails du quai et l'embranchement vers la porte
def rail(P, e=.42):
    P = np.array(P, float); T = np.linspace(0, 1, 60); d = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]); d /= d[-1]; C = np.stack([np.interp(T, d, P[:, k]) for k in (0, 1)], 1); K = np.array([1, 2, 3, 2, 1]) / 9
    for _ in range(5): Q = C.copy(); Q[2:-2] = sum(K[j] * C[j:len(C) - 4 + j] for j in range(5)); C = Q
    N_ = np.gradient(C, axis=0); N_ /= np.linalg.norm(N_, axis=1)[:, None]; N_ = np.stack([-N_[:, 1], N_[:, 0]], 1)
    for s in (-1, 1): Q = C + N_ * e * s; tube([(a, b, .055) for a, b in Q], .034, 'fonte', 6); tube([(a, b, .015) for a, b in Q], .055, 'fonte', 5)
    L_ = np.sum(np.linalg.norm(np.diff(C, axis=0), axis=1))
    for t in np.linspace(0, 59, int(L_ / .85)): i = int(t); a = math.atan2(N_[i][1], N_[i][0]); box(C[i][0], C[i][1], .012, 1.5, .2, .05, 'woodB', .01, rz=a)
rail([(-32, -4.6), (32, -4.6)]); rail([(-7, -4.6), (-3, -4.2), (4.0, -1.6), (9.6, .6), (13.5, 3.4), (15.0, 6.6)])
# ---- les bâtiments
def baie(x, z, w, h, k):
    """fenêtre cintrée : arc de briques, appui de pierre, petits bois de fonte ; k = verte, orangée ou éteinte"""
    ring(w, h, .36, -.2, .06, 'briqueC', x, z, n=13); bx(x - .15, x + .15, -.27, .05, z + h - .02, z + h + .44, 'quai', .03); bx(x - w / 2 - .22, x + w / 2 + .22, -.24, .06, z - .16, z, 'quai', .025); plate(arch(w + .02, h, n=12, x=x, z=z), .06, .1, {'v': 'winV', 'o': 'winO', 'n': 'fondN'}[k])
    n = 3; [line((x - w / 2 + w * q / n, .02, z), (x - w / 2 + w * q / n, .02, z + h - (0 if n / 2 == q else .16)), .026, 'fonte', 5) for q in range(1, n)]; [line((x - w / 2, .02, zz), (x + w / 2, .02, zz), .024, 'fonte', 5) for zz in np.arange(z + .5, z + h - .3, .5)]
def halle(cx, cy, w, h, nf, niv, code, toit='croupe', d=9, trou=None):
    """façade de vraies briques : pilastres, soubassement de pierre, cordons, corniche à modillons, toit d'ardoise et lanterneau"""
    with G.at(cx, cy, 0):
        pas = w / nf; X = [-w / 2 + pas * (k + .5) for k in range(nf)]; W_ = [(x, z, 1.3, hh) for x in X for z, hh in niv if not (trou and abs(x) < trou[0])]
        dans = lambda x, z: any(abs(x - a) < c / 2 + .23 and b - .1 < z < b + e - c / 2 or (z >= b + e - c / 2 and math.hypot(x - a, z - (b + e - c / 2)) < c / 2 + .22) for a, b, c, e in W_) or (trou and (abs(x) < trou[0] - .75 and z < trou[1]))
        masonry(-w / 2, w / 2, .6, h, 0, 'brique', .46, .2, .14, skip=dans, core=False)
        for a, b in zip([-w / 2] + [x + .64 for x in X], [x - .64 for x in X] + [w / 2]): bx(a, b, .08, .4, 0, h, 'joint', 0)
        for x in X:
            zz = [0] + [v for z, hh in niv for v in (z, z + hh)] + [h]
            if trou and abs(x) < trou[0]: zz = [trou[1], h]
            for a, b in zip(zz[::2], zz[1::2]): bx(x - .66, x + .66, .08, .4, a, b, 'joint', 0)
        bx(-w / 2, w / 2, .4, d, 0, h, 'briqueP', .02) if not trou else [bx(a, b, .4, d, c, h, 'briqueP', .02) for a, b, c in ((-w / 2, -trou[0] + .7, 0), (trou[0] - .7, w / 2, 0), (-trou[0] + .7, trou[0] - .7, trou[1]))]
        for a, b in (((-w / 2 - .1, w / 2 + .1),) if not trou else ((-w / 2 - .1, -trou[0] + .5), (trou[0] - .5, w / 2 + .1))): masonry(a, b, 0, .66, -.08, 'quai', .9, .33, .24, core=False)
        it = iter(code)
        for a, b, c, e in W_: baie(a, b, c, e, next(it))
        for k in range(nf + 1):
            x = -w / 2 + pas * k
            if trou and abs(x) < trou[0] - .2: continue
            for q in range(int(h / .44)): bx(x - .3, x + .3, -.24, .06, q * .44 + .008, (q + 1) * .44 - .008, 'briqueP', .025)
            bx(x - .4, x + .4, -.34, .06, 0, .5, 'quai', .04); bx(x - .38, x + .38, -.32, .06, h - .34, h - .1, 'quai', .035)
        if len(niv) > 1: zc = (niv[0][0] + niv[0][1] + niv[1][0]) / 2; [bx(-w / 2 + pas * k + .3, -w / 2 + pas * (k + 1) - .3, -.12, .04, zc - .1, zc + .1, 'briqueP', .02) for k in range(nf) if not (trou and abs(X[k]) < trou[0])]
        bx(-w / 2 - .3, w / 2 + .3, -.42, d + .1, h, h + .2, 'quai', .04); [bx(x - .09, x + .09, -.36, 0, h - .2, h, 'briqueP', .015) for x in np.arange(-w / 2 + .2, w / 2, .46)]
        if toit == 'croupe':
            z0, z1 = h + .2, h + 3.1; e = 3.4; V = [(-w / 2 - .35, -.45, z0), (w / 2 + .35, -.45, z0), (w / 2 + .35, d + .2, z0), (-w / 2 - .35, d + .2, z0), (-w / 2 + e, d / 2 - .8, z1), (w / 2 - e, d / 2 - .8, z1), (w / 2 - e, d / 2 + .8, z1), (-w / 2 + e, d / 2 + .8, z1)]; G.add(V, [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]])], 'ardG')
            for q in range(1, 9):  # rangs d'ardoise
                t = q / 9; a = np.array(V[0]) * (1 - t) + np.array(V[4]) * t; b = np.array(V[1]) * (1 - t) + np.array(V[5]) * t; line(tuple(a), tuple(b), .035, 'ardG', 5)
            [line(V[a], V[b], .1, 'fonte', 8) for a, b in ((0, 4), (1, 5), (4, 5))]
            wl = w - 2 * e - .6; bx(-wl / 2, wl / 2, d / 2 - .8, d / 2 + .8, z1 - .2, z1 + 1.1, 'toleV', .03); [bx(x - .26, x + .26, d / 2 - .84, d / 2 - .78, z1 + .15, z1 + .85, 'winV', 0) for x in np.arange(-wl / 2 + .5, wl / 2 - .2, .72)]; plate([(-wl / 2 - .25, z1 + 1.1), (wl / 2 + .25, z1 + 1.1), (wl / 2 - .6, z1 + 1.75), (-wl / 2 + .6, z1 + 1.75)], d / 2 - 1.05, d / 2 + 1.05, 'ardG')
        else:
            bx(-w / 2 - .1, w / 2 + .1, -.2, .25, h + .2, h + .95, 'briqueP', .03); bx(-w / 2 - .25, w / 2 + .25, -.32, .35, h + .95, h + 1.1, 'quai', .03); railing([(-w / 2, .1, h + 1.1), (w / 2, .1, h + 1.1)], .75, 'fonte', .26, .02)
FY = 6.6
halle(-16.4, FY + .5, 13.6, 7.8, 5, ((1.15, 2.5), (4.7, 2.2)), 'nvovvovvvv'); halle(16.4, FY + .5, 13.6, 7.8, 5, ((1.15, 2.5), (4.7, 2.2)), 'vvvoovovvn')
halle(0, FY, 18.6, 7.0, 7, ((1.05, 2.4), (4.35, 1.75)), 'onvovvvovnvo', 'plat', trou=(2.5, 5.0))
# ---- la grande porte de fer sous son arche, imposte verte, lanternes, enseigne
with G.at(0, FY, 0):
    ring(3.5, 4.9, .55, -.5, .3, 'quai', 0, 0, n=15); ring(3.1, 4.7, .2, -.2, .32, 'briqueP', 0, 0, n=15); plate(arch(3.1, 4.7, n=16, x=0, z=0), .24, .3, 'winV'); bx(-1.55, 1.55, .05, .34, 3.05, 3.25, 'fonte', .02)
    [line((0, .16, 3.2), (1.5 * math.cos(a), .16, 3.2 + 1.45 * math.sin(a)), .035, 'fonte', 6) for a in np.linspace(.25, pi - .25, 7)]; tube([(.75 * math.cos(t), .16, 3.2 + .72 * math.sin(t)) for t in np.linspace(0, pi, 20)], .03, 'fonte', 6)
    for s in (-1, 1):
        bx(min(s * .02, s * 1.54), max(s * .02, s * 1.54), .06, .2, .04, 3.05, 'toleV', .015)
        for z in (.1, 1.02, 1.96, 2.86): bx(min(s * .04, s * 1.52), max(s * .04, s * 1.52), .0, .09, z, z + .14, 'fonte', .015); [ball(s * (.14 + q * .21), -.01, z + .07, .03, 'brass') for q in range(7)]
        [bx(min(a, b), max(a, b), .0, .09, .1, 3.0, 'fonte', .015) for a, b in ((s * .04, s * .16), (s * 1.4, s * 1.52))]; line((s * .16, .05, .3), (s * 1.4, .05, 1.0), .035, 'fonte', 6); line((s * .16, .05, 1.2), (s * 1.4, .05, 1.94), .035, 'fonte', 6)
        tube([(s * .3 + .1 * math.cos(t), -.06, 1.45 + .1 * math.sin(t)) for t in np.linspace(0, 2 * pi, 20)], .022, 'brass', 7)
        # lanternes vertes de la porte
        X = s * 2.62; tube([(X, -.1, 3.3), (X, -.5, 3.55), (X, -.62, 3.35)], .035, 'fonte', 7); lathe(X, -.62, 2.62, [(.13, 0), (.15, .04), (.12, .08)], 'fonte', 6); lathe(X, -.62, 3.12, [(.26, 0), (.24, .04), (.08, .18), (.02, .24)], 'fonte', 6); lathe(X, -.62, 2.7, [(.1, 0), (.2, .42)], 'lanV', 6, False); [line((X + .12 * math.cos(a), -.62 + .12 * math.sin(a), 2.68), (X + .23 * math.cos(a), -.62 + .23 * math.sin(a), 3.13), .014, 'fonte', 4) for a in np.linspace(0, 2 * pi, 7)[:-1]]; lamp_light(X, -.85, 2.9, None, 260, (.45, 1, .55), .15)
    bx(-1.9, 1.9, -.7, .1, 0, .12, 'quai', .03)
    bx(-3.7, 3.7, -.42, -.24, 5.62, 6.42, 'fonte', .03); bx(-3.6, 3.6, -.45, -.4, 5.7, 6.34, 'fondN', .01); [bx(a, b, -.47, -.43, c, d, 'brass', .006) for a, b, c, d in ((-3.55, 3.55, 5.74, 5.78), (-3.55, 3.55, 6.26, 6.3), (-3.55, -3.51, 5.74, 6.3), (3.51, 3.55, 5.74, 6.3))]; text('COMPAGNIE DU GAZ', 0, -.48, 5.84, .52, 'lettre')
    for x in (-3, 0, 3): tube([(x, -.3, 7.2), (x, -.55, 7.3), (x, -.62, 7.08)], .025, 'fonte', 6); lathe(x, -.62, 6.9, [(.2, 0), (.18, .05), (.05, .15)], 'fonte', 18, cap=False); ball(x, -.62, 6.92, .055, 'braise'); lamp_light(x, -.85, 6.75, None, 60, (1, .7, .36), .1)
for x in (-19, -13.5, 13.5, 19): lamp_light(x, 5.2, 2.6, None, 150, (.4, 1, .5), .8)
S['block'] += [(-2.6, 6.1, .4), (2.6, 6.1, .4)]
# ---- tuyaux, vannes et manomètres le long des façades
for x0, x1, y in ((-23, -9.9, 6.55), (9.9, 23, 6.55), (-9.0, -3.3, 6.05), (3.3, 9.0, 6.05)):
    tuyau([(x0, y, .5), (x1, y, .5)], .2, 'tole', 'fonte', 1.9); tuyau([(x0, y + .1, 1.0 - .02), (x1, y + .1, .98)], .11, 'toleV', 'fonte', 1.9)
    for x in np.arange(x0 + 1.2, x1 - .4, 3.6): bx(x - .16, x + .16, y - .26, y + .2, 0, .34, 'quai', .03)
for x, y in ((-7.4, 5.78), (5.4, 5.78), (-13.2, 6.28), (14.6, 6.28), (-19, 6.28), (20.4, 6.28)): line((x, y + .2, .5), (x, y - .12, .95), .05, 'brass', 8); volant(x, y - .16, .98, .26); mano(x + .85, y, .98, .16)
for x in (-9.65, 9.65): tuyau([(x, 6.3, .5), (x, 6.3, 7.4), (x, 7.6, 8.6)], .19, 'toleV', 'fonte', 1.7)
# ---- braseros, réverbères
for x in (-4.6, 4.6):
    [line((x + .3 * math.cos(a), 4.7 + .3 * math.sin(a), 0), (x + .16 * math.cos(a + .6), 4.7 + .16 * math.sin(a + .6), .62), .028, 'fonte', 6) for a in (0, 2.1, 4.2)]; lathe(x, 4.7, .55, [(.2, 0), (.36, .1), (.42, .42), (.44, .46)], 'fonte', 18, cap=False); [lathe(x, 4.7, .55 + q, [(.41, 0), (.43, .03)], 'tole', 18, cap=False) for q in (.2, .4)]
    blobs([(x + R.gauss(0, .15), 4.7 + R.gauss(0, .15), .94 + R.uniform(0, .1)) for _ in range(20)], .13, 'braise'); [lathe(x + a, 4.7 + b, .95, [(.08 * h, 0), (.12 * h, .15 * h), (.07 * h, .4 * h), (0, .7 * h)], 'braise', 8) for a, b, h in ((-.14, 0, .8), (.04, .05, 1.1), (.17, -.04, .75))]; lamp_light(x, 4.5, 1.5, None, 420, (1, .5, .2), .3); S['block'].append((x, 4.7, .5))
for k, (x, y) in enumerate(((-10.8, -1.4), (10.8, -1.0), (1.6, -6.0))): lamppost(x, y, 0, 3.7, 'L%d' % k, 620, col=(.5, 1, .6)); S['block'].append((x, y, .32))
# ---- la grue du quai, sa benne ; la péniche de charbon amarrée
GX_, GY_ = 11.6, QY + 1.9
with G.at(GX_, GY_, 0):
    paving(-1.0, 1.0, -.9, .9, .0, .7, .6, 'quai', h=.3); lathe(0, 0, 0, [(.75, 0), (.72, .24), (.5, .3), (.42, 1.0), (.5, 1.08)], 'fonte', 26); lathe(0, 0, 1.08, [(.8, 0), (.82, .06), (.78, .12)], 'toleV', 30)
    with G.at(0, 0, 1.2, rz=.5):
        bx(-.7, .5, -.5, .5, 0, 1.15, 'toleV', .05); [bx(-.72, .52, s * .5 - .02, s * .5 + .02, z, z + .08, 'tole', .01) for s in (-1, 1) for z in (.02, 1.05)]; plate([(-.85, 1.15), (.65, 1.15), (.4, 1.45), (-.6, 1.45)], -.6, .6, 'ardG'); bx(-.45, .1, -.515, -.49, .4, .95, 'winO', .003); lathe(-.45, 0, 1.4, [(.13, 0), (.12, .5), (.17, .55), (.17, .62)], 'fonte', 14); [tube([(.5 + 0, s * .32, .2), (3.3, s * .06, 3.55)], .06, 'fonte', 7) for s in (-1, 1)]; [line((.5 + t * 2.8, -.32 + t * .26, .2 + t * 3.35), (.5 + (t + .12) * 2.8, .32 - (t + .12) * .26, .2 + (t + .12) * 3.35), .03, 'fonte', 5) for t in np.arange(.04, .85, .13)]; line((-.5, 0, 1.45), (3.3, 0, 3.55), .022, 'fonte', 5); lathe(.62, -.3, .42, [(0, 0)], 'fonte', 3) if False else None
        with G.at(3.3, -.05, 3.55, rx=pi / 2): lathe(0, 0, -.04, [(.16, 0), (.12, .04), (.16, .08)], 'brass', 20)
        chaine(3.45, 0, 1.75, 3.45, .04); G.add([(3.1, -.35, 1.7), (3.8, -.35, 1.7), (3.8, .35, 1.7), (3.1, .35, 1.7), (3.2, -.24, 1.15), (3.7, -.24, 1.15), (3.7, .24, 1.15), (3.2, .24, 1.15)], [np.array([[4, 5, 1, 0], [5, 6, 2, 1], [6, 7, 3, 2], [7, 4, 0, 3], [7, 6, 5, 4]])], 'tole'); [line((3.45, 0, 1.95), (3.45 + a * .32, b * .32, 1.7), .014, 'fonte', 4) for a in (-1, 1) for b in (-1, 1)]; blobs([(3.45 + R.uniform(-.25, .25), R.uniform(-.25, .25), 1.7 + R.uniform(-.03, .1)) for _ in range(16)], .16, 'charbon')
S['block'] += [(GX_, GY_, 1.05)]
def peniche(x, y, L, bm, z=-1.55):
    with G.at(x, y, z):
        n = 26; T = np.linspace(-1, 1, n); f = lambda t: bm * (1 - abs(t) ** 7) ** .5 * (1 if abs(t) < .98 else .4); V = []
        for t in T: w = max(.12, f(t)); h = .62 + .3 * abs(t) ** 4; V += [(t * L / 2, -w * .86, -.25), (t * L / 2, -w, h), (t * L / 2, w, h), (t * L / 2, w * .86, -.25)]
        G.add(V, [np.array([[4 * i, 4 * i + 4, 4 * i + 5, 4 * i + 1] for i in range(n - 1)] + [[4 * i + 3, 4 * i + 2, 4 * i + 6, 4 * i + 7] for i in range(n - 1)] + [[4 * i + 1, 4 * i + 5, 4 * i + 6, 4 * i + 2] for i in range(n - 1)])], 'coque')
        for s in (-1, 1): tube([(t * L / 2, s * max(.12, f(t)), .64 + .3 * abs(t) ** 4) for t in T], .06, 'woodL', 7)
        bx(-L * .3, L * .16, -bm * .74, bm * .74, .55, .92, 'woodB', .03); C = [(R.uniform(-L * .28, L * .14), R.uniform(-bm * .55, bm * .55)) for _ in range(150)]; blobs([(a, b, .85 + .55 * (1 - (b / bm) ** 2) * (1 - abs((a + L * .07) / (L * .3)) ** 2.5)) for a, b in C], [(q, q * .9, q * .8) for q in NR.uniform(.2, .42, 150)], 'charbon')
        bx(L * .23, L * .38, -bm * .6, bm * .6, .6, 1.55, 'woodR', .04); bx(L * .22, L * .39, -bm * .68, bm * .68, 1.55, 1.64, 'toleV', .03); [bx(L * .27 + q * .75, L * .27 + q * .75 + .42, -bm * .62, -bm * .59, .95, 1.35, 'winO', .003) for q in range(2)]; lathe(L * .26, .2, 1.6, [(.09, 0), (.08, .5), (.12, .55)], 'fonte', 12); lamp_light(L * .3, -bm - .4, 1.3, None, 30, (1, .6, .3), .2)
peniche(5.2, QY - 1.75, 11.5, 1.25)
for a, b in (((3.6, QY + .5), (0.1, QY - .75)), ((8.6, QY + .5), (10.3, QY - .8))): tube([(a[0], a[1], .5), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, -.45), (b[0], b[1], -.72)], .035, 'corde', 7)
tube([(-8.2 + .3 * math.cos(t) * (1 + t * .03), QY + 1.15 + .3 * math.sin(t) * (1 + t * .03), .08 + t * .006) for t in np.linspace(0, 6 * pi, 90)], .035, 'corde', 7)
# ---- charbon, wagonnet, caisses, tonneaux
tas(-13.4, 3.6, 2.2, 1.35, 420, 'charbon', (.16, .36)); S['block'] += [(-13.9, 3.6, 1.6), (-12.6, 3.4, 1.4)]; line((-11.6, 2.6, .05), (-11.95, 3.0, 1.35), .026, 'woodL', 6); box(-11.55, 2.5, .1, .3, .36, .03, 'iron', .01, rx=.5)
with G.at(9.2, .45, 0, rz=.42):
    for sx in (-.62, .62):
        for sy in (-.42, .42):
            with G.at(sx, sy, .27, rx=pi / 2): lathe(0, 0, -.05, [(.24, 0), (.24, .05), (.18, .06), (.18, .1), (0, .1)], 'fonte', 22)
    bx(-.95, .95, -.4, .4, .32, .44, 'fonte', .02); V = [(-.7, -.42, .48), (.7, -.42, .48), (.7, .42, .48), (-.7, .42, .48), (-1.05, -.7, 1.3), (1.05, -.7, 1.3), (1.05, .7, 1.3), (-1.05, .7, 1.3)]; G.add(V, [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [3, 2, 1, 0]])], 'tole'); tube([V[4], V[5], V[6], V[7], V[4]], .045, 'fonte', 6); [ball(x, -.6, .95, .03, 'iron') for x in np.linspace(-.8, .8, 8)]; blobs([(R.uniform(-.85, .85), R.uniform(-.5, .5), 1.26 + R.uniform(-.03, .22)) for _ in range(80)], .27, 'charbon')
S['block'] += [(8.7, .25, .85), (9.7, .7, .85)]
for a in ((-8.6, 4.6, 1.0, .15, 0, 'CIE DU GAZ'), (-7.5, 4.9, .8, -.2, 0, None), (-8.5, 4.65, .75, -.12, 1.0, 'BARON'), (13.2, 3.9, .95, -.2, 0, 'LANTERNES'), (12.2, 4.5, .7, .3, 0, None), (-14.2, -2.6, .85, .4, 0, 'BARON')): caisse(*a); (a[4] == 0) and S['block'].append((a[0], a[1], a[2] * .74))
for x, y in ((7.4, 4.9), (8.15, 4.6), (7.85, 5.35), (-14.6, -3.6)): barrel(x, y); S['block'].append((x, y, .45))
[sack(14.4 + (q % 3) * .5, 3.2 + (q // 3) * .4, 0, .3) for q in range(5)]; S['block'].append((14.9, 3.4, .8))
# ---- les murs de clôture et leurs grilles, à gauche et à droite
for s in (-1, 1):
    with G.at(s * 24.5, 0, 0, rz=-s * pi / 2): masonry(-7.5, 7.3, 0, 2.6, 0, 'brique', .46, .2, .3); bx(-7.6, 7.4, -.3, .3, 2.6, 2.75, 'quai', .04)
# ---- les trois grandes cheminées cerclées, et leurs panaches verts
for k, (x, y, H_, rr) in enumerate(((-7.6, 17.5, 14.2, 1.15), (3.4, 18.5, 15.6, 1.2), (13.6, 18, 12.8, 1.05))):
    lathe(x, y, 0, [(rr * 1.5, 0), (rr * 1.4, 2.5), (rr * .98, H_ * .92), (rr * 1.25, H_ * .94), (rr * 1.28, H_ * .975), (rr * 1.12, H_)], 'brique', 30)
    n = int(H_ / .24)
    for q in range(n):  # rangs de briques
        z = q * .24; t = z / (H_ * .92); r_ = rr * (1.4 - .42 * t)
        if z > H_ * .9 or z < 5: continue
        m = 18; a0 = (q % 2) * pi / m; boxes([(x + r_ * math.cos(a0 + 2 * pi * j / m), y + r_ * math.sin(a0 + 2 * pi * j / m), z + .12) for j in range(m) if math.sin(a0 + 2 * pi * j / m) < .25], (.17, 2 * pi * r_ / m - .02, .215), 'brique', .02, rz=np.array([a0 + 2 * pi * j / m for j in range(m) if math.sin(a0 + 2 * pi * j / m) < .25]))
    for q in range(5): z = H_ * (.42 + q * .115); r_ = rr * (1.4 - .42 * z / (H_ * .92)); lathe(x, y, z, [(r_ + .1, 0), (r_ + .1, .16)], 'fonte', 30, cap=False)
    lathe(x, y, H_ - .05, [(rr * .9, 0), (rr * .9, .1)], 'fondN', 24); lamp_light(x, y, H_ + .7, None, 260, (.4, 1, .6), .6)
    rg = random.Random(k + 5)
    for q in range(34):  # panache : la colonne monte bien ronde, puis s'étire et se dissout sous le vent
        t = q / 33; px = x + t ** 1.7 * 11 + .3 * math.sin(q * 1.1 + k); pz = H_ + .2 + 7.0 * t ** .8; r_ = rr * .8 + t * 2.1
        puff(px, y + rg.uniform(-.2, .2), pz, r_)
        for j in range(5): a, e = rg.uniform(0, 2 * pi), rg.uniform(-.9, 1.2); d = r_ * rg.uniform(.6, 1.05); puff(px + d * math.cos(a) * math.cos(e), y + d * math.sin(a) * .5, pz + d * math.sin(e) * .9, r_ * rg.uniform(.35, .65))
    S['pts']['fum%d' % k] = [x + 1.2, y - .6, H_ + 2.4]
# ---- les gazomètres et leurs cages de fonte
for x, y, r_, h in ((-27, 15, 6.6, 9.0), (28.5, 16, 6.8, 9.6)):
    cyl(x, y, 0, r_, h * .72, 'toleV', 56); [lathe(x, y, z, [(r_ + .02, 0), (r_ + .1, .08), (r_ + .02, .16)], 'fonte', 56, cap=False) for z in np.arange(1.2, h * .72, 1.3)]; lathe(x, y, h * .72, [(r_, 0), (r_ * .7, .7), (r_ * .3, 1.05), (0, 1.1)], 'toleV', 56)
    A = np.linspace(0, 2 * pi, 15)[:-1]; C = [(x + (r_ + .7) * math.cos(a), y + (r_ + .7) * math.sin(a)) for a in A]; [lathe(a, b, 0, [(.3, 0), (.2, .3), (.17, h + 2.4), (.28, h + 2.6)], 'fonte', 10) for a, b in C]
    for z in (h * .42, h * .8, h + 2.4): tube([(x + (r_ + .7) * math.cos(a), y + (r_ + .7) * math.sin(a), z) for a in np.linspace(0, 2 * pi, 57)], .13, 'fonte', 6)
    for i in range(14): a, b = C[i], C[(i + 1) % 14]; [line((a[0], a[1], z0), (b[0], b[1], z1), .045, 'fonte', 4) for z0, z1 in ((h * .42, h * .8), (h * .8, h * .42), (h * .8, h + 2.4), (h + 2.4, h * .8))]
city(-130, 130, 44, 110, 0, 4.6, None, 51, .5, 1.05)
S['walk'] += [[(-15.2, QY + .8, 0), (15.2, QY + .8, 0), (15.2, 5.4, 0), (-15.2, 5.4, 0)]]
S['pts'].update(start=[0, -3.0, 0], ballon=[-6.2, -2.2, 0], porte=[0, 5.3, 0]); S['exits'].update(repaire=[0, 5.7, 1.4])
go('usine', dict(pos=(0, -29, 12.2), look=(0, 4.0, 5.2), fov=42), ['L0', 'L1', 'L2'], fog=('#34407c', 44, 170, .5, 0))
