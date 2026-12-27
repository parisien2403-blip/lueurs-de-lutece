// Le calendrier de l'enquête : huit jours, du mercredi 30 octobre au mercredi 6 novembre 1889, dernière nuit de l'Exposition universelle.
// Le jour, on enquête ; la nuit, il se passe quelque chose. Hugo dort rue Lepic, et le lendemain matin commence le jour suivant.
export const JOURS = {
  1: { d: 'Mercredi 30 octobre 1889', t: 'Une lettre de Monsieur Eiffel' },
  2: { d: 'Jeudi 31 octobre 1889', t: 'Sur les pas de Monsieur Tesla' },
  3: { d: 'Vendredi 1er novembre 1889', t: 'La porte sans clé', f: 'La Toussaint' },
  4: { d: 'Samedi 2 novembre 1889', t: 'Les réverbères bleus', f: 'Le jour des Morts' },
  5: { d: 'Dimanche 3 novembre 1889', t: 'Le bal de l’Opéra' },
  6: { d: 'Lundi 4 novembre 1889', t: 'La clé coupée en trois' },
  7: { d: 'Mardi 5 novembre 1889', t: 'Les miroirs de Versailles' },
  8: { d: 'Mercredi 6 novembre 1889', t: 'La dernière nuit de l’Exposition' },
};
export const DORMIR = 'Rentrer dormir rue Lepic';
// « Le soir tombe » : la petite carte qui fait passer du jour à la nuit
export const SOIRS = {
  2: ['Le soir tombe sur Montmartre', 'Une à une, les lanternes s’allument'],
  3: ['Huit heures sonnent', 'Quarante-deux fois, chez l’horloger'],
  4: ['La nuit descend sur le cimetière', 'Le brouillard se lève entre les tombes'],
  5: ['L’heure du bal', 'Devant l’Opéra, les calèches se suivent'],
  6: ['La nuit tombe sur la Seine', 'Sous les quais, quelque chose attend'],
  7: ['Le soir tombe sur Versailles', 'Le dernier train part à huit heures'],
  8: ['La dernière nuit', 'Dans quelques heures, l’Exposition ferme ses portes'],
};
// le soir, au moment de se coucher : Hugo et Gavroche font le point (g = Gavroche, h = Hugo)
export const BILANS = {
  1: [['g', 'Alors, Inspecteur ? Votre première nuit à Paris !'], ['h', 'Un savant envolé, une police qui ne cherche pas… et un seul fil à tirer : du pain.'], ['g', 'Il y a de moins bonnes pistes. Dormez. Demain, on commence par le petit déjeuner.']],
  2: [['g', 'Récapitulons. Des pièces chaudes, un archevêque qui se tait, un éclair bleu, et une porte fermée.'], ['h', 'Tout nous ramène derrière cette porte, Gavroche.'], ['g', 'Demain, on cherche des rouages. Un chat voit tout ce qui brille.'], ['h', 'Et tout ce qui porte une casquette rouge ?'], ['g', '… Bonne nuit, Inspecteur.']],
  3: [['h', 'Des hommes du gaz. Un gant marqué d’un « B ». Et Tesla qui se cache « là où dorment les os ».'], ['g', 'Il est vivant, Inspecteur. C’est le principal.'], ['h', 'Oui. Mais ceux qui le cherchent ont trois jours d’avance sur nous.']],
  4: [['g', 'Des lanternes volées, un plan de Paris couvert d’épingles… Il veut vendre la nuit, ce Baron.'], ['h', 'Et cette lampe brille sans lui. Voilà ce qui lui fait peur.'], ['g', 'Je peux la garder sur mon coussin, cette nuit ? Juste cette nuit.']],
  5: [['h', 'La clé des catacombes est coupée en trois. Et le Baron la cherche, lui aussi.'], ['g', 'Et l’homme aux carreaux ? Je suis sûr de l’avoir déjà senti. Le café… et la moutarde.'], ['h', 'Il nous manque un nom. Demain, on ira le chercher.']],
  6: [['g', 'Une antenne… La tour de Monsieur Eiffel est une antenne ! Vous y croyez, vous ?'], ['h', 'Une lumière pour chaque maison, sans fil, sans payer. Oui, Gavroche. J’ai envie d’y croire.'], ['g', '« Mon plus fidèle compagnon »… Hum. Bonne nuit, Inspecteur.'], ['h', 'Tu as une drôle de voix, ce soir.'], ['g', 'C’est la poussière. Les catacombes. Bonne nuit !']],
  7: [['g', 'Un voleur, trois lapins et un contrat… Quelle équipe nous faisons, Inspecteur.'], ['h', 'Goupil aurait pu le vendre une fortune. Il nous l’a donné.'], ['g', 'Demain, c’est mercredi. La dernière nuit de l’Exposition.'], ['h', 'Alors demain, on termine.']],
};
// les grands mystères de l'enquête, à la façon d'un carnet : [la question, posée quand, résolue quand, la réponse]
export const MYSTERES = [
  ['Où est passé Monsieur Tesla ?', f => f.c1, f => f.r1, 'Caché par la Comtesse, enlevé par le Baron, puis délivré de l’usine à gaz.'],
  ['Pourquoi ses pièces étaient-elles toutes chaudes ?', f => f.e2, f => f.c2, 'Il les gardait près de sa grande bobine : elle chauffe tout ce qui est en métal.'],
  ['D’où venait l’éclair bleu de Montmartre ?', f => f.e3, f => f.c2, 'De sa bobine. Il l’a lancée pour échapper aux hommes du gaz.'],
  ['Qui porte des gants marqués d’un « B » ?', f => f.l2, f => f.b1 || (f.sp || 0) >= 3, 'Les hommes du Baron de Paris, le roi du gaz d’éclairage.'],
  ['Pourquoi des réverbères clignotent-ils en bleu ?', f => (f.sp || 0) >= 3, f => (f.sp || 0) >= 5, 'Le Baron s’en sert pour donner à ses hommes le mot du cadenas : ARC.'],
  ['Qui est entré chez Monsieur Eiffel avant nous ?', f => f.f1, f => f.frere, 'Griffe, le chat du Baron. Il cherchait la même chose que nous : une trace de Monsieur Tesla.'],
  ['Qui est le chat à la casquette rouge ?', f => f.s_te === 3, f => f.frere, 'Griffe. Le chat du Baron… et le frère de Gavroche.'],
  ['Que signifie « là où dorment les os » ?', f => f.l3, f => f.pl2, 'Pas un cimetière : les catacombes, sous les rues de Paris.'],
  ['Qui est l’homme au manteau à carreaux ?', f => f.b4 || f.s_da === 2, f => f.t0, 'L’Inspecteur Truffe. Il travaillait pour le Baron.'],
  ['Qui a la clé des catacombes ?', f => f.b4, f => f.cle, 'Personne : Monsieur Tesla l’avait coupée en trois. Un morceau à Notre-Dame, un au jardin du Louvre, un au Père-Lachaise.'],
  ['À quoi sert vraiment la tour de Monsieur Eiffel ?', f => f.b1, f => f.j1, 'C’est une antenne, pour offrir la lumière à toute la ville.'],
  ['Qui a pris le contrat du Baron ?', f => f.s_vs === 2, f => f.s_la === 2, 'Goupil et les trois lapins. Pour une fois, c’était pour la bonne cause.'],
  ['Qui garde l’étincelle ?', f => f.j1, f => f.fin, 'Gavroche ! De son vrai nom Mačak, le chat de Monsieur Tesla.'],
];
// une partie commencée avant le calendrier : à quel jour en est-elle ?
export const jourDe = f => f.fin ? 8 : !f.e1 ? 1 : !f.e4 ? 2 : !f.c2 ? 3 : !f.b1 ? 4 : !f.b4 ? 5 : !f.j1 ? 6 : !f.cb ? 7 : 8;
// le jour, on se dit bonjour
export const jourDit = t => t.replace(/Re-bonsoir/g, 'Re-bonjour').replace(/Bonsoir/g, 'Bonjour').replace(/bonsoir/g, 'bonjour').replace(/Bonne soirée/g, 'Bonne journée').replace(/bonne soirée/g, 'bonne journée').replace(/([Bb])elle soirée/g, '$1elle journée').replace(/Belle nuit/g, 'Belle journée').replace(/Peindre la nuit, à la lanterne : les couleurs changent dès qu’on souffle dessus/, 'Peindre en plein air, en automne : la lumière change toutes les cinq minutes').replace(/Paris s’allume rien que pour nous/, 'Paris se fait beau rien que pour nous');
