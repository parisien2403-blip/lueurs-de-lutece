# tetes_douces.py : visages ronds et doux (dames, enfants) ; même méthode que homme_sculpt.py, sans arcades ni mâchoire carrée
from homme_sculpt import *; from homme_sculpt import amande as am0; import homme_sculpt as H
DOUX = dict(BASE, kx=1., crane=(.126, .131, .127), joue=(.115, .106, .104), OE=(.052, -.0915), RO=.0365, hau=.47, bas=.40, larg=.86, tombe=.06, nez=.98, nezl=0., ride=0., machoire=.086, menton=.056, long=0., pommette=1., sourire=5.2, bouche=.040, cou=.056, sc_haut=.044, sc_arc=.013, sc_ep=.0042, sc_doux=0.)
def regle(**k):
    global K, HZ, RO; K = dict(DOUX, **k); H.K = K; H.KX = 1.; H.RO = RO = K['RO']; H.QUI = 'dame'; HZ = H.HZ = K['HZ']; return K
def tete_douce():
    b = B((-.22, -.22, 1.12), (.22, .22, 1.74), .0031); cr = K['crane']; b.boule((0, .012, HZ+.07), cr, .02); b.boule((0, -.022, HZ-.03), K['joue'], .06); m, n = K['machoire'], K['menton']
    b.cone((0, -.030, HZ-.085), (0, -.062, HZ-.128-K['long']), m, n, .05, (1.14, .95, 1)); pm = K['pommette']; [b.boule((q*.066, -.078, HZ-.050), (.036*pm, .030*pm, .030*pm), .03) for q in (-1, 1)]; [b.boule((q*.072, -.022, HZ-.085), (.040, .055, .040), .04) for q in (-1, 1)]
    b.boule((0, -.084, HZ+.070), (.085, .042, .060), .05)   # arcades
    z = K['nez']; l = K['nezl']; b.cone((0, -.110, HZ+.012), (0, -.140-l*.5, HZ-.036), .0085*z, .0115*z, .024); b.boule((0, -.153-l, HZ-.05), (.0148*z, .0155*z, .0135*z), .014); [b.boule((q*.0145*z, -.1395-l*.4, HZ-.0545), (.0095*z, .0115*z, .0088*z), .009) for q in (-1, 1)]; [b.boule((q*.0075*z, -.149-l*.6, HZ-.0645), (.0036, .0055, .004), .004, True) for q in (-1, 1)]
    for q in (-1, 1):
        E = np.array([q*K['OE'][0], K['OE'][1], HZ]); Sx, (x, y, zz) = b.sub(E-.075, E+.075); X, Y, Z = q*(x-E[0]), y-E[1], zz-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; an = np.arctan2(X, -Y); el = np.arcsin(np.clip(Z/ro, -1, 1)); hau, bas = amande(an); ap = np.minimum(np.minimum(hau-el, el-bas), K['larg']-np.abs(an))*RO; ap = np.where(Y > .01, -.02, ap)
        d = np.maximum(ro-(RO+.0048), ap); o = np.maximum(b.D[Sx], -(ro-RO-.0008)); hh = np.maximum(.016-np.abs(o-d), 0)/.016; D = np.maximum(np.minimum(o, d)-hh*hh*.004, -(ro-RO-.0006)); D = D+.0022*np.exp(-((ro-RO-.0055)/.004)**2)*np.exp(-((el-hau-.16)/.05)**2)*(np.abs(an) < .9)+K['ride']*.0018*np.exp(-((el-bas+.30)/.06)**2)*np.exp(-((ro-RO-.007)/.008)**2)*(np.abs(an-.05) < .75); b.D[Sx] = np.maximum(D, np.where((Y < -.004) & (ap > 0), ap, -1))
        zo = HZ-.026; x = q*(cr[0]+.001); b.boule((x, .018, zo), (.02, .032, .045), .012); b.boule((x+q*.0125, .01, zo+.004), (.009, .018, .028), .009, True); b.chaine([(x+q*.004, -.008, zo-.022, .0062), (x+q*.013, -.004, zo+.018, .0068), (x+q*.018, .015, zo+.038, .0072), (x+q*.02, .038, zo+.025, .0074), (x+q*.016, .044, zo-.004, .007), (x+q*.008, .031, zo-.038, .0078)], .006); b.chaine([(x+q*.013, .021, zo+.022, .004), (x+q*.014, .031, zo, .0042), (x+q*.01, .021, zo-.022, .004)], .005); b.boule((x+q*.009, -.004, zo-.004), (.006, .006, .009), .006)
    b.boule((0, -.108, HZ-.104), (.036, .016, .022), .03); Sx, (x, y, z) = b.sub((-.1, -.2, HZ-.17), (.1, -.05, HZ+.15)); lig = HZ-.104-K['long']*.5+K['sourire']*x*x; dl = z-lig; w = np.clip((K['bouche']-np.abs(x))/.01, 0, 1); w = w*w*(3-2*w); g = lambda c, e: np.exp(-((dl-c)/e)**2)
    b.D[Sx] += (w*(.0036*g(0, .0019)-.0022*g(.0055, .0036)-.0036*g(-.0078, .0048)*np.exp(-(x/.02)**2)+.0016*g(-.018, .006))).astype('f4')
    if K['ride']: ax = np.abs(x); rr = K['ride']; b.D[Sx] += (rr*(.0016*np.exp(-((ax-.035-.42*np.clip(HZ-.055-z, 0, .06))/.0045)**2)*(z < HZ-.045)*(z > HZ-.115)+.0011*np.exp(-((z-HZ-.088-.004*np.cos(x*40))/.0024)**2)*(ax < .062)+.0010*np.exp(-((z-HZ-.107-.003*np.cos(x*36+1))/.0022)**2)*(ax < .05)+.0013*np.exp(-((ax-.0085)/.002)**2)*np.exp(-((z-HZ-.042)/.012)**2))).astype('f4')
    b.D[Sx] += (.0020*np.exp(-((np.abs(x)-K['bouche']-.004)/.0032)**2)*np.exp(-((dl-.001)/.006)**2)).astype('f4')
    b.cone((0, .02, 1.14), (0, .024, 1.36), K['cou'], K['cou'], .035); b.fin('peau')
    pv = P['peau'][0]; surf = lambda x, z: float(np.sort(pv[(np.abs(pv[:, 0]-x) < .0045) & (np.abs(pv[:, 2]-z) < .0045), 1])[:3].mean())
    b = B((-.14, -.2, HZ), (.14, -.02, HZ+.1), .0022); fro = .013 if QUI == 'baron' else 0
    for q in (-1, 1):
        L = [(x_, surf(x_, z_)-.0006, z_) for t in np.linspace(0, 1, 11) for x_, z_ in [(q*(K['OE'][0]-.030+.066*t), HZ+K['sc_haut']+K['sc_arc']*S(min(1, t*1.1)*pi*.72)-.006*t+K['sc_doux']*(1-t)**2)]]; SO.append(np.array(L))
        for i, (p, r) in enumerate(zip(L[:-1], L[1:])): e = lambda t: K['sc_ep']*(.7+.45*S(min(1, t*1.3+.12)*pi*.62))*(1-.66*t**2.2); b.cone(p, r, e(i/10), e((i+1)/10), .003, (1, .65, 1), dep=lambda x, y, z, t, q=q: .0005*np.sin(x*q*620-z*760))
    b.fin('sourcils'); b = B((-.14, -.2, HZ-.06), (.14, -.03, HZ+.06), .002)
    for q in (-1, 1): E = np.array([q*K['OE'][0], K['OE'][1], HZ]); L = [tuple(E+(RO+.0046)*np.array([q*S(t)*C(e), -C(t)*C(e), S(e)])) for t in np.linspace(-K['larg']*.95, K['larg'], 21) for e in [amande(t)[0]-.01]]; bande_(b, L, .0012, .0015)
    b.fin('cils')

def amande(a): return am0(a)
