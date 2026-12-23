import bpy, math, random, json, os, sys, time
import numpy as np
from mathutils import Matrix, Vector
from contextlib import contextmanager
R = random.Random(7)
NR = np.random.default_rng(7)
pi = math.pi
HERE = os.path.dirname(os.path.abspath(__file__))

def reset(seed=7):
    global R, NR
    R.seed(seed); NR = np.random.default_rng(seed)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    G.reset(); MATS.clear()

# ------------------------------------------------------------------ materials
MATS = {}
def rgb(h):
    if isinstance(h, str):
        h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
        return tuple(((x/12.92) if x <= .04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
    return tuple(h)+(1,) if len(h) == 3 else tuple(h)

def M(name, a, b=None, rough=.8, scale=2.0, bump=.25, var=.35, hue=.04, metal=0, detail=6, bscale=None,
      dirt=None, streak=False, spec=.4, sub=0, coat=0, emit=0, grain=None):
    """Generic hand painted material : two tone noise + per stone variation + bump"""
    if name in MATS: return name
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    P = N['Principled BSDF']
    P.inputs['Roughness'].default_value = rough
    P.inputs['Metallic'].default_value = metal
    P.inputs['Specular IOR Level'].default_value = spec
    if coat: P.inputs['Coat Weight'].default_value = coat
    geo = N.new('ShaderNodeNewGeometry')
    mp = N.new('ShaderNodeMapping'); L.new(geo.outputs['Position'], mp.inputs['Vector'])
    if streak: mp.inputs['Scale'].default_value = (1, 1, .16)
    if grain:  # wood : use uv stretched
        uv = N.new('ShaderNodeUVMap'); L.new(uv.outputs[0], mp.inputs['Vector']); mp.inputs['Scale'].default_value = (*grain, 1)
        isl = N.new('ShaderNodeVectorMath'); isl.operation = 'MULTIPLY_ADD'
        L.new(uv.outputs[0], isl.inputs[0]); isl.inputs[1].default_value = (1, 1, 1)
        cx = N.new('ShaderNodeCombineXYZ'); mm = N.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = 37
        L.new(geo.outputs['Random Per Island'], mm.inputs[0]); L.new(mm.outputs[0], cx.inputs[0]); L.new(mm.outputs[0], cx.inputs[1])
        L.new(cx.outputs[0], isl.inputs[2]); L.new(isl.outputs[0], mp.inputs['Vector'])
    n1 = N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = scale; n1.inputs['Detail'].default_value = detail
    n1.inputs['Roughness'].default_value = .62
    L.new(mp.outputs[0], n1.inputs['Vector'])
    cr = N.new('ShaderNodeMapRange'); cr.inputs[1].default_value = .32; cr.inputs[2].default_value = .68
    L.new(n1.outputs['Fac'], cr.inputs[0])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    ca, cb = rgb(a), rgb(b if b else a)
    mix.inputs[6].default_value = ca; mix.inputs[7].default_value = cb
    L.new(cr.outputs[0], mix.inputs[0])
    hsv = N.new('ShaderNodeHueSaturation'); L.new(mix.outputs[2], hsv.inputs['Color'])
    mr = N.new('ShaderNodeMapRange'); mr.inputs[3].default_value = 1-var; mr.inputs[4].default_value = 1+var
    L.new(geo.outputs['Random Per Island'], mr.inputs[0]); L.new(mr.outputs[0], hsv.inputs['Value'])
    wn = N.new('ShaderNodeTexWhiteNoise'); wn.noise_dimensions = '1D'; L.new(geo.outputs['Random Per Island'], wn.inputs['W'])
    mh = N.new('ShaderNodeMapRange'); mh.inputs[3].default_value = .5-hue; mh.inputs[4].default_value = .5+hue
    L.new(wn.outputs[0], mh.inputs[0]); L.new(mh.outputs[0], hsv.inputs['Hue'])
    out = hsv.outputs[0]
    if dirt:  # (color, scale, amount) big patches
        n2 = N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = dirt[1]; n2.inputs['Detail'].default_value = 8
        n2.inputs['Roughness'].default_value = .7
        L.new(geo.outputs['Position'], n2.inputs['Vector'])
        r2 = N.new('ShaderNodeMapRange'); r2.inputs[1].default_value = .62-dirt[2]*.3; r2.inputs[2].default_value = .72-dirt[2]*.1
        r2.inputs[4].default_value = .85
        L.new(n2.outputs[0], r2.inputs[0])
        m2 = N.new('ShaderNodeMix'); m2.data_type = 'RGBA'; m2.inputs[7].default_value = rgb(dirt[0])
        L.new(r2.outputs[0], m2.inputs[0]); L.new(out, m2.inputs[6]); out = m2.outputs[2]
    L.new(out, P.inputs['Base Color'])
    if emit: L.new(out, P.inputs['Emission Color']); P.inputs['Emission Strength'].default_value = emit
    if bump:
        n3 = N.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value = bscale or scale*4; n3.inputs['Detail'].default_value = 5
        L.new(mp.outputs[0], n3.inputs['Vector'])
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .04
        L.new(n3.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], P.inputs['Normal'])
    MATS[name] = m
    return name

def Glow(name, col, strength, var=.6, col2=None):
    if name in MATS: return name
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links; N.clear()
    o = N.new('ShaderNodeOutputMaterial'); e = N.new('ShaderNodeEmission')
    geo = N.new('ShaderNodeNewGeometry')
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.7; n.inputs['Detail'].default_value = 3
    L.new(geo.outputs['Position'], n.inputs['Vector'])
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'; mix.inputs[6].default_value = rgb(col); mix.inputs[7].default_value = rgb(col2 or col)
    r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = .35; r.inputs[2].default_value = .65; L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], mix.inputs[0])
    mr = N.new('ShaderNodeMapRange'); mr.inputs[3].default_value = strength*(1-var); mr.inputs[4].default_value = strength*(1+var)
    L.new(geo.outputs['Random Per Island'], mr.inputs[0]); L.new(mr.outputs[0], e.inputs[1])
    L.new(mix.outputs[2], e.inputs[0]); L.new(e.outputs[0], o.inputs[0]); MATS[name] = m
    return name

def Water(name, col, rough=.06, scale=1.6, bump=.35):
    if name in MATS: return name
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links; P = N['Principled BSDF']
    P.inputs['Base Color'].default_value = rgb(col); P.inputs['Roughness'].default_value = rough; P.inputs['Specular IOR Level'].default_value = .8
    geo = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (.6, 1.6, 1)
    L.new(geo.outputs['Position'], mp.inputs['Vector'])
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 4; n.inputs['Distortion'].default_value = .6
    L.new(mp.outputs[0], n.inputs['Vector'])
    b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = .12
    L.new(n.outputs[0], b.inputs['Height']); L.new(b.outputs[0], P.inputs['Normal']); MATS[name] = m
    return name

def Glass(name, col='#1b2a3c'):
    return M(name, col, rough=.12, bump=.08, var=.5, scale=.8, spec=.9)

def std():
    M('stone', '#b9a88c', '#8f8170', scale=1.4, bump=.5, dirt=('#5b5347', .8, .4), var=.22)
    M('stoneD', '#8d8375', '#5f5950', scale=1.6, bump=.6, dirt=('#3d3f35', .9, .5), var=.25)
    M('lime', '#d8c7a2', '#b7a27e', scale=.9, bump=.35, dirt=('#7d6f5b', .6, .35), var=.14)
    M('cobble', '#8a8078', '#5d575a', scale=3, bump=.5, var=.42, hue=.05, rough=.55, dirt=('#4a463f', .5, .3))
    M('joint', '#463f36', '#2d2a26', scale=5, bump=.8, var=0)
    M('plasterA', '#e6cfa0', '#cfae78', scale=1.1, bump=.45, dirt=('#a5794e', .7, .45), var=.05)
    M('plasterB', '#d99f7c', '#b9785a', scale=1.1, bump=.45, dirt=('#7d4e3f', .7, .4), var=.05)
    M('plasterC', '#b9c2ad', '#8fa08e', scale=1.1, bump=.45, dirt=('#66705f', .7, .4), var=.05)
    M('plasterD', '#e8ddc6', '#cbb994', scale=1.1, bump=.45, dirt=('#92805f', .7, .4), var=.05)
    M('plasterE', '#9db3c4', '#7690a3', scale=1.1, bump=.45, dirt=('#4f6370', .7, .4), var=.05)
    M('wood', '#6b4328', '#3f2616', scale=1.5, bump=.6, var=.35, grain=(6, .6), rough=.65)
    M('woodL', '#a9784a', '#74492a', scale=1.5, bump=.5, var=.3, grain=(6, .6), rough=.7)
    M('woodR', '#8d2f25', '#5c1a18', scale=2, bump=.3, var=.2, rough=.45)
    M('woodG', '#2f6a55', '#1c4438', scale=2, bump=.3, var=.2, rough=.45)
    M('woodB', '#2e5c86', '#1b3a5c', scale=2, bump=.3, var=.2, rough=.45)
    M('woodP', '#6d4f86', '#453058', scale=2, bump=.3, var=.2, rough=.45)
    M('slate', '#5f7088', '#3b465c', scale=3, bump=.5, var=.45, hue=.06, rough=.5)
    M('tile', '#b5603a', '#7e3a27', scale=3, bump=.5, var=.42, hue=.03, rough=.75, dirt=('#59473a', .8, .3))
    M('zinc', '#8494a0', '#5c6a76', scale=1.2, bump=.2, var=.2, rough=.4, metal=.5, dirt=('#46545a', .9, .4))
    M('iron', '#2a3236', '#171c20', scale=5, bump=.25, var=.15, rough=.42, metal=.6)
    M('ironG', '#23493e', '#142b26', scale=5, bump=.25, var=.15, rough=.4, metal=.35)
    M('brass', '#e0a43c', '#a56a20', scale=4, bump=.15, var=.2, rough=.28, metal=.9)
    M('copper', '#6fb09a', '#4a8272', scale=2, bump=.25, var=.15, rough=.5, metal=.2, dirt=('#8a5a36', 1.5, .35))
    M('pot', '#c26a42', '#93452c', scale=4, bump=.3, var=.3)
    M('leaf', '#6f9a3c', '#33632e', scale=.8, bump=.2, var=.55, hue=.05, rough=.6)
    M('leafA', '#d98a34', '#a0482a', scale=.8, bump=.2, var=.5, hue=.05, rough=.6)
    M('ivy', '#3f7238', '#214a2a', scale=1.2, bump=.2, var=.6, hue=.05, rough=.5)
    M('bark', '#74604a', '#3f3227', scale=4, bump=1, var=.1, streak=True)
    M('flower', '#e2503f', '#f2b63d', scale=9, bump=0, var=.3, hue=.12)
    M('flowerV', '#9c6ad0', '#e58ac0', scale=9, bump=0, var=.3, hue=.1)
    M('cloth', '#d8c8a4', '#b29a70', scale=2, bump=.3, var=.2)
    M('clothR', '#c23a30', '#8e2425', scale=2, bump=.3, var=.1)
    M('clothW', '#efe4cc', '#d6c5a0', scale=2, bump=.3, var=.05)
    M('clothB', '#3a6fa5', '#254a78', scale=2, bump=.3, var=.1)
    M('book', '#8c3a2e', '#3c5f74', scale=.1, bump=.1, var=.6, hue=.5)
    M('paper', '#eadcb8', '#cfb988', scale=3, bump=.1, var=.15)
    M('dirtG', '#6e5d43', '#4b4231', scale=1.2, bump=.8, var=.1)
    M('grass', '#6c8a3a', '#405c2a', scale=1, bump=.8, var=.4, hue=.04)
    M('bone', '#d9c9a0', '#a08a62', scale=3, bump=.4, var=.3, hue=.02, dirt=('#6b5a40', 2, .3))
    M('black', '#0c0d10', rough=.9, bump=0, var=0)
    Glow('win', '#ffb24d', 2.4, .55, '#ff8a2c')
    Glow('winS', '#ffb85c', 2.0, .3, '#f07a2c')
    Glass('glass')

# ------------------------------------------------------------------ geometry builder
class _G:
    def reset(s): s.d = {}; s.st = []; s.sem = dict(walk=[], block=[], pts={}, exits={}, lamps=[]); s.group = None
    def xf(s, V):
        for t in reversed(s.st):
            if callable(t): V = t(V)
            else: V = V@t[:3, :3].T+t[:3, 3]
        return V
    @contextmanager
    def at(s, x=0, y=0, z=0, rz=0, sc=1, rx=0, ry=0):
        m = Matrix.Translation((x, y, z))@Matrix.Rotation(rz, 4, 'Z')@Matrix.Rotation(ry, 4, 'Y')@Matrix.Rotation(rx, 4, 'X')@(Matrix.Scale(sc, 4) if not isinstance(sc, tuple) else Matrix.Diagonal((*sc, 1)))
        s.st.append(np.array(m)); yield; s.st.pop()
    @contextmanager
    def warp(s, f): s.st.append(f); yield; s.st.pop()
    @contextmanager
    def grp(s, g): o = s.group; s.group = g; yield; s.group = o
    def add(s, V, F, mat, smooth=False):
        """F : list of arrays (n,k)"""
        V = s.xf(np.asarray(V, float).reshape(-1, 3))
        key = (mat, smooth, s.group)
        s.d.setdefault(key, []).append((V, F))
    def flush(s):
        for (mat, smooth, group), L in s.d.items():
            off = 0; VV = []; loops = []; starts = []; ls = 0
            for V, F in L:
                VV.append(V)
                for f in F:
                    f = np.asarray(f, int)
                    if f.ndim == 1: f = f[None]
                    if len(f) == 0: continue
                    k = f.shape[1]; loops.append((f+off).ravel()); starts.append(ls+np.arange(len(f))*k); ls += f.size
                off += len(V)
            V = np.concatenate(VV); loops = np.concatenate(loops); starts = np.concatenate(starts)
            me = bpy.data.meshes.new(mat)
            me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype('f4').ravel())
            me.loops.add(len(loops)); me.loops.foreach_set('vertex_index', loops.astype('i4'))
            me.polygons.add(len(starts)); me.polygons.foreach_set('loop_start', starts.astype('i4'))
            me.update(calc_edges=True)
            n = np.empty(len(starts)*3, 'f4'); me.polygons.foreach_get('normal', n); n = n.reshape(-1, 3)
            tot = np.diff(np.append(starts, len(loops))); nl = np.repeat(n, tot, 0); P = V[loops]
            u = np.stack([-nl[:, 1], nl[:, 0], 0*nl[:, 0]], 1); ul = np.linalg.norm(u, axis=1); flat = ul < .05
            u[flat] = (1, 0, 0); ul[flat] = 1; u /= ul[:, None]; w = np.cross(nl, u)
            uv = np.stack([(P*u).sum(1), (P*w).sum(1)], 1)
            lay = me.uv_layers.new(name='UVMap'); lay.data.foreach_set('uv', uv.astype('f4').ravel())
            if smooth: me.polygons.foreach_set('use_smooth', np.ones(len(starts), bool))
            me.materials.append(MATS[mat]); me.validate()
            o = bpy.data.objects.new(mat, me); bpy.context.scene.collection.objects.link(o)
            if group: o.lightgroup = group
            if mat.startswith('water'): o.pass_index = 1
        s.d = {}
G = _G(); G.reset()

# chamfered box template
def _cbox():
    V = []; idx = {}
    for sx in (-1, 1):
        for sy in (-1, 1):
            for sz in (-1, 1):
                for ax in range(3):
                    idx[(sx, sy, sz, ax)] = len(V); V.append((sx, sy, sz, ax))
    Q = []; T = []
    S = (-1, 1)
    def ori(f):
        P = np.array([_cp(V[i], .2) for i in f]); n = np.cross(P[1]-P[0], P[2]-P[0])
        return f if n@P.mean(0) > 0 else f[::-1]
    def _cp(v, b): return np.array([v[a]*(1 if a == v[3] else 1-b) for a in range(3)])
    for ax in range(3):
        a, b = [i for i in range(3) if i != ax]
        for s in S:
            f = []
            for p, q in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                c = [0, 0, 0]; c[ax] = s; c[a] = p; c[b] = q; f.append(idx[(*c, ax)])
            Q.append(ori(f))
    for ax in range(3):  # edges along ax
        a, b = [i for i in range(3) if i != ax]
        for p in S:
            for q in S:
                def g(t, w): c = [0, 0, 0]; c[ax] = t; c[a] = p; c[b] = q; return idx[(*c, w)]
                Q.append(ori([g(-1, a), g(1, a), g(1, b), g(-1, b)]))
    for x in S:
        for y in S:
            for z in S: T.append(ori([idx[(x, y, z, k)] for k in range(3)]))
    A = np.array(V, float); sg = A[:, :3]; on = np.stack([(A[:, 3] == k) for k in range(3)], 1).astype(float)
    return sg, on, np.array(Q), np.array(T)
_SG, _ON, _CQ, _CT = _cbox()

def rotm(rx, ry, rz):
    rx, ry, rz = np.broadcast_arrays(*(np.atleast_1d(np.asarray(a, float)) for a in (rx, ry, rz)))
    cx, sx, cy, sy, cz, sz = np.cos(rx), np.sin(rx), np.cos(ry), np.sin(ry), np.cos(rz), np.sin(rz)
    return np.stack([np.stack([cz*cy, cz*sy*sx-sz*cx, cz*sy*cx+sz*sx], -1), np.stack([sz*cy, sz*sy*sx+cz*cx, sz*sy*cx-cz*sx], -1), np.stack([-sy, cy*sx, cy*cx], -1)], -2)

def boxes(C, S, mat, b=.02, rx=0, ry=0, rz=0):
    C = np.atleast_2d(np.asarray(C, float)); n = len(C)
    if n == 0: return
    S = np.broadcast_to(np.atleast_2d(np.asarray(S, float)), (n, 3))/2
    bb = np.minimum(b, S.min(1)*.6)[:, None, None]
    V = _SG[None]*(S[:, None, :]-bb*(1-_ON[None]))
    Rm = np.broadcast_to(rotm(rx, ry, rz), (n, 3, 3)); V = np.einsum('nij,nkj->nki', Rm, V)+C[:, None, :]
    o = np.arange(n)[:, None, None]*24
    G.add(V.reshape(-1, 3), [(_CQ[None]+o).reshape(-1, 4), (_CT[None]+o).reshape(-1, 3)], mat)
def box(x, y, z, sx, sy, sz, mat, b=.02, rx=0, ry=0, rz=0): boxes([(x, y, z)], [(sx, sy, sz)], mat, b, rx, ry, rz)
def bx(x0, x1, y0, y1, z0, z1, mat, b=.02): box((x0+x1)/2, (y0+y1)/2, (z0+z1)/2, x1-x0, y1-y0, z1-z0, mat, b)

def _super(nu=10, nv=6, e=.45):
    V = [];
    for j in range(nv+1):
        ph = -pi/2+pi*j/nv
        for i in range(nu):
            th = 2*pi*i/nu; f = lambda c: math.copysign(abs(c)**e, c)
            V.append((f(math.cos(ph))*f(math.cos(th)), f(math.cos(ph))*f(math.sin(th)), f(math.sin(ph))))
    Q = [[j*nu+i, j*nu+(i+1) % nu, (j+1)*nu+(i+1) % nu, (j+1)*nu+i] for j in range(nv) for i in range(nu)]
    return np.array(V), np.array(Q)
_PB = _super(); _SP = _super(14, 9, 1.0)
def blobs(C, S, mat, rx=0, ry=0, rz=0, tpl=None):
    T, Q = tpl or _PB; C = np.atleast_2d(np.asarray(C, float)); n = len(C)
    if n == 0: return
    S = np.broadcast_to(np.atleast_2d(np.asarray(S, float)), (n, 3))/2
    V = T[None]*S[:, None, :]; Rm = np.broadcast_to(rotm(rx, ry, rz), (n, 3, 3)); V = np.einsum('nij,nkj->nki', Rm, V)+C[:, None, :]
    G.add(V.reshape(-1, 3), [(Q[None]+np.arange(n)[:, None, None]*len(T)).reshape(-1, 4)], mat, True)
def ball(x, y, z, r, mat, s=(1, 1, 1)): blobs([(x, y, z)], [(2*r*s[0], 2*r*s[1], 2*r*s[2])], mat, tpl=_SP)

def lathe(x, y, z, prof, mat, seg=20, smooth=True, cap=True):
    V = []; F = []; n = len(prof)
    a = np.arange(seg)*2*pi/seg
    for r, h in prof: V.append(np.stack([x+r*np.cos(a), y+r*np.sin(a), np.full(seg, z+h)], 1))
    i = np.arange(seg); j = (i+1) % seg
    for k in range(n-1): F.append(np.stack([k*seg+i, k*seg+j, (k+1)*seg+j, (k+1)*seg+i], 1))
    if cap: F.append((np.arange(seg)+(n-1)*seg)[None]); F.append(np.arange(seg)[::-1][None])
    G.add(np.concatenate(V), F, mat, smooth)
def cyl(x, y, z, r, h, mat, seg=16, r2=None, b=.015):
    r2 = r if r2 is None else r2; b = min(b, r*.4, h*.3)
    lathe(x, y, z, [(r-b, 0), (r, b), (r2, h-b), (r2-b, h)], mat, seg, False)

def tube(P, r, mat, seg=8, smooth=True):
    P = np.asarray(P, float); n = len(P); r = np.broadcast_to(np.asarray(r, float), (n,))
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]+1e-9
    up = np.array([0, 0, 1.]) if abs(T[0][2]) < .9 else np.array([1., 0, 0]); V = []
    a = np.arange(seg)*2*pi/seg
    u = np.cross(T[0], up); u /= np.linalg.norm(u)
    for k in range(n):
        u = u-T[k]*(u@T[k]); u /= np.linalg.norm(u)+1e-9; w = np.cross(T[k], u)
        V.append(P[k]+r[k]*(np.cos(a)[:, None]*u+np.sin(a)[:, None]*w))
    i = np.arange(seg); j = (i+1) % seg
    F = [np.stack([k*seg+i, k*seg+j, (k+1)*seg+j, (k+1)*seg+i], 1) for k in range(n-1)]
    F += [np.arange(seg)[::-1][None], (np.arange(seg)+(n-1)*seg)[None]]
    G.add(np.concatenate(V), F, mat, smooth)
def line(a, b, r, mat, seg=6): tube([a, b], r, mat, seg)

def plate(poly, y0, y1, mat):
    """polygon in XZ (seen from -Y, counter clockwise) extruded y0(front)->y1"""
    p = np.asarray(poly, float); n = len(p)
    V = np.concatenate([np.stack([p[:, 0], np.full(n, y0), p[:, 1]], 1), np.stack([p[:, 0], np.full(n, y1), p[:, 1]], 1)])
    i = np.arange(n); j = (i+1) % n
    G.add(V, [i[None], (i+n)[::-1][None], np.stack([i+n, j+n, j, i], 1)], mat)
def slab(poly, z0, z1, mat):
    p = np.asarray(poly, float); n = len(p)
    V = np.concatenate([np.c_[p, np.full(n, z0)], np.c_[p, np.full(n, z1)]]); i = np.arange(n); j = (i+1) % n
    G.add(V, [(i+n)[None], i[::-1][None], np.stack([i, j, j+n, i+n], 1)], mat)
def quad(a, b, c, d, mat): G.add([a, b, c, d], [np.array([[0, 1, 2, 3]])], mat)
def arch(w, h, r=None, n=10, x=0, z=0, pointed=False):
    """poly of an arched opening width w total height h"""
    P = [(x-w/2, z), (x+w/2, z)]
    if pointed:
        hh = h-w*.87
        for k in range(n+1): a = k/n*pi/3; P.append((x-w/2+w*math.cos(a), z+hh+w*math.sin(a)))
        for k in range(1, n+1): a = pi-pi/3+k/n*pi/3; P.append((x+w/2+w*math.cos(a), z+hh+w*math.sin(a)))
    else:
        hh = h-w/2
        for k in range(n+1): a = k/n*pi; P.append((x+w/2*math.cos(a), z+hh+w/2*math.sin(a)))
    return P
def ring(w, h, t, y0, y1, mat, x=0, z=0, pointed=False, n=12, stones=False):
    """arched frame as separated voussoirs"""
    I = arch(w, h, n=n, x=x, z=z, pointed=pointed)[1:]+[(x-w/2, z)]; O = arch(w+2*t, h+t, n=n, x=x, z=z, pointed=pointed)[1:]+[(x-w/2-t, z)]
    for k in range(len(I)-1): plate([I[k], O[k], O[k+1], I[k+1]], y0, y1, mat)

# text
FONT = {}
def text(s, x, y, z, size, mat, rz=0, ext=.015, font='sign', rx=pi/2, align='CENTER', group=None):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.size = size; cu.extrude = ext; cu.align_x = align; cu.align_y = 'CENTER'
    if font not in FONT or FONT[font][1] != id(bpy.data): pass
    f = os.path.join(HERE, 'f', font+'.ttf')
    if os.path.exists(f): cu.font = bpy.data.fonts.load(f, check_existing=True)
    cu.materials.append(MATS[mat]); o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o)
    m = Matrix.Translation((x, y, z))@Matrix.Rotation(rz, 4, 'Z')@Matrix.Rotation(rx, 4, 'X')
    for t in reversed(G.st):
        if callable(t):
            p = t(np.array([m.translation[:]]))[0]; m.translation = Vector(p)
        else: m = Matrix(t.tolist())@m
    o.matrix_world = m
    if group: o.lightgroup = group
    return o

# ------------------------------------------------------------------ surfaces
def cobbles(x0, x1, y0, y1, z=0, size=.34, mat='cobble', mask=None, zf=None, fan=True, j=.16):
    """real stones. mask(X,Y)->bool ; zf(X,Y)->height"""
    nx = int((x1-x0)/size)+1; ny = int((y1-y0)/(size*.82))+1
    X, Y = np.meshgrid(np.arange(nx)*size+x0, np.arange(ny)*size*.82+y0); X = X+(np.arange(ny) % 2)[:, None]*size*.5
    if fan: Y = Y+.35*np.abs(np.sin(X*.75))*1.0
    X = X.ravel()+NR.normal(0, size*.05, X.size); Y = Y.ravel()+NR.normal(0, size*.05, Y.size)
    k = (X > x0) & (X < x1) & (Y > y0) & (Y < y1)
    if mask is not None: k &= mask(X, Y)
    X, Y = X[k], Y[k]; n = len(X); Z = z+(zf(X, Y) if zf else 0)+NR.normal(0, .012, n)
    S = np.stack([size*NR.uniform(.86, .98, n), size*.82*NR.uniform(.86, .98, n), NR.uniform(.16, .22, n)], 1)
    blobs(np.stack([X, Y, Z-.09], 1), S, mat, NR.normal(0, .05, n), NR.normal(0, .05, n), NR.normal(0, j, n))

def paving(x0, x1, y0, y1, z=0, sx=.9, sy=.6, mat='stone', mask=None, h=.12, gap=.02):
    C = []; S = []; y = y0; r = 0
    while y < y1-.01:
        hh = min(sy*R.uniform(.85, 1.15), y1-y); x = x0-(r % 2)*sx*.5
        while x < x1:
            w = sx*R.uniform(.7, 1.3); a, b = max(x, x0), min(x+w, x1)
            if b-a > .08 and (mask is None or mask((a+b)/2, y+hh/2)): C.append(((a+b)/2, y+hh/2, z-h/2+R.gauss(0, .008))); S.append((b-a-gap, hh-gap, h))
            x += w
        y += hh; r += 1
    n = len(C); boxes(C, S, mat, .025, NR.normal(0, .008, n), NR.normal(0, .008, n))

def masonry(x0, x1, z0, z1, y=0, mat='stone', sx=.7, sz=.38, d=.12, skip=None, jit=.03, core=True):
    """stone wall facing -Y"""
    C = []; S = []; z = z0; r = 0
    while z < z1-.02:
        h = min(sz*R.uniform(.8, 1.2), z1-z); x = x0-(r % 2)*sx*.45
        while x < x1:
            w = sx*R.uniform(.6, 1.35); a, b = max(x, x0), min(x+w, x1)
            if b-a > .06 and not (skip and skip((a+b)/2, z+h/2)): C.append(((a+b)/2, y-d/2+R.uniform(-jit, jit), z+h/2)); S.append((b-a-.015, d, h-.015))
            x += w
        z += h; r += 1
    boxes(C, S, mat, .03)
    if core: bx(x0, x1, y-d*.35, y+.1, z0, z1, 'joint')

def tiled(p0, p1, p2, p3, mat='slate', tw=.28, th=.34, t=.035, round_=False):
    """roof slope : p0 p1 = bottom edge (left,right), p3 p2 = top edge"""
    p0, p1, p2, p3 = (np.array(p, float) for p in (p0, p1, p2, p3))
    L = np.linalg.norm((p3+p2)/2-(p0+p1)/2); rows = max(1, int(L/th)); C = []; W = []
    u = (p1-p0)/np.linalg.norm(p1-p0); up = ((p3+p2)-(p0+p1)); up = up-u*(up@u); up /= np.linalg.norm(up); n = np.cross(u, up)
    for r in range(rows):
        f = (r+.5)/rows; a = p0+(p3-p0)*f; b = p1+(p2-p1)*f; l = np.linalg.norm(b-a)
        if l < .05: continue
        k = max(1, int(round(l/tw))); s = (np.arange(k)+.5+(.5 if r % 2 else 0))/k; s = s[s < 1.01]
        C.append(a+(b-a)*s[:, None]+n*(.02+.012*(r % 2))); W.append(np.full(len(s), l/k))
    if not C: return
    C = np.concatenate(C); W = np.concatenate(W); n_ = len(C)
    S = np.stack([W*NR.uniform(.88, .97, n_), np.full(n_, L/rows*1.5), np.full(n_, t)], 1)
    # local frames
    T, Q4, T3 = _SG, _CQ, _CT
    bb = t*.4; V = T[None]*(S[:, None, :]/2-bb*(1-_ON[None]))
    big = tw > .45; tl = NR.normal(.03 if big else .07, .006 if big else .03, n_); rl = NR.normal(0, .004 if big else .03, n_); V = np.einsum('nij,nkj->nki', rotm(-tl, 0, rl), V)
    B = np.stack([u, up, n], 1); V = V@B.T+C[:, None, :]+n*NR.normal(0, .008, n_)[:, None, None]
    o = np.arange(n_)[:, None, None]*24
    G.add(V.reshape(-1, 3), [(Q4[None]+o).reshape(-1, 4), (T3[None]+o).reshape(-1, 3)], mat)
    quad(p0, p1, p2, p3, 'joint')

def stairs(x0, x1, y0, z0, n, rise=.18, run=.36, mat='stone', dirn=1, blocks=True):
    """climbs toward +Y*dirn from y0"""
    for i in range(n):
        ya = y0+dirn*i*run; yb = ya+dirn*(run+.06); z = z0+(i+1)*rise; x = x0
        while x < x1-.01:
            w = min(R.uniform(.9, 1.7), x1-x); w = x1-x if x1-x-w < .4 else w
            bx(x+.006, x+w-.006, min(ya, yb), max(ya, yb), z-rise-.06, z+R.gauss(0, .004), mat, .03); x += w
        bx(x0, x1, min(ya, yb), max(ya, yb), z0-.1 if i < 2 else z-rise*2, z-.05, 'joint')

def sculpture(nom, x, y, z, mat, s=1., rz=0):
    """une sculpture de sculpteur.py, posée à sa place"""
    d = np.load('/home/claude/sr/sculpt/%s.npz' % nom)
    with G.at(x, y, z, rz=rz): G.add(d['V']*s, [d['F']], mat, True)
