# objets refaits dans le rendu des décors : la barque et les pigeons, en images détourées
from riche import *
import cv2, sys
def base():
    reset(5); std(); lampes(); sky('#1d2c5c', '#6f6a9c', '#e79a7c', strength=.75); arealight(-4, -16, 14, 14, 900, (.5, .6, 1), (0, 2, 0)); arealight(9, -6, 12, 9, 420, (1, .68, .5), (0, 3, 0))
def rendu(nom, cam, W, H, spp=96):
    sc = bpy.context.scene; G.flush(); camera(**cam); sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = spp; cy.use_denoising = True; sc.render.film_transparent = True; sc.render.resolution_x = W; sc.render.resolution_y = H; sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = 'OPEN_EXR'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'; sc.render.filepath = f'/tmp/{nom}.exr'; bpy.ops.render.render(write_still=True)
    X = cv2.imread(f'/tmp/{nom}.exr', -1).astype('f4'); a = np.clip(X[..., 3:], 0, 1); c = np.where(a > .004, X[..., :3]/np.maximum(a, .004), 0); np.save(f'/home/claude/tq/{nom}.npy', np.concatenate([c, a], 2)); cv2.imwrite(f'/home/claude/tq/{nom}.png', (np.concatenate([tone(c), a], 2)*255).astype('u1')); print(nom, 'OK', flush=True)
def barque():
    base(); bois('coque', '#7a5636', '#4c3320', '#2c1c10', peint=('#2f6c98', '#1b4263'), var=.1, ru=.42, us=0, ec=.07); M('voile', '#e8dcc0', '#cdb98f', scale=3, bump=.25, var=.04)
    n = 40; m = 15; L_, W_ = 1.95, .68
    def pt(t, a, e=0): w = (W_-e)*(1-abs(t)**2.7)+.03; h = .62+.36*abs(t)**3*(1.45 if t > 0 else 1); return (t*L_, -math.cos(a)*w, h-math.sin(a)**.62*(h+.22-e))
    # bordés : planches qui se recouvrent, à clins
    for s in (0, 1):
        for q in range(7):
            a0, a1 = q*pi/14, (q+1.12)*pi/14
            if s: a0, a1 = pi-a0, pi-a1
            V = [pt(t, a, e) for t in np.linspace(-1, 1, n+1) for a, e in ((a0, -.012), (a1, .012))]; F = np.array([[i*2, i*2+2, i*2+3, i*2+1] for i in range(n)]); G.add(V, [F if s else F[:, ::-1]], 'coque', True); V2 = [pt(t, a, .05) for t in np.linspace(-1, 1, n+1) for a in (a0, a1)]; G.add(V2, [F[:, ::-1] if s else F], 'woodL', True)
        tube([pt(t, 0 if not s else pi, -.02) for t in np.linspace(-1, 1, n+1)], .042, 'woodL', 8)
    for t in np.linspace(-.8, .8, 11): tube([pt(t, a, .07) for a in np.linspace(.05, pi-.05, 14)], .018, 'wood', 6)
    tube([pt(1, .0), (L_+.03, 0, .3), (L_-.12, 0, -.1)], .05, 'wood', 8); tube([pt(-1, .0), (-L_-.03, 0, .3), (-L_+.1, 0, -.1)], .05, 'wood', 8)
    for x in (-.95, .15, 1.1): bx(x-.15, x+.15, -.55 if abs(x) < 1 else -.42, .55 if abs(x) < 1 else .42, .36, .42, 'woodL', .015)
    for x in np.arange(-1.3, 1.3, .17): bx(x, x+.15, -.36, .36, .02, .05, 'woodL', .008)
    tube([(0.3, 0, .1), (.3, 0, 1.6), (.31, 0, 3.05)], .04, 'wood', 10); tube([(.3, -.03, .92), (-1.55, -.03, .86)], .03, 'wood', 8)
    # voile légèrement gonflée, avec ses coutures et ses laizes
    g = 26; V = []; 
    for i in range(g+1):
        for j in range(g+1): u, v = i/g, j/g; x = .28-(1-v)*u*1.72; z = .96+v*1.98-(1-v)*u*.05; V.append((x, -.05-.2*math.sin(pi*u*(1-v*.5))*(1-v)**.6*math.sin(pi*min(1, v+.25)), z))
    G.add(V, [np.array([[i*(g+1)+j, (i+1)*(g+1)+j, (i+1)*(g+1)+j+1, i*(g+1)+j+1] for i in range(g) for j in range(g)])], 'voile', True)
    for v in (.2, .4, .6, .8): tube([(.28-(1-v)*u*1.72, -.07-.2*math.sin(pi*u*(1-v*.5))*(1-v)**.6*math.sin(pi*min(1, v+.25)), .96+v*1.98-(1-v)*u*.05) for u in np.linspace(0, 1, 14)], .006, 'cloth', 4)
    line((.31, 0, 3.0), (L_-.05, 0, .98), .008, 'cloth', 4); line((.31, 0, 3.0), (-L_+.1, 0, .9), .008, 'cloth', 4); lathe(-1.45, .1, .05, [(.13, 0), (.15, .1), (.1, .16), (.14, .22), (.05, .26)], 'cloth', 14)
    # fanal à la proue
    tube([(L_-.06, 0, .95), (L_+.05, 0, 1.35), (L_-.12, 0, 1.45), (L_-.2, 0, 1.36)], .016, 'iron', 6); lathe(L_-.2, 0, 1.08, [(.09, 0), (.1, .02), (.1, .04)], 'iron', 10); lathe(L_-.2, 0, 1.12, [(.075, 0), (.085, .16)], 'winS', 10); lathe(L_-.2, 0, 1.28, [(.12, 0), (.04, .09), (0, .12)], 'iron', 10)
    li = bpy.data.lights.new('f', 'POINT'); li.energy = 45; li.color = (1, .55, .22); li.shadow_soft_size = .08; o = bpy.data.objects.new('f', li); o.location = (L_-.2, -.2, 1.2); bpy.context.scene.collection.objects.link(o)
    for s in (-1, 1): tube([(-.55, s*.62, .66), (-.2, s*1.05, .2)], .022, 'woodL', 6) if s < 0 else None
    # même angle de vue que les quais
    d = np.array([-2.2-0, 8.2+26, -1.6-12.2]); d /= np.linalg.norm(d); p = np.array([0, 0, 1.25])-d*34; rendu('barque', dict(pos=tuple(p), look=(0, 0, 1.25), fov=6.6), 1100, 1000, int(os.environ.get('SPP', 64)))
def pigeon(k):
    base(); arealight(-3, -6, 7, 5, 320, (1, .82, .66), (0, 0, .1)); M('plume', '#8d95a6', '#6b7386', scale=22, bump=.3, var=0, rough=.6); M('plumeF', '#3c4252', '#2a2e3c', scale=22, bump=.3, var=0); M('col', '#3f7f78', '#6b4a86', scale=16, bump=.2, var=0, rough=.3, metal=.4); M('patte', '#c2584a', '#a04438', scale=9, bump=.1, var=0); M('bec', '#d8cfc4', '#6a5f58', scale=9, bump=0, var=0); M('oeil', '#e8862c', rough=.2, var=0, bump=0); M('noir', '#08080a', rough=.15, var=0, bump=0)
    vol = k >= 3; pic = k == 2; tilt = .15 if vol else .32
    with G.at(0, 0, .17, ry=(0 if vol else -tilt) if not pic else .35):
        blobs([(0, 0, 0)], [(.3, .17, .17)], 'plume', tpl=lib._SP); blobs([(.07, 0, .015)], [(.18, .165, .17)], 'plume', tpl=lib._SP)
        boxes([(-.22, y, -.005) for y in np.linspace(-.035, .035, 5)], (.17, .022, .01), 'plumeF', .004, rz=np.linspace(.12, -.12, 5))
        hx, hz = (.2, .0) if pic else (.155, .13) if k == 0 else (.195, .1) if not vol else (.19, .05)
        tube([(.1, 0, .03), ((.1+hx)/2+.02, 0, (.03+hz)/2+.01), (hx, 0, hz)], [.066, .048, .04], 'col', 12); ball(hx+.015, 0, hz+.015, .047, 'plume', (1.12, .95, .98))
        tube([(hx+.055, 0, hz+.008), (hx+.1, 0, hz-.012)], [.012, .004], 'bec', 7)
        for s in (-1, 1): ball(hx+.03, s*.038, hz+.026, .011, 'oeil'); ball(hx+.033, s*.046, hz+.026, .006, 'noir')
        if not vol:
            for s in (-1, 1): blobs([(-.05, s*.072, .012)], [(.27, .045, .12)], 'plume', tpl=lib._SP); [boxes([(-.1-.02*q, s*(.092), .0-.012*q)], (.16, .012, .016), 'plumeF', .004) for q in range(3)]
        else:
            ang = {3: 1.0, 4: .25, 5: -.6}[k]
            for s in (-1, 1):
                with G.at(.03, s*.05, .04, rx=s*ang):
                    for q in range(9): l = .2+.13*math.sin(pi*(q+1)/10)+.05*(q > 5); boxes([(.07-.032*q+.02*(q/8), s*(l/2+.02), 0)], (.045, l, .008), 'plume' if q % 9 < 5 else 'plumeF', .003, rz=-s*(.35-.09*q))
                    blobs([(0, s*.09, .004)], [(.16, .2, .025)], 'plume', tpl=lib._SP)
    if not vol:
        for s in (-1, 1): tube([(.0, s*.04, .1), (.01, s*.042, .01)], .009, 'patte', 6); [line((.01, s*.042, .008), (.01+.05*math.cos(a), s*.042+.05*math.sin(a), .006), .006, 'patte', 5) for a in (-.6, 0, .6, pi)]
    d = np.array([0, 28, -10.5]); d /= np.linalg.norm(d); p = np.array([0, 0, .2])-d*20; rendu('pigeon%d' % k, dict(pos=tuple(p), look=(0, 0, .2), fov=2.4), 320, 320, 64)
