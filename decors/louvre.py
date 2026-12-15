from kit import *; from mon import *
reset(81); std(); lampmat(); S = G.sem
sky('#1c2a62', '#7a6aa4', '#f0a070', sun=(.6, .45, .5), sunE=1.6, suncol=(.66, .72, 1), strength=.6, clouds=('#d090a0', .8), cscale=1.5, hor=.16, stars=2)
arealight(-3, -16, 14, 14, 520, (.55, .62, 1), (0, 2, 0))
paving(-16, 16, -10, 8.3, 0, 1.3, .9, 'stone'); bx(-17, 17, -11, 8.5, -.4, -.11, 'joint')
with G.at(0, 9.2, 0): top = palais(34, 13, lit=.7)
with G.at(0, 8.4, 0):  # pavillon central
    z = palais(7.4, 3, h1=4.7, h2=4.4, d=6, roofh=4.6, lit=1, dorm=False); lathe(0, 3, z-.4, [(1.2, 0), (1.3, .3), (.5, .5), (.3, 1.6), (.1, 1.8), (0, 3)], 'zinc', 8)
    for q in (-2.2, 2.2): statue(q, -.2, 9.9, .8, 'lime', False)
    Glow('cad', '#fff0c0', 3, 0); plate([(.8*math.cos(a), 11.2+.8*math.sin(a)) for a in np.linspace(0, 2*pi, 25)[:-1]], -.42, -.3, 'stone'); plate([(.66*math.cos(a), 11.2+.66*math.sin(a)) for a in np.linspace(0, 2*pi, 25)[:-1]], -.46, -.42, 'cad')
for s in (-1, 1):
    with G.at(s*13.6, 1.2, 0, rz=s*-1.32): palais(18, 7, lit=.6)
# pyramide de verre
Glow('pyr', '#ffb86a', .38, .7, '#ffd9a0'); PX, PY, PB, PH = 0, 1.6, 2.5, 3.5
ap = (PX, PY, PH); C4 = [(PX-PB, PY-PB, .12), (PX+PB, PY-PB, .12), (PX+PB, PY+PB, .12), (PX-PB, PY+PB, .12)]
bx(PX-PB-.3, PX+PB+.3, PY-PB-.3, PY+PB+.3, 0, .12, 'stoneD', .04)
for i in range(4):
    a, b = np.array(C4[i]), np.array(C4[(i+1) % 4]); G.add([a, b, ap], [np.array([[0, 1, 2]])], 'pyr'); line(a, ap, .045, 'brass', 6); line(a, b, .05, 'brass', 6)
    for k in range(1, 7):
        t = k/7; line(a+(np.array(ap)-a)*t, b+(np.array(ap)-b)*t, .018, 'brass', 4); p = a+(b-a)*t; line(p, p+(np.array(ap)-p)*(1-abs(2*t-1))*.999 if False else np.array(ap), .012, 'brass', 4)
S['block'] += [(PX, PY, 2.9), (PX-1.9, PY-1.9, 1.2), (PX+1.9, PY-1.9, 1.2)]; S['pts']['pyramide'] = [PX, PY, 2]
bassin(-5.6, -1.6, 1.5); bassin(5.6, -1.6, 1.5)
lamppost(-3.9, 4.6, 0, 3.2, 'L0', 560); lamppost(3.9, 4.6, 0, 3.2, 'L1', 560); lamppost(5.4, -5.2, 0, 3.2, 'L2', 560)
for x in (-8.6, 8.6):
    for y in (-6, 4.8): potplant(x*(.86 if y > 0 else 1), y, 0, .36, 'leaf', None, 1.1); S['block'].append((x*(.86 if y > 0 else 1), y, .55))
bench(-3.4, -5.6, .2); bench(-7.4, 2.2, 1.2)
S['walk'] += [[(-6.6, -8.4, 0), (6.6, -8.4, 0), (8.2, -2, 0), (-8.2, -2, 0)], [(-8.2, -2, 0), (8.2, -2, 0), (9.2, 7.2, 0), (-9.2, 7.2, 0)]]
S['pts'].update(start=[0, -6.6, 0]); S['exits'].update(sortie=[0, -9, 1])
go('louvre', dict(pos=(0, -21.5, 10.6), look=(0, 3.6, 3.3), fov=37), ['L0', 'L1', 'L2'], fog=('#8a7aa8', 34, 100, .5, 0))
