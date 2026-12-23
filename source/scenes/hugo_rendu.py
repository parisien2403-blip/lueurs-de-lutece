# rendu de Hugo : python hugo_rendu.py <vue> <largeur> <hauteur> <spp> <sortie%03d.png> <images: a:b ou 'pose'> 
import bpy, sys, math, numpy as np, os
from mathutils import Vector
VUE, W, H, SPP, OUT, IM = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), sys.argv[5], sys.argv[6]
NF = 32; pi = math.pi; Z = np.load('hugo/pieces.npz'); PC = {k[:-2]: (Z[k].astype('f8'), Z[k[:-2]+'_F']) for k in Z.files if k.endswith('_V')}
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_adaptive_sampling = False; cy.max_bounces = 6; cy.sample_clamp_indirect = 4; cy.caustics_reflective = cy.caustics_refractive = False; sc.render.resolution_x, sc.render.resolution_y = W, H; sc.render.use_persistent_data = True
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1)); lin = lambda h: tuple(((int(h[i:i+2], 16)/255)/12.92 if int(h[i:i+2], 16)/255 < .04045 else ((int(h[i:i+2], 16)/255+.055)/1.055)**2.4) for i in (1, 3, 5))+(1,)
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
    m = Mt(nom, Roughness=rough, Sheen_Weight=sheen, Sheen_Roughness=.45, Specular_IOR_Level=.25); m.b.inputs['Sheen Tint'].default_value = lin(b)
    n1 = m.bruit(14, 5); n2 = m.bruit(420, 2, .7); c = m.rampe(m.math('ADD', m.math('MULTIPLY', n1, .62), m.math('MULTIPLY', n2, .38)), [(.34, lin(a)), (.66, lin(b))])
    sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); s1 = m.math('SINE', m.math('MULTIPLY', m.math('ADD', sp.outputs[0], sp.outputs[2]), trame)); s2 = m.math('SINE', m.math('MULTIPLY', m.math('SUBTRACT', sp.outputs[1], m.math('MULTIPLY', sp.outputs[2], 1.0)), trame)); 
    m.coul(c); return m.relief(m.math('ADD', m.math('MULTIPLY', m.math('ADD', s1, s2), .3), m.math('MULTIPLY', n2, 1.6)), .32, .0009)
def cuir(nom, a, b, rough=.42, coat=.15):
    m = Mt(nom, Roughness=rough, Coat_Weight=coat, Coat_Roughness=.25, Specular_IOR_Level=.5); n1 = m.bruit(16, 6, .62); n2 = m.bruit(260, 3, .55); m.coul(m.rampe(n1, [(.3, lin(a)), (.52, lin(b)), (.75, lin(a))])); r = m.n('ShaderNodeMapRange'); m.l(n1, r.inputs[0]); r.inputs[3].default_value = rough-.1; r.inputs[4].default_value = rough+.16; m.l(r.outputs[0], m.b.inputs['Roughness']); return m.relief(m.math('ADD', n2, m.math('MULTIPLY', n1, .8)), .35, .0012)
MT = {}
mp = Mt('peau', Roughness=.46, Subsurface_Weight=.32, Subsurface_Scale=.012, Specular_IOR_Level=.42, Coat_Weight=.06, Coat_Roughness=.35); mp.b.inputs['Subsurface Radius'].default_value = (1, .36, .2); a_ = mp.n('ShaderNodeAttribute'); a_.attribute_name = 'teint'; mp.coul(a_.outputs['Color']); mp.relief(mp.bruit(700, 2), .08, .0004); MT['peau'] = mp
mh = Mt('cheveux', Roughness=.42, Specular_IOR_Level=.55, Anisotropic=.6, Coat_Weight=.12, Coat_Roughness=.3); n_ = mh.bruit(90, 4, .6, (1, 1, .12)); mh.coul(mh.rampe(n_, [(.3, lin('#4a2412')), (.5, lin('#7c3f1e')), (.72, lin('#b0642f'))])); mh.relief(mh.bruit(330, 3, .6, (1, 1, .07)), .5, .0016); MT['cheveux'] = mh
MT['sourcils'] = Mt('sourcils', Base_Color=lin('#4c2816'), Roughness=.7); MT['cils'] = Mt('cils', Base_Color=lin('#1c0f0a'), Roughness=.6)
MT['chapeau'] = etoffe('feutre', '#1f1a19', '#38302d', 700, .5, .62); MT['ruban'] = cuir('ruban', '#5a2a14', '#8a4a24'); MT['sangle'] = cuir('sangle', '#6a3216', '#a05a2c'); MT['sacoche'] = cuir('sacoche', '#5e2c14', '#96522a', .38, .25); MT['bottes'] = cuir('bottes', '#4a2413', '#7c4020', .36, .3); MT['semelles'] = cuir('semelles', '#1e120c', '#30201a', .7, 0); MT['lacets'] = Mt('lacets', Base_Color=lin('#24140c'), Roughness=.8); MT['gantD'] = MT['gantG'] = cuir('gants', '#4e2a18', '#7a4628', .5, .08)
for k in ('boucle', 'boucle2', 'boucle3', 'boutons'): m = Mt(k, Base_Color=lin('#c89a4a'), Metallic=1, Roughness=.28); m.relief(m.bruit(300, 3), .15, .0006); MT[k] = m
lm = etoffe('laine', '#2c2622', '#453b34', 820, .4); [MT.__setitem__(k, lm) for k in ('manteau', 'basques', 'pelerine', 'mancheD', 'mancheG', 'col')]; MT['galon'] = etoffe('galon', '#1c1714', '#2c2420', 900, .2); MT['pantalon'] = etoffe('drap', '#2b221d', '#3f332b', 700, .3); MT['chemise'] = etoffe('chemise', '#e4dccb', '#f6f0e4', 1500, .15, .8); MT['cravate'] = etoffe('soie', '#17141a', '#2a2530', 1300, .5, .4)
# gilet à fins carreaux
m = Mt('gilet', Roughness=.8, Sheen_Weight=.3, Specular_IOR_Level=.25); sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); L = lambda o, p, e: m.math('LESS_THAN', m.math('PINGPONG', m.math('ADD', o, 5.), p), e); q = m.math('ADD', m.math('MULTIPLY', L(sp.outputs[0], .0135, .0011), .5), m.math('MULTIPLY', L(sp.outputs[2], .0135, .0011), .5)); q2 = m.math('ADD', q, m.math('MULTIPLY', m.bruit(380, 3), .32)); m.coul(m.rampe(q2, [(.1, lin('#4a2f1c')), (.26, lin('#6a452a')), (.62, lin('#a9773f')), (1, lin('#d2a05a'))])); m.relief(m.bruit(420, 2), .4, .0009); MT['gilet'] = m
# l'oeil : blanc, iris vert strié, pupille, tout sous une cornée brillante
m = Mt('oeil', Roughness=.12, Coat_Weight=1, Coat_Roughness=.02, Specular_IOR_Level=.6, Subsurface_Weight=.08, Subsurface_Scale=.004); a_ = m.n('ShaderNodeAttribute'); a_.attribute_name = 'teint'; m.coul(a_.outputs['Color']); MT['oeil'] = m
# ------------------------------------------------ les pièces
R3 = np.random.default_rng(5)
def teint(V):
    c = np.tile(np.array(lin('#f0bd98')[:3]), (len(V), 1)); x, y, z = V.T; ax = np.abs(x); g = lambda cx, cz, rx, rz: np.exp(-(((ax-cx)/rx)**2+((z-cz)/rz)**2))*(y < -.03); mx = lambda c, k, h: c*(1-k[:, None])+np.array(lin(h)[:3])*k[:, None]
    c = mx(c, .55*g(.068, 1.312, .034, .026), '#e0745a'); c = mx(c, .5*g(0, 1.324, .02, .014), '#e07c60'); c = mx(c, .35*(ax > .118)*(z > 1.28), '#e27a5c'); c = mx(c, .85*g(0, 1.273, .028, .0085)*(y < -.1), '#c8604e'); c = mx(c, np.clip(1-np.abs(z-(1.273+7.8*x*x))/.0018, 0, 1)*(ax < .034)*(y < -.09)*.85, '#5c1f18'); c = mx(c, .35*np.exp(-(((ax-.052)/.034)**2+((z-1.382)/.01)**2))*(y < -.05), '#c87a5a'); c = mx(c, .45*(z < 1.2)*sm(1.21, 1.17, z), '#b87450')
    F = [(R3.normal(0, .048), 1.308+R3.normal(0, .010)) for _ in range(54)]
    for fx, fz in F:
        if abs(fx) < .1: d = np.hypot(x-fx, z-fz); c = mx(c, .62*np.exp(-(d/.0026)**2)*(y < -.05), '#9a4e2c')
    return c
def sphere(cx, cyy, cz, r, nu=96, nv=64):
    th = np.linspace(0, pi, nv+1); ph = np.linspace(0, 2*pi, nu, endpoint=False); T, Q = np.meshgrid(th, ph, indexing='ij'); d = np.stack([np.sin(T)*np.cos(Q), -np.cos(T), np.sin(T)*np.sin(Q)], -1).reshape(-1, 3); F = [[i*nu+j, i*nu+(j+1) % nu, (i+1)*nu+(j+1) % nu, (i+1)*nu+j] for i in range(nv) for j in range(nu)]; return d, np.array(F)
EY = {}
for q, nm in ((-1, 'oeilD'), (1, 'oeilG')):
    d, F = sphere(0, 0, 0, 1, 128, 160); g = np.array([-q*.05-.0, -1, .0]); g /= np.linalg.norm(g); u = np.arccos(np.clip(d@g, -1, 1)); e1 = np.cross(g, [0, 0, 1]); e1 /= np.linalg.norm(e1); e2 = np.cross(e1, g); w = np.arctan2(d@e2, d@e1); RI = .60
    fib = .5+.5*np.sin(w*31+2*np.sin(w*7))*np.sin(w*13+1); t = np.clip(u/RI, 0, 1); c0 = np.array(lin('#2f6a46')[:3]); c1 = np.array(lin('#8fc27a')[:3]); ir = c0+(c1-c0)*(np.clip(fib*.55+.45*(1-np.abs(t-.62)/.4)+.25*np.clip(-(d@e2)/.5, 0, 1), 0, 1))[:, None]; ir = ir*(1-.82*sm(.82, 1.0, t))[:, None]; ir = ir*sm(.4, .5, t)[:, None]+.004; bl = np.tile(np.array(lin('#f4f0ea')[:3]), (len(d), 1))*(1-.18*sm(.7, 1.2, u))[:, None]; k = sm(RI-.03, RI+.015, u)[:, None]; col = ir*(1-k)+bl*k
    r = .0445*(1+.03*np.exp(-(u/.45)**2)); PC[nm] = (np.array([q*.0505, -.0935, 1.345])+d*r[:, None], F); EY[nm] = col; MT[nm] = MT['oeil']
    # le reflet de lumière dans l'oeil
    d2, F2 = sphere(0, 0, 0, 1, 20, 12)
    for i, (ox, oz, rr) in enumerate(((-.0105, .0115, .0058), (.0095, -.0095, .0026))): nmr = f'reflet{nm}{i}'; b_ = np.array([ox/.0445, 0, oz/.0445]); b_[1] = -math.sqrt(1-b_@b_); b_[1] *= 1; P0 = np.array([q*.0505, -.0935, 1.345])+b_*.0459; PC[nmr] = (P0+d2*rr*np.array([1, .3, 1]), F2)
rf = Mt('reflet', Base_Color=(1, 1, 1, 1)); rf.b.inputs['Emission Color'].default_value = (1, .97, .9, 1); rf.b.inputs['Emission Strength'].default_value = 2.6
OB = {}
for k, (V, F) in PC.items():
    me = bpy.data.meshes.new(k); me.from_pydata(V.tolist(), [], F.tolist()); me.polygons.foreach_set('use_smooth', [True]*len(me.polygons)); a = me.attributes.new('repos', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', V.astype('f4').ravel())
    if k == 'peau' or k in EY: c = teint(V) if k == 'peau' else EY[k]; a = me.color_attributes.new('teint', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[c, np.ones(len(c))].astype('f4').ravel())
    me.materials.append((rf if k.startswith('reflet') else MT[k]).m); o = bpy.data.objects.new(k, me); sc.collection.objects.link(o); OB[k] = o
TETE = {'peau', 'sourcils', 'cils', 'cheveux', 'chapeau', 'ruban', 'boucle', 'oeilD', 'oeilG'}|{k for k in PC if k.startswith('reflet')}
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
        if k in ('pantalon', 'bottes', 'semelles', 'lacets'):
            a = jambe(V, -1, p, marche); b = jambe(V, 1, p+.5, marche); w = sm(-.012, .012, x) if k == 'pantalon' else (x > 0).astype('f8'); w2 = sm(.72, .8, z); O = mel(a, b, sm(-.03-.05*w2*1.0, .03+.05*w2*1.0, x) if k == 'pantalon' else w); O = rz(O, (0, .01, 0), lb*.6)
        elif k == 'basques':
            t = np.clip((.785-z)/.45, 0, 1); a = np.arctan2(x, -y/.84); A = hD+(hG-hD)*sm(-.1, .1, x); dev = sm(1.9, .7, np.abs(a)); der = 1-dev; L = .785-z; av = np.maximum(A, 0); ar = np.maximum(-A, 0)
            dy = -np.sin(av)*L*.98*dev+np.sin(ar)*L*1.05*der+np.sin(av)*L*-.28*der; lift = (1-np.cos(np.maximum(av*dev, ar*der)))*L*.8; O = V.copy(); O[:, 1] += dy+marche*(.018*t**1.5*np.sin(2*al-t*2.2)+.03*t*der); O[:, 2] += lift+marche*.01*t**2*np.sin(2*al-t*2.6+.6); O[:, 0] += marche*.012*t**1.4*np.sin(al*1+t*1.6-a)*1.; O = buste(O)
        elif k in ('pelerine', 'galon'):
            t = np.clip((1.14-z)/.29, 0, 1); w = sm(.07, .19, np.abs(x)); b = np.where(x > 0, bG, bD); O = V.copy(); O[:, 1] += -np.sin(b)*(1.09-z)*.72*w*t+marche*.009*t**1.6*np.sin(2*al-t*2.2+x*6); O[:, 2] += marche*.006*t**1.5*np.sin(2*al-1.1-t*2); O[:, 0] += np.sign(x)*marche*.006*t*np.sin(2*al-.8); O = buste(O)
        elif k[:-1] in ('manche', 'gant'):
            q = -1 if k[-1] == 'D' else 1; b = bD if q < 0 else bG; f = D(14)+marche*(D(14)+D(15)*(b/D(24))*.9); O = V.copy(); w = sm(.93, .81, z); O = mel(O, rx(O, (0, .012, .87), -f), w); wm = sm(.69, .64, z); O = mel(O, rz(O, (q*.218, 0, 0), q*D(8)), wm); w = sm(1.12, 1.0, z); O2 = rx(O, (0, .008, 1.085), -b); O2 = ry(O2, (q*.145, 0, 1.085), -q*D(3)); O = buste(mel(O, O2, w))
        elif k in ('sacoche', 'boucle3'):
            O = rx(V, (0, .012, .86), D(5)*math.sin(2*al-.9)*marche-hD*.16); O = ry(O, (-.16, 0, .86), D(3.5)*marche*(1+.5*math.sin(2*al))); O[:, 2] += .006*marche*math.sin(2*al-.6); O = rz(rx(O, (0, 0, .8), pench*.4), (0, .01, 0), lb)
        elif k in TETE or k == 'col':
            O = buste(V)
            if k in TETE:
                O = V.copy(); w = sm(1.14, 1.2, z) if k == 'peau' else np.ones(len(V)); T1 = buste(V); T2 = V.copy()
                if k == 'cheveux': t = np.clip((1.36-z)/.17, 0, 1); T2[:, 2] += marche*.006*t*np.sin(2*al-1.3); T2[:, 1] += marche*.004*t*np.sin(2*al-.9)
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
VUES = {'trois': (28, 4, 4.4, .86, 46), 'profil': (88, 3, 4.5, .84, 46), 'face': (0, 3, 4.5, .84, 46), 'dos': (152, 5, 4.5, .84, 46), 'buste': (24, 1, 1.75, 1.32, 52), 'portrait': (20, 0, 1.25, 1.385, 60), 'pied': (26, 6, 4.3, .87, 48)}
az, el, dist, zc, foc = VUES[VUE]; A_, E_ = D(az), D(el); cam = bpy.data.cameras.new('c'); cam.lens = foc; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cb = np.array([math.sin(A_)*math.cos(E_), -math.cos(A_)*math.cos(E_), math.sin(E_)])*dist+np.array([0, 0, zc]); co.location = cb; co.rotation_euler = (Vector((0, 0, zc))-Vector(cb)).to_track_quat('-Z', 'Y').to_euler(); cam.dof.use_dof = True; cam.dof.focus_distance = dist-.12; cam.dof.aperture_fstop = 2.2
cote = lambda a, r, z: (math.sin(A_+D(a))*r, -math.cos(A_+D(a))*r, z)
LUM = [aire(cote(-42, 2.6, 2.5), (0, 0, 1.0), .9, 95, (1, .76, .48)), aire(cote(38, 3.0, 1.7), (0, 0, 1.0), 1.8, 26, (.62, .74, 1)), aire(cote(150, 2.4, 2.4), (0, 0, 1.15), .8, 130, (.55, .7, 1)), aire(cote(-150, 2.6, 2.0), (0, 0, 1.0), .7, 90, (1, .62, .3))]
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = .35
sc.view_layers[0].cycles.denoising_store_passes = True; sc.use_nodes = True; T = sc.node_tree; T.nodes.clear(); rl = T.nodes.new('CompositorNodeRLayers'); dn = T.nodes.new('CompositorNodeDenoise'); cp = T.nodes.new('CompositorNodeComposite')
for a, b in (('Image', 'Image'), ('Denoising Normal', 'Normal'), ('Denoising Albedo', 'Albedo')): T.links.new(rl.outputs[a], dn.inputs[b])
gl = T.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.quality = 'MEDIUM'; gl.mix = -.82; gl.threshold = 1.1; gl.size = 7; T.links.new(dn.outputs[0], gl.inputs[0]); T.links.new(gl.outputs[0], cp.inputs[0])
sc.render.image_settings.file_format = 'PNG'; print('foulée', FOULEE)
if __name__ == '__main__':
    if IM == 'debout': JO = [(0, .25, 0.)]
    elif ':' in IM: a, b = map(int, IM.split(':')[:2]); JO = [(i, i/NF, 1.) for i in range(a, b)]
    else: JO = [(0, float(IM), 1.)]
    for i, p, ma in JO:
        av = appui(p) if ma and ':' in IM else 0; place(p, ma, av); D_ = np.array([0, -av, 0]); co.location = Vector(cb+D_)
        if not hasattr(sc, '_l'): pass
        for l in LUM: l.location = Vector(l.get('o', l.location)) if 'o' in l else l.location; l['o'] = l.get('o', list(l.location)); l.location = Vector(l['o'])+Vector(D_)
        f = OUT % i if '%' in OUT else OUT; sc.render.filepath = os.path.abspath(f); bpy.ops.render.render(write_still=True); print('OK', f, flush=True)
