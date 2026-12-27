import sys; from acteurs import *; import cv2, json, pack
from PIL import Image
D = Q.rig('griffe','d')
G = {}
for n, S in (('g', P), ('a', GP)):
    for i in range(12): G[f'{n}c{i:02d}'] = court(S, i/12, -34 if n == 'g' else 6)
    for i in range(6): G[f'{n}s{i}'] = saute(S, i/5)
    for i in range(6): G[f'{n}r{i}'] = S.debout(i/6)
    G[f'{n}b0'] = S.baisser(.55); G[f'{n}b1'] = S.baisser(1.); G[f'{n}m0'] = S.main(.5); G[f'{n}m1'] = S.main(1.); G[f'{n}a0'] = S.asseoir(1.)
for i in range(4): G[f'gf{i}'] = F.debout(i/4)
G['gf4'] = F.debout(.5, True); G['gf5'] = F.main(1.)
e = .46; J = {}
def clair(I):
    N = nuit(I, amb=(1.0, .74, .66), force=.6); a = N[..., 3:]; return np.dstack([np.where(a > .01, N[..., :3]/np.maximum(a, .01), 0)[..., ::-1], a*255]).clip(0, 255).astype('u1')
for n, a in G.items():
    a = net(a) if n[0] == 'a' else a
    a = clair(a); p = a.astype('f4'); p[..., :3] *= p[..., 3:]/255; p = cv2.resize(p, None, fx=e, fy=e, interpolation=cv2.INTER_AREA); p[..., :3] /= np.maximum(p[..., 3:], 1)/255; a = np.clip(p+.5, 0, 255).astype('u1'); a[a[..., 3] < 6] = 0
    ys, xs = np.where(a[..., 3] > 12); x0, x1, y0, y1 = xs.min()-1, xs.max()+2, ys.min()-1, ys.max()+2; J[n] = (a[y0:y1, x0:x1], 380*e-x0, 703*e-y0)
best = None
for W in range(1024, 2300, 32):
    H, PL = pack.range_(J, W)
    if best is None or W*H < best[0]: best = (W*H, W, H, PL)
_, W, H, PL = best; S = np.zeros((H, W, 4), 'u1')
for n, (x, y) in PL.items(): h, w = J[n][0].shape[:2]; S[y:y+h, x:x+w] = J[n][0]
Image.fromarray(S).save('/home/claude/cine3d/toits_p.webp', quality=84, method=6, alpha_quality=88); json.dump({n: [int(PL[n][0]), int(PL[n][1]), J[n][0].shape[1], J[n][0].shape[0], round(float(J[n][1]), 1), round(float(J[n][2]), 1)] for n in PL}, open('/home/claude/cine3d/toits_p.json', 'w'), separators=(',', ':')); print(W, H, len(G))
b = Image.new('RGB', (W, H), (110, 110, 115)); m = Image.fromarray(S); b.paste(m, (0, 0), m); b.save('/tmp/at.jpg')
