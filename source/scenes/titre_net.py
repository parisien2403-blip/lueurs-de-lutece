# redessine « Lueurs de Lutèce » : mêmes lettres, contours lisses, or uni, sans taches ; sort a/titre_haut.webp en 2400 de large
import cv2, numpy as np, sys; from PIL import Image; from scipy import ndimage as nd
A = np.array(Image.open('/tmp/titre.png').convert('RGBA')).astype('f4'); al = A[..., 3:]/255; L = (A[..., :3]*al)@np.array([.35, .45, .2], 'f4'); HB = 592
m = np.clip((L-120)/70, 0, 1); lab, n = nd.label(m < .5); sz = nd.sum(m < .5, lab, range(1, n+1)); 
for i, s in enumerate(sz, 1):
    cy_ = nd.center_of_mass(lab == i)[0]
    if s < (40 if 205 < cy_ < 292 else 12 if cy_ > 524 else 230): m[lab == i] = 1; m = np.where(nd.binary_dilation(lab == i, iterations=2), 1, m)
lab, n = nd.label(m > .5); sz = nd.sum(m > .5, lab, range(1, n+1)); [m.__setitem__(nd.binary_dilation(lab == i, iterations=2), 0) for i, s in enumerate(sz, 1) if s < 14]
W, H = 2400, 1421; K = 2; W2, H2 = W*K, H*K; g = cv2.resize(m, (W2, H2), interpolation=cv2.INTER_CUBIC); fin = np.zeros((592, 1000), 'f4'); fin[524:] = 1; fin[196:284, 285:425] = 1; fin[196:284, 555:680] = 1   # les volutes sont fines : moins lissées
big = cv2.GaussianBlur(g, (0, 0), 12.); pet = cv2.GaussianBlur(g, (0, 0), 3.5); fs = cv2.resize(fin, (W2, H2)); lab, n = nd.label(cv2.resize((m > .5).astype('u1'), (W2, H2), interpolation=cv2.INTER_NEAREST)); sz = nd.sum(lab > 0, lab, range(1, n+1)); et = np.isin(lab, [i for i, s in enumerate(sz, 1) if s < 26000]); et = cv2.GaussianBlur(et.astype('f4'), (0, 0), 14) > .02; s_ = np.where((fs > .5) | et, pet, big)
net = np.where((fs > .5) | et, .46, .5); S = np.clip((s_-net)*np.where((fs > .5) | et, 14., 26.)+.5, 0, 1).astype('f4'); P = (S > .5).astype('u1'); din = cv2.distanceTransform(P, cv2.DIST_L2, 5).astype('f4'); dout = cv2.distanceTransform(1-P, cv2.DIST_L2, 5).astype('f4')
# l'or : dégradé clair en haut, ambré en bas, mot par mot
yy = np.arange(H2, dtype='f4')[:, None]/H2*592; h = lambda c: np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], 'f4')
def deg(y0, y1, C): t = np.clip((yy-y0)/(y1-y0), 0, 1); return np.concatenate([np.interp(t, np.linspace(0, 1, len(C)), [h(c)[k] for c in C]) for k in range(3)], 1)[:, None, :]
C = ['#fffbe2', '#fff3c4', '#fde3a0', '#f3c777']; o1, o2, o3 = deg(8, 215, C), deg(208, 288, C), deg(296, 520, C); o4 = deg(530, 580, C[:3]); COL = np.where((yy < 208)[..., None], o1, np.where((yy < 293)[..., None], o2, np.where((yy < 524)[..., None], o3, o4))); xx = np.arange(W2)[None]/W2*1000
queue = (yy > 207) & (xx < 322) & (yy < 293); COL = np.broadcast_to(COL, (H2, W2, 3)).copy(); COL[queue] = np.broadcast_to(o1, (H2, W2, 3))[queue]
# relief : lumière en haut à gauche, d'après l'épaisseur de la lettre
hh = np.minimum(din, 26.)/26; hh = cv2.GaussianBlur(np.sqrt(np.clip(1-(1-hh)**2, 0, 1)), (0, 0), 4); gx, gy = cv2.Sobel(hh, cv2.CV_32F, 1, 0, ksize=5)/16, cv2.Sobel(hh, cv2.CV_32F, 0, 1, ksize=5)/16; lum = np.clip((gx*.55+gy*.83)*9, -1, 1)*np.clip(1-din/34, 0, 1); COL = COL*(1-.26*np.clip(-lum, 0, 1)[..., None]*np.array([.75, 1., 1.5]))+(255-COL)*(.75*np.clip(lum, 0, 1)[..., None])
# la gravure : filet d'or qui suit la lettre à mi-épaisseur, là où elle est large
A2 = np.array(Image.open('/tmp/titre.png').convert('RGBA')).astype('f4')[:531]; LL = np.where(m > .5, L, np.nan); base = cv2.GaussianBlur(np.where(m > .5, L, 0), (0, 0), 6)/np.maximum(cv2.GaussianBlur((m > .5).astype('f4'), (0, 0), 6), .05); tr = np.clip((base-L-5)/26, 0, 1)*(cv2.distanceTransform((m > .5).astype('u1'), cv2.DIST_L2, 5) > 5)
tache = (L < 150) & (m > .5); tr[nd.binary_dilation(tache, iterations=4)] = 0; dm = cv2.GaussianBlur(din, (0, 0), 3); t2 = np.clip(2.6-np.abs(dm-23.), 0, 1)*(~et)*(yy > 0)*np.where(((yy > 208) & (yy < 293) & (xx > 322)) | (yy > 524), 0, 1)*.60; COL = COL*(1-t2[..., None])+h('#c98f45')*t2[..., None]
# contour brun, net, puis fin liseré sombre
ep = np.where(yy > 524, 11., 13.); R1 = np.clip(ep-dout+.5, 0, 1); BR = h('#6b3415')*np.ones(3); BR = np.where((dout < ep*.45)[..., None], h('#8a4a1f'), h('#5a2a12')); BR = cv2.GaussianBlur(BR.astype('f4'), (0, 0), 1.6)
out = BR*(1-S[..., None])+COL*S[..., None]; a = np.maximum(R1, S); a = cv2.GaussianBlur(a.astype('f4'), (0, 0), .8); pm = np.dstack([out*a[..., None], a*255]); pm = cv2.resize(pm, (W, H), interpolation=cv2.INTER_AREA); a = pm[..., 3:]/255; pm[..., :3] /= np.maximum(a, 1e-3); R = np.clip(pm+.5, 0, 255).astype('u1'); im = Image.fromarray(R); im.save('/tmp/titre_tout.png'); q_ = R[:1274].copy(); q_[1256:] = 0; h_ = Image.fromarray(q_); h_.save('/tmp/titre_haut_net.png'); h_.save('/tmp/titre_haut.webp', quality=88, method=6, alpha_quality=95)
im.resize((1700, 1007), 1).save('/tmp/titre_gen.webp', quality=84, method=6)
f = Image.new('RGB', im.size, (236, 222, 196)); f.paste(im, (0, 0), im); f.resize((1800, 1066), 1).save('/home/claude/tq/z.jpg', quality=93)
