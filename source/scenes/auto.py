# l'automobile de 1889 : quadricycle à essence à grandes roues de fil d'acier, d'après la photo envoyée par Germain (sans marque) ; 8 images de roulage vers la gauche
import sys, os; SPP = int(sys.argv[1]) if len(sys.argv) > 1 else 24; NI = int(sys.argv[2]) if len(sys.argv) > 2 else 8; sys.argv = sys.argv[:1]
from riche import *; from int89 import M as _Mi
import bpy; from mathutils import Vector
CEL_L, CEL_H, PXM, SOL_ = 720, 620, 232, 14; TETE_ = {'poil', 'oreilles', 'rose', 'nez', 'oeil', 'pupille', 'dents', 'moustache', 'casque', 'lunettes', 'verres', 'sangle'}
def monte(i):
    reset(300); std(); lampmat(); ph = i / 8 * 2 * pi; ROT = i * (2 * pi / 28) * 3 / 8; vib = .006 * math.sin(ph * 3)
    M('vertA', '#1e4636', '#12302a', scale=2, bump=.02, var=.06, rough=.2); M('cuirN', '#2a2220', '#15100f', scale=6, bump=.12, var=.12, rough=.42); M('laitA', '#e0b050', '#a87830', metal=1, rough=.2, scale=2, bump=.03, var=.08); M('acier', '#b8bcc2', '#8a8e94', metal=1, rough=.28, scale=2, bump=.03, var=.08); M('caoutA', '#1c1a1c', '#0e0d0e', rough=.7, bump=.05, var=.1); M('boisA', '#a8703a', '#7c4e26', scale=3, bump=.05, var=.2, rough=.35); M('cuivA', '#c87a4a', '#94502a', metal=1, rough=.26, scale=2, bump=.04, var=.12)
    M('poilA', '#c08a58', '#9c6c40', scale=30, bump=.4, var=.0, hue=.0, rough=.9); M('roseA', '#e8a898', '#d08a7c', scale=6, bump=.1, var=.08, rough=.8); M('nezA', '#5a3034', '#3c1e22', rough=.35, bump=.02); M('oeilA', '#fbf6ec', '#ece4d6', rough=.12, bump=0, var=.02); M('pupA', '#1a0f0c', '#0e0806', rough=.08, bump=0, var=0); M('dentA', '#fbf4e2', '#ece0c4', rough=.3, bump=0, var=.03); M('mousA', '#f2e4c8', '#d8c4a0', scale=20, bump=.4, var=.1, rough=.9)
    M('casqA', '#7a4826', '#4e2a14', scale=5, bump=.14, var=.14, rough=.42); M('manA', '#e0cda8', '#c8b288', scale=22, bump=.22, var=.0, hue=.0, rough=.88); M('panA', '#5a4636', '#3e2e24', scale=22, bump=.2, var=.08, rough=.9); M('botA', '#3a241a', '#22130d', scale=4, bump=.08, var=.12, rough=.3); M('gantA', '#8a5a30', '#62401f', scale=6, bump=.12, var=.1, rough=.5); M('echA', '#c4282c', '#a01c22', scale=24, bump=.25, var=.0, hue=.0, rough=.88); Glow('flA', '#ffc466', 11, .2, '#fff0c0'); M('verreA_', '#e8f0ea', '#d4ded8', rough=.05, bump=0, var=.02)
    def roue(x, y, r, n):   # jante d'acier, bandage de caoutchouc, rayons de fil croisés, moyeu de laiton
        T = np.linspace(0, 2 * pi, 61); tube([(x + r * math.cos(t), y, r + r * math.sin(t)) for t in T], .021, 'caoutA', 9); tube([(x + (r - .025) * math.cos(t), y, r + (r - .025) * math.sin(t)) for t in T], .015, 'vertA', 8)
        for k in range(n): a = k * 2 * pi / n + ROT * (.62 / r) * (28 / n) * (r / .62); s = 1 if k % 2 else -1; b = a + s * .42; line((x + .045 * math.cos(b), y + s * .05, r + .045 * math.sin(b)), (x + (r - .03) * math.cos(a), y, r + (r - .03) * math.sin(a)), .0042, 'acier', 4)
        with G.at(x, y, r, rx=pi / 2): lathe(0, 0, -.08, [(.03, 0), (.058, .012), (.058, .03), (.035, .045), (.035, .115), (.058, .13), (.058, .148), (.03, .16)], 'laitA', 16)
    for s in (-1, 1): roue(.72, s * .62, .62, 28); roue(-.92, s * .5, .5, 28)
    line((.72, -.64, .62), (.72, .64, .62), .028, 'acier', 10); 
    with G.at(0, 0, vib):
        # le châssis de tubes
        for s in (-1, 1):
            tube([(.72, s * .3, .62), (.4, s * .3, .42), (-.1, s * .28, .38), (-.42, s * .2, .5), (-.56, s * .06, .82)], .024, 'vertA', 9); tube([(.72, s * .3, .66), (.7, s * .3, .98)], .02, 'vertA', 8); tube([(-.02, s * .28, .39), (.02, s * .28, 1.0)], .018, 'vertA', 8)
            # la fourche avant : deux bras courbes jusqu'au moyeu, garde-boue
            tube([(-.56, s * .06, .96), (-.6, s * .3, .98), (-.64, s * .43, .96), (-.72, s * .44, .8), (-.84, s * .44, .6), (-.92, s * .44, .5)], [.022, .024, .024, .02, .017, .014], 'vertA', 9); tube([(-.92 + .56 * math.cos(t), s * .5, .5 + .56 * math.sin(t)) for t in np.linspace(.35, 1.9, 14)], .012, 'vertA', 6); line((-.7, s * .44, .88), (-.92 + .56 * math.cos(1.0), s * .5, .5 + .56 * math.sin(1.0)), .008, 'vertA', 5)
        tube([(-.56, 0, .66), (-.56, 0, 1.1)], .032, 'vertA', 12); lathe(-.56, 0, 1.08, [(.04, 0), (.05, .02), (.03, .05), (0, .07)], 'laitA', 14)
        # la barre franche, jusqu'aux gants
        tube([(-.56, 0, 1.1), (-.56, 0, 1.3), (-.5, 0, 1.4), (-.36, 0, 1.42), (-.2, 0, 1.4), (-.09, 0, 1.395)], .017, 'acier', 9); line((-.09, -.2, 1.395), (-.09, .2, 1.395), .015, 'acier', 8); [line((-.09, s * .15, 1.395), (-.09, s * .235, 1.395), .024, 'boisA', 10) for s in (-1, 1)]
        # le plancher et le marchepied
        bx(-.42, .16, -.27, .27, .43, .46, 'boisA', .01); [bx(-.42 + k * .1, -.415 + k * .1, -.27, .27, .458, .463, 'cuirN', 0) for k in range(6)]; bx(-.44, -.4, -.28, .28, .44, .58, 'vertA', .012)
        # le moteur : deux cylindres en V, volant, chaîne, pot, caisse à claire-voie
        bx(.14, .66, -.25, .25, .5, 1.0, 'vertA', .025); [bx(.18 + k * .076, .218 + k * .076, -.262, -.25, .58, .9, 'cuirN', .004) for k in range(6)]; [line((a, -.262, .54), (b, -.262, .54), .007, 'laitA', 5) for a, b in ((.16, .64),)]; line((.16, -.262, .95), (.64, -.262, .95), .007, 'laitA', 5)
        with G.at(.4, -.31, .42, rx=pi / 2): lathe(0, 0, -.03, [(.12, 0), (.2, 0), (.21, .02), (.2, .05), (.12, .05)], 'acier', 36, cap=False); [line((.03 * math.cos(a), .03 * math.sin(a), 0), (.17 * math.cos(a), .17 * math.sin(a), 0), .013, 'acier', 6) for a in np.arange(5) * 2 * pi / 5 + ROT * 9]; lathe(0, 0, -.05, [(.04, 0), (.04, .1), (0, .11)], 'laitA', 14)
        for q in (-.3, .3):
            with G.at(.4 + q * .3, -.2, .36, ry=q): lathe(0, 0, -.12, [(.06, 0), (.062, .02), (.05, .03), (.05, .24)], 'cuivA', 18); [lathe(0, 0, -.08 + k * .035, [(.062, 0), (.062, .012)], 'cuivA', 18) for k in range(6)]
        tube([(.44, -.22, .3), (.6, -.22, .27), (.86, -.24, .28)], .026, 'cuivA', 10); lathe(.86, -.24, .28, [(0, 0)], 'cuivA', 6) if False else tube([(.84, -.24, .28), (1.06, -.24, .29)], [.045, .045], 'cuivA', 14); tube([(1.06, -.24, .29), (1.13, -.24, .3)], .02, 'cuivA', 8)
        # les leviers de laiton, la poire et son cornet
        [(line((.1, -.3 - .02 * k, .8), (-.02 + k * .05, -.3 - .02 * k, 1.12), .008, 'acier', 6), line((-.02 + k * .05, -.3 - .02 * k, 1.1), (-.05 + k * .05, -.3 - .02 * k, 1.18), .016, 'boisA', 8)) for k in range(2)]
        tube([(-.3, -.05, 1.44), (-.42, -.09, 1.5), (-.5, -.1, 1.46), (-.6, -.1, 1.47)], .012, 'laitA', 8); 
        with G.at(-.6, -.1, 1.47, ry=-pi / 2): lathe(0, 0, 0, [(.013, 0), (.02, .05), (.035, .09), (.066, .12), (.07, .125)], 'laitA', 20, cap=False)
        ball(-.27, -.05, 1.44, .035, 'cuirN', (1.4, 1, 1))
        # la banquette capitonnée, son dossier de bois verni
        bx(.12, .74, -.34, .34, 1.0, 1.06, 'boisA', .015); bx(.13, .73, -.33, .33, 1.05, 1.16, 'cuirN', .04); [ball(.2 + a * .15, -.26 + b * .13, 1.16, .012, 'laitA', (1, 1, .5)) for a in range(4) for b in range(5)]
        for s in (-1, 1): tube([(.7, s * .28, 1.05), (.78, s * .29, 1.25), (.82, s * .3, 1.48)], .013, 'vertA', 8); tube([(.14, s * .36, 1.04), (.3, s * .37, 1.2), (.55, s * .37, 1.24), (.78, s * .33, 1.24)], .011, 'vertA', 8)
        bx(.795, .84, -.4, .4, 1.42, 1.6, 'boisA', .018); bx(.785, .8, -.36, .36, 1.45, 1.57, 'cuirN', .012)
        # les lanternes : la grande au milieu, deux boules de cuivre
        with G.at(-.72, 0, 1.0): bx(-.045, .045, -.05, .05, 0, .02, 'laitA', .006); [bx(a * .042 - .006, a * .042 + .006, b * .045 - .006, b * .045 + .006, .02, .17, 'laitA', .002) for a in (-1, 1) for b in (-1, 1)]; bx(-.03, .03, -.034, .034, .03, .15, 'flA', .01); bx(-.052, .052, -.056, .056, .17, .19, 'laitA', .008); lathe(0, 0, .19, [(.045, 0), (.03, .04), (.035, .055), (.012, .08), (0, .1)], 'laitA', 14)
        line((-.58, 0, .96), (-.72, 0, 1.0), .014, 'vertA', 6)
        for s in (-1, 1):
            line((-.6, s * .3, .98), (-.6, s * .3, 1.08), .012, 'laitA', 6); ball(-.6, s * .3, 1.15, .066, 'cuivA', (1, .95, 1.05)); lathe(-.6, s * .3, 1.21, [(.028, 0), (.02, .03), (.026, .04), (0, .06)], 'laitA', 12)
            with G.at(-.655, s * .3, 1.15, ry=-pi / 2): lathe(0, 0, 0, [(.04, 0), (.05, .012), (.036, .022)], 'laitA', 18, cap=False); lathe(0, 0, 0, [(.038, .008), (0, .018)], 'flA', 16)
        # le chauffeur
        with G.at(.42, 0, 1.09 + vib * .8):
            for n, m in (('poil', 'poilA'), ('oreilles', 'poilA'), ('rose', 'roseA'), ('nez', 'nezA'), ('oeil', 'oeilA'), ('pupille', 'pupA'), ('dents', 'dentA'), ('moustache', 'mousA'), ('casque', 'casqA'), ('lunettes', 'laitA'), ('verres', 'verreA_'), ('sangle', 'cuirN'), ('manteau', 'manA'), ('pantalon', 'panA'), ('bottines', 'botA'), ('gants', 'gantA'), ('col', 'echA')):
                if n in TETE_:
                    with G.at(0, 0, .6, rz=.5, ry=-.05): sculpture('au_' + n, 0, 0, -.6, m)
                else: sculpture('au_' + n, 0, 0, 0, m)
            tube([(.02 + .222 * math.cos(t), .222 * math.sin(t) * 1.04, .2 + .012 * math.cos(t)) for t in np.linspace(0, 2 * pi, 41)], .021, 'cuirN', 8); bx(-.216, -.196, -.035, .035, .165, .235, 'laitA', .006); bx(-.1, .1, -.236, -.216, .02, .13, 'manA', .012) if False else None
            tube([(-.05, -.212, .3), (.0, -.2, .36), (.05, -.19, .42), (.06, -.17, .5)], .0035, 'panA', 5); [ball(-.2 + .012 * k, -.075, .27 + .07 * k, .013, 'laitA', (.6, 1, 1)) for k in range(4)]; [ball(-.2 + .012 * k, .075, .27 + .07 * k, .013, 'laitA', (.6, 1, 1)) for k in range(4)]
            # l'écharpe qui claque au vent
            for q, L in ((-.05, .82), (.05, .66)):
                U = np.linspace(0, 1, 15); P = [(.1 + L * u, -.05 + q + .05 * math.sin(u * 5 - ph) * u, .6 + .02 * u - .1 * u * u + .085 * math.sin(u * 6.5 - ph + q * 9) * u) for u in U]; V = []
                for (x, y, z), u in zip(P, U): V += [(x, y - .012, z + .058 - .01 * u), (x, y + .012, z - .058 + .01 * u)]
                F1 = np.array([[2 * k, 2 * k + 2, 2 * k + 3, 2 * k + 1] for k in range(14)]); G.add(V, [F1], 'echA', True); [line((P[-1][0], P[-1][1], P[-1][2] + z), (P[-1][0] + .06, P[-1][1], P[-1][2] + z * 1.15), .005, 'echA', 4) for z in np.linspace(-.045, .045, 7)]
    G.flush()
def scene(i):
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    monte(i); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'; sc.render.film_transparent = True; sc.use_nodes = False; sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = CEL_L, CEL_H, 100; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.62, .66, .8, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .5
    ce = Vector((0, 0, .9)); e = math.radians(13); co = bpy.data.objects.new('c', bpy.data.cameras.new('c')); co.data.type = 'ORTHO'; co.data.sensor_fit = 'HORIZONTAL'; co.data.ortho_scale = CEL_L / PXM; d = Vector((.0, -math.cos(e), math.sin(e))); co.location = ce + d * 12; co.rotation_euler = (-d).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(co); sc.camera = co
    co.data.shift_y = 0; bas = -(SOL_ - CEL_H / 2) / PXM; co.location = Vector((0, 0, bas / math.cos(e) - .5 * math.tan(e))) + d * 12   # les roues du premier plan posées à SOL_ pixels du bas
    for p, en, s, c in (((-3.4, -4.2, 4.6), 420, 2.4, (1, .9, .74)), ((3.8, -3.2, 2.2), 130, 2.6, (.7, .8, 1)), ((1.5, 4.2, 4.2), 330, 2.2, (1, .84, .62))): l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = en; l.data.size = s; l.data.color = c; l.location = p; l.rotation_euler = (ce - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(l)
    os.makedirs('at/auto', exist_ok=True); sc.render.filepath = os.path.abspath(f'at/auto/r_{i}.png'); bpy.ops.render.render(write_still=True); print('IMG', i, flush=True)
if __name__ == '__main__': [scene(i) for i in range(NI)]
