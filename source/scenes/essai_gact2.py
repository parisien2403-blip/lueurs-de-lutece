import sys; A = sys.argv[1:]; sys.argv = [sys.argv[0], 'gav', A[0], A[1], A[2], '/tmp/ha/x.png', '5:5']; import os; os.environ['FICHE'] = '1'; os.environ['TETE'] = '0'; os.makedirs('/tmp/ha', exist_ok=True)
exec(open('gav_act.py').read())
def cam_(az, el=7, zc=.62, d=1.6):
    a, e = az*pi/180, el*pi/180; c = np.array([math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)])*d+np.array([0, 0, zc]); co.location = c; co.rotation_euler = (Vector((0, 0, zc))-Vector(c)).to_track_quat('-Z', 'Y').to_euler(); cam.dof.use_dof = False
    for l, (aa, r, z) in zip(LUM, ((-34, 3.2, 2.6), (48, 3.4, 1.6), (165, 2.6, 2.6))): l.location = (math.sin(a+aa*pi/180)*r, -math.cos(a+aa*pi/180)*r, z); l.rotation_euler = (Vector((0, 0, .6))-l.location).to_track_quat('-Z', 'Y').to_euler()
for i, s in enumerate(A[3:]): az, e = s.split('/'); cam_(float(az)); gposer(eval(e)); sc.render.filepath = f'/tmp/ha/e{i}.png'; bpy.ops.render.render(write_still=True)
