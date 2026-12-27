"""Cinématiques 3D : décors calculés (image + profondeur), caméra mobile, personnages éclairés par la lune."""
import sys, math, os, subprocess, numpy as np, cv2
sys.dont_write_bytecode = True
W, H, FPS = 1280, 720, 24; SR = '/home/claude/sr/out/'; TOUS = '/home/claude/tous'
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(min(1., max(0., (x-a)/(b-a)))); mix = lambda a, b, t: a+(b-a)*t
YY, XX = np.mgrid[0:H, 0:W].astype('f4')
VIG = (1-.34*np.clip((((XX-640)/760)**2+((YY-360)/470)**2)-.35, 0, 1.2))[..., None].astype('f4')
class Decor:
    def __init__(s, nom, pos, look, fov, zl=34):
        s.zmin = 6.; s.F = cv2.imread(f'{SR}{nom}_on.jpg'); s.z = np.load(f'{SR}{nom}.npz')['z'].astype('f4'); s.L = cv2.imread(f'{SR}{nom}_fond_on.jpg'); s.zl = np.load(f'{SR}{nom}_fond.npz')['z'].astype('f4')
        s.h, s.w = s.z.shape; s.F, s.L = s.F[:s.h, :s.w], s.L[:s.h, :s.w]; m = ((s.zl-s.z > .3) & (s.z < zl)).astype('f4'); s.m = cv2.GaussianBlur(m, (0, 0), .8)
        zz = np.where(m > 0, s.z, 1e6).astype('f4'); s.zp = cv2.erode(zz, np.ones((5, 5))); s.zp = np.where(s.zp > 1e5, cv2.erode(zz, np.ones((41, 41))), s.zp); s.zp[s.zp > 1e5] = 25; s.dl = 1/cv2.GaussianBlur(np.minimum(s.zl, 1e5), (0, 0), 16); s.z0 = zz
        s.f = s.h/2/math.tan(math.radians(fov)/2); p, l = np.array(pos, float), np.array(look, float); s.pos = p; d = l-p; s.d = d/np.linalg.norm(d); r = np.cross(s.d, (0, 0, 1)); s.r = r/np.linalg.norm(r); s.u = np.cross(s.r, s.d)
        s.r, s.u = s.r.astype(float), s.u.astype(float); s.cam()
    def cam(s, tx=0., ty=0., zoom=None, cx=None, cy=None, rot=0.):
        s.tx, s.ty = tx, ty; s.k = zoom or W/s.w; s.cx = s.w/2 if cx is None else cx; s.cy = s.h/2 if cy is None else cy
        mg = lambda q: abs(q)*s.f/s.zmin+4; hw, hh = W/2/s.k+mg(tx), H/2/s.k+mg(ty); s.cx = min(max(s.cx, hw), s.w-hw); s.cy = min(max(s.cy, hh), s.h-hh)
    def fond(s):
        X = (XX-W/2)/s.k+s.cx; Y = (YY-H/2)/s.k+s.cy; R = lambda I, x, y, i=1: cv2.remap(I, x, y, i, borderMode=cv2.BORDER_REPLICATE)
        q = R(s.dl, X, Y)*s.f; C = cv2.remap(s.L, X+q*s.tx, Y-q*s.ty, 2, borderMode=cv2.BORDER_REPLICATE).astype('f4')
        x, y = X, Y
        for _ in range(3): i = s.f/R(s.zp, x, y); x = X+i*s.tx; y = Y-i*s.ty
        m = R(s.m, x, y)[..., None]; s.zv = R(s.z0, x, y, 0); s.mv = m
        return C*(1-m)+cv2.remap(s.F, x, y, 2, borderMode=cv2.BORDER_REPLICATE).astype('f4')*m
    def proj(s, p):
        v = np.array(p, float)-s.pos; Z = v@s.d; x = s.w/2+s.f*(v@s.r-s.tx)/Z; y = s.h/2-s.f*(v@s.u-s.ty)/Z
        return tuple(map(float, ((x-s.cx)*s.k+W/2, (y-s.cy)*s.k+H/2, Z, s.f/Z*s.k)))
# ---------------------------------------------------------------- personnages
def nuit(I, cote=-1, amb=(.98, .62, .52), rim=(255, 205, 165), force=.75, chaud=0.):
    """I RGBA u8 -> BGR prémultiplié float + alpha, éclairé par la lune (liseré du côté « cote »)"""
    a = I[..., 3].astype('f4')/255; C = I[..., 2::-1].astype('f4'); C = C*np.array(amb, 'f4')
    b = cv2.GaussianBlur(a, (0, 0), 3.); dx, dy = 7*cote, -5; s = cv2.warpAffine(b, np.float32([[1, 0, -dx], [0, 1, -dy]]), (a.shape[1], a.shape[0])); r = np.clip(a-s, 0, 1)*a
    C = C+np.array(rim, 'f4')*r[..., None]*force
    if chaud: C = C+np.array((20, 70, 130), 'f4')*(np.clip((np.arange(a.shape[0])-430)/300, 0, 1)[:, None, None]*chaud)*(C/255+.15)
    return np.dstack([np.clip(C, 0, 255)*a[..., None], a])
def pose(img, dec, S, pos, taille, corps=560., sol=None, axe=None, miroir=False, inc=0., occ=True, zb=.35, flou=0.):
    """S sprite éclairé ; pos au sol dans le décor ; taille en mètres pour « corps » pixels"""
    x, y, Z, k = dec.proj(pos); e = k*taille/corps; h, w = S.shape[:2]; ax = w/2 if axe is None else axe; ay = sol if sol else h
    if e < 1: n = 1/e; S = cv2.GaussianBlur(S, (0, 0), .42*n) if n > 1.35 else S
    c, s_ = math.cos(math.radians(inc))*e, math.sin(math.radians(inc))*e; g = -1 if miroir else 1
    M = np.float32([[c*g, s_, 0], [-s_*g, c, 0]]); M[0, 2] = x-M[0, 0]*ax-M[0, 1]*ay; M[1, 2] = y-M[1, 0]*ax-M[1, 1]*ay
    R = cv2.warpAffine(S, M, (W, H), flags=cv2.INTER_LINEAR if e < 1 else cv2.INTER_CUBIC)
    if occ: v = (dec.zv < Z-zb).astype('f4'); v = cv2.GaussianBlur(v, (0, 0), .8); R = R*(1-v[..., None])
    if flou: R = cv2.blur(R, (max(1, int(flou)), 1))
    return img*(1-R[..., 3:])+R[..., :3]
def ombre(img, dec, pos, r=.4, f=.55):
    x, y, Z, k = dec.proj(pos); d = ((XX-x)/(k*r))**2+((YY-y)/(k*r*.3))**2; return img*(1-f*np.exp(-d*1.6))[..., None]
def lueur(img, x, y, r, col, f):
    d = np.hypot(XX-x, YY-y)/r; return img+np.exp(-d*d*2.2)[..., None]*np.array(col, 'f4')*f
_bruit = None
def fumee(img, dec, p, t, f=.3, n=9, graine=0, vent=.35):
    """la fumée d'une cheminée, qui monte et s'effiloche"""
    global _bruit
    if _bruit is None: r = np.random.RandomState(3); _bruit = sum(cv2.resize(cv2.GaussianBlur(r.rand(256//2**i, 256//2**i).astype('f4'), (0, 0), 1), (256, 256), interpolation=2)*2**i for i in range(6)); _bruit = (_bruit-_bruit.min())/np.ptp(_bruit)
    A = np.zeros((H//2, W//2), 'f4')
    for i in range(n):
        u = ((t*.16+i/n+graine*.37) % 1); q = (p[0]+vent*u*4+.25*math.sin(i*2.1+u*5), p[1], p[2]+u*3.4); x, y, Z, k = dec.proj(q); R = k*(.14+.75*u)/2; x, y = x/2, y/2
        if not (-R*2 < x < W/2+R*2 and -R*2 < y < H/2+R*2): continue
        x0, x1, y0, y1 = max(0, int(x-2*R)), min(W//2, int(x+2*R)+1), max(0, int(y-2*R)), min(H//2, int(y+2*R)+1)
        if x1 <= x0 or y1 <= y0: continue
        gx, gy = XX[y0:y1, x0:x1]-x, YY[y0:y1, x0:x1]-y; b = cv2.remap(_bruit, (gx/R*36+i*70+t*9) % 255, (gy/R*36+128+t*14) % 255, 1); A[y0:y1, x0:x1] += np.exp(-(gx**2+gy**2)/R**2*1.5)*np.clip(b*1.9-.45, 0, 1)*min(1, u*7)*(1-u)**1.2
    A = 1-np.exp(-cv2.resize(A, (W, H))*f*3); A = A[..., None]; return img*(1-A)+np.array((168, 128, 112), 'f4')*A
def finir(img, noir=0.):
    b = cv2.resize(img, (W//4, H//4), interpolation=3); b = cv2.GaussianBlur(np.clip(b-150, 0, 255), (0, 0), 9); img = img+cv2.resize(b, (W, H))*.35
    return np.clip(img*VIG*(1-noir), 0, 255).astype('u1')
class Film:
    def __init__(s, f): s.f = f; s.p = subprocess.Popen(f'ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset medium -crf 16 -pix_fmt yuv420p {f}.tmp.mp4'.split(), stdin=subprocess.PIPE)
    def __call__(s, i): s.p.stdin.write(i.tobytes())
    def fin(s): s.p.stdin.close(); assert s.p.wait() == 0; os.rename(s.f+'.tmp.mp4', s.f)
def lune(dec, p, r):
    """une vraie lune, avec ses mers, à la place du disque blanc"""
    v = np.array(p, float)-dec.pos; Z = v@dec.d; x, y, R = map(float, (dec.w/2+dec.f*(v@dec.r)/Z, dec.h/2-dec.f*(v@dec.u)/Z, dec.f*r/Z*1.02))
    yy, xx = np.mgrid[0:dec.h, 0:dec.w].astype('f4'); d = np.hypot(xx-x, yy-y); a = np.clip(R-d+.5, 0, 1)[..., None]
    g = np.random.RandomState(8); n = sum(cv2.resize(cv2.GaussianBlur(g.rand(4*2**i, 4*2**i).astype('f4'), (0, 0), .7), (512, 512), interpolation=2)*.55**i for i in range(6)); n = (n-n.min())/np.ptp(n)
    t = cv2.remap(n, ((xx-x)/R*.5+.5)*511, ((yy-y)/R*.5+.5)*511, 1); mer = np.clip((t-.5)*4, 0, 1); bord = np.sqrt(np.clip(1-(d/R)**2, 0, 1))
    C = np.array((205, 238, 252), 'f4')*((.80+.2*bord)*(1-.24*mer)*(.94+.12*t))[..., None]
    h = np.exp(-np.clip(d-R, 0, None)/(R*.8))[..., None]*np.array((70, 58, 44), 'f4')*(d > R)[..., None]
    for k in ('F', 'L'):
        I = getattr(dec, k).astype('f4'); I = np.clip((I+h*.6)*(1-a)+C*a, 0, 255).astype('u1'); setattr(dec, k, I)
    dec.lune = (x, y, R)
import json
class DecorJeu(Decor):
    """un décor du jeu (image + profondeur du calcul) ; jour=True : l'image de jour"""
    def __init__(s, nom, larg=2048, jour=False, teinte=None):
        c = json.load(open(SR+nom+'.json'))['cam']; I = cv2.imread(f'/home/claude/game/dist/a/{nom}_j_b.webp') if jour else cv2.imread(SR+nom+'_on.jpg'); z = np.load(SR+nom+'.npz')['z'].astype('f4'); h = round(larg*9/16)
        s.F = cv2.resize(I, (larg, h), interpolation=cv2.INTER_AREA); s.z = cv2.resize(z, (larg, h), interpolation=cv2.INTER_NEAREST); s.h, s.w = h, larg; s.F = teinte(s.F.astype('f4')).clip(0, 255).astype('u1') if teinte else s.F
        zz = np.minimum(s.z, 1e5); s.L = s.F; s.m = np.ones((h, larg), 'f4'); s.zp = 1/cv2.GaussianBlur(1/zz, (0, 0), 7); s.zp = s.zp.astype('f4'); s.dl = (1/zz).astype('f4'); s.z0 = zz
        s.f = h/2/math.tan(math.radians(c['fov'])/2); p, l = np.array(c['pos'], float), np.array(c['look'], float); s.pos = p; d = l-p; s.d = d/np.linalg.norm(d); r = np.cross(s.d, (0, 0, 1)); s.r = r/np.linalg.norm(r); s.u = np.cross(s.r, s.d); s.zmin = float(np.percentile(zz, 1)); s.cam()
    def fond(s):
        X = (XX-W/2)/s.k+s.cx; Y = (YY-H/2)/s.k+s.cy; x, y = X, Y; R = lambda I, i=1: cv2.remap(I, x, y, i, borderMode=cv2.BORDER_REPLICATE)
        if s.tx or s.ty:
            for _ in range(3): i = s.f/R(s.zp); x = X+i*s.tx; y = Y-i*s.ty
        s.zv = R(s.z0, 0); s.mv = np.ones((H, W, 1), 'f4'); return R(s.F, 2).astype('f4')
    def sol(s, px, py):   # le point du sol visible au pixel (px, py) de l'image du décor
        z = float(s.z0[int(py), int(px)]); return s.pos+s.d*z+s.r*((px-s.w/2)/s.f*z)-s.u*((py-s.h/2)/s.f*z)
