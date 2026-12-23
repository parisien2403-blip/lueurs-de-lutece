# éléments communs à l'Opéra (tentures, appliques à bougies, lustres)
from inter import *; from mon import *; from int89 import *
def drape(x, z0, z1, w, m, plis=5, y=-.1):
    U = np.linspace(-w / 2, w / 2, plis * 8 + 1); T = np.linspace(0, 1, 9); V = []
    for t in T: s = 1 - .42 * math.exp(-((t - .62) / .16) ** 2); V += [(x + u * s, y - .07 * math.sin((u / w + .5) * plis * 2 * pi) * (.6 + .5 * (1 - t)) - .05, z0 + (z1 - z0) * (1 - t) * 1.0) for u in U]
    n = len(U); G.add(V, [np.array([[a * n + b, a * n + b + 1, (a + 1) * n + b + 1, (a + 1) * n + b] for a in range(8) for b in range(n - 1)])], m, True); lathe(x, y - .1, z0 + (z1 - z0) * .36, [(w * .3, 0), (w * .32, .05), (w * .3, .1)], 'dore', 14, cap=False); lathe(x + w * .3, y - .16, z0 + (z1 - z0) * .36 - .35, [(.05, 0), (.06, .2), (.02, .35)], 'dore', 10)
def bras(x, z, y=-.42, E=90):
    """applique dorée à trois bougies"""
    lathe(x, y + .1, z - .16, [(0, 0), (.09, .06), (.11, .2), (.05, .34), (0, .42)], 'dore', 14)
    for q in (-1, 0, 1): tube([(x, y + .06, z), (x + q * .14, y - .12, z - .1), (x + q * .24, y - .2 + abs(q) * .05, z + .04)], .018, 'dore', 7); X, Y = x + q * .24, y - .2 + abs(q) * .05; lathe(X, Y, z + .04, [(.03, 0), (.06, .03), (.05, .05)], 'dore', 10); cyl(X, Y, z + .08, .022, .2, 'cire', 8); lathe(X, Y, z + .28, [(0, 0), (.022, .03), (.016, .07), (0, .12)], 'flamB', 8)
    lamp_light(x, y - .4, z + .4, None, E, (1, .7, .36), .14)
def lustre(x, y, z, r=1.25, E=1000):
    line((x, y, 9.6), (x, y, z + 1.3), .03, 'dore', 8); lathe(x, y, z + .1, [(0, 0), (.1, .08), (.06, .2), (.2, .45), (.12, .7), (.05, .9), (.12, 1.05), (.04, 1.25)], 'dore', 20)
    for R0, n, dz in ((r, 14, 0), (r * .58, 8, .55)):
        lathe(x, y, z + .12 + dz, [(R0 - .05, 0), (R0 + .04, .02), (R0 + .05, .1), (R0 - .04, .12)], 'dore', 48, cap=False)
        for k in range(n):
            a = k * 2 * pi / n; c_, s_ = math.cos(a), math.sin(a); tube([(x + .1 * c_, y + .1 * s_, z + .5 + dz), (x + R0 * .5 * c_, y + R0 * .5 * s_, z + .02 + dz), (x + R0 * c_, y + R0 * s_, z + .16 + dz)], .02, 'dore', 6); lathe(x + R0 * c_, y + R0 * s_, z + .2 + dz, [(.03, 0), (.075, .04), (.06, .07)], 'dore', 10); cyl(x + R0 * c_, y + R0 * s_, z + .26 + dz, .024, .22, 'cire', 8)
            with G.grp('L1'): lathe(x + R0 * c_, y + R0 * s_, z + .48 + dz, [(0, 0), (.026, .035), (.018, .08), (0, .14)], 'flamB', 8)
            for q in range(3): ball(x + R0 * c_, y + R0 * s_, z + .06 + dz - q * .1, .032 - q * .004, 'cristal', (1, 1, 1.5))
            P = [(x + R0 * math.cos(a + t * 2 * pi / n), y + R0 * math.sin(a + t * 2 * pi / n), z + .1 + dz - .16 * math.sin(pi * t)) for t in np.linspace(0, 1, 7)]; [ball(*p, .02, 'cristal') for p in P]
    ball(x, y, z - .02, .12, 'cristal', (1, 1, 1.3)); lamp_light(x, y, z - .3, 'L1', E, (1, .76, .44), .6)
def mats_o():
    D.mats(); [MATS.pop(n, None) for n in ('platre',)]
    marbre('mb', '#f2e8d6', '#d8c6ac', '#b8a084'); marbre('mbRo', '#b4685a', '#8a4238', '#e8b8a4', .16); marbre('mbV', '#2f8a5a', '#14583a', '#7ad0a0', .14); marbre('mbC', '#ecdcc0', '#cdb894', '#b39a74', .3); marbre('mbJ', '#cf9c58', '#9a6a34', '#f0d8a8', .16); marbre('mbN', '#2a2428', '#141014', '#a89a88', .14); marbre('onyx', '#c06a34', '#8a3c20', '#f0b878', .12)
    M('ivoire', '#f4ead2', '#dccaa4', rough=.3, bump=.02, var=.05); enduit('platre', '#ecd9b4', '#d2b884', '#a08050'); Glow('cristal', '#ffe2a8', 7, .3, '#fff4d0'); Glow('flamB', '#ffc860', 16, .2, '#fff0c0'); M('bronzeO', '#8a6030', '#4a3016', metal=.85, rough=.3, scale=2.2, bump=.1, var=.12); Glow('loge', '#c8702c', .75, .55, '#ffb45c'); M('tapis', '#a3262c', '#70151f', scale=5, bump=.4, var=.04); M('mosaO', '#c8963c', '#8a5a1c', metal=.7, rough=.35, scale=9, bump=.3, var=.25); M('drapN', '#24222c', '#14121a', scale=4, bump=.3, var=.1, rough=.9); M('acajou', '#5c2c1a', '#3a170c'); M('noyer', '#6a4428', '#432816')
