import numpy as np, cv2, math
from PIL import Image, ImageDraw, ImageFont
W, H = 1720, 1090; r = np.random.default_rng(4); S = 2
yy, xx = np.mgrid[0:H, 0:W].astype('f4'); cx, cy, ax, ay = 860, 545, 700, 440
th = np.linspace(0, 2*np.pi, 400); rad = 1+.045*np.sin(3*th+.6)+.03*np.sin(5*th+2)+.02*np.sin(9*th); ville = np.stack([cx+ax*rad*np.cos(th), cy+ay*rad*np.sin(th)], 1).astype('i4')
mv = np.zeros((H, W), 'u1'); cv2.fillPoly(mv, [ville], 1)
# vingt arrondissements en escargot
P = [(780, 470), (840, 420), (930, 430), (930, 520), (880, 640), (780, 620), (640, 590), (610, 440), (770, 370), (930, 340), (1060, 450), (1130, 640), (930, 790), (770, 790), (560, 730), (370, 470), (560, 290), (790, 200), (1080, 260), (1270, 440)]
n = [cv2.GaussianBlur(r.standard_normal((H, W)).astype('f4'), (0, 0), 24)*24*26 for _ in (0, 1)]
D = np.stack([(xx+n[0]-x)**2+(yy+n[1]-y)**2 for x, y in P]); A = D.argmin(0)
pal = np.array([(236, 196, 170), (206, 214, 168), (238, 220, 160), (186, 206, 196), (226, 184, 184), (204, 196, 220), (240, 208, 178), (196, 214, 182), (234, 214, 176), (214, 190, 200)], 'f4')
im = np.full((H, W, 3), (236, 222, 188), 'f4'); im = np.where(mv[..., None] > 0, pal[(A*3) % 10], im)
im *= 1+.05*cv2.GaussianBlur(r.standard_normal((H, W)).astype('f4'), (0, 0), 30)[..., None]*30
img = im.clip(0, 255).astype('u1').copy()
def sp(Q, k=14):
    Q = np.array(Q, 'f4'); Q = np.vstack([2*Q[0]-Q[1], Q, 2*Q[-1]-Q[-2]]); o = []
    for i in range(1, len(Q)-2):
        for t in np.linspace(0, 1, k, False): a, b, c, d = Q[i-1:i+3]; o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.array(o+[Q[-2]])
def L(img, Q, c, w): cv2.polylines(img, [(np.array(Q)*8).astype('i4')], False, c, w, cv2.LINE_AA, 3)
rues = img.copy(); br = (150, 120, 92)
for i in range(130):   # petites rues
    k = r.integers(20); a = r.uniform(0, np.pi); p = np.array(P[k])+r.normal(0, 55, 2); d = np.array([np.cos(a), np.sin(a)]); l = r.uniform(50, 130); L(rues, sp([p-d*l, p+r.normal(0, 8, 2), p+d*l], 8), br, 1)
et = (610, 330)
for a in np.arange(12)*np.pi/6: L(rues, [et, (et[0]+90*math.cos(a), et[1]+70*math.sin(a))], br, 2)
for Q in ([(300, 260), et, (760, 440), (900, 505), (1060, 560), (1330, 640)], [(870, 130), (868, 300), (860, 480), (835, 700), (850, 960)], [et, (740, 240), (880, 215), (1050, 260), (1200, 400), (1180, 560), (1060, 720), (880, 760), (680, 700), (560, 560), et], [(700, 420), (780, 350), (900, 340), (1010, 430), (1050, 540)], [(560, 560), (700, 590), (850, 610), (960, 640)], [(1050, 540), (1100, 380), (1180, 230)], [(1050, 540), (1200, 520), (1440, 480)], [(900, 505), (1010, 330), (1130, 190)], [(400, 700), (600, 650), (780, 680), (1000, 850)]): L(rues, sp(Q), (120, 84, 60), 6); L(rues, sp(Q), (250, 240, 214), 3)
img = np.where(mv[..., None] > 0, rues, img)
for (x, y, a, b) in ((770, 660, 42, 26), (720, 430, 40, 14), (300, 470, 70, 150), (1390, 740, 90, 80), (1020, 200, 30, 24), (880, 930, 30, 22), (560, 560, 14, 46), (1130, 700, 20, 26)): cv2.ellipse(img, (x, y), (a, b), 12, 0, 360, (120, 160, 98), -1, cv2.LINE_AA); [cv2.circle(img, (int(x+r.uniform(-.8, .8)*a), int(y+r.uniform(-.8, .8)*b)), 4, (86, 126, 72), -1, cv2.LINE_AA) for _ in range(26)]
se = sp([(1780, 1130), (1560, 1000), (1380, 880), (1220, 760), (1080, 620), (960, 555), (850, 520), (730, 480), (610, 470), (520, 540), (430, 680), (330, 820), (200, 900), (90, 780), (60, 560), (110, 330), (190, 120), (225, -60)], 30)
L(img, se, (44, 84, 116), 40); L(img, se, (104, 156, 188), 34)
for d in (-9, -3, 4, 10): L(img, se+[0, d], (142, 188, 210), 1)
for (x, y, a, b) in ((905, 536, 38, 9), (985, 570, 24, 8)): cv2.ellipse(img, (x, y), (a, b), 24, 0, 360, (240, 214, 160), -1, cv2.LINE_AA); cv2.ellipse(img, (x, y), (a, b), 24, 0, 360, (90, 60, 40), 2, cv2.LINE_AA)
for t in np.linspace(.1, .62, 16): i = int(t*len(se)); p = se[i]; d = se[i+1]-se[i-1]; d = np.array([-d[1], d[0]])/np.hypot(*d); L(img, [p-d*24, p+d*24], (90, 60, 40), 7); L(img, [p-d*24, p+d*24], (240, 226, 190), 4)
E = cv2.morphologyEx(A.astype('u1'), cv2.MORPH_GRADIENT, np.ones((3, 3), 'u1')) > 0; E &= mv > 0; img[E] = (img[E]*.45+np.array((150, 60, 50))*.55).astype('u1')
cv2.polylines(img, [ville], True, (110, 40, 36), 9, cv2.LINE_AA); cv2.polylines(img, [ville], True, (214, 160, 80), 3, cv2.LINE_AA)
for (x, y) in ((905, 532), (560, 520), (975, 505), (740, 445), (835, 215), (610, 330), (830, 345)): cv2.circle(img, (x, y), 9, (120, 26, 30), -1, cv2.LINE_AA); cv2.circle(img, (x, y), 9, (250, 220, 150), 2, cv2.LINE_AA)
pim = Image.fromarray(img); dr = ImageDraw.Draw(pim); import glob
F = [f for f in glob.glob('/usr/share/fonts/**/*erif*old*.ttf', recursive=True) if 'talic' not in f][0]; ft = lambda s: ImageFont.truetype(F, s)
ro = 'I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX'.split()
for (x, y), t in zip(P, ro): dr.text((x, y-26), t, font=ft(30), fill=(96, 34, 30), anchor='mm', stroke_width=3, stroke_fill=(246, 234, 206))
dr.rounded_rectangle((40, 950, 520, 1060), 14, fill=(240, 226, 190), outline=(110, 60, 36), width=5); dr.text((280, 988), 'PLAN DE PARIS', font=ft(50), fill=(90, 30, 26), anchor='mm'); dr.text((280, 1034), 'PRÉFECTURE DE LA SEINE · 1889', font=ft(24), fill=(90, 50, 34), anchor='mm')
X, Y = 1560, 180
for k in range(16): a = k*math.pi/8; l = 110 if k % 4 == 0 else 74 if k % 2 == 0 else 44; dr.polygon([(X+l*math.sin(a), Y-l*math.cos(a)), (X+15*math.sin(a+.6), Y-15*math.cos(a+.6)), (X, Y)], fill=(130, 40, 36)); dr.polygon([(X+l*math.sin(a), Y-l*math.cos(a)), (X+15*math.sin(a-.6), Y-15*math.cos(a-.6)), (X, Y)], fill=(222, 178, 100))
dr.text((X, 46), 'N', font=ft(36), fill=(90, 30, 26), anchor='mm'); dr.rectangle((10, 10, W-11, H-11), outline=(110, 60, 36), width=8); dr.rectangle((24, 24, W-25, H-25), outline=(196, 150, 84), width=3)
pim.save('ens/plan_ville.png'); pim.save('/home/claude/tq/plan.jpg', quality=90)
