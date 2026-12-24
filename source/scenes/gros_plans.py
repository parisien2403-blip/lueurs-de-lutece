# gros_plans.py hugo|gav [spp] : les plans serrés des petites cinématiques (1280×720, fond transparent) dans at/p_<qui>/
import sys, os; QUI = sys.argv[1]; SP = sys.argv[2] if len(sys.argv) > 2 else '16'; os.environ['FICHE'] = '1'; os.environ['TETE'] = '0'
sys.argv = ['x', 'gav' if QUI == 'gav' else 'trois', '1280', '720', SP, '/tmp/x.png', '0:0']; exec(open('gav_act.py' if QUI == 'gav' else 'hugo_act.py').read())
if QUI == 'hugo': exec(open('poses_combat.py').read())
DOS = f'at/p_{QUI}'; os.makedirs(DOS, exist_ok=True); sc.use_nodes = False; sc.render.film_transparent = True; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.image_settings.color_mode = 'RGBA'; cam.dof.use_dof = False; cam.lens = 50
if QUI == 'gav': [setattr(o, 'hide_render', True) for o in OB.values()]
LL = [o for o in bpy.data.objects if o.type == 'LIGHT']
def plan(az, el, cible, d, clef=1., contre=1., c1=(1, .86, .66), c3=(1, .62, .3)):
    a, e = az*pi/180, el*pi/180; C0 = np.array(cible); co.location = C0+np.array([math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)])*d; co.rotation_euler = (Vector(C0)-co.location).to_track_quat('-Z', 'Y').to_euler()
    for l, (aa, r, z, en, cl) in zip(LL, ((-46, 2.2, 1.0, 85*clef, c1), (60, 2.4, -.1, 16, (.6, .72, 1)), (158, 1.9, .9, 150*contre, c3))): l.location = C0+np.array([math.sin(a+aa*pi/180)*r, -math.cos(a+aa*pi/180)*r, z]); l.rotation_euler = (Vector(C0)-l.location).to_track_quat('-Z', 'Y').to_euler(); l.data.energy = en; l.data.color = cl
F = []
if QUI == 'hugo':   # il saisit le bord de son chapeau, le regard décidé, et l'ôte
    A0 = dict(DEBOUT, cou=-12, tete=-6); A1 = dict(OTE, cou=-10, tete=-8); A2 = dict(OTE, cou=2, tete=-10)
    F = [(f'a_{i:02d}', cles([(0, dict(A0, bD=110, fD=100, aD=16)), (5, A1), (11, dict(A1, cou=-7)), (17, A2)], i), ((-30-i*.5), -3+i*.15, (0, -.02, 1.40), 1.42-.008*i)) for i in range(18)]
else:   # les yeux d'ambre, le poil qui se hérisse, puis le cri
    B0 = dict(GDOS, poil=1., cou=-14, tete=-4, bosse=.03); F = [(f'a_{i:02d}', dict(gcles([(0, B0), (8, dict(B0, poil=1.9, cou=-12)), (12, dict(GFEULE, poil=2.6, tete=-4, cou=10)), (20, dict(GFEULE, poil=3., tete=-4, cou=12))], i), tete=-4+1.2*(-1)**i*(i > 11)), (-18, -4, None, 1.36-.012*i)) for i in range(21)]
    F += [(f'b_{i:02d}', dict(gcles([(0, GSAUT), (6, GPLANE), (16, dict(GPLANE, bD=176, lt=-50))], i), cou=-12, tete=-16), (-40+i*1.2, -24, (0, -.02, .56), 1.9)) for i in range(17)]
for n, J, (az, el, cb, d) in F:
    f = f'{DOS}/{n}.png'
    if os.path.exists(f): continue
    if QUI == 'gav':
        gposer(J); 
        if cb is None: V = gappl(J)['tete']; cb = V.mean(0)+np.array([0, 0, .02])
    else: poser(J)
    plan(az, el, cb, d, .8 if QUI == 'gav' and n[0] == 'a' else 1., 1.3); sc.render.filepath = os.path.abspath(DOS+'/_t.png'); bpy.ops.render.render(write_still=True); os.rename(DOS+'/_t.png', f); print('IMG', n, flush=True)
print('PLANS FINIS', flush=True)
