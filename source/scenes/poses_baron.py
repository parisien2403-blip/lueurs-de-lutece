RG['bmax'] = 178; RG['amax'] = 95
BGARDE = dict(DEBOUT, hG=12, gG=12, hD=-8, gD=10, plat=1., eD=4, eG=4, pen=3, lt=6, tete=-6)
BTOUCHE = dict(BGARDE, libre=.6, hG=-6, gG=18, hD=-26, gD=16, pen=-16, dos=-14, cou=-26, lt=-20, tete=14, bD=52, fD=50, aD=40, bG=44, fG=60, aG=26)
BVOLE = dict(BGARDE, libre=1., hG=30, gG=36, hD=-10, gD=60, pen=-26, dos=-20, cou=-20, lt=-10, bD=70, fD=30, aD=58, bG=62, fG=30, aG=50)
BGENOU = dict(BAS, libre=1., pen=26, dos=14, cou=2, bG=52, fG=42, aG=16); BGENOU = main_vers(BGENOU, 'D', genou(BGENOU, 'D')+np.array([0, .04, .05]), 'bfar'); BGENOU.pop('ecart')
BTETE = dict(BGARDE, libre=1., pen=14, dos=16, cou=-14, hG=16, gG=26, hD=2, gD=24); BTETE = main_vers(main_vers(BTETE, 'D', (-.15, -.10, 1.38), 'bfar'), 'G', (.15, -.10, 1.38), 'bfar'); BTETE.pop('ecart')
