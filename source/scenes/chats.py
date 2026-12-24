# les chats de Paris, d'après les dessins de Germain : pelage, yeux, habits
# robe : (motif, couleur, blanc ou 2e couleur) ; yeux (sombre, clair) ; chapeau (forme, couleur) ; haut/bas/manteau : couleurs
CH = dict(
 v7=dict(robe=('bicolore', '#8c8580', '#f4eee4'), yeux=('#b8720f', '#ffd24a'), chapeau=('beret', '#23406e'), chemise='#f1ead9', pantalon='#ece4d2', souliers='#25385c', marin='#23406e', manchettes='#23406e'),
 v19=dict(robe=('tigre', '#e08324', '#fbe3c0'), yeux=('#a8620f', '#f5b52e'), chapeau=('casquette', '#d9a02c'), chemise='#c9b48a', pantalon='#7a4c28', souliers='#7c4320', veste=('#b04a1c', .205, .30), boutons='#6b4526', echarpe='#e0a832', ceinture='#5a3216'),
 v21=dict(robe=('bicolore', '#e0a058', '#fbf3e4'), anneaux='#cf7f34', yeux=('#a8620f', '#f2b22e'), chapeau=('beret', '#5a2e1c'), chemise='#f5ecd8', corselet='#7c4420', jupe=('#f1e6cc', .075, .245), souliers='#8a4c22', bouffant=1),
 v28=dict(robe=('uni', '#f7efe6', '#ffffff'), yeux=('#b0700f', '#f7c23a'), chapeau=('beret', '#6a1830'), chemise='#f7f0e2', veste=('#46271a', .245, .07), col='#f7f1e4', jupe=('#4a2a1b', .085, .235), souliers='#33201a', manchettes='#f7f0e2'),
 v30=dict(robe=('tigre', '#e2861c', '#fbecd4'), yeux=('#a8620f', '#f5b52e'), chapeau=('casquette', '#d9a22c'), chemise='#efe3c8', pantalon='#6e4322', souliers='#7c4320', veste=('#6a3c1e', .215, .62), ceinture='#5a3216', manchettes='#9a6434'),
 v32=dict(robe=('bicolore', '#ecc07c', '#fbf3e4'), anneaux='#d99a48', yeux=('#3a2412', '#8a5a2c'), chapeau=('beret', '#22502c'), chemise='#f5ecd8', pantalon='#7a4c28', souliers='#7c4320', veste=('#2a5a34', .165, .05), boutons='#3a2618', col='#f7f1e4', manchettes='#f3ead6'),
 v34=dict(robe=('bicolore', '#2b2726', '#f8f2e8'), yeux=('#b8860f', '#ffe04a'), chapeau=('beret', '#4a1c30'), chemise='#f7f0e2', gilet='#2d2826', boutons='#5a4a3c', pantalon='#74421f', souliers='#7c4320', veste=('#e9dfc6', .185, .52), revers=1),
 v36=dict(robe=('uni', '#f7efe6', '#ffffff'), yeux=('#2c1a10', '#6a4426'), chapeau=('beret', '#33263f'), chemise='#f7f0e2', veste=('#7a4a80', .165, .04), boutons='#4a2c50', col='#f7f1e4', jupe=('#372a42', .125, .215), souliers='#6e3a1c', collant='#f3e9da'),
 v42=dict(robe=('tache', '#f7f0e6', '#5c524c'), yeux=('#b8720f', '#ffcf46'), chapeau=('casquette', '#2a282a'), chemise='#f1ead9', pantalon='#272c38', souliers='#7c4320', veste=('#efe7d4', .175, .03), lisere='#262426', ceinture='#262426', manchettes='#262426', colmao='#262426'),
 v43=dict(robe=('uni', '#fbf6ee', '#ffffff'), yeux=('#2c1a10', '#6a4426'), chapeau=('casquette', '#2a282a'), chemise='#f7f0e2', pantalon='#43291c', souliers='#7c4320', veste=('#2c2a2b', .21, .45), col='#f7f1e4'),
 v44=dict(robe=('uni', '#66738c', '#7f8ca6'), yeux=('#b8860f', '#ffd83e'), chapeau=('beret', '#6e1c2c'), chemise='#8a5a30', pantalon='#6e3e1e', souliers='#7c4320', veste=('#efe5cc', .185, .07), lisere='#262426', manchettes='#262426', colmao='#262426'),
 v45=dict(robe=('bicolore', '#a4581f', '#fbf4e8'), anneaux='#a4581f', yeux=('#b8860f', '#ffd23e'), chapeau=('casquette', '#1f6466', '#8a5230'), chemise='#eadfc6', pantalon='#7a4a26', souliers='#7c4320', veste=('#1f6466', .165, .36), lisere='#7a4424', col='#7a4424', manchettes='#7a4424', ceinture='#5a3216'),
 v46=dict(robe=('uni', '#fbf7f0', '#ffffff'), yeux=('#1c7a72', '#7fe0cc'), chapeau=('casquette', '#1f4a34'), chemise='#f7f2e8', gilet='#2a2829', boutons='#5a5552', pantalon='#272c38', souliers='#7c4320', veste=('#f3efe6', .17, .56), revers=1),
 v56=dict(robe=('uni', '#efe4d2', '#fbf6ec'), yeux=('#a8620f', '#f2b22e'), chapeau=('casquette', '#3e302a'), chemise='#efe6d2', pantalon='#7a4824', souliers='#7c4320', veste=('#332a28', .215, .62), sansmanches=1, ceinture='#e4d8be', lacet='#8a4c22'),
 chatte=dict(robe=('oeil', '#f8f1ea', '#2f2826'), yeux=('#5f7a1c', '#c8dc50'), chapeau=None, chemise='#f7efe4', robe_=('#9c1a1a', '#f3e8d6'), jupe=('#9c1a1a', .05, .235), souliers='#33201a', col='#f7f1e4', noeud='#9c1a1a'),
 pecheurChat=dict(robe=('tigre', '#e08a2a', '#f6d8a8'), yeux=('#4f6a1c', '#a8c848'), chapeau=('canotier', '#d9b468', '#6e6a34'), chemise='#f3ead8', marin_='#2c2624', pantalon='#46648a', souliers='#eee3cc', bottes=1, ceinture='#7c4420'),
 herboriste=dict(robe=('uni', '#a39a98', '#c0b8b4'), yeux=('#4f7a1c', '#a8d048'), chapeau=None, chemise='#33243a', jupe=('#33243a', .05, .25), corsage='#33243a', ceinture='#a86a8c', chale='#8a3a8e', souliers='#2c1c2c', lunettes=1),
)
for n_ in ('minou', 'minou_a'): CH[n_] = dict(robe=('tigre', '#e2943a', '#fbeed8'), yeux=('#3f7a1c', '#9ad040'), chapeau=None, souliers='#333333', chemise='#ffffff', pantalon='#333333', quatre=1)
CH['voleur'] = dict(esp='renard', robe=('renard', '#cf6a26', '#fbf1e2'), yeux=('#4a2810', '#a8662c'), chapeau=('casquette', '#26345c'), chemise='#f3ecdd', mariniere='#26305a', pantalon='#5e3a22', souliers='#6e3416', manchettes='#26305a', masque='#1c1a1c', truffe='#1c1715')
CH['detective'] = dict(esp='chien', robe=('truffe', '#c87a2e', '#f6e8d2'), yeux=('#3a2010', '#7a4a22'), chapeau=None, chemise='#efe6d2', gilet='#6a3f22', boutons='#3a2414', pantalon='#a98a58', carreaux=('#8a6c40', '#b89a68', '#5e4526'), souliers='#7a4320', veste=('#b0905c', .175, .50), revers=1, echarpe='#a98a5a', truffe='#2a201c', lorgnon=1, las=1, tete=1.0)
# ------------------------------------------------ renards, chiens et cochons
_R = dict(esp='renard', truffe='#1c1715', yeux=('#4a2810', '#a8662c')); _D = dict(esp='chien', truffe='#1d1715', yeux=('#2e180c', '#6a4022')); _C = dict(esp='cochon', yeux=('#2a160c', '#5a3820'))
R_ = lambda **k: dict(_R, robe=('renard', k.pop('poil', '#d0691f'), '#fbf1e2'), souliers=k.pop('souliers', '#7a4320'), **k); D_ = lambda poil, bl='#f6ecdc', m='uni', **k: dict(_D, robe=(m, poil, bl), souliers=k.pop('souliers', '#7a4320'), **k); C_ = lambda **k: dict(_C, robe=('cochon', '#eda59a', '#f3bcae'), souliers=k.pop('souliers', '#6e3e20'), **k)
BR = '#5a3216'
CH.update(
 v8=R_(chapeau=('beret', '#3a2a24'), chemise='#f7f0e2', veste=('#7a2026', .185, .05), boutons='#3a1a14', col='#f7f1e4', pantalon='#6e4020', sac=1),
 v16=R_(chapeau=('casquette', '#2c5a34'), chemise='#f2e8d2', veste=('#2f5a34', .205, .40), boutons='#d0a040', col='#f7f1e4', manchettes='#6e4826', pantalon='#6e4020', ceinture=BR),
 v24=R_(chapeau=('casquette', '#c65a20'), chemise='#f7f0e2', veste=('#5a2f6e', .20, .45), boutons='#c89a40', pantalon='#6e4020'),
 v37=R_(chapeau=('casquette', '#c65a20'), chemise='#4a6a38', veste=('#6e4a20', .20, .42), lisere='#dcc08a', manchettes='#4a6030', pantalon='#6e4020', ceinture=BR),
 v48=R_(chapeau=('casquette', '#c65a20', '#262426'), chemise='#f1ead9', veste=('#efe7d4', .20, .05), lisere='#262426', manchettes='#262426', colmao='#262426', pantalon='#6e4020'),
 v49=R_(chapeau=('casquette', '#8a2c28'), chemise='#efe6d2', veste=('#e9dfc6', .21, .12), lisere='#262426', manchettes='#262426', colmao='#262426', pantalon='#5e3a20'),
 v55=R_(chapeau=('casquette', '#50603a'), chemise='#d8a838', veste=('#7a4c22', .20, .42), boutons='#4a2a14', pantalon='#6e4020'),
 chien1=D_('#b8682a', chapeau=('beret', '#26457e'), chemise='#efe6d2', veste=('#5a2f7a', .165, .03), lisere='#d0a040', col='#f7f1e4', ceinture=BR, manchettes='#5a2f7a', pantalon='#7a4a22', sac=1),
 chien2=D_('#7f8794', chapeau=('casquette', '#2e3032'), chemise='#d0a02c', veste=('#33603a', .215, .62), sansmanches=1, manchesC='#efe6d2', ceinture=BR, pantalon='#7a4a22', sac=1),
 chien3=D_('#66748e', chapeau=('beret', '#6a1a26'), chemise='#6a1a26', veste=('#6a1a26', .225, .03), boutons='#d0a040', fraise='#f7f1e6', ceinture=BR, manchettes='#f7f1e6', pantalon='#5e1822', souliers='#4a2418', plume='#f4efe6'),
 chien4=D_('#a88a66', '#f6ecdc', 'bicolore', chapeau=('tricorne', '#33261e', '#c89a40'), chemise='#f1e8d2', veste=('#1f6a5c', .165, .45), lisere='#d0a040', ceinture=BR, pantalon='#7a4a22', sac=1, lacet='#8a4c22'),
 chien5=D_('#6e7c96', chapeau=('casquette', '#4a2f5a'), chemise='#d8a838', veste=('#5a3a78', .20, .40), pantalon='#6e4524'),
 chien6=D_('#d8942c', chapeau=('casquette', '#33302e'), chemise='#efe6d2', veste=('#4a2c1a', .20, .45), pantalon='#6e4a28', lacet='#8a4c22'),
 v9=D_('#2b2624', chapeau=('beret', '#262426'), chemise='#efe6d2', veste=('#2f6a34', .17, .03), lisere='#e6dcc6', fourrure='#e6dcc6', manchettes='#e6dcc6', pantalon='#272c38', souliers='#1f1a18'),
 v10=D_('#5a3018', chapeau=('casquette', '#33302e'), chemise='#efe6d2', veste=('#6a3f22', .19, .40), boutons='#3a2414', pantalon='#6a6250', col='#efe6d2'),
 v11=D_('#d89a3c', chapeau=('beret', '#8a2048'), chemise='#d0a040', veste=('#5a1f4a', .165, .04), echarpe='#d8a838', pantalon='#7a4a22'),
 v13=D_('#4e2816', chapeau=('beret', '#8a2030'), chemise='#f1ead9', veste=('#4a2870', .17, .40), colmao='#4a2870', ceinture=BR, pantalon='#6e4020'),
 v14=D_('#dca650', chapeau=('tricorne', '#2c5a40', '#d0a040'), chemise='#6a4426', veste=('#1f5a6e', .165, .40), lisere='#d0a040', manchettes='#7a4a26', ceinture=BR, pantalon='#5e3a20', souliers='#4a2c1a'),
 v15=D_('#2a2624', chapeau=('beret', '#b8782c'), chemise='#efe6d2', ceinture=BR, pantalon='#7a4a22', sac=1, lacet='#8a4c22'),
 v17=D_('#dca24a', chapeau=('casquette', '#e6dcc4'), chemise='#efe6d2', veste=('#e6dabc', .185, .04), lisere='#6e4826', manchettes='#6e4826', colmao='#e6dabc', pantalon='#7a4a22'),
 v18=D_('#a85a28', chapeau=('beret', '#4a3022'), chemise='#f1ead9', veste=('#2c2824', .215, .62), sansmanches=1, ceinture=BR, pantalon='#7a4a22'),
 v20=D_('#8a5228', '#f6e6c4', 'bicolore', chapeau=('tricorne', '#7a1c24', '#d0a040'), chemise='#f1ead9', veste=('#7a4a26', .185, .25), boutons='#d0a040', col='#f7f1e4', pantalon='#6a1f24', souliers='#2a1f1a', sac=1),
 v22=D_('#d0964a', '#fbf3e4', 'bicolore', chapeau=('beret', '#33261f'), chemise='#f1ead9', manchesC='#a83a24', echarpe='#a8362a', ceinture='#a8362a', pantalon='#6e4020', sac=1),
 v23=D_('#24201f', '#f8f2e8', 'bicolore', chapeau=('casquette', '#2a282a'), chemise='#f1ead9', veste=('#24211f', .215, .60), sansmanches=1, ceinture=BR, pantalon='#33261e', souliers='#5a3018', sac=1),
 v26=D_('#24201f', chapeau=('tricorne', '#262228', '#c89a40'), chemise='#3a2050', veste=('#46246a', .165, .04), lisere='#d0a040', colmao='#d0a040', manchettes='#46246a', pantalon='#262a34', souliers='#1f1a18'),
 v27=D_('#8c8c8c', chapeau=('beret', '#2c5a34'), chemise='#f1ead9', veste=('#2f5a34', .175, .04), boutons='#5a3a20', col='#f7f1e4', pantalon='#6e4020', sac=1),
 v31=D_('#3a3634', '#f8f2e8', 'bicolore', chapeau=('beret', '#33703a'), chemise='#1f5a6e', veste=('#1f5a6e', .175, .03), lisere='#d0a040', colmao='#d0a040', ceinture=BR, manchettes='#1f5a6e', pantalon='#4a3a2c'),
 v33=D_('#46241a', chapeau=('casquette', '#2a2a30'), chemise='#f1ead9', veste=('#6e4426', .17, .04), boutons='#3a2414', col='#f7f1e4', pantalon='#4a3a2c', souliers='#5a3018'),
 v38=D_('#dcae5a', '#fbf1dc', 'bicolore', chapeau=('casquette', '#4a7030'), chemise='#d8b058', veste=('#6e4622', .165, .42), lisere='#c89a50', ceinture=BR, pantalon='#33383c', lacet='#5a3216'),
 v40=D_('#a4561f', chapeau=('beret', '#8a2424'), chemise='#efe6d2', veste=('#c8942c', .165, .42), col='#6e4826', ceinture=BR, pantalon='#33383c', lacet='#8a4c22'),
 v41=D_('#dcb878', chapeau=('tricorne', '#8a2424', '#d0a040'), chemise='#f1ead9', veste=('#8a2622', .155, .40), lisere='#d0a040', manchettes='#8a2622', ceinture=BR, pantalon='#6e4020', lacet='#8a4c22'),
 v50=D_('#cf8f2c', chapeau=('casquette', '#6e4422'), chemise='#d8bc88', veste=('#4a2c1a', .215, .60), sansmanches=1, pantalon='#7a4a22', lacet='#8a4c22'),
 v51=D_('#24201f', '#f8f2e8', 'bicolore', chapeau=('beret', '#2a2f56'), chemise='#f1ead9', veste=('#5a3480', .20, .04), boutons='#33204a', col='#f7f1e4', pantalon='#272c38'),
 v52=D_('#dc9a34', chapeau=('beret', '#9a2020'), chemise='#d0a040', veste=('#9a221c', .165, .25), col='#d0a040', pantalon='#8a5226'),
 v53=D_('#74747a', chapeau=('tricorne', '#2a2624', '#c89a40'), chemise='#d0a03c', colmao='#2c2a2a', manchettes='#2c2a2a', pantalon='#3a261c', souliers='#1f1a18'),
 v54=D_('#8a857e', '#f5ecdc', 'tachechien', chapeau=('casquette', '#4a7038'), chemise='#efe6d2', veste=('#2f6a3a', .20, .35), boutons='#d0a040', col='#efe6d2', pantalon='#7a4a22', lacet='#8a4c22'),
 v12=C_(chapeau=('beret', '#5a2e1c'), chemise='#f1ead9', veste=('#3a6a34', .205, .38), boutons='#d0a040', col='#f7f1e4', pantalon='#7a4a22', sac=1),
 v25=C_(chapeau=('beret', '#26457e'), chemise='#e9dfc6', manchesC='#26656e', veste=('#e9dfc6', .205, .03), sansmanches=1, boutons='#8a5a30', pantalon='#8a5226'),
 v29=C_(chapeau=('beret', '#7a2048'), chemise='#d88a90', veste=('#7a3a78', .20, .45), ceinture=BR, pantalon='#6e4020'),
 v35=C_(chapeau=('casquette', '#4a6038'), chemise='#8a3a24', veste=('#8e3a24', .19, .03), boutons='#c89a40', col='#f7f1e4', ceinture=BR, pantalon='#6e4020'),
 v39=C_(chapeau=('casquette', '#33302e'), chemise='#8a2422', veste=('#8e2422', .19, .03), boutons='#c89a40', col='#f7f1e4', manchettes='#f1ead9', ceinture=BR, pantalon='#5e3a20'),
 v47=C_(chapeau=('casquette', '#2a4a80'), chemise='#efe6d2', veste=('#3a7036', .175, .35), col='#efe6d2', pantalon='#7a4a22'),
)
CH['agent'] = D_('#d9ae62', '#f3ddb0', chapeau=('kepi', '#24427a', '#d8ac40'), chemise='#24427a', veste=('#24427a', .185, .03), boutons='#d8ac40', croise=1, colmao='#24427a', lisereM='#d8ac40', manchettes='#24427a', epaulettes='#d8ac40', ceinture=BR, pantalon='#24427a', piedsnus=1)
CH['agent']['yeux'] = ('#3a2010', '#7a4a24')
# ------------------------------------------------ les tenues de Gavroche (vendues dans les boutiques), d'après la planche de Germain
_G = dict(gav=1, robe=('bicolore', '#2d2623', '#f6ecdd'), yeux=('#b8620f', '#ffc83c')); G_ = lambda **k: dict(_G, **dict(dict(souliers='#6e3e20'), **k))
CH.update(
 g_aviateur=G_(chapeau=('aviateur', '#5a3220'), chemise='#8a7a58', veste=('#6e3a20', .235, .04), vesteC=1, fourrure='#e6d6b4', manchettes='#e6d6b4', pantalon='#6a5636', gants=None, zip=1, basveste='#4a2a1a'),
 g_safari=G_(chapeau=('colonial', '#c8ac74', '#7a5230'), chemise='#c4a870', veste=('#c4a870', .20, .03), courtes=1, foulard='#5e6236', ceinture=BR, pantalon='#bfa268', boutons='#6a4a26', poches='#b89a62'),
 g_marin=G_(chapeau=('bachi', '#f3efe4', '#24345e'), chemise='#24345e', marin='#24345e', galons='#f3efe4', pantalon='#222f54', souliers='#1c1a1e', manchettes='#24345e', lisereM='#f3efe4'),
 g_froid=G_(chapeau=('bonnet', '#e6dac2'), chemise='#7a4c2a', veste=('#7e4e2a', .165, .03), brandebourgs='#c89a5a', echarpe='#e6dac2', manchettes='#e6dac2', gants='#e0d2b8', pantalon='#2a2f3c', souliers='#6e4426', poches='#74462a'),
 g_mecano=G_(chapeau=('casquette', '#6a4a2c'), lunettesM=1, chemise='#e6dac0', tablier='#6e4020', gants='#5a3018', pantalon='#2c2c32'),
 g_bal=G_(chapeau=('hautforme', '#1c1a1e', '#33262a'), chemise='#f6f1e6', gilet='#efe8d8', boutons='#c8a050', veste=('#1e1c20', .19, .62), revers=1, noeudpap='#f6f1e6', pantalon='#1e1c22', piedsblancs=1),
 g_pluie=G_(chapeau=('suroit', '#e2b010'), chemise='#8a8478', veste=('#e2b010', .165, .03), vernie=1, boutons='#9a7a20', colmao='#e2b010', pantalon='#2c2a2e', souliers='#d8a810', bottes=1, poches='#d8a60c'),
 g_voyageur=G_(chapeau=('fedora', '#7a5a38', '#4a2e1c'), chemise='#efe6d2', veste=('#6a4a2c', .185, .14), revers=1, boutons='#3a2414', col='#6e4e30', sac=1, pantalon='#5e4228'),
 g_artiste=G_(chapeau=('beret', '#38302f'), chemise='#d8c8a4', veste=('#dccba8', .165, .04), taches=1, boutons='#8a8a80', echarpe='#4a3a4a', echarpe2='#7a5a4a', pantalon='#2a2624', piedsblancs=1),
)
