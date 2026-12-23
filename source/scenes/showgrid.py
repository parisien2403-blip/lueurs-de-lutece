import json,base64,numpy as np,sys
for n in sys.argv[1:]:
    m=json.load(open(f'out/{n}.json'))['grid']; a=np.frombuffer(base64.b64decode(m['d']),'u1').reshape(m['ny'],m['nx'])
    print(n,m['x0'],m['y0'],m['nx'],m['ny'],int((a>0).sum()))
    for r in a[::-2]: print(''.join(('#' if v<40 else '+' if v<120 else '^') if v else '.' for v in r))
