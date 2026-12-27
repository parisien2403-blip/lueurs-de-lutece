import numpy as np, math, sys; from scipy.signal import butter, sosfilt
from scipy.io import wavfile
SR=44100
bp=lambda x,a,b,o=2: sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
R=np.random.RandomState(4)
class S:
    def __init__(s,T): s.N=int(T*SR); s.o=np.zeros(s.N); s.t=np.arange(s.N)/SR; s.T=T
    def met(s,t0,x,a=1.):
        i=int(t0*SR); m=min(len(x),s.N-i)
        if m>0 and i>=0: s.o[i:i+m]+=x[:m]*a
    def vent(s,a=.12,env=None):
        w=R.randn(s.N); t=s.t; v=bp(w,180,520)*(.5+.5*np.sin(t*.7)**2)+.35*bp(w,500,1100)*(.5+.5*np.sin(t*.45+1)**2); g=np.interp(t,*zip(*env)) if env else np.interp(t,[0,1.2,s.T-1.2,s.T],[0,1,1,0]); s.o+=v/np.abs(v).max()*a*g
    def salle(s,a=.03): w=R.randn(s.N); v=bp(w,90,300); s.o+=v/np.abs(v).max()*a*np.interp(s.t,[0,1,s.T-1,s.T],[0,1,1,0])
    def ecris(s,n): m=np.abs(s.o).max(); o=s.o*(min(1,.8/m)); wavfile.write(f'/tmp/son_{n}.wav',SR,(o*32767).astype('<i2'))
q_=lambda d: np.arange(int(d*SR))/SR
def zinc(f=1.,d=.16): q=q_(d); return bp(R.randn(len(q)),300,2600)*np.exp(-q*60)*.5+sum(np.sin(2*np.pi*k*f*R.uniform(.97,1.03)*q)*np.exp(-q*e)*z for k,e,z in((310,38,.30),(545,45,.22),(1130,60,.12)))
def bois(f=1.,d=.14): q=q_(d); return bp(R.randn(len(q)),120,900)*np.exp(-q*55)*.8+np.sin(2*np.pi*150*f*q)*np.exp(-q*48)*.6
def marbre(d=.1): q=q_(d); return bp(R.randn(len(q)),700,3800)*np.exp(-q*75)*.7
def boum(): q=q_(.5); z=zinc(.7,.3); x=np.sin(2*np.pi*(75*q-30*q*q))*np.exp(-q*11); x[:len(z)]+=.5*z; return x
def souffle(d,a=500,b=2400): q=np.linspace(0,1,int(d*SR)); return bp(R.randn(len(q)),a,b)*np.sin(np.pi*q)**2
def eclat(f=1.): q=q_(1.6); return sum(np.sin(2*np.pi*k*f*q)*np.exp(-q*e)*z for k,e,z in((2093,3,.3),(3136,4,.2),(4186,5,.14),(5274,6,.08)))*np.clip(q*30,0,1)
def papier(d=.4): q=q_(d); return bp(R.randn(len(q)),1800,7000)*(np.interp(R.rand(len(q)),[0,.985,1],[.2,.2,1]))*np.sin(np.pi*q/d)**.7*.6
def faience(): q=q_(.7); return sum(np.sin(2*np.pi*k*q)*np.exp(-q*e)*z for k,e,z in((1280,9,.4),(2710,12,.25),(4030,16,.12)))
def oiseau(): 
    q=q_(.16); f=R.uniform(2600,3900); return np.sin(2*np.pi*(f*q+R.uniform(-3000,5000)*q*q))*np.sin(np.pi*q/.16)**2
def ronron(d): q=q_(d); return bp(R.randn(len(q)),40,220)*(.35+.65*np.clip(np.sin(2*np.pi*24*q),0,1))*np.interp(q%2.4,[0,.3,1.1,1.3,2.1,2.4],[0,1,1,.6,.8,0])
def cloche(f=196.): q=q_(4.5); return sum(np.sin(2*np.pi*f*k*q)*np.exp(-q*e)*z for k,e,z in((1,.8,.5),(2.02,1.2,.3),(2.76,1.7,.25),(4.1,2.6,.14),(5.4,4,.08)))
def pas(s,t0,t1,dt,f,a): 
    x=t0
    while x<t1: s.met(x,f(),a*R.uniform(.8,1.1)); x+=dt*R.uniform(.97,1.03)
def fais(n):
    if n=='toits':
        s=S(31.5); s.vent(.16,[(0,0),(1,.5),(20.3,.5),(21.3,1),(29,1),(31.5,0)])
        for i in range(40):
            x=1.9+i*.202; X=-12+(x-1.9)*5.2
            if X<11 and not -1.9<X<1.4 and x<7: s.met(x,zinc(),.10*np.interp(X,[-12,0,11],[.3,1,.3]))
        a=1.9+10.1/5.2; s.met(a,souffle(.6),.12); s.met(a+.64,boum(),.22); s.met(7.1,souffle(.7),.14); s.met(7.9,boum(),.4); s.met(10.1,eclat(),.12); s.met(14.5,eclat(),.16)
        t4=17.2; jg=t4+7.55/4.6; fg=t4+10.95/4.6; jh=t4+12.3/4.6
        for i in range(30):
            x=t4+i*.228
            if x<jg or fg<x<t4+3.2: s.met(x,zinc(1.1),.17)
            y=t4+i*.32+.1
            if y<jh: s.met(y,zinc(.72,.22),.24)
        s.met(jg,souffle(.6),.16); s.met(fg,boum(),.3); s.met(jh,souffle(.6),.2); f=jh+.45
        for k in range(9): s.met(f+.02+k*.05+R.uniform(0,.04),zinc(R.uniform(1.3,2.4),.09),.35*math.exp(-k*.16))
        s.met(f+.1,boum(),.5); [s.met(f+1.0+k*k*.12,zinc(2.2,.1),.12/(k+1)) for k in range(4)]
        for i in range(6): s.met(23.9+i*.215,zinc(1.05),.2)
        s.met(26.3,zinc(.9,.2),.12)
    if n=='ombre': s=S(15); s.vent(.10); s.met(2.55,souffle(.8),.12); s.met(3.48,zinc(.6,.2),.3); s.met(3.6,zinc(1.6,.1),.1); s.o+=np.pad(ronron(5.6),(int(5.4*SR),0))[:s.N]*.22 if False else 0; s.met(5.5,ronron(5.5),.30); s.met(5.9,eclat(.5),.05); s.met(11.1,souffle(1.0),.16); s.met(1.0,cloche(174),.05)
    if n=='casquette': s=S(11.3); s.vent(.05); [s.met(x,oiseau(),.05) for x in np.sort(R.uniform(.3,10.8,26))]; s.met(4.3,souffle(.9,900,3000),.05); s.met(7.1,souffle(.35),.10); s.met(9.45,souffle(.8),.18); s.met(9.5,zinc(.9),.12)
    if n=='fouille':
        s=S(16); s.salle(.05); pas(s,.3,3.0,.25,bois,.22); s.met(3.2,papier(.5),.35); s.met(3.8,papier(.4),.25); pas(s,4.4,6.4,.25,bois,.22); s.met(8.6,faience(),.10); s.met(11.3,faience(),.07); s.met(12.2,souffle(1.3,250,900),.12); [s.met(x,papier(.05),.18) for x in R.uniform(0,15,40)]
    if n=='photo': s=S(15); s.vent(.05); s.met(7.0,papier(.7),.3); s.met(11,papier(.3),.12); s.met(2.6,cloche(174),.07); s.met(5.2,cloche(174),.05); s.met(12.2,souffle(1.5,220,800),.10)
    if n=='masque': s=S(12); pas(s,1.3,2.4,.3,marbre,.10); s.met(6.4,souffle(.4),.14); pas(s,6.5,8.5,.17,marbre,.2); s.met(7.7,marbre(),.35); s.met(7.82,marbre(),.18); s.met(8.6,souffle(1.),.08)
    if n=='visage': s=S(32.6); s.vent(.15); s.met(14.2,souffle(1.6,300,1500),.12); s.met(22.0,cloche(130),.05)
    if n=='retrouvailles': s=S(12); s.vent(.09); s.met(.8,cloche(174),.06); s.met(3.4,cloche(174),.045); s.met(6.4,ronron(4.4),.22)
    if n=='aube': s=S(16); s.vent(.05); [s.met(x,oiseau(),.06*np.interp(x,[0,16],[.4,1])) for x in np.sort(R.uniform(.5,15.3,60))]; s.met(1.,cloche(196),.05); s.met(4.4,cloche(196),.045); s.met(7.8,cloche(196),.04)
    s.ecris(n)
if __name__=='__main__': [fais(n) for n in 'toits ombre casquette fouille photo masque visage retrouvailles aube'.split()]
