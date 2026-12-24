# range les chats (at/<nom>) à trois par planche, et resserre les anciennes planches dont ils sortent
import cv2, sys, glob, json, os, numpy as np; from PIL import Image
JS = '/home/claude/game/src/sprites2d.json'; DI = '/home/claude/game/dist/'; SOL = 26; EC0 = float(os.environ.get('EC', .78)); D = json.load(open(JS)); SE = ('descend', 'monte', 'profil', 'diagA', 'diagR')
TOUS = ['chien1', 'chien2', 'chien3', 'chien4', 'chien5', 'chien6', 'v8', 'v9', 'v10', 'v11', 'v12', 'v13', 'v14', 'v15', 'v16', 'v17', 'v18', 'v20', 'v22', 'v23', 'v24', 'v25', 'v26', 'v27', 'v29', 'v31', 'v33', 'v35', 'v37', 'v38', 'v39', 'v40', 'v41', 'v47', 'v48', 'v49', 'v50', 'v51', 'v52', 'v53', 'v54', 'v55']; GR = [TOUS[i:i+3] for i in range(0, 42, 3)]
anc = {}
for k, v in D.items():
    if k in TOUS and 'r' not in v: anc.setdefault(v['src'], None)
for gi, G in enumerate(GR):
    I = {}
    for q in G:
        for f in sorted(glob.glob(f'/home/claude/sr/at/{q}/[a-z]*.png')):
            n = q+'/'+os.path.basename(f)[:-4]; a = np.array(Image.open(f)); EC = EC0*440/a.shape[1]; p_ = a.astype('f4'); p_[..., :3] *= p_[..., 3:]/255; hh, ww = round(a.shape[0]*EC), round(a.shape[1]*EC); p_ = cv2.resize(p_, (ww, hh), interpolation=cv2.INTER_AREA); p_[..., :3] /= np.maximum(p_[..., 3:], 1)/255; a = np.clip(p_+.5, 0, 255).astype('u1'); ys, xs = np.where(a[..., 3] > 10); x0, x1, y0, y1 = (int(v) for v in (max(0, xs.min()-1), xs.max()+2, max(0, ys.min()-1), ys.max()+2)); I[n] = (a[y0:y1, x0:x1].copy(), a.shape[1]/2-x0, a.shape[0]*(1-SOL/440)-y0)
    O = sorted(I, key=lambda n: -I[n][0].shape[0]); LM = 2816; x = y = 3; hl = 0; PL = {}
    for n in O:
        h, w = I[n][0].shape[:2]
        if x+w+3 > LM: x = 3; y += hl+4; hl = 0
        PL[n] = (x, y); x += w+4; hl = max(hl, h)
    W, H = LM, (y+hl+3+3)//4*4; S = np.zeros((H, W, 4), 'u1')
    for n, (x, y) in PL.items(): a = I[n][0]; S[y:y+a.shape[0], x:x+a.shape[1]] = a
    m = (S[..., 3] > 0).astype('u1'); c = S[..., :3].astype('f4')*m[..., None]; k = np.ones((7, 7), 'f4'); cc = cv2.filter2D(c, -1, k); ww = cv2.filter2D(m.astype('f4'), -1, k)[..., None]; S[..., :3] = np.where(m[..., None] > 0, S[..., :3], np.where(ww > 0, cc/np.maximum(ww, 1), 0)).astype('u1'); src = f'i/s_pas{gi}.webp'; Image.fromarray(S).save(DI+src, quality=82, method=6, exact=True, alpha_quality=92)
    for q in G:
        N = sorted(n for n in PL if n.startswith(q+'/')); ix = {n.split('/')[1]: i for i, n in enumerate(N)}; g = lambda p: [ix[n] for n in sorted(ix) if n.startswith(p) and n[len(p):].isdigit()]; f = {s: g(f'm_{s}_') for s in SE}; f['vues'] = [ix['v_descend'], ix['v_profil'], ix['v_monte']]; f['vuesD'] = [ix['v_diagA'], ix['v_diagR']]
        if 'a_descend' in ix: f['assis'] = [ix['a_descend'], ix['a_profil'], ix['a_monte']]
        D[q] = dict(src=src, W=W, H=H, th=I[q+'/v_descend'][0].shape[0]-2, r=[[*PL[n], I[n][0].shape[1], I[n][0].shape[0], round(float(I[n][1]), 1), round(float(I[n][2]), 1)] for n in N], f=f, pas=.95 if q != 'minou' else .42, cad=[.8, 2.2])
    print(src, W, H, os.path.getsize(DI+src)//1024, 'Ko', G, flush=True)
if anc:
    R = [k for k, v in D.items() if v['src'] in anc and 'r' not in v]; L = {}; IM = {}
    for k in R: L.setdefault((D[k]['cw'] <= 700, 0), []).append(k)
    for k in R: v = D[k]; im = IM.setdefault(v['src'], Image.open(DI+v['src']).convert('RGBA')); nb = max(i for l in v['f'].values() for i in (l if isinstance(l, list) else [])); rows = nb//v['cols']+1; v['_b'] = im.crop((v.get('x0', 0), v.get('y0', 0), v.get('x0', 0)+v['cols']*v['cw'], v.get('y0', 0)+rows*v['ch']))
    R.sort(key=lambda k: -D[k]['_b'].height); vieux = sorted(anc)
    for j in range(0, len(R), 4):
        Q = R[j:j+4]; w1 = max(D[k]['_b'].width for k in Q[::2]); w2 = max([D[k]['_b'].width for k in Q[1::2]] or [0]); h1 = max(D[k]['_b'].height for k in Q[:2]); h2 = max([D[k]['_b'].height for k in Q[2:]] or [0]); S = Image.new('RGBA', (w1+w2, h1+h2)); src = f'i/s_vk{j//4}.webp'
        for i, k in enumerate(Q): S.paste(D[k]['_b'], ((i % 2)*w1, (i//2)*h1))
        S.save(DI+src, quality=88, method=6, alpha_quality=92)
        for i, k in enumerate(Q): D[k].update(src=src, W=S.width, H=S.height, x0=(i % 2)*w1, y0=(i//2)*h1); del D[k]['_b']
        print(src, S.size, os.path.getsize(DI+src)//1024, 'Ko', Q, flush=True)
    [os.path.exists(DI+s) and os.remove(DI+s) for s in vieux]; print('retirées', vieux)
json.dump(D, open(JS, 'w'), ensure_ascii=False, separators=(',', ':'))
