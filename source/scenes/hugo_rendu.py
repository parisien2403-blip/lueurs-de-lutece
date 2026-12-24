# rendu de Hugo : python hugo_rendu.py <vue> <largeur> <hauteur> <spp> <sortie%03d.png> <images: a:b ou 'pose'> 
import bpy, sys, math, numpy as np, os
from mathutils import Vector
VUE, W, H, SPP, OUT, IM = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5], sys.argv[6]
NF = 24; pi = math.pi; PERSO = os.environ.get('PERSO', 'hugo'); Z = np.load(f'{PERSO}/pieces.npz'); PC = {k[:-2]: (Z[k].astype('f8'), Z[k[:-2]+'_F']) for k in Z.files if k.endswith('_V')}
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_adaptive_sampling = False; cy.max_bounces = 6; cy.sample_clamp_indirect = 4; cy.caustics_reflective = cy.caustics_refractive = False; sc.render.resolution_x, sc.render.resolution_y = W, H; sc.render.use_persistent_data = True
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1)); lin = lambda h: tuple(((int(h[i:i+2], 16)/255)/12.92 if int(h[i:i+2], 16)/255 < .04045 else ((int(h[i:i+2], 16)/255+.055)/1.055)**2.4) for i in (1, 3, 5))+(1,)
# réglages propres à chaque personnage (perso/<nom>.py) : couleurs, yeux, squelette
RG = dict(cheveux=('#5d3b24', '#8d6340', '#b08759'), brins=('#6f4a2f', '#946a45', '#b48b5e', '#cba878'), nb=90, sourcil=('#6e4629', '#7d5333'), oeil=(.058, -.0885, 1.352), ro=.0425, ri=.47, iris=('#1f4a34', '#5b8a58'), pup=(.47, .57), regard=.03, haut=1.352, kx=1., epaule=1.085, cou=1.2, barbe=None, mats=None, teint=None, tete=())
if PERSO != 'hugo': exec(open(f'perso/{PERSO}.py').read())
for k in ('chapeau', 'ruban', 'boucle') if PERSO == 'hugo' else (): V, F = PC[k]; a = math.radians(-4.5); y, z = V[:, 1]-.012, V[:, 2]-1.44; PC[k] = (np.c_[V[:, 0], .012+y*math.cos(a)-z*math.sin(a), 1.452+y*math.sin(a)+z*math.cos(a)], F)
def cheveux(QQ=None, nb=None, chap=RG.get('chap', PERSO == 'hugo')):   # de vrais cheveux couchés sur chaque mèche
    r = np.random.default_rng(2); V = []; F = []; n0 = 0
    for Q in (np.load(f'{PERSO}/meches.npz')['Q'] if QQ is None else QQ):
        n = 16; t0 = np.linspace(0, 1, len(Q)); t = np.linspace(0, 1, n); ax = np.stack([np.interp(t, t0, Q[:, i]) for i in range(3)], 1); R_ = np.interp(t, t0, Q[:, 3]); T = np.gradient(ax, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True); o = ax.copy(); o[:, 1] -= .02; o[:, 2] = 0; o -= (o*T).sum(1, keepdims=True)*T; o /= np.linalg.norm(o, axis=1, keepdims=True); u = np.cross(T, o)
        for j in range(nb or RG['nb']):
            a = r.uniform(-1.9, 1.9); rr = r.uniform(1.0, 1.05) if r.random() < .97 else r.uniform(1.04, 1.16); w = .11*np.sin(t*r.uniform(3, 9)+r.uniform(0, 6))*t; le = r.uniform(.86, 1.06); P = ax+(o*np.cos(a+w)[:, None]+u*np.sin(a+w)[:, None])*(np.maximum(R_, .0016)*rr)[:, None]; P = P[0]+(P-P[0])*1.0; P = np.stack([np.interp(t*min(le, 1), t, P[:, i]) for i in range(3)], 1)
            e = r.uniform(.0006, .00105)*(1-.75*t**3); c = [P+o*e[:, None]*math.cos(b)+u*e[:, None]*math.sin(b) for b in (0, 2.09, 4.19)]; V.append(np.stack(c, 1).reshape(-1, 3)); i = np.arange(n-1)[:, None]*3; F += [np.concatenate([i+k, i+(k+1) % 3, i+3+(k+1) % 3, i+3+k], 1)+n0 for k in range(3)]; n0 += n*3
    V = np.concatenate(V)
    if not chap: return V, np.concatenate(F)
    ra = np.hypot(V[:, 0], V[:, 1]-.012); k = np.where(V[:, 2] > 1.436, np.minimum(1, .124/ra), 1); V[:, 0] *= k; V[:, 1] = .012+(V[:, 1]-.012)*k
    return V, np.concatenate(F)
PC['cheveux2'] = cheveux()
if 'dessus' in PC: PC['dessus2'] = cheveux(np.load('hugo/meches.npz')['D'], 70, False)
if 'dessusT' in PC: PC['dessusT2'] = cheveux(np.load('hugo/meches.npz')['D'], 70, False)
if RG['barbe']: PC['barbe2'] = cheveux(np.load(f'{PERSO}/meches.npz')['B'], RG['barbe'][2], False)
def sourcils():   # chaque sourcil : des poils fins, couchés vers la tempe
    r = np.random.default_rng(6); V = []; F = []; n0 = 0
    for L in np.load(f'{PERSO}/meches.npz')['S']:
        q = np.sign(L[5, 0])
        for j in range(330):
            t = r.random()**.9*.97; b = np.array([np.interp(t*10, range(11), L[:, i]) for i in range(3)]); T = L[min(10, int(t*10)+1)]-L[int(t*10)]; T /= np.linalg.norm(T); la = .0062*(.55+.6*math.sin(min(1, t*1.25)*pi))*(1-.5*t); b[2] += r.normal(0, .42)*la; b[1] += -.0008+r.uniform(-.0014, .0008); up = np.array([0, 0, 1]); d = T*(.55+.6*t)+up*(.75-1.0*t)*(1 if b[2] else 1)+r.normal(0, .12, 3); d /= np.linalg.norm(d); l = r.uniform(.009, .015)*(1-.25*t)
            u = np.linspace(0, 1, 5); P = b+d*l*(u[:, None]-.35)+T*l*.22*(u[:, None]**2)+np.array([0, -.0012, 0])*np.sin(u*pi)[:, None]; P[:, 1] += .35*(np.abs(P[:, 0])-abs(b[0])); o = np.array([0, -1, 0.]); w = np.cross(T, o); e = .00048*(1-.8*u**2); V.append(np.stack([P+o*e[:, None]*math.cos(a)+w*e[:, None]*math.sin(a) for a in (0, 2.09, 4.19)], 1).reshape(-1, 3)); i = np.arange(4)[:, None]*3; F += [np.concatenate([i+k, i+(k+1) % 3, i+3+(k+1) % 3, i+3+k], 1)+n0 for k in range(3)]; n0 += 15
    return np.concatenate(V), np.concatenate(F)
PC['sourcils2'] = sourcils()
# ------------------------------------------------ matières
class Mt:
    def __init__(s, nom, **p):
        s.m = bpy.data.materials.new(nom); s.m.use_nodes = True; s.t = s.m.node_tree; s.b = s.t.nodes['Principled BSDF']; s.r = s.n('ShaderNodeAttribute'); s.r.attribute_name = 'repos'
        for k, v in p.items(): s.b.inputs[k.replace('_', ' ')].default_value = v
    def n(s, t, **p):
        x = s.t.nodes.new(t); [setattr(x, k, v) for k, v in p.items()]; return x
    def l(s, a, b): s.t.links.new(a, b)
    def bruit(s, sc_, det=4, rough=.6, map_=(1, 1, 1)):
        mp = s.n('ShaderNodeMapping'); mp.inputs['Scale'].default_value = map_; s.l(s.r.outputs['Vector'], mp.inputs['Vector']); x = s.n('ShaderNodeTexNoise'); x.inputs['Scale'].default_value = sc_; x.inputs['Detail'].default_value = det; x.inputs['Roughness'].default_value = rough; s.l(mp.outputs['Vector'], x.inputs['Vector']); return x.outputs['Fac']
    def rampe(s, f, st):
        x = s.n('ShaderNodeValToRGB'); e = x.color_ramp.elements; e[0].position, e[0].color = st[0]; e[1].position, e[1].color = st[-1]
        for p, c in st[1:-1]: q = e.new(p); q.color = c
        s.l(f, x.inputs['Fac']); return x.outputs['Color']
    def math(s, op, a, b=None):
        x = s.n('ShaderNodeMath', operation=op)
        for i, v in enumerate((a, b)):
            if v is None: continue
            if isinstance(v, (int, float)): x.inputs[i].default_value = v
            else: s.l(v, x.inputs[i])
        return x.outputs[0]
    def relief(s, f, k, d=.001):
        x = s.n('ShaderNodeBump'); x.inputs['Strength'].default_value = k; x.inputs['Distance'].default_value = d; s.l(f, x.inputs['Height']); s.l(x.outputs['Normal'], s.b.inputs['Normal']); return s
    def coul(s, c): s.l(c, s.b.inputs['Base Color']); return s
def etoffe(nom, a, b, trame=900, sheen=.35, rough=.86, tw=False):
    trame = trame*3.4
    m = Mt(nom, Roughness=rough, Sheen_Weight=sheen, Sheen_Roughness=.45, Specular_IOR_Level=.25); m.b.inputs['Sheen Tint'].default_value = lin(b)
    n1 = m.bruit(14, 5); n2 = m.bruit(420, 2, .7); c = m.rampe(m.math('ADD', m.math('MULTIPLY', n1, .62), m.math('MULTIPLY', n2, .38)), [(.34, lin(a)), (.66, lin(b))])
    sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); s1 = m.math('SINE', m.math('MULTIPLY', m.math('ADD', sp.outputs[0], sp.outputs[2]), trame)); s2 = m.math('SINE', m.math('MULTIPLY', m.math('SUBTRACT', sp.outputs[1], m.math('MULTIPLY', sp.outputs[2], 1.0)), trame)); 
    m.coul(c); return m.relief(m.math('ADD', m.math('MULTIPLY', m.math('ADD', s1, s2), .16), m.math('MULTIPLY', n2, 1.6)), .32, .0009)
def use(m, a, b, bord, k=.55, sale=None):
    '''l'usure : arêtes claircies, creux assombris, grandes nuances irrégulières'''
    g = m.n('ShaderNodeNewGeometry'); n3 = m.bruit(23, 6, .65); n4 = m.bruit(5.5, 4, .6); n5 = m.bruit(420, 2, .7); base = m.rampe(m.math('ADD', m.math('MULTIPLY', n4, .5), m.math('ADD', m.math('MULTIPLY', n3, .34), m.math('MULTIPLY', n5, .16))), [(.34, lin(a)), (.66, lin(b))])
    e = m.n('ShaderNodeMapRange'); m.l(m.math('ADD', g.outputs['Pointiness'], m.math('MULTIPLY', m.math('SUBTRACT', n3, .5), .05)), e.inputs[0]); e.inputs[1].default_value, e.inputs[2].default_value = .512, .59; e.inputs[4].default_value = k; x = m.n('ShaderNodeMix', data_type='RGBA'); m.l(e.outputs[0], x.inputs[0]); m.l(base, x.inputs[6]); x.inputs[7].default_value = lin(bord)
    c = m.n('ShaderNodeMapRange'); m.l(g.outputs['Pointiness'], c.inputs[0]); c.inputs[1].default_value, c.inputs[2].default_value, c.inputs[3].default_value, c.inputs[4].default_value = .44, .495, .75, 0; y = m.n('ShaderNodeMix', data_type='RGBA'); m.l(c.outputs[0], y.inputs[0]); m.l(x.outputs[2], y.inputs[6]); y.inputs[7].default_value = tuple(v*.35 for v in lin(a)[:3])+(1,); return m.coul(y.outputs[2])
def cuir(nom, a, b, rough=.42, coat=.15):
    m = Mt(nom, Roughness=rough, Coat_Weight=coat, Coat_Roughness=.25, Specular_IOR_Level=.5); n1 = m.bruit(16, 6, .62); n2 = m.bruit(260, 3, .55); m.coul(m.rampe(n1, [(.3, lin(a)), (.52, lin(b)), (.75, lin(a))])); r = m.n('ShaderNodeMapRange'); m.l(n1, r.inputs[0]); r.inputs[3].default_value = rough-.1; r.inputs[4].default_value = rough+.16; m.l(r.outputs[0], m.b.inputs['Roughness']); return m.relief(m.math('ADD', n2, m.math('MULTIPLY', n1, .8)), .35, .0012)
MT = {}
mp = Mt('peau', Roughness=.46, Subsurface_Weight=.4, Subsurface_Scale=.014, Specular_IOR_Level=.42, Coat_Weight=.06, Coat_Roughness=.35); mp.b.inputs['Subsurface Radius'].default_value = (1, .36, .2); a_ = mp.n('ShaderNodeAttribute'); a_.attribute_name = 'teint'; mp.coul(a_.outputs['Color']); mp.relief(mp.bruit(700, 2), .08, .0004); MT['peau'] = mp
mh = Mt('cheveux', Roughness=.55, Specular_IOR_Level=.55, Anisotropic=.6, Coat_Weight=.12, Coat_Roughness=.3); n_ = mh.bruit(90, 4, .6, (1, 1, .12)); mh.coul(mh.rampe(n_, [(.28, lin(RG['cheveux'][0])), (.5, lin(RG['cheveux'][1])), (.74, lin(RG['cheveux'][2]))])); mh.relief(mh.bruit(330, 3, .6, (1, 1, .07)), .5, .0016); MT['cheveux'] = mh; m2 = Mt('cheveux2', Roughness=.5, Specular_IOR_Level=.4, Coat_Weight=.0, Subsurface_Weight=.0); r2 = m2.n('ShaderNodeNewGeometry'); m2.coul(m2.rampe(r2.outputs['Random Per Island'], [(p_, lin(c_)) for p_, c_ in zip((0, .45, .8, 1), RG['brins'])])); MT['cheveux2'] = m2
MT['dessus'] = MT['cheveux']; MT['dessus2'] = MT['cheveux2']; MT['sourcils'] = Mt('sourcils', Base_Color=lin(RG['sourcil'][0]), Roughness=.65); MT['sourcils2'] = Mt('sourcils2', Base_Color=lin(RG['sourcil'][1]), Roughness=.6); MT['cils'] = Mt('cils', Base_Color=lin('#1c0f0a'), Roughness=.6)
MT['chapeau'] = use(etoffe('feutre', '#3a322d', '#544941', 700, .18, .6), '#3b332e', '#574c44', '#857767', .5); MT['ruban'] = use(cuir('ruban', '#5a2a14', '#8a4a24', .46), '#66402b', '#875438', '#c08355', .6); MT['sangle'] = MT['sangle2'] = use(cuir('sangle', '#6a3216', '#a05a2c', .46), '#6b442e', '#8e5c40', '#c48a5c', .6); MT['sacoche'] = use(cuir('sacoche', '#5e2c14', '#96522a', .42, .2), '#593625', '#7e4e35', '#bb8050', .7); MT['bottes'] = use(cuir('bottes', '#4a2413', '#7c4020', .44, .18), '#4f3527', '#6f4c38', '#a87a56', .6); MT['semelles'] = cuir('semelles', '#2a1a12', '#40291d', .7, 0); MT['lacets'] = Mt('lacets', Base_Color=lin('#2a1a11'), Roughness=.85); MT['gantD'] = MT['gantG'] = use(cuir('gants', '#4e2a18', '#7a4628', .52, .06), '#553322', '#744a33', '#a5775a', .5)
for k in ('boucle', 'boucle2', 'boucle3', 'boutons', 'boutons2', 'oeillets'): m = Mt(k, Base_Color=lin('#c8994a'), Metallic=1, Roughness=.3); m.relief(m.bruit(300, 3), .15, .0006); MT[k] = m
lm = use(etoffe('laine', '#2c2622', '#453b34', 820, .1, .6), '#40352e', '#63544a', '#8f7e6c', .42); [MT.__setitem__(k, lm) for k in ('manteau', 'basques', 'pelerine', 'mancheD', 'mancheG', 'col')]; MT['pantalon'] = use(etoffe('drap', '#2b221d', '#3f332b', 700, .2), '#3a2e27', '#54443a', '#786455', .4); MT['chemise'] = MT['poignetD'] = MT['poignetG'] = etoffe('chemise', '#e4dccb', '#f6f0e4', 1500, .15, .8); MT['cravate'] = use(etoffe('soie', '#17141a', '#2a2530', 1300, .4, .45), '#2a2626', '#3d3838', '#5c5552', .5)
# gilet à fins carreaux
m = Mt('gilet', Roughness=.8, Sheen_Weight=.3, Specular_IOR_Level=.25); sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); L = lambda o, p, e: m.math('LESS_THAN', m.math('PINGPONG', m.math('ADD', o, 5.), p), e); q = m.math('ADD', m.math('MULTIPLY', L(sp.outputs[0], .0135, .0008), .12), m.math('MULTIPLY', L(sp.outputs[2], .0135, .0008), .12)); q2 = m.math('ADD', q, m.math('MULTIPLY', m.bruit(380, 3), .32)); m.coul(m.rampe(q2, [(.1, lin('#4f3728')), (.3, lin('#6a4b37')), (.62, lin('#735341')), (1, lin('#83604a'))])); m.relief(m.bruit(420, 2), .4, .0009); MT['gilet'] = m
if RG['mats']: RG['mats']()
# l'oeil : blanc, iris vert strié, pupille, tout sous une cornée brillante
m = Mt('oeil', Roughness=.12, Coat_Weight=1, Coat_Roughness=.02, Specular_IOR_Level=.6, Subsurface_Weight=.08, Subsurface_Scale=.004); a_ = m.n('ShaderNodeAttribute'); a_.attribute_name = 'teint'; m.coul(a_.outputs['Color']); MT['oeil'] = m
# ------------------------------------------------ les pièces
R3 = np.random.default_rng(5)
def teint(V):
    c = np.tile(np.array(lin('#efb48c')[:3]), (len(V), 1)); x, y, z = V.T; ax = np.abs(x); g = lambda cx, cz, rx, rz: np.exp(-(((ax-cx)/rx)**2+((z-cz)/rz)**2))*(y < -.03); mx = lambda c, k, h: c*(1-k[:, None])+np.array(lin(h)[:3])*k[:, None]
    lig = 1.352-.0885+3.2*x*x+.05*x-.0012*np.cos(x/.0085); c = mx(c, .42*g(.066, 1.3, .034, .026), '#df7656'); c = mx(c, .5*g(0, 1.303, .018, .013), '#e07a58'); c = mx(c, .42*(ax > .118)*(z > 1.28), '#e3805e'); c = mx(c, .6*np.exp(-(((ax)/.021)**2+((z-lig+.002)/.0068)**2))*(y < -.1), '#cf7460'); c = mx(c, np.clip(1-np.abs(z-lig)/.0024, 0, 1)*sm(.032, .023, ax)*(y < -.09)*.9, '#7a3a2a'); c = mx(c, .3*np.exp(-(((ax-.058)/.034)**2+((z-1.383)/.008)**2))*(y < -.05), '#cb8262'); c = mx(c, .3*(z < 1.215)*sm(1.225, 1.195, z), '#c08058')
    F = [(R3.choice((-1, 1))*R3.uniform(.012, .092), 1.309+R3.normal(0, .0085), R3.uniform(.0013, .0024), R3.uniform(.35, .75)) for _ in range(52)]
    for fx, fz, fr, fk in F: d = np.hypot(x-fx, z-fz); c = mx(c, fk*np.exp(-(d/fr)**2)*(y < -.05), '#a5552f')
    return c
def sphere(cx, cyy, cz, r, nu=96, nv=64):
    th = np.linspace(0, pi, nv+1); ph = np.linspace(0, 2*pi, nu, endpoint=False); T, Q = np.meshgrid(th, ph, indexing='ij'); d = np.stack([np.sin(T)*np.cos(Q), -np.cos(T), np.sin(T)*np.sin(Q)], -1).reshape(-1, 3); F = [[i*nu+j, i*nu+(j+1) % nu, (i+1)*nu+(j+1) % nu, (i+1)*nu+j] for i in range(nv) for j in range(nu)]; return d, np.array(F)
if RG['teint']: teint = RG['teint']
EY = {}; OE_, RO_ = RG['oeil'], RG['ro']
for q, nm in ((-1, 'oeilD'), (1, 'oeilG')):
    d, F = sphere(0, 0, 0, 1, 128, 160); g = np.array([-q*RG['regard'], -1, -.01]); g /= np.linalg.norm(g); u = np.arccos(np.clip(d@g, -1, 1)); e1 = np.cross(g, [0, 0, 1]); e1 /= np.linalg.norm(e1); e2 = np.cross(e1, g); w = np.arctan2(d@e2, d@e1); RI = RG['ri']
    fib = .5+.5*np.sin(w*31+2*np.sin(w*7))*np.sin(w*13+1); t = np.clip(u/RI, 0, 1); c0 = np.array(lin(RG['iris'][0])[:3]); c1 = np.array(lin(RG['iris'][1])[:3]); ir = c0+(c1-c0)*(np.clip(fib*.55+.45*(1-np.abs(t-.62)/.4)+.25*np.clip(-(d@e2)/.4, 0, 1), 0, 1))[:, None]; ir = ir*(1-.82*sm(.82, 1.0, t))[:, None]; ir = ir*sm(*RG['pup'], t)[:, None]+.004; bl = np.tile(np.array(lin('#f4f0ea')[:3]), (len(d), 1))*(1-.18*sm(.7, 1.2, u))[:, None]; k = sm(RI-.03, RI+.015, u)[:, None]; col = (ir*(1-k)+bl*k)*(1-np.array([.42, .5, .5])*sm(.10, .5, np.arcsin(np.clip(d[:, 2], -1, 1)))[:, None])
    r = RO_*(1+.03*np.exp(-(u/.45)**2)); PC[nm] = (np.array([q*OE_[0], OE_[1], OE_[2]])+d*r[:, None], F); EY[nm] = col; MT[nm] = MT['oeil']
    # le reflet de lumière dans l'oeil
    d2, F2 = sphere(0, 0, 0, 1, 20, 12)
    for i, (ox, oz, rr) in enumerate([tuple(v_*RO_/.0425*(1 if RO_ > .04 else .8) for v_ in t_) for t_ in ((-.0078, .0098, .0044), (.0075, -.008, .002))]): nmr = f'reflet{nm}{i}'; b_ = np.array([ox/RO_, 0, oz/RO_]); b_[1] = -math.sqrt(1-b_@b_); b_[1] *= 1; P0 = np.array([q*OE_[0], OE_[1], OE_[2]])+b_*(RO_+.0014); PC[nmr] = (P0+d2*rr*np.array([1, .3, 1]), F2)
rf = Mt('reflet', Base_Color=(1, 1, 1, 1)); rf.b.inputs['Emission Color'].default_value = (1, .97, .9, 1); rf.b.inputs['Emission Strength'].default_value = 2.6
OB = {}
for k, (V, F) in PC.items():
    me = bpy.data.meshes.new(k); me.from_pydata(V.tolist(), [], F.tolist()); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); a = me.attributes.new('repos', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', V.astype('f4').ravel())
    if k in EY or MT.get(k) is MT['peau']: c = teint(V) if k == 'peau' else EY[k] if k in EY else np.tile(teint(np.array([[0, .09, RG['haut']+.05]])), (len(V), 1)); a = me.color_attributes.new('teint', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f4').ravel())
    if k in RG.get('broderie', {}): a = me.attributes.new('broderie', 'FLOAT', 'POINT'); a.data.foreach_set('value', RG['broderie'][k](V).astype('f4'))
    me.materials.append((rf if k.startswith('reflet') else MT[k]).m); o = bpy.data.objects.new(k, me); sc.collection.objects.link(o); OB[k] = o
TETE = {'dessus', 'dessus2', 'barbe', 'barbe2', *RG['tete'], 'cheveux2', 'peau', 'sourcils', 'sourcils2', 'cils', 'cheveux', 'chapeau', 'ruban', 'boucle', 'oeilD', 'oeilG'}|{k for k in PC if k.startswith('reflet')}
if 'dessus' in OB: OB['dessus'].hide_render = OB['dessus2'].hide_render = True
# ------------------------------------------------ la marche
D = math.radians; per = lambda p, K: float(np.interp(p % 1, *(lambda a: ([-.0001]+a[0]+[1.0001], [a[1][-1]]+a[1]+[a[1][0]]))(([k for k, _ in K], [v for _, v in K]))))
def lisse(K, n=512):   # courbe clé périodique, lissée
    x = np.arange(n)/n; y = np.array([per(t, K) for t in x]); w = np.hanning(61); w /= w.sum(); return np.real(np.fft.ifft(np.fft.fft(y)*np.fft.fft(np.roll(np.r_[w, np.zeros(n-61)], -30))))
HA = lisse([(0, 27), (.08, 25), (.3, 4), (.5, -20), (.6, -15), (.75, 14), (.88, 29), (.96, 28)]); GE = lisse([(0, 6), (.1, 17), (.28, 7), (.45, 9), (.6, 44), (.71, 60), (.84, 34), (.95, 5)]); CH = lisse([(0, 3), (.09, -9), (.3, 5), (.47, 13), (.6, -21), (.74, 1), (.9, 6)]); ORT = lisse([(0, 0), (.36, 0), (.52, 30), (.6, 24), (.68, 0), (.95, 0)])
val = lambda T, p: float(np.interp((p % 1)*512, np.arange(513), np.r_[T, T[0]]))
def rx(V, c, a): s, k = math.sin(a), math.cos(a); y, z = V[:, 1]-c[1], V[:, 2]-c[2]; O = V.copy(); O[:, 1] = c[1]+y*k-z*s; O[:, 2] = c[2]+y*s+z*k; return O
def rz(V, c, a): s, k = math.sin(a), math.cos(a); x, y = V[:, 0]-c[0], V[:, 1]-c[1]; O = V.copy(); O[:, 0] = c[0]+x*k-y*s; O[:, 1] = c[1]+x*s+y*k; return O
def ry(V, c, a): s, k = math.sin(a), math.cos(a); x, z = V[:, 0]-c[0], V[:, 2]-c[2]; O = V.copy(); O[:, 0] = c[0]+x*k+z*s; O[:, 2] = c[2]-x*s+z*k; return O
mel = lambda A, B, w: A+(B-A)*w[:, None]
def jambe(V, q, p, amp=1.):
    h, g, c, o = (D(val(T, p))*amp for T in (HA, GE, CH, ORT)); r = V[:, 2]; O = V.copy()
    A = rx(O, (0, .02, .036), 0); w = sm(-.075, -.1, V[:, 1])*sm(.12, .06, r); T_ = rx(O, (0, -.088, .012), -o); O = mel(O, T_, w)
    w = sm(.15, .08, r); O = mel(O, rx(O, (0, .02, .095), -c), w); w = sm(.47, .35, r); O = mel(O, rx(O, (0, .0, .41), g), w); w = sm(.84, .71, r); return mel(O, rx(O, (0, .004, .775), -h), w)
def pose(p, marche=1.):
    """p : phase du pas (jambe droite en avant à 0) ; marche = 0 : debout"""
    hD, hG = D(val(HA, p))*marche, D(val(HA, p+.5))*marche; al = 2*pi*p; X = {}
    bD, bG = -D(24)*math.cos(al+.25)*marche, D(24)*math.cos(al+.25)*marche  # les bras à l'opposé des jambes (avant positif)
    lb, lt = D(5)*math.cos(al)*marche, -D(6)*math.cos(al)*marche            # bassin et épaules se contre-tournent
    pench = D(2.5)*marche; roul = D(1.6)*math.sin(al)*marche
    vag = lambda t, a, d: math.sin(2*al-d*1.0)*0+np.sin(2*al-t*2.4+a*.7)
    def buste(V):   # du bassin aux épaules
        w = sm(.8, 1.02, V[:, 2]); O = mel(rz(V, (0, .01, 0), lb), rz(V, (0, .01, 0), lt), w); O = mel(O, rx(O, (0, 0, .8), pench), sm(.78, .9, V[:, 2])); return ry(O, (0, 0, .78), roul)
    for k, (V, _) in PC.items():
        x, y, z = V.T
        if k in ('pantalon', 'bottes', 'semelles', 'lacets', 'oeillets'):
            a = jambe(V, -1, p, marche); b = jambe(V, 1, p+.5, marche); w = sm(-.012, .012, x) if k == 'pantalon' else (x > 0).astype('f8'); w2 = sm(.72, .8, z); O = mel(a, b, sm(-.03-.05*w2*1.0, .03+.05*w2*1.0, x) if k == 'pantalon' else w); O = rz(O, (0, .01, 0), lb*.6)
        elif k == 'basques':
            t = np.clip((.785-z)/.45, 0, 1); a = np.arctan2(x, -y/.84); A = hD+(hG-hD)*sm(-.1, .1, x); dev = sm(1.9, .7, np.abs(a)); der = 1-dev; L = np.maximum(.785-z, 0); av = np.maximum(A, 0); ar = np.maximum(-A, 0)
            dy = -np.sin(av)*L*.98*dev+np.sin(ar)*L*1.05*der+np.sin(av)*L*-.28*der; lift = (1-np.cos(np.maximum(av*dev, ar*der)))*L*.8; O = V.copy(); O[:, 1] += dy+marche*(.018*t**1.5*np.sin(2*al-t*2.2)+.03*t*der); O[:, 2] += lift+marche*.01*t**2*np.sin(2*al-t*2.6+.6); O[:, 0] += marche*.012*t**1.4*np.sin(al*1+t*1.6-a)*1.; O = buste(O)
        elif k in ('pelerine', 'sangle2'):
            t = np.clip((1.14-z)/.2, 0, 1)*(sm(.9, .96, z) if k == 'sangle2' else 1); w = sm(.07, .19, np.abs(x)); b = np.where(x > 0, bG, bD); O = V.copy(); O[:, 1] += -np.sin(b)*(1.09-z)*.72*w*t+marche*.009*t**1.6*np.sin(2*al-t*2.2+x*6); O[:, 2] += marche*.006*t**1.5*np.sin(2*al-1.1-t*2); O[:, 0] += np.sign(x)*marche*.006*t*np.sin(2*al-.8); O = buste(O)
        elif k[:-1] in ('manche', 'gant', 'poignet', 'rev', 'gal') or k in ('canne', 'pommeau'):
            q = -1 if k[-1] == 'D' else 1; b = bD if q < 0 else bG; f = D(14)+marche*(D(14)+D(15)*(b/D(24))*.9); O = V.copy(); w = sm(.945, .83, z); O = mel(O, rx(O, (0, .012, .888), -f), w); wm = sm(.72, .67, z); O = mel(O, rz(O, (q*.218, 0, 0), q*D(8)), wm); w = sm(1.12, 1.0, z); O2 = rx(O, (0, .008, 1.085), -b); O2 = ry(O2, (q*.145, 0, 1.085), -q*D(3)); O = buste(mel(O, O2, w))
        elif k in ('sacoche', 'boucle3'):
            O = rx(V, (0, .012, .86), D(5)*math.sin(2*al-.9)*marche-hD*.16); O = ry(O, (-.16, 0, .86), D(3.5)*marche*(1+.5*math.sin(2*al))); O[:, 2] += .006*marche*math.sin(2*al-.6); O = rz(rx(O, (0, 0, .8), pench*.4), (0, .01, 0), lb)
        elif k in TETE or k == 'col':
            O = buste(V)
            if k in TETE:
                O = V.copy(); w = sm(1.14, 1.2, z) if k == 'peau' else np.ones(len(V)); T1 = buste(V); T2 = V.copy()
                if k in ('cheveux', 'cheveux2'): t = np.clip((1.36-z)/.17, 0, 1); T2[:, 2] += marche*.006*t*np.sin(2*al-1.3); T2[:, 1] += marche*.004*t*np.sin(2*al-.9)
                c0 = buste(np.array([[0, .012, 1.2]]))[0]; T2 = rx(T2, (0, .012, 1.2), D(1.5)*marche*math.cos(2*al)+D(1)); T2 = ry(T2, (0, .012, 1.2), -roul*.6+D(1.2)); T2 += c0-np.array([0, .012, 1.2]); O = mel(T1, T2, w)
        else: O = buste(V)
        X[k] = O
    return X
def sol(X): return X['semelles'][:, 2].min()
_cy = {}
def appui(p):   # distance parcourue : le pied d'appui reste collé au sol
    N = 256
    if not _cy:
        s = [0.]; c = PC['semelles'][0]; tal = (np.abs(c[:, 1]+.03) < .07)
        f = lambda t, q: (lambda V: rz(jambe(V, q, t+(.5 if q > 0 else 0)), (0, .01, 0), D(3)*math.cos(2*pi*t)))(c[(c[:, 0]*q > 0)])
        for i in range(N):
            a, b = i/N, (i+1)/N; q = -1 if a < .5 else 1; A, B_ = f(a, q), f(b, q); m = A[:, 2].min(); w = np.exp(-(A[:, 2]-m)/.004); s.append(s[-1]+((B_[:, 1]-A[:, 1])*w).sum()/w.sum())
        _cy['s'] = np.array(s)
    return float(np.interp(p % 1, np.arange(N+1)/N, _cy['s']))+_cy['s'][-1]*math.floor(p)
FOULEE = appui(.999999)
def place(p, marche=1., avance=0.):
    X = pose(p, marche); dz = -sol(X)
    for k, V in X.items(): V[:, 2] += dz; V[:, 1] -= avance; me = OB[k].data; me.vertices.foreach_set('co', V.astype('f4').ravel()); me.update()
# ------------------------------------------------ le sol pavé, qui se répète à chaque foulée
def pave():
    r = np.random.default_rng(8); n = max(4, round(FOULEE/.17)); d = FOULEE/n; V = []; F = []; C_ = []
    U = np.array([(-1, -1, 0), (1, -1, 0), (1, 1, 0), (-1, 1, 0), (-1, -1, .7), (1, -1, .7), (1, 1, .7), (-1, 1, .7), (-.8, -.76, 1), (.8, -.76, 1), (.8, .76, 1), (-.8, .76, 1)]); Q = [(0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7), (4, 5, 9, 8), (5, 6, 10, 9), (6, 7, 11, 10), (7, 4, 8, 11), (8, 9, 10, 11)]
    T = [[(r.uniform(-.012, .012), r.uniform(-.004, .006), r.uniform(.92, 1), r.uniform(0, 1)) for _ in range(60)] for _ in range(n)]
    for j in range(-n*4, n*4):
        for i in range(-30, 30): ox, oz, s, c = T[j % n][i+30]; b = len(V); L = np.array([.115*s, d*.47, .05]); O = np.array([i*.245+(j % 2)*.12+ox, (j+.5)*d, -.05+oz-.004]); V += (U*L+O).tolist(); F += [[b+k for k in q] for q in Q]
    me = bpy.data.meshes.new('pave'); me.from_pydata(V, [], F); a = me.attributes.new('repos', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', (np.array(V)*np.array([1, 1, 1])).astype('f4').ravel()); me.polygons.foreach_set('use_smooth', [True]*len(F)); o = bpy.data.objects.new('pave', me); sc.collection.objects.link(o); md = o.modifiers.new('b', 'BEVEL'); md.width = .012; md.segments = 3
    m = Mt('pave', Roughness=.34, Specular_IOR_Level=.6); n1 = m.bruit(5, 6, .6); m.coul(m.rampe(n1, [(.3, lin('#3a3436')), (.5, lin('#5c5350')), (.72, lin('#7c6e64'))])); m.relief(m.bruit(60, 6, .65), .5, .006); rg = m.n('ShaderNodeMapRange'); m.l(m.bruit(2.2, 3), rg.inputs[0]); rg.inputs[1].default_value, rg.inputs[2].default_value, rg.inputs[3].default_value, rg.inputs[4].default_value = .35, .62, .16, .6; m.l(rg.outputs[0], m.b.inputs['Roughness']); me.materials.append(m.m)
    j = Mt('joint', Base_Color=lin('#191516'), Roughness=.9); bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, -.028)); bpy.context.object.data.materials.append(j.m)
pave()
# ------------------------------------------------ lumière, fond, caméra
def aire(loc, vers, t, e, c):
    l = bpy.data.lights.new('a', 'AREA'); l.size = t; l.energy = e; l.color = c; o = bpy.data.objects.new('a', l); o.location = loc; o.rotation_euler = (Vector(vers)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o); return o
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#2a3050'); w.node_tree.nodes['Background'].inputs[1].default_value = .55
PZ = RG['haut']+.033
VUES = {'trois': (28, 5, 4.0, .87, 62), 'profil': (84, 4, 4.0, .86, 62), 'face': (4, 4, 4.0, .87, 62), 'dos': (152, 5, 4.0, .87, 62), 'buste': (24, 1, 1.75, 1.32, 52), 'portrait': (20, 0, 1.25, 1.385, 60), 'pied': (26, 6, 4.3, .87, 48)}
VUES.update({'troisD': (-28, 5, 4.0, .87, 62), 'pface': (0, 0, 1.25, PZ, 60), 'pprofil': (84, 0, 1.25, PZ, 60), 'ptrois': (-32, 2, 1.25, PZ, 60), 'pdos': (180, 5, 1.25, PZ, 60)}); az, el, dist, zc, foc = VUES.get(VUE, VUES['trois']); foc *= float(os.environ.get('ZOOM', 1)); A_, E_ = D(az), D(el); cam = bpy.data.cameras.new('c'); cam.lens = foc; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cb = np.array([math.sin(A_)*math.cos(E_), -math.cos(A_)*math.cos(E_), math.sin(E_)])*dist+np.array([0, 0, zc]); co.location = cb; co.rotation_euler = (Vector((0, 0, zc))-Vector(cb)).to_track_quat('-Z', 'Y').to_euler(); cam.dof.use_dof = True; cam.dof.focus_distance = dist-.12; cam.dof.aperture_fstop = 2.2
if os.environ.get('FICHE'): VUES.update({'troisD': (-28, 5, 4.0, .87, 62), 'pface': (0, 0, 1.25, PZ, 60), 'pprofil': (84, 0, 1.25, PZ, 60), 'ptrois': (-32, 2, 1.25, PZ, 60), 'pdos': (180, 5, 1.25, PZ, 60)})
cote = lambda a, r, z: (math.sin(A_+D(a))*r, -math.cos(A_+D(a))*r, z)
LUM = [aire(cote(-42, 2.6, 2.5), (0, 0, 1.0), .9, 95, (1, .76, .48)), aire(cote(38, 3.0, 1.7), (0, 0, 1.0), 1.8, 26, (.62, .74, 1)), aire(cote(150, 2.4, 2.4), (0, 0, 1.15), .8, 130, (.55, .7, 1)), aire(cote(-150, 2.6, 2.0), (0, 0, 1.0), .7, 90, (1, .62, .3))]
# la rue Lepic au loin, floue, et la brume du soir
fv = -np.array([math.sin(A_), -math.cos(A_), 0]); dr = np.array([math.cos(A_), math.sin(A_), 0]); c_ = fv*6.8; LX, HZ_ = 7.6, 4.8; me = bpy.data.meshes.new('fond'); me.from_pydata([tuple(c_-dr*LX), tuple(c_+dr*LX), tuple(c_+dr*LX+np.array([0, 0, HZ_])), tuple(c_-dr*LX+np.array([0, 0, HZ_]))], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new(); uv.data.foreach_set('uv', [0, 0, 1, 0, 1, 1, 0, 1]); FO = bpy.data.objects.new('fond', me); sc.collection.objects.link(FO); FO.location = (0, 0, -.32)
mf = bpy.data.materials.new('fond'); mf.use_nodes = True; nt = mf.node_tree; nt.nodes.clear(); em = nt.nodes.new('ShaderNodeEmission'); ou = nt.nodes.new('ShaderNodeOutputMaterial'); im_ = nt.nodes.new('ShaderNodeTexImage'); im_.image = bpy.data.images.load(os.path.abspath('hugo/fond.png')); nt.links.new(im_.outputs[0], em.inputs[0]); em.inputs[1].default_value = .75; nt.links.new(em.outputs[0], ou.inputs[0]); me.materials.append(mf); LUM.append(FO)
if os.environ.get('FICHE'):
    for l in LUM: bpy.data.objects.remove(l)
    for n in ('pave', 'Plane'): n in bpy.data.objects and bpy.data.objects.remove(bpy.data.objects[n])
    LUM = [aire(cote(-34, 3.2, 2.6), (0, 0, 1.0), 1.9, 105, (1, .95, .87)), aire(cote(48, 3.4, 1.6), (0, 0, .9), 2.6, 38, (.92, .95, 1)), aire(cote(165, 2.6, 2.6), (0, 0, 1.1), 1.2, 70, (1, .93, .82))]; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#8a8894'); w.node_tree.nodes['Background'].inputs[1].default_value = .8
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35
sc.view_layers[0].cycles.denoising_store_passes = True; sc.use_nodes = True; T = sc.node_tree; T.nodes.clear(); rl = T.nodes.new('CompositorNodeRLayers'); dn = T.nodes.new('CompositorNodeDenoise'); cp = T.nodes.new('CompositorNodeComposite')
for a, b in (('Image', 'Image'), ('Denoising Normal', 'Normal'), ('Denoising Albedo', 'Albedo')): T.links.new(rl.outputs[a], dn.inputs[b])
gl = T.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.quality = 'MEDIUM'; gl.mix = -.82; gl.threshold = 1.1; gl.size = 7; T.links.new(dn.outputs[0], gl.inputs[0]); T.links.new(gl.outputs[0], cp.inputs[0])
sc.render.image_settings.file_format = 'PNG'; print('foulée', FOULEE)
if __name__ == '__main__' and not os.environ.get('DUO'):
    if IM == 'debout': JO = [(0, .25, 0.)]
    elif ':' in IM: a, b = map(int, IM.split(':')[:2]); JO = [(i, i/NF, 1.) for i in range(a, b)]
    else: JO = [(0, float(IM), 1.)]
    for i, p, ma in JO:
        av = appui(p) if ma and ':' in IM else 0; place(p, ma, av); D_ = np.array([0, -av, 0]); co.location = Vector(cb+D_)
        if not hasattr(sc, '_l'): pass
        for l in LUM: l.location = Vector(l.get('o', l.location)) if 'o' in l else l.location; l['o'] = l.get('o', list(l.location)); l.location = Vector(l['o'])+Vector(D_)
        f = OUT % i if '%' in OUT else OUT; sc.render.filepath = os.path.abspath(f); bpy.ops.render.render(write_still=True); print('OK', f, flush=True)
