# Les gares de 1889 : locomotives à vapeur, voitures de voyageurs, verrière, vapeur, hall (fleuriste, charrette, kiosque, horloge)
from riche import *; from mon import *; import ens as E_
import bpy

def mats():
    M('locoV', '#1f6a44', '#124228', scale=2, bump=.05, var=.08, rough=.2, coat=.9)       # vert de la Compagnie de l'Ouest
    M('locoM', '#7a2620', '#4a1210', scale=2, bump=.05, var=.08, rough=.2, coat=.9)       # brun-rouge de la Compagnie du Nord
    M('fume', '#16161a', '#0a0a0c', scale=4, bump=.3, var=.1, rough=.55)
    M('rouge', '#a8281e', '#6a1610', scale=3, bump=.1, var=.08, rough=.4)
    M('teck', '#8a5430', '#5a3018', scale=1.4, bump=.3, var=.2, grain=(5, .6), rough=.45, coat=.3)
    M('teckF', '#4a2a16', '#2e180c', scale=1.4, bump=.3, var=.2, rough=.5)
    pierre('marbreG', '#b0a496', '#8a8076', '#c0b4a6', '#dcd0c0', '#3a332e', var=.2, sc=1.3, mq=.2, humide=.6); pierre('stone', '#b8aa94', '#94866e', '#c8baa2', '#e0d2ba', '#40382e', var=.17, sc=1.4, mq=.35, humide=.45); pierre('stoneD', '#8a7e6e', '#6a6052', '#9a8e7c', '#b4a894', '#2e2822', var=.18, sc=1.5, mq=.4)
    M('ballast', '#3a3632', '#22201e', scale=9, bump=.9, var=.4)
    M('rail', '#7a7a80', '#4a4a50', scale=6, bump=.1, var=.1, rough=.25, metal=.9)
    Glow('verre', '#22386e', .34, .5, '#3c4a88')
    M('email', '#22468a', '#16306a', scale=2, bump=.05, var=.05, rough=.2); M('emailB', '#f2eee2', '#d8d2c2', scale=2, bump=.05, var=.05, rough=.2)
    M('ardoise', '#1e2420', '#121614', scale=3, bump=.1, var=.1, rough=.6)
    M('vertM', '#2e5a3a', '#1c3a24', scale=2, bump=.15, var=.1, rough=.45)
    pierre('pierreG', '#cbbb9a', '#a8946e', '#dccba8', '#f0e2c4', '#54483a', var=.15, sc=1.1, mq=.3)
    Glow('fen', '#ffc878', 2.4, .3, '#f09040'); Glow('phare', '#fff0c0', 16, .1, '#ffd890'); M('acierP', '#c8ccd4', '#8a8e98', metal=1, rough=.2, scale=4, bump=.05, var=.1); Glow('foyer', '#ff7a24', 9, .4, '#ffc050'); M('lisere', '#f0c868', '#c89a40', metal=.8, rough=.3, bump=0, var=.05); M('murC', '#7a3a2a', '#5a261a', scale=1.6, bump=.2, var=.1); Glow('cadran', '#fff4d8', 3.2, .1, '#ffe8b0'); Glow('cadranE', '#f6ecd4', 1.5, .15, '#f0dcb0')

# ------------------------------------------------------------------ la vapeur : des nuages en volume (Cycles)
def _vol_mat(dens=.5):
    n = 'vapeur%.2f' % dens
    if n in bpy.data.materials: return bpy.data.materials[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; N.clear()
    o = N.new('ShaderNodeOutputMaterial'); v = N.new('ShaderNodeVolumePrincipled'); v.inputs['Color'].default_value = (.92, .92, .95, 1); v.inputs['Anisotropy'].default_value = .35
    tc = N.new('ShaderNodeTexCoord'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.6; nz.inputs['Detail'].default_value = 8; nz.inputs['Roughness'].default_value = .62; L.new(tc.outputs['Object'], nz.inputs['Vector'])
    gr = N.new('ShaderNodeTexGradient'); gr.gradient_type = 'SPHERICAL'; L.new(tc.outputs['Object'], gr.inputs['Vector'])
    mr = N.new('ShaderNodeMapRange'); L.new(nz.outputs['Fac'], mr.inputs['Value']); mr.inputs['From Min'].default_value = .4; mr.inputs['From Max'].default_value = .72; mr.inputs['To Max'].default_value = dens
    g2 = N.new('ShaderNodeMath'); g2.operation = 'POWER'; g2.inputs[1].default_value = 2.2; L.new(gr.outputs['Fac'], g2.inputs[0])
    mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; L.new(mr.outputs[0], mu.inputs[0]); L.new(g2.outputs[0], mu.inputs[1])
    L.new(mu.outputs[0], v.inputs['Density']); L.new(v.outputs[0], o.inputs['Volume'])
    v.inputs['Absorption Color'].default_value = (.85, .85, .9, 1); v.inputs['Emission Color'].default_value = (1, .93, .85, 1)
    em = N.new('ShaderNodeMath'); em.operation = 'MULTIPLY'; em.inputs[1].default_value = .55; L.new(mu.outputs[0], em.inputs[0]); L.new(em.outputs[0], v.inputs['Emission Strength']); return m

def _vapM():
    """la vapeur en nuages légers : bords fondus, volutes, dessus clair et dessous gris-bleu (même recette que la fumée de l'usine)"""
    if 'vapP' in MATS: return
    m = bpy.data.materials.new('vapP'); m.use_nodes = True; T = m.node_tree; N, L = T.nodes, T.links; N.clear()
    out = N.new('ShaderNodeOutputMaterial'); mx = N.new('ShaderNodeMixShader'); tr = N.new('ShaderNodeBsdfTransparent'); em = N.new('ShaderNodeEmission'); df = N.new('ShaderNodeBsdfDiffuse'); ad = N.new('ShaderNodeAddShader'); lw = N.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .5
    gm = N.new('ShaderNodeNewGeometry'); sp = N.new('ShaderNodeSeparateXYZ'); L.new(gm.outputs['Normal'], sp.inputs[0]); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = .85; nz.inputs['Detail'].default_value = 6; nz.inputs['Roughness'].default_value = .6; L.new(gm.outputs['Position'], nz.inputs['Vector'])
    def mt(op, a, b, c=None):
        o = N.new('ShaderNodeMath'); o.operation = op; o.use_clamp = op == 'MULTIPLY_ADD'
        for k, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): o.inputs[k].default_value = v
            else: L.new(v, o.inputs[k])
        return o.outputs[0]
    oi = N.new('ShaderNodeObjectInfo'); al = mt('POWER', mt('SUBTRACT', 1, lw.outputs['Facing']), 2.0); al = mt('MULTIPLY', al, mt('MULTIPLY_ADD', nz.outputs['Fac'], 2.8, -.95)); al = mt('MULTIPLY', al, oi.outputs['Alpha'])
    cr = N.new('ShaderNodeValToRGB'); E = cr.color_ramp.elements; E[0].position = .1; E[0].color = (.10, .11, .20, 1); E[1].position = 1; E[1].color = (.62, .55, .48, 1); e = E.new(.55); e.color = (.30, .28, .34, 1)
    L.new(mt('MULTIPLY_ADD', sp.outputs[2], .42, mt('MULTIPLY', nz.outputs['Fac'], .95)), cr.inputs[0]); L.new(cr.outputs[0], em.inputs[0]); em.inputs[1].default_value = .55; df.inputs[0].default_value = (.5, .5, .54, 1)
    L.new(em.outputs[0], ad.inputs[0]); L.new(df.outputs[0], ad.inputs[1]); L.new(al, mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(ad.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], out.inputs[0]); MATS['vapP'] = m
    bpy.context.scene.cycles.transparent_max_bounces = 40
def vapeur(x, y, z, r, dens=.5, sx=1, sy=1, sz=1):
    _vapM(); rr = random.Random(int(x*31+y*17+z*7)); o = None
    if 'boule_v' not in bpy.data.meshes: bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=1); q = bpy.context.active_object; bpy.ops.object.shade_smooth(); q.data.name = 'boule_v'; q.data.materials.append(MATS['vapP']); bpy.data.objects.remove(q)
    for k in range(7):
        a, e = rr.uniform(0, 6.28), rr.uniform(-.9, 1.1); d = r*rr.uniform(.35, .85)*(k > 0); q = r*(rr.uniform(.4, .75) if k else .95)
        o = bpy.data.objects.new('vapeur', bpy.data.meshes['boule_v']); o.location = (x+d*math.cos(a)*math.cos(e)*sx, y+d*math.sin(a)*math.cos(e)*sy, z+d*math.sin(e)*sz); o.scale = (q*sx, q*sy, q*sz); o.color = (1, 1, 1, min(.62, .16+.11*dens)); bpy.context.scene.collection.objects.link(o)
    return o

def panache(x, y, z, n=6, r=.6, dy=.9, montee=.8, dens=.45, rr=None):
    rr = rr or random.Random(int(x*7+y*3))
    for k in range(n): vapeur(x+rr.uniform(-.35, .35)*k*.35, y+k*dy, z+k*montee+rr.uniform(0, .3), r*(1+k*.45), dens*(1-k*.09), 1.25, 1.1, .9)

# ------------------------------------------------------------------ roue de locomotive (dans le plan yz, axe x)
def roue(x, y, z, r, mat='rouge', spokes=14, side=1):
    with G.at(x, y, z, ry=pi/2):
        lathe(0, 0, -.07, [(r*.86, 0), (r, 0), (r, .14), (r*.86, .14)], 'iron', 32, cap=False)
        lathe(0, 0, -.06, [(r*.8, 0), (r*.86, 0), (r*.86, .12), (r*.8, .12)], mat, 32, cap=False)
        lathe(0, 0, -.08, [(.001, 0), (r*.2, 0), (r*.2, .16), (.001, .16)], mat, 16)
        for k in range(spokes): a = k*2*pi/spokes; line((math.cos(a)*r*.18, math.sin(a)*r*.18, 0), (math.cos(a)*r*.82, math.sin(a)*r*.82, 0), r*.045, mat, 5)
        if r > .6: plate([(r*.55*math.cos(t), r*.55*math.sin(t)) for t in np.linspace(.6, 2.2, 9)]+[(0, 0)], .0, .06, mat) if False else None

# ------------------------------------------------------------------ la locomotive, l'avant face à nous (vers -y), sur la voie x
def details_loco(coul):
    """rivets, porte de boîte à fumée, mains courantes, sifflet, tuyaux de cuivre, embiellage poli, filets dorés, foyer"""
    with G.at(0, .06, 2.15, rx=pi/2):
        [ball(.71*math.cos(a), .71*math.sin(a), .03, .028, 'acierP') for a in np.linspace(0, 2*pi, 25)[:-1]]; lathe(0, 0, .0, [(.52, 0), (.55, .0), (.55, .05), (.52, .05)], 'acierP', 40, cap=False); lathe(0, 0, .02, [(.1, 0), (.1, .1), (0, .12)], 'brass', 18)
        [box(q*.62, z, .06, .34, .07, .04, 'fume', .01) for q in (-1,) for z in (-.22, .22)]; [line((0, 0, .1), (.2*math.cos(a), .2*math.sin(a), .13), .022, 'acierP', 6) for a in (.6, 2.4)]
    lathe(0, -.02, 3.12, [(.13, 0), (.15, .04), (.15, .24), (.1, .32), (.04, .38)], 'brass', 18); ball(0, -.12, 3.27, .115, 'phare', (1, .5, 1)); lamp_light(0, -.6, 3.25, None, 120, (1, .88, .6), .08)
    for s in (-1, 1):
        tube([(s*.9, .9, 2.55), (s*.98, 1.6, 2.6), (s*.98, 6.4, 2.6)], .022, 'acierP', 7); [line((s*.8, y, 2.52), (s*.98, y, 2.6), .02, 'brass', 5) for y in (1.7, 3.2, 4.7, 6.2)]
        tube([(s*.72, 5.9, 2.75), (s*.95, 5.4, 2.2), (s*1.02, 4.2, 1.9), (s*1.02, 2.4, 1.7), (s*1.0, 1.9, 1.3)], .04, 'copper', 8); tube([(s*.9, 6.4, 1.55), (s*1.0, 5.0, 1.5), (s*1.0, 3.0, 1.5)], .028, 'copper', 7)
        with G.at(s*1.0, .68, .95, rx=pi/2): lathe(0, 0, 0, [(.001, 0), (.33, 0), (.35, .05), (.2, .09), (0, .1)], 'brass', 24); [ball(.27*math.cos(a), .27*math.sin(a), .07, .025, 'acierP') for a in np.linspace(0, 2*pi, 9)[:-1]]
        bx(s*1.0-.05, s*1.0+.05, 2.3, 3.9, .9, 1.0, 'acierP', .015); tube([(s*1.14, 2.6, .95), (s*1.16, 5.5, .55)], .055, 'acierP', 8); bx(s*1.17-.035, s*1.17+.035, 3.5, 7.5, .5, .62, 'acierP', .02); [ball(s*1.21, y, .56, .09, 'acierP') for y in (3.6, 5.5, 7.4)]
        [bx(s*1.265-.006, s*1.265+.006, a, b, c, d, 'lisere', .002) for a, b, c, d in ((6.75, 8.75, 1.5, 1.53), (6.75, 8.75, 3.3, 3.33), (6.75, 6.78, 1.5, 3.33), (8.72, 8.75, 1.5, 3.33))]; bx(s*1.25-.06, s*1.25+.06, 8.9, 8.96, 1.2, 3.4, 'brass', .01)
        [bx(s*1.42-.1, s*1.42+.1, y, y+.3, .32+.0, .36, 'fume', .01) for y in (7.0,)]
        with G.at(s*1.0, -.66, 1.05, rx=pi/2): lathe(0, 0, 0, [(.001, .02), (.26, .02), (.27, .05), (.26, .08), (.001, .1)], 'acierP', 24)
        with G.at(s*1.18, 5.5, 1.62, rz=s*pi/2): lathe(0, 0, -.0, [(0, 0)], 'brass', 3) if False else None
    [ball(q, -.14, z, .026, 'acierP') for q in np.linspace(-1.35, 1.35, 15) for z in (.82, 1.28)]; bx(-1.47, 1.47, -.135, -.12, 1.0, 1.1, 'lisere', .002)
    [chaine(q*.12, -.2, .55, .98, .03) if 'chaine' in globals() else tube([(q*.12, -.18, .98), (q*.1, -.3, .7), (q*.02, -.28, .52)], .03, 'fume', 6) for q in (-1, 1)]
    lathe(.32, 5.9, 3.0, [(.03, 0), (.03, .3), (.07, .32), (.07, .46), (.02, .52)], 'brass', 12); lathe(-.32, 5.9, 3.0, [(.05, 0), (.05, .34), (.08, .36), (.0, .4)], 'brass', 12)
    lathe(0, 2.1, 2.9, [(.24, 0), (.26, .2), (.2, .4), (0, .44)], coul, 20)
    bx(-.7, .7, 5.7, 6.5, .42, .5, 'foyer', .01); lamp_light(0, 6.1, .35, None, 70, (1, .45, .14), .2); lamp_light(0, 7.7, 2.4, None, 60, (1, .6, .28), .2)
AFF = (('BRETAGNE', 5, 'murC'), ('NORMANDIE', 10, 'vertM'), ('PARIS LA NUIT', 1, 'email'), ('MONTMARTRE', 0, 'murC'), ('LES QUAIS', 4, 'vertM'), ('EXPOSITION 1889', 3, 'email'), ('LE CABARET', 2, 'murC'), ('VERSAILLES', 7, 'vertM'))
def affiche_v(k, x, z, h=1.7, y=-.1):
    """affiche de voyage encadrée : une vue peinte et son titre"""
    t, p, c = AFF[k % 8]; w = h*.72; bx(x-w/2-.08, x+w/2+.08, y, y+.06, z-.08, z+h+.08, 'brass', .015); bx(x-w/2, x+w/2, y-.012, y+.02, z, z+h, c, .004); E_._quad('pt%02d' % (p+1), [(x-w/2+.06, y-.018, z+h*.2), (x+w/2-.06, y-.018, z+h*.2), (x+w/2-.06, y-.018, z+h-.06), (x-w/2+.06, y-.018, z+h-.06)], .4); text(t, x, y-.02, z+h*.1, min(.17, 1.45*w/len(t)), 'cadran')
def applique_g(x, z, y=-.1, E=110):
    """bec de gaz mural à globe opalin"""
    lathe(x, y+.03, z-.1, [(.08, 0), (.1, .08), (.06, .2), (0, .24)], 'brass', 12); tube([(x, y, z), (x, y-.18, z-.06), (x, y-.32, z+.04), (x, y-.32, z+.12)], .022, 'brass', 7); lathe(x, y-.32, z+.12, [(.05, 0), (.13, .08), (.15, .2), (.1, .32), (.06, .34)], 'phareG', 16); lamp_light(x, y-.42, z+.26, None, E, (1, .66, .34), .12)
def mur_gare(x0, x1, h, pas=5.0, k0=0, haut=True, fen=True):
    """grand mur de gare (face à -y local) : soubassement de granit, assises de pierre, pilastres à chapiteau, baies cintrées, affiches, becs de gaz, corniche"""
    if 'phareG' not in MATS: Glow('phareG', '#ffe2a8', 6, .1, '#fff0cc')
    n = max(1, int((x1-x0)/pas+.5)); p = (x1-x0)/n; X = [x0+p*(q+.5) for q in range(n)]; B_ = [x for q, x in enumerate(X) if (q+k0) % 2 == 0 and fen]; zb, wb, hb = 1.7, 2.0, h*.62-.6
    dn = lambda x, z: any((abs(x-c) < wb/2+.3 and zb-.1 < z < zb+hb-wb/2) or math.hypot(x-c, z-(zb+hb-wb/2)) < wb/2+.26 and z > zb+hb-wb/2-.1 for c in B_)
    masonry(x0, x1, 1.2, h-.5, 0, 'pierreG', .95, .46, .12, skip=dn, core=False, jit=.008); bx(x0, x1, .02, .5, 0, h, 'stone', 0); masonry(x0, x1, 0, 1.12, -.08, 'stoneD', 1.1, .38, .16, core=False); bx(x0, x1, -.26, .05, 1.1, 1.24, 'stone', .04)
    for c in B_:
        ring(wb, hb, .4, -.24, .05, 'stone', c, zb, n=13); plate(arch(wb+.02, hb, n=14, x=c, z=zb), -.0, .015, 'fen'); bx(c-.2, c+.2, -.34, 0, zb+hb-.02, zb+hb+.5, 'stone', .04); bx(c-wb/2-.5, c+wb/2+.5, -.34, .05, zb-.18, zb, 'stone', .04)
        [line((c-wb/2+wb*q/4, -.04, zb), (c-wb/2+wb*q/4, -.04, zb+hb-(0 if q == 2 else .28)), .032, 'ironG', 6) for q in (1, 2, 3)]; [line((c-wb/2, -.04, z), (c+wb/2, -.04, z), .028, 'ironG', 6) for z in np.arange(zb+.8, zb+hb-.7, .8)]
    for q, c in enumerate(X):
        if c not in B_: affiche_v(q+k0, c-.75, 1.75, 1.9, -.18); affiche_v(q+k0+3, c+.75, 1.75, 1.9, -.18)
    for q in range(n+1):
        x = x0+p*q; bx(x-.34, x+.34, -.3, .05, 0, h-.9, 'stone', .04); bx(x-.46, x+.46, -.42, .05, 0, 1.0, 'stoneD', .05); bx(x-.44, x+.44, -.4, .05, h-1.15, h-.95, 'stone', .04); bx(x-.52, x+.52, -.48, .05, h-.95, h-.75, 'stone', .04); applique_g(x, 3.4, -.3)
    bx(x0-.2, x1+.2, -.5, .3, h-.5, h-.25, 'stone', .05); bx(x0-.2, x1+.2, -.7, .3, h-.25, h, 'stone', .06); [bx(x-.1, x+.1, -.55, -.1, h-.75, h-.5, 'stone', .03) for x in np.arange(x0+.3, x1, .7)]
def nuit_gare(lune=1.0):
    sky('#0a1130', '#1e2862', '#4a4280', sun=(-.5, -.5, .55), sunE=.6*lune, suncol=(.62, .74, 1), strength=.42, clouds=('#646eaa', .75), cscale=1.5, hor=.15, stars=3)
from inter import chaine
def locomotive(x, y0, coul='locoV', num='120', nom=None):
    with G.at(x, y0, 0):
        bx(-1.05, 1.05, .2, 9.0, .85, 1.2, 'fume', .03)                            # le châssis
        bx(-1.45, 1.45, -.12, .2, .75, 1.35, 'rouge', .03)                          # la traverse rouge
        for s in (-1, 1):
            tube([(s*1.0, .0, 1.05), (s*1.0, -.55, 1.05)], .1, 'iron', 10); cyl(s*1.0, -.55, 1.05, .2, .02, 'iron') if False else None
            with G.at(s*1.0, -.6, 1.05, rx=pi/2): lathe(0, 0, 0, [(.001, 0), (.24, 0), (.24, .06), (.001, .06)], 'iron', 20)
            with G.grp(None): lathe(s*.75, .05, 1.42, [(.0, 0), (.1, 0), (.12, .12), (.1, .26), (0, .3)], 'fume', 12); ball(s*.75, -.05, 1.56, .08, 'phare', (1, .5, 1))
            lamp_light(s*.75, -.35, 1.56, None, 60, (1, .9, .65), .06)
            tube([(s*1.0, .7, .95), (s*1.0, 2.3, .95)], .34, 'fume', 16)          # les cylindres
            bx(s*1.08-.08, s*1.08+.08, .3, 8.8, 1.2, 1.3, coul, .02)                 # le tablier
        tube([(0, .2, 2.15), (0, 1.5, 2.15)], .92, 'fume', 32); tube([(0, 1.5, 2.15), (0, 6.6, 2.15)], .86, coul, 32)   # boîte à fumée et chaudière
        with G.at(0, .19, 2.15, rx=pi/2): lathe(0, 0, 0, [(.001, 0), (.78, 0), (.8, .04), (.6, .12), (.001, .14)], 'fume', 32)
        line((0, .02, 2.15), (0, -.04, 2.15), .06, 'brass'); bx(-.32, .32, .05, .12, 1.45, 1.66, 'brass', .02); text(num, 0, .03, 1.555, .16, 'fume')
        for yb in (2.0, 3.6, 5.2):
            with G.at(0, yb, 2.15, rx=pi/2): lathe(0, 0, -.04, [(.875, 0), (.89, 0), (.89, .08), (.875, .08)], 'brass', 36, cap=False)
        lathe(0, .85, 2.95, [(.26, 0), (.2, .3), (.19, .95), (.32, 1.25), (.34, 1.38)], 'fume', 20)             # la cheminée
        lathe(0, .85, 4.33, [(.34, 0), (.36, .05), (.3, .08)], 'copper', 20)
        lathe(0, 3.4, 2.85, [(.42, 0), (.36, .25), (.3, .42), (.14, .55), (0, .58)], 'brass', 20)            # le dôme de cuivre
        lathe(0, 5.3, 2.9, [(.16, 0), (.14, .32), (.2, .38), (0, .44)], 'brass', 14); line((0, 5.6, 3.0), (0, 5.6, 3.35), .03, 'brass')
        # l'abri du mécanicien, ses lucarnes rondes éclairées
        bx(-1.25, 1.25, 6.6, 8.9, 1.2, 3.5, coul, .05); bx(-1.15, 1.15, 6.6, 8.9, 1.2, 1.4, 'fume', .02)
        for s in (-.55, .55):
            with G.at(s, 6.58, 2.85, rx=pi/2): lathe(0, 0, 0, [(.001, 0), (.25, 0), (.25, .03), (.001, .03)], 'fen', 18); lathe(0, 0, -.02, [(.25, 0), (.3, 0), (.3, .06), (.25, .06)], 'brass', 18, cap=False)
        for k in range(9): t = k/8*pi; box(-1.32*math.cos(t), 7.75, 3.5+.26*math.sin(t), .5, 2.5, .07, coul, .02, ry=math.atan(.26*math.cos(t)/(1.32*math.sin(t)+.05)))
        bx(-1.3, 1.3, 6.5, 9.0, 3.5, 3.62, 'fume', .03)
        for s in (-1, 1): bx(s*1.24-.02, s*1.24+.02, 7.2, 8.5, 1.9, 2.9, 'fen', .01)
        # les roues : petite roue porteuse, trois grandes roues motrices couplées, bielles
        for s in (-1, 1):
            roue(s*.98, 1.55, .55, .55, 'rouge', 10);
            for yy in (3.6, 5.5, 7.4): roue(s*.98, yy, .9, .9, 'rouge', 16)
            line((s*1.1, 3.6, .7), (s*1.1, 7.4, .7), .055, 'zinc'); line((s*1.08, 2.3, .95), (s*1.1, 3.6, .7), .05, 'zinc')
            bx(s*1.02-.04, s*1.02+.04, 3.0, 8.0, 1.75, 1.85, 'brass', .01)
        details_loco(coul)
        if nom: bx(-.9, .9, 6.56, 6.6, 1.55, 1.8, 'brass', .02); text(nom, 0, 6.54, 1.675, .17, 'fume')
    # le tender, charbon et eau
    with G.at(x, y0+9.3, 0):
        bx(-1.2, 1.2, 0, 5.2, .85, 1.15, 'fume', .03); bx(-1.25, 1.25, 0, 5.2, 1.15, 2.85, coul, .05); bx(-1.15, 1.15, .1, 3.0, 2.85, 3.25, 'black', .3)
        blobs([(random.uniform(-1, 1), random.uniform(.2, 2.9), 3.15+random.random()*.2) for _ in range(60)], [(.25, .22, .18)]*60, 'black')
        bx(-1.27, 1.27, 0, 5.2, 2.8, 2.88, 'brass', .01)
        for s in (-1, 1):
            for yy in (1.0, 2.6, 4.2): roue(s*.98, yy, .5, .5, 'rouge', 10)
    return y0+14.8

# ------------------------------------------------------------------ voiture de voyageurs en teck (compartiments, fenêtres éclairées)
def voiture(x, ya, yb, cl='teck', classe='2'):
    with G.at(x, 0, 0):
        bx(-1.2, 1.2, ya, yb, .75, 1.05, 'fume', .03)
        bx(-1.42, 1.42, ya, yb, 1.05, 3.15, cl, .06); bx(-1.44, 1.44, ya, yb, 1.05, 1.35, 'teckF', .04)
        n = int((yb-ya)/1.5)
        for s in (-1, 1):
            for i in range(n):
                y = ya+(i+.5)*(yb-ya)/n
                if i % 3 == 1: bx(s*1.43-.02, s*1.43+.02, y-.42, y+.42, 1.4, 2.95, 'teckF', .02); bx(s*1.45-.015, s*1.45+.015, y-.3, y+.3, 2.2, 2.75, 'fen', .01); line((s*1.47, y+.3, 1.9), (s*1.47, y+.3, 2.2), .015, 'brass')
                else: bx(s*1.45-.015, s*1.45+.015, y-.48, y+.48, 2.05, 2.8, 'fen', .01); bx(s*1.44-.03, s*1.44+.03, y-.53, y+.53, 1.98, 2.05, 'teckF', .01)
            bx(s*1.44-.02, s*1.44+.02, ya, yb, 2.86, 2.92, 'brass', .005)
            text(classe, s*1.46, (ya+yb)/2, 1.7, .28, 'brass', rz=-s*pi/2)
        for k in range(9): t = k/8*pi; box(0, (ya+yb)/2, 3.15+.32*math.sin(t), 2.9*abs(math.cos(t))+.2 if False else 2.95, yb-ya+.1, .07, 'zinc', .02, ry=(t-pi/2)*.22)
        bx(-1.48, 1.48, ya-.05, yb+.05, 3.12, 3.2, 'teckF', .02)
        for yy in (ya+1.5, yb-1.5):
            for s in (-1, 1):
                for d in (-.55, .55): roue(s*.98, yy+d, .48, .48, 'fume', 10)

def train(x, y0, coul, num, nom, n=5, cl='teck'):
    y = locomotive(x, y0, coul, num, nom) + .3
    for k in range(n): voiture(x, y, y+12.5, cl, '1' if k == 1 else '2'); y += 12.8
    panache(x, y0+.85, 4.6, 8, .55, .8, .75, 3.8)                                   # la cheminée fume
    for s in (-1, 1): vapeur(x+s*1.4, y0+1.2, .6, .7, 2.6, 1.8, 1.4, .6)
    for (dx, dy, z, r, d) in ((.3, 2.6, 6.6, 1.5, 2.4), (-.6, 5.5, 8.0, 2.1, 1.8), (.8, 9.5, 9.2, 2.7, 1.3), (-.4, 14, 10.2, 3.2, .9)): vapeur(x+dx, y0+dy, z, r, d, 1.3, 1.2, .8)           # la vapeur des cylindres, au ras des rails

# ------------------------------------------------------------------ voies, quais, heurtoirs
def voie(x, y0, y1):
    bx(x-1.6, x+1.6, y0, y1, -.06, .0, 'ballast', 0)
    boxes([(x, y, .03) for y in np.arange(y0+.3, y1, .62)], (2.6, .26, .08), 'wood', .02)
    for s in (-1, 1): bx(x+s*.72-.04, x+s*.72+.04, y0, y1, .07, .2, 'rail', .01)
    # le heurtoir, en bout de voie
    with G.at(x, y0-.1, 0):
        bx(-1.4, 1.4, -.4, .2, 0, .9, 'teckF', .04); bx(-1.5, 1.5, -.45, .25, .9, 1.05, 'fume', .03); bx(-1.5, 1.5, -.47, -.43, .92, 1.03, 'clothW', .01)
        for s in (-1, 1): tube([(s*1.0, .25, 1.07), (s*1.0, .7, 1.07)], .12, 'iron', 10)

# ------------------------------------------------------------------ la verrière : fermes métalliques et vitrage (axe des voies = y)
def verriere(x0, x1, y0, y1, h0, h1, pas=5.0, style='gable', mat='ironG'):
    w = x1-x0; xc = (x0+x1)/2
    def prof(u):  # hauteur du toit à l'abscisse u in [0,1]
        if style == 'gable': return h0+(h1-h0)*(1-abs(2*u-1))
        return h0+(h1-h0)*math.sqrt(max(0, 1-(2*u-1)**2))
    U = np.linspace(0, 1, 25)
    for y in np.arange(y0, y1+.01, pas):
        P = [(x0+u*w, y, prof(u)) for u in U]; tube(P, .1, mat, 6)
        Q = [(x0+u*w, y, prof(u)-(.9 if 0.04 < u < .96 else .3)*min(1, 4*u*(1-u)*1.3)) for u in U]; tube(Q, .06, mat, 6)
        for i in range(0, 25, 2): line(P[i], Q[min(24, i+1)], .035, mat, 4); line(Q[min(24, i+1)], P[min(24, i+2)], .035, mat, 4)
        for s in (x0, x1): cyl(s, y, 0, .2, h0, mat, 12); lathe(s, y, h0-.4, [(.2, 0), (.42, .4)], mat, 12, cap=False)
    # pannes et vitrage
    for i in range(24):
        a, b = U[i], U[i+1]; za, zb = prof(a), prof(b)
        for y in np.arange(y0, y1-.01, pas):
            quad((x0+a*w, y, za+.02), (x0+b*w, y, zb+.02), (x0+b*w, y+pas, zb+.02), (x0+a*w, y+pas, za+.02), 'verre' if i % 6 not in (0,) else 'zinc')
        line((x0+a*w, y0, za+.05), (x0+a*w, y1, za+.05), .03, mat, 4)
    # le lanterneau, au faîte
    if style == 'gable': bx(xc-1.2, xc+1.2, y0, y1, h1+.05, h1+.9, 'verre', .02); bx(xc-1.4, xc+1.4, y0, y1, h1+.9, h1+1.05, 'zinc', .02)

# ------------------------------------------------------------------ le hall : fleuriste, charrette, kiosque, horloge, bancs, bagages
def fleuriste(x, y, rz=0):
    with G.at(x, y, 0, rz=rz):
        bx(-1.5, 1.5, -.5, .5, 0, .85, 'woodG', .04); bx(-1.6, 1.6, -.58, .58, .85, .92, 'woodL', .03)
        for s in (-1, 1): line((s*1.5, -.5, .92), (s*1.5, -.5, 2.35), .04, 'ironG'); line((s*1.5, .5, .92), (s*1.5, .5, 2.6), .04, 'ironG')
        awning(0, 2.4, 3.3, 1.3, .35, 'vertM', 'clothW') if False else None
        for k in range(10): t = k/9; G.add([(-1.7+3.4*t, -.85, 2.3), (-1.7+3.4*(t+.1), -.85, 2.3), (-1.7+3.4*(t+.1), .6, 2.75), (-1.7+3.4*t, .6, 2.75)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'vertM' if k % 2 else 'clothW')
        text('FLEURS', 0, -.6, .5, .26, 'clothW')
        R2 = random.Random(int(x*13))
        for i, (px, py) in enumerate([(-1.1, -.15), (-.55, .1), (0, -.15), (.55, .1), (1.1, -.15), (-.8, -.75), (.8, -.75)]):
            z0 = .92 if i < 5 else 0
            cyl(px, py, z0, .2, .38, 'zinc', 14); fl = R2.choice(['flower', 'flowerV', 'clothW', 'flower'])
            blobs([(px+R2.uniform(-.18, .18), py+R2.uniform(-.15, .15), z0+.45+R2.uniform(0, .3)) for _ in range(14)], [(.1, .1, .1)]*14, fl)
            leaves([(px+R2.uniform(-.2, .2), py+R2.uniform(-.2, .2), z0+.35+R2.uniform(0, .25)) for _ in range(40)], .07, 'leaf')
        lamp_light(0, -.2, 2.1, None, 60, (1, .8, .55), .08)
    G.sem['block'].append((x, y, 1.6))

def charrette_b(x, y):
    with G.at(x, y, 0):
        bx(-.9, .9, -.42, .42, .5, .95, 'woodL', .03); bx(-.98, .98, -.48, .48, .95, 1.0, 'wood', .02)
        roue(-.0, .0, .42, .42, 'wood', 10) if False else None
        with G.at(.35, -.5, .42, rx=0):
            with G.at(0, 0, 0, rz=pi/2): roue(0, 0, 0, .42, 'wood', 10)
        for s in (-1, 1): line((s*.9, -.42, 1.0), (s*.9, -.42, 2.0), .03, 'wood'); line((s*.9, .42, 1.0), (s*.9, .42, 2.0), .03, 'wood')
        for k in range(8): t = k/7; G.add([(-1.05+2.1*t, -.7, 2.0), (-1.05+2.1*(t+1/7), -.7, 2.0), (-1.05+2.1*(t+1/7), .55, 2.25), (-1.05+2.1*t, .55, 2.25)], [np.array([[0, 1, 2, 3], [3, 2, 1, 0]])], 'clothR' if k % 2 else 'clothW')
        for i in range(5): cyl(-.7+i*.13, .2, 1.0, .045, .26, 'glass', 10)
        for i in range(4): blobs([(.1+i*.15, -.05, 1.05)], [(.12, .12, .05)], 'woodL')
        cyl(.6, .2, 1.0, .1, .14, 'copper', 14); tube([(-1.0, -.2, .7), (-1.9, -.2, .55)], .03, 'wood'); tube([(-1.0, .2, .7), (-1.9, .2, .55)], .03, 'wood')
        flamme_huile(.85, -.5, 1.74, .6)
        lamp_light(.85, -.6, 1.85, None, 30, (1, .75, .45), .05)
    G.sem['block'].append((x, y, 1.1))

def kiosque(x, y):
    with G.at(x, y, 0):
        lathe(0, 0, 0, [(1.15, 0), (1.15, .9)], 'ironG', 8); lathe(0, 0, .9, [(1.18, 0), (1.18, .06)], 'woodL', 8)
        for k in range(8): a = k*pi/4+pi/8; line((1.12*math.cos(a), 1.12*math.sin(a), .96), (1.12*math.cos(a), 1.12*math.sin(a), 2.2), .035, 'ironG')
        lathe(0, 0, 2.2, [(1.4, 0), (1.45, .08), (.9, .55), (.25, .9), (.12, 1.2), (0, 1.35)], 'ironG', 8)
        for k in range(8):
            a = k*pi/4; box(1.13*math.cos(a), 1.13*math.sin(a), 1.55, .75, .02, 1.0, ['paper', 'clothB', 'paper', 'clothR', 'paper', 'brass', 'paper', 'clothW'][k], .003, rz=a+pi/2)
        text('JOURNAUX', 0, -1.47, 2.36, .17, 'brass', rx=pi/2+.48)
        lamp_light(0, -1.4, 2.0, None, 45, (1, .78, .5), .08)
    G.sem['block'].append((x, y, 1.5))

def horloge(x, y, z, r=1.0, mat='ironG'):
    with G.at(x, y, z, rx=pi/2):
        lathe(0, 0, -.18, [(.001, 0), (r, 0), (r+.12, .06), (r+.12, .3), (r, .36), (.001, .36)], mat, 40)
        lathe(0, 0, -.2, [(.001, 0), (r*.92, 0), (r*.92, .02), (.001, .02)], 'cadran', 40)
    for k in range(12):
        a = k*pi/6; bx(x+math.sin(a)*r*.78-.03, x+math.sin(a)*r*.78+.03, y-.24, y-.22, z+math.cos(a)*r*.78-.08, z+math.cos(a)*r*.78+.08, 'black', 0)
    line((x, y-.25, z), (x+r*.42*math.sin(-.9), y-.25, z+r*.42*math.cos(-.9)), .035, 'black'); line((x, y-.26, z), (x+r*.7*math.sin(2.1), y-.26, z+r*.7*math.cos(2.1)), .025, 'black')

def tableau(x, y, z, titre='DÉPARTS', lignes=()):
    bx(x-2.2, x+2.2, y, y+.12, z, z+2.0, 'woodR', .04); bx(x-2.05, x+2.05, y-.02, y, z+.12, z+1.88, 'ardoise', .01)
    text(titre, x, y-.03, z+1.62, .3, 'clothW')
    for i, l in enumerate(lignes): text(l, x-1.9, y-.03, z+1.22-i*.36, .19, 'clothW', align='LEFT')

def bagages(x, y):
    with G.at(x, y, 0):
        bx(-.9, .9, -.5, .5, .38, .48, 'wood', .02); [roue(s*.7, 0, .2, .2, 'iron', 6) for s in (-1, 1)] if False else None
        for s in (-1, 1):
            with G.at(s*.65, -.52, .2, rz=pi/2): roue(0, 0, 0, .2, 'iron', 6)
        tube([(.9, 0, .45), (1.6, 0, 1.2)], .03, 'iron'); line((1.6, -.3, 1.2), (1.6, .3, 1.2), .03, 'iron')
        bx(-.8, .1, -.42, .42, .48, 1.0, 'woodR', .03); bx(-.82, .12, -.44, .44, .7, .74, 'brass', .01); bx(.15, .82, -.35, .3, .48, .85, 'cloth', .04); bx(-.6, .0, -.3, .3, 1.0, 1.3, 'woodL', .03); bx(.25, .65, -.2, .2, .85, 1.08, 'woodB', .03)
    G.sem['block'].append((x, y, 1.0))

def globe(x, y, z, n, E=420, h=None):
    suspension(x, y, z, n, E, h)

def panneau(x, y, z, t, w=1.5):
    bx(x-w/2, x+w/2, y, y+.06, z, z+.5, 'email', .02); bx(x-w/2-.05, x+w/2+.05, y+.01, y+.05, z-.05, z+.55, 'emailB', .02); text(t, x, y-.01, z+.25, .26, 'emailB')

# ------------------------------------------------------------------ une belle horloge de façade : cadre de pierre mouluré, anneau doré, cadran émaillé éclairé, chiffres romains, aiguilles dorées
def horloge_reine(x, y, z, r=1.0, zs=None, dx=1.95):
    """la grande horloge du hall : couronne de feuillage dorée, et deux anges au flambeau qui la gardent, debout sur la poutre"""
    if 'doreH' not in MATS: M('doreH', '#e6b24c', '#8e5a1a', metal=1, rough=.26, scale=2.2, bump=.12, var=.18); M('marbreH', '#ece2ce', '#bfb298', scale=1.6, bump=.08, var=.06, rough=.4)
    sculpture('horloge', x, y-.08, z, 'doreH', r); horloge_belle(x, y, z, r, 'ironG')
    if zs is not None:
        for q in (-1, 1): lathe(x+q*dx*r, y+.05, zs, [(.62, 0), (.62, .1), (.5, .16), (.46, .34), (.56, .42)], 'doreH', 12); sculpture('ange', x+q*dx*r, y+.05, zs+.4, 'marbreH', 1.12, q*.22)
    lamp_light(x, y-2.6, z-1.2, None, 95, (1, .74, .44), .4)
def horloge_belle(x, y, z, r=1.0, cadre='stone'):
    with G.at(x, y, z, rx=pi/2):
        lathe(0, 0, -.1, [(r*1.04, 0), (r*1.3, 0), (r*1.36, .1), (r*1.3, .28), (r*1.04, .3)], cadre, 48, cap=False)
        lathe(0, 0, -.14, [(r*.98, 0), (r*1.06, 0), (r*1.06, .06), (r*.98, .06)], 'brass', 48, cap=False)
        lathe(0, 0, -.06, [(.001, 0), (r, 0), (r, .04), (.001, .04)], 'cadranE', 48)
    for k in range(60):
        a = k*pi/30; L = .14 if k % 5 == 0 else .06; w = .05 if k % 5 == 0 else .02
        c, s = math.sin(a), math.cos(a); box(x+c*r*(.9-L/2), y-.09, z+s*r*(.9-L/2), w*r, .01, L*r, 'black', 0, ry=-a)
    for t, a in (('XII', 0), ('III', pi/2), ('VI', pi), ('IX', 3*pi/2)):
        text(t, x+math.sin(a)*r*.64, y-.1, z+math.cos(a)*r*.64, r*.2, 'black')
    for a, L, w in ((-.95, .5, .06), (2.15, .76, .04)):
        line((x-math.sin(a)*r*.12, y-.12, z-math.cos(a)*r*.12), (x+math.sin(a)*r*L, y-.12, z+math.cos(a)*r*L), w*r, 'black', 5)
    ball(x, y-.13, z, .06*r, 'brass')

# ------------------------------------------------------------------ le guichet des grandes lignes : comptoir ouvert, boiseries, enseigne dorée, lampe ; le chef de gare se tient derrière
def guichet_gare(x, y):
    with G.at(x, y, 0):
        bx(-1.45, 1.45, .75, .95, 0, 2.7, 'woodR', .04)                       # le fond
        for s in (-1, 1): bx(s*1.45-.1, s*1.45+.1, -.75, .95, 0, 2.7, 'woodR', .04)   # les montants
        bx(-1.35, 1.35, -.8, -.55, 0, 1.0, 'woodR', .04)                       # le comptoir
        for s in (-1, 0, 1): bx(s*.9-.34, s*.9+.34, -.82, -.8, .14, .86, 'woodL', .02)
        bx(-1.45, 1.45, -.95, -.5, 1.0, 1.08, 'woodL', .02); bx(-1.4, 1.4, -.97, -.93, .05, .12, 'brass', .01)
        bx(-1.6, 1.6, -1.0, 1.05, 2.7, 2.86, 'woodL', .04); bx(-1.7, 1.7, -1.1, 1.1, 2.86, 2.98, 'ironG', .03)
        bx(-1.55, 1.55, -1.08, -1.0, 2.98, 3.95, 'ironG', .03); bx(-1.5, 1.5, -1.11, -1.08, 3.02, 3.91, 'brass', .005)
        bx(-1.44, 1.44, -1.13, -1.1, 3.08, 3.85, 'ironG', .005)
        text('BILLETS', 0, -1.15, 3.5, .42, 'brass'); text('GRANDES LIGNES', 0, -1.15, 3.17, .15, 'cadran')
        bx(-1.3, 1.3, .7, .75, 1.3, 2.4, 'ardoise', .01); text('TARIFS', 0, .69, 2.2, .14, 'clothW')
        for i, t in enumerate(('Petite Ceinture · 3 F', 'Seconde classe', 'Un trajet')): text(t, 0, .69, 1.95-i*.2, .09, 'clothW')
        bx(-.9, -.5, -.7, -.62, 1.08, 1.11, 'paper', .002); bx(.3, .7, -.72, -.6, 1.08, 1.2, 'brass', .01)   # carnet et poinçonneuse
        lamp_light(0, -.3, 2.55, None, 70, (1, .8, .55), .1)
    G.sem['block'] += [(x-1.0, y+.2, .8), (x, y+.2, .8), (x+1.0, y+.2, .8), (x-1.0, y-.6, .5), (x, y-.6, .5), (x+1.0, y-.6, .5)]
