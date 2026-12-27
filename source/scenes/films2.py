import sys; from acteurs import *; from moteur import *; import toits_film as TF
D2 = {}
def dj(n, **k):
    c = n+str(sorted(k.items(), key=str))
    if c not in D2: D2.clear(); D2[c] = DecorJeu(n, **k)
    return D2[c]
nu = lambda S: S  # lisible
HV, HTH = planche('hugo', 'vuesD')
def fondu(t, T, a=.5, b=.5): return max(1-sm(0, a, t), sm(T-b, T-.04, t))
def sepia(I): g = I@np.array((.114, .587, .299), 'f4'); g = 255*np.clip(g/255*1.45, 0, 1)**.86; return np.dstack([g*.66+8, g*.84+10, g*1.0+16])
def neige(I, t, n=120, k=.9):
    r = np.random.RandomState(5); X, Y, V, S = r.rand(n)*W, r.rand(n)*H, r.uniform(38, 95, n), r.uniform(1.6, 3.8, n); L = np.zeros((H, W), 'u1')
    for i in range(n): cv2.circle(L, (int((X[i]+math.sin(t*.8+i)*22+t*14) % W*8), int((Y[i]+V[i]*t) % H*8)), int(S[i]*8), int(120+30*S[i]), -1, cv2.LINE_AA, 3)
    return I+cv2.GaussianBlur(L, (0, 0), 1.1).astype('f4')[..., None]*.8*k
# ------------------------------------------------ jour 1 : quelqu'un, au balcon
def ombre1(t, T=15.):
    c = dj('fenetre'); u = sm(0, T, t); c.cam(tx=mix(-.05, .05, u), zoom=mix(.72, .90, u), cx=mix(1024, 1050, u), cy=mix(590, 640, u)); I = c.fond()*.92
    px = lambda x, y: ((x-c.cx)*c.k+W/2, (y-c.cy)*c.k+H/2)
    # le garde-corps du balcon : il arrive en sautant, il s'accroupit, il regarde dans la chambre, puis il file
    def pers(I, S, x, y, h, mir=False):
        e = h*c.k/560; ax, ay = AX, 702; g = -1 if mir else 1; X, Y = px(x, y); R = cv2.warpAffine(cv2.GaussianBlur(S, (0, 0), .7) if e < .8 else S, np.float32([[e*g, 0, X-e*g*ax], [0, e, Y-e*ay]]), (W, H), flags=1); return I*(1-R[..., 3:])+R[..., :3]
    k = dict(amb=(.34, .19, .15), force=.55, rim=(255, 190, 150)); Y0, HH = 664, 300
    if 2.6 < t < 3.5: q = (t-2.6)/.9; I = pers(I, griffe_saut_(q, **k), mix(230, 930, q), mix(560, Y0, q)-4*150*q*(1-q), HH)
    elif 3.5 <= t < 5.3: q = round((1-sm(4.2, 5.2, t))*14)/14; I = pers(I, garde(('ob', q), lambda: P.baisser(q), **k), 930, Y0, HH)
    elif 5.3 <= t < 11.2:
        so = round(math.sin(t*2)*6)/6; cl = 7.4 < t < 7.53 or 9.6 < t < 9.72; S = garde(('of', cl, so), lambda: F.debout(so*.25, cl), **k); I = pers(I, S, 930, Y0+3, HH)
        if not cl:
            f = sm(5.6, 6.6, t)
            for ex in (294, 372): e = HH*c.k/560; X, Y = px(930, Y0+3); I = lueur(I, X+(60+ex-AX)*e, Y+(50+229-702)*e, 15*c.k*1.4, (40, 170, 255), .85*f)
    elif 11.2 <= t < 12.3: q = (t-11.2)/1.1; I = pers(I, griffe_saut_(min(1, q), **k), mix(930, 1720, q), mix(Y0, 560, q)-4*170*q*(1-q), HH)
    return finir(I, fondu(t, T, 1., 1.4))
def griffe_saut_(t, **k): i = round(t*24); return garde(('gs', i), lambda: saute(P, i/24), **k)
# ------------------------------------------------ jour 2 : la casquette rouge
CLJ = lambda I: 255*np.clip(I/255*1.75, 0, 1)**.92
JOUR = dict(amb=(.92, .94, .98), rim=(190, 225, 255), force=.28)
def casq1(t, T=6.5):   # la place, puis on lève les yeux vers le toit
    c = dj('butte', larg=2560, jour=True); u = sm(.8, T-1.2, t); k = mix(.86, 2.0, u); c.cam(zoom=k, cx=mix(900, 560, u), cy=mix(880, 184, u), tx=mix(.4, 0, u)); I = CLJ(c.fond())
    return finir(casq_(I, c, t, 0), 1-sm(0, .5, t))
CASQ = (600, 142)
def casq_(I, c, t, m):
    X, Y = (CASQ[0]-c.cx)*c.k+W/2, (CASQ[1]-c.cy)*c.k+H/2; so = round(math.sin(t*2)*6)/6; e = 108*c.k/560
    if m == 0: S = garde(('cq', so), lambda: F.debout(so*.25, False), **JOUR)
    elif t < 2.4: q = round(sm(.6, 1.3, t)*10)/10; S = garde(('cm', q), lambda: F.main(q), **JOUR)
    elif t < 3.0: q = round((1-sm(2.4, 2.9, t))*10)/10; S = garde(('cm', q), lambda: F.main(q), **JOUR)
    else:
        q = min(1, (t-3.0)/.9); S = griffe_saut_(q, **JOUR); X += q*330*c.k/2; Y += (-4*70*q*(1-q)+q*q*150)*c.k/2
        if q >= 1: return I
    R = cv2.warpAffine(cv2.GaussianBlur(S, (0, 0), .8) if e < .8 else S, np.float32([[e, 0, X-e*AX], [0, e, Y-e*705]]), (W, H), flags=1); return I*(1-R[..., 3:])+R[..., :3]
def casq2(t, T=4.8): c = dj('butte', larg=2560, jour=True); c.cam(zoom=mix(2.0, 2.25, t/T), cx=560, cy=184); return finir(casq_(CLJ(c.fond()), c, t, 1), sm(T-.7, T-.05, t))
# ------------------------------------------------ jour 3 : quelqu'un a fouillé l'atelier
def fouille(t, T=16.):
    c = dj('labo', larg=2560); u = sm(0, T, t); c.cam(tx=mix(-.7, .6, u), zoom=mix(.62, 1.0, u), cx=mix(1180, 1330, u), cy=mix(800, 960, u)); I = c.fond()*np.array((.62, .50, .44), 'f4')
    # il entre par la gauche, sa lanterne à la main ; il va d'un point à l'autre, s'arrête, et découvre la gamelle
    KX = [(0, -7.2), (3.0, -2.6), (4.4, -2.6), (6.4, .45), (7.6, .45), (8.6, .45), (16, .45)]; x = float(np.interp(t, [a for a, _ in KX], [b for _, b in KX])); y = -2.6; v = abs(float(np.interp(t+.05, [a for a, _ in KX], [b for _, b in KX]))-x) > .004
    ph = x/1.15; k = dict(amb=(.62, .66, .82), rim=(150, 200, 255), force=.5, cote=-1)
    if v: S = garde(('fm', round(ph*24) % 24), lambda: P.marche((round(ph*24) % 24)/24), **k)
    elif t < 7.6: q = round(sm(3.1, 3.7, t)*(1-sm(3.8, 4.35, t))*12)/12; S = garde(('fb', q), lambda: P.baisser(q), **k)
    else: q = round(sm(7.8, 8.8, t)*(1-.75*sm(11.4, 12.6, t))*12)/12; S = garde(('fb', q), lambda: P.baisser(q), **k)
    sol = c.proj((x, y, 0)); I = ombre(I, c, (x, y, 0), .5)
    gx, gy, gz, ge = c.proj((1.12, -2.75, 0)); BOL(I, gx, gy, ge*.72)
    I = pose(I, c, S, (x, y, 0), 1.2, sol=702, axe=AX, zb=.5)
    lx, ly, _, le = c.proj((x+.42, y-.1, .55)); I = I*(1+.0)+I*np.exp(-(((XX-lx)/(le*3.4))**2+((YY-ly)/(le*2.3))**2))[..., None]*np.array((.28, .75, 1.3), 'f4')*(1+.06*math.sin(t*13)+.04*math.sin(t*23)); I = lueur(I, lx, ly, le*.32, (90, 190, 255), .9)
    return finir(I, fondu(t, T, .9, 1.2))
def BOL(I, x, y, e):   # la gamelle de faïence, marquée d'un M
    L = np.zeros((H, W, 4), 'f4'); s = 8; p = lambda a, b: (int((x+a*e)*s), int((y+b*e)*s)); q = lambda a, b: (int(a*e*s), int(b*e*s)); J = np.zeros((H, W, 3), 'u1'); m = np.zeros((H, W), 'u1')
    cv2.ellipse(m, p(0, -.05), q(.27, .10), 0, 0, 360, 255, -1, cv2.LINE_AA, 3); cv2.ellipse(J, p(0, -.05), q(.27, .10), 0, 0, 360, (150, 150, 148), -1, cv2.LINE_AA, 3); cv2.fillPoly(m, [np.array([p(-.30, -.20), p(.30, -.20), p(.25, -.03), p(-.25, -.03)])], 255, cv2.LINE_AA, 3); cv2.fillPoly(J, [np.array([p(-.30, -.20), p(.30, -.20), p(.25, -.03), p(-.25, -.03)])], (196, 200, 200), cv2.LINE_AA, 3)
    cv2.ellipse(m, p(0, -.20), q(.30, .10), 0, 0, 360, 255, -1, cv2.LINE_AA, 3); cv2.ellipse(J, p(0, -.20), q(.30, .10), 0, 0, 360, (215, 218, 216), -1, cv2.LINE_AA, 3); cv2.ellipse(J, p(0, -.19), q(.25, .075), 0, 0, 360, (120, 122, 124), -1, cv2.LINE_AA, 3)
    M = np.array([p(-.07, -.03), p(-.07, -.115), p(0, -.05), p(.07, -.115), p(.07, -.03)]); cv2.polylines(J, [M], False, (120, 60, 30), max(1, int(e*.022)), cv2.LINE_AA, 3); a = cv2.GaussianBlur(m, (0, 0), .6)[..., None]/255.; I[:] = I*(1-a)+J*a*np.array((.72, .66, .66))
# ------------------------------------------------ jour 4 : la vieille photo
_ph = None
def photo():
    global _ph
    if _ph is not None: return _ph
    w, h = 760, 560; b = np.zeros((h, w, 3), 'f4'); yy, xx = np.mgrid[0:h, 0:w]; b[:] = (150-60*np.hypot((xx-w/2)/w, (yy-h/2)/h))[..., None]+cv2.GaussianBlur(np.random.RandomState(2).randn(h, w).astype('f4'), (0, 0), 34)[..., None]*500
    b[430:] -= 26
    for S, x, e in ((GF.debout(0), 285, .60), (F.debout(0), 470, .70)):
        g = (S[..., :3].astype('f4')@np.array((.3, .59, .11), 'f4')); a = S[..., 3].astype('f4')/255; M = np.float32([[e, 0, x-e*AX], [0, e, 505-e*702]]); g = cv2.warpAffine(g*a, M, (w, h)); a = cv2.warpAffine(a, M, (w, h)); b = b*(1-a[..., None])+(g*.9+16*a)[..., None]
    b = cv2.GaussianBlur(b, (0, 0), 1.0)*(1-.5*np.clip(np.hypot((xx-w/2)/(w*.52), (yy-h/2)/(h*.52))-.62, 0, 1))[..., None]+np.random.RandomState(1).randn(h, w, 1)*5; b = np.dstack([b[..., 0]*.62+26, b[..., 0]*.80+30, b[..., 0]*.95+34])
    P_ = np.zeros((h+110, w+110, 3), 'f4'); P_[:] = (176, 206, 222); P_ += cv2.GaussianBlur(np.random.RandomState(4).randn(h+110, w+110).astype('f4'), (0, 0), 9)[..., None]*60; P_[42:42+h, 55:55+w] = b
    cv2.line(P_, (0, 90), (150, 0), (205, 228, 240), 3, cv2.LINE_AA); cv2.line(P_, (w+30, h+110), (w+110, h+20), (120, 150, 168), 3, cv2.LINE_AA); a = np.ones(P_.shape[:2], 'f4'); _ph = np.dstack([P_.clip(0, 255), a*255]).astype('f4'); return _ph
def photo1(t, T=7.):   # Gavroche, seul à la fenêtre
    c = dj('fenetre'); u = sm(0, T, t); c.cam(tx=mix(.08, -.06, u), zoom=mix(.66, .95, u), cx=mix(1010, 860, u), cy=mix(590, 690, u)); I = c.fond()*.80
    S = garde(('ph', 1), lambda: GD.debout(0), amb=(.55, .40, .36), rim=(255, 200, 160), force=.6); e = 360*c.k/560; X, Y = (800-c.cx)*c.k+W/2, (1010-c.cy)*c.k+H/2+math.sin(t*1.5)*1.2; R = cv2.warpAffine(S, np.float32([[e, 0, X-e*AX], [0, e, Y-e*702]]), (W, H), flags=1); return finir(I*(1-R[..., 3:])+R[..., :3], 1-sm(0, .9, t))
def photo2(t, T=8.):   # ce qu'il tient dans ses pattes
    c = dj('fenetre'); c.cam(zoom=1.3, cx=900, cy=760); I = cv2.GaussianBlur(c.fond(), (0, 0), 9)*.42; u = t/T; e = mix(.88, 1.0, sm(0, T, t)); a = -4+1.2*math.sin(t*.9); ph_ = photo(); h, w = ph_.shape[:2]; M = cv2.getRotationMatrix2D((w/2, h/2), a, e); M[:, 2] += (W/2-w/2, H/2-h/2+math.sin(t*1.3)*3)
    A = cv2.warpAffine(ph_[..., 3]/255, M, (W, H), flags=1); o = cv2.GaussianBlur(A, (0, 0), 16); o = cv2.warpAffine(o, np.float32([[1, 0, 10], [0, 1, 20]]), (W, H)); I *= (1-.6*o)[..., None]; R = cv2.warpAffine(ph_[..., :3], M, (W, H), flags=2); l = (.62+.30*np.exp(-(((XX-300)/620)**2+((YY-640)/520)**2))*(1+.05*math.sin(t*11)+.03*math.sin(t*19)))[..., None]*np.array((.80, .93, 1.06), 'f4'); return finir(I*(1-A[..., None])+R*l*A[..., None], fondu(t, T, .35, 1.6))
# ------------------------------------------------ jour 5 : le petit masque
def masque_(S, y=212, x0=294, x1=372):   # un loup noir bordé d'or, posé sur le visage (vue de face)
    S = S.copy(); X0, X1, Y = 60+x0, 60+x1, 50+y+17; J = np.zeros(S.shape[:2]+(3,), 'u1'); m = np.zeros(S.shape[:2], 'u1'); xc = (X0+X1)/2
    pts = np.array([(X0-46, Y-30), (X0-10, Y-34), (xc, Y-20), (X1+10, Y-34), (X1+46, Y-30), (X1+40, Y+10), (X1+4, Y+32), (xc+14, Y+16), (xc, Y+6), (xc-14, Y+16), (X0-4, Y+32), (X0-40, Y+10)], 'f4'); from scipy.interpolate import splprep, splev
    tck, _ = splprep(np.vstack([pts, pts[:1]]).T, s=60, per=1); q = np.array(splev(np.linspace(0, 1, 160), tck)).T; Q8 = [np.round(q*8).astype('i4')]
    cv2.fillPoly(m, Q8, 255, cv2.LINE_AA, 3); cv2.fillPoly(J, Q8, (26, 18, 30), cv2.LINE_AA, 3); cv2.polylines(J, Q8, True, (222, 176, 90), 5, cv2.LINE_AA, 3)
    for x in (X0, X1): cv2.ellipse(m, (x, Y), (21, 19), 0, 0, 360, 0, -1, cv2.LINE_AA); cv2.ellipse(J, (x, Y), (23, 21), 0, 0, 360, (222, 176, 90), 3, cv2.LINE_AA)
    a = (m/255.)[..., None]; S[..., :3] = (S[..., :3]*(1-a)+J*a).astype('u1'); return S
BAL = dict(amb=(.80, .88, .98), rim=(150, 215, 255), force=.4)
def masq1(t, T=6.):   # un petit invité, derrière une colonne
    c = dj('bal', larg=2560); u = sm(0, T, t); c.cam(tx=mix(.5, -.35, u), zoom=mix(.9, 2.2, u), cx=mix(1100, 1190, u), cy=mix(900, 950, u)); I = c.fond()*.66; so = round(math.sin(t*2)*6)/6
    x = -1.75+1.0*sm(1.2, 2.4, t); cl = 4.2 < t < 4.33; S = garde(('ma', cl, so), lambda: masque_(F.debout(so*.25, cl)), **BAL); y = -.2; I = ombre(I, c, (x, y, 0), .42, .35); return finir(pose(I, c, S, (x, y, 0), 1.3, sol=706, axe=AX, zb=.3), 1-sm(0, .5, t))
def masq2(t, T=6.):   # il file entre les colonnes
    c = dj('bal', larg=2560); x = -.75-5.6*max(0, t-.5); c.cam(tx=mix(.2, -.3, t/T), zoom=1.12, cx=mix(1100, 640, sm(.3, 1.9, t)), cy=900); I = c.fond()*.66; y = -.2
    if x > -11: I = ombre(I, c, (x, y, 0), .42, .35) if x > -9 else I; I = pose(I, c, garde(('g', round(-x/2.1*24) % 24), lambda: court(P, (round(-x/2.1*24) % 24)/24, -34), **BAL), (x, y, 0), 1.3, sol=702, axe=AX, miroir=True, zb=.3)
    # il ne reste qu'un loup noir, sur le damier
    if t > 1.0:
        S = masque_(np.dstack([np.zeros((760, 760, 3), 'u1'), np.zeros((760, 760), 'u1')])); J = S[..., :3].astype('f4'); al = cv2.GaussianBlur((J.sum(-1) > 20).astype('f4'), (0, 0), .8); q = min(1, (t-1.0)/.7); X, Y, Z, e = c.proj((-3.6, -1.2, 1.1*(1-q*q))); e2 = e*.0052; M = np.float32([[e2, 0, X-e2*393], [0, e2*.55, Y-e2*.55*281]]); A = cv2.warpAffine(al, M, (W, H)); I = I*(1-A[..., None])+cv2.warpAffine(J[..., ::-1]*al[..., None], M, (W, H))
    return finir(I, sm(T-1.1, T-.05, t))
# ------------------------------------------------ jour 6 : face à face
def face1(t, T=7., fin=False, deb=1):
    c = TF.d('griffe'); u = sm(0, T, t); c.cam(tx=mix(.25, -.15, u), zoom=mix(1.0, 1.22, u) if not fin else mix(1.22, 1.32, u), cx=mix(640, 660, u), cy=mix(560, 575, u)); I = c.fond(); I = fumee(I, c, (-13, 4.4, 2.9), t, .2, 7, 1); y = 3.05; z = .44
    s = round((math.sin(t*2)*.5+.5)*6)/6; s2 = round((math.sin(t*1.7+1)*.5+.5)*6)/6
    I = pose(I, c, garde(('a0', s), lambda: net(GP.debout(s))), (-9.05, y, z), 1.18, sol=702, axe=AX, zb=.6); I = pose(I, c, garde(('g0', s2), lambda: P.debout(s2), cote=1), (-6.35, y, z), 1.22, sol=702, axe=AX, miroir=True, zb=.6)
    return finir(I, (1-sm(0, .9, t)) if deb else 0)
def gros(t, T, qui):
    c = TF.d('griffe'); X, Y, R = c.lune; u = t/T; c.cam(zoom=2.5+.12*u, cx=X+(60 if qui == 'g' else -70)-10*u, cy=Y+24); I = cv2.GaussianBlur(c.fond(), (0, 0), 7); so = round(math.sin(t*2)*8)/8; e = 1.56+.06*u
    if qui == 'g': cl = 2.2 < t < 2.33; S = garde(('z1', cl, so), lambda: F.debout(so*.25, cl), force=1.); ox = 700
    else: s = round((so*.5+.5)*6)/6; S = garde(('z2', s), lambda: net(GP.debout(s)), force=1.); ox = 560
    G_ = cv2.warpAffine(S, np.float32([[e, 0, ox-e*AX], [0, e, 345-e*300]]), (W, H), flags=2); G_[..., :3] = np.clip(G_[..., :3]*1.25-.25*cv2.GaussianBlur(G_[..., :3], (0, 0), 2.2), 0, 255); return finir(I*(1-G_[..., 3:])+G_[..., :3])
def souv(t, T=13.):   # deux chatons sur un toit, l'hiver ; puis un seul
    c = TF.d('large'); u = sm(0, T, t); c.cam(tx=mix(-.4, .4, u), zoom=mix(1.75, 2.25, u), cx=mix(600, 520, u), cy=mix(540, 575, u)); I = c.fond(); f = 1-sm(7.6, 9.2, t); y, z = 2.95, .42
    for S, x, ta, a in ((garde(('sa', 1), lambda: GD.asseoir(1.)), -4.75, .92, 1.), (garde(('sg', 1), lambda: D_.asseoir(1.)), -5.55, 1.16, f)):
        if a > .01: I2 = pose(I, c, S, (x, y, z-.16), ta, sol=702, axe=AX, zb=.6); q = c.proj((x, y, z))[1]; m = (1/(1+np.exp((YY-q-3)/1.5)))[..., None]; I = I*(1-a*m)+I2*a*m if True else I
    return finir(neige(sepia(I), t), fondu(t, T, .6, .6))
# ------------------------------------------------ jour 6, plus tard : retrouvés
def retr(t, T=12.):
    c = TF.d('large'); u = sm(0, T, t); c.cam(tx=mix(.4, -.3, u), zoom=mix(2.3, 1.45, u), cx=mix(1010, 980, u), cy=mix(600, 470, u)); I = c.fond(); I = fumee(I, c, TF.CHEM[2], t, .2, 7, 2); y, z = 3.05, .78
    H_, ax, ay = planche('hugo', 'assis')[0][2]; ax = 2*ax+80; ay = 2*ay+80; S = garde(('hd', 1), lambda: cv2.copyMakeBorder(cv2.resize(H_, None, fx=2, fy=2, interpolation=2), 80, 80, 80, 80, cv2.BORDER_CONSTANT), force=.4, amb=(.62, .56, .60)); X = c.proj((3.0, y, z)); m = (1/(1+np.exp((YY-X[1]-3)/1.5)))[..., None]
    I2 = pose(I, c, S, (3.05, y, z-.5), 1.78, corps=2*float(HTH), sol=ay, axe=ax, zb=.8); s = 1.2*sm(4.5, 6.5, t); I2 = pose(I2, c, garde(('sa', 1), lambda: GD.asseoir(1.)), (3.98-.12*sm(4.5, 6.5, t), y, z-.16), 1.12, sol=702, axe=AX, zb=.8, inc=5*sm(4.5, 6.5, t)); I = I*(1-m)+I2*m
    return finir(I, fondu(t, T, .9, 1.4))
# ------------------------------------------------ jour 8 : l'aube
_au = {}
def aube(t, T=16.):
    if 'c' not in _au:
        c = TF.decor('griffe'); X, Y, R = c.lune; yy, xx = np.mgrid[0:c.h, 0:c.w].astype('f4'); sx, sy = X+20, 655.; v = np.clip(yy/680, 0, 1)[..., None]; haut, mil, bas_ = np.array((150, 104, 74), 'f4'), np.array((150, 140, 214), 'f4'), np.array((92, 168, 255), 'f4'); g = haut*(1-np.clip(v*1.7, 0, 1))+mil*np.clip(v*1.7, 0, 1); q = np.clip((v-.55)/.42, 0, 1); g = g*(1-q)+bas_*q; d = np.hypot(xx-sx, yy-sy)[..., None]; g = g+np.exp(-(d/330)**2)*np.array((40, 90, 120), 'f4')+np.exp(-(d/120)**2)*np.array((90, 130, 110), 'f4')
        n = cv2.GaussianBlur(cv2.resize(cv2.imread(SR+'t_griffe_fond_on.jpg'), (c.w, c.h)).astype('f4'), (0, 0), 2.5); d0 = np.hypot(xx-X, yy-Y); cl = np.clip((n.mean(-1)-46)/60, 0, 1)*np.clip((d0/R-1.7)/2.2, 0, 1); g = g+cl[..., None]*np.array((60, 62, 60), 'f4'); a = np.clip(1.02-(d[..., 0]-26)/2, 0, 1)[..., None]; g = g*(1-a)+np.array((225, 246, 255), 'f4')*a; g = np.clip(g, 0, 255)
        for k_ in ('F', 'L'):
            z = c.z if k_ == 'F' else c.zl; ciel = cv2.GaussianBlur((z > 190).astype('f4'), (0, 0), .8)[..., None]; I = getattr(c, k_).astype('f4'); lo = np.clip((np.minimum(z, 200)-20)/130, 0, 1)[..., None]*.62; I = I*np.array((.98, 1.16, 1.42), 'f4')+np.array((14, 20, 34), 'f4'); I = I*(1-lo)+np.array((140, 160, 226), 'f4')*lo; setattr(c, k_, np.clip(I*(1-ciel)+g*ciel, 0, 255).astype('u1'))
        _au['c'] = c
    c = _au['c']; TF.D.clear(); u = sm(0, T, t); c.cam(tx=mix(-.3, .25, u), ty=mix(-.1, .1, u), zoom=mix(1.25, .95, u), cx=mix(620, 720, u), cy=mix(620, 520, u)); I = c.fond(); I = fumee(I, c, (-13, 4.4, 2.9), t, .16, 7, 1); y, z = 3.05, .44; k = dict(amb=(.60, .62, .74), rim=(110, 190, 255), force=1.0, cote=1); q = c.proj((-8, y, z))[1]; m = (1/(1+np.exp((YY-q-3)/1.5)))[..., None]
    I2 = pose(I, c, garde(('ug', 1), lambda: D_.asseoir(1.), **k), (-8.55, y, z-.16), 1.2, sol=702, axe=AX, zb=.8); I2 = pose(I2, c, garde(('ua', 1), lambda: GD.asseoir(1.), **k), (-7.55, y, z-.16), 1.14, sol=702, axe=AX, zb=.8); I = I*(1-m)+I2*m; X, Y, _, _ = c.proj((-8.2, 60, 6)); return finir(I, fondu(t, T, 1.1, 1.4))
FILMS = dict(ombre=[(ombre1, 15.)], casquette=[(casq1, 6.5), (casq2, 4.8)], fouille=[(fouille, 16.)], photo=[(photo1, 7.), (photo2, 8.)], masque=[(masq1, 6.), (masq2, 6.)], visage=[(face1, 6.5), (lambda t: gros(t, 4., 'g'), 4.), (lambda t: gros(t, 3.6, 'a'), 3.6), (souv, 13.), (lambda t: face1(t, 5.5, True, 0), 5.5)], retrouvailles=[(retr, 12.)], aube=[(aube, 16.)])
if __name__ == '__main__':
    n = sys.argv[1]; L = FILMS[n]
    if len(sys.argv) > 2:
        V = [x.split(':') for x in sys.argv[2].split(',')]; I = [L[int(a)][0](float(b)) for a, b in V]; r = -(-len(I)//3); B = np.zeros((r*400, 3*711, 3), 'u1')
        for i, J in enumerate(I): B[i//3*400:i//3*400+400, i % 3*711:i % 3*711+711] = cv2.resize(J, (711, 400), interpolation=3)
        cv2.imwrite(f'/tmp/f_{n}.jpg', B)
    else:
        for i, (f, T) in enumerate(L): F_ = Film(f'/home/claude/cine3d/{n}_{i+1}.mp4'); [F_(f(j/FPS)) for j in range(round(T*FPS))]; F_.fin()
