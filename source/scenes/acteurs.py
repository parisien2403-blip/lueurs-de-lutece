import sys; sys.path.insert(0, '/home/claude/tous')
import numpy as np, math, donnees as Q, rig as R
from courir import per, CU, GE, saute
from moteur import nuit, mix
P, F = Q.rig('griffe', 'p'), Q.rig('griffe', 'f'); GP = Q.rig('chat', 'p'); SOL, AX = 50+660, 60+320
_c = {}
def garde(cle, f, **k):
    cle = (*cle, *sorted(k.items()))
    if cle not in _c:
        if len(_c) > 160: _c.clear()
        _c[cle] = nuit(f(), **k)
    return _c[cle]
def court(S, p, queue=0):
    f = lambda q: ((per(CU, q), per(CU, q)-per(GE, q)), (-8 if q % 1 < .1 or q % 1 > .9 else 26 if .3 < q % 1 < .7 else 0)); jd, td = f(p); jg, tg = f(p+.5); c = math.cos(2*math.pi*p); b1, b2 = 2-46*c, 2+46*c
    return S.pose(jd, jg, td, tg, b1, b1+62-18*c, b2, b2+62+18*c, tronc=15, tete=-7, pan=-6+4*math.sin(4*math.pi*p), q=queue+10*math.sin(4*math.pi*p), gst=False)
def net(I, y0=425, y1=600, n=17):   # retire les petites pointes sombres à la taille de Gavroche
    import cv2; I = I.copy(); a = I[..., 3]; K = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)); o = cv2.dilate(cv2.morphologyEx((a > 100).astype('u1'), cv2.MORPH_OPEN, K), np.ones((3, 3), 'u1')); z = np.zeros_like(a); z[y0:y1] = 1; I[..., 3] = np.where((z > 0) & (o == 0), 0, a); return I
def griffe(p, **k): i = round(p*24) % 24; return garde(('g', i), lambda: court(P, i/24, -34), **k)
def griffe_saut(t, **k): i = round(t*24); return garde(('gs', i), lambda: saute(P, i/24), **k)
def gav(p, **k): i = round(p*24) % 24; return garde(('a', i), lambda: net(court(GP, i/24, 6)), **k)
HU = np.load('/tmp/hugo_c.npy') if __import__('os').path.exists('/tmp/hugo_c.npy') else None
def hugo(p, **k): i = round(p*len(HU)) % len(HU); return garde(('h', i), lambda: HU[i], **k)
GF, GD, D_ = Q.rig('chat', 'f'), Q.rig('chat', 'd'), Q.rig('griffe', 'd')
import json as _j; from PIL import Image as _I
def planche(role, nom):
    """les images d'un personnage du jeu : liste de (RGBA, axe, sol)"""
    m = _j.load(open('/home/claude/game/src/sprites2d.json'))[role]; A = np.array(_I.open('/home/claude/game/dist/'+m['src']).convert('RGBA')); ix = m['f'][nom]; ix = ix if isinstance(ix, list) else [ix]
    if ix and isinstance(ix[0], list): ix = [i for q in ix for i in q]
    return [(A[r[1]:r[1]+r[3], r[0]:r[0]+r[2]], r[4], r[5]) for r in (m['r'][i] for i in ix)], m['th']
