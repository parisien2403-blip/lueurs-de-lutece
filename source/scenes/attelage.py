# l'attelage animé : le cheval et le cocher du dessin de Germain, détourés au propre, les pattes articulées (8 temps), attelés à la voiture en volume
import cv2, numpy as np, math, sys
from scipy import ndimage as nd
KIT = '/home/claude/pack/x/kit-caleche-3d-pour-claude/kit-caleche-3d-claude/vers-la-gauche/caleche-gauche-pose-2.png'; pi = math.pi
I = cv2.imread(KIT, -1); I = cv2.copyMakeBorder(I, 0, 1, 0, 2, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)); H, W = I.shape[:2]; RGB = I[..., :3].copy(); A = I[..., 3].astype('f4') / 255
D = lambda P, x0, y0, k: np.array([(x0 + x / k, y0 + y / k) for x, y in P])
def poly(*Ps, f=0.):
    m = np.zeros((H, W), 'u1'); [cv2.fillPoly(m, [np.round(P * 16).astype('i4')], 255, cv2.LINE_AA, 4) for P in Ps]; m = m.astype('f4') / 255; return cv2.GaussianBlur(m, (0, 0), f) if f else m
# ---- nettoyage : trous rebouchés, liseré blanc rongé, couleurs du bord reprises à l'intérieur
A = np.clip((A - .30) / .55, 0, 1); trou = nd.binary_fill_holes(A > .5) & (A <= .5); lab, n = nd.label(trou); sz = nd.sum(trou, lab, range(1, n + 1)); petit = np.isin(lab, [k + 1 for k in range(n) if sz[k] < 60]); RGB = cv2.inpaint(RGB, cv2.dilate(petit.astype('u1'), np.ones((3, 3))), 3, cv2.INPAINT_TELEA); A[petit] = 1
hsv = cv2.cvtColor(RGB, cv2.COLOR_BGR2HSV).astype('f4'); clair = (hsv[..., 2] > 118) & (hsv[..., 1] < 95)
bord = cv2.distanceTransform((A > .5).astype('u1'), cv2.DIST_L2, 5); yy, xx = np.mgrid[0:H, 0:W].astype('f4')
crin = poly(np.array([(75, 175), (190, 165), (300, 230), (400, 390), (330, 420), (240, 330), (150, 240), (90, 260)], 'f4')) + poly(np.array([(690, 400), (760, 400), (900, 640), (880, 720), (740, 690), (735, 560), (715, 480)], 'f4')); crin = np.clip(crin, 0, 1); BRL = D([(-10, 1334), (632, 1396), (632, 1441), (255, 1403), (-10, 1394)], 800, 20, 2.4); crin *= 1 - poly(BRL)
lum = hsv[..., 2]; gris = np.clip((lum - 92) / 80, 0, 1) * np.clip((125 - hsv[..., 1]) / 45, 0, 1); A *= 1 - crin * gris   # les mèches gardent leur finesse, sans le blanc
GUI = np.zeros((H, W), 'u1'); cv2.fillPoly(GUI, [np.array([(436, 392), (430, 372), (800, 288), (905, 258), (912, 300), (884, 330), (852, 420), (838, 500), (806, 520), (770, 440), (735, 412), (690, 396), (640, 388), (560, 388)], 'i4')], 1); A[GUI > 0] = 0
A[(clair | (hsv[..., 1] < 40)) & (lum > 150) & (hsv[..., 1] < 60) & (((yy > 826) & (xx < 480)) | ((yy > 816) & (xx > 480) & (xx < 830)))] = 0; A[(bord < 4.5) & clair & (yy < 742) & (crin < .5)] = 0
A2 = cv2.erode(A, np.ones((3, 3))); A = np.where(crin > .5, np.minimum(A, cv2.GaussianBlur(A, (0, 0), .8) * 1.15), cv2.GaussianBlur(A2, (0, 0), .7)); A = np.clip(A, 0, 1)
sur = (cv2.distanceTransform((A > .6).astype('u1'), cv2.DIST_L2, 5) > 2.6) & ~((crin > .5) & (gris > .15)); ix = nd.distance_transform_edt(~sur, return_distances=False, return_indices=True); RGB = np.where(sur[..., None], RGB, RGB[ix[0], ix[1]])
RGB = np.where(sur[..., None], RGB, cv2.GaussianBlur(RGB, (0, 0), .9))
# ---- les pièces
dc = lambda P: D(P, 800, 20, 2.4); d1 = lambda P: D(P, 200, 500, 2.917); d2 = lambda P: D(P, 540, 500, 2.917)
COCH = dc([(-10, -40), (650, -40), (640, 200), (626, 330), (621, 590), (650, 625), (716, 690), (706, 792), (672, 868), (670, 897), (603, 900), (582, 1062), (420, 1098), (396, 1064), (420, 1175), (640, 1285), (684, 1326), (600, 1348), (470, 1292), (432, 1300), (240, 1262), (238, 1345), (632, 1398), (632, 1440), (255, 1402), (240, 1440), (205, 1430), (170, 1360), (-10, 1392)])
CORPS = np.vstack([[(0, 0), (806, 0)], dc([(-10, 1392)])[-1:], [(806, 601), (885, 601), (885, 745), (762, 745), (743, 600), (716, 572)], d2([(505, 292), (500, 215), (165, 213), (100, 232), (0, 262)]), d1([(875, 306), (680, 330), (655, 352), (585, 352), (560, 328), (470, 328), (380, 330), (262, 304), (188, 272), (135, 215), (112, 130)]), [(0, 540)]])
mc = np.clip(poly(COCH) + poly(CORPS), 0, 1)
JA = d1([(255, 200), (252, 262), (262, 305), (288, 392), (322, 480), (343, 560), (383, 680), (393, 790), (383, 850), (328, 922), (283, 996), (288, 1020), (436, 1018), (450, 962), (456, 902), (501, 842), (484, 740), (471, 640), (466, 330), (478, 200)]); JR = d2([(130, 130), (150, 215), (225, 292), (296, 365), (365, 442), (434, 492), (470, 552), (508, 610), (530, 700), (536, 800), (496, 890), (456, 988), (460, 1002), (596, 1002), (606, 965), (640, 960)][:14] + [(596, 1000), (608, 930), (604, 890), (645, 812), (632, 720), (606, 600), (598, 470), (527, 350), (494, 290), (502, 130)])
degr = lambda y0, y1: np.clip((yy - y0) / (y1 - y0), 0, 1); JRL = np.vstack([d2([(205, 130), (222, 215), (276, 292), (326, 365), (376, 442)]), JR[5:]]); mrl = poly(JRL) * degr(548, 596); ma, mr = poly(JA) * degr(572, 604), poly(JR) * degr(548, 596)
BR = np.vstack([d1([(396, 55), (880, 138)])[0:1], d1([(500, 72), (600, 68)]), d2([(0, 142), (600, 206), (875, 233), (875, 296), (600, 262), (0, 186)]), d1([(700, 172), (480, 108), (396, 98)])]); TR = d2([(-130, 78), (0, 92), (540, 96), (540, 124), (0, 118), (-130, 104)]); SG = d1([(585, 60), (675, 60), (662, 352), (572, 352)]); av = np.clip(poly(BRL, f=.5) + poly(BR, f=.5) + poly(TR, f=.5) + poly(SG, f=.5), 0, 1)
# ---- pattes : deux os et le sabot, la peau suit en douceur
def lisse(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)
def pose(Pj, Qj, V, larg):   # articulations d'origine Pj, voulues Qj ; V : points de la peau
    n = len(Pj); T = [(1., 0., np.zeros(2), np.zeros(2))]
    for b in range(n - 1): u, v = Pj[b + 1] - Pj[b], Qj[b + 1] - Qj[b]; a = math.atan2(v[1], v[0]) - math.atan2(u[1], u[0]); T.append((math.cos(a), math.sin(a), Pj[b], Qj[b]))
    X = [np.stack([c * (V[:, 0] - p[0]) - s * (V[:, 1] - p[1]) + q[0], s * (V[:, 0] - p[0]) + c * (V[:, 1] - p[1]) + q[1]], 1) for c, s, p, q in T]
    out = X[0].copy()
    for b in range(1, n):   # à chaque articulation, on passe d'un os au suivant de part et d'autre de sa bissectrice
        d = Pj[b] - Pj[b - 1]; d = d / np.hypot(*d); e = (Pj[b - 1] - Pj[b - 2]) / np.hypot(*(Pj[b - 1] - Pj[b - 2])) if b > 1 else np.array([0., 1.]); m = d + e; m /= np.hypot(*m); s = (V - Pj[b - 1]) @ m; w = lisse((s + larg[b - 1]) / (2 * larg[b - 1]))[:, None]; out = out * (1 - w) + X[b] * w
    return out
def patte(m, Pj, Qj, larg, pas=6):
    x0, x1, y0, y1 = int(np.where(m.max(0) > 0)[0][0]) - 6, int(np.where(m.max(0) > 0)[0][-1]) + 7, int(np.where(m.max(1) > 0)[0][0]) - 6, int(np.where(m.max(1) > 0)[0][-1]) + 7
    gx, gy = np.arange(x0, x1 + pas, pas), np.arange(y0, y1 + pas, pas); GX, GY = np.meshgrid(gx, gy); V = np.stack([GX.ravel(), GY.ravel()], 1).astype('f8'); Q = pose(Pj, Qj, V, larg); nx = len(gx); mx = np.full((H, W), -1., 'f4'); my = np.full((H, W), -1., 'f4'); occ = cv2.dilate(m, np.ones((13, 13)))
    for j in range(len(gy) - 1):
        for i in range(nx - 1):
            k = j * nx + i
            if occ[min(H - 1, gy[j] + pas // 2), min(W - 1, gx[i] + pas // 2)] <= 0: continue
            for t in ((k, k + 1, k + nx), (k + 1, k + nx + 1, k + nx)):
                a, b, c = Q[t[0]], Q[t[1]], Q[t[2]]; X0, X1 = int(math.floor(min(a[0], b[0], c[0]))), int(math.ceil(max(a[0], b[0], c[0]))); Y0, Y1 = int(math.floor(min(a[1], b[1], c[1]))), int(math.ceil(max(a[1], b[1], c[1]))); X0, Y0 = max(X0, 0), max(Y0, 0); X1, Y1 = min(X1, W - 1), min(Y1, H - 1); de = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
                if abs(de) < 1e-6 or X1 < X0 or Y1 < Y0: continue
                x, y = np.meshgrid(np.arange(X0, X1 + 1), np.arange(Y0, Y1 + 1)); u = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / de; v = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / de; ok = (u >= -.01) & (v >= -.01) & (u + v <= 1.01); P = V[t[0]][:, None, None] + u * (V[t[1]] - V[t[0]])[:, None, None] + v * (V[t[2]] - V[t[0]])[:, None, None]; s = (slice(Y0, Y1 + 1), slice(X0, X1 + 1)); mx[s] = np.where(ok, P[0], mx[s]); my[s] = np.where(ok, P[1], my[s])
    return cv2.remap(RGB, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT), cv2.remap(np.clip(A, 0, 1) * m, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)
def pied(u, L, h):
    u %= 1.
    if u < .5: return L * (u / .5 - .5), 0., 0.
    s = (u - .5) / .5; e = s * s * (3 - 2 * s); return L * (.5 - e), h * math.sin(pi * s ** .8), math.sin(pi * min(1, s * 1.2)) if s < .833 else 0.
def genou(h, f, l1, l2, sens):
    d = f - h; r = min(np.hypot(*d), l1 + l2 - 1.); a = math.acos(max(-1, min(1, (l1 * l1 + r * r - l2 * l2) / (2 * l1 * r)))); t = math.atan2(d[1], d[0]); k = [h + l1 * np.array([math.cos(t + q * a), math.sin(t + q * a)]) for q in (-1, 1)]; k.sort(key=lambda p: p[0] * sens); return k[1]
PA = np.array([(325., 597), (340, 697), (350, 786), (337, 820), (326, 843)]); PR = np.array([(690., 500), (690, 582), (731, 664), (745, 772), (731, 810), (722, 837)])
def jambes(u, av):
    P = PA if av else PR; fx, fz, fl = pied(u, 132 if av else 126, 50 if av else 24); base = P[-3]; F = base + np.array([fx + 8 * fl, -fz - 6 * fl]); a = fl * (1.05 if av else .75); c, s = math.cos(-a), math.sin(-a)
    rot = lambda v: np.array([c * v[0] - s * v[1], s * v[0] + c * v[1]]); C = F + rot(P[-2] - base); S = C + rot(P[-1] - P[-2])
    if av: E = P[0] + np.array([fx * .34, -abs(fx) * .05]); K_ = genou(E, F, np.hypot(*(P[1] - P[0])), np.hypot(*(P[2] - P[1])), -1); return P, np.array([E, K_, F, C, S]), [30, 13, 10, 7]
    St = P[1] + np.array([fx * .40 - 6 * fl, -abs(fx) * .03 - fz * .9]); K_ = genou(St, F, np.hypot(*(P[2] - P[1])), np.hypot(*(P[3] - P[2])), 1); return P, np.array([P[0] + np.array([fx * .06, 0]), St, K_, F, C, S]), [40, 46, 17, 11, 7]
def pose_sur(B, a, c, x, y=None):   # c : couleur, a : opacité ; B : image prémultipliée
    B[..., :3] = c.astype('f4') * a[..., None] + B[..., :3] * (1 - a[..., None]); B[..., 3] = a + B[..., 3] * (1 - a)
def decale(im, dx, dy, s=1.): return cv2.warpAffine(im, np.float32([[s, 0, dx], [0, s, dy]]), (W, H), flags=cv2.INTER_LINEAR)
def teinte(c):   # la laque : plus profonde et plus franche, comme sur le dessin d'origine
    x = np.clip(c / 255, 0, 1); l = (x @ np.array([.11, .59, .30], 'f4'))[..., None]; x = np.clip(l + (x - l) * 1.42, 0, 1); x = np.where(x < .5, .5 * (2 * x) ** 1.42, x ** 1.06); x[..., 0] *= .90; return np.clip(x, 0, 1) * 255
def barre(B, P, cs):   # une pièce dessinée : corps, reflet
    G4 = np.zeros((H * 2, W * 2, 4), 'f4'); cv2.fillPoly(G4, [np.round(np.array(P) * 32).astype('i4')], (*cs[0], 255), cv2.LINE_AA, 4); a, b = np.array(P[0], 'f4'), np.array(P[1], 'f4'); o = (np.array(P[-1]) - a) * .30; cv2.line(G4, tuple(np.round((a + o) * 32).astype(int)), tuple(np.round((b + o) * 32).astype(int)), (*cs[1], 255), 7, cv2.LINE_AA, 4); G4 = cv2.resize(cv2.GaussianBlur(G4, (0, 0), 1.2), (W, H), interpolation=cv2.INTER_AREA); al = np.clip(G4[..., 3] / 255, 0, 1); pose_sur(B, al, G4[..., :3] / np.maximum(al, 1e-3)[..., None], 0)
def couche(f):
    i = cv2.imread(f, -1).astype('f4'); i = i[:H, :W] if i.shape[0] >= H else i; return i
VOIT = None
def compose(k, N=8):
    u = k / N; B = np.zeros((H, W, 4), 'f4'); dy = 2.6 * math.cos(4 * pi * u + .5)
    def met(f, dy=0.):
        i = cv2.imread(f, -1).astype('f4'); i = cv2.copyMakeBorder(i, 0, max(0, H - i.shape[0]), 0, max(0, W - i.shape[1]), cv2.BORDER_CONSTANT)[:H, :W]; i[..., :3] = teinte(i[..., :3]); pose_sur(B, decale(i[..., 3] / 255, 0, dy), decale(i[..., :3], 0, dy), 0)
    # le balancement de tout l'attelage : la tête marque le pas, la queue ondule, le cocher suit
    mx, my = xx.copy(), yy.copy(); h = 1 - lisse((xx - 150) / 260); h = h * (1 - lisse((yy - 470) / 90)); an = math.radians(1.5) * math.sin(4 * pi * u - .4); px, py = 330, 400; mx += h * (yy - py) * an; my += -h * (xx - px) * an
    q = lisse((yy - 430) / 260) * ((xx > 712) & (xx < 905) & (yy > 415)) * lisse((xx - 712) / 30) * lisse((872 - xx) / 22); mx += -q * 15 * np.sin(2 * pi * u - (yy - 430) / 130.); 
    cor = lisse((850 - xx) / 90); my += cor * -dy * (1 - lisse((yy - 700) / 80)); cc = lisse((xx - 880) / 40) * (yy < 345); mx += -cc * (345 - yy) / 300 * 3.2 * math.sin(4 * pi * u + 1.); my += -cc * 1.0 * math.cos(4 * pi * u + 1.4)
    rm = lambda im, m=None: cv2.remap(im.astype('f4'), (mx if m is None else m).astype('f4'), my.astype('f4'), cv2.INTER_LINEAR); mx0 = mx + q * 15 * np.sin(2 * pi * u - (yy - 430) / 130.)
    for av, ph, ox, oy in ((False, .5, -26, -12), (True, .5 + .5, -10, -12)):   # le côté opposé, plus sombre
        P, Q, l = jambes(u + ph, av); c, a = patte(ma if av else mrl, P, Q, l); c = c.astype('f4') * .66; pose_sur(B, decale(a, ox, oy + dy * .2), decale(c, ox, oy + dy * .2), 0)
    if W_ok: met(f'at/caleche/loin_{k % 4}.png'); met('at/caleche/voiture_0.png', 1.2 * math.sin(4 * pi * u))
    barre(B, [(1040, 538), (1122, 592), (1118, 622), (1040, 572)], [(22, 20, 24), (62, 56, 66)]); barre(B, [(1040, 596), (1150, 634), (1150, 656), (1040, 618)], [(26, 50, 122), (52, 92, 176)])
    ca = rm(RGB); pose_sur(B, rm(A * mc), ca, 0)
    for av, ph in ((False, 0.), (True, .5)): P, Q, l = jambes(u + ph, av); c, a = patte(ma if av else mr, P, Q, l); pose_sur(B, decale(a, 0, dy * .3), decale(c.astype('f4'), 0, dy * .3), 0)
    pose_sur(B, rm(A * av_, mx0), rm(RGB, mx0), 0)
    # les guides, redessinées d'un trait net, de la sellette aux mains du cocher
    G4 = np.zeros((H * 2, W * 2, 4), 'f4'); on = 5 * math.sin(4 * pi * u); mc_ = 1.6 * math.sin(4 * pi * u + 1.)
    for (x0, y0), (x1, y1), fl in (((424, 392), (922, 279), 26), ((430, 399), (944, 297), 24)):
        t = np.linspace(0, 1, 60); X = x0 + (x1 - mc_ - x0) * t; Y = y0 + dy + (y1 - y0 - dy) * t + (fl + on) * 4 * t * (1 - t); L_ = np.round(np.stack([X, Y], 1) * 2 * 16).astype('i4'); cv2.polylines(G4, [L_], False, (20, 26, 52, 255), 7, cv2.LINE_AA, 4); cv2.polylines(G4, [L_ - np.array([0, 20])], False, (48, 66, 118, 255), 2, cv2.LINE_AA, 4)
    G4 = cv2.resize(G4, (W, H), interpolation=cv2.INTER_AREA); pose_sur(B, np.clip(G4[..., 3] / 255, 0, 1), G4[..., :3] / np.maximum(G4[..., 3:] / 255, 1e-3), 0)
    if W_ok: met(f'at/caleche/pres_{k % 4}.png')
    al = np.clip(B[..., 3:], 0, 1); return np.dstack([np.clip(B[..., :3] / np.maximum(al, 1e-3), 0, 255), al * 255]).astype('u1')
av_ = av; W_ok = True
if __name__ == '__main__':
    import os; W_ok = os.path.exists('at/caleche/pres_3.png') and os.path.exists('at/caleche/loin_3.png'); L = [int(a) for a in sys.argv[1].split(',')] if len(sys.argv) > 1 else range(8)
    for k in L: cv2.imwrite(f'at/caleche/f_{k}.png', compose(k)); print(k, flush=True)
