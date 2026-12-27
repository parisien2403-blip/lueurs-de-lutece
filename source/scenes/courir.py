import sys, math; sys.path.insert(0,'/home/claude/tous')
import donnees as Q, rig as R
P=Q.rig('griffe','p'); G=Q.rig('chat','p'); pi=math.pi
def per(K,p):
    import numpy as np; x=[k[0] for k in K]; y=[k[1] for k in K]; return float(np.interp(p%1,x+[1+x[0]],y+[y[0]]))
# course : (cuisse, tibia) ; vol au milieu de chaque foulée
CU=[(0,42),(.12,22),(.25,-8),(.36,-34),(.5,-38),(.62,-8),(.76,34),(.88,62)]; GE=[(0,14),(.12,30),(.25,26),(.36,18),(.5,58),(.62,96),(.76,92),(.88,52)]
def court(S,p,k=1.,bond=9):
    f=lambda q:((per(CU,q)*k,per(CU,q)*k-per(GE,q)),(-8 if q%1<.1 or q%1>.9 else 26 if .3<q%1<.7 else 0)); jd,td=f(p); jg,tg=f(p+.5); c=math.cos(2*pi*p); b=46; b1,b2=2-b*c,2+b*c
    return S.pose(jd,jg,td,tg,b1,b1+62+18*(-c),b2,b2+62+18*c,tronc=15,tete=-7,pan=-6+4*math.sin(4*pi*p),q=24+10*math.sin(4*pi*p),gst=False)
def saute(S,t):
    """t 0 -> 1 : appel, vol, réception"""
    import numpy as np; g=lambda K:float(np.interp(t,[k[0] for k in K],[k[1] for k in K]))
    return S.pose((g([(0,30),(.3,62),(.7,58),(1,46)]),g([(0,-30),(.3,16),(.7,38),(1,18)])),(g([(0,-10),(.3,-46),(.7,-20),(1,10)]),g([(0,-30),(.3,-88),(.7,-70),(1,-40)])),0,24,g([(0,-40),(.3,96),(.7,120),(1,40)]),g([(0,0),(.3,120),(.7,150),(1,80)]),g([(0,-50),(.3,70),(.7,100),(1,20)]),g([(0,-10),(.3,90),(.7,130),(1,60)]),tronc=g([(0,20),(.5,14),(1,22)]),tete=-8,q=g([(0,-20),(.5,34),(1,10)]),gst=False)
if __name__=='__main__':
    R.planche([court(P,i/8) for i in range(8)]+[saute(P,t) for t in (0,.4,.8)]+[court(G,i/4) for i in range(4)],'/tmp/tg.jpg',5,400)
