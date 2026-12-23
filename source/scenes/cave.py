# les salles sous Paris (catacombes et labo secret) : voûte de pierre en anse de panier, murs appareillés, arcs doubleaux, niches, lanternes, ossements, cristaux
from riche import *
import deco as D
A_, B_, ZS = 8.3, 3.1, 2.75
def arcz(x): return ZS + B_ * math.sqrt(max(0, 1 - (x / A_) ** 2))
def matieres():
    pierre('pierreO', '#a08458', '#75603f', '#b89a6a', '#cdb184', '#3a2f20', var=.2, sc=1.6, mq=.55); pierre('pierreF', '#86704e', '#5f4f38', '#9a8460', '#b8a076', '#2e261a', var=.24, sc=1.8, mq=.6)
    pierre('dalleC', '#7e7058', '#574c3c', '#93846a', '#ab9a7c', '#2a241a', var=.22, sc=1.5, humide=.75, mq=.4)
    M('os', '#dcc797', '#b4986a', scale=5, bump=.35, var=.16, hue=.012, dirt=('#6b5230', 2.6, .32), rough=.62); M('osF', '#c8b07c', '#947a4c', scale=5, bump=.35, var=.24, hue=.012, dirt=('#5a4628', 2.4, .35), rough=.65); M('orbite', '#1c140c', rough=1, bump=0, var=0)
    Glow('crys', '#2f8cff', 3.0, .4, '#46e0e8'); Glow('mush', '#7dffb0', 1.7, .4, '#30c8d8'); Water('waterC', '#0a2c3c', .03, 1.5, .25); Glow('bleuF', '#3aa0ff', 7, .3, '#a0e0ff')
def salle(y0=-9.2, y1=6, porte=None, portG=None):
    """murs, voûte, arcs ; porte = demi-largeur et hauteur de l'arche du fond ; portG = (y, demi-largeur, h) de la sortie de gauche"""
    pf = (lambda x, z: porte and (abs(x) < porte[0] and z < porte[1] - porte[0] or math.hypot(x, z - (porte[1] - porte[0])) < porte[0] and z >= porte[1] - porte[0]))
    masonry(-8.5, 8.5, 0, 6.2, y1, 'pierreO', .78, .4, .16, skip=lambda x, z: z > arcz(x) + .2 or pf(x, z), core=False)
    for s in (-1, 1):
        with G.at(s * A_, 0, 0, rz=-s * pi / 2):
            u = (lambda y: y if s < 0 else -y)   # x local -> y monde : à gauche +, à droite -
            sk = (lambda x, z: s < 0 and portG and (abs(x - portG[0]) < portG[1] + .02 and z < portG[2])) 
            a, b = (y0, y1) if s < 0 else (-y1, -y0); masonry(a, b, 0, ZS + .1, 0, 'pierreO', .78, .4, .16, skip=sk, core=False)
            bx(a, b, .34, .5, 0, ZS, 'joint', 0) if s > 0 else [bx(p, q, .34, .5, 0, ZS, 'joint', 0) for p, q in (((a, portG[0] - portG[1]), (portG[0] + portG[1], b)) if portG else ((a, b),))]
            bx(a, b, -.2, .04, ZS - .1, ZS + .1, 'pierreO', .05)
    # voûte en voussoirs
    C, Z, RY = [], [], []; n = 41; T = np.linspace(.02, pi - .02, n)
    for i, t in enumerate(T):
        x, z = A_ * math.cos(t), ZS + B_ * math.sin(t); nx, nz = math.cos(t) / A_, math.sin(t) / B_; k = math.hypot(nx, nz); nx /= k; nz /= k; w = math.hypot(A_ * math.sin(t), B_ * math.cos(t)) * (T[1] - T[0]); y = y0 + (i % 2) * .4
        while y < y1: C.append((x + nx * .08, y + .39, z + nz * .08)); Z.append((w * .97, .775, .2)); RY.append(math.atan2(nx, nz) + R.gauss(0, .012)); y += .8
    boxes(C, Z, 'pierreF', .035, ry=np.array(RY))
def doubleaux(ys, mat='pierreO', pied=.34):
    for y in ys:
        TT = np.linspace(0, pi, 20)
        for a, b in zip(TT[:-1], TT[1:]):
            t = (a + b) / 2; x, z = A_ * math.cos(t), ZS + B_ * math.sin(t); nx, nz = math.cos(t) / A_, math.sin(t) / B_; k = math.hypot(nx, nz); nx /= k; nz /= k; w = math.hypot(A_ * math.sin(t), B_ * math.cos(t)) * (b - a); box(x - nx * .1, y, z - nz * .1, w * .985, .62, .42, mat, .05, ry=math.atan2(nx, nz))
        for s in (-1, 1):
            for q in range(6): bx(s * (A_ - .1) - pied, s * (A_ - .1) + pied, y - .34, y + .34, q * ZS / 6 + .008, (q + 1) * ZS / 6 - .008, mat, .04)
            bx(s * (A_ - .16) - .44, s * (A_ - .16) + .44, y - .44, y + .44, ZS - .2, ZS + .1, mat, .05); bx(s * (A_ - .12) - .44, s * (A_ - .12) + .44, y - .44, y + .44, 0, .34, mat, .05)
def arche(x, w, h, y, mat='pierreO', t=.42, d=.5, n=11):
    ring(w, h, t, y - d, y + .1, mat, x, 0, n=n)
_CR = None
def crane(x, y, z, s=.15, rz=0, ry=0):
    """un crâne lisible : boîte, front, pommettes, orbites, nez, mâchoire et dents"""
    with G.at(x, y, z, rz=rz, ry=ry):
        blobs([(0, .02 * s, .12 * s)], [(1.62 * s, 1.95 * s, 1.6 * s)], 'os', tpl=None); ball(0, -.3 * s, -.12 * s, .66 * s, 'os', (1.02, .82, .95)); box(0, -.62 * s, -.72 * s, .74 * s, .5 * s, .5 * s, 'os', .1 * s)
        for q in (-1, 1): ball(q * .36 * s, -.8 * s, -.02 * s, .245 * s, 'orbite', (1.05, .5, .95)); ball(q * .62 * s, -.58 * s, -.34 * s, .17 * s, 'os', (1.1, 1, .8))
        blobs([(0, -.9 * s, -.38 * s)], [(.2 * s, .16 * s, .26 * s)], 'orbite'); bx(-.32 * s, .32 * s, -.885 * s, -.8 * s, -.72 * s, -.69 * s, 'orbite', 0); [bx(q * .11 * s - .008 * s, q * .11 * s + .008 * s, -.885 * s, -.8 * s, -.86 * s, -.56 * s, 'orbite', 0) for q in range(-2, 3)]
def femurs(x0, x1, z0, z1, y=0, d=.4, gros=.075):
    """fémurs empilés, têtes en façade"""
    nz = max(1, int((z1 - z0) / (gros * 1.72))); C1, S1 = [], []
    for j in range(nz):
        x = x0 + gros + (j % 2) * gros
        while x < x1 - gros * .6:
            r = gros * R.uniform(.86, 1.12); yy = y + R.uniform(-.05, .05); z = z0 + gros * .9 + j * gros * 1.72 + R.gauss(0, .006)
            for q in (-1, 1): C1.append((x + q * r * .42, yy, z + q * r * .1)); S1.append((r * 1.12, r * 1.7, r * 1.4))
            line((x, yy + .03, z), (x, yy + d, z), r * .44, 'osF', 5); x += gros * 2.08
    blobs(C1, S1, 'osF')
def niche(x0, x1, z0, z1, etages=2, y=0, s=.165):
    """niche d'ossuaire creusée dans le mur : étagères de pierre, crânes sur leur lit de fémurs"""
    h = (z1 - z0) / etages; bx(x0, x1, y + .62, y + .7, z0, z1, 'joint', 0)
    for e in range(etages + 1): z = z0 + e * h; bx(x0 - .1, x1 + .1, y - .16, y + .7, z - .1, z + .04, 'pierreO', .035)
    for q in (x0, x1): [bx(q - .12, q + .12, y - .12, y + .7, z0 + k * (z1 - z0) / 5 + .006, z0 + (k + 1) * (z1 - z0) / 5 - .006, 'pierreO', .035) for k in range(5)]
    for e in range(etages):
        z = z0 + e * h + .04; hf = h - .14 - s * 3.7 if h > 1.0 else h * .32; femurs(x0 + .12, x1 - .12, z, z + hf, y + .06); zz = z + hf + s * 1.0; k = 0
        while zz < z0 + (e + 1) * h - .1 - s * .75:
            x = x0 + .12 + s * (1 + .8 * (k % 2))
            while x < x1 - .12 - s * .7: crane(x, y + .16 + .05 * k + R.uniform(-.03, .03), zz + R.uniform(-.01, .02), s * R.uniform(.93, 1.06), R.gauss(0, .2), R.gauss(0, .08)); x += s * 1.85
            zz += s * 1.62; k += 1
def lanterneM(x, z, y, name, E, s=1.3):
    """lanterne de fer sur sa potence, comme dans l'escalier de la cinématique"""
    line((x, y, z + .02), (x, y, z + .75 * s), .022, 'iron', 6); tube([(x, y, z + .55 * s), (x, y - .2, z + .72 * s), (x, y - .34, z + .6 * s)], .016, 'iron', 6); Y = y - .34
    lathe(x, Y, z + .04, [(.09 * s, 0), (.11 * s, .03 * s), (.09 * s, .05 * s)], 'iron', 6); lathe(x, Y, z + .4 * s, [(.2 * s, 0), (.18 * s, .03 * s), (.08 * s, .13 * s), (.02, .2 * s)], 'iron', 6)
    for q in range(6): a = q * pi / 3; line((x + .1 * s * math.cos(a), Y + .1 * s * math.sin(a), z + .08 * s), (x + .165 * s * math.cos(a), Y + .165 * s * math.sin(a), z + .41 * s), .009, 'iron', 4)
    with G.grp(name): lathe(x, Y, z + .08 * s, [(.09 * s, 0), (.155 * s, .32 * s)], 'lampG', 6, False)
    flamme_gaz(x, Y, z + .1 * s, s, name); lamp_light(x, Y - .06, z + .25 * s, name, E, (1, .64, .3), .1)
def lierre(x, y, z, n=40, dz=.9, nx=0, ny=-1):
    leaves([(x + R.gauss(0, .16), y + ny * R.uniform(.02, .1), z - abs(R.gauss(0, dz * .5))) for _ in range(n)], .1, 'ivy')
def cristaux(x, y, z, n=7, s=1, E=60, name=None):
    for k in range(n):
        a = k * 2.4; l = R.uniform(.5, 1.15) * s; t = R.uniform(.05, .5); d = np.array([math.cos(a) * t, math.sin(a) * t, 1]); d /= np.linalg.norm(d); p = np.array([x + math.cos(a) * .15 * s, y + math.sin(a) * .15 * s, z - .05])
        with G.grp(name) if name else D._nul(): tube([p, p + d * l * .72, p + d * l], [.12 * s, .1 * s, .004], 'crys', 6, False)
    blobs([(x + .3 * s * math.cos(a), y + .3 * s * math.sin(a), z) for a in np.linspace(0, 6, 7)], [(.32 * s, .28 * s, .2 * s)] * 7, 'pierreF'); lamp_light(x, y - .35, z + .8 * s, name, E * s, (.22, .55, 1), .3)
def champi(x, y, n=8, r=.6):
    for _ in range(n):
        X, Yy = x + R.gauss(0, r * .5), y + R.gauss(0, r * .4); h = R.uniform(.12, .42); tube([(X, Yy, 0), (X + .02, Yy, h * .6), (X + .03, Yy, h)], .022, 'bone' if 'bone' in MATS else 'os', 6); lathe(X + .03, Yy, h - .03, [(.4 * h + .03, 0), (.36 * h + .02, .05), (.2 * h, .1), (0, .12)], 'mush', 14)
