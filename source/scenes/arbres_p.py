# les paysages peints de la salle de lecture (grands arbres, ciel clair) : peinture à la brosse, découpée en demi-lune
import numpy as np, cv2; from PIL import Image
W, H = 1200, 720
for k in range(6):
    r = np.random.default_rng(70+k); yy = np.linspace(0, 1, H)[:, None, None]; im = (np.array([128, 168, 190])*(1-yy)+np.array([236, 214, 160])*yy)*np.ones((H, W, 3))
    im = im.astype('u1').copy()
    for _ in range(260): x, y = r.integers(0, W), int(r.beta(2, 3)*H*.8); c = im[min(y, H-1), x].astype(int)+r.integers(-14, 26); cv2.ellipse(im, (int(x), y), (int(r.integers(30, 130)), int(r.integers(6, 22))), r.uniform(-8, 8), 0, 360, tuple(int(v) for v in np.clip(c, 0, 255)), -1, cv2.LINE_AA)
    im = cv2.GaussianBlur(im, (0, 0), 5)
    for d, (c0, c1) in enumerate((((112, 138, 116), (150, 168, 128)), ((58, 92, 52), (118, 142, 70)), ((26, 50, 30), (96, 120, 48)))):   # plans successifs, du lointain au premier plan
        base = H*(.66+.12*d); xs = r.uniform(-60, W+60, 5+2*d); xs = [x for x in xs if d < 2 or abs(x-W/2) > W*.17]
        for x in xs:
            h = r.uniform(.42, .72)*H*(.62+.25*d); w = h*r.uniform(.26, .4); tr = np.array([[x, base+60], [x+r.uniform(-14, 14), base-h*.35], [x+r.uniform(-26, 26), base-h*.75]]); 
            for t in np.linspace(0, 1, 26): p = tr[0]*(1-t)**2+2*tr[1]*t*(1-t)+tr[2]*t*t; cv2.circle(im, tuple(int(v) for v in p), max(2, int((9+6*d)*(1-.8*t))), tuple(int(v) for v in (np.array([64, 48, 34])*(1.5-.4*d))), -1, cv2.LINE_AA)
            n = 520+260*d
            for q in range(n):
                a = r.uniform(0, 2*np.pi); rr = np.sqrt(r.uniform(0, 1)); px = x+w*rr*np.cos(a)*(1+.3*np.sin(a*3+x)); py = base-h*.66+h*.36*rr*np.sin(a); l = np.clip(.62-.55*(py-(base-h*.66))/(h*.36)-.22*np.cos(a)*0+r.uniform(-.25, .25)+.25*(q/n-.5), 0, 1); c = np.array(c0)*(1-l)+np.array(c1)*l
                if q > n*.86 and l > .6: c = c*.5+np.array([224, 196, 104])*.5
                s = r.integers(4, 13); cv2.ellipse(im, (int(px), int(py)), (int(s*1.5), int(s*.7)), r.uniform(0, 180), 0, 360, tuple(int(v) for v in np.clip(c, 0, 255)), -1, cv2.LINE_AA)
        for _ in range(500): x = r.uniform(0, W); y = base+r.uniform(0, H*.4); l = r.uniform(0, 1); c = np.array(c0)*(1-l)+np.array(c1)*l; cv2.ellipse(im, (int(x), int(y)), (int(r.integers(14, 60)), int(r.integers(4, 12))), r.uniform(-6, 6), 0, 360, tuple(int(v) for v in c), -1, cv2.LINE_AA)
    g = r.normal(0, 5, (H, W, 1)); im = np.clip(im+g, 0, 255); X, Y = np.meshgrid(np.linspace(-1, 1, W), np.linspace(1.2, 0, H)); a = (X**2+np.maximum(Y, 0)**2 < .995).astype('f4'); a = cv2.GaussianBlur(a, (0, 0), 1.2)
    Image.fromarray(np.dstack([im, a*255]).astype('u1')).save(f'ens/bnf_arb{k+1}.png')
S = Image.new('RGB', (1800, 720), (60, 50, 40)); [S.paste(m, ((k % 3)*600, k//3*360), m) for k in range(6) for m in [Image.open(f'ens/bnf_arb{k+1}.png').resize((600, 360))]]; S.save('/home/claude/tq/z.jpg')
