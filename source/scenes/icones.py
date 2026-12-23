from riche import *
# icônes de l'interface (sacoche, options, objets de l'enquête), rendues en 3D comme le reste du jeu, fond transparent
import sys
OUT = '/home/claude/game/dist/i'; os.makedirs(OUT, exist_ok=True)
QUI = [a for a in sys.argv[1:] if not a.startswith('-')]

def mats():
    std(); lampmat()
    M('cuir', '#8a4a24', '#5a2c12', scale=5, bump=.45, var=.18, hue=.0, rough=.5, dirt=('#3a1a0a', .7, .3))
    M('cuirN', '#2a2226', '#141014', scale=5, bump=.4, var=.1, rough=.45)
    M('cuirR', '#9a2a22', '#5a1410', scale=5, bump=.4, var=.15, hue=.0, rough=.45)
    M('or', '#f0c050', '#b07a20', scale=3, bump=.05, var=.15, metal=1, rough=.25)
    M('laiton', '#d8a040', '#8a5a18', scale=3, bump=.08, var=.2, metal=1, rough=.3)
    M('fer', '#6a6a74', '#3a3a44', scale=3, bump=.15, var=.2, metal=1, rough=.35)
    M('papierV', '#f4e4bc', '#dcc48e', scale=2, bump=.08, var=.25, rough=.8, dirt=('#9a7a4a', .6, .3))
    M('brule', '#2a1a10', '#4a2a14', scale=4, bump=.2, var=.3, rough=.9)
    M('cire', '#b01e1e', '#6a0e0e', scale=3, bump=.2, var=.1, rough=.35)
    M('seine', '#3a7ac8', '#2a5a9a', scale=2, bump=0, var=.1, rough=.6)
    M('ruban', '#2a4aa8', '#1a2e70', scale=6, bump=.3, var=.1, rough=.5)
    M('plume', '#f2ede0', '#c8c0aa', scale=8, bump=.3, var=.1, rough=.7)
    M('verre', '#cfe6f0', '#a8c8d8', scale=2, bump=0, var=0, rough=.05)
    M('bois', '#7a4a26', '#4a2a12', scale=3, bump=.3, var=.2, hue=.0, rough=.5)
    M('vertP', '#3a8a5a', '#1e5a38', scale=2, bump=.05, var=.2)

def engrenage(r, t, n, z=0, mat='laiton', trou=.35):
    lathe(0, 0, z, [(r*.7, 0), (r, 0), (r, t), (r*.7, t)], mat, 64, smooth=False)
    lathe(0, 0, z, [(r*trou*.45, 0), (r*trou, 0), (r*trou, t*1.1), (r*trou*.45, t*1.1)], mat, 32, smooth=False)
    for a in np.linspace(0, 2*pi, n+1)[:-1]: box((r+.06)*math.cos(a), (r+.06)*math.sin(a), z+t/2, .2, r*2*pi/n*.55, t, mat, .015, rz=a)
    for a in np.linspace(0, 2*pi, 6)[:-1]: box((r*(.7+trou)/2)*math.cos(a), (r*(.7+trou)/2)*math.sin(a), z+t/2, r*(.75-trou), r*.14, t*.9, mat, .015, rz=a)

def cle(L=1.3, mat='fer'):
    # anneau orné, tige, panneton à dents
    with G.at(-L/2, 0, 0):
        lathe(0, 0, 0, [(.13, 0), (.24, 0), (.24, .07), (.13, .07)], mat, 32, smooth=False)
        for a in np.linspace(0, 2*pi, 5)[:-1]: ball(.24*math.cos(a+pi/4)*1.12, .24*math.sin(a+pi/4)*1.12, .035, .055, mat)
    line((-L/2+.24, 0, .035), (L/2, 0, .035), .045, mat, 12); ball(-L/2+.3, 0, .035, .065, mat, (1.4, 1, 1))
    box(L/2-.12, -.12, .035, .1, .22, .07, mat, .01); box(L/2-.28, -.1, .035, .08, .18, .07, mat, .01); box(L/2-.2, -.2, .035, .06, .08, .07, mat, .01)

def objet(n):
    if n == 'enquete':
        with G.at(0, 0, 0, rz=.25):
            bx(-.6, .6, -.8, .8, 0, .2, 'cuir', .06); bx(-.56, .58, -.76, .76, .03, .17, 'papierV', .01); bx(-.62, -.5, -.82, .82, 0, .2, 'cuir', .05)
            bx(.25, .35, -.82, .82, .19, .215, 'cuirN', .01); ball(.3, -.82, .1, .04, 'or')
        with G.at(.25, -.15, .32, rz=-.7):
            lathe(0, 0, 0, [(.34, 0), (.44, 0), (.44, .08), (.34, .08)], 'laiton', 48, smooth=False); cyl(0, 0, .02, .345, .04, 'glass', 48)
            line((.44, 0, .04), (.98, 0, .04), .065, 'bois', 12); lathe(1.0, 0, .04, [(.07, 0)], 'bois', 8) if False else ball(1.0, 0, .04, .07, 'bois')
        return dict(pos=(0, -3.0, 3.0), look=(0, .05, .15), fov=26)
    if n == 'plan':
        P = [(-.9, .12), (-.3, -.05), (.3, .12), (.9, -.05)]; m = ['papierV', 'papierV', 'papierV']
        for i in range(3):
            (x0, z0), (x1, z1) = P[i], P[i+1]
            quad((x0, -.75, z0), (x1, -.75, z1), (x1, .75, z1), (x0, .75, z0), 'papierV'); quad((x0, .75, z0-.01), (x1, .75, z1-.01), (x1, -.75, z1-.01), (x0, -.75, z0-.01), 'papierV')
        def zz(x): return float(np.interp(x, [p[0] for p in P], [p[1] for p in P]))
        S_ = [(x, .1+.28*math.sin(x*3.2)) for x in np.linspace(-.88, .88, 30)]; tube([(x, y, zz(x)+.012) for x, y in S_], .035, 'seine', 6)
        for x, y in ((-.5, -.45), (.1, -.5), (.55, .5), (-.6, .5)): tube([(x, y, zz(x)+.01), (x+.25, y+.08, zz(x+.25)+.01)], .012, 'brule', 4)
        with G.at(.22, -.28, zz(.22)): line((0, 0, 0), (0, 0, .32), .018, 'fer'); ball(0, 0, .36, .08, 'cire')
        return dict(pos=(0, -2.9, 2.6), look=(0, 0, .05), fov=28)
    if n == 'voyage':
        with G.at(-.15, 0, 0, rz=-.2):
            bx(-.55, .55, -.75, .75, 0, .26, 'cuirR', .07); bx(-.5, .57, -.71, .71, .04, .22, 'papierV', .01)
            for sx, sy in ((-1, -1), (1, -1), (-1, 1), (1, 1)): box(sx*.5, sy*.7, .13, .14, .14, .28, 'or', .03)
            plate([(-.25, -.1), (.25, -.1), (.25, .3), (-.25, .3)], .265, .27, 'or') if False else bx(-.3, .3, -.35, .35, .26, .272, 'or', .01)
            bx(-.24, .24, -.29, .29, .265, .278, 'cuirR', .01)
            line((.48, .25, .13), (.48, .25, .6), .02, 'ruban');
        with G.at(.55, .35, 0):
            lathe(0, 0, 0, [(.16, 0), (.18, .05), (.17, .2), (.08, .26), (.07, .3)], 'verre', 20); cyl(0, 0, 0, .15, .18, 'brule', 20)
            tube([(-.02, 0, .2), (-.18, -.25, .7), (-.42, -.55, 1.1)], [.012, .02, .01], 'plume', 6)
            for k in range(9): t = .2+k*.09; p = np.array([-.02, 0, .2])*(1-t)+np.array([-.42, -.55, 1.1])*t; ball(p[0]-.06, p[1]+.03, p[2], .09*(1-abs(t-.6)), 'plume', (1.4, .3, .5))
        return dict(pos=(0, -3.1, 2.7), look=(0, .05, .3), fov=28)
    if n == 'rouage':
        with G.at(0, 0, 0, rx=.35): engrenage(.58, .16, 12)
        return dict(pos=(0, -2.6, 2.2), look=(0, 0, .05), fov=28)
    if n == 'options':
        with G.at(0, 0, 0, rx=.3): engrenage(.62, .2, 10, mat='or', trou=.3); cyl(0, 0, 0, .2, .26, 'fer', 24)
        return dict(pos=(0, -2.6, 2.2), look=(0, 0, .05), fov=29)
    if n == 'passe':
        with G.at(0, 0, 0, rz=.5): cle(1.5, 'laiton')
        with G.at(-.45, -.18, .1, rz=.5): engrenage(.22, .06, 8, .0)
        return dict(pos=(0, -2.6, 2.4), look=(0, 0, .05), fov=27)
    if n == 'cleC':
        with G.at(0, 0, 0, rz=.45): cle(1.6, 'fer')
        return dict(pos=(0, -2.6, 2.4), look=(0, 0, .05), fov=27)
    if n == 'cle':
        with G.at(.1, 0, 0, rz=.45):
            line((-.4, 0, .035), (.4, 0, .035), .05, 'fer', 12); box(.3, -.12, .035, .1, .22, .07, 'fer', .01); box(.14, -.1, .035, .08, .18, .07, 'fer', .01)
            for k in range(5): box(-.42, R.uniform(-.06, .06), .035, .05, .05, .06, 'fer', .01, rz=R.uniform(0, 1))
        return dict(pos=(0, -2.2, 2.0), look=(0, 0, .05), fov=24)
    if n == 'gant':
        with G.at(0, 0, .05, rz=-.4):
            box(0, 0, 0, .58, .62, .16, 'cuirN', .08)
            for i, x in enumerate((-.22, -.07, .08, .23)): L = (.38, .45, .42, .32)[i]; tube([(x, .28, .0), (x*1.08, .28+L*.6, .02), (x*1.1, .3+L, .0)], [.075, .07, .06], 'cuirN', 10)
            tube([(-.28, -.05, 0), (-.48, .12, .01), (-.56, .3, 0)], [.085, .075, .065], 'cuirN', 10)
            tube([(0, -.3, 0), (0, -.62, 0)], [.3, .33], 'cuirN', 16); box(0, -.6, 0, .7, .12, .2, 'cuirN', .05)
            ball(.18, -.56, .12, .07, 'or', (1, 1, .5))
        return dict(pos=(0, -2.8, 2.5), look=(0, 0, .05), fov=28)
    if n == 'lettre':
        with G.at(0, 0, 0, rz=.15):
            for k, (dx, dy, r) in enumerate(((-.25, .1, .2), (.22, -.05, -.25), (0, .3, .05))):
                with G.at(dx, dy, k*.015, rz=r):
                    bx(-.42, .42, -.55, .55, 0, .01, 'papierV', .003)
                    for q in range(6): bx(-.32, R.uniform(.0, .3), .38-q*.13, .38-q*.13+.02, .01, .013, 'brule', .001)
                    for q in range(6): ball(R.choice([-.42, .42]), R.uniform(-.55, .55), .005, R.uniform(.05, .09), 'brule', (1, 1, .12))
            lathe(.15, -.3, .05, [(.13, 0), (.14, .03), (.1, .05)], 'cire', 20)
        return dict(pos=(0, -2.5, 2.6), look=(0, .05, .0), fov=29)
    if n == 'medaille':
        with G.at(0, .2, 0):
            for s in (-1, 1): quad((s*.05, .55, .02), (s*.32, .55, .02), (s*.18, -.1, .02), (s*-.06, -.1, .02), 'ruban'); quad((s*.32, .55, .015), (s*.05, .55, .015), (s*-.06, -.1, .015), (s*.18, -.1, .015), 'ruban')
            with G.at(0, -.45, 0):
                lathe(0, 0, 0, [(.0, 0), (.4, 0), (.42, .04), (.4, .08), (0, .08)], 'or', 40, smooth=False)
                plate([((.28 if k % 2 == 0 else .12)*math.cos(pi/2+k*pi/5), (.28 if k % 2 == 0 else .12)*math.sin(pi/2+k*pi/5)) for k in range(10)], .0, .0, 'or') if False else None
                for k in range(5): a = pi/2+k*2*pi/5; box(.15*math.cos(a), .15*math.sin(a), .09, .1, .3, .03, 'laiton', .01, rz=a-pi/2)
                ball(0, 0, .1, .08, 'laiton', (1, 1, .4))
        return dict(pos=(0, -2.4, 2.4), look=(0, -.05, .0), fov=30)
    if n == 'invit':
        with G.at(0, 0, 0, rz=.12):
            bx(-.75, .75, -.48, .48, 0, .03, 'papierV', .01)
            quad((-.75, .48, .031), (.75, .48, .031), (0, -.05, .031), (0, -.05, .031), 'papierV')
            for s in (-1, 1): line((-.75, s*.48, .033), (0, -.05, .033), .006, 'or', 4) if False else None
            bx(-.7, .7, -.44, -.42, .03, .035, 'or', .002); bx(-.7, .7, .42, .44, .03, .035, 'or', .002); bx(-.71, -.69, -.44, .44, .03, .035, 'or', .002); bx(.69, .71, -.44, .44, .03, .035, 'or', .002)
            lathe(0, -.05, .03, [(.13, 0), (.14, .03), (.1, .06)], 'cire', 24)
        return dict(pos=(0, -2.6, 2.6), look=(0, 0, .0), fov=27)
    if n == 'sacoche':
        with G.at(0, 0, 0):
            bx(-.75, .75, -.28, .28, 0, .95, 'cuir', .14)
            quad((-.76, -.29, .96), (.76, -.29, .96), (.76, -.29, .3), (-.76, -.29, .3), 'cuir')
            bx(-.77, .77, -.31, -.27, .28, .98, 'cuir', .06); bx(-.77, .77, -.31, .28, .94, 1.0, 'cuir', .06)
            for x in (-.42, .42):
                bx(x-.08, x+.08, -.34, -.3, .1, .98, 'cuirN', .02); lathe(x, -.36, .32, [(.07, 0), (.1, .0), (.1, .03), (.07, .03)], 'laiton', 16) if False else bx(x-.11, x+.11, -.36, -.33, .26, .44, 'laiton', .02)
                bx(x-.07, x+.07, -.37, -.35, .3, .4, 'cuir', .01)
            tube([(-.5, 0, 1.0), (-.45, 0, 1.35), (0, 0, 1.45), (.45, 0, 1.35), (.5, 0, 1.0)], .05, 'cuirN', 10)
            for x in (-.5, .5): lathe(x, 0, .97, [(.06, 0), (.08, .04)], 'laiton', 12)
        return dict(pos=(0, -3.3, 1.7), look=(0, 0, .6), fov=30)
    if n == 'pain':
        M('pate', '#d89040', '#a8601c', scale=5, bump=.35, var=.25, hue=.0, rough=.45); M('choco', '#4a2414', '#2a1208', scale=4, bump=.2, var=.1, rough=.35)
        with G.at(0, 0, 0, rz=.35):
            box(0, 0, .17, 1.1, .62, .32, 'pate', .14)
            for k in range(4): box(-.42+k*.28, 0, .33, .2, .66, .05, 'pate', .03, rx=.0)
            for s_ in (-1, 1): box(s_*.56, .0, .17, .08, .3, .12, 'choco', .03)
        return dict(pos=(0, -2.4, 2.2), look=(0, 0, .1), fov=28)
    if n == 'tissu':
        M('tweed1', '#8a6a3a', '#6a4e28', scale=4, bump=.5, var=.1, rough=.9); M('tweed2', '#4a3a22', '#3a2a18', scale=4, bump=.5, var=.1, rough=.9)
        with G.at(0, 0, 0, rz=.3):
            for i in range(6):
                for j in range(5):
                    if (i in (0, 5) or j in (0, 4)) and R.random() < .35: continue
                    box(-.55+i*.22, -.44+j*.22, .02+.03*math.sin(i*1.3+j), .225, .225, .03, 'tweed1' if (i+j) % 2 else 'tweed2', .01, rx=.08*math.sin(j), ry=.08*math.cos(i))
            for k in range(7): line((-.66, -.45+k*.15, .03), (-.78, -.45+k*.15+R.uniform(-.05, .05), .02), .012, 'tweed1', 4)
        return dict(pos=(0, -2.4, 2.4), look=(0, 0, .0), fov=28)
    if n == 'billet':
        with G.at(0, 0, 0, rz=-.18):
            bx(-.6, .6, -.4, .4, 0, .012, 'papierV', .003); quad((-.6, -.4, .013), (.6, -.4, .013), (.6, .0, .16), (-.6, .0, .16), 'papierV')
            for q in range(3): bx(-.42, R.uniform(.05, .35), .12+q*.1, .14+q*.1, .015, .018, 'brule', .001)
            lathe(.3, -.22, .015, [(.13, 0), (.14, .03), (.1, .05)], 'or', 24); bx(.26, .34, -.26, -.18, .06, .07, 'brule', .003)
        return dict(pos=(0, -2.5, 2.5), look=(0, 0, .0), fov=28)
    raise SystemExit('inconnu ' + n)

TOUS = ['enquete', 'plan', 'voyage', 'rouage', 'options', 'passe', 'cleC', 'cle', 'gant', 'lettre', 'medaille', 'invit', 'sacoche']
for n in (QUI or TOUS):
    reset(11); mats()
    cam = objet(n); G.flush()
    sc = bpy.context.scene; camera(**cam)
    arealight(-2.5, -3, 4, 3, 420, (1, .9, .78), (0, 0, 0)); arealight(3, -1.5, 2, 3, 160, (.7, .78, 1), (0, 0, 0)); arealight(0, 3, 3, 3, 260, (1, .85, .6), (0, 0, 0))
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .3, .28, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .6
    sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = 96; cy.use_denoising = True
    sc.render.resolution_x = sc.render.resolution_y = 480; sc.render.film_transparent = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = .25
    cam['fov'] += 10; camera(**cam)
    sc.render.filepath = f'/tmp/ic_{n}.png'; bpy.ops.render.render(write_still=True)
    from PIL import Image
    im = Image.open(f'/tmp/ic_{n}.png'); bb = im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); im = im.crop(bb); w, h = im.size; S_ = int(max(w, h) * 1.08)
    o = Image.new('RGBA', (S_, S_)); o.paste(im, ((S_-w)//2, (S_-h)//2)); o.resize((192, 192), Image.LANCZOS).save(f'{OUT}/{n}.webp', quality=92); print('icone', n, flush=True)
