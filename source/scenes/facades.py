import bpy, sys
from savoir import *
from nuit89 import *
from gare_kit import kiosque, applique_g
import ens as E_, savoir as SV
statue, blason = SV.statue, SV.blason
V = [a for a in sys.argv if a in ('biblio', 'ville')][0]
reset(311 if V == 'biblio' else 312); std(); lampmat(); import gare_kit as GK; GK.mats(); mats_h(); mats_l(); S = G.sem; RR = random.Random(5); r = RR
[MATS.pop(n, None) for n in ('win',)]; vitre('win', '#ffb655', '#ff8226', 2.0, .5); Glow('horl', '#ffe0a0', 2.2, .1, '#fff0c8')
pierre('blanche', '#cfc2a8', '#ab9a7c', '#dccfb4', '#efe2c6', '#5c503e', var=.1, hue=.012, sc=1.1, mq=.18); pierre('blancheS', '#bcae92', '#94846a', '#cabda0', '#e2d4b6', '#4c4232', var=.12, hue=.012, sc=1.2, mq=.25)
M('gazon', '#6f9440', '#3f6a2c', scale=1.6, bump=.9, var=.1, bscale=30); M('plomb', '#6c7886', '#4a5462', scale=1.4, bump=.2, var=.2, rough=.45, metal=.35); M('dorT', '#e2b04a', '#8a5a1a', metal=1, rough=.3, scale=2, bump=.1, var=.12)
'phareG' in MATS or Glow('phareG', '#ffe2a8', 6, .1, '#fff0cc'); Glow('eauN', '#2c4f86', .55, .5, '#6a94d0'); Glow('jet', '#bcd8ff', .7, .2, '#ffffff'); sky(cscale=1.5)
def croisee(x, z, w, h, lit=True, arque=False, cadre='blanche', nz=4):
    """grande croisée à petits bois dans son chambranle"""
    m = 'win' if lit else 'glass'; f = arch(w, h, n=12, x=x, z=z) if arque else [(x-w/2, z), (x+w/2, z), (x+w/2, z+h), (x-w/2, z+h)]; plate(f, -.05, -.03, m)
    if arque: ring(w, h, .2, -.18, .02, cadre, x, z, n=12)
    else: [bx(x+q*(w/2+.1)-.1, x+q*(w/2+.1)+.1, -.16, .02, z, z+h+.2, cadre, .02) for q in (-1, 1)]; bx(x-w/2-.2, x+w/2+.2, -.18, .02, z+h, z+h+.22, cadre, .02)
    bx(x-w/2-.24, x+w/2+.24, -.26, .02, z-.16, z, cadre, .03); hh = h-(w/2 if arque else 0); bx(x-.04, x+.04, -.1, -.03, z, z+h-.04, 'boisBl', .008)
    [bx(x-w/2, x+w/2, -.09, -.03, z+hh*k/nz-.022, z+hh*k/nz+.022, 'boisBl', .004) for k in range(1, nz+1)]; [bx(x+q*w/4-.016, x+q*w/4+.016, -.08, -.03, z, z+hh, 'boisBl', .004) for q in (-1, 1)]
def fronton(x, z, w, h=.5, rond=False, p=.42, m='blanche'):
    bx(x-w/2, x+w/2, -p, .02, z, z+.13, m, .02)
    if rond: T = np.linspace(0, pi, 15); tube([(x+w/2*math.cos(t), -p*.6, z+.13+h*math.sin(t)) for t in T], .085, m, 6); plate([(x+w*.46*math.cos(t), z+.13+h*.9*math.sin(t)) for t in T], -p*.5, .02, m)
    else: plate([(x-w/2, z+.13), (x+w/2, z+.13), (x, z+.13+h)], -p*.5, .02, m); [line((x+q*w/2, -p*.75, z+.17), (x, -p*.75, z+.13+h), .075, m, 6) for q in (-1, 1)]
def corn_e(x0, x1, z, p=.7, m='blanche', mod=.5):
    bx(x0-.1, x1+.1, -p*.35, .05, z, z+.22, m, .03); boxes([(x, -p*.55, z+.32) for x in np.arange(x0+.15, x1, mod)], (.16, p*.6, .2), m, .02); bx(x0-.2, x1+.2, -p, .05, z+.42, z+.62, m, .03); bx(x0-.25, x1+.25, -p-.08, .05, z+.62, z+.74, m, .03)
def lampadaires(L):
    for k, (x, y) in enumerate(L): lamppost(x, y, 0, 3.4, 'L%d' % k if k < 3 else None, 420 if k < 3 else 320); S['block'].append((x, y, .35))
def ilot(x0, x1, y0, y1, h, mur):
    bx(x0, x1, y0, y1, 0, h, mur, .03); bx(x0-.15, x1+.15, y0-.15, y1+.15, h-.35, h, 'stone', .02)
    tiled((x0-.2, y0-.2, h), (x1+.2, y0-.2, h), (x1-1.2, y0+1.4, h+2.6), (x0+1.2, y0+1.4, h+2.6), 'slate', .6, .6)
    tiled((x1+.2, y0-.2, h), (x1+.2, y1+.2, h), (x1-1.2, y1-1.4, h+2.6), (x1-1.2, y0+1.4, h+2.6), 'slate', .6, .6)
    tiled((x0-.2, y1+.2, h), (x0-.2, y0-.2, h), (x0+1.2, y0+1.4, h+2.6), (x0+1.2, y1-1.4, h+2.6), 'slate', .6, .6)
    bx(x0+1.2, x1-1.2, y0+1.4, y1-1.4, h, h+2.62, 'slate', .02)
    for xx in np.arange(x0+.9, x1-.8, 1.5):
        for f in range(int((h-1.2)//2.6)):
            z = 3.0+f*2.6
            if z+1.6 > h-.4: break
            bx(xx-.36, xx+.36, y0-.06, y0, z, z+1.5, 'win' if RR.random() < .6 else 'black', .005); bx(xx-.42, xx+.42, y0-.22, y0-.05, z-.12, z-.02, 'stone', .01)
        bx(xx-.55, xx+.55, y0-.06, y0, .3, 2.3, 'win' if RR.random() < .45 else 'woodG', .005)
    sx = x1 if x0 < 0 else x0; d = .06 if x0 < 0 else -.06
    for yy in np.arange(y0+.9, y1-.8, 1.5):
        for f in range(int((h-1.2)//2.6)):
            z = 3.0+f*2.6
            if z+1.6 > h-.4: break
            bx(min(sx, sx+d), max(sx, sx+d), yy-.36, yy+.36, z, z+1.5, 'win' if RR.random() < .6 else 'black', .005)
    for xx in np.arange(x0+.5, x1, 4.0):
        if RR.random() < .7: bx(xx, xx+.5, y0+1.6, y0+2.4, h+2.0, h+3.4, 'tile', .02)
if V == 'biblio':
    # la Bibliothèque nationale, rue de Richelieu : la cour d'honneur et la grande façade, d'après la gravure de Germain
    arealight(0, -16, 18, 22, 620, (.62, .68, 1), (0, 6, 2)); arealight(0, 0, 9, 16, 300, (1, .74, .48), (0, 12, 3))
    YF = 11.6; W = 46.0; H1, H2 = 5.0, 10.6
    bx(-60, 60, -30, 60, -.3, -.12, 'joint'); cobbles(-26, 26, -20, YF-1.7, 0, .36)
    for x in (-13.4, 0, 13.4): paving(x-1.5, x+1.5, -20, YF-1.7, .015, .8, .6, 'stone')
    paving(-26, 26, -3.0, -.6, .015, .8, .6, 'stone'); paving(-26, 26, YF-1.75, YF, .03, 1.1, .8, 'stone')
    n = 15; bw = W/n; xs = [-W/2+bw*(i+.5) for i in range(n)]
    with G.at(0, YF, 0):
        bx(-W/2, W/2, .02, 9, 0, H2, 'blanche', .02)
        # assises du soubassement
        for k in range(10): bx(-W/2, W/2, -.05, .03, .55+k*.44, .55+k*.44+.4, 'blanche', .03)
        bx(-W/2, W/2, -.2, .03, 0, .5, 'blancheS', .03)
        for i, x in enumerate(xs):
            c = abs(i-7) <= 1; lit = RR.random() < .7 or c
            p = -.42 if c else 0
            with G.at(0, p, 0):
                if c:   # avant-corps : trois portes-fenêtres
                    croisee(x, .5, 1.45, 3.7, True, True, nz=4); bx(x-.72, x+.72, -.12, -.04, .5, 1.35, 'cheneC', .01)
                else: croisee(x, 1.15, 1.35, 3.0, lit, True, nz=4); bx(x-.72, x+.72, -.1, .02, .55, 1.0, 'blancheS', .02)
                bx(x-.16, x+.16, -.34, 0, 4.1, 4.75, 'blanche', .04); ball(x, -.36, 4.36, .16, 'statue', (.9, .7, 1.2)); [tube([(x+q*.2, -.22, 4.5), (x+q*.6, -.26, 4.36), (x+q*.9, -.2, 4.0)], [.07, .09, .03], 'statue', 6) for q in (-1, 1)]
                lt = RR.random() < .75 or c; croisee(x, 6.0, 1.3, 2.75, lt, False, nz=5)
                if c or i % 2 == 0: fronton(x, 9.1, 2.0, .46, rond=False)
                else: bx(x-.95, x+.95, -.4, .02, 9.1, 9.24, 'blanche', .02); ball(x, -.2, 9.5, .22, 'statue', (.9, .5, 1.1)); [tube([(x+q*.2, -.16, 9.45), (x+q*.55, -.18, 9.5), (x+q*.75, -.14, 9.3)], [.07, .07, .03], 'statue', 6) for q in (-1, 1)]
                bx(x-.75, x+.75, -.34, .02, 5.55, 5.86, 'blanche', .03)
        # l'avant-corps central, ses pilastres, le grand fronton sculpté
        XC = bw*1.5; bx(-XC-.35, XC+.35, -.42, .1, 0, H2, 'blanche', .02)
        for q in (-XC-.05, -bw/2, bw/2, XC+.05):
            for z0, z1 in ((.5, 4.8), (5.6, 10.3)): bx(q-.3, q+.3, -.72, -.4, z0, z1, 'blanche', .03); bx(q-.38, q+.38, -.8, -.4, z0, z0+.28, 'blanche', .03); bx(q-.4, q+.4, -.84, -.4, z1-.34, z1, 'blanche', .04); [bx(q+e*.13-.03, q+e*.13+.03, -.74, -.7, z0+.4, z1-.5, 'blancheS', .01) for e in (-1, 0, 1)]
        bx(-W/2, W/2, -.34, .05, H1, H1+.24, 'blanche', .03); bx(-W/2, W/2, -.46, .05, H1+.24, H1+.42, 'blanche', .03); bx(-XC-.5, XC+.5, -.95, .05, H1, H1+.42, 'blanche', .04)
        corn_e(-W/2, W/2, H2-.1, .72)
        with G.at(0, -.42, 0): corn_e(-XC-.4, XC+.4, H2-.1, .8)
        zt = H2+.62; plate([(-XC-.75, zt), (XC+.75, zt), (0, zt+1.75)], -.95, .3, 'blanche'); [line((q*(XC+.85), -1.15, zt+.06), (0, -1.15, zt+1.85), .13, 'blanche', 7) for q in (-1, 1)]; plate([(-XC+.35, zt+.14), (XC-.35, zt+.14), (0, zt+1.42)], -1.0, -.9, 'blancheS')
        with G.at(0, -.95, 0): blason(0, zt+.72, .72, y=-.04)
        for q in (-1, 1): blobs([(q*.95, -1.02, zt+.42), (q*1.5, -1.02, zt+.32), (q*2.1, -1.02, zt+.24)], [(.5, .26, .66), (.62, .24, .42), (.6, .2, .24)], 'statue'); ball(q*.9, -1.08, zt+.86, .13, 'statue')
        bx(-3.6, 3.6, -1.04, -.94, H1-.12, H1+.5, 'marbreN', .01); bx(-3.7, 3.7, -1.02, -.94, H1-.2, H1+.58, 'dorT', .01); text('BIBLIOTHÈQUE NATIONALE', 0, -1.07, H1+.19, .42, 'horl')
        # la porte et le perron
        door(0, 1.5, 3.2, 'cheneC', 'blanche', True, .5, 0) if False else None
        with G.at(0, -.46, .5): bx(-.74, .74, -.12, 0, 0, 2.6, 'chene', .02); [bx(q*.37-.29, q*.37+.29, -.16, -.1, .15, 1.0, 'cheneC', .02) for q in (-1, 1)]; [bx(q*.37-.27, q*.37+.27, -.15, -.1, 1.15, 2.45, 'win', .01) for q in (-1, 1)]; ball(.08, -.18, 1.05, .04, 'laiton')
        for k in range(3): bx(-XC-1.1+k*.35, XC+1.1-k*.35, -2.3+k*.4, 0, k*.165, (k+1)*.165, 'stone', .03)
        for q in (-1, 1): applique_g(q*bw/2, 3.4, -.75, 150); applique_g(q*(XC+.05), 3.4, -.75, 120)
        # le long toit d'ardoise, ses verrières, ses cheminées
        zr = H2+.7; tiled((-W/2-.3, -.4, zr), (W/2+.3, -.4, zr), (W/2-.9, 1.7, zr+3.7), (-W/2+.9, 1.7, zr+3.7), 'slate', .5, .42); bx(-W/2+.9, W/2-.9, 1.6, 8, zr+3.6, zr+3.8, 'plomb', .03); bx(-W/2+.7, W/2-.7, 1.5, 1.75, zr+3.66, zr+3.95, 'plomb', .04)
        for i, x in enumerate(np.linspace(-W/2+2.4, W/2-2.4, 16)):
            if abs(x) < XC+.5: continue
            q = lambda u, v, e=.0: (x+u, -.4+2.1*v-(e+.16)*.87, zr+3.7*v+(e+.16)*.49); quad(q(-.55, .42, .06), q(.55, .42, .06), q(.55, .78, .06), q(-.55, .78, .06), 'win' if RR.random() < .5 else 'glass'); [line(q(a_, .4, .09), q(a_, .8, .09), .05, 'plomb', 5) for a_ in (-.6, 0, .6)]; [line(q(-.6, a_, .09), q(.6, a_, .09), .05, 'plomb', 5) for a_ in (.4, .8)]
        for x in (-18.5, -10.5, 10.5, 18.5): bx(x-.9, x+.9, 1.7, 2.7, zr+2.4, zr+5.3, 'blancheS', .03); bx(x-1.0, x+1.0, 1.6, 2.8, zr+5.3, zr+5.5, 'blanche', .03); [lathe(x+q*.45, 2.2, zr+5.5, [(.16, 0), (.12, .5), (.15, .55)], 'tile', 12) for q in (-1, 0, 1)]
    # les deux ailes de la cour, en retour
    def aile(s_):
        with G.at(s_*20.6, -4.4, 0, rz=-s_*pi/2):
            w = 31.0; m = 10; p = w/m; hh = 8.2; bx(-w/2, w/2, 0, 6, 0, hh, 'blanche', .02); bx(-w/2, w/2, -.18, .03, 0, .5, 'blancheS', .03)
            for i in range(m):
                x = -w/2+p*(i+.5); croisee(x, .9, 1.35, 2.8, RR.random() < .6, True, nz=3); croisee(x, 4.9, 1.2, 2.2, RR.random() < .6, False, nz=4); bx(x-.14, x+.14, -.3, 0, 3.55, 4.0, 'blanche', .04)
            bx(-w/2, w/2, -.36, .05, 4.2, 4.5, 'blanche', .03); corn_e(-w/2, w/2, hh-.1, .6); tiled((-w/2, -.4, hh+.6), (w/2, -.4, hh+.6), (w/2, 1.8, hh+3.4), (-w/2, 1.8, hh+3.4), 'slate', .5, .42)
            for x in np.arange(-w/2+p, w/2, p*2): dormer(x, .0, hh+.7, .9, 1.2, 1.3, 'slate', RR.random() < .6)
            for x in (-11, 0, 9): applique_g(x, 3.3, -.2, 110)
    aile(-1); aile(1)
    for s_ in (-1, 1):   # massifs et bancs, vases de pierre
        x0, x1 = sorted((s_*4.2, s_*11.2)); bx(x0, x1, .6, 6.6, -.05, .12, 'gazon', .02); [bx(a, c_, y0, y1, 0, .24, 'stone', .03) for a, c_, y0, y1 in ((x0-.15, x1+.15, .45, .62), (x0-.15, x1+.15, 6.58, 6.75), (x0-.15, x0+.02, .45, 6.75), (x1-.02, x1+.15, .45, 6.75))]
        n_ = 2600; leaves(np.stack([NR.uniform(x0+.2, x1-.2, n_), NR.uniform(.8, 6.4, n_), np.full(n_, .17)], 1), .15, 'leaf', flat=.6); leaves(np.stack([NR.uniform(x0+.2, x1-.2, 160), NR.uniform(.8, 6.4, 160), np.full(160, .2)], 1), .16, 'leafA', flat=.9)
        for x in np.arange(x0+.7, x1-.3, 1.1): bush(x, 1.1, .3, .42, 'leaf', s=(1.3, .8, .75), fl=('flower', None, 'flowerV')[int(abs(x)) % 3]); bush(x, 6.1, .3, .45, 'leaf', s=(1.3, .8, .75))
        tree(s_*7.7, 3.8, .1, 6.4, 2.3, 'leafA', 7000, 40+s_); S['block'] += [(x, y, .62) for x in np.arange(x0+.2, x1+.1, .8) for y in np.arange(.8, 6.7, .8)]
        bench(s_*7.7, -.35 if False else -.2, vers=(s_*7.7, -9)); bench(s_*15.6, 3.4, vers=(0, 0))
        for y in (.5, 6.7): lathe(s_*3.3, y, 0, [(.42, 0), (.42, .5), (.34, .58), (.3, .62), (.2, .74), (.44, 1.1), (.5, 1.3), (.42, 1.32)], 'statue', 22); bush(s_*3.3, y, 1.45, .42, 'leaf', fl='flower'); S['block'].append((s_*3.3, y, .55))
    # au centre de la cour, un bassin de pierre bas et son jet
    lathe(0, 2.6, 0, [(2.0, 0), (2.05, .12), (1.9, .2), (1.88, .42), (2.0, .5), (1.98, .56), (1.74, .56), (1.72, .3)], 'statue', 48, cap=False); lathe(0, 2.6, .34, [(0, 0), (1.76, 0)], 'eauN', 40); lathe(0, 2.6, .2, [(.3, 0), (.2, .3), (.14, .5), (.2, .62), (.62, .84), (.66, .92), (.5, .9), (0, .8)], 'statue', 28); [tube([(.05*math.cos(a), 2.6+.05*math.sin(a), 1.05), (.3*math.cos(a), 2.6+.3*math.sin(a), 1.5), (.62*math.cos(a), 2.6+.62*math.sin(a), 1.1)], [.02, .018, .01], 'jet', 5) for a in np.arange(8)*pi/4]
    S['block'] += [(0, 2.6, 2.2)]; S['pts']['fontaine'] = [0, 2.6, .5, 1.9]
    lampadaires([(-4.6, -4.6), (4.6, -4.6), (-3.9, 8.9), (3.9, 8.9), (-13.6, -3.6), (13.6, -3.6), (-12.6, 7.4), (12.6, 7.4), (-10, -12), (10, -12)])
    pied([(x, YF-1.2, .25) for x in np.linspace(-20, 20, 9)], 150)
    with G.at(-10.2, 8.6, 0, rz=.15):   # la voiture à bras des nouvelles acquisitions
        bx(-.8, .8, -.45, .45, .55, .62, 'wood', .02); [roue(0, q*.52, .42, .42, 'wood', 10, 1) if False else lathe(0, 0, 0, [(0, 0)], 'wood', 3) if False else tube([(.42*math.cos(t), q*.52, .42+.42*math.sin(t)) for t in np.linspace(0, 2*pi, 25)], .035, 'wood', 6) for q in (-1, 1)]; [line((0, q*.52, .42), (.4*math.cos(a), q*.52, .42+.4*math.sin(a)), .02, 'wood', 5) for q in (-1, 1) for a in np.arange(8)*pi/4]; [line((.8, q*.36, .6), (1.7, q*.3, .32), .03, 'wood', 6) for q in (-1, 1)]; livres(-.7, .7, .64, 1, .36, y=-.2, d=.3, rr=RR); livres(-.7, .7, .64, 1, .36, y=.2, d=.3, rr=RR); livres(-.6, .6, .96, 1, .32, y=0, d=.3, rr=RR)
    S['block'].append((-10.2, 8.6, .9)); ville_fond(34, 70, 26)
    S['walk'] += [[(-18.4, -13.5, 0), (18.4, -13.5, 0), (18.4, 10.6, 0), (-18.4, 10.6, 0)]]
    S['pts'].update(start=[0, -11, 0], porte=[0, 9.0, 0])
    go('bnf_f', dict(pos=(0, -31.0, 13.4), look=(0, 3.4, 5.4), fov=44), ['L0', 'L1', 'L2'], fog=('#4a4c80', 34, 120, .5))
else:
    # l'Hôtel de Ville de Paris (reconstruit en 1882) : pavillon à l'horloge et campanile, arcades, statues de Parisiens illustres,
    # hauts combles d'ardoise à crêtes dorées, pavillons d'angle ; le grand parvis pavé
    arealight(0, -18, 20, 26, 640, (.62, .68, 1), (0, 8, 4)); arealight(0, 0, 10, 18, 320, (1, .74, .48), (0, 13, 4))
    YF = 12.4; H1, H2 = 5.2, 11.2
    bx(-90, 90, -30, 90, -.3, -.12, 'joint'); paving(-30, 30, -24, YF-2.6, 0, 1.15, .8, 'stone'); cobbles(-52, -13.5, -24, YF-2.6, .02, .38); cobbles(13.5, 52, -24, YF-2.6, .02, .38); cobbles(-52, -25.6, YF-2.6, 20, .02, .38); cobbles(25.6, 52, YF-2.6, 20, .02, .38)
    for x in (-13.5, 13.5): bx(x-.2, x+.2, -24, YF-2.6, -.02, .1, 'stoneD', .03)
    # la nef de Paris en mosaïque au milieu du parvis
    for a, b_, m, z_ in ((3.25, 3.6, 'marbreN', .012), (2.62, 2.8, 'dorT', .012), (0, 2.6, 'lvN', .01)):
        T = np.linspace(0, 2*pi, 73)[:-1]; n_ = len(T)
        if a: G.add([(q*math.cos(t), -3.2+q*math.sin(t), z_) for q in (a, b_) for t in T], [np.array([[k, (k+1) % n_, n_+(k+1) % n_, n_+k][::-1] for k in range(n_)])], m)
        else: G.add([(b_*math.cos(t), -3.2+b_*math.sin(t), z_) for t in T], [np.array([list(range(n_))])], m)
    nef = lambda P, m, z_=.018: G.add([(x*1.15, -3.2+y*1.15, z_) for x, y in P], [np.array([list(range(len(P)))])], m)
    nef([(-1.4, -.5), (-1.0, -1.05), (1.0, -1.05), (1.4, -.5)], 'marbreBl'); nef([(-.05, -.45), (.05, -.45), (.05, 1.5), (-.05, 1.5)], 'marbreBl'); nef([(.12, -.35), (1.15, -.35), (.12, 1.35)], 'marbreBl'); nef([(-.12, -.35), (-.12, 1.1), (-.95, -.35)], 'marbreBl'); nef([(.05, 1.5), (.6, 1.62), (.05, 1.78)], 'lvR'); [nef([(-1.9+k*.55, -1.32), (-1.62+k*.55, -1.22), (-1.35+k*.55, -1.32), (-1.62+k*.55, -1.42)], 'dorT') for k in range(7)]
    def arcade(x, lit, w=1.75, h=3.9): croisee(x, .35, w, h-.35, lit, True, nz=4); bx(x-w/2, x+w/2, -.1, .02, 0, .5, 'blancheS', .02); bx(x-.17, x+.17, -.36, 0, h+.02, h+.62, 'blanche', .04)
    def niche(x, z, h=1.75):
        ring(.95, 2.3, .14, -.16, .02, 'blanche', x, z, n=10); plate(arch(.95, 2.3, x=x, z=z), -.02, .0, 'blancheS'); bx(x-.5, x+.5, -.5, 0, z-.28, z, 'blanche', .04); statue(x, -.24, z, h, 'statue'); fronton(x, z+2.42, 1.15, .28, p=.3)
    def pil(x, z0, z1, d=.34, e=.26):
        bx(x-e, x+e, -d, 0, z0, z1, 'blanche', .03); bx(x-e-.07, x+e+.07, -d-.08, 0, z0, z0+.3, 'blanche', .03); lathe(x, -d-.02, z0+.3, [(.2, 0), (.17, .1), (.17, (z1-z0)*.45), (.15, z1-z0-.75), (.19, z1-z0-.66), (.25, z1-z0-.42)], 'blanche', 16); bx(x-e-.1, x+e+.1, -d-.2, 0, z1-.14, z1, 'blanche', .03)
    def lucarne(x, z, w=1.15, h=1.9, y=-.35):
        with G.at(0, y, 0): bx(x-w/2-.28, x+w/2+.28, 0, 1.6, z, z+h+.35, 'blanche', .03); croisee(x, z+.3, w*.8, h-.4, RR.random() < .75, True, nz=3); fronton(x, z+h+.3, w+.75, .55, rond=RR.random() < .5, p=.3); [lathe(x+q*(w/2+.32), -.05, z+h+.45, [(.1, 0), (.06, .1), (.12, .25), (0, .55)], 'blanche', 10) for q in (-1, 1)]
    def crete(x0, x1, y, z):
        line((x0, y, z+.05), (x1, y, z+.05), .06, 'dorT', 6)
        for x in np.arange(x0, x1+.01, .42): lathe(x, y, z+.05, [(.03, 0), (.02, .2), (.06, .28), (0, .46)], 'dorT', 7)
    def corps(w, n, d=9, toit=4.6, lits=.62, y=0, niches=True, cren=True):
        """un corps de bâtiment : arcades, étage noble à statues, corniche à balustrade, comble d'ardoise à lucarnes et crête dorée"""
        p = w/n
        with G.at(0, y, 0):
            bx(-w/2, w/2, .02, d, 0, H2, 'blanche', .02); bx(-w/2, w/2, -.2, .03, 0, .45, 'blancheS', .03); [bx(-w/2, w/2, -.045, .03, .5+k*.46, .5+k*.46+.42, 'blanche', .03) for k in range(10)]
            for i in range(n): x = -w/2+p*(i+.5); arcade(x, RR.random() < lits); croisee(x, 6.35, 1.45, 3.1, RR.random() < lits+.1, True, nz=5); fronton(x, 9.75, 2.0, .42, rond=i % 2 == 1); balustre([(x-.85, -.42, 5.72), (x+.85, -.42, 5.72)], .5, 'blanche', .22)
            for i in range(n+1): x = min(max(-w/2+p*i, -w/2+.3), w/2-.3); pil(x, 5.72, H2-.3); pil(x, .45, H1-.05)
            if niches: [niche(-w/2+p*i+.62*(1 if i == 0 else -1 if i == n else 0), 6.5) if False else statue(min(max(-w/2+p*i, -w/2+.3), w/2-.3), -.62, 5.75, 1.5, 'statue', rz=0) for i in range(n+1)]
            bx(-w/2-.1, w/2+.1, -.5, .05, H1, H1+.26, 'blanche', .03); bx(-w/2-.15, w/2+.15, -.72, .05, H1+.26, H1+.48, 'blanche', .03); corn_e(-w/2, w/2, H2-.2, .74)
            zb = H2+.56; balustre([(-w/2, -.45, zb), (w/2, -.45, zb)], .72, 'blanche', .3); z = zb+.1; e = 1.7
            tiled((-w/2, .1, z), (w/2, .1, z), (w/2-e*.55, 1.9, z+toit), (-w/2+e*.55, 1.9, z+toit), 'slate', .46, .38); tiled((w/2, .1, z), (w/2, d, z), (w/2-e*.55, d-1.9, z+toit), (w/2-e*.55, 1.9, z+toit), 'slate', .46, .38); tiled((-w/2, d, z), (-w/2, .1, z), (-w/2+e*.55, 1.9, z+toit), (-w/2+e*.55, d-1.9, z+toit), 'slate', .46, .38); bx(-w/2+e*.5, w/2-e*.5, 1.85, d-1.8, z+toit-.1, z+toit+.12, 'plomb', .04); crete(-w/2+e*.6, w/2-e*.6, 1.95, z+toit+.1)
            for i in range(n): lucarne(-w/2+p*(i+.5), zb+.05)
            return z+toit
    # les galeries, les pavillons d'angle
    for s_ in (-1, 1):
        with G.at(s_*13.2, YF, 0):
            corps(9.8, 4, 9, 3.9)
            for x in (-2.45, 2.45): bx(x-.55, x+.55, 2.4, 3.5, H2+3.6, H2+7.0, 'blanche', .03); bx(x-.66, x+.66, 2.3, 3.6, H2+7.0, H2+7.25, 'blanche', .03); [lathe(x+q*.3, 2.95, H2+7.25, [(.14, 0), (.11, .45), (.14, .5)], 'tile', 12) for q in (-1, 0, 1)]
        with G.at(s_*21.6, YF-1.0, 0): corps(7.2, 2, 10, 6.6); [lathe(q*2.3, 2.0, H2+7.3, [(.12, 0), (.07, .3), (.16, .5), (.05, .8), (0, 1.7)], 'dorT', 12) for q in (-1, 1)]
    # le pavillon central : les trois portes, la salle des fêtes, l'horloge, la Ville de Paris, le campanile
    with G.at(0, YF-1.3, 0):
        W = 16.4; H3 = 14.6; bx(-W/2, W/2, .02, 11, 0, H3, 'blanche', .02); bx(-W/2, W/2, -.24, .03, 0, .45, 'blancheS', .03); [bx(-W/2, W/2, -.05, .03, .5+k*.46, .5+k*.46+.42, 'blanche', .03) for k in range(10)]
        X5 = (-6.3, -3.2, 0, 3.2, 6.3)
        for i, x in enumerate(X5):
            if i in (1, 2, 3):
                w = 2.0 if i == 2 else 1.8; ring(w, 4.3, .3, -.36, .02, 'blanche', x, 0, n=14); plate(arch(w, 4.3, n=14, x=x), -.06, -.03, 'win'); bx(x-w/2, x+w/2, -.2, -.05, 2.7, 2.84, 'chene', .02)
                [(bx(x+min(q*.02, q*w/2), x+max(q*.02, q*w/2), -.16, -.05, 0, 2.7, 'chene', .02), bx(x+min(q*.14, q*(w/2-.12)), x+max(q*.14, q*(w/2-.12)), -.2, -.14, .2, 1.1, 'cheneC', .02), bx(x+min(q*.14, q*(w/2-.12)), x+max(q*.14, q*(w/2-.12)), -.19, -.14, 1.3, 2.5, 'win' if i == 2 else 'cheneC', .02), ball(x+q*.1, -.24, 1.2, .035, 'laiton')) for q in (-1, 1)]; [line((x, -.1, 2.84), (x+w/2*.95*math.cos(t), -.1, 3.3+w/2*.95*math.sin(t)), .02, 'iron', 5) for t in np.linspace(.2, pi-.2, 7)]
            else: arcade(x, True, 1.8, 4.1)
            croisee(x, 6.5, 1.7, 3.5, True, True, nz=5); fronton(x, 10.25, 2.35, .5, rond=i % 2 == 0); balustre([(x-1.0, -.55, 5.72), (x+1.0, -.55, 5.72)], .55, 'blanche', .22); croisee(x, 12.05, 1.3, 1.75, RR.random() < .8, False, nz=3)
        for x in (-7.85, -4.75, -1.6, 1.6, 4.75, 7.85): pil(x, .45, H1-.05, .5, .3); pil(x, 5.72, H2-.05, .5, .3); pil(x, 11.75, H3-.25, .4, .26); statue(x, -.86, 5.75, 1.7, 'statue')
        bx(-W/2-.1, W/2+.1, -.8, .05, H1, H1+.26, 'blanche', .03); bx(-W/2-.15, W/2+.15, -1.0, .05, H1+.26, H1+.48, 'blanche', .03); corn_e(-W/2, W/2, H2-.05, .8); corn_e(-W/2, W/2, H3-.2, .8)
        bx(-2.9, 2.9, -1.12, -.98, H1-.1, H1+.54, 'marbreN', .01); bx(-3.0, 3.0, -1.1, -.98, H1-.18, H1+.62, 'dorT', .01); text('HÔTEL DE VILLE', 0, -1.15, H1+.22, .46, 'horl')
        zb = H3+.54; [balustre([(a, -.5, zb), (c_, -.5, zb)], .7, 'blanche', .3) for a, c_ in ((-W/2, -3.4), (3.4, W/2))]; [statue(x, -.45, zb+.75, 1.8, 'statue') for x in (-7.85, -5.6, 5.6, 7.85)]
        # le comble
        z = zb; T_ = 5.6; tiled((-W/2, .2, z), (W/2, .2, z), (W/2-1.3, 2.6, z+T_), (-W/2+1.3, 2.6, z+T_), 'slate', .46, .38); tiled((W/2, .2, z), (W/2, 11, z), (W/2-1.3, 8.6, z+T_), (W/2-1.3, 2.6, z+T_), 'slate', .46, .38); tiled((-W/2, 11, z), (-W/2, .2, z), (-W/2+1.3, 2.6, z+T_), (-W/2+1.3, 8.6, z+T_), 'slate', .46, .38); bx(-W/2+1.2, W/2-1.2, 2.5, 8.6, z+T_-.1, z+T_+.14, 'plomb', .04); crete(-W/2+1.4, W/2-1.4, 2.6, z+T_+.1); [lucarne(x, zb+.05, 1.25, 2.1) for x in (-5.4, 5.4)]
        # l'horloge monumentale et ses figures
        bx(-3.0, 3.0, -.7, 1.6, zb-.1, zb+.7, 'blanche', .04); bx(-1.75, 1.75, -.5, 1.8, zb+.7, zb+4.0, 'blanche', .04); [(bx(q*2.1-.3, q*2.1+.3, -.62, .6, zb+.7, zb+3.7, 'blanche', .04), lathe(q*2.1, -.66, zb+.75, [(.17, 0), (.15, 1.2), (.14, 2.4), (.22, 2.8)], 'blanche', 14)) for q in (-1, 1)]
        with G.at(0, -.52, 0): fronton(0, zb+4.0, 5.0, 1.15, rond=True, p=.5); blason(0, zb+4.62, .8, y=-.36)
        with G.at(0, -.52, zb+2.3, rx=pi/2): lathe(0, 0, 0, [(1.35, 0), (1.4, .12), (1.22, .2), (1.16, .1)], 'dorT', 48, cap=False); lathe(0, 0, .05, [(0, 0), (1.18, 0)], 'horl', 48)
        for k in range(12): a = k*pi/6; box(.98*math.sin(a), -.6, zb+2.3+.98*math.cos(a), .07, .02, .2 if k % 3 == 0 else .12, 'black', 0, ry=a)
        for a, L_, w in ((2*pi*(9.66/12), .62, .09), (2*pi*(40/60), .95, .06)): box(.42*L_*math.sin(a), -.62, zb+2.3+.42*L_*math.cos(a), w, .02, L_, 'black', 0, ry=a)
        ball(0, -.63, zb+2.3, .07, 'dorT'); [SV.statue(q*2.75, -.55, zb+.7, 1.9, 'statue') for q in (-1, 1)]
        # le campanile
        zc = z+T_; bx(-1.9, 1.9, 3.7, 7.5, zc, zc+.8, 'plomb', .05)
        with G.at(0, 5.6, zc+.8):
            for k in range(8): a = k*pi/4+pi/8; lathe(1.45*math.cos(a), 1.45*math.sin(a), 0, [(.24, 0), (.18, .2), (.16, 1.8), (.24, 2.1)], 'blanche', 12)
            lathe(0, 0, 0, [(1.7, 0), (1.75, .2), (1.6, .25)], 'blanche', 8, smooth=False); lathe(0, 0, 0, [(1.0, 0), (1.0, 2.1)], 'win', 8, smooth=False); lathe(0, 0, 2.1, [(1.85, 0), (1.95, .25), (1.7, .35), (1.5, .9), (1.15, 1.5), (.75, 1.9), (.7, 2.0)], 'plomb', 8, smooth=False); [lathe(.62*math.cos(k*pi/3), .62*math.sin(k*pi/3), 4.05, [(.1, 0), (.07, .1), (.07, .9), (.1, 1.0)], 'blanche', 8) for k in range(6)]; lathe(0, 0, 5.05, [(.82, 0), (.8, .12), (.55, .5), (.3, 1.2), (.1, 2.0), (.05, 2.8)], 'plomb', 8, smooth=False); ball(0, 0, 7.95, .14, 'dorT'); lathe(0, 0, 8.0, [(.04, 0), (.02, 1.4)], 'dorT', 8); plate([(.03, 8.9), (.7, 8.75), (.55, 9.05), (.7, 9.3), (.03, 9.2)], -.015, .015, 'dorT'); lamp_light(0, -1.9, 1.0, None, 260, (1, .7, .4), .2)
        for k in range(3): bx(-5.4+k*.35, 5.4-k*.35, -2.3+k*.42, 0, k*.12, (k+1)*.12, 'stone', .03)
        [applique_g(x, 3.3, -.86, 170) for x in (-4.75, -1.6, 1.6, 4.75)]
    for s_ in (-1, 1): [applique_g(0, 0, 0, 0) if False else None]
    pied([(x, YF-2.6, .3) for x in (-23, -20, -16, -12.5, -9.6, 9.6, 12.5, 16, 20, 23)], 190); pied([(x, YF-3.4, .3) for x in (-6.6, -3.2, 3.2, 6.6)], 170); pied([(x, YF-2.4, H2+1.2) for x in (-6, 6)], 120); pied([(0, YF-3.6, H3+2.2), (-2.2, YF-3.2, H3+1.0), (2.2, YF-3.2, H3+1.0)], 110)
    ville_fond(36, 80, 30)
    for sg in (-1, 1):
        for (a, c_, y0, y1, h) in ((37.0, 47.0, -12.0, 1.0, 12.5), (37.0, 48.0, 4.0, 18.0, 14.5), (29.5, 42.0, 24.0, 36.0, 15.0), (46.0, 60.0, 22.0, 36.0, 13.0)): x0, x1 = (a, c_) if sg > 0 else (-c_, -a); ilot(x0, x1, y0, y1, h, RR.choice(['lime', 'plasterA', 'plasterD']))
        for y in (-10.5, -3, 12): lamppost(sg*33.5, y, 0, 3.4, None, 330)
        tree(sg*30.5, 5.5, 0, 6.8, 2.4, 'leafA', 6000, 90+sg)
    # le parvis : candélabres, bancs, kiosque, colonne d'affiches, arbres, et les trois boîtes du préfet
    lampadaires([(-7.4, -6.2), (7.4, -6.2), (-7.4, -14.4), (7.4, -14.4), (-7.4, 4.6), (7.4, 4.6), (-15.6, -1.6), (15.6, -1.6), (-15.6, 6.6), (15.6, 6.6), (-16, -11.6), (16, -11.6)])
    for s_ in (-1, 1):
        for y in (-7.0, 2.6): tree(s_*20.2, y, 0, 6.2, 2.2, 'leafA', 6000, int(60+y+s_*4)); S['block'].append((s_*20.2, y, .6))
        bench(s_*10.8, -3.6, vers=(s_*10.8, -20)); bench(s_*10.8, 5.6, vers=(s_*10.8, -20))
    kiosque(-12.0, -9.4); morris(12.0, -9.0)
    M('zincP', '#8a949c', '#5e6870', scale=2, bump=.2, var=.2, rough=.4, metal=.55)
    for k, (x, m) in enumerate(((11.2, 'woodG'), (12.05, 'woodB'), (12.9, 'woodR'))):
        lathe(x, 8.6, 0, [(.3, 0), (.36, .7), (.38, .74), (.36, .78)], 'zincP', 24); [lathe(x, 8.6, z_, [(.325+.05*z_, 0), (.345+.05*z_, .03), (.325+.05*z_, .06)], m, 24, cap=False) for z_ in (.14, .5)]; lathe(x, 8.6, .78, [(.39, 0), (.36, .06), (.12, .13), (0, .14)], 'zincP', 24); tube([(x-.09, 8.6, .9), (x-.07, 8.6, 1.0), (x+.07, 8.6, 1.0), (x+.09, 8.6, .9)], .014, 'iron', 6); bx(x-.16, x+.16, 8.19, 8.21, .3, .48, 'paper', .003)
    S['block'] += [(11.2, 8.6, .4), (12.05, 8.6, .4), (12.9, 8.6, .4)]; S['pts']['boites'] = [12.05, 8.0, 0]
    S['walk'] += [[(-19, -15, 0), (19, -15, 0), (19, 9.6, 0), (-19, 9.6, 0)]]
    S['pts'].update(start=[0, -12, 0], porte=[0, 8.6, 0])
    go('hdv_f', dict(pos=(0, -38.0, 15.0), look=(0, 4.0, 8.9), fov=44), ['L0', 'L1', 'L2'], fog=('#4a4c80', 40, 140, .5))
