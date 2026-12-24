# Caramel, le chaton roux : la tête de Gavroche, un petit corps à quatre pattes ; minou (debout) et minou_a (assis)
import sys, os, numpy as np, math; import gav_sculpt as g; from gav_sculpt import *
NOM = sys.argv[1]; AS_ = NOM == 'minou_a'; P.clear(); tete(); P.pop('casquette'); P.pop('crocs'); YT = -.13 if not AS_ else -.06; ZT = -.10 if not AS_ else -.03
b = B((-.26, -.26, .02), (.26, .62, .72), .005)
if not AS_:
    b.boule((0, .0, .37), (.135, .135, .15), .02); b.boule((0, .17, .355), (.128, .2, .128), .08); b.boule((0, .34, .365), (.135, .135, .14), .06); b.cone((0, -.02, .42), (0, -.09, .56), .115, .1, .05); b.fin('corps')
    for i, (q, y) in enumerate(((-1, -.02), (1, -.02), (-1, .36), (1, .36))):
        b = B((min(0, q*.22), y-.18, -.004), (max(0, q*.22), y+.2, .46), .0042); ar = y > .1
        if ar: b.chaine([(q*.085, y+.0, .37, .085), (q*.095, y-.005, .25, .072), (q*.095, y+.035, .15, .05), (q*.095, y+.03, .07, .044)], .03)
        else: b.chaine([(q*.08, y, .36, .07), (q*.088, y+.004, .24, .055), (q*.09, y+.004, .13, .047), (q*.09, y, .06, .045)], .03)
        yb = y+(.03 if ar else 0); b.boule((q*.09, yb-.03, .038), (.054, .068, .042), .025); [b.boule((q*.09+u*.027, yb-.082+abs(u)*.008, .033), (.019, .026, .027), .007) for u in (-1, 0, 1)]; b.D = np.maximum(b.D, -b.X[2][None, None, :]).astype('f4'); b.fin(f'jambe{i}')
    Q = [(0, .44, .40, .04), (.0, .53, .42, .037), (.01, .60, .50, .036), (.03, .62, .60, .035), (.05, .60, .69, .034), (.07, .56, .76, .031)]; b = B((-.12, .36, .3), (.18, .72, .86), .005)
else:
    b.boule((0, .20, .16), (.17, .17, .16), .02); b.cone((0, .15, .22), (0, .02, .42), .15, .118, .08); b.boule((0, -.01, .36), (.125, .115, .14), .05); b.cone((0, .0, .44), (0, -.02, .60), .115, .1, .05); b.D = np.maximum(b.D, -b.X[2][None, None, :]); b.fin('corps')
    for i, q in enumerate((-1, 1)):
        b = B((min(0, q*.24), -.2, -.004), (max(0, q*.24), .1, .40), .0042); b.chaine([(q*.075, -.03, .33, .062), (q*.078, -.055, .2, .05), (q*.078, -.065, .06, .044)], .03); b.boule((q*.078, -.095, .038), (.052, .062, .041), .02); [b.boule((q*.078+u*.026, -.143+abs(u)*.008, .033), (.018, .025, .026), .007) for u in (-1, 0, 1)]; b.D = np.maximum(b.D, -b.X[2][None, None, :]).astype('f4'); b.fin(f'jambe{i}')
        b = B((min(0, q*.3), -.16, -.004), (max(0, q*.3), .36, .3), .0042); b.boule((q*.135, .16, .125), (.08, .135, .125), .01); b.boule((q*.165, .0, .036), (.05, .11, .04), .035); [b.boule((q*.165+u*.026, -.095+abs(u)*.008, .032), (.018, .025, .026), .007) for u in (-1, 0, 1)]; b.D = np.maximum(b.D, -b.X[2][None, None, :]).astype('f4'); b.fin(f'jambe{i+2}')
    Q = [(.06, .33, .07, .04), (.16, .36, .048, .038), (.25, .31, .044, .037), (.29, .22, .043, .036), (.285, .13, .043, .035), (.25, .06, .042, .031)]; b = B((-.04, -.02, -.01), (.38, .46, .2), .005)
T = np.linspace(0, 5, 34); QQ = np.array([[float(np.interp(t, range(6), [k[i] for k in Q])) for i in range(4)] for t in T])
for _ in range(4): QQ[1:-1] = (QQ[:-2]+2*QQ[1:-1]+QQ[2:])/4
b.chaine([tuple(q) for q in QQ], .012); b.fin('queue'); np.save(f'/tmp/axe_{NOM}.npy', QQ[:, :3])
cy, cz = (-.085, .535) if not AS_ else (-.02, .575); b = B((-.17, cy-.17, cz-.07), (.18, cy+.17, cz+.07), .0032); Sx, (x, y, z) = b.sub((-.17, cy-.17, cz-.07), (.18, cy+.17, cz+.07)); zz = z-cz-.35*(y-cy)*(1 if AS_ else 1.1); b.D[Sx] = imax(np.abs(np.hypot(x, y-cy)-.131)-.0085, np.abs(zz)-.0135, .004).astype('f4'); b.fin('collier')
b = B((-.05, cy-.2, cz-.12), (.05, cy-.08, cz-.02), .0026); c = (0, cy-.150, cz-.068); b.boule(c, (.027, .025, .027), .001, dep=lambda x, y, z: .0025*np.exp(-((z-c[2])/.003)**2)); b.boule((0, c[1]-.024, c[2]-.012), (.003, .008, .012), .002, True); b.fin('grelot')
os.makedirs(NOM, exist_ok=True); np.savez_compressed(f'{NOM}/pieces.npz', **{k_+'_'+c_: v[i] for k_, v in P.items() for i, c_ in enumerate('VF')}); np.save(f'{NOM}/axe.npy', QQ[:, :3]); np.save(f'{NOM}/tete.npy', np.array([YT, ZT])); print('SCULPTE', NOM)
