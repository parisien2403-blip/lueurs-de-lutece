# python3 chat_sculpt.py <nom> : un chat de Paris, bâti sur Gavroche (même tête, même squelette), avec ses propres habits
import sys, os, numpy as np, math; import gav_sculpt as g; from gav_sculpt import *; from chats import CH
NOM = sys.argv[1]; K = CH[NOM]; P.clear(); ESP = K.get('esp')
if ESP:   # les autres bêtes : la même tête, avec un autre museau et d'autres oreilles
    import inspect; src_ = inspect.getsource(g.tete)
    if ESP in ('chien', 'cochon'):
        i0 = src_.index("    for q in (-1, 1):   # grandes oreilles"); i1 = src_.index("    for q in (-1, 1):\n        E = np.array(OEIL)*[q, 1, 1]; Sx"); src_ = src_[:i0]+src_[i1:]; src_ = src_.replace("b.cone((q*.17, .0, Z0-.05), (q*.254, .012, Z0-.072), .062, .012, .035, (1, 1, .8)); b.cone((q*.15, .0, Z0-.08), (q*.222, .008, Z0-.122), .055, .012, .035, (1, 1, .8)); ", "")
    ns_ = dict(vars(g)); exec(src_, ns_); ns_['tete']()
    def museau(V):
        x, y, z = V.T; O = V.copy(); av = np.clip((-.05-y)/.10, 0, 1); av = av*av*(3-2*av)
        if ESP == 'renard': w = np.exp(-(np.abs(x)/.080)**2.4-((z-(Z0-.082))/.066)**2)*av; O[:, 1] -= .115*w; O[:, 0] *= 1-.20*w; O[:, 2] += .012*w; j = np.exp(-((np.abs(x)-.2)/.06)**2-((z-Z0+.10)/.06)**2); O[:, 0] += np.sign(x)*.018*j; O[:, 2] -= .02*j
        else: w = np.exp(-(np.abs(x)/.105)**2.6-((z-(Z0-.085))/.078)**2)*av; O[:, 1] -= .100*w; O[:, 0] *= 1+.10*w; O[:, 2] -= .010*w; b_ = np.exp(-((np.abs(x)-.062)/.035)**2-((z-Z0+.135)/.045)**2)*av; O[:, 2] -= .038*b_; O[:, 1] -= .008*b_
        return O.astype('f4')
    for k_ in ('tete', 'truffe', 'langue', 'crocs'): V, F = P[k_]; P[k_] = (V, F)
    V, F = P['truffe']; c_ = V.mean(0); P['truffe'] = ((V-c_)*(1.35 if ESP == 'renard' else 1.75)+c_+np.array([0, -.004, .004]), F)
    if ESP == 'cochon':   # le groin : un disque dodu, deux narines ; pas de crocs
        b = B((-.1, -.30, Z0-.14), (.1, -.12, Z0+.03), .0028); b.cone((0, -.12, Z0-.056), (0, -.20, Z0-.050), .078, .070, .02, (1.12, 1, .84)); b.D = imax(b.D, np.broadcast_to((-.232-b.X[1])[None, :, None]*1., b.D.shape), .012).astype('f4'); [b.boule((q*.024, -.235, Z0-.044), (.0115, .018, .0185), .005, True) for q in (-1, 1)]; b.fin('truffe'); P.pop('crocs')
    if ESP == 'chien':
        for q, nm in ((-1, 'D'), (1, 'G')):
            lo, hi = sorted((q*.10, q*.36)); b = B((lo, -.16, Z0-.30), (hi, .18, Z0+.22), .0042); b.chaine([(q*.155, .02, Z0+.125, .045), (q*.200, .015, Z0+.085, .062), (q*.232, .005, Z0+.0, .078), (q*.240, -.005, Z0-.10, .088), (q*.232, -.012, Z0-.18, .068), (q*.225, -.014, Z0-.225, .035)], .03, (.42, 1, 1)); b.fin('oreille'+nm)
    if ESP == 'cochon':
        for q, nm in ((-1, 'D'), (1, 'G')):
            lo, hi = sorted((q*.04, q*.34)); b = B((lo, -.18, Z0+.02), (hi, .12, Z0+.34), .0040); pq = lambda *L_: [(q*x_, y_, Z0+z_) for x_, y_, z_ in L_]; plaque(b, pq((.075, .025, .145), (.20, .04, .075), (.250, -.005, .195), (.170, -.0, .265)), .0125, .02, .012); plaque(b, pq((.170, -.0, .265), (.250, -.005, .195), (.272, -.095, .150), (.262, -.09, .165)), .0105, .03, .012); b.fin('oreille'+nm)
else: tete()
if K.get('las'):   # paupières lourdes
    b = B((-.2, -.2, Z0-.08), (.2, .0, Z0+.09), .0026)
    for q in (-1, 1): E = np.array(OEIL)*[q, 1, 1]; Sx, (x, y, z) = b.sub(E-.09, E+.09); X, Y, Z = q*(x-E[0]), y-E[1], z-E[2]; ro = np.sqrt(X*X+Y*Y+Z*Z)+1e-6; d = imax(np.abs(ro-RO-.0045)-.0042, (.013-.16*X)-Z, .004); b.D[Sx] = np.minimum(b.D[Sx], d.astype('f4'))
    b.fin('paupieres')
cap = P.pop('casquette')
tor = f_([.05, .12, .19, .24, .32, .4, .465, .51, .54], [.15, .15, .15, .158, .152, .138, .12, .1, .076]); AS = .84
fr = lambda x, z, e=0.: -(AS*math.sqrt(max(1e-5, float(tor(z))**2-x*x))+e)
def grille(lo, hi, pas): b = B(lo, hi, pas); Sx, (x, y, z) = b.sub(lo, hi); return b, Sx, x, y, z
def habit(z0, e, th, ouv=None, z1=.535, evase=0., plis=None, k=.004): rf = lambda z, a: tor(z)+e+evase*np.clip((.30-z)/.13, 0, 1.2)**1.3; b = B((-.27, -.25, z0-.02), (.27, .25, z1+.03), .0036); coque(b, z0, z1, rf, AS, th, k, ouv=ouv, plis=plis); return b, rf
c = K['chapeau']
if c and c[0] == 'casquette': P['casquette'] = cap
elif c:
    b = B((-.35, -.35, .84), (.31, .31, 1.18), .0042); T = np.array([-.03, .004, .956]); Sx, (x, y, z) = b.sub((-.35, -.35, .84), (.31, .31, 1.18)); X, Y, Z = x-T[0], y-T[1], z-T[2]; Z = Z+.10*Y-.10*X; rh = np.hypot(X/1.03, Y); an = np.arctan2(X, -Y)
    if c[0] == 'beret':   # le béret : une galette de feutre qui retombe d'un côté, un petit bord, la queue au milieu
        Zp = Z+.42*np.maximum(-X-.04, 0)**1.15+.10*np.maximum(Y, 0); re = np.hypot((X+.022)/1.05, Y-.012); d = (np.sqrt((re/(.205*(1+.012*np.sin(an*5+.6)+.008*np.sin(an*9))))**2+((Zp-.030)/(.058-.012*np.exp(-(re/.05)**2)))**2)-1)*.05+.0012*np.sin(re*110+an*2)*np.clip(re/.1, 0, 1)
        d1 = imax(np.abs(rh-.160)-.012, np.abs(Z+.030)-.022, .006); hh = np.maximum(.014-np.abs(d-d1), 0)/.014; d = np.minimum(d, d1)-hh*hh*.0035; b.D[Sx] = d.astype('f4'); b.cone((-.05, .016, 1.018), (-.046, .012, 1.062), .0085, .0062, .008); b.fin('beret')
    elif c[0] in ('colonial', 'suroit', 'fedora', 'hautforme', 'bachi', 'bonnet', 'aviateur'):
        k_ = c[0]; brim = lambda zb, rB, th=.0062: imax(np.abs(Z-zb)*.85-th, rh-rB, .005)
        def poser(nom, f, lo=(-.35, -.35, .80), hi=(.31, .35, 1.26), pas=.0040):
            global X, Y, Z, rh, an; b = B(lo, hi, pas); Sx, (x, y, z) = b.sub(lo, hi); X, Y, Z = x-T[0], y-T[1], z-T[2]; Z = Z+.10*Y-.10*X; rh = np.hypot(X/1.03, Y); an = np.arctan2(X, -Y); b.D[Sx] = np.broadcast_to(f(), b.D[Sx].shape).astype('f4'); b.fin(nom)
        ell = lambda R_, h_, z0, e=1.: (np.sqrt((rh/R_)**2+((Z-z0)/h_)**2)-1)*min(R_, h_)*.9
        if k_ == 'colonial':
            poser('casque', lambda: np.minimum(np.maximum(ell(.192, .142, -.03)-.0025*np.exp(-(np.sin(an*2)/.05)**2), -.05-Z), np.maximum(brim(-.040-.36*np.maximum(rh-.17, 0)-.10*np.maximum(-Y-.17, 0), .275+.02*np.abs(np.cos(an))), .13-rh))); poser('ruban2', lambda: imax(np.abs(rh-.192)-.005, np.abs(Z+.022)-.016, .003))
        elif k_ == 'suroit': poser('casque', lambda: np.minimum(np.maximum(ell(.190, .128, -.03)+.0022*np.exp(-(np.sin(an*3)/.06)**2)*0-.0020*np.exp(-(np.sin(an*3)/.04)**2), -.05-Z), np.maximum(brim(-.036-.52*np.maximum(rh-.16, 0)-.15*np.maximum(Y-.1, 0), .262+.055*np.clip(np.sin(-an+pi/2)*-1, 0, 1)), .13-rh)))
        elif k_ == 'fedora': poser('casque', lambda: np.minimum(np.maximum(imax(rh-(.166-.10*np.maximum(Z, 0)), Z-.120+.030*np.exp(-(X/.035)**2)+.25*np.maximum(-Y, 0)*.35, .028), -.05-Z), np.maximum(brim(-.038+.55*np.maximum(np.abs(X)-.17, 0)-.22*np.maximum(-Y-.16, 0), .262), .13-rh))); poser('ruban2', lambda: imax(np.abs(rh-.169+.10*np.maximum(Z, 0))-.0045, np.abs(Z+.012)-.021, .003))
        elif k_ == 'hautforme': poser('casque', lambda: np.minimum(np.maximum(imax(rh-(.118+.30*np.maximum(Z-.03, 0)**1.3), Z-.180, .012), -.0-Z), np.maximum(brim(.016+.75*np.maximum(np.abs(X)-.12, 0)**1.1, .182), .09-rh))); poser('ruban2', lambda: imax(np.abs(rh-.121)-.0045, np.abs(Z-.046)-.021, .003))
        elif k_ == 'bachi': poser('casque', lambda: imax((rh-(.155+.045*np.clip((Z+.01)/.05, 0, 1)))*.8, np.abs(Z-.038)-.045, .016)); poser('ruban2', lambda: imax(np.abs(rh-.160)-.007, np.abs(Z+.022)-.026, .004)); poser('ancre', lambda: np.minimum(np.minimum(np.hypot(np.hypot(X, Y+.168)*1., Z+.004)-.0075, np.maximum(np.maximum(np.abs(X)-.0032, np.abs(Z+.022)-.020), np.abs(Y+.168)-.006)), np.maximum(np.maximum(np.abs(np.hypot(X, Z+.020)-.017)-.0032, Z+.022), np.abs(Y+.166)-.007)), (-.1, -.25, .85), (.05, -.1, 1.02), .0020)
        elif k_ == 'bonnet': poser('casque', lambda: np.minimum(np.maximum(ell(.205, .150, -.02)-.0050*np.abs(np.cos(an*17))*np.clip(rh/.08, 0, 1), -.06-Z), imax(np.abs(rh-.200)-.016-.004*np.abs(np.cos(an*17)), np.abs(Z+.034)-.034, .012))); poser('pompon', lambda: (np.sqrt(X*X+Y*Y+(Z-.160)**2)-.052)-.007*np.sin(X*170)*np.sin(Y*170+1)*np.sin(Z*170), (-.12, -.1, 1.02), (.08, .1, 1.26), .0030)
        else:   # casque d'aviateur : calotte de cuir, oreillettes, lunettes relevées
            poser('casque', lambda: np.minimum(np.maximum(ell(.205, .125, -.03)-.0022*np.exp(-(X/.004)**2), -.06-Z), np.minimum(*[np.sqrt(((X-q*.196)/.030)**2+((Y-.02)/.060)**2+((Z+.115)/.105)**2)*.030-.030 for q in (-1, 1)]))); poser('bordF', lambda: imax(np.abs(rh-.204)-.010, np.abs(Z+.052)-.010, .006))
    elif c[0] == 'kepi':   # casquette d'agent : bandeau, calot évasé, visière vernie, écusson
        ev = .150+.062*np.clip((Z+.01)/.10, 0, 1); d = imax((rh-ev)*.85, np.abs(Z-.028+.10*Y*.0)-.082, .022); d = np.maximum(d, -.052-Z); b.D[Sx] = d.astype('f4'); b.fin('kepi')
        b = B((-.23, -.24, .84), (.18, .22, 1.06), .0032); Sx, (x, y, z) = b.sub((-.23, -.24, .84), (.18, .22, 1.06)); X, Y, Z = x-T[0], y-T[1], z-T[2]; Z = Z+.10*Y-.10*X; rh = np.hypot(X/1.03, Y); b.D[Sx] = imax(np.abs(rh-.156)-.006, np.abs(Z+.024)-.024, .004).astype('f4'); b.fin('bandeau')
        b = B((-.27, -.36, .8), (.21, .02, 1.02), .0032); Sx, (x, y, z) = b.sub((-.27, -.36, .8), (.21, .02, 1.02)); X, Y, Z = x-T[0], y-T[1], z-T[2]; Z = Z+.10*Y-.10*X; zv = -.045-.45*np.maximum(-Y-.12, 0)+1.1*X*X; d = imax(np.abs(Z-zv)-.0065, np.hypot(X/1.0, (Y+.07)/1.12)-.178, .006); d = np.maximum(d, Y+.09); d = np.maximum(d, .150-np.hypot(X/1.03, Y)); b.D[Sx] = d.astype('f4'); b.fin('visiere')
        b = B((-.1, -.30, .9), (.05, -.1, 1.08), .0024); yy_ = T[1]-.200; b.boule((T[0], yy_, T[2]+.045), (.034, .014, .040), .002); b.boule((T[0], yy_-.012, T[2]+.047), (.020, .008, .024), .002); [b.boule((T[0]+.030*S(t), yy_-.003, T[2]+.045+.036*C(t)), (.009, .009, .009), .004) for t in np.linspace(0, 2*pi, 9)[:-1]]; b.fin('ecusson')
    elif c[0] == 'tricorne':
        an3 = np.cos(3*(an-pi)); re = .205+.045*np.clip(-an3, -1, 1); lev = np.clip((rh-.150)/.06, 0, 1.4); k3 = np.clip((1+an3)/2, 0, 1); zb = -.040+lev**1.5*(.040+.075*k3**1.2); rr_ = re-.030*k3; d1 = imax(np.abs(Z-zb)*.62-.0065, rh-rr_-.028, .005); d1 = np.maximum(d1, .125-rh); d = (np.sqrt((rh/.158)**2+((Z+.01)/.088)**2)-1)*.08; d = np.maximum(d, -.05-Z); hh = np.maximum(.014-np.abs(d-d1), 0)/.014; b.D[Sx] = (np.minimum(d, d1)-hh*hh*.0035).astype('f4'); b.fin('tricorne')
        b = B((-.36, -.36, .84), (.32, .32, 1.2), .0036); L = []
        for a_ in np.linspace(-pi, pi, 100): c3 = math.cos(3*(a_-pi)); k3 = (1+c3)/2; r_ = .205-.045*c3-.030*k3+.026; lv = min(1.4, max(0, (r_-.150)/.06)); X_, Y_ = r_*S(a_)*1.03, -r_*C(a_); L.append((X_+T[0], Y_+T[1], -.040+lv**1.5*(.040+.075*k3**1.2)-.10*Y_+.10*X_+T[2]))
        bande_(b, L, .0085, .003); b.fin('galon')
    else:   # le canotier de paille
        rs = np.sin(rh*620)*.0011; d = imax(rh-.148-.002*np.sin(Z*560), np.abs(Z-.018)-.062, .012); d2 = imax(np.abs(Z+.036-.20*np.maximum(rh-.15, 0)+.02*np.cos(an*2)*np.clip((rh-.15)/.1, 0, 1))-.0055+rs, rh-.262, .004); d2 = np.maximum(d2, -(rh-.12)); b.D[Sx] = np.minimum(d, d2).astype('f4'); b.fin('paille')
        b, Sx, x, y, z = grille((-.22, -.2, .88), (.17, .2, 1.03), .0036); X, Y, Z = x-T[0], y-T[1], z-T[2]; Z = Z+.10*Y-.10*X; rh = np.hypot(X/1.03, Y); b.D[Sx] = imax(np.abs(rh-.150)-.0045, np.abs(Z+.006)-.021, .003).astype('f4'); b.fin('rubanC')
if K.get('lunettesM') or (c and c[0] == 'aviateur'):   # grosses lunettes relevées sur le front
    b = B((-.26, -.34, .82), (.22, .3, 1.08), .0028); v_ = B((-.26, -.34, .82), (.22, .3, 1.08), .0028); av = c[0] == 'aviateur'
    for q in (-1, 1):
        C0_ = np.array([-.03+q*.068, -.192 if av else -.196, .962+(-.02 if not av else .0)-.006*q]); n_ = np.array([q*.30, -.90, .34]); n_ /= np.linalg.norm(n_); u_ = np.cross([0, 0, 1], n_); u_ /= np.linalg.norm(u_); w_ = np.cross(n_, u_); bande_(b, [tuple(C0_+n_*.012+u_*.050*C(t)+w_*.043*S(t)) for t in np.linspace(0, 2*pi, 33)], .0105, .003); v_.boule(tuple(C0_), (.050, .034, .044), .002)
    bande_(b, [(-.03+.205*S(a), .0-.205*C(a), .945+.02*S(a)+.02*C(a)) for a in np.linspace(.62, 2*pi-.62, 50)], .009, .003, (.6, .6, 1.5)); b.fin('lunav'); v_.fin('verres')
if K.get('plume'): b = B((-.36, -.1, .92), (-.02, .16, 1.2), .003); b.chaine([(-.12, .0, 1.02, .008), (-.17, .02, 1.07, .020), (-.23, .035, 1.11, .024), (-.29, .05, 1.125, .016), (-.33, .06, 1.115, .003)], .006, (1, .35, 1), dep=lambda x, y, z, t: .003*np.sin((x+z*.6)*260)); b.fin('plume')
_AV = dict(P)
if K.get('piedsnus') or K.get('piedsblancs') or K.get('foulard'): g.corps(); _pn = {k_: P[k_] for k_ in (('pantalon', 'pattes') if K.get('piedsnus') else ('pattes',) if K.get('piedsblancs') else ('foulard',))}; P.clear(); P.update(_AV)
# --- jambes : pantalon et souliers (ou bottes)
bo = K.get('bottes'); b = B((-.22, -.19, .03), (.22, .2, .34), .0042); b.boule((0, .01, .235), (.153, .125, .085), .03)
fin_ = K.get('collant') or K.get('jupe')
for q in (-1, 1):
    if fin_: b.chaine([(q*.07, .008, .225, .07), (q*.08, .006, .15, .048), (q*.083, .012, .09, .037), (q*.083, .014, .05, .034)], .03)
    else: b.chaine([(q*.07, .008, .225, .088), (q*.08, .006, .15, .068), (q*.083, .012, .09, .059), (q*.083, .014, .062, .060)], .035, dep=lambda x, y, z, t: .0045*pli(z*52+y*16+x*9)*np.exp(-((z-.105)/.045)**2)); bo or tube(b, [(q*.083, .014, .088, .0605), (q*.083, .014, .062, .062)], .0065, .004)
b.fin('pantalon')
def soulier(b, e=0.):
    for q in (-1, 1): x = q*.086; b.cone((x, .010 if not bo else .016, .125 if bo else .070), (x, .008 if not bo else .012, .045), (.056 if bo else .038)+e, (.05 if bo else .046)+e, .02); b.cone((x, .012, .034), (x+q*.007, -.076, .03), .047+e, .050+e, .03, (1.08, 1, .92)); b.boule((x+q*.007, -.094, .034), (.046+e, .042+e, .034+e), .02)
b = B((-.19, -.2, -.004), (.19, .1, .16), .0032); soulier(b); b.D = np.maximum(b.D, .008-b.X[2][None, None, :]).astype('f4')
if bo: [tube(b, [(q*.086, .016, .135, .056), (q*.086, .016, .118, .057)], .006, .004) for q in (-1, 1)]
b.fin('pattes'); b = B((-.19, -.21, -.004), (.19, .1, .05), .0028); soulier(b, .0045); b.D = np.maximum(b.D, np.maximum(-b.X[2][None, None, :], b.X[2][None, None, :]-.0135)).astype('f4'); b.fin('pattes_semelle')
if not bo:
    b = B((-.14, -.15, .04), (.14, -.02, .1), .0022)
    for q in (-1, 1):
        for i in range(3): y = -.038-.017*i; z = .0815-.0085*i-.0035*i*i*.5; bande_(b, [(q*.09-.019, y-.004, z-.007), (q*.09, y, z+.002), (q*.09+.019, y-.004, z-.007)], .0028)
    b.fin('pattes_lacets')
if K.get('piedsnus') or K.get('piedsblancs'): P.pop('pattes_semelle'); P.pop('pattes_lacets', None)
if K.get('piedsnus') or K.get('piedsblancs') or K.get('foulard'): P.update(_pn)
# --- chemise ou tricot, et ce qui se porte par-dessus
b, Sx, x, y, z = grille((-.19, -.17, .15), (.19, .17, .585), .0038); d = np.maximum((np.hypot(x, y/AS)-tor(z)+.0045-.0012*np.sin(x*240+z*20)*(z > .3)-.002*pli(z*34+x*8)*np.exp(-((z-.27)/.04)**2))*.85, np.maximum(.2-z, z-.55)); b.D[Sx] = d.astype('f4'); b.fin('chemise')
b = B((-.02, -.18, .3), (.02, -.08, .52), .0024)
if not (K.get('veste') and K['veste'][2] < .2) and not K.get('marin') and not K.get('jupe') and not K.get('marin_') and not K.get('mariniere') and not K.get('lacet'): [b.boule((0, fr(0, z_, .0005), z_), (.0062, .0034, .0062), .001) for z_ in (.44, .395, .35, .305)]; b.fin('boutonsC')
if K.get('mariniere'): b, rf = habit(.212, .007, .0062, None, .545, .02, lambda z, a: .0018*pli(z*38+a*3)*np.exp(-((z-.27)/.04)**2)); b.fin('gilet')
if K.get('masque'):
    b, Sx, x, y, z = grille((-.235, -.21, Z0-.09), (.235, .25, Z0+.10), .0036); d = np.full(np.broadcast(x, y, z).shape, 9., 'f4'); from scipy.spatial import cKDTree; V, F = P['tete']; n_ = np.cross(V[F[:, 1]]-V[F[:, 0]], V[F[:, 2]]-V[F[:, 0]]); N_ = np.zeros_like(V); [np.add.at(N_, F[:, i], n_) for i in range(3)]; N_ /= np.linalg.norm(N_, axis=1, keepdims=True)+1e-9; ok = (V[:, 2] > Z0-.13)&(V[:, 2] < Z0+.14)&(np.abs(V[:, 0]) < .24); T_ = cKDTree(V[ok]); G_ = np.stack(np.broadcast_arrays(x, y, z), -1).reshape(-1, 3); dd, ii = T_.query(G_); sd = ((G_-V[ok][ii])*N_[ok][ii]).sum(1).reshape(d.shape)
    ax = np.abs(x); an = np.arctan2(ax, -y); he = np.interp(an, [0, .5, .95, 1.5, 3.2], [.030, .056, .050, .028, .022]); zc = Z0+np.interp(an, [0, .5, 1.0, 1.6, 3.2], [.012, .004, .012, .03, .03]); d = np.maximum(np.abs(sd-.004)-.0045, (np.abs(z-zc)-he)*.8)
    for q in (-1, 1): E = np.array(OEIL)*[q, 1, 1]; d = np.maximum(d, np.where(y < -.02, .0735-np.sqrt((x-E[0])**2+(y-E[1])**2+(z-E[2])**2), -1))
    b.D[Sx] = d.astype('f4'); b.fin('masque')
if K.get('marin_'):
    b = B((-.17, -.19, .22), (.17, .17, .5), .0028)
    for z_ in (.255, .295, .335, .375, .415): bande_(b, [(tor(z_)*S(a), -AS*(tor(z_)-.001)*C(a), z_+.003*S(a*3)) for a in np.linspace(-.75, .75, 20)], .0042, .001, (1, .9, 1.15))
    b.fin('raies')
if K.get('gilet') or K.get('corselet') or K.get('robe_'):
    z0 = .235 if K.get('gilet') else .29; b, Sx, x, y, z = grille((-.2, -.19, .19), (.2, .19, .56), .0034); ax = np.abs(x); d = np.abs(np.hypot(x, y/AS)-tor(z)-.0045)*.85-.0055; bas = z0+(.034*np.clip(1-np.abs(ax-.045)/.05, 0, 1)*-1*(y < 0) if K.get('gilet') else 0); d = imax(d, np.maximum(bas-z, z-.535), .004)
    vo = ax-(.06*np.clip((z-.385)/.12, 0, 1.3) if K.get('gilet') else .055*np.clip((z-.43)/.02, 0, 1) if K.get('corselet') else .030+0*z); d = np.maximum(d, np.where(y < 0, -vo*.8, -1)); em = np.hypot(ax-.155, (z-.455)*.85)-.050; d = np.maximum(d, -em); d = d+(.0012*np.exp(-((vo-.009)/.0016)**2)*(y < 0)+.0012*np.exp(-((em-.008)/.0016)**2)); b.D[Sx] = d.astype('f4'); b.fin('gilet')
    if K.get('gilet'): b = B((-.03, -.19, .22), (.04, -.09, .4), .0022); [b.boule((.006, fr(.006, z_, .0105), z_), (.0088, .0045, .0088), .001) for z_ in (.262, .3, .338, .372)]; b.fin('boutons')
    if K.get('corselet'):
        b = B((-.05, -.2, .28), (.05, -.08, .46), .0022)
        for i in range(4): z_ = .315+.031*i; [bande_(b, [(q*.024, fr(.024, z_, .010), z_), (-q*.024, fr(.024, z_+.027, .010), z_+.027)], .0032) for q in (-1, 1)]
        b.fin('lacets'); b, Sx, x, y, z = grille((-.21, -.19, .26), (.21, .19, .32), .003); b.D[Sx] = imax(np.abs(np.hypot(x, y/AS)-tor(z)-.008)*.85-.0055, np.abs(z-.29)-.0125, .004).astype('f4'); b.fin('bord')
if K.get('jupe') :
    _, z0, r1 = K['jupe']; zt = .305; npl = 11 if NOM not in ('chatte', 'herboriste') else 8; rj = lambda z, a: tor(zt)+.006+(r1-tor(zt)-.006)*np.clip((zt-z)/(zt-z0), 0, 1)**.85+.013*np.clip((zt-z)/(zt-z0), 0, 1)*np.sin(a*npl+.5*np.sin(a*3)); rj0 = rj
    if K.get('veste') and K['veste'][1] < .2: rj = lambda z, a: np.minimum(rj0(z, a), tor(z)-.013+.05*np.clip((.30-z)/.13, 0, 1.2)**1.3+.9*np.maximum(K['veste'][1]-.004-z, 0))
    b = B((-.31, -.3, z0-.02), (.31, .3, .35), .004); coque(b, z0, zt, rj, .9, .0055, .003, bord=.005); Sx, (x, y, z) = b.sub((-.31, -.3, z0-.02), (.31, .3, .35)); b.D[Sx] += (.0013*np.exp(-((z-z0-.014)/.0016)**2)).astype('f4'); b.fin('jupe')
    if NOM == 'chatte':   # le panneau crème devant
        b = B((-.1, -.33, z0-.01), (.1, -.05, .45), .0036); Sx, (x, y, z) = b.sub((-.1, -.33, z0-.01), (.1, -.05, .45)); a = np.arctan2(x, -y/.9); rho = np.hypot(x, y/.9); d = np.abs(rho-rj(z, a)-.0062)*.86-.0042; d = imax(d, np.maximum(z0+.002-z, z-.302), .003); d = np.maximum(d, np.maximum(np.abs(x)-(.030+.10*np.clip((.30-z)/.3, 0, 1)*.5), y)); b.D[Sx] = d.astype('f4'); b.fin('jupe_pan')
if K.get('veste'):
    _, z0, o = K['veste']; large = o > .2; ferme = o <= .1; oz = lambda z: o*(1 if large else .35)+.25*np.clip((.26-z)/.1, 0, 1)**1.4*(1 if not K.get('jupe') else .5)+(.30*np.clip((z-.42)/.1, 0, 1) if large else .22*np.clip((z-.485)/.05, 0, 1))
    pl_ = lambda z, a: .0022*pli(z*38+a*3)*np.exp(-((z-.30)/.045)**2)+(.006*np.sin(a*6)*np.clip((.27-z)/.1, 0, 1)); b, rf = habit(z0, .0125, .0062, oz, .53, .05 if K.get('jupe') and z0 < .2 else .028 if z0 < .2 else .012, pl_)
    Sx, (x, y, z) = b.sub((-.27, -.25, z0-.02), (.27, .25, .56)); a = np.abs(np.arctan2(x, -y/AS)); b.D[Sx] += (.0012*np.exp(-((z-z0-.013)/.0015)**2)+.0012*np.exp(-((a-oz(z)-.075)/.009)**2)*(y < 0)).astype('f4')
    if K.get('sansmanches'): b.D[Sx] = np.maximum(b.D[Sx], -(np.hypot(np.abs(x)-.16, (z-.455)*.85)-.052)).astype('f4')
    b.fin('veste'); rv = lambda z: float(rf(z, 0))+.0065
    if K.get('revers'):   # revers couchés
        b = B((-.17, -.22, .33), (.17, -.04, .56), .0028)
        for q in (-1, 1):
            pt = lambda a_, z_, e=.004: (q*(rv(z_)+e)*S(a_), -AS*(rv(z_)+e)*C(a_), z_); L = [pt(float(oz(z_))+.02+.17*u, z_) for z_, u in ((.37, 0.), (.40, .7), (.43, 1.35), (.455, 1.8), (.462, 1.25), (.48, 1.7), (.505, 1.3))]; IN = [pt(float(oz(z_))+.0, z_) for z_ in (.37, .40, .43, .455, .462, .48, .505)]
            for i in range(6): plaque(b, [L[i], L[i+1], IN[i+1], IN[i]] if i else [L[0], L[1], IN[1]], .0042, .005)
        b.fin('revers')
    if K.get('lisere'):
        b = B((-.25, -.27, z0-.02), (.25, .02, .55), .003)
        for q in (-1, 1): bande_(b, [(q*(rv(z_))*S(float(oz(z_))+.03), -AS*rv(z_)*C(float(oz(z_))+.03), z_) for z_ in np.linspace(z0+.004, .515, 26)], .0085, .003, (1, .75, 1))
        b.fin('lisere')
    if K.get('boutons') and not K.get('gilet'):
        b = B((-.12, -.25, .2), (.12, -.06, .5), .0024)
        if K.get('croise'):
            for z_ in (.445, .385, .325):
                for q in (-1, 1): a_ = q*.42; b.boule((rv(z_)*S(a_), -AS*rv(z_)*C(a_)-.002, z_), (.0135, .008, .0135), .001)
        else:
          for z_ in (.44, .375, .31): a_ = (float(oz(z_))+.13) if large else .0; b.boule((rv(z_)*S(a_), -AS*rv(z_)*C(a_)-.002, z_), (.0125, .0058, .0125), .001); b.boule((rv(z_)*S(a_), -AS*rv(z_)*C(a_)-.0085, z_), (.0075, .003, .0075), .001, True)
        b.fin('boutons')
if K.get('corsage'): b, rf = habit(.285, .006, .006, None, .53, 0, lambda z, a: .0022*pli(a*9)*np.clip((z-.3)/.1, 0, 1)); b.fin('gilet')
if K.get('ceinture'):
    e_ = .024 if K.get('veste') and K['veste'][2] < .1 else .010 if K.get('jupe') else .004; zc = .262 if not K.get('jupe') else .305; b, Sx, x, y, z = grille((-.23, -.21, zc-.04), (.23, .21, zc+.04), .003); b.D[Sx] = imax(np.abs(np.hypot(x, y/AS)-tor(z)-e_)*.85-.005, np.abs(z-zc)-(.0135 if not K.get('chale') else .019), .003).astype('f4'); b.fin('ceinture')
    if K['ceinture'] in ('#5a3216', '#7c4420'): b = B((-.04, -.2, zc-.03), (.04, -.08, zc+.03), .0022); y_ = fr(0, zc, e_+.007); bande_(b, [(-.02, y_, zc-.018), (.02, y_, zc-.018), (.02, y_, zc+.018), (-.02, y_, zc+.018), (-.02, y_, zc-.018)], .0036, .002); bande_(b, [(0, y_-.002, zc), (.02, y_-.002, zc)], .0026); b.fin('boucle')
if K.get('col'):   # grand col rond rabattu
    b, Sx, x, y, z = grille((-.21, -.2, .45), (.21, .18, .6), .0032); a = np.arctan2(x, -y/.9); aa = np.abs(a); rho = np.hypot(x, y/.9); zc = .556-.62*np.maximum(rho-.088, 0)-1.6*np.maximum(rho-.088, 0)**2*3; d = np.abs(z-zc)*.80-.0052; R1 = .158-.05*np.exp(-(aa/.16)**2)-.012*np.exp(-((aa-pi)/.2)**2); d = imax(d, np.maximum(rho-R1, .078-rho), .004); b.D[Sx] = d.astype('f4'); tube(b, [(0, .002, .578, .09), (0, 0, .552, .096)], .005, .004, .9); b.D[Sx] = np.maximum(b.D[Sx], np.where(y < 0, .0035-np.abs(x)-.0*z, -1)*.8); b.fin('col')
if K.get('epaulettes'):
    b = B((-.25, -.12, .38), (.25, .12, .56), .003)
    for q in (-1, 1):
        b.boule((q*.128, .004, .507), (.058, .052, .013), .004); b.boule((q*.165, .003, .486), (.032, .058, .014), .008)
        for i in range(9): t = (i-4)/4; b.cone((q*(.182-.012*t*t), .050*t+.003, .482), (q*(.196-.012*t*t), .056*t+.003, .440), .0066, .0056, .002)
    b.fin('epaulettes')
if K.get('colmao'): b = B((-.14, -.14, .5), (.14, .14, .6), .003); tube(b, [(0, .002, .572, .098), (0, 0, .532, .108)], .0068, .003, .9); b.fin('colmao')
if K.get('marin'):   # vareuse : grand col marin, noeud
    b, Sx, x, y, z = grille((-.24, -.22, .33), (.24, .24, .6), .0034); ax = np.abs(x); rho = np.hypot(x, y/AS); zs = .556-.70*np.maximum(rho-.088, 0)-5.*np.maximum(rho-.088, 0)**2; der_ = y > .0; dd = np.abs(z-zs)*.78-.0055; av_ = np.maximum(rho-.185+.55*np.maximum(-y-.02, 0)*np.clip(1-ax/.09, 0, 1), .078-rho); arr = np.maximum(np.maximum(ax-.155, y-.175), .078-rho); d = imax(dd, np.where(der_, np.minimum(av_, arr), av_), .004); d = np.maximum(d, np.where(y < 0, .004+.30*np.maximum(.0, .0)-ax, -1)); b.D[Sx] = d.astype('f4'); b.fin('colmarin')
    b = B((-.06, -.24, .26), (.06, -.07, .5), .0026); b.boule((0, fr(0, .455, .016), .455), (.0175, .0135, .0175), .004); b.chaine([(0, fr(0, .45, .012), .445, .012), (.002, fr(0, .40, .011), .40, .0215), (.002, fr(0, .345, .011), .345, .028), (0, fr(0, .312, .011), .312, .006)], .005, (1, .36, 1)); b.fin('noeud')
if K.get('noeud') and not K.get('marin'): pass
if K.get('echarpe'):
    b = B((-.2, -.25, .28), (.2, .19, .64), .0034); coque(b, .515, .6, lambda z, a: np.interp(z, [.51, .55, .6], [.128, .134, .112])+.004*np.sin(a*2), .92, .0125, .006, plis=lambda z, a: .008*pli(z*70+a*1.6)); b.boule((.035, -.128, .535), (.034, .024, .03), .01, dep=lambda x, y, z: .003*np.sin(x*150+z*90))
    b.chaine([(.04, -.138, .52, .026), (.052, -.158, .46, .034), (.056, -.166, .40, .036), (.058, -.168, .352, .036)], .008, (1, .36, 1), dep=lambda x, y, z, t: .0024*np.sin(x*230)); [b.cone((.058+.0095*i, -.166, .345), (.058+.0105*i, -.168, .318), .0042, .003, .003) for i in range(-3, 4)]; b.fin('echarpe')
if K.get('sac'):   # bandoulière et sacoche, par-dessus l'habit
    e_ = (.0125+.0062+.006 if K.get('veste') else .004)+(.004 if K.get('lisere') else 0); rs = lambda z: tor(z)+e_+(.028 if K.get('veste') and K['veste'][1] < .2 else .012 if K.get('veste') else 0)*np.clip((.30-z)/.13, 0, 1.2)**1.3
    b, Sx, x, y, z = grille((-.23, -.2, .2), (.23, .2, .56), .0036); rho = np.hypot(x, y/AS); pl = (z-(.375-x*.95))/1.38; b.D[Sx] = np.maximum(imax(np.abs(rho-rs(z)-.004)*.85-.0042, np.abs(pl)-.0145, .003)+.0009*np.exp(-((np.abs(pl)-.0108)/.0013)**2), np.maximum(.225-z, z-.535)).astype('f4'); b.fin('sangle')
    xo = float(rs(.22))+.016; b = B((xo-.09, -.1, .09), (xo+.1, .13, .32), .0036); Sx, (x, y, z) = b.sub((xo-.09, -.1, .09), (xo+.1, .13, .32)); bo_ = lambda X, Y, Z, a, c, e, r_: np.sqrt(np.maximum(np.abs(X)-a+r_, 0)**2+np.maximum(np.abs(Y)-c+r_, 0)**2+np.maximum(np.abs(Z)-e+r_, 0)**2)-r_; b.D[Sx] = np.minimum(bo_(x-xo, y-.0, z-.205, .027, .066, .05, .017), bo_(x-xo-.004, y-.0, z-.222, .031, .070, .038, .015)).astype('f4'); b.fin('sacoche')
if K.get('zip'): b = B((-.03, -.25, .2), (.03, -.05, .55), .0022); bande_(b, [(0, -AS*(rv(z_)+.002), z_) for z_ in np.linspace(.25, .50, 14)], .0055, .001, (1, .7, 1)); b.boule((0, -AS*(rv(.485)+.008), .478), (.0065, .004, .014), .001); b.fin('boucle')
if K.get('basveste'): b, Sx, x, y, z = grille((-.24, -.22, .19), (.24, .22, .28), .0032); a = np.arctan2(x, -y/AS); b.D[Sx] = imax(np.abs(np.hypot(x, y/AS)-tor(z)-.0135)*.85-.0085-.0012*np.sin(a*60), np.abs(z-.240)-.020, .006).astype('f4'); b.fin('basveste')
if K.get('poches'):
    b = B((-.22, -.25, .16), (.22, .0, .46), .0028)
    for q in (-1, 1):
        for zc, h_, w_ in ([(.245, .036, .30)]+([(.405, .026, .25)] if K.get('courtes') else [])):
            Sx, (x, y, z) = b.sub((min(0, q*.21), -.25, zc-.06), (max(0, q*.21), .0, zc+.06)); a = q*np.arctan2(x, -y/AS); rho = np.hypot(x, y/AS); rz_ = np.vectorize(lambda v: float(rv(v)))(z[0, 0, :])[None, None, :] if z.ndim == 3 else rv(zc); d = imax(np.abs(rho-rz_-.001)*.85-.0045, np.maximum(np.abs(a-.72)*.16-w_*.16, np.abs(z-zc)-h_), .004)-.0012*np.exp(-((z-zc-h_*.35)/.002)**2); b.D[Sx] = np.minimum(b.D[Sx], d.astype('f4'))
    b.fin('poche')
if K.get('brandebourgs'):
    b = B((-.09, -.27, .2), (.09, -.05, .5), .0024)
    for z_ in (.455, .385, .315): y_ = -AS*(rv(z_)+.004); b.cone((-.026, y_-.004, z_+.003), (.026, y_-.004, z_-.003), .0085, .0085, .002); [bande_(b, [(q*.018, y_, z_), (q*.05, y_+.010, z_+.007), (q*.062, y_+.016, z_), (q*.05, y_+.010, z_-.007), (q*.018, y_, z_)], .0030) for q in (-1, 1)]
    b.fin('boutons')
if K.get('noeudpap'):
    b = B((-.08, -.18, .46), (.08, -.07, .58), .0022); y_ = fr(0, .52, .022); [b.cone((q*.010, y_, .524), (q*.050, y_+.008, .526), .010, .026, .006, (1, .45, 1)) for q in (-1, 1)]; b.boule((0, y_-.004, .524), (.012, .010, .013), .003); b.fin('noeudP')
if K.get('tablier'):   # tablier de cuir : bavette, bretelles, grande poche et outils
    b, Sx, x, y, z = grille((-.24, -.24, .12), (.24, .24, .56), .0034); a = np.abs(np.arctan2(x, -y/AS)); rho = np.hypot(x, y/AS); rt = tor(z)+.012+.030*np.clip((.28-z)/.13, 0, 1.2)**1.3; la = np.interp(z, [.12, .30, .325, .43], [1.35, 1.30, .72, .62]); d = imax(np.abs(rho-rt)*.85-.0055, np.maximum((a-la)*.13, np.maximum(.150-z, z-.430)), .005); po = imax(np.abs(rho-rt-.008)*.85-.0055, np.maximum((a-.80)*.13, np.abs(z-.225)-.040), .004)+.0014*np.exp(-(x/.002)**2)
    br_ = np.maximum(np.abs(rho-tor(z)-.012)*.85-.005, np.maximum(np.abs(np.abs(x)-.078+.10*(z-.43))-.0125, np.maximum(.40-z, z-.53))); ce = np.maximum(np.abs(rho-tor(z)-.013)*.85-.0055, np.abs(z-.300)-.0115); b.D[Sx] = np.minimum(np.minimum(np.minimum(d, po), br_), ce).astype('f4'); b.fin('tablier')
    b = B((-.14, -.26, .2), (.14, -.08, .38), .0022)
    for x_, h_ in ((-.085, .34), (-.062, .325), (.055, .335), (.082, .345)): y_ = -AS*math.sqrt(max(1e-4, (float(tor(.27))+.026)**2-x_*x_)); b.cone((x_, y_, .255), (x_, y_-.002, h_-.03), .0055, .0055, .001); b.boule((x_, y_-.002, h_-.025), (.010, .006, .011), .003)
    b.fin('outils')
if K.get('galons'):   # filets blancs du grand col
    V, F = P['colmarin']; zc_ = V[:, 2]; b, Sx, x, y, z = grille((-.24, -.22, .33), (.24, .24, .6), .0030); ax = np.abs(x); rho = np.hypot(x, y/AS); zs = .556-.70*np.maximum(rho-.088, 0)-5.*np.maximum(rho-.088, 0)**2; av_ = np.maximum(rho-.185+.55*np.maximum(-y-.02, 0)*np.clip(1-ax/.09, 0, 1), .078-rho); arr = np.maximum(np.maximum(ax-.155, y-.175), .078-rho); dl = np.where(y > 0, np.minimum(av_, arr), av_); d = np.maximum(np.abs(z-zs-.0062)*.78-.0030, np.minimum(np.abs(dl+.012)-.0028, np.abs(dl+.024)-.0028)); d = np.maximum(d, np.where(y < 0, .004-ax, -1)); b.D[Sx] = d.astype('f4'); b.fin('galons')
if K.get('fraise'):
    b, Sx, x, y, z = grille((-.22, -.2, .48), (.22, .2, .62), .0032); a = np.arctan2(x, -y/.95); rho = np.hypot(x, y/.95); d = imax(np.abs(z-.552+.14*(rho-.1)-.016*np.sin(a*17)*np.clip((rho-.08)/.06, 0, 1))*.7-.006, np.maximum(rho-.165, .075-rho), .004); b.D[Sx] = d.astype('f4'); b.fin('col')
if K.get('fourrure'): b = B((-.17, -.17, .48), (.17, .17, .62), .0036); bande_(b, [(.118*S(a), -.108*C(a), .548-.012*C(a)) for a in np.linspace(-pi, pi, 40)], .034, .01); b.fin('colfourrure')
if K.get('chale'):   # le châle : sur les épaules, deux pans devant
    b, Sx, x, y, z = grille((-.30, -.25, .2), (.30, .24, .57), .0038); a = np.arctan2(x, -y/AS); aa = np.abs(a); rho = np.hypot(x, y/AS); rc = np.interp(z, [.2, .3, .40, .47, .515, .55], [.205, .205, .20, .178, .135, .105])+.005*pli(aa*6+z*26)+.045*np.sin(aa)**2*np.clip((.525-z)/.07, 0, 1); bas = np.interp(aa, [0, .35, .6, 1., 1.6, 2.4, 3.2], [.215, .215, .24, .315, .345, .35, .33]); ouv = .25+.20*np.clip((z-.3)/.2, 0, 1); d = imax(np.abs(rho-rc)*.84-.0062, np.maximum(np.maximum(bas-z, z-.548), (ouv-aa)*.12), .005); b.D[Sx] = d.astype('f4'); b.fin('chale')
if K.get('lacet'):
    b = B((-.03, -.18, .42), (.03, -.07, .52), .002); [bande_(b, [(q*.013, fr(.013, .455, .003), .455), (-q*.013, fr(.013, .485, .003), .485)], .003) for q in (-1, 1)]; b.fin('lacets')
if K.get('lunettes') or K.get('lorgnon'):
    b = B((-.24, -.24, .68), (.24, .06, .87), .0022)
    for q in (-1, 1):
        E = np.array([q*.099, -.104, .772]); n_ = np.array([q*.28, -.96, 0]); u_ = np.array([.96, q*.28, 0]); bande_(b, [tuple(E+n_*.078+u_*.056*C(t)+np.array([0, 0, .056*S(t)])) for t in np.linspace(0, 2*pi, 41)], .0032); bande_(b, [tuple(E+n_*.078+u_*q*.056), (q*.19, -.10, .785), (q*.205, -.02, .80)], .0027)
    bande_(b, [(-.024, -.188, .776), (0, -.198, .784), (.024, -.188, .776)], .003); b.fin('lunettes')
# --- la queue, relevée en point d'interrogation, et les bras
b = B((-.12, .02, .1), (.40, .46, .66), .005); Q = [(0, .085, .225, .032), (.05, .15, .195, .0325), (.125, .195, .18, .0325), (.205, .205, .205, .032), (.255, .20, .275, .031), (.268, .19, .355, .030), (.272, .18, .425, .029), (.292, .17, .485, .027)]; TT = np.linspace(0, 7, 40); QQ = np.array([[float(np.interp(t, range(8), [k_[i] for k_ in Q])) for i in range(4)] for t in TT])
for _ in range(4): QQ[1:-1] = (QQ[:-2]+2*QQ[1:-1]+QQ[2:])/4
if ESP == 'renard':
    b = B((-.12, .02, .0), (.44, .50, .62), .005); Q = [(0, .085, .225, .030), (.04, .16, .20, .045), (.10, .235, .175, .068), (.17, .29, .19, .082), (.235, .31, .245, .080), (.275, .31, .32, .066), (.295, .30, .39, .042), (.305, .29, .445, .014)]; QQ = np.array([[float(np.interp(t, range(8), [k_[i] for k_ in Q])) for i in range(4)] for t in TT])
    for _ in range(4): QQ[1:-1] = (QQ[:-2]+2*QQ[1:-1]+QQ[2:])/4
if ESP == 'cochon':
    b = B((-.12, .02, .1), (.3, .46, .5), .004); QQ = np.array([[.03*S(t*13)*min(1, t*4), .10+.10*t, .235+.03*C(t*13)*min(1, t*4)+.02*t, .0125*(1-.35*t)] for t in np.linspace(0, 1, 40)])
if ESP == 'chien':
    b = B((-.12, .02, .1), (.3, .46, .5), .005); Q = [(0, .085, .225, .034), (.03, .14, .215, .034), (.065, .19, .215, .033), (.10, .23, .23, .032), (.13, .255, .26, .030), (.15, .265, .295, .027), (.16, .265, .325, .023), (.165, .26, .35, .016)]; QQ = np.array([[float(np.interp(t, range(8), [k_[i] for k_ in Q])) for i in range(4)] for t in TT])
b.chaine([tuple(q) for q in QQ], .012); np.save(f'/tmp/axe_{NOM}.npy', QQ[:, :3]); b.fin('queue'); bras()
man = K.get('veste') and not K.get('sansmanches')
for q, nm in ((-1, 'D'), (1, 'G')):
    lo, hi = sorted((q*.04, q*.30)); P.pop('griffes'+nm)
    if man or K.get('bouffant') or K.get('jupe') or 1:
        e = .009 if man else .012 if K.get('bouffant') else .0; b = B((lo, -.13, .24), (hi, .13, .58), .0038); zb = .375 if K.get('courtes') else .292 if man else .305
        b.chaine([(q*.1, .006, .478, .048+e*.6), (q*.132, .006, .44, .054+e), (q*.156, .004, .395, .054+e), (q*.167, .001, .35, .050+e*(1 if man else 1.3)), (q*.175, -.002, zb+.006, .046+e*.6)], .03, dep=lambda x, y, z, t: .0055*pli(z*46+y*20+x*q*14)*np.exp(-((z-.42)/.05)**2)+.0010*np.sin(x*90)); b.D = np.maximum(b.D, zb-b.X[2][None, None, :]).astype('f4'); b.fin('manche'+nm)
        b = B((lo, -.12, .25), (hi, .12, .38), .003); tube(b, [(q*.172, -.001, zb+.030, .0545 if man else .050), (q*.176, -.003, zb-.006, .054 if man else .0475)], .0068, .004, 1.); b.fin('mancheP'+nm)
if K.get('lisereM'):
    for q, nm in ((-1, 'D'), (1, 'G')):
        b = B((min(0, q*.26), -.1, .26), (max(0, q*.26), .1, .36), .0026); bande_(b, [(q*.1735+.0625*S(a), -.001-.0625*C(a), .327) for a in np.linspace(0, 2*pi, 41)], .0052, .002); b.fin('mancheL'+nm)
os.makedirs(NOM, exist_ok=True); ESP and np.save(f'{NOM}/axe.npy', QQ[:, :3]); np.savez_compressed(f'{NOM}/pieces.npz', **{k_+'_'+c_: v[i] for k_, v in P.items() for i, c_ in enumerate('VF')}); print('SCULPTE', NOM)
