from gare_kit import *
# La gare Saint-Lazare, la façade sur la cour de Rome : grande baie vitrée éclairée, horloge, marquise de verre, hôtel Terminus
reset(32); std(); lampmat(); mats(); S = G.sem
nuit_gare()
arealight(0, -14, 14, 18, 360, (.55, .64, 1), (0, 4, 0)); arealight(0, 2, 6, 12, 260, (1, .74, .48), (0, 8, 2))
RR = random.Random(9)
# la cour pavée, les trottoirs
bx(-90, 90, -26, 130, -.3, -.12, 'joint'); paving(-26, 26, 3.0, 8.0, 0, 1.0, .7, 'stone'); cobbles(-26, 26, -3.6, 3.0, 0, .36)
# la rue devant la gare : bordures de granit, chaussée pavée où passent les fiacres, trottoir d'en face
for yb in (-3.9, -11.1): bx(-30, 30, yb-.25, yb+.25, -.02, .12, 'stoneD', .03)
cobbles(-30, 30, -10.85, -4.15, -.06, .42, 'cobble'); paving(-30, 30, -22, -11.35, 0, 1.0, .7, 'stone')
# ---------------------------------------------------------------- la gare Saint-Lazare d'après la vraie façade de la cour de Rome
def oeil(x, y, z, r, t=.0):   # œil-de-bœuf du comble : cadre de pierre et vitre éclairée
    with G.at(x, y, z, rx=pi/2-t):
        lathe(0, 0, -.12, [(r, 0), (r*1.45, 0), (r*1.5, .1), (r*1.45, .22), (r, .24)], 'stone', 24, cap=False)
        lathe(0, 0, -.05, [(.001, 0), (r, 0), (r, .03), (.001, .03)], 'win', 24)
    for q in (-1, 1): bx(x+q*.02-.02, x+q*.02+.02, y-.14, y-.1, z-r, z+r, 'ironG', .003) if q < 0 else bx(x-r, x+r, y-.14, y-.1, z-.02, z+.02, 'ironG', .003)
def corps(x0, x1, z0, z1, mat='pierreG'): bx(x0, x1, 0, 10, z0, z1, mat, .03)
def corniche(x0, x1, z, d=.5, h=.35): bx(x0-.1, x1+.1, -d, .1, z, z+h*.45, 'stone', .04); bx(x0-.2, x1+.2, -d-.18, .1, z+h*.45, z+h, 'stone', .05)
with G.at(0, 8.0, 0):
    CW, NB = 24.0, 7; BW = CW/NB; XS = [-CW/2+BW*(i+.5) for i in range(NB)]
    # rez-de-chaussée : soubassement à bossages, sept arcades vitrées, le nom en lettres de fonte
    corps(-CW/2, CW/2, 0, 4.4, 'stone')
    for z in np.arange(.45, 4.3, .45): bx(-CW/2, CW/2, -.03, 0, z-.025, z+.025, 'joint', 0)
    for c in XS:
        ring(2.5, 3.3, .3, -.2, .02, 'stone', c, 0, n=11); plate(arch(2.5, 3.3, x=c), -.1, -.06, 'fen')
        bx(c-1.25, c+1.25, -.16, -.1, 2.0, 2.12, 'ironG', .01); bx(c-.05, c+.05, -.16, -.1, 0, 2.0, 'ironG', .01)
        for q in (-1, 1): bx(c+q*1.2-.05, c+q*1.2+.05, -.16, -.1, 0, 2.1, 'ironG', .01); bx(c+q*.6-.03, c+q*.6+.03, -.15, -.1, 2.12, 2.95, 'ironG', .005)
        box(c, -.26, 3.35, .34, .14, .4, 'stone', .02)                       # clef d'arc
    for q in range(NB+1): x = -CW/2+BW*q; bx(x-.32, x+.32, -.22, 0, 0, 4.4, 'stone', .03)
    text('GARE MONTPARNASSE', 0, -.36, 3.72, .9, 'cadranE')
    corniche(-CW/2, CW/2, 4.4, .45, .42)
    # deux grands étages : pilastres, fenêtres cintrées à balustres puis droites
    corps(-CW/2, CW/2, 4.82, 11.2)
    for q in range(NB+1):
        x = -CW/2+BW*q; bx(x-.26, x+.26, -.2, 0, 4.82, 11.2, 'stone', .03); bx(x-.36, x+.36, -.3, 0, 10.5, 10.95, 'stone', .03)
    for c in XS:
        window(c, 5.3, 1.45, 2.6, True, frame='stone', bar='ironG', arched=True, sill=False, nx=2, nz=3)
        for k in range(7): cyl(c-.62+k*.207, -.18, 5.0, .045, .32, 'stone', 8)
        bx(c-.8, c+.8, -.3, 0, 4.9, 5.0, 'stone', .02); bx(c-.8, c+.8, -.3, 0, 5.32, 5.38, 'stone', .02)
        window(c, 8.15, 1.35, 2.1, True, frame='stone', bar='ironG', nz=2)
    corniche(-CW/2, CW/2, 11.2, .55, .45)
    corps(-CW/2, CW/2, 11.65, 12.9)
    for c in XS: window(c, 11.85, .8, .8, True, frame='stone', bar='ironG', sill=False, nz=1)
    corniche(-CW/2, CW/2, 12.9, .7, .5)
    # le grand comble d'ardoise, ses œils-de-bœuf et l'horloge dans son lucarne-fronton couronné
    roof(CW-1, 9, 13.4, 3.8, 'mansard', 'slate', ov=.0, dorm=0, chim=0)
    for c in XS:
        if abs(c) > 1: oeil(c, .22, 14.4, .27, .33)
    for x in (-8, -5, 5, 8): bx(x-.4, x+.4, 3.5, 4.3, 15.5, 18.4, 'pierreG', .03); bx(x-.5, x+.5, 3.4, 4.4, 18.4, 18.6, 'stone', .03)
    with G.at(0, -.3, 12.9):
        bx(-2.3, 2.3, 0, 2.2, 0, 4.6, 'pierreG', .03)
        for q in (-1, 1): bx(q*2.0-.3, q*2.0+.3, -.25, 0, 0, 4.6, 'stone', .03); lathe(q*2.0, -.12, 4.6, [(.3, 0), (.18, .3), (.24, .5), (.001, .9)], 'stone', 12)
        horloge_belle(0, -.1, 2.25, .98, 'stone')
        bx(-2.6, 2.6, -.4, .1, 4.6, 4.85, 'stone', .04)
        plate([(-2.6, 4.85), (2.6, 4.85), (0, 6.0)], -.4, .1, 'stone'); plate([(-2.0, 5.0), (2.0, 5.0), (0, 5.75)], -.45, -.4, 'pierreG')
        lathe(0, -.3, 5.6, [(.38, 0), (.42, .5), (.2, .9), (.32, 1.1), (.001, 1.25)], 'stone', 14); ball(0, -.3, 6.9, .1, 'brass')
        line((0, .6, 6.0), (0, .6, 8.2), .03, 'ironG')
        pierre('statP', '#e6dac0', '#bfae8e', '#f0e6d0', '#fbf4e2', '#7a6c56', var=.06, sc=2.0, mq=.03)
        for q in (-1, 1): bx(q*3.25-.62, q*3.25+.62, -.55, .7, .4, 1.15, 'stone', .04); sculpture('ville' if q < 0 else 'ville2', q*3.25, .0, 1.15, 'statP', 1.45, q*.12); lamp_light(q*3.6, -3.2, 2.4, None, 150, (1, .72, .44), .5)
    # les deux pavillons d'angle, en avancée : grande baie cintrée, hauts combles à œil-de-bœuf et épis
    for s_ in (-1, 1):
        with G.at(s_*16.2, -.9, 0):
            PW = 8.4; corps(-PW/2, PW/2, 0, 4.4, 'stone')
            for z in np.arange(.45, 4.3, .45): bx(-PW/2, PW/2, -.03, 0, z-.025, z+.025, 'joint', 0)
            for x in (-2.4, 0, 2.4): window(x, 1.1, .9, 2.2, True, frame='stone', bar='ironG', nz=3)
            corniche(-PW/2, PW/2, 4.4, .45, .42); corps(-PW/2, PW/2, 4.82, 11.2)
            for x in (-PW/2+.35, -1.95, 1.95, PW/2-.35): bx(x-.32, x+.32, -.25, 0, 4.82, 11.2, 'stone', .03)
            window(0, 5.3, 2.7, 5.2, True, frame='stone', bar='ironG', arched=True, sill=True, nx=3, nz=5)
            for x in (-3.05, 3.05): window(x, 5.4, .75, 2.0, True, frame='stone', bar='ironG', nz=2); window(x, 8.3, .75, 1.8, True, frame='stone', bar='ironG', nz=2)
            for x in (-3.05, 3.05): oeil(x, -.12, 10.6, .32)
            corniche(-PW/2, PW/2, 11.2, .55, .45); corps(-PW/2, PW/2, 11.65, 12.9)
            for x in (-2.4, 0, 2.4): window(x, 11.85, .75, .8, True, frame='stone', bar='ironG', sill=False, nz=1)
            corniche(-PW/2, PW/2, 12.9, .7, .5)
            roof(PW, 8.4, 13.4, 6.0, 'mansard', 'slate', ov=.0, dorm=0, chim=0)
            with G.at(0, -.2, 13.4):
                bx(-1.3, 1.3, 0, 1.6, 0, 2.6, 'pierreG', .03); oeil(0, -.05, 1.35, .5)
                plate([(-1.6, 2.6), (1.6, 2.6), (0, 3.4)], -.3, .1, 'stone')
                for q in (-1, 1): lathe(q*1.4, 0, 2.6, [(.18, 0), (.12, .3), (.001, .5)], 'stone', 10)
            for x in (-2.2, 2.2): oeil(x, .9, 15.8, .22, .5)
            line((0, 4.2, 18.2), (0, 4.2, 21.5), .05, 'zinc'); lathe(0, 4.2, 18.6, [(.18, 0), (.25, .4), (.08, .9), (.001, 1.2)], 'zinc', 12)
            for x in (-3.3, 3.3): bx(x-.45, x+.45, 5.5, 6.4, 16, 19.6, 'pierreG', .03); bx(x-.55, x+.55, 5.4, 6.5, 19.6, 19.8, 'stone', .03)
    # au-delà : les immeubles de la rue d'Amsterdam et de l'hôtel Terminus
    for s_ in (-1, 1):
        with G.at(s_*27.5, 1.0, 0): palais(14, 5, 4.6, 3.9, 6, 'lime' if s_ > 0 else 'plasterB', 2.8, .8)
# la cour : réverbères, arbres, colonne Morris, bancs, fleurs, un fiacre qui attend
for x, y, n in ((-6.8, -1.8, 'L0'), (6.8, -1.8, 'L1'), (0, -12.4, 'L2')): lamppost(x, y, 0, 3.3, n, 1000)
for x in (-14, 14): lamppost(x, -12.4, 0, 3.3, None, 800)
for x, y in ((-12.5, -1.4), (11.0, -1.6), (-9.5, -15.5), (9.5, -15.5)): tree(x, y, 0, 5.4, 2.1, 'leafA', 6000, int(50+x+y)); S['block'].append((x, y, .6))
morris(-5.2, -16.0); bench(-4.4, -13.2, vers=(-4.4, -20)); bench(4.4, -13.2, vers=(4.4, -20))
for x in (-9.6, 9.6): cyl(x, 1.2, 0, .55, .5, 'stone', 18); bush(x, 1.2, .6, .6, 'leaf', fl='flower'); S['block'].append((x, 1.2, .7))
kiosque(6.4, -16.4); bouche(15.2, -3.4); bagages(-3.0, 2.0); charrette_b(-8.6, -.6)
for x in np.linspace(-15, 15, 9): lamp_light(x, 6.4, .5, None, 230, (1, .64, .34), .3)   # la lumière du gaz au pied de la façade
S['walk'] += [[(-16, -20, 0), (16, -20, 0), (16, 6.4, 0), (-16, 6.4, 0)]]
S['pts'].update(start=[0, -17, 0], porte=[0, 7.0, 0])
go('gare_sl_f', dict(pos=(0, -36.0, 14.5), look=(0, 2.0, 7.0), fov=46), ['L0', 'L1', 'L2'], fog=('#2e3670', 40, 140, .55))
