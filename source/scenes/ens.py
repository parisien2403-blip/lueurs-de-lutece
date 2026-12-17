# Enseignes peintes (images RGBA découpées dans ens/) posées sur les façades.
# Repère local du G.at courant : x le long de la façade, y négatif = vers la rue, z la hauteur.
import bpy, numpy as np, os
from lib import G
DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ens')

def _mat(nm, glow=.0):
    key = f'ens_{nm}_{glow}'
    if key in bpy.data.materials: return bpy.data.materials[key]
    m = bpy.data.materials.new(key); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links
    P = N['Principled BSDF']; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(f'{DIR}/{nm}.png', check_existing=True)
    t.interpolation = 'Cubic'; t.extension = 'CLIP'
    L.new(t.outputs['Color'], P.inputs['Base Color']); L.new(t.outputs['Alpha'], P.inputs['Alpha'])
    P.inputs['Roughness'].default_value = .5; P.inputs['Specular IOR Level'].default_value = .35
    if glow:  # léger éclat pour rester lisible la nuit
        L.new(t.outputs['Color'], P.inputs['Emission Color']); P.inputs['Emission Strength'].default_value = glow
    return m

def _aspect(nm):
    im = bpy.data.images.load(f'{DIR}/{nm}.png', check_existing=True); return im.size[0] / im.size[1]

def _quad(nm, V, glow):
    V = G.xf(np.asarray(V, float)); me = bpy.data.meshes.new('ens_' + nm)
    me.from_pydata(V.tolist(), [], [[0, 1, 2, 3]]); me.update()
    lay = me.uv_layers.new(name='UVMap'); lay.data.foreach_set('uv', np.array([0, 0, 1, 0, 1, 1, 0, 1], 'f4'))
    me.materials.append(_mat(nm, glow)); o = bpy.data.objects.new('ens_' + nm, me); bpy.context.scene.collection.objects.link(o); return o

def bandeau(nm, cx, y, z0, h, glow=.15):
    """panneau à plat sur la façade, centré en cx, bas en z0, hauteur h (largeur selon l'image)"""
    w = h * _aspect(nm); x0, x1 = cx - w / 2, cx + w / 2
    _quad(nm, [(x0, y, z0), (x1, y, z0), (x1, y, z0 + h), (x0, y, z0 + h)], glow)
    return w

def potence(nm, x, yw, zt, h, mur_gauche=True, glow=.12):
    """enseigne suspendue perpendiculaire à la façade, double face ; mur en yw, haut en zt"""
    w = h * _aspect(nm); zb = zt - h; e = .006
    a, b = (nm, nm + '_m') if mur_gauche else (nm + '_m', nm)
    _quad(a, [(x - e, yw, zb), (x - e, yw - w, zb), (x - e, yw - w, zt), (x - e, yw, zt)], glow)  # face -x
    _quad(b, [(x + e, yw - w, zb), (x + e, yw, zb), (x + e, yw, zt), (x + e, yw - w, zt)], glow)  # face +x
    return w

def potence_plat(nm, xw, y, zt, h, mur_gauche=True, glow=.12):
    """potence fixée sur un pilier, bras parallèle à la façade (vue de face) ; xw = côté mur"""
    w = h * _aspect(nm); zb = zt - h; x0, x1 = (xw, xw + w) if mur_gauche else (xw - w, xw)
    _quad(nm, [(x0, y, zb), (x1, y, zb), (x1, y, zt), (x0, y, zt)], glow); return w
