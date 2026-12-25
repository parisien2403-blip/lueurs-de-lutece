# jour.py <décor.py> [args] : rejoue un décor de nuit tel quel, puis le passe en plein jour juste avant l'image (mêmes murs, mêmes objets, mêmes places). Sortie : <lieu>_j ; la nuit n'est jamais touchée.
import sys, os; sys.path.insert(0, '/home/claude/sr'); f = sys.argv[1]; sys.argv = sys.argv[1:]
import kit, bpy, math; from mathutils import Vector
rgb = kit.rgb
# le soleil d'octobre 1889, bas et doré ; il vient de la gauche, derrière nous
CIEL = dict(sun=(-.5, -.74, .72), E=5.2, col=(1, .88, .70), haut='#1f5cb4', milieu='#5b9bdc', bas='#bcd6ee', nuage=('#fffdf8', .92), force=1.05, hor=.3, cs=1.7)
DED = dict(sun=(.42, .80, .62), E=5.6, col=(1, .90, .74), force=.85, chaud=1)   # dans une pièce : le soleil entre par la fenêtre du fond
LIEU = dict(appart_s=DED, appart_c=DED)
def _parvis():   # derrière la cathédrale, la nuit cachait un sol nu : de vrais pavés, et le petit square avec ses arbres d'automne
    import marche; g = globals_decor(); p = g['paving']; p(-30, -5.6, 10.7, 31, -.028, 1.25, .88, 'dalle'); p(5.6, 30, 10.7, 31, -.028, 1.25, .88, 'dalle')
    for k, (x, y, h, r) in enumerate(((-9.6, 21.5, 5.4, 2.1), (-13.4, 25.5, 6, 2.3), (9.8, 21.0, 5.6, 2.1), (13.6, 25.0, 6.2, 2.4), (-9.2, 28, 6, 2.2), (9.4, 28, 6, 2.2))): g['tree'](x, y, 0, h, r, 'leafA' if k % 3 else 'leaf', 8000, 700+k)
def rang(y, z, x0, x1, etages, skip=None, k=0, rz=0):   # une rangée de vrais immeubles, alignés
    import kit
    x = x0
    while x < x1:
        w = (7.2, 8.6, 6.6, 9.2, 7.8)[k % 5]; cx = x+w/2
        if not (skip and skip(cx)):
            with kit.G.at(cx, y+(k*7 % 3)*.25, z, rz=rz): kit.house(w-.12, 5, etages[k % len(etages)], ('lime', 'plasterD', 'plasterC', 'lime', 'plasterA')[k % 5], False, 'mansard', 'slate', 2.5, shut=(None, 'woodB', None, 'woodG')[k % 4], dorm=2, jetty=.02, balc=(.5, .2, .35)[k % 3], flowers=.12)
        x += w; k += 1
def _opera(): rang(28.4, 0, -46, 46, (5, 4, 5), lambda x: abs(x) < 9); rang(39, 0, -60, 60, (6, 5, 6), None, 2)
def _butte():
    import kit; bords(9, -14, 24)(); rang(28, 3.0, -44, 44, (2, 1, 2, 2), lambda x: abs(x+1.2) < 6.5); rang(41, 3.0, -56, 56, (3, 2, 3), lambda x: abs(x+1.2) < 9, 1)
    for x, y, r, c in ((-15.5, -2.4, 1.25, 'plasterC'), (15.5, -2.4, -1.25, 'plasterD'), (-17, 6, 1.1, 'lime'), (17, 6, -1.1, 'plasterA')):
        with kit.G.at(x, y, 0, rz=r): kit.house(7, 5, 3, c, False, 'mansard', 'slate', 2.5, shut='woodB', dorm=2, jetty=.02, balc=.3)
def bords(x0, y0=-3.6, y1=34):   # la nuit cachait un sol nu de chaque côté
    def f():
        p = globals_decor()['paving']
        for a, b in ((-74, -x0), (x0, 74)): p(a, b, y0, y1, -.07, 1.15, .8, 'stoneD')
    return f
def eau_jour():   # la nuit l'eau est d'encre ; le jour, la Seine est verte et prend le ciel
    for m in bpy.data.materials:
        n = m.name.split('.')[0]
        if m.use_nodes and n.startswith(('water', 'eau')) and not n.startswith(('waterFl', 'waterMo')):
            for x in m.node_tree.nodes:
                if x.type == 'BSDF_PRINCIPLED' and not x.inputs['Base Color'].links: x.inputs['Base Color'].default_value = rgb('#35514a' if n in ('waterS', 'water') else '#3f7f86')
def _appart():   # les croisées donnent sur le vrai Paris du matin ; hors de la pièce, le noir de la maison de poupée
    for o in [o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.vertices) == 4]:
        ys = [(o.matrix_world @ v.co).y for v in o.data.vertices]
        if min(ys) > 4.15 and max(ys) < 4.4: bpy.data.objects.remove(o)
    rang(24, -19, -40, 40, (3, 4, 3)); rang(37, -17, -50, 50, (4, 3, 4), None, 2)
    X, Y0, Y1, H = 4.92, -8, 3.5, 4.36; m = bpy.data.materials.new('dehors'); m.use_nodes = True; terne(m, '#07060a', 1, 0, 0)
    for a, b, c, d in ((-40, 40, Y1+.05, 40), (-40, -X, Y0, Y1+.05), (X, 40, Y0, Y1+.05)):
        me = bpy.data.meshes.new('dehors'); me.from_pydata([(a, c, H), (b, c, H), (b, d, H), (a, d, H)], [], [(0, 1, 2, 3)]); o = bpy.data.objects.new('dehors', me); me.materials.append(m); bpy.context.collection.objects.link(o)
        for q in ('visible_shadow', 'visible_diffuse', 'visible_glossy', 'visible_transmission'): setattr(o, q, False)
    for x in (-X-.9, X+.9):   # derrière les portes de côté : l'ombre de la pièce voisine
        me = bpy.data.meshes.new('ombre'); me.from_pydata([(x, Y0, -20), (x, Y1, -20), (x, Y1, H), (x, Y0, H)], [], [(0, 1, 2, 3)]); o = bpy.data.objects.new('ombre', me); me.materials.append(m); bpy.context.collection.objects.link(o)
EXTRA = dict(appart_s=_appart, appart_c=_appart, parvis=_parvis, opera=_opera, butte=_butte, gare_n_f=bords(28), gare_sl_f=bords(26), salpe_f=bords(32))
globals_decor = lambda: ENV
def terne(m, col, rough=.5, metal=0., spec=.5, alpha=1.):
    nt = m.node_tree; N = nt.nodes; L = nt.links; N.clear(); o = N.new('ShaderNodeOutputMaterial'); p = N.new('ShaderNodeBsdfPrincipled'); L.new(p.outputs[0], o.inputs[0]); p.inputs['Base Color'].default_value = rgb(col); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal; p.inputs['Specular IOR Level'].default_value = spec
    if alpha < 1:
        t = N.new('ShaderNodeBsdfTransparent'); x = N.new('ShaderNodeMixShader'); x.inputs[0].default_value = alpha; L.new(t.outputs[0], x.inputs[1]); L.new(p.outputs[0], x.inputs[2]); L.new(x.outputs[0], o.inputs[0])
    return N, L, p
def doux(m, col, f):   # un cadran d'horloge : clair, sans briller
    nt = m.node_tree; nt.nodes.clear(); o = nt.nodes.new('ShaderNodeOutputMaterial'); e = nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = rgb(col); e.inputs[1].default_value = f; nt.links.new(e.outputs[0], o.inputs[0])
def carreau(m, fond='#1c2630', rideau='#cfc6b4', k=.38):   # une fenêtre le jour : vitre sombre qui prend le ciel, et un voilage qu'on devine derrière
    N, L, p = terne(m, fond, .07, 0, .9); g = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .06); L.new(g.outputs['Position'], mp.inputs['Vector']); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 11; L.new(mp.outputs[0], n.inputs['Vector'])
    r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = .4; r.inputs[2].default_value = .66; r.inputs[4].default_value = k; L.new(n.outputs[0], r.inputs[0]); q = N.new('ShaderNodeMapRange'); q.inputs[1].default_value = .35; q.inputs[2].default_value = .5; L.new(g.outputs['Random Per Island'], q.inputs[0]); u = N.new('ShaderNodeMath'); u.operation = 'MULTIPLY'; L.new(r.outputs[0], u.inputs[0]); L.new(q.outputs[0], u.inputs[1])
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = rgb(fond); x.inputs[7].default_value = rgb(rideau); L.new(u.outputs[0], x.inputs[0]); L.new(x.outputs[2], p.inputs['Base Color']); p.inputs['Coat Weight'].default_value = .6; p.inputs['Coat Roughness'].default_value = .03
def vitrail(m, a, b):   # vu du dehors, le jour : verre sombre, plombs, des teintes éteintes
    N, L, p = terne(m, a, .16, 0, .8); g = N.new('ShaderNodeNewGeometry'); v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 5; L.new(g.outputs['Position'], v.inputs['Vector']); x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = rgb(a); x.inputs[7].default_value = rgb(b); s = N.new('ShaderNodeSeparateColor'); L.new(v.outputs['Color'], s.inputs[0]); L.new(s.outputs[0], x.inputs[0])
    e = N.new('ShaderNodeTexVoronoi'); e.feature = 'DISTANCE_TO_EDGE'; e.inputs['Scale'].default_value = 5; L.new(g.outputs['Position'], e.inputs['Vector']); r = N.new('ShaderNodeMapRange'); r.inputs[2].default_value = .04; L.new(e.outputs[0], r.inputs[0]); y = N.new('ShaderNodeMix'); y.data_type = 'RGBA'; y.inputs[6].default_value = rgb('#14161a'); L.new(r.outputs[0], y.inputs[0]); L.new(x.outputs[2], y.inputs[7]); L.new(y.outputs[2], p.inputs['Base Color'])
def ciel(c):
    for w in list(bpy.data.worlds): bpy.data.worlds.remove(w)
    for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    kit_sky(c['haut'], c['milieu'], c['bas'], sun=c['sun'], sunE=c['E'], suncol=c['col'], strength=c['force'], clouds=c['nuage'], cscale=c.get('cs', 1.25), stars=0, hor=c.get('hor', .2), size=.012)
    if c.get('chaud'):   # la clarté du matin, renvoyée par les murs
        for x, y, z, e, co in ((-1, -9, 6, 380, (1, .93, .82)), (3, -4, 5, 130, (1, .9, .76)), (-3.4, 0, 4, 90, (1, .92, .8))):
            l = bpy.data.lights.new('matin', 'AREA'); l.energy = e; l.size = 4; l.color = co; l.use_shadow = True; o = bpy.data.objects.new('matin', l); o.location = (x, y, z); o.rotation_euler = (Vector((0, 1, .6))-Vector((x, y, z))).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
def matieres():
    vus = []
    for m in bpy.data.materials:
        if not m.use_nodes or not m.users: continue
        n = m.name.split('.')[0]; em = any(x.type == 'EMISSION' for x in m.node_tree.nodes)
        if not em: continue
        vus.append(n); l = n.lower()
        if l.startswith('win') or 'fen' in l: carreau(m)
        elif l.startswith(('rose', 'vit')): vitrail(m, '#2a3a5c', '#6a3440')
        elif l.startswith(('flamme', 'spark', 'braise', 'etin')): terne(m, '#ffffff', alpha=0.)
        elif l.startswith(('horl', 'cadran')): doux(m, '#efe6cf', .85)
        elif l.startswith('vue'): terne(m, '#ffffff', alpha=0.)
        elif l in ('lampg', 'lampe'): terne(m, '#dfe6e2', .08, 0, .8, .30)
        elif 'opale' in l: terne(m, '#efe9dc', .25)
        elif 'fenetre' in sys.argv: terne(m, '#ffffff', alpha=0.)   # les petites lumières des collines
        else: terne(m, '#d8d2c4', .4)
    print('LUMINEUX', vus, flush=True)
def mouille():   # la nuit les pavés luisent ; le jour ils ont séché
    for m in bpy.data.materials:
        if m.use_nodes and m.users and m.name.split('.')[0] in ('dalle', 'pave', 'stoneD', 'stone', 'paves'):
            for x in m.node_tree.nodes:
                if x.type == 'MIX' and x.data_type == 'FLOAT' and abs(x.inputs[3].default_value-.2) < 1e-4: x.inputs[3].default_value = .62
def nuance(nom, sat, val, teinte=.5):   # une matière un peu trop vive au soleil : on la calme
    for m in bpy.data.materials:
        if m.name.split('.')[0] != nom or not m.use_nodes: continue
        N = m.node_tree.nodes; L = m.node_tree.links; p = [x for x in N if x.type == 'BSDF_PRINCIPLED']
        if not p: continue
        b = p[0].inputs['Base Color']; h = N.new('ShaderNodeHueSaturation'); h.inputs['Hue'].default_value = teinte; h.inputs['Saturation'].default_value = sat; h.inputs['Value'].default_value = val
        if b.links: L.new(b.links[0].from_socket, h.inputs['Color'])
        else: h.inputs['Color'].default_value = b.default_value
        L.new(h.outputs[0], b)
# le fond de ville : de nuit, des blocs et quelques fenêtres suffisaient ; de jour, de vrais immeubles alignés, balcons, lucarnes et cheminées
def ville_jour(y0=30, y1=70, n=40, skip=None, z=0):
    import mon, lib; R = lib.R
    with kit.G.at(0, 0, -900): _ville(y0, y1, n, skip, z)   # le hasard du décor d'origine avance pareil : tout le reste reste à sa place
    st = R.getstate() if hasattr(R, 'getstate') else R.bit_generator.state; S0 = {k: list(v) if isinstance(v, list) else v for k, v in kit.G.sem.items()}
    for q, (yy, dz, pas) in enumerate(((y0+1.5, 0, 0), (y0+13, 1.5, 4.2), (y0+27, 4.5, 2))):
        x = -62+pas; k = q*3
        while x < 62:
            w = (7.2, 8.6, 6.6, 9.2, 7.8)[k % 5]; cx = x+w/2
            if not (skip and q == 0 and (skip(x+.6) or skip(cx) or skip(x+w-.6))):
                with kit.G.at(cx, yy+(k*7 % 3)*.25, z+dz): kit.house(w-.12, 5, (3, 4, 4, 3, 4)[(k+q) % 5], ('lime', 'plasterD', 'lime', 'plasterC', 'plasterA')[(k*2+q) % 5], False, 'mansard', 'slate', 2.5, shut=(None, 'woodB', None, 'woodG')[k % 4], dorm=2, jetty=.02, balc=(.5, .2, .35)[k % 3], flowers=.12)
            x += w; k += 1
    if hasattr(R, 'setstate'): R.setstate(st)
    else: R.bit_generator.state = st
    for k, v in S0.items(): kit.G.sem[k] = v
os.environ.setdefault('RICHE', '1')
import mon; _ville = mon.ville_fond; mon.ville_fond = ville_jour
kit_sky = kit.sky; _g = kit._go0
def _jour(name, cam, groups=(), **k):
    name in EXTRA and EXTRA[name](); kit.G.flush(); c = dict(CIEL, **LIEU.get(name, {})); matieres(); mouille(); nuance('slate', .5, 1.02, .485); nuance('dalle', .8, 1.12); [nuance(q, .84, 1.04, .515) for q in ('gazon', 'grass', 'herbe')]; eau_jour(); kit.G.sem['lamps'] = []; ciel(c); f_ = k.get('fog'); k['fog'] = ('#c4d6e6', (f_[1] if f_ else 40)*1.15, (f_[2] if f_ else 140)*1.5, .42)
    for q in (kit.ASP, kit.FLAQ, kit.ZMAX):
        if isinstance(q, dict) and name in q and q is kit.ASP: q[name+'_j'] = q[name]
    return _g(name+'_j', cam, (), **k)
kit._go0 = _jour; kit.walkgrid = lambda *a, **k: None
ENV = {'__name__': '__main__', '__file__': f}; exec(compile(open(f).read().replace("'arc.py'", "'arc_v1.py'") if f == 'pano.py' else open(f).read(), f, 'exec'), ENV)
