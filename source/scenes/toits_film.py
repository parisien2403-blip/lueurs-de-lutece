import sys; from acteurs import *; from moteur import *
CAM = dict(large=((0, -13.5, 5.6), (.6, 12, 1.9), 42, (-62, 205, 38, 7.5)), course=((-1, -15, 3.3), (-1, 8, 1.7), 36, (-40, 205, 32, 8)), griffe=((-5.2, -4.6, 1.3), (-7.3, 5, 2.5), 40, (-92, 205, 60, 13)), gouttiere=((-3.4, -5.2, 2.7), (-2.5, 2.2, .2), 40, (-60, 205, 40, 8)))
def decor(n): p, l, f, m = CAM[n]; d = Decor('t_'+n, p, l, f); d.zmin = float(np.percentile(d.z, .5)); n != 'gouttiere' and lune(d, m[:3], m[3]); return d
def zinc(x, y):   # hauteur du toit de devant ; None au-dessus de la ruelle
    if x < -1.62: m = 3.175; return .03+.42*(1-abs(y-m)/2.425)
    if x > 1.1: m = 3.275; return .38+.42*(1-abs(y-m)/2.325)
def saut_(x, a, b, y, h):   # arc entre deux toits
    u = (x-a)/(b-a); return mix(zinc(a, y), zinc(b, y), u)+4*h*u*(1-u), u
CLE = cv2.imread('/home/claude/game/dist/i/cleC.webp', -1); a_ = CLE[..., 3:].astype('f4')/255; CLE = np.dstack([np.clip(CLE[..., :3]*a_*(1., .8, .78), 0, 255), a_[..., 0]]).astype('f4')
def cle(img, x, y, L, ang, eclat=0.):
    e = L/522; c, s = math.cos(math.radians(ang))*e, math.sin(math.radians(ang))*e; ax, ay = 40, 88; M = np.float32([[c, -s, x-c*ax+s*ay], [s, c, y-s*ax-c*ay]]); S = cv2.GaussianBlur(CLE, (0, 0), max(.01, .35/e)) if e < .7 else CLE
    R = cv2.warpAffine(S, M, (W, H), flags=1 if e < 1 else 2); cx, cy = x+c*200, y+s*200; img = lueur(img, cx, cy, L*.75, (255, 170, 60), .22+.35*eclat); img = img*(1-R[..., 3:])+R[..., :3]
    if eclat > .02:
        X, Y = XX-cx, YY-cy; st = np.exp(-np.abs(X)/(L*.42*eclat+1))*np.exp(-np.abs(Y)/2.2)+np.exp(-np.abs(Y)/(L*.42*eclat+1))*np.exp(-np.abs(X)/2.2); img = img+st[..., None]*np.array((255, 245, 225), 'f4')*eclat
    return img
def griffe_face(bras, clin=False, so=0., tete=0.):
    r = [(*F.rp(i), 0) for i in (0, 1)]; r[0] = (*bras, 0); return F.pose([(0, 0)]*2, r, so=so, clin=clin, q=3*so, cw=.6*so)
def main_g(bras): b = F.br[0][1]; a, f = map(math.radians, bras); x = b.S[0]+math.sin(a)*b.l1+math.sin(f)*(b.l2+16); y = b.S[1]+math.cos(a)*b.l1+math.cos(f)*(b.l2+16); return 60+x, 50+y
CHEM = [(-13, 4.4, 2.9), (-6.3, 4.6, 2.6), (5.2, 4.7, 3.4), (11.8, 4.4, 3.0)]
# ------------------------------------------------------------------ les plans : t -> image
D = {}
def d(n):
    if n not in D: D.clear(); D[n] = decor(n)
    return D[n]
def p1(t, T=7.):
    c = d('large'); u = sm(0, T, t); c.cam(tx=mix(-.7, .7, u), ty=mix(.25, 0, u), zoom=mix(.95, 1.06, u), cx=mix(740, 900, u), cy=mix(388, 378, u)); I = c.fond()
    for i, p in enumerate(CHEM): I = fumee(I, c, p, t, .20, 7, i)
    x = -12+(t-1.9)*5.2; y = 2.5
    if x < 12.5:
        if -1.9 < x < 1.4: z, q = saut_(x, -1.9, 1.4, y, .75); S = griffe_saut(q)
        else: z = zinc(x, y); I = ombre(I, c, (x, y, z), .45); S = griffe(x/2.1)
        I = pose(I, c, S, (x, y, z), 1.2, sol=702, axe=AX)
    return finir(I, 1-sm(0, 1.3, t))
def p2(t, T=6.):
    c = d('griffe'); u = sm(0, T, t); c.cam(tx=mix(.3, -.2, u), ty=mix(-.15, .1, u), zoom=mix(.92, 1.45, u), cx=mix(800, 800, u), cy=mix(470, 430, u)); I = c.fond(); I = fumee(I, c, (-13, 4.4, 2.9), t, .2, 7, 1)
    x0, y0, z0 = -7.05, 4.36, 2.03
    if t < .9:   # il arrive en sautant, par la gauche
        q = min(1, max(0, t-.15)/.75); x = mix(-11.2, x0, q); z = mix(1.6, z0, q)+4*.95*q*(1-q); return finir(pose(I, c, griffe_saut(q), (x, y0, z), 1.2, sol=702, axe=AX, zb=.6), 1-sm(0, .12, t))
    if t < 1.75: q = 1-sm(1.0, 1.7, t); S = garde(('gb', round(q*14)), lambda: P.baisser(round(q*14)/14)); return finir(pose(I, c, S, (x0, y0, z0), 1.2, sol=702, axe=AX, zb=.6))
    k = sm(2.3, 3.0, t); k = round(k*14)/14; br = (mix(F.rp(0)[0], -62, k), mix(F.rp(0)[1], -158, k)); cl = 4.6 < t < 4.72; so = round(math.sin(t*2.2)*6)/6
    S = garde(('gf', k, cl, so), lambda: griffe_face(br, cl, so))
    if k > .25:
        x, y, Z, e = c.proj((x0, y0, z0)); e = e*1.2/560; mx, my = main_g(br); a = max(0, 1-abs(t-3.35)/.4); I = cle(I, x+(mx-AX)*e-4*e, y+(my-706)*e, 165*e, 86+9*math.sin(t*5)*math.exp(-(t-3)*.5), a)
    return finir(pose(I, c, S, (x0, y0, z0), 1.2, sol=710, axe=AX, zb=.6))
def p3(t, T=4.2):   # gros plan : la clé, devant la lune
    c = d('griffe'); X, Y, R = c.lune; u = t/T; c.cam(zoom=2.6+.12*u, cx=X+58-10*u, cy=Y+20); I = cv2.GaussianBlur(c.fond(), (0, 0), 7)
    br = (-62, -158+3*math.sin(t*1.6)); so = round(math.sin(t*2)*8)/8; cl = 1.0 < t < 1.13 or 2.95 < t < 3.07; br = tuple(round(v) for v in br)
    S = garde(('gz', br, cl, so), lambda: griffe_face(br, cl, so), force=1.0); e = 1.60+.06*u; ax, ay = AX, 300; ox, oy = 690, 340
    M = np.float32([[e, 0, ox-e*ax], [0, e, oy-e*ay]]); G = cv2.warpAffine(S, M, (W, H), flags=2); G[..., :3] = np.clip(G[..., :3]*1.25-.25*cv2.GaussianBlur(G[..., :3], (0, 0), 2.2), 0, 255)
    mx, my = main_g(br); I = cle(I, ox+(mx-ax)*e-9, oy+(my-ay)*e+14, 172, 88+7*math.sin(t*3.1), .8*max(0, 1-abs(t-1.7)/.45)); I = I*(1-G[..., 3:])+G[..., :3]
    return finir(I)
def p4(t, T=4.3):   # la poursuite
    c = d('course'); v = 4.6; xg = -9.5+v*t; xh = xg-4.6-.0*t; k = 1.02; xc = mix(xg, xh, .45)+.6
    c.cam(tx=.35*(t-T/2), zoom=k); px = c.proj((xc, 2.5, 1.2))[0]; cx = c.cx+(px-W/2)/k; c.cam(tx=.35*(t-T/2), zoom=k, cx=min(cx, 1560), cy=700); I = c.fond()
    for i, p in enumerate(CHEM): I = fumee(I, c, p, t+3, .2, 7, i)
    noir = 0
    for qui, x, y, ta in (('g', xg, 2.45, 1.2), ('h', xh, 2.3, 1.82)):
        a, b = (-1.95, 1.45) if qui == 'g' else (-1.8, 1.7)
        if a < x < b:
            z, q = saut_(x, a, b, y, .8 if qui == 'g' else .55)
            S = griffe_saut(q) if qui == 'g' else hugo(.12)
            if qui == 'h': z -= max(0, q-.55)**2*9; noir = sm(.62, .8, q)
            I = pose(I, c, S, (x, y, z), ta, sol=702 if qui == 'g' else 672, axe=AX if qui == 'g' else 330, inc=0 if qui == 'g' else -8*sm(.4, .8, q))
        elif x >= b and qui == 'h': noir = 1
        elif x < 14.5:
            z = zinc(x, y); I = ombre(I, c, (x, y, z), .45 if qui == 'g' else .55); S = griffe(x/2.1) if qui == 'g' else hugo(x/3.0)
            I = pose(I, c, S, (x, y, z), ta, sol=702 if qui == 'g' else 672, axe=AX if qui == 'g' else 330, flou=0)
    return finir(I, noir)
T_ = cv2.imread('/tmp/hugo_t.png', -1)
_q = np.array([(1676,74),(1700,58),(1770,38),(1826,35),(1836,50),(1841,118),(1846,144),(1870,150),(1888,158),(1872,167),(1840,167),(1800,172),(1760,181),(1730,192),(1700,214),(1684,217),(1668,212),(1680,196),(1696,182),(1702,168),(1690,110)], 'f4'); _q = (_q-(1600, 0))/1.6+(150, 20)
_m = np.zeros(T_.shape[:2], 'u1'); cv2.fillPoly(_m, [np.round(_q*8).astype('i4')], 255, cv2.LINE_AA, 3); _h = T_.copy(); _h[..., 3] = np.minimum(_h[..., 3], _m); _h = cv2.copyMakeBorder(_h[30:160, 185:340], 30, 30, 30, 30, cv2.BORDER_CONSTANT); _h = cv2.resize(cv2.cvtColor(_h, cv2.COLOR_BGRA2RGBA), None, fx=2, fy=2, interpolation=2)
CH = nuit(_h, force=.9, amb=(1.15, .82, .75)); CHS, CHX = 2*(30+122), 2*(30+78)
def p5(t, T=10.):
    c = d('gouttiere'); u = sm(0, T, t); c.cam(tx=mix(-.25, .2, u), zoom=mix(.86, 1.3, u), cx=mix(780, 880, u), cy=mix(480, 500, u)); I = c.fond()
    hx, hy = -2.2, 1.3; b = math.sin(t*1.9)*2.2+math.sin(t*4.3)*1.1
    def chap(I): I = ombre(I, c, (hx, hy, zinc(hx, hy)), .32, .6); return pose(I, c, CH, (hx, hy, zinc(hx, hy)+.0), .40, corps=200., sol=CHS, axe=CHX, inc=-17+b)
    t0 = 2.4; x1 = -3.4; y = 2.75; tr = (x1+9)/4.6; q = t-t0; xg = -9+4.6*q if q < tr else x1
    if q > 0:
        z = zinc(xg, y); I = ombre(I, c, (xg, y, z), .42); S = gav(xg/2.0) if q < tr else garde(('ab', round(12*sm(tr+.9, tr+2.0, q))), lambda: net(GP.baisser(sm(tr+.9, tr+2.0, q)) if q > tr+.9 else GP.debout(0))); I = pose(I, c, S, (xg, y, z), 1.15, sol=702, axe=AX)
    return finir(chap(I), max(1-sm(0, .6, t), sm(T-1.8, T-.2, t)))
PLANS = [(p1, 7.), (p2, 6.), (p3, 4.2), (p4, 4.3), (p5, 10.)]
if __name__ == '__main__':
    n = int(sys.argv[1]); f, T = PLANS[n-1]
    if len(sys.argv) > 2:
        L = [f(float(x)) for x in sys.argv[2].split(',')]; c = 3; r = -(-len(L)//c); B = np.zeros((r*400, c*711, 3), 'u1')
        for i, I in enumerate(L): B[i//c*400:i//c*400+400, i % c*711:i % c*711+711] = cv2.resize(I, (711, 400), interpolation=3)
        cv2.imwrite(f'/tmp/pl{n}.jpg', B)
    else:
        F_ = Film(f'/home/claude/cine3d/toits_{n}.mp4'); [F_(f(i/FPS)) for i in range(round(T*FPS))]; F_.fin()
