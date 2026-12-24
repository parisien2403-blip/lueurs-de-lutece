# planche.py hugo|gav : range les images de at/<qui> dans une planche serrée + ses repères (sprites2d.json)
import cv2, sys, glob, json, os, numpy as np; from PIL import Image
QUI = sys.argv[1]; CLE, NOM = {'hugo': ('hugo', 'hugo'), 'gav': ('acolyte', 'acolyte'), 'baron': ('baronParis', 'baronParis')}.get(QUI, (QUI, QUI)); PN = QUI not in ('hugo', 'gav'); JS = '/home/claude/game/src/sprites2d.json'; SOL = 26; LMAX = 2816 if QUI == 'hugo' else 2048 if PN else 2560; EC = .72 if PN else .86
I = {}
for f in sorted(glob.glob(f'/home/claude/sr/at/{QUI}/[a-z]*.png')):
    n = os.path.basename(f)[:-4]; a = np.array(Image.open(f)); p_ = a.astype('f4'); p_[..., :3] *= p_[..., 3:]/255; hh, ww = round(a.shape[0]*EC), round(a.shape[1]*EC); p_ = cv2.resize(p_, (ww, hh), interpolation=cv2.INTER_AREA); p_[..., :3] /= np.maximum(p_[..., 3:], 1)/255; a = np.clip(p_+.5, 0, 255).astype('u1'); al = a[..., 3]; ys, xs = np.where(al > 10); x0, x1, y0, y1 = (int(v) for v in (max(0, xs.min()-1), xs.max()+2, max(0, ys.min()-1), ys.max()+2)); I[n] = (a[y0:y1, x0:x1].copy(), a.shape[1]/2-x0, a.shape[0]-SOL*EC-y0)
O = sorted(I, key=lambda n: -I[n][0].shape[0]); x = y = 3; hl = 0; PL = {}
for n in O:
    h, w = I[n][0].shape[:2]
    if x+w+3 > LMAX: x = 3; y += hl+4; hl = 0
    PL[n] = (x, y); x += w+4; hl = max(hl, h)
W, H = LMAX, (y+hl+3+3)//4*4; S = np.zeros((H, W, 4), 'u1')
import cv2
for n, (x, y) in PL.items(): a = I[n][0]; S[y:y+a.shape[0], x:x+a.shape[1]] = a
# la couleur déborde sous le transparent : pas de liseré sombre
m = (S[..., 3] > 0).astype('u1'); c = S[..., :3].astype('f4')*m[..., None]; w_ = m.astype('f4'); k = np.ones((7, 7), 'f4'); cc = cv2.filter2D(c, -1, k); ww = cv2.filter2D(w_, -1, k)[..., None]; S[..., :3] = np.where(m[..., None] > 0, S[..., :3], np.where(ww > 0, cc/np.maximum(ww, 1), 0)).astype('u1')
Image.fromarray(S).save(f'/home/claude/game/dist/i/s_{NOM}.webp', quality=88, method=6, exact=True, alpha_quality=95)
N = sorted(PL); ix = {n: i for i, n in enumerate(N)}; g = lambda p: [ix[n] for n in N if n.startswith(p) and n[len(p):].isdigit()]; SE = ('descend', 'monte', 'profil', 'diagA', 'diagR')
f = {s: g(f'm_{s}_') for s in SE}; f.update({'course': {s: g(f'c_{s}_') for s in SE}} if g('c_profil_') else {}); f['vues'] = [ix['v_descend'], ix['v_profil'], ix['v_monte']]; f['vuesD'] = [ix['v_diagA'], ix['v_diagR']]; f.update({'assis': [ix['a_descend'], ix['a_profil'], ix['a_monte']]} if 'a_descend' in ix else {})
if g('h_profil_'): f['main'] = [g('h_descend_'), g('h_profil_')]
if QUI == 'hugo': f['baisser'] = [g('b_descend_'), g('b_profil_')]; f['asseoir'] = [g('as_descend_'), g('as_profil_')]; f['main'] = [g('h_descend_'), g('h_profil_')]
D = json.load(open(JS)); D[CLE] = dict(src=f'i/s_{NOM}.webp', W=W, H=H, th=I['v_descend'][0].shape[0]-2, r=[[*PL[n], I[n][0].shape[1], I[n][0].shape[0], round(float(I[n][1]), 1), round(float(I[n][2]), 1)] for n in N], f=f, **(dict(pas=1.4, pasC=2.35) if QUI == 'hugo' else dict(pas=1.45, cad=[.7, 1.9]) if PN else dict(pas=.72, pasC=1.05, cad=[1.2, 3.2])))
json.dump(D, open(JS, 'w'), ensure_ascii=False, separators=(',', ':')); print(QUI, W, H, len(N), os.path.getsize(f'/home/claude/game/dist/i/s_{NOM}.webp')//1024, 'Ko', D[CLE]['th'])
