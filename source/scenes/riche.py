# matières enrichies : mêmes noms que la palette d'origine, donc utilisables par toutes les scènes sans toucher à leurs plans
import os
from kit import *
import kit, lib
def _mk(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; MATS[name] = m; nt = m.node_tree; return m, nt.nodes, nt.links, nt.nodes['Principled BSDF']
def _noise(N, L, vec, scale, det=8, rough=.62, dist=0):
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = det; n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist; L.new(vec, n.inputs['Vector']); return n.outputs['Fac']
def _rg(N, L, v, a, b, c=0., d=1., smooth=True):
    r = N.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP' if smooth else 'LINEAR'; r.inputs[1].default_value = a; r.inputs[2].default_value = b; r.inputs[3].default_value = c; r.inputs[4].default_value = d; L.new(v, r.inputs[0]); return r.outputs[0]
def _mix(N, L, f, a, b, mode='MIX'):
    m = N.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = mode
    if isinstance(f, (int, float)): m.inputs[0].default_value = f
    else: L.new(f, m.inputs[0])
    for i, v in ((6, a), (7, b)):
        if isinstance(v, (tuple, str)): m.inputs[i].default_value = rgb(v)
        else: L.new(v, m.inputs[i])
    return m.outputs[2]
def _op(N, L, op, a, b):
    m = N.new('ShaderNodeMath'); m.operation = op
    for i, v in ((0, a), (1, b)):
        if isinstance(v, (int, float)): m.inputs[i].default_value = v
        else: L.new(v, m.inputs[i])
    return m.outputs[0]
def _bump(N, L, P, hs):
    prev = None
    for h, st, di in hs:
        b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = st; b.inputs['Distance'].default_value = di; L.new(h, b.inputs['Height'])
        if prev: L.new(prev, b.inputs['Normal'])
        prev = b.outputs[0]
    L.new(prev, P.inputs['Normal'])
def _iles(N, L, geo, col, var, hue):
    h = N.new('ShaderNodeHueSaturation'); L.new(col, h.inputs['Color']); rp = geo.outputs['Random Per Island']; L.new(_rg(N, L, rp, 0, 1, 1-var, 1+var, False), h.inputs['Value'])
    w = N.new('ShaderNodeTexWhiteNoise'); w.noise_dimensions = '1D'; L.new(rp, w.inputs['W']); L.new(_rg(N, L, w.outputs[0], 0, 1, .5-hue, .5+hue, False), h.inputs['Hue']); s = N.new('ShaderNodeSeparateColor'); L.new(w.outputs[1], s.inputs[0]); L.new(_rg(N, L, s.outputs[1], 0, 1, .7, 1.25, False), h.inputs['Saturation']); return h.outputs[0]
def _ao(N, dist, inside=False, s=3):
    a = N.new('ShaderNodeAmbientOcclusion'); a.samples = s; a.inside = inside; a.only_local = False; a.inputs['Distance'].default_value = dist; return a.outputs['AO']

def pierre(name, a, b, c, usure, crasse, mousse='#4c5a2c', var=.2, hue=.03, sc=1.5, humide=.0, mq=.6):
    m, N, L, P = _mk(name); geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; sx = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sx.inputs[0]); haut = sx.outputs[2]
    n1 = _noise(N, L, pos, sc, 9, .65, .4); n2 = _noise(N, L, pos, sc*4.3, 8, .7); n3 = _noise(N, L, pos, sc*19, 6, .7); n4 = _noise(N, L, pos, .37, 7, .65)
    col = _mix(N, L, _rg(N, L, n1, .34, .68), a, b); col = _mix(N, L, _rg(N, L, n2, .46, .72, 0, .75), col, c); col = _iles(N, L, geo, col, var, hue)
    # veines et fissures
    v = N.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = sc*.95; ad = N.new('ShaderNodeVectorMath'); ad.operation = 'ADD'; nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = sc*2.6; nz.inputs['Detail'].default_value = 5; L.new(pos, nz.inputs['Vector']); L.new(pos, ad.inputs[0]); sc2 = N.new('ShaderNodeVectorMath'); sc2.operation = 'SCALE'; sc2.inputs['Scale'].default_value = .55; L.new(nz.outputs['Color'], sc2.inputs[0]); L.new(sc2.outputs[0], ad.inputs[1]); L.new(ad.outputs[0], v.inputs['Vector'])
    fis = _op(N, L, 'MULTIPLY', _rg(N, L, v.outputs['Distance'], .0, .022, 1, 0), _rg(N, L, n1, .5, .62)); col = _mix(N, L, _op(N, L, 'MULTIPLY', fis, .7), col, '#1d1a17')
    # petits trous
    p = N.new('ShaderNodeTexVoronoi'); p.inputs['Scale'].default_value = sc*15; L.new(pos, p.inputs['Vector']); trou = _op(N, L, 'MULTIPLY', _rg(N, L, p.outputs['Distance'], .1, .3, 1, 0), _rg(N, L, n2, .5, .62)); col = _mix(N, L, _op(N, L, 'MULTIPLY', trou, .5), col, '#2a2621')
    # arêtes claires, usées ; creux encrassés et moussus
    ar = _rg(N, L, _ao(N, .055, True), .55, .95, 1, 0); col = _mix(N, L, _op(N, L, 'MULTIPLY', ar, _rg(N, L, n3, .36, .6, .15, .8)), col, usure)
    cr = _rg(N, L, _ao(N, .16), .35, .95, 1, 0); col = _mix(N, L, _op(N, L, 'MULTIPLY', cr, .75), col, crasse); col = _mix(N, L, _rg(N, L, n4, .5, .66, 0, .5), col, crasse)
    mo = _op(N, L, 'MULTIPLY', _op(N, L, 'ADD', cr, _rg(N, L, haut, .3, .95, 0, .14)), _rg(N, L, n4, .52, .64)); col = _mix(N, L, _op(N, L, 'MULTIPLY', mo, mq), col, mousse)
    ru = _rg(N, L, n2, .3, .7, .62, .9)
    if humide: hu = _op(N, L, 'MULTIPLY', _rg(N, L, _noise(N, L, pos, .23, 5, .6), .43, .62), _rg(N, L, haut, .6, .95)); col = _mix(N, L, _op(N, L, 'MULTIPLY', hu, humide), col, '#17171c'); mx = N.new('ShaderNodeMix'); L.new(_op(N, L, 'MULTIPLY', hu, .9), mx.inputs[0]); L.new(ru, mx.inputs[2]); mx.inputs[3].default_value = .2; ru = mx.outputs[0]
    L.new(col, P.inputs['Base Color']); L.new(ru, P.inputs['Roughness']); P.inputs['Specular IOR Level'].default_value = .42
    _bump(N, L, P, [(n1, .35, .05), (n2, .5, .03), (n3, .35, .012), (_op(N, L, 'SUBTRACT', 1, _op(N, L, 'MAXIMUM', fis, trou)), .8, .02)])
def bois(name, a, b, c, sc=1., var=.28, peint=None, ru=.62, us=.4, ec=0):
    m, N, L, P = _mk(name); geo = N.new('ShaderNodeNewGeometry'); uv = N.new('ShaderNodeUVMap'); vm = N.new('ShaderNodeVectorMath'); vm.operation = 'MULTIPLY_ADD'; vm.inputs[1].default_value = (7*sc, .75*sc, 1); L.new(uv.outputs[0], vm.inputs[0]); k = _op(N, L, 'MULTIPLY', geo.outputs['Random Per Island'], 41); cx = N.new('ShaderNodeCombineXYZ'); [L.new(k, cx.inputs[i]) for i in (0, 1, 2)]; L.new(cx.outputs[0], vm.inputs[2]); u = vm.outputs[0]
    g1 = _noise(N, L, u, 1.6, 9, .68, 1.1); w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 1.3; w.inputs['Distortion'].default_value = 7; w.inputs['Detail'].default_value = 5; w.inputs['Detail Scale'].default_value = 1.1; L.new(u, w.inputs['Vector']); g2 = w.outputs['Fac']; g3 = _noise(N, L, u, 9, 6, .7)
    col = _mix(N, L, _rg(N, L, g1, .32, .7), a, b); col = _mix(N, L, _rg(N, L, g2, .55, .95, 0, .55), col, c); col = _mix(N, L, _rg(N, L, g3, .5, .7, 0, .45), col, c)
    if peint: e = _rg(N, L, _op(N, L, 'ADD', _op(N, L, 'MULTIPLY', _noise(N, L, geo.outputs['Position'], 5, 8, .7), .8), _op(N, L, 'MULTIPLY', g3, .35)), .56+ec, .66+ec); pc = _mix(N, L, _rg(N, L, g1, .3, .7), peint[0], peint[1]); col = _mix(N, L, _op(N, L, 'MULTIPLY', e, .8), pc, col)
    col = _iles(N, L, geo, col, var, .02); col = _mix(N, L, _op(N, L, 'MULTIPLY', _rg(N, L, _ao(N, .05, True), .55, .95, 1, 0), us), col, '#c9a77a'); col = _mix(N, L, _rg(N, L, _ao(N, .14), .3, .95, .75, 0), col, '#1c130c')
    L.new(col, P.inputs['Base Color']); L.new(_rg(N, L, g1, .3, .7, ru-.14, ru+.12), P.inputs['Roughness']); P.inputs['Specular IOR Level'].default_value = .4; _bump(N, L, P, [(g1, .3, .02), (g2, .22, .015), (g3, .35, .008)])
def enduit(name, a, b, tache):
    m, N, L, P = _mk(name); geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.2, 2.2, .22); L.new(pos, mp.inputs['Vector'])
    n1 = _noise(N, L, pos, .9, 9, .65, .3); n2 = _noise(N, L, pos, 7, 8, .7); n3 = _noise(N, L, pos, 38, 4, .6); co = _noise(N, L, mp.outputs[0], 1.3, 8, .66)
    col = _mix(N, L, _rg(N, L, n1, .3, .7), a, b); col = _mix(N, L, _rg(N, L, n2, .52, .74, 0, .35), col, tache); col = _mix(N, L, _rg(N, L, co, .52, .72, 0, .6), col, tache)
    pl = _rg(N, L, _op(N, L, 'ADD', _op(N, L, 'MULTIPLY', n1, .7), _op(N, L, 'MULTIPLY', n2, .3)), .60, .615); col = _mix(N, L, _op(N, L, 'MULTIPLY', pl, .55), col, '#8a6a50'); col = _mix(N, L, _rg(N, L, _ao(N, .45), .25, .9, .72, 0), col, '#3b2f28')
    L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = .88; P.inputs['Specular IOR Level'].default_value = .25; _bump(N, L, P, [(n1, .3, .05), (n2, .4, .02), (_op(N, L, 'SUBTRACT', 1, pl), .7, .02), (n3, .25, .006)])
def feuille(name, cols, var=.45, hue=.05, tr=.42):
    m, N, L, P = _mk(name); geo = N.new('ShaderNodeNewGeometry'); n = _noise(N, L, geo.outputs['Position'], .75, 3); col = _mix(N, L, _rg(N, L, n, .35, .65), cols[0], cols[1]); w = N.new('ShaderNodeTexWhiteNoise'); w.noise_dimensions = '1D'; L.new(geo.outputs['Random Per Island'], w.inputs['W']); col = _mix(N, L, _rg(N, L, w.outputs[0], .55, 1, 0, .85), col, cols[2]); col = _iles(N, L, geo, col, var, hue)
    L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = .5; P.inputs['Specular IOR Level'].default_value = .35; t = N.new('ShaderNodeBsdfTranslucent'); L.new(col, t.inputs['Color']); mx = N.new('ShaderNodeMixShader'); mx.inputs[0].default_value = tr; o = N['Material Output']; L.new(P.outputs[0], mx.inputs[1]); L.new(t.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], o.inputs[0])
def ecorce(name):
    m, N, L, P = _mk(name); geo = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .22); L.new(geo.outputs['Position'], mp.inputs['Vector']); v = N.new('ShaderNodeTexVoronoi'); v.feature = 'DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value = 13; ad = N.new('ShaderNodeVectorMath'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 6; L.new(mp.outputs[0], nz.inputs['Vector']); s2 = N.new('ShaderNodeVectorMath'); s2.operation = 'SCALE'; s2.inputs['Scale'].default_value = .12; L.new(nz.outputs['Color'], s2.inputs[0]); L.new(mp.outputs[0], ad.inputs[0]); L.new(s2.outputs[0], ad.inputs[1]); L.new(ad.outputs[0], v.inputs['Vector'])
    r = _rg(N, L, v.outputs['Distance'], 0, .22); n = _noise(N, L, mp.outputs[0], 22, 7, .7); col = _mix(N, L, r, '#241a13', '#7d6750'); col = _mix(N, L, _rg(N, L, n, .4, .7, 0, .6), col, '#4d3d2f'); col = _mix(N, L, _rg(N, L, _noise(N, L, geo.outputs['Position'], 1.3, 6), .52, .64, 0, .5), col, '#5a6636'); L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = .9; _bump(N, L, P, [(r, .9, .04), (n, .5, .012)])
def eau(name, col='#0a2230'):
    m, N, L, P = _mk(name); P.inputs['Base Color'].default_value = rgb(col); P.inputs['Roughness'].default_value = .045; P.inputs['Specular IOR Level'].default_value = .9; geo = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.45, 1.5, 1); mp.inputs['Rotation'].default_value = (0, 0, .12); L.new(geo.outputs['Position'], mp.inputs['Vector']); _bump(N, L, P, [(_noise(N, L, mp.outputs[0], .8, 3, .5, .8), .4, .22), (_noise(N, L, mp.outputs[0], 3.1, 4, .6, 1.2), .36, .06), (_noise(N, L, mp.outputs[0], 11, 3, .6, .8), .16, .02)])
def vitre(name, a, b, k, var):
    # fenêtre habitée : rideaux plissés, lumière plus forte vers le bas de la pièce, meneaux d'ombre
    m, N, L, P = _mk(name); N.remove(P); geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .06); L.new(pos, mp.inputs['Vector']); pli = _noise(N, L, mp.outputs[0], 11, 3, .5); gr = _noise(N, L, pos, 1.1, 3); rp = geo.outputs['Random Per Island']
    col = _mix(N, L, _rg(N, L, gr, .32, .68), a, b); f = _op(N, L, 'MULTIPLY', _rg(N, L, pli, .36, .66, .55, 1.25), _rg(N, L, gr, .3, .7, .6, 1.35)); f = _op(N, L, 'MULTIPLY', f, _rg(N, L, rp, 0, 1, k*(1-var), k*(1+var), False)); e = N.new('ShaderNodeEmission'); L.new(col, e.inputs[0]); L.new(f, e.inputs[1]); L.new(e.outputs[0], N['Material Output'].inputs[0])

def lampes():
    # la flamme du gaz : dorée, sans virer au vert une fois à l'écran
    Glow('lampG', '#ff8f3a', .8, .05, '#ffab62'); kit._sans_ombre('lampG', .78); Glow('flammeG', '#ff8420', 10, .08, '#ffb25c'); kit._sans_ombre('flammeG'); MATS_ = dict(MATS); g0 = kit._sans_ombre
    kit._sans_ombre = lambda nom, voile=0.: None if nom in ('lampG', 'flammeG') else g0(nom, voile)
    try: kit.lampmat()
    finally: kit._sans_ombre = g0
_std = lib.std
def std():
    pierre('stone', '#b5a48a', '#8a7a66', '#cbbca2', '#ded0b4', '#4a4238', var=.17, sc=1.7)
    pierre('stoneD', '#857b6e', '#57514a', '#9c9284', '#b9ae9b', '#2f2b26', var=.24, sc=1.9, humide=.55)
    pierre('lime', '#d2c19c', '#ab9673', '#e2d5b6', '#efe5ca', '#6f624e', var=.1, sc=1.2, mq=.25)
    bois('wood', '#6b4328', '#3f2616', '#24140a'); bois('woodL', '#a9784a', '#74492a', '#4b2c16')
    for n, a, b in (('woodR', '#8d2f25', '#5c1a18'), ('woodG', '#2f6a55', '#1c4438'), ('woodB', '#2e5c86', '#1b3a5c'), ('woodP', '#6d4f86', '#453058')): bois(n, '#7a5636', '#4c3320', '#2c1c10', peint=(a, b), var=.14, ru=.52)
    enduit('plasterA', '#e6cfa0', '#cfae78', '#96704a'); enduit('plasterB', '#d99f7c', '#b9785a', '#74483a'); enduit('plasterC', '#b9c2ad', '#8fa08e', '#5f6858'); enduit('plasterD', '#e8ddc6', '#cbb994', '#87765a'); enduit('plasterE', '#9db3c4', '#7690a3', '#495b68')
    feuille('leaf', ('#7fa644', '#33632e', '#b0b548')); feuille('leafA', ('#e08a2c', '#a23a22', '#efbe48'), hue=.03); feuille('ivy', ('#4a8040', '#214a2a', '#6f9444'), tr=.3); ecorce('bark'); vitre('win', '#ffb655', '#ff8226', 2.1, .5); vitre('winS', '#ffc06a', '#f0782a', 1.9, .3)
    _std()
_boxes = lib.boxes
_K = 6
def _patron():
    # cube quadrillé : chaque pierre a une vraie surface, bosselée et ébréchée
    V = []; F = []; t = np.linspace(-1, 1, _K)
    for ax in range(3):
        a, b = [(1, 2), (2, 0), (0, 1)][ax]
        for s in (-1, 1):
            o = len(V)
            for i in range(_K):
                for j in range(_K): p = [0, 0, 0]; p[ax] = s; p[a] = t[i]; p[b] = t[j]; V.append(p)
            for i in range(_K-1):
                for j in range(_K-1): q = [o+i*_K+j, o+(i+1)*_K+j, o+(i+1)*_K+j+1, o+i*_K+j+1]; F.append(q if s > 0 else q[::-1])
    return np.array(V, float), np.array(F)
_PV, _PF = _patron()
RN = np.random.default_rng(5)
def boxes(C, S, mat, b=.02, rx=0, ry=0, rz=0):
    C = np.atleast_2d(np.asarray(C, float)); n = len(C)
    if n >= 8 and os.environ.get('LOIN') and G.xf(C.mean(0)[None])[0][1] > float(os.environ['LOIN']): return _boxes(C, S, mat, 0, rx, ry, rz)  # au loin : pas d'arêtes arrondies, invisibles à cette distance
    if mat not in ('stone', 'stoneD') or n < 8 or G.xf(C[:1])[0][1] > float(os.environ.get('YP', 16)): return _boxes(C, S, mat, b, rx, ry, rz)
    S = np.broadcast_to(np.atleast_2d(np.asarray(S, float)), (n, 3))/2; P = _PV[None]*S[:, None, :]; r = np.minimum(np.maximum(b, .03)*RN.uniform(.8, 2.0, n), S.min(1)*.75)[:, None, None]
    core = np.clip(P, -(S[:, None]-r), S[:, None]-r); d = P-core; ln = np.linalg.norm(d, axis=2, keepdims=True); Nn = d/np.maximum(ln, 1e-9); Q = core+Nn*r*(ln > 1e-9)
    ph = RN.uniform(0, 6.3, (n, 1, 4)); fr = RN.uniform(2.5, 6.5, (n, 1, 4)); am = np.minimum(.011, S.min(1)*.16)[:, None]; dz = am*(np.sin(Q[..., 0]*fr[..., 0]+Q[..., 1]*fr[..., 1]+ph[..., 0])+.7*np.sin(Q[..., 1]*fr[..., 2]*1.7-Q[..., 2]*fr[..., 1]*2+ph[..., 1])+.6*np.sin(Q[..., 2]*fr[..., 3]*1.6+Q[..., 0]*fr[..., 2]*2.1+ph[..., 2])); Q = Q+Nn*dz[..., None]
    for _ in range(2):  # coins ébréchés
        c = np.sign(RN.uniform(-1, 1, (n, 3)))*S; nn = np.sign(c)*RN.uniform(.25, 1, (n, 3)); nn /= np.linalg.norm(nn, axis=1)[:, None]; h = (c*nn).sum(1)-RN.uniform(-.03, 1, n).clip(0)**4*np.minimum(.085, S.max(1)*.22)-r[:, 0, 0]*.6; e = np.maximum((Q*nn[:, None]).sum(2)-h[:, None], 0); Q = Q-e[..., None]*nn[:, None]
    Rm = np.broadcast_to(rotm(rx, ry, rz), (n, 3, 3)); V = np.einsum('nij,nkj->nki', Rm, Q)+C[:, None]; G.add(V.reshape(-1, 3), [(_PF[None]+np.arange(n)[:, None, None]*len(_PV)).reshape(-1, 4)], mat, True)
lib.boxes = kit.boxes = boxes
_leaves = kit.leaves
def leaves(C, size, mat, flat=.0):
    """feuilles à six pointes, pliées le long de la nervure"""
    C = np.atleast_2d(C); n = len(C)
    if not n: return
    T = np.array([(-.5, 0, 0), (-.18, -.3, .1), (.2, -.24, .08), (.55, 0, -.06), (.2, .24, .08), (-.18, .3, .1)]); S = size*RN.uniform(.6, 1.3, n); Rm = rotm(RN.uniform(-1, 1, n)*(1-flat)+.2*(1-flat), RN.uniform(-1, 1, n)*(1-flat), RN.uniform(0, 6.3, n)); V = np.einsum('nij,kj->nki', Rm, T)*S[:, None, None]+C[:, None, :]; i = np.arange(n)[:, None]*6; G.add(V.reshape(-1, 3), [np.concatenate([i+[0, 1, 2, 3], i+[0, 3, 4, 5]])], mat)
kit.leaves = leaves
_NF = 0
def tree(x, y, z=0, h=5, r=1.9, mat='leaf', n=9000, seed=1, ring_=True):
    """même tronc, même place ; houppier en masses étagées et irrégulières, branches visibles entre les feuilles"""
    rr = random.Random(seed); P = [(x, y, z)]
    for k in range(1, 7): P.append((x+rr.uniform(-.12, .12)*k*.6, y+rr.uniform(-.1, .1)*k*.5, z+h*.62*k/6))
    tube(P, np.linspace(.29, .15, 7), 'bark', 18); top = np.array(P[-1])
    for k in range(6): a = k*1.05+rr.random()*.5; tube([(x+math.cos(a)*.1, y+math.sin(a)*.1, z+.42), (x+math.cos(a)*.3, y+math.sin(a)*.3, z+.1), (x+math.cos(a)*.62, y+math.sin(a)*.62, z-.06)], [.13, .1, .04], 'bark', 9)
    C = []
    for k in range(38):
        a = k*2.4+rr.uniform(-.5, .5); u = (k+.5)/38; t = math.sqrt(max(0, 1-(2*u-1)**2))*rr.uniform(.45, 1.12)*(1+.22*math.sin(a*2+1)); e = top+(math.cos(a)*r*t*.92, math.sin(a)*r*t*.92, (u-.2)*h*.5+rr.uniform(-.25, .25)); C.append((e, rr.uniform(.2, .5)*r*(.75+.4*t)))
        if k % 2 == 0: s_ = np.array(P[rr.choice([4, 5, 6])]); q = (s_+e)/2+(rr.uniform(-.15, .15), rr.uniform(-.15, .15), .25); tube([s_, q, e], [.075, .045, .015], 'bark', 7); [tube([q, q+(np.array(e)-q)*.5+(rr.uniform(-.3, .3), rr.uniform(-.3, .3), rr.uniform(0, .3)), np.array(e)+(rr.uniform(-.5, .5), rr.uniform(-.5, .5), rr.uniform(0, .4))], [.03, .02, .008], 'bark', 5) for _ in range(2)]
    global _NF; mf = 3. if y < 4.5 else 1.35; mf *= .55 if _NF > 200000 else 1.; N_ = int(n*mf*float(os.environ.get('FEU', 1))); _NF += N_;  tot = sum(c[1]**2 for c in C)
    for e, q in C: k = int(N_*q*q/tot); d = RN.normal(0, 1, (k, 3)); d /= np.linalg.norm(d, axis=1)[:, None]; leaves(e+d*(q*RN.uniform(.15, 1.3, k)**.55)[:, None]*(1, 1, .72), .125, mat)
    if ring_:
        an = np.arange(0, 2*pi, .34); boxes(np.stack([x+.85*np.cos(an), y+.85*np.sin(an), np.full(len(an), z+.06)], 1), (.2, .28, .2), 'stone', .03, rz=an); lathe(x, y, z-.06, [(.8, 0), (.8, .1)], 'dirtG', 20)
def tombees(x, y, r, n, z=.012, mat='leafA', size=.14):
    a = RN.uniform(0, 6.3, n); d = r*RN.uniform(0, 1, n)**.75; leaves(np.stack([x+d*np.cos(a), y+d*np.sin(a), np.full(n, z)+RN.uniform(0, .03, n)], 1), size, mat, .88)
def touffes(P, k=26, h=.13, mat='leaf'):
    # brins d'herbe entre les pierres
    for (x, y, z) in P:
        n = k; a = RN.uniform(0, 6.3, n); d = RN.uniform(0, .1, n); hh = h*RN.uniform(.5, 1.4, n); p = np.stack([x+d*np.cos(a), y+d*np.sin(a), np.full(n, z)], 1); w = np.stack([-np.sin(a), np.cos(a), 0*a], 1)*.012; t = p+np.stack([np.cos(a)*hh*.5, np.sin(a)*hh*.5, hh], 1); i = np.arange(n)[:, None]*3; G.add(np.stack([p-w, p+w, t], 1).reshape(-1, 3), [i+[0, 1, 2]], mat)

# ---- pour toutes les scènes : les autres matières reçoivent aussi creux encrassés et arêtes usées
_M0 = lib.M
def M(name, *a, **k):
    neuf = name not in MATS; r = _M0(name, *a, **k)
    if not neuf or k.get('emit') or k.get('metal', 0) > .3 or name in SANS_CREUX: return r
    nt = MATS[name].node_tree if not isinstance(MATS[name], str) else None; N, L = nt.nodes, nt.links; P = N.get('Principled BSDF')
    if not P or not P.inputs['Base Color'].links: return r
    src = P.inputs['Base Color'].links[0].from_socket; geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']
    h = N.new('ShaderNodeHueSaturation'); h.inputs['Saturation'].default_value = .92; h.inputs['Value'].default_value = .36; L.new(src, h.inputs['Color'])
    n = _noise(N, L, pos, 5.5, 7, .68); cr = _rg(N, L, _ao(N, .15, False, 2), .35, .95, 1, 0); col = _mix(N, L, _op(N, L, 'MULTIPLY', cr, .68), src, h.outputs[0]); col = _mix(N, L, _rg(N, L, n, .52, .74, 0, .28), col, h.outputs[0])
    c2 = N.new('ShaderNodeHueSaturation'); c2.inputs['Saturation'].default_value = .85; c2.inputs['Value'].default_value = 1.38; L.new(src, c2.inputs['Color']); ar = _rg(N, L, _ao(N, .045, True, 2), .55, .95, 1, 0)
    col = _mix(N, L, _op(N, L, 'MULTIPLY', ar, _rg(N, L, n, .3, .6, .15, .6)), col, c2.outputs[0]); L.new(col, P.inputs['Base Color']); return r
SANS_CREUX = {'joint', 'fond', 'ciel'}
lib.M = kit.M = M; kit.tree = tree; lampmat = lampes; kit_lamp0 = kit.lamppost
def lamppost(x, y, z=0, h=3.1, name=None, energy=220, *a, **k): return kit_lamp0(x, y, z, h, name, energy*1.3, *a, **k)
_tree0 = tree
def tree(x, y, z=0, h=5, r=1.9, mat='leaf', n=9000, seed=1, ring_=True):
    _tree0(x, y, z, h, r, mat, n, seed, ring_)
    if mat == 'leafA' and h > 3: tombees(x, y, r*1.35, 230, z+.012)
kit.tree = tree
