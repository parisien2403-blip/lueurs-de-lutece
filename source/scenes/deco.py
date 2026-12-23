# Décor d'intérieur « Paris 1889, lumière orangée » : appliques, bougies, lustres, cadres, rideaux de velours,
# étagères garnies, guirlandes de lampions, tapis, plantes suspendues. Coordonnées locales au G.at courant :
# x le long du mur, y vers la pièce (négatif = devant le mur), z la hauteur.
from riche import *

def mats():
    M('velours', '#8e1c26', '#4a0a12', scale=3, bump=.35, var=.1, rough=.92); M('veloursV', '#2a5a3a', '#123020', scale=3, bump=.35, var=.1, rough=.92)
    M('dore', '#e2b04a', '#8a5a1a', metal=1, rough=.28, scale=2, bump=.1, var=.15)
    M('toileA', '#c9803a', '#5a3018', scale=1.4, bump=.15, var=.6, rough=.8); M('toileB', '#4a6a8a', '#1e3048', scale=1.4, bump=.15, var=.6, rough=.8); M('toileC', '#a85a3a', '#3a5a3a', scale=1.2, bump=.15, var=.7, rough=.8)
    M('verreV', '#3a8a5a', '#1e5a3a', rough=.08, scale=2, bump=.02, var=.2); M('verreA', '#c8862a', '#8a4a10', rough=.08, scale=2, bump=.02, var=.2); M('verreB', '#3a5a9a', '#1e2e6a', rough=.08, scale=2, bump=.02, var=.2)
    M('plan', '#e6d4a8', '#b89a68', scale=1.6, bump=.1, var=.5, rough=.85, dirt=('#6a4a2a', .6, .3))
    M('cire', '#f6ecd6', '#d8c8a2', rough=.5, scale=2, bump=.05, var=.1)
    Glow('flamme', '#ffb24a', 16, .25, '#fff2c8'); Glow('tulipe', '#ffcf86', 7, .2, '#fff0d0'); Glow('ampoule2', '#ffc870', 12, .25, '#fff4d8'); Glow('lampR', '#e8502a', 2.6, .15, '#ff9a4a'); Glow('lampO', '#f08a2a', 2.6, .15, '#ffc060'); Glow('lampJ', '#f0c050', 2.4, .15, '#ffe090')

def applique(x, z, y=-.12, E=55, name=None):
    """lampe murale de laiton à tulipe de verre"""
    lathe(x, y + .06, z - .05, [(.06, 0), (.08, .03), (.06, .16), (.0, .2)], 'brass', 12)
    tube([(x, y + .03, z + .06), (x, y - .14, z + .1), (x, y - .26, z + .22)], .018, 'brass', 6)
    # 1881 : applique à pétrole — réservoir de laiton, verre de lampe et sa flamme, petit réflecteur d'opaline
    lathe(x, y - .26, z + .1, [(0, 0), (.06, .02), (.075, .07), (.05, .11), (.04, .12)], 'brass', 14)
    flamme_huile(x, y - .26, z + .21, .85, name)
    with G.grp(name) if name else _nul(): lathe(x, y - .26, z + .42, [(.06, 0), (.13, .05), (.15, .1), (.13, .12)], 'opale', 14, cap=False)
    lamp_light(x, y - .28, z + .34, name, E, (1, .62, .3), .08)

class _nul:
    def __enter__(self): return self
    def __exit__(self, *a): return False

def bougie(x, y, z, h=.16, E=7, name=None):
    cyl(x, y, z, .022, h, 'cire', 10);
    with G.grp(name) if name else _nul(): ball(x, y, z + h + .03, .018, 'flamme', (1, 1, 1.9))
    lamp_light(x, y, z + h + .06, name, E, (1, .62, .28), .04)

def chandelier(x, y, z, n=6, r=.55, E=40, name=None, top=None):
    """lustre de laiton à bougies"""
    if top: line((x, y, top), (x, y, z + .5), .012, 'iron')
    lathe(x, y, z + .3, [(.04, 0), (.08, .06), (.03, .2)], 'dore', 12); ring_pts = []
    lathe(x, y, z - .05, [(.06, 0), (.12, .08), (.05, .3), (.02, .38)], 'dore', 14)
    for k in range(n):
        a = k * 2 * pi / n; px, py = x + r * math.cos(a), y + r * math.sin(a)
        tube([(x, y, z + .05), (x + r * .6 * math.cos(a), y + r * .6 * math.sin(a), z - .05), (px, py, z + .02)], .014, 'dore', 6)
        lathe(px, py, z + .02, [(.05, 0), (.06, .02), (.02, .03)], 'dore', 10); bougie(px, py, z + .04, .12, 0)
    lamp_light(x, y, z + .1, name, E * n * .5, (1, .64, .3), .3)

def cadre(x, z, w, h, mat='toileA', y=-.06, ov=False):
    """tableau dans un cadre doré"""
    t = .07
    bx(x - w / 2 - t, x + w / 2 + t, y - .04, y, z - h / 2 - t, z + h / 2 + t, 'dore', .015)
    bx(x - w / 2, x + w / 2, y - .055, y - .03, z - h / 2, z + h / 2, mat, .005)

def rideau(x, z, w, h, y=-.18, mat='velours'):
    """deux pans de velours drapés, embrasses dorées, cantonnière"""
    for s in (-1, 1):
        cx = x + s * w * .42
        for k in range(4):
            xx = cx + (k - 1.5) * .07 * s; P = [(xx, y + .03 * math.sin(k), z + h), (xx + s * .02, y - .02, z + h * .55), (xx - s * .08 * (k + 1) / 4, y + .02, z + h * .33), (xx - s * .03, y, z)]
            tube(P, .075, mat, 8)
        line((cx - .2, y - .1, z + h * .36), (cx + .2, y - .1, z + h * .33), .02, 'dore')
    bx(x - w / 2 - .15, x + w / 2 + .15, y - .14, y + .08, z + h - .05, z + h + .25, mat, .06); line((x - w / 2 - .2, y - .16, z + h + .25), (x + w / 2 + .2, y - .16, z + h + .25), .025, 'dore')

def etagere(x0, x1, z0, n=4, dz=.55, y=0, d=.32, fill='mix', seed=0):
    """étagère murale garnie de bocaux, flacons, livres, boîtes"""
    r = random.Random(seed)
    for k in range(n):
        z = z0 + k * dz; bx(x0, x1, y - d, y, z, z + .04, 'woodL', .01)
        for xx in (x0 + .08, x1 - .08): box(xx, y - d * .5, z - .08, .03, d * .9, .14, 'iron', .005)
        x = x0 + .06
        while x < x1 - .12:
            c = r.random(); kind = fill if fill != 'mix' else r.choice(['bocal', 'bocal', 'livre', 'livre', 'boite', 'flacon'])
            if kind == 'livre':
                w = r.uniform(.04, .08); hh = r.uniform(.22, dz * .78); box(x + w / 2, y - d * .45, z + .04 + hh / 2, w - .006, d * .7, hh, 'book', .006, ry=r.gauss(0, .05)); x += w
            elif kind == 'bocal':
                rr = r.uniform(.05, .08); hh = r.uniform(.14, min(.32, dz * .7)); lathe(x + rr, y - d * .5, z + .04, [(rr, 0), (rr, hh * .85), (rr * .7, hh * .9), (rr * .72, hh)], r.choice(['verreV', 'verreA', 'verreB', 'glass']), 14); lathe(x + rr, y - d * .5, z + .04 + hh, [(rr * .78, 0), (rr * .78, .03)], r.choice(['brass', 'woodL', 'copper']), 12); x += rr * 2 + .03
            elif kind == 'flacon':
                rr = r.uniform(.03, .05); hh = r.uniform(.16, min(.3, dz * .7)); lathe(x + rr, y - d * .5, z + .04, [(rr, 0), (rr * 1.1, hh * .5), (rr * .35, hh * .75), (rr * .3, hh)], r.choice(['verreV', 'verreA', 'verreB']), 12); x += rr * 2 + .04
            else:
                w = r.uniform(.12, .22); hh = r.uniform(.08, .18); box(x + w / 2, y - d * .5, z + .04 + hh / 2, w, d * .65, hh, r.choice(['woodR', 'woodG', 'clothR', 'copper', 'brass']), .01); x += w + .02

def guirlande_int(a, b, n=14, sag=.35, E=4, name=None):
    """guirlande de lampions tendue sous le plafond"""
    P = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - sag * math.sin(pi * t)) for t in np.linspace(0, 1, 18)]
    tube(P, .008, 'black', 4)
    n = max(4, min(n, int(math.dist(a, b) / 1.1)))
    for t in np.linspace(.04, .96, n):
        p = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t - sag * math.sin(pi * t))
        # lampions de papier (une bougie dedans), comme aux bals de quartier
        c = ('lampR', 'lampO', 'lampJ')[int(t * 97) % 3]; line((p[0], p[1], p[2]), (p[0], p[1], p[2] - .05), .004, 'black', 3)
        with G.grp(name) if name else _nul(): ball(p[0], p[1], p[2] - .17, .12, c, (1, 1, 1.25))
        cyl(p[0], p[1], p[2] - .055, .07, .016, 'black', 10); cyl(p[0], p[1], p[2] - .32, .06, .014, 'black', 10)
        if E: lamp_light(p[0], p[1], p[2] - .17, name, E * 1.6, (1, .58, .28), .06)

def tapis(x, y, w, d, a='velours', b='dore', c='clothW', rz=0):
    """tapis persan : fond, bordure, médaillon"""
    with G.at(x, y, 0, rz=rz):
        bx(-w / 2, w / 2, -d / 2, d / 2, 0, .018, a, .005); bx(-w / 2 + .12, w / 2 - .12, -d / 2 + .12, d / 2 - .12, .018, .022, b, .003); bx(-w / 2 + .2, w / 2 - .2, -d / 2 + .2, d / 2 - .2, .022, .026, a, .003)
        lathe(0, 0, .026, [(min(w, d) * .28, 0), (min(w, d) * .28, .004)], c, 24); lathe(0, 0, .03, [(min(w, d) * .2, 0), (min(w, d) * .2, .004)], a, 24); lathe(0, 0, .034, [(min(w, d) * .08, 0), (min(w, d) * .08, .004)], b, 16)
        for s in (-1, 1):
            for k in range(int(w / .08)): box(-w / 2 + .04 + k * .08, s * (d / 2 + .03), .006, .012, .06, .008, c, .002)

def suspendue(x, y, z, top):
    """plante en pot suspendue au plafond"""
    for k in range(3): a = k * 2.1; line((x + .14 * math.cos(a), y + .14 * math.sin(a), z + .2), (x, y, top), .006, 'woodL', 4)
    lathe(x, y, z, [(.08, 0), (.16, .08), (.17, .2)], 'pot', 14); blobs([(x + random.uniform(-.25, .25), y + random.uniform(-.25, .25), z + random.uniform(-.35, .25)) for _ in range(16)], .09, 'leaf')

def vitrine(x, y, w, d, h, rz=0, seed=1):
    """vitrine de bois et verre, objets précieux, petite lampe"""
    r = random.Random(seed)
    with G.at(x, y, 0, rz=rz):
        bx(-w / 2, w / 2, -d / 2, d / 2, 0, .8, 'woodR', .03); bx(-w / 2 - .03, w / 2 + .03, -d / 2 - .03, d / 2 + .03, .8, .84, 'dore', .01)
        for k in range(int(w / .3)): lathe(-w / 2 + .18 + k * .3, r.uniform(-.1, .1), .84, [(.05, 0), (.07, .06), (.03, .12), (.05, .18)], r.choice(['dore', 'copper', 'verreA', 'verreB', 'brass']), 12)
        bx(-w / 2, w / 2, -d / 2, d / 2, .84, h, 'glass', .01)
        for xx in (-w / 2, w / 2):
            for yy in (-d / 2, d / 2): bx(xx - .02, xx + .02, yy - .02, yy + .02, .84, h, 'dore', .005)
        bx(-w / 2 - .02, w / 2 + .02, -d / 2 - .02, d / 2 + .02, h, h + .04, 'woodR', .01); lamp_light(0, 0, h - .1, None, 18, (1, .74, .4), .05)

def bec(x, y, z, r, name=None):
    """bec de gaz : une vraie flamme dans sa tulipe de verre, ouverte en haut (rien d'électrique en 1889)"""
    'verreT' in MATS or (Glow('verreT', '#e89a4a', .75, .5, '#ffcf90'), Glow('fGaz', '#ff9a34', 9, .5, '#fff0b8'))
    lathe(x, y, z - r * .95, [(r * .3, 0), (r * .8, r * .25), (r * 1.0, r * .8), (r * .86, r * 1.35), (r * 1.08, r * 1.75)], 'verreT', 20, cap=False); lathe(x, y, z - r * 1.02, [(r * .34, 0), (r * .36, r * .12), (r * .2, r * .16)], 'brass', 14)
    with (G.grp(name) if name else _nul()): lathe(x, y, z - r * .35, [(0, 0), (r * .34, r * .3), (r * .42, r * .75), (r * .26, r * 1.35), (r * .1, r * 1.85), (0, r * 2.15)], 'fGaz', 12)
