# le monument à Gambetta et les statues du Louvre (exécuté dans l'espace de la scène, y0 = décalage de la cour)
import mon as _mon
_st = [0]
def _statue(x, y, z, s=1, mat='brass', wings=True): _st[0] += 1; sculpture('ange_p' if wings else ('vierge_p', 'apotre_p', 'saintlouis_p', 'eveque_p')[_st[0] % 4] if s > .6 else ('ville_p', 'ville2_p')[_st[0] % 2], x, y, z, mat, s*1.12)
_mon.statue = _statue; _mon.pyramide = _mon.pyramidion = _mon.bassin_tri = lambda *a, **k: None
# ---- 1889 : le monument à Léon Gambetta, inauguré l'été précédent (d'après la photo de Germain)
pierre('pierreG_', '#e8dfcc', '#c4b69c', '#f2ead8', '#fbf6ea', '#7e725e', var=.07, sc=1.5, mq=.05); M('bronzeG', '#3c4a3c', '#1c241e', metal=.8, rough=.34, scale=2.4, bump=.2, var=.25); M('gravG', '#5a4c38', '#40352a', rough=.8)
def carre(z0, z1, a0, a1, mat='pierreG_', n=1):   # tronc carré évasé
    V = [(sx*a, sy*a, z) for z, a in ((z0, a0), (z1, a1)) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; G.add(V, [np.array([[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7], [3, 2, 1, 0]])], mat)
def dalle(a, z0, z1, b=.03): bx(-a, a, -a, a, z0, z1, 'pierreG_', b)
def octo(z, prof): lathe(0, 0, z, prof, 'pierreG_', 8, False)
with G.at(0, y0+2.3, 0, sc=.92):
    dalle(3.0, 0, .14); dalle(2.75, .14, .28)
    with G.at(0, 0, 0, rz=pi/8): octo(.28, [(2.72, 0), (2.72, .3), (2.55, .36), (2.3, .5), (2.08, .74), (1.98, 1.0), (2.02, 1.14), (2.2, 1.24), (2.2, 1.36), (2.05, 1.42)])
    dalle(1.62, 1.66, 1.98); dalle(1.7, 1.98, 2.08); dalle(1.3, 2.08, 3.0); [bx(-1.05, 1.05, -1.33, -1.29, 2.24, 2.86, 'pierreG_', .02)]; dalle(1.42, 3.0, 3.1); dalle(1.52, 3.1, 3.22); dalle(1.2, 3.22, 3.42)
    carre(3.42, 8.5, 1.02, .66); [bx(q*(.98-.36*t)-.03, q*(.98-.36*t)+.03, -1.04+.36*t, -1.0+.36*t, 3.42+5.08*t, 3.42+5.08*(t+.05), 'pierreG_', 0) for q in (-1, 1) for t in np.arange(0, 1, .05)]
    # le grand cartouche aux guirlandes, la corniche à modillons
    dalle(.74, 8.42, 8.56); dalle(.68, 8.56, 9.15); dalle(.8, 9.15, 9.25); [box(-.72+k*.18, -.86, 9.31, .09, .14, .1, 'pierreG_', .01) for k in range(9)]; dalle(.98, 9.36, 9.46); dalle(1.08, 9.46, 9.6); dalle(.72, 9.6, 9.82)
    for q in (-1, 1): [ball(q*(.62-.13*k), -.74, 8.62-.17*math.sin(k*pi/5), .085, 'pierreG_') for k in range(5)]; ball(q*.72, -.72, 8.85, .15, 'pierreG_', (1, .7, 1.2))
    bx(-.42, .42, -.76, -.66, 8.7, 8.98, 'pierreG_', .03); text('ÉGALITÉ', 0, -.78, 8.79, .16, 'gravG')
    pente = math.atan2(.36, 5.08)
    for t, z, h in (('19 AVRIL 1870', 8.02, .17), ('À LA JEUNESSE', 7.72, .15), ('DES ÉCOLES', 7.46, .15), ('À LÉON', 6.82, .24), ('GAMBETTA', 6.42, .3), ('LA PATRIE', 5.92, .19), ('ET LA', 5.62, .15), ('RÉPUBLIQUE', 5.32, .19)): text(t, 0, -(1.02-.36*(z-3.42)/5.08)-.03, z, h, 'gravG', rx=pi/2-pente)
    text('LÉON GAMBETTA', 0, -1.345, 2.46, .27, 'gravG')
    sculpture('lionaile', 0, 0, 9.8, 'bronzeG', .86); sculpture('gambetta', 0, -1.1, 3.4, 'pierreG_', .78)
    for x_, y_, r_, k_ in ((-1.75, -1.5, .5, 1.0), (1.75, -1.5, -.5, 1.0), (0, -1.95, 0, .92)): sculpture('assise', x_, y_, 1.66, 'bronzeG', k_, r_)
    lamp_light(0, -5.2, 6.4, None, 260, (1, .74, .46), .8); lamp_light(-3.6, -3.4, 1.0, None, 90, (1, .68, .38), .3); lamp_light(3.6, -3.4, 1.0, None, 90, (1, .68, .38), .3)
