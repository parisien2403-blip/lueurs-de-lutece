// ce qui se dit dans la calèche. c = le cocher, h = Hugo, g = Gavroche
export const COCHER = 'Auguste Galopin, cocher';
// les rues assez larges pour que deux calèches se croisent
export const COURSES = { avenue: 'L’avenue de l’Opéra', rivoli: 'La rue de Rivoli', pigalle: 'Le boulevard, devant le Moulin Rose', gare_sl_f: 'La gare Montparnasse', gare_n_f: 'La gare du Nord' };
export const PREMIERE = [
  [['c', 'En route, Duchesse !'], ['g', 'Duchesse ? C’est la jument ?'], ['c', 'Ma patronne, oui. Moi, je tiens juste les rênes.']],
  [['h', 'C’est haut, une calèche. On voit tout.'], ['g', 'Moi, d’habitude, je voyage derrière. Accroché.'], ['c', 'Je sais, mon petit. Je t’ai toujours vu.']]];
// un tuyau selon l'enquête en cours (le titre de la mission) : dit une seule fois
export const TUYAUX = {
  'Montrer le gant à l’allumeur': [['c', 'Célestin Mèche ? Il salue ses réverbères un par un.'], ['h', 'Et ils répondent ?'], ['c', 'Il dit que oui. Moi, je parle bien à Duchesse.']],
  'Prévenir le préfet': [['c', 'Monsieur Poubelle ? Un homme très propre.'], ['g', 'Il paraît qu’il a trois boîtes.'], ['c', 'Chez moi, tout va dans le même seau. Ne lui répétez pas.']],
  'Se renseigner sur les invités': [['c', 'Les trois dames de l’Opéra ? Je les conduis chaque semaine.'], ['h', 'Que disent-elles ?'], ['c', 'Tout, Inspecteur. Du départ à l’arrivée.']],
  'Interroger le duc d’Écaille': [['c', 'Le duc ? Il a payé la lanterne de ma rue. En cachette.'], ['h', 'Vous en êtes sûr ?'], ['c', 'Duchesse l’a vu. Elle ne ment jamais.']],
  'Trouver le plan des catacombes': [['c', 'Monsieur Grimaud ? Je lui dois un livre depuis huit ans.'], ['g', 'Il s’en souvient ?'], ['c', 'Il m’envoie une carte, chaque Noël.']],
  'Interroger le boulanger': [['c', 'Votre savant, Tesla ? Un client. Toujours le parvis, le matin.'], ['h', 'Pour prier ?'], ['c', 'Pour le pain chaud ! Il en sentait jusqu’aux moustaches.']],
  'Retrouver la fermière': [['c', 'Marguerite ? Elle monte la rue Lepic à pied, avec ses bidons.'], ['g', 'Et elle ne renverse rien ?'], ['c', 'Jamais. Même Duchesse la salue.']],
  'Trouver l’atelier de Tesla': [['c', 'Place du Moulin, une fenêtre faisait des éclairs bleus, la nuit.'], ['h', 'Faisait ?'], ['c', 'Depuis dimanche, plus rien. Tout noir.']],
  'Ouvrir l’arrière-boutique': [['c', 'Une serrure têtue ? Voyez Boulon, à Montmartre.'], ['g', 'Il ouvre tout ?'], ['c', 'Tout. Sauf sa bourse.']],
  'Un pain au chocolat pour Boulon': [['c', 'Boulon boude ? Il m’a boudé trois semaines, pour une roue.'], ['h', 'Et comment ça s’est arrangé ?'], ['c', 'Par l’estomac. Comme toujours.']],
  'Interroger le gardien du cimetière': [['c', 'Ratichon ? Il a peur du noir. Pour un gardien de cimetière…'], ['g', 'Et moi j’ai peur de l’eau. Pour un chat, c’est normal.']],
  'Montrer les indices à Monsieur Eiffel': [['c', 'Un « B » doré, sur un gant ? J’en ai vu un, à ma portière.'], ['h', 'Qui le portait ?'], ['c', 'Un gros monsieur. Il n’a dit ni bonjour, ni merci.']],
  'Parler à l’archevêque': [['c', 'Monseigneur ? Il a éternué, une fois. Duchesse s’est cabrée, place Saint-Michel.'], ['g', 'De si loin ?'], ['c', 'Et trois vitriers sont devenus riches.']],
  'L’homme de la Salpêtrière': [['c', 'La nuit de l’éclair, j’ai croisé une voiture noire. Elle descendait vers l’hôpital.'], ['h', 'Avec un blessé ?'], ['c', 'Ils l’ont laissé devant la porte, et ils ont filé. Sans sonner.']],
  'Retrouver le voleur au masque': [['c', 'Goupil ? Il m’a volé mon fouet. Il me l’a rendu : je ne m’en sers jamais.'], ['h', 'Il est encore dans le quartier ?'], ['c', 'Il attend toujours qu’on le trouve. C’est ça qui l’amuse.']],
  'Retrouver la Comtesse à Versailles': [['c', 'Versailles ? Trop loin pour Duchesse. Prenez le train.'], ['g', 'À la gare Montparnasse ?'], ['c', 'Voie une. Et gardez votre billet : le contrôleur collectionne.']],
  'Obtenir une invitation': [['c', 'Le bal de l’Opéra ? On n’y entre qu’avec un carton doré.'], ['g', 'Ou par les toits.'], ['h', 'Avec un carton, Gavroche.']],
  'Entrer au bal masqué': [['c', 'Ce soir, je n’ai conduit que des masques. Deux marquises, un lion, un poulet.'], ['g', 'Et le poulet ?'], ['c', 'Très correct. Il a payé d’avance.']],
  'Réunir les trois morceaux de la clé': [['c', 'Les gens regardent les tours, les statues, les beaux tombeaux. Toujours en l’air.'], ['h', 'Et vous ?'], ['c', 'Moi, je regarde par terre. C’est là qu’on trouve les choses.']],
  'Descendre dans les catacombes': [['c', 'La grille des quais ? J’y ai vu descendre des hommes en noir.'], ['h', 'Et remonter ?'], ['c', 'Ça, Inspecteur… jamais.']],
  'Trouver l’amie qui connaît les nuages': [['c', 'Une dame qui parle des nuages comme de sa famille ? Je la connais !'], ['h', 'Où descend-elle ?'], ['c', 'Au Café du Grand Bal. Elle me paie en chocolats.']],
  'Interroger les pêcheurs des berges': [['c', 'Hier soir, une barque sans lumière a filé sous le pont.'], ['h', 'Un pêcheur ?'], ['c', 'Un pêcheur, ça ne rame pas si vite.']],
  'Aller au commissariat': [['c', 'L’inspecteur Truffe ? Un monsieur charmant.'], ['g', 'Vous dites ça drôlement.'], ['c', 'Il me paie en pièces toutes neuves. Pour un policier, ça fait beaucoup.']],
  'Rejoindre le ballon de la Comtesse': [['c', 'L’usine à gaz ? Duchesse refuse d’en approcher.'], ['h', 'Et par les airs ?'], ['c', 'Ah, ça ! Duchesse ne vole pas. Voyez la Comtesse.']],
  'Rejoindre Monsieur Eiffel': [['c', 'Monsieur Eiffel ? Je l’ai conduit hier.'], ['h', 'Il vous a parlé ?'], ['c', 'Non. Il comptait les boulons du pont.']],
};
// les potins de la ville : on les entend l'un après l'autre
export const POTINS = [
  [['c', 'Un relieur m’a demandé d’attendre devant une crèmerie. Une heure.'], ['h', 'Il a acheté quoi ?'], ['c', 'Un œuf. Un seul. Il était rouge comme ma caisse.']],
  [['c', 'J’ai pris un comédien. Il a joué tout le trajet.'], ['g', 'Il jouait bien ?'], ['c', 'Duchesse a applaudi. Enfin, elle a tapé du sabot.']],
  [['c', 'Une valse est née ici même. Un pianiste, assis à votre place.'], ['h', 'Dans une calèche ?'], ['c', 'Il écoutait les sabots. Un, deux, trois… un, deux, trois.']],
  [['c', 'L’Exposition ferme bientôt. Tout le monde veut voir la tour.'], ['g', 'Et vous, vous y êtes monté ?'], ['c', 'Jamais. Qui garderait Duchesse ?']],
  [['c', 'Un astronome m’a demandé de rouler moins vite.'], ['h', 'Il avait mal au cœur ?'], ['c', 'Il comptait les étoiles.']],
  [['c', 'On m’a commandé une course pour une citrouille.'], ['g', 'Une citrouille ? Toute seule ?'], ['c', 'Avec un nom, un ruban, et sa place assise.']],
  [['c', 'Le nouveau siècle arrive. On dit que les voitures iront sans chevaux.'], ['h', 'Ça vous inquiète ?'], ['c', 'Moi, non. C’est Duchesse qui fait la tête.']],
  [['g', 'On est bien, ici. C’est chaud.'], ['h', 'Tu ronronnes, Gavroche.'], ['g', 'C’est les roues, Inspecteur. Les roues.']],
  [['c', 'Vingt-deux ans que je roule. Je connais chaque pavé.'], ['h', 'Lequel préférez-vous ?'], ['c', 'Celui devant chez moi, le soir.']],
  [['c', 'Hier, un chat noir est monté sans payer.'], ['g', 'Noir et blanc, ou tout noir ?'], ['c', 'Tout noir.'], ['g', 'Alors je ne le connais pas.']],
  [['c', 'Un tailleur m’a dit que mon manteau avait trente ans de retard.'], ['h', 'Vous avez répondu quoi ?'], ['c', 'Que Duchesse l’aimait comme ça.']],
  [['h', 'À Rouen, je prenais la diligence.'], ['c', 'Et alors, laquelle est la meilleure ?'], ['h', 'Ici, on ne pousse pas dans les côtes.']],
];
// à l'arrivée, un mot sur l'endroit
export const ARRIVEES = {
  avenue: [['g', 'L’Opéra ! Regardez, Inspecteur, tout est allumé !'], ['h', 'On dirait que la rue a mis ses bijoux.']],
  rivoli: [['h', 'Les arcades… On marcherait ici toute la nuit.'], ['g', 'Au sec, en plus !']],
  pigalle: [['g', 'Le Moulin Rose ! J’entends la musique !'], ['h', 'Reste assis, Gavroche.']],
  gare_sl_f: [['h', 'La gare Montparnasse. Toujours quelqu’un qui court.'], ['g', 'Toujours quelqu’un qui oublie sa valise.']],
  gare_n_f: [['g', 'La gare du Nord ! Ça sent la fumée et le voyage.'], ['h', 'Et le café. Surtout le café.']],
};
// les discussions pendant la vidéo du trajet, voix de Germain : [à quel moment de la vidéo, passage du fichier, qui, texte]
export const TRAJETS = [
  ['a/cal_vue.mp3', [[.7, 0, 3.3, 'h', 'Regarde Paris, Gavroche. On dirait un rêve !'], [4.3, 3.8, 5.6, 'g', 'Et sans marcher, Inspecteur !'], [6.15, 5.85, 9.2, 'h', 'Pour une fois, tes pattes se reposent.']]],
  ['a/cal_confort.mp3', [[2.1, 0, 2.2, 'h', 'Alors, elle te plaît, cette calèche ?'], [4.5, 2.55, 4.6, 'g', 'Je me sens comme un ministre !'], [6.8, 4.8, 7.0, 'h', 'Un ministre avec des moustaches !']]],
  ['a/cal_faim.mp3', [[1.6, 0, 2.75, 'h', 'Tu souris, Gavroche. À quoi penses-tu ?'], [4.4, 2.85, 5.25, 'g', 'À un croissant bien chaud…'], [6.95, 5.55, 7.75, 'h', 'Moi aussi, je l’avoue !']]],
  ['a/cal_rouen.mp3', [[1.85, 0, 2.5, 'h', 'À Rouen, je n’avais jamais vu ça.'], [4.4, 2.68, 4.9, 'g', 'Vous regrettez d’être venu ?'], [6.75, 5.15, 7.65, 'h', 'Pas une seconde, mon ami.']]],
];
