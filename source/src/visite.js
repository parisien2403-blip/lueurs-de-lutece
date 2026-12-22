// Mode visite : le héros arrive en bateau puis se promène librement dans les décors. Ni habitants, ni combats, ni scénario.
import * as THREE from 'three'; import { caleche2d, sprite2d, SPR, enCharge, menage } from './sprite2d.js'; import { IMG_TITI } from './titi_img.js'; import { musicScene } from './audio.js'; import * as C from './chars.js'; import { Actor } from './anim.js'; import { B, H0 as H0P } from './stage.js'; import { CAUSE } from './causerie.js'; import { TENUES, SHOPS, garde, magasin } from './garde.js'; import { VOIX_LIGNE, $, el, say, choose, ui, quiz, passantURL, boutique as echoppe, sleep, banner, fade, toast, missionPop, chapitre, romain } from './ui.js'; import * as MJ from './mini.js'; import META from './meta.json'; import { generique } from './generique.js'; import { combatBaron } from './boss.js'; import { musiqueFinale } from './audio.js'; import FLECHE from './fleche_img.js'; import { IMG_PLAN, IMG_BOUSSOLE, IMG_PIECE, IMG_CLE2, IMG_CLE3 } from './hud_img.js'; import { IMG_TICKET } from './metro_img.js'; import { billetImg } from './billet.js'; import { sfx, jingle, soundOn, relance } from './audio.js'; import { G, save, ALIM, DEVINETTES } from './data.js'; import * as FOOD from './food_img.js';
const PI = Math.PI, R = Math.random;
export function makeStory(game) {
  const { S, F } = game, A = F.hero, QB = [4.6, 8.4, -1.5];
  const std = (c, r = .8) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const glowLamps = () => F.upd.push(dt => { const br = G.scene === 'galerie'; S.m.lamps.forEach(l => { const i = +l.g[1]; if (!S.hasL || S.lampW[i] < .2) return; const v = B(...l.p); if (br) { for (let k = 0; k < 2; k++) if (R() < dt * 60) S.fx.flame(v.x + (R() - .5) * .4, v.y - .45, v.z + (R() - .5) * .4, 1.15); } else if (R() < dt * 3) S.fx.emit({ x: v.x + (R() - .5) * .9, y: v.y - R() * .3, z: v.z + .2, vy: .25, vx: (R() - .5) * .3, w: .5, l: 2, s: .09, s1: .02, c: [1, .8, .4] }); }); });
  function wings() { const g = new THREE.Group(), w = std('#7a4d2c', .7), c = new THREE.MeshStandardMaterial({ color: '#e9dcc0', roughness: .9, side: THREE.DoubleSide }), bx = (a, b, d, x, y, z, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(a, b, d), m); o.position.set(x, y, z); return o; }; for (let i = 0; i < 4; i++) { const a = new THREE.Group(); a.rotation.z = i * PI / 2 + .5; a.add(bx(.12, 3.5, .1, 0, 1.75, 0, w), bx(.05, 2.7, .05, .62, 2.0, 0, w)); for (let k = 0; k < 9; k++) a.add(bx(.64, .05, .05, .31, .7 + k * .33, 0, w)); const s = new THREE.Mesh(new THREE.PlaneGeometry(.56, 2.62), c); s.position.set(.33, 2.02, -.035); a.add(s); g.add(a); } g.add(new THREE.Mesh(new THREE.SphereGeometry(.2, 16, 12), w)); const [x, y, z] = S.m.pts.moulin; g.position.copy(B(x, y - .1, z)); S.props.add(g); F.upd.push(dt => { g.rotation.z -= .6 * dt; }); }
  const motes = (c, n = 3, s = .1) => dt => { if (R() < dt * n) { const p = A.g.position; S.fx.emit({ x: p.x + (R() - .5) * 15, y: p.y + R() * 3.5, z: p.z + (R() - .6) * 9, vy: .14, vx: (R() - .5) * .3, w: .8, l: 5, s, c, a: .7 }); } };
  const leavesFx = c => dt => { if (R() < dt * 2.2) { const p = A.g.position; S.fx.emit({ x: p.x + (R() - .5) * 16, y: p.y + 4 + R() * 3, z: p.z + (R() - .6) * 9, vx: .5 + R() * .6, vy: -.75, w: 2.4, l: 6, s: .17, k: 4, c: R() < .5 ? [.8, .35, .1] : [.75, .5, .15], a: 1 }); } c?.(dt); };
  // ------------------------------------------------ arrivée en bateau
  // ---------------------------------------------------------------- l'enquête
  const HUGO = 'Inspecteur Hugo';
  const mission = (t, d, lieu) => { if (G.mis) (G.journal ||= []).unshift({ ...G.mis, fait: 1 }); G.mis = { t, d, lieu }; missionPop(t); };
  // les témoins de l'enquête : chacun ne parle de l'affaire qu'au bon moment, sinon il dit sa réplique habituelle
  const hu = (t, face, m) => say(HUGO, t, { actor: A, mood: m, face, moi: 1 });
  // Hugo choisit sa réponse ; une réponse malpolie peut braquer le personnage (o.auto : la bonne réponse, pour les tests)
  const repond = (L, bon = 0) => choose('Que répond Hugo ?', L, { auto: bon });
  const ENQ = {
    'Monsieur Eiffel': async (a, t, k) => {
      const e = (x, m = 'smile') => say('Monsieur Eiffel', x, { actor: a, mood: m, face: k }), h = (x, m) => hu(x, k, m);
      if (G.f.e1) return e(t);
      F.face(a, A); await e('Inspecteur Hugo ! Merci d’être venu si vite. Gustave Eiffel. Et voici ma tour… Dans quelques jours, le monde entier viendra l’admirer.');
      await h('Monsieur Eiffel. Votre agent m’a parlé de Monsieur Tesla. Que s’est-il passé ?');
      await e('Nikola est mon ami. Il est venu à Paris pour l’Exposition, avec une invention dont il refusait de parler, même à moi. Il répétait : « Gustave, bientôt, Paris brillera comme jamais. »', 'sad');
      await e('Il y a trois nuits, il devait me retrouver ici. Il n’est jamais venu. Et la police ne m’écoute pas : pour elle, un savant qui disparaît est un savant parti en voyage.', 'sad');
      await h('Avait-il des habitudes ? Un endroit où il travaillait ?');
      await e('Il travaillait en secret, quelque part dans Paris. Il ne m’a jamais dit où. Mais chaque matin, il achetait son pain chez le même boulanger : Père Miche, sur le parvis de Notre-Dame.');
      await h('Alors c’est là que commence notre enquête.', 'smile');
      await e('Faites vite, Inspecteur. Je n’aime pas les silences de Nikola.', 'sad');
      G.f.e1 = 1; mission('Interroger le boulanger', 'Chaque matin, Tesla achetait son pain chez Père Miche, le boulanger du parvis de Notre-Dame. Lui saura peut-être où il allait ensuite.', 'parvis');
    },
    'Père Miche': async (a, t, k) => {
      const p = (x, m = 'smile') => say('Père Miche', x, { actor: a, mood: m, face: k }), h = (x, m) => hu(x, k, m);
      if (G.f.bv && !G.f.bok && !a_('pain')) { await h('Père Miche, il me faudrait un pain au chocolat. C’est pour Boulon, le serrurier… je l’ai un peu vexé.'); await p('Boulon ? Ha ! Rien ne le console mieux qu’un de mes pains au chocolat. Tenez, il sort du four.', 'smile'); await donne('pain', 'Pain au chocolat'); mission('Un pain au chocolat pour Boulon', 'Rapporter le pain au chocolat à Boulon, dans sa serrurerie de la place du Moulin, sur la Butte.', 'butte'); return; }
      if (!G.f.e1 || G.f.e2) return p(t);
      if (G.f.mv) { await h('Père Miche… je vous demande pardon pour tout à l’heure. J’ai été malpoli. Une baguette, s’il vous plaît.'); await p('Ah, voilà qui est mieux ! Tenez, mon garçon.'); }
      else { await p('Bonsoir, jeune homme ! Une baguette ? Elle sort du four !');
        if (await repond(['« Volontiers ! Elle sent divinement bon. »', '« Pas le temps pour le pain. Répondez plutôt à mes questions. »']) === 1) { await h('Pas le temps pour le pain. Répondez plutôt à mes questions.'); await p('Pas le temps pour mon pain ?! Alors moi, je n’ai pas le temps pour vos questions. Hmpf !', 'angry'); G.f.mv = 1; G.mis.d = 'Père Miche s’est vexé. Il faudrait revenir lui parler… plus gentiment.'; return; }
        await h('Volontiers ! Elle sent divinement bon.', 'smile'); await p('Hé hé ! Une pièce et elle est à vous.'); }
      await h('Je me présente : Inspecteur Hugo, de la police de Paris. Monsieur Eiffel m’a chargé de retrouver un ami à lui, un monsieur à moustache, très élégant. On dit qu’il venait ici chaque matin.');
      await p('Le savant aux éclairs ! Deux baguettes chaque matin, jamais une de plus. Et il me payait avec des pièces… toutes chaudes ! Je n’ai jamais compris pourquoi.');
      await h('Des pièces chaudes ? Curieux… Et où allait-il, ensuite ?');
      await p('Ça, je ne sais pas. Mais Marguerite, la fermière de la rue Lepic, lui livrait son lait. Elle sait sûrement où il habite. Vous la trouverez à Montmartre.');
      await h('Merci, Père Miche. Gardez-moi une baguette pour la route.', 'smile');
      G.f.e2 = 1; mission('Retrouver la fermière', 'Marguerite, la fermière, livrait le lait de Tesla. On la trouve rue Lepic, à Montmartre : métro jusqu’à Abbesses, ou à pied par l’avenue de l’Opéra et le Moulin Rouge.', 'lepic');
    },
    'Marguerite': async (a, t, k) => {
      const m_ = (x, m = 'smile') => say('Marguerite', x, { actor: a, mood: m, face: k }), h = (x, m) => hu(x, k, m);
      if (!G.f.e2 || G.f.e3) return m_(t);
      if (G.f.gv) { await h('Marguerite, pardonnez-moi, j’ai été brusque. Ce monsieur a disparu depuis trois jours, et ses amis s’inquiètent.'); await m_('Bon… Puisque c’est pour l’aider.'); }
      else { await m_('Meuh… Pardon, c’est l’habitude ! Bonsoir, jeune homme.'); await h('Bonsoir, madame. Inspecteur Hugo, de la police de Paris. Père Miche m’a dit que vous livriez du lait à un savant. Où habite-t-il ?');
        await m_('Hmm… Je ne donne pas l’adresse de mes clients au premier venu. Pourquoi le cherchez-vous ?');
        if (await repond(['« Il a disparu depuis trois jours, et ses amis s’inquiètent. »', '« Ça ne vous regarde pas. Répondez, c’est la police. »']) === 1) { await h('Ça ne vous regarde pas. Répondez, c’est la police.'); await m_('Eh bien la police se débrouillera sans moi ! Meuh !', 'angry'); G.f.gv = 1; G.mis.d = 'Marguerite n’a pas aimé le ton d’Hugo. Revenir lui parler et lui expliquer pourquoi on cherche ce monsieur.'; return; }
        await h('Il a disparu depuis trois jours, et ses amis s’inquiètent.', 'sad'); await m_('Disparu ? Oh, le pauvre homme…', 'sad'); }
      await m_('Tout en haut de la Butte, chez l’horloger, place du Moulin. Il louait la petite pièce du fond. Mais depuis trois jours, ma bouteille reste devant la porte. Personne ne la prend.', 'sad');
      await m_('Et l’autre nuit, j’ai vu une drôle de lumière bleue, là-haut. Comme un éclair… mais sans orage.', 'sad');
      await h('Un éclair sans orage… Merci, Marguerite. Allons voir cet horloger.');
      G.f.e3 = 1; mission('Trouver l’atelier de Tesla', 'Tesla louait une pièce chez l’horloger, en haut de la Butte Montmartre, place du Moulin. Entrer dans l’horlogerie.', 'butte');
    },
    'Maître Tocante': async (a, t, k) => {
      const o = (x, m = 'smile') => say('Maître Tocante', x, { actor: a, mood: m, face: k }), h = (x, m) => hu(x, k, m);
      if (!G.f.e3 || G.f.e4) return o(t);
      await o('Tic, tac… Ah, un client ! Toutes mes pendules sont en retard, je vous préviens.');
      await h('Bonsoir, monsieur. Inspecteur Hugo, de la police de Paris. Je cherche Monsieur Tesla. Marguerite m’a dit qu’il louait une pièce chez vous.');
      await o('Le pauvre homme… Oui, l’arrière-boutique. Il y bricolait jour et nuit, avec des étincelles plein les doigts. Et puis, il y a trois nuits : un grand éclair bleu, un bruit de verre cassé… et plus rien.', 'sad');
      await o('La porte est fermée à clé depuis. Et la clé, il l’avait sur lui.', 'sad');
      await h('Une porte close, un éclair sans orage et des pièces toutes chaudes… Cette affaire devient passionnante.', 'smile');
      G.f.e4 = 1; G.chap = 2; mission('Ouvrir l’arrière-boutique', 'La porte de l’atelier de Tesla, au fond de l’horlogerie, est fermée à clé depuis trois nuits. Il va falloir trouver un moyen de l’ouvrir…', 'butte');
    },
  };
  // ================================================================ L'ENQUÊTE, CHAPITRES 2 À 7
  // un objet ramassé apparaît en grand à l'écran, puis file se ranger dans la sacoche (les tranches de clé ont chacune leur dessin)
  const donne = async (k, nom, n = 1) => { const I = G.inv ||= {}; I[k] = (I[k] || 0) + n; if (I[k] <= 0) delete I[k]; if (n > 0 && !auto()) { const img = k === 'cle' ? [`i/cle.webp`, IMG_CLE2, IMG_CLE3][Math.min(2, I[k] - 1)] : k === 'ticket' ? IMG_TICKET : ALIM[k] ? FOOD['IMG_' + k.toUpperCase()] : k === 'feuillet' ? `i/feuillet_${Math.min(4, I[k])}.webp` : k === 'billetT' ? billetImg(G.billet) : `i/${k}.webp`; await apparition(img, '#bS', nom); } };
  const a_ = k => (G.inv || {})[k] || 0;
  const parle = (a, nom, kind) => (x, m = 'smile') => say(nom, x, { actor: a, mood: m, face: kind });
  const moi = kind => (x, m) => hu(x, kind, m);
  const seul = (x, m) => say(HUGO, x, { actor: A, mood: m, face: 'solo', moi: 1, pense: 1 }); // Hugo pense : c'est écrit dans la bulle
  const bloque = async f => { F.lock++; try { return await f(); } finally { F.lock--; } };
  // les cinématiques de chapitre : The Pendulum Study pendant la vidéo, puis retour en fondu à la musique du jeu
  const FILM = { 4: 'a/chap4.mp4', 7: 'a/chap7.mp4' };
  // les vidéos de Tesla : Gavroche demande ce qui s'est passé, Hugo raconte, puis on voit la scène
  const raconte = async (question, recit, src, apres) => { const g = F.npcs.gavroche; if (g) { F.face(g, A); F.face(A, g); }
    const ga = (t, m) => say('Agent Gavroche', t, { actor: g, mood: m, face: 'acolyte' });
    // si Hugo raconte pendant la cinématique, ses répliques passent sur l'image ; sans vidéo, il les dit comme avant
    const dit = new Set((RECIT[src] || []).map(r => r[1])); await ga(question);
    if (!dit.size) { for (const r of recit) await hu(r, 'acolyte'); if (await film(src)) await fade(false, 700); }
    else if (await film(src)) await fade(false, 700); else { dit.clear(); for (const r of recit) await hu(r, 'acolyte'); }
    for (const [qui, t, m] of apres) if (!dit.has(t)) await (qui === 'g' ? ga(t, m) : hu(t, 'acolyte', m)); };
  // la voix d'Hugo quand il raconte ce qui est arrivé à Tesla
  Object.assign(VOIX_LIGNE, { "Ma bobine a avalé trop de lumière : les fils de contact ont sauté ! Tant qu’ils ne sont pas reliés, je ne peux pas poser l’étincelle.": 'a/t_fin2.mp3#0.00-6.30', "Oh si, Baron. Vous êtes entré dans l’atelier de Tesla, la nuit où il a disparu.": 'a/h_fin2.mp3#0.00-5.03', "Et vous aviez un complice dans la police : l’Inspecteur Truffe.": 'a/h_fin2.mp3#5.53-9.05', "Ce sont vos hommes qui ont enlevé Tesla, chez la Comtesse.": 'a/h_fin2.mp3#9.55-12.68', "Bien joué, mon ami !": 'a/vx_fin2.mp3#7.02-8.18', "Assez ! Rendez-moi cette étincelle, sale matou !": 'a/b_finale.mp3#0.00-4.85', "Fini ? Vous n’avez rien contre moi, Inspecteur ! Pas la moindre preuve !": 'a/b_finale.mp3#5.35-13.12', "Je n’ai jamais mis les pieds dans l’atelier de ce Tesla !": 'a/b_finale.mp3#13.62-16.91', "Cet Inspecteur Truffe ? Je ne le connais même pas !": 'a/b_finale.mp3#17.41-21.21', "Et mes hommes n’ont jamais touché à Tesla !": 'a/b_finale.mp3#21.71-24.68', "Ha ! Et quel rapport avec ce que je viens de dire ?": 'a/b_finale.mp3#25.18-28.59', "Un bout de papier brûlé ? Ça ne prouve rien du tout !": 'a/b_finale.mp3#29.09-33.53', "Une vieille clé ? Tout Paris a des clés, Inspecteur !": 'a/b_finale.mp3#34.03-39.65', "Grr… Ce n’est… ce n’est pas possible !": 'a/b_finale.mp3#40.15-43.53', "Merci, mes amis ! Voilà pourquoi je vous l’avais envoyé, Inspecteur. Lui seul pouvait vous guider jusqu’au bout.": 'a/e_finale.mp3#9.91-16.60', "Les fils de la bobine passent sous la plateforme. Je vous montre !": 'a/e_finale.mp3#17.10-20.78', "Laissez, Inspecteur, je m’occupe du nœud ! Des pattes de chat, c’est fait pour ça.": 'a/g_finale.mp3#31.37-36.84', "Échec et mat, Baron !": 'a/g_finale.mp3#37.34-38.84', "Inspecteur, pensez à l’atelier de Monsieur Tesla…": 'a/g_finale.mp3#39.34-42.91', "Inspecteur, souvenez-vous du tiroir de Truffe…": 'a/g_finale.mp3#43.41-47.57', "Inspecteur, et ce qu’a laissé le ravisseur chez la Comtesse ?": 'a/g_finale.mp3#48.07-52.20', "D’abord, libérer Monsieur Eiffel.": 'a/h_fin.mp3#20.77-23.25', "Ces nœuds sont serrés comme un étau…": 'a/h_fin.mp3#23.75-26.05', "C’est fini, Baron.": 'a/h_fin.mp3#26.55-27.53', "Ce gant était dans l’atelier, plein de suie de gaz. Et sur le bouton, un « B » doré : vos armoiries, Baron.": 'a/h_fin.mp3#28.03-36.41', "Alors pourquoi ce billet, signé de votre B, dormait-il dans son tiroir ? « Une lanterne en or » pour l’avoir aidé.": 'a/h_fin.mp3#36.91-45.26', "Tesla a arraché ce tissu à son ravisseur, chez la Comtesse. Le manteau à carreaux de votre complice, Truffe.": 'a/h_fin.mp3#45.76-53.14', "Il a lancé la bobine à vide ! Elle avale toutes les flammes de Paris, jusqu’à la dernière bougie !": 'a/t_fin.mp3#18.74-24.80', "Maintenant, l’étincelle ! Avec elle, ma bobine rend la lumière à chaque maison, par les airs, sans gaz ni fil… et gratuitement.": 'a/t_fin.mp3#32.65-41.63', 'Regarde bien, Gavroche. Monsieur Tesla travaillait tard, penché sur ses bobines, comme tous les soirs.': 'a/h_atelier1.mp3', 'Des hommes du gaz sont entrés par la fenêtre, sans un bruit. L’un d’eux a perdu ce gant.': 'a/h_atelier2.mp3', 'Tesla les a vus arriver. Il a lancé sa grande bobine : l’éclair bleu, le verre qui éclate… Ça a dû se passer à peu près comme ça.': 'a/h_atelier3.mp3', 'Le temps qu’ils reprennent leurs esprits, il avait brûlé sa lettre et filé. Il est vivant, Gavroche. Il se cache.': 'a/h_atelier4.mp3',
    'Tesla dormait ici, à l’abri chez la Comtesse. Il se croyait en sécurité.': 'a/h_boutique1.mp3', 'Les hommes du Baron sont entrés au milieu de la nuit, avec une lanterne verte. Il n’a même pas eu le temps de se défendre.': 'a/h_boutique2.mp3', 'Ils l’ont tiré du lit et emmené de force. Et en se débattant, il a arraché ce morceau de manteau.': 'a/h_boutique3.mp3', 'Je te le promets, Gavroche.': 'a/h_boutique4.mp3',
    // la rencontre sur le quai
    "Inspecteur Hugo ? Enfin ! Agent Gavroche, pour vous servir.": 'a/r_quai1.mp3',
    "Un chat… agent ? On m’avait promis un guide, pas un matou.": 'a/r_quai2.mp3',
    "Le meilleur guide de Paris, monsieur. Je connais chaque toit, chaque pavé et chaque gouttière. C’est Monsieur Eiffel en personne qui m’envoie.": 'a/r_quai3.mp3',
    "Sa lettre ne disait que trois mots : « Venez vite. Disparu. » Qui a disparu ?": 'a/r_quai4.mp3',
    "Son ami, Monsieur Nikola Tesla. Le savant des éclairs. Il s’est volatilisé il y a trois nuits, sans laisser un mot.": 'a/r_quai5.mp3',
    "Un savant qui s’évapore à quelques jours de la grande Exposition… Voilà qui ne me plaît pas du tout.": 'a/r_quai6.mp3',
    "Monsieur Eiffel vous attend au pied de sa tour, au Champ-de-Mars. Tenez : le plan de Paris. Avec ça, impossible de vous perdre.": 'a/r_quai7.mp3',
    "Et je note la mission en cours dans votre carnet d’enquête, au fond de la sacoche. Si vous oubliez quoi faire, jetez-y un œil.": 'a/r_quai8.mp3',
    "Un chat qui tient les carnets… Paris commence fort. En route, Agent Gavroche.": 'a/r_quai9.mp3',
    "Évidemment ! Un inspecteur sans son agent, c’est comme une baguette sans croûte. Je vous suis.": 'a/r_quai11.mp3',
    'Mais attendez… Monsieur Tesla s’habille toujours en noir. Ce tissu à carreaux, ce n’est pas le sien !': 'a/g_boutique3.mp3', 'Exactement, Gavroche. En se débattant, il l’a arraché au manteau d’un de ses ravisseurs. Celui qui porte un manteau à carreaux était ici cette nuit.': 'a/h_boutique5.mp3',
    'Partez devant, Inspecteur ! J’ai une petite chose à aller chercher… Je vous rejoins là-haut.': 'a/g_tour.mp3', 'Maintenant ? Gavroche, attends !': 'a/h_tour.mp3',
    // la scène finale
    "Toutes les lumières de Paris… éteintes !": 'a/h_fin.mp3#0.00-3.15', "Gavroche ?! Comment es-tu arrivé ici ?": 'a/h_fin.mp3#3.65-6.42', "Regardez ! Toutes les fenêtres, toutes les lanternes… Paris s’illumine !": 'a/h_fin.mp3#6.92-12.51', "Je n’ai fait que suivre les indices… avec le meilleur des guides.": 'a/h_fin.mp3#13.01-16.78', "Je ne peux pas abandonner maintenant. Paris compte sur nous !": 'a/h_fin.mp3#17.28-20.27',
    "Celle-ci, Baron !": 'a/g_finale.mp3#0.00-1.01', "Un chat trouve toujours le chemin des toits, Inspecteur. Et j’ai un aveu à vous faire…": 'a/g_finale.mp3#1.51-7.32', "Avant d’être l’Agent Gavroche, je m’appelais Mačak. Je suis le chat de Monsieur Tesla. C’est moi qui garde l’étincelle, depuis le début, au fond de ma besace.": 'a/g_finale.mp3#7.82-21.08', "À vous de jouer, Inspecteur : reliez les fils, et rendez la lumière à Paris !": 'a/g_finale.mp3#21.58-26.58', "Le meilleur guide de Paris, monsieur. Je vous l’avais bien dit !": 'a/g_finale.mp3#27.08-30.87',
    "Encore vous, Inspecteur ? Trop tard ! La bobine est en place. Regardez bien : Paris va m’obéir.": 'a/b_fin1.mp3', "Ha ! Désormais, chaque lueur de Paris sera à moi. Et ceux qui voudront la lumière la paieront… très cher !": 'a/b_fin2.mp3', "Une étincelle ? Quelle étincelle ?": 'a/b_fin3.mp3', "Grrr… Battu par un gamin et un chat !": 'a/b_fin4.mp3',
    "Inspecteur ! Il ne sait pas ce qu’il fait !": 'a/e_finale.mp3#0.00-2.95', "Inspecteur Hugo, Paris vous doit ses lueurs. Et moi, je vous dois mon ami.": 'a/e_finale.mp3#3.45-9.41',
    "Vous ne comprenez rien, Baron ! Sans l’étincelle, ma bobine ne fait que voler la lumière. Elle ne peut pas la rendre !": 'a/t_fin.mp3#0.00-7.08', "Mon fidèle compagnon ! Je savais que tu viendrais.": 'a/t_fin.mp3#7.58-11.13', "Ma lumière, offerte à chaque maison. Gratuitement, pour tout le monde. Merci, Inspecteur Hugo.": 'a/t_fin.mp3#11.63-18.24',
    "Baron de Paris, au nom de la loi, vous êtes en état d’arrestation ! Et l’Inspecteur Truffe nous a tout raconté.": 'a/m_fin1.mp3',
    // la rencontre avec Eiffel
    "Inspecteur Hugo ! Merci d’être venu si vite. Gustave Eiffel. Et voici ma tour… Dans quelques jours, le monde entier viendra l’admirer.": 'a/e_ren1.mp3', "Nikola est mon ami. Il est venu à Paris pour l’Exposition, avec une invention dont il refusait de parler, même à moi. Il répétait : « Gustave, bientôt, Paris brillera comme jamais. »": 'a/e_ren2.mp3', "Il y a trois nuits, il devait me retrouver ici. Il n’est jamais venu. Et la police ne m’écoute pas : pour elle, un savant qui disparaît est un savant parti en voyage.": 'a/e_ren3.mp3', "Il travaillait en secret, quelque part dans Paris. Il ne m’a jamais dit où. Mais chaque matin, il achetait son pain chez le même boulanger : Père Miche, sur le parvis de Notre-Dame.": 'a/e_ren4.mp3', "Faites vite, Inspecteur. Je n’aime pas les silences de Nikola.": 'a/e_ren5.mp3',
    "Monsieur Eiffel. Votre agent m’a parlé de Monsieur Tesla. Que s’est-il passé ?": 'a/h_ren1.mp3', "Avait-il des habitudes ? Un endroit où il travaillait ?": 'a/h_ren2.mp3', "Alors c’est là que commence notre enquête.": 'a/h_ren3.mp3',
    // la rencontre avec la Comtesse
    "Bonsoir, madame. Inspecteur Hugo, de la police de Paris. Pardonnez cette drôle de question… connaissez-vous les nuages ?": 'a/h_com1.mp3', "Si je les connais ! Pendant quarante ans, on m’a appelée la Comtesse des Nuages. Le ballon du parvis de Notre-Dame, c’est le mien.": 'a/c_ren1.mp3', "Nikola se cachait chez moi, dans ma boutique d’antiquités. Mais cette nuit, des hommes du gaz sont venus. Ils l’ont emmené… et ce matin, Gustave a disparu à son tour.": 'a/c_ren2.mp3', "Venez, Inspecteur. Ma boutique est sous les arcades de la place des Vosges. Regardez la cachette de Nikola : vous verrez peut-être ce qui m’a échappé.": 'a/c_ren3.mp3',
    // Zéphyr
    "Bonsoir ! Zéphyr, aéronaute, pour vous servir. Ce ballon appartient à Madame la Comtesse… mais c’est moi qui le pilote !": 'a/z_1.mp3', "Des toits de Montmartre jusqu’à la tour de Monsieur Eiffel ! Un petit tour, Inspecteur ?": 'a/z_2.mp3', "Accrochez-vous à votre chapeau, Inspecteur !": 'a/z_3.mp3', "Comme vous voudrez. Je ne bouge pas d’ici : le vent tourne toujours en ma faveur !": 'a/z_4.mp3', "Alors, Inspecteur, ce petit tour au-dessus de Paris ?": 'a/z_5.mp3', "Re-bonsoir, Inspecteur ! Vous avez la boussole : dehors, touchez-la et j’arrive. Mais on peut aussi partir d’ici, si vous voulez.": 'a/z_6.mp3', "Alors, Inspecteur ? Paris vu d’en haut, ça change tout, hein !": 'a/z_7.mp3', "Tenez, prenez cette boussole de cuivre. Madame la Comtesse en confie une à tous les amis du ballon.": 'a/z_8.mp3', "Quand vous serez dehors, touchez-la : je viendrai vous chercher, où que vous soyez, et je vous emmènerai où vous voudrez !": 'a/z_9.mp3',
    "Inspecteur Hugo, de la police de Paris. Il vole vraiment au-dessus de toute la ville ?": 'a/h_zep1.mp3',
    "Avec ces masques, personne ne nous reconnaîtra, Inspecteur. Même pas le Baron !": 'a/g_bal1.mp3', "Il est là-bas, au fond, avec l’homme au manteau à carreaux. Approchons-nous l’air de rien, et écoutons.": 'a/h_bal1.mp3',
    "Ce savant de malheur nous a filé entre les doigts…": 'a/b_bal1.mp3', "Il se cache sous Paris, Baron. Dans les catacombes. Mais la grille est fermée, et la clé a disparu.": 'a/t_bal1.mp3', "Le savant l’a séparée en trois tranches qui s’emboîtent, et les a cachées dans Paris. D’après nos espions : « la verrière, la rosace et les ailes ».": 'a/t_bal2.mp3', "Alors trouvez-la, avant la nuit de l’inauguration ! Avec la bobine de Tesla, la tour sera à moi… et tout Paris paiera ma lumière, lanterne par lanterne.": 'a/b_bal2.mp3', "Comptez sur moi. Personne ne soupçonne rien : on me fait confiance, à moi.": 'a/t_bal3.mp3', "Assez parlé. Allons saluer mes invités… et pas un mot à quiconque.": 'a/b_bal3.mp3',
    "Ils ne m’ont même pas reconnu. Merci, les masques !": 'a/h_bal2.mp3', "Le Baron cherche la clé des catacombes, lui aussi. Il faut la trouver avant lui : la verrière, la rosace et les ailes… le Louvre, Notre-Dame et le Moulin Rouge !": 'a/h_bal3.mp3', "Et cet homme au manteau à carreaux… je suis sûr de l’avoir déjà vu quelque part.": 'a/h_bal4.mp3',
    "Bonsoir, Brigadier. Inspecteur Hugo. Voici mon invitation.": 'a/h_bri1.mp3', "Un masque ? Où vais-je en trouver un à cette heure-ci ?": 'a/h_bri2.mp3', "Un loup de velours noir, brodé d’or… parfait pour un inspecteur incognito.": 'a/h_bri3.mp3', "Méconnaissable. Allons voir le Brigadier.": 'a/h_bri4.mp3', "Et pour moi, celui avec la plume ! Alors, Inspecteur, comment je suis ?": 'a/g_bri1.mp3',
    "Halte ! Ce soir, le bal du Baron est réservé à ses invités. Pas d’invitation, pas de bal.": 'a/br_1.mp3', "Invitation en règle… mais ce soir, c’est un bal masqué ! Sans masque, entrée interdite, même avec ça.": 'a/br_2.mp3', "Il y a un panier de masques contre le mur, sur le côté. Servez-vous, et revenez me voir.": 'a/br_3.mp3', "Sans masque, on ne monte pas. Le panier est là-bas, contre le mur.": 'a/br_4.mp3', "Ah, voilà qui est mieux ! Bonne soirée, euh… monsieur le masque.": 'a/br_5.mp3',
    "Vu mon âge, je vais rester garder le ballon.": 'a/c_tour.mp3',
    "Merci, Mačak… mon ami. Tant que tu seras là, Paris ne manquera jamais de lumière.": 'a/h_calin.mp3',
    "Alors c’est vous, la vieille amie de Monsieur Tesla. Son journal dit qu’il se cache chez une amie qui connaît les nuages.": 'a/h_com2.mp3', "Monsieur Eiffel m’a tout raconté : la grande bobine, la tour, la lumière offerte à tout Paris.": 'a/h_com3.mp3', "Se cachait ? Il n’y est plus ?": 'a/h_com4.mp3', "Le Baron l’a trouvé avant nous…": 'a/h_com5.mp3', "Monsieur Eiffel aussi ? Alors il n’y a plus une minute à perdre.": 'a/h_com6.mp3',
    "Doucement, jeune homme… Les hommes du Baron posent les mêmes questions depuis trois jours. Qui me dit que vous n’êtes pas l’un d’eux ?": 'a/c_cafe1.mp3', "Gustave vous a fait confiance ? Alors moi aussi. Oui, Nikola se cachait chez moi, dans ma boutique d’antiquités.": 'a/c_cafe2.mp3', "Ce matin, en descendant ouvrir, j’ai trouvé la porte forcée et son lit vide.": 'a/c_cafe3.mp3', "Et ce n’est pas tout. J’ai aussitôt fait porter un mot à Gustave pour le prévenir. Pas de réponse, et son bureau est fermé à clé. Ça ne lui ressemble pas.": 'a/c_cafe4.mp3',
    "Des éclats de verre… et ils sont encore tièdes. Le grand éclair bleu, c’était ici.": 'a/h_labo1.mp3', "Un gant noir, plein de suie de gaz. Et sur le bouton, une lettre dorée : un « B ».": 'a/h_labo2.mp3', "Des morceaux de papier, à moitié brûlés dans le poêle. On dirait une lettre déchirée…": 'a/h_labo3.mp3', "« Là où dorment les os »… un cimetière ? Tesla se cache quelque part, mais où ?": 'a/h_labo4.mp3', "Un gant marqué d’un « B », une fuite précipitée… Et « là où dorment les os »… un cimetière ! Le Père-Lachaise, peut-être. Allons interroger le gardien.": 'a/h_labo5.mp3',
    // les voix de Truffe sur la terrasse : un seul fichier, chaque réplique à sa place (début-fin en secondes)
    "Tiens, le petit Hugo. Je suis en pause, mon garçon. Qu’y a-t-il ?": 'a/vx_truffe.mp3#0.00-4.21', "M’arrêter ? Moi ? Sans la moindre preuve ? Hé hé… Retournez jouer, mon garçon.": 'a/vx_truffe.mp3#4.81-11.10', "Je… je…": 'a/vx_truffe.mp3#11.70-13.01', "Pardon… Le Baron m’avait promis une lanterne en or. J’ai été bête.": 'a/vx_truffe.mp3#13.61-19.72', "Tesla est enfermé dans une usine à gaz du Baron. Et Eiffel… le Baron l’emmène ce soir au sommet de la tour, pour l’inauguration. Il veut prendre la tour avec la bobine !": 'a/vx_truffe.mp3#20.32-31.66', "Je n’en sais rien, je vous le jure ! Je sais seulement que ses hommes ont emmené Tesla en barque, cette nuit, par la Seine.": 'a/vx_truffe.mp3#32.26-39.94', "Demandez aux pêcheurs des berges, Inspecteur. Ils voient tout ce qui passe sur l’eau.": 'a/vx_truffe.mp3#40.54-45.53', "J’ai honte, Inspecteur. Sauvez-les…": 'a/vx_truffe.mp3#46.13-49.26', "Je suis en pause, jeune homme. Revenez plus tard.": 'a/vx_truffe.mp3#49.86-52.81',
    "Inspecteur Truffe. Il faut qu’on parle.": 'a/vx_hugo_terrasse.mp3#0.00-2.85', "Vous êtes en état d’arrestation !": 'a/vx_hugo_terrasse.mp3#3.45-5.46', "Riez toujours, Truffe. Et ça, c’est quoi ?": 'a/vx_hugo_terrasse.mp3#6.06-8.83', "Vous étiez au bal du Baron, avec votre manteau à carreaux. Et ce billet était dans votre tiroir : « une lanterne en or vous attend ».": 'a/vx_hugo_terrasse.mp3#9.43-19.01', "C’est vous qui avez prévenu le Baron. Où sont Monsieur Tesla et Monsieur Eiffel ?": 'a/vx_hugo_terrasse.mp3#19.61-24.66', "Laquelle de ses usines ? Le Baron en a partout autour de Paris.": 'a/vx_hugo_terrasse.mp3#25.26-29.36', "En barque… Les pêcheurs des berges passent la nuit au bord de l’eau. Ils ont peut-être vu quelque chose.": 'a/vx_hugo_terrasse.mp3#29.96-36.10',
        "Halte-là ! Police ! Que personne ne bouge !": 'a/vx_finale.mp3#0.00-3.13', "Toute la brigade de Rivoli encercle la tour, Baron. C’est terminé.": 'a/vx_finale.mp3#3.73-8.44', "Médor ?! Mais… qui vous a prévenu ?": 'a/vx_finale.mp3#9.04-12.85', "Sergent Médor ! Vous arrivez juste à temps.": 'a/vx_finale.mp3#13.45-16.66', "Vous… vous allez me le payer !": 'a/vx_finale.mp3#17.26-21.13', "Si je ne peux pas avoir Paris, personne ne l’aura !": 'a/vx_finale.mp3#21.73-26.48',
    // et celle de Gavroche
    'Inspecteur… le verre brisé, ce gant, cette lettre brûlée. Qu’est-ce qui s’est passé ici, à votre avis ?': 'a/g_atelier1.mp3', 'Il est malin, Monsieur Tesla. Il nous a laissé de quoi le suivre.': 'a/g_atelier2.mp3', 'Le lit défait, le panier vide… Inspecteur, qu’est-ce qui s’est passé ici cette nuit ?': 'a/g_boutique1.mp3', 'Pauvre Monsieur Tesla… On va le retrouver, hein, Inspecteur ?': 'a/g_boutique2.mp3' });
  // récit d'Hugo dit pendant la cinématique : [début, texte de la réplique, durée] ; la voix vient de VOIX_LIGNE, le texte s'affiche en sous-titre
  const RECIT = {
    // départ de l'usine : Gavroche reste à terre et parle à Hugo dans la cinématique
    'a/chap7.mp4': [[5.4, 'Partez devant, Inspecteur ! J’ai une petite chose à aller chercher… Je vous rejoins là-haut.', 5.2, 'Agent Gavroche'], [10.7, 'Maintenant ? Gavroche, attends !', 2.9, HUGO], [36.0, 'Vu mon âge, je vais rester garder le ballon.', 3.8, 'La Comtesse des Nuages']],
    // la tour : Gavroche tombe du ciel devant le Baron
    'a/fin1.mp4': [[.4, 'Une étincelle ? Quelle étincelle ?', 3.7, 'Le Baron de Paris'], [8.3, 'Celle-ci, Baron !', 1.5, 'Agent Gavroche'], [11.0, 'Gavroche ?! Comment es-tu arrivé ici ?', 3.4, HUGO], [14.4, 'Un chat trouve toujours le chemin des toits, Inspecteur. Et j’ai un aveu à vous faire…', 6.3, 'Agent Gavroche']],
    // Gavroche avoue qui il est et remet l'étincelle à Tesla
    'a/fin3.mp4': [[.3, 'Avant d’être l’Agent Gavroche, je m’appelais Mačak. Je suis le chat de Monsieur Tesla. C’est moi qui garde l’étincelle, depuis le début, au fond de ma besace.', 13.8, 'Agent Gavroche'], [15.8, 'Mon fidèle compagnon ! Je savais que tu viendrais.', 3.6, 'Nikola Tesla']],
    // Paris s'illumine
    'a/combat.mp4': [[6.0, 'Bien joué, mon ami !', 1.6, HUGO], [11.6, 'Vous… vous allez me le payer !', 3.0, 'Le Baron de Paris', 1]],
    // il abaisse le levier en le disant
    'a/noir.mp4': [[0.3, 'Si je ne peux pas avoir Paris, personne ne l’aura !', 3.4, 'Le Baron de Paris', 1]],
    'a/fin_a.mp4': [[14.0, 'Regardez ! Toutes les fenêtres, toutes les lanternes… Paris s’illumine !', 6.4, HUGO]],
    // le câlin d'Hugo et Gavroche, au ralenti : le dernier mot d'Hugo
    'a/fin_b.mp4': [[14.45, 'Merci, Mačak… mon ami. Tant que tu seras là, Paris ne manquera jamais de lumière.', 6.3, 'Hugo, en pensée']],
    'a/chap2.mp4': [[.1, 'Regarde bien, Gavroche. Monsieur Tesla travaillait tard, penché sur ses bobines, comme tous les soirs.', 6.8], [6.95, 'Des hommes du gaz sont entrés par la fenêtre, sans un bruit. L’un d’eux a perdu ce gant.', 5.9], [12.85, 'Tesla les a vus arriver. Il a lancé sa grande bobine : l’éclair bleu, le verre qui éclate… Ça a dû se passer à peu près comme ça.', 9.15], [22.2, 'Le temps qu’ils reprennent leurs esprits, il avait brûlé sa lettre et filé. Il est vivant, Gavroche. Il se cache.', 7.85]],
    'a/chap6.mp4': [[.3, 'Tesla dormait ici, à l’abri chez la Comtesse. Il se croyait en sécurité.', 5.25], [5.75, 'Les hommes du Baron sont entrés au milieu de la nuit, avec une lanterne verte. Il n’a même pas eu le temps de se défendre.', 7.8], [13.75, 'Ils l’ont tiré du lit et emmené de force. Et en se débattant, il a arraché ce morceau de manteau.', 6.7]] };
  const VOIX = { 'a/fin1.mp4': [['a/vx_fin2.mp3#51.18-53.61', 6.33]], 'a/chap2.mp4': [['a/explosion.mp3', 13.9, { vol: .45 }]], 'a/chap3.mp4': [['a/voix3.mp3', 8.3]], 'a/chap5.mp4': [['a/voix5.mp3', 7.0]], 'a/ballon.mp4': [['a/voixb.mp3', 13.0]], 'a/promenade.mp4': [['a/g_promenade.mp3', 9.2], ['a/voixp.mp3', 25.8]], 'a/combat.mp4': [['a/vx_finale.mp3#27.38-28.12', 3.6], ['a/vx_finale.mp3#27.38-28.12', 9.6], ['a/vx_fin2.mp3#0.00-1.12', 3.95], ['a/vx_fin2.mp3#0.00-1.12', 9.95], ['a/vx_fin2.mp3#30.58-31.48', 5.3], ['a/vx_fin2.mp3#30.58-31.48', 10.1], ['a/vx_fin2.mp3#30.58-31.48', 9.85], ['a/vx_fin2.mp3#30.58-31.48', 3.85]], 'a/fin_a.mp4': [['a/vx_fin2.mp3#31.98-34.48', 2.6], ['a/vx_fin2.mp3#17.28-21.28', 7.5], ['a/vx_fin2.mp3#21.78-24.58', 9.4], ['a/vx_fin2.mp3#17.28-21.28', 11.2], ['a/vx_fin2.mp3#25.08-30.08', 12.4], ['a/vx_fin2.mp3#40.68-50.68', 16.6]], 'a/fin_b.mp4': [['a/vx_fin2.mp3#40.68-50.68', 0.2], ['a/vx_fin2.mp3#40.68-50.68', 9.4], ['a/vx_fin2.mp3#40.68-50.68', 18.6]], 'a/noir.mp4': [['a/vx_fin2.mp3#31.98-34.48', 0.1], ['a/vx_fin2.mp3#8.68-11.68', 2.55], ['a/vx_fin2.mp3#34.98-40.18', 4.0], ['a/vx_fin2.mp3#34.98-40.18', 8.7], ['a/vx_fin2.mp3#17.28-21.28', 10.9], ['a/vx_fin2.mp3#1.62-6.52', 13.3]] };
  // une musique par ambiance : Montmartre, les intérieurs, les repaires du Baron, le ciel ; ailleurs, Paris le soir
  const AMB = { gare_sl_f: 'gare', gare_sl: 'gare', quai_sl_1: 'gare', quai_sl_2: 'gare', quai_sl_3: 'gare', gare_n_f: 'gare', gare_n: 'gare', quai_n_1: 'gare', quai_n_2: 'gare', quai_n_3: 'gare', marais: 'marais', tailleur: 'marais', aventure: 'marais', cire: 'marais', lepic: 'montmartre', butte: 'montmartre', tertre: 'montmartre', sacre: 'montmartre', pigalle: 'montmartre', atelier: 'interieur', forge: 'interieur', boutique: 'interieur', commissariat: 'interieur', cafe: 'interieur', opint: 'interieur', nef: 'interieur', labo: 'interieur', bal: 'danger', repaire: 'danger', souterrain: 'danger', cata: 'danger', tour: 'ciel' };
  const mus7 = () => G.chap === 7 && G.f.apresCombat && !G.f.fin; // la musique finale démarre juste après le combat contre le Baron
  ui.defile = () => G.chap === 7 && !G.f.fin; // au dernier chapitre, les dialogues défilent tout seuls // le dernier chapitre a sa propre musique, sauf le combat
  const ambiance = () => musicScene(mus7() ? 'ch7' : AMB[G.scene] || true);
  // les énigmes et les indices de l'enquête ont leur propre musique, puis on retrouve celle du lieu
  const E = f => async (...a) => { if (!mus7()) musicScene('enquete'); try { return await f(...a); } finally { ambiance(); } };
  const lettre = E(MJ.lettre), feuilletsBalzac = E(MJ.feuilletsBalzac), enigme = E(MJ.enigme), suite = E(MJ.suite), moulin = E(MJ.moulin), lanternes = E(MJ.lanternes), vannes = E(MJ.vannes), circuit = E(MJ.circuit), cryptex = E(MJ.cryptex), rosaceJ = E(MJ.rosace);
  const film = async (src, mu) => { if (!src || auto()) return false; if (mu !== 'garde') musicScene(mu || (src === 'a/fin_a.mp4' || mus7() ? 'ch7' : 'cine')); const vx = [...(VOIX[src] || []).map(([v, t, o]) => ({ i: 0, t, src: v, ...o })), ...(RECIT[src] || []).filter(([, x, , , seul]) => VOIX_LIGNE[x] || seul).map(([t, x, dur, qui, seul, rate]) => ({ i: 0, t, src: VOIX_LIGNE[x] || null, txt: x, dur, qui: qui || HUGO, rate }))]; const ok = await game.cine([src], vx.length ? vx : null); if (src !== 'a/fin_a.mp4' && mu !== 'garde' && mu !== 'muet') ambiance(); return ok; };
  const chap = async (n, titre, sous, noir) => { G.chap = n; await bloque(async () => { const vu = FILM[n] && await film(FILM[n]); await chapitre(n, titre, sous); if (vu && !noir) await fade(false, 700); }); };
  const finChap = async () => { }; // pas de carte « fin de chapitre » : seule la carte du chapitre suivant s'affiche
  // un indice qui scintille au sol, ramassable une seule fois
  // un objet qui brille au sol, la nuit : un cœur de lumière qui palpite, un halo doré, un éclat en étoile de temps en temps,
  // et son reflet chaud étalé sur les pavés mouillés, comme les lumières de Paris
  const TXB = {}; const tx = (k, f) => TXB[k] ||= (() => { const c = document.createElement('canvas'); c.width = c.height = 128; f(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const rond = (g, st) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); st.forEach(([o, c]) => r.addColorStop(o, c)); g.fillStyle = r; g.fillRect(0, 0, 128, 128); };
  const seBaisse = async (x, y) => { if (auto() || window.__fast || !A.sprite || A.sit) return; F.lock++; F.input.x = F.input.y = 0; const dx = x - F.pos[0], dy = y - F.pos[1]; if (Math.hypot(dx, dy) > .15) A.g.rotation.y = Math.atan2(dx, -dy); await new Promise(ok => { A.gst = { t: 0, ok }; setTimeout(ok, 1200); }); F.lock = Math.max(0, F.lock - 1); }; // Hugo se baisse vers ce qu'il ramasse
  const brille = (x, y, label, fn0, quand = () => true) => { const p = F.snap(x, y), fn = async (...a) => { await seBaisse(x, y); return fn0(...a); }, t = F.thing(p[0], p[1], 1.4, label, fn, quand), z0 = F.zOf(p[0], p[1]), v = B(p[0], p[1], z0 + .16);
    const add = (o, c) => { const m = new THREE.SpriteMaterial({ map: o, color: c, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, blending: THREE.AdditiveBlending }); const sp = new THREE.Sprite(m); sp.position.copy(v); sp.renderOrder = 21; S.S.add(sp); AJOUTS.push(sp); return sp; };
    const coeur = add(tx('coeur', g => rond(g, [[0, 'rgba(255,255,245,1)'], [.18, 'rgba(255,236,170,.95)'], [.45, 'rgba(255,190,90,.35)'], [1, 'rgba(255,160,60,0)']])), 0xffffff);
    const halo = add(tx('halo', g => rond(g, [[0, 'rgba(255,224,150,.9)'], [.25, 'rgba(255,180,90,.45)'], [.6, 'rgba(255,150,60,.12)'], [1, 'rgba(255,140,50,0)']])), 0xffffff);
    const etoile = add(tx('etoile', g => { g.translate(64, 64); for (const [a, l, w] of [[0, 62, 3], [Math.PI / 2, 62, 3], [Math.PI / 4, 34, 1.6], [-Math.PI / 4, 34, 1.6]]) { g.save(); g.rotate(a); const r = g.createLinearGradient(-l, 0, l, 0); r.addColorStop(0, 'rgba(255,240,200,0)'); r.addColorStop(.5, 'rgba(255,250,230,1)'); r.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = r; g.beginPath(); g.ellipse(0, 0, l, w, 0, 0, Math.PI * 2); g.fill(); g.restore(); } }), 0xfff4dc);
    const reflet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tx('reflet', g => rond(g, [[0, 'rgba(255,210,120,1)'], [.3, 'rgba(255,170,80,.5)'], [.7, 'rgba(230,130,60,.14)'], [1, 'rgba(200,110,50,0)']])), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, blending: THREE.AdditiveBlending }));
    reflet.rotation.x = -PI / 2; reflet.position.copy(B(p[0], p[1], z0 + .03)); reflet.scale.set(2.6, 1.8, 1); reflet.renderOrder = 20; S.S.add(reflet); AJOUTS.push(reflet);
    let u = R() * 6, pr = 1 + R() * 2; const L = [coeur, halo, etoile, reflet];
    F.upd.push(dt => { const on = !!quand(); L.forEach(o => o.visible = on); if (!on) return; u += dt; const k = .82 + Math.sin(u * 3.1) * .12 + Math.sin(u * 7.3) * .06;
      coeur.scale.setScalar(.42 * k); coeur.material.opacity = .9 + .1 * k; halo.scale.setScalar(1.9 + .3 * Math.sin(u * 1.7)); halo.material.opacity = .7 + .3 * k; reflet.material.opacity = .65 + .35 * k;
      pr -= dt; const e = pr < 0 ? Math.max(0, 1 + pr / .45) : 0; if (pr < -.45) pr = 1.6 + R() * 2.4; const f = e > 0 ? Math.sin((1 - e) * PI) : 0; etoile.visible = f > .01; etoile.scale.setScalar(.4 + 1.0 * f); etoile.material.rotation = u * .6; etoile.material.opacity = f;
      if (R() < dt * 3) S.fx.emit({ x: v.x + (R() - .5) * .3, y: v.y + .05, z: v.z + (R() - .5) * .3, vy: .35 + R() * .3, vx: (R() - .5) * .1, l: 1.4, s: .12, s1: .02, k: 1, c: [1, .88, .55], a: .9 }); });
    return t; };
  // éclairs bleus vivants autour de la bobine de Tesla : redessinés sans cesse, ils claquent, bougent et font vaciller la lueur
  function arcs(o = {}) {
    // des rubans tournés vers la caméra : un cœur bleu très clair et un halo bleu profond, redessinés en zigzag plusieurs fois par seconde
    const c = o.c || B(0, 3.4, 3.32), N = o.n || 6, K = 9, kk = o.k || 1, r0 = .66 * kk, SEG = N * K, ruban = (col, op) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SEG * 18), 3)); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); m.frustumCulled = false; S.S.add(m); AJOUTS.push(m); return m; };
    const coeur = ruban('#cfe6ff', 1), halo = ruban('#2f78ff', .5), Pts = [], cam = new THREE.Vector3(), u = new THREE.Vector3(), w = new THREE.Vector3(), a_ = new THREE.Vector3(), b_ = new THREE.Vector3();
    const trace = () => { Pts.length = 0; for (let n = 0; n < N; n++) { const a = R() * PI * 2, d = (.9 + R() * 1.6) * kk, dz = (R() - .6) * 1.8 * kk; const L = [[c.x + Math.cos(a) * r0, c.y + .06 * kk, c.z + Math.sin(a) * r0]];
      for (let k = 1; k <= K; k++) { const s = k / K; L.push([c.x + Math.cos(a) * (r0 + d * s) + (R() - .5) * .3 * kk, c.y + .06 * kk + dz * s + (R() - .5) * .32 * kk, c.z + Math.sin(a) * (r0 + d * s) + (R() - .5) * .3 * kk]); } Pts.push(L); } };
    const pose = (m, lg) => { const P = m.geometry.attributes.position, A = P.array; let o = 0; S.cam.getWorldPosition(cam);
      for (const L of Pts) for (let k = 0; k < K; k++) { a_.set(...L[k]); b_.set(...L[k + 1]); u.subVectors(b_, a_); w.subVectors(a_, cam); w.cross(u).normalize().multiplyScalar(lg * (1 - k / K * .6));
        A.set([a_.x - w.x, a_.y - w.y, a_.z - w.z, a_.x + w.x, a_.y + w.y, a_.z + w.z, b_.x + w.x, b_.y + w.y, b_.z + w.z, a_.x - w.x, a_.y - w.y, a_.z - w.z, b_.x + w.x, b_.y + w.y, b_.z + w.z, b_.x - w.x, b_.y - w.y, b_.z - w.z], o); o += 18; }
      P.needsUpdate = true; };
    let t = 0, nx = 0; trace();
    F.upd.push(dt => { t += dt; if (t > nx) { nx = t + .05 + R() * .08; trace(); coeur.material.opacity = .7 + R() * .3; halo.material.opacity = .3 + R() * .35; if (o.lampe) S.lamps(o.lampe()); else if (!o.c) S.lamps([1, .5 + R() * .7, 1]); if (R() < (o.son ?? .12)) sfx('bolt'); }
      pose(coeur, .018 * Math.max(kk, .4)); pose(halo, .075 * Math.max(kk, .4));
      if (R() < dt * 30 * kk) S.fx.emit({ x: c.x + (R() - .5) * 2.4 * kk, y: c.y + (R() - .5) * 1.2 * kk, z: c.z + (R() - .5) * 2.4 * kk, vy: .3, l: .35, s: .16, s1: .02, k: 1, c: [.45, .7, 1], a: 1 }); }); }
  const pnj = (id, kind, x, y, nom, fn, o = {}) => { const a = F.npc('h_' + id, kind, x, y, { ry: o.ry ?? 0, solid: .38 }); a.arm = false; if (o.sit) a.sit = o.sit; if (fn) F.things.push({ a, r: o.r || 1.6, label: o.label || 'Parler', fn: () => { if (!a.sit && !a.fixe) F.face(a, A); return fn(a); } }); return a; };
  const auto = () => !!(window.__auto || window.__fast);
  // ---- chapitre 2 : l'atelier de Montmartre
  const enq0 = { ...ENQ };
  ENQ['Maître Tocante'] = async (a, t, k) => {
    const o = parle(a, 'Maître Tocante', k), h = moi(k);
    if (G.f.e4 && !G.f.k1) { await o('Cette serrure-là, c’est Monsieur Tesla qui l’a fabriquée. Électrique, qu’il disait ! Même moi, je n’y comprends rien.', 'sad'); await h('Qui pourrait l’ouvrir ?'); await o('Boulon, le forgeron, juste devant sur la place du Moulin. Il ouvre tout ce qui a une serrure… et même ce qui n’en a pas !'); G.f.k1 = 1; mission('Demander l’aide du forgeron', 'Boulon, le forgeron de la place du Moulin, sait ouvrir toutes les serrures. Sa serrurerie est sur la place du Moulin, à gauche en arrivant sur la Butte.', 'butte'); await chap(2, 'L’atelier de Montmartre', 'Une porte qui ne veut pas s’ouvrir'); return; }
    if (G.f.k3 && !G.f.l3) return o('Le passe-partout de Boulon ? Allez-y, la porte est au fond, à droite.');
    return enq0['Maître Tocante'](a, t, k);
  };
  ENQ['Boulon'] = async (a, t, k) => {
    const b = parle(a, 'Boulon', k), h = moi(k);
    if (G.f.k1 && !G.f.k2 && G.f.bv && !G.f.bok && !a_('pain')) return b('Pas de pain au chocolat, pas de passe-partout ! Père Miche en fait des fameux, sur le parvis de Notre-Dame.', 'angry');
    if (G.f.k1 && !G.f.k2 && !G.f.bv && !G.f.bok) { await b('Bienvenue à la Serrurerie Boulon ! On ouvre tout, on répare tout, et on ne pose pas de questions.');
      await h('Bonsoir. Inspecteur Hugo, de la police de Paris. Maître Tocante m’a dit que vous sauriez ouvrir la porte de l’atelier de Monsieur Tesla. Une serrure électrique.');
      if (await repond(['« Pourriez-vous m’aider, s’il vous plaît ? C’est très important. »', '« Au nom de la loi, venez m’ouvrir cette porte ! »']) === 1) { await h('Au nom de la loi, venez m’ouvrir cette porte !'); await b('Au nom de la loi ?! Ici, la seule loi, c’est celle de Boulon !', 'angry'); await b('Rapportez-moi un pain au chocolat de chez Père Miche, sur le parvis de Notre-Dame, et peut-être que j’oublierai votre ton.', 'angry');
        G.f.bv = 1; mission('Un pain au chocolat pour Boulon', 'Boulon est vexé. Pour qu’il accepte d’aider, lui rapporter un pain au chocolat de chez Père Miche, sur le parvis de Notre-Dame.', 'parvis'); return; }
      await h('Pourriez-vous m’aider, s’il vous plaît ? C’est très important.'); G.f.bok = 1; }
    if (G.f.k1 && !G.f.k2 && G.f.bv && a_('pain') && !G.f.bok) { await h('Voici votre pain au chocolat, Boulon. Et pardon pour tout à l’heure.'); donne('pain', '', -1); await b('Miam ! Tout chaud ! Bon, bon… Boulon ne sait pas rester fâché.', 'smile'); G.f.bok = 1; }
    if (G.f.k1 && !G.f.k2) { await b('Une serrure électrique ? Hé hé, j’adore ça ! Il me faut juste trois rouages de laiton pour fabriquer un passe-partout.'); await b('J’en avais trois dans ma poche… et ils sont tombés pendant ma promenade. Un près de la place du Tertre, un devant le Sacré-Cœur, et un dans la rue Lepic. Ils brillent, vous les verrez !', 'sad'); await h('Trois rouages, trois endroits. Je m’en occupe.', 'smile'); G.f.k2 = 1; mission('Retrouver les trois rouages', 'Boulon a perdu trois rouages de laiton qui brillent au sol : place du Tertre, devant le Sacré-Cœur et rue Lepic. Les lui rapporter à sa serrurerie, place du Moulin.', 'tertre'); return; }
    if (G.f.k2 && !G.f.k3) { if (a_('rouage') < 3) return b(`Plus que ${3 - a_('rouage')} rouage${3 - a_('rouage') > 1 ? 's' : ''} ! Place du Tertre, Sacré-Cœur, rue Lepic : ouvrez l’œil.`); await b('Les trois ! Bravo, Inspecteur. Un coup de marteau… une goutte d’huile… et voilà !'); donne('rouage', 'Rouages', -3); await donne('passe', 'Passe-partout'); await h('Un passe-partout ! Merci, Boulon.', 'smile'); G.f.k3 = 1; mission('Ouvrir l’arrière-boutique', 'Avec le passe-partout de Boulon, ouvrir la porte du fond dans l’horlogerie de Maître Tocante, sur la Butte.', 'butte'); return; }
    return b(t);
  };
  const ROUAGES = { tertre: [2.2, -2.4], sacre: [-2.6, -1.6], lepic: [-2.2, -2.2] };
  const gtrouve = (t, m = 'smile') => { const g = F.npcs.gavroche; if (g) F.face(g, A); return bloque(() => say('Agent Gavroche', t, { actor: g, mood: m, face: 'acolyte' })); };
  const rouage = id => ROUAGES[id] && brille(...ROUAGES[id], 'Ramasser', async () => { G.f['rg_' + id] = 1; await donne('rouage', 'Rouage de laiton'); sfx('ok'); await gtrouve(['Un rouage de laiton ! Tout propre, tout brillant… Boulon va être ravi, Inspecteur.', 'Et de deux ! Mon flair de chat ne me trompe jamais. Plus qu’un !', 'Le troisième ! On a tout, Inspecteur. Filons chez Boulon avant qu’il ne s’impatiente.'][Math.min(2, a_('rouage') - 1)]); if (a_('rouage') >= 3) mission('Rapporter les rouages', 'Les trois rouages sont dans la sacoche. Les rapporter à Boulon, dans sa serrurerie de la place du Moulin, sur la Butte.', 'butte'); else G.mis.d = `Encore ${3 - a_('rouage')} rouage(s) à trouver : place du Tertre, devant le Sacré-Cœur, rue Lepic.`; }, () => G.f.k2 && !G.f.k3 && !G.f['rg_' + id]);
  const LETTRE = ['Gustave, s’ils ont trouvé cette lettre,', 'c’est que les hommes du gaz sont venus.', 'Je pars me cacher là où dorment les os.', 'Ne cherche pas à me suivre : ils te surveillent.', 'Garde la tour allumée dans ton cœur. — N.T.'];
  const indice = async k => {
    if (k === 'verre') { await seul('Des éclats de verre… et ils sont encore tièdes. Le grand éclair bleu, c’était ici.'); G.f.l1 = 1; }
    if (k === 'gant') { await seul('Un gant noir, plein de suie de gaz. Et sur le bouton, une lettre dorée : un « B ».'); await donne('gant', 'Gant noir taché de suie'); G.f.l2 = 1; }
    if (k === 'lettre') { await seul('Des morceaux de papier, à moitié brûlés dans le poêle. On dirait une lettre déchirée…'); if (!(await lettre(LETTRE, auto()))) return; await seul('« Là où dorment les os »… un cimetière ? Tesla se cache quelque part, mais où ?', 'smile'); await donne('lettre', 'Lettre de Tesla'); G.f.l3 = 1; }
    if (G.f.l1 && G.f.l2 && G.f.l3 && !G.f.c2) { G.f.c2 = 1;
      await raconte('Inspecteur… le verre brisé, ce gant, cette lettre brûlée. Qu’est-ce qui s’est passé ici, à votre avis ?', ['Regarde bien, Gavroche. Monsieur Tesla travaillait tard, penché sur ses bobines, comme tous les soirs.', 'Des hommes du gaz sont entrés par la fenêtre, sans un bruit. L’un d’eux a perdu ce gant.', 'Tesla les a vus arriver. Il a lancé sa grande bobine : l’éclair bleu, le verre qui éclate… Ça a dû se passer à peu près comme ça.'], 'a/chap2.mp4',
        [['h', 'Le temps qu’ils reprennent leurs esprits, il avait brûlé sa lettre et filé. Il est vivant, Gavroche. Il se cache.', 'smile'], ['g', 'Il est malin, Monsieur Tesla. Il nous a laissé de quoi le suivre.', 'smile']]);
      await seul('Un gant marqué d’un « B », une fuite précipitée… Et « là où dorment les os »… un cimetière ! Le Père-Lachaise, peut-être. Allons interroger le gardien.'); mission('Interroger le gardien du cimetière', 'Tesla se cache « là où dorment les os ». Ratichon, le gardien du Père-Lachaise, connaît chaque allée du cimetière.', 'lachaise'); await finChap(2, 'Le bal de l’Opéra'); }
  };
  // la fausse piste du cimetière : Ratichon explique que les os dont parle Tesla dorment sous la ville
  // les pêcheurs des berges ont vu passer la barque du Baron, avec Tesla, vers l’usine à gaz
  const temoin = async (a, k, nom) => { const r = parle(a, nom, k), h = moi(k); F.face(A, a);
    await h('Bonsoir, monsieur. Inspecteur Hugo. Cette nuit, avez-vous vu passer une barque sur la Seine ?');
    await r('Une barque ? Pour sûr ! Vers deux heures du matin, sans un bruit, avec une lanterne verte à l’avant. Ça a fait fuir tous mes poissons.', 'angry');
    await r('Il y avait trois gaillards en casquette du gaz, et un monsieur à moustache, ficelé comme un saucisson. Il criait des histoires d’électricité.');
    await h('Monsieur Tesla ! Et où allait cette barque ?'); await r('Elle a remonté la Seine, vers l’est. Jusqu’à la grande usine à gaz au bord de l’eau, celle des cheminées de briques. J’ai vu la lanterne verte entrer sous le porche.');
    await r('Mais n’y allez pas en barque, petit : le Baron a des guetteurs sur tous les quais. Par les airs, peut-être…');
    await h('Par les airs… Le ballon de la Comtesse ! Merci, monsieur !', 'smile');
    G.f.t1 = 1; mission('Rejoindre le ballon de la Comtesse', 'Tesla est enfermé dans la grande usine à gaz du Baron, au bord de la Seine. Ses hommes surveillent les quais : y aller en ballon, avec la Comtesse des Nuages, depuis le parvis de Notre-Dame.', 'parvis'); };
  for (const [nom, k] of [['Père Moustache', 'pecheurChat'], ['Tonton Bouchon', 'pecheurChien']]) ENQ[nom] = async (a, t) => { if (G.f.tf && !G.f.t1) return temoin(a, k, nom); return say(nom, t, { actor: a, mood: 'smile', face: k }); };
  ENQ['Ratichon'] = async (a, t, k) => { const r = parle(a, 'Ratichon', k), h = moi(k);
    if (G.f.c2 && !G.f.pl2) { F.face(a, A); await h('Bonsoir. Inspecteur Hugo, de la police de Paris. Je cherche un homme qui se cache « là où dorment les os ». Ce ne serait pas ici ?');
      await r('Ici ? Hé hé… Les os d’ici dorment bien sagement dans leurs tombes, mon garçon. Personne ne s’y cache : je fais ma ronde toutes les nuits.', 'smile'); await r('Mais ceux dont vous parlez… ils dorment sous la ville. Des millions, bien rangés le long des galeries. Les catacombes !');
      await h('Les catacombes ! Et comment y descend-on ?'); await r('Il y a une vieille grille sous les quais de Seine, près des bouquinistes. Mais elle est fermée à clé depuis des années.', 'sad');
      { const gv = F.npcs.gavroche; if (gv) F.face(gv, A); await say('Agent Gavroche', 'Une grille fermée, des os sous la ville… Inspecteur, on devrait d’abord aller voir Monsieur Eiffel. Il connaît Tesla mieux que personne, il saura quoi faire.', { actor: gv, mood: 'smile', face: 'acolyte' }); }
      await h('Tu as raison, Gavroche. Merci, Monsieur Ratichon !', 'smile'); G.f.pl2 = 1; mission('Montrer les indices à Monsieur Eiffel', 'Tesla se cache dans les catacombes, derrière la grille des quais. Montrer le gant marqué d’un « B » et la lettre à Monsieur Eiffel, au Champ-de-Mars.', 'champ'); return; }
    if (G.f.bz === 2) return r('Depuis l’autre nuit, plus un soupir dans les allées… juste quelques papillons bleus qui tournent autour de son caveau. Notre écrivain dort enfin tranquille. Vous y êtes pour quelque chose, je parie.', 'smile');
    if (!G.f.rz) { G.f.rz = 1; await r('Dites… vous avez remarqué ce brouillard ? Il monte des allées tous les soirs depuis des années.', 'sad'); await r('Et dans ce brouillard, il y a une âme errante. Un monsieur corpulent, en redingote, qui flotte près de la chapelle et soupire après ses papiers. Il ne fait de mal à personne, mais les visiteurs détalent comme des lapins.');
      await h('Un fantôme ? Vous l’avez vu de vos yeux ?'); await r('Comme je vous vois. Il dit s’appeler Honoré de Balzac. L’écrivain ! Il est enterré ici depuis 1850. Allez le voir, si vous avez le cœur bien accroché… il est à droite de l’allée, près de la grande chapelle.'); balzac(true); feuillets(); return; }
    if (G.f.pl2 && !G.f.cle) return r('La grille des catacombes est sous les quais, près des bouquinistes. Bonne chance, Inspecteur.');
    return r(t); };
  // ---- chapitre 3 : le bal de l'Opéra
  const HOPITAL = 'Un des hommes qui ont tenté d’enlever Tesla est soigné à l’hôpital de la Salpêtrière. Demander à l’accueil à le voir. On y va à pied depuis Notre-Dame, ou en métro (Saint-Marcel).';
  const hopital = async (e, h, debut) => { await e(debut, 'sad'); await e('L’éclair de sa bobine les a bien secoués. L’un d’eux a fini à l’hôpital de la Salpêtrière. On l’y a porté en pleine nuit.');
    await h('Un des hommes du Baron ? S’il parle, il pourrait nous apprendre beaucoup.'); await e('C’est sur la rive gauche, au bout du jardin des Plantes. Depuis Notre-Dame, on y va à pied ; ou bien en métro, station Saint-Marcel. Demandez à l’accueil.'); };
  ENQ['Monsieur Eiffel'] = async (a, t, k) => {
    const e = parle(a, 'Monsieur Eiffel', k), h = moi(k);
    if (G.f.c2 && !G.f.pl2 && !G.f.b1) return e('Le Père-Lachaise ? Bonne idée, Inspecteur. Allez voir le gardien, et revenez me raconter.');
    if (G.f.c2 && !G.f.b1) { F.face(a, A); await h('Monsieur Eiffel, regardez : ce gant était dans l’atelier de Monsieur Tesla. Et cette lettre…'); await e('Ce « B » doré… ce sont les armes du Baron de Paris ! Le roi du gaz d’éclairage. Toutes les lanternes de la ville lui rapportent une fortune.', 'sad'); await e('Je peux bien vous le dire, à présent : Nikola et moi préparions un secret. Sa grande bobine, posée au sommet de ma tour, pourrait offrir la lumière à tout Paris. Gratuitement.'); await h('Gratuitement ? Alors plus personne n’aurait besoin du gaz du Baron…'); await e('Il perdrait tout. Et justement, il donne un grand bal ce soir, à l’Opéra.'); await h('Alors j’y serai. Mais comment entrer sans invitation ?'); await e('Monsieur de Lardon ne manque jamais un bal… mais il déteste danser ! Vous le trouverez au Café du Grand Bal, avenue de l’Opéra.'); await hopital(e, h, 'Encore une chose, Inspecteur. Vous vous souvenez de la nuit où les hommes du gaz ont tenté d’enlever Nikola, à l’horlogerie ?'); G.f.sp = 1; G.f.b1 = 1; mission('Obtenir une invitation', 'Monsieur de Lardon a une invitation pour le bal du Baron. On le trouve au Café du Grand Bal, avenue de l’Opéra.', 'avenue'); (G.qs ||= {}).salpe = { t: 'Le mystère de la Salpêtrière', d: HOPITAL, ok: 0 }; await chap(3, 'Le bal de l’Opéra', 'Le soir même'); return; }
    // (parties commencées avant que cette information soit donnée avec l'invitation)
    if (G.f.b1 && !G.f.sp) { F.face(a, A); await hopital(e, h, 'Ah, Inspecteur ! J’ai appris quelque chose. Vous vous souvenez de la nuit où les hommes du gaz ont tenté d’enlever Nikola, à l’horlogerie ?'); G.f.sp = 1; annexe('L’homme de la Salpêtrière', HOPITAL, 'salpe_f'); save(); return; }
    if (G.f.sp === 5 && (G.inv || {}).lampeT) { F.face(a, A); G.f.sp = 6; await h('Monsieur Eiffel, regardez ce que nous avons trouvé dans le dépôt du Baron.'); await e('La lampe de Nikola ! Elle brille sans fil… exactement comme il me l’avait promis. Gardez-la précieusement, Inspecteur : c’est l’avenir de Paris que vous tenez dans la main.', 'smile'); return; }
    if (G.f.fin) return e('Grâce à vous, Inspecteur, ma tour sert enfin à ce pour quoi nous l’avons construite. Merci.');
    return enq0['Monsieur Eiffel'](a, t, k);
  };
  ENQ['Monsieur de Lardon'] = async (a, t, k) => {
    const l = parle(a, 'Monsieur de Lardon', k), h = moi(k);
    if (G.f.b1 && !G.f.b2) { if (G.f.lv) { await h('Monsieur de Lardon, pardonnez mon impolitesse. C’est pour aider Monsieur Eiffel : il a perdu un ami très cher.'); await l('Monsieur Eiffel ? Ah, c’est différent…'); }
      else { await h('Bonsoir, monsieur. Inspecteur Hugo, de la police de Paris. On m’a dit que vous aviez une invitation pour le bal du Baron.'); await l('C’est exact. Et pourquoi donnerais-je mon invitation à un inconnu, jeune homme ?');
        if (await repond(['« Pour aider Monsieur Eiffel : il a perdu un ami très cher. »', '« Parce qu’un inspecteur ne demande jamais deux fois. »']) === 1) { await h('Parce qu’un inspecteur ne demande jamais deux fois.'); await l('Quelle insolence ! Je ne parle pas aux impertinents. Bonne soirée !', 'angry'); G.f.lv = 1; G.mis.d = 'Monsieur de Lardon a été froissé. Revenir lui parler, poliment cette fois.'; return; }
        await h('Pour aider Monsieur Eiffel : il a perdu un ami très cher.', 'sad'); } await l('Ah, ce bal ! Je n’aime pas danser, jeune homme. Mais je ne peux pas y aller sans ma médaille… et je l’ai perdue sur la terrasse, dehors !', 'sad'); await l('Rapportez-la-moi, et l’invitation est à vous.'); G.f.b2 = 1; mission('Retrouver la médaille', 'Monsieur de Lardon a perdu sa médaille sur l’avenue de l’Opéra, devant le café. Elle brille sur les pavés.', 'avenue'); return; }
    if (G.f.b2 && !G.f.b3) { if (!a_('medaille')) return l('Ma médaille brille comme un petit soleil. Cherchez sur les pavés de l’avenue !'); await l('Ma médaille ! Merci, merci ! Tenez, voici mon invitation. Et si vous croisez le Baron… méfiez-vous de son sourire.'); donne('medaille', 'Médaille', -1); await donne('invit', 'Invitation au bal'); G.f.b3 = 1; mission('Entrer au bal de l’Opéra', 'Monter le grand escalier de l’Opéra et entrer dans la salle de bal avec l’invitation.', 'opera'); return; }
    return l(t);
  };
  const medaille = () => brille(3.4, -3.6, 'Ramasser', async () => { G.f.md = 1; await donne('medaille', 'Médaille de Monsieur de Lardon'); await gtrouve('La médaille de Monsieur de Lardon ! Il avait raison, elle brille comme un petit soleil sur les pavés.'); }, () => G.f.b2 && !G.f.b3 && !G.f.md);
  // la discrétion : le Baron regarde autour de lui ; il faut s'approcher en restant caché derrière les colonnes
  // le grand escalier de l'Opéra : un agent garde la montée vers la salle de réception ; ce soir, c'est un bal masqué
  function opintStory() {
    const ag = pnj('sifflet', 'agent', 1.35, .5, 'Brigadier Sifflet', a => entrer(a), { ry: -.35 });
    // tant que le Brigadier n'a pas laissé passer, on ne monte pas : il intercepte Hugo au pied des marches
    let stop = 0; F.upd.push(dt => { stop -= dt; if (G.f.mbal || F.lock || stop > 0 || G.scene !== 'opint') return; if (F.pos[1] > -1.25 && Math.abs(F.pos[0]) < 3.6) { stop = 2; F.place(F.pos[0], -1.9, undefined, PI); sfx('no'); entrer(ag); } });
    const entrer = a => bloque(async () => { F.face(a, A); F.face(A, a); const s_ = parle(a, 'Brigadier Sifflet', 'agent'), h = moi('agent');
      if (!G.f.b3) return s_('Halte ! Ce soir, le bal du Baron est réservé à ses invités. Pas d’invitation, pas de bal.');
      if (!G.f.masque) { if (!G.f.mq) { await h('Bonsoir, Brigadier. Inspecteur Hugo. Voici mon invitation.'); await s_('Invitation en règle… mais ce soir, c’est un bal masqué ! Sans masque, entrée interdite, même avec ça.'); await h('Un masque ? Où vais-je en trouver un à cette heure-ci ?', 'sad'); await s_('Il y a un panier de masques contre le mur, sur le côté. Servez-vous, et revenez me voir.'); G.f.mq = 1; mission('Trouver un masque', 'Le bal du Baron est un bal masqué. Un panier de masques attend sur le côté du grand escalier de l’Opéra.', 'opera'); return; }
        return s_('Sans masque, on ne monte pas. Le panier est là-bas, contre le mur.'); }
      await s_('Ah, voilà qui est mieux ! Bonne soirée, euh… monsieur le masque.', 'smile'); G.f.mbal = 1; });
    F.thing(...F.snap(0, 5.4), 1.8, 'Entrer au bal', async () => { if (!G.f.masque) return entrer(ag); sfx('door'); await go('bal'); });
    // le panier de masques
    const [px, py] = F.snap(-4.5, -1.4), pz = F.zOf(px, py), g = new THREE.Group(), osier = std('#a8763e', .9), M = [['#2a1438', OR_], ['#7a1e2c', OR_], ['#1e3a5a', '#d8d8e0'], ['#f2ead8', OR_]];
    const tab = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .05, 20), std('#6a3a22', .6)); tab.position.y = .72; g.add(tab); const pied = new THREE.Mesh(new THREE.CylinderGeometry(.05, .08, .72, 10), std('#4a2a14', .6)); pied.position.y = .36; g.add(pied);
    const pan = new THREE.Mesh(new THREE.CylinderGeometry(.34, .26, .26, 18, 1, true), osier); pan.material.side = THREE.DoubleSide; pan.position.y = .88; g.add(pan); const anse = new THREE.Mesh(new THREE.TorusGeometry(.3, .025, 8, 20, PI), osier); anse.position.y = 1.0; g.add(anse);
    M.forEach(([c, t], i) => { const m = masqueMesh(.13, c, t, i % 2 === 0); m.position.set(-.16 + i * .11, 1.06 + (i % 2) * .03, .05 - (i % 2) * .1); m.rotation.set(-.5, (i - 1.5) * .3, (i - 1.5) * .2); g.add(m); });
    g.position.copy(B(px, py, pz)); S.S.add(g); AJOUTS.push(g); F.upd.push(dt => { anse.rotation.y = 0; });
    F.thing(px + .2, py - .9, 1.5, 'Prendre des masques', () => bloque(async () => { const gv = F.npcs.gavroche, ga = (t, m) => say('Agent Gavroche', t, { actor: gv, mood: m, face: 'acolyte' });
      await seul('Un loup de velours noir, brodé d’or… parfait pour un inspecteur incognito.', 'smile'); G.f.masque = 1; masques(); await ga('Et pour moi, celui avec la plume ! Alors, Inspecteur, comment je suis ?', 'smile'); await hu('Méconnaissable. Allons voir le Brigadier.', 'acolyte', 'smile');
      mission('Entrer au bal masqué', 'Masqué, montrer l’invitation au Brigadier Sifflet, au pied du grand escalier, puis monter au bal.', 'opera'); }), () => G.f.b3 && !G.f.masque);
  }
  // les masques vénitiens : un loup de velours bordé d'or, posé sur les yeux ; on peut ajouter une plume
  const OR_ = '#e2b04a';
  function masqueMesh(R, c, t, plume) { const g = new THREE.Group(), vel = new THREE.MeshStandardMaterial({ color: c, roughness: .55, side: THREE.DoubleSide }), or = new THREE.MeshStandardMaterial({ color: t, roughness: .3, metalness: .7 });
    for (const q of [-1, 1]) { const e = new THREE.Group(); e.position.set(q * R * .36, 0, 0); e.rotation.y = q * .32;
      const anneau = new THREE.Mesh(new THREE.RingGeometry(R * .16, R * .33, 28, 1, 0, PI * 2), vel); anneau.scale.set(1.25, .9, 1); e.add(anneau);
      for (const [rr, tt] of [[R * .33, R * .028], [R * .16, R * .02]]) { const k = new THREE.Mesh(new THREE.TorusGeometry(rr, tt, 6, 28), or); k.scale.set(1.25, .9, 1); e.add(k); }
      const aile = new THREE.Mesh(new THREE.CircleGeometry(R * .2, 3), vel); aile.position.set(q * R * .42, R * .14, -R * .03); aile.rotation.z = q > 0 ? -.3 : PI + .3; e.add(aile); g.add(e); }
    const pont = new THREE.Mesh(new THREE.BoxGeometry(R * .22, R * .1, R * .04), or); pont.position.set(0, R * .04, R * .02); g.add(pont);
    if (plume) { const p = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: '#c0303a', roughness: .8 })); p.scale.set(R * .07, R * .5, R * .025); p.position.set(-R * .78, R * .5, -R * .05); p.rotation.z = .45; g.add(p);
      const p2 = p.clone(); p2.material = new THREE.MeshStandardMaterial({ color: '#f6f0e6', roughness: .8 }); p2.scale.set(R * .05, R * .38, R * .02); p2.position.set(-R * .62, R * .52, -R * .06); p2.rotation.z = .2; g.add(p2); }
    return g; }
  // pose ou retire les masques d'Hugo et de Gavroche (seulement à l'intérieur de l'Opéra)
  window.__masques = () => masques();
  function masques() {
    for (const [act, c, t, pl] of [[A, '#1c1220', OR_, false], [F.npcs.gavroche, '#7a1e2c', OR_, true]]) { if (!act || !act.rig?.j?.head) continue; const h = act.rig.j.head;
      if (!G.f.masque) { if (act.masque) { act.masque.parent?.remove(act.masque); act.masque = null; } continue; } if (act.masque && act.masque.parent === h) continue;
      const mesh = h.children.find(o => o.isMesh && o.geometry); mesh?.geometry.computeBoundingSphere(); const R = (mesh?.geometry.boundingSphere?.radius || .25) / 1.06, e = act.rig.eyes?.[0];
      const Y = act.rig.yeux3;
      if (Y) { // personnage 3D : le loup se pose juste devant les deux yeux, à leur écartement
        const ec = Y[0].distanceTo(Y[1]), m = masqueMesh(ec / .72, c, t, pl); m.position.set((Y[0].x + Y[1].x) / 2, (Y[0].y + Y[1].y) / 2, Math.max(Y[0].z, Y[1].z) + ec * .1); h.add(m); act.masque = m; continue; }
      const m = masqueMesh(R, c, t, pl); if (e) m.position.set(0, e.position.y, e.position.z + R * .1); else m.position.set(0, R * .06, R * .96); h.add(m); act.masque = m; } }
  // le bal masqué : le Baron, bien en vue au fond de la salle, discute avec l'homme au manteau à carreaux ; masqués, Hugo et Gavroche s'approchent sans être reconnus
  const BALB = [-.7, 4.4], BALT = [.6, 4.7];
  // la réception du Baron : des invités en petits cercles qui bavardent un verre à la main ; masqués le soir du bal masqué
  const MOTS_BAL = ['Quelle réception ! Le Baron ne fait jamais les choses à moitié.', 'Avez-vous goûté les petits fours ? Divins.', 'Le lustre vient de Murano, paraît-il. Trois cents bougies !', 'On dit que l’orchestre jouera une valse de Strauss à minuit.', 'Je ne reconnais personne avec ces masques… c’est délicieux !', 'Le Baron a encore fait fortune, à ce qu’on raconte. Mais comment ?', 'Ces colonnes de marbre vert… on se croirait dans un palais.', 'Champagne, Monsieur ? Ah non, pardon, je vous prenais pour un serveur.'];
  function invites() { const masque = true, CER = [[-4.2, -3.2, 3], [3.9, -3.4, 3], [-5.2, .6, 2], [5.0, .4, 3], [-1.6, -1.2, 2], [1.9, 1.6, 3], [-3.0, 3.0, 2], [3.2, 3.6, 2], [-5.4, -5.6, 3], [5.2, -5.8, 2], [-2.4, -4.9, 2], [2.6, -4.4, 3], [0, -2.6, 2]]; let k = 0;
    for (const [cx, cy, n] of CER) { const L = []; for (let i = 0; i < n; i++) { const an = i / n * PI * 2 + R(), p = F.snap(cx + Math.sin(an) * .72, cy + Math.cos(an) * .72); if (Math.hypot(p[0] - cx, p[1] - cy) > 1.4) continue;
        C.graine(GPASS++); let nb; do nb = (NMOD++ % 56) + 1; while (RETIRES.has(nb)); C.modele(nb); const on = { nom: '', vers: [cx, cy] }, a = dit('inv' + k++, 'passant', p[0], p[1], MOTS_BAL[R() * MOTS_BAL.length | 0], on); on.nom = C.dernier().dame ? 'Une invitée' : 'Un invité'; a.zz = (F.cell(p[0], p[1]) - 1) / 50 - .5; L.push(a); }
      if (masque) L.forEach(masquer); } }
  function masquer(a) { if (a.sprite) return; /* les invités dessinés : pas de masque 3D posé sur une image */ const Y = a.rig?.yeux3, h = a.rig?.j?.head; if (!Y || !h) return; const ec = Y[0].distanceTo(Y[1]), m = masqueMesh(ec / .72, MQC[R() * MQC.length | 0], OR_, R() < .4); m.position.set((Y[0].x + Y[1].x) / 2, (Y[0].y + Y[1].y) / 2, Math.max(Y[0].z, Y[1].z) + ec * .1); h.add(m); }
  const MQC = ['#1c1220', '#7a1e2c', '#1e3a5c', '#2e5a3a', '#5a2a6a', '#e8e0d0'];
  function bal() {
    if (!G.f.b3 || G.f.b4) return; const b = pnj('baron', 'baronParis', BALB[0], BALB[1], 'Le Baron de Paris', null, { ry: PI * .5 }), tr = pnj('truffe', 'detective', BALT[0], BALT[1], 'L’homme au manteau à carreaux', null, { ry: -PI * .55 });
    for (const [kd, x, y] of [['fille', -3.6, 3.2], ['garcon', -2.8, 3.6], ['chatte', 6.4, 2.6], ['laitiere', 7.2, 3.4], ['notable', -6.6, 1.6]]) masquer(pnj('d' + x, kd, x, y, '', null, { ry: R() * 6 }));
    mission('Écouter le Baron', 'Le Baron discute au fond de la salle avec l’homme au manteau à carreaux. Avec ton masque, personne ne te reconnaîtra : approche-toi pour écouter.', 'opera');
    if (!G.f.bi) { G.f.bi = 1; ENTREE = { src: 'a/bal.mp4', apres: () => bloque(async () => { const g = F.npcs.gavroche, ga = (t, m) => say('Agent Gavroche', t, { actor: g, mood: m, face: 'acolyte' });
      await ga('Avec ces masques, personne ne nous reconnaîtra, Inspecteur. Même pas le Baron !', 'smile'); await hu('Il est là-bas, au fond, avec l’homme au manteau à carreaux. Approchons-nous l’air de rien, et écoutons.', 'acolyte'); }) }; }
    let fini = false; F.upd.push(() => { if (fini || F.lock) return; const [hx, hy] = F.pos; if (Math.hypot(hx - (BALB[0] + BALT[0]) / 2, hy - (BALB[1] + BALT[1]) / 2) < 2.8) { fini = true; ecoute(b, tr); } });
  }
  async function ecoute(b, tr) {
    await bloque(async () => {
      const ba = parle(b, 'Le Baron de Paris', 'baronParis'), ho = (x, m) => say('L’homme au manteau à carreaux', x, { actor: tr, mood: m, face: 'detective' });
      await ba('Ce savant de malheur nous a filé entre les doigts…', 'angry'); await ho('Il se cache sous Paris, Baron. Dans les catacombes. Mais la grille est fermée, et la clé a disparu.'); await ho('Le savant l’a séparée en trois tranches qui s’emboîtent, et les a cachées dans Paris. D’après nos espions : « la verrière, la rosace et les ailes ».');
      await ba('Alors trouvez-la, avant la nuit de l’inauguration ! Avec la bobine de Tesla, la tour sera à moi… et tout Paris paiera ma lumière, lanterne par lanterne.', 'angry'); await ho('Comptez sur moi. Personne ne soupçonne rien : on me fait confiance, à moi.');
      await ba('Assez parlé. Allons saluer mes invités… et pas un mot à quiconque.', 'smile');
      await fade(true, 500); F.npcs.h_baron && S.actors.remove(F.npcs.h_baron.g); F.npcs.h_truffe && S.actors.remove(F.npcs.h_truffe.g); delete F.npcs.h_baron; delete F.npcs.h_truffe; F.things = F.things.filter(x => !x.a || F.npcs[Object.keys(F.npcs).find(k => F.npcs[k] === x.a)]); await fade(false, 500);
      await seul('Ils ne m’ont même pas reconnu. Merci, les masques !', 'smile'); await seul('Le Baron cherche la clé des catacombes, lui aussi. Il faut la trouver avant lui : la verrière, la rosace et les ailes… le Louvre, Notre-Dame et le Moulin Rouge !');
      await seul('Et cet homme au manteau à carreaux… je suis sûr de l’avoir déjà vu quelque part.', 'sad');
      G.f.b4 = 1; donne('invit', '', -1); mission('Réunir les trois tranches de la clé', 'La clé des catacombes est faite de trois tranches qui s’emboîtent : la verrière (la pyramide du Louvre), la rosace (dans Notre-Dame) et les ailes (le Moulin Rouge, à Pigalle).', 'louvre');
    });
    await bloque(() => raconte('Une clé en trois tranches, cachées dans trois monuments… Comment a-t-il fait, Inspecteur, avec les hommes du gaz à ses trousses ?', ['Je l’imagine bien, Gavroche. Il a traversé Paris en pleine nuit, une tranche de clé dans chaque poche.', 'La verrière du Louvre, la rosace de Notre-Dame, les ailes du Moulin Rouge… Et à chaque fois, une étincelle pour sceller sa cachette.'], null, []));
    await chap(4, 'La clé des Catacombes', 'Trois tranches, trois monuments');
  }
  // ---- chapitre 4 : les trois tranches de la clé
  const morceau = async (k, nom) => { G.f['m_' + k] = 1; await donne('cle', `Tranche de clé (${nom})`); const n = ['verriere', 'rosace', 'ailes'].filter(x => G.f['m_' + x]).length;
    if (n < 3) { G.mis.d = `Tranches trouvées : ${n} sur 3. Il reste : ${[['verriere', 'la verrière du Louvre'], ['rosace', 'la rosace de Notre-Dame'], ['ailes', 'les ailes du Moulin Rouge']].filter(([x]) => !G.f['m_' + x]).map(x => x[1]).join(', ')}.`; G.mis.lieu = !G.f.m_verriere ? 'louvre' : !G.f.m_rosace ? 'parvis' : 'pigalle'; return; }
    await bloque(async () => { await seul('Les trois tranches s’emboîtent parfaitement… La clé des catacombes !', 'smile'); donne('cle', '', -3); await donne('cleC', 'Clé des catacombes'); G.f.cle = 1; mission('Descendre dans les catacombes', 'Ouvrir la grille des catacombes, sur les quais de Seine, avec la clé reconstituée.', 'quais'); });
    await chap(5, 'Sous la terre de Paris', 'Là où dorment les os');
  };
  const verriere = () => { const p = S.m.pts.pyramide || [0, 0]; return F.thing(...F.snap(p[0], p[1] - 3.2), 1.8, 'Examiner', async () => { if (!G.f.b4) return seul('Une pyramide de verre… magnifique.'); await seul('Des mots sont gravés sous la verrière…'); if (!(await cryptex('Le cryptex de la verrière', '« J’ai un lit mais je ne dors jamais. J’ai des bras mais pas de mains. Je traverse la ville sans jamais en sortir, et je serre deux îles contre moi. Qui suis-je ? »', 'SEINE', ['Deux îles en plein Paris… l’une porte Notre-Dame.', 'On dit d’un fleuve qu’il a un lit et des bras.'], auto()))) return; await morceau('verriere', 'verrière'); }, () => !G.f.m_verriere); };
  ENQ['Père Anselme'] = async (a, t, k) => { const p = parle(a, 'Père Anselme', k); if (G.f.b4 && !G.f.m_rosace) return p('La rosace ? Monsieur Tesla l’admirait beaucoup. Il disait que ses couronnes tournent comme des engrenages, et que celle du milieu entraîne toujours le cœur avec elle.'); return p(t); };
  const rosace = () => F.thing(...F.snap(-1.6, 8.4), 1.8, 'Examiner la rosace', async () => { if (!G.f.b4) return seul('Quelle merveille, ces vitraux.'); if (!(await rosaceJ(auto()))) return; await morceau('rosace', 'rosace'); }, () => G.f.b4 && !G.f.m_rosace);
  const ailes = () => { const p = S.m.pts.ailes || [0, 7.6]; return F.thing(...F.snap(p[0], p[1] - 2.2), 1.9, 'Examiner les ailes', async () => { if (!G.f.b4) return seul('Le Moulin Rouge tourne toute la nuit.'); await seul('Là-haut, sur l’aile dorée… quelque chose brille !'); if (!(await moulin(auto()))) return; await morceau('ailes', 'ailes'); }, () => G.f.b4 && !G.f.m_ailes); };
  // ---- chapitre 5 : sous la terre de Paris
  function cataStory() {
    if (G.f.cle && !G.f.v1) { const tr = pnj('truffe', 'detective', -4.6, -.4, 'Inspecteur Truffe', async a => { const r = parle(a, 'Inspecteur Truffe', 'detective'); if (!G.f.tc) { G.f.tc = 1; await r('Inspecteur Hugo ! La police m’envoie vous aider. Allez-y, je surveille l’entrée.'); await hu('Comment saviez-vous que je descendais ici ?', 'detective'); await r('Euh… La police sait tout, voyons ! Allez, allez.'); } else await r('Je surveille, je surveille…'); }, { ry: .4 }); }
    F.thing(...F.snap(0, 4.6), 1.6, 'La grille', async () => { if (!G.f.cle) return seul('Une grille fermée, et derrière, l’obscurité.'); if (!G.f.v1) { await seul('Trois vieilles lanternes autour de la grille… Elles doivent toutes briller pour qu’elle s’ouvre.'); if (!(await lanternes(auto()))) return; G.f.v1 = 1; } sfx('door'); await go('souterrain'); });
  }
  const JOURNAL = async () => { await bloque(async () => {
    await seul('Le journal de Monsieur Tesla…'); const n = x => say('Journal de Tesla', x, { narr: 1 });
    await n('« Gustave et moi avons un secret. La tour n’est pas seulement la plus haute du monde : c’est une antenne. »');
    await n('« Avec ma grande bobine tout en haut, elle peut envoyer la lumière dans chaque maison de Paris, sans fil, et gratuitement. »');
    await n('« Mais le Baron de Paris l’a appris. S’il s’empare de la bobine, il pourra éteindre la ville quand il voudra, et vendre chaque lueur au prix fort. »');
    await n('« Je me cache chez une vieille amie qui connaît les nuages. Elle boit son chocolat au Café du Grand Bal. »');
    await n('« Ma bobine ne sert à rien sans l’étincelle. L’étincelle, je l’ai confiée à mon plus fidèle compagnon. Il la gardera, quoi qu’il arrive. »');
    await seul('C’est écrit de sa main : la tour Eiffel, une antenne pour la lumière de tout Paris. Monsieur Eiffel disait vrai… et le Baron ne reculera devant rien.', 'smile'); await seul('Une amie qui connaît les nuages, et qui boit son chocolat au Café du Grand Bal… Je crois savoir qui c’est.');
    G.f.j1 = 1; mission('Trouver l’amie qui connaît les nuages', 'Tesla se cache chez une vieille amie « qui connaît les nuages » et boit son chocolat au Café du Grand Bal, avenue de l’Opéra.', 'avenue'); }); await finChap(5, 'La traque'); await chap(6, 'La traque', 'Une course contre la montre'); };
  // ---- chapitre 6 : la traque
  ENQ['Mamie Cadence'] = async (a, t, k) => {
    const m = parle(a, 'Mamie Cadence', k), h = moi(k);
    if (G.f.j1 && !G.f.cb) { await h('Bonsoir, madame. Inspecteur Hugo, de la police de Paris. Pardonnez cette drôle de question… connaissez-vous les nuages ?'); await m('Si je les connais ! Pendant quarante ans, on m’a appelée la Comtesse des Nuages. Le ballon du parvis de Notre-Dame, c’est le mien.', 'smile'); await h('Alors c’est vous, la vieille amie de Monsieur Tesla. Son journal dit qu’il se cache chez une amie qui connaît les nuages.'); await m('Doucement, jeune homme… Les hommes du Baron posent les mêmes questions depuis trois jours. Qui me dit que vous n’êtes pas l’un d’eux ?', 'sad'); await h('Monsieur Eiffel m’a tout raconté : la grande bobine, la tour, la lumière offerte à tout Paris.'); await m('Gustave vous a fait confiance ? Alors moi aussi. Oui, Nikola se cachait chez moi, dans ma boutique d’antiquités.', 'smile'); await h('Se cachait ? Il n’y est plus ?'); await m('Ce matin, en descendant ouvrir, j’ai trouvé la porte forcée et son lit vide.', 'sad'); await h('Le Baron l’a trouvé avant nous…', 'sad'); await m('Et ce n’est pas tout. J’ai aussitôt fait porter un mot à Gustave pour le prévenir. Pas de réponse, et son bureau est fermé à clé. Ça ne lui ressemble pas.', 'sad'); await h('Monsieur Eiffel aussi ? Alors il n’y a plus une minute à perdre.');
      await m('Venez, Inspecteur. Ma boutique est sous les arcades de la place des Vosges. Regardez la cachette de Nikola : vous verrez peut-être ce qui m’a échappé.'); G.f.cb = 1; mission('Fouiller la boutique de la Comtesse', 'La boutique d’antiquités de la Comtesse des Nuages est sous les arcades de la place des Vosges, au fond de la galerie, juste à gauche du grand pavillon central. On y entre par les portillons de la grille du square. Tesla s’y cachait : fouiller sa cachette.', 'vosges'); return; }
    if (G.f.t1 && !G.f.r1) return m('Mon ballon vous attend sur le parvis de Notre-Dame. Vite !');
    if (G.f.cb && !G.f.t0) return m('Ma boutique est place des Vosges, sous les arcades. Je vous y rejoins.');
    await m(t); if (!G.f.cb) return m('Et le grand ballon rouge et blanc, sur le parvis de Notre-Dame ? C’est le mien, mon petit ! Vous avez dû le voir, avec mon jeune apprenti, Zéphyr.', 'smile');
  };
  ENQ['Inspecteur Truffe'] = async (a, t, k) => {
    const r = parle(a, 'Inspecteur Truffe', k), h = moi(k);
    if (G.f.tm && !G.f.tf && !G.f.ta) { await h('Inspecteur Truffe. Il faut qu’on parle.'); await r('Tiens, le petit Hugo. Je suis en pause, mon garçon. Qu’y a-t-il ?');
      if (await repond(['« Montrer le billet du Baron trouvé dans son tiroir »', '« Vous êtes en état d’arrestation ! »']) === 1) { await h('Vous êtes en état d’arrestation !'); await r('M’arrêter ? Moi ? Sans la moindre preuve ? Hé hé… Retournez jouer, mon garçon.', 'smile'); G.f.ta = 1; G.mis.d = 'Truffe s’est moqué d’Hugo : sans preuve, pas d’aveux. Lui montrer le billet du Baron.'; return; } }
    if (G.f.tf && !G.f.t1) return r('Demandez aux pêcheurs des berges, Inspecteur. Ils voient tout ce qui passe sur l’eau.', 'sad');
    if (G.f.tm && !G.f.t1) { if (G.f.ta) await h('Riez toujours, Truffe. Et ça, c’est quoi ?'); await h('Vous étiez au bal du Baron, avec votre manteau à carreaux. Et ce billet était dans votre tiroir : « une lanterne en or vous attend ».'); await r('Je… je…', 'sad'); await h('C’est vous qui avez prévenu le Baron. Où sont Monsieur Tesla et Monsieur Eiffel ?'); await r('Pardon… Le Baron m’avait promis une lanterne en or. J’ai été bête.', 'sad'); await r('Tesla est enfermé dans une usine à gaz du Baron. Et Eiffel… le Baron l’emmène ce soir au sommet de la tour, pour l’inauguration. Il veut prendre la tour avec la bobine !', 'sad'); await h('Laquelle de ses usines ? Le Baron en a partout autour de Paris.'); await r('Je n’en sais rien, je vous le jure ! Je sais seulement que ses hommes ont emmené Tesla en barque, cette nuit, par la Seine.', 'sad'); await h('En barque… Les pêcheurs des berges passent la nuit au bord de l’eau. Ils ont peut-être vu quelque chose.');
      G.f.tf = 1; mission('Interroger les pêcheurs des berges', 'Les hommes du Baron ont emmené Tesla en barque par la Seine. Les pêcheurs des berges, sous le pont de l’île de la Cité, ont peut-être vu passer la barque.', 'berges'); return; }
    if (G.f.t1) return r('J’ai honte, Inspecteur. Sauvez-les…', 'sad');
    if (G.f.t0 && !G.f.tm) return r('Je suis en pause, jeune homme. Revenez plus tard.');
    return r(t);
  };
  // la boutique de la Comtesse : la cachette de Tesla, un indice, puis la déduction du traître
  function boutiqueStory() {
    const P = S.m.pts; F.thing(...F.snap(...S.m.exits.vosges.slice(0, 2)), 1.5, 'Sortir', () => go('vosges', [-5.5, 17.6]));
    if (!G.f.cb) return; const c = pnj('comtesse', 'mamie', P.comtesse[0], P.comtesse[1], 'La Comtesse des Nuages', async a => {
      const m = parle(a, 'La Comtesse des Nuages', 'mamie'), h = moi('mamie');
      if (!G.f.tis) return m('La cachette de Nikola est là, au fond à droite, près de l’escalier du grenier. Regardez bien autour du lit.');
      if (!G.f.t0) { await h('Regardez : un morceau de tissu à carreaux, arraché au lit de camp.'); await m('Ce tissu-là… je l’ai déjà vu. Mais où ?', 'sad');
        if (!(await enigme('Qui est le traître ?', 'Le traître remplit les trois conditions du carnet. Relis les notes de chaque suspect avant d’accuser : tu n’as droit qu’à deux erreurs.', ['Père Miche, le boulanger|A livré ses brioches au bal de l’Opéra. Ne quitte jamais son tablier blanc, même pour danser.', 'Maître Tocante, l’horloger|Porte une veste à carreaux… mais n’a pas quitté son atelier de Montmartre de toute la soirée.', 'L’Inspecteur Truffe|Manteau de tweed à carreaux. De garde au bal de l’Opéra. Vous a croisé à l’entrée des catacombes.', 'Marguerite, la fermière|Était au bal, en manteau écossais à carreaux. N’a jamais entendu parler des catacombes.'], 2, '', auto(), { max: 3, criteres: ['Manteau à carreaux', 'Présent au bal', 'Savait pour les catacombes'], indices: ['Prends les conditions une par une, et barre ceux qui n’en remplissent pas une seule.', 'Qui t’a vu descendre aux catacombes ?'], bravo: 'Les trois conditions… Il n’y en a qu’un !' }))) return;
        await h('L’Inspecteur Truffe ! Son manteau est en tweed à carreaux, comme l’homme du bal. Et il savait que j’allais aux catacombes.'); await m('Un policier ? Alors allez voir le Sergent Médor, au commissariat de la rue de Rivoli. Il faut des preuves.');
        G.f.t0 = 1; mission('Aller au commissariat', 'Le commissariat est rue de Rivoli, sous les arcades de droite (la lanterne bleue). Le Sergent Médor attend devant son grand bureau, au fond à droite. Le bureau de l’Inspecteur Truffe est à gauche en entrant.', 'rivoli'); return; }
      return m(G.f.t1 ? 'Mon ballon vous attend sur le parvis de Notre-Dame. Vite !' : G.f.tf ? 'Une barque, par la Seine ? Les pêcheurs des berges l’auront vue passer, Inspecteur.' : 'Allez au commissariat, Inspecteur. Et soyez prudent.');
    }, { ry: PI }); F.face(c, A);
    brille(P.cachette[0] - 1.2, P.cachette[1] + .2, 'Fouiller la cachette', () => bloque(async () => { await seul('Le lit de camp est défait, le panier du chat est vide… Et là, accroché au montant : un morceau de tissu à carreaux !'); await donne('tissu', 'Tissu à carreaux'); G.f.tis = 1;
      await raconte('Le lit défait, le panier vide… Inspecteur, qu’est-ce qui s’est passé ici cette nuit ?', ['Tesla dormait ici, à l’abri chez la Comtesse. Il se croyait en sécurité.', 'Les hommes du Baron sont entrés au milieu de la nuit, avec une lanterne verte. Il n’a même pas eu le temps de se défendre.', 'Ils l’ont tiré du lit et emmené de force. Et en se débattant, il a arraché ce morceau de manteau.'], 'a/chap6.mp4', [['g', 'Mais attendez… Monsieur Tesla s’habille toujours en noir. Ce tissu à carreaux, ce n’est pas le sien !'], ['h', 'Exactement, Gavroche. En se débattant, il l’a arraché au manteau d’un de ses ravisseurs. Celui qui porte un manteau à carreaux était ici cette nuit.'], ['g', 'Pauvre Monsieur Tesla… On va le retrouver, hein, Inspecteur ?', 'sad'], ['h', 'Je te le promets, Gavroche.']]); G.mis.d = 'Un morceau de tissu à carreaux était accroché au lit de Tesla. La Comtesse est restée ici, dans sa boutique, devant son comptoir : aller lui montrer le tissu.'; await seul('Montrons ce tissu à la Comtesse. Elle est restée dans la boutique.'); }), () => !G.f.tis);
  }
  // le commissariat de la rue de Rivoli
  function commissariatStory() {
    const P = S.m.pts; F.thing(...F.snap(...S.m.exits.rivoli.slice(0, 2)), 1.5, 'Sortir', () => go('rivoli', [6.8, 9.4]));
    const md = pnj('medor', 'agent', P.medor[0], P.medor[1], 'Sergent Médor', async a => {
      const s = parle(a, 'Sergent Médor', 'agent'), h = moi('agent');
      if (G.f.fin) return s('Le Baron dort au frais, et Paris brille. Belle enquête, Inspecteur !', 'smile');
      if (G.f.t0 && !G.f.tb) { await h('Bonsoir, Sergent. Inspecteur Hugo. Monsieur Eiffel m’a confié une enquête… et je crois que l’Inspecteur Truffe travaille pour le Baron de Paris.'); await s('Truffe ? Allons, c’est notre meilleur limier ! Il me faudrait une preuve, Inspecteur. Son bureau est là, à gauche… je n’ai rien vu, rien entendu.'); G.mis.d = 'Fouiller le bureau de l’Inspecteur Truffe, à gauche dans le commissariat, et rapporter une preuve au Sergent Médor.'; return; }
      if (G.f.tb && !G.f.tm) { await h('Voici ce que j’ai trouvé dans son tiroir.'); await s('« Une lanterne en or »… signé d’un B ! Mille sabords, Truffe nous trahissait. Il prend son café tous les soirs sur la terrasse du Café du Grand Bal, avenue de l’Opéra. Allez-y, je vous couvre !', 'angry'); G.f.tm = 1; mission('Confronter l’Inspecteur Truffe', 'L’Inspecteur Truffe prend son café sur la terrasse de l’avenue de l’Opéra, devant le Café du Grand Bal. Le billet du Baron est dans la sacoche.', 'avenue'); return; }
      return s(G.f.t1 ? 'Courez, Inspecteur ! Je préviens mes hommes pour la tour.' : 'Commissariat de la rue de Rivoli, j’écoute ! Un chat perdu ? Une baguette volée ? Je m’en occupe.');
    }, { ry: PI }); F.face(md, A);
    F.thing(...F.snap(P.bureau[0] + .9, P.bureau[1] - 1.0), 1.5, 'Fouiller le bureau', () => bloque(async () => {
      if (!G.f.t0) return seul('Le bureau de l’Inspecteur Truffe. Tout est très bien rangé… presque trop.');
      if (G.f.tb) return seul('Il n’y a plus rien d’intéressant dans ce bureau.');
      await seul('Le tiroir est entrouvert. Sous une pile de dossiers… un billet plié, avec un cachet doré.'); { const pp = el('<div class="papier"><img src="i/billet_grand.webp" alt="Le billet du Baron"></div>', document.body); sfx('swing'); await sleep(350); await say('Billet', '« Pour vos bons services, cher Truffe : une lanterne en or vous attend, quand la tour sera à moi. — B. »', { narr: 1 }); pp.classList.add('part'); setTimeout(() => pp.remove(), 450); }
      await donne('billet', 'Billet du Baron'); G.f.tb = 1; G.mis.d = 'Le billet du Baron était dans le tiroir de Truffe. Le montrer au Sergent Médor.'; }));
    if (G.f.fin) pnj('prisonnier', 'baronParis', P.cellule[0], P.cellule[1], 'Le Baron de Paris', a => say('Le Baron de Paris', 'Grrr… Un gamin et un chat. Battu par un gamin et un chat !', { actor: a, face: 'baronParis', mood: 'angry' }), { ry: PI });
  }
  async function cap() { await bloque(async () => { await say('La Comtesse des Nuages', 'Accrochez-vous, Inspecteur ! Cap sur l’usine à gaz !', { face: 'mamie' }); /* le départ en ballon depuis le parvis, jusqu'à l'usine en vue */ await film('a/ballon.mp4'); }); await go(auto() ? 'repaire' : 'usine'); }
  function ballonStory() { const [bx, by] = S.m.pts.ballon; if (!(G.f.t1 && !G.f.r1)) return;
    const c = pnj('comtesse', 'mamie', bx + .9, by - 1.2, 'La Comtesse des Nuages', async a => { const m = parle(a, 'La Comtesse des Nuages', 'mamie'); let go_ = 0;
      await bloque(async () => { await m('Vous voilà, Inspecteur ! Le Sergent Médor m’a fait porter un message : il paraît que vous auriez besoin de mon ballon.'); await m('Zéphyr a tout préparé. L’usine à gaz du Baron est au bord de la Seine : par les airs, ses hommes ne nous verront pas venir.');
        go_ = !(await choose('Que répond Hugo ?', ['En route, Comtesse !', 'Un instant, je ne suis pas prêt.'])); if (!go_) await m('Ne tardez pas trop : Nikola compte sur nous.', 'sad'); });
      if (go_) await cap(); }, { ry: PI }); F.face(c, A); }
  // ---- l'usine à gaz vue de dehors : la cour où le ballon de la Comtesse se pose, la double porte qui mène à Tesla
  function usineStory() {
    const P = S.m.pts, [bx, by] = P.ballon || [-6.2, -3.4], SC = 2.1, b = new Actor(C.balloonModel()); b.g.scale.setScalar(SC); S.props.add(b.g); const sol = F.height(bx, by, 0), bp = B(bx, by, 0);
    const pose = h => b.g.position.set(bp.x, sol + h + 2.6 * SC, bp.z); pose(0); b.g.rotation.y = .4; let cine = null;
    F.upd.push(dt => { b.update(dt); cine?.(dt); const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * (cine ? 40 : 6)) S.fx.flame(f.x, f.y, f.z, 1.2); });
    // la porte : on entre en touchant le bouton, ou simplement en se collant contre les battants
    F.thing(...F.snap(0, 4.7), 1.7, 'Entrer dans l’usine', () => go('repaire')); fond(0, 5.6, ['repaire'], '', 1.6, 1);
    F.thing(...F.snap(bx + .4, by - 1.6), 1.7, 'Repartir en ballon', () => go('parvis', [4.4, -4.6]), () => G.f.r1 || G.f.fin);
    if (G.f.r1) return;
    const c = pnj('comtesse', 'mamie', bx + 1.5, by - 1.0, 'La Comtesse des Nuages', async a => { const m = parle(a, 'La Comtesse des Nuages', 'mamie'); await bloque(() => m('Je garde le ballon prêt à repartir. Allez-y, Inspecteur : Nikola est derrière cette grande porte !')); }, { ry: PI }); F.face(c, A);
    if (G.f.ua || auto()) { G.f.ua = 1; return; } G.f.ua = 1;
    // petite cinématique : le ballon descend du ciel et se pose dans la cour, Hugo, Gavroche et la Comtesse à bord
    const gv0 = F.npcs.gavroche, pax = [['aurele', -.17, .05, -.6], ['acolyte', .17, .1, -.6], ['mamie', .01, -.12, -.6]].map(([k, x, z, ry]) => { const a = dessine(new Actor(C[k]()), k, b); a.arm = false; a.set('idle'); a.g.scale.setScalar(.92 / SC); a.g.position.set(x, -2.6 + (k === 'acolyte' ? .24 : .04), z); /* Gavroche se hisse au bord pour voir par-dessus */ a.g.rotation.y = ry; b.g.add(a.g); return a; });
    A.g.visible = false; c.g.visible = false; if (gv0) { gv0.libre = 1; gv0.g.visible = false; } $('#hud').hidden = true; F.lock++; let t = 0; const T = 6.5;
    cine = dt => { t += dt; pax.forEach(a => a.update(dt)); { const q = F.npcs.gavroche; if (q) { q.libre = 1; q.g.visible = false; } } /* Gavroche est dans la nacelle, pas déjà au sol */  const k = Math.min(1, t / T), e = 1 - (1 - k) ** 3; pose((1 - e) * 15 + Math.sin(t * 1.2) * .06 * (1 - k)); b.g.rotation.y = .4 + (1 - e) * .8; const v = b.g.position.clone(); v.y -= 2.6 * SC - 1.2; S.focus.copy(v); S.look(v, 1.5 - (1 - e) * .5); };
    bloque(async () => { sfx('fire'); sfx('wind'); while (t < T + .6) await sleep(60); await fade(true, 450); cine = null;
      pax.slice(0, 2).forEach(a => b.g.remove(a.g)); b.g.remove(pax[2].g); c.g.visible = true; A.g.visible = true; const q = F.snap(bx + 2.3, by - .2); F.place(q[0], q[1], 0, 0); const gv = F.npcs.gavroche; if (gv) { const r = F.snap(bx + 2.9, by - 1.1); gv.x = r[0]; gv.y = r[1]; gv.g.position.copy(B(r[0], r[1], F.height(r[0], r[1], 0))); gv.g.visible = true; gv.libre = 0; F.face(gv, A); } $('#hud').hidden = false; F.face(A, c); F.face(c, A); F.follow(true); F.lock--;
      await fade(false, 600); const m = parle(c, 'La Comtesse des Nuages', 'mamie');
      await m('Nous y voilà, Inspecteur : l’usine à gaz du Baron. Quelle fumée… on n’y voit pas à trois mètres.', 'sad');
      await hu('Monsieur Tesla est enfermé là-dedans. Gavroche, avec moi : on passe par la grande porte.', 'acolyte');
      if (gv) await say('Agent Gavroche', 'Toujours derrière vous, Inspecteur. Cette fumée verte ne me dit rien qui vaille…', { actor: gv, face: 'acolyte' });
      await m('Moi, je garde le ballon prêt à repartir. Faites vite, et soyez prudents !');
      mission('Délivrer Monsieur Tesla', 'Tesla est enfermé dans l’usine à gaz du Baron. La grande double porte de la cour mène à l’intérieur.', 'usine'); }).catch(e => console.error('ERR usine', e));
  }
  function repaireStory() {
    F.thing(...F.snap(0, -7.6), 1.6, 'Sortir', () => go('usine', [0, 3.4])); if (G.f.r1) return; const P = S.m.pts, ts = pnj('tesla', 'tesla', P.tesla[0], P.tesla[1], 'Nikola Tesla', async a => { const n = parle(a, 'Nikola Tesla', 'tesla'); await n('Inspecteur ! Les vannes, là-bas, contre le mur ! Elles bloquent ma chaise. J’ai écrit la combinaison à la craie… sous forme d’énigme, pour que les hommes du Baron ne la comprennent pas.', 'sad'); }, { ry: PI, sit: .5 }); F.face(ts, A);
    F.thing(...F.snap(P.vannes[0], P.vannes[1] - 1.2), 1.6, 'Les vannes', async () => { if (!(await vannes([3, 1, 4], auto()))) return; await bloque(async () => { const n = parle(ts, 'Nikola Tesla', 'tesla'), h = moi('tesla'); ts.sit = false; await n('Merci, Inspecteur ! Nikola Tesla. Gustave avait raison de vous faire confiance.', 'smile'); await h('Où est le Baron ?'); await n('Au sommet de la tour, avec Gustave et ma bobine. Mais il ne sait pas une chose : sans l’étincelle, ma bobine ne peut que plonger Paris dans le noir !', 'sad'); await n('Et l’étincelle… elle est en sécurité, avec mon plus fidèle compagnon. Vite, au ballon : direction la tour !'); G.f.r1 = 1; mission('Monter au sommet de la tour', 'Le Baron a emmené Monsieur Eiffel et la bobine au sommet de la tour Eiffel. Le ballon de la Comtesse vous y emmène.', 'champ');
      const gv = F.npcs.gavroche; if (gv && !auto()) { delete F.npcs.gavroche; S.actors.remove(gv.g); } else if (gv) { F.face(gv, A); F.face(A, gv); await say('Agent Gavroche', 'Partez devant, Inspecteur ! J’ai une petite chose à aller chercher… Je vous rejoins là-haut.', { actor: gv, mood: 'smile', face: 'acolyte' }); await say(HUGO, 'Maintenant ? Gavroche, attends !', { actor: A, mood: 'sad', face: 'acolyte', moi: 1 }); delete F.npcs.gavroche; const q = F.snap(0, -7.6); await F.walk(gv, q[0], q[1], 'run', 3); S.actors.remove(gv.g); } }); await chap(7, 'Le Grand Phare', 'La nuit de l’inauguration', true); await go('tour'); });
  }
  // ---- chapitre 7 : le Grand Phare
  // « Fin » sur la dernière image d'Hugo qui sourit, dans le style du titre du jeu (lettres crème bordées de brun, volutes dorées)
  async function carteFin() { if (!document.getElementById('fin-css')) el(`<style id="fin-css">
#carteFin{position:fixed;inset:0;z-index:40;display:grid;place-items:center;background:#05030a center/cover no-repeat;opacity:0;transition:opacity 1.4s}
#carteFin.vu{opacity:1}#carteFin::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(10,6,24,.35),rgba(5,3,12,.82) 75%)}
#carteFin .mot{position:relative;display:flex;align-items:center;gap:min(3vw,28px);transform:scale(.9);transition:transform 2.6s cubic-bezier(.2,.7,.2,1)}#carteFin.vu .mot{transform:none}
#carteFin b{font:700 min(26vw,40vh)/1 Almendra,Georgia,serif;letter-spacing:.02em;background:linear-gradient(180deg,#fff8e0 0%,#f6e2b0 45%,#e2bf7e 70%,#f4dca6 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:min(.6vw,5px) #5a2a14;paint-order:stroke fill;filter:drop-shadow(0 0 2px #b0784a) drop-shadow(0 0 18px rgba(255,200,120,.45)) drop-shadow(0 6px 10px rgba(0,0,0,.6))}
#carteFin img{width:min(16vw,170px);filter:drop-shadow(0 0 10px rgba(255,200,120,.4))}#carteFin img.d{transform:scaleX(1)}
#carteFin i{position:absolute;color:#fff4cf;font-style:normal;font-size:min(4vw,30px);text-shadow:0 0 10px #ffd58a;animation:scin 2.2s ease-in-out infinite}@keyframes scin{50%{opacity:.25;transform:scale(.7)}}
</style>`, document.head);
    const w = el(`<div id="carteFin" style="background-image:url(a/fin_b_fin.webp)"><div class="mot"><img class="g" src="a/volute_g.webp" alt=""><b>Fin</b><img class="d" src="a/volute_d.webp" alt=""><i style="left:-6%;top:8%">✦</i><i style="right:-4%;bottom:6%;animation-delay:1.1s">✦</i></div></div>`, document.body);
    await fade(true, 0); await sleep(60); w.classList.add('vu'); await sleep(window.__fast ? 100 : 5200); w.classList.remove('vu'); await sleep(1400); w.remove(); }
  let retourTitre = false;
  async function finale() {
    if (G.f.fin || !G.f.r1) return; const P = S.m.pts, [x0, y0] = P.baron; await bloque(async () => {
      // placés comme dans les cinématiques : Hugo et Tesla à gauche, Eiffel ligoté au milieu, le Baron devant sa machine de cuivre à droite
      // gros plan : tout le monde rapproché, face à face, la caméra cadrée sur le groupe
      const placeH = () => { const q = F.snap(-.8, -.3); F.pos = [...q]; F.h = F.height(q[0], q[1], F.h); A.g.position.copy(B(q[0], q[1], F.h)); F.follow(true); };
      const ba = pnj('baron', 'baronParis', 2.3, -.5, '', null, { ry: PI }), ei = pnj('eiffel', 'eiffel', .8, .9, '', null, { ry: PI }), ts = pnj('tesla', 'tesla', -2.1, .5, '', null, { ry: 0 });
      const zoom0 = F.z; F.z = 2.7; F.camFix = B(.1, -1.5, 0); F.follow(true); const regard = () => { F.face(A, ba); ts.g.rotation.y = 0; F.face(ba, A); ei.g.rotation.y = 0; }; regard();
      const corde = new THREE.Group(), hE = ei.rig?.h || 1.6, mC = new THREE.MeshStandardMaterial({ color: '#9a7444', roughness: .9, transparent: true });
      for (const [f, r] of [[.5, .165], [.57, .172], [.64, .168]]) { /* la corde serre les bras contre le corps */ const t = new THREE.Mesh(new THREE.TorusGeometry(r * hE, .02 * hE, 8, 28), mC); t.rotation.x = PI / 2; t.position.y = f * hE; corde.add(t); }
      ei.g.add(corde);
      const b = parle(ba, 'Le Baron de Paris', 'baronParis'), e = parle(ei, 'Monsieur Eiffel', 'eiffel'), n = parle(ts, 'Nikola Tesla', 'tesla');
      await sleep(60); placeH(); regard(); await sleep(540); await b('Encore vous, Inspecteur ? Trop tard ! La bobine est en place. Regardez bien : Paris va m’obéir.', 'angry'); await e('Inspecteur ! Il ne sait pas ce qu’il fait !', 'sad');
      // le réquisitoire, tout de suite : Hugo confond le Baron avec les preuves de son enquête
      F.face(A, ba); F.face(ba, A); await hu('C’est fini, Baron.', 'baronParis', 'angry'); await b('Fini ? Vous n’avez rien contre moi, Inspecteur ! Pas la moindre preuve !', 'angry');
      {
        const Q = [['Oh si, Baron. Vous êtes entré dans l’atelier de Tesla, la nuit où il a disparu.', 'Je n’ai jamais mis les pieds dans l’atelier de ce Tesla !', 0, 'Ce gant était dans l’atelier, plein de suie de gaz. Et sur le bouton, un « B » doré : vos armoiries, Baron.'], ['Et vous aviez un complice dans la police : l’Inspecteur Truffe.', 'Cet Inspecteur Truffe ? Je ne le connais même pas !', 1, 'Alors pourquoi ce billet, signé de votre B, dormait-il dans son tiroir ? « Une lanterne en or » pour l’avoir aidé.'], ['Ce sont vos hommes qui ont enlevé Tesla, chez la Comtesse.', 'Et mes hommes n’ont jamais touché à Tesla !', 2, 'Tesla a arraché ce tissu à son ravisseur, chez la Comtesse. Le manteau à carreaux de votre complice, Truffe.']];
        for (const [accuse, nie, , rep] of Q) { await hu(accuse, 'baronParis', 'angry'); await b(nie, 'angry'); await hu(rep, 'baronParis', 'angry'); }
        await b('Grr… Ce n’est… ce n’est pas possible !', 'angry'); }
      await b('Ha ! Désormais, chaque lueur de Paris sera à moi. Et ceux qui voudront la lumière la paieront… très cher !', 'angry');
      // la tour est encore illuminée (comme dans la cinématique de l'arrivée de Gavroche) : Tesla avertit le Baron
      await n('Vous ne comprenez rien, Baron ! Sans l’étincelle, ma bobine ne fait que voler la lumière. Elle ne peut pas la rendre !', 'sad');
      // les répliques de la fin sont dites sur les cinématiques (RECIT) ; sans vidéo, elles se jouent ici comme avant
      // Gavroche tombe du ciel : « Une étincelle ? » — « Celle-ci, Baron ! » ; au retour en jeu il est déjà posé entre Hugo et le Baron
      const vu1 = await film('a/fin1.mp4', 'garde'); const g = pnj('gavroche', 'acolyte', vu1 ? .6 : 2.6, vu1 ? -1.1 : -4.6, '', null, { ry: 0 }); const ga = parle(g, 'Agent Gavroche', 'acolyte'); regard(); F.face(g, ba);
      if (!vu1) { await b('Une étincelle ? Quelle étincelle ?', 'angry'); await F.walk(g, .6, -1.1, 'run', 2.6); g.set('idle'); F.face(g, ba); await ga('Celle-ci, Baron !'); await hu('Gavroche ?! Comment es-tu arrivé ici ?', 'acolyte'); await ga('Un chat trouve toujours le chemin des toits, Inspecteur. Et j’ai un aveu à vous faire…'); }
      // l'aveu de Gavroche (Mačak) et l'étincelle remise à Tesla
      const vu3 = await film('a/fin3.mp4', 'garde'); if (!vu3) { if (vu1) await fade(false, 500); await ga('Avant d’être l’Agent Gavroche, je m’appelais Mačak. Je suis le chat de Monsieur Tesla. C’est moi qui garde l’étincelle, depuis le début, au fond de ma besace.', 'smile'); await n('Mon fidèle compagnon ! Je savais que tu viendrais.', 'smile'); }
      // le Baron, furieux, abaisse le levier : tout Paris s'éteint, seule sa machine reste allumée
      // Gavroche met le Baron à terre ; furieux, il se relève et abaisse le levier : la cinématique s'achève sur Paris qui s'éteint
      if (vu3) await fade(false, 500); regard(); await b('Assez ! Rendez-moi cette étincelle, sale matou !', 'angry');
      // le combat final façon FF7 : Hugo et Gavroche contre le Baron ; la victoire mène à la cinématique où Gavroche frappe le Baron
      await combatBaron({ S, F, A, g, ba, auto: auto() && !window.__bossLent }); regard(); G.f.apresCombat = 1; ambiance();
      const vuC = await film('a/combat.mp4', 'garde'); if (!vuC) { sfx('off'); await fade(true, 250); } S.lamps([0, 0, 1]); F.amb = null; /* la bobine avale les flammes de Paris (cinématique) */ if (await film('a/noir.mp4')) ambiance(); ba.g.visible = false; /* le Baron est parti sur le pylône contempler Paris dans le noir : il ne revient qu'avec la lumière */ ei.g.remove(corde); ei.g.rotation.y = 0; F.face(g, A); await fade(false, 900);
      // en 1889 Paris s'éclaire au gaz : le levier ne coupe pas un courant, il lance la bobine à vide, qui avale toutes les flammes de la ville
      // Eiffel est libéré hors champ, pendant le noir ; on enchaîne directement sur l'étincelle de Tesla
      G.f.lumiere = 1;
      await n('Maintenant, l’étincelle ! Avec elle, ma bobine rend la lumière à chaque maison, par les airs, sans gaz ni fil… et gratuitement.', 'smile');
      const vuL = await film('a/fin_a.mp4'); /* le Baron ne revient pas sur la plateforme : on le voit arrêté dans la cinématique finale */ if (vuL) S.lamps([1, 1, 1]); else { musicScene('ch7'); sfx('trans'); for (let i = 0; i < 4; i++) { await fade(true, 80, '#fff6d8'); await fade(false, 160, '#fff6d8'); } } S.lamps([1, 1, 1]); ei.g.remove(corde); /* dans la cinématique de la lumière revenue, Eiffel est déjà libéré */
      const ph = P.phare ? B(...P.phare) : B(0, 5, 3.6); F.upd.push(dt => { for (let k = 0; k < 3; k++) if (R() < dt * 40) S.fx.emit({ x: ph.x + (R() - .5) * 2, y: ph.y + R(), z: ph.z + (R() - .5) * 2, vx: (R() - .5) * 6, vy: 2 + R() * 4, vz: (R() - .5) * 6, l: 2.5, s: .5, s1: .05, k: 1, c: [1, .8 + R() * .2, .4 + R() * .4], a: 1 }); });
      if (!vuL) await seul('Regardez ! Toutes les fenêtres, toutes les lanternes… Paris s’illumine !', 'smile');
      // l'arrestation se voit dans la cinématique finale : sur la plateforme, il ne reste que les remerciements
      if (F.npcs.h_baron) { S.actors.remove(F.npcs.h_baron.g); delete F.npcs.h_baron; }
      if (vuL) await fade(false, 700); ts.g.rotation.y = 0; F.face(g, A);
      await n('Ma lumière, offerte à chaque maison. Gratuitement, pour tout le monde. Merci, Inspecteur Hugo.', 'smile'); await e('Inspecteur Hugo, Paris vous doit ses lueurs. Et moi, je vous dois mon ami.', 'smile');
      F.z = zoom0; F.camFix = null; G.f.fin = 1; G.chap = 8; G.mis = { t: 'Profiter de Paris illuminé', d: 'L’enquête est résolue ! Paris brille de mille lueurs. Promène-toi où tu veux, et va saluer tes amis.', lieu: null }; (G.journal ||= []).unshift({ t: 'Rendre la lumière à Paris', fait: 1 });
      // le regard d'Hugo, il se retourne sur l'arrestation du Baron, puis le câlin avec Gavroche, puis « Fin », puis le générique qui défile
      if (!auto()) { musiqueFinale(21.83 + 5.3); /* la musique s'achève sur le mot « Fin » */ await film('a/fin_b.mp4', 'garde'); await carteFin(); const gn = await generique(); await fade(true, 0); gn.remove(); save(); retourTitre = true; } else await chapitre(7, 'Les Lueurs de Lutèce', 'Merci d’avoir joué !', 'Fin');
    });
    // après le générique : retour à l'écran-titre (la partie est sauvegardée, « Continuer » ramène au sommet de la tour)
    if (retourTitre) { retourTitre = false; await game.title(); }
  }
  // ce que l'histoire ajoute à chaque lieu, selon l'avancée de l'enquête
  // une cinématique d'entrée dans un lieu : elle passe pendant que l'écran est encore noir, avant qu'on voie la salle
  let ENTREE = null;
  function histoire(id) {
    // la première fois qu'Hugo et Gavroche viennent parler à la vieille dame : la cinématique de l'arrivée au café
    if (id === 'cafe' && G.f.j1 && !G.f.cb && !G.f.fca) { G.f.fca = 1; ENTREE = { src: 'a/cafe.mp4' }; }
    // la première fois qu'Hugo vient parler au Sergent Médor : la cinématique de l'arrivée au commissariat
    if (id === 'commissariat' && G.f.t0 && !G.f.tb && !G.f.fco) { G.f.fco = 1; ENTREE = { src: 'a/commissariat.mp4' }; }
    // quand Hugo vient confondre le traître : la cinématique de l'arrivée sur l'avenue, jusqu'à Truffe attablé en terrasse
    if (id === 'avenue' && G.f.tm && !G.f.tf && !G.f.ta && !G.f.fte) { G.f.fte = 1; ENTREE = { src: 'a/terrasse.mp4' }; }
    salpeHook(id); rouage(id); if (id === 'avenue') medaille(); if (id === 'louvre') verriere(); if (id === 'nef') rosace(); if (id === 'pigalle') ailes();
    if (id === 'atelier') { const q = S.m.pts.serrure; if (q && !G.f.po) arcs({ c: B(q[0], q[1], q[2]), k: .16, n: 4, son: .015, lampe: () => [1, .55 + R() * .6, 0] }); else setTimeout(() => S.lamps([1, 0, 0], true), 0); }
    if (id === 'atelier') F.thing(...F.snap(...(S.m.pts.porte || [5.0, .8]).slice(0, 2)), 1.6, 'Porte du fond', async () => { if (!G.f.k3) return seul(G.f.e4 ? 'Fermée à clé. Il me faut quelqu’un qui s’y connaisse en serrures.' : 'Une porte au fond de l’horlogerie. Fermée.'); G.f.po = 1; sfx('door'); await go('labo'); }, () => G.f.e4);
    if (id === 'labo') { const p = S.m.pts; for (const k of ['verre', 'gant', 'lettre']) brille(p[k][0], p[k][1] - .6, 'Examiner', () => bloque(() => indice(k)), () => !G.f[{ verre: 'l1', gant: 'l2', lettre: 'l3' }[k]]); }
    if (id === 'opint' && G.f.b1 && !G.f.b4) opintStory();
    if (id === 'bal') { bal(); invites(); } if (id === 'cata') cataStory();
    if (id === 'souterrain') { const p = S.m.pts; brille(p.journal[0], p.journal[1] - .4, 'Lire le journal', JOURNAL, () => !G.f.j1); F.thing(...F.snap(p.plan[0], p.plan[1] - 1), 1.6, 'Examiner le plan', () => seul('Un plan de la tour Eiffel… avec des éclairs qui partent du sommet vers toute la ville.')); }
    if (id === 'butte' && S.m.pts.forge) F.thing(...F.snap(S.m.pts.forge[0], S.m.pts.forge[1]), 1.4, 'Entrer à la serrurerie', async () => { sfx('door'); await go('forge'); });
    if (id === 'boutique') boutiqueStory(); if (id === 'commissariat') commissariatStory();
    if (id === 'vosges' && S.m.pts.boutique) F.thing(...F.snap(S.m.pts.boutique[0], S.m.pts.boutique[1]), 1.6, 'Entrer dans la boutique', async () => { if (!G.f.cb) return seul('« À la Comtesse des Nuages — Antiquités ». Une pancarte sur la porte : « Partie prendre mon chocolat au Café du Grand Bal. »'); sfx('door'); await go('boutique'); });
    if (id === 'rivoli' && S.m.pts.commissariat) F.thing(...F.snap(S.m.pts.commissariat[0], S.m.pts.commissariat[1]), 1.5, 'Entrer au commissariat', async () => { sfx('door'); await go('commissariat'); });
    if (id === 'parvis') ballonStory(); if (id === 'repaire') repaireStory(); if (id === 'usine') usineStory(); if (id === 'tour') finale().catch(e => console.error('ERR finale', e));
  }
  // l'Agent Gavroche accompagne Hugo partout ; on peut lui parler pour se rappeler la piste en cours
  function suiveur(g) {
    const id = G.scene; if (!G.f.c1 || id === 'rame' || (id === 'tour' && G.f.r1 && !G.f.fin)) return;
    if (!g) { const [hx, hy] = F.pos, r = A.g.rotation.y, p = F.snap(hx - Math.sin(r) * 1.9, hy + Math.cos(r) * 1.9); g = F.npc('gavroche', 'acolyte', p[0], p[1], { solid: 0 }); g._neuf = 1; } else { g.solid = 0; F.npcs.gavroche = g; for (const k in F.npcs) if (F.npcs[k] === g && k !== 'gavroche') delete F.npcs[k]; }
    g.arm = false; let st = 'idle';
    // Gavroche suit Hugo partout ; on peut lui parler en chemin (où en est-on, ou bavarder d'autre chose)
    F.things.push({ a: g, r: 1.6, dernier: 1, label: 'Parler à Gavroche', fn: () => bloque(() => gavrocheParle(g)) });
    F.upd.push(dt => { if (!g.g.parent || g.libre) return; const [hx, hy] = F.pos, dx = hx - g.x, dy = hy - g.y, d = Math.hypot(dx, dy);
      if (d > 7) { const p = F.snap(hx - 1.1, hy - .6); g.x = p[0]; g.y = p[1]; }
      else if (d > 1.5) { const v = Math.min(d > 3 ? 4 : 2.3, (d - 1.2) * 3) * dt, nx = g.x + dx / d * v, ny = g.y + dy / d * v; if (!F.gr || F.cell(nx, ny)) { g.x = nx; g.y = ny; } else { g.x += dx / d * v * .5; g.y += dy / d * v * .5; } g.g.rotation.y = Math.atan2(dx, -dy); const s = d > 3 ? 'run' : 'walk'; if (st !== s) { st = s; g.set(s); } }
      else if (st !== 'idle') { st = 'idle'; g.set('idle'); }
      g.zz = F.height(g.x, g.y, g.zz); g.g.position.copy(B(g.x, g.y, g.zz)); });
  }
  const BAVARD = [
    ['Vous saviez qu’il y a plus de vingt mille réverbères à gaz dans Paris ? Chaque soir, les allumeurs passent avec leur grande perche.', 'Vingt mille… et chacun a son allumeur. Belle armée de lumière.'],
    ['Moi, mon coin préféré, ce sont les toits de Montmartre. De là-haut, on voit tout Paris s’allumer.', 'Un jour, tu m’y emmèneras. Par l’escalier, si possible.'],
    ['Les croissants de la boulangerie de la rue Lepic… Inspecteur, rien que d’y penser, mes moustaches frétillent.', 'Après l’enquête, je t’en offre une douzaine.'],
    ['Vous croyez que Monsieur Eiffel va vraiment construire une tour de trois cents mètres ? Tout en fer ?', 'S’il le dit, il le fera. Cet homme-là ne parle pas pour rien.'],
    ['Quand j’étais petit, je dormais sous les ponts de la Seine. Le bruit de l’eau, ça berce.', 'Et maintenant, tu dors où ?', 'Là où il fait chaud, Inspecteur. Un chat se débrouille toujours.'],
    ['Les pigeons de Notre-Dame me regardent de travers. Je n’y suis pour rien… presque.', 'Gavroche…'],
    ['Vous avez vu les omnibus ? Trois chevaux, et ils roulent quand même plus doucement que moi !', 'Ils ne grimpent pas aux gouttières, eux.'],
    ['Le soir, les cafés sentent le chocolat chaud et la pipe. C’est ça, l’odeur de Paris.', 'Et le pavé mouillé. N’oublie pas le pavé mouillé.'],
    ['Monsieur Tesla dit que, un jour, la lumière voyagera sans fil. Vous y croyez, vous ?', 'Avec lui, je crois tout possible.'],
    ['Si on croise un marchand de marrons chauds, on s’arrête, hein ? Pour l’enquête, bien sûr.', 'Bien sûr. Pour l’enquête.'],
    ['Les Parisiens adorent les devinettes ! Ceux qui ont un point d’interrogation au-dessus de la tête en ont toujours une à poser.', 'Et ceux qui ont un point d’exclamation ?', 'Ceux-là ont besoin d’un coup de main. Une petite affaire à confier !'],
    ['Si vos jambes fatiguent, Inspecteur, asseyez-vous sur un banc. Ça redonne des forces.', 'Je n’ai plus vingt ans, c’est vrai.'],
  ];
  async function gavrocheParle(g) { F.face(g, A); F.face(A, g); const ga = (t, m = 'smile') => say('Agent Gavroche', t, { actor: g, mood: m, face: 'acolyte' }), hu = t => say(HUGO, t, { actor: A, mood: 'smile', face: 'acolyte', moi: 1 });
    const k = await choose('Que dit Hugo à Gavroche ?', ['Où en est-on ?', 'Parlons d’autre chose', 'Rien, on continue'], { auto: 0 });
    if (k === 2) return ga('Je vous suis, Inspecteur. Toujours trois pas derrière !');
    if (k === 0) { if (G.f.fin) return ga('L’enquête est bouclée, Inspecteur ! Il ne reste plus qu’à profiter de Paris.');
      if (!G.mis) return ga('Pour l’instant, on se promène. Profitons-en !');
      await ga(`Notre piste : ${G.mis.t.charAt(0).toLowerCase() + G.mis.t.slice(1).replace(/\.$/, '')}.`); if (G.mis.d) await ga(G.mis.d);
      if (G.misP && G.mis.annexe) await ga(`Et n’oubliez pas l’enquête principale : ${G.misP.t.charAt(0).toLowerCase() + G.misP.t.slice(1).replace(/\.$/, '')}.`);
      const ouv = affaires().filter(x => !x.ok); if (ouv.length) await ga(`Côté petites affaires, il nous en reste ${ouv.length} en cours. Tout est noté dans le menu, à l’onglet Quêtes.`);
      return; }
    const n = (G.f.bav = ((G.f.bav || 0) + 1)), [q, ...r] = BAVARD[(n - 1) % BAVARD.length]; await ga(q); for (let i = 0; i < r.length; i++) await (i % 2 ? ga(r[i]) : hu(r[i])); save(); }
  // Chapitre 1 : l'Agent Gavroche accueille Hugo sur le quai, lui confie le plan de Paris et la première mission
  async function chap1() {
    const g = F.npcs['m_Agent Gavroche']; if (!g) return; F.lock++; G.f.c1 = 1;
    try {
      await sleep(600); const [hx, hy] = F.pos; await F.walk(g, hx - 1.25, hy - .25, 'walk', 1.5); g.set('idle'); F.face(g, A); F.face(A, g);
      const ga = (t, m = 'smile') => say('Agent Gavroche', t, { actor: g, mood: m, face: 'acolyte' }), hu = (t, m) => say(HUGO, t, { actor: A, mood: m, face: 'acolyte', moi: 1 });
      await ga('Inspecteur Hugo ? Enfin ! Agent Gavroche, pour vous servir.');
      await hu('Un chat… agent ? On m’avait promis un guide, pas un matou.');
      await ga('Le meilleur guide de Paris, monsieur. Je connais chaque toit, chaque pavé et chaque gouttière. C’est Monsieur Eiffel en personne qui m’envoie.');
      await hu('Sa lettre ne disait que trois mots : « Venez vite. Disparu. » Qui a disparu ?');
      await ga('Son ami, Monsieur Nikola Tesla. Le savant des éclairs. Il s’est volatilisé il y a trois nuits, sans laisser un mot.', 'sad');
      await hu('Un savant qui s’évapore à quelques jours de la grande Exposition… Voilà qui ne me plaît pas du tout.');
      await ga('Monsieur Eiffel vous attend au pied de sa tour, au Champ-de-Mars. Tenez : le plan de Paris. Avec ça, impossible de vous perdre.');
      G.f.carte = 1; await apparition(IMG_PLAN, '#bP', 'Plan de Paris');
      await ga('Et je note la mission en cours dans votre carnet d’enquête, au fond de la sacoche. Si vous oubliez quoi faire, jetez-y un œil.');
      await hu('Un chat qui tient les carnets… Paris commence fort. En route, Agent Gavroche.', 'smile');
      mission('Rejoindre Monsieur Eiffel', 'Monsieur Eiffel attend l’Inspecteur Hugo au pied de sa tour, au Champ-de-Mars. Le plus court : prendre le métro rue de Rivoli, jusqu’à la station Champ-de-Mars.', 'champ');
      await ga('Évidemment ! Un inspecteur sans son agent, c’est comme une baguette sans croûte. Je vous suis.', 'smile');
      suiveur(g);
    } finally { F.lock--; }
    // la visite guidée du menu, une seule fois, juste après « Je vous suis »
    if (!auto() && !G.f.tuto) { G.f.tuto = 1; save(); await game.tutoMenu?.(); F.lock = Math.max(0, F.lock); }
  }
  let arrCourt = false; // après la cinématique : Hugo est déjà sur le quai
  async function arrivee() {
    const b = F.npcs.barque, [bx, by, bz] = QB; A.g.visible = true;
    // après la cinématique, Hugo a déjà amarré la barque et monté les marches : on le retrouve sur le quai, Gavroche s'approche
    if (arrCourt) { arrCourt = false; b.g.position.copy(B(bx, by, bz)); b.g.rotation.y = .12; const p = F.snap(4.3, 4.5); F.place(p[0], p[1], 0, 0); A.set('idle'); G.f.arr = 1; G.at = [...F.pos]; save(); return; }
    A.set('stand'); A.embarque = true; let k = 0, on = true;
    F.upd.push(dt => { if (!on) return; k = Math.min(1, k + dt / (window.__fast ? .4 : 7)); const e = 1 - (1 - k) ** 2, x = 7.4 + (bx - 7.4) * e, y = 21 + (by - 21) * e, z = -2.1 + (bz + 2.1) * Math.max(0, (k - .45) / .55) ** 1.5; b.g.position.copy(B(x, y, z)); b.g.rotation.y = -2.2 + 2.32 * e * e; A.g.position.copy(B(x, y, z + .17 + b.off[1])); A.g.position.x += Math.cos(b.g.rotation.y) * .98; A.g.position.z -= Math.sin(b.g.rotation.y) * .98; A.g.rotation.y = b.g.rotation.y + PI / 2 - .2; S.focus.copy(A.g.position); const v = A.g.position.clone(); v.y += 1; S.look(v, innerWidth > innerHeight * .8 ? 1.45 : 1.1); if (k < .95 && R() < dt * 20) S.fx.emit({ x: x + (R() - .5), y: -2, z: -y - 1.2, vz: -.6, vx: (R() - .5) * .4, vy: .15, l: 1.2, s: .2, s1: .5, k: 1, c: [.6, .7, .9], a: .25 }); });
    while (k < 1) await sleep(60); await sleep(400); on = false; A.embarque = false; S.ease = 3; const s = A.g.position.clone(), t = B(...F.snap(4.3, 4.5), 0), t0 = performance.now(), D = window.__fast ? 60 : 750; A.set('run'); F.face(A, t); sfx('swing');
    await new Promise(r => { const g = () => { const u = Math.min(1, (performance.now() - t0) / D); A.g.position.lerpVectors(s, t, u); A.g.position.y += Math.sin(u * PI) * 1.1; u < 1 ? requestAnimationFrame(g) : r(); }; g(); }); sfx('pas'); A.set('idle'); { const p = F.snap(4.3, 4.5); F.place(p[0], p[1], 0, 0); } S.ease = 10; G.f.arr = 1; G.at = [...F.pos]; save();
  }
  // les passagers de la nacelle : Zéphyr pilote ; pendant la promenade, Hugo et Gavroche sont à bord avec lui
  // les personnages embarqués (barque, nacelle) : les dessins de Germain, comme partout ailleurs dans le jeu
  const dessine = (a, k, porteur) => { const q = k === 'aurele' ? 'hugo' : k; a.porteur = porteur; if (SPR[q]) sprite2d(a, q); return a; };
  function nacelle(b, SC, tous) { const L = tous ? [['aurele', -.16, .06, .5], ...(G.f.c1 ? [['acolyte', .17, .1, -.4]] : []), ['aviateur', 0, -.15, 0]] : [['aviateur', 0, 0, 0]], P = L.map(([k, x, z, ry]) => { const a = dessine(new Actor(C[k]()), k, b); a.arm = false; a.set('idle'); a.g.scale.setScalar(.92 / SC); a.g.position.set(x, -2.6 + (k === 'acolyte' ? .24 : .04), z); /* Gavroche se hisse au bord pour voir par-dessus */ a.g.rotation.y = ry; b.g.add(a.g); return a; });
    return dt => P.forEach(a => a.update(dt)); }
  // ------------------------------------------------ promenade en ballon au-dessus de Paris
  // la promenade en ballon : le ballon s'élève au-dessus des toits, vu de près, puis la cinématique de Paris vu du ciel (a/promenade.mp4)
  async function vol() {
    await fade(true); $('#hud').hidden = true;
    // la cinématique faite par Germain commence à l'embarquement sur le parvis ; sans elle, la promenade en 3D comme avant
    if (await film('a/promenade.mp4', 'ciel')) { $('#hud').hidden = false; await go('parvis', [4.4, -4.6]); return boussole(); }
    clean(); A.g.visible = false; await S.plate('pano'); S.lamps([1], true); S.ease = .9; const b = new Actor(C.balloonModel()); b.g.scale.setScalar(1.25); const pax = nacelle(b, b.g.scale.x, true); S.S.add(b.g); let t = 0, T = window.__fast ? 1 : 9; F.clear();
    const pays = () => innerWidth > innerHeight;
    // la montée : départ entre les toits, le ballon grandit dans le cadre puis file vers le ciel
    F.upd = [dt => { t += dt; b.update(dt); pax(dt); const k = Math.min(1, t / T), e = k * k * (3 - 2 * k); b.g.position.copy(B(-2.5 + e * 2.5, 4 + e * 2.5, 6.5 + e * 13 + Math.sin(t * .8) * .2)); b.g.rotation.y = t * .1; const v = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * (k < .9 ? 70 : 30)) S.fx.flame(v.x, v.y, v.z, 1.2); const c = b.g.position.clone(); c.y += 1.2 - e * .8; S.look(c, (pays() ? 1.15 : .95) + e * .55); }];
    t = 0; F.upd[0](0); S.view = { ...S.want }; await fade(false, 900); banner('Paris vu du ciel', 'Promenade en ballon'); musicScene(mus7() ? 'ch7' : 'ciel'); sfx('fire'); sfx('wind');
    while (t < T) await sleep(100); await fade(true, 900); F.upd = []; S.S.remove(b.g);
    { S.S.add(b.g); t = 0; T = window.__fast ? 1 : 18;
      F.upd = [dt => { t += dt; b.update(dt); pax(dt); const k = Math.min(1, t / T), e = k * k * (3 - 2 * k); b.g.position.copy(B(-10.5 + e * 26, 6.5 + Math.sin(e * PI) * 12 + e * 4, 19.5 + Math.sin(e * PI) * 3 + Math.sin(t * .8) * .25)); b.g.rotation.y = t * .12; const v = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 50) S.fx.flame(v.x, v.y, v.z, 1.1); S.look(b.g.position.clone(), pays() ? 1.9 : 1.6); }];
      F.upd[0](0); S.view = { ...S.want }; await fade(false, 900); while (t < T) await sleep(100); await fade(true, 900); F.upd = []; S.S.remove(b.g); }
    A.g.visible = true; S.ease = 10; $('#hud').hidden = false; await go('parvis', [4.4, -4.6]); return boussole(); }
  // un objet important apparaît en grand au milieu de l'écran, tourne en brillant, puis file se ranger à sa place dans l'écran de jeu
  async function apparition(src, cible, nom) { sfx('heal'); const o = el(`<div class="apparait"><div class="halo"></div><img src="${src}" alt=""><p></p></div>`, $('#ui')); o.querySelector('p').textContent = nom; await sleep(2300);
    const b = $(cible); b.hidden = false; const r = b.getBoundingClientRect(), im = o.querySelector('img'), q = im.getBoundingClientRect(); o.classList.add('range'); im.style.transform = `translate(${r.left + r.width / 2 - (q.left + q.width / 2)}px, ${r.top + r.height / 2 - (q.top + q.height / 2)}px) scale(${r.width / q.width})`; b.style.visibility = 'hidden'; await sleep(750); b.style.visibility = ''; b.classList.add('neuf'); setTimeout(() => b.classList.remove('neuf'), 1600); o.remove(); }
  window.__app = apparition; window.__gagne = (n, w) => gagne(n, w);
  async function boussole() { if (!G.f.boussole) { const z = F.npcs.h_zephyr, zp = z ? parle(z, 'Zéphyr', 'aviateur') : (t, m) => say('Zéphyr', t, { mood: m, face: 'aviateur' }); if (z) { F.face(z, A); F.face(A, z); }
      await zp('Alors, Inspecteur ? Paris vu d’en haut, ça change tout, hein !', 'smile'); await zp('Tenez, prenez cette boussole de cuivre. Madame la Comtesse en confie une à tous les amis du ballon.'); G.f.boussole = 1; save(); await apparition(IMG_BOUSSOLE, '#bB', 'Boussole de cuivre');
      await zp('Quand vous serez dehors, touchez-la : je viendrai vous chercher, où que vous soyez, et je vous emmènerai où vous voudrez !', 'smile'); }
  }
  // Zéphyr, le jeune apprenti aéronaute de la Comtesse, devant la nacelle du parvis
  function zephyr(x, y) { const z = pnj('zephyr', 'aviateur', x, y, 'Zéphyr', async a => { await bloque(async () => { F.face(a, A); F.face(A, a); const zp = parle(a, 'Zéphyr', 'aviateur'), h = moi('aviateur');
      if (G.f.t1 && !G.f.r1) { await zp('Madame la Comtesse vous attend, Inspecteur ! Elle est juste là, au pied de la nacelle. C’est elle qui donne le cap ce soir.', 'smile'); return; }
      if (!G.f.zp) { G.f.zp = 1; await zp('Bonsoir ! Zéphyr, aéronaute, pour vous servir. Ce ballon appartient à Madame la Comtesse… mais c’est moi qui le pilote !', 'smile'); await h('Inspecteur Hugo, de la police de Paris. Il vole vraiment au-dessus de toute la ville ?'); await zp('Des toits de Montmartre jusqu’à la tour de Monsieur Eiffel ! Un petit tour, Inspecteur ?', 'smile'); }
      else await zp(G.f.boussole ? 'Re-bonsoir, Inspecteur ! Vous avez la boussole : dehors, touchez-la et j’arrive. Mais on peut aussi partir d’ici, si vous voulez.' : 'Alors, Inspecteur, ce petit tour au-dessus de Paris ?', 'smile');
      if (await choose(`Que répond Hugo ? (le tour : ${PRIX_BALLON} francs)`, [`Avec plaisir, ${PRIX_BALLON} francs !`, 'Une autre fois.'], { auto: 1 })) return zp('Comme vous voudrez. Je ne bouge pas d’ici : le vent tourne toujours en ma faveur !');
      if (!auto() && (G.francs || 0) < PRIX_BALLON) { sfx('no'); return zp(`Ah… le tour coûte ${PRIX_BALLON} francs, Inspecteur. Il faut bien payer le gaz du ballon ! Revenez quand votre bourse sera plus lourde.`, 'sad'); }
      if (!auto()) payer(PRIX_BALLON, 'Tour en ballon'); await zp('Accrochez-vous à votre chapeau, Inspecteur !', 'smile'); G.f.vol = 1; });
    if (G.f.vol) { G.f.vol = 0; await vol(); } }, { ry: PI * .15 }); return z; }
  // ------------------------------------------------ la boussole : le ballon vient nous chercher, on grimpe à l'échelle de corde, on choisit son quartier du ciel
  const EXT = new Set(['lachaise', 'quais', 'rivoli', 'louvre', 'avenue', 'opera', 'arc', 'champ', 'lepic', 'butte', 'tertre', 'sacre', 'pont', 'parvis', 'vosges', 'berges', 'pigalle', 'marais']);
  const DEST = [['quais', 'Les quais', 4, 27, 0], ['parvis', 'Notre-Dame', -16, 44, 0], ['louvre', 'Le Louvre', -30, 59, 0], ['vosges', 'Place des Vosges', -52, 68, 0], ['marais', 'Le Marais · vêtements', -42, 48, 0], ['opera', 'L’Opéra', -6, 88, 0], ['pigalle', 'Le Moulin Rouge', -24, 108, 0], ['sacre', 'Le Sacré-Cœur', -46, 112, 9], ['lachaise', 'Le Père-Lachaise', -64, 92, 0], ['arc', 'L’Arc de Triomphe', 30, 104, 0], ['champ', 'La tour Eiffel', 22, 70, 0]];
  async function appel() {
    if (G.scene === 'parvis') { await bloque(() => seul('Pas besoin de la boussole ici : le ballon est posé juste là, sur le parvis. Allons voir Zéphyr.')); return; }
    if (!auto()) { let ok = false; await bloque(async () => { if ((G.francs || 0) < PRIX_BALLON) { sfx('no'); await seul(`Le ballon coûte ${PRIX_BALLON} francs le voyage… et je n’ai que ${G.francs || 0} franc${(G.francs || 0) > 1 ? 's' : ''}.`, 'sad'); return; }
      if (await choose(`Appeler le ballon de Zéphyr ? (${PRIX_BALLON} francs le voyage)`, [`Oui, ${PRIX_BALLON} francs`, 'Non, je marche'], { auto: 0 })) return; payer(PRIX_BALLON, 'Voyage en ballon'); ok = true; }); if (!ok) return; }
    $('#hud').hidden = true; A.sit = false; const [hx, hy] = F.pos, h0 = F.h, SC = 2.4, L = 4.7, V = window.__fast ? 12 : 1, gx = hx, gy = hy + 1.0, top = h0 + L + .05;
    const b = new Actor(C.balloonModel()); b.g.scale.setScalar(SC); const pax = nacelle(b, b.g.scale.x, false); S.S.add(b.g); const ech = new THREE.Group(), cm = new THREE.MeshStandardMaterial({ color: '#d2bd94', roughness: .85 }), rm = new THREE.MeshStandardMaterial({ color: '#8a5a30', roughness: .7 });
    for (const q of [-.2, .2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, L, 6), cm); c.position.set(q, -L / 2, 0); ech.add(c); } for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .46, 6), rm); r.rotation.z = PI / 2; r.position.set(0, -.3 - i * .32, 0); ech.add(r); } ech.scale.y = .001; S.S.add(ech);
    let t = 0, fin = false; const p0 = A.g.position.clone(), pied = B(gx, gy - 1.05, h0); A.set('idle'); sfx('swing'); const gv = F.npcs.gavroche, g0 = gv?.g.position.clone(); if (gv) gv.libre = 1;
    F.upd.push(dt => { if (fin) return; t += dt * V; b.update(dt); pax(dt); const d = Math.min(1, t / 3.4), e = 1 - (1 - d) ** 3, mont = Math.max(0, t - 9.8), by = top + (1 - e) * 17 + mont * mont * .8 + Math.sin(t * 1.3) * .05, bp = B(gx, gy, 0);
      b.g.position.set(bp.x + Math.sin(t * .7) * .05, by + 2.6 * SC, bp.z); const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 40) S.fx.flame(f.x, f.y, f.z, 1.6);
      ech.position.set(bp.x, by, bp.z + .84); ech.scale.y = Math.max(.001, Math.min(1, (t - 3.0) / 1.2)); ech.rotation.z = Math.sin(t * 1.6) * .012;
      if (t > 4.3 && t < 5.1) { const k = (t - 4.3) / .8; A.set('run'); A.g.position.lerpVectors(p0, pied, k); A.g.rotation.y = Math.atan2(pied.x - p0.x, pied.z - p0.z); }
      else if (t >= 5.1) { const c = Math.min(1, (t - 5.1) / 4.4); A.set('climb'); A.g.rotation.y = PI; A.g.position.set(pied.x, mont > 0 ? by - L + 2.75 : h0 + c * 2.7, pied.z); }
      if (gv) { if (t > 5.6 && t < 6.3) { const k = (t - 5.6) / .7; gv.set('run'); gv.g.position.lerpVectors(g0, pied, k); gv.g.rotation.y = Math.atan2(pied.x - g0.x, pied.z - g0.z); } // Gavroche grimpe juste sous Hugo
        else if (t >= 6.3) { const c = Math.min(1, (t - 6.3) / 3.3); gv.set('climb'); gv.g.rotation.y = PI; gv.g.position.set(pied.x, mont > 0 ? by - L + 1.85 : h0 + c * 1.85, pied.z + .03); } }
      S.focus.copy(A.g.position); const v = A.g.position.clone(); v.y += 1.6 + Math.min(2.2, t * .3); S.look(v, innerWidth > innerHeight * .8 ? 1.25 : 1.05); });
    while (t < 12.4) await sleep(50); await fade(true, 700); fin = true; S.S.remove(b.g); S.S.remove(ech); A.set('idle'); await survol();
  }
  async function survol() {
    musicScene(mus7() ? 'ch7' : 'ciel'); $('#hud').hidden = true; F.clear(); A.g.visible = false; const ici = DEST.find(d => d[0] === G.scene) || DEST[1]; await S.plate('carte'); S.lamps([1], true); S.ease = .7; const b = new Actor(C.balloonModel()); b.g.scale.setScalar(3.4); const pax = nacelle(b, b.g.scale.x, true); S.S.add(b.g);
    const fm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { t: S.u.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float t;void main(){float a=pow(1.-u.y,1.6)*(.55+.25*sin(t*3.+u.y*9.));gl_FragColor=vec4(vec3(1.,.78,.36)*a,1.);}' });
    const om = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: S.u.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float t;void main(){float r=length(u-.5)*2.;float w=fract(t*.45);float a=smoothstep(.09,.0,abs(r-w))*(1.-w)+.35*smoothstep(1.,.0,r);gl_FragColor=vec4(vec3(1.,.8,.4)*a,1.);}' });
    const X = [], lab = []; let pos = [ici[2], ici[3] - 5], de = null, choix = null, k = 0, t = 0, ok;
    for (const d of DEST) { const z = d[4] + 5, c = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.5, 22, 14, 1, true), fm); c.position.copy(B(d[2], d[3], z + 11)); const o = new THREE.Mesh(new THREE.CircleGeometry(5.5, 32), om); o.rotation.x = -PI / 2; o.position.copy(B(d[2], d[3], z + .3)); o.renderOrder = c.renderOrder = 4; S.props.add(c, o); X.push(c, o);
      const e = el('<button class="dest"><b></b></button>', $('#ui')); e.firstChild.textContent = d[1]; if (d === ici) e.classList.add('ici'); e.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); if (choix) return; sfx('ok'); choix = d; de = pos.slice(); lab.forEach(l => l.e.classList.toggle('non', l.d !== d)); }); lab.push({ e, d, p: B(d[2], d[3], z + 9) }); }
    F.upd = [dt => { t += dt; b.update(dt); pax(dt); if (choix) { k = Math.min(1, k + dt / (window.__fast ? .3 : 3.6)); const e = k * k * (3 - 2 * k); pos = [de[0] + (choix[2] - de[0]) * e, de[1] + (choix[3] - 3 - de[1]) * e]; }
      const alt = 22 + (choix ? -9 * k * k + choix[4] * k : 0) + Math.sin(t * .8) * .35; b.g.position.copy(B(pos[0], pos[1], alt)); b.g.rotation.y = t * .1; const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 50) S.fx.flame(f.x, f.y, f.z, 1.6);
      S.look(B(-17 + (pos[0] + 17) * .25, 70 + (pos[1] - 70) * .25, 4), innerWidth > innerHeight ? .8 : .62); for (const l of lab) { const q = S.screen(l.p), mx = l.e.firstChild.offsetWidth / 2 + 8, x = Math.max(mx, Math.min(innerWidth - mx, q.x)), y = Math.max(96, Math.min(innerHeight - 40, q.y)); l.e.style.transform = `translate(${x}px,${y}px)`; } }];
    await fade(false, 900); banner('Paris vu du ciel', 'Touche un quartier pour t’y poser'); while (!choix || k < 1) await sleep(60); await sleep(250); await fade(true, 800); lab.forEach(l => l.e.remove()); S.S.remove(b.g); S.ease = 10; enVol = true; if (choix[0] === 'parvis') { await go('parvis', [4.4, -4.6]); enVol = false; A.g.visible = true; A.set('idle'); $('#hud').hidden = false; F.face(A, F.npcs.h_zephyr || A); await bloque(() => seul('Zéphyr a reposé le ballon à sa place, sur le parvis de Notre-Dame.')); return; } await go(choix[0]); enVol = false; await descente();
  }
  async function descente() { // le ballon nous dépose : on redescend l'échelle face aux barreaux, puis il repart
    F.lock++; $('#hud').hidden = true; const [hx, hy] = F.pos, h0 = F.h, SC = 2.4, L = 4.7, V = window.__fast ? 12 : 1, gx = hx, gy = hy + 1.0, top = h0 + L + .05, b = new Actor(C.balloonModel()); b.g.scale.setScalar(SC); const pax = nacelle(b, b.g.scale.x, false); S.S.add(b.g);
    const ech = new THREE.Group(), cm = new THREE.MeshStandardMaterial({ color: '#d2bd94', roughness: .85 }), rm = new THREE.MeshStandardMaterial({ color: '#8a5a30', roughness: .7 }); for (const q of [-.2, .2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, L, 6), cm); c.position.set(q, -L / 2, 0); ech.add(c); } for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .46, 6), rm); r.rotation.z = PI / 2; r.position.set(0, -.3 - i * .32, 0); ech.add(r); } S.S.add(ech);
    let t = 0, fin = false; const pied = B(gx, gy - 1.05, h0), sol = B(hx, hy, h0); A.g.visible = true; A.set('climb'); const gv = F.npcs.gavroche, gs = F.snap(hx - 1.1, hy - .6), gsol = B(gs[0], gs[1], F.height(gs[0], gs[1], h0)); if (gv) gv.libre = 1;
    F.upd.push(dt => { if (fin) return; t += dt * V; b.update(dt); pax(dt); const arr = Math.max(0, 1 - t / 2.2), mont = Math.max(0, t - 8.6), by = top + arr * arr * 9 + mont * mont * 1.1 + Math.sin(t * 1.3) * .05, bp = B(gx, gy, 0);
      b.g.position.set(bp.x, by + 2.6 * SC, bp.z); const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 40) S.fx.flame(f.x, f.y, f.z, 1.6); ech.position.set(bp.x, by, bp.z + .84); ech.scale.y = Math.max(.001, 1 - Math.max(0, t - 7.6) / 1.0); ech.rotation.z = Math.sin(t * 1.6) * .012;
      if (t < 2.2) { A.set('climb'); A.g.rotation.y = PI; A.g.position.set(pied.x, by - L + 2.75, pied.z); } else if (t < 6.6) { const c = 1 - (t - 2.2) / 4.4; A.set('climb'); A.g.rotation.y = PI; A.g.position.set(pied.x, h0 + c * 2.7, pied.z); }
      else if (t < 7.3) { const k = (t - 6.6) / .7; A.set('walk'); A.g.position.lerpVectors(pied, sol, k); A.g.rotation.y = 0; } else { A.set('idle'); A.g.position.copy(sol); A.g.rotation.y = 0; }
      if (gv) { if (t < 3.0) { gv.set('climb'); gv.g.rotation.y = PI; gv.g.position.set(pied.x, by - L + 3.65, pied.z + .03); } else if (t < 7.4) { const c = 1 - (t - 3.0) / 4.4; gv.set('climb'); gv.g.rotation.y = PI; gv.g.position.set(pied.x, h0 + c * 3.65 * (t < 3.4 ? 1 : 1), pied.z + .03); }
        else if (t < 8.1) { const k = (t - 7.4) / .7; gv.set('walk'); gv.g.position.lerpVectors(pied, gsol, k); gv.g.rotation.y = Math.atan2(gsol.x - pied.x, gsol.z - pied.z); } else { gv.set('idle'); gv.g.position.copy(gsol); gv.g.rotation.y = 0; } }
      S.focus.copy(A.g.position); const v = A.g.position.clone(); v.y += 1.4 + Math.max(0, 2 - t * .3); S.look(v, innerWidth > innerHeight * .8 ? 1.25 : 1.05); });
    while (t < 11.2) await sleep(50); fin = true; S.S.remove(b.g); S.S.remove(ech); F.place(hx, hy, h0, 0); if (gv) { gv.x = gs[0]; gv.y = gs[1]; gv.zz = gsol.y; gv.libre = 0; } $('#hud').hidden = false; F.lock--;
  }
  let enVol = false;
  // ------------------------------------------------ passages d'un lieu à l'autre : halo au sol et panneau
  const BUL = [], AJOUTS = []; const clean = () => { F.fl = []; BUL.forEach(b => b.remove()); BUL.length = 0; AJOUTS.forEach(o => { S.S.remove(o); o.geometry?.dispose(); }); AJOUTS.length = 0; };
  // un sentier de dalles claires posé au sol mène à chaque passage (ni halo ni panneau)
  const sentM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: S.u.time, sz: { value: new THREE.Vector2(1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform float t;uniform vec2 sz;
      vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
      void main(){vec2 q=(u-.5)*sz/.42;vec2 i=floor(q),f=fract(q);float a=9.,b=9.;vec2 id=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=.2+.6*h2(i+g);float d=length(g+o-f);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}
        float st=smoothstep(.07,.2,b-a);float w=abs(u.x-.5)*2.;float e=smoothstep(1.,.45,w+.35*h2(id).x)*smoothstep(0.,.3,u.y)*smoothstep(1.,.86,u.y);float r=h2(id+3.).y;
        float pas=.5+.5*sin(u.y*sz.y*2.2-t*2.2);gl_FragColor=vec4(vec3(1.,.88,.66)*(.62+.3*r)+vec3(.5,.36,.16)*pas*pas*pas,st*e*(.42+.16*r+.2*pas*pas*pas));}` });
  // une flèche dorée posée au sol devant chaque sortie, qui montre la direction à prendre (plus de sentier éclairé)
  // la flèche ouvragée (dessin doré) posée à plat au bout de chaque sortie, discrète, qui montre la direction à prendre
  const flecheT = new THREE.TextureLoader().load(FLECHE); flecheT.colorSpace = THREE.SRGBColorSpace; flecheT.anisotropy = 4;
  const flecheG = new THREE.PlaneGeometry(2.0, 2.0 * 169 / 640).rotateX(-PI / 2), flecheM = new THREE.MeshBasicMaterial({ map: flecheT, transparent: true, opacity: .95, depthWrite: false, toneMapped: false, color: '#e8d2a0' });
  // un halo orangé posé au sol, au bout de chaque sortie sans porte : on voit où l'on peut quitter le lieu
  const haloT = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 62); g.addColorStop(0, 'rgba(255,190,110,1)'); g.addColorStop(.35, 'rgba(255,140,50,.75)'); g.addColorStop(1, 'rgba(255,110,20,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const haloG = new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2);
  const fleche = (x, y, dx, dy, max = 30) => { const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
    // on avance dans la direction de la sortie jusqu'au bord de ce qui se parcourt à pied : la flèche se pose là, à l'extrémité
    let q = F.snap(x, y); if (F.gr && max >= 0) { const q0 = q; let vide = 0; for (let k = 1; k * .25 <= max; k++) { const p = [q0[0] + ux * k * .25, q0[1] + uy * k * .25]; if (F.cell(p[0], p[1])) { q = p; vide = 0; } else if (++vide > 6) break; } q = F.snap(q[0] - ux * .85, q[1] - uy * .85);
      // la caméra ne montre pas tout le terrain : on recule la flèche jusqu'à ce qu'elle soit dans l'image (au bord de l'écran, côté sortie)
      const cam = S.cam.clone(); cam.clearViewOffset(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); const vu = (a, b) => { const v = B(a, b, F.zOf(a, b) + .1).project(cam); return Math.abs(v.x) < .9 && v.y > -.9 && v.y < .84; };
      { const L = Math.hypot(q[0], 2 - q[1]) || 1, bx = -q[0] / L, by = (2 - q[1]) / L; for (let k = 0; k < 80 && !vu(q[0], q[1]); k++) q = [q[0] + bx * .25, q[1] + by * .25]; } q = F.snap(q[0], q[1]); }
    const z = F.gr ? F.zOf(q[0], q[1]) : 0, mat = new THREE.MeshBasicMaterial({ map: haloT, transparent: true, opacity: .9, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }), m = new THREE.Mesh(haloG, mat); (F.fl ||= []).push([q[0], q[1], ux, uy]); m.scale.set(2.4, 1, 3.8); m.rotation.y = Math.atan2(uy, ux); m.renderOrder = -1; S.props.add(m); const ph = R() * 6;
    m.position.copy(B(q[0] + ux * .3, q[1] + uy * .3, z + .04)); F.upd.push(() => { mat.opacity = .65 + .3 * Math.sin(S.u.time.value * 2.0 + ph); mat.color.setScalar(S.u.grain.value ? 1 : .42); /* image de cinéma : halo dosé pour garder sa taille d'avant */ }); };
  // une lueur orange posée au sol devant chaque porte où l'on peut entrer (elle n'apparaît que quand la porte est ouverte au joueur)
  const lueursPortes = () => { for (const t of F.things) { if (!/^(Entrer|Monter aux|Descendre)/.test(t.label || '') || t.a) continue; const z = F.gr ? F.zOf(t.x, t.y) : 0, mat = new THREE.MeshBasicMaterial({ map: haloT, transparent: true, opacity: .7, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }), m = new THREE.Mesh(haloG, mat); m.scale.set(1.9, 1, 1.9); m.renderOrder = -1; m.position.copy(B(t.x, t.y, z + .04)); S.props.add(m); const ph = R() * 6;
      F.upd.push(() => { const on = !t.when || t.when(); m.visible = on && F.things.includes(t); mat.opacity = .5 + .25 * Math.sin(S.u.time.value * 2.0 + ph); mat.color.setScalar(S.u.grain.value ? 1 : .42); }); } };
  const sentier = () => { };
  const y0 = () => F.gr.y0, xs = (a, b) => { let m = 0, n = 0; const g = F.gr; for (let i = 0; i < g.nx; i++) { const x = g.x0 + (i + .5) * g.q; if (x > a && x < b && (g.a[2 * g.nx + i] || g.a[3 * g.nx + i])) { m += x; n++; } } return n ? m / n : (Math.max(a, -6) + Math.min(b, 6)) / 2; };
  // une sortie = une tache orange : on part en marchant dessus, pas avant, pas après
  // les sorties dont la place est fixée à la main : le calcul automatique les posait devant une vitrine, sur l'eau ou sous un arbre
  // règle : une sortie à gauche, une à droite, une en bas au centre, toujours sur un sol dégagé ; en plus, seulement les vrais passages du décor (arche, escalier, rue qui s'enfonce)
  // et les côtés se répondent : on sort à droite, on arrive par la gauche ; on sort en bas, on arrive par le haut. Hugo garde ainsi le sens de sa marche d'un quartier à l'autre
  const TACHES = { 'butte>lepic': [0, -4.4, 0, -1], 'lepic>pigalle': [12.6, 1.2, 1, 0], 'lepic>tertre': [-12.4, 1.2, -1, 0], 'tertre>lepic': [12.8, -3.9, 1, 0], 'tertre>butte': [0, -5.0, 0, -1], 'sacre>tertre': [0, -3.2, 0, -1],
    'pigalle>avenue': [13, -1.4, 1, 0], 'pigalle>lepic': [-13, -1.4, -1, 0], 'avenue>louvre': [12, -1, 1, 0], 'louvre>rivoli': [0, -8.8, 0, -1], 'arc>rivoli': [10.8, -6.2, 1, 0], 'pont>berges': [8.9, -3, 0, -1], 'berges>pont': [-9.7, -1.9, -1, 0],
    'opera>gare_n_f': [12.4, -6, 1, 0], 'gare_n_f>opera': [-12, -6.6, -1, 0], 'gare_n>gare_n_f': [0, -12, 0, -1], 'gare_sl>gare_sl_f': [0, -12, 0, -1], 'gare_sl_f>champ': [-17, 2.6, -1, 0], 'salpe_f>parvis': [-19.5, -5, -1, 0], 'lachaise>vosges': [-10.6, -8.8, -1, 0] };
  const sortie = (test, to, ch, fl) => { const e = { test, to: to[0], at: to[1], fn: () => go(...to) }; F.exits.push(e); const n0 = (F.fl ||= []).length;
    const TA = TACHES[G.scene + '>' + to[0]]; if (TA) fleche(...TA, -1); else if (fl) fleche(...fl); else if (ch) { const [x0, y0, x1, y1] = ch; fleche(x0 + (x1 - x0) * .45, y0 + (y1 - y0) * .45, x1 - x0, y1 - y0); }
    const mk = F.fl[n0]; if (mk) { e.mk = mk; e.test = (x, y) => Math.hypot(x - mk[0], y - mk[1]) < 1.05; } };
  // on ne quitte un lieu qu'au tout bout de ce qu'on peut parcourir à pied, dans la direction de la sortie
  const auBout = (x, y, dx, dy) => { const g = F.gr; if (!g) return true; for (let k = 1; k < 200; k++) { const xx = x + dx * k * g.q, yy = y + dy * k * g.q; if (xx < g.x0 || yy < g.y0 || xx > g.x0 + g.nx * g.q || yy > g.y0 + g.ny * g.q) return true; if (F.cell(xx, yy) && k > 2) return false; } return true; };
  const bord = (s, to, txt, y = -1, bande = 99) => sortie((x, yy) => s * x > 6 && Math.abs(yy - y) < bande && auBout(x, yy, s, 0), to, null, [s * 5.3, y, s, 0]);
  // sortie par le bord gauche (s = -1) ou droit (s = 1), dans une bande autour de la rangée yb
  const cote = (s, to, txt, yb, h = 2.4) => sortie((x, y) => s * x > 4 && Math.abs(y - yb) < h && auBout(x, y, s, 0), to, null, [s * 6, yb + 1.6, s, 0]);
  const bas = (to, txt, a = -99, b = 99) => { const cx = xs(a, b), w = Math.min(2.2, (b - a) / 2); sortie((x, y) => x > a && x < b && Math.abs(x - cx) < w && (y < y0() + .75 || y < y0() + 2.6 && auBout(x, y, 0, -1)), to, null, [cx, y0() + 3.0, 0, -1]); };
  const fond = (x0, yE, to, txt, w = 1.9, z = 0) => sortie((x, y) => Math.abs(x - x0) < w && y > yE - 3.4 && auBout(x, y, 0, 1), to, null, [x0, yE - 4.4, 0, 1, 5.6]);
  const G_ = ['g', -1], D_ = ['d', -1], BAS = x => [x, 'b'];
  // rangée (y) des sorties gauche/droite des places agrandies : en bas de l'image, là où le sol est dégagé
  const YB = { opera: -5.5, quais: -9.5, louvre: -9.5, arc: -9, tertre: -5.5, parvis: -8.5, vosges: -9.5 };
  const nuit = motes([.7, .7, 1], 2), soir = leavesFx(motes([1, .6, .35], 1.5));

  // ---- l'argent : les francs gagnés par les petites affaires et les bonnes réponses
  const PRIX_BALLON = 4, payer = (n, why) => { G.francs -= n; save(); sfx('pieces'); toast(`<b>−${n} francs</b> ${why} · ${G.francs} F dans la bourse`); };
  const gagne = (n, why) => { garde(G); G.francs += n; save(); sfx('pieces'); toast(`<b>+${n} francs</b> ${why} · ${G.francs} F dans la bourse`); piecesVol(n); };
  // la pièce d'un franc apparaît en grand, avec le gain, puis file dans la bourse
  const piecesVol = n => { const o = el(`<div class="gainp"><img src="${IMG_PIECE}" alt=""><b>+${n} F</b></div>`, $('#ui')); setTimeout(() => { const r = $('#bourse').getBoundingClientRect(), im = o.querySelector('img'), q = im.getBoundingClientRect(); o.classList.add('range'); im.style.transform = `translate(${r.left + r.height * .55 - (q.left + q.width / 2)}px, ${r.top + r.height / 2 - (q.top + q.height / 2)}px) scale(${r.height * .5 / q.width})`; }, 1100); setTimeout(() => { o.remove(); $('#bourse').classList.add('gagne'); setTimeout(() => $('#bourse').classList.remove('gagne'), 900); }, 1750); };
  // ---- la garde-robe : enfiler la tenue choisie (Hugo et Gavroche)
  const porter = () => { garde(G); C.setTenue(G.tenue.h, G.tenue.g); A.reskin(C.aurele()); A.arm = false; const g = F.npcs.gavroche; if (g) g.reskin(C.acolyte()); save(); };
  // ---- les petites affaires de quartier : des missions de policier, données par les habitants bavards
  // id : [espèce du demandeur, titre, demande, rappel, cible { lieu, x, y, type, nom }, trouvé (Gavroche), remerciement, francs]
  const AFF = [
    ['chat', 'ecureuil', 'Retrouver Caramel, le chaton de Noisette', ['Inspecteur, c’est terrible ! Mon chaton Caramel s’est sauvé. Un petit roux, avec un collier bleu et un grelot.', 'Il adore regarder les bateaux depuis les bancs du pont. Vous voulez bien le chercher ?'], 'Caramel adore les bancs du pont, au-dessus de la Seine. Un petit roux, collier bleu !', { lieu: 'pont', x: 4.2, y: 1.6, type: 'chat', nom: 'Caramel' }, 'Le voilà ! Un petit roux au collier bleu… Viens, Caramel, on te ramène à la maison.', 'Caramel ! Mon petit Caramel ! Merci, Inspecteur, vous êtes le meilleur policier de Paris.', 25],
    ['lettres', 'canard', 'La liasse de lettres de Monsieur Colvert', ['Coin ! Catastrophe, Inspecteur : j’ai perdu toute une liasse de lettres en traversant la place de l’Opéra.', 'Si elles ne partent pas ce soir, on va me plumer au bureau de poste !'], 'Ma liasse de lettres doit être sur la place, devant l’Opéra.', { lieu: 'opera', x: 2.0, y: -2.2, type: 'objet', nom: 'Liasse de lettres' }, 'Une liasse de lettres, ficelée, avec des timbres tout neufs. Celles de Monsieur Colvert !', 'Mes lettres ! Toutes là, pas une de mouillée. Vous m’avez sauvé les plumes, Inspecteur.', 15],
    ['addition', 'hamster', 'Le client qui est parti sans payer', ['Inspecteur, un client est parti sans payer son chocolat chaud ! Un renard en tablier de cuir.', 'Il a filé vers Pigalle. Vous pourriez lui rappeler ses bonnes manières ?'], 'Le renard sans-le-sou est parti vers Pigalle. Un renard en tablier de cuir !', { lieu: 'pigalle', x: -3.2, y: 1.4, type: 'pnj', nom: 'Le renard distrait', kind: 'horloger', dit: ['Le chocolat du Café du Grand Bal ? Oh là là, j’ai complètement oublié de payer !', 'Tenez, Inspecteur, rendez-lui ces trois sous, avec mes excuses. Je suis tête en l’air, pas voleur !'] }, 'Les trois sous du renard. Grignotin va être content.', 'Mes trois sous ! Et avec des excuses en plus. Vous êtes un vrai gentleman, Inspecteur.', 20],
    ['diapason', 'coq', 'Le diapason de Chantecler', ['Cocorico… enfin, cocori-quoi ! J’ai perdu mon diapason d’argent sur la place du Tertre, en chantant pour les peintres.', 'Sans lui, je chante faux ! Retrouvez-le, je vous en supplie.'], 'Mon diapason d’argent est sur la place du Tertre, au milieu des peintres.', { lieu: 'tertre', x: 1.4, y: -1.2, type: 'objet', nom: 'Diapason d’argent' }, 'Un petit diapason d’argent. Il fait « la », et Chantecler fera « do » de joie.', 'Mon diapason ! Écoutez : laaaa. Parfait ! Merci, Inspecteur.', 15],
    ['chandelier', 'vieilledame', 'Le chandelier volé de Notre-Dame', ['Inspecteur, un petit chandelier de cuivre a disparu de la cathédrale. On a vu un voleur filer vers les quais.', 'Il l’a peut-être laissé tomber près des bouquinistes, en courant.'], 'Le voleur a filé vers les quais, du côté des bouquinistes.', { lieu: 'quais', x: -5.6, y: -2.6, type: 'objet', nom: 'Chandelier de cuivre' }, 'Un chandelier de cuivre, abandonné derrière une caisse. Le voleur l’a lâché en courant !', 'Le chandelier ! Dieu vous bénisse, Inspecteur. Je vais vite le remettre à sa place.', 20],
    ['lorgnon', 'oie', 'Le lorgnon de Madame Plume', ['Inspecteur ! J’ai perdu mon lorgnon en me promenant autour de l’Arc de Triomphe. Sans lui, je confonds les pigeons et les chapeaux !'], 'Mon lorgnon est tombé quelque part autour de l’Arc de Triomphe.', { lieu: 'arc', x: 2.4, y: -2.8, type: 'objet', nom: 'Lorgnon doré' }, 'Un lorgnon doré, au bout d’un ruban. Madame Plume va enfin y voir clair.', 'Mon lorgnon ! Ah, voilà enfin votre visage. Vous êtes bien plus beau que je ne croyais, Inspecteur.', 15],
    ['pli', 'tortue', 'Le pli de Monsieur Lentin', ['Inspecteur… je dois porter ce pli au Professeur Ramure, au Champ-de-Mars. À mon allure… j’y serai l’an prochain.', 'Vous voulez bien le porter pour moi ?'], 'Le pli est pour le Professeur Ramure, au Champ-de-Mars. Moi, je ne bouge pas.', { lieu: 'champ', type: 'remise', qui: 'cerf', dit: ['Un pli de Monsieur Lentin ? Il a mis combien de temps à l’écrire, celui-là ? Merci, Inspecteur.'] }, null, 'Le pli… est arrivé ? Déjà ? Vous êtes… plus rapide… que l’éclair.', 15],
    ['pipe', 'vieillard', 'La pipe de Père Fernand', ['Mon garçon, j’ai égaré ma vieille pipe en descendant la rue Lepic. Cinquante ans qu’elle me tient compagnie…'], 'Ma pipe doit être quelque part dans la rue Lepic.', { lieu: 'lepic', x: -2.0, y: -2.2, type: 'objet', nom: 'Pipe de bruyère' }, 'Une vieille pipe de bruyère, toute usée. Celle de Père Fernand, sûrement.', 'Ma pipe ! Tu es un brave petit, toi. Tiens, pour ta peine.', 15],
    ['rame', 'loutre', 'La rame de Lili', ['Inspecteur ! Ma rame est partie au fil de l’eau pendant que je discutais. Le courant l’a emportée vers les berges, là où pêchent les pêcheurs.', 'En barque ou à pied, si vous la trouvez…'], 'Ma rame est partie vers les berges basses, là où il y a les pêcheurs.', { lieu: 'berges', x: 3.0, y: 2.2, type: 'objet', nom: 'Rame de Lili' }, 'Une rame, échouée contre la berge. Celle de Lili !', 'Ma rame ! Merci, Inspecteur. Sans elle, je tournais en rond sur la Seine.', 20],
    ['parapluie', 'taupe', 'Le parapluie de Madame Taupinette', ['Inspecteur ? C’est vous ? J’ai oublié mon parapluie… je ne sais plus où. Je crois que je me suis assise sur un banc, dans la cour du Louvre.'], 'Mon parapluie doit être près d’un banc, dans la cour du Louvre.', { lieu: 'louvre', x: -3.4, y: -4.6, type: 'objet', nom: 'Parapluie noir' }, 'Un parapluie noir, oublié contre un banc. Celui de Madame Taupinette !', 'Mon parapluie ! Enfin… je crois. Il a la bonne odeur. Merci, Inspecteur !', 15],
  ];
  const AFFK = Object.fromEntries(AFF.map(a => [a[1], a]));
  const etat = id => (G.aff ||= {})[id] || 0;
  async function affaire(a, k, c, m, st) {
    const f = AFFK[k]; if (!f) return false; const [id, , titre, dem, rap, , , merci, prix] = f, e = etat(id);
    if (e === 3) return false;
    if (e === 0) { if (!st.vu) { st.vu = 1; await m(c.bonjour); } for (const l of dem) await m(l, 'sad'); const i = await choose('Que répond Hugo ?', ['Comptez sur moi !', 'Pas maintenant, désolé.']);
      if (i !== 0) { await m('Tant pis… Si vous changez d’avis, je suis là.', 'sad'); return true; } G.aff[id] = 1; save(); await hu('Comptez sur moi. La police de Paris s’en occupe !', 'solo', 'smile'); toast(`<b>Petite affaire</b> ${titre}`); return true; }
    if (e === 1) { await m(rap); return true; }
    await m(merci); G.aff[id] = 3; if (id === 'chat') caramelRentre(); gagne(prix, titre); return true;
  }
  // ce qu'on trouve sur place : objet qui brille, renard distrait, chaton, ou pli à remettre
  let caramel = null;
  const caramelSuit = () => { const [hx, hy] = F.pos, r = A.g.rotation.y, p = F.snap(hx - Math.sin(r) * 1.2 + .5, hy + Math.cos(r) * 1.2); caramel = F.npc('caramel', 'minou', p[0], p[1], { solid: 0 }); caramel.libre = 1;
    F.upd.push(dt => { if (!caramel || !caramel.g.parent) return; const [hx, hy] = F.pos, dx = hx - caramel.x, dy = hy - caramel.y, d = Math.hypot(dx, dy); if (d > 1.1) { const v = Math.min(d - 1.0, dt * (d > 3 ? 5 : 3.2)), nx = caramel.x + dx / d * v, ny = caramel.y + dy / d * v; caramel.x = nx; caramel.y = ny; caramel.g.position.copy(B(nx, ny, F.height(nx, ny, F.h))); caramel.g.rotation.y = Math.atan2(dx, -dy); } caramel.update(dt); }); };
  const caramelRentre = () => { if (caramel) { S.actors.remove(caramel.g); for (const k in F.npcs) if (F.npcs[k] === caramel) delete F.npcs[k]; caramel = null; } };
  function petitesAffaires(id) {
    caramel = null; if (etat('chat') === 2) caramelSuit();
    for (const [aid, , titre, , , cb, trouve] of AFF) { if (etat(aid) !== 1 || cb.lieu !== id) continue;
      if (cb.type === 'objet') brille(cb.x, cb.y, 'Ramasser', async () => { G.aff[aid] = 2; save(); toast(`<b>${cb.nom}</b> rangé dans la sacoche`); await gtrouve(trouve); }, () => etat(aid) === 1);
      else if (cb.type === 'chat') { const p = F.snap(cb.x, cb.y), k = pnj('caramel0', 'minou', p[0], p[1], 'Caramel', async a => { await bloque(async () => { await say('Caramel', 'Miaou ?', { actor: a, mood: 'smile' }); await gtrouve(trouve); }); S.actors.remove(a.g); delete F.npcs.h_caramel0; F.things = F.things.filter(t => t.a !== a); G.aff[aid] = 2; save(); caramelSuit(); }, { ry: PI }); k.solid = 0; }
      else if (cb.type === 'pnj') { const p = F.snap(cb.x, cb.y); pnj('aff_' + aid, cb.kind, p[0], p[1], cb.nom, async a => { await bloque(async () => { for (const l of cb.dit) await say(cb.nom, l, { actor: a, mood: 'sad', face: cb.kind }); await gtrouve(trouve); }); G.aff[aid] = 2; save(); }, { ry: PI }); } }
  }
  // la remise du pli au Professeur Ramure
  const remise = async (k, m) => { for (const [aid, , , , , cb] of AFF) if (cb.type === 'remise' && cb.qui === k && etat(aid) === 1) { await hu('Un pli pour vous, de la part de Monsieur Lentin.', 'solo'); for (const l of cb.dit) await m(l); G.aff[aid] = 2; save(); return true; } return false; };
  // ---- les boutiques du Marais
  const boutique = id => { const S_ = SHOPS[id], P = S.m.pts; F.thing(...F.snap(...S.m.exits.marais.slice(0, 2)), 1.5, 'Sortir', () => go('marais', [S.m.pts && { tailleur: -11.6, aventure: -2.6, cire: 6.8 }[id], 4.6]));
    const v = P.vendeur || [-4.4, 1.3]; pnj('vendeur', S_.kind, v[0], v[1], S_.vendeur, async a => { const m = (x, md = 'smile') => say(S_.vendeur, x, { actor: a, mood: md, face: S_.kind }); garde(G); const vu = (G.vuS ||= {})[id];
      await bloque(async () => { await m(vu ? 'Re-bonjour, Inspecteur ! Voyons ce qui vous ferait plaisir.' : S_.bonjour); G.vuS[id] = 1; });
      F.lock++; const k = await magasin(id, G, () => save()); F.lock--; if (k) { porter(); await bloque(() => m('Ça vous va à merveille ! Et à votre chat aussi.')); } }, { ry: PI }); };
  // ---- la traversée du soir sur la Seine, en barque : on rame soi-même, des quais jusqu'aux berges des pêcheurs (et retour)
  let enBarque = false;
  async function traversee(sens) { enBarque = true;
    await fade(true); $('#hud').hidden = true; clean(); F.clear(); A.g.visible = false; await S.plate('seine'); S.lamps([1], true); S.ease = 3;
    const bq = new Actor(C.barque()); bq.g.scale.setScalar(1.6); const h = dessine(new Actor(C.aurele()), 'aurele', bq), g = dessine(new Actor(C.acolyte()), 'acolyte', bq); h.sit = true; g.sit = .12; bq.g.add(h.g); bq.g.add(g.g); S.S.add(bq.g);
    h.g.position.set(sens > 0 ? -1.0 : -.85, .3, sens > 0 ? .5 : -.25); h.g.rotation.y = PI / 2; g.g.position.set(.95, .3, .22 * sens); g.g.rotation.y = -PI / 2; h.rig.pose = { armL: [-1.1, 0, .25], armR: [-1.1, 0, -.25], foreL: [-.6, 0, 0], foreR: [-.6, 0, 0] };
    const rame = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 2.6, 6), new THREE.MeshStandardMaterial({ color: '#8a5a30', roughness: .7 })); rame.rotation.x = PI / 2; rame.position.set(-.7, .72, .25 * sens); bq.g.add(rame);
    // d'autres barques remontent la Seine avec leurs promeneurs, sur d'autres files
    const flot = [[11.6, 1, 1.2, -18], [13.6, 1, 1.7, 10], [10.0, -1, 1.6, 26], [12.8, -1, 1.2, -32]].map(([y, d, v, x], i) => { const o = new Actor(C.barque()); o.g.scale.setScalar(1.35); const pp = []; for (let k = 0; k < 0 * (i % 2 ? 1 : 2); k++) { /* passagers retirés en attendant leurs images */ C.graine(GPASS++); const q = new Actor(C.passant()); q.sit = true; q.g.position.set(k ? .95 : -.85, .3, .42 * d); q.g.rotation.y = (k ? -1 : 1) * PI / 2; o.g.add(q.g); pp.push(q); } o.g.rotation.y = d > 0 ? 0 : PI; S.S.add(o.g); return { o, pp, y, d, v, x }; });
    const X0 = sens > 0 ? -14.5 : 14.5, X1 = -X0, YW = -.85, P = S.m.pts; let x = X0, y = 3.8, vx = 0, t = 0, fini = false, tr = 0;
    // le ponton d'arrivée, au bout de la traversée : planches, pieux, lanterne et pancarte ; on accoste le long, côté eau
    const XD = sens > 0 ? 14 : -15, pon = new THREE.Group(), bois = new THREE.MeshStandardMaterial({ color: '#7a5232', roughness: .8 }), sombre = new THREE.MeshStandardMaterial({ color: '#3e2a1a', roughness: .9 });
    const pb = (sx, sy, sz, gx, gy, gz, m = bois) => { const o = new THREE.Mesh(new THREE.BoxGeometry(sx, sz, sy), m); o.position.copy(B(gx, gy, gz)); pon.add(o); return o; };
    for (let k = 0; k < 13; k++) pb(1.9, .42, .08, XD, -3.1 + k * .47, -.42);
    for (const dx of [-.85, .85]) for (const gy of [-2.6, -.2, 2.3]) pb(.16, .16, 1.3, XD + dx, gy, -.95, sombre);
    for (const dx of [-.9, .9]) pb(.08, 5.6, .08, XD + dx, -.3, -.05);
    for (const dx of [-.9, .9]) for (const gy of [-2.8, -.3, 2.2]) pb(.08, .08, .5, XD + dx, gy, -.2);
    pb(.12, .12, 1.9, XD + .75, 2.45, .45, sombre); const lan = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 10), new THREE.MeshStandardMaterial({ color: '#ffd080', emissive: '#ffb050', emissiveIntensity: 2.6 })); lan.position.copy(B(XD + .75, 2.45, 1.45)); pon.add(lan);
    const pl = new THREE.PointLight('#ffb860', 6, 7); pl.position.copy(lan.position); pon.add(pl);
    pb(.9, .06, .5, XD + .75, 2.45, .95); S.S.add(pon);
    const quai = sens > 0 ? 'Berges des pêcheurs' : 'Quais des bouquinistes', bt = el(`<button class="accoster" hidden>Accoster<small>${quai}</small></button>`, document.body);
    const accoster = () => { if (fini) return; fini = true; bt.remove(); sfx('pas'); };
    bt.onclick = accoster;
    const pays = () => innerWidth > innerHeight;
    F.lock = 0; F.input.x = F.input.y = 0;
    F.upd = [dt => { t += dt; const ix = window.__auto ? sens : F.input.x, iy = window.__auto ? 0 : F.input.y; const cible = Math.max(-.4, ix * sens) * 3.4 * sens; vx += (cible - vx) * Math.min(1, dt * 1.6); if (Math.abs(ix) < .1) vx *= Math.exp(-dt * .5); vx += sens * .35 * dt * (Math.abs(vx) < .5 ? 1 : 0);
      x += vx * dt; x = sens > 0 ? Math.min(x, XD - 2.95) : Math.max(x, XD + 2.95); if (x * sens < X0 * sens) { x = X0; vx = Math.max(0, vx * sens) * sens; } y = Math.max(.9, Math.min(8.2, y + iy * dt * 2.2));
      // près du ponton, côté quai : le bouton « Accoster » apparaît
      const pres = Math.abs(x - (XD - 2.95 * sens)) < 1.8 && y < 5.6; bt.hidden = !pres || fini; if (pres && !fini && window.__auto && !window.__noDock) accoster(); if (pres && y > 1.6 && Math.abs(iy) < .1) y += (1.6 - y) * Math.min(1, dt * 1.5); const sw = Math.sin(t * 1.4) * .04; bq.g.position.copy(B(x, y, YW + sw)); bq.g.rotation.y = (sens > 0 ? 0 : PI) + iy * .3 * sens; bq.g.rotation.z = Math.sin(t * 1.1) * .03;
      rame.rotation.z = Math.sin(t * 3.2) * Math.min(1, Math.abs(vx) / 2) * .5; h.rig.pose.armL[0] = h.rig.pose.armR[0] = -1.1 + Math.sin(t * 3.2) * .35 * Math.min(1, Math.abs(vx) / 2); bq.update(dt); h.update(dt); g.update(dt);
      if ((tr += dt) > .12 && Math.abs(vx) > .4) { tr = 0; const v = bq.g.position; S.fx.emit({ x: v.x - Math.sign(vx) * 1.3, y: v.y + .12, z: v.z + (R() - .5) * .3, vx: -Math.sign(vx) * .2, vy: .02, vz: 0, l: 1.6, s: .16, s1: .55, c: [.78, .84, 1], a: .22 }); }
      for (const f of flot) { f.x += f.d * f.v * dt; if (f.x > 42) f.x = -42; if (f.x < -42) f.x = 42; f.o.g.position.copy(B(f.x, f.y, YW + Math.sin(t * 1.2 + f.y) * .04)); f.o.update(dt); f.pp.forEach(q => q.update(dt)); }
      // vue large sur Paris : tout le décor en paysage ; en portrait, le cadre suit la barque
      const c = bq.g.position.clone(); c.y += 2.4; S.look(c, 1); }];
    F.upd[0](0); S.view = { ...S.want }; await fade(false, 1000); banner('La Seine au crépuscule', (sens > 0 ? 'Glisse vers la droite pour ramer' : 'Glisse vers la gauche pour ramer') + ', puis accoste au ponton'); musicScene(mus7() ? 'ch7' : 'ciel');
    const MOTS = sens > 0 ? ['Quelle vue, Inspecteur… Paris s’allume rien que pour nous.', 'Regardez les reflets des réverbères sur l’eau !', 'Attention au pont… baissez la tête !', 'Les pêcheurs ne sont plus très loin.'] : ['On rentre aux quais ? Ramez doucement, je profite du paysage.', 'Le soir, la Seine est encore plus belle.', 'Je sens déjà l’odeur des bouquins des quais.']; MOTS.forEach((m, i) => sleep(3500 + i * 7000).then(() => { if (!fini) crie(g, m, 4.5); }));
    while (!fini) await sleep(100); bt.remove(); enBarque = false; BUL.forEach(e => e.remove()); await fade(true, 900); F.upd = []; S.S.remove(bq.g); S.S.remove(pon); flot.forEach(f => S.S.remove(f.o.g)); F.lock = 1; A.g.visible = true; S.ease = 10; $('#hud').hidden = false;
    if (sens > 0) await go('berges', [-7.4, 2.0]); else await go('quais', [QB[0] - 1.6, QB[1] - 3.0]);
  }
  // les habitants bavards : une anecdote ou une question sur le vieux Paris à chaque visite
  async function causerie(a, k) { const c = CAUSE[k], st = ((G.cause ||= {})[k] ||= { n: 0, vu: 0 }), m = (x, md = 'smile') => say(c.nom, x, { actor: a, mood: md, face: k });
    const L = []; for (let i = 0; i < Math.max(c.a.length, c.q.length); i++) { if (c.a[i]) L.push(['a', c.a[i]]); if (c.q[i]) L.push(['q', c.q[i]]); }
    if (await remise(k, m)) return; if (await affaire(a, k, c, m, st)) return;
    if (!st.vu) { st.vu = 1; await m(c.bonjour); } else if (st.n >= L.length) { st.n = 0; await m('Je vous ai raconté tout ce que je sais ! Mais une bonne histoire, ça se réécoute.'); } else await m(['Ah, vous revoilà, Inspecteur !', 'Encore une petite histoire ?', 'Tiens, écoutez ça.', 'Vous aimez le vieux Paris, vous !'][st.n % 4]);
    const [t, v] = L[st.n++ % L.length]; save();
    if (t === 'a') return m(v);
    const [q, rep, ex] = v, o = rep.map((r, i) => [r, i]).sort(() => R() - .5); await m(q);
    const i = await choose('Que répond Hugo ?', o.map(x => x[0])); if (o[i] && o[i][1] === 0) { await m('Bravo, Inspecteur ! ' + ex); if (!(st.ok ||= []).includes(q)) { st.ok.push(q); gagne(2, 'Bonne réponse'); } } else await m('Pas tout à fait ! ' + ex, 'sad'); }
  const dit = (nom, kind, x, y, t, o = {}) => { const a = F.npc('m_' + nom, kind, x, y, { ry: o.vers ? Math.atan2(o.vers[0] - x, -(o.vers[1] - y)) : Math.atan2(-x, y + 4), solid: o.assis ? .3 : .38, talk: a => ENQ[nom] ? ENQ[nom](a, t, kind) : CAUSE[kind] && CAUSE[kind].nom === nom ? causerie(a, kind) : say(o.nom || nom, t, { actor: a, mood: 'smile', face: kind }) }); a.arm = false; a.sit = o.assis === 1 ? true : o.assis || false; if (o.r) F.things[F.things.length - 1].r = o.r; aMission(a, nom, kind); return a; };
  // les habitants : [lieu] -> [nom, modèle, x, y, réplique]
  // figurants retirés en attendant leurs images (à remettre quand Germain enverra leurs planches)
  const PAS_REFAITS = new Set(['Madame Violette', 'Un étudiant', 'Une nourrice', 'Le maître d’hôtel']); /* ceux-là n'ont pas encore leur propre image (sinon ils seraient les sosies d'autres personnages) */
  const GENS = {
    quais: [['Lili', 'loutre', -4.0, 1.6, ''], ['Agent Gavroche', 'acolyte', 1.7, 3.5, 'La tour de Monsieur Eiffel, c’est au Champ-de-Mars. Le plus court : le métro de la rue de Rivoli. Et si vous doutez du chemin, votre plan est dans la sacoche !', { fixe: 1, vers: [3.6, 1.2] }]],
    gare_sl_f: [['Monsieur Valise', 'castor', -4.6, -3.0, 'J’arrive du Havre avec trois malles. Trois ! Et pas un porteur en vue.'], ['Madame Plume', 'oie', 5.2, -7.4, 'La gare Montparnasse, c’est la porte de la Bretagne. Monsieur Monet vient même y peindre la vapeur !']],
    gare_sl: [['Madame Violette', 'herboriste', -8.4, -2.75, 'Des violettes, des roses, des œillets pour la boutonnière ! Un voyage sans fleurs, c’est un voyage triste.'], ['Gaston le porteur', 'bouc', 2.6, -1.2, 'Une malle à porter ? Deux sous le bagage, Inspecteur. On ne fait pas mieux dans tout Paris.'], ['Une voyageuse', 'oie', -4.2, -8.2, 'Mon train part dans dix minutes et je ne trouve plus mon billet… Ah ! Dans mon gant.'], ['Un étudiant', 'erudit', 5.4, -8.6, 'Je rentre à Rouen pour les vacances. La grande horloge ne se trompe jamais : c’est l’heure des trains qui fait l’heure de Paris.']],
    gare_n_f: [['Monsieur Gaufrette', 'canard', 4.4, -3.4, 'Le Nord-Express ! On dit qu’il va jusqu’à Saint-Pétersbourg. Moi, je vais seulement jusqu’à Lille.'], ['Une nourrice', 'laitiere', -4.8, -7.2, 'Quelle façade, hein ? Toutes ces statues, ce sont les villes du Nord. Paris est tout en haut.']],
    gare_n: [['Mademoiselle Capucine', 'fille', 9.0, -3.55, 'Des tulipes de Hollande, arrivées ce matin par le train ! Elles sentent encore le voyage.'], ['Le maître d’hôtel', 'notable', -13.2, -5.0, 'Le buffet de la gare du Nord sert le meilleur pot-au-feu de Paris. Pour les voyageurs pressés, ça se mange en dix minutes.'], ['Un voyageur anglais', 'bouc', 4.6, -8.4, 'Very nice, this station! Euh… Très jolie, la gare. Calais, c’est quelle voie ?']],
    quai_sl_2: [['Une voyageuse', 'vieilledame', 36.5 - 5, -2.4, 'Voiture 2, voiture 2… Ma vue n’est plus ce qu’elle était. Ah, la plaque émaillée, la voilà !']],
    quai_sl_3: [['Un porteur', 'castor', 62 + 3, -2.0, 'Le fourgon, c’est pour les bagages et les colis. Pas pour les passagers, Inspecteur !']],
    quai_n_2: [['Un voyageur', 'blaireau', 36.5 + 4, -2.2, 'Je cherche la voiture 3. On ne s’y retrouve pas, avec toute cette vapeur !']],
    quai_n_3: [['Le chef de train', 'cure', 62 - 4, -2.0, 'Le train part à l’heure, Inspecteur. Toujours à l’heure. C’est une question d’honneur.']],
    lachaise: [['Ratichon', 'gardien', -1.2, -3.2, 'Je garde les allées et j’allume les veilleuses. Marche doucement, ici on dort.']],
    rivoli: [['Madame Taupinette', 'taupe', 0.8, 3.2, ''], ['Sergent Médor', 'agent', 4.6, -1.6, 'Circulez ! … Non, je plaisante. Bonne promenade, petit.']],
    louvre: [['Monsieur Grisard', 'blaireau', 3.6, -2.4, ''], ['Noisette', 'ecureuil', -3.6, -2.2, 'Ma boussole indique toujours la pyramide. Bizarre, non ?']],
    avenue: [['Inspecteur Truffe', 'detective', -13.8, 4.7, 'Un café bien serré, et l’affaire de la statue s’éclaircit toute seule.', { assis: 1, vers: [-13.2, 4.6], brut: 1 }], ['Monsieur Colvert', 'canard', -10.65, 4.4, 'Message urgent pour l’avenue ! … Zut, c’est ici. Alors, un café.', { assis: 1, vers: [-11.2, 4.6], brut: 1 }]],
    cafe: [['Mamie Cadence', 'mamie', 5.06, -4.9, 'Dans ce coffret, il y a le tic-tac de toute une vie, mon petit. Et dans ma tasse, un nuage de lait.', { assis: 1, brut: 1, vers: [4.4, -4.9] }],
      // les habitués du café, placés comme dans la cinématique de Germain
      ['Maître Blairot', 'blaireau', -7.0, 3.85, 'Derrière ce zinc, j’en ai entendu, des secrets. Mais un bon patron ne répète rien… ou presque.', { brut: 1, vers: [-7.0, 0] }],
      ['Colonel Cocorico', 'coq', -4.8, 1.25, 'Garde-à-vous, jeune homme ! Ah, pardon. L’habitude du régiment.', { brut: 1, vers: [-4.8, 3] }],
      ['Père Anatole', 'vieillard', -1.75, .3, 'Quarante ans qu’on se serre la main ici, Barnabé et moi. Tous les soirs à la même heure !', { brut: 1, vers: [-.75, .3] }],
      ['Père Barnabé', 'vieillard', -.75, .3, 'Et tous les soirs, c’est lui qui oublie de payer sa tournée.', { brut: 1, vers: [-1.75, .3] }],
      ['Mirabelle', 'ecureuil', -3.2, -2.14, 'Le chocolat d’ici, avec une pointe de noisette… le paradis !', { assis: 1, brut: 1, vers: [-3.2, -2.8] }],
      ['Monsieur Piquant', 'herisson', -3.88, -2.9, 'Ne vous approchez pas trop, je pique. Mais je suis très aimable.', { assis: 1, brut: 1, vers: [-3.2, -2.8] }],
      ['Loulou', 'loutre', 2.6, -1.94, 'On sort de la Seine, mon cousin et moi. Rien de tel qu’un café brûlant après la baignade.', { assis: 1, brut: 1, vers: [2.6, -2.6] }],
      ['Bastien', 'castor', 1.92, -2.7, 'Trois barrages cette semaine, et pas une fuite ! Ça s’arrose.', { assis: 1, brut: 1, vers: [2.6, -2.6] }],
      ['Capitaine Plouf', 'canard', 3.45, -1.35, 'Je raconte mes traversées à ces deux-là. Ils font semblant de ne pas me croire.', { brut: 1, vers: [2.6, -2.6] }],
      ['Dame Blanchette', 'oie', -1.0, -3.75, 'Une petite tisane, un brin de causette, et la soirée est parfaite.', { brut: 1, vers: [.2, -3.75] }],
      ['Monsieur Barbichon', 'bouc', .2, -3.75, 'J’ai lu tous les journaux du café. Deux fois. Rien sur votre savant, désolé.', { brut: 1, vers: [-1.0, -3.75] }],
      ['Mémé Rosalie', 'vieilledame', -7.6, -2.3, 'Je viens écouter le piano, le jeudi. Mais on est mardi, je crois ?', { brut: 1, vers: [0, -2.3] }], ['Monsieur de Lardon', 'notable', 's1', 0, 'Le chocolat du Grand Bal ! On en parle jusqu’à Versailles, jeune homme.', { assis: 1 }], ['Grignotin', 'hamster', 'bar', 0, 'Un café, un chocolat, un sirop ? C’est moi qui sers, ce soir !', { r: 3 }]],
    opera: [['Chantecler', 'coq', -3.4, -1.6, 'C’est moi qui joue pour l’Opéra. Enfin… devant l’Opéra.']],
    lepic: [['Pique', 'herisson', 3.4, 1.2, ''], ['Marguerite', 'laitiere', -5, 1, 'Du lait frais de ce matin. Les chats du quartier me suivent partout.']],
    tertre: [['Maître Croassant', 'crapaud', -2.6, 1.6, 'Une chanson pour la route ? Celle-ci parle d’un bateau sur la Seine.']],
    pigalle: [['Chiffon', 'raton', 3.6, -1.8, 'Ça tourne, ça brille, ça chante… et moi je veille. Bonne soirée, petit.']],
    vosges: [['Madame Plume', 'oie', -3.4, -2.6, 'Trente-six pavillons, quatre fontaines, et pas un papier par terre. Ma place préférée.']],
    butte: [['Père Fernand', 'vieillard', -2.4, 3.2, '']],
    forge: [['Boulon', 'mecano', 1.0, -.25, 'Un coup de marteau, une goutte d’huile, et ça repart pour cent ans.']],
    // les agents placés comme dans la cinématique de l'arrivée au commissariat
    commissariat: [['Brigadier Flair', 'agent', -4.6, -.25, 'Les dossiers de la semaine : trois chats perdus, deux baguettes volées… et pas une ligne sur le Baron. Bizarre, non ?', { brut: 1, assis: 1, vers: [-4.6, -1.2] }],
      ['Agent Croquette', 'agent', -1.95, 1.45, 'Je relis les rapports du Sergent. Il écrit petit, très petit… Ma pause café attendra.', { brut: 1, vers: [-.5, 1.6] }],
      ['Agent Museau', 'agent', 5.3, 1.7, 'Je range les archives de la cellule. Personne n’y dort ce soir, autant en profiter.', { brut: 1, vers: [5.3, 3.5] }],
      ['Agent Pataud', 'agent', 4.75, -.5, 'Je garde la cellule. Elle est vide ce soir, mais à Paris, les filous poussent comme des champignons.', { brut: 1, vers: [5.85, -.75] }],
      ['Agent Gamelle', 'agent', 5.85, -.75, 'Bonsoir, Inspecteur ! Si vous cherchez le Sergent Médor, il est juste là, devant son grand bureau.', { brut: 1, vers: [4.75, -.5] }]],
    atelier: [['Maître Tocante', 'horloger', .6, 1, 'Quarante-deux pendules, aucune à l’heure. C’est tout un art.']],
    sacre: [['Monsieur Barbichu', 'bouc', 4.6, -1.6, 'Je suis monté ici pour le silence. Et pour la vue, aussi.']],
    arc: [['Monsieur Lentin', 'tortue', 1.6, -3.8, 'Douze avenues, une seule place. Regarde bien avant de traverser.']],
    champ: [['Monsieur Eiffel', 'eiffel', -2.4, -1.2, 'Avez-vous du nouveau, Inspecteur ? Votre carnet d’enquête vous rappellera où chercher.', { fixe: 1, vers: [0, -5] }], ['Professeur Ramure', 'cerf', 7.2, -1.4, 'D’ici, la tour pointe droit sur l’étoile Polaire. J’ai vérifié trois fois.']],
    nef: [['Mère Berthe', 'vieilledame', .4, 7.4, 'Entre, mon enfant. Les vitraux sont plus beaux quand on prend son temps.', { fixe: 1 }]],
    parvis: [['Maître Corvus', 'corbeau', 2.4, -3.2, 'Je garde le ballon. Personne ne s’envole sans dire bonjour.']],
    pont: [['Bûchette', 'castor', -1.2, 1.8, '']],
  };
  // les habitants vivent : ils flânent autour de chez eux, se rejoignent et bavardent
  const vie = W => { const tous = () => Object.values(F.npcs).filter(a => a.rig.kind === 'human'), ok = (a, x, y) => { const c = F.gr && F.cell(x, y), mt = S.m.pts.metro; if (mt && Math.hypot(x - mt[0], y - mt[1]) < 3.4) return false; return !!c && Math.abs((c - 1) / 50 - .5 - a.zz) < .45 && !contreXB(x, y, .3) && !F.exits.some(e => e.test && e.test(x, y)); };
    const libre = (a, x, y) => { const n = Math.ceil(Math.hypot(x - a.x, y - a.y) / .25); for (let i = 1; i <= n; i++) if (!ok(a, a.x + (x - a.x) * i / n, a.y + (y - a.y) * i / n)) return false; return !tous().some(o => o !== a && Math.hypot(o.x - x, o.y - y) < 1.25) && !F.things.some(t => !t.a && Math.hypot(t.x - x, t.y - y) < t.r + 1.7); };
    const va = (w, x, y) => { w.tgt = [x, y]; w.st = 1; w.a.set('walk'); }, stop = w => { w.st = 0; w.tgt = null; w.v = 0; w.a.speed = 1; w.a.set('idle'); w.t = (w.pass ? 1.2 + R() * 3 : 2.5 + R() * 5); }, tourne = (a, x, y) => { a.g.rotation.y = a.ry0 = Math.atan2(x - a.x, -(y - a.y)); };
    const bulle = () => { const e = el('<div class="papote"><b>…</b></div>', $('#ui')); BUL.push(e); return e; }; let ch = null, att = 5 + R() * 6;
    let flux = 5 + R() * 5;
    // Paris vit : de temps en temps un passant quitte la map par un bord, et un nouveau arrive par un autre bord
    const bord = (y, cote) => { const g = F.gr; if (!g) return null; let xa = null, xb = null; for (let x = g.x0; x < g.x0 + g.nx * g.q; x += .25) if (F.cell(x, y)) { if (xa === null) xa = x; xb = x; } return xa === null ? null : [cote < 0 ? xa + .6 : xb - .6, y]; };
    const relaie = () => { const P = W.filter(w => w.pass && !w.sortie && !(ch && (ch.a === w.a || ch.b === w.a)) && Math.hypot(w.a.x - F.pos[0], w.a.y - F.pos[1]) > 3); if (!P.length) return; const w = P[R() * P.length | 0], c = w.a.x < F.pos[0] ? -1 : 1, b = bord(w.a.y, c); if (!b) return; w.sortie = 1; w.home = b; w.r = .5; va(w, b[0], b[1]); };
    // un passant ne disparaît (et un autre n'apparaît) que hors de la vue du joueur : jamais de « transformation » à l'écran
    let manque = 0, reessai = 0;
    const remplace = (w, force) => { const a = w.a; if (!force && vu(a.x, a.y, a.zz)) { w.cale = 0; w.coince = 0; stop(w); w.t = 1 + R(); if (w.but) w.reprend = 1; return; } S.actors.remove(a.g); for (const k in F.npcs) if (F.npcs[k] === a) delete F.npcs[k]; F.things = F.things.filter(t => t.a !== a); W.splice(W.indexOf(w), 1); if (!marcheur(W, false)) manque++; };
    // pendant une scène, aucune papote : les personnages de l'histoire ne parlent que quand c'est leur réplique
    F.upd.push(dt => { const H = F.pos; if (F.lock) { for (const e of BUL) e.hidden = true; if (ch) { ch.e?.forEach(e => e.remove()); ch = null; att = 6; } }
      const cals = (F.cals || []).filter(c => c.on);
      if (manque && (reessai -= dt) < 0) { reessai = 1.5; if (marcheur(W, false)) manque--; }
      for (const w of W) { const a = w.a;
        if (w.efface) { w.efface = Math.max(0, w.efface - dt * 1.4); opac(a, w.efface); if (!w.efface) { remplace(w, 1); break; } continue; }
        if (w.apparait != null) { w.apparait = Math.min(1, w.apparait + dt * 1.4); opac(a, w.apparait); if (w.apparait >= 1) w.apparait = null; }
        if (ch && (ch.a === a || ch.b === a) && ch.on) continue;
        if (w.sortie && w.st) { w.suivi = (w.suivi || 0) + dt; if (w.suivi > 3) { const d = w.p0 ? Math.hypot(a.x - w.p0[0], a.y - w.p0[1]) : 9; w.p0 = [a.x, a.y]; w.suivi = 0; if (d < .35) { if ((w.cale = (w.cale || 0) + 1) > 1) { remplace(w); break; } const sg = R() < .5 ? 1 : -1; for (const dy of [1.2, -1.2]) { if (ok(a, a.x, a.y + sg * dy)) { va(w, a.x, a.y + sg * dy); w.reprend = 1; break; } } } else w.cale = 0; } }
        for (const cal of cals) { const dx = (a.x - cal.x) * cal.dir, dy = a.y - cal.y; if (dx > -3 && dx < 7 && Math.abs(dy) < 1.4) { if (!w.fuit || !w.st) { const sg = Math.sign(dy) || (R() < .5 ? -1 : 1); for (const d of [2.1, 2.6, -2.1, -2.6]) { const ty = cal.y + sg * d; if (ok(a, a.x, ty)) { if (ch && (ch.a === a || ch.b === a)) { ch.e?.forEach(e => e.remove()); ch = null; att = 6; } va(w, a.x, ty); w.fuit = 1; break; } } } } else w.fuit = 0; }
        if (!w.st) { a.set('idle'); { let sx = 0, sy = 0; for (const o of tous()) { if (o === a) continue; const ex = a.x - o.x, ey = a.y - o.y, d = Math.hypot(ex, ey); if (d < .8 && d > .001) { sx += ex / d; sy += ey / d; } } if (sx || sy) { const n = Math.hypot(sx, sy), nx = a.x + sx / n * dt * .5, ny = a.y + sy / n * dt * .5; if (ok(a, nx, ny)) { a.x = nx; a.y = ny; a.g.position.copy(B(nx, ny, a.zz)); } } } w.t -= dt; if (w.fixe) continue; if (w.but) { if (w.t <= 0 && Math.hypot(a.x - H[0], a.y - H[1]) > 2.4) va(w, w.but[0], w.but[1]); continue; } if (w.t <= 0 && !(ch && ch.w === w) && Math.hypot(a.x - H[0], a.y - H[1]) > 2.4) { w.t = 1; for (let i = 0; i < 6; i++) { const g = R() * 6.28, d = 1.4 + R() * w.r * 1.3, x = w.home[0] + Math.cos(g) * d * (R() < .5 ? 1 : .5), y = w.home[1] + Math.sin(g) * d * .7; if (libre(a, x, y)) { va(w, x, y); break; } } } continue; }
        // marche fluide : on accélère et on ralentit en douceur, on s'écarte des autres, on tourne progressivement
        const dx = w.tgt[0] - a.x, dy = w.tgt[1] - a.y, m = Math.hypot(dx, dy), vmax = .82 + (w.vm ??= R() * .3), vt = vmax * Math.min(1, m / .8 + .25); w.v = (w.v || 0) + (vt - (w.v || 0)) * Math.min(1, dt * 2.2);
        let sx = 0, sy = 0; for (const o of tous()) { if (o === a) continue; const ex = a.x - o.x, ey = a.y - o.y, d = Math.hypot(ex, ey); if (d < 1.15 && d > .001) { const k = (1.15 - d) / 1.15; sx += ex / d * k; sy += ey / d * k; } }
        let ux = dx / (m || 1) + sx * 1.4, uy = dy / (m || 1) + sy * 1.4; { const un = Math.hypot(ux, uy) || 1; ux /= un; uy /= un; }
        const pas = Math.min(m, dt * w.v), nx = a.x + ux * pas, ny = a.y + uy * pas;
        // personne ne marche à travers quelqu'un : on contourne par le côté, sinon on attend un instant
        { const gene = Object.values(F.npcs).find(o => o !== a && o.g.parent && Math.hypot(o.x - nx, o.y - ny) < .8 && Math.hypot(o.x - nx, o.y - ny) < Math.hypot(o.x - a.x, o.y - a.y));
          if (gene && !(ch && ch.w === w)) { let pris = false; for (const sg of [1, -1]) { const sx2 = a.x - uy * sg * .95 + ux * .35, sy2 = a.y + ux * sg * .95 + uy * .35; if (ok(a, sx2, sy2) && !Object.values(F.npcs).some(o => o !== a && Math.hypot(o.x - sx2, o.y - sy2) < .8)) { if (w.but) w.reprend = 1; va(w, sx2, sy2); pris = true; break; } } if (!pris) { stop(w); w.t = .6 + R() * .6; } continue; } } a.speed = Math.max(.4, w.v / 1.0); if (Math.hypot(a.x - H[0], a.y - H[1]) < 2.1 && !(ch && ch.w === w)) { stop(w); tourne(a, H[0], H[1]); w.t = 1.5; continue; } if (m < .06) { if (w.reprend) { w.reprend = 0; va(w, w.but[0], w.but[1]); continue; } if (w.sortie) { if (vu(a.x, a.y, a.zz)) { w.efface = 1; stop(w); w.fixe = 1; continue; } remplace(w, 1); break; } stop(w); if (ch && ch.w === w) ch.on = 1; continue; } if (!ok(a, nx, ny) || Math.hypot(nx - H[0], ny - H[1]) < .85) { if (w.sortie && !ok(a, nx, ny) && (w.coince = (w.coince || 0) + 1) > 25) { remplace(w); break; } stop(w); w.t = .35; w.v = 0; if (ch && ch.w === w) { ch = null; att = 6; } continue; }
        a.set('walk'); a.x = nx; a.y = ny; a.zz = (F.cell(nx, ny) - 1) / 50 - .5; a.g.position.copy(B(nx, ny, a.zz)); { const to = Math.atan2(ux, -uy); let d = to - a.g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); a.g.rotation.y = a.ry0 = a.g.rotation.y + d * Math.min(1, dt * 6); } }
      // seules les paires de passants bavardent, à tour de rôle ; personne ne va rejoindre quelqu'un
      if (!ch) { if (!F.lock) att -= dt; if (att <= 0) { att = 3; const D = W.filter(w => w.duo && w.a.g.parent); if (D.length) { const w = D[R() * D.length | 0]; ch = { a: w.a, b: w.duo, on: 1, t: 7 }; } } }
      else if (ch.on) { if (!ch.e) { ch.e = [bulle(), bulle()]; for (const [p, q] of [[ch.a, ch.b], [ch.b, ch.a]]) { const w = W.find(w => w.a === p); if (w) { stop(w); tourne(p, q.x, q.y); } } } ch.t -= dt; const qui = (ch.t / 1.5 | 0) % 2, P = [ch.a, ch.b]; P[qui].talk = .25;
        ch.e.forEach((e, i) => { const p = P[i], q = S.screen(B(p.x, p.y, p.zz + (p.sit ? 1.45 : 1.75))); e.style.transform = `translate(${q.x}px,${q.y}px)`; e.hidden = i !== qui || $('#hud').hidden || !!F.lock; }); if (ch.t <= 0) { ch.e.forEach(e => e.remove()); ch = null; att = 7 + R() * 9; } } }); };
  // la calèche : sur les vraies chaussées seulement, elle traverse la rue de temps en temps ; elle s'arrête si Hugo est devant
  const ROUTES = { avenue: -1, rivoli: -1.2, pigalle: -1.5, pont: .3, marais: -1.8, gare_sl_f: -7.5, gare_n_f: -7.5, salpe_f: -7.5 };
  // les flaques : on y éclabousse en passant (roues et sabots des fiacres, pas de Hugo)
  const dansFlaque = (x, y, k = .8) => (S.m.flaques || []).find(f => Math.hypot(x - f[0], y - f[1]) < f[3] * k);
  const gicle = (x, y, z, n, f = 1) => { for (let i = 0; i < n; i++) { const a = R() * PI * 2, q = (.4 + R() * 1.2) * f, v = B(x + (R() - .5) * .2, y + (R() - .5) * .2, z + .03);
      S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: (1.3 + R() * 1.6) * f, g: -9.5, l: .4 + R() * .35, s: .045, s1: .08, k: 1, c: [.78, .88, 1], a: .6 });
      if (R() < .3) S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: Math.cos(a) * q * .5, vz: Math.sin(a) * q * .5, vy: .35, l: .7, s: .12, s1: .45, k: 1, c: [.7, .82, .95], a: .18 }); } };
  // la météo : de temps en temps une averse sur Paris (quelques minutes), seulement dehors
  // les parapluies des passants quand il pleut
  const PARA = ['#2a2230', '#5a1e24', '#1e3a2e', '#24304a', '#3a2a1c'];
  const parapluie = a => { const h = new THREE.Box3().setFromObject(a.g).getSize(new THREE.Vector3()).y / (a.g.scale.y || 1), g = new THREE.Group(), col = PARA[(Math.random() * PARA.length) | 0], m = std(col, .55); m.side = THREE.DoubleSide;
    // tenu dans la main droite, bras plié vers l'avant ; le manche reste vertical
    const L = h * .5, toile = new THREE.Mesh(new THREE.ConeGeometry(.52, .22, 10, 1, true), m); toile.position.y = L; toile.castShadow = true; g.add(toile);
    const bout = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, L + .1, 5), std('#2a1a10')); bout.position.y = L / 2 - .02; g.add(bout); const pointe = new THREE.Mesh(new THREE.CylinderGeometry(.008, .016, .1, 5), std('#8a6a3a', .4)); pointe.position.y = L + .17; g.add(pointe);
    const poignee = new THREE.Mesh(new THREE.TorusGeometry(.03, .009, 6, 10, Math.PI), std('#4a2a14')); poignee.position.y = -.08; poignee.rotation.z = Math.PI; g.add(poignee);
    const hand = a.rig?.j?.handR; g.userData.para = 1;
    if (hand) { hand.add(g); a.parapluie = g; } else { g.position.set(.12, 0, .05); a.g.add(g); }
    return g; };
  const parapluies = W => { const L = []; for (const w of W || []) if (w.pass && w.a?.g && R() < .7) L.push([w.a, null]); let t = 9;
    F.upd.push(dt => { t += dt; if (t < 1) return; t = 0; for (const e of L) { const on = S.pluieT > 0; if (on && !e[1]) e[1] = parapluie(e[0]); else if (!on && e[1]) { e[1].parent?.remove(e[1]); e[0].parapluie = false; e[1] = null; } } }); };
  const meteo = (id, W) => { parapluies(W); const now = Date.now(), M = (window.__meteo ||= { pluie: false, fin: now + 90e3 }); if (now > M.fin) { M.pluie = !M.pluie && R() < .45; M.fin = now + (M.pluie ? 150e3 + R() * 120e3 : 240e3 + R() * 300e3); }
    S.pluieT = M.pluie && EXT.has(id) && !window.__auto ? 1 : 0; if (S.pluieT && !M.dit) { M.dit = 1; setTimeout(() => { if (!F.lock && F.npcs.gavroche) toast('<b>Il pleut sur Paris</b> Les flaques font des ronds, les pavés brillent…', 2600); }, 1500); } if (!M.pluie) M.dit = 0;
    let t = 0; F.upd.push(dt => { t += dt; if (t < 5) return; t = 0; if (Date.now() > M.fin) { M.pluie = !M.pluie && R() < .45; M.fin = Date.now() + (M.pluie ? 150e3 + R() * 120e3 : 240e3 + R() * 300e3); S.pluieT = M.pluie && EXT.has(id) && !window.__auto ? 1 : 0; } }); };
  // les traces de pas mouillées : en sortant d'une flaque, Hugo laisse quelques empreintes qui sèchent peu à peu
  const empreinte = (x, y, z, r, cote) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.13, .24), new THREE.MeshBasicMaterial({ color: 0x1a1420, transparent: true, opacity: .42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -90 })); m.rotation.x = -PI / 2; m.rotation.z = r; const v = B(x + Math.cos(r) * .09 * cote, y + Math.sin(r) * .09 * cote, z + .02); m.position.copy(v); m.renderOrder = -4; S.props.add(m); AJOUTS.push(m);
    let t = 0; F.upd.push(dt => { if (!m.parent) return; t += dt; m.material.opacity = .42 * Math.max(0, 1 - t / 7); if (t > 7) S.props.remove(m); }); };
  const pasDansLEau = () => { let px = F.pos[0], py = F.pos[1], acc = 0, mouille = 0, cote = 1; F.upd.push(() => { const dx = F.pos[0] - px, dy = F.pos[1] - py; px = F.pos[0]; py = F.pos[1]; const d = Math.hypot(dx, dy); if (d > 2) return; acc += d; if (acc < .62) return; acc = 0; const f = dansFlaque(px, py, .85); if (f) { gicle(px, py, f[2], 7, .75); mouille = 6 + (S.pluieT ? 4 : 0); } else if (mouille > 0) { mouille--; cote = -cote; empreinte(px, py, F.h ?? 0, -A.g.rotation.y, cote); } }); };
  // Gavroche veille sur la jauge de forces : quand Hugo faiblit, il lui conseille un banc (et un en-cas)
  let conseilDonne = false;
  const conseilForces = () => { let t = 0; F.upd.push(dt => { const f = G.fat ?? 100; if (f > 60) conseilDonne = false; if (conseilDonne || f > 30 || window.__auto || window.__fast) return; t += dt; if (t < 1.5) return; t = 0;
    const gv = F.npcs.gavroche; if (!gv || F.lock || document.querySelector('.layton, .bulle, .choix, .jeu, .bq')) return; conseilDonne = true;
    const banc = Object.keys(S.m.pts || {}).some(k => k.startsWith('banc'));
    bloque(async () => { F.face(gv, A); const g = (x, m = 'sad') => say('Agent Gavroche', x, { actor: gv, mood: m, face: 'acolyte' });
      await g('Inspecteur… vous traînez la patte, et moi j’ai les coussinets en compote. On souffle un peu ?');
      await g(banc ? 'Tenez, un banc, juste là ! Asseyons-nous un moment : rien qu’en restant assis, on reprend des forces, petit à petit.' : 'Au prochain banc, on s’assoit un moment : rien qu’en restant assis, on reprend des forces, petit à petit.', 'smile');
      await g('Et si on croise un marchand ambulant, un petit en-cas nous remettrait d’aplomb en un clin d’œil !', 'smile'); }); }); };
  const caleches = id => { if (!(id in ROUTES) || !F.gr) return; const y = ROUTES[id], g = F.gr; let xa = 1e9, xb = -1e9; for (let x = g.x0; x < g.x0 + g.nx * g.q; x += .25) if (F.cell(x, y)) { xa = Math.min(xa, x); xb = Math.max(xb, x); } if (xa > xb) return;
    const NB = id === 'pont' ? 2 : 3; F.cals = []; for (let k = 0; k < NB; k++) un(k, y, g, xa, xb); };
  const un = (k, y0, g, xa, xb) => { const id = G.scene; const voie = dir => { const y = y0 + dir * -.6; let ok = 0; for (let x = xa; x <= xb; x += 1) if (F.cell(x, y)) ok++; return ok > (xb - xa) * .8 ? y : y0; };
    const cg = caleche2d(); cg.visible = false; S.S.add(cg); AJOUTS.push(cg); // la calèche dessinée par Germain, cocher compris
    const cal = { on: false, x: 0, y: y0, dir: 1, att: k === 0 ? 0 : k * 3 + R() * 4, mi: k === 0 }; F.cals.push(cal); if (k === 0) F.cal = cal; let t = 0, d = 0, pas = 0; const z0 = F.zOf(xa + 1, y0) ?? 0;
    F.upd.push(dt => {
      if (!cal.on) { cal.att -= dt; if (cal.att > 0) return; const dir = R() < .5 ? 1 : -1, x0 = cal.mi ? xa + 3 + R() * Math.max(0, xb - xa - 6) : dir > 0 ? xa - 5 : xb + 5, yv = voie(dir); cal.mi = false; if (F.cals.some(c => c !== cal && c.on)) { cal.att = 2 + R() * 3; return; } /* une seule calèche à la fois dans la rue : deux images de calèche qui se croisent se chevauchent */ cal.on = true; cal.dir = dir; cal.x = x0; cal.y = yv; cg.visible = true; }
      const H = F.pos, hx = (H[0] - cal.x) * cal.dir, bloque = hx > -.8 && hx < 4.6 && Math.abs(H[1] - cal.y) < 1.3, v = bloque ? 0 : 2.1;
      cal.x += cal.dir * v * dt; d += v * dt; t += dt; cg.position.copy(B(cal.x, cal.y, z0));
      if (v && S.m.flaques) for (const [ox, oy, k] of [[-.95, -.55, 1], [-.95, .55, 1], [.9, -.55, 1], [.9, .55, 1], [2.4, 0, .7]]) { const wx = cal.x + ox * cal.dir, wy = cal.y + oy, f = dansFlaque(wx, wy); if (f && R() < dt * 26) gicle(wx, wy, f[2], 3, 1.25 * k); }
      cg.maj(dt, cal.dir, v);
      if (v && (pas += v * dt) > .55) { pas = 0; if (Math.hypot(H[0] - cal.x, H[1] - cal.y) < 9) sfx('pas'); }
      if ((cal.dir > 0 && cal.x > xb + 6) || (cal.dir < 0 && cal.x < xa - 6)) { cal.on = false; cg.visible = false; cal.att = 5 + R() * 9; } }); };
  const peuple = (id, s0) => { const W = []; for (const [n, k, x, y, t, o = {}] of GENS[id] || []) { if (n === 'Agent Gavroche' && G.f.c1) continue; if (PAS_REFAITS.has(n)) continue; if (!G.f.fin && G.f.cb && (n === 'Monsieur Eiffel' || n === 'Mamie Cadence')) continue; /* Eiffel est enlevé, la Comtesse attend dans sa boutique */ const q = S.m.pts, fixe = typeof x === 'string' || o.brut || o.assis || o.fixe, p = x === 'bar' ? q.bar : typeof x === 'string' ? q['siege' + x[1]] : o.brut ? [x, y] : F.snap(x, y), a = dit(n, k, p[0], p[1], t, typeof x === 'string' && o.assis ? { ...o, vers: [p[0], p[1] - 2] } : o); if (!fixe && F.gr) { a.zz = (F.cell(p[0], p[1]) - 1) / 50 - .5; W.push({ a, home: p, r: 2.6, st: 0, t: 1 + R() * 5, fixe: 1 }); } } if (F.gr && EXT.has(id)) passants(id, W, s0); window.__W = W; if (F.gr && !['rame', 'metro'].includes(id)) vie(W); F.cal = null; F.cals = []; caleches(id); if (S.m.flaques?.length) pasDansLEau(); conseilForces(); meteo(id, W); };
  // les passants : des promeneurs qui flânent dans chaque quartier ; mêmes espèces, mais d'autres couleurs de vêtements
  const PASS = [['fille', 'Une petite fille'], ['garcon', 'Un gamin'], ['chatte', 'Une promeneuse'], ['laitiere', 'Une laitière'], ['facteur', 'Un facteur'], ['cure', 'Un vieux monsieur'], ['herboriste', 'Une dame'], ['coursier', 'Un cavalier'], ['epicier', 'Un commis'], ['boulanger', 'Un mitron'], ['notable', 'Un bourgeois'], ['fifre', 'Un petit poussin'], ['erudit', 'Un lettré'], ['menestrel', 'Un musicien'], ['gardien', 'Un rôdeur'], ['ermite', 'Un berger'], ['pecheurChat', 'Un pêcheur'], ['pecheurChien', 'Un marin']];
  const MOTS = ['Quelle belle soirée pour flâner, vous ne trouvez pas ?', 'Il paraît que la tour de Monsieur Eiffel est la plus haute du monde !', 'Je vais retrouver des amis au café. On y sert le meilleur chocolat de Paris.', 'Bonsoir, Inspecteur ! Belle soirée.', 'Les lanternes à gaz, ça sent drôle… Vivement la fée électricité !', 'Vous avez vu le ballon rouge et blanc, sur le parvis ? Quelle merveille !', 'Je me promène, je regarde, je rêvasse. C’est ça, Paris.', 'Attention aux fiacres, ils roulent comme des fous par ici.', 'On dit qu’un savant a disparu… Vous enquêtez là-dessus ?', 'Mes pieds n’en peuvent plus, mais quelle ville !', 'Avez-vous l’heure ? Ah, peu importe, la nuit est douce.', 'Un petit tour en métro, et me voilà à l’autre bout de Paris.'];
  function habille(a) { const dh = R(), dl = (R() - .5) * .16, c = new THREE.Color(), hsl = {}; a.g.traverse(o => { if (!o.isMesh || o.material !== a.rig.mats?.cloth) return; const K = o.geometry.attributes.color; if (!K) return;
      for (let i = 0; i < K.count; i++) { c.setRGB(K.getX(i), K.getY(i), K.getZ(i)); c.getHSL(hsl); if (hsl.s < .14) continue; c.setHSL((hsl.h + dh) % 1, hsl.s, Math.min(.85, Math.max(.08, hsl.l + dl))); K.setXYZ(i, c.r, c.g, c.b); } K.needsUpdate = true; }); }
  let GPASS = 1 + (Date.now() / 1000 | 0) % 100000; // chaque passant créé reçoit une graine neuve : jamais deux fois le même d'une map à l'autre
  let NPASS = 0;
  // les dessins des passants, rangés par espèce : chaque passant reçoit toujours le même, tiré de sa graine
  const PSD = {"chien": [1, 2, 3, 4, 5, 6, 9, 10, 11, 13, 14, 15, 17, 18, 20, 22, 23, 26, 27, 31, 33, 38, 40, 41, 50, 51, 52, 53, 54], "chat": [19, 21, 28, 30, 32, 34, 36, 42, 43, 44, 45, 46, 56], "cochon": [12, 25, 29, 35, 39, 47], "renard": [8, 16, 24, 37, 48, 49, 55]};
  // passants retirés en attendant leurs planches : le chat marin (7, images en gros plan), et trois personnages au pelage blanc troué par le détourage (42, 54, 56)
  const RETIRES = new Set([7, 42, 54, 56]);
  let NMOD = R() * 56 | 0; const nouveauPassant = (x, y) => { C.graine(GPASS++); let nm; do nm = (NMOD++ % 56) + 1; while (RETIRES.has(nm)); C.modele(nm); const on = { nom: '' }, a = dit('pass' + (NPASS++), 'passant', x, y, MOTS[R() * MOTS.length | 0], on), noms = C.dernier().dame ? ['Une promeneuse', 'Une Parisienne', 'Une passante', 'Une flâneuse'] : ['Un promeneur', 'Un Parisien', 'Un passant', 'Un flâneur']; on.nom = noms[R() * noms.length | 0]; a.pdraw = 'ps' + nm; a.zz = (F.cell(x, y) - 1) / 50 - .5; return { a, home: [x, y], r: 4.5, st: 0, t: 1 + R() * 4, pass: 1 }; };
  // les curieux : un Parisien par quartier propose une devinette sur l'histoire de Paris (1850-1881), payée de 1 à 4 francs
  const marqueQ = (a, ch = '?', quand = null) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 6, 64, 64, 62); r.addColorStop(0, 'rgba(255,220,130,.55)'); r.addColorStop(.5, 'rgba(255,190,80,.18)'); r.addColorStop(1, 'rgba(255,170,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    g.font = '700 104px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 12; g.strokeStyle = '#4a2604'; g.strokeText(ch, 64, 70); g.fillStyle = ch === '!' ? '#ff9a3a' : '#ffd86a'; g.fillText(ch, 64, 70);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, depthTest: false, toneMapped: false })); sp.scale.set(.34, .34, 1); sp.renderOrder = 22; S.S.add(sp); AJOUTS.push(sp); let t = R() * 6; F.upd.push(dt => { t += dt; if (quand) sp.visible = !!quand(); sp.position.copy(a.g.position); sp.position.y += 1.8 + Math.sin(t * (ch === '!' ? 3.4 : 2.4)) * .06; }); return sp; };
  const curieux = a => { if (!a) return; G.f.dq ||= {}; const libres = DEVINETTES.map((d, i) => i).filter(i => !G.f.dq[i]); if (!libres.length) return; const th = F.things.find(t => t.a === a); if (!th) return; const q = marqueQ(a), nom = () => th.nomC || 'Un Parisien';
    const fn0 = th.fn; th.fn = () => bloque(async () => { F.face(a, A); const dire = (t, m = 'smile') => say(a.nomP || 'Un Parisien curieux', t, { actor: a, mood: m, face: 'passant' }); const reste = DEVINETTES.map((d, i) => i).filter(i => !G.f.dq[i]); if (!reste.length) { q.visible = false; th.fn = fn0; return fn0(); }
      const i = reste[R() * reste.length | 0], [Q, rep, f, mot] = DEVINETTES[i];
      await dire(`Bonsoir, Inspecteur ! Vous qui connaissez Paris comme votre poche… une petite devinette ? Si vous trouvez, je vous donne ${f} franc${f > 1 ? 's' : ''}.`);
      if (await choose('Une devinette sur l’histoire de Paris ?', ['Volontiers !', 'Une autre fois'], { auto: 0 })) return dire('Comme vous voudrez. Je reste dans le coin, si l’envie vous prend !');
      const ord = rep.map((r, k) => k).sort(() => R() - .5); let img = null; try { img = (a.pdraw && passantURL(+a.pdraw.slice(2))) || S.portrait(a); } catch { } const k = await quiz({ titre: a.nomP || 'Un Parisien curieux', img, question: Q, reps: ord.map(j => rep[j]), bon: ord.indexOf(0), auto: ord.indexOf(0) }); if (k < 0) return dire('Elle était trop dure ? Je vous en garde une autre pour plus tard !'); G.f.dq[i] = 1;
      if (ord[k] === 0) { gagne(f, 'Devinette réussie'); await dire(`Bravo ! ${mot}`); }
      else { sfx('no'); await dire(`Hé non ! ${mot}`, 'sad'); await dire('Pas de francs cette fois… mais vous en savez un peu plus sur Paris !'); }
      save(); q.visible = false; th.fn = fn0; th.label = 'Parler'; });
    th.label = 'Devinette'; };
  // les couloirs de passage : des rangées dégagées (pavés, trottoirs ; pas d'herbe, pas le bas de l'écran, pas la chaussée des calèches) qu'un passant traverse d'un bord à l'autre
  let COULOIRS = [];
  const couloirs = id => { const g = F.gr, L = [], yc = ROUTES[id], mt = S.m.pts.metro, X1 = g.x0 + g.nx * g.q;
    const bon = (x, y, z0) => bonSol(x, y) && (z0 === null || Math.abs(F.zOf(x, y) - z0) < .25) && !(mt && Math.hypot(x - mt[0], y - mt[1]) < 3.6) && !F.exits.some(e => e.test && e.test(x, y)) && !Object.values(F.npcs).some(a => a !== A && Math.hypot(a.x - x, a.y - y) < .9);
    for (let y = g.y0 + .5; y < g.y0 + g.ny * g.q - .5; y += .5) { if (yc != null && Math.abs(y - yc) < 1.9) continue; let x0 = null, z0 = null;
      for (let x = g.x0 + .25; x <= X1; x += .25) { if (x < X1 - .25 && bon(x, y, z0)) { if (x0 === null) { x0 = x; z0 = F.zOf(x, y); } } else { if (x0 !== null && x - .25 - x0 >= 7) L.push({ y, xa: x0 + .3, xb: x - .55 }); x0 = null; z0 = null; } } }
    return L; };
  // un passant qui traverse : il part d'un bout d'un couloir (ou déjà en chemin) et s'en va par l'autre bout
  const vu = (x, y, z = 0) => { const q = S.screen(B(x, y, z + .9)); return q.x > -70 && q.x < innerWidth + 70 && q.y > -90 && q.y < innerHeight + 90; };
  // fondu d'un personnage (matériaux clonés pour ne pas toucher les autres)
  const opac = (a, k) => a.g.traverse(o => { if (!o.material) return; if (!o.__mc) { o.material = Array.isArray(o.material) ? o.material.map(m => m.clone()) : o.material.clone(); o.__mc = 1; } for (const m of [].concat(o.material)) { if (!m.colorWrite) { o.visible = k > .45; continue; } if (m.__op0 == null) { m.__op0 = m.opacity; m.__at0 = m.alphaTest; } m.transparent = true; m.opacity = m.__op0 * k; if (m.__at0) m.alphaTest = Math.max(.01, m.__at0 * k); } });
  const marcheur = (W, enChemin) => { if (!COULOIRS.length) return null; for (let i = 0; i < 24; i++) { const cache = !enChemin && i < 12; const c = COULOIRS[R() * COULOIRS.length | 0], dir = R() < .5 ? 1 : -1, x = enChemin ? c.xa + .15 * (c.xb - c.xa) + R() * .7 * (c.xb - c.xa) : dir > 0 ? c.xa : c.xb;
      if (Math.hypot(x - F.pos[0], c.y - F.pos[1]) < 3.5 || cache && vu(x, c.y, F.zOf(x, c.y)) || W.some(w => Math.hypot(w.a.x - x, w.a.y - c.y) < 1.6)) continue;
      const n = nouveauPassant(x, c.y); if (!n) return null; n.but = [dir > 0 ? c.xb : c.xa, c.y]; n.sortie = 1; n.t = .2 + R(); n.a.g.rotation.y = n.a.ry0 = dir > 0 ? PI / 2 : -PI / 2; if (!enChemin && vu(x, c.y, F.zOf(x, c.y))) { n.apparait = 0; opac(n.a, 0); } W.push(n); return n; } return null; };
  function passants(id, W, s0) { if (id === 'lachaise') return; const g = F.gr, [sx, sy] = s0 || F.pos, yc = ROUTES[id], mt = S.m.pts.metro; COULOIRS = couloirs(id);
    const libre = (x, y) => bonSol(x, y) && !(yc != null && Math.abs(y - yc) < 1.9) && !(mt && Math.hypot(x - mt[0], y - mt[1]) < 3.6) && Math.hypot(x - sx, y - sy) > 3.5 && !Object.values(F.npcs).some(a => Math.hypot(a.x - x, a.y - y) < 2) && !F.exits.some(e => e.test ? e.test(x, y) : Math.hypot(x - e.x, y - e.y) < e.r + 1) && !F.things.some(t => Math.hypot(t.x - x, t.y - y) < (t.r || 1) + 1);
    // deux paires au plus, qui bavardent face à face
    const P = []; const np = R() < .65 ? 2 : 1;
    for (let essai = 0; essai < 400 && P.length < np; essai++) { const x = g.x0 + 1 + R() * (g.nx * g.q - 2), y = g.y0 + 1 + R() * (g.ny * g.q - 2), x2 = x + 1.1; if (!libre(x, y) || !libre(x2, y) || Math.abs(F.zOf(x, y) - F.zOf(x2, y)) > .1 || P.some(p => Math.hypot(p[0] - x, p[1] - y) < 5)) continue; P.push([x, y, x2]); }
    let premier = null;
    for (const [x, y, x2] of P) { const u = nouveauPassant(x, y), v = nouveauPassant(x2, y); for (const [w, o] of [[u, v], [v, u]]) { w.fixe = 1; w.duo = o.a; w.a.g.rotation.y = w.a.ry0 = Math.atan2(o.a.x - w.a.x, -(o.a.y - w.a.y)); W.push(w); } premier ||= u.a; }
    // les autres traversent la map
    for (let k = 0; k < 3; k++) marcheur(W, true);
    curieux(premier); }
  // fontaines : jet central, couronne de filets, éclaboussures, brume et ondes sur le bassin
  const ondeM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: S.u.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float t;void main(){float r=length(u-.5)*2.;float w=pow(.5+.5*sin(r*24.-t*5.5),6.);float g=pow(.5+.5*sin(r*9.-t*2.2+1.),3.);gl_FragColor=vec4(vec3(.62,.86,1.)*(w*.5+g*.16)*(1.-r)*smoothstep(0.,.12,r),1.);}' });
  const fontaine = ([x, y, z, r], onde) => { const v = B(x, y, z), dz = r ? z - .47 : 1.29, rr = r || 1.4; if (onde) { const m = new THREE.Mesh(new THREE.CircleGeometry(rr - .12, 40), ondeM); m.rotation.x = -PI / 2; m.position.copy(B(x, y, z - dz + .03)); m.renderOrder = 3; S.props.add(m); }
    let acc = 0; F.upd.push(dt => { acc += Math.min(dt, .05); while (acc > .012) { acc -= .012; const a = R() * 6.28, q = .75 + R() * .45, b = R() * 6.28;
      S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: (R() - .5) * .32, vz: (R() - .5) * .32, vy: 3.0 + R() * .6, g: -7.5, l: .82, s: .11, s1: .2, k: 1, c: [.84, .94, 1], a: .42 });
      S.fx.emit({ x: v.x, y: v.y - .05, z: v.z, vx: Math.cos(a) * q, vz: Math.sin(a) * q, vy: 2.1 + R() * .5, g: -7.5, l: .5 + dz * .22, s: .07, s1: .12, k: 1, c: [.8, .92, 1], a: .4 });
      if (R() < .35) S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: (R() - .5) * .5, vz: (R() - .5) * .5, vy: 2.8 + R() * .9, g: -7.5, l: .8, s: .07, s1: .02, c: [.75, .9, 1], a: .8 });
      if (onde && R() < .5) { const d = .35 + R() * (rr - .6); S.fx.emit({ x: v.x + Math.cos(b) * d, y: v.y - dz + .06, z: v.z + Math.sin(b) * d, vy: .7 + R() * .5, g: -4, l: .28, s: .05, s1: .1, c: [.8, .93, 1], a: .6 }); }
      if (R() < .05) S.fx.emit({ x: v.x + (R() - .5) * .6, y: v.y - dz * .5, z: v.z + (R() - .5) * .6, vy: .25, l: 1.8, s: .5, s1: 1.1, k: 1, c: [.8, .9, 1], a: .07 }); } }); };
  const plaque = (txt, p) => { const c = document.createElement('canvas'); c.width = 1024; c.height = 200; const g = c.getContext('2d'); g.fillStyle = '#1d3f86'; g.fillRect(0, 0, 1024, 200); g.strokeStyle = '#f2f1e8'; g.lineWidth = 10; g.strokeRect(14, 14, 996, 172); g.fillStyle = '#f6f3e8'; const t = new THREE.CanvasTexture(c), ecrire = () => { g.fillStyle = '#1d3f86'; g.fillRect(24, 24, 976, 152); g.fillStyle = '#f6f0dc'; g.font = '700 126px Almendra, Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 512, 104, 920); t.needsUpdate = true; }; ecrire(); document.fonts?.load('700 126px Almendra').then(ecrire).catch(() => { }); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(3.74, .73), new THREE.MeshBasicMaterial({ map: t, color: '#b4b4b4' })); m.position.copy(B(p[0], p[1] - .05, p[2])); S.props.add(m); };
  // s'asseoir sur les bancs et les chaises libres ; on se relève en bougeant
  const sieges = () => { A.sit = false; let dos = null; const lever = () => { A.leve = null; if (!dos) return; A.sit = false; F.place(dos[0], dos[1], dos[2]); dos = null; const g = F.npcs.gavroche; if (g && g.assisAvec) { g.assisAvec = false; g.sit = false; g.libre = false; } }; F.upd.push(dt => { if (!dos) return; if (Math.hypot(F.input.x, F.input.y) > .35 || A.leve != null) { if (A.leve == null) A.leve = 0; if ((A.leve += dt || .016) > .24) { A.leve = null; return lever(); } return; } G.fat = Math.min(100, (G.fat ?? 100) + (dt || 0) * .5); });
    for (const k in S.m.pts) { const banc = k.startsWith('banc'); if (!banc && !k.startsWith('chaise')) continue; const [x, y, z = 0, rz = 0] = S.m.pts[k], dx = Math.sin(rz), dy = -Math.cos(rz); if (Object.values(F.npcs).some(a => Math.hypot(a.x - x, a.y - y) < .55)) continue;
      F.thing(x + dx * .5, y + dy * .5, banc ? .95 : .7, 'S’asseoir', () => { if (dos) return lever(); dos = [F.pos[0], F.pos[1], F.h]; F.place(x + dx * (banc ? .06 : .04), y + dy * (banc ? .06 : .04), z, rz); A.sit = banc ? .47 : .45;
        // Gavroche s'assoit à côté : sur le banc, perché sur ses pattes arrière ; à côté d'une chaise, par terre
        const g = F.npcs.gavroche; if (g && g.g.parent) { const ry = A.g.rotation.y, lx = Math.cos(ry), ly = Math.sin(ry), c = banc ? [x + dx * .06 + lx * .62, y + dy * .06 + ly * .62] : F.snap(x + lx * .7 - dx * .25, y + ly * .7 - dy * .25);
          g.libre = true; g.assisAvec = true; g.x = c[0]; g.y = c[1]; g.zz = banc ? z : F.height(c[0], c[1], z); g.g.position.copy(B(c[0], c[1], g.zz)); g.g.rotation.y = ry; g.set('idle'); g.sit = banc ? .47 : .001; } }); } };
  const STA = { marais: 'Rambuteau', rivoli: 'Louvre', opera: 'Opéra', pigalle: 'Blanche', lepic: 'Abbesses', lachaise: 'Père-Lachaise', parvis: 'Cité', vosges: 'Saint-Paul', champ: 'Champ-de-Mars', arc: 'Étoile', gare_sl_f: 'Montparnasse', gare_n_f: 'Gare du Nord', salpe_f: 'Saint-Marcel' };
  const bouche = id => { const p = S.m.pts.metro; if (p && STA[id]) F.thing(p[0], p[1], 1.2, 'Prendre le métro', async () => { sfx('door'); G.station = id; await go('metro'); }); };
  // le contrôleur du métro, blasé : une phrase au hasard (avec sa voix) quand on lui parle, et « En voiture » au départ
  const CTRL = ['En voituuure…', 'Attention au départ… comme d’habitude.', 'Billets, s’il vous plaît… Billets… Bon.', 'Ne vous penchez pas aux fenêtres. Ni ailleurs, d’ailleurs.', 'Prochaine rame dans deux minutes… ou trois… on verra.', 'Le métro, le progrès… quel progrès.'];
  let ctrlDer = -1;
  // ------------------------------------------------------------- le Père-Lachaise : le brouillard, et le fantôme d'Honoré de Balzac (enterré ici en 1850)
  const brume = () => { const t = tx('brume', g => { for (let i = 0; i < 26; i++) { const x = 40 + R() * 48, y = 50 + R() * 28, r = 14 + R() * 22, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); } });
    const L = []; for (let i = 0; i < 26; i++) { const m = new THREE.SpriteMaterial({ map: t, color: new THREE.Color(.62, .66, .82), transparent: true, opacity: .0, depthWrite: false, fog: false }), sp = new THREE.Sprite(m), w = 7 + R() * 7; sp.scale.set(w, w * .32, 1); const x = (R() - .5) * 34, y = -9 + R() * 30; sp.position.copy(B(x, y, w * .32 * .34 + R() * .25)); /* posée sur le sol : le bas n’est plus coupé net */ sp.userData = { x, y, v: (R() < .5 ? -1 : 1) * (.12 + R() * .2), o: .4 + R() * .3, ph: R() * 6 }; S.props.add(sp); L.push(sp); }
    let t0 = 0; F.upd.push(dt => { t0 += dt; for (const sp of L) { const u = sp.userData; u.x += u.v * dt; if (u.x > 19) u.x = -19; if (u.x < -19) u.x = 19; sp.position.x = u.x; sp.material.opacity = Math.min(1, t0 / 2.5) * u.o * (.75 + .25 * Math.sin(t0 * .4 + u.ph)) * Math.min(1, (19 - Math.abs(u.x)) / 4); } }); };
  const BZ = [1.1, 10.8], FEUILLETS = [[-1.4, -6.2], [6.2, 2.6], [-6.2, 3.4], [1.2, 16.0]];
  const PAGES = [['Le soir tombait sur Paris, et les réverbères s’allumaient un à un le long des quais.', 0], ['Un jeune homme monta lentement la colline du cimetière, son chapeau à la main.', 1], ['Arrivé tout en haut, il regarda la grande ville qui brillait à ses pieds.', 2], ['Et il lança à Paris ce défi : « À nous deux maintenant ! »', 3]];
  const fantome = (a, apparait = true) => { const cyan = new THREE.Color('#c4ecff'); a.g.traverse(o => { if (!o.isMesh) return; const m = o.material; if (o.name === 'sprite2d_ombre') { o.castShadow = false; return; } if (o.name === 'sprite2d') { m.transparent = true; m.opacity = apparait ? 0 : .5; m.depthWrite = false; m.emissive = new THREE.Color('#3a6e8e'); o.renderOrder = 4; return; } /* le fantôme dessiné par Germain garde ses couleurs, un peu lumineux */ m.transparent = true; m.opacity = apparait ? 0 : .5; m.depthWrite = true; m.color = cyan.clone(); m.emissive = new THREE.Color('#2e6a8e'); m.emissiveIntensity = .8; o.castShadow = false; o.renderOrder = 3; });
    for (const k of ['legL', 'legR', 'shinL', 'shinR', 'footL', 'footR']) if (a.rig.j[k]) a.rig.j[k].visible = false;
    // pas de jambes : une traîne de brume qui s'effile, à la Casper
    const hp = a.rig.j.hips || a.rig.j.chest, q = new THREE.Group(); hp.add(q);
    for (const [r, h, y, op] of [[.3, .6, -.3, .5], [.22, .8, -.4, .38], [.12, .95, -.48, .26]]) { const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20, 1, true).rotateX(PI), new THREE.MeshBasicMaterial({ color: '#8cc8e6', transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide })); c.position.y = y; q.add(c); }
    const lum = new THREE.PointLight('#7ac8ff', 0, 4.5); lum.position.y = .9; a.g.add(lum); a.g.scale.multiplyScalar(1.12); const hal = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx('halo', g => rond(g, [[0, 'rgba(180,230,255,.55)'], [.5, 'rgba(120,190,255,.18)'], [1, 'rgba(100,170,255,0)']])), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); hal.scale.set(2.2, 2.6, 1); hal.position.y = 1.0; a.g.add(hal);
    let t = 0, z0 = a.g.position.y, vis = apparait ? 0 : 1; a.halo = { q, lum };
    F.upd.push(dt => { if (!a.g.parent) return; t += dt; vis = Math.min(1, vis + dt * .5 * (a.part ? -2 : 1)); vis = Math.max(0, vis); const fl = .55 + .07 * Math.sin(t * 3.1) + .05 * Math.sin(t * 7.3); a.g.position.y = z0 + .32 + Math.sin(t * 1.6) * .07; q.rotation.y += dt * .8; q.scale.set(1 + .06 * Math.sin(t * 2.2), 1, 1 + .06 * Math.cos(t * 2.2));
      a.g.traverse(o => { if (o.isMesh && o.material.emissive) o.material.opacity = vis * (o.name === 'sprite2d' ? .92 : fl); }); q.children.forEach((c, i) => c.material.opacity = vis * [.34, .24, .16][i] * (.8 + .2 * Math.sin(t * 2 + i))); lum.intensity = vis * 1.6; hal.material.opacity = vis * (.7 + .3 * Math.sin(t * 1.3));
      if (vis > .2 && R() < dt * 9) { const v = B(a.x + (R() - .5) * .7, a.y + (R() - .5) * .5, z0 + .3 + R() * 1.4); S.fx.emit({ x: v.x, y: v.y, z: v.z, vy: .25, l: 1.4, s: .05, s1: .01, k: 2, c: [.6, .85, 1], a: .7 }); } }); };
  const balzac = (apparait = false) => { if (G.f.bz === 2 || F.npcs.m_Balzac) return; const [x, y] = BZ, a = F.npc('m_Balzac', 'balzac', x, y, { ry: -.5, solid: .3, noblob: 1, talk: a => bloque(() => parleBalzac(a)), label: 'Parler au fantôme' }); a.arm = false; fantome(a, apparait); };
  const parleBalzac = async a => { F.face(a, A); const b = (t, m = null) => say('Honoré de Balzac', t, { actor: a, mood: m, face: 'balzac' }), h = (t, m) => hu(t, 'balzac', m), hg = (t, m) => hu(t, 'acolyte', m), n = (G.inv || {}).feuillet || 0;
    if (!G.f.bz) { await b('Ah… un vivant qui ne s’enfuit pas en courant. Voilà qui me change.'); await h('Vous êtes… le fantôme dont parle Monsieur Ratichon ?', 'sad');
      await b('Honoré de Balzac, pour vous servir. Romancier. Je dors ici depuis l’été 1850.'); await b('De mon vivant, j’ai écrit La Comédie humaine : près de cent romans, toute la société de mon temps. Les banquiers, les étudiants, les avares, les ambitieux… tout Paris tient dans mes livres.');
      await b('J’écrivais la nuit, en robe de moine, à la lueur d’une bougie. Et je buvais du café… des cafetières entières. On dit que j’en suis mort. Bah ! Il était excellent.', 'smile');
      await h('Et pourquoi errez-vous encore dans ce cimetière ?'); await b('Parce que j’ai laissé un dernier chapitre inachevé. Chaque nuit, le vent du cimetière disperse mes feuillets dans les allées, et je n’arrive jamais à les rassembler. Un fantôme a les mains bien maladroites.', 'sad');
      await b('Quatre feuillets, Inspecteur. Ils brillent d’une petite lueur dorée dans le brouillard, comme une flamme de bougie. Rapportez-les-moi, et je pourrai enfin écrire le mot « fin ».');
      { const gv = F.npcs.gavroche; if (gv) await say('Agent Gavroche', 'Un vrai fantôme… et poli, en plus. On l’aide, Inspecteur ?', { actor: gv, mood: 'smile', face: 'acolyte' }); } await h('Bien sûr. Nous allons retrouver vos feuillets, Monsieur de Balzac.', 'smile');
      G.f.bz = 1; save(); feuillets(); toast('<b>Affaire de l’au-delà</b> Le dernier chapitre de Balzac : retrouver ses quatre feuillets dans les allées du cimetière', 4200); return; }
    if (n < 4) return b(n ? `Vous en avez ${n}… Il m’en faut quatre. Cherchez dans les allées : ils brillent d’une lueur dorée.` : 'Mes feuillets, Inspecteur… quatre, qui brillent dans le brouillard des allées.', 'sad');
    await b('Mes feuillets ! Tous les quatre ! Mais le vent les a mélangés… Aidez-moi à les remettre dans l’ordre. Lisez-les bien.');
    if (!(await feuilletsBalzac(auto()))) return b('Prenez votre temps, Inspecteur. Les morts ne sont jamais pressés.', 'smile');
    delete G.inv.feuillet; sfx('heal');
    await b('Le soir tombe sur Paris… le jeune homme monte la colline… il regarde la ville… « À nous deux maintenant ! »', 'smile');
    await b('C’est ainsi que finissait mon Père Goriot : Rastignac, ici même, sur la colline du Père-Lachaise, lançant son défi à Paris. Mon dernier chapitre lui fait écho.');
    await b('Vous aussi, Inspecteur, vous lancez un défi à Paris. Ne le laissez pas vous dévorer.', 'smile'); await h('Je ferai de mon mieux, Monsieur de Balzac.', 'smile');
    await b('Il ne me reste qu’un mot à écrire, Inspecteur. Le plus court… et le plus difficile de tous. Merci à vous, et merci au petit chat.', 'smile');
    G.f.bz = 2; save(); F.things = F.things.filter(t => t.a !== a); S.actors.remove(a.g); delete F.npcs.m_Balzac;
    if (await film('a/balzac_fin.mp4')) await fade(false, 700); papillons();
    const gv = F.npcs.gavroche, g = (x, m = 'smile') => gv ? say('Agent Gavroche', x, { actor: gv, mood: m, face: 'acolyte' }) : null;
    if (gv) F.face(gv, A);
    await g('Des papillons… des centaines de papillons bleus ! Il est parti, Inspecteur. Pour de bon, cette fois.', 'sad');
    await hg('Il a écrit le mot « fin ». Après tant d’années à errer dans le brouillard, il peut enfin se reposer.', 'sad');
    await g('Vous croyez qu’il est content de son chapitre ?');
    await hg('J’en suis sûr. Et quelque part, quelqu’un lira peut-être un jour la dernière page de Monsieur de Balzac.', 'smile');
    await g('« À nous deux maintenant ! »… Moi aussi, ça me donne envie de lancer un défi à Paris !', 'smile');
    await hg('Alors relevons-le ensemble, Gavroche. Paris ne se laissera pas dévorer si facilement.', 'smile');
    toast('<b>Affaire de l’au-delà réglée</b> Balzac a terminé son dernier chapitre et repose en paix', 4200); };
  // après le départ de Balzac : quelques papillons bleus veillent encore sur son caveau
  const papillons = () => { if (G.f.bz !== 2) return; const [x, y] = BZ; F.upd.push(dt => { if (R() > dt * 2.2) return; const a = R() * PI * 2, v = B(x + Math.cos(a) * .9, y + Math.sin(a) * .9, .5 + R() * 1.2);
    S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: (R() - .5) * .5, vz: (R() - .5) * .5, vy: .25 + R() * .3, l: 3.2, s: .09, s1: .03, k: 1, c: [.55, .85, 1], a: .85, w: 3 }); }); };
  const feuillets = () => { if (G.f.bz !== 1) return; G.f.fe ||= {}; FEUILLETS.forEach(([x, y], i) => brille(x, y, 'Ramasser le feuillet', () => bloque(async () => { const fe = G.f.fe ||= {}; if (fe[i]) return; fe[i] = 1; sfx('ok'); await donne('feuillet', 'Feuillet de Balzac'); const n = (G.inv || {}).feuillet || 0; await hu(n < 4 ? `Un feuillet couvert d’une écriture serrée. « ${PAGES.find(p => p[1] === [2, 0, 3, 1][i])[0]} » Plus que ${4 - n}.` : 'Le quatrième feuillet ! Retournons voir Monsieur de Balzac.', 'acolyte', 'smile'); save(); }), () => G.f.bz === 1 && !(G.f.fe || {})[i])); };
  // les charrettes ambulantes : trois seulement dans Paris, chacune avec ses douceurs, ses prix et un stock limité (il revient au chapitre suivant)
  const CHARR = {
    quais: { p: [3.6, -3.4], v: ['Mère Pâquerette', 'vieilledame'], st: { limonade: [1, 3], riz: [2, 2], creme: [3, 2] }, bonjour: 'Rafraîchissements ! Limonade bien fraîche, riz au lait de mes vaches, crème caramel !', fin: ['Régalez-vous, mon petit.', 'C’est le lait de ce matin, ça se sent.', 'Revenez quand vous voulez !'] },
    tertre: { p: [1.8, -3.2], v: ['Rosette', 'raton'], st: { pomme: [2, 3], beignets: [2, 2], limonade: [2, 3] }, bonjour: 'Pommes d’amour, beignets chauds ! Ici, à Montmartre, même les peintres s’arrêtent pour goûter.', fin: ['Attention, le caramel colle aux moustaches !', 'Bonne promenade sur la Butte !', 'Ils sont encore tièdes, profitez-en.'] },
    gare_sl: { statique: 1, p: [8.6, -2.95], v: ['Monsieur Brioche', 'canard'], st: { limonade: [2, 3], beignets: [2, 3], gaufre: [3, 2] }, bonjour: 'Pour la route, Inspecteur ? Limonade, beignets, gaufres ! Les voyageurs ont toujours un petit creux.', fin: ['Bon voyage !', 'Et attention au départ, ça siffle fort.', 'Revenez au retour !'] },
    gare_n: { statique: 1, p: [-8.4, -3.75], v: ['Mademoiselle Praline', 'oie'], st: { limonade: [2, 3], creme: [3, 2], pomme: [2, 3] }, bonjour: 'Douceurs pour le voyage ! Crème caramel, pommes d’amour, limonade bien fraîche.', fin: ['Bon retour à Montparnasse !', 'Gardez-en pour le train.', 'Merci, Inspecteur !'] },
    parvis: { p: [2.8, -5.4], v: ['Monsieur Biscotte', 'blaireau'], st: { gaufre: [3, 2], flan: [3, 2], beignets: [1, 3] }, bonjour: 'Gaufres, flan, beignets ! Les meilleurs du parvis, et ce n’est pas Notre-Dame qui dira le contraire.', fin: ['Avec ça, vous tiendrez jusqu’à demain.', 'Merci, Inspecteur. Bon appétit !', 'Prenez une serviette, ça s’effrite.'] },
  };
  const charrette = id => { const C = CHARR[id]; if (!C || !F.gr) return; if (C.statique) { const [nom, kind] = C.v, a = F.npc('m_' + nom, kind, C.p[0], C.p[1], { ry: 0, solid: .3, talk: a => bloque(() => achat(a, id)), label: 'Acheter' }); a.arm = false; return; } const [x0, y0] = C.p, h = F.height(x0, y0, 0), g = new THREE.Group(), M = (c, r = .7, mt = 0, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: mt, ...o });
    const bois = M('#7a5634', .8), bois2 = M('#5a3c22', .85), fer = M('#2c2a2e', .5, .6), cuivre = M('#c06a3a', .35, .7);
    const mesh = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const k = new THREE.Mesh(geo, m); k.position.set(x, y, z); k.rotation.set(rx, ry, rz); k.castShadow = true; g.add(k); return k; };
    const bx = (w, hh, d, x, y, z, m, ry = 0) => mesh(new THREE.BoxGeometry(w, hh, d), m, x, y, z, 0, ry);
    // la caisse, le plateau, les bras, les pieds et la grande roue à rayons
    bx(1.7, .42, .78, 0, .62, 0, bois); for (const yy of [.5, .64, .78]) bx(1.71, .015, .79, 0, yy, 0, bois2); bx(1.86, .05, .9, 0, .86, 0, bois2); for (const [xa, xb] of [[-.85, -.28], [.3, .85]]) { bx(xb - xa, .3, .3, (xa + xb) / 2, 1.03, -.26, bois); bx(xb - xa + .04, .04, .36, (xa + xb) / 2, 1.19, -.26, bois2); }
    for (const zz of [-.3, .3]) mesh(new THREE.CylinderGeometry(.035, .035, 1.3, 8), bois, -1.35, .62, zz, 0, 0, PI / 2 + .12);
    for (const [xx, zz] of [[-.78, -.32], [-.78, .32]]) mesh(new THREE.CylinderGeometry(.035, .03, .44, 8), bois2, xx, .2, zz);
    { const r = .42, w = new THREE.Group(); w.position.set(.45, .44, .44); g.add(w); const tor = new THREE.Mesh(new THREE.TorusGeometry(r, .035, 8, 32), bois); w.add(tor); const cer = new THREE.Mesh(new THREE.TorusGeometry(r + .02, .015, 6, 32), fer); w.add(cer);
      for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, r * 2, 5), bois2); s.rotation.z = i * PI / 12; w.add(s); } w.add(new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, .12, 12).rotateX(PI / 2), bois2)); }
    // les quatre poteaux et l'auvent rayé rouge et crème, au bord festonné
    for (const [xx, zz] of [[-.82, -.36], [.82, -.36], [-.82, .36], [.82, .36]]) bx(.06, 1.3, .06, xx, 1.5, zz, bois2);
    { const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256; const c = cv.getContext('2d'); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#e8d8b4' : '#9a3a3c'; c.fillRect(i * 64, 0, 64, 210); } c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 16; i++) { c.beginPath(); c.arc(16 + i * 32, 256, 46, 0, PI * 2); c.fill(); } const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const aw = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.05), M('#ffffff', .9, 0, { map: t, transparent: true, side: THREE.DoubleSide, alphaTest: .4 })); aw.position.set(0, 2.16, .06); aw.rotation.x = -PI / 2 + .42; aw.castShadow = true; g.add(aw); }
    // l'ardoise
    { const cv = document.createElement('canvas'); cv.width = 384; cv.height = 192; const c = cv.getContext('2d'); c.fillStyle = '#6a4a2a'; c.fillRect(0, 0, 384, 192); c.fillStyle = '#26302c'; c.fillRect(12, 12, 360, 168); c.fillStyle = '#eae6d8'; c.textAlign = 'center'; c.font = '700 40px Georgia, serif'; c.fillText('Rafraîchissements', 192, 78, 340); c.font = '28px Georgia, serif'; c.fillText(id === 'quais' ? 'Limonade · Entremets' : id === 'tertre' ? 'Pommes d’amour · Beignets' : 'Gaufres · Flan · Beignets', 192, 132, 340); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const ar = mesh(new THREE.PlaneGeometry(.44, .22), new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), .6, 1.38, -.12, -.12, 0, 0); ar.castShadow = false; }
    // les bouteilles, les bocaux, la bouilloire de cuivre, la lanterne, et ce qui se vend ici
    const verre = M('#9ad6c0', .08, 0, { transparent: true, opacity: .7 }), bouch = M('#e8e0d0', .6);
    for (let i = 0; i < 3; i++) { const xx = -.76 + i * .12; mesh(new THREE.CylinderGeometry(.045, .05, .26, 10), verre, xx, 1.34, -.26); mesh(new THREE.CylinderGeometry(.018, .03, .1, 8), verre, xx, 1.52, -.26); mesh(new THREE.CylinderGeometry(.022, .022, .03, 8), bouch, xx, 1.58, -.26); mesh(new THREE.BoxGeometry(.06, .07, .005), M('#d8c08a', .9), xx, 1.3, -.21); }
    for (const xx of [-.38, .4]) { mesh(new THREE.CylinderGeometry(.07, .07, .18, 14), M('#e8eef0', .1, 0, { transparent: true, opacity: .45 }), xx, 1.3, -.26); mesh(new THREE.CylinderGeometry(.06, .06, .12, 12), M(xx < 0 ? '#e8d8b0' : '#d89040', .8), xx, 1.27, -.26); }
    mesh(new THREE.SphereGeometry(.1, 14, 10), cuivre, .7, 1.32, -.3); mesh(new THREE.CylinderGeometry(.06, .08, .05, 12), fer, .7, 1.22, -.3); mesh(new THREE.CylinderGeometry(.012, .012, .5, 6), fer, .74, 1.5, -.34);
    { const l = mesh(new THREE.SphereGeometry(.06, 12, 8), new THREE.MeshBasicMaterial({ color: '#ffcf7a' }), .78, 1.66, .36); mesh(new THREE.CylinderGeometry(.05, .07, .05, 8), fer, .78, 1.74, .36); mesh(new THREE.CylinderGeometry(.006, .006, .3, 4), fer, .78, 1.9, .36); }
    const dore = M('#c8843a', .7), creme = M('#f2d98a', .7), terre = M('#a8502e', .6), panier = M('#a07a46', .9);
    const vend = Object.keys(C.st);
    vend.forEach((k, i) => { const xx = -.55 + i * .55, zz = .14, yy = .89;
      if (k === 'gaufre') for (let j = 0; j < 3; j++) mesh(new THREE.BoxGeometry(.16, .025, .12), dore, xx - .08 + j * .08, yy + .02 + j * .025, zz, 0, j * .3);
      else if (k === 'beignets') { mesh(new THREE.CylinderGeometry(.18, .14, .08, 14), panier, xx, yy + .04, zz); for (let j = 0; j < 5; j++) mesh(new THREE.TorusGeometry(.045, .022, 6, 12), dore, xx + Math.cos(j * 1.3) * .08, yy + .1 + (j % 2) * .02, zz + Math.sin(j * 1.3) * .06, PI / 2 - .3, 0, 0); }
      else if (k === 'flan') for (let j = 0; j < 3; j++) mesh(new THREE.CylinderGeometry(.1, .1, .07, 3, 1, false, 0, PI / 3), creme, xx - .1 + j * .1, yy + .04, zz, 0, j, 0);
      else if (k === 'pomme') for (let j = 0; j < 4; j++) { mesh(new THREE.SphereGeometry(.05, 12, 10), M('#9a2a1a', .25), xx - .12 + j * .08, yy + .05, zz); mesh(new THREE.CylinderGeometry(.006, .006, .12, 4), panier, xx - .12 + j * .08, yy + .14, zz); }
      else if (k === 'riz' || k === 'creme') for (let j = 0; j < 3; j++) { mesh(new THREE.CylinderGeometry(.05, .045, .08, 12), terre, xx - .1 + j * .1, yy + .04, zz); mesh(new THREE.CylinderGeometry(.044, .044, .01, 12), k === 'riz' ? M('#f4ecd8', .9) : M('#d8a040', .4), xx - .1 + j * .1, yy + .08, zz); }
      else if (k === 'limonade') for (let j = 0; j < 3; j++) mesh(new THREE.CylinderGeometry(.04, .045, .22, 10), verre, xx - .1 + j * .1, yy + .11, zz); });
    { const c2 = bx(.42, .24, .3, 1.15, .12, .2, bois2); for (let j = 0; j < 4; j++) mesh(new THREE.CylinderGeometry(.035, .035, .26, 8), verre, 1.02 + (j % 2) * .12, .36, .14 + (j >> 1) * .12); mesh(new THREE.CylinderGeometry(.13, .11, .22, 14), bois2, -.35, .11, .42); }
    g.position.copy(B(x0, y0, h)); g.scale.setScalar(1.15); S.props.add(g); (F.xbz ||= []).push([x0, y0]); /* derrière la charrette, on ne verrait que des têtes */ (F.xb ||= []).push([x0 - .6, y0, .62], [x0 + .3, y0, .62], [x0 + 1.3, y0 - .25, .35], [x0 - 1.35, y0, .4]);
    const [nom, kind] = C.v, a = F.npc('m_' + nom, kind, ...(() => { /* à côté de sa charrette, bien en vue (pas caché derrière le comptoir) */ for (const dx of [-1.55, 1.75, -1.9, 2.1]) if (F.cell(x0 + dx, y0 + .15)) return [x0 + dx, y0 + .15]; return [x0 - .1, y0 + .8]; })(), { ry: 0, solid: .3, talk: a => bloque(() => achat(a, id)), label: 'Acheter' }); a.arm = false; F.things[F.things.length - 1].r = 2.0;
  };
  const achat = async (a, id) => { const C = CHARR[id], [nom, kind] = C.v; F.face(a, A); const dire = (t, mo = 'smile') => say(nom, t, { actor: a, mood: mo, face: kind });
    const K = G.stk ||= {}; if (K._ch !== G.chap) { for (const k in K) delete K[k]; K._ch = G.chap; }
    await dire(C.bonjour);
    const img = k => FOOD['IMG_' + k.toUpperCase()];
    await echoppe({ titre: `${nom} · Échoppe de ravitaillement`, sous: () => `Bourse : ${G.francs || 0} F · Pour les petits creux !`,
      items: () => Object.entries(C.st).map(([k, [px, n0]]) => { const r = K[id + k] ?? n0, I = G.inv || {}; return { k, img: img(k), nom: ALIM[k][0], prix: px, reste: r, bloque: r <= 0 ? 'Épuisé' : (I[k] || 0) >= 3 ? 'Déjà trois dans la sacoche' : null }; }),
      acheter: async k => { const [px, n0] = C.st[k], r = K[id + k] ?? n0; if ((G.francs || 0) < px) { sfx('no'); return `C’est ${px} franc${px > 1 ? 's' : ''}, mon petit. Votre bourse est trop légère.`; }
        G.francs -= px; K[id + k] = r - 1; G.inv ||= {}; G.inv[k] = (G.inv[k] || 0) + 1; sfx('pieces'); save(); return `${ALIM[k][0]} : dans la sacoche ! ${C.fin[R() * C.fin.length | 0]}`; } });
  };
  // ------------------------------------------------------------- les gares : Saint-Lazare et la gare du Nord, reliées par la Petite Ceinture
  const GARES = { sl: { nom: 'Montparnasse', vers: 'n', hall: 'gare_sl', fac: 'gare_sl_f', quai: 'quai_sl_' }, n: { nom: 'la gare du Nord', vers: 'sl', hall: 'gare_n', fac: 'gare_n_f', quai: 'quai_n_' } };
  const PRIX_TRAIN = 3;
  const chefDeGare = (id, x, y) => { const g = id === 'gare_sl' ? 'sl' : 'n', D = GARES[g], A_ = GARES[D.vers];
    pnj('chef' + g, 'agent', x, y, 'Le chef de gare', a => bloque(async () => { F.face(a, A); const c = (t, m = 'smile') => say('Le chef de gare', t, { actor: a, mood: m, face: 'agent' });
      if (G.billet) return c(`Votre billet est pour ${GARES[G.billet.vers].nom}, voiture ${G.billet.v}. Le train attend sur la voie 1, au bout du hall. Vérifiez bien le numéro de voiture !`);
      await c(`Bienvenue à ${D.nom} ! Le train de la Petite Ceinture part pour ${A_.nom} : ${PRIX_TRAIN} francs la place, en seconde.`);
            let pris = false; await echoppe({ titre: `Le chef de gare · Billets pour ${A_.nom}`, sous: () => `Bourse : ${G.francs || 0} F · Seconde classe, un trajet`,
        items: () => [{ k: 'billetT', img: billetImg({ de: g, vers: D.vers, v: 1 }), nom: `Billet pour ${A_.nom}`, prix: PRIX_TRAIN, reste: null, bloque: G.billet ? 'Vous avez déjà votre billet' : null }],
        acheter: async () => { if ((G.francs || 0) < PRIX_TRAIN) { sfx('no'); return 'Votre bourse est un peu légère : trois francs.'; } G.francs -= PRIX_TRAIN; G.billet = { de: g, vers: D.vers, v: 1 + (R() * 4 | 0) }; G.inv ||= {}; G.inv.billetT = 1; sfx('pieces'); save(); pris = true; return `Voici votre billet : voiture ${G.billet.v}.`; } });
      if (!pris) return c('Comme vous voudrez. Bon séjour à Paris !');
      await c(`Voici, Inspecteur : voiture ${G.billet.v}. Les numéros sont sur les plaques émaillées, de chaque côté des voitures. Ne vous trompez pas, le contrôleur est intraitable !`); }), { ry: 0 }); };
  const quaiScene = (g, seg) => { const D = GARES[g], cx = S.m.cam.look[0], y0 = -4;
    // les bords : à gauche on revient (vers le hall au premier tronçon), à droite on longe le train
    const gch = seg === 1 ? [D.hall, [0, 1.0]] : [D.quai + (seg - 1), D_], dr = seg < 3 ? [D.quai + (seg + 1), G_] : null;
    sortie((x, y) => x < cx - 6 && auBout(x, y, -1, 0), gch, null, [cx - 5.3, y0, -1, 0]); if (dr) sortie((x, y) => x > cx + 6 && auBout(x, y, 1, 0), dr, null, [cx + 5.3, y0, 1, 0]);
    for (const k in S.m.pts) { const m = /^voiture(\d)$/.exec(k); if (!m) continue; const n = +m[1], p = S.m.pts[k]; if (Math.abs(p[0] - cx) > 17) continue;
      // on monte par une des portières, sous les plaques de numéro (aux deux bouts de la voiture) ou au milieu
      for (const dx of [-3.9, 0, 2.34]) F.thing(p[0] + dx, 1.3, 1.5, `Prendre la voiture ${n}`, () => bloque(() => monter(g, n))); }
    if (seg === 1) pnj('ctrl' + g, 'agent', cx + 2.5, .6, 'Le contrôleur', a => bloque(() => say('Le contrôleur', G.billet ? `Voiture ${G.billet.v}, Inspecteur ? Suivez les plaques émaillées le long du quai.` : 'Pas de billet, pas de voyage ! Le chef de gare vend les billets dans le hall.', { actor: a, face: 'agent', mood: 'smile' })), { ry: PI });
  };
  const monter = async (g, n) => { const c = t => say('Le contrôleur', t, { face: 'agent' });
    if (!G.billet || G.billet.de !== g) return c('Votre billet, s’il vous plaît ! … Pas de billet ? Le chef de gare en vend dans le hall.');
    if (G.billet.v !== n) return c(`Votre billet est pour la voiture ${G.billet.v}, Inspecteur, pas la ${n}. ${G.billet.v > n ? 'Plus loin sur le quai !' : 'Revenez un peu en arrière !'}`);
    const D = GARES[G.billet.vers]; delete G.billet; await donne('billetT', '', -1); save(); sfx('door'); await c('Voiture ' + n + ', c’est bien ça. En voiture, Inspecteur !');
    sfx('sifflet'); await sleep(900);
    // le voyage : la vidéo de Germain, avec son propre son (pas de musique) ; on dort dans le train, on arrive en pleine forme
    F.lock++; try { if (!(await film('a/train.mp4', 'muet'))) { await fade(true, 600); banner('Chemin de fer de Ceinture', 'Direction ' + D.nom); await sleep(2200); } } finally { F.lock--; }
    G.fat = 100; relance('gare'); await go(D.quai + '1'); toast('<b>Bien dormi !</b> Hugo et Gavroche se sont reposés pendant le voyage : forces au maximum', 3800); };
  // le guichet du métro : Madame Poinçon, la furette guichetière, vend les tickets (2 francs le trajet, quatre au plus en poche)
  const POINCON = 'Madame Poinçon';
  const guichet = (gx, gy) => { const g = new THREE.Group(), M = (c, r = .75, mt = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: mt }), bois = M('#4a2c18', .6), bois2 = M('#6a4224', .5), fonce = M('#2e1a0e', .8), laiton = M('#c9a24a', .35, .7);
    const bx = (w, h, d, x, y, z, m) => { const k = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; g.add(k); return k; };
    bx(1.5, .54, .5, 0, .27, 0, bois); bx(1.6, .05, .6, 0, .565, 0, bois2); for (const x of [-.48, 0, .48]) bx(.4, .36, .02, x, .29, .26, fonce); bx(1.56, .07, .04, 0, .06, .27, fonce);
    for (const q of [-1, 1]) { bx(.08, 1.25, .08, q * .74, 1.3, -.22, bois); bx(.12, .1, .12, q * .74, 1.97, -.22, bois2); }
    bx(1.62, .05, .1, 0, 1.58, -.22, bois2);
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 220; const c2 = cv.getContext('2d'), tx = new THREE.CanvasTexture(cv), ecr = () => { c2.fillStyle = '#1d3f86'; c2.fillRect(0, 0, 1024, 220); c2.strokeStyle = '#d8b65a'; c2.lineWidth = 12; c2.strokeRect(16, 16, 992, 188); c2.fillStyle = '#f6f0dc'; c2.font = '700 120px Almendra, Georgia, serif'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillText('BILLETS', 512, 114, 900); tx.needsUpdate = true; }; ecr(); document.fonts?.load('700 120px Almendra').then(ecr).catch(() => { }); tx.colorSpace = THREE.SRGBColorSpace;
    const pan = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .32), new THREE.MeshBasicMaterial({ map: tx, color: '#c8c8c8' })); pan.position.set(0, 1.8, -.17); g.add(pan); bx(1.56, .36, .04, 0, 1.8, -.2, fonce);
    for (let i = 0; i < 3; i++) { const t = bx(.17, .012, .1, .42 + i * .006, .6 + i * .013, .08 - i * .01, M('#efe0b8', .9)); t.rotation.y = .2 + i * .15; }
    const lampe = new THREE.Mesh(new THREE.SphereGeometry(.07, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffd98a' })); lampe.position.set(-.55, 1.48, -.1); g.add(lampe); bx(.02, .1, .02, -.55, 1.53, -.1, laiton);
    const sonnette = new THREE.Mesh(new THREE.SphereGeometry(.05, 14, 8, 0, PI * 2, 0, PI / 2), laiton); sonnette.position.set(-.45, .59, .12); g.add(sonnette);
    g.position.copy(B(gx, gy, F.height(gx, gy, 0))); S.props.add(g);
    (F.xb ||= []).push([gx - .55, gy, .42], [gx, gy, .42], [gx + .55, gy, .42]);
    const f = F.npc('m_' + POINCON, 'furet', gx + .05, gy + .5, { ry: Math.atan2(-7 - gx, -(-4.8 - gy - .5)) * .4, solid: 0, talk: a => bloque(() => vente(a)), label: 'Acheter un ticket' }); f.arm = false; F.things[F.things.length - 1].r = 1.9;
  };
  const vente = async a => { F.face(a, A); const dire = (t, mo = null) => say(POINCON, t, { actor: a, mood: mo, face: 'furet' });
    if (!G.f.poin) { G.f.poin = 1; await dire('Guichet du Métropolitain. Un trajet, deux francs. Le contrôleur poinçonne votre ticket avant de monter.'); await dire('Et quatre tickets au plus par voyageur. C’est le règlement de la Compagnie, pas le mien.'); }
    const I = G.inv ||= {}, n = I.ticket || 0, f = G.francs || 0;
    if (n >= 4) return dire('Vous avez déjà quatre tickets, Inspecteur. Pas un de plus : règlement de la Compagnie.');
    if (f < 2) return dire('Deux francs le trajet. Revenez quand votre bourse sera moins légère.', 'angry');
    await echoppe({ titre: 'Guichet du Métropolitain', sous: () => `Bourse : ${G.francs || 0} F · Titres de transport · quatre au plus`,
      items: () => { const n = (G.inv || {}).ticket || 0; return [1, 2, 3, 4].map(q => ({ k: q, img: IMG_TICKET, pile: q, legende: q > 1 ? `${q} tickets` : '1 ticket', prix: 2 * q, reste: null, bloque: n + q > 4 ? (n ? `Vous en avez déjà ${n} : quatre au plus` : 'Quatre au plus') : null })); },
      acheter: async q => { if ((G.francs || 0) < 2 * q) { sfx('no'); return `${2 * q} francs, Inspecteur. Votre bourse est trop légère.`; } G.francs -= 2 * q; G.inv ||= {}; G.inv.ticket = (G.inv.ticket || 0) + q; sfx('pieces'); save(); const t = G.inv.ticket; return `Voilà. ${t} ticket${t > 1 ? 's' : ''} en poche. Ne les perdez pas : je ne rembourse pas.`; } });
  };
  const ctrlDit = (L, a = F.npcs['m_Contrôleur']) => { let i; do i = L[R() * L.length | 0]; while (L.length > 1 && i === ctrlDer); ctrlDer = i; return say('Contrôleur', CTRL[i], { actor: a, mood: null, face: 'agent' }); };
  // sur le quai : le contrôleur parle tout seul dès qu'on arrive, puis de temps en temps ; Hugo et Gavroche se moquent gentiment de son entrain (sans voix)
  const crie = (a, t, sec, voix) => { const e = el('<div class="crie"><b></b></div>', $('#ui')); e.querySelector('b').textContent = t; BUL.push(e); let v = null; if (voix && soundOn()) { v = new Audio(voix); v.play().catch(() => { }); }
    const t0 = performance.now(); let u = 0; a.talk = 9; F.upd.push(() => { if (!e.isConnected) return; u = (performance.now() - t0) / 1000; const w = a.g.getWorldPosition(new THREE.Vector3()); w.y += (a.rig?.h || 1.5) * a.g.scale.y + .25 + (a.porteur ? 1.15 : 0); const q = S.screen(w); e.style.transform = `translate(${q.x}px,${q.y}px)`; e.hidden = !enBarque && (!!F.lock || $('#hud').hidden); if (u > sec) { a.talk = 0; e.remove(); } }); return new Promise(r => setTimeout(r, sec * 1000)); };
  const MOQ = [[['g', 'Eh bien… j’en connais un qui est ravi de travailler.'], ['h', 'On sent la passion du métier, c’est sûr.']], [['h', 'Quel enthousiasme…'], ['g', 'Il a dû poinçonner un million de billets aujourd’hui.']], [['g', 'Je crois qu’il dort debout, Inspecteur. Comme les chevaux.']], [['h', 'Si le métro roulait comme il parle, on arriverait demain.'], ['g', 'Après-demain, Inspecteur.']], [['g', 'Un jour, je lui apporterai un croissant. Ça le réveillera peut-être.']], [['h', 'Il faudrait lui offrir des vacances, à ce brave homme.'], ['g', 'Ou un café. Un très grand café.']]];
  let moqDer = -1;
  const quaiVie = () => { const c = F.npcs['m_Contrôleur']; if (!c) return; let t = 1.4, occ = false;
    const tour = async () => { occ = true; try { let i; do i = 2 + (R() * 4 | 0); while (i === ctrlDer); ctrlDer = i; await crie(c, CTRL[i], 4.2); if (R() < .65 && F.npcs['m_Contrôleur'] === c) { await sleep(900); let j; do j = R() * MOQ.length | 0; while (j === moqDer); moqDer = j; for (const [q, x] of MOQ[j]) { if (F.npcs['m_Contrôleur'] !== c) break; await crie(q === 'g' ? (F.npcs.gavroche || A) : A, x, 3.4); } } } finally { occ = false; t = 22 + R() * 14; } };
    F.upd.push(dt => { if (occ || F.lock || $('#hud').hidden) return; t -= dt; if (t <= 0) tour(); }); };
  ENQ['Contrôleur'] = async (a, t) => { if (!G.f.ctl) { G.f.ctl = 1; return say('Contrôleur', t, { actor: a, mood: 'smile', face: 'agent' }); } return ctrlDit([2, 3, 4, 5], a); };
  // dans la rame, Hugo et Gavroche se rappellent ce qu'ils vont faire (sans voix)
  // dans la rame : un petit échange court, une inquiétude de Gavroche ou une remarque sur l'enquête du moment, jamais deux fois de suite le même
  const RAME = {
    1: [[0, 'Vous croyez qu’on retrouvera vite Monsieur Tesla, Inspecteur ?', 'Chaque piste compte. On y arrivera.'], [0, 'Ça secoue, ces wagons ! Mes moustaches en tremblent.', 'Accroche-toi, on arrive bientôt.']],
    2: [[() => (G.inv || {}).gant || G.f.b1, 'Ce gant noir… il sentait le charbon, vous avez remarqué ?', 'Le charbon, ou le gaz. Retiens-le.'], [0, 'Et si Monsieur Tesla avait froid, là où il se cache ?', 'Il est malin. Il a sûrement prévu.']],
    3: [[() => G.f.b3, 'Un bal masqué… je n’ai jamais dansé, moi.', 'On n’y va pas pour danser, Gavroche.'], [() => G.f.b1, 'Le Baron me donne la chair de poule.', 'À moi aussi. Raison de plus pour le surveiller.']],
    4: [[() => G.f.b4, 'Les catacombes… vous êtes sûr qu’on en ressort ?', 'Avec une lanterne et un bon chat, oui.'], [() => G.f.v1, 'Des os partout, Inspecteur. Partout !', 'Ils ne mordent plus, promis.']],
    5: [[() => G.f.tis, 'La Comtesse a l’air si triste depuis l’enlèvement…', 'On le lui ramènera, son pensionnaire.'], [() => G.f.tis && !G.f.t0, 'Ce tissu à carreaux, je l’ai déjà vu quelque part…', 'Moi aussi. Ça va nous revenir.']],
    6: [[() => G.f.t0, 'Truffe, un traître… je n’arrive pas à y croire.', 'Moi non plus. Mais les indices ne mentent pas.'], [() => G.f.b4, 'Et si le Baron savait déjà qu’on le suit ?', 'Alors il faudra être plus rapides que lui.']],
    7: [[() => G.f.t1, 'L’usine à gaz… j’ai le ventre noué, Inspecteur.', 'Reste près de moi. On y va ensemble.'], [() => G.f.t1, 'Vous pensez que Monsieur Tesla nous attend ?', 'J’en suis sûr. Tiens bon, Gavroche.']]
  }, RAME0 = [[0, 'Vous entendez ? Les rails chantent.', 'Paris a mille voix, Gavroche.'], [0, 'On arrive bientôt ?', 'Deux stations. Patience.']];
  const recap = async k => { if (!G.mis || !G.mis.t || G.f.fin) return; const g = F.npcs['m_Agent Gavroche'], ga = (t, mo = 'sad') => say('Agent Gavroche', t, { actor: g, mood: mo, face: 'acolyte' }), h = t => say(HUGO, t, { face: 'acolyte', moi: 1 }); const n = G.mvis || 0;
    // seulement ce que Hugo et Gavroche savent déjà à ce moment de l'histoire
    const L = [...(RAME[G.chap] || []), ...RAME0].filter(([c]) => !c || c()), [, q, r] = L[n % L.length]; await ga(q); await h(r); };
  const trajet = async () => { const c0 = F.npcs['m_Contrôleur'];
    if (!auto() && !((G.inv || {}).ticket > 0)) { F.lock++; try { if (c0) F.face(c0, A); await say('Contrôleur', 'Billets, s’il vous plaît ! … Pas de ticket, Inspecteur ? Le guichet de Madame Poinçon est au pied de l’escalier. Deux francs le trajet.', { actor: c0, face: 'agent' }); } finally { F.lock--; } return; }
    const k = await planMetro(); if (!k) return; if (!auto()) { await donne('ticket', '', -1); sfx('clink'); const n = (G.inv || {}).ticket || 0; toast(`<b>Ticket poinçonné</b> · ${n ? n + ' ticket' + (n > 1 ? 's' : '') + ' en poche' : 'plus aucun ticket en poche'}`); save(); } F.lock++; if (F.npcs['m_Contrôleur']) await ctrlDit([0, 1]); G.station = k; await go('rame'); banner('Métropolitain', 'Direction ' + STA[k]); const t0 = performance.now(); await sleep(1800); await recap(k); await sleep(Math.max(600, 7200 - (performance.now() - t0))); G.mvis = (G.mvis || 0) + 1; await go('metro'); F.lock--; };
  // le plan de la ligne, façon métro parisien : un trait, des stations en pastilles ; on touche celle où l'on veut aller
  const LIGNE = ['gare_sl_f', 'champ', 'arc', 'rivoli', 'opera', 'pigalle', 'gare_n_f', 'lepic', 'parvis', 'salpe_f', 'marais', 'vosges', 'lachaise'];
  const planMetro = () => { if (window.__auto) return Promise.resolve(Object.keys(STA).find(k => k !== G.station)); F.lock++;
    if (!document.getElementById('ligne-css')) el(`<style id="ligne-css">
.ligne{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(8,5,16,.62);backdrop-filter:blur(3px)}
.ligne .carte{position:relative;width:min(94vw,980px);padding:22px 22px 18px;border-radius:18px;background:linear-gradient(180deg,#f7efdc,#eadcbc);box-shadow:0 0 0 3px #2c4c94,0 0 0 6px #e8d8b0,0 18px 40px rgba(0,0,0,.55);color:#1d2340;font-family:'Alegreya Sans',sans-serif}
.ligne h3{display:flex;align-items:center;gap:12px;margin:0 0 6px;font:700 22px Almendra,Georgia,serif;color:#1d2340}.ligne h3 b{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#2c4c94;color:#fff;font:800 19px 'Alegreya Sans',sans-serif}
.ligne .trace{position:relative;display:flex;justify-content:space-between;align-items:center;margin:118px 92px 26px 18px;height:12px}
.ligne .trace::before{content:'';position:absolute;left:10px;right:10px;top:50%;height:12px;margin-top:-6px;border-radius:6px;background:#2c4c94}
.ligne .st{position:relative;z-index:1;width:30px;height:30px;padding:0;border-radius:50%;background:#fff;border:5px solid #1d2340;cursor:pointer;transition:transform .15s}
.ligne .st span{position:absolute;left:50%;bottom:34px;transform-origin:0 50%;transform:rotate(-42deg);white-space:nowrap;font:700 17px 'Alegreya Sans',sans-serif;color:#1d2340}
.ligne .st.ici{background:#e8b04a;transform:scale(1.25)}.ligne .st.ici span{color:#a0601a}.ligne .st:not(.ici):active,.ligne .st:not(.ici):hover{transform:scale(1.3);background:#cfe0ff}
.ligne .bas{display:flex;justify-content:space-between;align-items:center;gap:10px;font:500 15px 'Alegreya Sans',sans-serif;color:#4a4a66}.ligne .bas button{padding:9px 18px;border-radius:20px;border:2px solid #2c4c94;background:#fff;color:#2c4c94;font:700 16px 'Alegreya Sans',sans-serif}
@media (max-aspect-ratio:1/1){.ligne .carte{width:min(92vw,440px)}.ligne .trace{flex-direction:column;height:min(62vh,560px);width:12px;margin:14px 0 16px 34px}.ligne .trace::before{left:50%;right:auto;top:10px;bottom:10px;width:12px;height:auto;margin:0 0 0 -6px}
.ligne .st span{left:40px;bottom:auto;top:50%;transform:translateY(-50%)}}
</style>`, document.head);
    return new Promise(res => { const w = el(`<div class="ligne"><div class="carte"><h3><b>M</b>Métropolitain — choisis ta station</h3><div class="trace">${LIGNE.map(k => `<button class="st${k === G.station ? ' ici' : ''}" data-k="${k}"><span>${STA[k]}${k === G.station ? ' · ici' : ''}</span></button>`).join('')}</div><div class="bas"><span>Tu es à la station <b>${STA[G.station] || ''}</b></span><button class="reste">Rester sur le quai</button></div></div></div>`, document.body);
      const fin = k => { w.remove(); F.lock--; res(k); }; sfx('ok');
      w.querySelectorAll('.st').forEach(b => b.addEventListener('click', () => { if (b.dataset.k === G.station) return; sfx('ok'); fin(b.dataset.k); })); w.querySelector('.reste').addEventListener('click', () => { sfx('no'); fin(null); }); }); };
  // les voyageurs du quai : une fois assis sur les bancs, la fois suivante debout à attendre la rame ; un contrôleur devant la rame
  const VOY = [['Voyageuse', 'chatte', 'Encore deux minutes et la rame arrive. Le métro, c’est le progrès !'], ['Voyageur', 'cure', 'Je descends à la Cité. Les cloches de Notre-Dame m’attendent.'], ['Voyageuse', 'laitiere', 'Mes bidons de lait voyagent en métro, maintenant. Plus de charrette !'], ['Voyageur', 'facteur', 'Un télégramme pour l’Étoile. Pressé, pressé !'], ['Voyageuse', 'herboriste', 'Ce souterrain sent la pierre mouillée… et le charbon.'], ['Écolier', 'garcon', 'Je compte les stations : neuf ! Je les connais toutes par cœur.'], ['Écolière', 'fille', 'Ma maman dit que le métro va jusqu’au bout du monde. Enfin, jusqu’au Père-Lachaise.'], ['Voyageur', 'ermite', 'Bêêê… pardon. Le métro me donne le tournis.']];
  function voyageurs() { const P = S.m.pts, n = Object.keys(STA).indexOf(G.station) + (G.mvis || 0), L = VOY.map((v, i) => VOY[(i + n * 3) % VOY.length]);
    const c = P.rame; dit('Contrôleur', 'agent', c[0] - .9, c[1] - 1.0, 'Billets, s’il vous plaît ! … Ah, Inspecteur, c’est vous. Montez donc, la rame part bientôt.', { fixe: 1, vers: [c[0] + .4, c[1] - 4] });
    if (n % 2 === 0) { let i = 0; for (const k of ['banc0', 'banc1']) { const [x, y] = P[k]; for (const q of [-.42, .42]) { if (i > 2) break; const [nm, kd, t] = L[i++]; dit(nm + ' ' + i, kd, x + q, y + .04, t, { assis: .47, vers: [x + q, y - 3], brut: 1, nom: nm }); } } }
    else for (const [j, [x, y]] of [[0, [-2.6, .2]], [1, [1.2, .4]], [2, [3.6, -.2]]]) { const [nm, kd, t] = L[j]; dit(nm + ' ' + (j + 1), kd, x, y, t, { fixe: 1, vers: [x, y + 3], nom: nm }); } }

  const porte = (p, txt, to, r = 1.5) => F.thing(p[0], p[1], r, txt, async () => { sfx('door'); await go(...to); });
  // le point d'exclamation : ce personnage a une mission secondaire à confier, ou attend qu'on revienne le voir
  const aMission = (a, nom, kind) => { const f = AFFK[kind]; let q = null;
    if (f && CAUSE[kind] && CAUSE[kind].nom === nom) q = () => { const e = etat(f[0]); return e === 0 || e === 2; };
    else if (nom === 'Monsieur Eiffel') q = () => G.f.b1 && !G.f.sp && !(G.f.cb && !G.f.fin);
    if (q) setTimeout(() => marqueQ(a, '!', q), 0); };
  // ---- quête annexe de la Salpêtrière (après le chapitre 2) : l'homme blessé dans l'explosion de l'horlogerie Cadence,
  // les trois réverbères qui clignotent en bleu, et le dépôt secret du Baron sur les quais
  const annexe = (t, d, lieu) => { if (!G.misP && G.mis && !G.mis.annexe) G.misP = G.mis; mission(t, d, lieu); G.mis.annexe = 1; (G.qs ||= {}).salpe = { t: 'Le mystère de la Salpêtrière', d, ok: 0 }; };
  const finAnnexe = () => { const m = G.misP; G.misP = null; (G.qs ||= {}).salpe = { t: 'Le mystère de la Salpêtrière', d: 'Quête terminée : le dépôt du Baron est ouvert et la lampe de Tesla est dans la sacoche.', ok: 1 }; if (m) mission(m.t, m.d, m.lieu); };
  const LITS = [ // [modèle, nom, fiche]
    ['maladeCastor', 'Madame Castagne', 'Blanchisseuse, rue Mouffetard. Toux tenace depuis la Toussaint. Tisane de thym, cataplasmes chauds. Repos.'],
    ['maladeCrapaud', 'Monsieur Grenouillet', 'Batelier du canal Saint-Martin. Tombé à l’eau en plein mois de février. Grosse fièvre, frissons. Bouillon et couvertures.'],
    ['maladeCerf', 'Monsieur Cervin', 'Cocher de fiacre. Mal de dos à force de tenir les rênes. Ventouses matin et soir.'],
    ['maladeRaton', 'Madame Ratounette', 'Marchande des quatre-saisons. Une vilaine entorse en glissant sur un trognon de chou. Bandage serré.'],
    ['maladeBlaireau', 'Monsieur Blairon', 'Ramoneur. A respiré trop de suie. Air pur, fenêtre ouverte, et défense de fumer la pipe !'],
    ['maladeBouc', 'Monsieur Barbichon', 'Fromager des Halles. Indigestion de camembert. Diète sévère : eau de riz.'],
    ['maladeHamster', 'Mademoiselle Noisette', 'Petite couturière. S’est piqué le doigt, qui a gonflé. Pansement à l’alcool camphré. Sort demain.'],
    ['firmin', 'Firmin', 'Firmin Lagache, allumeur de réverbères à la Compagnie du gaz. Amené en pleine nuit depuis la Butte Montmartre : explosion à l’Horlogerie Cadence, place du Moulin. Brûlures légères aux mains, bosse au front, œil poché. Ne veut parler à personne.'],
    ['maladeTortue', 'Monsieur Carapace', 'Rentier, quatre-vingt-dix ans. Fatigue générale. Ne se plaint de rien, dort beaucoup.'],
    ['maladeHerisson', 'Monsieur Piquet', 'Brossier, rue Saint-Denis. Rhume des foins. Mouchoirs en quantité.'],
  ];
  const coucher = (a, x, y, s, z) => { // un malade allongé dans son lit, la tête sur l'oreiller, sous les draps
    a.fixe = 1; a.sit = false; a.solid = 0; for (const j of ['footL', 'footR', 'handL', 'handR']) a.rig?.j?.[j]?.scale.setScalar(.01); const h = (a.rig?.h || 1.5) * a.g.scale.y, m = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, s), new THREE.Vector3(s, 0, 0), new THREE.Vector3(0, 1, 0));
    a.g.rotation.setFromRotationMatrix(m); a.g.position.copy(B(x - s * (h - .05), y, z));
    // seule la tête dépasse : le corps est masqué, et le drap remonte jusqu'au menton
    const J = a.rig?.j?.head; if (J) a.g.traverse(o => { if (!o.isMesh) return; let q = o; while (q && q !== J) q = q.parent; if (!q) { o.visible = false; o.castShadow = false; } });
    const dr = new THREE.Mesh(DRAP.g, DRAP.m); dr.position.copy(B(x - s * .62, y, .62)); dr.receiveShadow = true; S.props.add(dr); return a; };
  // le bord du drap, bombé, entre la couverture et l'oreiller
  const DRAP = { m: new THREE.MeshStandardMaterial({ color: '#c9b6a6', roughness: 1 }), g: (() => { const g = new THREE.BoxGeometry(.62, .43, 1.18, 14, 10, 24), P = g.attributes.position, v = new THREE.Vector3(), H = [.31, .215, .59], q = .14; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const c = ['x', 'y', 'z'].map((k, n) => Math.max(-H[n] + q, Math.min(H[n] - q, v[k]))), d = new THREE.Vector3(v.x - c[0], v.y - c[1], v.z - c[2]); if (d.lengthSq() > 1e-8) d.setLength(q); P.setXYZ(i, c[0] + d.x, c[1] + d.y + .215 + Math.sin(v.z * 17) * .008, c[2] + d.z); } g.computeVertexNormals(); return g; })() };
  // la photo du malade dans son lit (dessinée par Germain), montrée pendant qu'on lit sa fiche ; elle s'efface ensuite
  const photoLit = i => { if (i > 10) return null; const pp = el(`<div class="papier"><div style="width:min(64vw,58vh);aspect-ratio:1;border-radius:10px;background:url(i/lits_hopital.webp) ${(i % 4) * 100 / 3}% ${((i / 4) | 0) * 50}%/400% 300% no-repeat;box-shadow:0 0 0 6px #e8d8b4,0 0 0 8px #7a5a2e,0 12px 30px rgba(0,0,0,.55);transform:rotate(-1.5deg)"></div></div>`, document.body); return () => { pp.classList.add('part'); setTimeout(() => pp.remove(), 420); }; };
  const salleMalades = () => { const p = S.m.pts; G.f.spF ||= {}; { const sf = F.npc('m_sagefemme', 'sagefemme', 0, -6.5, { ry: 0, solid: .38 }); sf.arm = false; deambule(sf, .8); } // la sage-femme fait sa ronde entre les lits
    LITS.forEach(([k, nom, fiche], i) => { const L = p['lit' + (i + 1)], Fp = p['fiche' + (i + 1)]; if (!L || !Fp) return; const [x, y, z, s] = L, a = F.npc('lit' + i, k, 0, 0, { solid: 0, noblob: !(k === 'firmin') }); a.arm = false; if (k === 'firmin' && a.sprite) { /* Firmin, dessiné debout par Germain (bandage, œil au beurre noir, blouse) : il se tient près de son lit */ const px = x - s * 1.0, py = y - .9 > -10.4 ? y - .9 : y + .9; a.x = px; a.y = py; a.fixe = 1; a.solid = .3; a.g.position.copy(B(px, py, F.height(px, py, 0))); a.g.rotation.y = 0; } else coucher(a, x + s * .3, y, s, z + .17);
      F.thing(Fp[0], Fp[1], 1.15, 'Lire la fiche', () => bloque(async () => { sfx('swing'); G.f.spF[i] = 1; const ph = photoLit(i); await say(`Fiche du lit n° ${i + 1}`, `${nom}. ${fiche}`, { narr: 1 }); ph?.();
        if (k === 'firmin') { if ((G.f.sp || 0) < 3) await seul('Une explosion à l’Horlogerie Cadence… C’est lui ! L’homme du Baron, celui qui a voulu enlever Monsieur Tesla.', 'smile'); }
        else if (!G.f.spF[7] && (G.f.sp || 0) < 3 && R() < .5) await seul('Non… ce n’est pas notre homme. Lisons les autres fiches.'); }));
      if (k === 'firmin') F.thing(x - s * 1.0, y - 1.0 > -10.4 ? y - .9 : y + .9, 1.3, 'Parler', () => bloque(() => parlerFirmin(a)), () => G.f.spF[7] || (G.f.sp || 0) >= 3); }); };
  const parlerFirmin = async a => { const fi = (t, m = 'sad') => say('Firmin', t, { actor: a, mood: m, face: 'firmin' }), h = moi('firmin'), g = (t, m = 'smile') => say('Agent Gavroche', t, { mood: m, face: 'acolyte' });
    if ((G.f.sp || 0) >= 3) { const L = G.f.spL || {}, n = Object.keys(L).length; if (G.f.sp >= 5) return fi('Vous avez ouvert le dépôt ? Alors le Baron ne fera plus peur à personne. Merci, Inspecteur. Je vais pouvoir dormir.', 'smile'); return fi(n ? `Vous avez déjà ${n} lettre${n > 1 ? 's' : ''} sur trois ? Courage : à Pigalle, sur le pont, devant l’Opéra. Les réverbères qui clignotent en bleu.` : 'Les trois réverbères bleus : la première lettre à Pigalle, la deuxième sur le pont, la troisième devant l’Opéra. Ma carte vous dira quelles lettres.'); }
    await h('Monsieur Lagache ? Je suis l’Inspecteur Hugo. N’ayez pas peur : je veux seulement vous parler de la nuit de l’horlogerie.');
    await fi('L’inspecteur… Je savais bien que vous viendriez. Je n’ai pas fermé l’œil depuis. Enfin, celui qui me reste.');
    await fi('Je ne suis qu’un allumeur de réverbères, moi. Un soir, les hommes du Baron m’ont dit : « Tu viens avec nous, tu portes le sac, tu te tais. » On ne dit pas non au Baron, Inspecteur.');
    await fi('Et puis le monsieur aux bobines a vu qu’on entrait. Il y a eu un grand éclair bleu, tout a explosé… et je me suis réveillé ici, avec les sœurs.');
    await h('Personne n’a été enlevé, Firmin. Monsieur Tesla s’en est sorti. Mais vous pourriez m’aider à arrêter tout ça.');
    if (await repond(['Où le Baron cache-t-il ce qu’il prend ?', 'Je reviendrai plus tard.']) === 1) return fi('Comme vous voudrez… je ne bouge pas d’ici, de toute façon.');
    await fi('Pas chez lui, oh non. Il a un dépôt secret : une petite porte de fer de la Compagnie du gaz, sur les quais, juste à côté de la grille des catacombes. Avec un cadenas à lettres.', 'smile');
    await fi('Le mot du cadenas change chaque semaine. Pour le donner à ses hommes sans rien écrire, le Baron se sert des réverbères : trois lanternes clignotent en bleu, la nuit. Chacune donne une lettre.');
    await fi('La première à Pigalle, la deuxième sur le pont, la troisième devant l’Opéra. Tenez, prenez ma carte des signaux. Lueur courte, lueur longue : chaque lettre a sa musique.', 'smile');
    await donne('signaux', 'Carte des signaux'); G.f.sp = 3; G.f.spL = {};
    await g('Des réverbères qui parlent en lumière bleue… Le Baron ne manque pas d’idées, Inspecteur.');
    await h('Merci, Firmin. Reposez-vous. Gavroche, en route : trois réverbères à trouver !', 'smile');
    annexe('Les réverbères bleus', 'Trois réverbères clignotent en bleu : à Pigalle, sur le pont et devant l’Opéra. Chacun donne une lettre du cadenas, à lire avec la carte des signaux de Firmin. Le dépôt du Baron est sur les quais, près de la grille des catacombes.', 'pigalle'); save(); };
  // les trois réverbères codés : • = lueur courte, — = lueur longue
  const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--' };
  const CODE = { pigalle: ['A', 'L1', 0], pont: ['R', 'L1', 1], opera: ['C', 'L1', 2] }, MOT = 'ARC';
  const sym = c => c.split('').map(k => k === '.' ? '•' : '—').join(' ');
  const reverbereBleu = id => { const C_ = CODE[id]; if (!C_ || (G.f.sp || 0) < 3 || G.f.sp >= 5) return; const [lettre, grp, rang] = C_, l = S.m.lamps.find(q => q.g === grp); if (!l) return;
    const v = B(...l.p), mk = (o, sc) => { const m = new THREE.SpriteMaterial({ map: o, color: 0xffffff, transparent: true, depthWrite: false, depthTest: false, toneMapped: false, opacity: 0 }), sp = new THREE.Sprite(m); sp.position.copy(v); sp.scale.set(sc, sc, 1); sp.renderOrder = 21; S.S.add(sp); AJOUTS.push(sp); return sp; };
    const halo = mk(tx('bleuH', g => rond(g, [[0, 'rgba(50,110,255,.75)'], [.3, 'rgba(40,90,255,.4)'], [.7, 'rgba(30,70,240,.12)'], [1, 'rgba(30,60,240,0)']])), 5.0), coeur = mk(tx('bleuC', g => rond(g, [[0, 'rgba(225,240,255,1)'], [.14, 'rgba(110,175,255,1)'], [.4, 'rgba(50,110,255,.85)'], [.75, 'rgba(35,80,255,.3)'], [1, 'rgba(30,60,255,0)']])), 1.5);
    const seq = []; for (const c of MORSE[lettre]) seq.push([1, c === '.' ? .32 : 1.0], [0, .38]); seq[seq.length - 1][1] = 2.4; const tot = seq.reduce((q, x) => q + x[1], 0); let t0 = performance.now() / 1000, vu = 0;
    // l'état du réverbère se lit à l'horloge : il clignote même quand le jeu est figé sur l'observation
    const lire = () => { let t = (performance.now() / 1000 - t0) % tot, i = 0; while (t > seq[i][1]) { t -= seq[i][1]; i++; } return [seq[i][0], t]; };
    const maj = () => { const [on, t] = lire(), k = on ? Math.min(1, .35 + t * 9) : Math.max(0, .9 - t * 7); coeur.material.opacity = k; halo.material.opacity = k * .8; return on; };
    const etat = { on: maj, debut: () => { t0 = performance.now() / 1000 - tot + .5; } };
    F.upd.push(dt => { const on = maj();
      if (on && R() < dt * 12) S.fx.emit({ x: v.x + (R() - .5) * .5, y: v.y - .2 - R() * .3, z: v.z + .2, vy: .2, vx: (R() - .5) * .3, w: .5, l: 1.6, s: .1, s1: .02, c: [.5, .75, 1] });
      if (!vu && Math.hypot(F.pos[0] - l.p[0], F.pos[1] - l.p[1]) < 9 && !F.lock) { vu = 1; if (!(G.f.spL || {})[rang]) setTimeout(() => !F.lock && seul('Ce réverbère… il clignote en bleu ! C’est l’un des trois.', 'smile'), 400); } });
    const p = F.snap(l.p[0], l.p[1] - .9); F.thing(p[0], p[1], 2.2, 'Observer le réverbère', () => bloque(() => lireLettre(rang, lettre, etat)), () => !(G.f.spL || {})[rang]); };
  const lireLettre = async (rang, lettre, etat) => { const w = el('<div class="morse"><small>Le réverbère clignote…</small><b></b></div>', $('#ui')); Object.assign(w.style, { position: 'absolute', left: '50%', top: '12%', transform: 'translateX(-50%)', padding: '.6em 1.4em', borderRadius: '14px', background: 'rgba(14,20,40,.78)', color: '#bcd8ff', font: '700 1.5em/1.3 "Alegreya Sans",sans-serif', textAlign: 'center', zIndex: 30, boxShadow: '0 0 24px rgba(80,140,255,.5)' }); w.querySelector('small').style.cssText = 'display:block;font-size:.55em;color:#e8eefc;letter-spacing:.04em'; const b = w.querySelector('b'); b.style.cssText = 'display:block;font-size:1.6em;letter-spacing:.25em;min-height:1.3em;color:#9cc8ff;text-shadow:0 0 12px #4a8cff';
    const code = MORSE[lettre]; let vus = '', der = 0, n = 0; etat.debut(); await sleep(150);
    await new Promise(fin => { const t0 = performance.now(); const tick = () => { if (!w.isConnected) return fin(); const o = etat.on(); if (o && !der) { const c = code[n % code.length]; vus += (vus ? ' ' : '') + (c === '.' ? '•' : '—'); n++; b.textContent = vus; sfx('move'); if (n === code.length * 2) { setTimeout(fin, 900); der = o; return; } if (n === code.length) setTimeout(() => { vus = ''; b.textContent = ''; }, 1500); } der = o; if (performance.now() - t0 > 20000) return fin(); requestAnimationFrame(tick); }; tick(); });
    w.remove(); const autres = Object.keys(MORSE).filter(k => k !== lettre).sort(() => R() - .5).slice(0, 3), L = [lettre, ...autres].sort(() => R() - .5);
    const k = await choose(`Le réverbère fait : ${sym(code)}. Sur la carte des signaux, c’est la lettre…`, L.map(x => `${x}   ${sym(MORSE[x])}`), { auto: L.indexOf(lettre) });
    if (L[k] !== lettre) { sfx('no'); return seul('Hmm… non, ça ne correspond pas. Regardons encore le réverbère, en comptant bien les lueurs.', 'sad'); }
    sfx('heal'); (G.f.spL ||= {})[rang] = lettre; save(); const n2 = Object.keys(G.f.spL).length; const mot = [0, 1, 2].map(j => G.f.spL[j] || '_').join(' ');
    await seul(`La lettre ${lettre} ! Le mot du cadenas : ${mot}.`, 'smile');
    if (n2 === 3) { await say('Agent Gavroche', `A, R, C… ARC ! Comme l’arc électrique de Monsieur Tesla. Vite, Inspecteur : le dépôt du Baron, sur les quais !`, { mood: 'smile', face: 'acolyte' }); annexe('Le dépôt du Baron', 'Le mot du cadenas est ARC. Le dépôt secret du Baron est une petite porte de fer de la Compagnie du gaz, sur les quais, juste à côté de la grille des catacombes.', 'quais'); save(); } };
  // la porte de fer du dépôt, sur les quais
  const depot = () => { const q = S.m.pts.depot; if (!q) return; const p = F.snap(q[0], q[1]);
    F.thing(p[0], p[1], 1.5, 'Porte de fer', () => bloque(async () => { if ((G.f.sp || 0) >= 5) return seul('Le dépôt du Baron, vide à présent. Les caisses de lanternes partiront à la préfecture.');
      if ((G.f.sp || 0) < 3) return seul('Une petite porte de fer marquée « Cie du Gaz ». Un drôle de cadenas à trois roues de lettres la ferme.');
      const L = G.f.spL || {}; if (Object.keys(L).length < 3) return seul(`Le cadenas à lettres du Baron. Il me faut les trois lettres des réverbères bleus… j’en ai ${Object.keys(L).length}.`);
      await seul('Le cadenas à trois roues. Tournons les lettres…'); const tour = [];
      for (let r = 0; r < 3; r++) { const bon = MOT[r], L4 = [bon, ...'AEORCNST'.split('').filter(x => x !== bon).sort(() => R() - .5).slice(0, 3)].sort(() => R() - .5); tour.push(L4[await choose(`Roue n° ${r + 1} du cadenas : ${tour.join(' ')}${tour.length ? ' ' : ''}_`, L4, { auto: L4.indexOf(bon) })]); }
      if (tour.join('') !== MOT) { sfx('no'); return seul(`${tour.join('')}… Le cadenas ne bouge pas. Ce n’est pas le bon mot.`, 'sad'); }
      sfx('door'); await fade(true, 500); await sleep(400); await fade(false, 400);
      await seul('Clac ! La porte grince… Des caisses de lanternes, des bidons de gaz, des registres… Le dépôt du Baron !');
      await say('Agent Gavroche', 'Inspecteur, regardez, sous la bâche ! Une caisse marquée « N. T. »… Nikola Tesla !', { mood: 'smile', face: 'acolyte' });
      await seul('Une ampoule de verre sur une bobine de cuivre… Elle s’allume toute seule dans ma main, d’une lumière bleue. Sans aucun fil !', 'smile');
      await donne('lampeT', 'Lampe de Tesla'); gagne(10, 'Une bourse oubliée dans le dépôt'); G.f.sp = 5; save();
      await say('Agent Gavroche', 'La lumière pour tous, sans le gaz du Baron… Monsieur Eiffel va sauter de joie !', { mood: 'smile', face: 'acolyte' }); finAnnexe(); save(); })); };
  // ---- Titi, le petit crieur du « Petit Parisien » : un franc le journal
  const CRIS = ['Demandez Le Petit Parisien ! La grande Exposition universelle !', 'Lisez ! Monsieur Eiffel prépare la grande Exposition universelle !', 'Le Petit Parisien ! Un franc ! Tout sur l’Exposition universelle !', 'Demandez ! Paris prépare le triomphe du génie français !'];
  const contreXB = (x, y, m = .45) => (F.xb || []).some(b => Math.hypot(x - b[0], y - b[1]) < b[2] + m);
  const enBas = (x, y, k = .78) => S.px(B(x, y, F.zOf(x, y))).y > H0P * k, plat = (x, y) => { const z = F.zOf(x, y); return [[.5, 0], [-.5, 0], [0, .5], [0, -.5]].every(([u, v]) => F.cell(x + u, y + v) && Math.abs(F.zOf(x + u, y + v) - z) < .06); }, bonSol = (x, y, k) => !!F.cell(x, y) && !F.herbe(x, y) && !F.cache(x, y) && !(F.xbz || []).some(([cx, cy]) => Math.abs(x - cx) < 1.8 && y > cy - .4 && y < cy + 2.4) && !contreXB(x, y) && !enBas(x, y, k) && plat(x, y); /* plat : ni marches ni pentes */
  const bonCoin = (x, y, k0 = .62, id = G.scene) => { for (const k of [k0, .72, .8, .86]) { const q = bonCoin1(x, y, k, id); if (q) return q; } return F.snap(x, y); };
  const bonCoin1 = (x, y, k, id) => { const yc = ROUTES[id], ok = (u, v) => bonSol(u, v, k) && !(yc != null && v < yc + 2); /* du côté des maisons, jamais sur la chaussée ni devant elle */ if (ok(x, y)) return [x, y]; let best = null, bd = 1e9; for (let r = .25; r < 9 && !best; r += .25) for (let k = 0; k < 24; k++) { const a = k / 24 * PI * 2, q = [x + Math.cos(a) * r, y + Math.sin(a) * r]; if (ok(q[0], q[1]) && ok(q[0] + .3, q[1]) && ok(q[0] - .3, q[1])) { const d = Math.hypot(q[0] - x, (q[1] - y) * .6); if (d < bd) { bd = d; best = q; } } } return best; };
  const CRIEUR = { opera: [-3.6, -3.2], parvis: [3.4, -2.6], rivoli: [2.6, -3.0], champ: [-3.4, -6.4] };
  const crieur = id => { const P = CRIEUR[id]; if (!P || !F.gr) return; const p = bonCoin(P[0], P[1], .62, id), a = F.npc('m_Titi', 'crieur', p[0], p[1], { ry: .3, solid: .3, talk: a => bloque(() => titi(a)), label: 'Parler' }); a.arm = false;
    let t = 3 + R() * 3, k = R() * CRIS.length | 0; F.upd.push(dt => { t -= dt; if (t > 0 || F.lock || a.talk) return; t = 9 + R() * 5; if (Math.hypot(F.pos[0] - a.x, F.pos[1] - a.y) < 14) crie(a, CRIS[k++ % CRIS.length], 3.6); });
    /* il reste à son coin, debout avec son journal : il crie les nouvelles */ };
  const titi = async a => { F.face(a, A); const t = (x, m = 'smile') => say('Titi', x, { actor: a, mood: m, face: 'crieur' });
    G.f.dq ||= {}; const reste = DEVINETTES.map((d, i) => i).filter(i => !G.f.dq[i]);
    if ((G.inv || {}).journal && reste.length) { await t('Dites, Inspecteur ! Moi, je lis tout le journal avant de le crier. Une question sur Paris ? Si vous trouvez, je vous donne des francs !');
      if (await choose('Une question de Titi ?', ['Vas-y, Titi !', 'Une autre fois'], { auto: 0 })) return t('D’accord ! Je reste dans le coin.');
      const i = reste[R() * reste.length | 0], [Q, rep, f, mot] = DEVINETTES[i], ord = rep.map((r, k) => k).sort(() => R() - .5);
      const k = await quiz({ titre: 'Le Crieur de Journaux', img: IMG_TITI, question: Q, reps: ord.map(j => rep[j]), bon: ord.indexOf(0), auto: ord.indexOf(0) }); if (k < 0) return t('Trop dure ? Je vous en garde une autre !');
      G.f.dq[i] = 1; if (ord[k] === 0) { gagne(f, 'Bonne réponse à Titi'); await t(`Bravo, m’sieur ! ${mot}`); } else { await t(`Raté ! ${mot}`, 'sad'); } save(); return; }
    if ((G.inv || {}).journal) return t(['Alors, Inspecteur, il est bien, mon journal ? Monsieur Eiffel, en première page !', 'Demain, je crie sur les Grands Boulevards. Venez m’acheter le suivant !', 'Je les vends tous avant la nuit, moi. Enfin… presque tous.'][R() * 3 | 0]);
    await t(G.f.tit ? 'Re-bonsoir, Inspecteur ! Un Petit Parisien, cette fois ? Un franc seulement !' : 'Bonsoir, m’sieur l’Inspecteur ! Moi c’est Titi, le plus rapide crieur de Paris. Le Petit Parisien, un franc ! En première page : la grande Exposition universelle !'); G.f.tit = 1;
    let pris = false; await echoppe({ titre: 'Titi · Le Petit Parisien', sous: () => `Bourse : ${G.francs || 0} F · Le journal du soir`, items: () => [{ k: 'journal', img: 'i/journal.webp', nom: 'Le Petit Parisien', prix: 1, reste: null }],
      acheter: async () => { if ((G.francs || 0) < 1) { sfx('no'); return 'Pas même un franc ? Ah, Inspecteur… revenez quand vous voulez.'; } G.francs -= 1; G.inv ||= {}; G.inv.journal = 1; sfx('pieces'); save(); pris = true; return 'Merci, m’sieur ! Il est encore tout chaud de l’imprimerie.'; } });
    if (!pris) return t('Tant pis ! Je reste dans le coin, si vous changez d’avis.');
    await t('Vous verrez : Monsieur Eiffel veut construire des choses en fer que personne n’a jamais vues ! Moi, quand je serai grand, je monterai tout en haut.');
    await say(HUGO, 'Merci, Titi. Je le lirai dans le métro.', { actor: A, mood: 'smile', face: 'crieur', moi: 1 });
    toast('<b>Le Petit Parisien</b> Il est dans la sacoche : touchez-le pour le lire.', 3200); };
  // la Salpêtrière : le hall d'accueil
  // déambuler : d'un point à un autre de la salle, sur le sol libre, avec des pauses ; on s'arrête quand Hugo est tout près ou pendant une scène
  const deambule = (a, v = .85, marge = .6) => { let but = null, pause = 1 + R() * 3;
    const libreIci = (x, y) => !!F.cell(x, y) && !contreXB(x, y, marge) && [[marge, 0], [-marge, 0], [0, marge], [0, -marge]].every(([u, w]) => F.cell(x + u, y + w));
    F.upd.push(dt => { if (!a.g.parent) return; if (F.lock || a.talk || Math.hypot(F.pos[0] - a.x, F.pos[1] - a.y) < 1.8 || (pause -= dt) > 0) { if (a.st !== 'idle') a.set('idle'); return; }
      if (!but) { const g = F.gr; for (let i = 0; i < 20 && !but; i++) { const q = [g.x0 + 1 + R() * (g.nx * g.q - 2), g.y0 + 1 + R() * (g.ny * g.q - 2)]; if (Math.hypot(q[0] - a.x, q[1] - a.y) > 2.5 && libreIci(q[0], q[1]) && !enBas(q[0], q[1], .85)) but = q; } if (!but) { pause = 1; return; } }
      const dx = but[0] - a.x, dy = but[1] - a.y, d = Math.hypot(dx, dy); if (d < .1) { but = null; pause = 2 + R() * 4; a.set('idle'); return; }
      const st = Math.min(d, dt * v), nx = a.x + dx / d * st, ny = a.y + dy / d * st; if (!libreIci(nx, ny) || Object.values(F.npcs).some(o => o !== a && Math.hypot(o.x - nx, o.y - ny) < .9) || Math.hypot(F.pos[0] - nx, F.pos[1] - ny) < 1.2) { but = null; pause = .8; a.set('idle'); return; }
      a.x = nx; a.y = ny; a.zz = F.height(nx, ny, a.zz); a.g.position.copy(B(nx, ny, a.zz)); a.g.rotation.y = Math.atan2(dx, -dy); if (a.st !== 'walk') a.set('walk'); }); };
  const accueil = () => { const p = S.m.pts, g = p.guichet; G.f.sp ||= 0;
    const ro = F.npc('m_Roussette', 'roussette', g[0] - .3, g[1] - .1, { ry: 0, solid: .3 }); ro.arm = false; ro.fixe = 1; ro.g.position.y += .68; marqueQ(ro, '!', () => G.f.sp === 1); // montée sur une marche derrière le comptoir, pour qu'on la voie bien
    F.thing(g[0], g[1] - 1.6, 2.0, 'Parler', () => bloque(() => roussette(ro)));
    // dessinés par Germain : Sœur Agathe, l'infirmière et le fauteuil roulant (le malade poussé par la sage-femme) déambulent dans le hall
    const so = F.npc('m_soeur', 'soeur', -1.8, -1.2, { ry: .3, solid: .38 }); so.arm = false; deambule(so, .85);
    const inf = F.npc('m_infirmiere', 'infirmiere', 3.2, -6.0, { ry: -.4, solid: .38 }); inf.arm = false; deambule(inf, .9);
    { const [fx, fy] = p.fauteuil; const fa = F.npc('m_fauteuil', 'fauteuil', fx + 1.2, fy - 1.2, { ry: 0, solid: .6 }); fa.arm = false; deambule(fa, .55, 1.1); }
    const e = p.escalier; F.thing(e[0], e[1], 1.6, 'Monter aux salles', async () => { if ((G.f.sp || 0) < 2) return bloque(() => say('Sœur Agathe', 'Les salles sont réservées aux malades, monsieur. Pour une visite, adressez-vous d’abord à l’accueil.', { actor: so, mood: 'smile', face: 'soeur' })); sfx('door'); await go('salpe_s'); }); };
  const roussette = async a => { const r = (t, m = 'smile') => say('Mademoiselle Roussette', t, { actor: a, mood: m, face: 'roussette' }), h = moi('roussette');
    if ((G.f.sp || 0) === 0) return r('Bienvenue à la Salpêtrière, monsieur. Les visites sont le jeudi et le dimanche. Je peux vous aider ?');
    if (G.f.sp >= 2) return r(G.f.sp >= 3 ? 'Vous avez vu le blessé de Montmartre ? Les sœurs disent qu’il a enfin mangé sa soupe. Ça lui a fait du bien, votre visite.' : 'Salle Sainte-Marthe, au premier étage : prenez le grand escalier. Lisez les fiches au pied des lits, vous trouverez votre homme.');
    await h('Bonsoir, mademoiselle. Inspecteur Hugo, de la police. Pour mon enquête, je dois voir au plus vite un homme arrivé récemment…');
    await h('Il a été blessé dans une explosion à Montmartre, à l’Horlogerie Cadence, place du Moulin.');
    await r('L’explosion de la Butte ? Oh, quelle histoire ! On l’a amené en pleine nuit, couvert de suie.', 'sad'); await r('Voyons mon registre… Salle Sainte-Marthe, au premier étage, lit n° 8. Mais je ne sais pas son nom : il refuse de parler.');
    await r('Prenez le grand escalier, au fond. Et lisez bien les fiches au pied des lits : les sœurs y notent tout.'); G.f.sp = 2;
    annexe('Le blessé de la Salpêtrière', 'Monter à la salle Sainte-Marthe, au premier étage de la Salpêtrière, et trouver l’homme de l’explosion en lisant les fiches au pied des lits.', 'salpe_f'); save(); };
  const salpeHook = id => { if (id === 'salpe_a') accueil(); if (id === 'salpe_s') salleMalades(); if (id in CODE) reverbereBleu(id); if (id === 'quais') depot(); crieur(id); };
  const Z = {
    quais: { t: ['Les quais de Seine', 'Les bouquinistes'], start: [0, -5], set() { glowLamps(); F.amb = leavesFx(nuit); F.npc('barque', 'barque', QB[0], QB[1], { z: QB[2], solid: 0, noblob: 1, ry: .12 }); F.thing(...F.snap(QB[0], QB[1] - 2.8), 1.9, 'Prendre la barque', () => traversee(1), () => G.f.c1); F.thing(S.m.exits.cata[0], S.m.exits.cata[1], 1.9, 'Entrer', async () => { if (G.f.e1 && !G.f.cle) return say(HUGO, 'Une lourde grille, fermée à clé. « Là où dorment les os »… Il me faudra la clé.', { actor: A, face: 'solo', moi: 1 }); sfx('door'); if (G.f.cle && !G.f.f5) { G.f.f5 = 1; await bloque(() => film('a/chap5.mp4')); } await go('cata'); }); cote(-1, ['rivoli', D_], 'Rue de Rivoli', YB.quais); cote(1, ['pont', [-8.2, 0]], 'Le pont', YB.quais); } },
    rivoli: { t: ['Rue de Rivoli', 'Sous les arcades du Louvre'], start: G_, set() { glowLamps(); F.amb = nuit; bord(-1, ['arc', ['d', YB.arc]], 'Arc de Triomphe'); bord(1, ['quais', ['g', YB.quais]], 'Les quais'); fond(0, 10.6, ['louvre', [0, 6.6]], 'Le Louvre', 2.2); /* le Louvre : par l'arche, là où on voit la pyramide */ } },
    louvre: { t: ['Le Louvre', 'La cour et sa pyramide'], start: BAS(0), set() { glowLamps(); F.amb = motes([1, .8, .5], 3); bas(['rivoli', [0, 8.2]], 'Rue de Rivoli', -1, 99); cote(-1, ['avenue', BAS(0)], 'Avenue de l’Opéra', YB.louvre); /* on ressort vers Rivoli par où l'on est entré, en bas ; pas par la pyramide */ } },
    avenue: { t: ['Avenue de l’Opéra', 'Cafés et boutiques'], start: G_, set() { glowLamps(); F.amb = nuit; { const p = F.snap(-8.7, 5.4); F.thing(p[0], p[1], 1.3, 'Entrer au café', async () => { sfx('door'); await go('cafe'); }); sentier(-8.7, 2.6, -8.7, 6.4, 0, 1.3); } bord(-1, ['pigalle', BAS(0)], 'Pigalle'); bas(['louvre', ['g', YB.louvre]], 'Le Louvre'); const [x] = S.m.pts.fond; fond(x, 11.4, ['opera', BAS(0)], 'L’Opéra'); } },
    opera: { t: ['L’Opéra', 'La place et le grand perron'], start: BAS(0), set() { glowLamps();
      // le soir du bal : Hugo, caché derrière une colonne, voit arriver le Baron (vidéo de l'Opéra)
      if (G.f.b3 && !G.f.f3 && !G.f.b4) { G.f.f3 = 1; setTimeout(() => bloque(async () => { const g = F.npcs.gavroche, ga = (t, m) => say('Agent Gavroche', t, { actor: g, mood: m, face: 'acolyte' });
        await ga('Inspecteur ! Une calèche arrive devant l’Opéra… avec des armoiries dorées sur la portière !'); await hu('Un « B »… Vite, Gavroche, derrière la colonne. Voyons qui descend.', 'acolyte');
        if (await film('a/chap3.mp4')) await fade(false, 700); await hu('Le Baron de Paris en personne. Il entre au bal… allons-y, mais discrètement.', 'acolyte'); await ga('Discret comme un chat, Inspecteur. C’est ma spécialité.', 'smile'); }), 600); } F.amb = leavesFx(nuit); porte(S.m.pts.porte, 'Entrer', ['opint']); bas(['avenue', [3.1, 8.6]], 'Avenue de l’Opéra'); cote(1, ['gare_n_f', BAS(0)], 'Gare du Nord', YB.opera); } },
    opint: { t: ['L’Opéra', 'Le grand escalier'], start: BAS(0), set() { F.amb = motes([1, .8, .4], 4, .08); F.upd.push(dt => S.m.lamps.forEach(l => { const v = B(...l.p); if (R() < dt * 30) S.fx.flame(v.x + (R() - .5) * .5, v.y - .1, v.z + (R() - .5) * .5, .3); })); bas(['opera', [0, 7.4]], 'Sortir'); } },
    arc: { t: ['L’Arc de Triomphe', 'En haut des Champs-Élysées'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); F.upd.push(dt => { for (let k = 0; k < 2; k++) if (R() < dt * 50) S.fx.flame((R() - .5) * .5, .7, -19.7 + (R() - .5) * .5, 1.5); }); cote(1, ['rivoli', G_], 'Rue de Rivoli', YB.arc); bas(['champ', [0, 21.0]], 'Champ-de-Mars'); } },
    champ: { t: ['Le Champ-de-Mars', 'Au pied de la tour Eiffel'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); porte(S.m.pts.tour, 'Monter', ['tour'], 1.7); sortie((x, y) => y > 22.3 && auBout(x, y, 0, 1), ['arc', BAS(0)], null, [0, 21.4, 0, 1]); bas(['gare_sl_f', BAS(0)], 'Gare Montparnasse'); } },
    tour: { t: ['La tour Eiffel', 'Le sommet'], start: [0, -4.4], set() { glowLamps(); F.amb = motes([1, .4, .9], 8, .12); bas(['champ', [0, 6.4]], 'Redescendre'); } },
    lepic: { t: ['La rue qui monte', 'Vers la Butte Montmartre'], start: G_, set() { glowLamps(); F.amb = soir; bord(-1, ['pigalle', D_], 'Pigalle'); bord(1, ['tertre', ['g', YB.tertre]], 'Place du Tertre'); const [x] = S.m.pts.fond; fond(x, 6.4, ['butte', ['g', -1.2]], 'Place du Moulin', 1.7); } },
    butte: { t: ['La Butte Montmartre', 'La place du Moulin'], start: BAS(.3), set() { wings(); glowLamps(); F.amb = soir; porte(S.m.pts.porte, 'Entrer', ['atelier'], 1.35); cote(-1, ['lepic', [-3.5, 4.4]], 'La rue qui monte', -1.2); fond(0, 15.2, ['tertre', [0, 8.6]], 'Place du Tertre', 9, 3.6); } },
    atelier: { t: ['Horlogerie Cadence', 'Quarante-deux pendules, aucune à l’heure'], start: [-4.2, -1.0], set() { F.amb = dt => { const v = B(...S.m.lamps[0].p); if (R() < dt * 45) S.fx.flame(v.x + (R() - .5) * .7, v.y - .4, v.z - .25, .75); motes([1, .75, .4], 2, .07)(dt); }; F.thing(-5.0, -1.4, 1.5, 'Sortir', async () => { sfx('door'); await go('butte', [4.9, -.4]); }); } },
    tertre: { t: ['La place du Tertre', 'Cafés, parasols et chevalets'], start: BAS(-5), set() { glowLamps(); F.amb = soir; cote(-1, ['lepic', D_], 'La rue qui monte', YB.tertre); cote(1, ['butte', ['d', .2]], 'Place du Moulin', YB.tertre); fond(0, 11, ['sacre', BAS(0)], 'Le Sacré-Cœur'); /* l'escalier qui monte vers le dôme mène au Sacré-Cœur */ } },
    sacre: { t: ['Le Sacré-Cœur', 'Le parvis'], start: BAS(0), set() { glowLamps(); F.amb = soir; bas(['tertre', ['d', YB.tertre]], 'Place du Tertre'); /* on redescend l'escalier vers la place du Tertre */ } },
    pont: { t: ['Le pont', 'Entre les quais et l’île de la Cité'], start: [-8.2, 0], set() { glowLamps(); F.amb = nuit; bord(-1, ['quais', ['d', YB.quais]], 'Les quais', 0, 2.2); bord(1, ['parvis', ['g', YB.parvis]], 'Notre-Dame', 0, 2.2); { const e = S.m.pts.escalier, q = META.berges.pts.escalier; sortie((x, y) => y < -4.15 && Math.abs(x - e[0]) < 1.8, ['berges', q], null, [e[0], -3.0, 0, -1]); } } },
    parvis: { t: ['Notre-Dame', 'Le parvis et son marché'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); cote(-1, ['pont', [8.2, 0]], 'Le pont', YB.parvis); cote(1, ['vosges', BAS(0)], 'Place des Vosges', YB.parvis); const p = S.m.pts.porte; porte([p[0], p[1] - .4], 'Entrer', ['nef']); bas(['salpe_f', BAS(0)], 'La Salpêtrière'); const [bx, by] = S.m.pts.ballon; zephyr(bx - .9, by - 1.3);
      const E = [['Minette', 'chatte', -5.6, 3.4, .5, 'Des fleurs pour ta maman, un petit pain pour toi. Encore tiède !'], ['Maître Goupil', 'erudit', -6.4, -1.6, 1.1, 'Cartes, grimoires, récits de voyage… Tout Paris tient dans mes rouleaux.'], ['Gaspard', 'epicier', 5.2, 4.6, -.45, 'Pommes du Limousin, poires de Touraine. Je pèse, tu goûtes.'], ['Père Miche', 'boulanger', -2.0, 6.6, .1, 'Baguettes dorées, croissants du matin ! Le four ne dort jamais.']];
      for (const [n, k, x, y, rz, t] of E) { const lx = n === 'Gaspard' ? -1.95 : 1.95, ly = -.75, p = n === 'Père Miche' ? F.snap(-1.7, 5.2) : F.snap(x + lx * Math.cos(rz) - ly * Math.sin(rz), y + lx * Math.sin(rz) + ly * Math.cos(rz)); dit(n, k, p[0], p[1], t); } } },
    nef: { t: ['Notre-Dame', 'La nef'], start: BAS(0), set() { F.amb = motes([.8, .7, 1], 4, .08); F.upd.push(dt => S.m.lamps.forEach(l => { const v = B(...l.p); for (let k = 0; k < 2; k++) if (R() < dt * 30) S.fx.flame(v.x + (R() - .5) * .7, v.y - .3, v.z + (R() - .5) * .7, .28); })); bas(['parvis', [0, 7.4]], 'Sortir', -1.6, 1.6); porte(S.m.pts.tours, 'Monter aux tours', ['galerie'], 1.7); } },
    galerie: { t: ['Notre-Dame', 'Galerie des Chimères'], start: [-5.4, -2.6], set() { glowLamps(); F.amb = motes([.8, .7, 1], 3); F.thing(-6.6, -2.6, 1.6, 'Redescendre', () => go('nef', [-6.4, -7.4])); } },
    berges: { t: ['Les berges de la Seine', 'Pêcheurs, péniches et reflets'], start: [-8.8, -1], set() { glowLamps(); F.amb = motes([.7, .8, 1], 2); cote(1, ['pont', [8.9, -2.5]], 'Le Pont-Neuf', 2.7); F.thing(...F.snap(-7.4, 2.2), 1.9, 'Prendre la barque', () => traversee(-1)); const p = S.m.pts, zw = p.bateau[2];
      dit('Père Moustache', 'pecheurChat', p.peche0[0], p.peche0[1] + .35, 'Chut… ça mord. Enfin, ça va mordre. Ça fait trois heures que ça va mordre.', { assis: .16, vers: [p.peche0[0], 30], brut: 1, r: 1.9 }); dit('Tonton Bouchon', 'pecheurChien', p.peche1[0], p.peche1[1] + .35, 'La Seine, petit, c’est comme la soupe : faut la regarder longtemps pour voir ce qu’il y a dedans.', { assis: .16, vers: [p.peche1[0], 30], brut: 1, r: 1.9 });
      const b = F.npc('peniche', 'peniche', 34, p.bateau[1], { z: zw + .62, solid: 0, noblob: 1, ry: PI }); let k = R() * 20; const f = B(...p.fumee);
      F.upd.push(dt => { k += dt; const x = 34 - ((k * 1.5) % 78); b.x = x; b.g.position.x = x; b.g.position.y = zw + .62 + Math.sin(k * 1.3) * .03; if (R() < dt * 9) S.fx.smoke(x + 4.4, zw + 3.2, -p.bateau[1] - .3, .9, [.5, .5, .56], .22); if (R() < dt * 30) { const v = B(x + 6.4 + R() * 3, p.bateau[1] + (R() - .5) * 2.6, zw + .05); S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: .5 + R() * .5, l: 1.4, s: .12, s1: .5, k: 1, c: [.75, .85, 1], a: .16 }); }
        if (R() < dt * 5) S.fx.smoke(f.x, f.y, f.z, .5, [.45, .45, .5], .18); if (R() < dt * 26) { const v = B((R() - .5) * 44, 5 + R() * R() * 24, zw + .04); S.fx.emit({ x: v.x, y: v.y, z: v.z, l: .5 + R() * .6, s: .1 + R() * .12, k: 2, c: R() < .5 ? [1, .78, .45] : [.7, .85, 1], a: .55 }); } }); } },
    pigalle: { t: ['Pigalle', 'Le Moulin Rouge'], start: G_, set() { glowLamps(); F.amb = nuit; bas(['avenue', G_], 'Avenue de l’Opéra'); bord(1, ['lepic', G_], 'Montmartre');
      const g = new THREE.Group(), rouge = new THREE.MeshBasicMaterial({ color: '#9c1c22' }), amp = new THREE.MeshBasicMaterial({ color: '#ffd68a' }), bo = (w, h, d, x, y, m = rouge) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, 0); return q; };
      for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.rotation.z = i * PI / 2 + .3; p.add(bo(.12, 4.4, .1, 0, 2.2), bo(.07, 3.4, .06, .95, 2.7), bo(1.0, .07, .06, .48, 4.4), bo(1.0, .07, .06, .48, 1.0)); for (let k = 1; k < 9; k++) p.add(bo(.95, .04, .04, .48, 1.0 + k * .378)); for (let k = 0; k < 10; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), amp); s.position.set(.98, 1.0 + k * .378, .06); p.add(s); const s2 = s.clone(); s2.position.x = 0; p.add(s2); } g.add(p); }
      g.add(new THREE.Mesh(new THREE.SphereGeometry(.24, 12, 8), new THREE.MeshBasicMaterial({ color: '#d8a04a' }))); g.position.copy(B(...S.m.pts.ailes)); S.props.add(g); F.upd.push(dt => { g.rotation.z -= dt * .32; }); } },
    vosges: { t: ['La place des Vosges', 'Arcades, tilleuls et fontaines'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(soir); cote(-1, ['marais', D_], 'Rue des Francs-Bourgeois', YB.vosges); cote(1, ['lachaise', ['g', 13]], 'Le Père-Lachaise', YB.vosges); bas(['parvis', ['d', YB.parvis]], 'Notre-Dame'); } },
    labo: { t: ['L’atelier secret', 'La chambre de Tesla'], start: [-4.4, -1.0], set() { F.amb = motes([.6, .8, 1], 3, .08); /* bobine brisée par Tesla : plus d'arcs ni de grésillement */ const f = B(-4.45, .95, .7); F.upd.push(dt => { if (R() < dt * 22) S.fx.flame(f.x + (R() - .5) * .3, f.y, f.z + (R() - .5) * .2, .35); }); F.thing(-5.4, -1.6, 1.5, 'Sortir', async () => { sfx('door'); await go('atelier', [4.4, .6]); }); } },
    forge: { t: ['Serrurerie Boulon', 'On ouvre tout, on répare tout'], start: [-7.0, -.6], set() { F.amb = dt => { const v = B(-4.2, 4.6, 1.1); if (R() < dt * 30) S.fx.flame(v.x + (R() - .5) * 1.4, v.y, v.z + (R() - .5) * .6, .5); motes([1, .6, .3], 3, .08)(dt); }; F.thing(...F.snap(...S.m.exits.butte.slice(0, 2)), 1.5, 'Sortir', () => go('butte', [-5.4, -1.4])); } },
    marais: { t: ['Rue des Francs-Bourgeois', 'Le Marais, ses tailleurs et ses boutiques'], start: G_, set() { glowLamps(); F.amb = soir; bord(1, ['vosges', ['g', YB.vosges]], 'Place des Vosges'); const P = S.m.pts; for (const [k, to] of [['mag1', 'tailleur'], ['mag2', 'aventure'], ['mag3', 'cire']]) porte(F.snap(P[k][0], P[k][1] - .6), 'Entrer', [to]); } },
    tailleur: { t: ['Tailleur Fil-d’Or', 'Costumes et habits de ville'], start: [-6.4, -.6], set() { F.amb = motes([1, .85, .6], 5, .07); boutique('tailleur'); } },
    aventure: { t: ['Aux Mille Aventures', 'Tenues de voyage et d’exploration'], start: [-6.4, -.6], set() { F.amb = motes([1, .85, .6], 5, .07); boutique('aventure'); } },
    cire: { t: ['Le Ciré Parisien', 'Pour la pluie, le froid et l’atelier'], start: [-6.4, -.6], set() { F.amb = motes([1, .85, .6], 5, .07); boutique('cire'); } },
    boutique: { t: ['À la Comtesse des Nuages', 'Antiquités, place des Vosges'], start: [-6.4, -.6], set() { F.amb = motes([1, .85, .6], 5, .07); } },
    commissariat: { t: ['Le commissariat', 'Rue de Rivoli'], start: [-6.8, -.4], set() { F.amb = motes([1, .9, .7], 2, .06); } },
    souterrain: { t: ['Le labo secret', 'Sous la terre de Paris'], start: [-6.4, .4], set() { glowLamps(); F.amb = motes([.3, 1, .85], 6, .1); F.thing(-7.2, .6, 1.5, 'Remonter', () => go('cata', [0, 3.6])); } },
    bal: { t: ['Le bal de l’Opéra', 'Chez le Baron de Paris'], start: [0, -7.0], set() { F.amb = motes([1, .85, .5], 4, .08); F.thing(0, -7.8, 1.4, 'Sortir', () => go('opint', [0, -3])); } },
    usine: { t: ['L’usine à gaz', 'La cour du Baron'], start: [0, -3.0], set() { glowLamps(); F.amb = motes([.5, 1, .6], 3, .08); const P = S.m.pts; F.upd.push(dt => { for (const k of ['fum0', 'fum1', 'fum2']) { const q = P[k]; if (!q || R() > dt * 2.5) continue; const v = B(...q); S.fx.emit({ x: v.x + (R() - .5), y: v.y, z: v.z + (R() - .5), vx: .9 + R() * .5, vy: .7 + R() * .4, w: 1.6, l: 6, s: 1.6, s1: 4.5, c: [.35, .95, .5], a: .28 }); } }); } },
    repaire: { t: ['L’usine à gaz', 'Le repaire du Baron'], start: [0, -7.0], set() { F.amb = motes([.5, 1, .5], 5, .08); glowLamps(); } },
    lachaise: { t: ['Le Père-Lachaise', 'Allées, tombeaux et veilleuses'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(motes([.7, .7, 1], 4, .1)); cote(-1, ['vosges', ['d', YB.vosges]], 'Place des Vosges', -9, 1.6); /* l'entrée : au bout gauche de l'allée du bas */ brume(); papillons(); if (G.f.pl2) { balzac(); feuillets(); } F.upd.push(dt => S.m.lamps.forEach(l => { if (R() < dt * 3) { const q = B(...l.p); S.fx.emit({ x: q.x + (R() - .5) * 6, y: q.y - 1.5 - R(), z: q.z + (R() - .5) * 6, vy: .15, l: 2.5, s: .6, s1: 1.6, k: 1, c: [.6, .62, .8], a: .05 }); } })); } },
    cafe: { t: ['Café du Grand Bal', 'Zinc, damier et chocolat chaud'], start: BAS(0), set() { F.amb = motes([1, .8, .5], 5, .07); bas(['avenue', [-8.7, 4.6]], 'Sortir', -1.8, 1.8); } },
    gare_sl_f: { t: ['Gare Montparnasse', 'Chemin de fer de l’Ouest · rive gauche'], start: BAS(0), set() { glowLamps(); F.amb = nuit; bas(['champ', ['d', 12]], 'Le Champ-de-Mars'); porte(S.m.pts.porte, 'Entrer dans la gare', ['gare_sl', [0, -7]], 1.8); } },
    gare_n_f: { t: ['La gare du Nord', 'Chemin de fer du Nord'], start: BAS(0), set() { glowLamps(); F.amb = nuit; bas(['opera', ['d', YB.opera]], 'L’Opéra'); porte(S.m.pts.porte, 'Entrer dans la gare', ['gare_n', [0, -7]], 1.8); } },
    salpe_f: { t: ['La Salpêtrière', 'L’hôpital et son grand jardin'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); bas(['parvis', BAS(0)], 'Notre-Dame'); porte(S.m.pts.porte, 'Entrer à l’hôpital', ['salpe_a', [0, -9.4]], 1.9); } },
    salpe_a: { t: ['La Salpêtrière', 'Le hall d’accueil'], start: [0, -9.4], set() { F.amb = motes([1, .92, .8], 3, .06); bas(['salpe_f', [0, 9.6]], 'Sortir'); } },
    salpe_s: { t: ['Salle Sainte-Marthe', 'Premier étage'], start: [0, -8.6], set() { F.amb = motes([1, .92, .8], 3, .05); bas(['salpe_a', [0, 1.4]], 'Redescendre'); } },
    gare_sl: { t: ['Gare Montparnasse', 'Le hall et la grande verrière'], start: [0, -7], set() { F.amb = motes([1, .9, .8], 3, .08); bas(['gare_sl_f', [0, 3.6]], 'Sortir'); sortie((x, y) => y > 3.2 && Math.abs(x) < 3.6, ['quai_sl_1', null], null, [0, 2.4, 0, 1]); chefDeGare('gare_sl', -9.0, -7.85); } },
    gare_n: { t: ['La gare du Nord', 'La nef de fonte et de verre'], start: [0, -7], set() { F.amb = motes([1, .9, .8], 3, .08); bas(['gare_n_f', [0, 3.6]], 'Sortir'); sortie((x, y) => y > 3.2 && Math.abs(x) < 3.6, ['quai_n_1', null], null, [0, 2.4, 0, 1]); chefDeGare('gare_n', 9.2, -8.85); } },
    quai_sl_1: { t: ['Voie 1', 'Le train pour la gare du Nord'], get start() { return [S.m.cam.look[0] - 9, -3.5]; }, set() { quaiScene('sl', 1); } },
    quai_sl_2: { t: ['', ''], get start() { return [S.m.cam.look[0], -3.5]; }, set() { quaiScene('sl', 2); } },
    quai_sl_3: { t: ['', ''], get start() { return [S.m.cam.look[0], -3.5]; }, set() { quaiScene('sl', 3); } },
    quai_n_1: { t: ['Voie 1', 'Le train pour Montparnasse'], get start() { return [S.m.cam.look[0] - 9, -3.5]; }, set() { quaiScene('n', 1); } },
    quai_n_2: { t: ['', ''], get start() { return [S.m.cam.look[0], -3.5]; }, set() { quaiScene('n', 2); } },
    quai_n_3: { t: ['', ''], get start() { return [S.m.cam.look[0], -3.5]; }, set() { quaiScene('n', 3); } },
    metro: { get t() { return ['Métropolitain', 'Station ' + (STA[G.station] || 'Louvre')]; }, start: [-7, -4.8], set() { setTimeout(() => G.scene === 'metro' && quaiVie(), 50); F.amb = motes([1, .85, .6], 2, .06); const p = S.m.pts, st = STA[G.station] ? G.station : 'rivoli', q = META[st].pts; F.thing(p.rame[0], p.rame[1], 1.6, 'Monter dans la rame', trajet); voyageurs(); guichet(-3.3, -3.5); for (const k of ['plaque0', 'plaque1']) if (p[k]) plaque(STA[st], p[k]);
      sortie((x, y) => x < p.start[0] - 2.1 && Math.abs(y - p.start[1]) < 1.7, [st, q.metroF || [q.metro[0], q.metro[1] - 1.9]], null, [p.start[0] - 1.3, p.start[1], -1, 0]); } },
    rame: { get t() { return ['', '']; }, start: [-.3, -.45], set() { if (G.f.c1) dit('Agent Gavroche', 'acolyte', .42, .8, '', { assis: .5, vers: [.42, -3], brut: 1 }); /* perché sur la banquette, sur ses pattes arrière */ dit('Colombin', 'facteur', -1.05, .8, '', { assis: .5, vers: [-1.05, -3], brut: 1 }); dit('Dame Réglisse', 'herboriste', 1.25, .8, '', { assis: .5, vers: [1.25, -3], brut: 1 }); let k = 0; F.upd.push(dt => { k += dt; S.lamps([.75 + .25 * Math.sin(k * 23), .8 + .2 * Math.sin(k * 17 + 1), .75 + .25 * Math.sin(k * 29 + 2)]); A.g.position.y += Math.sin(k * 31) * .0035; for (const [x, y, zz] of S.m.pts.fen) if (R() < dt * 9) { const v = B(x + (R() - .5) * .8, y - .07, zz + (R() - .5) * .6); S.fx.emit({ x: v.x + .5, y: v.y, z: v.z, vx: -9 - R() * 5, l: .1 + R() * .05, s: .09, s1: .05, k: 2, c: R() < .3 ? [1, .8, .4] : [.6, .75, 1], a: .9 }); } }); } },
    cata: { t: ['Les catacombes', 'L’Empire des Ombres'], start: [-6.2, .4], set() { glowLamps(); F.amb = motes([.3, 1, .85], 7, .12); F.thing(-7.2, .6, 1.5, 'Remonter', () => go('quais', [5.4, -1.2])); } },
  };
  // le noir ne se lève que quand tout est là : planches des personnages, objets, reflets (8 secondes au plus si le réseau traîne), puis quelques images dessinées en cachette pour que la carte graphique ait tout reçu
  const pret = async () => { menage(S.niv >= 2 ? 2 : 6); S.qualite?.calme(2500); const t0 = performance.now(); await sleep(30); while (enCharge() > 0 && performance.now() - t0 < 8000) await sleep(40); for (let i = 0; i < 4; i++) await Promise.race([new Promise(r => requestAnimationFrame(r)), sleep(120)]); };
  async function go(id, at, ry) {
    await fade(true, 380); $('#hud').hidden = false; $('#but').hidden = true; const prev = G.scene; let arrDir = null; clean(); F.clear(); F.enc = null; F.fl = []; const z = Z[id] || Z.quais; if (!Z[id]) { id = 'quais'; at = null; } G.scene = id; S.ease = 10; ambiance(); try { await S.plate(id); } catch (e) { console.error('ERR décor', id, e); await sleep(900); try { await S.plate(id); } catch { toast('<b>Le décor a du mal à charger</b> Vérifie la connexion'); await fade(false, 300); return; } } S.m.block = S.m.block.filter(q => !q.id); S.lamps([1, 1, 1], true); A.arm = false; A.g.visible = true; A.set('idle'); F.z = 1.35 * (['atelier', 'cafe', 'labo', 'boutique', 'commissariat', 'forge'].includes(id) ? 1.12 : id === 'tour' || id === 'rame' ? 1.02 : 1.3); /* +35 % : la caméra serre Hugo et le décor se découvre en avançant */ F.useGrid(S.m.grid); let s = at || z.start; const lat_ = s[0] === 'g' ? 1 : s[0] === 'd' ? -1 : 0; if (s[1] === 'b') s = [s[0], F.gr.y0 + 2.4]; if (s[0] === 'g' || s[0] === 'd') { const g = F.gr, d = s[0] === 'd' ? -1 : 1; let x = d > 0 ? g.x0 : g.x0 + g.nx * g.q; for (let k = 0; k < g.nx && !F.cell(x, s[1]); k++) x += d * g.q; s = [x + d * 1.4, s[1]]; } s = F.snap(s[0], s[1], s[1] > 6 && S.m.grid && id !== 'nef' ? 2.5 : 0); F.h = F.height(s[0], s[1], F.zOf(s[0], s[1])); z.set(); { const back = F.exits.find(e => e.to === prev && e.mk); if (back) { const [mx, my, ux, uy] = back.mk; const re = back.to === 'parvis' && id === 'salpe_f' ? 10 : 2; /* devant l'hôpital, on apparaît une fois l'arbre dépassé */ s = F.snap(mx - ux * re, my - uy * re); F.h = F.height(s[0], s[1], F.zOf(s[0], s[1])); arrDir = Math.atan2(-ux, uy); } } charrette(id); peuple(id, s); bouche(id); /* les charrettes d'abord : les passants les contournent */ sieges(); histoire(id); if (!F.npcs.gavroche) suiveur(); petitesAffaires(id); lueursPortes(); if (G.f.masque && !['opint', 'bal'].includes(id)) G.f.masque = 0; masques(); for (const k in S.m.pts) if (k.startsWith('eau') || k === 'fontaine') fontaine(S.m.pts[k], k !== 'fontaine'); const arr = id === 'quais' && !G.f.arr; if (arr) F.npcs.barque.g.position.copy(B(7.4, 21, -2.1)); F.place(s[0], s[1], F.h, arrDir ?? (id === 'atelier' ? 1.2 : lat_ ? lat_ * Math.PI / 2 : Math.atan2(-s[0], s[1] - 1))); { const g = F.npcs.gavroche; if (g && g._neuf) { g._neuf = 0; const r = A.g.rotation.y, p = F.snap(F.pos[0] - Math.sin(r) * 1.9, F.pos[1] + Math.cos(r) * 1.9); g.x = p[0]; g.y = p[1]; g.g.position.copy(B(p[0], p[1], F.height(p[0], p[1], F.h))); g.g.rotation.y = r; } } S.view.z = F.z * 1.12; for (const e of F.exits) e.in = e.test ? e.test(s[0], s[1]) : Math.hypot(s[0] - e.x, s[1] - e.y) < e.r; G.at = [s[0], s[1]]; save(); $('#bA').textContent = 'Agir'; $('#bB').hidden = !(G.f.boussole && EXT.has(id)); $('#bP').hidden = !G.f.carte; if (arr) A.g.visible = false; if (enVol) A.g.visible = false; if (ENTREE) { const e_ = ENTREE; ENTREE = null; F.lock++; try { await film(e_.src); } finally { F.lock--; } if (e_.apres) setTimeout(() => e_.apres().catch(e => console.error('ERR entrée', e)), 500); } await pret(); await fade(false, 420); if (z.t[0]) banner(...z.t); if (arr) { F.lock++; arrivee().catch(e => console.error('ERR arrivee', e)).finally(() => { F.lock--; if (!G.f.c1) chap1().catch(e => console.error('ERR chapitre 1', e)); }); }
  }
  const intro = court => { arrCourt = !!court; return go('quais', [4.3, 4.5], PI); };
  const affaires = () => AFF.filter(a => etat(a[0])).map(a => ({ t: a[2], ok: etat(a[0]) === 3, d: etat(a[0]) === 3 ? `Affaire réglée : ${a[8]} francs gagnés.` : etat(a[0]) === 2 ? 'Retourner voir la personne qui a demandé de l’aide.' : a[4] }));
  const quetes = () => { const L = Object.values(G.qs || {}).map(q => ({ ...q, cat: 'Grande quête' })); for (const a of affaires()) L.push({ ...a, cat: 'Petite affaire' }); const n = Object.keys(G.f.dq || {}).length; if (n) L.push({ t: 'Les devinettes des Parisiens', d: `${n} devinette${n > 1 ? 's' : ''} sur ${DEVINETTES.length} résolue${n > 1 ? 's' : ''}. Cherchez les passants avec un point d’interrogation.`, ok: n >= DEVINETTES.length, cat: 'Devinettes' }); return L; };
  return { go, intro, Z, clean, appel, survol, descente, vol, porter, traversee, affaires, quetes, carteFin };
}
