# Gavroche en action : toutes ses pattes réglables (exécute duo_rendu.py puis ajoute le squelette de combat)
import os, sys
exec(open('duo_rendu.py').read())
def RX(V, c, a): s, k = np.sin(a), np.cos(a); y, z = V[:, 1]-c[1], V[:, 2]-c[2]; O = V.copy(); O[:, 1] = c[1]+y*k-z*s; O[:, 2] = c[2]+y*s+z*k; return O
def RY(V, c, a): s, k = np.sin(a), np.cos(a); x, z = V[:, 0]-c[0], V[:, 2]-c[2]; O = V.copy(); O[:, 0] = c[0]+x*k+z*s; O[:, 2] = c[2]-x*s+z*k; return O
def RZ(V, c, a): s, k = np.sin(a), np.cos(a); x, y = V[:, 0]-c[0], V[:, 1]-c[1]; O = V.copy(); O[:, 0] = c[0]+x*k-y*s; O[:, 1] = c[1]+x*s+y*k; return O
# yD/yG : patte en avant (m) ; zD/zG : hauteur ; tD/tG : bascule ; bob : bassin ; pen, dos : buste ; b, f, a : bras ; cou, tete : tête ; poil : longueur du poil ; qh : queue dressée ; h : hauteur du saut ; lt : épaules
G0 = dict(yD=0., yG=0., zD=0., zG=0., tD=0., tG=0., bob=0., pen=0., dos=0., lt=0., lb=0., roul=0., bD=0., bG=0., fD=22., fG=22., aD=7., aG=7., cou=1., tete=0., poil=1., qh=0., h=0., q=0., gr=0., inc=0., bosse=0., cri=0.)
def gmix(A, B, t): return {k: A[k]+(B[k]-A[k])*t for k in A}
def gcles(K, t):
    for (a, A), (b, B) in zip(K[:-1], K[1:]):
        if t <= b: u = max(0, (t-a)/(b-a)); return gmix(A, B, u*u*(3-2*u))
    return K[-1][1]
_RAC = {}; OEIL = (.099, -.104, .772); RO = .066
def grimace(k, V, c):   # le cri : la gueule s'ouvre en grand, les crocs s'allongent, les paupières se plissent vers le nez
    R = np.repeat(_RAC[k], 12, 0) if k in _RAC else V; x, y, z = R.T; av = sm(-.04, -.09, y); li = Z0-.108; b_ = np.maximum(li-z, 0); wx = np.exp(-(x/.078)**4); D = np.zeros_like(V)
    D[:, 2] -= c*np.minimum(b_, .05)*1.25*wx*av*sm(.27, .20, li-z+.02); D[:, 0] += c*.62*x*np.exp(-(x/.075)**4)*np.exp(-((z-(Z0-.135))/.042)**2)*av
    if k not in ('langue', 'crocs', 'truffe'):
        for q in (-1, 1):
            E = np.array(OEIL)*[q, 1, 1]; X = q*(x-E[0]); Z = z-E[2]; g = np.exp(-(X/.075)**2-((Z-.052)/.040)**2)*av; D[:, 2] -= c*g*(.040-.36*np.clip(X, -.07, .07)); g2 = np.exp(-(X/.07)**2-((Z+.055)/.03)**2)*av; D[:, 2] += c*g2*.016
    O = V+D; R2 = R+D
    if k not in ('langue', 'crocs', 'truffe'):
        for q in (-1, 1): E = np.array(OEIL)*[q, 1, 1]; v = R2-E; r = np.linalg.norm(v, axis=1); m = (r < RO+.0065)&(R[:, 1] < E[1])&(np.linalg.norm(D, axis=1) > 1e-4); O[m] += (v[m]/r[m][:, None])*(RO+.0065-r[m])[:, None]
    return O
for k_ in GP:
    if k_.startswith('poil_'): V_ = GP[k_][0].reshape(-1, 12, 3); _RAC[k_] = V_[:, :3].mean(1)
def gappl(J):
    X = {}; pen, dos, lt, lb, roul = (J[k]*pi/180 for k in ('pen', 'dos', 'lt', 'lb', 'roul')); bob = J['bob']
    def tr(V, z=None):
        z = V[:, 2] if z is None else z; O = RZ(V, (0, .01, 0), lb+(lt-lb)*sm(.25, .45, z)); O = RX(O, (0, .02, .25), pen*sm(.2, .32, z)); c = RX(np.array([[0, .01, .39]]), (0, .02, .25), pen)[0]; O = RX(O, c, dos*sm(.32, .46, z)); O = RY(O, (0, 0, .24), roul); O[:, 2] += J['bosse']*np.exp(-((z-.37)/.10)**2); return O
    IK = {}
    for q, s in ((-1, 'D'), (1, 'G')):
        ay, az, pt = .012-J['y'+s], .06+J['z'+s], J['t'+s]*pi/180; hy, hz = HY, HZG+bob; dy, dz = ay-hy, hz-az; d = math.hypot(dy, dz); dm = min(d, L1+L2-.0015); f_ = dm/d; ay, az = hy+dy*f_, hz-dz*f_; phd = math.atan2(-dy, dz); A = math.acos(max(-1, min(1, (L1*L1+dm*dm-L2*L2)/(2*L1*dm)))); B_ = math.acos(max(-1, min(1, (L2*L2+dm*dm-L1*L1)/(2*L2*dm)))); IK[q] = (phd+A, A+B_, ay, az, pt)
    def jg(V, q): th, fl, ay, az, pt = IK[q]; r = V[:, 2]; O = V.copy(); O = RX(O, (0, .008, .15), fl*sm(.18, .12, r)); O = RX(O, (0, HY, HZG), -th*sm(.262, .2, r)); O[:, 2] += bob; return O
    def pied(V, q): th, fl, ay, az, pt = IK[q]; O = RX(V, (0, .012, .06), -pt); O[:, 1] += ay-.012; O[:, 2] += az-.06; return O
    for k, (V, _) in GP.items():
        if k.startswith('poil_') and J['poil'] != 1: R0 = np.repeat(_RAC[k], 12, 0); V = R0+(V-R0)*J['poil']
        if J.get('cri', 0) > .01 and k.replace('poil_', '')[:5] not in ('patte', 'panta', 'queue', 'manch', 'mainD', 'mainG', 'griff', 'sacoc', 'gilet', 'chemi', 'bouto', 'foula', 'sangl', 'boucl', 'oeilD', 'oeilG', 'casqu', 'refle'): V = grimace(k, V, J['cri'])
        x, y, z = V.T
        if 'pattes' in k: wt = sm(.062, .1, z); O = np.where((x < 0)[:, None], mel(pied(V, -1), jg(V, -1), wt), mel(pied(V, 1), jg(V, 1), wt))
        elif 'pantalon' in k:
            w = sm(-.02, .02, x); O = mel(jg(V, -1), jg(V, 1), w); wp = sm(.1, .066, z); O = mel(O, mel(pied(V, -1), pied(V, 1), (x > 0).astype('f8')), wp); Oz = O.copy(); Oz[:, 2] -= bob; T_ = tr(Oz, z); T_[:, 2] += bob; O = mel(O, T_, sm(.2, .28, z))
        elif 'queue' in k:
            t = np.clip(np.hypot(x, z-.235)/.27, 0, 1); O = V.copy(); gonf = 1+.9*(J['poil']-1)*0
            if J['qh'] > 0:   # la queue se dresse à la verticale, en point d'interrogation
                s_ = np.clip(np.where(z < .19, np.hypot(x, y-.085)/.24, (.24+np.maximum(z-.19, 0))/.24), 0, 2)*.24; ax_ = np.stack([.0*s_, .10+.05*np.sin(np.clip(s_/.42, 0, 1)*pi)+.10*np.clip(s_/.48, 0, 1)**3, .235+s_*1.0], 1); Q_ = np.stack([0*s_, 0*s_, 0*s_], 1); cen = np.array([[float(v) for v in p_] for p_ in np.array([(0, .085, .225), (.045, .14, .185), (.115, .185, .162), (.2, .195, .175), (.26, .19, .235), (.287, .18, .31), (.283, .17, .38), (.272, .165, .43)])]); u_ = np.linspace(0, 7, 71); CC = np.stack([np.interp(u_, range(8), cen[:, i]) for i in range(3)], 1); L_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(CC, axis=0), axis=1))]
                j_ = np.argmin(((V[:, None, :]-CC[None])**2).sum(-1), 1) if len(V) < 20000 else np.concatenate([np.argmin(((v_[:, None, :]-CC[None])**2).sum(-1), 1) for v_ in np.array_split(V, 20)]); off = V-CC[j_]; TT = np.gradient(CC, axis=0); TT /= np.linalg.norm(TT, axis=1, keepdims=True); s_ = L_[j_]; N_ = np.stack([.02*np.sin(s_*9), .10+.09*s_/.5+.05*np.sin(s_*11), .235+s_*.97], 1); N1 = np.stack([.02*np.sin((s_+.01)*9), .10+.09*(s_+.01)/.5+.05*np.sin((s_+.01)*11), .235+(s_+.01)*.97], 1); T2 = N1-N_; T2 /= np.linalg.norm(T2, axis=1, keepdims=True); T1 = TT[j_]; ax2 = np.cross(T1, T2); c_ = (T1*T2).sum(1, keepdims=True); O2 = N_+off*c_+np.cross(ax2, off)+ax2*(ax2*off).sum(1, keepdims=True)/(1+c_+1e-6); O = O+(O2-O)*J['qh']
            else: O[:, 0] += .05*t**1.6*np.sin(J['q']-t*2.4); O[:, 2] += .03*t*np.sin(J['q']*1.3-t*2)
            O = RX(O, (0, .02, .25), pen*.45); O[:, 2] += bob; O = RZ(O, (0, .02, 0), lb)
        elif k.replace('poil_', '')[:-1] in ('manche', 'main', 'griffes'):
            s = k[-1]; q = -1 if s == 'D' else 1; b, f, a_ = (J[n+s]*pi/180 for n in 'bfa'); O = RX(V, (0, .004, .385), -f*sm(.43, .34, z)); w = sm(.52, .43, z); O = RX(O, (0, .006, .475), -b*w); O = RY(O, (q*.1, 0, .475), -q*a_*w); O = tr(O, np.full(len(V), .47)); O[:, 2] += bob
        elif k in ('sacoche', 'gilet', 'chemise', 'boutons', 'foulard', 'sangle', 'boucle'): O = tr(V); O[:, 2] += bob
        else:
            c0 = tr(np.array([[0, .015, .52]]), np.array([.52]))[0]-np.array([0, 0, .03]); O = RX(V, (0, .015, .55), -J['cou']*pi/180); O = RZ(O, (0, .015, .55), J['tete']*pi/180); O += c0-np.array([0, .015, .52]); O[:, 2] += bob
        if J['inc']: O = RX(O, (0, .0, .35), J['inc']*pi/180)
        O[:, 2] += J['h']; X[k] = O
    return X
def gposer(J):
    for k, O in gappl(J).items(): me = GO[k].data; me.vertices.foreach_set('co', O.astype('f4').ravel()); me.update()
    for k in GO:
        if k.startswith('griffes'): GO[k].hide_render = J['gr'] < .5
        if k == 'crocs': GO[k].hide_render = J['poil'] < 1.4 and J['gr'] < .5
GGARDE = dict(G0, yD=-.05, yG=.055, bob=-.022, pen=14, bD=42, bG=50, fD=62, fG=70, aD=14, aG=14, q=1., cou=4, tete=-14)
GRAMASSE = dict(G0, yD=-.075, yG=.045, tD=18, zD=.012, bob=-.062, pen=34, dos=10, bD=-34, bG=-20, fD=50, fG=40, aD=18, aG=18, q=2., cou=-6, tete=-16)
GARME = dict(G0, yD=-.06, yG=.07, zG=.03, tG=-12, bob=-.004, pen=-6, dos=-6, lt=-46, lb=-18, bD=128, fD=52, aD=26, bG=36, fG=40, aG=22, gr=1., q=.4, cou=6, tete=-10)
GFRAPPE = dict(G0, yD=-.095, yG=.09, tD=30, zD=.022, bob=-.034, pen=34, dos=12, lt=50, lb=22, bD=48, fD=6, aD=-14, bG=-46, fG=46, aG=26, gr=1., q=2.6, cou=-6, tete=-24)
GFRAPPE2 = dict(GFRAPPE, bD=4, aD=-22, lt=60, pen=40, q=3., cou=-10, tete=-28)
GDOS = dict(G0, yD=-.035, yG=-.02, bob=.0, pen=48, dos=44, bD=98, bG=94, fD=6, fG=6, aD=6, aG=6, poil=2.1, qh=1., bosse=.075, cou=-10, tete=-22)
GFEULE = dict(GDOS, bob=-.02, pen=52, dos=40, poil=2.7, cou=8, tete=-26)
GSAUT = dict(G0, yD=-.13, yG=-.07, zD=.0, zG=.01, tD=52, tG=44, bob=.0, pen=20, dos=-8, bD=150, bG=140, fD=16, fG=20, aD=16, aG=18, h=0., q=3., cou=16, tete=-14)
GPLANE = dict(G0, yD=.03, yG=.05, zD=.06, zG=.075, tD=20, tG=16, bob=.0, pen=12, lt=-40, lb=-14, bD=162, fD=30, aD=16, bG=70, fG=30, aG=34, gr=1., q=1.6, cou=2, tete=-18)
GPIQUE = dict(G0, yD=-.08, yG=-.05, zD=.05, zG=.05, tD=40, tG=36, pen=46, dos=10, lt=44, lb=18, bD=88, fD=2, aD=-8, bG=-30, fG=40, aG=30, gr=1., q=3., cou=-14, tete=-22)
GRECEP = dict(G0, yD=.02, yG=.075, bob=-.085, pen=50, dos=16, bD=66, bG=30, fD=16, fG=40, aD=10, aG=26, gr=1., q=2., cou=-6, tete=-24)

GTOUCHE = dict(GGARDE, pen=-14, bD=100, bG=96, fD=30, fG=34, aD=44, aG=44, cou=-16, tete=-6, q=2.4, gr=1., poil=1., bob=.0)
GFEULE['cri'] = 1.; GDOS['cri'] = .22; GPIQUE['cri'] = .85; GPLANE['cri'] = .3; GFRAPPE['cri'] = .55; GFRAPPE2['cri'] = .5; GTOUCHE['cri'] = .35
