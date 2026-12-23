from riche import *; from mon import *; from far import *; import nd as ND
from nuit89 import *
# la traversée du soir sur la Seine : la barque remonte le fleuve de gauche à droite, sous un pont de pierre,
# entre les quais éclairés ; au loin, la tour de Monsieur Eiffel à gauche, Notre-Dame à droite
reset(131); std(); lampmat(); S = G.sem
sky('#2a3c86', '#b07aa0', '#ffb07a', sun=(-.2, .9, .08), sunE=4.0, suncol=(1, .55, .3), strength=.62, clouds=('#ffb8a0', .9), cscale=1.7, hor=.15, stars=1)
arealight(0, -20, 16, 16, 500, (.62, .64, 1), (0, 6, 0))
Water('waterS', '#14304a', .035, 1.0, .45); ZW = -.85
quad((-160, -3.0, ZW), (160, -3.0, ZW), (160, 200, ZW), (-160, 200, ZW), 'waterS')
# berge basse côté caméra : dalles, bordure, anneaux, réverbères, quelques arbres
paving(-60, 60, -14, -3.4, 0, 1.2, .75, 'stoneD'); bx(-62, 62, -16, -3.3, -1.6, -.11, 'joint'); boxes([(x, -3.55, -.08) for x in np.arange(-60, 60, 1.3)], (1.27, .8, .4), 'stone', .06)
with G.at(0, -3.4, 0): masonry(-60, 60, -2.2, -.26, 0, 'stoneD', .9, .42)
for x in (-36, -18, 14, 32): lamppost(x, -4.0, 0, 3.2, None, 520); S['block'].pop()
# rive d'en face : mur de quai, rangée d'arbres, réverbères, immeubles aux fenêtres allumées, toits et ville
with G.at(0, 22, 0):
    masonry(-110, 110, ZW-.5, 4.2, 0, 'stoneD', 1.0, .46); bx(-110, 110, 0, 40, 4.0, 4.3, 'stone', .04)
    for x in np.arange(-100, 101, 1.6): bx(x-.7, x+.7, -.2, .2, 4.3, 5.1, 'stone', .03)
    for k, x in enumerate(np.arange(-96, 97, 7.0)): tree(x, 2.0, 4.3, 5.2, 2.1, 'leafA' if k % 2 else 'leaf', 3000, 500+k, ring_=False)
    for x in np.arange(-93, 94, 7.0): lamp_light(x, .9, 7.4, None, 260, (1, .64, .32))
    for k, x in enumerate(np.arange(-99, 100, 9)):
        with G.at(x, 7, 4.3): house(8.6, 6, 3+k % 3 % 2, ['lime', 'plasterD', 'plasterA'][k % 3], False, 'mansard', 'slate', 2.6, shut=None, dorm=3, jetty=0, balc=.6)
city(-130, 130, 40, 110, 4.3, 4.8, lambda x, y: 30 < x < 58 and y < 100, 41, .65, 1.25)
Glow('ferOr', '#e8862a', .9, .2, '#ffb050'); Glow('lumE', '#ffc060', 7, .2, '#ffe0a0')
eiffel(-36, 108, 4.3, 74, 'ferOr', 1.4, 'lumE'); lamp_light(-38, 100, 40, None, 2500, (1, .62, .26)); lamp_light(-38, 100, 12, None, 2500, (1, .62, .26))
with G.at(44, 78, 4.3, rz=-.25): ND.notre_dame(0, 0, .6)
# le pont de pierre à arches que la barque passe en dessous, avec ses réverbères
for BX in (-27, 25):
 with G.at(BX, 9.5, 0, rz=pi/2):
     for k in range(-1, 3): bx(k*9.5-1.1, k*9.5+1.1, -2.3, 2.3, ZW-.6, 3.0, 'stone', .05); lathe(k*9.5, -2.6, ZW-.5, [(1.1, 0), (1.1, 2.3), (.45, 3.0)], 'stone', 6); lathe(k*9.5, 2.6, ZW-.5, [(1.1, 0), (1.1, 2.3), (.45, 3.0)], 'stone', 6)
     for k in range(-1, 2):
         for q in (-2.3, 2.3): ring(7.3, 3.3, .42, q-.1, q+.1, 'stone', k*9.5+4.75, ZW+.3, n=14)
         bx(k*9.5+1.1, k*9.5+8.4, -2.2, 2.2, 2.95, 3.75, 'lime', .03)
     bx(-12, 25, -2.5, 2.5, 3.7, 4.05, 'stone', .04); boxes([(x, q, 4.45) for x in np.arange(-11.8, 25, .5) for q in (-2.35, 2.35)], (.16, .16, .8), 'stone', .03)
     for q in (-2.35, 2.35): bx(-12, 25, q-.14, q+.14, 4.8, 4.95, 'stone', .03)
     for k in range(-1, 3): lamppost(k*9.5, -2.35, 4.95, 2.4, None, 340); S['block'].pop()
# péniches amarrées le long du quai d'en face, une barque de pêcheur, des bouées
def hull(x, y, L, W, H, mat, rz=0, z=ZW-.25):
    with G.at(x, y, z, rz):
        n = 24; m = 7; V = []
        for i in range(n+1):
            t = -1+2*i/n; w = W*(1-abs(t)**3.2)+.06; sh = H+.5*abs(t)**3
            for j in range(m): a = j/(m-1)*pi; V.append((t*L, -math.cos(a)*w, sh-math.sin(a)**.6*sh*.98))
        F = np.array([[i*m+j, (i+1)*m+j, (i+1)*m+j+1, i*m+j+1] for i in range(n) for j in range(m-1)]); G.add(V, [F], mat)
        bx(-L*.8, L*.8, -W*.85, W*.85, H*.7, H*.78, 'woodL', .02)
        for s in (0, m-1): tube([V[i*m+s] for i in range(n+1)], .07, 'woodL', 6)
for x, c in ((-30, 'woodB'), (-18, 'woodG'), (24, 'woodR'), (38, 'woodB')):
    hull(x, 19.6, 5.4, 1.4, 1.4, c)
    with G.at(x+1.6, 19.6, ZW+.9):
        bx(-1.8, 1.4, -1.0, 1.0, 0, 1.3, 'woodR', .04); bx(-2.0, 1.6, -1.15, 1.15, 1.3, 1.42, 'woodL', .03)
        with G.at(0, -1.0, 0): [window(q, .45, .5, .55, True, 'woodL', nz=2, sill=False) for q in (-1.2, .2)]
hull(-12, -1.4, 1.9, .62, .75, 'woodG', .1, ZW-.1); hull(17, -1.6, 1.7, .6, .7, 'woodB', -.08, ZW-.1)
S['walk'] += [[(-40, -2.6, 0), (40, -2.6, 0), (40, 18, 0), (-40, 18, 0)]]
S['pts'].update(start=[-34, 6, ZW], fin=[34, 6, ZW], pont0=[-27, 9.5, 0], pont1=[25, 9.5, 0])
go('seine', dict(pos=(0, -12, 4.6), look=(0, 16, 5.0), fov=68), fog=('#5a5a92', 46, 200, .55, 0))
