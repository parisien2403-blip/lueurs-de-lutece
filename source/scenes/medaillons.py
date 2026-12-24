import cv2, numpy as np, os
from PIL import Image
C = dict(arc=(320, 85, 170), champ=(312, 90, 180), opera=(320, 95, 190), avenue=(330, 170, 200), rivoli=(320, 110, 190), louvre=(318, 120, 210), pigalle=(320, 130, 210), lepic=(230, 150, 170), butte=(380, 95, 170), tertre=(320, 95, 190), sacre=(320, 110, 200), gare_n_f=(320, 115, 210), quais=(105, 235, 210), pont=(385, 90, 180), berges=(500, 195, 190), parvis=(320, 100, 200), marais=(330, 200, 190), vosges=(320, 130, 200), lachaise=(330, 130, 200), gare_sl_f=(320, 130, 220), salpe_f=(320, 100, 200), elysees=(320, 110, 210), concorde=(320, 150, 250))
N = list(C); n = 132; S = np.zeros((4*n, 7*n, 3), 'u1')
for k, (q, (x, y, s)) in enumerate(C.items()):
    f = next(p for p in (f'/tmp/final_{q}.jpg', f'/tmp/essai_{q}.jpg', f'/tmp/p_{q}.jpg') if os.path.exists(p)); a = cv2.imread(f); e = a.shape[1]/640; s_ = s*e; x0, y0 = int(max(0, min(a.shape[1]-s_, x*e-s_/2))), int(max(0, min(a.shape[0]-s_, y*e-s_/2))); c = cv2.resize(a[y0:int(y0+s_), x0:int(x0+s_)], (n, n), interpolation=cv2.INTER_AREA).astype('f4'); c = 255*(c/255)**.82; S[k//7*n:(k//7+1)*n, k % 7*n:(k % 7+1)*n] = np.clip(c*1.05, 0, 255)
Image.fromarray(S[..., ::-1]).save('/home/claude/game/dist/i/medaillons.webp', quality=82, method=6); print(os.path.getsize('/home/claude/game/dist/i/medaillons.webp')); print(N); cv2.imwrite('/home/claude/tq/z.jpg', S)
