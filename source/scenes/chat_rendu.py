# ../bl/bin/python chat_rendu.py <nom> [spp] [filtre] : toutes les images de jeu d'un chat de Paris, dans at/<nom>/
import sys, os; NOM = sys.argv[1]; SP = sys.argv[2] if len(sys.argv) > 2 else '24'; FI = sys.argv[3] if len(sys.argv) > 3 else ''; os.environ['FICHE'] = '1'; os.environ['TETE'] = '0'; from chats import CH; KC = CH[NOM]
CEL_L, CEL_H = 440, 440; sys.argv = ['x', 'gav', str(CEL_L), str(CEL_H), SP, '/tmp/x.png', '0:0']; s_ = open('duo_rendu.py').read()
def rem(a, b, n=1):
    global s_; assert s_.count(a) >= 1, a; s_ = s_.replace(a, b)
rem("'gav/pieces.npz'", "f'{NOM}/pieces.npz'")
# le pelage
rem("NO, BL, RO_ = (np.array(lin(c)[:3]) for c in ('#2d2623', '#f6ecdd', '#cf8074'))", """NO, BL, RO_ = (np.array(lin(c)[:3]) for c in (KC['robe'][1], KC['robe'][2], '#d98a7c')); MOTIF = KC['robe'][0]
RAY = np.array(lin(KC['anneaux'])[:3]) if 'anneaux' in KC else NO*np.array([.62, .50, .42]) if MOTIF == 'tigre' else None
def museau(P_): x, y, z = np.abs(P_[:, 0]), P_[:, 1], P_[:, 2]+.004*br(P_, 90); w = np.interp(z, [Z0-.2, Z0-.14, Z0-.1, Z0-.075, Z0-.05, Z0-.03], [.12, .11, .105, .088, .05, 0]); return sm(.010, -.010, x-w)*sm(-.05, -.09, y)*sm(Z0-.025, Z0-.05, z)
def base(k, P_):
    x, y, z = P_.T; n = len(P_); c = np.tile(NO, (n, 1)); mx = lambda c, w, h: c*(1-w[:, None])+h*w[:, None]
    if k == 'tete':
        if MOTIF == 'bicolore': c = mx(c, blanc(P_), BL)
        elif MOTIF == 'uni': c = mx(c, museau(P_)*.8, BL)
        elif MOTIF == 'tigre':
            ax = np.abs(x); b_ = .004*br(P_, 60); f1 = np.exp(-((ax-.030-.10*np.maximum(z-Z0-.08, 0)+b_)/.0085)**2)*sm(Z0+.055, Z0+.085, z)*sm(.02, -.02, y); f0 = np.exp(-((ax-.075+b_)/.010)**2)*sm(Z0+.075, Z0+.10, z)*sm(.02, -.02, y); j = sum(np.exp(-((z-Z0+.030+h_-.35*(ax-.16)+b_)/.0088)**2) for h_ in (0., .042))*sm(.135, .165, ax)*sm(.10, .04, y); d_ = np.maximum(0, np.sin((np.arctan2(ax, -y+.03)*9+b_*40)))**3*sm(.0, .06, y)*sm(Z0-.12, Z0-.02, z); c = mx(c, np.clip(f1+f0+j*.9+d_*.7, 0, 1)*.8, RAY); c = mx(c, museau(P_), BL)
        elif MOTIF == 'oeil': e = np.hypot((x+.105)/1.05, (z-Z0-.012)/1.0)+.006*br(P_, 70); c = mx(c, sm(.098, .088, e)*sm(.02, -.02, y), BL)
        elif MOTIF == 'tache': c = mx(c, np.maximum(sm(.02, .035, x+.30*(z-Z0-.10)+.006*br(P_, 60))*sm(Z0-.035, Z0-.015, z+.12*np.maximum(-y-.1, 0)+.005*br(P_, 80))*1., 0), BL)
    elif k == 'queue':
        i_ = np.argmin(((P_[:, None, :]-AXQ[None])**2).sum(-1), 1) if n < 9000 else np.concatenate([np.argmin(((q_[:, None, :]-AXQ[None])**2).sum(-1), 1) for q_ in np.array_split(P_, 1+n//9000)]); t = i_/(len(AXQ)-1)+.006*br(P_, 90)
        if RAY is not None: c = mx(c, sm(.1, .55, np.sin(t*42))*sm(.15, .25, t), RAY)
        if MOTIF in ('bicolore', 'tigre'): c = mx(c, sm(.84, .88, t), BL)
        if MOTIF == 'tache': c = mx(c, sm(.5, .6, t)*.8, BL)
    elif k.startswith('main') and MOTIF in ('bicolore',): c = mx(c, sm(.292, .278, z+.003*br(P_, 120)), BL)
    return c
_Q = np.array([(0, .085, .225), (.05, .15, .195), (.125, .195, .18), (.205, .205, .205), (.255, .20, .275), (.268, .19, .355), (.272, .18, .425), (.292, .17, .485)]); AXQ = np.stack([np.interp(np.linspace(0, 7, 90), range(8), _Q[:, i]) for i in range(3)], 1)""")
rem("w = blanc(P_)[:, None]; r = rose", "r = rose"); rem("return ((NO*(1-w)+BL*w)*(1-r)+RO_*r)*(1-g)", "return (base(k, P_)*(1-r)+RO_*r)*(1-g)")
rem("if k.startswith('main'): w = sm(.292, .278, P_[:, 2]+.003*br(P_, 120))[:, None]; return NO*(1-w)+BL*w\n", "return base(k, P_)\n")
if KC['chapeau']: rem('(np.hypot(X, Y) < .19) & (Zc > -.066)', '(np.hypot(X, Y) < .168) & (Zc > -.050)')
else: rem("ok &= ~((np.hypot(X, Y) < .19) & (Zc > -.066) & ((np.abs(x) < .15) | (Zc < .02)) & (z < 1.0) & ~((np.abs(np.abs(x)-.16) < .045) & (y > -.02)));", "")
rem("('pattes', 9000, .0068), ('pantalon', 26000, .0085)", "")
rem("L_ = np.where((y < -.13), L0*.5, L_)", "L_ = L_*np.interp(y, [-.175, -.07], [.5, 1.])")
rem("t += rg.normal(0, .2, (m, 3))", "L_ = L_*(np.where(P0[:, 2] > 1.0, .35, 1.) if k == 'tete' else 1.); t += rg.normal(0, .2, (m, 3))")
rem("fl = np.gradient(np.zeros((2, 3)), axis=0)[:1].repeat(n, 0)+np.where((P0[:, 0] > .12)[:, None], [0, 0, 1.], [1., .3, -.1])", "fl = np.where((P0[:, 2] > .23)[:, None] & (P0[:, 0] > .2)[:, None], [0, 0, 1.], [1., .3, -.1])")
rem("for h_ in ('#b8620f', '#ffc83c')", "for h_ in KC['yeux']")
# les habits
rem("GO = {}\n", """def tein(h, k): r = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; r = [min(1, v*k) if k < 1 else v+(1-v)*(k-1) for v in r]; return '#%02x%02x%02x' % tuple(int(v*255) for v in r)
def drap(n, h, tr=1100, sh=.3): return use(etoffe(n, tein(h, .74), h, tr, sh, .82), tein(h, .82), h, tein(h, 1.22), .35)
def laine(n, h): return tweed(n, tein(h, .72), h, tein(h, 1.16))
cu = lambda n, h: cuir(n, tein(h, .62), h, .34, .3); ch = KC['chapeau']; GM['chemise'] = drap('chem', KC['chemise'], 1300, .15); GM['mancheD'] = GM['mancheG'] = GM['chemise']; GM['pantalon'] = laine('pant', KC.get('collant') or KC.get('pantalon') or (KC['jupe'][0] if NOM != 'v21' else '#efe4cc')); GM['pattes'] = cu('soul', KC['souliers']); GM['pattes_semelle'] = cu('sem', '#6a3a1e' if KC.get('bottes') else tein(KC['souliers'], .5)); GM['pattes_lacets'] = cu('lac', tein(KC['souliers'], .55))
if ch: GM['casquette'] = laine('casq', ch[1]); GM['beret'] = drap('feutre', ch[1], 700, .5); GM['paille'] = tweed('paille', '#a47c38', ch[1], '#f0dca0', .10); GM['rubanC'] = drap('rubanC', ch[2] if len(ch) > 2 else '#444444')
if KC.get('veste'): GM['veste'] = GM['revers'] = laine('vest', KC['veste'][0]) if NOM not in ('v36', 'v28') else drap('vest', KC['veste'][0], 800, .5)
if KC.get('veste') and not KC.get('sansmanches'): GM['mancheD'] = GM['mancheG'] = GM['veste']
for a_, b_ in (('gilet', 'gilet'), ('corselet', 'gilet'), ('corsage', 'gilet'), ('echarpe', 'echarpe'), ('col', 'col'), ('colmao', 'colmao'), ('marin', 'colmarin'), ('chale', 'chale'), ('marin_', 'raies'), ('lisere', 'lisere')):
    if KC.get(a_): GM[b_] = drap('d_'+b_, KC[a_], 900 if b_ != 'echarpe' else 420, .4)
if KC.get('marin'): GM['noeud'] = GM['colmarin']
if KC.get('robe_'): GM['gilet'] = drap('velours', KC['robe_'][0], 700, .8); GM['jupe_pan'] = drap('pan', KC['robe_'][1])
if KC.get('corsage'): GM['mancheD'] = GM['mancheG'] = GM['gilet']
if KC.get('corselet'): GM['gilet'] = cu('corselet', KC['corselet']); GM['bord'] = cu('bord', tein(KC['corselet'], .75)); GM['lacets'] = cu('lct', '#4a2a16')
if KC.get('lacet'): GM['lacets'] = cu('lct', KC['lacet'])
if KC.get('jupe'): GM['jupe'] = drap('jupe', KC['jupe'][0], 800, .6 if NOM == 'chatte' else .3)
GM['manchePD'] = GM['manchePG'] = drap('manchettes', KC['manchettes']) if KC.get('manchettes') else GM['mancheD']
GM['ceinture'] = cu('ceint', KC['ceinture']) if KC.get('ceinture') in ('#5a3216', '#7c4420') else drap('ceint', KC.get('ceinture') or '#333333'); GM['boutons'] = cuir('btn', tein(KC.get('boutons') or '#5a3a22', .7), KC.get('boutons') or '#5a3a22', .35); GM['boutonsC'] = Mt('nacre', Base_Color=lin('#e9dfcb'), Roughness=.3); GM['lunettes'] = MT['boucle']
GO = {}\n""")
rem("k.replace('poil_', '')[:-1] in ('manche', 'main', 'griffes')", "k.replace('poil_', '')[:-1] in ('manche', 'mancheP', 'main', 'griffes')")
rem("elif k in ('sacoche', 'gilet', 'chemise', 'boutons', 'foulard', 'sangle', 'boucle'):", """elif k.startswith('jupe') or k in ('veste', 'lisere'):   # bas de l'habit : il suit les hanches et balance avec le pas
            O = tr(V); t = np.clip((.30-z)/.22, 0, 1); O[:, 0] += .010*t*math.sin(al)*m; O[:, 1] += .013*t*math.sin(2*al-.6)*m+.010*t*np.sign(x)*np.clip(np.abs(x)/.1, 0, 1)*math.cos(al)*m; O[:, 2] += bob*(1-.6*t*(GP_['ay'] is None))
            if GP_['ay'] is not None: u_ = np.clip((.27-z)/.2, 0, 1); fr_ = sm(.06, -.10, y); O[:, 1] -= .17*u_*fr_; O[:, 2] = np.maximum(O[:, 2]+.075*u_*fr_*(z > 0), .012+.06*z)
        elif k in ('sacoche', 'gilet', 'chemise', 'boutons', 'foulard', 'sangle', 'boucle', 'col', 'colmao', 'colmarin', 'noeud', 'echarpe', 'chale', 'ceinture', 'raies', 'revers', 'bord', 'lacets', 'boutonsC'):""")
# la tête un peu plus petite que celle de Gavroche : ce sont des grandes personnes
TET = .84; ETI = .20   # jambes et buste allongés
TETE_ = ('tete', 'poil_tete', 'langue', 'truffe', 'crocs', 'cils', 'casquette', 'beret', 'paille', 'rubanC', 'lunettes', 'moustaches', 'oeilD', 'oeilG')
rem("X[k] = O\n    return X", """if k in TETE_ or k.startswith('reflet'): O[:, 2] += ETI*(.53+bob)
        else: O[:, 2] *= 1+ETI
        X[k] = O\n    return X""")
rem("GO = {}\nfor k, (V, F) in GP.items():", """for k in list(GP):
    if k in ('tete', 'poil_tete', 'langue', 'truffe', 'crocs', 'cils', 'casquette', 'beret', 'paille', 'rubanC', 'lunettes', 'moustaches', 'oeilD', 'oeilG') or k.startswith('reflet'): V, F = GP[k]; N0_ = np.array([0, .012, .555]); V = V.copy(); V[:, 2] = np.where((V[:, 2] > 1.0) & (k in ('tete', 'poil_tete')), 1.0+(V[:, 2]-1.0)*.60, V[:, 2]); GP[k] = (N0_+(V-N0_)*TET, F)
GO = {}\nfor k, (V, F) in GP.items():""")
exec(s_)
DOS = f'at/{NOM}'; os.makedirs(DOS, exist_ok=True); PXM = 320; SOL_ = 26
sc.use_nodes = False; sc.render.film_transparent = True; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.image_settings.color_mode = 'RGBA'; cam.dof.use_dof = False
for o in ('pave', 'fond'):
    if o in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[o])
[setattr(o, 'hide_render', True) for o in OB.values()]
LL = [o for o in bpy.data.objects if o.type == 'LIGHT']; DIST = 8.; EL = 7.; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = PXM*24*DIST/CEL_H
a_src = open('atlas_heros.py').read(); i0 = a_src.index('def vue(az)'); exec(a_src[i0:a_src.index("SENS = {")].replace("QUI == 'hugo'", "False"))
SENS = {'descend': 0, 'monte': 180, 'profil': -86, 'diagA': -42, 'diagR': -138}; F = []
for s, az in SENS.items(): F += [(f'm_{s}_{i:02d}', az, ('GM_', i/16, 1.)) for i in range(8)]+[(f'v_{s}', az, ('GM_', .25, 0.))]
for s in ('descend', 'profil', 'monte'): F.append((f'a_{s}', SENS[s], ('ASSIS_G', .25, 0.)))
def faire(J):
    global GP_; GP_ = globals()[J[0]]
    for k, O in gpose(J[1], J[2]).items(): me = GO[k].data; me.vertices.foreach_set('co', O.astype('f4').ravel()); me.update()
der = None
for n, az, J in F:
    f = f'{DOS}/{n}.png'
    if os.path.exists(f) or (FI and not any(n.startswith(x) for x in FI.split(','))): continue
    if J is not der: faire(J); der = J
    vue(az); sc.render.filepath = os.path.abspath(DOS+'/_t.png'); bpy.ops.render.render(write_still=True); os.rename(DOS+'/_t.png', f); print('IMG', n, flush=True)
print('ATLAS FINI', flush=True)
