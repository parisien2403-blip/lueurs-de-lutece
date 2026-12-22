// les trois danseuses du Moulin Rose, sur le trottoir devant l'entrée : si Hugo s'approche, ce sont elles qui l'abordent, chaque fois sur un autre sujet
export const NOM = { f: 'Framboise', s: 'Saphir', e: 'Émeraude' }, CLE = { f: 'framboise', s: 'saphir', e: 'emeraude' };
export const PLACE = { f: [-1.75, 3.0], s: [0, 3.35], e: [1.75, 3.0] };
// une conversation : qui parle (f, s, e : les danseuses ; h : Hugo ; g : Gavroche), ce qu'il dit
// la première rencontre : elles invitent le petit nouveau au spectacle (la cinématique et la musique de Germain)
export const INVITE = [['s', 'Oh, tiens ! Un nouveau à Paris !'], ['g', 'Oui, mesdames, effectivement ! Il vient de Rouen.'], ['f', 'De Rouen ! Alors il a tout à apprendre.'], ['e', 'Ici, chaque nouveau Parisien doit apprendre à danser. C’est la coutume !'], ['h', 'Curieux, comme coutume…'], ['g', 'Moi, je ne la connaissais pas, celle-là.']];
export const VENEZ = [['s', 'Venez, mes choux !']], REVENEZ = [['f', 'Alors, mes choux ? Ça vous a plu ?'], ['s', 'N’hésitez pas à venir nous revoir !']];
export const BONJOUR = [['s', 'Oh ! Revoilà notre nouveau Parisien. On ne s’est même pas présentées !'], ['f', 'Moi, c’est Framboise. Elle, c’est Saphir, et la verte, c’est Émeraude.'], ['e', 'On prend l’air entre deux danses. Et vous, vous prenez racine ?'], ['h', 'Euh… bonsoir, mesdemoiselles.']];
export const SUJETS = [
  // Framboise, la lapine en rouge : gourmande, bavarde, toujours en mouvement
  [['f', 'Dites, inspecteur ! Vous savez combien il y a de volants à ma robe ?'], ['h', 'Douze ?'], ['f', 'Dix-sept ! Et j’en ai perdu un dans l’escalier. Si vous le croisez, il est rouge.']],
  [['f', 'J’ai compté mes pas, ce soir. Quatre mille deux cents… sans sortir de scène !'], ['g', 'Moi aussi j’ai compté les miens. Jusqu’à la pâtisserie.'], ['f', 'Ce petit chat a le sens des priorités.']],
  [['f', 'Vous tombez bien ! On cherche un quatrième pour le quadrille.'], ['h', 'Je… je danse comme une armoire.'], ['f', 'Parfait, il nous manquait justement un décor !']],
  [['f', 'Une lapine qui danse le cancan, tout le monde trouve ça drôle. Mais qui saute le plus haut ?'], ['s', 'Toi, Framboise. On le sait. Le lustre aussi le sait.'], ['f', 'Il n’avait qu’à pas être aussi bas !']],
  [['f', 'Ma grand-mère vendait des carottes aux Halles. Elle se levait quand moi je me couche.'], ['h', 'Vous deviez vous croiser sur le pas de la porte.'], ['f', 'Tous les matins ! Elle me donnait une carotte, je lui donnais une chanson.']],
  [['f', 'J’ai mal aux pieds, j’ai mal aux pieds, j’ai mal aux pieds !'], ['e', 'Elle dit ça tous les soirs. Et dès que l’orchestre commence…'], ['f', 'C’est la musique ! Elle soigne mieux que le docteur.']],
  [['f', 'Vous connaissez le secret d’un beau jupon ? L’amidon ! Il tient debout tout seul.'], ['g', 'Tout seul ? La nuit, il se promène ?'], ['f', 'Hier, j’ai cru que oui. J’ai crié. C’était la chaise.']],
  [['f', 'Ce matin, j’ai mis mes bottines à l’envers. La gauche à droite, la droite à gauche.'], ['h', 'Et vous avez dansé comme ça ?'], ['f', 'Toute la répétition ! Le maître de ballet a dit : « Enfin quelque chose de nouveau. »']],
  [['f', 'Si j’avais une journée de repos, j’irais voir la mer. Vous l’avez déjà vue, vous ?'], ['h', 'Une fois. C’est grand, et ça ne s’arrête jamais de bouger.'], ['f', 'Alors on s’entendra bien, elle et moi !']],
  [['f', 'Chut ! Vous entendez ? Avec mes oreilles, j’entends les violons qu’on accorde, là-dedans.'], ['h', 'Moi, je n’entends que la rue.'], ['f', 'Pauvres petites oreilles. C’est mignon, mais ça ne sert à rien.']],
  [['f', 'J’ai appris un mot anglais, avec les visiteurs de l’Exposition : « wonderful » !'], ['g', 'Ça veut dire quoi ?'], ['f', 'Que je dois recommencer.']],
  [['f', 'Un monsieur m’a offert un bouquet, hier. Je l’ai mangé.'], ['h', 'Le bouquet ?!'], ['f', 'Pas les roses, elles piquent. Mais les marguerites, un délice.']],
  [['f', 'On m’a demandé de poser pour une affiche. Il fallait rester immobile une heure.'], ['s', 'Elle a tenu quatre minutes.'], ['f', 'Cinq ! Et le peintre a dit que le flou, c’était moderne.']],
  [['f', 'Vous avez vu les fiacres ? Un jour, je danserai sur un toit de fiacre.'], ['h', 'C’est interdit, mademoiselle.'], ['f', 'Alors je danserai très vite, vous n’aurez pas le temps de le voir.']],
  // Saphir, la renarde en bleu : élégante, rêveuse, un brin théâtrale
  [['s', 'Regardez ces plumes, inspecteur. Bleu nuit, bleu roi, bleu de Prusse. Laquelle préférez-vous ?'], ['h', 'La… bleue ?'], ['s', 'Un homme de goût. Ou un homme prudent.']],
  [['s', 'Le secret d’une entrée en scène, c’est le silence juste avant.'], ['g', 'Chez nous, le silence juste avant, c’est quand j’ai cassé quelque chose.'], ['s', 'Voilà. Exactement la même émotion.']],
  [['s', 'J’ai voulu être cantatrice. À l’Opéra, on m’a dit que ma voix faisait tomber les bougies.'], ['h', 'Elle devait être puissante.'], ['s', 'C’est gentil. Le pompier, lui, a trouvé un autre mot.']],
  [['s', 'Le soir où nous avons ouvert, le mois dernier, tout Paris était là. Même la lune s’est penchée.'], ['h', 'Vous n’aviez pas peur ?'], ['s', 'Si, terriblement. Alors j’ai souri plus fort. Essayez, ça marche partout.']],
  [['s', 'Vous savez ce qui fait tourner les ailes du moulin ?'], ['h', 'Le vent ?'], ['s', 'Un moteur, mon cher. Mais dites « le vent », c’est bien plus joli.']],
  [['s', 'Ma queue refuse de suivre la chorégraphie. Je vais à gauche, elle va à droite.'], ['g', 'La mienne aussi ! Elle fait ce qu’elle veut.'], ['s', 'Alors nous sommes quatre à danser, ce soir.']],
  [['s', 'J’écris mes mémoires. Pour l’instant, j’ai le titre : « Bleu ».'], ['h', 'Et la suite ?'], ['s', 'J’attends qu’il m’arrive quelque chose. Vous pourriez peut-être m’aider ?']],
  [['s', 'La Tour de monsieur Eiffel, je la trouve belle. Longue, fière, toute en dentelle.'], ['e', 'Tu parles d’elle ou de toi ?'], ['s', 'Il y a un air de famille, voilà tout.']],
  [['s', 'On me demande toujours si une danseuse a froid. Bien sûr que non !'], ['h', 'Vous grelottez, mademoiselle.'], ['s', 'Je répète. C’est un pas très difficile.']],
  [['s', 'Un poète est venu trois soirs de suite. Il n’a rien écrit, il a mangé des cacahuètes.'], ['f', 'Il en a laissé sous la table. Je le sais, j’ai glissé dessus.'], ['s', 'Ce fut son œuvre la plus marquante.']],
  [['s', 'Connaissez-vous la différence entre une révérence et une chute ?'], ['h', 'Non.'], ['s', 'Le sourire à la fin. Retenez-le, cela sauve des vies.']],
  [['s', 'Quand l’Exposition fermera ses portes, tous ces visiteurs vont me manquer.'], ['h', 'Paris sera plus calme.'], ['s', 'Paris, calme ? Vous êtes jeune, inspecteur.']],
  [['s', 'Mes gants montent jusqu’au coude. Il me faut un quart d’heure pour les enfiler.'], ['g', 'Et si ça vous gratte ?'], ['s', 'On ne parle pas de ces choses-là, petit. On souffre avec grâce.']],
  [['s', 'J’ai lu votre nom dans le journal ! Enfin… j’ai lu le journal, et j’ai cherché votre nom.'], ['h', 'Et vous l’avez trouvé ?'], ['s', 'Non. Mais j’ai trouvé une recette de poule au pot. La soirée n’était pas perdue.']],
  // Émeraude, la chatte en vert : malicieuse, piquante, reine du grand écart
  [['e', 'Vous marchez comme quelqu’un qui cherche quelque chose.'], ['h', 'C’est mon métier.'], ['e', 'Moi, on me cherche. C’est mon métier aussi, et c’est mieux payé.']],
  [['e', 'Je tiens sur une patte pendant toute une chanson. Chronomètre en main !'], ['g', 'Moi aussi je sais le faire !'], ['e', 'Attention, petit, il y a une… voilà. Une bordure.']],
  [['e', 'Un chat noir porte malheur, paraît-il. Un chat noir en robe verte, personne n’a jamais osé le dire.'], ['h', 'Je n’y crois pas du tout.'], ['e', 'Vous avez quand même fait un pas de côté.']],
  [['e', 'Agent Gavroche, c’est ça ? Un cousin à moi porte sa queue exactement comme toi.'], ['g', 'C’est vrai ?'], ['e', 'Non. Mais tu t’es redressé d’un coup, ça te va mieux.']],
  [['e', 'Le grand écart, c’est facile. C’est se relever qui demande du talent.'], ['h', 'Comment faites-vous ?'], ['e', 'Je souris, et j’attends que Framboise me tire par le bras.']],
  [['e', 'Hier, une souris a traversé la scène. Trois danseuses sur les chaises !'], ['h', 'Et vous ?'], ['e', 'Je lui ai fait signe de filer par la gauche. Entre artistes, on s’entraide.']],
  [['e', 'J’ai neuf vies, inspecteur. J’en ai déjà usé deux dans l’escalier des loges.'], ['f', 'Trois ! Tu oublies le soir du tapis.'], ['e', 'On avait dit qu’on ne parlerait plus du tapis.']],
  [['e', 'Devinette : je tourne toute la nuit et je n’ai jamais le vertige. Qui suis-je ?'], ['g', 'Vous !'], ['e', 'J’allais dire le moulin. Mais garde ta réponse, elle me plaît.']],
  [['e', 'Le soir, je dors dans une loge sans fenêtre. Alors je m’invente la vue.'], ['h', 'Et que voyez-vous ?'], ['e', 'Ce soir ? Un jardin sous la neige. Demain, on verra.']],
  [['e', 'Les électriciens ont posé tant d’ampoules qu’il fait jour à minuit. Je ne sais plus quand dormir !'], ['g', 'Moi, je dors quand j’ai fini de manger.'], ['e', 'Un sage. Ne changez jamais ce chat, inspecteur.']],
  [['e', 'On m’a dit : « Émeraude, une dame ne siffle pas. » Alors j’ai appris à siffler tout l’air du cancan.'], ['s', 'Pendant mon solo.'], ['e', 'Pendant ton solo, oui. Il manquait un petit quelque chose.']],
  [['e', 'Votre manteau a trois boutons, dont un qui ne va pas tarder à vous quitter.'], ['h', 'Vous avez l’œil d’une enquêtrice.'], ['e', 'D’une couturière. On recousait nos robes nous-mêmes, au début.']],
  [['e', 'Vous savez ce que j’aime dans cette rue ? À quatre heures du matin, ça sent le pain chaud.'], ['h', 'Je n’ai jamais été debout à cette heure-là.'], ['e', 'Alors vous n’avez encore vu que la moitié de Paris.']],
  [['e', 'Si un jour vous avez besoin d’une filature discrète, pensez à moi.'], ['h', 'Avec cette plume sur la tête ?'], ['e', 'Tout le monde regarde la plume. Personne ne regarde ce que je fais.']],
];
// une conversation jamais entendue, de préférence lancée par celle dont on s'approche ; quand toutes ont été dites, on recommence en évitant les dernières
export function sujet(G, q, R = Math.random) {
  const D = G.danse ||= { v: [] }; if (!D.b) { D.b = 1; return BONJOUR; }
  let L = SUJETS.map((_, i) => i).filter(i => !D.v.includes(i)); if (!L.length) { D.v = D.v.slice(-12); L = SUJETS.map((_, i) => i).filter(i => !D.v.includes(i)); }
  const M = L.filter(i => SUJETS[i][0][0] === q), P = M.length ? M : L, i = P[R() * P.length | 0]; D.v.push(i); return SUJETS[i]; }
export function danseuses(X) {
  const { F, G, creer, dire, save, libre, spectacle } = X, T = {}; let arme = false, pres = 0;
  const parle = async q => { arme = false; let der = T[q]; const joue = async S => { for (const [w, t] of S) { if (T[w]) der = T[w]; await dire(w, t, T[w], der, w === 'h' ? null : 'smile'); } };
    if (!G.danse?.c) { await joue(INVITE); await spectacle(() => joue(VENEZ), () => joue(REVENEZ)); (G.danse ||= { v: [] }).c = 1; arme = false; save(); return; }
    const S = sujet(G, q); save(); await joue(S); };
  for (const q in PLACE) { const a = T[q] = creer(CLE[q], NOM[q], ...PLACE[q], () => parle(q)); a.danse = q; a.occupe = 1; }
  F.upd.push(dt => { let q = null, m = 9; for (const k in T) { const d = Math.hypot(T[k].x - F.pos[0], T[k].y - F.pos[1]); if (d < m) { m = d; q = k; } }
    if (m > 3.1) arme = true; if (!arme || F.lock || m > 1.7 || !libre()) { pres = 0; return; }
    if ((pres += dt) > .18) { pres = 0; F.trigger(async () => { F.face(F.hero, T[q]); await parle(q); }); } });
  return T; }
