# atlas_heros.py hugo|gav [spp] [filtre] : toutes les images de jeu d'un héros, fond transparent, dans at/<qui>/ (reprend où il s'était arrêté)
import sys, os; QUI = sys.argv[1]; os.environ['PERSO'] = QUI; NOM_ = QUI; QUI = 'hugo'; SP = sys.argv[2] if len(sys.argv) > 2 else '24'; FI = sys.argv[3] if len(sys.argv) > 3 else ''; os.environ['FICHE'] = '1'; os.environ['TETE'] = '0'
CEL_L, CEL_H = (380, 466) if NOM_.startswith('h_') else (440, 540) if QUI == 'hugo' else (440, 440); sys.argv = ['x', 'trois' if QUI == 'hugo' else 'gav', str(CEL_L), str(CEL_H), SP, '/tmp/x.png', 'rien:rien' if 0 else '0:0']
exec(open('hugo_act.py' if QUI == 'hugo' else 'duo_rendu.py').read())
DOS = f'at/{NOM_}'; os.makedirs(DOS, exist_ok=True); PXM = (264*380/440 if NOM_.startswith('h_') else RG.get('pxm', 264)) if QUI == 'hugo' else 328; SOL_ = 26*CEL_L/440   # pixels par mètre ; hauteur du sol dans l'image
sc.use_nodes = False; sc.render.film_transparent = True; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.image_settings.color_mode = 'RGBA'; cam.dof.use_dof = False
for o in ('pave', 'fond'):
    if o in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[o])
if QUI == 'gav': [setattr(o, 'hide_render', True) for o in OB.values()]
LL = [o for o in bpy.data.objects if o.type == 'LIGHT']; DIST = 8.; EL = 7.; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = PXM*24*DIST/CEL_H
def vue(az):
    a, e = az*pi/180, EL*pi/180; c = np.array([math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)])*DIST; co.location = c; co.rotation_euler = (-Vector(c)).to_track_quat('-Z', 'Y').to_euler(); cam.shift_y = .5-SOL_/CEL_H
    k = 1 if QUI == 'hugo' else .62
    for l, (aa, r, z) in zip(LL, ((-34, 3.2, 2.6), (48, 3.4, 1.6), (165, 2.6, 2.6))): l.location = (math.sin(a+aa*pi/180)*r*k, -math.cos(a+aa*pi/180)*r*k, z*k); l.rotation_euler = (Vector((0, 0, k))-l.location).to_track_quat('-Z', 'Y').to_euler(); l.scale = (k,)*3; l.data.energy = l.data.get('e0', l.data.energy); l.data['e0'] = l.data.energy; l.data.energy = l.data['e0']*k*k
SENS = {'descend': 0, 'monte': 180, 'profil': -86, 'diagA': -42, 'diagR': -138}; F = []
if NOM_.startswith('h_'):
    for s, az in SENS.items(): F += [(f'm_{s}_{i:02d}', az, marche(i/8)) for i in range(8)]+[(f'c_{s}_{i:02d}', az, course(i/8)) for i in range(8)]+[(f'v_{s}', az, DEBOUT)]
    for s in ('descend', 'profil', 'monte'): F.append((f'a_{s}', SENS[s], ASSIS))
    for s in ('descend', 'profil'):
        F += [(f'b_{s}_{i}', SENS[s], cles([(0, DEBOUT), (.4, MI_BAS), (.75, BAS), (1, TOUCHE)], t)) for i, t in enumerate((.18, .4, .58, .75, 1))]
        F += [(f'h_{s}_{i}', SENS[s], J) for i, J in enumerate((mix(DEBOUT, MAIN, .5), MAIN, dict(MAIN, bD=34, fD=60), dict(MAIN, bD=26, fD=48)))]
    faire = lambda J: poser(J)
elif QUI == 'hugo':
    for s, az in SENS.items(): F += [(f'm_{s}_{i:02d}', az, marche(i/10)) for i in range(10)]+[(f'v_{s}', az, DEBOUT)]
    if NOM_ != 'baron':
        for s in ('descend', 'profil', 'monte'): F.append((f'a_{s}', SENS[s], ASSIS))
    for s in ('descend', 'profil'): F += [(f'h_{s}_{i}', SENS[s], J) for i, J in enumerate((mix(DEBOUT, MAIN, .5), MAIN, dict(MAIN, bD=34, fD=60), dict(MAIN, bD=26, fD=48)))]
    faire = lambda J: poser(J)
else:
    for s, az in SENS.items(): F += [(f'm_{s}_{i:02d}', az, ('GM_', i/20, 1.)) for i in range(10)]+[(f'c_{s}_{i:02d}', az, ('COURSE_G', i/20, 1.)) for i in range(10)]+[(f'v_{s}', az, ('GM_', .25, 0.))]
    for s in ('descend', 'profil', 'monte'): F.append((f'a_{s}', SENS[s], ('ASSIS_G', .25, 0.)))
    def faire(J):
        global GP_; GP_ = globals()[J[0]]
        for k, O in gpose(J[1], J[2]).items(): me = GO[k].data; me.vertices.foreach_set('co', O.astype('f4').ravel()); me.update()
if QUI == 'hugo' and (RG.get('allure') or RG.get('jointes')):   # petits pas ; mains jointes au repos
    kA = RG.get('allure', 1); AJ = ('hD', 'hG', 'gD', 'gG', 'cD', 'cG', 'oD', 'oG', 'bD', 'bG', 'lb', 'lt'); jt = RG.get('jointes'); DB = DEBOUT
    if jt: DB = main_vers(main_vers(dict(DEBOUT, fD=50, fG=50, bD=20, bG=20), 'D', (jt[0]-.030, jt[1], jt[2]), 'bfar'), 'G', (jt[0]+.030, jt[1]-.012, jt[2]+.006), 'bfar'); DB.pop('ecart', 0)
    F = [(n, az, {k: v*kA if k in AJ else v for k, v in J.items()} if n[0] in 'mc' else DB if n[0] == 'v' else J) for n, az, J in F]
der = None
for n, az, J in F:
    f = f'{DOS}/{n}.png'
    if os.path.exists(f) or (FI and not any(n.startswith(x) for x in FI.split(','))): continue
    if J is not der: faire(J); der = J
    vue(az); sc.render.filepath = os.path.abspath(DOS+'/_t.png'); bpy.ops.render.render(write_still=True); os.rename(DOS+'/_t.png', f); print('IMG', n, flush=True)
print('ATLAS FINI', flush=True)
