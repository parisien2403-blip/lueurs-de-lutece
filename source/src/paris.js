// Paris, une seule fois pour toutes : la même géographie sert au plan ET à la marche.
// Règle : dans tous les décors, le haut de l'image est le nord. On sort à droite, on va vers l'est ; à gauche, l'ouest ; en bas, le sud ; au fond, le nord.
// la place de chaque quartier sur le plan (1600 × 1160), relevée sur les vraies coordonnées de Paris ; Montmartre et la Cité sont un peu agrandis pour rester lisibles
export const PT = {
  arc: [118, 436], champ: [215, 815], opera: [640, 446], avenue: [655, 548], rivoli: [648, 636], louvre: [655, 724],
  pigalle: [590, 262], lepic: [712, 218], butte: [722, 104], tertre: [842, 122], sacre: [962, 74], gare_n_f: [1000, 290],
  quais: [700, 888], pont: [800, 838], berges: [815, 938], parvis: [912, 842], marais: [1010, 660], vosges: [1100, 762], lachaise: [1470, 700],
  gare_sl_f: [480, 1050], salpe_f: [1100, 1080],
};
// chemin : [quartier, quartier, nom de la rue, points de passage sur le plan]
export const CHEMINS = [
  ['arc', 'rivoli', 'Avenue des Champs-Élysées', [[330, 520], [500, 600]]],
  ['arc', 'champ', 'Pont d’Iéna', [[108, 600]]],
  ['champ', 'gare_sl_f', 'Boulevard de Vaugirard', [[300, 965]]],
  ['quais', 'gare_sl_f', 'Rue de Rennes', [[600, 960]]],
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
  ['lepic', 'tertre', 'Rue Norvins', [[800, 196]]],
  ['butte', 'tertre', 'Escalier de la Butte', []],
  ['tertre', 'sacre', 'Rue Azaïs', []],
  ['pont', 'parvis', 'Quai des Orfèvres', []],
  ['pont', 'berges', 'Escalier de la Seine', []],
  ['parvis', 'vosges', 'Pont d’Arcole', []],
  ['parvis', 'salpe_f', 'Boulevard de l’Hôpital', [[985, 960]]],
  ['vosges', 'marais', 'Rue des Francs-Bourgeois', []],
  ['vosges', 'lachaise', 'Rue de la Roquette', [[1290, 745]]],
  ['gare_sl_f', 'salpe_f', 'Boulevard de Port-Royal', [[780, 1092]]],
];
export const rueEntre = (a, b) => (CHEMINS.find(c => c[0] === a && c[1] === b || c[0] === b && c[1] === a) || [])[2] || '';
// les sorties de chaque décor : vers, côté (O ouest = gauche, E est = droite, S sud = bas, N nord = fond), puis la place exacte de la lueur [x, y] quand le bord ne convient pas
export const SORTIES = {
  arc: [['rivoli', 'E', [10.8, -6.2]], ['champ', 'S']],
  champ: [['arc', 'N'], ['gare_sl_f', 'S']],
  rivoli: [['arc', 'O'], ['marais', 'E'], ['avenue', 'N'], ['louvre', 'S']],
  louvre: [['rivoli', 'N', [-8.2, 7.2]], ['quais', 'S', [0, -8.8]]],
  avenue: [['opera', 'N'], ['rivoli', 'S']],
  opera: [['pigalle', 'N', [-11, 6.4]], ['gare_n_f', 'E', [12.4, -6]], ['avenue', 'S']],
  pigalle: [['opera', 'S', [-3, -4.2]], ['lepic', 'E', [13, -1.4]]],
  lepic: [['pigalle', 'O', [-12.4, 1.2]], ['tertre', 'E', [18.4, -.6]], ['butte', 'N']],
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
  gare_sl_f: [['champ', 'O', [-17, 2.6]], ['quais', 'E', [17, 2.6]], ['salpe_f', 'S', [3.2, -11.8]]],
  gare_n_f: [['opera', 'O', [-12, -6.6]]],
  salpe_f: [['parvis', 'O', [-19.5, -5]], ['gare_sl_f', 'S', [3.2, -11.8]]],
};
export const VERS = { O: [-1, 0], E: [1, 0], S: [0, -1], N: [0, 1] };
