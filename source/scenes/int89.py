# intérieurs de Paris 1889, la nuit : fenêtres bleu nuit, bois ciré, plâtres patinés, marbres polis, lampes à gaz et à pétrole plus présentes que la lumière d'ambiance
import riche as _r, kit as _k, lib as _l, math
from riche import *; from mon import *
from riche import pierre, enduit, bois
_area, _M, _std, _ll = _k.arealight, _r.M, _r.std, _k.lamp_light
AMB = [.55]; LAMPE = [1.7]
def _h(c, k):
    v = [int(c[i:i + 2], 16) for i in (1, 3, 5)]; return '#%02x%02x%02x' % tuple(max(0, min(255, int(x * k))) for x in v)
BOIS = {'chene', 'cheneC', 'acajou', 'plancher', 'parquet', 'latte', 'verni', 'banc', 'parqB', 'noyer', 'boisC', 'boisF'}
PLATRE = {'platre', 'murC', 'papier', 'moulure', 'plaf'}
MARBRE = {'mb': .2, 'mbR': .18, 'mbV': .16, 'mbJ': .18, 'marbreN': .16, 'marbreB': .2, 'damN': .2, 'damB': .22, 'mosR': .3, 'mosO': .3}
def marbre(n_, a, b, v, rough=.18):
    m, N, L, P = _r._mk(n_); geo = N.new('ShaderNodeNewGeometry'); pos = geo.outputs['Position']; n1 = _r._noise(N, L, pos, .9, 8, .6, 1.4); n2 = _r._noise(N, L, pos, 2.6, 9, .7, 2.2)
    col = _r._mix(N, L, _r._rg(N, L, n1, .36, .66), a, b); col = _r._mix(N, L, _r._op(N, L, 'MULTIPLY', _r._rg(N, L, n2, .47, .5), _r._rg(N, L, n2, .53, .5)), col, v); col = _r._iles(N, L, geo, col, .1, .01); L.new(col, P.inputs['Base Color']); P.inputs['Roughness'].default_value = rough; P.inputs['Specular IOR Level'].default_value = .5; P.inputs['Coat Weight'].default_value = .4; P.inputs['Coat Roughness'].default_value = .12
def M(name, a, b=None, *r, **k):
    b = b or _h(a, .7)
    if name in BOIS: return bois(name, a, b, _h(b, .6), sc=.8, var=.16, us=.07, ru=.42)
    if name in PLATRE: return enduit(name, _h(a, .94), _h(b, .92), _h(b, .6))
    if name in MARBRE: return marbre(name, a, b, _h(a, 1.25 if name in ('mbR', 'mbV', 'marbreN', 'damN') else .72), MARBRE[name])
    return _M(name, a, b, *r, **k)
def std():
    _std(); MATS.pop('win', None); Glow('win', '#1c3672', .95, .35, '#3460b0')
    pierre('stone', '#c4b69c', '#9c8c72', '#d4c6aa', '#ece0c6', '#4a4032', var=.15, sc=1.4, mq=.08); pierre('lime', '#d6c8aa', '#b2a080', '#e4d8bc', '#f4ead0', '#5a4e3c', var=.12, sc=1.2, mq=.05)
def arealight(x, y, z, size, E, col, look=(0, 0, 0)): _area(x, y, z, size, E * AMB[0], (col[0], col[1] * .97, col[2] * .97), look)
def lamp_light(x, y, z, name, energy=200, col=(1, .62, .26), r=.12): return _ll(x, y, z, name, energy * LAMPE[0], col, r)
_k.lamp_light = lamp_light; _r.lamp_light = lamp_light
try:
    import deco as _d; _d.lamp_light = lamp_light
except Exception: pass
