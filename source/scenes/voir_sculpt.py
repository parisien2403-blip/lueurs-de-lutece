import bpy, numpy as np, sys, math
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; L=sys.argv[1:]; x=0
m=bpy.data.materials.new('m'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.75,.7,.6,1); m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.5
for n,rz in [(a.split(':')[0],float(a.split(':')[1])) for a in L]:
    d=np.load(f'sculpt/{n}.npz'); V=d['V']; me=bpy.data.meshes.new(n); me.from_pydata(V.tolist(),[],d['F'].tolist()); me.materials.append(m); [setattr(p,'use_smooth',True) for p in me.polygons]; o=bpy.data.objects.new(n,me); o.location=(x,0,0); o.rotation_euler[2]=rz; k=2.2/max(V.max(0)[2],1.2); o.scale=(k,)*3; sc.collection.objects.link(o); x+=2.6
W=bpy.data.worlds.new('w'); sc.world=W; W.use_nodes=True; W.node_tree.nodes['Background'].inputs[0].default_value=(.1,.12,.2,1)
l=bpy.data.lights.new('l','AREA'); l.energy=900; l.size=3; o=bpy.data.objects.new('l',l); o.location=(x*.1-3,-5,6); o.rotation_euler=(math.radians(45),0,math.radians(-35)); sc.collection.objects.link(o)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=x+.2; o=bpy.data.objects.new('c',c); o.location=((x-2.6)/2,-20,3.4); o.rotation_euler=(math.radians(83),0,0); sc.collection.objects.link(o); sc.camera=o
sc.render.engine='CYCLES'; sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.resolution_x=int(500*len(L)); sc.render.resolution_y=520; sc.view_settings.view_transform='Standard'; sc.render.image_settings.file_format='JPEG'; sc.render.filepath='/home/claude/tq/z.jpg'; bpy.ops.render.render(write_still=True)
