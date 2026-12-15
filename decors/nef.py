from kit import *; from mon import *
reset(97); std(); lampmat(); S = G.sem
sky('#0c0f24', '#151a36', '#1c2040', strength=.12, clouds=('#000000', 0))
arealight(0, -14, 12, 9, 300, (.7, .75, 1), (0, 2, 1)); arealight(0, 6, 14, 10, 260, (1, .8, .6), (0, 8, 1)); arealight(0, 20, 9, 6, 160, (.6, .5, 1), (0, 12, 2))
M('pv', '#cfc4ae', '#a79a84', scale=1.3, bump=.35, var=.1, dirt=('#6d6457', .8, .35)); M('pvD', '#8f8676', '#6a6256', scale=1.3, bump=.35, var=.1); M('banc', '#5a3920', '#33200f', scale=1.5, bump=.5, var=.25, grain=(6, .6), rough=.5)
for nm, a, b in (('vA', '#3a5cff', '#9a3cff'), ('vB', '#ff4a55', '#ffb040'), ('vC', '#30c0a0', '#3a70ff'), ('vD', '#ffd050', '#ff7a30')): Glow(nm, a, 1.5, .8, b)
C_, D_ = [], []
for i in range(-13, 13):
    for j in range(-13, 23): (C_ if (i+j) % 2 else D_).append((i+.5, j+.5, -.05))
boxes(C_, (.98, .98, .1), 'pv', .012); boxes(D_, (.98, .98, .1), 'pvD', .012); bx(-14, 14, -14, 24, -.4, -.1, 'joint')
def vitrail(x, z, w, h, y=-.06, seed=0):
    rr = random.Random(seed); nxx = max(2, int(w/.24)); nz = int(h/.26)
    for i in range(nxx):
        for j in range(nz):
            cx = x-w/2+(i+.5)*w/nxx; cz = z+(j+.5)*.26
            if cz > z+h-w*.87 and (abs(cx-x)/(w/2))**2+((cz-(z+h-w*.87))/(w*.87))**2 > .92: continue
            box(cx, y, cz, w/nxx-.02, .03, .24, rr.choice(['vA', 'vA', 'vB', 'vC', 'vD']), .004)
def pilier(x, y, h=9.5):
    lathe(x, y, 0, [(.95, 0), (.95, .25), (.8, .32), (.78, .7), (.62, .8), (.58, h-.6), (.7, h-.45), (.85, h-.2), (.85, h)], 'lime', 8, False)
    for k in range(4): a = k*pi/2+pi/4; lathe(x+.52*math.cos(a), y+.52*math.sin(a), .7, [(.17, 0), (.15, .1), (.15, h-1.4), (.2, h-1.3)], 'lime', 8)
YS = (-6.5, -1.5, 3.5, 8.5, 13.5)
for s in (-1, 1):
    for y in YS: pilier(s*4.7, y)
    for a, b in zip(YS[:-1], YS[1:]):  # grandes arcades de la nef
        with G.at(s*4.7, (a+b)/2, 0, rz=pi/2): ring(3.6, 8.2, .32, -.3, .3, 'lime', 0, 0, True, 8)
    # mur du bas-côté : fenêtres hautes à vitraux, chapelles
    with G.at(s*9.4, 3.5, 0, rz=-s*pi/2):
        bx(-11, 11, 0, .6, 0, 12, 'lime', .04); bx(-11, 11, -.2, .1, 0, .5, 'stone', .05)
        for k, c in enumerate((-7.5, -2.5, 2.5, 7.5)):
            ring(2.0, 6.6, .22, -.16, .04, 'stone', c, 2.0, True, 7); plate(arch(2.0, 6.6, x=c, z=2.0, pointed=True), -.04, .0, 'black'); vitrail(c, 2.1, 1.9, 6.4, -.07, k*7+int(s*3+5)); bx(c-.03, c+.03, -.1, -.05, 2, 7, 'stone', .005)
            for qq in (-5, 0, 5): bx(c+qq/2-.5 if False else c-2.6, c-2.4, -.3, 0, 0, 12, 'lime', .04)
        bx(-11, 11, -.28, .1, 1.5, 1.75, 'stone', .04)
    # bancs
    for y in np.arange(-5.4, 9.2, 1.45):
        with G.at(s*2.55, y, 0): bx(-1.55, 1.55, -.2, .22, .4, .47, 'banc', .015); bx(-1.55, 1.55, .2, .27, .1, .95, 'banc', .015); [bx(q-.04, q+.04, -.22, .27, 0, .6, 'banc', .01) for q in (-1.52, 0, 1.52)]
# chœur : marches, autel, lancettes et rosace
for q in range(3): bx(-4.2+q*.3, 4.2-q*.3, 12.6+q*.5, 20, q*.15, (q+1)*.15, 'pv', .03)
with G.at(0, 15.4, .45):
    bx(-1.5, 1.5, -.55, .55, 0, 1.0, 'lime', .04); bx(-1.65, 1.65, -.65, .65, 1.0, 1.08, 'clothW', .02); bx(-1.66, 1.66, -.67, -.63, .55, 1.08, 'clothR', .01)
    box(0, .1, 1.75, .09, .09, 1.3, 'brass', .01); box(0, .1, 2.0, .7, .09, .09, 'brass', .01)
    for q in (-1.2, -.8, .8, 1.2): lathe(q, 0, 1.08, [(.08, 0), (.03, .08), (.03, .3), (.06, .34)], 'brass', 8); lathe(q, 0, 1.42, [(.025, 0), (.025, .35)], 'clothW', 6); ball(q, 0, 1.83, .035, 'winS', (1, 1, 1.9))
with G.at(0, 20.4, 0):
    bx(-9.4, 9.4, 0, .6, 0, 14, 'lime', .04)
    for k, c in enumerate((-6, -3, 0, 3, 6)): ring(1.7, 8.2, .2, -.16, .04, 'stone', c, 1.6, True, 7); plate(arch(1.7, 8.2, x=c, z=1.6, pointed=True), -.04, 0, 'black'); vitrail(c, 1.7, 1.6, 8.0, -.07, 40+k)
for s in (-1, 1): lathe(s*3.2, 13.6, .45, [(.2, 0), (.12, .1), (.06, .2), (.06, 1.5), (.2, 1.62)], 'brass', 10)
# cierges : trois buissons de flammes
def cierges(x, y, n, E=480, z=0):
    lathe(x, y, z, [(.5, 0), (.5, .08), (.1, .14), (.07, .85), (.5, .95), (.55, 1.0)], 'iron', 12)
    with G.grp(n):
        for k in range(14): a = k*2.4; r = .12+.3*((k*7) % 10)/10; lathe(x+r*math.cos(a), y+r*math.sin(a), z+1.0, [(.022, 0), (.022, .2+.02*(k % 4))], 'clothW', 5); ball(x+r*math.cos(a), y+r*math.sin(a), z+1.26+.02*(k % 4), .03, 'lampG', (1, 1, 1.8))
    lamp_light(x, y, z+1.5, n, E, (1, .66, .32), .25)
cierges(-6.9, -3.2, 'L0'); cierges(6.9, -3.2, 'L1'); cierges(0, 11.6, 'L2', 560)
# porte de l'escalier des tours, bénitier, entrée
with G.at(-9.1, -7.6, 0, rz=pi/2): ring(1.3, 2.7, .22, -.3, .1, 'stone', 0, 0, True, 6); plate(arch(1.3, 2.7, pointed=True), -.02, .02, 'black'); [bx(-.6, .6, .05+q*.28, .33+q*.28, q*.2, q*.2+.2, 'pv', .02) for q in range(4)]; wall_lantern(1.3, 2.0, -.05, 'iron', None, 60)
S['pts']['tours'] = [-8.0, -7.6, 0]
lathe(3.4, -9.2, 0, [(.35, 0), (.3, .1), (.12, .2), (.1, .8), (.4, .95), (.45, 1.05), (.36, 1.05), (.3, .98)], 'lime', 14)
S['walk'] += [[(-8, -10, 0), (8, -10, 0), (8, 12, 0), (-8, 12, 0)]]; S['pts'].update(start=[0, -8.6, 0])
go('nef', dict(pos=(0, -22.5, 11.4), look=(0, 3.4, 3.4), fov=38), ['L0', 'L1', 'L2'], fog=('#1a1c38', 30, 60, .45))
