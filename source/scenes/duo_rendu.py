# Hugo et Gavroche marchent ensemble : python duo_rendu.py <vue> <l> <h> <spp> <sortie%03d.png> <a:b | phase | debout>
import os, sys; os.environ['DUO'] = '1'; exec(open('hugo_rendu.py').read())
GP = {k[:-2]: (GZ[k].astype('f8'), GZ[k[:-2]+'_F']) for GZ in [np.load('gav/pieces.npz')] for k in GZ.files if k.endswith('_V')}; Z0 = .775; DX = .60; DY = -.02; AMP = .86; rg = np.random.default_rng(11)
def norm(V, F): a, b, c = V[F[:, 0]], V[F[:, 1]], V[F[:, 2]]; n = np.cross(b-a, c-a); N = np.stack([sum(np.bincount(F[:, i], n[:, j], len(V)) for i in range(3)) for j in range(3)], 1); return N/(np.linalg.norm(N, axis=1, keepdims=True)+1e-12)
def bouche(x, z): ax = np.abs(x); li = Z0-.096-.0135*np.sin(np.clip(ax/.062, 0, 1)*pi)+.75*np.maximum(ax-.054, 0); return li, np.minimum(li-.002-z, z-(Z0-.158+(ax/.0425)**2*.05))*.8
br = lambda P_, f: np.sin(P_[:, 0]*f+P_[:, 2]*f*.7)*np.sin(P_[:, 2]*f*1.3+P_[:, 1]*f*.6)
def blanc(P_):   # la robe : liste blanche entre les yeux, museau, bajoues et gorge blancs ; le reste noir
    x, y, z = np.abs(P_[:, 0]), P_[:, 1], P_[:, 2]+.004*br(P_, 90); w = np.interp(z, [Z0-.2, Z0-.14, Z0-.1, Z0-.072, Z0-.047, Z0-.02, Z0+.025, Z0+.07, Z0+.12], [.2, .2, .185, .14, .07, .041, .037, .028, .01]); f = sm(.06, .0, y+np.maximum(0, x-.09)*.6); return sm(.006, -.006, x-w*1.)*f
def rose(P_, N):   # le creux des oreilles
    q = np.sign(P_[:, 0]+1e-9); A = np.stack([q*.152, .022+0*q, Z0+.09+0*q], 1); AT = np.stack([q*.086, .012+0*q, 1.094-Z0-.09+0*q], 1); L_ = np.linalg.norm(AT[0]); ax_ = AT/L_; G_ = P_-A; s_ = (G_*ax_).sum(1); t = np.clip(s_/L_, 0, 1); R_ = G_-t[:, None]*AT; dl = R_[:, 0]*q*.785+R_[:, 1]*.62; du = R_[:, 0]*q*.62-R_[:, 1]*.785; r2 = .086*(1-t)**.9+.004
    return ((np.abs(dl) < r2*.97*np.sqrt(np.clip((s_-.012)/.05, 0, 1))) & (du > -.012) & (N[:, 0]*q*.62-N[:, 1]*.785 > .05) & (s_ < L_-.012)).astype('f8')
NO, BL, RO_ = (np.array(lin(c)[:3]) for c in ('#2d2623', '#f6ecdd', '#cf8074'))
def robe(k, P_, N):
    if k == 'tete': w = blanc(P_)[:, None]; r = rose(P_, N)[:, None]; g = (sm(-.0005, .0015, bouche(P_[:, 0], P_[:, 2])[1])*(P_[:, 1] < -.1))[:, None]; return ((NO*(1-w)+BL*w)*(1-r)+RO_*r)*(1-g)+np.array(lin('#4a1216')[:3])*g
    if k.startswith('main'): w = sm(.292, .278, P_[:, 2]+.003*br(P_, 120))[:, None]; return NO*(1-w)+BL*w
    if k == 'pattes': return np.tile(BL, (len(P_), 1))
    return np.tile(NO, (len(P_), 1))
def poils(k, n, L0):
    V, F = GP[k]; N = norm(V, F); a = np.linalg.norm(np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]), axis=1); i = rg.choice(len(F), n, p=a/a.sum()); u, v = rg.random(n), rg.random(n); q = u+v > 1; u[q], v[q] = 1-u[q], 1-v[q]; P0 = V[F[i, 0]]*(1-u-v)[:, None]+V[F[i, 1]]*u[:, None]+V[F[i, 2]]*v[:, None]; n0 = N[F[i, 0]]; ok = np.ones(n, bool); L_ = np.full(n, L0)
    if k == 'tete':
        x, y, z = P0.T; X, Y, Zc = x+.03, y+.004, z-.956; Zc = Zc+.09*Y-.09*X; ok &= ~((np.hypot(X, Y) < .19) & (Zc > -.066) & ((np.abs(x) < .15) | (Zc < .02)) & (z < 1.0) & ~((np.abs(np.abs(x)-.16) < .045) & (y > -.02))); ok &= z > .575; d = np.min([np.linalg.norm(P0-np.array([s*.099, -.104, .772]), axis=1) for s in (-1, 1)], 0); ok &= d > .0695; ok &= ~((np.abs(x) < .034) & (np.abs(z-Z0+.05) < .017) & (y < -.18)); ok &= ~((bouche(x, z)[1] > -.009) & (y < -.1)); ok &= ~((np.abs(z-bouche(x, z)[0]) < .0055) & (np.abs(x) < .08) & (y < -.1))
        ro = rose(P0, n0) > .5; ok &= ~(ro & (rg.random(n) < .82)); fl = np.stack([x*2.6, .55+0*x, -.55-1.2*np.maximum(0, .02-(z-Z0))*3], 1); L_ = L0*(.55+.9*np.clip((np.hypot(x, y)-.09)/.12, 0, 1)); L_ = np.where((np.abs(x) > .15) & (z < Z0) & (y > -.09), L0*1.9, L_); L_ = np.where(z > Z0+.13, L0*.75, L_); L_ = np.where((y < -.13), L0*.5, L_); fl = np.where((z > Z0+.12)[:, None], np.stack([np.sign(x)*.25, .1+0*x, 1.+0*x], 1), fl); L_ = np.where((np.abs(x) > .11) & (z > Z0+.09) & (z < Z0+.17) & (y < .0) & ro, L0*2.3, L_)
    elif k == 'queue': fl = np.gradient(np.zeros((2, 3)), axis=0)[:1].repeat(n, 0)+np.where((P0[:, 0] > .12)[:, None], [0, 0, 1.], [1., .3, -.1])
    else: fl = np.tile([0, -.15 if k == 'pattes' else 0, -1.], (n, 1))
    ok &= P0[:, 2] > (.012 if k == 'pattes' else 0); P0, n0, fl, L_ = P0[ok], n0[ok], fl[ok], L_[ok]; m = len(P0); t = fl-(fl*n0).sum(1, keepdims=True)*n0; t /= np.linalg.norm(t, axis=1, keepdims=True)+1e-9; t += rg.normal(0, .2, (m, 3)); d = n0*.42+t*.9; d /= np.linalg.norm(d, axis=1, keepdims=True); s = np.cross(d, n0); s /= np.linalg.norm(s, axis=1, keepdims=True)+1e-9; L_ = L_*rg.uniform(.65, 1.2, m)
    U_ = np.array([0, .4, .75, 1.]); e = .00062*np.array([1, .9, .6, .12]); PT = P0[:, None]-n0[:, None]*.001+d[:, None]*(L_[:, None]*U_)[..., None]-n0[:, None]*(L_[:, None]*.22*U_**2)[..., None]; S3 = np.stack([PT+(s[:, None]*math.cos(a_)+n0[:, None]*math.sin(a_))*e[None, :, None] for a_ in (0, 2.09, 4.19)], 2).reshape(m, 12, 3); j = np.arange(3)[:, None]*3; f1 = np.concatenate([np.concatenate([j+c, j+(c+1) % 3, j+3+(c+1) % 3, j+3+c], 1) for c in range(3)]); FF = (np.arange(m)[:, None, None]*12+f1[None]).reshape(-1, 4)
    c = robe(k, P0, n0); return S3.reshape(-1, 3), FF, np.repeat(c, 12, 0)
TE = {}
for k, n, L_ in (('tete', 70000, .0155), ('queue', 13000, .0125), ('mainD', 4600, .0075), ('mainG', 4600, .0075), ('pattes', 9000, .0068), ('pantalon', 26000, .0085)):
    V, F, c = poils(k, n, L_); GP['poil_'+k] = (V, F); TE['poil_'+k] = c; TE[k] = robe(k, GP[k][0], norm(*GP[k]))
# moustaches
V, F, n0 = [], [], 0
for q in (-1, 1):
    for i, (y0, z0, dx, dz, l) in enumerate(((-.178, Z0-.066, 1, .10, .2), (-.182, Z0-.075, 1, -.03, .21), (-.178, Z0-.084, .97, -.17, .2), (-.17, Z0-.09, .9, -.33, .16), (-.128, Z0+.085, .35, .9, .1), (-.126, Z0+.082, .62, .75, .09))):
        x0 = q*(.056 if i < 4 else .1); t = np.linspace(0, 1, 9); P_ = np.stack([x0+q*dx*l*t, y0+.05*t-.035*np.sin(t*pi*.8)*(i < 4)+.04*t*t, z0+dz*l*t-.035*t*t], 1); e = .0011*(1-.85*t); V.append(np.stack([P_+np.array([0, math.cos(a), math.sin(a)])*e[:, None] for a in (0, 1.57, 3.14, 4.71)], 1).reshape(-1, 3)); j = np.arange(8)[:, None]*4; F += [np.concatenate([j+c, j+(c+1) % 4, j+4+(c+1) % 4, j+4+c], 1)+n0 for c in range(4)]; n0 += 36
GP['moustaches'] = (np.concatenate(V), np.concatenate(F))
# yeux d'ambre
for q, nm in ((-1, 'oeilD'), (1, 'oeilG')):
    d, F = sphere(0, 0, 0, 1, 128, 160); g = np.array([q*.24, -1, .02]); g /= np.linalg.norm(g); u = np.arccos(np.clip(d@g, -1, 1)); e1 = np.cross(g, [0, 0, 1]); e1 /= np.linalg.norm(e1); e2 = np.cross(e1, g); w = np.arctan2(d@e2, d@e1); RI = .665; fib = .5+.5*np.sin(w*37+2*np.sin(w*9))*np.sin(w*15+1); t = np.clip(u/RI, 0, 1); c0, c1 = (np.array(lin(h_)[:3]) for h_ in ('#b8620f', '#ffc83c')); ir = c0+(c1-c0)*np.clip(fib*.35+.55*sm(.5, .8, t)+.35*np.clip(-(d@e2)/.6, 0, 1), 0, 1)[:, None]; ir *= (1-.85*sm(.86, 1, t))[:, None]*sm(.55, .62, t)[:, None]; k_ = sm(RI-.03, RI+.015, u)[:, None]; TE[nm] = ((ir+.004)*(1-k_)+np.array(lin('#f3ead8')[:3])*k_)*(1-np.array([.35, .4, .4])*sm(.2, .75, np.arcsin(np.clip(d[:, 2], -1, 1)))[:, None])
    C0 = np.array([q*.099, -.104, .772]); r = .066*(1+.03*np.exp(-(u/.5)**2)); GP[nm] = (C0+d*r[:, None], F); d2, F2 = sphere(0, 0, 0, 1, 20, 12)
    for i, (ox, oz, rr) in enumerate(((-.014, .021, .0092), (.016, -.018, .0042))): b_ = np.array([ox/.066, 0, oz/.066]); b_[1] = -math.sqrt(1-b_@b_); GP[f'reflet{nm}{i}'] = (C0+b_*.0679+d2*rr*np.array([1, .3, 1]), F2)
mpo = Mt('poil', Roughness=.48, Specular_IOR_Level=.45, Sheen_Weight=.15); a_ = mpo.n('ShaderNodeAttribute'); a_.attribute_name = 'teint'; gi = mpo.n('ShaderNodeNewGeometry'); mr = mpo.n('ShaderNodeMapRange'); mpo.l(gi.outputs['Random Per Island'], mr.inputs[0]); mr.inputs[3].default_value, mr.inputs[4].default_value = .72, 1.3; mx_ = mpo.n('ShaderNodeVectorMath', operation='SCALE'); mpo.l(a_.outputs['Color'], mx_.inputs[0]); mpo.l(mr.outputs[0], mx_.inputs['Scale']); mpo.coul(mx_.outputs[0])
mfo = Mt('fourrure', Roughness=.75, Specular_IOR_Level=.2, Subsurface_Weight=.12, Subsurface_Scale=.01); a_ = mfo.n('ShaderNodeAttribute'); a_.attribute_name = 'teint'; mfo.coul(a_.outputs['Color'])
def tweed(nom, a, b, c, chevron=0.):
    m = Mt(nom, Roughness=.82, Sheen_Weight=.2, Specular_IOR_Level=.2); n1 = m.bruit(12, 4); n2 = m.bruit(330, 2, .75); n3 = m.bruit(150, 2, .6); f = m.math('ADD', m.math('MULTIPLY', n1, .3), m.math('ADD', m.math('MULTIPLY', n2, .42), m.math('MULTIPLY', n3, .28)))
    if chevron: sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); s_ = m.math('SINE', m.math('MULTIPLY', m.math('ADD', sp.outputs[2], m.math('PINGPONG', m.math('ADD', sp.outputs[0], 5.), .0125)), 1150.)); f = m.math('ADD', f, m.math('MULTIPLY', s_, chevron))
    m.coul(m.rampe(f, [(.34, lin(a)), (.5, lin(b)), (.66, lin(c))])); return m.relief(f, .5, .0014)
tw = tweed('tweedV', '#3f3d20', '#625d33', '#857d4b', .035); GM = {'gilet': tw, 'casquette': tweed('tweedB', '#4b3724', '#75583a', '#a08257'), 'chemise': etoffe('creme', '#d8ccb4', '#f0e8d6', 1300, .15, .82), 'pantalon': mfo, 'foulard': use(etoffe('vert', '#1c3a26', '#336044', 1200, .3, .6), '#24402e', '#3c5f47', '#6f8c70', .45), 'sangle': MT['sangle'], 'sacoche': MT['sacoche'], 'boucle': MT['boucle'], 'boutons': cuir('bois', '#5a3a22', '#8a5e3a', .4), 'langue': Mt('langue', Base_Color=lin('#c8505a'), Roughness=.35, Subsurface_Weight=.3, Subsurface_Scale=.01), 'truffe': Mt('truffe', Base_Color=lin('#d8776c'), Roughness=.32, Subsurface_Weight=.3, Subsurface_Scale=.008, Coat_Weight=.3), 'cils': MT['cils'], 'moustaches': Mt('moustaches', Base_Color=lin('#f4efe6'), Roughness=.4), 'oeilD': MT['oeil'], 'oeilG': MT['oeil']}; GM['mancheD'] = GM['mancheG'] = GM['chemise']; GM['crocs'] = GM['griffesD'] = GM['griffesG'] = Mt('corne', Base_Color=lin('#efe6d4'), Roughness=.25, Coat_Weight=.4)
GO = {}
for k, (V, F) in GP.items():
    me = bpy.data.meshes.new('g_'+k); me.vertices.add(len(V)); me.vertices.foreach_set('co', V.astype('f4').ravel()); nf, nv = F.shape; me.loops.add(nf*nv); me.loops.foreach_set('vertex_index', F.astype('i4').ravel()); me.polygons.add(nf); me.polygons.foreach_set('loop_start', np.arange(nf, dtype='i4')*nv); me.polygons.foreach_set('loop_total', np.full(nf, nv, 'i4')); me.polygons.foreach_set('use_smooth', [True]*nf); me.update(); a = me.attributes.new('repos', 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', V.astype('f4').ravel())
    if k in TE: a = me.color_attributes.new('teint', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[TE[k], np.ones(len(V))].astype('f4').ravel())
    me.materials.append((mpo if k.startswith('poil') else rf if k.startswith('reflet') else GM.get(k, mfo)).m); o = bpy.data.objects.new('g_'+k, me); sc.collection.objects.link(o); GO[k] = o
# ------------------------------------------------ Gavroche trottine : deux foulées pour une de Hugo, pattes posées sans glisser (cinématique inverse)
_cy.clear(); _j0 = jambe; jambe = lambda V, q, p, amp=AMP: _j0(V, q, p, amp); FOULEE = appui(.999999)
if 'pave' in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects['pave'])
[bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.name.startswith('Plane')]; os.environ.get('FICHE') or pave()
SG = FOULEE/2; ST = .40; L1, L2 = .085, .0905; HY, HZG = .008, .235; GM_ = dict(sg=SG, st=ST, bob=0., ay=None, pen=5., bras=34., b0=0., f0=22., f1=20., a0=7., vol=0., haut=.04, lib=0.)
COURSE_G = dict(GM_, sg=.86, st=.25, bob=-.018, pen=12., bras=46., f0=40., f1=14., a0=14., vol=.03, haut=.03)
ASSIS_G = dict(GM_, bob=-.128, ay=-.165, pen=0., b0=24., f0=34., a0=-9., lib=1.)
def patte(p, m):   # cheville (avant = -y), tangage du pied ; appui de 0 à st
    sg, st = GP_['sg'], GP_['st']; a = sg*st/2; f = p % 1
    if GP_['ay'] is not None: return GP_['ay'], .06, D(-8.)
    if f < st: u = f/st; y = -a+2*a*u; hl = sm(.55, 1, np.array(u)).item(); pi_ = D(38)*hl; tp = D(-10)*sm(.18, 0, np.array(u)).item(); z = .06+.042*hl
    else: u = (f-st)/(1-st); y = a-2*a*(u*u*(3-2*u)); z = .06+.042*(1-u)**2+GP_['haut']*math.sin(pi*min(1, u*1.08))**1.2; pi_ = D(38+26*math.sin(pi*min(1, u*1.6))*(u < .625))*(1-u)**1.2-D(10)*sm(.6, 1, np.array(u)).item(); tp = 0
    return .012+y*m, .06+(z-.06)*m, (pi_+tp)*m
GP_ = GM_
def gpose(p, m=1.):
    pD, pG = 2*p, 2*p+.5; al = 2*pi*2*p; st_ = GP_['st']; vol = GP_['vol']*max(0, math.sin(pi*min(1, max(0, ((2*p) % .5-st_)/(.5-st_)))))*m if GP_['vol'] else 0; bob = m*(.013*math.sin(2*al-1.9)-.010)+GP_['bob']+vol; X = {}; lb, lt = D(7)*math.cos(al)*m, -D(8)*math.cos(al)*m; pen = D(GP_['pen'])*m; roul = D(3.2)*math.sin(al)*m
    def tr(V):
        w = sm(.25, .45, V[:, 2]); O = mel(rz(V, (0, .01, 0), lb), rz(V, (0, .01, 0), lt), w); O = mel(O, rx(O, (0, 0, .26), pen), sm(.22, .34, V[:, 2])); return ry(O, (0, 0, .24), roul)
    IK = {}
    for q, ph in ((-1, pD), (1, pG)):
        ay, az, pt = patte(ph, m); az += vol; hy, hz = HY, HZG+bob; dy, dz = ay-hy, hz-az; d = math.hypot(dy, dz); dm = min(d, L1+L2-.0015); phd = math.atan2(-dy, dz); A = math.acos(max(-1, min(1, (L1*L1+dm*dm-L2*L2)/(2*L1*dm)))); B_ = math.acos(max(-1, min(1, (L2*L2+dm*dm-L1*L1)/(2*L2*dm)))); IK[q] = (phd+A, A+B_, ay, az, pt)
    def jg(V, q):
        th, fl, ay, az, pt = IK[q]; r = V[:, 2]; O = V.copy(); O = mel(O, rx(O, (0, .008, .15), fl), sm(.18, .12, r)); O = mel(O, rx(O, (0, HY, HZG), -th), sm(.262, .2, r)); O[:, 2] += bob; return O
    def pied(V, q): th, fl, ay, az, pt = IK[q]; O = rx(V, (0, .012, .06), -pt); O[:, 1] += ay-.012; O[:, 2] += az-.06; return O
    AB = D(GP_['bras']); bD, bG = D(GP_['b0'])-AB*math.cos(al+.2)*m, D(GP_['b0'])+AB*math.cos(al+.2)*m
    for k, (V, _) in GP.items():
        x, y, z = V.T
        if 'pattes' in k: wt = sm(.062, .1, z); O = np.where((x < 0)[:, None], mel(pied(V, -1), jg(V, -1), wt), mel(pied(V, 1), jg(V, 1), wt))
        elif 'pantalon' in k:
            w = sm(-.02, .02, x); O = mel(jg(V, -1), jg(V, 1), w); wp = sm(.1, .066, z); O = mel(O, mel(pied(V, -1), pied(V, 1), (x > 0).astype('f8')), wp); O = mel(O, rz(O, (0, .01, 0), lb), sm(.18, .27, z))
        elif 'queue' in k:   # la queue ondule, avec du retard vers la pointe
            t = np.clip(np.hypot(x, z-.235)/.27, 0, 1); O = V.copy(); O[:, 0] += .045*t**1.6*np.sin(al*.5-t*2.4)*(.35+.65*m)+.02*t*m*np.sin(al-t*2.); O[:, 1] += .03*t**1.5*np.cos(al*.5-t*2); O[:, 2] += .016*t*m*np.sin(2*al-1.2-t*2)+bob; O = rz(O, (0, .02, 0), lb); O[:, 2] = np.where(O[:, 2] < .05, .05*np.exp((O[:, 2]-.05)/.05*.9)+.002, O[:, 2]) if GP_['ay'] is not None else O[:, 2]
        elif k.replace('poil_', '')[:-1] in ('manche', 'main', 'griffes'):
            q = -1 if k[-1] == 'D' else 1; b = bD if q < 0 else bG; f = D(GP_['f0'])+m*(D(22)+D(GP_['f1'])*((b-D(GP_['b0']))/AB)); O = mel(V, rx(V, (0, .004, .37), -f), sm(.405, .335, z)); O2 = ry(rx(O, (0, .006, .475), -b), (q*.1, 0, .475), -q*D(GP_['a0'])); O = tr(mel(O, O2, sm(.51, .43, z))); O[:, 2] += bob
        elif k == 'sacoche' and GP_['ay'] is None: O = rx(V, (0, .014, .34), D(9)*math.sin(2*al-.8)*m); O[:, 2] += bob+.007*m*math.sin(2*al-.5); O = rz(O, (0, .01, 0), lb)
        elif k in ('sacoche', 'gilet', 'chemise', 'boutons', 'foulard', 'sangle', 'boucle'): O = V.copy(); O[:, 1] += (.006*m*np.sin(2*al-1)*sm(.5, .43, z) if k == 'foulard' else 0); O = tr(O); O[:, 2] += bob
        else:   # la tête : stable, regard vif vers Hugo
            c0 = tr(np.array([[0, .015, .55]]))[0]-np.array([0, 0, .03]); O = rx(V, (0, .015, .55), D(2.2)*math.cos(2*al)*m+D(1)); O = rz(O, (0, .015, .55), -D(float(os.environ.get('TETE', 14)))); O = ry(O, (0, .015, .55), -roul*.5-D(3)); O += c0-np.array([0, .015, .55]); O[:, 2] += bob
        X[k] = O
    return X
[setattr(GO[k_], 'hide_render', True) for k_ in GO if k_.startswith('griffes') or k_ == 'crocs']
def gplace(p, m, av):
    for k, O in gpose(p, m).items(): O = O.copy(); O[:, 0] += DX; O[:, 1] += DY-av; me = GO[k].data; me.vertices.foreach_set('co', O.astype('f4').ravel()); me.update()
# cadrage du duo
az, el, dist, zc, foc = dict(VUES, gav=(float(os.environ.get('AZ', 8)), 4, 2.6, .56, 62), duo=(20, 5, 4.15, .84, 60), duop=(80, 4, 4.6, .84, 60)).get(VUE); cx = DX if VUE == 'gav' else DX/2; A_, E_ = D(az), D(el); cb = np.array([math.sin(A_)*math.cos(E_), -math.cos(A_)*math.cos(E_), math.sin(E_)])*dist+np.array([cx, 0, zc]); co.location = cb; co.rotation_euler = (Vector((cx, 0, zc))-Vector(cb)).to_track_quat('-Z', 'Y').to_euler(); cam.lens = foc; cam.dof.focus_distance = dist-.12
if os.environ.get('FICHE'):
    cam.dof.use_dof = False
    for o in OB.values(): o.hide_render = VUE == 'gav'
NI = int(os.environ.get('NI', 30)); JO = [(0, .25, 0.)] if IM == 'debout' else [(i, i/NI, AMP) for i in range(*map(int, IM.split(':')))] if ':' in IM else [(0, float(IM), AMP)]
for l in LUM: l['o'] = [l.location[0]+cx, l.location[1], l.location[2]]
for i, p, ma in JO:
    av = appui(p) if ':' in IM else 0; place(p, ma, av); gplace(p, 1. if ma else 0., av); D_ = np.array([0, -av, 0]); co.location = Vector(cb+D_)
    for l in LUM: l.location = Vector(l['o'])+Vector(D_)
    f = OUT % i if '%' in OUT else OUT; sc.render.filepath = os.path.abspath(f); bpy.ops.render.render(write_still=True); print('OK', f, flush=True)
