// le monde des 52 : où est chacun, même quand Hugo n'est pas là ; qui connaît qui ; ce dont chacun se souvient
// une personne qu'Hugo a vue partir quelque part y est vraiment ; une personne dont on lui a dit où elle était y est vraiment
export const NOMS = { quais: 'sur les quais', rivoli: 'rue de Rivoli', louvre: 'au Louvre', avenue: 'avenue de l’Opéra', opera: 'à l’Opéra', arc: 'à l’Arc de Triomphe', champ: 'au Champ-de-Mars', lepic: 'rue Lepic', butte: 'sur la Butte', tertre: 'place du Tertre', sacre: 'au Sacré-Cœur', pont: 'sur le pont', parvis: 'devant Notre-Dame', berges: 'sur les berges', pigalle: 'au Moulin Rose', vosges: 'place des Vosges', marais: 'dans le Marais', gare_sl_f: 'à la gare Montparnasse', gare_n_f: 'à la gare du Nord', salpe_f: 'à la Salpêtrière', hdv_f: 'à l’Hôtel de Ville', bnf_f: 'à la Bibliothèque' };
const METRO = ['marais', 'rivoli', 'opera', 'pigalle', 'lepic', 'parvis', 'vosges', 'champ', 'arc', 'gare_sl_f', 'gare_n_f', 'salpe_f'];
// les coins de chacun : on finit par savoir où les trouver
export const COINS = {
  1: ['rivoli', 'avenue', 'marais'], 2: ['opera', 'rivoli', 'champ'], 3: ['opera', 'avenue', 'pigalle'], 4: ['quais', 'berges', 'pont'], 5: ['vosges', 'quais', 'tertre'], 6: ['parvis', 'marais', 'lepic'], 8: ['lepic', 'butte', 'tertre'], 9: ['avenue', 'pigalle', 'tertre'],
  10: ['rivoli', 'avenue', 'butte'], 11: ['marais', 'avenue', 'rivoli'], 12: ['louvre', 'rivoli', 'parvis'], 13: ['pigalle', 'tertre', 'avenue'], 14: ['louvre', 'vosges', 'quais'], 15: ['opera', 'marais', 'rivoli'], 16: ['avenue', 'opera', 'marais'], 17: ['parvis', 'pont', 'quais'],
  18: ['champ', 'arc', 'gare_sl_f'], 19: ['parvis', 'marais', 'opera'], 20: ['gare_n_f', 'opera', 'gare_sl_f'], 21: ['marais', 'rivoli', 'avenue'], 22: ['lepic', 'butte', 'vosges'], 23: ['pigalle', 'opera', 'tertre'], 24: ['arc', 'champ', 'sacre'], 25: ['tertre', 'lepic', 'avenue'],
  26: ['sacre', 'butte', 'pont'], 27: ['tertre', 'sacre', 'quais'], 28: ['opera', 'avenue', 'pigalle'], 29: ['champ', 'gare_n_f', 'butte'], 30: ['berges', 'quais', 'pont'], 31: ['salpe_f', 'parvis', 'marais'], 32: ['vosges', 'champ', 'arc'], 33: ['gare_sl_f', 'champ', 'pigalle'],
  34: ['avenue', 'opera', 'tertre'], 35: ['opera', 'avenue', 'louvre'], 36: ['vosges', 'parvis', 'marais'], 37: ['arc', 'champ', 'berges'], 38: ['parvis', 'pont', 'rivoli'], 39: ['pigalle', 'opera', 'gare_n_f'], 40: ['gare_n_f', 'pigalle', 'rivoli'], 41: ['louvre', 'rivoli', 'quais'],
  43: ['quais', 'vosges', 'louvre'], 44: ['butte', 'sacre', 'lepic'], 45: ['tertre', 'parvis', 'champ'], 46: ['salpe_f', 'parvis', 'gare_sl_f'], 47: ['champ', 'arc', 'gare_sl_f'], 48: ['champ', 'louvre', 'arc'], 49: ['louvre', 'arc', 'vosges'], 50: ['pigalle', 'gare_n_f', 'gare_sl_f'],
  51: ['parvis', 'sacre', 'vosges'], 52: ['rivoli', 'avenue', 'opera'], 53: ['quais', 'pont', 'berges'], 55: ['quais', 'marais', 'vosges'] };
// qui connaît qui : [l'un, l'autre, ce que l'un dit de l'autre, ce que l'autre dit de l'un, leurs conversations]
export const LIENS = [
  [1, 21, 'Mademoiselle Églantine… Vous ne l’auriez pas vue ? Enfin, je demande ça comme ça.', 'Le relieur, Firmin. Il rougit comme une tomate. J’aime bien les tomates.', [['Bonjour, Mademoiselle Églantine…', 'Bonjour, Monsieur Firmin. Un œuf ?'], ['Il fait doux, ce soir.', 'Très doux. Vous tremblez, pourtant.']]],
  [1, 52, 'Rubis, le bijoutier, me montre des bagues. Et leurs prix. Je préfère les bagues.', 'Firmin vient voir la même bague chaque jour. Elle va finir par le reconnaître.', [['Alors, cette bague, Firmin ?', 'Je réfléchis. Très fort.'], ['Elle vous attend toujours.', 'Chut ! Si elle nous entendait…']]],
  [21, 25, 'Anicet vend aussi du fromage. Nous sommes ennemis. Il est charmant.', 'Églantine ? Ma concurrente. Ses œufs sont meilleurs. Ne lui dites pas.', [['Comment va le fromage, Églantine ?', 'Mieux que le vôtre, Anicet !']]],
  [2, 15, 'Monsieur Lacraie corrige mes fautes. J’en fais exprès de belles.', 'Gédéon écrit vite. L’orthographe suit, un peu plus tard.', [['J’ai écrit un article, Monsieur Lacraie !', 'Il y a trois fautes dans le titre, Gédéon.']]],
  [2, 40, 'Basile colle mes articles sur les murs. En attendant un journal.', 'Le petit Gédéon ira loin. Il court déjà très vite.', [['Tu me gardes un bout de mur, Basile ?', 'Le plus beau. Celui qui voit passer du monde.']]],
  [3, 28, 'Hortense recoud mes costumes. Et mon amour-propre.', 'Balthazar déchire un costume par semaine. Par passion, dit-il.', [['Hortense, ma manche a cédé !', 'Encore ? Vous mourez trop fort, Balthazar.']]],
  [3, 50, 'Labricole et moi, nous étions plombiers. Mais chut.', 'Balthazar ? Le meilleur plombier que j’aie connu. Quel gâchis.', [['Une fuite, rue Lepic. Tu viens, Balthazar ?', 'Jamais ! … C’est à quelle heure ?']]],
  [4, 30, 'Tancrède pêche. Il paraît. On n’a jamais vu de poisson.', 'Le Capitaine m’apprend les nœuds. Je m’en sers pour mes lacets.', [['Alors, ça mord, Tancrède ?', 'Une botte, Capitaine. La gauche.'], ['Vent d’ouest. Bon pour le brochet.', 'Vous dites ça tous les soirs.']]],
  [5, 43, 'Souris lit mes poèmes. Il s’est endormi une fois. Deux fois.', 'Anselme cherche ses rimes tout haut. Les gens lui répondent.', [['Une rime à « réverbère », Souris ?', 'Demandez à celui que je viens de cogner.']]],
  [5, 10, 'Célestin connaît tous les réverbères par leur prénom. Quelle source !', 'Monsieur Violet écrit sur mes réverbères. Ils sont très fiers.', [['Lequel est le plus poétique, Célestin ?', 'Le troisième. Il clignote.']]],
  [6, 45, 'Macaron me fait goûter ses essais. Le pavé, c’était dur.', 'Barnabé goûte tout. Même ce qui n’était pas à goûter.', [['Goûtez-moi ça, Barnabé.', 'Hum… la Seine, encore ?']]],
  [6, 25, 'Anicet et moi, on marche ensemble. De marchand en marchand.', 'Barnabé m’accompagne. Mon docteur l’ignore.', [['Une petite marche, Anicet ?', 'Jusqu’aux beignets. C’est le docteur qui l’a dit.']]],
  [9, 34, 'Isidore sert ma bière mieux que personne. Onze verres à la fois !', 'Lachope me livre la bière et les histoires. Les histoires moussent plus.', [['Onze verres, Isidore ? Toujours ?', 'Le douzième se prépare, Ernest.']]],
  [11, 16, 'Renardeau vend des chapeaux, moi des manteaux. On s’arrête au cou.', 'Philibert dessine l’avenir. Sans chapeau ! Je l’ai supplié.', [['En 1900, plus de chapeaux, Théophile.', 'Taisez-vous, malheureux !']]],
  [12, 35, 'Poêlon regarde Joséphine d’un drôle d’air. J’ai prévenu ma citrouille.', 'Jambonneau refuse de me vendre Joséphine. Une si belle soupe…', [['Combien pour Joséphine ?', 'On ne vend pas une amie, Gontran.']]],
  [13, 39, 'Hector porte mon piano comme un panier. Il l’a posé une fois sur mon pied.', 'Octave joue, je porte. Un piano, c’est lourd, mais ça chante.', [['Doucement avec le piano, Hector !', 'Il a glissé tout seul. Dans l’escalier.']]],
  [14, 53, 'Lagalère prétend que mon trésor est une légende. Jaloux !', 'Tricorne vit dans une histoire. C’est ma préférée.', [['Et si le trésor n’existait pas ?', 'Alors, pourquoi j’ai une pelle ?']]],
  [17, 45, 'Macaron dit que j’ai de l’avenir dans le sucre. Père Miche ne doit pas le savoir.', 'Honorin a de l’or dans les mains. Et de la farine partout ailleurs.', [['Il a goûté ton étoile ?', 'Il l’a regardée. C’est déjà ça.']]],
  [18, 44, 'Placide marche sur les toits, moi sur la tour. On se fait signe.', 'Marcel m’a prêté un rivet. Je le garde dans ma poche.', [['Il y avait du vent, là-haut ?', 'Le rivet a tenu. Mon chapeau, non.']]],
  [19, 36, 'Madame Duvet cherche une boucle d’oreille. Je crois… que je sais où elle est.', 'Clovis me regarde d’un air coupable. Il a pourtant de bons yeux.', [['Vous cherchez toujours votre boucle, Madame ?', 'Depuis trente ans, mon garçon.']]],
  [20, 37, 'Ludovic court sans raison. Moi, j’ai un salaire. Il gagne quand même.', 'Lestafette est rapide. Mais il s’arrête aux adresses.', [['Le premier au coin de la rue !', 'Attends… mes plis ! Mes plis !']]],
  [20, 22, 'Le père Tambour m’a tout appris. Surtout à éviter les chiens.', 'Gaspard ira loin. Il y est même déjà allé ce matin.', [['Combien de kilomètres, Aristide ?', 'Vingt-sept. Pieds nus, au début.']]],
  [23, 47, 'Tirebouchon parie que ma montre ne reviendra pas. Il gagne souvent.', 'Zéphirin m’a fait disparaître vingt francs. Aux courses, c’est pareil.', [['Dix sous que la montre revient !', 'Tenu. C’est la vôtre, d’ailleurs.']]],
  [24, 48, 'Goupil amène ses voyageurs sur mes photos. Toujours devant.', 'Belleroche fige les gens. Moi, je les fais marcher. On se complète.', [['Ne bougez plus, Valentin !', 'J’ai douze Anglais qui bougent, Côme.']]],
  [27, 45, 'Macaron veut que je peigne ses bonbons. J’ai mangé le modèle.', 'Lubin peint flou. Mes bonbons ont l’air de fondre. C’est tentant.', [['Il est où, le modèle ?', 'Le modèle était délicieux.']]],
  [29, 50, 'Labricole répare mes inventions. Avant même que je les finisse.', 'Eusèbe invente, je répare. J’ai du travail jusqu’en 1910.', [['Le parapluie s’est encore mis à jouer.', 'Quel air ?', 'La Marseillaise.']]],
  [31, 46, 'Le Docteur Blanchon signe, je livre. Nos malades guérissent d’étonnement.', 'Cordial connaît chaque toux du quartier. Il les reconnaît de loin.', [['Toujours beaucoup de toux, Sylvestre ?', 'Trop, Docteur. Toujours du même côté.']]],
  [32, 51, 'Melchior aime les pigeons, moi les arbres. Ils sont faits pour s’entendre.', 'Amédée laisse mes pigeons dormir dans ses platanes. Un ami.', [['Vos pigeons abîment mon tilleul.', 'Ils disent qu’il est très confortable.']]],
  [33, 50, 'Labricole m’a réparé une chaise. Depuis, je suis resté assis.', 'Mathurin repart demain. Comme hier.', [['Alors, Mathurin, ce départ ?', 'Demain. Sûr. Ou jeudi.']]],
  [38, 49, 'Finelame ne se bat jamais. Le meilleur témoin du monde.', 'Maître Bonnefoi plaide comme je tire. Il paie en pommes.', [['Une pomme, Sosthène ?', 'Vous en avez encore ?', 'J’en ai quarante kilos.']]],
  [41, 14, 'Tricorne a creusé devant mon Louvre. J’ai regardé ailleurs.', 'Panache a une porte secrète. Il a oublié où. Quelle pitié !', [['Et votre porte, Théodule ?', 'Elle était là hier. Je crois.']]],
  [26, 44, 'Placide me garde une place sur son toit, les nuits claires.', 'Nestor regarde en l’air, moi en bas. À nous deux, on voit tout.', [['Ciel dégagé, ce soir ?', 'Toit sec, en tout cas.']]],
  [8, 38, 'Maître Bonnefoi plaide, moi je classe. Il plaide mieux que je ne classe.', 'Le petit Rousseau court partout avec son testament. Un garçon sérieux.', [['Ton héritière, Hippolyte ?', 'Du côté de Montmartre. Avec des chats.']]],
  [55, 24, 'Belleroche a photographié mes douze plumes. C’était maladroit de ma part.', 'Roublard m’a vendu l’appareil de Niépce. Il était écrit « 1887 » dessous.', [['Une antiquité, Côme ?', 'Non merci, Achille. J’ai déjà tout le lot.']]],
  [48, 53, 'Lagalère me donne ses histoires, je les donne aux Anglais.', 'Valentin raconte n’importe quoi. Avec talent.', [['Il est vrai, votre fantôme ?', 'Autant que votre d’Artagnan.']]],
  [30, 53, 'Lagalère croit à mon brochet. C’est le seul.', 'Tancrède et son poisson… une grande histoire d’amour.', [['Grand comment, ce brochet ?', 'Il a encore grandi depuis hier.']]] ];
export const AMIS = {}; for (const [a, b, da, db, C] of LIENS) { (AMIS[a] ||= []).push({ n: b, dit: da, C }); (AMIS[b] ||= []).push({ n: a, dit: db, C: C.map(c => [...c]), inv: 1 }); }
// des couples qui se forment au fil de leur histoire : ensuite, ils se promènent ensemble
export const COUPLES = [[1, 21, G => (G.ames?.[1] >= 3 || G.ames?.[21] >= 3)], [12, 35, G => G.ames?.[12] >= 3], [20, 22, G => G.ames?.[20] >= 2 && G.ames?.[22] >= 2]];
export const DUO = { 1: [['Vous marchez bien, Mademoiselle.', 'Vous aussi, Firmin. Surtout sur mes pieds.'], ['Dimanche, le bal…', 'J’ai déjà choisi ma robe.'], ['Regardez, une étoile !', 'C’est un réverbère, Firmin. Mais il est joli.']], 12: [['Joséphine vous salue, Gontran.', 'Je ne la regarde plus. Promis.']], 20: [['Plus vite, Aristide !', 'Regarde la rue, Gaspard. Elle te parle.']] };
// ceux qui sortent toujours avec leur parapluie ; les autres courent s'abriter
export const PARAPLUIE = n => n === 29 || (n * 7) % 5 < 2;
const R = Math.random, un = L => L[R() * L.length | 0];
export const AVERSE = ['Vite, à l’abri !', 'Mon chapeau ! Mon beau chapeau !', 'Encore cette pluie !', 'Sous l’auvent, vite !', 'Je vais rétrécir, moi !'], SECHE = ['Ah, ça s’arrête.', 'On respire !', 'Je suis trempé… jusqu’aux moustaches.'];
// saluer Hugo quand il passe : on se connaît, maintenant
export const SALUTS = ['Bonsoir, Inspecteur !', 'Tiens, l’Inspecteur Hugo !', 'Inspecteur ! Gavroche !', 'Toujours sur la piste ?', 'Bonsoir, vous deux !'];
export const EN_CAL = ['Je vous ai vu passer en calèche. Quelle allure !', 'Alors, on roule carrosse, Inspecteur ?'];
// ------------------------------------------------------------ l'état du monde (sauvegardé avec la partie) : { numéro: [lieu, arrive à, y reste jusqu'à, vient de, x, y] }
export const monde = G => {
  const M = G.monde ||= {}, now = () => Date.now(); for (const n in M) if (M[n][2] < now() - 6e5) delete M[n];
  const ou = n => { const m = M[n]; return m && m[2] > now() ? { l: m[0], a: m[1], de: m[3], x: m[4], y: m[5] } : null; };
  const met = (n, l, dans = 0, reste = 200, de = null, x, y) => { M[n] = [l, now() + dans * 1e3, now() + (dans + reste + R() * 80) * 1e3, de, x, y]; };
  return { M, ou, met,
    // ceux qu'on sait être ici ou en route pour ici
    ici: id => Object.keys(M).map(Number).filter(n => ou(n)?.l === id), ailleurs: (n, id) => { const o = ou(n); return !!o && o.l !== id; },
    // où aller ensuite en métro : un de ses coins à lui
    station: (n, id) => un((COINS[n] || []).filter(l => l !== id && METRO.includes(l))) || un(METRO.filter(l => l !== id)),
    // où est cette personne ? si on ne le sait pas, elle est dans un de ses coins : le dire suffit pour que ce soit vrai
    situe: (n, id) => { const o = ou(n); if (o) return o.l; const l = un((COINS[n] || []).filter(l => l !== id)) || 'rivoli'; met(n, l, 0, 420); return l; } };
};
