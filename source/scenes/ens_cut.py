"""Découpe des enseignes fournies (fond blanc) en PNG RGBA individuels."""
import cv2, numpy as np, sys, os
SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)

def cut(path, names, order):
    a = cv2.imread(path)
    H, W = a.shape[:2]
    lum_min = a.min(2).astype(int); spread = a.max(2).astype(int) - lum_min
    white = ((lum_min > 236) & (spread < 14)).astype(np.uint8)
    n, l, st, _ = cv2.connectedComponentsWithStats(white, connectivity=4)
    bg = np.zeros((H, W), bool)
    gray = cv2.cvtColor(a, cv2.COLOR_BGR2GRAY)
    for i in range(1, n):
        if st[i, 4] > 200: bg |= l == i
        else:
            x, y, w, h = st[i, :4]; x0, y0 = max(x-3, 0), max(y-3, 0)
            sub = l[y0:y+h+3, x0:x+w+3] == i
            ring = cv2.dilate(sub.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool) & ~sub
            if gray[y0:y+h+3, x0:x+w+3][ring].mean() < 150: bg[y0:y+h+3, x0:x+w+3] |= sub
    fg = ~bg
    # alpha doux sur la bordure : la teinte blanche restante = transparence
    band = fg & cv2.dilate(bg.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    alpha = fg.astype(np.float32)
    wa = np.clip((255 - lum_min) / 70.0, 0, 1)
    alpha[band] = wa[band]
    alpha = cv2.GaussianBlur(alpha, (3, 3), .6) * fg
    c = a.astype(np.float32)
    aa = np.maximum(alpha, 1e-3)[..., None]
    c = np.clip((c - (1 - aa) * 255) / aa, 0, 255)
    # séparation des enseignes
    k = cv2.dilate(fg.astype(np.uint8), np.ones((25, 25), np.uint8))
    n2, l2, st2, cen = cv2.connectedComponentsWithStats(k, connectivity=8)
    comps = [i for i in range(1, n2) if st2[i, 4] > 20000]
    comps = order(comps, st2)
    assert len(comps) == len(names), (path, len(comps))
    for nm, i in zip(names, comps):
        x, y, w, h = st2[i, :4]
        m = (l2[y:y+h, x:x+w] == i)
        rgba = np.dstack([c[y:y+h, x:x+w], alpha[y:y+h, x:x+w] * 255 * m]).astype(np.uint8)
        ys, xs = np.nonzero(rgba[..., 3] > 8); rgba = rgba[ys.min():ys.max()+1, xs.min():xs.max()+1]
        cv2.imwrite(f'{OUT}/{nm}.png', rgba); print(nm, rgba.shape)

cut(f'{SRC}/bandeaux.jpg', ['b_horl', 'b_serr', 'b_cafe', 'b_comt', 'b_comm'], lambda c, st: sorted(c, key=lambda i: st[i, 1]))
# potences : horloge (haut gauche), café (centre), serrurerie (haut droite), comtesse (bas gauche), commissariat (bas droite)
def ordp(c, st):
    d = {}
    for i in c:
        cx, cy = st[i, 0] + st[i, 2] / 2, st[i, 1] + st[i, 3] / 2
        key = ('p_cafe' if 700 < cx < 1600 else ('p_horl' if cy < 900 else 'p_comt') if cx < 700 else ('p_serr' if cy < 900 else 'p_comm'))
        d[key] = i
    return [d[k] for k in ['p_horl', 'p_cafe', 'p_serr', 'p_comt', 'p_comm']]
cut(f'{SRC}/potences.jpg', ['p_horl', 'p_cafe', 'p_serr', 'p_comt', 'p_comm'], ordp)

# version « miroir » : potence retournée (mur de l'autre côté) mais panneau lisible
def miroir(nm):
    im = cv2.imread(f'{OUT}/{nm}.png', -1); h, w = im.shape[:2]
    fg = (im[..., 3] > 128).astype(np.uint8)
    op = cv2.morphologyEx(fg, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (31, 31)))
    n, l, st, _ = cv2.connectedComponentsWithStats(op)
    i = 1 + np.argmax(st[1:, 4]); pm = (l == i).astype(np.uint8)
    # reconstruction : on regagne les bords fins du panneau sans reprendre les chaînes
    pm = cv2.dilate(pm, np.ones((9, 9), np.uint8)) & fg
    x, y, bw, bh = cv2.boundingRect(pm)
    rest = im.copy(); rest[pm.astype(bool)] = 0
    out = rest[:, ::-1].copy()
    pan = im[y:y+bh, x:x+bw].copy(); pan[~pm[y:y+bh, x:x+bw].astype(bool)] = 0
    nx = w - (x + bw)
    reg = out[y:y+bh, nx:nx+bw]; a = pan[..., 3:4] / 255.
    reg[:] = (pan * a + reg * (1 - a)).astype(np.uint8); reg[..., 3] = np.maximum(reg[..., 3], pan[..., 3])
    cv2.imwrite(f'{OUT}/{nm}_m.png', out); print('miroir', nm)
for nm in ['p_horl', 'p_cafe', 'p_serr', 'p_comt', 'p_comm']: miroir(nm)
