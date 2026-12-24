# video_attaques.py <sortie.mp4> [debut fin] : les cinq attaques, montées image par image (24 i/s), effets, caméra et son
import cv2, numpy as np, json, math, sys, os, subprocess, wave
from PIL import Image, ImageDraw, ImageFont
W, H, FPS = 1280, 720, 24; AT = '/home/claude/sr/at/'; pi = math.pi; rng = np.random.default_rng(5)
FD = cv2.resize(cv2.imread(os.environ.get('FOND', '/home/claude/tq/fond_arene.png')), (1600, 900), interpolation=cv2.INTER_AREA).astype('f4')   # un peu plus grand que l'écran : la caméra peut bouger
MA = json.load(open(AT+'c_hugo/meta.json')); _S = {}
FT = lambda n, s: ImageFont.truetype(f'/tmp/{n}.ttf', s)
from fontTools.ttLib import TTFont
for n, f in (('alm', 'almendra-latin-700-normal'), ('ale', 'alegreya-sans-latin-800-normal')):
    if not os.path.exists(f'/tmp/{n}.ttf'): t = TTFont(f'/home/claude/game/dist/f/{f}.woff2'); t.flavor = None; t.save(f'/tmp/{n}.ttf')
def im(qui, n, s=1., fl=False):
    k = (qui, n, round(s, 3), fl)
    if k not in _S:
        a = cv2.imread(f'{AT}{qui}/{n}.png', cv2.IMREAD_UNCHANGED)
        if a is None:
            if not os.environ.get('ESSAI'): raise SystemExit(f'manque {qui}/{n}')
            q_ = {'c_baron': 'c_hugo/p_00', 'c_hugo': 'c_hugo/p_00', 'c_gav': 'c_gav/g_00', 'p_gav': 'c_gav/g_00', 'p_hugo': 'c_hugo/p_00'}[qui]; a = cv2.imread(f'{AT}{q_}.png', cv2.IMREAD_UNCHANGED); a = a[:, ::-1] if qui == 'c_baron' else a; a = cv2.resize(a, (1280, 720)) if qui[0] == 'p' else a
        a = a.astype('f4'); a[..., :3] *= a[..., 3:]/255
        if s != 1: a = cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_LINEAR)
        if fl: a = a[:, ::-1]
        _S[k] = a.astype('u1')
        if len(_S) > 260: _S.pop(next(iter(_S)))
    return _S[k].astype('f4')
sm = lambda a, b, x: (lambda t: t*t*(3-2*t))(min(1, max(0, (x-a)/(b-a)))); lerp = lambda a, b, t: a+(b-a)*t; out = lambda t: 1-(1-min(1, max(0, t)))**3; inn = lambda t: min(1, max(0, t))**2.2
def colle(D, a, x, y, al=1., teinte=None, f=1.):
    """a : image prémultipliée ; coin haut gauche (x, y)"""
    h, w = a.shape[:2]; x, y = int(round(x)), int(round(y)); x0, y0, x1, y1 = max(0, x), max(0, y), min(D.shape[1], x+w), min(D.shape[0], y+h)
    if x1 <= x0 or y1 <= y0: return
    s = a[y0-y:y1-y, x0-x:x1-x]; A = s[..., 3:]/255*al; c = s[..., :3]*f*al
    if teinte is not None: c = c*(1-teinte[1])+np.array(teinte[0], 'f4')*A*teinte[1]
    D[y0:y1, x0:x1] = D[y0:y1, x0:x1]*(1-A)+c
E_ = {'c_hugo': 1., 'c_gav': 1., 'c_baron': 1.09, 'c_chapeau': 1.}; ZP = .80   # échelle d'affichage
def ombre(D, x, y, r, al=.5):
    r = int(r); q = np.zeros((r, 4*r, 1), 'f4'); cv2.ellipse(q, (2*r, r//2), (int(1.5*r), int(r*.32)), 0, 0, 360, 1., -1); q = cv2.GaussianBlur(q, (0, 0), r*.16)[..., None]; x0, y0 = int(x-2*r), int(y-r//2)
    if x0 < 0 or y0 < 0 or x0+4*r > D.shape[1] or y0+r > D.shape[0]: return
    D[y0:y0+r, x0:x0+4*r] *= 1-q*al
def perso(D, qui, n, x, y, haut=0., al=1., teinte=None, f=1., omb=1., fl=False, z=1., rot=0.):
    s = ZP*E_[qui]*z; a = im(qui, n, s, fl); h, w = a.shape[:2]
    if omb: ombre(D, x, y, 46*s*(1-.35*min(1, haut/260)), .55*omb*(1-.6*min(1, haut/300)))
    if rot: a = cv2.warpAffine(a, cv2.getRotationMatrix2D((w/2, h*.6), rot, 1), (w, h))
    colle(D, a, x-w/2, y-haut-h+60*s, al, teinte, f*LUM(x))
LUM = lambda x: .98+.22*min(1, max(0, (x-700)/800))
# ------------------------------------------------ effets lumineux : dessinés sur un calque additif
def halo(G, x, y, r, c, k=1.):
    r = int(r); x, y = int(x), int(y); x0, y0, x1, y1 = max(0, x-r), max(0, y-r), min(G.shape[1], x+r), min(G.shape[0], y+r)
    if x1 <= x0 or y1 <= y0: return
    yy, xx = np.mgrid[y0:y1, x0:x1]; d = np.hypot(xx-x, yy-y)/r; G[y0:y1, x0:x1] += (np.clip(1-d, 0, 1)**2.2*k)[..., None]*np.array(c, 'f4')
def poly(G, P, c, flou=0., k=1.):
    P = np.array(P); m = 12+int(flou*3); x0, y0 = np.floor(P.min(0)).astype(int)-m; x1, y1 = np.ceil(P.max(0)).astype(int)+m; x0, y0, x1, y1 = max(0, x0), max(0, y0), min(G.shape[1], x1), min(G.shape[0], y1)
    if x1-x0 < 2 or y1-y0 < 2: return
    q = np.zeros((y1-y0, x1-x0), 'u1'); cv2.fillPoly(q, [np.round((P-[x0, y0])*16).astype('i4')], 255, cv2.LINE_AA, 4); q = q.astype('f4')/255
    if flou: q = cv2.GaussianBlur(q, (0, 0), flou)
    G[y0:y1, x0:x1] += q[..., None]*np.array(c, 'f4')*k
OR, BL, RO, VI, CY = (70, 170, 255), (235, 245, 255), (60, 70, 255), (255, 90, 170), (255, 220, 120)   # B, V, R
def eclat(G, x, y, t, r, c=OR, seed=1, n=12):
    """l'impact : étoile de pointes, anneau, éclair au centre ; t de 0 à 1"""
    if t < 0 or t >= 1: return
    R = np.random.default_rng(seed); k = (1-t)**1.6; halo(G, x, y, r*(1.1+.7*t), c, 260/255*k*.9); halo(G, x, y, r*.55*(1-t*.4), BL, 1.5*k); a0 = R.uniform(0, 6)
    for i in range(n):
        a = a0+2*pi*i/n+R.uniform(-.16, .16); L = r*R.uniform(.8, 1.9)*(.35+.65*out(t*2.4)); w = r*.10*R.uniform(.6, 1.2)*k; d = r*.12+L*.55*inn(t); u, v = np.array([math.cos(a), math.sin(a)*.86]), np.array([-math.sin(a), math.cos(a)*.86]); p = np.array([x, y]); P = [p+u*d-v*w*.3, p+u*(d+(L-d)*.35)-v*w, p+u*L, p+u*(d+(L-d)*.35)+v*w, p+u*d+v*w*.3]; poly(G, P, c, 3.2, 1.2*k); poly(G, P, BL, 0, 1.1*k)
    q = np.zeros(G.shape[:2], 'u1'); cv2.ellipse(q, (int(x*8), int(y*8)), (int(r*2.1*out(t*1.5)*8), int(r*1.8*out(t*1.5)*8)), 0, 0, 360, 255, max(1, int(9*(1-t)**2)), cv2.LINE_AA, 3); G += cv2.GaussianBlur(q, (0, 0), 1.2)[..., None].astype('f4')/255*np.array(c, 'f4')*k*.9
def etincelles(G, x, y, f, n=30, seed=2, c=OR, v0=15, g=.75, vie=20, dirx=.4):
    if f < 0 or f > vie: return
    R = np.random.default_rng(seed)
    for i in range(n):
        a = R.uniform(-pi, pi); v = v0*R.uniform(.3, 1.25); vx, vy = math.cos(a)*v+dirx*v0, math.sin(a)*v*.85-v0*.25; dr = .93; s = (1-dr**f)/(1-dr); s1 = (1-dr**(f+1.6))/(1-dr); L = vie*R.uniform(.45, 1)
        if f > L: continue
        k = (1-f/L)**.8; p = (x+vx*s, y+vy*s+g*f*f*.5); q = (x+vx*s1, y+vy*s1+g*(f+1.6)**2*.5); w = R.uniform(1.2, 3.4)*k; d = np.array([q[0]-p[0], q[1]-p[1]]); nd = np.hypot(*d)+1e-6; u = np.array([-d[1], d[0]])/nd*w; P = [np.array(p)-u*.3, np.array(q)-u, np.array(q)+d/nd*w*1.6, np.array(q)+u, np.array(p)+u*.3]; poly(G, P, c, 2.4, 1.3*k); poly(G, P, BL, 0, .9*k)
def poussiere(D, x, y, f, n=14, seed=3, vie=26, r=26, e=1.):
    if f < 0 or f > vie: return
    R = np.random.default_rng(seed); q = np.zeros(D.shape[:2], 'f4')
    for i in range(n): s = R.choice((-1, 1)); d = s*R.uniform(20, 150)*e*out(f/vie*1.3); rr = r*R.uniform(.5, 1.1)*(.5+f/vie*1.2); cv2.circle(q, (int(x+d), int(y-R.uniform(0, 26)*f/vie*1.4-rr*.35)), max(1, int(rr)), float(.30*(1-f/vie)**1.3), -1, cv2.LINE_AA)
    q = cv2.GaussianBlur(q, (0, 0), 9)[..., None]; D[:] = D*(1-q)+np.array((112, 124, 132), 'f4')*q
def griffe(G, x, y, f, s=1., seed=0, sens=1, c=RO):
    """trois entailles courbes qui se dessinent puis s'éteignent"""
    if f < 0 or f > 13: return
    dv = out((f+1)/3.); k = 1 if f < 4 else (1-(f-4)/9)**1.5
    for i in (-1, 0, 1):
        T = np.linspace(0, dv, 26); px = x+sens*(-120+235*T+i*34)*s+sens*22*np.sin(T*pi)*s; py = y+(-118+232*T-i*26)*s-46*np.sin(T*pi)*s; w = (15-3*abs(i))*s*np.sin(np.clip(T/max(dv, .01), 0, 1)*pi)**.75*(1 if f < 4 else .4+.6*k); C_ = np.stack([px, py], 1); tg = np.gradient(C_, axis=0); tg /= np.linalg.norm(tg, axis=1, keepdims=True)+1e-6; nr = np.stack([-tg[:, 1], tg[:, 0]], 1); P = np.concatenate([C_+nr*w[:, None], (C_-nr*w[:, None]*.35)[::-1]]); poly(G, P, c, 9, 1.5*k); poly(G, P, (120, 170, 255), 2.5, .9*k); P2 = np.concatenate([C_+nr*w[:, None]*.55, (C_-nr*w[:, None]*.1)[::-1]]); poly(G, P2, BL, 0, 1.3*k)
def lignes(G, x, y, f, c=BL, n=46, k=.5, r0=.42):   # lignes de vitesse vers le centre
    R = np.random.default_rng(int(f)//2+100)
    for i in range(n): a = 2*pi*(i+R.uniform(0, 1))/n; r = 760*R.uniform(r0, r0+.35); w = R.uniform(1.5, 8); u = np.array([math.cos(a), math.sin(a)]); v = np.array([-u[1], u[0]]); p = np.array([x, y]); poly(G, [p+u*r, p+u*950+v*w, p+u*950-v*w], c, 0, k*R.uniform(.35, 1))
def onde(D, G, x, y, f, n=5, ec=5, v=30, seed=0):
    """le feulement : des fronts d'onde psychiques qui déforment l'image et rayonnent"""
    yy, xx = np.mgrid[0:D.shape[0]:2, 0:D.shape[1]:2].astype('f4'); dx, dy = xx-x, (yy-y)*1.12; d = np.hypot(dx, dy)+1e-3; an = np.arctan2(dy, dx); cone = np.clip(1.5-np.abs(an)*.95, 0, 1); cone = cone*cone*(3-2*cone); dep = np.zeros_like(d); lum = np.zeros(d.shape+(3,), 'f4')
    for i in range(n):
        r = (f-i*ec)*v
        if r < 0 or r > 1150: continue
        am = (1-r/1150)**.8; wob = 2.2*np.sin(an*9+i*2+f*.7); e = np.exp(-((d-r-wob)/22)**2)*(1+.25*np.sin(an*46+i*3+f*1.3)**2); dep += 26*am*e*cone; e2 = np.exp(-((d-r-wob)/6.5)**2)*cone*am+np.exp(-((d-r+26-wob)/4)**2)*cone*am*.35; lum += e2[..., None]*np.array(CY if i % 2 else VI, 'f4')*1.15+(e*cone*am*.5)[..., None]*np.array(VI, 'f4')
    if dep.max() > .1:
        mx = cv2.resize(-(dx/d)*dep, (D.shape[1], D.shape[0])); my = cv2.resize(-(dy/d)*dep, (D.shape[1], D.shape[0])); Y, X = np.mgrid[0:D.shape[0], 0:D.shape[1]].astype('f4'); D[:] = cv2.remap(D, X+mx, Y+my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    G += cv2.resize(lum, (D.shape[1], D.shape[0]))
def ruban(G, P, w, c, k=1.):
    P = np.array(P, 'f4')
    if len(P) < 3: return
    t = np.gradient(P, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True)+1e-6; n = np.stack([-t[:, 1], t[:, 0]], 1); W_ = (w*np.linspace(0, 1, len(P))**.8)[:, None]; poly(G, np.concatenate([P+n*W_, (P-n*W_)[::-1]]), c, 6, .8*k); poly(G, np.concatenate([P+n*W_*.35, (P-n*W_*.35)[::-1]]), BL, 0, .5*k)
def texte(D, t, x, y, s, c=(255, 226, 150), al=1., f='alm', ct=(30, 14, 8), ep=5, ancre='mm'):
    if al <= 0: return
    F = FT(f, s); l = F.getbbox(t); w, h = l[2]+60, s*2; I = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ImageDraw.Draw(I).text((w/2, h/2), t, font=F, fill=c+(255,), anchor='mm', stroke_width=ep, stroke_fill=ct+(255,)); a = np.array(I).astype('f4'); a = a[..., [2, 1, 0, 3]]; a[..., :3] *= a[..., 3:]/255; colle(D, a, x-w/2, y-h/2, al)
JEU = os.environ.get('JEU'); PEND = []; COUPS = []; NF = [0]
def nombre(D, v, x, y, f, c=(255, 236, 170), s=74):
    if JEU:   # dans le jeu, les chiffres sont écrits par le combat lui-même : on note seulement l'instant et l'endroit
        if 0 <= f < 1 and not any(q[0] == v for q in COUPS+PEND): PEND.append((v, x, y))
        return
    if f < 0 or f > 26: return
    p = 1+.55*max(0, 1-f/5); yy = y-46*out(f/8)+(10*math.sin(min(1, f/10)*pi)); texte(D, str(v), x, yy, int(s*p), c, 1-sm(18, 26, f), 'ale', (70, 18, 10), 6)
# ------------------------------------------------ une image : décor, scène, lumière, caméra, titres
SON = []; T0 = [0]
def son(nom, f, vol=1.): SON.append((nom, T0[0]+f, vol))
class Plan:
    def __init__(s, sombre=0., teinte=None): s.D = FD.copy(); s.G = np.zeros((900, 1600, 3), 'f4'); s.D *= 1-sombre; s.zoom = 1.; s.cx, s.cy = 800, 470; s.tr = 0.; s.bandes = 0.; s.blanc = 0.; s.titre = None; s.tfin = 34; s.sur = []; s.rot = 0.
    def fin(s, f):
        D = s.D; g = cv2.GaussianBlur(cv2.resize(s.G, None, fx=.25, fy=.25, interpolation=cv2.INTER_AREA), (0, 0), 7); G = s.G+cv2.resize(g, (1600, 900))*.75; D = 255-(255-np.clip(D, 0, 255))*np.exp(-G/255*1.15)   # addition douce : les couleurs ne brûlent pas
        z = s.zoom*1280/1600*1.12; tx, ty = (rng.normal(0, s.tr, 2) if s.tr else (0, 0)); hw, hh = 640/z, 360/z; cx = min(1600-hw-2, max(hw+2, s.cx))+tx; cy = min(900-hh-2, max(hh+2, s.cy))+ty
        M = cv2.getRotationMatrix2D((cx, cy), s.rot, z); M[0, 2] += 640-cx; M[1, 2] += 360-cy; O = cv2.warpAffine(D, M, (W, H), flags=cv2.INTER_LINEAR if z > .9 else cv2.INTER_AREA, borderMode=cv2.BORDER_REFLECT)
        s.M = M
        while PEND: v_, x_, y_ = PEND.pop(); COUPS.append((v_, NF[0], (M[0, 0]*x_+M[0, 1]*y_+M[0, 2])/W, (M[1, 0]*x_+M[1, 1]*y_+M[1, 2])/H))
        if JEU: s.titre = None
        [q(O, lambda x, y: (M[0, 0]*x+M[0, 1]*y+M[0, 2], M[1, 0]*x+M[1, 1]*y+M[1, 2])) for q in s.sur]
        yy, xx = np.mgrid[-1:1:720j, -1:1:1280j]; global _VG
        if '_VG' not in globals(): _VG = (1-(0. if JEU else .30)*np.clip((xx**2+yy**2)-.55, 0, 1.2))[..., None].astype('f4')
        O = O*_VG
        if s.blanc: O = O+(255-O)*min(1, s.blanc)
        b = int(86*s.bandes)
        if b: O[:b] = 0; O[H-b:] = 0
        if s.titre: t, k = s.titre; al = sm(0, 5, k)*(1-(sm(32, 40, k) if s.bandes else sm(s.tfin-7, s.tfin, k))); y = int(78+56*s.bandes); q = np.zeros((H, W, 1), 'f4'); cv2.rectangle(q, (330, y-38), (950, y+38), 1., -1); q = cv2.GaussianBlur(q, (0, 0), 26)[..., None]*.62*al; O = O*(1-q); texte(O, t, W/2+(1-out(k/7))*-60, y, 58, al=al)
        return np.clip(O, 0, 255).astype('u1')
X_H, Y_H, X_G, Y_G, X_B, Y_B = 455, 640, 600, 740, 1130, 665
idle = lambda n, f, d=0: f'g_{(f+d)%16:02d}'
def scene(p, f, H_=None, G_=None, B_=None, ordre='BHG'):
    """les trois combattants ; chaque dict remplace la pose d'attente"""
    for o in ordre:
        q, d = {'H': ('c_hugo', dict(n=idle('h', f), x=X_H, y=Y_H)), 'G': ('c_gav', dict(n=idle('g', f, 5), x=X_G, y=Y_G)), 'B': ('c_baron', dict(n=idle('b', f, 9), x=X_B, y=Y_B))}[o]; r = {'H': H_, 'G': G_, 'B': B_}[o]
        if r == 0: continue
        d.update(r or {}); perso(p.D, q, **d)
def coup_baron(k, g=1., anim='t', n=15):   # le Baron encaisse k images après l'impact
    if k < 0: return None
    i = min(n-1, int(k)); fl = max(0, 1-k/3.5); return dict(n=f'{anim}_{i:02d}', x=X_B+g*26*math.sin(min(1, k/12)*pi)+(3*(-1)**int(k) if k < 6 else 0), teinte=((255, 255, 255), .85*fl) if fl else None)
fig = lambda k, a, d: k if k < a else a if k < a+d else k-d   # arrêt sur image à l'impact
# ---------------- 1. coup de poing
def poing():
    n = 92; son('course', 8, .7); son('arme', 27, .6); son('coup', 40, 1.); 
    for f in range(n):
        p = Plan(); p.titre = ('Coup de poing', f); IM_ = 40; k = f-IM_; ki = fig(k, 1, 4) if k >= 0 else k; x1 = X_B-222
        if f < 26: u = sm(8, 25, f); h = dict(n=f'r_{int(max(0, f-8)*.62)%10:02d}' if f >= 8 else idle('h', f), x=lerp(X_H, x1, u))
        elif f < 60: i = f-26 if f < IM_ else 14+ki if k < 9 else 14+k-4; i = min(24, i*(12/14) if i < 14 else 12+(i-14)); h = dict(n=f'p_{int(i):02d}', x=x1+(18*sm(36, 40, f)))
        else: u = sm(62, 78, f); j = int((f-62)*.6)%10; h = dict(n=f'r_{j:02d}' if 62 <= f < 78 else idle('h', f), x=lerp(x1+18, X_H, u), fl=62 <= f < 78)
        scene(p, f, H_=h, B_=coup_baron(ki) if 0 <= ki < 15 else None, ordre='BHG'); hx, hy = X_B-26, Y_B-262
        if 8 <= f < 26: poussiere(p.D, h['x']-40, Y_H, (f-8) % 9*2.4, 5, f//9, r=15, e=.4)
        if 37 <= f < 41: ruban(p.G, [(x1+20+130*t, Y_H-300+58*(1-t)) for t in np.linspace(0, (f-36)/4, 12)], 16, OR, .9)
        if ki >= 0: eclat(p.G, hx, hy, ki/11, 92, OR, 4); etincelles(p.G, hx, hy, ki, 34, 7); p.tr = 9*max(0, 1-ki/9); p.blanc = .5 if k == 0 else 0; nombre(p.D, 64, X_B, Y_B-420, ki-1)
        p.zoom = 1+.22*sm(18, 38, f)*(1-sm(52, 70, f)); p.cx = lerp(800, 1010, sm(16, 36, f)*(1-sm(56, 76, f))); p.cy = lerp(470, 480, sm(16, 36, f)); yield p.fin(f)
# ---------------- 2. lancer de chapeau (petite cinématique)
def gros_plan(qui, n, f, tot, fond, zoom=(1., 1.1), dx=0, lum=1., extra=None):
    """un plan serré : fond de lumière en mouvement, personnage détouré, bandes noires"""
    D = np.zeros((H, W, 3), 'f4'); yy, xx = np.mgrid[0:H, 0:W].astype('f4'); u = np.hypot((xx-640)/900, (yy-330)/620)[..., None]; c0, c1, cl = (np.array(c, 'f4') for c in fond); D[:] = c0*(1-np.clip(u, 0, 1))+c1*np.clip(u, 0, 1); G = np.zeros((H, W, 3), 'f4'); lignes(G, 640, 330, f*1.5, cl, 60, .55, .30); D += cv2.GaussianBlur(G, (0, 0), 1.2)
    z = lerp(zoom[0], zoom[1], f/max(1, tot-1)); a = im(qui, n, 1.); M = cv2.getRotationMatrix2D((640, 380), 0, z); M[0, 2] += dx; a = cv2.warpAffine(a, M, (W, H)); lis = cv2.GaussianBlur(a[..., 3], (0, 0), 26)[..., None]/255; D += lis*np.array(fond[2], 'f4')*.35; colle(D, a, 0, 0, 1, None, lum); G = np.zeros((H, W, 3), 'f4'); extra and extra(D, G); g = cv2.GaussianBlur(G, (0, 0), 9); D = 255-(255-np.clip(D, 0, 255))*np.exp(-(G+g*.7)/255*1.15); D[:86] = 0; D[-86:] = 0; return np.clip(D, 0, 255).astype('u1')
def etoile(G, x, y, r, k):   # reflet en croix
    for a in (0, pi/2): u = np.array([math.cos(a), math.sin(a)]); v = np.array([-u[1], u[0]]); p = np.array([x, y]); poly(G, [p-u*r, p+v*r*.05, p+u*r, p-v*r*.05], BL, 1.2, 1.6*k)
    halo(G, x, y, r*.5, OR, 1.*k)
def _dch():   # écart entre l'ancre de l'image du chapeau et son milieu
    a = im('c_chapeau', 'v_00', ZP); ys, xs = np.where(a[..., 3] > 20); return np.array([a.shape[1]/2-(xs.min()+xs.max())/2, a.shape[0]*.64-(ys.min()+ys.max())/2])
def chapeau():
    DCH = _dch()
    son('titre', 0, .7); son('scint', 16, .8)
    for f in range(12): p = Plan(.25*sm(0, 11, f)); p.titre = ('Lancer de chapeau', f); p.bandes = sm(2, 11, f); scene(p, f, G_=dict(n=idle('g', f, 5), x=300, y=Y_G-10)); p.zoom = 1+.5*sm(2, 12, f); p.cx = lerp(800, X_H+40, sm(2, 12, f)); p.cy = lerp(470, 440, sm(2, 12, f)); yield p.fin(f)
    T0[0] += 12
    for f in range(30):
        i = min(17, int(f*.62)); yield gros_plan('p_hugo', f'a_{i:02d}', f, 30, ((30, 74, 128), (8, 12, 30), (110, 170, 230)), (1.0, 1.12), 0, 1., lambda D, G: etoile(G, 560, 205, 150*math.sin(min(1, max(0, (f-6)/11))*pi), math.sin(min(1, max(0, (f-6)/11))*pi)))
    T0[0] += 30; son('arme', 14, .8); son('lance', 34, 1.); son('chap', 47, 1.); son('retour', 50, .8); son('attrape', 77, .8)
    HX = X_H+30; GL = lambda f: dict(n=idle('g', f, 5), x=300, y=Y_G-10); n = 118; TR = []
    for f in range(n):
        p = Plan(.25*(1-sm(34, 48, f))); p.bandes = 1-sm(92, 104, f); IM_ = 47; k = f-IM_; ki = fig(k, 1, 4) if k >= 0 else k; g = f if k < 0 else IM_+ki
        i = f+0 if f < 51 else None; hn = f'h_{max(0, f+0):02d}' if f < 51 else 'h_50' if g < 73 else f'i_{min(22, g-73):02d}' if g-73 < 23 else idle('h', f); m0 = MA['h_35']['chap']; d0 = np.array([HX+m0[0]*ZP, Y_H-m0[1]*ZP])+DCH; m1 = MA['i_02']['chap']; d1 = np.array([HX+m1[0]*ZP, Y_H-m1[1]*ZP])+DCH; b = np.array([X_B-20, Y_B-310])
        scene(p, f, G_=GL(f), H_=dict(n=hn, x=HX if f > 8 else lerp(X_H, HX, f/8)), B_=coup_baron(ki) if 0 <= ki < 15 else None)
        pos = None
        if 36 <= g < 47: t = (g-35)/12; pos = d0*(1-t)+b*t+np.array([0, -36*math.sin(t*pi)])
        elif 47 <= g < 75: t = (g-47)/28; t = t*t*(3-2*t)*.6+t*.4; pos = b*(1-t)+d1*t+np.array([0, -178*math.sin(t**.9*pi)])
        if pos is not None:
            TR.append(tuple(pos)); ruban(p.G, TR[-11:], 30 if g < 47 else 18, OR, .75 if g < 47 else .4)
            for j, al in ((3, .16), (2, .26), (1, .4)):
                if len(TR) > j and g < 47: a = im('c_chapeau', f'v_{((g-j)*2)%12:02d}', ZP); colle(p.D, a, TR[-1-j][0]-a.shape[1]/2, TR[-1-j][1]-a.shape[0]*.64, al)
            a = im('c_chapeau', f'v_{(g*2 if g < 47 else g)%12:02d}', ZP); colle(p.D, a, pos[0]-a.shape[1]/2, pos[1]-a.shape[0]*.64, 1.)
        if ki >= 0: eclat(p.G, b[0], b[1], ki/12, 96, OR, 9, 14); etincelles(p.G, b[0], b[1], ki, 40, 17, OR, 17); p.tr = 10*max(0, 1-ki/9); p.blanc = .55 if k == 0 else 0; nombre(p.D, 96, X_B+140, Y_B-330, ki-1)
        if 76 <= g < 84: eclat(p.G, d1[0], d1[1], (g-76)/8, 26, CY, 3, 8)
        s1 = sm(33, 45, f); s2 = sm(58, 76, f); p.zoom = lerp(lerp(1.42, 1.3, s1), 1.24, s2)*(1-0)+(1-lerp(lerp(1.42, 1.3, s1), 1.24, s2))*sm(94, 110, f); p.cx = lerp(lerp(lerp(X_H+20, 1040, s1), X_H+130, s2), 800, sm(94, 110, f)); p.cy = lerp(lerp(470, 430, s1), 470, s2); yield p.fin(f)
# ---------------- 3. coup de griffe
def griffes():
    n = 84; son('bond', 6, .7); son('griffe', 17, 1.); son('griffe', 27, 1.); xa = X_B-150
    for f in range(n):
        p = Plan(); p.titre = ('Coup de griffe', f); p.tfin = 17; k1, k2 = f-18, f-28
        if f < 18: i = f; u = sm(6, 15, f); g = dict(n=f'c_{i:02d}', x=lerp(X_G, xa, u), y=lerp(Y_G, Y_B+22, u), haut=118*math.sin(u*pi)*(5 < f < 16))
        elif f < 21: g = dict(n=f'c_{18+(f-18)//2:02d}', x=xa+6, y=Y_B+22)
        elif f < 28: g = dict(n=f'c_{(12, 12, 13, 14, 14, 15, 16)[f-21]:02d}', x=xa+10, y=Y_B+22, haut=34*math.sin((f-21)/7*pi))
        elif f < 44: g = dict(n=f'c_{min(30, 17+(f-28)*.8):02.0f}', x=xa+18, y=Y_B+22)
        else: u = sm(46, 64, f); g = dict(n=f'r_{int((f-46)*.75)%10:02d}' if 46 <= f < 64 else idle('g', f, 5), x=lerp(xa+18, X_G, u), y=lerp(Y_B+22, Y_G, u), fl=46 <= f < 64)
        B_ = coup_baron(k2, 1.2) if 0 <= k2 < 15 else coup_baron(k1, .6) if 0 <= k1 < 10 else None; scene(p, f, G_=g, B_=B_); cx, cy = X_B-6, Y_B-235; griffe(p.G, cx, cy, k1, 1., 0, 1); griffe(p.G, cx, cy+6, k2, 1.12, 1, -1); etincelles(p.G, cx, cy, k1, 18, 21, RO, 13, .7, 14); etincelles(p.G, cx, cy, k2, 30, 22, RO, 16, .7, 18)
        for kk, v in ((k1, 38), (k2, 47)): nombre(p.D, v, X_B-40+(96 if v == 47 else 0), Y_B-372, kk)
        p.tr = 7*max(max(0, 1-k1/6) if k1 >= 0 else 0, max(0, 1-k2/8)*1.2 if k2 >= 0 else 0); p.blanc = .35 if k1 == 0 or k2 == 0 else 0; p.zoom = 1+.3*sm(6, 18, f)*(1-sm(44, 62, f)); p.cx = lerp(800, 1060, sm(6, 18, f)*(1-sm(46, 64, f))); p.cy = 490; yield p.fin(f)
# ---------------- 4. feulement (petite cinématique)
def feulement():
    son('titre', 0, .7)
    for f in range(20): p = Plan(.35*sm(2, 18, f)); p.titre = ('Feulement', f); p.bandes = sm(2, 11, f); scene(p, f, G_=dict(n=f'f_{min(10, int(f*.55)):02d}')); p.zoom = 1+.62*sm(2, 19, f); p.cx = lerp(800, X_G+10, sm(2, 19, f)); p.cy = lerp(470, 600, sm(2, 19, f)); yield p.fin(f)
    T0[0] += 20; son('grogne', 0, .8); son('feule', 15, 1.)
    for f in range(40):
        i = min(20, int(f*.62)) if f < 32 else 16+f % 5; tr = 0 if f < 18 else (rng.normal(0, 5))
        def ex(D, G):
            if f > 17: lignes(G, 640, 400, f*3, VI, 40, .9, .34); halo(G, 640, 420, 420, VI, .20+.08*math.sin(f*2.))
        yield gros_plan('p_gav', f'a_{i:02d}', f, 40, ((96, 34, 58), (26, 6, 14), (210, 90, 150)) if f > 17 else ((26, 52, 84), (8, 10, 22), (90, 130, 170)), (.80, .87), tr, 1., ex)
    T0[0] += 40; son('onde', 2, 1.); son('psy', 16, .9); n = 100; mx, my = X_G+62, Y_G-150
    for f in range(n):
        p = Plan(.35*(1-sm(58, 78, f))); p.bandes = 1-sm(70, 84, f); gn = f'f_{22+f%18:02d}' if f < 48 else f'f_{min(50, 40+(f-48)):02d}' if f < 59 else idle('g', f, 5); k = f-17
        bn = None if k < 0 else dict(n=f'e_{min(32, k if k < 24 else k if k > 46 else 18+k%6) if k < 47 else min(32, 24+k-47):02d}', x=X_B+min(46, k*1.6)*(1-sm(52, 72, f))+(5*(-1)**f if k < 40 else 0), teinte=((255, 120, 190), .28*(1-sm(40, 58, f))+.4*max(0, 1-k/4)))
        if k >= 56: bn = None
        scene(p, f, G_=dict(n=gn, x=X_G+(2.5*(-1)**f if f < 46 else 0)), B_=bn); onde(p.D, p.G, mx, my, f, 10, 4.5, 34)
        if f < 48: halo(p.G, mx, my, 150+20*math.sin(f), VI, .55)
        if 0 <= k < 46:   # spirales autour de la tête du Baron
            for j in range(3): T = np.linspace(0, 1, 22); a = k*.32+j*2.1+T*2.6; r = 74+18*math.sin(k*.4+j); P = np.stack([X_B+30+np.cos(a)*r, Y_B-342+np.sin(a)*r*.38], 1); ruban(p.G, P, 5, CY if j % 2 else VI, .9)
        nombre(p.D, 118, X_B+135, Y_B-330, k-6, (226, 200, 255)); p.tr = 5*(f < 44)*(1-f/60); s1 = sm(4, 24, f); p.zoom = lerp(1.4, 1.08, s1)*(1-sm(70, 90, f))+sm(70, 90, f); p.cx = lerp(X_G+120, 860, s1); p.cy = lerp(610, 520, s1); yield p.fin(f)
# ---------------- 5. le duo (petite cinématique)
def duo():
    son('titre', 0, .8); son('course', 34, .8); son('bond', 55, .8); son('bond', 68, 1.); xh = X_H+150; dos_ = 132
    for f in range(76):
        p = Plan(.3*sm(4, 20, f)); p.titre = ('Le grand bond', f); p.bandes = sm(2, 12, f); kn = f'k_{min(14, max(0, f-8)):02d}' if f < 60 else f'k_{min(32, 14+f-60):02d}'; h = dict(n=kn if f >= 8 else idle('h', f), x=lerp(X_H, xh, sm(0, 10, f)), y=Y_H+30*sm(0, 10, f))
        if f < 34: u = sm(6, 26, f); g = dict(n=f'r_{int(f*.7)%10:02d}' if 6 <= f < 26 else idle('g', f, 5), x=lerp(X_G, 262, u), y=lerp(Y_G, Y_H+44, u), fl=6 <= f < 26)
        elif f < 53: u = (f-34)/19; g = dict(n=f'r_{int((f-34)*.95)%10:02d}', x=lerp(262, xh-112, u**1.15), y=Y_H+44); poussiere(p.D, g['x']-30, Y_H+44, (f % 6)*3.2, 6, f//6, r=15, e=.4)
        elif f < 62: u = (f-53)/9; g = dict(n=f'd_{min(9, f-53):02d}', x=lerp(xh-112, xh-28, u), y=Y_H+44, haut=dos_*out(u*1.05)+52*math.sin(u*pi))
        elif f < 67: g = dict(n=f'd_{9+(f-62):02d}', x=xh-28, y=Y_H+44, haut=dos_-8*math.sin((f-62)/5*pi), omb=0)
        else: u = (f-67)/9; g = dict(n=f'd_{min(24, 14+(f-67)):02d}', x=lerp(xh-28, xh+70, u), y=Y_H+44, haut=dos_+360*out(u*.9), omb=0)
        scene(p, f, H_=h, G_=g, ordre='BHG'); 
        if f >= 53 and f < 60: eclat(p.G, xh-60, Y_H+44-dos_*sm(53, 60, f), (f-53)/7, 26, CY, 5, 8)
        if f >= 67: eclat(p.G, xh-28, Y_H+44-dos_, (f-67)/8, 60, OR, 6, 12); ruban(p.G, [(lerp(xh-28, g['x'], t), lerp(Y_H+44-dos_, Y_H-20-g['haut'], t)) for t in np.linspace(0, 1, 10)], 24, CY, .8)
        s1 = sm(4, 20, f); s2 = sm(34, 52, f); p.zoom = 1+.24*s1+.06*s2; p.cx = lerp(lerp(800, 420, s1), xh+40, s2); p.cy = lerp(470, 560, s1)-90*sm(50, 60, f)-170*sm(65, 74, f); yield p.fin(f)
    T0[0] += 76; son('scint', 2, .9); son('ralenti', 0, .9)
    for f in range(34):
        i = min(16, int(f*.5)); yield gros_plan('p_gav', f'b_{i:02d}', f, 34, ((120, 70, 46), (30, 14, 14), (235, 205, 150)), (.80, .86), 0, 1.05, lambda D, G: (halo(G, 830, 170, 330, CY, .5), etoile(G, 800, 300, 170*math.sin(min(1, f/20)*pi), math.sin(min(1, f/20)*pi))))
    T0[0] += 34; son('chute', 0, 1.); son('griffe', 11, 1.); son('enorme', 12, 1.); n = 120; xi, yi = X_B-60, Y_B+20
    for f in range(n):
        IM_ = 12; k = f-IM_; ki = fig(k, 1, 7) if k >= 0 else k; p = Plan(.3*(1-sm(50, 74, f))+(.35 if 0 <= k < 7 else 0)); p.bandes = 1-sm(82, 96, f)
        if k < 0: t = f/IM_; gx, gh = lerp(X_B-420, xi-52, t), lerp(620, 128, t**1.5); g = dict(n=f'd_{38+int(t*8):02d}', x=gx, y=yi, haut=gh)
        elif ki < 5: g = dict(n=f'd_{46+min(4, ki):02d}', x=xi-50, y=yi, haut=128*(1-ki/5)**1)
        elif f < 62: g = dict(n=f'd_{min(54, 50+ki-5):02d}', x=xi-60, y=yi)
        elif f < 84: u = sm(64, 84, f); g = dict(n=f'r_{int((f-64)*.75)%10:02d}' if f >= 64 else 'd_56', x=lerp(xi-60, X_G, u), y=lerp(yi, Y_G, u), fl=f >= 64)
        else: g = dict(n=idle('g', f, 5), x=X_G, y=Y_G)
        hk = f'k_{min(42, 32+max(0, f-30)):02d}' if f < 41 else None; u = sm(42, 56, f); h = dict(n=hk or (f'r_{int((f-42)*.6)%10:02d}' if f < 56 else idle('h', f)), x=lerp(X_H+150, X_H, u), y=lerp(Y_H+30, Y_H, u), fl=42 <= f < 56)
        bv = None if k < 0 else dict(n=f'v_{min(22, ki):02d}' if f < 92 else idle('b', f, 9) if f > 108 else f'v_{max(16, 22-(f-92)//3):02d}', x=X_B+96*out(ki/12)*(1-sm(94, 112, f)), haut=54*math.sin(min(1, ki/12)*pi), teinte=((255, 255, 255), .9*max(0, 1-ki/4)) if ki < 4 else None)
        scene(p, f, H_=h, G_=g, B_=bv, ordre='BHG' if k >= 0 else 'BHG'); cx, cy = X_B-10, Y_B-255
        if k < 0: ruban(p.G, [(lerp(X_B-420, xi-52, t)+18, yi-140-lerp(620, 128, t**1.5)) for t in np.linspace(max(0, f/12-.55), f/12, 14)], 44, CY, 1.1); lignes(p.G, 860, 480, f*2, CY, 40, .3, .5)
        else:
            griffe(p.G, cx, cy, ki, 1.7, 3, 1, OR); eclat(p.G, cx, cy, ki/16, 185, OR, 12, 20); eclat(p.G, cx, cy, (ki-3)/16, 130, CY, 13, 14); etincelles(p.G, cx, cy, ki, 80, 31, OR, 25, .8, 28); etincelles(p.G, cx, cy, ki-2, 40, 32, CY, 18, .8, 26); poussiere(p.D, X_B+20, Y_B+6, ki-3, 26, 5, 36, 38, 1.9)
            if 3 <= ki < 26: q = np.zeros((900, 1600), 'u1'); r = 520*out((ki-3)/18); cv2.ellipse(q, (X_B+10, Y_B+8), (int(r), int(r*.24)), 0, 0, 360, 255, max(1, int(16*(1-(ki-3)/23))), cv2.LINE_AA); p.G += cv2.GaussianBlur(q, (0, 0), 3)[..., None].astype('f4')/255*np.array(OR, 'f4')*(1-(ki-3)/23)
            nombre(p.D, 287, X_B+40, Y_B-350, (ki-2)*.62, (255, 214, 90), 116); p.tr = 19*max(0, 1-ki/18); p.blanc = 1. if k == 0 else .6 if k == 1 else 0
        s2 = sm(56, 84, f); p.zoom = lerp(1.3 if k >= 0 else 1.18, 1., s2)+(.12*max(0, 1-ki/6) if k >= 0 else 0); p.cx = lerp(1030, 800, s2); p.cy = lerp(lerp(330, 480, sm(0, 12, f)), 470, s2); p.rot = 2.2*max(0, 1-ki/10)*(-1)**f if 0 <= k < 10 else 0; yield p.fin(f)
# ------------------------------------------------ le son, fabriqué ici
SR = 44100
def bruit(n, a, b): x = np.random.default_rng(int(a+b)).normal(0, 1, n); F_ = np.fft.rfft(x); q = np.fft.rfftfreq(n, 1/SR); F_ *= 1/(1+(a/np.maximum(q, 1))**4)/(1+(q/b)**4); x = np.fft.irfft(F_, n); return x/np.abs(x).max()
def sfx(nom):
    s = lambda d: (int(SR*d), np.arange(int(SR*d))/SR); sw = lambda t, f0, f1, d: np.sin(2*pi*np.cumsum(f0*(f1/f0)**np.clip(t/d, 0, 1))/SR); ev = lambda t, a, d: np.clip(t/a, 0, 1)*np.exp(-np.maximum(t-a, 0)/d)
    if nom == 'course': n, t = s(.75); return sum(np.roll(bruit(n, 200, 1800)*ev(t, .004, .03), int(SR*.115*i))*(t > .115*i) for i in range(6))*.5
    if nom == 'arme': n, t = s(.35); return bruit(n, 500, 2200)*np.sin(np.clip(t/.35, 0, 1)*pi)**2*.35
    if nom == 'coup': n, t = s(.7); return (sw(t, 170, 42, .16)*ev(t, .003, .14)*1.2+bruit(n, 300, 5200)*ev(t, .001, .035)*1.+bruit(n, 60, 500)*ev(t, .002, .12)*.8)*.9
    if nom == 'enorme': n, t = s(2.2); return (sw(t, 150, 26, .5)*ev(t, .003, .55)*1.4+bruit(n, 200, 6500)*ev(t, .001, .09)+bruit(n, 40, 420)*ev(t, .004, .7)*1.1)*1.05
    if nom == 'titre': n, t = s(1.3); return (sum(np.sin(2*pi*f*t)*a for f, a in ((392, .5), (587, .35), (784, .25)))*ev(t, .02, .4)+bruit(n, 2500, 9000)*ev(t, .3, .25)*.18)*.32
    if nom == 'scint': n, t = s(1.); return sum(np.sin(2*pi*f*t)*a for f, a in ((2637, .5), (3951, .4), (5274, .25)))*ev(t, .004, .22)*.3
    if nom == 'lance': n, t = s(.55); return bruit(n, 500, 5200)*np.sin(np.clip(t/.55, 0, 1)*pi)**1.6*(1+.6*np.sin(2*pi*22*t))*.6
    if nom == 'chap': n, t = s(.6); return (np.sin(2*pi*430*t)*ev(t, .002, .05)+np.sin(2*pi*690*t)*ev(t, .002, .035)*.5+bruit(n, 300, 4200)*ev(t, .001, .04)+sw(t, 140, 55, .1)*ev(t, .003, .12))*.75
    if nom == 'retour': n, t = s(1.15); return bruit(n, 500, 3400)*np.sin(np.clip(t/1.15, 0, 1)*pi)**1.2*(1+.8*np.sin(2*pi*13*t))*.3
    if nom == 'attrape': n, t = s(.25); return bruit(n, 300, 2600)*ev(t, .002, .035)*.7
    if nom == 'bond': n, t = s(.4); return bruit(n, 300, 1900)*np.sin(np.clip(t/.4, 0, 1)*pi)**1.5*.5
    if nom == 'griffe': n, t = s(.45); return sum(np.roll(bruit(n, 1800, 9500+i*300)*ev(t, .012, .05), int(SR*.03*i))*(t > .03*i) for i in range(3))*.85+sw(t, 190, 70, .1)*ev(t, .003, .08)*.5
    if nom == 'grogne': n, t = s(.75); return np.sign(np.sin(2*pi*(62+8*np.sin(2*pi*5*t))*t))*bruit(n, 90, 700)*np.sin(np.clip(t/.75, 0, 1)*pi)*.55
    if nom == 'feule': n, t = s(1.35); v = np.interp(t, [0, .06, .3, .9, 1.35], [0, 1, .9, .7, 0]); return (bruit(n, 1700, 9500)*1.+bruit(n, 700, 2600)*.7+np.sin(2*pi*np.cumsum(np.interp(t, [0, .2, .8, 1.35], [620, 940, 760, 420])*(1+.03*np.sin(2*pi*31*t)))/SR)*bruit(n, 40, 400)*.9)*v*.75
    if nom == 'onde': n, t = s(2.); return (sum(np.roll(sw(t, 210, 48, .4)*ev(t, .02, .16), int(SR*.208*i))*(t > .208*i)*(1-i*.1) for i in range(7))+bruit(n, 200, 1400)*np.sin(np.clip(t/2, 0, 1)*pi)*.25)*.62
    if nom == 'psy': n, t = s(1.7); return sum(np.sin(2*pi*(f*t+2.5*np.sin(2*pi*6.5*t+i))) for i, f in enumerate((311, 466, 659)))*np.sin(np.clip(t/1.7, 0, 1)*pi)*.13
    if nom == 'ralenti': n, t = s(1.4); return (sw(t, 90, 44, 1.2)*.8+bruit(n, 800, 4000)*.18)*np.sin(np.clip(t/1.4, 0, 1)*pi)*.6
    if nom == 'chute': n, t = s(.55); return bruit(n, 400, 6000)*np.clip(t/.5, 0, 1)**2.4*(t < .5)*.9
ACT = dict(poing=poing, chapeau=chapeau, griffes=griffes, feulement=feulement, duo=duo)
if __name__ == '__main__' and os.environ.get('ESSAI'):
    I_ = []; sel = os.environ['ESSAI'].split(':'); w_ = set(map(int, sel[1].split(',')))
    for i, m in enumerate(ACT[sel[0]]()):
        if i in w_: I_.append(cv2.resize(m, (640, 360), interpolation=cv2.INTER_AREA))
    while len(I_) % 3: I_.append(I_[-1]*0)
    cv2.imwrite('/home/claude/tq/z.jpg', np.vstack([np.hstack(I_[i:i+3]) for i in range(0, len(I_), 3)]))
elif __name__ == '__main__' and JEU:   # les cinq séquences du combat, à la suite dans un seul fichier : sans titre, sans chiffres, sans musique
    INFO = {}; t0 = 0; SONS = []; SEG = []
    for a in ACT:
        SON.clear(); COUPS.clear(); PEND.clear(); T0[0] = 0; NF[0] = 0; o_ = f'/tmp/seg_{a}.mp4'; V = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', os.environ.get('CRF', '24'), '-preset', 'veryslow', '-pix_fmt', 'yuv420p', o_], stdin=subprocess.PIPE)
        for img in ACT[a](): V.stdin.write(img.tobytes()); NF[0] += 1
        n = NF[0]
        for _ in range(12): V.stdin.write(img.tobytes())
        V.stdin.close(); V.wait(); SEG.append(o_); SONS += [(nom, t0+f, v) for nom, f, v in SON if f < n]
        INFO[a] = dict(t=round(t0/FPS, 3), d=round(n/FPS, 3), c=[[round(f/FPS, 2), round(float(x), 3), round(float(y), 3)] for _, f, x, y in COUPS]); t0 += n+12; print(a, os.path.getsize(o_), INFO[a], flush=True)
    A = np.zeros(int(SR*t0/FPS))
    for nom, f, v in SONS: x = sfx(nom)*v; i = int(SR*f/FPS); x = x[:max(0, len(A)-i)]; A[i:i+len(x)] += x
    for q in INFO.values(): i = int((q['t']+q['d'])*SR); A[i-3000:i] *= np.linspace(1, 0, 3000); A[i:i+int(.49*SR)] = 0   # chaque séquence s'éteint avant la suivante
    w = wave.open('/tmp/va.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.tanh(A*.85)*30000).astype('i2').tobytes()); w.close(); open('/tmp/seg.txt', 'w').write(''.join(f"file '{q}'\n" for q in SEG))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', '/tmp/seg.txt', '-i', '/tmp/va.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', sys.argv[1]], check=True)
    json.dump(INFO, open('/home/claude/game/src/attaques.json', 'w')); print('TOTAL', os.path.getsize(sys.argv[1]), INFO)
elif __name__ == '__main__':
    OUT = sys.argv[1]; L = sys.argv[2].split(',') if len(sys.argv) > 2 else list(ACT); V = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '/tmp/va.mp4'], stdin=subprocess.PIPE); tot = 0
    for a in L:
        T0[0] = tot; n0 = tot
        for img in ACT[a](): V.stdin.write(img.tobytes()); tot += 1
        print(a, n0, tot, flush=True)
    V.stdin.close(); V.wait(); N = int(SR*tot/FPS)+SR; A = np.zeros(N)
    for nom, f, v in SON: x = sfx(nom)*v; i = int(SR*f/FPS); x = x[:N-i]; A[i:i+len(x)] += x
    mu = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', '20', '-i', '/home/claude/game/dist/a/boss.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, 'i2')[:N].astype('f8')/32768; mu = np.pad(mu, (0, N-len(mu))); t = np.arange(N)/SR; A = np.tanh(A*.85+mu*.42*np.clip(t/1, 0, 1)*np.clip((N/SR-1-t)/1.2, 0, 1)); w = wave.open('/tmp/va.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((A*30000).astype('i2').tobytes()); w.close()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/va.mp4', '-i', '/tmp/va.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', OUT], check=True); print('VIDEO', OUT, tot/FPS)
