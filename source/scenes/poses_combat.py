# les poses de combat de Hugo (squelette de hugo_act.py)
RG['bmax'] = 178; RG['amax'] = 95
GARDE = dict(ZERO, hG=26, gG=26, hD=-14, gD=20, eD=5, eG=5, plat=1., pen=7, dos=4, cou=4, bD=34, fD=112, aD=9, pD=1., bG=48, fG=98, aG=6, pG=1., lt=-14, lb=-8, tete=10, rD=-10, rG=-12)
ARME = dict(GARDE, hG=36, gG=20, hD=6, gD=42, pen=-3, dos=0, lt=-46, lb=-20, tete=38, bD=-34, fD=122, aD=16, bG=66, fG=62, aG=2)
FRAPPE = dict(GARDE, hG=52, gG=50, hD=-36, gD=10, oD=24, cD=-24, pen=15, dos=8, cou=12, lt=48, lb=22, tete=-40, bD=84, fD=3, aD=-6, rD=0, bG=-14, fG=118, aG=16)
# --- le lancer de chapeau
OTE = main_vers(dict(DEBOUT, bD=140, fD=95, aD=20, cou=-4, bG=4), 'D', (-.17, -.13, 1.44), 'bfar'); OTE.pop('ecart')
TENIR = main_vers(dict(DEBOUT, bD=140, fD=95, aD=20, cou=-4, bG=4, pD=.62), 'D', (-.206, -.168, 1.452), 'bfar'); TENIR.pop('ecart'); OTE = TENIR
EN_MAIN = dict(DEBOUT, bD=62, fD=78, aD=14, chap=1., lt=-8, tete=6, cou=2, hG=8, gG=10, hD=-4, gD=6, plat=1.)
RECUL = dict(GARDE, hG=38, gG=16, hD=8, gD=46, pen=-7, dos=-4, lt=-58, lb=-26, tete=50, bD=-78, fD=22, aD=34, pD=.5, bG=74, fG=26, aG=6, pG=0., chap=1., cou=2)
LANCE = dict(GARDE, hG=54, gG=50, hD=-38, gD=12, oD=26, cD=-26, pen=17, dos=9, cou=14, lt=44, lb=20, tete=-36, bD=88, fD=6, aD=4, pD=.2, bG=-30, fG=40, aG=24, pG=0., chap=2.)
SUITE = dict(LANCE, bD=66, aD=-12, lt=58, tete=-48, fD=14)
ATTEND = dict(GARDE, bD=98, fD=22, aD=6, pD=0., lt=10, tete=-6, pG=0., bG=10, fG=50, chap=2.)
ATTRAPE = dict(ATTEND, bD=92, fD=44, chap=1., lt=-6, pen=2, pD=.5)
REMET = dict(OTE, chap=.0)
# --- le genou à terre, dos offert
GENOU = dict(BAS, pen=44, dos=20, cou=34, ouv=1.); GENOU = sur_genoux(GENOU); GENOU.pop('ecart', 0)
SURPRIS = dict(DEBOUT)
GARDE_CHAP = GARDE

TOUCHE_H = dict(GARDE, libre=.6, hG=-4, gG=22, hD=-28, gD=18, pen=-13, dos=-12, cou=-22, lt=-24, tete=16, bD=66, fD=60, aD=36, bG=58, fG=64, aG=30)
