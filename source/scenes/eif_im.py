import numpy as np, cv2, math, glob
from PIL import Image, ImageDraw, ImageFont
r = np.random.default_rng(7)
# ---- papier peint cachemire (d'après la photo) : bandes brique et sauge, palmettes, rinceaux
W, H = 1536, 1024; im = np.full((H, W, 3), (196, 164, 116), 'u1')
def pf(P, c): cv2.fillPoly(im, [np.round(np.array(P)*16).astype('i4')], c, cv2.LINE_AA, 4)
def pl(P, c, w, f=False): cv2.polylines(im, [np.round(np.array(P)*16).astype('i4')], f, c, w, cv2.LINE_AA, 4)
def boteh(x, y, s, a, k):   # palmette en goutte recourbée
    T = np.linspace(0, 1, 40); L = []; R_ = []
    for t in T:
        ang = -math.pi/2+1.9*max(0, t-.55)**1.3*k*2.0; px = k*(.55*max(0, t-.5)**1.6*2.2); py = -1.5*t+.3*max(0, t-.75); w = .52*math.sin(math.pi*min(1, t*1.02+.02))**.8*(1-t)**.35
        L.append((px-w, py)); R_.append((px+w, py))
    P = np.array(L+R_[::-1])+(0, .72); c, d = math.cos(a), math.sin(a); return P@np.array([[c, d], [-d, c]])*s+(x, y)
CB = 128
for i in range(W//CB):
    x0 = i*CB; b = [(150, 66, 48), (118, 128, 92)][i % 2]; cv2.rectangle(im, (x0+10, 0), (x0+CB-11, H), b, -1); [cv2.line(im, (x0+q, 0), (x0+q, H), (226, 196, 140), 3) for q in (10, CB-11)]; [cv2.line(im, (x0+q, 0), (x0+q, H), (92, 44, 32), 2) for q in (3, CB-4)]
    for j in range(-1, H//128+1):
        y = j*128+(64 if i % 2 else 0)+64
        for yy in (y,):
            k = 1 if j % 2 else -1; cx = x0+CB/2
            for m, c in ((52, (232, 206, 152)), (45, (78, 92, 74) if i % 2 == 0 else (146, 58, 44)), (35, (224, 174, 92)), (25, (124, 40, 34) if i % 2 == 0 else (70, 96, 92)), (13, (240, 220, 172))): pf(boteh(cx, yy+ (52-m)*.12, m, .12*k, k), c)
            for a in np.linspace(.4, 2*math.pi-.4, 11): cv2.circle(im, (int(cx+36*math.sin(a)*.62), int(yy+10-30*math.cos(a)*.9)), 3, (245, 228, 184), -1, cv2.LINE_AA)
            for s in (-1, 1):
                T = np.linspace(0, 1, 14); pl([(cx+s*(14+34*t), yy+64+12*math.sin(t*5)*s) for t in T], (234, 208, 150), 2); cv2.circle(im, (int(cx+s*47), int(yy+60)), 6, (226, 170, 84), -1, cv2.LINE_AA); cv2.circle(im, (int(cx+s*47), int(yy+60)), 2, (120, 40, 30), -1, cv2.LINE_AA)
    for y in range(0, H, 32): cv2.circle(im, (x0, y), 5, (150, 66, 48) if (y//32) % 2 else (96, 110, 84), -1, cv2.LINE_AA); cv2.circle(im, (min(W-1, x0+CB), y), 5, (150, 66, 48) if (y//32) % 2 else (96, 110, 84), -1, cv2.LINE_AA)
g = 1+.05*cv2.GaussianBlur(r.standard_normal((H, W)).astype('f4'), (0, 0), 1.2)[..., None]*2; Image.fromarray((im*g*.9).clip(0, 255).astype('u1')).save('ens/cachemire.png')
# ---- Paris la nuit vu de tout là-haut, par les fenêtres
P = Image.open('out/pano_on.jpg').convert('RGB'); w, h = P.size
for n, (a, b) in (('vueE1', (.0, .32)), ('vueE2', (.30, .62))): P.crop((int(a*w), int(.1*h), int(b*w), int(.72*h))).resize((980, 1068), Image.LANCZOS).save(f'ens/{n}.png')
# ---- les cadres : la tour en élévation, les courbes du vent, les savants
F = [f for f in glob.glob('/usr/share/fonts/**/*erif*old*.ttf', recursive=True) if 'talic' not in f][0]; ft = lambda s: ImageFont.truetype(F, s); en = (52, 44, 60)
def feuille(w, h): a = np.full((h, w, 3), (238, 226, 198), 'f4')*(1+.03*cv2.GaussianBlur(r.standard_normal((h, w)).astype('f4'), (0, 0), 40)[..., None]*40); i = Image.fromarray(a.clip(0, 255).astype('u1')); d = ImageDraw.Draw(i); d.rectangle((18, 18, w-19, h-19), outline=en, width=4); return i, d
i, d = feuille(900, 1200); a = np.asarray(i).copy(); im = a
f = lambda q: 300*(math.exp(-3.1*q)*.98+.02)
for s in (-1, 1): [pl([(450+s*f(q)*k, 1040-900*q) for q in np.linspace(0, 1, 80)], en, 4) for k in (1, .62)]
for q in np.arange(0, 1, .03):
    q1 = q+.03
    for s in (-1, 1): x0, x1, y0, y1 = f(q), f(q1), 1040-900*q, 1040-900*q1; k = .62 if q < .4 else -1; pl([(450+s*x0, y0), (450+s*x1*k, y1)], en, 2); pl([(450+s*x0*k, y0), (450+s*x1, y1)], en, 2)
for q, e in ((.19, 34), (.38, 22), (.93, 12)): cv2.rectangle(im, (int(450-f(q)-e), int(1040-900*q-9)), (int(450+f(q)+e), int(1040-900*q+9)), en, -1)
pl([(450+178*math.cos(t), 1040-150*math.sin(t)) for t in np.linspace(0, math.pi, 50)], en, 6); cv2.line(im, (90, 1042), (810, 1042), en, 5); i = Image.fromarray(im); d = ImageDraw.Draw(i); d.text((450, 74), 'LA TOUR DE 300 MÈTRES', font=ft(44), fill=en, anchor='mm'); d.text((450, 1110), 'G. EIFFEL · 1889', font=ft(38), fill=en, anchor='mm'); i.save('ens/eif_plan.png')
i, d = feuille(1200, 820); d.text((600, 80), 'LE VENT AU SOMMET', font=ft(54), fill=en, anchor='mm'); im = np.asarray(i).copy(); cv2.line(im, (130, 700), (1090, 700), en, 4); cv2.line(im, (130, 700), (130, 160), en, 4); [cv2.line(im, (130, y), (1090, y), (196, 180, 150), 2) for y in range(200, 700, 100)]; [cv2.line(im, (x, 160), (x, 700), (206, 190, 160), 2) for x in range(226, 1091, 96)]
for c, A, B in (((160, 50, 40), 150, .0), ((40, 84, 120), 95, 1.4)): pl([(130+x*960, 440-A*math.sin(x*9+B)*(.6+.4*math.sin(x*23))-60*x) for x in np.linspace(0, 1, 160)], c, 6)
i = Image.fromarray(im); ImageDraw.Draw(i).text((600, 760), 'mètres par seconde', font=ft(32), fill=en, anchor='mm'); i.save('ens/eif_vent.png')
Image.fromarray(np.asarray(Image.open('ens/cachemire.png'))).save('/home/claude/tq/z.jpg')
