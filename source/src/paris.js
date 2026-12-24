// Paris, une seule fois pour toutes : la même géographie sert au plan ET à la marche.
// Règle : dans tous les décors, le haut de l'image est le nord. On sort à droite, on va vers l'est ; à gauche, l'ouest ; en bas, le sud ; au fond, le nord.
// la place de chaque quartier sur le plan (1600 × 1160), relevée sur les vraies coordonnées de Paris ; Montmartre et la Cité sont un peu agrandis pour rester lisibles
export const PT = {
  arc: [118, 436], elysees: [255, 532], concorde: [400, 630], champ: [215, 815], opera: [640, 446], avenue: [655, 548], rivoli: [648, 636], louvre: [655, 724],
  pigalle: [512, 298], lepic: [648, 262], butte: [705, 192], tertre: [772, 120], sacre: [850, 50], gare_n_f: [1000, 290],
  quais: [785, 872], pont: [884, 826], berges: [985, 935], parvis: [980, 846], marais: [1010, 660], vosges: [1088, 736], lachaise: [1470, 700],
  gare_sl_f: [535, 1090], salpe_f: [1172, 1066],
};
// chemin : [quartier, quartier, nom de la rue, points de passage sur le plan]
export const CHEMINS = [
  ['arc', 'elysees', 'Avenue des Champs-Élysées', []],
  ['elysees', 'concorde', 'Avenue des Champs-Élysées', []],
  ['concorde', 'rivoli', 'Rue de Rivoli', [[520, 640]]],
  ['arc', 'champ', 'Pont d’Iéna', [[108, 600]]],
  ['champ', 'gare_sl_f', 'Boulevard de Vaugirard', [[330, 1000]]],
  ['quais', 'gare_sl_f', 'Rue de Rennes', [[670, 972]]],
  ['louvre', 'quais', 'Pont des Arts', []],
  ['quais', 'pont', 'Quai de Conti', []],
  ['louvre', 'rivoli', 'Guichet de Rohan', []],
  ['rivoli', 'avenue', 'Place du Palais-Royal', []],
  ['rivoli', 'marais', 'Rue de Rivoli', [[820, 672]]],
  ['avenue', 'opera', 'Avenue de l’Opéra', []],
  ['opera', 'pigalle', 'Rue Blanche', []],
  ['opera', 'gare_n_f', 'Rue La Fayette', [[820, 385]]],
  ['pigalle', 'lepic', 'Place Blanche', []],
  ['lepic', 'butte', 'Escalier du Moulin', []],
  ['lepic', 'tertre', 'Rue Norvins', [[752, 236]]],
  ['butte', 'tertre', 'Escalier de la Butte', []],
  ['tertre', 'sacre', 'Rue Azaïs', []],
  ['pont', 'parvis', 'Quai des Orfèvres', []],
  ['pont', 'berges', 'Escalier de la Seine', []],
  ['parvis', 'vosges', 'Pont d’Arcole', []],
  ['parvis', 'salpe_f', 'Boulevard de l’Hôpital', [[1064, 960]]],
  ['vosges', 'marais', 'Rue des Francs-Bourgeois', []],
  ['vosges', 'lachaise', 'Rue de la Roquette', [[1290, 734]]],
  ['gare_sl_f', 'salpe_f', 'Boulevard de Port-Royal', [[820, 1112]]],
];
export const rueEntre = (a, b) => (CHEMINS.find(c => c[0] === a && c[1] === b || c[0] === b && c[1] === a) || [])[2] || '';
// les sorties de chaque décor : vers, côté (O ouest = gauche, E est = droite, S sud = bas, N nord = fond), puis la place exacte de la lueur [x, y] quand le bord ne convient pas
export const SORTIES = {
  arc: [["elysees", "E"], ['champ', 'S']],
  elysees: [['arc', 'O', [-47.5, 12.2]], ['concorde', 'E', [47.6, 11.9]]],
  concorde: [['elysees', 'O'], ['rivoli', 'E']],
  champ: [['arc', 'N'], ['gare_sl_f', 'S']],
  rivoli: [['concorde', 'O'], ['marais', 'E'], ['avenue', 'N'], ['louvre', 'S']],
  louvre: [['rivoli', 'N', [-7.85, 11.2]], ['quais', 'S', [0, -8.8]]],
  avenue: [['opera', 'N'], ['rivoli', 'S']],
  opera: [['pigalle', 'O', [-11.2, -7.8]], ['gare_n_f', 'E', [10, -7.8]], ['avenue', 'S']],
  pigalle: [['opera', 'S', [-3, -4.2]], ['lepic', 'E', [11.8, 1]]],
  lepic: [['pigalle', 'O', [-10.8, 1]], ['tertre', 'E', [18.4, -.6]], ['butte', 'N']],
  butte: [['lepic', 'S', [0, -4.4]], ['tertre', 'N']],
  tertre: [['butte', 'O', [-12.4, -3.9]], ['lepic', 'S', [0, -5]], ['sacre', 'N']],
  sacre: [['tertre', 'S', [0, -3.2]]],
  quais: [['louvre', 'O'], ['pont', 'E'], ['gare_sl_f', 'S']],
  pont: [['quais', 'O'], ['parvis', 'E'], ['berges', 'S']],
  berges: [['pont', 'O', [-9.7, -1.9]]],
  parvis: [['pont', 'O'], ['vosges', 'E'], ['salpe_f', 'S']],
  vosges: [['marais', 'O'], ['lachaise', 'E'], ['parvis', 'S']],
  marais: [['rivoli', 'O'], ['vosges', 'E']],
  lachaise: [['vosges', 'O', [-10.6, -8.8]]],
  gare_sl_f: [['champ', 'O', [-17, 2.6]], ['quais', 'E', [19, -4.4]], ['salpe_f', 'E', [19, -9.4]]],
  gare_n_f: [['opera', 'O', [-12, -6.6]]],
  salpe_f: [['parvis', 'O', [-19.4, -2.2]], ['gare_sl_f', 'O', [-19.4, -7.4]]],
};
export const VERS = { O: [-1, 0], E: [1, 0], S: [0, -1], N: [0, 1] };
