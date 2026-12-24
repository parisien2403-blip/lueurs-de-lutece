# essai_act.py <l> <h> <spp> <azimut> pose… : vues neutres d'actions, collées
import sys; A = sys.argv[1:]; sys.argv = [sys.argv[0], 'trois', A[0], A[1], A[2], '/tmp/ha/x.png', '0']; import os; os.environ['FICHE'] = '1'; os.environ['ZOOM'] = os.environ.get('ZOOM', '1.2'); os.makedirs('/tmp/ha', exist_ok=True)
exec(open('hugo_act.py').read()); os.environ.get('COMBAT') and exec(open(os.environ['COMBAT']).read())
def cam_(az, el=6, zc=.87, d=4.):
    a, e = D(az), D(el); c = np.array([math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)])*d+np.array([0, 0, zc]); co.location = c; co.rotation_euler = (Vector((0, 0, zc))-Vector(c)).to_track_quat('-Z', 'Y').to_euler(); cam.dof.use_dof = False
    for l, (aa, r, z) in zip(LUM, ((-34, 3.2, 2.6), (48, 3.4, 1.6), (165, 2.6, 2.6))): l.location = (math.sin(a+D(aa))*r, -math.cos(a+D(aa))*r, z); l.rotation_euler = (Vector((0, 0, 1))-l.location).to_track_quat('-Z', 'Y').to_euler()
for i, s in enumerate(A[3:]):
    az, e = s.split('/'); cam_(float(az)); poser(eval(e)); sc.render.filepath = f'/tmp/ha/e{i}.png'; bpy.ops.render.render(write_still=True)
