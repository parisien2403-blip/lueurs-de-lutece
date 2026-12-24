# atlas_combat.py : les poses du combat en direct (garde, course, coup reçu, canne, machine, à terre) sur une seule planche -> i/s_combat.webp + src/combat.json
import cv2, numpy as np, json, os, sys
AT = '/home/claude/sr/at/'; E = {'hugo': 1., 'gav': 1., 'baron': 1.09}; K = .8*1.25; T = {'hugo': 0., 'gav': 0., 'baron': 0.}
R = lambda p, L: [f'{p}_{i:02d}' for i in L]
F = {'hugo': dict(garde=R('g', range(0, 16, 2)), course=R('r', range(10)), touche=R('t', range(0, 12, 2)), terre=R('k', [2, 5, 8, 14])),
     'gav': dict(garde=R('g', range(0, 16, 2)), course=R('r', range(10)), touche=R('t', range(0, 12, 2)), terre=R('f', [3, 6, 9]), souffle=R('d', [50])),
     'baron': dict(garde=R('g', range(0, 16, 2)), touche=R('t', [0, 1, 2, 4, 6, 8, 11, 14]), canne=R('s', [2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 15, 17, 19]), machine=R('m', [2, 4, 6, 8, 11, 15, 18]), chute=R('v', range(0, 23, 2)))}
L = []; J = {}
for q, A in F.items():
    for a, N in A.items():
        J.setdefault(q, {})[a] = []
        for n in N:
            f = f'{AT}c_{q}/{n}.png'
            if not os.path.exists(f):
                if '--essai' in sys.argv: f = f'{AT}c_{q}/g_00.png'
                else: raise SystemExit('manque '+f)
            im = cv2.imread(f, -1).astype('f4'); h, w = im.shape[:2]; im[..., :3] *= im[..., 3:]/255; s = K*E[q]; im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC); m = im[..., 3] > 6; ys, xs = np.where(m); x0, x1, y0, y1 = xs.min(), xs.max()+1, ys.min(), ys.max()+1; c = im[y0:y1, x0:x1]
            al = np.maximum(c[..., 3:], 1e-3)/255; c[..., :3] = np.clip(c[..., :3]/al, 0, 255); J[q][a].append(None); L.append((np.clip(c, 0, 255).astype('u1'), q, a, len(J[q][a])-1, w*s/2-x0, (h-60)*s-y0))   # ancre : milieu, sol
L.sort(key=lambda t: -t[0].shape[0]); W = 4096; x = y = r = 0; P = []
for t in L:
    h, w = t[0].shape[:2]
    if x+w+4 > W: x = 0; y += r+4; r = 0
    P.append((x, y)); x += w+4; r = max(r, h)
H = y+r; S = np.zeros((H, W, 4), 'u1')
for t, (x, y) in zip(L, P): h, w = t[0].shape[:2]; S[y:y+h, x:x+w] = t[0]; J[t[1]][t[2]][t[3]] = [x, y, w, h, round(t[4], 1), round(t[5], 1)]
from PIL import Image; o = '/home/claude/game/dist/i/s_combat.webp'; Image.fromarray(S[..., [2, 1, 0, 3]]).save(o, quality=88, method=6, alpha_quality=92); J['k'] = 1.25; json.dump(J, open('/home/claude/game/src/combat.json', 'w'), separators=(',', ':')); print(S.shape, os.path.getsize(o), len(L))
