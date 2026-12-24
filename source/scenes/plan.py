# plan.py : le grand plan de Paris 1889 (fond gravé) et les médaillons des quartiers
import numpy as np, cv2, math, json, re, os, sys
import cairocffi as C
from scipy.spatial import cKDTree
from scipy.interpolate import splprep, splev
W, H, K = 1600, 1160, 1.5; w, h = int(W*K), int(H*K); rng = np.random.default_rng(1889)
src = open('/home/claude/game/src/paris.js').read()
PT = json.loads(re.search(r'export const PT = (\{.*?\});', src, re.S).group(1).replace("'", '"').replace('\n', ' ') if False else '{'+','.join(f'"{a}":[{b},{c}]' for a, b, c in re.findall(r'(\w+): \[(\d+), (\d+)\]', re.search(r'export const PT = \{(.*?)\};', src, re.S).group(1)))+'}')
CH = [(a, b, n, json.loads(v)) for a, b, n, v in re.findall(r"\['(\w+)', '(\w+)', '([^']+)', (\[.*?\])\],\n", src)]
def lisse(P, n=200, s=0):
    P = np.array(P, float)
    if len(P) == 2: t = np.linspace(0, 1, n)[:, None]; return P[0]*(1-t)+P[1]*t
    k = min(3, len(P)-1); tck, _ = splprep(P.T, s=s, k=k); return np.stack(splev(np.linspace(0, 1, n), tck), 1)
SEINE = lisse([(1420, 1230), (1300, 1090), (1200, 985), (1130, 915), (1070, 868), (980, 846), (884, 822), (790, 800), (690, 778), (560, 746), (430, 714), (310, 700), (200, 712), (122, 772), (70, 880), (20, 1010), (-60, 1130)], 700)
ILES = [((980, 846), 92, 25, 9), ((1128, 905), 40, 14, 34)]
BD = [  # grandes voies (hors chemins du jeu) pour donner au plan sa vraie ossature
 [(118, 436), (250, 400), (420, 420), (640, 446)], [(640, 446), (760, 470), (900, 510), (1010, 560), (1120, 650), (1200, 790)], [(1200, 790), (1350, 860), (1500, 900), (1610, 930)], [(956, 285), (950, 420), (930, 560), (945, 690), (965, 800)], [(960, 880), (920, 980), (880, 1108), (870, 1180)],
 [(118, 436), (60, 350), (20, 250)], [(118, 436), (240, 300), (400, 285), (512, 298)], [(512, 298), (760, 318), (956, 285), (1120, 330), (1280, 400)], [(1280, 400), (1370, 540), (1484, 690), (1500, 900)], [(1200, 790), (1230, 700), (1250, 560), (1280, 400)], [(118, 436), (-20, 470)], [(1200, 790), (1260, 930), (1330, 1110)], [(956, 285), (1010, 180), (1030, -10)], [(512, 298), (520, 150), (505, -10)],
 [(450, 1180), (535, 1090)], [(1172, 1066), (1176, 1180)], [(785, 872), (880, 900), (1000, 975), (1172, 1066)], [(215, 815), (330, 810), (560, 842), (785, 872)], [(330, 810), (420, 960), (535, 1090)], [(400, 630), (412, 540), (420, 420)], [(400, 630), (398, 712), (392, 812)], [(1120, 650), (1010, 690)], [(1010, 560), (1250, 560)], [(1500, 690), (1620, 660)], [(650, 1010), (690, 1120), (680, 1180)], [(330, 1000), (150, 1010), (40, 1080)], [(400, 630), (505, 520), (640, 446)]]
rues = [(lisse([PT[a]]+v+[PT[b]]), 15) for a, b, n, v in CH if not {a, b} & {'berges'} and (a, b) not in (('pont', 'parvis'),)]+[(lisse(b), 10) for b in BD]
S = cv2.resize  # ---------- îlots : cellules irrégulières, plus serrées au centre
yy, xx = np.mgrid[0:h, 0:w].astype('f4'); ux, uy = xx/K, yy/K; nx = cv2.GaussianBlur(rng.normal(0, 1, (h//8, w//8)).astype('f4'), (0, 0), 6); ny = cv2.GaussianBlur(rng.normal(0, 1, (h//8, w//8)).astype('f4'), (0, 0), 6); nx = cv2.resize(nx/nx.std(), (w, h))*7; ny = cv2.resize(ny/ny.std(), (w, h))*7
P = []   # petits quartiers : chacun a sa trame de rues, orientée à sa façon, avec des îlots de tailles inégales
while len(P) < 120:
    p = rng.uniform((-30, -30), (W+30, H+30))
    if all(math.dist(p, q) > 88 for q in P): P.append(p)
    else:
        rate = globals().get('rate', 0)+1
        if rate > 20000: break
P = np.array(P); d, i = cKDTree(P).query(np.stack([(ux+nx).ravel(), (uy+ny).ravel()], 1), k=2, workers=2); f = ((d[:, 1]-d[:, 0])/2+1.2).reshape(h, w).astype('f4'); q_ = i[:, 0].reshape(h, w); n_ = len(P)
an_ = rng.uniform(0, math.pi/2, n_)[q_].astype('f4'); d_c = np.hypot((ux-760)/800, (uy-640)/560); tl = (15+rng.uniform(0, 5, n_)+13*np.minimum(1.3, np.hypot((P[:, 0]-760)/800, (P[:, 1]-640)/560)))[q_].astype('f4')
X_, Y_ = ux+nx*.55, uy+ny*.55; U = X_*np.cos(an_)+Y_*np.sin(an_); V = -X_*np.sin(an_)+Y_*np.cos(an_); lg = np.floor(V/tl); fv = V/tl-lg; hz = lambda a, b, c: np.modf(np.abs(np.sin(a*127.1+b*311.7+c*74.7)*43758.5453))[0]
cl = tl*(1.25+.9*hz(lg, q_, 1.)); U2 = U+tl*9*hz(lg, q_, 2.); co_ = np.floor(U2/cl); fu = U2/cl-co_; e_ = np.minimum(np.minimum(fv, 1-fv)*tl, np.minimum(fu, 1-fu)*cl)+2.3; f = np.minimum(f+.8, e_).astype('f4')
var = (hz(co_+lg*17, q_, 3.)*2-1).astype('f4')
rue = cv2.GaussianBlur((f < 3.6).astype('f4'), (0, 0), .7); bord = cv2.GaussianBlur(((f > 3.6)&(f < 5.2)).astype('f4'), (0, 0), .6); om = cv2.GaussianBlur(np.roll((f < 3.6).astype('f4'), (4, 4), (0, 1)), (0, 0), 1.2)
def surf(): s = C.ImageSurface(C.FORMAT_A8, w, h); c = C.Context(s); c.scale(K, K); c.set_line_cap(C.LINE_CAP_ROUND); c.set_line_join(C.LINE_JOIN_ROUND); return s, c
def lire(s): s.flush(); return np.frombuffer(s.get_data(), 'u1').reshape(h, s.get_stride())[:, :w].astype('f4')/255
def trace(L, plus=0): 
    s, c = surf()
    for q, l in L: c.set_line_width(l+plus); c.move_to(*q[0]); [c.line_to(*p) for p in q[1:]]; c.stroke()
    return lire(s)
def forme(L, plus=0):
    s, c = surf()
    for q in L: c.move_to(*q[0]); [c.line_to(*p) for p in q[1:]]; c.close_path()
    c.fill_preserve(); c.set_line_width(max(.01, plus)); c.stroke(); return lire(s)
ell = lambda c, a, b, r=0, n=60: [(c[0]+a*math.cos(t)*math.cos(r)-b*math.sin(t)*math.sin(r), c[1]+a*math.cos(t)*math.sin(r)+b*math.sin(t)*math.cos(r)) for t in np.linspace(0, 2*pi, n)]
pi = math.pi; flou = lambda q, a: [(x+a*math.sin(y*.09+x*.05), y+a*math.cos(x*.08)) for x, y in q]
iles = [flou(ell(c, a, b, r*pi/180), 2) for c, a, b, r in ILES]
eau = np.maximum(trace([(SEINE, 40)]), forme([ell((980, 846), 112, 46, .15), ell((1128, 905), 58, 31, .6)])); eau_b = np.maximum(trace([(SEINE, 45)]), forme([ell((980, 846), 114.5, 48.5, .15), ell((1128, 905), 60.5, 33.5, .6)])); il = forme(iles); ilb = forme(iles, 5)
PARC = [[(462, 662), (604, 690), (596, 738), (452, 700)], [(255, 832), (300, 806), (392, 905), (345, 932)], ell((760, 985), 46, 36), [(1128, 1000), (1170, 975), (1215, 1035), (1165, 1055)], ell((1500, 700), 84, 64, .2), ell((400, 335), 42, 26), ell((1290, 300), 60, 38, .3), ell((-10, 640), 70, 200), ell((1580, 1090), 100, 80)]
parc = forme([flou(q, 3) for q in PARC]); parcb = forme([flou(q, 3) for q in PARC], 3)
butte = np.exp(-(((ux-785)/190)**2+((uy-130)/122)**2)**1.5)
gr = trace(rues); grb = trace(rues, 4.5)
# ---------- couleurs
coul = lambda c: np.array([int(c[k:k+2], 16) for k in (5, 3, 1)], 'f4'); mel = lambda I, c, m: I*(1-m[..., None])+(coul(c) if isinstance(c, str) else c)*m[..., None]
bruit = cv2.resize(cv2.GaussianBlur(rng.normal(0, 1, (h//3, w//3)).astype('f4'), (0, 0), 2), (w, h)); bruit /= bruit.std(); gros = cv2.resize(cv2.GaussianBlur(rng.normal(0, 1, (h//24, w//24)).astype('f4'), (0, 0), 5), (w, h)); gros /= gros.std()
fin = rng.normal(0, 1, (h, w)).astype('f4')
I = np.ones((h, w, 3), 'f4')*coul('#d9bf8c'); I += (var*7)[..., None]*np.array([.8, .95, 1], 'f4'); hach = (np.sin((xx+yy)*.95+var*3) > .35).astype('f4')*.10*(f > 6); I = mel(I, '#7a5228', hach*(var > -.2)); ext = np.clip((np.hypot((ux-800)/800, (uy-610)/600)-.93)/.12, 0, 1); I = mel(I, '#dcc793', ext*.75)
I = mel(I, '#8a6234', om*(f > 3.6)*.38*(1-ext*.7)); I = mel(I, '#6e4a22', bord*.62*(1-ext*.55)); I = mel(I, '#efe0b8', rue*(1-ext*.4))
I = mel(I, '#c3bd82', butte*.55); an = np.arctan2(uy-130, ux-785); rr = np.hypot((ux-785)/190, (uy-130)/122); h_ = (np.sin(an*150+gros*2) > .55)*np.exp(-((rr-.86)/.12)**2); h2 = (np.sin(an*110+1) > .6)*np.exp(-((rr-.52)/.09)**2); I = mel(I, '#6a5a2c', np.clip(h_+h2, 0, 1)*.55)
I = mel(I, '#5f6a34', parcb*.9); I = mel(I, '#a9b36c', parc); 
arb = trace([]); s_, c_ = surf()
for q in PARC:
    q = np.array(q); a, b = q.min(0), q.max(0); n = int((b-a).prod()/115)
    for p in rng.uniform(a, b, (n, 2)):
        if 0 <= p[0] < W and 0 <= p[1] < H and parc[int(p[1]*K), int(p[0]*K)] > .9: c_.arc(p[0], p[1], rng.uniform(2.6, 4.6), 0, 7); c_.fill()
arb = lire(s_); I = mel(I, '#4e6230', np.roll(arb, (3, 3), (0, 1))*.45); I = mel(I, '#7f9450', arb); I = mel(I, '#b9c57e', np.clip(arb-np.roll(arb, (4, 4), (0, 1)), 0, 1)*.8)
I = mel(I, '#7a5426', grb*.85); I = mel(I, '#f7ebc9', gr)
# la Seine : rives à l'encre, lignes d'eau parallèles
I = mel(I, '#3a4f58', eau_b); dist = cv2.distanceTransform(((eau > .5)&(ilb < .5)).astype('u1'), cv2.DIST_L2, 5)/K; lig = (np.sin(dist*2.1+gros*.5) > .45).astype('f4')*np.exp(-dist/12); I = mel(I, '#8fb4bb', eau); I = mel(I, '#4d7582', cv2.GaussianBlur(lig, (0, 0), .7)*eau*.6); I = mel(I, '#3a4f58', ilb*eau); 
J = np.ones_like(I)*coul('#dcc394'); J = mel(J, '#6e4a22', bord*.6); J = mel(J, '#efe0b8', rue); I = I*(1-il[..., None])+J*il[..., None]
# les ponts : tablier clair, parapets
PONTS = [((672, 745), (712, 812)), ((112, 600), (175, 772)), ((556, 722), (548, 782)), ((399, 676), (394, 762)), ((880, 770), (894, 886)), ((1010, 790), (1022, 850)), ((968, 790), (960, 905)), ((1050, 855), (1040, 925)), ((1148, 868), (1108, 948)), ((1222, 960), (1180, 1010)), ((306, 670), (314, 732))]
pb = trace([(np.array(p), 13) for p in PONTS]); pc = trace([(np.array(p), 8) for p in PONTS]); z_ = np.maximum(eau_b, .0); I = mel(I, '#4a3218', pb*z_); I = mel(I, '#f3e4bb', pc*z_)
# l'enceinte : ligne crénelée des fortifications
F_ = [(800+782*math.cos(t)+(5 if k % 6 < 3 else -5)*math.cos(t), 604+566*math.sin(t)+(5 if k % 6 < 3 else -5)*math.sin(t)) for k, t in enumerate(np.linspace(0, 2*pi, 720))]; ft = trace([(np.array(F_), 2.4)]); I = mel(I, '#6a4622', ft*.7*(1-eau_b))
# papier : taches, plis, bords brunis
I += (bruit*2.2+gros*5+fin*2.2)[..., None]
for x in (W/3, 2*W/3): q = np.exp(-((ux-x)/1.1)**2); I -= (q*16)[..., None]; I += (np.exp(-((ux-x-2.4)/1.4)**2)*10)[..., None]
q = np.exp(-((uy-H/2)/1.1)**2); I -= (q*14)[..., None]; I += (np.exp(-((uy-H/2-2.4)/1.4)**2)*9)[..., None]
e = np.minimum(np.minimum(ux, W-ux), np.minimum(uy, H-uy)); I = mel(I, '#5a3818', np.clip(1-e/70+gros*.08, 0, 1)**2*.6); I = np.clip(I, 0, 255).astype('u1')
from PIL import Image; o = '/home/claude/game/dist/i/plan_fond.webp'; Image.fromarray(I[..., ::-1]).save(o, quality=62, method=6); print(os.path.getsize(o)); cv2.imwrite('/home/claude/tq/z.jpg', cv2.resize(I, (1600, 1160), interpolation=cv2.INTER_AREA))
json.dump({a+'-'+b: [[round(float(x)), round(float(y))] for x, y in lisse([PT[a]]+v+[PT[b]], 2 if not v else 18)] for a, b, n, v in CH}, open('/home/claude/game/src/chemins.json', 'w'), separators=(',', ':'))
