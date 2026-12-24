# le chauffeur de l'automobile : un lièvre inventeur, casque de cuir, lunettes de laiton, cache-poussière, écharpe rouge au vent ; assis, tourné vers -x
import numpy as np, math, sys, os
sys.argv = [sys.argv[0]]; from sculpteur import Bloc
def B(a, b, h=.0065): return Bloc(a, b, h)
# repère : l'assise en (0, 0, 0) ; x vers l'arrière, la tête regarde -x
fur = lambda x, y, z, t=0: .0022*np.sin(x*210+z*90)*np.sin(z*170+y*120)
def tout():
    b = B((-.42, -.36, .5), (.34, .36, 1.32)); 
    b.boule((-.02, 0, .86), (.155, .15, .16), .03, dep=fur); b.boule((-.13, 0, .815), (.105, .088, .08), .06, dep=fur); [b.boule((-.09, q*.085, .79), (.085, .06, .065), .05, dep=fur) for q in (-1, 1)]; b.boule((-.12, 0, .75), (.055, .045, .035), .04)   # tête, museau, joues
    b.cone((.03, 0, .58), (.01, 0, .74), .075, .085, .05)
    for q in (-1, 1): b.boule((-.135, q*.075, .888), .036, .02, True)
    b.maille('au_poil')
    b = B((-.3, -.3, .9), (.66, .3, 1.4))   # les grandes oreilles couchées par le vent
    for q in (-1, 1): b.chaine([(.03, q*.075, .97, .034), (.12, q*.1, 1.06, .054), (.25, q*.12, 1.1, .058), (.38, q*.13, 1.08, .042), (.47, q*.13, 1.04, .01)], .03, (1, .5, 1), dep=fur); 
    b.maille('au_oreilles')
    b = B((-.3, -.3, .9), (.66, .3, 1.4))
    for q in (-1, 1): b.chaine([(.12, q*.127, 1.058, .024), (.25, q*.15, 1.1, .032), (.36, q*.153, 1.08, .016)], .02, (1, .25, 1))
    b.maille('au_rose')
    b = B((-.32, -.12, .74), (-.1, .12, .92), .003); b.boule((-.232, 0, .838), (.02, .03, .02), .01); b.maille('au_nez')
    b = B((-.3, -.2, .8), (0, .2, .96), .003); [b.boule((-.142, q*.078, .887), (.032, .033, .04), .004) for q in (-1, 1)]; b.maille('au_oeil')
    b = B((-.3, -.2, .8), (0, .2, .96), .0025); [b.boule((-.166, q*.093, .887), (.0125, .0185, .023), .002) for q in (-1, 1)]; b.maille('au_pupille')
    b = B((-.32, -.12, .66), (-.1, .12, .84), .003); [b.boule((-.222, q*.0125, .768), (.012, .0115, .026), .003) for q in (-1, 1)]; b.maille('au_dents')
    b = B((-.36, -.24, .74), (-.1, .24, .87), .0035)   # les fières moustaches
    for q in (-1, 1): b.chaine([(-.225, q*.012, .806, .02), (-.215, q*.06, .8, .026), (-.19, q*.115, .795, .02), (-.175, q*.16, .815, .012), (-.18, q*.185, .845, .004)], .012, dep=lambda x, y, z, t: .0016*np.sin(y*420+z*180))
    b.maille('au_moustache')
    b = B((-.26, -.26, .72), (.24, .26, 1.1))   # le casque de cuir et ses rabats
    b.boule((.0, 0, .9), (.176, .172, .165), .01); S, (x, y, z) = b.sub((-.26, -.26, .72), (.24, .26, 1.1)); cut = np.maximum(-(x+.085+.55*(z-.93)*(z > .93)-.3*(.93-z)*(z < .93)), -99); b.D[S] = np.maximum(b.D[S], np.maximum(-.115-x+(.93-z)*.5*(z < .93), .77-z)); b.D[S] = np.maximum(b.D[S], -(np.sqrt((x/.162)**2+(y/.157)**2+((z-.885)/.168)**2)-1)*.15)
    for q in (-1, 1): b.D[S] = np.maximum(b.D[S], -(np.hypot(np.hypot(x-.03, (y-q*.075)), (z-1.03)*.8)-.045))
    b.D[S] += .0022*np.exp(-((y)/.004)**2)*(z > .9); b.maille('au_casque')
    b = B((-.24, -.22, .88), (.24, .22, 1.06), .0034)   # les lunettes relevées sur le front
    for q in (-1, 1):
        P = [(-.133+.03*math.sin(t)*0-.045*math.sin(t)*.35, q*.07+.05*math.cos(t), .978+.046*math.sin(t)+0) for t in np.linspace(0, 2*math.pi, 25)]; [b.cone(p, r, .0125, .0125, .004) for p, r in zip(P[:-1], P[1:])]
    b.cone((-.146, -.022, .982), (-.146, .022, .982), .009, .009, .006); b.maille('au_lunettes')
    b = B((-.24, -.22, .88), (.24, .22, 1.06), .0034); [b.boule((-.13, q*.07, .978), (.014, .043, .04), .003) for q in (-1, 1)]; b.maille('au_verres')
    b = B((-.22, -.22, .86), (.24, .22, 1.06), .0036); L = [(-.02+.176*math.cos(t), .182*math.sin(t), .952+.022*math.cos(t+math.pi)) for t in np.linspace(-2.45, 2.45, 41)]; [b.cone(p, r, .0085, .0085, .004, (1, 1, 1.7)) for p, r in zip(L[:-1], L[1:])]; b.maille('au_sangle')
    # le corps : cache-poussière écru, manches, col, boutons
    pl = lambda x, y, z, t: .004*np.sin(z*34+x*22)+.002*np.sin(z*80+y*30)
    b = B((-.62, -.42, -.12), (.36, .42, .68), .0075); b.chaine([(.03, 0, .04, .2), (.02, 0, .24, .205), (.0, 0, .44, .175), (.0, 0, .54, .11)], .08, (.92, 1.02, 1), pl); b.boule((.0, 0, .06), (.23, .25, .13), .08)
    for q in (-1, 1): b.chaine([(.0, q*.16, .47, .085), (-.12, q*.25, .31, .074), (-.34, q*.17, .27, .06), (-.42, q*.135, .3, .05)], .04, dep=pl); b.cone((-.41, q*.137, .298), (-.435, q*.13, .305), .062, .06, .008); b.chaine([(.0, q*.11, .05, .13), (-.26, q*.13, .06, .115), (-.36, q*.135, -.02, .12)], .05, (1, 1, 1), pl)
    b.maille('au_manteau')
    b = B((-.62, -.3, -.75), (-.2, .3, .1)); [b.chaine([(-.34, q*.13, .02, .085), (-.4, q*.13, -.22, .068), (-.4, q*.13, -.48, .058)], .03, dep=pl) for q in (-1, 1)]; b.maille('au_pantalon')
    b = B((-.68, -.3, -.66), (-.26, .3, -.36), .006); [(b.cone((-.4, q*.13, -.42), (-.4, q*.13, -.53), .068, .066, .02), b.cone((-.4, q*.13, -.57), (-.54, q*.135, -.585), .062, .058, .03, (1, .95, .75))) for q in (-1, 1)]; S, (x, y, z) = b.sub((-.68, -.3, -.66), (-.26, .3, -.36)); b.D[S] = np.maximum(b.D[S], -.622-z); b.maille('au_bottines')
    b = B((-.6, -.28, .2), (-.36, .28, .42), .005)   # les gants de cuir, crispés sur la barre
    for q in (-1, 1): b.boule((-.475, q*.125, .315), (.052, .045, .042), .02); [b.cone((-.5, q*.125+u*.022, .345), (-.522, q*.125+u*.022, .3), .0155, .0145, .008) for u in (-1.4, -.45, .5, 1.4)]; b.cone((-.46, q*.095, .33), (-.505, q*.085, .335), .017, .013, .01)
    b.maille('au_gants')
    b = B((-.2, -.2, .48), (.2, .2, .66), .005); P = [(.005+.125*math.cos(t), .125*math.sin(t), .575+.012*math.cos(t)) for t in np.linspace(0, 2*math.pi, 33)]; [b.cone(p, r, .048, .048, .01, (1, 1, .8), dep=lambda x, y, z, t: .006*np.sin(z*150+np.arctan2(y, x)*6)) for p, r in zip(P[:-1], P[1:])]; b.maille('au_col')
if __name__ == '__main__': tout()
