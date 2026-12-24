# ce que le Baron porte en plus : haut-de-forme de soie, monocle, redingote galonnée d'or, revers brodés, manchettes de cuir, canne au pommeau d'or
TETE_B = ('peau', 'sourcils', 'cils', 'cheveux', 'barbe', 'chapeau', 'ruban', 'monocle', 'verre', 'filet'); ECH, PIV = .80, np.array([0, .014, 1.262])
surf_r = lambda x, z, e=0.: -(ASP*math.sqrt(max(1e-4, float(RJ(z))**2-x*x))+.0148+e)
def redingote(PO):
    AS2 = ASP+.02; ozb = lambda z: K['ouv']+.14+.1*np.clip((.8-z)/.4, 0, 1)+.16*np.clip((z-.9)/.22, 0, 1); pt = lambda a, z, e=.0065: ((RJ(z)+e)*S(a), -AS2*(RJ(z)+e)*C(a), z)
    b = B((-.3, -.27, .33), (.3, .27, 1.29), .0026); pf = lambda z: .010*np.clip((.78-z)/.4, 0, 1)
    def pt2(a, z, e=.0065): r = RJ(z)+.03*np.clip((.78-z)/.4, 0, 1)**1.2+pf(z)*(pli(a*3+.4, 1.2)*1.5-.55)*np.clip(abs(a)/1.5, .2, 1)+e; return (r*S(a), -AS2*r*C(a), z)
    for q in (-1, 1):
        bande_(b, [pt2(q*(float(ozb(z))+.022), z) for z in np.linspace(.366, .84, 26)], .0034, .002); bande_(b, [pt2(q*a, .366) for a in np.linspace(float(ozb(.366))+.022, 3.06, 40)], .0034, .002); bande_(b, [pt2(q*3.075, z, .0045) for z in np.linspace(.366, .79, 20)], .003, .002)
        L = [(q*x, surf_r(x, z, .001), z) for x, z in PO[:9]]; F_ = [np.array(p) for p in L]; LL = [tuple(F_[i]*(1-t)+F_[i+1]*t) for i in range(len(F_)-1) for t in np.linspace(0, 1, 6)[:-1]]+[L[-1]]; bande_(b, LL, .0036, .002)
        # broderies : volutes d'or sur les revers
        def vol(cx, cz, r0, s, t0=0., n=26, tours=1.35): return [(q*(cx+s*r*C(t0+t)), surf_r(cx+s*r*C(t0+t), cz+r*S(t0+t), .0006), cz+r*S(t0+t)) for u in np.linspace(0, 1, n) for t in [u*tours*2*pi] for r in [r0*(1-u)**.8+.0015]]
        for cx, cz, r0, s, t0 in ((.122, 1.052, .0165, 1, -.4), (.102, 1.028, .0125, -1, 1.2), (.111, 1.0, .014, 1, -1.2), (.094, .975, .0115, -1, .8), (.101, .946, .0115, 1, -1.), (.088, .925, .009, -1, .6), (.125, 1.135, .012, 1, 0.), (.1, 1.155, .011, -1, 1.5)): bande_(b, vol(cx, cz, r0, s, t0), .0021, .0012)
        tige = [(.084, .905), (.089, .93), (.097, .96), (.100, .99), (.110, 1.02), (.114, 1.045), (.128, 1.068)]; bande_(b, [(q*x, surf_r(x, z, .0004), z) for x, z in tige], .0021, .0012)
        bande_(b, [((float(np.interp(z, [1.168, 1.2, 1.236, 1.262], [.122, .099, .086, .081]))+.006)*S(q*a), .016-.98*(float(np.interp(z, [1.168, 1.2, 1.236, 1.262], [.122, .099, .086, .081]))+.006)*C(a), z) for a in np.linspace(.66, pi, 34) for z in [min(1.26, 1.205+(a-.62)/1.5*.057)]], .003, .002)
    b.fin('galons'); b = B((-.2, -.2, .5), (.2, -.05, .95), .0024); [b.boule(pt(q*(float(ozb(z))+.22), z, .0065), (.0098, .0055, .0098), .001) for q in (-1, 1) for z in (.73, .82, .905)]; b.fin('boutons2')
def atours():
    zb = HZ+.082; b = B((-.21, -.23, zb-.06), (.21, .23, zb+.3), .0036); Sx, (x, y, z) = b.sub((-.21, -.23, zb-.06), (.21, .23, zb+.3)); rho = np.hypot(x, (y-.014)/1.09); zc = z-zb; rcb = lambda zc: .1235-.008*np.sin(np.clip(zc/.25, 0, 1)*pi)+.011*np.clip(zc/.25, 0, 1)**2
    d = np.maximum(rho-rcb(zc), np.maximum(-zc-.02, zc-.25)); zr = .044*np.clip(np.abs(x)/.17, 0, 1.2)**2.4-.018*np.clip(np.abs(y-.014)/.19, 0, 1.2)**2; br = np.maximum(np.abs(zc-zr)-.005, rho-.172); hh = np.maximum(.016-np.abs(d-br), 0)/.016; D = np.minimum(d, br)-hh*hh*.004; D = np.minimum(D, np.sqrt((rho-.1725)**2+(zc-zr-.003)**2)-.0078); D = np.maximum(D, -np.maximum(rho-(rcb(zc)-.0135), zc-.07)); b.D[Sx] = np.minimum(b.D[Sx], D.astype('f4')); b.fin('chapeau')
    b = B((-.16, -.17, zb-.01), (.16, .19, zb+.09), .0028); Sx, (x, y, z) = b.sub((-.16, -.17, zb-.01), (.16, .19, zb+.09)); rho = np.hypot(x, (y-.014)/1.09); zc = z-zb; b.D[Sx] = np.minimum(b.D[Sx], (np.maximum(np.abs(rho-rcb(zc)-.0025)-.0042-.0012*np.sin(zc*380+np.arctan2(x, -y)*3), np.abs(zc-.032)-.024)).astype('f4')); a = .95; c = np.array([.129*S(a), .014-1.09*.129*C(a), zb+.032]); t_ = np.array([C(a), S(a), 0]); [b.cone(tuple(c+t_*s*.004), tuple(c+t_*s*.026+[0, 0, .002]), .009, .0155, .004, (1, 1, 1.1)) for s in (-1, 1)]; b.boule(tuple(c), (.009, .009, .012), .003); b.fin('ruban')
    ox, oy = K['OE'][0], K['OE'][1]; C0 = np.array([ox+.003, oy-RO-.013, HZ-.002]); b = B((-.02, -.2, HZ-.26), (.14, -.02, HZ+.05), .0019); bande_(b, [tuple(C0+.031*np.array([C(t), .12*S(t)*0+.22*abs(C(t))*C(t)*.9*(C(t) > 0), S(t)])) for t in np.linspace(0, 2*pi, 41)], .0026, .001); b.boule(tuple(C0+[.0325, .008, -.004]), (.004, .004, .004), .001); b.fin('monocle')
    b = B((-.02, -.2, HZ-.26), (.14, -.02, HZ+.05), .0019); p0, p1 = C0+[.033, .009, -.006], np.array([.066, -.088, HZ-.215]); bande_(b, [tuple(p0*(1-t)+p1*t+np.array([.010, -.012, 0])*S(t*pi)) for t in np.linspace(0, 1, 26)], .0016, .001); b.fin('filet')
    P['verre'] = (np.array([[*C0]]+[[*(C0+.0295*np.array([C(t), 0, S(t)]))] for t in np.linspace(0, 2*pi, 40, endpoint=False)], 'f4'), np.array([[0, 1+i, 1+(i+1) % 40] for i in range(40)], 'i4'))
    # manchettes de cuir galonnées
    for q, nm in ((-1, 'D'), (1, 'G')):
        k = KX; lo, hi = sorted((q*.07, q*.40)); b = B((lo, -.14, .63), (hi, .14, .85), .003); rv = lambda t: (q*(.2045+.0105*t)*k, .0065-.0045*t, .79-.092*t, .0500+.0035*t); tube(b, [rv(0), rv(1)], .0045, .003, 1.05); b.fin('rev'+nm)
        b = B((lo, -.14, .63), (hi, .14, .85), .0022)
        for t in (.02, .97): c = rv(t); bande_(b, [(c[0]+(c[3]+.0048)*C(a), c[1]+1.05*(c[3]+.0048)*S(a), c[2]) for a in np.linspace(0, 2*pi, 41)], .0033, .001)
        for t in (.28, .5, .72): c = rv(t); a = pi/2*0+(.25 if q > 0 else pi-.25); b.boule((c[0]+(c[3]+.006)*C(a), c[1]+(c[3]+.006)*S(a), c[2]), (.0062, .0062, .0062), .001)
        b.fin('gal'+nm)
    # la canne, dans la main gauche : posée à la verticale sous la paume
    X0 = .2205-.2185+.2185*KX; b = B((X0-.03, -.12, -.01), (X0+.03, .1, .82), .0024); bande_(b, [(X0, -.03, .018), (X0, -.03, .3), (X0, -.03, .62)], (.0062, .0075, .0088), .002); b.fin('canne')
    b = B((X0-.04, -.14, -.01), (X0+.04, .1, .8), .0024); bande_(b, [(X0, -.03, z) for z in (.60, .62, .64, .66, .68, .70)], (.0105, .0125, .0095, .0125, .010, .0115), .002); bande_(b, [(X0, .034, .706), (X0, .022, .722), (X0, .0, .7285), (X0, -.03, .724), (X0, -.06, .728), (X0, -.083, .72), (X0, -.094, .702), (X0, -.088, .69)], (.006, .0085, .0105, .0125, .0105, .0095, .0085, .007), .004); b.cone((X0, -.03, .0), (X0, -.03, .034), .0072, .0078, .001); b.fin('pommeau')
    V, F = P['peau']; V = V.copy(); k = np.clip((V[:, 2]-HZ-.07)/.02, 0, 1); r_ = np.hypot(V[:, 0], (V[:, 1]-.014)/1.09); f = np.where(r_ > .1, 1-k*(1-.1/np.maximum(r_, .1)), 1); V[:, 0] *= f; V[:, 1] = .014+(V[:, 1]-.014)*f; P['peau'] = (V, F)
    for n in TETE_B: V, F = P[n]; P[n] = ((PIV+(V-PIV)*ECH).astype('f4'), F)
    for L in (ME, MB, SO):
        for i, q_ in enumerate(L): q_ = np.array(q_); q_[:, :3] = PIV+(q_[:, :3]-PIV)*ECH; (q_.shape[1] > 3) and q_.__setitem__((slice(None), 3), q_[:, 3]*ECH); L[i] = q_
