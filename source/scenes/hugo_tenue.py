# python3 hugo_tenue.py <tenue> : Hugo dans une tenue de boutique ; sa tête, son squelette et ses bras restent les mêmes
import sys, os, numpy as np, math; import hugo_sculpt as h; from hugo_sculpt import *; from hugo_sculpt import bande_, tube, pli, imax
from tenues_h import TH
N = sys.argv[1]; K = TH[N]; P = h.P; P.clear(); ME.clear(); SO.clear(); tete(); MD = P.pop('MD'); corps(); bras()
G = {k: P.pop(k) for k in ('chapeau', 'ruban', 'boucle', 'pelerine', 'col', 'sangle', 'sangle2', 'boucle2', 'sacoche', 'boucle3', 'basques', 'boutons2', 'gilet', 'boutons', 'cravate')}
if K.get('garde'): [P.__setitem__(k, G[k]) for k in K['garde']]
_d = P.pop('dessus', None)
if K['chapeau'][0] == 'nu': P['dessusT'] = _d
def grille(lo, hi, pas): b = B(lo, hi, pas); Sx, (x, y, z) = b.sub(lo, hi); return b, Sx, x, y, z
tor = f_([.62, .72, .80, .92, 1.0, 1.08, 1.13, 1.17, 1.2], np.array([.150, .143, .138, .138, .147, .155, .150, .125, .07]))
# ------------------------------------------------ chapeaux (repère du haut-de-forme)
T = np.array([0, .012, 1.452]); sc = .885
def poser(nom, f, lo=(-.33, -.33, 1.24), hi=(.33, .33, 1.74), pas=.0038):
    global X, Y, Z, rh, an; b = B(lo, hi, pas); Sx, (x, y, z) = b.sub(lo, hi); X, Y, Z = (x-T[0])/sc, (y-T[1])/sc, (z-T[2])/sc; Z = Z+.08*Y-.05*X; rh = np.hypot(X/1.0, Y/1.06); an = np.arctan2(X, -Y); b.D[Sx] = np.broadcast_to(f()*sc, b.D[Sx].shape).astype('f4'); b.fin(nom)
brim = lambda zb, rB, th=.0062: imax(np.abs(Z-zb)*.85-th, rh-rB, .005); ell = lambda R_, h_, z0: (np.sqrt((rh/R_)**2+((Z-z0)/h_)**2)-1)*min(R_, h_)*.9
def lunettes(z0=.045, r0=.196):
    b = B((-.26, -.30, 1.38), (.26, .3, 1.62), .0028); v_ = B((-.26, -.30, 1.38), (.26, .3, 1.62), .0028)
    for q in (-1, 1): C0_ = T+sc*np.array([q*.070, -r0*1.03, z0+.012]); n_ = np.array([q*.28, -.92, .28]); n_ /= np.linalg.norm(n_); u_ = np.cross([0, 0, 1], n_); u_ /= np.linalg.norm(u_); w_ = np.cross(n_, u_); bande_(b, [tuple(C0_+n_*.010+u_*.046*C(t)+w_*.039*S(t)) for t in np.linspace(0, 2*pi, 33)], .0098, .003); v_.boule(tuple(C0_), (.046, .030, .040), .002)
    bande_(b, [(T[0]+sc*(r0+.008)*S(a), T[1]-sc*1.06*(r0+.008)*C(a), T[2]+sc*(z0+.004+.05*C(a)*.4)) for a in np.linspace(.62, 2*pi-.62, 50)], .0085, .003, (.6, .6, 1.5)); b.fin('lunav'); v_.fin('verres')
c = K['chapeau'][0]
if c == 'colonial': poser('chapeau', lambda: np.minimum(np.maximum(ell(.186, .150, -.02)-.0025*np.exp(-(np.sin(an*2)/.05)**2), -.04-Z), np.maximum(brim(-.030-.36*np.maximum(rh-.165, 0)-.10*np.maximum(-Y-.17, 0), .285), .13-rh))); poser('ruban', lambda: imax(np.abs(rh-.186)-.005, np.abs(Z+.010)-.016, .003))
elif c == 'fedora': poser('chapeau', lambda: np.minimum(np.maximum(imax(rh-(.166-.10*np.maximum(Z, 0)), Z-.128+.034*np.exp(-(X/.035)**2)+.08*np.maximum(-Y, 0), .028), -.045-Z), np.maximum(brim(-.034+.40*np.maximum(np.abs(X)-.17, 0)-.22*np.maximum(-Y-.16, 0), .272), .13-rh))); poser('ruban', lambda: imax(np.abs(rh-.169+.10*np.maximum(Z, 0))-.0045, np.abs(Z+.006)-.022, .003))
elif c == 'hautforme': 
    for k in ('chapeau', 'ruban'): V, F = G[k]; a_ = math.radians(-4.5); y_, z_ = V[:, 1]-.012, V[:, 2]-1.44; P[k] = (np.c_[V[:, 0], .012+y_*math.cos(a_)-z_*math.sin(a_), 1.452+y_*math.sin(a_)+z_*math.cos(a_)].astype('f4'), F)
elif c == 'officier':
    poser('chapeau', lambda: np.maximum(imax((rh-(.178+.045*np.clip((Z+.005)/.06, 0, 1)))*.8, np.abs(Z-.040)-.055, .024), -.045-Z)); poser('ruban', lambda: imax(np.abs(rh-.181)-.007, np.abs(Z+.022)-.028, .004)); poser('visiere', lambda: np.maximum(np.maximum(imax(np.abs(Z+.030+.40*np.maximum(-Y-.12, 0)+.9*X*X)-.0065, np.hypot(X, (Y+.07)/1.12)-.196, .006), Y+.09), .166-rh)); poser('boucle', lambda: np.minimum(np.maximum(np.maximum(np.abs(np.hypot(X, Z-.035)-.018)-.0034, Z-.035), np.abs(Y+.228)-.014), np.maximum(np.maximum(np.abs(X)-.0034, np.abs(Z-.040)-.026), np.abs(Y+.228)-.014)), (-.08, -.28, 1.42), (.08, -.12, 1.56), .002)
    b = B((-.2, -.26, 1.36), (.2, .1, 1.5), .0024); bande_(b, [(T[0]+sc*.172*S(a), T[1]-sc*1.06*.172*C(a), T[2]+sc*(-.036-.08*-C(a)*.172*1.0-.004)) for a in np.linspace(-1.35, 1.35, 30)], .0045, .002); None
elif c == 'beret':
    def bf():
        Zp = Z+.42*np.maximum(-X-.04, 0)**1.15+.10*np.maximum(Y, 0); re = np.hypot((X+.022)/1.05, Y-.012); d = (np.sqrt((re/(.232*(1+.012*np.sin(an*5+.6)+.008*np.sin(an*9))))**2+((Zp-.030)/(.062-.012*np.exp(-(re/.05)**2)))**2)-1)*.05; d1 = imax(np.abs(rh-.160)-.012, np.abs(Z+.026)-.022, .006); hh = np.maximum(.014-np.abs(d-d1), 0)/.014; return np.minimum(np.minimum(d, d1)-hh*hh*.0035, np.maximum(np.hypot(X+.02, Y-.012)-.007, np.abs(Z-.105)-.024))
    poser('chapeau', bf)
elif c == 'aviateur':
    poser('chapeau', lambda: np.minimum(np.maximum(ell(.178, .150, -.02)-.0022*np.exp(-(X/.004)**2), -.05-Z), np.minimum(*[np.sqrt(((X-q*.172)/.026)**2+((Y-.02)/.062)**2+((Z+.135)/.125)**2)*.026-.026 for q in (-1, 1)]))); poser('fourF', lambda: np.maximum(imax(np.abs(rh-.180)-.011, np.abs(Z+.040)-.011, .007), -99)); lunettes(.028, .182)
elif c == 'casquette':
    poser('chapeau', lambda: np.minimum(np.maximum((np.sqrt((rh/(.205*(1+.05*np.abs(np.sin(an*4))**.6)))**2+((Z-.012)/(.088+.010*np.abs(np.sin(an*4))**.6))**2)-1)*.066, -.05-Z), np.maximum(np.maximum(imax(np.abs(Z+.044+.42*np.maximum(-Y-.14, 0)-1.1*X*X)-.0072, np.hypot(X, (Y+.075)/1.1)-.184, .006), Y+.1), .150-rh))); lunettes(.030, .198)
elif c == 'capuche':
    b, Sx, x, y, z = grille((-.27, -.24, 1.10), (.27, .30, 1.66), .0040); r_ = np.sqrt((x/.196)**2+((y-.035)/.200)**2+((z-1.372)/.224)**2); d = np.abs(r_-1)*.19-.0062; ov = np.hypot(x/.136, (z-1.345)/.185); d = np.maximum(d, np.where(y < .02, (1-ov)*.13, -1)); d = np.maximum(d, 1.165-z); b.D[Sx] = d.astype('f4'); bd = lambda t: (x_ := .138*C(t), z_ := 1.345+.187*S(t), .035-.200*math.sqrt(max(0, 1-(x_/.196)**2-((z_-1.372)/.224)**2))); bande_(b, [(lambda v: (v[0], v[2]-.002, v[1]))(bd(t)) for t in np.linspace(-.9, pi+.9, 60)], .0085, .004); b.fin('capuche')
# ------------------------------------------------ jambes
if K.get('bouffant'):
    b = B((-.23, -.18, .1), (.23, .19, .9), .0048); b.boule((0, .008, .785), (.12, .088, .1), .04); e = K['bouffant']
    for q in (-1, 1): b.chaine([(q*.062, .006, .765, .080), (q*.073, .004, .6, .064+e), (q*.083, -.002, .43, .055+e), (q*.090, .008, .27, .052+e*(1 if K.get('large') else .8)), (q*.092, .016, .13 if K.get('large') else .175, .053+e if K.get('large') else .050)], .035, dep=lambda x, y, z, t, q=q: .0050*pli(z*48+x*20*q+y*16)*np.exp(-((z-.36)/.11)**2)*(0 if K.get('large') or K.get('courtes') else 1)-.0016*np.exp(-((x-q*.083)/.004)**2)*(y < 0))
    if K.get('courtes') and not K.get('tablier'):
        b2 = B((-.23, -.18, .1), (.23, .19, .9), .0048); b2.boule((0, .008, .785), (.12, .092, .1), .04)
        for q in (-1, 1): b2.chaine([(q*.063, .006, .765, .086), (q*.076, .002, .62, .085), (q*.088, -.002, .44, .084)], .035, dep=lambda x, y, z, t, q=q: .0035*pli(z*40+x*30*q+y*20)-.0014*np.exp(-((z-.522)/.002)**2))
        Z2 = b2.X[2][None, None, :]; b.D = np.minimum(b.D, np.maximum(b2.D, .503-Z2)).astype('f4')
    if K.get('ourlet'): [bande_(b, [(q*.092+.064*C(a), .018+.064*S(a), .180) for a in np.linspace(0, 2*pi, 41)], .017, .004, (.55, .55, 1.2)) for q in (-1, 1)]
    b.fin('pantalon')
if K.get('fourB'): b = B((-.19, -.1, .12), (.19, .13, .26), .0036); [bande_(b, [(q*.092+.050*C(a), .018+.050*S(a), .185) for a in np.linspace(0, 2*pi, 41)], .026, .004) for q in (-1, 1)]; b.fin('fourB')
if K.get('hautes'):   # bottes hautes en caoutchouc ou montantes
    b = B((-.19, -.2, -.004), (.19, .13, .36), .0034)
    for q in (-1, 1): x = q*.092; o = q*.012; b.chaine([(x, .012, .30, .074), (x, .018, .2, .066), (x, .024, .065, .053)], .02); b.cone((x, -.002, .058), (x+o*.6, -.09, .044), .050, .046, .03, (1, 1, .88)); b.boule((x+o, -.112, .044), (.052, .058, .043), .02); bande_(b, [(x+.073*C(a), .012+.073*S(a), .300) for a in np.linspace(0, 2*pi, 41)], .0065, .003)
    b.D = np.maximum(b.D, np.maximum(.012-b.X[2][None, None, :], -1)); b.fin('bottes'); P.pop('lacets'); P.pop('oeillets')
# ------------------------------------------------ haut
ASPV = .80; z0, ouv = K['veste']; large = ouv > .2; ep = K.get('ample', 0.)
rv = f_([.33, .45, .6, .70, .77, .84, .95, 1.05, 1.11, 1.145, 1.165], np.array([.228, .213, .190, .174, .163, .156, .158, .163, .156, .124, .088])+ep*np.array([1.4, 1.2, 1, 1, 1, .9, .7, .5, .3, .1, 0]))
oz = lambda z: ouv+(.10*np.clip((z-.9)/.25, 0, 1) if large else .30*np.clip((z-1.12)/.045, 0, 1))+(0 if large else .20*np.clip((z0+.12-z)/.12, 0, 1)**1.4)+(.50*np.clip((z-1.03)/.08, 0, 1) if K.get('colmarin') else 0)
yv = lambda x_, z_, e=0.: -(ASPV*math.sqrt(max(1e-4, float(rv(z_))**2-x_*x_))+.0065+e)
if not K.get('tablier'):
    b = B((-.31, -.29, z0-.03), (.31, .29, 1.20), .0036); coque(b, z0, 1.165, rv, ASPV, .0062, ouv=oz, plis=lambda z, a: .0026*pli(z*40+a*2.2)*np.exp(-((z-.82)/.05)**2)+(.010*np.clip((.79-z)/.42, 0, 1))*(pli(a*3+np.sin(a*2)*.7+.4, 1.2)*1.5-.55)+(-.0045*np.exp(-((pi-np.abs(a))/.016)**2)*np.clip((.66-z)/.05, 0, 1) if z0 < .6 else 0))
    Sx, (x, y, z) = b.sub((-.31, -.29, z0-.03), (.31, .29, 1.20)); a = np.abs(np.arctan2(x, -y/ASPV)); b.D[Sx] += (.0013*np.exp(-((z-z0-.016)/.0016)**2)+.0013*np.exp(-((a-oz(z)-.075)/.009)**2)*(y < 0)).astype('f4')
    if K.get('poches'):
        for q in (-1, 1): a_ = q*np.arctan2(x, -y/ASPV); zc = K['poches']; rho = np.hypot(x, y/ASPV); d = imax(np.abs(rho-rv(z)-.0065)*.85-.0045, np.maximum(np.abs(a_-.80)*.17-.048, np.abs(z-zc)-.045), .004)-.0012*np.exp(-((z-zc-.018)/.002)**2); b.D[Sx] = np.minimum(b.D[Sx], d.astype('f4'))
    if K.get('pochesP'):
        for q in (-1, 1): a_ = q*np.arctan2(x, -y/ASPV); rho = np.hypot(x, y/ASPV); d = np.minimum(imax(np.abs(rho-rv(z)-.0065)*.85-.0042, np.maximum(np.abs(a_-.52)*.16-.030, np.abs(z-.965)-.032), .003), imax(np.abs(rho-rv(z)-.009)*.85-.0045, np.maximum(np.abs(a_-.52)*.16-.032, np.abs(z-.990)-.011), .003)); b.D[Sx] = np.minimum(b.D[Sx], d.astype('f4'))
    if K.get('bas'): d = imax(np.abs(np.hypot(x, y/ASPV)-rv(z)-.001)*.85-.0088-.0012*np.sin(np.arctan2(x, -y)*60), np.abs(z-z0-.02)-.022, .006); b.D[Sx] = np.minimum(b.D[Sx], d.astype('f4'))
    if K.get('revers'):
        for q in (-1, 1):
            L = [(z_, float(oz(z_))+w_) for z_, w_ in ((.86, .02), (.92, .26), (.99, .46), (1.045, .62), (1.052, .48), (1.075, .66), (1.12, .60), (1.15, .5))]; I_ = [(z_, float(oz(z_))-.02) for z_, _ in L]; pt = lambda z_, a_: (q*(float(rv(z_))+.012)*S(a_), -ASPV*(float(rv(z_))+.012)*C(a_), z_)
            for i in range(len(L)-1): plaque(b, [pt(*L[i]), pt(*L[i+1]), pt(*I_[i+1]), pt(*I_[i])], .0046, .005)
    if K.get('queue'): b.D[Sx] = np.maximum(b.D[Sx], (np.interp(np.abs(np.arctan2(x, -y/ASPV)), [0, 1.15, 1.42, 1.75, 2.0, 3.2], [.765, .760, .735, .60, .44, .42])-z)*.45).astype('f4')
    b.fin('basques')
    if K.get('boutons'):
        b = B((-.16, -.29, z0), (.16, -.06, 1.14), .0025)
        for z_ in np.linspace(1.06 if not large else .92, .81 if K.get('queue') else max(z0+.10, .70), K['boutons']): a_ = float(oz(z_))+.13 if large else .0; r_ = float(rv(z_))+.010; b.boule((r_*S(a_), -ASPV*r_*C(a_), z_), (.0115, .0055, .0115), .001); b.boule((r_*S(a_), -ASPV*r_*C(a_)-.006, z_), (.0070, .003, .0070), .001, True)
        b.fin('boutons2')
    if K.get('brandebourgs'):
        b = B((-.1, -.29, .6), (.1, -.06, 1.12), .0025)
        for z_ in (1.03, .93, .83): y_ = yv(0, z_, .006); b.cone((-.028, y_-.004, z_+.003), (.028, y_-.004, z_-.003), .0088, .0088, .002); [bande_(b, [(q*.02, y_, z_), (q*.055, y_+.008, z_+.008), (q*.068, y_+.013, z_), (q*.055, y_+.008, z_-.008), (q*.02, y_, z_)], .0032) for q in (-1, 1)]
        b.fin('boutons2')
    if K.get('zip'): b = B((-.03, -.27, z0), (.03, -.07, 1.16), .0024); bande_(b, [(0, yv(0, z_, .001), z_) for z_ in np.linspace(z0+.02, 1.12, 26)], .0052, .001, (1, .7, 1)); b.fin('boutons2')
else:   # tablier de cuir
    b, Sx, x, y, z = grille((-.27, -.27, .46), (.27, .27, 1.19), .0036); a = np.abs(np.arctan2(x, -y/ASPV)); rho = np.hypot(x, y/ASPV); rt = np.interp(z, [.46, .6, .70, .77, .84, .95, 1.05, 1.11, 1.15], [.215, .196, .180, .168, .160, .162, .166, .160, .140]); la = np.interp(z, [.46, .80, .845, 1.0], [1.35, 1.32, .92, .70]); d = imax(np.abs(rho-rt)*.85-.0055, np.maximum((a-la)*.15, np.maximum(.50-z, z-1.005)), .005); po = imax(np.abs(rho-rt-.008)*.85-.0055, np.maximum((a-.82)*.15, np.abs(z-.70)-.055), .004)+.0014*np.exp(-(x/.002)**2)
    br_ = np.maximum(np.abs(rho-rt-.001)*.85-.005, np.maximum(np.abs(np.abs(x)-.092+.06*(z-1.0))-.0135, np.maximum(.97-z, z-1.13))); ce = np.maximum(np.abs(rho-rt-.002)*.85-.0055, np.abs(z-.800)-.0125); b.D[Sx] = np.minimum(np.minimum(np.minimum(d, po), br_), ce).astype('f4'); b.fin('basques')
    b = B((-.16, -.27, .6), (.16, -.08, .86), .0024)
    for x_, h_ in ((-.10, .835), (-.074, .815), (.066, .828), (.098, .84)): y_ = -ASPV*math.sqrt(max(1e-4, (.186+.010)**2-x_*x_)); b.cone((x_, y_, .73), (x_, y_, h_-.03), .0062, .0062, .001); b.boule((x_, y_, h_-.026), (.011, .0065, .012), .003)
    b.fin('boutons2')
if K.get('chemiseT') or K.get('tablier'):   # chemise pleine sous un vêtement ouvert
    b, Sx, x, y, z = grille((-.19, -.16, .70), (.19, .16, 1.19), .0038); d = np.maximum((np.hypot(x, y/.76)-tor(z)+.002-.0014*np.sin(x*240)*(y < 0)-.002*pli(z*30+x*8)*np.exp(-((z-.80)/.05)**2))*.85, np.maximum((.80 if K.get('tablier') else .72)-z, z-1.15)); b.D[Sx] = d.astype('f4'); b.fin('chemiseT')
if K.get('gilet'): P['gilet'] = G['gilet']; P['boutons'] = G['boutons']
if K.get('cravate'): P['cravate'] = G['cravate']
if K.get('noeudpap'): b = B((-.09, -.14, 1.1), (.09, -.03, 1.2), .0022); [b.cone((q*.012, -.082, 1.152), (q*.054, -.074, 1.155), .010, .027, .006, (1, .45, 1)) for q in (-1, 1)]; b.boule((0, -.085, 1.152), (.0125, .010, .0135), .003); b.fin('cravate')
if K.get('foulard'):
    b = B((-.13, -.19, .98), (.13, .13, 1.24), .003); coque(b, 1.150, 1.205, lambda z, a: np.interp(z, [1.15, 1.175, 1.205], [.094, .092, .078])-.004*np.cos(a), .95, .0085, plis=lambda z, a: .006*pli(z*62+a*1.1), cy=lambda z: .010); b.boule((0, -.090, 1.150), (.022, .018, .02), .006)
    for q in (-1, 1): b.chaine([(q*.008, -.100, 1.140, .012), (q*.026, -.118, 1.110, .025), (q*.042, -.136, 1.072, .028), (q*.054, -.146, 1.036, .016), (q*.060, -.150, 1.010, .0025)], .006, (1, .36, 1))
    b.fin('cravate')
if K.get('echarpe'):
    b = B((-.2, -.27, .82), (.2, .19, 1.28), .0034); coque(b, 1.130, 1.232, lambda z, a: np.interp(z, [1.13, 1.17, 1.232], [.114, .119, .094])+.004*np.sin(a*2), .95, .0165, .006, plis=lambda z, a: .008*pli(z*70+a*1.6), cy=lambda z: .010); b.boule((.034, -.112, 1.150), (.034, .025, .032), .01)
    b.chaine([(.040, -.128, 1.135, .027), (.050, -.168, 1.07, .035), (.054, -.182, 1.0, .037), (.056, -.184, .93, .037)], .008, (1, .36, 1), dep=lambda x, y, z, t: .0024*np.sin(x*230)); [b.cone((.056+.0098*i, -.182, .925), (.056+.011*i, -.184, .895), .0044, .003, .003) for i in range(-3, 4)]; b.fin('echarpe')
if K.get('colfourrure'):
    b, Sx, x, y, z = grille((-.24, -.22, 1.0), (.24, .24, 1.26), .0036); ax = np.abs(x); rho = np.hypot(x, y/ASPV); zs = 1.192-.50*np.maximum(rho-.085, 0)-3.2*np.maximum(rho-.085, 0)**2+.004*np.sin(np.arctan2(x, y)*17+rho*60)*.6; w_ = .016+.05*np.clip((.150-rho)/.07, 0, 1); dl = np.maximum(rho-.166-.018*np.clip(-y/.1, 0, 1)*np.clip(1-ax/.12, 0, 1), .080-rho); b.D[Sx] = imax(np.abs(z-zs-.010)*.78-.0135, np.maximum(dl, np.where(y < 0, w_-ax, -1)), .014).astype('f4'); b.fin('col')
if K.get('colmarin'):
    b, Sx, x, y, z = grille((-.24, -.22, .93), (.24, .24, 1.22), .0034); ax = np.abs(x); rho = np.hypot(x, y/ASPV); zs = 1.185-.62*np.maximum(rho-.085, 0)-3.6*np.maximum(rho-.085, 0)**2; av_ = np.maximum(rho-.182+.55*np.maximum(-y-.02, 0)*np.clip(1-ax/.09, 0, 1), .075-rho); arr = np.maximum(np.maximum(ax-.150, y-.175), .075-rho); dl = np.where(y > 0, np.minimum(av_, arr), av_); ct = np.where(y < 0, .003+.062*np.clip((.165-rho)/.08, 0, 1)-ax, -1); b.D[Sx] = np.maximum(imax(np.abs(z-zs)*.78-.0055, dl, .004), ct).astype('f4'); b.fin('col')
    b, Sx, x, y, z = grille((-.24, -.22, .93), (.24, .24, 1.22), .0030); ax = np.abs(x); rho = np.hypot(x, y/ASPV); zs = 1.185-.62*np.maximum(rho-.085, 0)-3.6*np.maximum(rho-.085, 0)**2; av_ = np.maximum(rho-.182+.55*np.maximum(-y-.02, 0)*np.clip(1-ax/.09, 0, 1), .075-rho); arr = np.maximum(np.maximum(ax-.150, y-.175), .075-rho); dl = np.where(y > 0, np.minimum(av_, arr), av_); b.D[Sx] = np.maximum(np.maximum(np.abs(z-zs-.0062)*.78-.0030, np.minimum(np.abs(dl+.012)-.0028, np.abs(dl+.024)-.0028)), np.where(y < 0, .003+.062*np.clip((.165-rho)/.08, 0, 1)-ax, -1)).astype('f4'); b.fin('galonB')
    b = B((-.07, -.24, .88), (.07, -.06, 1.14), .0028); b.boule((0, yv(0, 1.06, .016), 1.06), (.02, .015, .02), .004); [b.chaine([(q*.004, yv(0, 1.055, .012), 1.05, .012), (q*.018, yv(0, 1.0, .012), 1.0, .024), (q*.026, yv(0, .95, .012), .945, .026), (q*.03, yv(0, .91, .012), .905, .004)], .005, (1, .36, 1)) for q in (-1, 1)]; b.fin('cravate')
if K.get('coltweed'): b, Sx, x, y, z = grille((-.2, -.18, 1.08), (.2, .18, 1.25), .0034); coque(b, 1.135, 1.215, lambda z, a: np.interp(z, [1.13, 1.16, 1.215], [.112, .098, .088]), .95, .0066, ouv=lambda z: .60+.3*np.clip((z-1.15)/.06, 0, 1), cy=lambda z: .012); b.fin('col')
if K.get('jumelles'):
    zj, yj = K['jumelles']; b = B((-.13, -.27, zj-.08), (.13, .12, 1.2), .0028)
    for q in (-1, 1): b.cone((q*.029, yj, zj+.040), (q*.029, yj, zj-.012), .0185, .022, .001); b.cone((q*.029, yj, zj-.012), (q*.031, yj, zj-.046), .0275, .0275, .001); b.cone((q*.029, yj, zj+.040), (q*.029, yj, zj+.050), .022, .022, .001)
    b.cone((-.02, yj, zj+.008), (.02, yj, zj+.008), .009, .009, .001); b.cone((0, yj, zj+.03), (0, yj, zj-.02), .008, .008, .001)
    for q in (-1, 1): bande_(b, [(q*.046, yj+.004, zj+.03), (q*.060, yj+.012, zj+.075), (q*.072, -.128, 1.06), (q*.082, -.085, 1.13), (q*.085, -.03, 1.172), (q*.075, .04, 1.18)], .0052, .002)
    b.fin('jumelles')
if K.get('capuchon'): b = B((-.2, -.05, .95), (.2, .26, 1.22), .0036); b.boule((0, .118, 1.075), (.108, .046, .085), .02); bande_(b, [(.098*S(a), .070-.075*C(a), 1.120+.012*C(a)) for a in np.linspace(1.75, 2*pi-1.75, 30)], .024, .02); b.fin('col')
if K.get('ceinture'):
    zc = .80; b, Sx, x, y, z = grille((-.24, -.22, zc-.05), (.24, .22, zc+.05), .003); b.D[Sx] = imax(np.abs(np.hypot(x, y/ASPV)-rv(z)-.012)*.85-.0055, np.abs(z-zc)-.017, .003).astype('f4'); b.fin('ceinture'); b = B((-.05, -.24, zc-.04), (.05, -.08, zc+.04), .0024); y_ = yv(0, zc, .015); bande_(b, [(-.025, y_, zc-.022), (.025, y_, zc-.022), (.025, y_, zc+.022), (-.025, y_, zc+.022), (-.025, y_, zc-.022)], .0042, .002); b.fin('boucleC')
    if K.get('sacoches'): b = B((-.25, -.2, .70), (.25, .05, .84), .0034); [b.boule((q*.135, -.105, .775), (.040, .026, .042), .003) for q in (-1, 1)]; b.fin('pochettes')
# ------------------------------------------------ manches et mains
for q, nm in ((-1, 'D'), (1, 'G')):
    lo, hi = sorted((q*.07, q*.35))
    if K.get('courtes') and K.get('tablier'):
        b = B((lo, -.13, .60), (hi, .13, 1.17), .0036); b.chaine([(q*.165, .01, 1.02, .042), (q*.194, .012, .9, .0365), (q*.208, .007, .79, .034), (q*.2155, .001, .70, .030)], .03); b.fin('rev'+nm)
        b = B((lo, -.13, .74), (hi, .13, 1.17), .0036); b.chaine([(q*.128, .008, 1.075, .056), (q*.165, .01, 1.02, .058), (q*.194, .012, .9, .054), (q*.206, .008, .80, .052)], .035, dep=lambda x, y, z, t: .006*pli(z*52+y*20+x*q*12)*np.exp(-((z-.9)/.05)**2)); b.D = np.maximum(b.D, .800-b.X[2][None, None, :]).astype('f4'); tube(b, [(q*.200, .010, .848, .0545), (q*.2065, .008, .795, .0545)], .0072, .003); b.fin('manche'+nm)
        b = B((lo, -.13, .62), (hi, .13, .80), .0034); b.chaine([(q*.2105, .005, .765, .049), (q*.2155, .002, .70, .040), (q*.2185, .0, .66, .036)], .02); b.D = np.maximum(b.D, b.X[2][None, None, :]-.758).astype('f4'); tube(b, [(q*.2105, .005, .760, .049), (q*.2110, .005, .748, .0485)], .0045, .002); b.fin('poignet'+nm)
    elif K.get('courtes'):
        V, F = P['manche'+nm]; b = B((lo, -.13, .60), (hi, .13, 1.17), .0036); b.chaine([(q*.165, .01, 1.02, .042), (q*.194, .012, .9, .0365), (q*.208, .007, .79, .033), (q*.2155, .001, .70, .030)], .03); b.fin('rev'+nm)
        b = B((lo, -.13, .86), (hi, .13, 1.17), .0036); b.chaine([(q*.128, .008, 1.075, .056), (q*.165, .01, 1.02, .060), (q*.188, .012, .935, .058)], .035, dep=lambda x, y, z, t: .003*pli(z*50+y*20)); b.D = np.maximum(b.D, .925-b.X[2][None, None, :]).astype('f4'); tube(b, [(q*.180, .012, .965, .062), (q*.186, .012, .925, .063)], .0052, .003); b.fin('manche'+nm); P.pop('poignet'+nm)
    elif ep or K.get('manchesL'):
        e = K.get('manchesL', .008); b = B((lo, -.14, .64), (hi, .14, 1.17), .0036); b.chaine([(q*.128, .008, 1.075, .054+e*.5), (q*.165, .01, 1.02, .054+e), (q*.194, .012, .9, .048+e), (q*.208, .007, .79, .0445+e), (q*.2145, .002, .715, .044+e)], .035, dep=lambda x, y, z, t: .006*pli(z*52+y*20+x*q*12)*np.exp(-((z-.9)/.05)**2)); b.D = np.maximum(b.D, .700-b.X[2][None, None, :]).astype('f4'); tube(b, [(q*.211, .004, .745, .0505+e), (q*.2165, .001, .692, .0515+e)], .0062, .003); b.fin('manche'+nm)
        if K.get('colmarin'): b = B((lo, -.14, .67), (hi, .14, .76), .0028); [tube(b, [(q*(.211+.0055*(.745-z_)/.053), .003, z_, .0512+e), (q*(.211+.0055*(.745-z_+.004)/.053), .003, z_-.004, .0513+e)], .0082, .001) for z_ in (.732, .716)]; b.fin('gal'+nm)
    if K.get('gros'): V, F = P['gant'+nm]; c_ = V.mean(0); P['gant'+nm] = ((V-c_)*[1.22, 1.12, 1.05]+c_, F)
if K.get('large'): P.pop('lacets'); P.pop('oeillets')
if K.get('raye'): P['chemise'] = P.pop('chemiseT')
os.makedirs('h_'+N, exist_ok=True); np.savez_compressed(f'h_{N}/meches.npz', Q=np.array(ME), S=np.array(SO), D=np.array(MD)); np.savez_compressed(f'h_{N}/pieces.npz', **{k+'_'+c_: v[i] for k, v in P.items() for i, c_ in enumerate('VF')}); print('SCULPTE', N, list(P))
