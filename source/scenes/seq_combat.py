# seq_combat.py hugo|gav|baron|chapeau [spp] : toutes les images des attaques, fond transparent, dans at/c_<qui>/ ; reprend où il s'était arrêté
import sys, os, json; QUI = sys.argv[1]; SP = sys.argv[2] if len(sys.argv) > 2 else '16'; LCEL, HCEL, SOLC, PXM = 640, 620, 60, 264; os.environ['FICHE'] = '1'; os.environ['TETE'] = '0'
if QUI == 'baron': os.environ['PERSO'] = 'baron'
sys.argv = ['x', 'gav' if QUI == 'gav' else 'trois', str(LCEL), str(HCEL), SP, '/tmp/x.png', '0:0']; exec(open('gav_act.py' if QUI == 'gav' else 'hugo_act.py').read())
if QUI in ('hugo', 'chapeau'): exec(open('poses_combat.py').read())
if QUI == 'baron': exec(open('poses_baron.py').read()+open('poses_baron2.py').read())
DOS = f'at/c_{QUI}'; os.makedirs(DOS, exist_ok=True); sc.use_nodes = False; sc.render.film_transparent = True; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.image_settings.color_mode = 'RGBA'; cam.dof.use_dof = False
for o in ('pave', 'fond'):
    if o in bpy.data.objects: bpy.data.objects.remove(bpy.data.objects[o])
if QUI == 'gav': [setattr(o, 'hide_render', True) for o in OB.values()]
LL = [o for o in bpy.data.objects if o.type == 'LIGHT']; DIST = 9.; EL = 6.; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 24; cam.lens = PXM*24*DIST/HCEL; AZ = 74 if QUI == 'baron' else -74
a, e = AZ*pi/180, EL*pi/180; c = np.array([math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)])*DIST; co.location = c; co.rotation_euler = (-Vector(c)).to_track_quat('-Z', 'Y').to_euler(); cam.shift_y = .5-SOLC/HCEL
if LCEL > HCEL: cam.shift_y = (HCEL/2-SOLC)/max(LCEL, HCEL)
k = 1 if QUI != 'gav' else .8
for l, (aa, r, z) in zip(LL, ((-34, 3.2, 2.6), (48, 3.4, 1.6), (165, 2.6, 2.6))): l.location = (math.sin(a+aa*pi/180)*r*k, -math.cos(a+aa*pi/180)*r*k, z*k); l.rotation_euler = (Vector((0, 0, k*.9))-l.location).to_track_quat('-Z', 'Y').to_euler(); l.data.energy *= k*k
from bpy_extras.object_utils import world_to_camera_view as w2c
def ecran(p): bpy.context.view_layer.update(); v = w2c(sc, co, Vector([float(q) for q in p])); return [v.x*LCEL-LCEL/2, HCEL-SOLC-(1-v.y)*HCEL]   # depuis l'ancre, vers la droite et vers le haut
S = lambda n, K, N, d=0: [(f'{n}_{i:02d}', (gcles if QUI == 'gav' else cles)(K, i)) for i in range(d, N)]
res = lambda P_, i, n, **amp: dict(P_, **{q: P_[q]+v*math.sin(2*pi*i/n) for q, v in amp.items()}); F = []
if QUI == 'hugo':
    ZT = dict(RECUL, bD=12, aD=78, fD=14, lt=2, lb=0, tete=-4, pen=8, hG=46, gG=36, hD=-22, gD=22, chap=1.); OT0 = dict(OTE, plat=1.)
    F += [(f'g_{i:02d}', res(GARDE, i, 16, pen=1.6, bD=2.5, bG=2.5, gG=2, gD=2)) for i in range(16)]+[(f'r_{i:02d}', course(i/10)) for i in range(10)]
    F += S('p', [(0, GARDE), (6, ARME), (9, dict(ARME, lt=-50, pen=-5)), (12, FRAPPE), (16, dict(FRAPPE, lt=52, pen=17)), (24, GARDE)], 25)
    F += S('h', [(0, GARDE), (8, OT0), (10, OT0), (15, EN_MAIN), (24, RECUL), (30, dict(RECUL, lt=-64, bD=-88, pen=-9)), (33, ZT), (35, dict(ZT, bD=50, aD=50, lt=24, chap=1.45)), (37, LANCE), (42, SUITE), (50, ATTEND)], 51)
    F += S('i', [(0, ATTEND), (3, dict(ATTRAPE, chap=1.)), (6, dict(ATTRAPE, bD=104, pen=-2)), (14, dict(OT0, chap=0.)), (16, OT0), (22, GARDE)], 23)
    F += S('k', [(0, GARDE), (9, GENOU), (12, dict(GENOU, pen=40)), (14, GENOU), (17, dict(GENOU, pen=52, dos=26)), (21, GENOU), (24, dict(GENOU, pen=54, dos=26)), (28, dict(GENOU, pen=38)), (32, GENOU), (42, GARDE)], 43)
    F += S('t', [(0, GARDE), (2, TOUCHE_H), (5, dict(TOUCHE_H, pen=-17)), (11, GARDE)], 12)
elif QUI == 'gav':
    F += S('t', [(0, GGARDE), (2, GTOUCHE), (5, dict(GTOUCHE, pen=-20)), (11, GGARDE)], 12)
    F += [(f'g_{i:02d}', dict(res(GGARDE, i, 16, pen=1.8, bD=3, bG=3, bob=.004), q=1+1.2*math.sin(2*pi*i/16))) for i in range(16)]+[(f'r_{i:02d}', ('C', i/20)) for i in range(10)]
    F += S('c', [(0, GGARDE), (5, GRAMASSE), (8, GSAUT), (12, GARME), (14, GARME), (16, GFRAPPE), (18, GFRAPPE2), (22, GRECEP), (30, GGARDE)], 31)
    F += [(n, dict(J, tete=J['tete']+1.6*(-1)**i*(8 < i < 44), pen=J['pen']+.8*(-1)**i*(20 < i < 42))) for i, (n, J) in enumerate(S('f', [(0, GGARDE), (10, GDOS), (18, dict(GDOS, bosse=.09, poil=2.4)), (22, GFEULE), (40, dict(GFEULE, poil=2.9)), (50, GGARDE)], 51))]
    F += S('d', [(0, GSAUT), (6, GPLANE), (9, GRECEP), (13, dict(GRAMASSE, bob=-.085)), (16, GSAUT), (24, dict(GSAUT, pen=6)), (32, GPLANE), (38, dict(GPLANE, bD=172)), (42, GPIQUE), (46, dict(GPIQUE, pen=54)), (50, GRECEP), (54, GRECEP), (62, GGARDE)], 63)
elif QUI == 'baron':
    F += [(f'g_{i:02d}', res(BGARDE, i, 16, pen=1.2, bD=1.5, cou=1)) for i in range(16)]
    F += S('t', [(0, BGARDE), (2, BTOUCHE), (6, dict(BTOUCHE, pen=-18)), (14, BGARDE)], 15)+S('v', [(0, BGARDE), (3, BVOLE), (9, dict(BVOLE, pen=-30)), (16, BGENOU), (18, dict(BGENOU, pen=32)), (22, BGENOU)], 23)
    F += [(n, dict(J, tete=J['tete']+3*(-1)**i*(3 < i < 24))) for i, (n, J) in enumerate(S('e', [(0, BGARDE), (4, BTETE), (24, dict(BTETE, pen=18)), (32, BGARDE)], 33))]
    F += S('s', [(0, BGARDE), (4, BC1), (8, BC2), (10, dict(BC2, pen=-16)), (13, BC3), (15, BC4), (21, BGARDE)], 22)+S('m', [(0, BGARDE), (4, BM1), (8, BM2), (15, dict(BM2, pen=11)), (21, BGARDE)], 22)
else: F = [(f'v_{i:02d}', i) for i in range(12)]
META = json.load(open(DOS+'/meta.json')) if os.path.exists(DOS+'/meta.json') else {}
for n, J in F:
    f = f'{DOS}/{n}.png'
    if os.path.exists(f): continue
    if QUI == 'gav':
        if isinstance(J, tuple):
            GP_ = COURSE_G
            for k_, O in gpose(J[1], 1.).items(): me = GO[k_].data; me.vertices.foreach_set('co', O.astype('f4').ravel()); me.update()
        else: gposer(J)
    elif QUI == 'chapeau':   # le chapeau seul, qui tourne à plat, un peu incliné
        poser(DEBOUT); [setattr(o, 'hide_render', k_ not in ('chapeau', 'ruban', 'boucle')) for k_, o in OB.items()]
        for k_ in ('chapeau', 'ruban', 'boucle'): V = PC[k_][0]-np.array([0, .012, 1.53]); V = RX(RZ(V, (0, 0, 0), J/12*2*pi), (0, 0, 0), .22); V = RY(V, (0, 0, 0), .30); V[:, 2] += .6; me = OB[k_].data; me.vertices.foreach_set('co', V.astype('f4').ravel()); me.update()
    else: poser(J)
    if QUI == 'hugo': X_ = applique(J); META[n] = dict(main=ecran(X_['gantD'].mean(0)), chap=ecran((X_['chapeau'].min(0)+X_['chapeau'].max(0))/2))
    sc.render.filepath = os.path.abspath(DOS+'/_t.png'); bpy.ops.render.render(write_still=True); os.rename(DOS+'/_t.png', f); json.dump(META, open(DOS+'/meta.json', 'w')); print('IMG', n, flush=True)
print('SEQ FINIE', QUI, flush=True)
