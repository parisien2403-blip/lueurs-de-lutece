import os, sys; os.environ['OPENCV_IO_ENABLE_OPENEXR'] = '1'
import bpy, cv2, numpy as np
d, noms = sys.argv[1], sys.argv[2:]; EX = cv2.IMREAD_UNCHANGED; f2 = [cv2.IMWRITE_EXR_TYPE, cv2.IMWRITE_EXR_TYPE_FLOAT]
rd = lambda n: cv2.imread(f'{d}/{n}0001.exr', EX)[..., :3].astype('f4'); nor, alb = rd('nor'), rd('alb'); H, W = nor.shape[:2]; tmp = d+'/b'; os.makedirs(tmp, exist_ok=True)
def bande(col, y0, y1):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.resolution_x = W; sc.render.resolution_y = y1-y0; sc.render.resolution_percentage = 100; sc.use_nodes = True; T = sc.node_tree; T.nodes.clear(); dn = T.nodes.new('CompositorNodeDenoise'); dn.use_hdr = True
    for n, A, k in (('c', col, 'Image'), ('n', nor, 'Normal'), ('a', alb, 'Albedo')):
        cv2.imwrite(f'{tmp}/{n}.exr', A[y0:y1], f2); im = bpy.data.images.load(f'{tmp}/{n}.exr'); im.colorspace_settings.name = 'Non-Color'; N = T.nodes.new('CompositorNodeImage'); N.image = im; T.links.new(N.outputs[0], dn.inputs[k])
    fo = T.nodes.new('CompositorNodeOutputFile'); fo.base_path = tmp; fo.format.file_format = 'OPEN_EXR'; fo.format.color_depth = '32'; fo.file_slots.clear(); fo.file_slots.new('o'); T.links.new(dn.outputs[0], fo.inputs['o']); sc.camera = None
    bpy.ops.render.render(); return cv2.imread(f'{tmp}/o0001.exr', EX)[..., :3]
for n in noms:
    col = rd(n); out = np.zeros_like(col); w = np.zeros((H, 1, 1), 'f4'); pas, m = 512, 64
    for y in range(0, H, pas):
        a, b = max(0, y-m), min(H, y+pas+m); r = bande(col, a, b); q = np.ones((b-a, 1, 1), 'f4'); k = np.linspace(0, 1, 2*m, dtype='f4')[:, None, None]
        if a: q[:2*m] = k
        if b < H: q[-2*m:] = k[::-1]
        out[a:b] += r*q; w[a:b] += q
    cv2.imwrite(f'{d}/{n}0001.exr', out/np.maximum(w, 1e-6), f2); print('débruité', n, flush=True)
import shutil; shutil.rmtree(tmp)
