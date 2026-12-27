# Pièces du niveau « la nuit des toits » : vues de loin (presque sans perspective), détourées, à assembler dans le jeu
import re, os, sys
src = open('/home/claude/sr/toits.py').read(); QUI = sys.argv[1]; sys.argv[1] = 'large'
exec(src[:src.index('# ------------------------------------------------ le toit où')])     # matières, lumière, zinc(), souche(), lucarne(), immeuble()
_kit.arealight(-9, -15, 24, 14, 5200, (.5, .62, 1), (0, 3, 0)); _kit.arealight(-4, 14, 26, 14, 5200, (.55, .68, 1), (0, 3, 0))
TILT = math.radians(13)
def vue(cx, cz, wm): h = wm*9/16; d = 160; return dict(pos=(cx, 2.5-d*math.cos(TILT), cz+d*math.sin(TILT)), look=(cx, 2.5, cz), fov=2*math.degrees(math.atan(h/2/d)))
def tabatiere(x, y, z): bx(x-.5, x+.5, y-.42, y+.42, z, z+.16, 'zinc', .03); bx(x-.4, x+.4, y-.32, y+.32, z+.15, z+.175, 'win', 0); [bx(x+q-.015, x+q+.015, y-.33, y+.33, z+.17, z+.2, 'zinc', 0) for q in (-.13, .13)]; lamp_light(x, y, z+.7, None, 26, (1, .66, .32), .25)
if QUI == 'long':      # un long toit de zinc (14 m)
    immeuble(-7, 7, 0, 6.2, 0, 1, 6, (), lit=.6); souche(-4.6, 4.7, .2, 1.9, 1.7, .66, 6); souche(4.3, 4.7, .2, 1.5, 2.1, .66, 5); tabatiere(-1.6, 1.5, .1); antenne_girouette(1.6, 4.2, .3); CAM_ = vue(0, .1, 16)
elif QUI == 'duo':     # un toit court (5 m) et un toit d'ardoise en pente (8 m, descend de 2,4 m)
    immeuble(-7.6, -2.4, 0, 6.2, 0, 1, 2, (.3,), 'plasterA', lit=.7)
    a, b, za, zb = 0.0, 7.6, 1.5, -.9
    bx(a, b, .3, 6.0, -5.2, -1.5, 'plasterC', .04); bx(a-.16, b+.16, .1, 6.2, -1.62, -1.42, 'lime', .03)
    prism = [(a, za), (b, zb), (b, -1.45), (a, -1.45)]
    G.add([(x, .35, z) for x, z in prism]+[(x, 5.8, z) for x, z in prism], [np.array([[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [0, 4, 7, 3]])], 'plasterC')
    tiled((b+.12, .2, zb+.0), (b+.12, 6.0, zb+.0), (a-.05, 6.0, za+.06), (a-.05, .2, za+.06), 'slate', .30, .27)
    tube([(a-.05, .2, za+.05), (b+.12, .2, zb+.03)], .06, T, 6); line((a-.05, .2, za+.1), (a-.05, 6.0, za+.1), .07, T); souche(2.0, 5.2, .5, 1.6, 1.9, .62, 5)
    for x in (1.4, 5.6):
        with G.at(x, .3, 0): window(0, -4.4, .85, 1.75, True, frame='lime', balcony=True, shut=None)
    CAM_ = vue(0, .1, 16)
elif QUI == 'objets':  # obstacles et grandes cheminées, posés sur un sol invisible
    souche(-6.2, 2.5, 0, 1.0, .42, .6, 3); souche(-3.4, 2.5, 0, 1.7, 1.9, .7, 6); souche(-.6, 2.5, 0, 1.3, 2.4, .7, 4)
    bx(1.5, 2.9, 2.1, 2.9, 0, .75, 'plasterD', .03); [bx(1.5+.10+i*.33, 1.5+.30+i*.33, 2.07, 2.1, .22, .52, 'joint', 0) for i in range(4)]; plate([(1.35, .75), (3.05, .75), (2.2, 1.2)], 2.0, 3.0, 'slate')      # le pigeonnier
    souche(4.9, 2.5, 0, 1.5, 1.7, .7, 5); antenne_girouette(6.9, 2.5, 0); CAM_ = vue(0, .3, 16)
elif QUI == 'milieu':  # la rangée de derrière, qui se répète
    x = -13.5
    for w, z in ((8.2, -.4), (6.4, .5), (11.8, -.9)): immeuble(x, x+w, 0, 6.2, z, 1, max(1, int(w/2.6)), (.16, .82) if w > 7 else (.7,), R.choice(['plasterA', 'plasterB', 'plasterC', 'plasterD']), .5); x += w+.3
    CAM_ = vue(0, .3, 28)
go('tj_'+QUI, CAM_, (), fog=('#3c4688', 9e4, 9.9e4, 0, 0) if QUI != 'milieu' else ('#3c4688', 100, 240, .3, 0), sem=False)
