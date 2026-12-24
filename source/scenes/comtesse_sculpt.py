# la Comtesse des Nuages, d'après le dessin de Germain : python3 comtesse_sculpt.py ; squelette de Hugo, tête agrandie, robe longue, châle, étole
import sys, os, math, numpy as np; sys.argv = ['x', 'eiffel']; import homme_sculpt as H, hugo_sculpt as h; from hugo_sculpt import *; from hugo_sculpt import bande_, tube, pli, imax
P = h.P; P.clear(); h.ME.clear(); h.SO.clear(); h.bras(); MAINS = {k: P[k] for k in ('gantD', 'gantG')}; P.clear()
import tetes_douces as TD; TD.regle(ride=.85, sourire=6.4, bouche=.049, tombe=.12, hau=.45, bas=.36, RO=.036, OE=(.053, -.0905), sc_haut=.047, sc_arc=.013, sc_doux=.013, sc_ep=.0036, nez=1.22, nezl=.002, pommette=1.22, crane=(.129, .131, .124), joue=(.122, .108, .100), machoire=.090, menton=.060); HZ = H.HZ
TD.tete_douce()
def grille(lo, hi, pas): b = B(lo, hi, pas); Sx, (x, y, z) = b.sub(lo, hi); return b, Sx, x, y, z
# ---- les cheveux : une raie au milieu, tout remonte en vagues vers le chignon
rr = np.random.default_rng(3); b = B((-.26, -.24, 1.24), (.26, .30, 1.82), .0033); c, R = H.EC(); Sx, (x, y, z) = b.sub((-.26, -.24, 1.24), (.26, .30, 1.82)); u, v, w = (x-c[0])/R[0], (y-c[1])/R[1], (z-c[2])/R[2]; ro = np.sqrt(u*u+v*v+w*w)+1e-6; az = np.arctan2(u, -v); el = np.arcsin(np.clip(w/ro, -1, 1)); aa = np.abs(az)
li = np.interp(aa, [0, .45, .8, 1.02, 1.14, 1.3, 1.72, 1.95, 2.3, 3.2], [.78, .58, .38, .18, .02, -.08, -.10, -.62, -1.0, -1.1]); b.mix(Sx, np.maximum((ro-1)*.13-.008, (li-el)*.11).astype('f4'), .003)
for q in (-1, 1):
    for i in range(11):   # le devant : deux rideaux ondulés partent de la raie et s'en vont vers le chignon
        t = i/10; a1 = .42+.10*t; H.meche(b, [(q*.025, .80+.62*t, .006), (q*a1, .60+.60*t, .024-.004*t), (q*(.92+.35*t), .36+.66*t, .030-.004*t), (q*(1.45+.45*t), .34+.62*t, .026), (q*(2.25+.3*t), .72+.2*t, .018), (q*2.9, .88, .006)], .0215*rr.uniform(.92, 1.1), .007)
    for i in range(5): t = i/4; H.meche(b, [(q*(1.04+.10*i), .22-.05*i, .004), (q*(1.30+.12*i), .18, .018), (q*(1.75+.12*i), .30, .022), (q*(2.3+.08*i), .55, .016), (q*2.9, .80, .006)], .0205, .005)
    [H.meche(b, [(q*(.96+.05*i), .26-.08*i, .002), (q*(1.12+.06*i), .10-.06*i, .006), (q*(1.36+.06*i), .10-.03*i, .010), (q*(1.8+.05*i), .22, .012)], .0125, .004) for i in range(4)]; H.meche(b, [(q*1.06, .02, .002), (q*1.10, -.10, .005), (q*1.12, -.28, .005), (q*1.07, -.40, .009)], .0055, .003); H.meche(b, [(q*1.62, -.12, .004), (q*1.70, -.5, .012), (q*1.62, -.86, .016)], .0065, .003)
for i in range(15): a = 1.78+(2*pi-3.56)*i/14; s_ = a if a <= pi else a-2*pi; k_ = abs(abs(s_)-pi); H.meche(b, [(s_, -1.08+.16*k_, .002), (s_+.03*S(i*2.), -.55, .010), (s_, .0, .017), (s_*(1 if abs(s_) > 2.4 else 1.15), .45, .016), (np.sign(s_)*2.95, .82, .006)], .0225*rr.uniform(.92, 1.08), .004)
# le chignon : un écheveau roulé
CB = np.array([0, .098, HZ+.222]); AX = np.array([0, .62, .78]); AX /= np.linalg.norm(AX); E1 = np.array([1., 0, 0]); E2 = np.cross(AX, E1); b.boule(tuple(CB), (.060, .058, .056), .008)
def torsade(la, lo, r0): 
    Q = []
    for i, t in enumerate(np.linspace(0, 1, 16)): L, A = np.interp(t, np.linspace(0, 1, len(la)), la), np.interp(t, np.linspace(0, 1, len(lo)), lo); d = AX*S(L)+(E1*C(A)+E2*S(A))*C(L); Q.append((*(CB+d*.066), max(.002, r0*S(.35+t*2.5)**.6)))
    H.ME.append(np.array([Q[int(i)] for i in np.linspace(0, 15, 14)])); b.chaine([tuple(q) for q in Q], .003, (1, 1, 1), lambda x, y, z, t: .0011*np.sin((x+y*.6+z*.8)*560))
for i in range(9): a = i*2*pi/9; torsade((-.75, -.1, .55, 1.25), (a, a+.55, a+1.25, a+2.5), .0215)
for i in range(3): a = i*2.1; torsade((-.62, -.50, -.60), (a, a+1.3, a+2.6), .019)
b.fin('cheveux')
b = B((-.30, -.02, HZ+.10), (.10, .22, HZ+.42), .002)
for (dx, dz, dy) in ((-.150, .062, -.012), (-.168, -.004, -.010)): A_ = CB+np.array([.03, 0, -dz*.25]); E_ = CB+np.array([dx, dy, dz]); b.cone(tuple(A_), tuple(E_), .0034, .0040, .001); n_ = (E_-A_)/np.linalg.norm(E_-A_); b.boule(tuple(E_-n_*.012), (.0125,)*3, .001); b.boule(tuple(E_+n_*.004), (.0068,)*3, .001)
b.fin('epingles')
b = B((-.17, -.05, HZ-.16), (.17, .07, HZ-.05), .0018)
for q in (-1, 1): x_ = q*.1325; b.boule((x_, .004, HZ-.078), (.0062,)*3, .001); b.boule((x_, .003, HZ-.104), (.0112, .0112, .0135), .001); b.cone((x_, .004, HZ-.082), (x_, .003, HZ-.094), .003, .003, .001)
b.fin('boucles')
# la tête est grande, comme sur le dessin
PV_ = np.array([0, .02, 1.285]); KT = 1.64; DZ = np.array([0, 0, -.066])
for k in list(P): P[k] = ((PV_+DZ+(P[k][0]-PV_)*KT).astype('f4'), P[k][1])
ME_ = [np.c_[PV_+DZ+(q[:, :3]-PV_)*KT, q[:, 3]*KT] for q in H.ME]; SO_ = [PV_+DZ+(q-PV_)*KT for q in H.SO]; P.update(MAINS)
# ---- jambes, souliers
b = B((-.2, -.17, .06), (.2, .16, .86), .005); [b.chaine([(q*.062, .006, .765, .07), (q*.076, .002, .6, .06), (q*.086, -.002, .43, .046), (q*.092, .010, .26, .044), (q*.093, .018, .09, .034)], .03) for q in (-1, 1)]; b.fin('pantalon')
b = B((-.18, -.2, -.004), (.18, .11, .13), .0028)
for q in (-1, 1): x = q*.093; o = q*.012; b.boule((x, .030, .046), (.043, .050, .043), .01); b.cone((x, .0, .042), (x+o*.6, -.09, .034), .040, .037, .02, (1, 1, .85)); b.boule((x+o, -.108, .034), (.045, .058, .032), .02); b.boule((x, .012, .098), (.036, .058, .040), .006, True); b.boule((x+o*.5, -.070, .072), (.018, .010, .007), .003)
b.D = np.maximum(b.D, np.maximum(.010-b.X[2][None, None, :], -1)); b.fin('bottes'); b = B((-.18, -.2, -.004), (.18, .11, .03), .003); [b.boule((q*.098, -.045, .004), (.050, .128, .012), .001) for q in (-1, 1)]; b.fin('semelles')
# ---- la robe
AS = .84; RZ_ = ([.07, .12, .3, .5, .66, .74, .80, .86, .94, 1.02, 1.08, 1.13, 1.17, 1.2], [.352, .345, .302, .252, .212, .184, .158, .163, .172, .174, .168, .145, .112, .09]); rv = lambda z: np.interp(z, *RZ_)
plis = lambda z, a: np.clip((.79-z)/.62, 0, 1)**.8*(.0165*np.cos(13*a+.8*np.sin(a*2)+pi)+.006*np.cos(29*a+1))+.0045*np.cos(26*a)*np.exp(-((z-.765)/.035)**2)+.0022*np.cos(22*a)*np.exp(-((z-.85)/.04)**2)
b = B((-.42, -.36, .05), (.42, .36, 1.22), .0040); coque(b, .085, 1.20, lambda z, a: rv(z), AS, .0062, plis=plis); Sx, x, y, z = (lambda t: (t[0], *t[1]))(b.sub((-.42, -.36, .05), (.42, .36, 1.22))); rho = np.hypot(x, y/AS); b.D[Sx] = np.minimum(b.D[Sx], imax(np.abs(rho-rv(z)-.004)*.85-.0065, np.abs(z-.800)-.0145, .004)).astype('f4'); b.D[Sx] += (.0016*np.exp(-((np.abs(x)-.020)/.0016)**2)*(y < 0)*(z > .82)+.0014*np.exp(-((z-.105)/.0015)**2)).astype('f4'); b.fin('basques')
b = B((-.03, -.2, .82), (.03, -.06, 1.12), .002); [b.boule((0, -(AS*float(rv(z_))+.0085), z_), (.0088, .0058, .0088), .001) for z_ in np.linspace(.845, 1.085, 7)]; b.fin('boutons')
# ---- l'étole : deux pans devant, deux pointes dans le dos
def pans():
    b, Sx, x, y, z = grille((-.42, -.38, .34), (.42, .38, 1.19), .0040); a = np.arctan2(x, -y/AS); aa = np.abs(a); rho = np.hypot(x, y/AS); r = rv(z)+plis(z, a)*.55+.0165+.010*np.clip((.8-z)/.4, 0, 1)+.0035*np.cos(aa*17+z*5)
    la = np.interp(z, [.3, .8, 1.15], [.34, .47, .60]); mi = np.interp(z, [.3, .8, 1.15], [.50, .60, .72]); dv = np.maximum((np.abs(aa-mi)-la*.5)*r, (.40+.42*np.abs(aa-mi)-z)*.8)   # devant
    bas = np.where(a > 0, .47+.62*np.abs(aa-2.50), .60+.62*np.abs(aa-2.35)); de = np.maximum((1.72-aa)*r, (np.minimum(bas, .92)-z)*.8); d = imax(np.abs(rho-r)*.84-.0058, np.minimum(dv, de), .005); b.D[Sx] = np.maximum(d, z-1.17).astype('f4'); b.fin('galons')
pans()
# ---- le châle sur les épaules
RC = lambda z, a: np.interp(z, [.76, .84, .92, 1.0, 1.06, 1.11, 1.15, 1.19], [.312, .306, .296, .276, .250, .212, .165, .115]); bord = lambda a: .800+.115*np.cos(np.abs(np.abs(a)-1.75)*0)*0+.20*np.clip((1.45-np.abs(a))/.9, 0, 1)**1.5+.07*np.clip((np.abs(a)-1.9)/1.2, 0, 1)
AC = lambda z: np.interp(z, [.8, 1.05, 1.19], [.62, .70, .86])
b, Sx, x, y, z = grille((-.36, -.27, .76), (.36, .27, 1.23), .0040); As = AC(z); yy = (y-.012)/As; a = np.arctan2(x, -yy); rho = np.hypot(x, yy); aa = np.abs(a); r = RC(z, a)+.0060*np.sin(a*9+z*16)*np.clip((1.12-z)/.2, 0, 1); d = np.abs(rho-r)*.78-.0068; ov = (.62+.10*np.clip((1.1-z)/.25, 0, 1)-aa)*rho; d = imax(d, np.maximum(np.maximum((bord(a)-z)*.8, z-1.20), ov), .006); b.D[Sx] = d.astype('f4'); b.fin('pelerine')
# ---- l'écharpe roulée au cou
b = B((-.26, -.26, 1.06), (.26, .26, 1.36), .0036)
for (R_, z_, e, ti, ph) in ((.160, 1.150, .044, .022, 0), (.150, 1.200, .042, -.020, 1.2), (.140, 1.246, .036, .014, 2.4)):
    pt = lambda t: (R_*S(t), .016-R_*.95*C(t), z_+ti*C(t+ph)+.006*S(3*t+ph)); L = [pt(t) for t in np.linspace(0, 2*pi, 60)]; [b.cone(p, q, e*(1+.07*S(i*.5)), e*(1+.07*S(i*.5+.5)), .003, (1, 1, .82), dep=lambda x, y, z, t: .0024*np.sin(np.arctan2(x, -y)*5+z*230)) for i, (p, q) in enumerate(zip(L[:-1], L[1:]))]
b.fin('echarpe')
# ---- les manches bouffantes
for q, nm in ((-1, 'D'), (1, 'G')):
    lo, hi = sorted((q*.07, q*.36)); b = B((lo, -.15, .63), (hi, .15, 1.16), .0036); b.chaine([(q*.122, .008, 1.075, .050), (q*.165, .01, 1.02, .055), (q*.193, .012, .9, .056), (q*.207, .007, .79, .061), (q*.2135, .003, .735, .056), (q*.2155, .001, .705, .040)], .03, dep=lambda x, y, z, t: .0045*pli(z*44+y*20+x*q*10)*np.exp(-((z-.88)/.07)**2)+.0028*np.sin(np.arctan2(y, x-q*.211)*15)*np.exp(-((z-.725)/.035)**2)); b.fin('manche'+nm)
    b = B((lo, -.12, .62), (hi, .12, .76), .0028); tube(b, [(q*.2145, .002, .716, .0405), (q*.2170, .0, .672, .0395)], .0048, .003); b.boule((q*.257, .004, .695), (.004, .0068, .0068), .001); b.fin('poignet'+nm)
P['chemise'] = P.pop('boutons'); os.makedirs('comtesse', exist_ok=True); np.savez_compressed('comtesse/meches.npz', Q=np.array(ME_), S=np.array(SO_)); np.savez_compressed('comtesse/pieces.npz', **{k+'_'+c_: v[i] for k, v in P.items() for i, c_ in enumerate('VF')}); print('SCULPTE', list(P))
