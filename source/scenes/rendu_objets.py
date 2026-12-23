import sys; from objets_t import *
for a in sys.argv[1:]: barque() if a == 'b' else pigeon(int(a))
