from riche import *; from mon import *; from far import *
# l'usine à gaz du Baron, vue de la Seine, la nuit : halles de brique, hautes cheminées à fumée verte, gazomètres, toit plat où se pose le ballon
reset(151); std(); lampmat(); S = G.sem
sky('#0e1838', '#2a3a72', '#6a5a8a', sun=(.4, .8, .12), sunE=1.3, suncol=(.7, .8, 1), strength=.5, clouds=('#7a8ab8', .7), cscale=1.6, hor=.14, stars=3)
arealight(-6, -24, 18, 14, 900, (.55, .64, 1), (0, 16, 6)); arealight(18, -10, 10, 8, 300, (1, .6, .35), (0, 16, 4))
M('brique', '#8e3e2a', '#5a2416', scale=6, bump=.55, var=.25, hue=.03, dirt=('#2a1a14', .8, .3), rough=.85); M('briqueS', '#6a2c20', '#3e180e', scale=6, bump=.5, var=.2, rough=.9)
M('toleV', '#3a4a3a', '#1e2a22', scale=2, bump=.3, var=.2, metal=.4, rough=.55); M('suie', '#1a1614', '#0a0806', scale=3, bump=.3, var=.3, rough=.95)
Glow('winV', '#6ae07a', 2.6, .5, '#b8f0a0');  Glow('lanV', '#8aff9a', 14, .2); Glow('braise', '#ff7a2a', 8, .4, '#ffc060')

def fumee_mat():
    import lib as L_
    m = bpy.data.materials.new('fumV'); m.use_nodes = True; N = m.node_tree.nodes; N.clear(); o = N.new('ShaderNodeOutputMaterial'); v = N.new('ShaderNodeVolumePrincipled')
    v.inputs['Color'].default_value = (.32, .6, .38, 1); v.inputs['Density'].default_value = .5; v.inputs['Emission Color'].default_value = (.3, .9, .45, 1); v.inputs['Emission Strength'].default_value = .05
    T = m.node_tree; nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 2.4; nz.inputs['Detail'].default_value = 6; nz.inputs['Roughness'].default_value = .65
    mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .42; mr.inputs[2].default_value = .72; mr.inputs[3].default_value = 0; mr.inputs[4].default_value = .55
    T.links.new(nz.outputs[0], mr.inputs[0]); T.links.new(mr.outputs[0], v.inputs['Density'])
    m.node_tree.links.new(v.outputs[0], o.inputs['Volume']); L_.MATS['fumV'] = m
fumee_mat()
Water('waterS', '#0c1e34', .04, 1.0, .45); ZW = -.85
quad((-160, -3.0, ZW), (160, -3.0, ZW), (160, 9.0, ZW), (-160, 9.0, ZW), 'waterS')
# quai de l'usine : mur de pierre, bollards, lanternes vertes, grue de déchargement, péniches à charbon
with G.at(0, 9.0, 0): masonry(-80, 80, ZW-.5, .9, 0, 'stoneD', 1.0, .46)
bx(-80, 80, 9.0, 60, .9, 1.15, 'stoneD', .03)
for x in np.arange(-30, 31, 6): lathe(x, 9.6, 1.15, [(.18, 0), (.14, .05), (.1, .3), (.18, .4), (.1, .5)], 'iron', 10)
for x in (-21, -7, 7, 21):
    line((x, 9.8, 1.15), (x, 9.8, 4.2), .06, 'iron'); line((x, 9.8, 4.2), (x, 9.3, 4.4), .04, 'iron'); lathe(x, 9.2, 3.9, [(.08, 0), (.18, .12), (.19, .42), (.08, .54)], 'iron', 10); ball(x, 9.2, 4.15, .14, 'lanV'); lamp_light(x, 9.0, 4.1, None, 220, (.5, 1, .55))
def peniche(x, y, L, rz=0):
    with G.at(x, y, ZW-.2, rz):
        lathe(0, 0, 0, [(.0, 0), (1.0, .02), (1.2, .9)], 'woodB', 8) if False else bx(-L/2, L/2, -1.1, 1.1, 0, 1.0, 'woodB', .25)
        for k in range(int(L/1.6)): blobs([(-L/2+.8+k*1.6+R.uniform(-.2, .2), R.uniform(-.5, .5), 1.0) for _ in range(5)], [(.8, .8, .5)]*5, 'suie')
peniche(-16, 7.2, 9); peniche(4, 7.4, 8, .03)
with G.at(13, 10.4, 1.15):  # grue
    line((0, 0, 0), (0, 0, 6.5), .2, 'iron'); line((0, 0, 6.3), (-4.5, -2.6, 6.0), .14, 'iron'); line((0, 0, 7.6), (-4.5, -2.6, 6.0), .06, 'iron'); line((-4.3, -2.5, 6.0), (-4.3, -2.5, 3.2), .015, 'iron'); bx(-4.6, -4.0, -2.8, -2.2, 2.8, 3.2, 'iron', .03)
# les halles de brique : grands pignons, fenêtres en arc éclairées de vert, toits de tôle ; une halle à toit plat (l'aire du ballon)
def halle(cx, cy, w, d, h, plat=False, nf=5):
    with G.at(cx, cy, 1.15):
        bx(-w/2, w/2, -d/2, d/2, 0, h, 'brique', .04); bx(-w/2-.15, w/2+.15, -d/2-.15, d/2+.15, h-.35, h, 'briqueS', .04); bx(-w/2-.1, w/2+.1, -d/2-.1, -d/2+.05, 0, .6, 'briqueS', .02)
        for k in range(nf):
            x = -w/2+w*(k+.5)/nf
            for z, hh in ((1.0, 2.4), (h*.55, 2.0)) if h > 7 else ((1.0, 2.6),):
                ring(1.2, hh, .14, -d/2-.12, -d/2+.04, 'briqueS', x, z, n=10); bx(x-.62, x+.62, -d/2-.05, -d/2+.02, z, z+hh-.62, 'winV' if R.random() < .55 else ('win' if R.random() < .6 else 'glass'), 0)
                for q in (-.2, .2): bx(x+q-.02, x+q+.02, -d/2-.08, -d/2-.04, z, z+hh-.3, 'iron', .003)
            line((x+w/(2*nf), -d/2-.16, .6), (x+w/(2*nf), -d/2-.16, h-.4), .18, 'brique')
        if plat:
            bx(-w/2-.2, w/2+.2, -d/2-.2, d/2+.2, h, h+.25, 'zinc', .03); railing([(-w/2, -d/2, h+.25), (w/2, -d/2, h+.25)], .9, 'iron', .3, .015)
            S['pts']['toit'] = [cx, cy, 1.15+h+.25]
        else:
            plate([(-w/2-.3, h), (w/2+.3, h), (0, h+w*.32)], -d/2-.05, d/2+.05, 'toleV'); bx(-w*.08, w*.08, -d/2, d/2, h+w*.26, h+w*.36, 'toleV', .02)
halle(-15, 18, 12, 9, 8, nf=4); halle(0, 17, 13, 10, 7.0, plat=True, nf=5); halle(16, 19, 12, 9, 8.5, nf=4)
# les cheminées de brique : hautes, cerclées de fer, crachant une fumée verte qui monte en volutes
for x, y, H in ((-9, 26, 26), (6.5, 27, 30), (21, 28, 23)):
    lathe(x, y, 1.15, [(1.6, 0), (1.5, 1.5), (1.05, H*.9), (1.25, H*.93), (1.25, H*.97), (1.1, H)], 'brique', 18)
    for k in range(5): lathe(x, y, 1.15+H*(.2+k*.15), [(1.5-k*.09, 0), (1.5-k*.09, .2)], 'iron', 18)
    lathe(x, y, 1.15+H-.4, [(1.0, 0), (1.0, .4)], 'suie', 18)
    for k in range(9):
        t = k/8; px = x+t*t*11+math.sin(k*1.3)*.7; pz = 1.15+H+1.6+t*17; s_ = 3.2+t*7
        ball(px, y, pz, s_/2, 'fumV', (1.1, 1, .85))
# les gazomètres : grandes cloches de tôle dans leur cage de colonnes de fonte
for x, y, r_, h in ((-30, 30, 7, 11), (34, 31, 7.5, 12)):
    cyl(x, y, 1.15, r_, h, 'toleV', 40); lathe(x, y, 1.15+h, [(r_, 0), (r_*.6, .8), (0, 1.2)], 'toleV', 40)
    for a in np.linspace(0, 2*pi, 13)[:-1]: line((x+(r_+.5)*math.cos(a), y+(r_+.5)*math.sin(a), 1.15), (x+(r_+.5)*math.cos(a), y+(r_+.5)*math.sin(a), 1.15+h+2.5), .22, 'iron')
    for z in (h*.35, h*.7, h+2.4): lathe(x, y, 1.15+z, [(r_+.62, 0), (r_+.62, .25)], 'iron', 40) if False else tube([(x+(r_+.5)*math.cos(a), y+(r_+.5)*math.sin(a), 1.15+z) for a in np.linspace(0, 2*pi, 41)], .12, 'iron', 6)
# braseros et lueurs de chaudière au pied des halles, portail sous l'arche
for x in (-6.5, 6.5): ball(x, 12.4, 1.6, .25, 'braise'); lamp_light(x, 12.0, 1.9, None, 160, (1, .55, .25))
with G.at(0, 12.0, 1.15): ring(3.2, 3.6, .4, -.2, .3, 'briqueS', 0, 0, n=12); bx(-1.5, 1.5, -.05, .05, 0, 2.6, 'woodB', .02); ball(0, -.3, 3.3, .2, 'lanV'); lamp_light(0, -.6, 3.2, None, 260, (.5, 1, .55))
city(-120, 120, 45, 110, 1.15, 4.6, None, 51, .45, 1.1)
S['walk'] += [[(-20, -2.6, 0), (20, -2.6, 0), (20, 8, 0), (-20, 8, 0)]]
go('usine', dict(pos=(-2, -13, 5.2), look=(1, 20, 13.0), fov=62), fog=('#3a4878', 40, 160, .55, 0))
