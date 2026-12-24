# Hugo en mouvement : toutes ses actions, avec un squelette complet (pliures à angle progressif : genoux et coudes gardent leur volume)
import os, sys; os.environ['DUO'] = '1'; sys.argv = (sys.argv+['trois', '330', '472', '24', '/tmp/ha/%03d.png', '0'][len(sys.argv)-1:]) if len(sys.argv) < 7 else sys.argv
exec(open('hugo_rendu.py').read())
D = lambda a: a*pi/180
def RX(V, c, a): s, k = np.sin(a), np.cos(a); y, z = V[:, 1]-c[1], V[:, 2]-c[2]; O = V.copy(); O[:, 1] = c[1]+y*k-z*s; O[:, 2] = c[2]+y*s+z*k; return O
def RY(V, c, a): s, k = np.sin(a), np.cos(a); x, z = V[:, 0]-c[0], V[:, 2]-c[2]; O = V.copy(); O[:, 0] = c[0]+x*k+z*s; O[:, 2] = c[2]-x*s+z*k; return O
def RZ(V, c, a): s, k = np.sin(a), np.cos(a); x, y = V[:, 0]-c[0], V[:, 1]-c[1]; O = V.copy(); O[:, 0] = c[0]+x*k-y*s; O[:, 1] = c[1]+x*s+y*k; return O
# ---------------------------------------------------------------- les angles (degrés). h : cuisse en avant ; g : genou plié ; c : cheville ; o : orteils ; e : écart ; b : bras en avant ; f : coude ; a : bras écarté ; w : poignet
ZERO = dict(hD=0, hG=0, gD=0, gG=0, cD=0, cG=0, oD=0, oG=0, eD=0, eG=0, bD=0, bG=0, fD=14, fG=14, aD=3, aG=3, wD=0, wG=0, rD=0, rG=0, pen=0, dos=0, lb=0, lt=0, roul=0, cou=0, tete=0, ret=0, saut=0, pan=0, ouv=0., al=0., m=0., pD=0., pG=0., chap=0., plat=0., anc=.5, pas=0., libre=0., cinc=0.)
RHA = lisse([(0, 36), (.1, 25), (.22, -2), (.36, -28), (.46, -20), (.62, 24), (.78, 50), (.9, 48)]); RGE = lisse([(0, 14), (.1, 30), (.2, 34), (.34, 16), (.46, 50), (.6, 98), (.74, 90), (.88, 42), (.96, 17)]); RCH = lisse([(0, 0), (.12, 17), (.24, 15), (.36, -20), (.5, -24), (.7, 4), (.9, 5)]); RORT = lisse([(0, 0), (.24, 0), (.36, 28), (.46, 14), (.56, 0)])
def marche(p):
    c = math.cos(2*pi*p); J = dict(ZERO, m=1., al=p); 
    for s, q in (('D', p), ('G', p+.5)): J['h'+s], J['g'+s], J['c'+s], J['o'+s] = (val(T, q) for T in (HA, GE, CH, ORT))
    bD, bG = -math.cos(2*pi*p+.25), math.cos(2*pi*p+.25); J.update(bD=24*bD, bG=24*bG, fD=28+13*bD, fG=28+13*bG, lb=5*c, lt=-6*c, pen=2.5, roul=1.6*math.sin(2*pi*p), cou=-1.5-1.5*math.cos(4*pi*p)); return J
def course(p):
    c = math.cos(2*pi*p); J = dict(ZERO, m=1.7, al=p)
    for s, q in (('D', p), ('G', p+.5)): J['h'+s], J['g'+s], J['c'+s], J['o'+s] = (val(T, q) for T in (RHA, RGE, RCH, RORT))
    bD, bG = -math.cos(2*pi*p+.3), math.cos(2*pi*p+.3); f = (p % .5); J.update(bD=6+40*bD, bG=6+40*bG, fD=82+16*bD, fG=82+16*bG, aD=9, aG=9, lb=9*c, lt=-12*c, pen=9, dos=4, roul=2.2*math.sin(2*pi*p), cou=9-2*math.cos(4*pi*p), saut=.045*math.sin(pi*np.clip((f-.35)/.15, 0, 1)), pan=.9); return J
def mix(A, B, t): return {k: A[k]+(B[k]-A[k])*t for k in A}
def cles(K, t): # suite de poses [(temps, pose)…], passage adouci
    for (a, A), (b, B) in zip(K[:-1], K[1:]):
        if t <= b: u = (t-a)/(b-a); u = max(0, u); return mix(A, B, u*u*(3-2*u))
    return K[-1][1]
DEBOUT = dict(ZERO, fD=15, fG=15, bD=2, bG=2)
# s'asseoir : le buste part en avant, le bassin recule et descend, puis il se redresse, mains sur les genoux
ASSIS = dict(ZERO, hD=86, hG=86, gD=84, gG=84, cD=0, cG=0, eD=7, eG=7, bD=31, bG=31, fD=50, fG=50, aD=8, aG=8, rD=-14, rG=-14, pen=3, dos=2, cou=1, ouv=1.)
MI_ASSIS = dict(ZERO, hD=62, hG=62, gD=66, gG=66, cD=15, cG=15, eD=6, eG=6, bD=26, bG=26, fD=32, fG=32, aD=10, aG=10, pen=30, dos=10, cou=20, ouv=.8)
# se baisser et ramasser : un genou descend, la main droite va au sol
MI_BAS = dict(ZERO, hD=48, hG=62, gD=74, gG=62, cD=22, cG=2, oD=12, eD=6, eG=6, bD=34, bG=26, fD=16, fG=40, aD=4, aG=9, pen=20, dos=12, cou=12, ouv=.65)
BAS = dict(ZERO, hD=72, hG=110, gD=140, gG=112, cD=28, cG=4, oD=34, eD=8, eG=9, bD=52, bG=44, fD=4, fG=62, aD=2, aG=12, pen=30, dos=18, cou=26, ouv=1.)
TOUCHE = dict(BAS, bD=60, fD=0, pen=38, dos=22, cou=16)
# tendre la main et la serrer
MAIN = dict(DEBOUT, bD=30, fD=54, aD=-5, rD=-28, lt=9, pen=4, cou=-3, tete=0, hD=4, hG=-3, gD=4, cG=-3)
KX, EP, COU = RG['kx'], RG['epaule'], RG['cou']; DE = EP-1.085
def jambe_(V, s, J):
    q = -1 if s == 'D' else 1; h, g, c, o, e = (D(J[k+s]) for k in 'hgcoe'); r = V[:, 2]; O = V.copy()
    O = RX(O, (0, -.088, .012), -o*sm(-.075, -.1, V[:, 1])*sm(.12, .06, r)); O = RX(O, (0, .02, .095), -c*sm(.16, .08, r)); O = RX(O, (0, .012, .42), g*sm(.49, .345, r))
    w = sm(.86, .69, r); O = RX(O, (0, .004, .765), -h*w); return RY(O, (q*.066, 0, .765), -q*e*w)
def bas_ch(V, J, buste):   # le chapeau sur la tête, avec les mouvements du cou
    T2 = RZ(V, (0, .012, COU), D(J['tete'])); T2 = RX(T2, (0, .012, COU), -D(J['cou'])); T2 = RY(T2, (0, .012, COU), -D(J['roul'])*.6); return buste(T2, np.maximum(V[:, 2], 1.05))
def prise():   # la main droite sur le bord du chapeau, chapeau en tête : repère de la main à cet instant
    global _PRISE
    if '_PRISE' not in globals(): J = dict(TENIR, chap=0.); br, bu = applique(J, True); H4 = np.array([-.222*KX, -.012, .585])+np.array([[0, 0, 0], [.02, 0, 0], [0, .02, 0], [0, 0, .02]]); q = br(H4, 'D'); _PRISE = (J, q[0], np.linalg.inv(q[1:]-q[0]), bu)
    return _PRISE
def applique(J, brut=False):
    """toutes les pièces, posées selon les angles J ; renvoie {pièce: sommets}"""
    J = RG['pose'](J) if RG.get('pose') else J
    if J['plat']: J = dict(J, cD=J['cD']+J['plat']*(J['gD']-J['hD']), cG=J['cG']+J['plat']*(J['gG']-J['hG']))
    X = {}; al = 2*pi*J['al']; m = J['m']; pen, dos, lb, lt, roul = (D(J[k]) for k in ('pen', 'dos', 'lb', 'lt', 'roul')); hD, hG = D(J['hD']), D(J['hG'])
    def buste(V, z=None):   # du bassin aux épaules : le dos se courbe
        z = V[:, 2] if z is None else z; O = RZ(V, (0, .01, 0), lb+(lt-lb)*sm(.8, 1.02, z)); O = RX(O, (0, .02, .775), pen*sm(.74, .86, z)); 
        # deuxième charnière, au milieu du dos, portée par la première
        if abs(dos) > 1e-4: c = RX(np.array([[0, .01, .93]]), (0, .02, .775), pen)[0]; O = RX(O, c, dos*sm(.86, 1.02, z))
        return RY(O, (0, 0, .78), roul*sm(.74, .86, z))
    def bras_(V, s):
        z = V[:, 2]; q = -1 if s == 'D' else 1; b, f, a_, w_, r_ = (D(J[n+s]) for n in 'bfawr'); O = RZ(V, (q*.218*KX, 0, 0), q*D(8)*sm(.72, .67, z)); O = RX(O, (0, 0, .70), -w_*sm(.73, .67, z)); O = RX(O, (0, .012, .888), -f*sm(.955, .82, z)); O = RZ(O, (q*.196*KX, .012, 0), -q*r_*sm(1.0, .88, z))
        w = sm(1.12+DE, 1.0+DE, z); O = RX(O, (0, .008, EP), -b*w); O = RY(O, (q*.145*KX, 0, EP), -q*a_*w); return buste(O, np.maximum(z, 1.03))
    if brut: return bras_, buste
    for k, (V, _) in PC.items():
        x, y, z = V.T
        if k in ('pantalon', 'bottes', 'semelles', 'lacets', 'oeillets', 'fourB'):
            a, b = jambe_(V, 'D', J), jambe_(V, 'G', J); w2 = sm(.70, .79, z); O = mel(a, b, sm(-.012-.06*w2, .012+.06*w2, x)); O = RZ(O, (0, .01, 0), lb*.6)
            if k == 'pantalon': O = O+(buste(O, z)-RZ(O, (0, .01, 0), lb))*sm(.74, .84, z)[:, None]
        elif k in ('basques', 'boutons2', 'galons'):
            t = np.clip((.785-z)/.45, 0, 1); a = np.arctan2(x, -y/.8); A = hD+(hG-hD)*sm(-.1, .1, x); dev = sm(1.95, .75, np.abs(a)); der = 1-dev; L = np.maximum(.785-z, 0); av = np.maximum(A, 0); ar = np.maximum(-A, 0)
            ou = J['ouv']*RG.get('ouvre', 1); av = av*(1-ou*.88); th = np.minimum(av, 1.45)*dev-ar*der*1.05+np.minimum(av, .5)*.28*der-D(9)*J['pan']*der*t; sg = np.sign(x); dl = ou*.62*sm(1.9, .6, np.abs(a))*sm(.0, .16, L); ra = np.hypot(x, y/.8)*(1+.06*ou*sm(0, .2, L)); O = V.copy(); O[:, 0] = np.where(L > 0, sg*np.sin(np.abs(a)+dl)*ra, x); O[:, 1] = np.where(L > 0, -np.cos(np.abs(a)+dl)*ra*.8, y); L1 = np.minimum(L, .34) if RG.get('robe') else L; L2 = L-L1; Kn = D(J['gD'])+(D(J['gG'])-D(J['gD']))*sm(-.1, .1, x); t2 = np.where(th > 0, np.clip(A-Kn, -.12, th), np.maximum(th*1.15, -.62)); O[:, 1] += -np.sin(th)*L1-np.sin(t2)*L2; O[:, 2] += (1-np.cos(th))*L1+(1-np.cos(t2))*L2
            u = np.clip(np.sin(np.maximum(th, 0)), 0, 1); O[:, 2] += .045*u*dev*(L > 0)*sm(0, .08, L)   # posé sur les cuisses, pas dedans
            e = np.where(x > 0, D(J['eG']), -D(J['eD']))*sm(.0, .09, np.abs(x)); O[:, 0] += np.sin(e)*L*dev
            O[:, 1] += m*(.018*t**1.5*np.sin(2*al-t*2.2)+.03*t*der); O[:, 2] += m*.01*t**2*np.sin(2*al-t*2.6+.6); O[:, 0] += m*.012*t**1.4*np.sin(al+t*1.6-a); O = buste(O, z)
        elif k in ('pelerine', 'sangle2'):
            t = np.clip((1.14-z)/.2, 0, 1)*(sm(.9, .96, z) if k == 'sangle2' else 1); w = sm(.07, .19, np.abs(x)); b = D(np.where(x > 0, J['bG'], J['bD'])); ec = D(np.where(x > 0, J['aG'], J['aD'])-3); O = V.copy(); O[:, 1] += -np.sin(b)*(1.09-z)*.72*w*t+m*.009*t**1.6*np.sin(2*al-t*2.2+x*6); O[:, 2] += (1-np.cos(b))*(1.09-z)*.5*w*t+m*.006*t**1.5*np.sin(2*al-1.1-t*2); O[:, 0] += np.sign(x)*(np.sin(ec)*(1.09-z)*w*t+m*.006*t*np.sin(2*al-.8)); O = buste(O, z)
        elif k in ('canne', 'pommeau'):   # la canne suit la main gauche, toujours droite
            m0 = np.array([[.2205+.2185*KX-.2185-.041, -.006, .612]]); O = V+bras_(m0, 'G')[0]-np.array([.002+.2185*KX, -.034, .7265])   # la poignée passe dans le creux du poing fermé
        elif k[:-1] in ('manche', 'gant', 'poignet', 'rev', 'gal'):
            if k[:-1] == 'gant' and J['p'+k[-1]] > .01:   # le poing se ferme : les doigts s'enroulent vers la paume
                q = -1 if k[-1] == 'D' else 1; kc = J['p'+k[-1]]*2.7/.062; d = np.maximum(.612-z, 0); xp = q*x-(.2205+.2185*KX-.2185)+.018; V = V.copy(); th = kc*d; R1 = 1/kc; rr_ = R1-0*xp; V[:, 0] = np.where(d > 0, q*((.2205+.2185*KX-.2185)-.018+(rr_+xp)*np.cos(th)-rr_), x); V[:, 2] = np.where(d > 0, .612-(rr_+xp)*np.sin(th), z)
            O = bras_(V, k[-1])
        elif k in ('sacoche', 'boucle3'):
            O = RX(V, (0, .012, .86), D(5)*math.sin(2*al-.9)*m-hD*(.16 if hD < .8 else .5)); O = RY(O, (-.16, 0, .86), D(3.5)*m*(1+.5*math.sin(2*al))); O[:, 2] += .006*m*math.sin(2*al-.6); O = buste(O, np.full(len(V), .79))
        elif k in TETE:
            T2 = V.copy(); w = sm(COU-.06, COU, z) if k == 'peau' else np.ones(len(V))
            if k in ('cheveux', 'cheveux2'): t = np.clip((RG['haut']+.008-z)/.17, 0, 1); T2[:, 2] += m*.006*t*np.sin(2*al-1.3); T2[:, 1] += m*.004*t*np.sin(2*al-.9)
            T2 = RZ(T2, (0, .012, COU), D(J['tete'])*w); T2 = RX(T2, (0, .012, COU), -D(J['cou'])*w); T2 = RY(T2, (0, .012, COU), (-roul*.6)*w); O = buste(T2, np.maximum(z, 1.05))
        else: O = buste(V)
        if k in ('chapeau', 'ruban', 'boucle') and PERSO == 'hugo' and J['chap'] > 0:
            H4 = np.array([-.222*KX, -.012, .585])+np.array([[0, 0, 0], [.02, 0, 0], [0, .02, 0], [0, 0, .02]]); G_ = prise()   # la prise est fixe : le chapeau suit la main exactement comme au moment où elle le saisit sur la tête
            Q_ = bras_(H4, 'D'); O = Q_[0]+((bas_ch(V, G_[0], G_[3])-G_[1])@G_[2])@(Q_[1:]-Q_[0])
        X[k] = O
    dz = J['saut']-X['semelles'][:, 2].min()
    # l'équilibre : les pieds restent sous le point d'ancrage
    S_ = X['semelles'][:, 1]; dr_ = PC['semelles'][0][:, 0] < 0; Y0_ = PC['semelles'][0][:, 1].mean(); dy = 0. if m else -(S_[dr_].mean()*(1-J['anc'])+S_[~dr_].mean()*J['anc']-Y0_)-J['pas']
    if J.get('siege'): dy = 0.
    for O in X.values(): O[:, 2] += dz; O[:, 1] += dy
    if 'canne' in X and J.get('cinc'):   # la canne brandie : elle tourne dans le poing
        c_ = np.array([0, X['canne'][:, 1].mean(), X['pommeau'][:, 2].max()-.045])
        for k_ in ('canne', 'pommeau'): X[k_] = RX(X[k_], c_, -D(J['cinc']))
    elif 'canne' in X and not m: O = X['canne']; h_, b_ = O[:, 2].max(), O[:, 2].min(); O[:, 2] = h_-(h_-O[:, 2])*(h_/(h_-b_)) if abs(b_) < .3 else O[:, 2]
    if 'canne' in X and not J.get('cinc') and X['canne'][:, 2].min() < -.02:   # main trop basse : la canne s'incline au lieu de percer le sol
        h_ = X['pommeau'][:, 2].max()-.03; c_ = np.array([0, X['canne'][:, 1].mean(), h_]); th_ = math.acos(max(.1, min(1, h_/(h_-X['canne'][:, 2].min()))))
        for k_ in ('canne', 'pommeau'): X[k_] = RX(X[k_], c_, -th_)
    O = X['basques']; bas = np.maximum(.03-O[:, 2], 0)   # l'étoffe qui touche le sol s'y étale
    if bas.max() > 0: a = np.arctan2(O[:, 0], -(O[:, 1]-dy-.02)); O[:, 0] += np.sin(a)*bas*.75; O[:, 1] -= np.cos(a)*bas*.75; O[:, 2] = np.where(bas > 0, .03-.018*(1-np.exp(-bas/.03))+.006*np.sin(a*9)*np.clip(bas/.05, 0, 1), O[:, 2])
    return X
def main_vers(J, s, vise, libre='bf', n=70):
    '''règle le bras pour que la main (paume) arrive au point visé, exprimé dans le repère final (pieds au sol)'''
    X = applique(J); d0 = X['semelles'][:, 2].min(); P0 = np.array([[(-1 if s == 'D' else 1)*.22*KX, -.012, .60]]); J = dict(J); ref = X['peau'][0]; br, bu = applique(J, True); of = ref-bu(PC['peau'][0][:1], np.array([1.2]))[0]*0
    dz = X['chemise'][0]-bu(PC['chemise'][0][:1])[0]; f = lambda: np.linalg.norm(applique(J, True)[0](P0, s)[0]+dz-np.array(vise)); st = 12.; e = f()
    while st > .2:
        ok = False
        for k in libre:
            for sg in (1, -1):
                o = J[k+s]; J[k+s] = o+sg*st
                if (k != 'f' or 2 <= J[k+s] <= 135) and (k != 'b' or -45 <= J[k+s] <= RG.get('bmax', 115)) and (k != 'a' or -14 <= J[k+s] <= RG.get('amax', 60)) and (k != 'r' or -50 <= J[k+s] <= 45) and (e2 := f()) < e-1e-6: e = e2; ok = True; break
                J[k+s] = o
        if not ok: st /= 2
    J['ecart'] = e; return J
def genou(J, s): X = applique(J); q = -1 if s == 'D' else 1; V = PC['pantalon'][0]; i = np.argmin(np.linalg.norm(V-np.array([q*.08, -.05, .455]), axis=1)); return X['pantalon'][i]
def sur_genoux(J):
    for s in 'DG': J = main_vers(J, s, genou(J, s)+np.array([0, .05, .05]), 'bfar')
    return J
def poser(J):
    if 'dessus' in OB: nu = J['chap'] > .02; OB['dessus'].hide_render = OB['dessus2'].hide_render = not nu; [setattr(OB[k_], 'hide_render', J['chap'] > 1.5) for k_ in ('chapeau', 'ruban', 'boucle')]
    for k, V in applique(J).items(): me = OB[k].data; me.vertices.foreach_set('co', V.astype('f4').ravel()); me.update()

if PERSO != 'hugo': [d_.update({k_: v_ for k_, v_ in dict(aD=1, aG=1).items()}) for d_ in (DEBOUT,)]
ASSIS = sur_genoux(ASSIS); BAS = main_vers(sur_genoux(BAS), 'D', (-.13, -.30, .12), 'bfar'); TOUCHE = main_vers(dict(BAS, pen=40, dos=22, cou=34), 'D', (-.10, -.33, .055), 'bfar'); print('mains', [round(P_['ecart'], 3) for P_ in (ASSIS, BAS, TOUCHE)])
for P_ in (ASSIS, BAS, TOUCHE): del P_['ecart']
