# la Bibliothèque nationale et l'Hôtel de Ville : livres, statues, blasons, mobilier de bureau
from hopital import *; import ens as E_; from mon import balustre, col as colonne
def mats_l():
    for n, a, b in (('lvR', '#8a2c22', '#5a1812'), ('lvB', '#7a4a26', '#4e2c14'), ('lvV', '#3c5a3a', '#223822'), ('lvO', '#c08a3c', '#8a5a20'), ('lvC', '#d8c69c', '#ac946a'), ('lvN', '#2e3a52', '#1a2234'), ('lvM', '#5c2630', '#38141c')): M(n, a, b, scale=3, bump=.08, var=.16, rough=.6)
    M('chene', '#8a5a30', '#5c3a1c', scale=5, bump=.18, var=.14, rough=.42); M('cheneC', '#a8763e', '#7c5228', scale=5, bump=.18, var=.12, rough=.42); M('cheneF', '#4a2c16', '#2e1a0c', scale=5, bump=.18, var=.12, rough=.42); M('acajou', '#6a3018', '#42190c', scale=5, bump=.12, var=.12, rough=.3)
    M('cuirV', '#1f4a36', '#123020', scale=4, bump=.2, var=.08, rough=.5); M('cuirB', '#5a3018', '#381c0c', scale=4, bump=.2, var=.08, rough=.45); M('moulure', '#f4ead2', '#d8c8a4', scale=3, bump=.08, var=.07, rough=.7); M('marbreN', '#3a3430', '#241e1a', scale=3, bump=.08, var=.2, rough=.25); M('marbreBl', '#efe8da', '#d2c8b6', scale=3, bump=.06, var=.12, rough=.25); M('statue', '#e9e2d2', '#c8bea8', scale=2, bump=.12, var=.08, rough=.5); M('bronzeD', '#6a5434', '#3a2c18', metal=.75, rough=.34, scale=2, bump=.12, var=.12)
    M('noyer', '#6a4428', '#432816', scale=4, bump=.12, var=.12, rough=.4); M('acajouF', '#3a170c', '#241008', scale=5, bump=.1, var=.1, rough=.3); M('fondN', '#241a14', '#140e0a', rough=.7)
    Glow('opaV', '#2fae72', 1.15, .25, '#7fe0a8'); Glow('flL', '#ffb64a', 14, .3, '#fff0c0')
LV = ('lvR', 'lvB', 'lvB', 'lvV', 'lvO', 'lvC', 'lvN', 'lvM', 'lvB')
def livres(x0, x1, z0, rang, dz, y=-.18, d=.24, w=(.055, .12), rr=None, plein=.96):
    """rangées de livres serrés, par séries de même reliure"""
    rr = rr or R; Q = {}
    for k in range(rang):
        x = x0; z = z0+k*dz
        while x < x1-.05:
            m = rr.choice(LV); n = rr.randint(3, 11); ww = rr.uniform(*w); h = dz*rr.uniform(.66, .86)
            for i in range(n):
                if x+ww > x1: break
                if rr.random() < plein: Q.setdefault(m, []).append((x+ww/2, y+rr.uniform(-.015, .015), z+h/2, ww-.006, h*(1+rr.uniform(-.02, .02))))
                x += ww
            x += .012
    for m, L in Q.items(): boxes([q[:3] for q in L], [(q[3], d, q[4]) for q in L], m, .006)
def rayonnage(x0, x1, z0, z1, rang, prof=.36, bois_='chene', pas=1.2, rr=None, y=0, plein=.96):
    """bibliothèque murale : fond, montants, tablettes, livres (local, -y vers la pièce)"""
    bx(x0, x1, y-.04, y, z0, z1, 'cheneF', .01); dz = (z1-z0)/rang; n = max(1, round((x1-x0)/pas))
    for k in range(rang+1): bx(x0, x1, y-prof, y, z0+k*dz-.03, z0+k*dz+.01, bois_, .008)
    for i in range(n+1): x = x0+(x1-x0)*i/n; bx(x-.035, x+.035, y-prof-.02, y, z0, z1, bois_, .01)
    for i in range(n): a = x0+(x1-x0)*i/n+.045; b = x0+(x1-x0)*(i+1)/n-.045; livres(a, b, z0+.01, rang, dz, y-prof*.52, prof*.72, rr=rr, plein=plein)
def lampe_v(x, y, z, name=None, E=26, s=1.):
    """lampe à huile de bureau : pied de laiton, flamme, abat-jour d'opaline verte"""
    lathe(x, y, z, [(.1*s, 0), (.11*s, .015*s), (.03*s, .05*s), (.022*s, .2*s), (.055*s, .24*s), (.06*s, .3*s), (.025*s, .34*s)], 'laiton', 16)
    with (G.grp(name) if name else D._nul()): lathe(x, y, z+.36*s, [(0, 0), (.018*s, .02*s), (.012*s, .06*s), (0, .1*s)], 'flL', 10); lathe(x, y, z+.42*s, [(.21*s, 0), (.2*s, .03*s), (.13*s, .12*s), (.05*s, .16*s)], 'opaV', 22, cap=False)
    lathe(x, y, z+.575*s, [(.052*s, 0), (.03*s, .02*s), (0, .03*s)], 'laiton', 12)
    if E: lamp_light(x, y, z+.4*s, name, E, (1, .72, .38), .08)
def ouvert(x, y, z, rz=0, s=1.):
    """un livre ouvert"""
    with G.at(x, y, z, rz=rz, sc=s): bx(-.21, .21, -.14, .14, 0, .012, 'lvR', .003); [bx(min(q*.01, q*.2), max(q*.01, q*.2), -.13, .13, .012, .035, 'paper', .012) for q in (-1, 1)]; [bx(q*.105-.07, q*.105+.07, -.1+k*.035, -.092+k*.035, .0352, .0362, 'cheneF', 0) for q in (-1, 1) for k in range(6)]
def pile(x, y, z, n, rr):
    for k in range(n): h = rr.uniform(.035, .06); box(x, y, z+h/2, rr.uniform(.24, .32), rr.uniform(.18, .22), h-.004, rr.choice(LV), .006, rz=rr.uniform(-.3, .3)); z += h
def chaise_c(x, y, rz=0, m='chene', cuir='cuirV'):
    """chaise de lecture à dossier arrondi"""
    with G.at(x, y, 0, rz=rz):
        bx(-.23, .23, -.23, .23, .41, .46, m, .02); bx(-.2, .2, -.2, .2, .455, .485, cuir, .02)
        for p, q in ((-.19, -.19), (.19, -.19), (-.19, .2), (.19, .2)): line((p, q, 0), (p, q, .42), .022, m, 7)
        tube([(-.21, .2, .44), (-.22, .25, .74), (-.12, .28, .93), (0, .285, .96), (.12, .28, .93), (.22, .25, .74), (.21, .2, .44)], .024, m, 8); G.add([(-.17, .235, .55), (.17, .235, .55), (.18, .25, .74), (.1, .272, .9), (-.1, .272, .9), (-.18, .25, .74)], [np.array([[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]])], cuir)
def statue(x, y, z, h=2., m='statue', rz=0, bras=1, tete='nue'):
    """figure drapée debout"""
    s = h/2.
    with G.at(x, y, z, rz=rz, sc=s):
        lathe(0, 0, 0, [(.3, 0), (.3, .06), (.27, .1)], m, 14); P = []
        for t in np.linspace(0, 1, 11):   # drapé plissé
            r = .25-.09*math.sin(pi*min(1, t*1.05)*.5)+.02*math.sin(t*9); P.append([((r+.018*math.sin(k*2*pi/28*7+t*3))*math.cos(k*2*pi/28)*1.05, (r+.018*math.sin(k*2*pi/28*7+t*3))*math.sin(k*2*pi/28)*.8, .08+t*1.12) for k in range(28)])
        V = [p for q in P for p in q]; G.add(V, [np.array([[a*28+b, a*28+(b+1) % 28, (a+1)*28+(b+1) % 28, (a+1)*28+b] for a in range(10) for b in range(28)])], m, True)
        blobs([(0, 0, 1.28), (0, -.01, 1.46), (0, 0, 1.12)], [(.4, .28, .42), (.46, .26, .2), (.34, .26, .3)], m); lathe(0, 0, 1.52, [(.07, 0), (.06, .12)], m, 12); ball(0, -.02, 1.76, .115, m, (.88, 1, 1.2)); ball(0, .03, 1.8, .12, m, (.98, .95, 1.05))
        if tete == 'couronne': [box(.12*math.cos(a), .12*math.sin(a), 1.93, .05, .05, .1, m, .01) for a in np.arange(8)*pi/4]
        for q in (-1, 1):
            up = bras == 2 and q > 0; E1 = (q*.27, -.04, 1.2) if not up else (q*.36, -.06, 1.52); H1 = (q*.16, -.26, 1.12) if not up else (q*.4, -.12, 1.95); tube([(q*.2, 0, 1.47), E1, H1], [.075, .058, .042], m, 9); ball(*H1, .05, m)
def blason(x, z, s=1., y=-.06):
    """les armes de Paris : la nef d'argent sur champ rouge, chef d'azur semé de lys, couronne murale"""
    with G.at(x, y, z, sc=s):
        P = [(-.4, .5), (.4, .5), (.4, -.05), (.3, -.32), (0, -.52), (-.3, -.32), (-.4, -.05)]; plate([(p*1.12, q*1.1) for p, q in P], -.05, 0, 'or_'); plate(P, -.075, -.04, 'lvR'); plate([(-.4, .5), (.4, .5), (.4, .22), (-.4, .22)], -.085, -.04, 'lvN'); [ball(p, -.09, .36, .035, 'or_', (.8, .4, 1.5)) for p in (-.27, -.09, .09, .27)]
        plate([(-.27, -.12), (.27, -.12), (.18, -.24), (-.18, -.24)], -.1, -.07, 'moulure'); line((0, -.09, -.14), (0, -.09, .16), .012, 'moulure', 5); plate([(.01, .15), (.2, -.08), (.01, -.08)], -.1, -.08, 'moulure'); plate([(-.01, .1), (-.17, -.08), (-.01, -.08)], -.1, -.08, 'moulure'); [tube([(-.33+k*.11, -.09, -.28+.02*(k % 2)), (-.28+k*.11, -.09, -.26-.02*(k % 2))], .01, 'moulure', 4) for k in range(2, 5)]
        bx(-.34, .34, -.1, 0, .6, .72, 'or_', .01); [bx(p-.055, p+.055, -.11, 0, .72, .86, 'or_', .01) for p in (-.27, -.09, .09, .27)]
def fauteuil(x, y, rz=0, m='acajou', cuir='cuirV'):
    """fauteuil de cuir capitonné"""
    with G.at(x, y, 0, rz=rz):
        blobs([(0, 0, .42)], [(.7, .68, .24)], cuir); blobs([(0, .28, .82), (-.36, .02, .62), (.36, .02, .62)], [(.74, .24, .72), (.2, .66, .26), (.2, .66, .26)], cuir); bx(-.36, .36, -.32, .32, .22, .34, m, .03); [lathe(p, q, 0, [(.02, 0), (.045, .08), (.035, .22)], m, 10) for p in (-.31, .31) for q in (-.28, .28)]; [ball(p, .155, .7+k*.17, .014, 'laiton') for k in range(3) for p in (-.22, -.07, .07, .22)]
def bureau_m(x, y, w=2.4, d=1.05, rz=0, m='acajou', dessus='cuirV'):
    """grand bureau ministre : deux caissons, tiroirs à boutons de laiton, dessus de cuir"""
    with G.at(x, y, 0, rz=rz):
        for q in (-1, 1):
            a, b = sorted((q*w/2, q*(w/2-.62))); bx(a, b, -d/2+.04, d/2-.04, .08, .72, m, .02); bx(a-.03, b+.03, -d/2, d/2, 0, .1, 'cheneF', .02)
            for k in range(3): bx(a+.05, b-.05, d/2-.05, d/2, .14+k*.2, .31+k*.2, m, .015); bx(a+.05, b-.05, -d/2, -d/2+.05, .14+k*.2, .31+k*.2, m, .015); ball((a+b)/2, d/2+.015, .225+k*.2, .022, 'laiton')
            bx(a+.03, b-.03, -d/2+.02, -d/2+.05, .12, .7, 'cheneF', .01); bx(a+.08, b-.08, -d/2, -d/2+.03, .18, .64, m, .015)
        bx(-w/2+.6, w/2-.6, -d/2+.06, -d/2+.1, .3, .72, m, .01); bx(-w/2+.75, w/2-.75, -d/2+.03, -d/2+.07, .38, .66, m, .015); bx(-w/2-.05, w/2+.05, -d/2-.05, d/2+.05, .72, .78, m, .02); bx(-w/2+.08, w/2-.08, -d/2+.08, d/2-.08, .775, .787, dessus, .003); bx(-w/2+.05, w/2-.05, -d/2+.05, d/2-.05, .772, .784, 'or_', .002)
        for q in (-1, 1): bx(q*w/2*.98-.02, q*w/2*.98+.02, -d/2-.055, -d/2+.0, .1, .72, 'or_', .008)
def globe_t(x, y, z=0, s=1.):
    """globe terrestre sur son pied"""
    'terreG' in MATS or (M('terreG', '#c8a868', '#4a7a9a', scale=1.3, bump=.05, var=.5, rough=.35))
    with G.at(x, y, z, sc=s): [line((.3*math.cos(a), .3*math.sin(a), 0), (.1*math.cos(a), .1*math.sin(a), .5), .025, 'acajou', 7) for a in (0.5, 2.6, 4.7)]; lathe(0, 0, .48, [(.1, 0), (.04, .1), (.03, .2)], 'acajou', 12); ball(0, 0, 1.0, .33, 'terreG'); lathe(0, 0, .985, [(.35, 0), (.43, 0), (.43, .03), (.35, .03)], 'acajou', 30, cap=False); tube([(.36*math.cos(t), 0, 1.0+.36*math.sin(t)) for t in np.linspace(0, 2*pi, 33)], .012, 'laiton', 6)
def cheminee_m(w=2.0, h=1.35, m='marbreN'):
    """cheminée de marbre, feu de bois, trumeau à glace doré (local)"""
    'glaceM' in MATS or M('glaceM', '#cdd3d4', '#b4bcc0', metal=1, rough=.06, bump=0, var=.03); 'braiseF' in MATS or Glow('braiseF', '#ff7a20', 7, .5, '#ffc050')
    for q in (-1, 1): bx(min(q*w/2, q*(w/2-.34)), max(q*w/2, q*(w/2-.34)), -.46, 0, 0, h, m, .03); bx(q*(w/2-.17)-.1, q*(w/2-.17)+.1, -.49, -.44, .16, h-.2, 'or_', .008); bx(q*(w/2-.17)-.08, q*(w/2-.17)+.08, -.5, -.44, .18, h-.22, m, .01)
    bx(-w/2, w/2, -.46, 0, h-.36, h, m, .03); bx(-w/2-.12, w/2+.12, -.58, 0, h, h+.09, m, .03); ball(0, -.47, h-.18, .1, 'or_', (1.4, .4, .8)); bx(-w/2+.34, w/2-.34, -.06, 0, 0, h-.36, 'black', .01); bx(-w/2+.3, w/2-.3, -.7, 0, 0, .05, m, .01)
    [line((-.3, -.25+k*.1, .12+k*.07), (.32, -.22+k*.08, .14+k*.05), .06, 'bark', 9) for k in range(3)]; rr = random.Random(3); [lathe(rr.uniform(-.28, .28), -.2+rr.uniform(-.08, .08), .16, [(0, 0), (.07, .06), (.05, .2), (0, rr.uniform(.3, .5))], 'braiseF', 9) for _ in range(9)]; [line((q*.36, -.4, 0), (q*.36, -.4, .34), .022, 'laiton', 7) for q in (-1, 1)]; [ball(q*.36, -.4, .38, .045, 'laiton') for q in (-1, 1)]; lamp_light(0, -.62, .42, None, 60, (1, .5, .18), .15)
    bx(-w/2+.05, w/2-.05, -.1, 0, h+.12, h+2.05, 'or_', .03); bx(-w/2+.17, w/2-.17, -.115, -.05, h+.24, h+1.93, 'glaceM', .004); lathe(0, -.12, h+2.0, [(0, 0), (.22, .08), (.28, .2), (.1, .34), (0, .42)], 'or_', 14)
def pendule_c(x, y, z, s=1.):
    with G.at(x, y, z, sc=s): bx(-.2, .2, -.1, .1, 0, .08, 'marbreN', .02); lathe(0, 0, .08, [(.12, 0), (.09, .08), (.13, .16)], 'or_', 14); ball(0, 0, .36, .16, 'or_', (1, .6, 1)); cadran(0, -.095, .36, .115, 'or_', h=(9, 40)); statue(0, 0, .5, .34, 'bronzeD')
