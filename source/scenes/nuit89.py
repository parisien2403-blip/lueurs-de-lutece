# Paris 1889, la nuit : ciel étoilé et lune, réverbères et fenêtres à la flamme de gaz, pierres de taille, façades éclairées par en bas.
# À importer en dernier dans un décor d'extérieur : remplace sky, arealight, std, M, lamppost, house et go.
import riche as _r, kit as _k, lib as _l, math
from riche import *; from mon import *
from riche import pierre, enduit
_sky, _area, _lamp, _house, _go, _M, _std = _k.sky, _k.arealight, _r.lamppost, _k.house, _k.go, _r.M, _r.std
LUNE = dict(x=-.5); COTES = [False]
PIERRES = {'pierreArc': ('#d8c8ac', '#b4a080', '#e6d8bc', '#f6ead0', '#5c4c3a'), 'pierreArcS': ('#c6b492', '#9c8866', '#d6c6a4', '#eedfc0', '#4c3e2e'),
           'pierreG': ('#cbbb9a', '#a8946e', '#dccba8', '#f0e2c4', '#54483a'), 'pierreS': ('#cbbb9a', '#a8946e', '#dccba8', '#f0e2c4', '#54483a')}
def sky(*a, **k): _sky('#0a1130', '#1e2862', '#4a4280', sun=(LUNE['x'], -.5, .55), sunE=.6, suncol=(.62, .74, 1), strength=.42, clouds=('#646eaa', .75), cscale=k.get('cscale', 1.5), hor=.15, stars=3)
def arealight(x, y, z, size, E, col, look=(0, 0, 0)): _area(x, y, z, size, E * (.72 if col[2] >= col[0] else .42), (.52, .62, 1), look)
def std():
    _std()
    pierre('stone', '#b2a48e', '#8a7c68', '#c4b69e', '#dccdb4', '#3a3228', var=.17, sc=1.5, mq=.35, humide=.45); pierre('stoneD', '#8a7e6e', '#686052', '#9a8e7c', '#b6a894', '#2a241e', var=.2, sc=1.6, mq=.45, humide=.5); pierre('lime', '#d2c2a2', '#ac9874', '#e2d4b6', '#f2e6ca', '#5a4e3c', var=.12, sc=1.2, mq=.25)
    for n_, a, b, t in (('plasterA', '#d8b88c', '#c09c70', '#7a5a3c'), ('plasterB', '#cba486', '#ae8468', '#6a4836'), ('plasterC', '#c4b094', '#a08c72', '#5e5040'), ('plasterD', '#d2c4a8', '#b0a084', '#6a5c46'), ('plasterE', '#c8a890', '#a68672', '#604a3c')): enduit(n_, a, b, t)
def M(name, *a, **k):
    if name in PIERRES: c = PIERRES[name]; return pierre(name, *c, var=.13, hue=.012, sc=1.1, mq=.22)
    return _M(name, *a, **k)
def lamppost(x, y, z=0, h=3.1, name=None, energy=220, *a, **k): return _lamp(x, y, z, h, name, energy * 1.5, *a, **k)
def pied(P, E=170, col=(1, .64, .34), r=.35):
    """becs de gaz cachés au pied d'un monument : la façade s'éclaire par en bas"""
    for p in P: lamp_light(p[0], p[1], p[2], None, E, col, r)
def house(w, d, floors, *a, **k):
    z = _house(w, d, floors, *a, **k)
    if COTES[0]:  # pignons : jamais de mur aveugle
        fh = k.get('fh', a[5] if len(a) > 5 else 2.6); gh = k.get('gh', a[6] if len(a) > 6 else 2.9); jet = k.get('jetty', .14); tim = k.get('timber', a[1] if len(a) > 1 else False); shut = k.get('shut', 'woodB')
        for s in (-1, 1):
            for f in range(floors):
                X = w / 2 + jet * .4 * (f + 1) + .01
                with G.at(s * X, d / 2, 0, rz=s * math.pi / 2):
                    z0 = gh + f * fh
                    if tim: beams(-d / 2, d / 2, z0, z0 + fh, 'wood', 1.25)
                    for x in ((-d * .24, d * .24) if d >= 5 else (0,)): window(x, z0 + .62, .74, 1.22, R.random() < .55, frame='woodL' if tim else 'lime', shut=shut, flowers=R.choice(['flower', 'flowerV', None]))
    return z
def go(name, cam, groups=(), **k):
    f = k.get('fog'); k['fog'] = ('#2e3670', f[1] * 1.1, f[2] * 1.15, min(.55, f[3]), *f[4:]) if f else ('#2e3670', 40, 140, .5, 0)
    return _go(name, cam, groups, **k)
def briques(name, a, b, joint, w=.46, h=.15):
    """vraies briques appareillées, joints creux, sur un mur de n'importe quelle orientation"""
    m, N, L, P = _r._mk(name); geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; sp = N.new('ShaderNodeSeparateXYZ'); L.new(pos, sp.inputs[0]); sn = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], sn.inputs[0]); op = lambda o, x, y: _r._op(N, L, o, x, y)
    u = op('SUBTRACT', op('MULTIPLY', sp.outputs[0], sn.outputs[1]), op('MULTIPLY', sp.outputs[1], sn.outputs[0])); cb = N.new('ShaderNodeCombineXYZ'); L.new(u, cb.inputs[0]); L.new(sp.outputs[2], cb.inputs[1])
    t = N.new('ShaderNodeTexBrick'); L.new(cb.outputs[0], t.inputs['Vector']); t.inputs['Scale'].default_value = 1; t.inputs['Brick Width'].default_value = w; t.inputs['Row Height'].default_value = h; t.inputs['Mortar Size'].default_value = .012; t.inputs['Mortar Smooth'].default_value = .3; t.inputs['Bias'].default_value = 0
    for k, c in (('Color1', a), ('Color2', b), ('Mortar', joint)): t.inputs[k].default_value = _l.rgb(c)
    n1 = _r._noise(N, L, pos, 1.1, 8, .62); n2 = _r._noise(N, L, pos, 14, 6, .7); col = _r._mix(N, L, _r._rg(N, L, n1, .4, .7, 0, .4), t.outputs['Color'], _h2(b, .55)); col = _r._mix(N, L, _r._rg(N, L, n2, .5, .75, 0, .3), col, _h2(a, 1.25)); L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = .82
    _r._bump(N, L, P, [(op('SUBTRACT', 1, t.outputs['Fac']), .9, .02), (n2, .35, .01)])
def _h2(c, k): return '#%02x%02x%02x' % tuple(max(0, min(255, int(int(c[i:i + 2], 16) * k))) for i in (1, 3, 5))
