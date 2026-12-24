RG['bmax'] = 178; RG['amax'] = 95
BGARDE = dict(DEBOUT, hG=12, gG=12, hD=-8, gD=10, plat=1., eD=4, eG=4, pen=3, lt=6, tete=-6)
BTOUCHE = dict(BGARDE, libre=.6, hG=-6, gG=18, hD=-26, gD=16, pen=-16, dos=-14, cou=-26, lt=-20, tete=14, bD=52, fD=50, aD=40, bG=44, fG=60, aG=26)
BVOLE = dict(BGARDE, libre=1., hG=30, gG=36, hD=-10, gD=60, pen=-26, dos=-20, cou=-20, lt=-10, bD=70, fD=30, aD=58, bG=62, fG=30, aG=50)
BGENOU = dict(BAS, libre=1., pen=26, dos=14, cou=2, bG=52, fG=42, aG=16); BGENOU = main_vers(BGENOU, 'D', genou(BGENOU, 'D')+np.array([0, .04, .05]), 'bfar'); BGENOU.pop('ecart')
BTETE = dict(BGARDE, libre=1., pen=14, dos=16, cou=-14, hG=16, gG=26, hD=2, gD=24); BTETE = main_vers(main_vers(BTETE, 'D', (-.15, -.10, 1.38), 'bfar'), 'G', (.15, -.10, 1.38), 'bfar'); BTETE.pop('ecart')
# coup de canne, ordre donné à la machine
BC1 = dict(BGARDE, libre=1., hG=20, gG=18, hD=4, gD=34, pen=-10, dos=-6, lt=34, lb=12, tete=-26, bG=-40, fG=70, aG=30, bD=52, fD=50, aD=14, cou=0, cinc=-40)
BC2 = dict(BGARDE, libre=1., hG=20, gG=14, hD=6, gD=40, pen=-12, dos=-8, lt=40, lb=16, tete=-30, bG=128, fG=62, aG=16, bD=60, fD=40, aD=16, cou=2, cinc=208)
BC3 = dict(BGARDE, libre=1., hG=48, gG=40, hD=-34, gD=12, pen=20, dos=12, lt=-36, lb=-18, tete=26, bG=74, fG=8, aG=6, bD=-30, fD=40, aD=30, cou=4, cinc=98)
BC4 = dict(BC3, bG=44, fG=6, pen=26, dos=16, cinc=62)
BM1 = dict(BGARDE, libre=.3, pen=-6, dos=-6, bD=120, fD=60, aD=30, tete=10, cou=-6, lt=-20)
BM2 = dict(BGARDE, libre=.3, hG=20, gG=18, hD=-14, gD=8, pen=8, dos=2, bD=88, fD=4, aD=6, tete=-14, cou=4, lt=30)
