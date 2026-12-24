import sys; A = sys.argv[1:]; sys.argv = [sys.argv[0], 'trois', '420', '420', '10', '/tmp/ha/x.png', '0']; import os, glob; os.environ['FICHE'] = '1'; os.makedirs('/tmp/ha', exist_ok=True); [os.remove(f) for f in glob.glob('/tmp/ha/e*.png')]
exec(open('hugo_act.py').read()); exec(open('poses_combat.py').read())
K_I = [(0, ATTEND), (3, dict(ATTRAPE, chap=1.)), (6, dict(ATTRAPE, bD=104, pen=-2)), (14, dict(OT0, chap=0.) if 'OT0' in globals() else dict(OTE, plat=1., chap=0.)), (16, dict(OTE, plat=1.)), (22, GARDE)]; ZT = dict(RECUL, bD=12, aD=78, fD=14, lt=2, lb=0, tete=-4, pen=8, hG=46, gG=36, hD=-22, gD=22, chap=1.)
K_H = [(0, GARDE), (8, dict(OTE, plat=1.)), (10, dict(OTE, plat=1.)), (15, EN_MAIN), (24, RECUL), (30, dict(RECUL, lt=-64, bD=-88, pen=-9)), (33, ZT)]
for i, s in enumerate(A):
    az, k, t = s.split('/'); J = cles(K_I if k == 'i' else K_H, float(t)); poser(J); c0 = applique(J)['gantD'].mean(0); a, e = D(float(az)), D(6); d = 1.0; c = np.array([math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)])*d+c0; co.location = c; co.rotation_euler = (Vector(c0)-Vector(c)).to_track_quat('-Z', 'Y').to_euler(); cam.dof.use_dof = False; cam.lens = 60
    for l, (aa, r, z) in zip(LUM, ((-34, 3.2, 2.6), (48, 3.4, 1.6), (165, 2.6, 2.6))): l.location = (math.sin(a+D(aa))*r, -math.cos(a+D(aa))*r, z); l.rotation_euler = (Vector((0, 0, 1))-l.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = f'/tmp/ha/e{i}.png'; bpy.ops.render.render(write_still=True)
