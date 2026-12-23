# La basilique du Sacré-Cœur, sur le modèle de la vraie : porche à trois arcades, deux statues équestres de bronze,
# deux petits dômes d'angle sur tours carrées, grand dôme ovoïde sur haut tambour à colonnade, dômes arrière,
# campanile ; pierre de Château-Landon très blanche. Façade face à -Y, base à y=0, au niveau z=0 local.
from riche import *
from mon import *

def _mats():
    M('travertin', '#f4efe6', '#d9cfc0', scale=.8, bump=.22, var=.06, dirt=('#b8aa98', .5, .25))
    M('travertinS', '#e2d8c8', '#c4b6a2', scale=1.2, bump=.3, var=.08)
    M('bronzeV', '#4e7a64', '#2c4a3a', metal=.6, rough=.4, scale=2, bump=.15, var=.1)
    M('ombreSC', '#2a2420', '#16120e', scale=3, bump=.1, var=.05)

def _dome(x, y, z, r, drum, k=1.0, cols=14, lantern=True):
    """dôme romano-byzantin : tambour à colonnettes et baies, calotte ovoïde à côtes, lanterne à colonnettes, croix"""
    cyl(x, y, z, r, drum, 'travertin', 32)
    for q in range(cols):
        a = q*2*pi/cols; col(x+(r+.06)*math.cos(a), y+(r+.06)*math.sin(a), z+.25, r*.055, drum-.55, 'travertin', 8)
        a2 = (q+.5)*2*pi/cols; box(x+(r+.01)*math.cos(a2), y+(r+.01)*math.sin(a2), z+drum*.5, .04, r*.24, drum*.52, 'ombreSC', 0, rz=a2)
    lathe(x, y, z+drum-.3, [(r*1.12, 0), (r*1.12, .3), (r*1.04, .38)], 'travertinS', 32)
    P = [(r*1.02, 0), (r*1.04, r*.45*k), (r*.98, r*.95*k), (r*.84, r*1.4*k), (r*.62, r*1.78*k), (r*.36, r*2.05*k), (r*.18, r*2.16*k)]
    lathe(x, y, z+drum, P, 'travertin', 32)
    for q in range(12):  # côtes de la calotte
        a = q*pi/6; tube([(x+p[0]*1.01*math.cos(a), y+p[0]*1.01*math.sin(a), z+drum+p[1]) for p in P], r*.025, 'travertinS', 5)
    if lantern:
        zt = z+drum+r*2.16*k
        cyl(x, y, zt, r*.2, r*.4, 'travertin', 16)
        for q in range(8): a = q*pi/4; col(x+r*.21*math.cos(a), y+r*.21*math.sin(a), zt, r*.025, r*.4, 'travertin', 6)
        lathe(x, y, zt+r*.4, [(r*.24, 0), (r*.22, r*.12), (r*.13, r*.3), (r*.04, r*.42), (r*.03, r*.6)], 'travertin', 16)
        line((x, y, zt+r*.58), (x, y, zt+r*.82), r*.018, 'travertinS', 4); line((x-r*.08, y, zt+r*.74), (x+r*.08, y, zt+r*.74), r*.016, 'travertinS', 4)

def _cavalier(x, y, z, s=1.0):
    """statue équestre de bronze (Jeanne d'Arc, Saint Louis) sur son socle"""
    with G.at(x, y, z, sc=s):
        m = 'bronzeV'
        ball(0, 0, 1.25, .48, m, (1.5, .75, .8)); ball(.62, 0, 1.38, .4, m, (.9, .8, .95)); ball(-.6, 0, 1.36, .44, m, (.95, .82, .95))
        tube([(.75, 0, 1.55), (1.0, 0, 1.95), (1.18, 0, 2.2)], [.3, .22, .16], m, 10); ball(1.3, 0, 2.18, .14, m, (1.4, .8, .9))
        for q in (-1, 1):
            tube([(-.7, q*.22, 1.2), (-.82, q*.22, .7), (-.76, q*.22, .1)], [.16, .1, .07], m, 8); tube([(.66, q*.22, 1.2), (.72, q*.22, .7), (.7, q*.22, .1)], [.14, .09, .07], m, 8)
        tube([(-1.0, 0, 1.45), (-1.25, 0, 1.0)], [.1, .03], m, 6)
        lathe(0, 0, 1.5, [(.2, 0), (.24, .35), (.18, .7), (.1, .78)], m, 10); ball(0, 0, 2.38, .14, m)
        tube([(.05, -.15, 2.1), (.45, -.2, 2.6), (.55, -.2, 3.1)], [.06, .05, .03], m, 6)

def basilique():
    _mats()
    W = 16.0
    # le porche : trois arcades sur colonnes jumelées, terrasse et balustrade
    with G.at(0, 0, 0):
        bx(-W/2+1.6, W/2-1.6, 0, 4.2, 0, 8.0, 'travertin', .05)
        for c in (-3.4, 0, 3.4):
            ring(2.5, 6.0, .32, -.2, .05, 'travertinS', c, 0, n=12); plate(arch(2.5, 6.0, x=c), 0, .3, 'ombreSC')
            plate(arch(1.8, 4.6, x=c), .28, .34, 'porteND' if 'porteND' in MATS else 'wood'); plate(arch(1.0, 1.2, x=c, z=3.3), .26, .3, 'win')
            for q in (-1, 1): col(c+q*1.48, -.35, 0, .17, 4.6, 'travertin', 10); col(c+q*1.82, -.35, 0, .17, 4.6, 'travertin', 10)
        bx(-W/2+1.4, W/2-1.4, -.55, .1, 7.6, 8.0, 'travertinS', .04); balustre([(-W/2+1.6, -.4, 8.0), (W/2-1.6, -.4, 8.0)], .7, 'travertin', .22)
        for s in (-1, 1):
            bx(s*4.0-.75, s*4.0+.75, -.5, .9, 8.0, 9.0, 'travertin', .04); _cavalier(s*4.0, .2, 9.0, 1.0)
        # au-dessus du porche : la façade du narthex, grande baie centrale, frise d'arcatures
        bx(-5.2, 5.2, 4.2, 6.0, 8.0, 14.2, 'travertin', .05)
        ring(3.4, 4.8, .3, 4.0, 4.3, 'travertinS', 0, 8.6, n=12); plate(arch(3.4, 4.8, x=0, z=8.6), 4.05, 4.15, 'win')
        for q in (-1.1, 0, 1.1): col(q, 4.0, 8.6, .09, 2.8, 'travertin', 8)
        for k in range(15): xx = -4.9+k*.7; ring(.45, .9, .07, 4.0, 4.2, 'travertinS', xx, 13.0, n=5)
        # tours d'angle carrées et leurs petits dômes
        for s in (-1, 1):
            x = s*(W/2-.9)
            bx(x-1.7, x+1.7, -.6, 4.4, 0, 10.6, 'travertin', .05)
            for zz in (3.4, 7.2): ring(.9, 2.4, .16, -.68, -.55, 'travertinS', x, zz, n=8); plate(arch(.9, 2.4, x=x, z=zz), -.62, -.58, 'ombreSC')
            bx(x-1.85, x+1.85, -.75, 4.55, 10.6, 11.0, 'travertinS', .04)
            _dome(x, 1.9, 11.0, 1.5, 1.6, 1.05, cols=10)
    # le grand dôme sur son tambour, les dômes arrière, le campanile
    bx(-6.8, 6.8, 6.0, 20, 0, 13.8, 'travertin', .06)
    with G.at(0, 13.0, 0):
        cyl(0, 0, 13.8, 6.6, 1.0, 'travertinS', 40)
        _dome(0, 0, 14.8, 5.4, 4.8, 1.0, cols=18)
        for s in (-1, 1): _dome(s*7.6, -2.0, 11.6, 1.9, 2.0, 1.0, cols=10); _dome(s*6.2, 5.6, 12.0, 2.1, 2.2, 1.0, cols=10)
    with G.at(0, 26, 0):
        bx(-2.4, 2.4, -2.4, 2.4, 0, 24, 'travertin', .08)
        for zz in (16.5, 20): ring(1.4, 2.8, .22, -2.6, -2.3, 'travertinS', 0, zz, n=8); plate(arch(1.4, 2.8, x=0, z=zz), -2.5, -2.4, 'ombreSC')
        _dome(0, 0, 24, 2.2, 2.4, 1.05, cols=10)
    # bas-côtés et absides
    for s in (-1, 1):
        x0, x1 = sorted((s*6.8, s*12.0)); bx(x0, x1, 4.4, 24, 0, 9.5, 'travertin', .06)
        for yy in (7.5, 11.5, 15.5, 19.5): ring(1.0, 3.2, .16, 0, 0, 'travertinS', s*12.05, 3.0, n=8) if False else None
