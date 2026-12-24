# ../bl/bin/python chat_rendu.py <nom> [spp] [filtre] : toutes les images de jeu d'un chat de Paris, dans at/<nom>/
import sys, os; NOM = sys.argv[1]; SP = sys.argv[2] if len(sys.argv) > 2 else '24'; FI = sys.argv[3] if len(sys.argv) > 3 else ''; os.environ['FICHE'] = '1'; os.environ['TETE'] = '0'; from chats import CH; KC = CH[NOM]
CEL_L, CEL_H = 360, 360; sys.argv = ['x', 'gav', str(CEL_L), str(CEL_H), SP, '/tmp/x.png', '0:0']; s_ = open('duo_rendu.py').read()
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
        elif MOTIF == 'renard':
            ax = np.abs(x); b_ = .005*br(P_, 80); w = np.interp(z, [Z0-.24, Z0-.13, Z0-.085, Z0-.055, Z0-.035, Z0-.01], [.24, .235, .20, .11, .035, 0]); c = mx(c, sm(.012, -.012, ax-w+b_)*sm(.0, -.07, y+.25*np.maximum(ax-.13, 0))*sm(Z0-.005, Z0-.03, z), BL); c = mx(c, sm(Z0+.17, Z0+.27, z+b_)*sm(-.02, .03, y+.0*x)*0+sm(Z0+.21, Z0+.29, z+b_), np.array(lin('#2a1a14')[:3]))
        elif MOTIF == 'truffe':
            ax = np.abs(x); b_ = .005*br(P_, 80); c = mx(c, np.maximum(museau(P_), sm(.012, -.012, ax-np.interp(z, [Z0-.2, Z0-.12, Z0-.06, Z0-.02, Z0+.10, Z0+.2], [.13, .125, .085, .035, .018, .004])+b_)*sm(-.05, -.10, y)), BL)
        elif MOTIF == 'tachechien': c = mx(c, 1-sm(.10, .085, np.hypot(x-.105, z-Z0-.03)+.008*br(P_, 60))*sm(.03, -.03, y), BL)
        elif MOTIF == 'cochon': c = mx(c, museau(P_)*.6, BL); c = mx(c, .55*np.exp(-((np.abs(x)-.135)/.04)**2-((z-Z0+.055)/.035)**2)*sm(.0, -.05, y), np.array(lin('#dc7a74')[:3]))
        elif MOTIF == 'oeil': e = np.hypot((x+.105)/1.05, (z-Z0-.012)/1.0)+.006*br(P_, 70); c = mx(c, sm(.098, .088, e)*sm(.02, -.02, y), BL)
        elif MOTIF == 'tache': c = mx(c, np.maximum(sm(.02, .035, x+.30*(z-Z0-.10)+.006*br(P_, 60))*sm(Z0-.035, Z0-.015, z+.12*np.maximum(-y-.1, 0)+.005*br(P_, 80))*1., 0), BL)
    elif k == 'queue':
        i_ = np.argmin(((P_[:, None, :]-AXQ[None])**2).sum(-1), 1) if n < 9000 else np.concatenate([np.argmin(((q_[:, None, :]-AXQ[None])**2).sum(-1), 1) for q_ in np.array_split(P_, 1+n//9000)]); t = i_/(len(AXQ)-1)+.006*br(P_, 90)
        if RAY is not None: c = mx(c, sm(.1, .55, np.sin(t*42))*sm(.15, .25, t), RAY)
        if MOTIF in ('bicolore', 'tigre') and not KC.get('gav'): c = mx(c, sm(.84, .88, t), BL)
        if MOTIF == 'renard': c = mx(c, sm(.62, .70, t+.05*br(P_, 60)), BL)
        if MOTIF == 'tache': c = mx(c, sm(.5, .6, t)*.8, BL)
    elif k == 'corps':
        b_ = .006*br(P_, 50); an = np.abs(np.arctan2(x, z-.33)); ray = np.maximum(0, np.sin((y+.10*an+b_)*46))**2.2*sm(2.1, 1.3, an)*sm(-.02, .06, y); c = mx(c, ray*.75, RAY); c = mx(c, sm(.085, .06, np.abs(x)+.5*np.maximum(y+.04, 0)+b_)*sm(.02, -.04, y)*sm(.60, .56, z), BL)
    elif k.startswith('jambe'): b_ = .004*br(P_, 70); c = mx(c, np.maximum(0, np.sin((z+b_)*70))**2.5*sm(.10, .15, z)*.6, RAY); c = mx(c, sm(.085, .065, z+b_), BL)
    elif k.startswith('main') and MOTIF == 'renard': c = mx(c, sm(.33, .29, z+.004*br(P_, 90)), np.array(lin('#3a1f14')[:3]))
    elif k.startswith('main') and MOTIF == 'cochon': c = mx(c, sm(.232, .212, z), np.array(lin('#6a4640')[:3]))
    elif k.startswith('main') and MOTIF == 'tachechien': c = c*0+BL
    elif k.startswith('oreille') and MOTIF == 'cochon': c = c*.94
    elif k.startswith('oreille') and MOTIF == 'tachechien': c = np.where(x[:, None] > 0, c, BL[None])
    elif k.startswith('oreille'): c = c*(.80 if NOM == 'detective' else .9)
    elif k.startswith('main') and MOTIF in ('bicolore',): c = mx(c, sm(.292, .278, z+.003*br(P_, 120)), BL)
    return c
_Q = np.array([(0, .085, .225), (.05, .15, .195), (.125, .195, .18), (.205, .205, .205), (.255, .20, .275), (.268, .19, .355), (.272, .18, .425), (.292, .17, .485)]); AXQ = np.stack([np.interp(np.linspace(0, 7, 90), range(8), _Q[:, i]) for i in range(3)], 1)
if KC.get('quatre') or KC.get('esp'): AXQ = np.load(f'{NOM}/axe.npy')""")
rem("w = blanc(P_)[:, None]; r = rose", "r = rose"); rem("return ((NO*(1-w)+BL*w)*(1-r)+RO_*r)*(1-g)", "return (base(k, P_)*(1-r)+RO_*r)*(1-g)")
rem("if k.startswith('main'): w = sm(.292, .278, P_[:, 2]+.003*br(P_, 120))[:, None]; return NO*(1-w)+BL*w\n", "return base(k, P_) if not (k == 'pattes' and KC.get('gav')) else np.tile(BL, (len(P_), 1))\n")
if KC['chapeau']: rem('(np.hypot(X, Y) < .19) & (Zc > -.066)', '(np.hypot(X, Y) < .168) & (Zc > -.050)')
else: rem("fl = np.where((z > Z0+.12)[:, None], np.stack([np.sign(x)*.25, .1+0*x, 1.+0*x], 1), fl)", "w_ = (sm(Z0+.10, Z0+.24, z)*sm(.10, .16, np.abs(x)))[:, None]; fl = fl*(1-w_)+np.stack([np.sign(x)*.25, .1+0*x, 1.+0*x], 1)*w_"); rem("L_ = np.where(z > Z0+.13, L0*.75, L_)", "L_ = L_*np.interp(z, [Z0+.08, Z0+.2], [1., .75])"); rem("ok &= ~((np.hypot(X, Y) < .19) & (Zc > -.066) & ((np.abs(x) < .15) | (Zc < .02)) & (z < 1.0) & ~((np.abs(np.abs(x)-.16) < .045) & (y > -.02)));", "")
if not KC.get('piedsnus'): rem("('pattes', 9000, .0068), ('pantalon', 26000, .0085)", "")
rem("if k == 'pattes': return np.tile(BL, (len(P_), 1))", "if k == 'pattes': return base(k, P_) if not KC.get('gav') else np.tile(BL, (len(P_), 1))")
if KC.get('esp') == 'renard': rem("('queue', 13000, .0125)", "('queue', 30000, .024)")
if KC.get('esp') == 'cochon': rem("('tete', 70000, .0155), ('queue', 13000, .0125), ('mainD', 4600, .0075), ('mainG', 4600, .0075), ", "('tete', 16000, .0042), ('oreilleD', 2500, .004), ('oreilleG', 2500, .004), ('mainD', 900, .003), ('mainG', 900, .003), ('queue', 500, .003), "); rem("r = rose(P_, N)[:, None];", "r = np.zeros((len(P_), 1));"); rem("ro = rose(P0, n0) > .5;", "ro = np.zeros(n, bool);")
if KC.get('esp') == 'chien': rem("('queue', 13000, .0125)", "('queue', 8000, .010), ('oreilleD', 14000, .0085), ('oreilleG', 14000, .0085)"); rem("ro = rose(P0, n0) > .5;", "ro = np.zeros(n, bool);"); rem("r = rose(P_, N)[:, None];", "r = np.zeros((len(P_), 1));")
if KC.get('quatre'): rem("('mainD', 4600, .0075), ('mainG', 4600, .0075), ", "('corps', 42000, .0135), *[(f'jambe{i}', 9000, .0095) for i in range(4)]")
rem("L_ = np.where((y < -.13), L0*.5, L_)", "L_ = L_*np.interp(y, [-.175, -.07], [.5, 1.])")
rem("t += rg.normal(0, .2, (m, 3))", "L_ = L_*(np.interp(P0[:, 2], [.96, 1.06], [1., .35]) if k == 'tete' else 1.); t += rg.normal(0, .2, (m, 3))")
rem("fl = np.gradient(np.zeros((2, 3)), axis=0)[:1].repeat(n, 0)+np.where((P0[:, 0] > .12)[:, None], [0, 0, 1.], [1., .3, -.1])", "fl = np.where((P0[:, 2] > .23)[:, None] & (P0[:, 0] > .2)[:, None], [0, 0, 1.], [1., .3, -.1])" if not KC.get('quatre') else "fl = np.gradient(AXQ, axis=0)[np.argmin(((P0[:, None, :]-AXQ[None])**2).sum(-1), 1)]")
if KC.get('quatre'): rem('else: fl = np.tile(', "elif k == 'corps': fl = np.stack([0*P0[:, 0], np.where(P0[:, 1] > .0, 1., .2), np.where(P0[:, 1] > .0, -.25, -1.)], 1)\n    else: fl = np.tile(")
rem("for h_ in ('#b8620f', '#ffc83c')", "for h_ in KC['yeux']")
if KC.get('gants'): rem("('mainD', 4600, .0075), ('mainG', 4600, .0075), ", "")
if KC.get('piedsblancs'): s_ = s_.replace("('queue', ", "('pattes', 9000, .0068), ('queue', ", 1)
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
if KC.get('piedsnus'): [GM.pop(k_, None) for k_ in ('pantalon', 'pattes')]
if KC.get('epaulettes'): GM['epaulettes'] = GM['mancheLD'] = GM['mancheLG'] = drap('or', KC['epaulettes'], 420, .6)
if ch and ch[0] == 'kepi': GM['kepi'] = drap('kepi', ch[1], 700, .4); GM['bandeau'] = drap('bandeau', tein(ch[1], .55), 700, .3); GM['visiere'] = cuir('vernisV', '#0c0c10', '#1c1c24', .16, .8); GM['ecusson'] = MT['boucle']
if KC.get('gants'): GM['mainD'] = GM['mainG'] = cu('gants', KC['gants']) if NOM == 'g_mecano' else tweed('moufles', tein(KC['gants'], .8), KC['gants'], '#f6eede')
if KC.get('piedsblancs'): GM.pop('pattes', None)
if ch and ch[0] in ('colonial', 'suroit', 'fedora', 'hautforme', 'bachi', 'bonnet', 'aviateur'): GM['casque'] = cuir('vinyle', tein(ch[1], .8), ch[1], .24, .7) if ch[0] == 'suroit' else cu('cuirA', ch[1]) if ch[0] == 'aviateur' else laine('chap', ch[1]) if ch[0] in ('fedora', 'bonnet') else drap('chap', ch[1], 800, .35); GM['ruban2'] = (cu if ch[0] in ('colonial', 'fedora') else drap)('rub2', ch[2] if len(ch) > 2 else '#333333'); GM['pompon'] = tweed('pomp', tein(ch[1], .8), ch[1], '#fffaf0'); GM['ancre'] = MT['boucle']; GM['bordF'] = tweed('bordF', '#b8a684', '#e6d6b4', '#fbf3e0')
GM['lunav'] = cuir('laitonL', '#4a3a26', '#8a6a3a', .3, .4); GM['verres'] = Mt('verre', Base_Color=lin('#5a6a70'), Roughness=.05, Metallic=.6, Coat_Weight=1.)
if KC.get('vesteC'): GM['veste'] = GM['mancheD'] = GM['mancheG'] = cu('vesteC', KC['veste'][0])
if KC.get('vernie'): GM['veste'] = GM['mancheD'] = GM['mancheG'] = GM['colmao'] = GM['poche'] = cuir('vinyleV', tein(KC['veste'][0], .85), KC['veste'][0], .26, .6)
elif KC.get('poches'): GM['poche'] = laine('poche', KC['poches'])
if KC.get('basveste'): GM['basveste'] = tweed('bv', '#33200f', KC['basveste'], '#6a4428')
if KC.get('foulard'): GM['foulard'] = drap('foul', KC['foulard'], 900, .3)
if KC.get('noeudpap'): GM['noeudP'] = drap('np', KC['noeudpap'], 1200, .4)
if KC.get('tablier'): GM['tablier'] = cu('tabl', KC['tablier']); GM['outils'] = Mt('acier', Base_Color=lin('#9a9ca0'), Metallic=1, Roughness=.3)
if KC.get('galons'): GM['galons'] = drap('gal', KC['galons'], 1200, .2)
if KC.get('lisereM') and not KC.get('epaulettes'): GM['mancheLD'] = GM['mancheLG'] = drap('lisM', KC['lisereM'], 900, .3)
if KC.get('echarpe2'):
    m = Mt('echR', Roughness=.85, Sheen_Weight=.4); sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); k_ = m.math('GREATER_THAN', m.math('SINE', m.math('MULTIPLY', sp.outputs[2], 210.)), .2); x = m.n('ShaderNodeMix', data_type='RGBA'); m.l(k_, x.inputs[0]); x.inputs[6].default_value = lin(KC['echarpe']); x.inputs[7].default_value = lin(KC['echarpe2']); m.coul(x.outputs[2]); m.relief(m.bruit(300, 2), .4, .0012); GM['echarpe'] = m
if KC.get('taches'):
    m = Mt('blouse', Roughness=.85, Sheen_Weight=.2); prev = m.rampe(m.bruit(30, 4), [(.35, lin(tein(KC['veste'][0], .82))), (.65, lin(KC['veste'][0]))])
    for i_, (fq, h_) in enumerate(((19., '#b8402a'), (23., '#2f7a86'), (27., '#c8a030'), (21., '#4a6a3a'), (25., '#c87a5a'))): mp = m.n('ShaderNodeVectorMath', operation='ADD'); m.l(m.r.outputs['Vector'], mp.inputs[0]); mp.inputs[1].default_value = (i_*3.7, i_*1.9, i_*5.1); nz = m.n('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = fq; nz.inputs['Detail'].default_value = 3.; m.l(mp.outputs[0], nz.inputs['Vector']); k_ = m.math('GREATER_THAN', nz.outputs[0], .665); x = m.n('ShaderNodeMix', data_type='RGBA'); m.l(k_, x.inputs[0]); m.l(prev, x.inputs[6]); x.inputs[7].default_value = lin(h_); prev = x.outputs[2]
    m.coul(prev); m.relief(m.bruit(330, 2), .3, .001); GM['veste'] = GM['mancheD'] = GM['mancheG'] = m
GM['manchePD'] = GM['manchePG'] = drap('manchettes', KC['manchettes']) if KC.get('manchettes') else GM['mancheD']
GM['ceinture'] = cu('ceint', KC['ceinture']) if KC.get('ceinture') in ('#5a3216', '#7c4420') else drap('ceint', KC.get('ceinture') or '#333333'); GM['boutons'] = cuir('btn', tein(KC.get('boutons') or '#5a3a22', .7), KC.get('boutons') or '#5a3a22', .35); GM['boutonsC'] = Mt('nacre', Base_Color=lin('#e9dfcb'), Roughness=.3); GM['lunettes'] = MT['boucle']
if KC.get('esp') in ('chien', 'cochon'): GP.pop('moustaches'); GP.pop('crocs', None)
if KC.get('manchesC'): GM['mancheD'] = GM['mancheG'] = drap('manC', KC['manchesC'])
if ch and ch[0] == 'tricorne': GM['tricorne'] = drap('tricorne', ch[1], 600, .5); GM['galon'] = drap('galon', ch[2], 500, .5)
if KC.get('plume'): GM['plume'] = drap('plume', KC['plume'], 300, .5)
if KC.get('fraise'): GM['col'] = drap('fraise', KC['fraise'], 1300, .2)
if KC.get('fourrure'): GM['colfourrure'] = tweed('fourr', tein(KC['fourrure'], .8), KC['fourrure'], '#fbf6ea')
if KC.get('esp') == 'cochon': GM['truffe'] = Mt('groin', Base_Color=lin('#e58c84'), Roughness=.4, Subsurface_Weight=.3, Subsurface_Scale=.01)
if KC.get('las'): TE['paupieres'] = np.tile(NO*.86, (len(GP['paupieres'][0]), 1))
if KC.get('truffe'): GM['truffe'] = Mt('truffeN', Base_Color=lin(KC['truffe']), Roughness=.28, Coat_Weight=.4)
if KC.get('masque'): GM['masque'] = drap('masque', KC['masque'], 900, .3)
if KC.get('mariniere'):
    m = Mt('marin', Roughness=.85, Sheen_Weight=.2, Specular_IOR_Level=.2); f = m.math('ADD', m.math('MULTIPLY', m.bruit(1100, 2, .7), .6), m.math('MULTIPLY', m.bruit(20, 4), .4)); sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); k_ = m.math('GREATER_THAN', m.math('SINE', m.math('MULTIPLY', sp.outputs[2], 155.)), .15); x = m.n('ShaderNodeMix', data_type='RGBA'); m.l(k_, x.inputs[0]); m.l(m.rampe(f, [(.34, lin('#ddd4c0')), (.66, lin('#f6f0e2'))]), x.inputs[6]); m.l(m.rampe(f, [(.34, lin('#1c2546')), (.66, lin(KC['mariniere']))]), x.inputs[7]); m.coul(x.outputs[2]); m.relief(f, .3, .0008); GM['gilet'] = GM['mancheD'] = GM['mancheG'] = m
if KC.get('carreaux'):
    ca, cb_, cl = KC['carreaux']
    def plaid(n):
        m = Mt(n, Roughness=.85, Sheen_Weight=.25, Specular_IOR_Level=.2); f = m.math('ADD', m.math('MULTIPLY', m.bruit(330, 2, .75), .6), m.math('MULTIPLY', m.bruit(20, 4), .4)); r1 = m.rampe(f, [(.34, lin(ca)), (.66, lin(cb_))]); sp = m.n('ShaderNodeSeparateXYZ'); m.l(m.r.outputs['Vector'], sp.inputs[0]); lg = lambda o, fr, s_: m.math('MULTIPLY', m.math('GREATER_THAN', m.math('SINE', m.math('MULTIPLY', o, fr)), s_), .5); y_ = m.math('ADD', sp.outputs[0], m.math('MULTIPLY', sp.outputs[1], .9)); k_ = m.math('ADD', m.math('MAXIMUM', lg(y_, 150., .93), m.math('MULTIPLY', lg(y_, 300., .95), .5)), m.math('MAXIMUM', lg(sp.outputs[2], 150., .93), m.math('MULTIPLY', lg(sp.outputs[2], 300., .95), .5))); x = m.n('ShaderNodeMix', data_type='RGBA'); m.l(k_, x.inputs[0]); m.l(r1, x.inputs[6]); x.inputs[7].default_value = lin(cl); m.coul(x.outputs[2]); return m.relief(f, .4, .001)
    GM['veste'] = GM['revers'] = GM['mancheD'] = GM['mancheG'] = GM['manchePD'] = GM['manchePG'] = GM['pantalon'] = plaid('plaid')
GO = {}\n""")
rem("k.replace('poil_', '')[:-1] in ('manche', 'main', 'griffes')", "k.replace('poil_', '')[:-1] in ('manche', 'mancheP', 'mancheL', 'main', 'griffes')")
rem("elif k in ('sacoche', 'gilet', 'chemise', 'boutons', 'foulard', 'sangle', 'boucle'):", """elif k.startswith('jupe') or k in ('veste', 'lisere'):   # bas de l'habit : il suit les hanches et balance avec le pas
            O = tr(V); t = np.clip((.30-z)/.22, 0, 1); O[:, 0] += .010*t*math.sin(al)*m; O[:, 1] += .013*t*math.sin(2*al-.6)*m+.010*t*np.sign(x)*np.clip(np.abs(x)/.1, 0, 1)*math.cos(al)*m; O[:, 2] += bob*(1-.6*t*(GP_['ay'] is None))
            if GP_['ay'] is not None: u_ = np.clip((.27-z)/.2, 0, 1); fr_ = sm(.06, -.10, y); O[:, 1] -= .17*u_*fr_; O[:, 2] = np.maximum(O[:, 2]+.075*u_*fr_*(z > 0), .012+.06*z)
        elif k in ('sacoche', 'gilet', 'chemise', 'boutons', 'foulard', 'sangle', 'boucle', 'col', 'colmao', 'colmarin', 'noeud', 'echarpe', 'chale', 'ceinture', 'raies', 'tablier', 'outils', 'poche', 'basveste', 'noeudP', 'galons', 'epaulettes', 'colfourrure', 'revers', 'bord', 'lacets', 'boutonsC'):""")
# la tête un peu plus petite que celle de Gavroche : ce sont des grandes personnes
TET = .84*KC.get('tete', 1) if not KC.get('gav') else 1.; import museau as MUS; MUS.ESP = KC.get('esp'); MUS.LAS = KC.get('las', 0); ETI = .20 if not KC.get('gav') else 0.   # jambes et buste allongés
TETE_ = ('tete', 'poil_tete', 'langue', 'truffe', 'crocs', 'cils', 'paupieres', 'masque', 'oreilleD', 'oreilleG', 'poil_oreilleD', 'poil_oreilleG', 'casquette', 'beret', 'casque', 'ruban2', 'pompon', 'ancre', 'bordF', 'lunav', 'verres', 'kepi', 'bandeau', 'visiere', 'ecusson', 'tricorne', 'galon', 'plume', 'paille', 'rubanC', 'lunettes', 'moustaches', 'oeilD', 'oeilG')
rem("X[k] = O\n    return X", """if k in TETE_ or k.startswith('reflet'): O[:, 2] += ETI*(.53+bob)
        else:
            O = O.copy(); O[:, 2] *= 1+ETI
            if KC.get('esp') == 'cochon': O[:, 0] *= 1.13; O[:, 1] *= 1.12
        X[k] = O\n    return X""")
rem("GO = {}\nfor k, (V, F) in GP.items():", """for k in list(GP):
    if k in ('tete', 'poil_tete', 'langue', 'truffe', 'crocs', 'cils', 'paupieres', 'masque', 'oreilleD', 'oreilleG', 'poil_oreilleD', 'poil_oreilleG', 'casquette', 'beret', 'casque', 'ruban2', 'pompon', 'ancre', 'bordF', 'lunav', 'verres', 'kepi', 'bandeau', 'visiere', 'ecusson', 'tricorne', 'galon', 'plume', 'paille', 'rubanC', 'lunettes', 'moustaches', 'oeilD', 'oeilG') or k.startswith('reflet'): V, F = GP[k]; N0_ = np.array([0, .012, .555]); V = V.copy(); V[:, 2] = np.where((V[:, 2] > 1.0) & (k in ('tete', 'poil_tete')), 1.0+(V[:, 2]-1.0)*.60, V[:, 2]); V = MUS.museau(V) if KC.get('esp') else V; GP[k] = (N0_+(V-N0_)*TET, F) if not KC.get('quatre') else (np.c_[V[:, 0]*np.interp(V[:, 2], [.585, .635], [.45, 1.]), .0+(V[:, 1]-.0)*np.interp(V[:, 2], [.585, .635], [.45, 1.]), np.maximum(V[:, 2], .585)]+np.r_[0., np.load(f'{NOM}/tete.npy')], F)
GO = {}\nfor k, (V, F) in GP.items():""")
exec(s_)
if KC.get('quatre'):
    GM_M = {}
    for k, h_, ru in (('collier', '#2a4f9a', .5), ('grelot', '#e0b040', .22)):
        m_ = cuir('col_', '#1c376e', h_, .4, .2) if k == 'collier' else Mt('or_', Base_Color=lin(h_), Metallic=1, Roughness=ru); GO[k].data.materials.clear(); GO[k].data.materials.append(m_.m)
    ORG = {k: V.copy() for k, (V, F) in GP.items()}; ASSISE = NOM == 'minou_a'
    def gpose(p, m=1.):
        X = {}; ph = 4*pi*p; bob = m*(.010*math.sin(2*ph)-.006); YT, ZT = np.load(f'{NOM}/tete.npy')
        for k, V in ORG.items():
            O = V; n = k.replace('poil_', ''); z = V[:, 2]; y = V[:, 1]
            if n.startswith('jambe') and not ASSISE:
                i = int(n[-1]); dph = ph+(0 if i in (0, 3) else pi); ar = i > 1; hy, hz = (.36, .36) if ar else (-.02, .35); th = D(25)*math.cos(dph)*m; lev = max(0, -math.sin(dph))*m; fl = D(46)*lev*(1 if not ar else -.9); O = mel(V, rx(V, (0, hy+(.04 if ar else .004), .17), fl if not ar else fl), sm(.22, .14, z)); O = mel(O, rx(O, (0, hy, hz), -th), sm(.40, .28, z)); O = O.copy(); O[:, 2] += bob+.030*lev*sm(.3, .1, z)
                bas_ = O[:, 2].min(); O[:, 2] += np.maximum(0, -bas_)*sm(.3, .1, z)
            elif n == 'corps' and not ASSISE: O = V.copy(); O[:, 0] += m*.010*np.sin(ph-y*6)*sm(.0, .3, y); O[:, 2] += bob+m*.006*np.sin(2*ph-y*7)
            elif n == 'queue':
                ax_ = np.load(f'{NOM}/axe.npy'); t = np.clip(np.linalg.norm(V-ax_[0], axis=1)/.5, 0, 1); O = V.copy(); O[:, 0] += (.045*t**1.5*np.sin(ph-t*2.2)*m if not ASSISE else 0); O[:, 2] += 0 if ASSISE else bob
            elif not ASSISE and n != 'corps': O = V.copy(); O = rx(O, (0, -.02, .45), D(2.5)*math.sin(2*ph+.6)*m) if n not in ('collier', 'grelot') else O; O[:, 2] += bob*.6
            X[k] = O
        return X
DOS = 'at/'+('minou' if NOM == 'minou_a' else NOM); os.makedirs(DOS, exist_ok=True); PXM = (320 if not KC.get('gav') else 345)*360/440; SOL_ = 26*360/440
sc.use_nodes = False; sc.render.film_transparent = True; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.image_settings.color_mode = 'RGBA'; cam.dof.use_dof = False
for o in ('pave', 'fond'):
    if o in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[o])
[setattr(o, 'hide_render', True) for o in OB.values()]
LL = [o for o in bpy.data.objects if o.type == 'LIGHT']; DIST = 8.; EL = 7.; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = PXM*24*DIST/CEL_H
a_src = open('atlas_heros.py').read(); i0 = a_src.index('def vue(az)'); exec(a_src[i0:a_src.index("SENS = {")].replace("QUI == 'hugo'", "False"))
SENS = {'descend': 0, 'monte': 180, 'profil': -86, 'diagA': -42, 'diagR': -138}; F = []
for s, az in SENS.items(): F += [(f'm_{s}_{i:02d}', az, ('GM_', i/16, 1.)) for i in range(8)]+([(f'c_{s}_{i:02d}', az, ('COURSE_G', i/16, 1.)) for i in range(8)] if KC.get('gav') else [])+[(f'v_{s}', az, ('GM_', .25, 0.))]
for s in ('descend', 'profil', 'monte'): F.append((f'a_{s}', SENS[s], ('ASSIS_G', .25, 0.)))
if KC.get('quatre'): F = [f_ for f_ in F if (f_[0][:2] in ('v_', 'a_')) == ASSISE]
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
