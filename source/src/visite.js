// Mode visite : le héros arrive en bateau puis se promène librement dans les décors. Ni habitants, ni combats, ni scénario.
import * as THREE from 'three'; import * as C from './chars.js'; import { Actor } from './anim.js'; import { B } from './stage.js'; import { $, el, say, choose, sleep, banner, fade, toast, missionPop, chapitre, romain } from './ui.js'; import META from './meta.json'; import { sfx, jingle } from './audio.js'; import { G, save } from './data.js';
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
      if (!G.f.e1 || G.f.e2) return p(t);
      await p('Bonsoir, Inspecteur ! Une baguette ? Elle sort du four !');
      await h('Je cherche un monsieur à moustache, très élégant. On dit qu’il venait ici chaque matin.');
      await p('Le savant aux éclairs ! Deux baguettes chaque matin, jamais une de plus. Et il me payait avec des pièces… toutes chaudes ! Je n’ai jamais compris pourquoi.');
      await h('Des pièces chaudes ? Curieux… Et où allait-il, ensuite ?');
      await p('Ça, je ne sais pas. Mais Marguerite, la fermière de la rue Lepic, lui livrait son lait. Elle sait sûrement où il habite. Vous la trouverez à Montmartre.');
      await h('Merci, Père Miche. Gardez-moi une baguette pour la route.', 'smile');
      G.f.e2 = 1; mission('Retrouver la fermière', 'Marguerite, la fermière, livrait le lait de Tesla. On la trouve rue Lepic, à Montmartre : métro jusqu’à Abbesses, ou à pied par l’avenue de l’Opéra et le Moulin Rouge.', 'lepic');
    },
    'Marguerite': async (a, t, k) => {
      const m_ = (x, m = 'smile') => say('Marguerite', x, { actor: a, mood: m, face: k }), h = (x, m) => hu(x, k, m);
      if (!G.f.e2 || G.f.e3) return m_(t);
      await m_('Meuh… Pardon, c’est l’habitude ! Vous cherchez quelqu’un, monsieur l’inspecteur ?');
      await h('Le savant à qui vous livriez du lait. Où habite-t-il ?');
      await m_('Tout en haut de la Butte, chez l’horloger, place du Moulin. Il louait la petite pièce du fond. Mais depuis trois jours, ma bouteille reste devant la porte. Personne ne la prend.', 'sad');
      await m_('Et l’autre nuit, j’ai vu une drôle de lumière bleue, là-haut. Comme un éclair… mais sans orage.', 'sad');
      await h('Un éclair sans orage… Merci, Marguerite. Allons voir cet horloger.');
      G.f.e3 = 1; mission('Trouver l’atelier de Tesla', 'Tesla louait une pièce chez l’horloger, en haut de la Butte Montmartre, place du Moulin. Entrer dans l’horlogerie.', 'butte');
    },
    'Maître Tocante': async (a, t, k) => {
      const o = (x, m = 'smile') => say('Maître Tocante', x, { actor: a, mood: m, face: k }), h = (x, m) => hu(x, k, m);
      if (!G.f.e3 || G.f.e4) return o(t);
      await o('Tic, tac… Ah, un client ! Toutes mes pendules sont en retard, je vous préviens.');
      await h('Inspecteur Hugo. Je cherche Monsieur Tesla. On m’a dit qu’il louait une pièce chez vous.');
      await o('Le pauvre homme… Oui, l’arrière-boutique. Il y bricolait jour et nuit, avec des étincelles plein les doigts. Et puis, il y a trois nuits : un grand éclair bleu, un bruit de verre cassé… et plus rien.', 'sad');
      await o('La porte est fermée à clé depuis. Et la clé, il l’avait sur lui.', 'sad');
      await h('Une porte close, un éclair sans orage et des pièces toutes chaudes… Cette affaire devient passionnante.', 'smile');
      G.f.e4 = 1; G.chap = 2; mission('Ouvrir l’arrière-boutique', 'La porte de l’atelier de Tesla, au fond de l’horlogerie, est fermée à clé depuis trois nuits. Il va falloir trouver un moyen de l’ouvrir…', 'butte');
      F.lock++; try { await sleep(1400); await chapitre(1, 'À suivre : L’atelier de Montmartre', '', `Fin du chapitre ${romain(1)}`); } finally { F.lock--; }
    },
  };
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
      G.f.carte = 1; toast('<b>Plan de Paris</b> rangé dans la sacoche');
      await ga('Et je note la mission en cours dans votre carnet d’enquête, au fond de la sacoche. Si vous oubliez quoi faire, jetez-y un œil.');
      await hu('Un chat qui tient les carnets… Paris commence fort. En route, Agent Gavroche.', 'smile');
      mission('Rejoindre Monsieur Eiffel', 'Monsieur Eiffel attend l’Inspecteur Hugo au pied de sa tour, au Champ-de-Mars. Le plus court : prendre le métro rue de Rivoli, jusqu’à la station Champ-de-Mars.', 'champ');
      await F.walk(g, 1.7, 3.5, 'walk', 1.5); g.set('idle'); g.g.rotation.y = g.ry0;
    } finally { F.lock--; }
  }
  let arrCourt = false; // après la cinématique : la barque est déjà à quai, on ne garde que le saut sur le quai
  async function arrivee() {
    const b = F.npcs.barque, [bx, by, bz] = QB; A.g.visible = true; A.set('stand'); let k = arrCourt ? .86 : 0, on = true; arrCourt = false;
    F.upd.push(dt => { if (!on) return; k = Math.min(1, k + dt / (window.__fast ? .4 : 7)); const e = 1 - (1 - k) ** 2, x = 7.4 + (bx - 7.4) * e, y = 21 + (by - 21) * e, z = -2.1 + (bz + 2.1) * Math.max(0, (k - .45) / .55) ** 1.5; b.g.position.copy(B(x, y, z)); b.g.rotation.y = -2.2 + 2.32 * e * e; A.g.position.copy(B(x, y, z + .17 + b.off[1])); A.g.position.x += Math.cos(b.g.rotation.y) * .98; A.g.position.z -= Math.sin(b.g.rotation.y) * .98; A.g.rotation.y = b.g.rotation.y + PI / 2 - .2; S.focus.copy(A.g.position); const v = A.g.position.clone(); v.y += 1; S.look(v, innerWidth > innerHeight * .8 ? 1.45 : 1.1); if (k < .95 && R() < dt * 20) S.fx.emit({ x: x + (R() - .5), y: -2, z: -y - 1.2, vz: -.6, vx: (R() - .5) * .4, vy: .15, l: 1.2, s: .2, s1: .5, k: 1, c: [.6, .7, .9], a: .25 }); });
    while (k < 1) await sleep(60); await sleep(400); on = false; S.ease = 3; const s = A.g.position.clone(), t = B(...F.snap(4.3, 4.5), 0), t0 = performance.now(), D = window.__fast ? 60 : 750; A.set('run'); F.face(A, t); sfx('swing');
    await new Promise(r => { const g = () => { const u = Math.min(1, (performance.now() - t0) / D); A.g.position.lerpVectors(s, t, u); A.g.position.y += Math.sin(u * PI) * 1.1; u < 1 ? requestAnimationFrame(g) : r(); }; g(); }); sfx('pas'); A.set('idle'); { const p = F.snap(4.3, 4.5); F.place(p[0], p[1], 0, 0); } S.ease = 4; G.f.arr = 1; G.at = [...F.pos]; save();
  }
  // ------------------------------------------------ promenade en ballon au-dessus de Paris
  async function vol() {
    await fade(true); $('#hud').hidden = true; clean(); A.g.visible = false; await S.plate('pano'); S.lamps([1], true); S.ease = .5; const b = new Actor(C.balloonModel()); b.g.scale.setScalar(1.25); S.S.add(b.g); let t = 0; const T = window.__fast ? 1 : 24; F.clear();
    F.upd = [dt => { t += dt; b.update(dt); const k = Math.min(1, t / T), e = k * k * (3 - 2 * k); b.g.position.copy(B(-16 + e * 30, 2 + Math.sin(e * PI) * 16 + e * 6, 13 + Math.sin(e * PI) * 9 + Math.sin(t * .8) * .25)); b.g.rotation.y = t * .12; const v = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 50) S.fx.flame(v.x, v.y, v.z, 1.1); S.look(b.g.position.clone(), innerWidth > innerHeight ? 1.3 : 1.05); }]; S.view = { x: 300, y: 600, z: 1.3 }; await fade(false, 900); banner('Paris vu du ciel', 'Promenade en ballon'); while (t < T) await sleep(100); await fade(true, 900); S.S.remove(b.g); A.g.visible = true; S.ease = 4; $('#hud').hidden = false; await go('parvis', [4.4, -4.6]); if (!G.f.boussole) { G.f.boussole = 1; save(); $('#bB').hidden = false; await say('Boussole', 'L’aéronaute te confie une boussole de cuivre. Dehors, touche-la : le ballon viendra te chercher et t’emmènera où tu veux.'); }
  }
  // ------------------------------------------------ la boussole : le ballon vient nous chercher, on grimpe à l'échelle de corde, on choisit son quartier du ciel
  const EXT = new Set(['lachaise', 'quais', 'rivoli', 'louvre', 'avenue', 'opera', 'arc', 'champ', 'lepic', 'butte', 'tertre', 'sacre', 'pont', 'parvis', 'vosges', 'berges', 'pigalle']);
  const DEST = [['quais', 'Les quais', 4, 27, 0], ['parvis', 'Notre-Dame', -16, 44, 0], ['louvre', 'Le Louvre', -30, 59, 0], ['vosges', 'Place des Vosges', -52, 68, 0], ['opera', 'L’Opéra', -6, 88, 0], ['pigalle', 'Le Moulin Rouge', -24, 108, 0], ['sacre', 'Le Sacré-Cœur', -46, 112, 9], ['lachaise', 'Le Père-Lachaise', -64, 92, 0], ['arc', 'L’Arc de Triomphe', 30, 104, 0], ['champ', 'La tour Eiffel', 22, 70, 0]];
  async function appel() {
    $('#hud').hidden = true; A.sit = false; const [hx, hy] = F.pos, h0 = F.h, SC = 2.4, L = 4.7, V = window.__fast ? 12 : 1, gx = hx, gy = hy + 1.0, top = h0 + L + .05;
    const b = new Actor(C.balloonModel()); b.g.scale.setScalar(SC); S.S.add(b.g); const ech = new THREE.Group(), cm = new THREE.MeshStandardMaterial({ color: '#d2bd94', roughness: .85 }), rm = new THREE.MeshStandardMaterial({ color: '#8a5a30', roughness: .7 });
    for (const q of [-.2, .2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, L, 6), cm); c.position.set(q, -L / 2, 0); ech.add(c); } for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .46, 6), rm); r.rotation.z = PI / 2; r.position.set(0, -.3 - i * .32, 0); ech.add(r); } ech.scale.y = .001; S.S.add(ech);
    let t = 0, fin = false; const p0 = A.g.position.clone(), pied = B(gx, gy - 1.05, h0); A.set('idle'); sfx('swing');
    F.upd.push(dt => { if (fin) return; t += dt * V; b.update(dt); const d = Math.min(1, t / 3.4), e = 1 - (1 - d) ** 3, mont = Math.max(0, t - 9.8), by = top + (1 - e) * 17 + mont * mont * .8 + Math.sin(t * 1.3) * .05, bp = B(gx, gy, 0);
      b.g.position.set(bp.x + Math.sin(t * .7) * .05, by + 2.6 * SC, bp.z); const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 40) S.fx.flame(f.x, f.y, f.z, 1.6);
      ech.position.set(bp.x, by, bp.z + .84); ech.scale.y = Math.max(.001, Math.min(1, (t - 3.0) / 1.2)); ech.rotation.z = Math.sin(t * 1.6) * .012;
      if (t > 4.3 && t < 5.1) { const k = (t - 4.3) / .8; A.set('run'); A.g.position.lerpVectors(p0, pied, k); A.g.rotation.y = Math.atan2(pied.x - p0.x, pied.z - p0.z); }
      else if (t >= 5.1) { const c = Math.min(1, (t - 5.1) / 4.4); A.set('climb'); A.g.rotation.y = PI; A.g.position.set(pied.x, mont > 0 ? by - L + 2.75 : h0 + c * 2.7, pied.z); }
      S.focus.copy(A.g.position); const v = A.g.position.clone(); v.y += 1.6 + Math.min(2.2, t * .3); S.look(v, innerWidth > innerHeight * .8 ? 1.25 : 1.05); });
    while (t < 12.4) await sleep(50); await fade(true, 700); fin = true; S.S.remove(b.g); S.S.remove(ech); A.set('idle'); await survol();
  }
  async function survol() {
    $('#hud').hidden = true; F.clear(); A.g.visible = false; const ici = DEST.find(d => d[0] === G.scene) || DEST[1]; await S.plate('carte'); S.lamps([1], true); S.ease = .7; const b = new Actor(C.balloonModel()); b.g.scale.setScalar(3.4); S.S.add(b.g);
    const fm = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { t: S.u.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float t;void main(){float a=pow(1.-u.y,1.6)*(.55+.25*sin(t*3.+u.y*9.));gl_FragColor=vec4(vec3(1.,.78,.36)*a,1.);}' });
    const om = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: S.u.time }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 u;uniform float t;void main(){float r=length(u-.5)*2.;float w=fract(t*.45);float a=smoothstep(.09,.0,abs(r-w))*(1.-w)+.35*smoothstep(1.,.0,r);gl_FragColor=vec4(vec3(1.,.8,.4)*a,1.);}' });
    const X = [], lab = []; let pos = [ici[2], ici[3] - 5], de = null, choix = null, k = 0, t = 0, ok;
    for (const d of DEST) { const z = d[4] + 5, c = new THREE.Mesh(new THREE.CylinderGeometry(.5, 1.5, 22, 14, 1, true), fm); c.position.copy(B(d[2], d[3], z + 11)); const o = new THREE.Mesh(new THREE.CircleGeometry(5.5, 32), om); o.rotation.x = -PI / 2; o.position.copy(B(d[2], d[3], z + .3)); o.renderOrder = c.renderOrder = 4; S.props.add(c, o); X.push(c, o);
      const e = el('<button class="dest"><b></b></button>', $('#ui')); e.firstChild.textContent = d[1]; if (d === ici) e.classList.add('ici'); e.addEventListener('pointerdown', ev => { ev.preventDefault(); ev.stopPropagation(); if (choix) return; sfx('ok'); choix = d; de = pos.slice(); lab.forEach(l => l.e.classList.toggle('non', l.d !== d)); }); lab.push({ e, d, p: B(d[2], d[3], z + 9) }); }
    F.upd = [dt => { t += dt; b.update(dt); if (choix) { k = Math.min(1, k + dt / (window.__fast ? .3 : 3.6)); const e = k * k * (3 - 2 * k); pos = [de[0] + (choix[2] - de[0]) * e, de[1] + (choix[3] - 3 - de[1]) * e]; }
      const alt = 22 + (choix ? -9 * k * k + choix[4] * k : 0) + Math.sin(t * .8) * .35; b.g.position.copy(B(pos[0], pos[1], alt)); b.g.rotation.y = t * .1; const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 50) S.fx.flame(f.x, f.y, f.z, 1.6);
      S.look(B(pos[0] * .75 - 3, pos[1] * .8 + 12, 4), innerWidth > innerHeight ? 1.12 : 1.02); for (const l of lab) { const q = S.screen(l.p), mx = l.e.firstChild.offsetWidth / 2 + 8, x = Math.max(mx, Math.min(innerWidth - mx, q.x)), y = Math.max(96, Math.min(innerHeight - 40, q.y)); l.e.style.transform = `translate(${x}px,${y}px)`; } }];
    await fade(false, 900); banner('Paris vu du ciel', 'Touche un quartier pour t’y poser'); while (!choix || k < 1) await sleep(60); await sleep(250); await fade(true, 800); lab.forEach(l => l.e.remove()); S.S.remove(b.g); S.ease = 4; enVol = true; await go(choix[0]); enVol = false; await descente();
  }
  async function descente() { // le ballon nous dépose : on redescend l'échelle face aux barreaux, puis il repart
    F.lock++; $('#hud').hidden = true; const [hx, hy] = F.pos, h0 = F.h, SC = 2.4, L = 4.7, V = window.__fast ? 12 : 1, gx = hx, gy = hy + 1.0, top = h0 + L + .05, b = new Actor(C.balloonModel()); b.g.scale.setScalar(SC); S.S.add(b.g);
    const ech = new THREE.Group(), cm = new THREE.MeshStandardMaterial({ color: '#d2bd94', roughness: .85 }), rm = new THREE.MeshStandardMaterial({ color: '#8a5a30', roughness: .7 }); for (const q of [-.2, .2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.024, .024, L, 6), cm); c.position.set(q, -L / 2, 0); ech.add(c); } for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.021, .021, .46, 6), rm); r.rotation.z = PI / 2; r.position.set(0, -.3 - i * .32, 0); ech.add(r); } S.S.add(ech);
    let t = 0, fin = false; const pied = B(gx, gy - 1.05, h0), sol = B(hx, hy, h0); A.g.visible = true; A.set('climb');
    F.upd.push(dt => { if (fin) return; t += dt * V; b.update(dt); const arr = Math.max(0, 1 - t / 2.2), mont = Math.max(0, t - 8.6), by = top + arr * arr * 9 + mont * mont * 1.1 + Math.sin(t * 1.3) * .05, bp = B(gx, gy, 0);
      b.g.position.set(bp.x, by + 2.6 * SC, bp.z); const f = b.rig.flame.getWorldPosition(new THREE.Vector3()); if (R() < dt * 40) S.fx.flame(f.x, f.y, f.z, 1.6); ech.position.set(bp.x, by, bp.z + .84); ech.scale.y = Math.max(.001, 1 - Math.max(0, t - 7.6) / 1.0); ech.rotation.z = Math.sin(t * 1.6) * .012;
      if (t < 2.2) { A.set('climb'); A.g.rotation.y = PI; A.g.position.set(pied.x, by - L + 2.75, pied.z); } else if (t < 6.6) { const c = 1 - (t - 2.2) / 4.4; A.set('climb'); A.g.rotation.y = PI; A.g.position.set(pied.x, h0 + c * 2.7, pied.z); }
      else if (t < 7.3) { const k = (t - 6.6) / .7; A.set('walk'); A.g.position.lerpVectors(pied, sol, k); A.g.rotation.y = 0; } else { A.set('idle'); A.g.position.copy(sol); A.g.rotation.y = 0; }
      S.focus.copy(A.g.position); const v = A.g.position.clone(); v.y += 1.4 + Math.max(0, 2 - t * .3); S.look(v, innerWidth > innerHeight * .8 ? 1.25 : 1.05); });
    while (t < 11.2) await sleep(50); fin = true; S.S.remove(b.g); S.S.remove(ech); F.place(hx, hy, h0, 0); $('#hud').hidden = false; F.lock--;
  }
  let enVol = false;
  // ------------------------------------------------ passages d'un lieu à l'autre : halo au sol et panneau
  const BUL = []; const clean = () => { BUL.forEach(b => b.remove()); BUL.length = 0; };
  // un sentier de dalles claires posé au sol mène à chaque passage (ni halo ni panneau)
  const sentM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { t: S.u.time, sz: { value: new THREE.Vector2(1, 1) } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 u;uniform float t;uniform vec2 sz;
      vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
      void main(){vec2 q=(u-.5)*sz/.42;vec2 i=floor(q),f=fract(q);float a=9.,b=9.;vec2 id=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=.2+.6*h2(i+g);float d=length(g+o-f);if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}
        float st=smoothstep(.07,.2,b-a);float w=abs(u.x-.5)*2.;float e=smoothstep(1.,.45,w+.35*h2(id).x)*smoothstep(0.,.3,u.y)*smoothstep(1.,.86,u.y);float r=h2(id+3.).y;
        float pas=.5+.5*sin(u.y*sz.y*2.2-t*2.2);gl_FragColor=vec4(vec3(1.,.88,.66)*(.62+.3*r)+vec3(.5,.36,.16)*pas*pas*pas,st*e*(.42+.16*r+.2*pas*pas*pas));}` });
  const sentier = (x0, y0, x1, y1, z = 0, w = 1.7) => { const L = Math.hypot(x1 - x0, y1 - y0), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), sentM.clone()); m.material.uniforms.t = S.u.time; m.material.uniforms.sz.value.set(w, L); m.scale.set(w, L, 1); m.rotation.order = 'YXZ'; m.rotation.x = -PI / 2; m.rotation.y = Math.atan2(x1 - x0, -(y1 - y0)) + PI; m.position.copy(B((x0 + x1) / 2, (y0 + y1) / 2, z + .045)); m.renderOrder = 3; S.props.add(m); };
  const y0 = () => F.gr.y0, xs = (a, b) => { let m = 0, n = 0; const g = F.gr; for (let i = 0; i < g.nx; i++) { const x = g.x0 + (i + .5) * g.q; if (x > a && x < b && (g.a[2 * g.nx + i] || g.a[3 * g.nx + i])) { m += x; n++; } } return n ? m / n : (Math.max(a, -6) + Math.min(b, 6)) / 2; };
  const sortie = (test, to, ch) => { F.exits.push({ test, to: to[0], fn: () => go(...to) }); if (ch) sentier(...ch); };
  const bord = (s, to, txt, y = -1) => sortie((x) => s * x > 10.6, to, [s * 5.2, y, s * 12.5, y]);
  const bas = (to, txt, a = -99, b = 99) => { const x = xs(a, b); sortie((x, y) => y < y0() + .75 && x > a && x < b, to, ['cafe', 'metro', 'nef', 'opint', 'tour'].includes(G.scene) ? null : [x * .8, y0() + 4.6, x, y0() - .6]); };
  const fond = (x0, yE, to, txt, w = 1.9, z = 0) => sortie((x, y) => y > yE && Math.abs(x - x0) < w, to, z ? null : [x0, yE - 5, x0, yE + 1.6]);
  const G_ = [-8.2, -1], D_ = [8.2, -1], BAS = x => [x, 'b'];
  const nuit = motes([.7, .7, 1], 2), soir = leavesFx(motes([1, .6, .35], 1.5));
  const dit = (nom, kind, x, y, t, o = {}) => { const a = F.npc('m_' + nom, kind, x, y, { ry: o.vers ? Math.atan2(o.vers[0] - x, -(o.vers[1] - y)) : Math.atan2(-x, y + 4), solid: o.assis ? .3 : .38, talk: a => ENQ[nom] ? ENQ[nom](a, t, kind) : say(nom, t, { actor: a, mood: 'smile', face: kind }) }); a.arm = false; a.sit = o.assis === 1 ? true : o.assis || false; if (o.r) F.things[F.things.length - 1].r = o.r; return a; };
  // les habitants : [lieu] -> [nom, modèle, x, y, réplique]
  const GENS = {
    quais: [['Agent Gavroche', 'acolyte', 1.7, 3.5, 'La tour de Monsieur Eiffel, c’est au Champ-de-Mars. Le plus court : le métro de la rue de Rivoli. Et si vous doutez du chemin, votre plan est dans la sacoche !', { fixe: 1, vers: [3.6, 1.2] }]],
    lachaise: [['Ratichon', 'gardien', -1.2, -3.2, 'Je garde les allées et j’allume les veilleuses. Marche doucement, ici on dort.']],
    rivoli: [['Sergent Médor', 'agent', 4.6, -1.6, 'Circulez ! … Non, je plaisante. Bonne promenade, petit.']],
    louvre: [['Capucine', 'fille', -3.6, -2.2, 'Ma boussole indique toujours la pyramide. Bizarre, non ?']],
    avenue: [['Inspecteur Truffe', 'detective', -13.8, 4.7, 'Un café bien serré, et l’affaire de la statue s’éclaircit toute seule.', { assis: 1, vers: [-13.2, 4.6], brut: 1 }], ['Galop', 'coursier', -10.65, 4.4, 'Message urgent pour l’avenue ! … Zut, c’est ici. Alors, un café.', { assis: 1, vers: [-11.2, 4.6], brut: 1 }]],
    cafe: [['Mamie Cadence', 'mamie', 's0', 0, 'Dans ce coffret, il y a le tic-tac de toute une vie, mon petit. Et dans ma tasse, un nuage de lait.', { assis: 1 }], ['Monsieur de Lardon', 'notable', 's1', 0, 'Le chocolat du Grand Bal ! On en parle jusqu’à Versailles, jeune homme.', { assis: 1 }], ['Titi', 'garcon', 'bar', 0, 'Un café, un chocolat, un sirop ? C’est moi qui sers, ce soir !', { r: 3 }]],
    opera: [['Piou', 'fifre', -3.4, -1.6, 'C’est moi qui joue pour l’Opéra. Enfin… devant l’Opéra.']],
    lepic: [['Marguerite', 'laitiere', -5, 1, 'Du lait frais de ce matin. Les chats du quartier me suivent partout.']],
    tertre: [['Rossignol', 'menestrel', -2.6, 1.6, 'Une chanson pour la route ? Celle-ci parle d’un bateau sur la Seine.']],
    pigalle: [['Adjudant Pompon', 'agent', 3.6, -1.8, 'Ça tourne, ça brille, ça chante… et moi je veille. Bonne soirée, petit.']],
    vosges: [['Caporal Biscuit', 'agent', -3.4, -2.6, 'Trente-six pavillons, quatre fontaines, et pas un papier par terre. Ma place préférée.']],
    butte: [['Boulon', 'mecano', -3, -2.2, 'Un coup de marteau, une goutte d’huile, et ça repart pour cent ans.']],
    atelier: [['Maître Tocante', 'horloger', .6, 1, 'Quarante-deux pendules, aucune à l’heure. C’est tout un art.']],
    sacre: [['Vieux Mérinos', 'ermite', 4.6, -1.6, 'Je suis monté ici pour le silence. Et pour la vue, aussi.']],
    arc: [['Brigadier Rex', 'agent', -4.2, -1.2, 'Douze avenues, une seule place. Regarde bien avant de traverser.']],
    champ: [['Monsieur Eiffel', 'eiffel', -2.4, -1.2, 'Avez-vous du nouveau, Inspecteur ? Votre carnet d’enquête vous rappellera où chercher.', { fixe: 1, vers: [0, -5] }], ['Professeur Hulotte', 'astronome', 3.2, -3, 'D’ici, la tour pointe droit sur l’étoile Polaire. J’ai vérifié trois fois.']],
    nef: [['Père Anselme', 'cure', 1.3, 9.6, 'Entre, mon enfant. Les vitraux sont plus beaux quand on prend son temps.', { fixe: 1 }]],
    parvis: [['Agent Filou', 'agent', 2.4, -3.2, 'Je garde le ballon. Personne ne s’envole sans dire bonjour.']],
  };
  // les habitants vivent : ils flânent autour de chez eux, se rejoignent et bavardent
  const vie = W => { const tous = () => Object.values(F.npcs).filter(a => a.rig.kind === 'human'), ok = (a, x, y) => { const c = F.gr && F.cell(x, y); return !!c && Math.abs((c - 1) / 50 - .5 - a.zz) < .45 && !F.exits.some(e => e.test && e.test(x, y)); };
    const libre = (a, x, y) => { const n = Math.ceil(Math.hypot(x - a.x, y - a.y) / .25); for (let i = 1; i <= n; i++) if (!ok(a, a.x + (x - a.x) * i / n, a.y + (y - a.y) * i / n)) return false; return !tous().some(o => o !== a && Math.hypot(o.x - x, o.y - y) < .95) && !F.things.some(t => !t.a && Math.hypot(t.x - x, t.y - y) < t.r + 1.7); };
    const va = (w, x, y) => { w.tgt = [x, y]; w.st = 1; w.a.set('walk'); }, stop = w => { w.st = 0; w.tgt = null; w.a.set('idle'); w.t = 2 + R() * 5; }, tourne = (a, x, y) => { a.g.rotation.y = a.ry0 = Math.atan2(x - a.x, -(y - a.y)); };
    const bulle = () => { const e = el('<div class="papote"><b>…</b></div>', $('#ui')); BUL.push(e); return e; }; let ch = null, att = 5 + R() * 6;
    F.upd.push(dt => { if (F.lock) { for (const w of W) if (w.st) w.a.set('idle'); return; } const H = F.pos;
      for (const w of W) { const a = w.a; if (ch && (ch.a === a || ch.b === a) && ch.on) continue; if (!w.st) { a.set('idle'); w.t -= dt; if (w.t <= 0 && !(ch && ch.w === w) && Math.hypot(a.x - H[0], a.y - H[1]) > 2.4) { w.t = 1; for (let i = 0; i < 6; i++) { const g = R() * 6.28, d = .9 + R() * w.r, x = w.home[0] + Math.cos(g) * d * (R() < .5 ? 1 : .5), y = w.home[1] + Math.sin(g) * d * .7; if (libre(a, x, y)) { va(w, x, y); break; } } } continue; }
        const dx = w.tgt[0] - a.x, dy = w.tgt[1] - a.y, m = Math.hypot(dx, dy), pas = Math.min(m, dt * 1.05), nx = a.x + dx / (m || 1) * pas, ny = a.y + dy / (m || 1) * pas; if (Math.hypot(a.x - H[0], a.y - H[1]) < 2.1 && !(ch && ch.w === w)) { stop(w); tourne(a, H[0], H[1]); w.t = 1.5; continue; } if (m < .06) { stop(w); if (ch && ch.w === w) ch.on = 1; continue; } if (!ok(a, nx, ny) || Math.hypot(nx - H[0], ny - H[1]) < .85) { stop(w); w.t = .8; if (ch && ch.w === w) { ch = null; att = 6; } continue; }
        a.set('walk'); a.x = nx; a.y = ny; a.zz = (F.cell(nx, ny) - 1) / 50 - .5; a.g.position.copy(B(nx, ny, a.zz)); a.g.rotation.y = a.ry0 = Math.atan2(dx, -dy); }
      if (!ch) { att -= dt; if (att <= 0) { att = 4; const L = tous(); if (L.length > 1) { const a = L[R() * L.length | 0], pr = L.filter(o => o !== a && Math.hypot(o.x - a.x, o.y - a.y) < 9).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0]; if (pr) { const wa = W.find(w => w.a === a), wb = W.find(w => w.a === pr), w = wa || wb, o = w ? (w.a === a ? pr : a) : null, d = Math.hypot(a.x - pr.x, a.y - pr.y);
            if (!w) { if (d < 3.2) ch = { a, b: pr, on: 1, t: 7 }; } else { const ux = (w.a.x - o.x) / d, uy = (w.a.y - o.y) / d, x = o.x + ux * 1.15, y = o.y + uy * 1.15; if (d < 1.6) ch = { a: w.a, b: o, w, on: 1, t: 7 }; else if (libre(w.a, x, y)) { ch = { a: w.a, b: o, w, on: 0, t: 7 }; va(w, x, y); } } } } } }
      else if (ch.on) { if (!ch.e) { ch.e = [bulle(), bulle()]; for (const [p, q] of [[ch.a, ch.b], [ch.b, ch.a]]) { const w = W.find(w => w.a === p); if (w) { stop(w); tourne(p, q.x, q.y); } } } ch.t -= dt; const qui = (ch.t / 1.5 | 0) % 2, P = [ch.a, ch.b]; P[qui].talk = .25;
        ch.e.forEach((e, i) => { const p = P[i], q = S.screen(B(p.x, p.y, p.zz + (p.sit ? 1.45 : 1.75))); e.style.transform = `translate(${q.x}px,${q.y}px)`; e.hidden = i !== qui || $('#hud').hidden; }); if (ch.t <= 0) { ch.e.forEach(e => e.remove()); ch = null; att = 7 + R() * 9; } } }); };
  const peuple = id => { const W = []; for (const [n, k, x, y, t, o = {}] of GENS[id] || []) { const q = S.m.pts, fixe = typeof x === 'string' || o.brut || o.assis || o.fixe, p = x === 'bar' ? q.bar : typeof x === 'string' ? q['siege' + x[1]] : o.brut ? [x, y] : F.snap(x, y), a = dit(n, k, p[0], p[1], t, typeof x === 'string' && o.assis ? { ...o, vers: [p[0], p[1] - 2] } : o); if (!fixe && F.gr) { a.zz = (F.cell(p[0], p[1]) - 1) / 50 - .5; W.push({ a, home: p, r: 2.6, st: 0, t: 1 + R() * 5 }); } } if (F.gr && !['rame', 'metro'].includes(id)) vie(W); };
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
  const sieges = () => { A.sit = false; let dos = null; const lever = () => { if (!dos) return; A.sit = false; F.place(dos[0], dos[1], dos[2]); dos = null; }; F.upd.push(() => { if (dos && Math.hypot(F.input.x, F.input.y) > .35) lever(); });
    for (const k in S.m.pts) { const banc = k.startsWith('banc'); if (!banc && !k.startsWith('chaise')) continue; const [x, y, z = 0, rz = 0] = S.m.pts[k], dx = Math.sin(rz), dy = -Math.cos(rz); if (Object.values(F.npcs).some(a => Math.hypot(a.x - x, a.y - y) < .55)) continue;
      F.thing(x + dx * .5, y + dy * .5, banc ? .95 : .7, 'S’asseoir', () => { if (dos) return lever(); dos = [F.pos[0], F.pos[1], F.h]; F.place(x + dx * (banc ? .06 : .04), y + dy * (banc ? .06 : .04), z, banc ? 0 : rz); A.sit = banc ? .47 : .45; }); } };
  const STA = { rivoli: 'Louvre', opera: 'Opéra', pigalle: 'Blanche', lepic: 'Abbesses', lachaise: 'Père-Lachaise', parvis: 'Cité', vosges: 'Saint-Paul', champ: 'Champ-de-Mars', arc: 'Étoile' };
  const bouche = id => { const p = S.m.pts.metro; if (p && STA[id]) F.thing(p[0], p[1], 1.2, 'Prendre le métro', async () => { sfx('door'); G.station = id; await go('metro'); }); };
  const trajet = async () => { const L = Object.keys(STA).filter(k => k !== G.station), i = await choose('Quelle station ?', [...L.map(k => STA[k]), 'Rester sur le quai'], { auto: 0 }); if (i >= L.length) return; F.lock++; G.station = L[i]; await go('rame'); banner('Métropolitain', 'Direction ' + STA[L[i]]); await sleep(7200); await go('metro'); F.lock--; };
  const porte = (p, txt, to, r = 1.5) => F.thing(p[0], p[1], r, txt, async () => { sfx('door'); await go(...to); });
  const Z = {
    quais: { t: ['Les quais de Seine', 'Les bouquinistes'], start: [0, -5], set() { glowLamps(); F.amb = leavesFx(nuit); F.npc('barque', 'barque', QB[0], QB[1], { z: QB[2], solid: 0, noblob: 1, ry: .12 }); porte(S.m.exits.cata, 'Entrer', ['cata'], 1.9); bas(['rivoli', G_], 'Rue de Rivoli', -99, 2.5); bas(['pont', [-8.2, 0]], 'Le pont', 2.5, 99); } },
    rivoli: { t: ['Rue de Rivoli', 'Sous les arcades du Louvre'], start: G_, set() { glowLamps(); F.amb = nuit; bord(-1, ['quais', BAS(-1)], 'Les quais'); bord(1, ['arc', BAS(1.5)], 'Arc de Triomphe'); fond(0, 10.6, ['louvre', BAS(-1)], 'Le Louvre', 2.2); } },
    louvre: { t: ['Le Louvre', 'La cour et sa pyramide'], start: BAS(0), set() { glowLamps(); F.amb = motes([1, .8, .5], 3); bas(['rivoli', [0, 8.2]], 'Rue de Rivoli', -99, 3); bas(['avenue', G_], 'Avenue de l’Opéra', 3, 99); } },
    avenue: { t: ['Avenue de l’Opéra', 'Cafés et boutiques'], start: G_, set() { glowLamps(); F.amb = nuit; { const p = F.snap(-8.7, 5.4); F.thing(p[0], p[1], 1.3, 'Entrer au café', async () => { sfx('door'); await go('cafe'); }); sentier(-8.7, 2.6, -8.7, 6.4, 0, 1.3); } bord(-1, ['louvre', BAS(5.5)], 'Le Louvre'); bord(1, ['pigalle', G_], 'Pigalle'); const [x] = S.m.pts.fond; fond(x, 11.4, ['opera', BAS(0)], 'L’Opéra'); } },
    opera: { t: ['L’Opéra', 'La place et le grand perron'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); porte(S.m.pts.porte, 'Entrer', ['opint']); bas(['avenue', [3.1, 8.6]], 'Avenue de l’Opéra'); } },
    opint: { t: ['L’Opéra', 'Le grand escalier'], start: BAS(0), set() { F.amb = motes([1, .8, .4], 4, .08); F.upd.push(dt => S.m.lamps.forEach(l => { const v = B(...l.p); if (R() < dt * 30) S.fx.flame(v.x + (R() - .5) * .5, v.y - .1, v.z + (R() - .5) * .5, .3); })); bas(['opera', [0, 7.4]], 'Sortir'); } },
    arc: { t: ['L’Arc de Triomphe', 'En haut des Champs-Élysées'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); F.upd.push(dt => { for (let k = 0; k < 2; k++) if (R() < dt * 50) S.fx.flame((R() - .5) * .5, .7, -19.7 + (R() - .5) * .5, 1.5); }); bas(['rivoli', D_], 'Rue de Rivoli', -2.5, 99); bas(['champ', BAS(0)], 'Champ-de-Mars', -99, -2.5); } },
    champ: { t: ['Le Champ-de-Mars', 'Au pied de la tour Eiffel'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); porte(S.m.pts.tour, 'Monter', ['tour'], 1.7); bas(['arc', BAS(-5)], 'Arc de Triomphe'); } },
    tour: { t: ['La tour Eiffel', 'Le sommet'], start: [0, -4.4], set() { glowLamps(); F.amb = motes([1, .4, .9], 8, .12); bas(['champ', [0, 6.4]], 'Redescendre'); } },
    lepic: { t: ['La rue qui monte', 'Vers la Butte Montmartre'], start: G_, set() { glowLamps(); F.amb = soir; bord(-1, ['pigalle', D_], 'Pigalle'); bord(1, ['tertre', BAS(-5)], 'Place du Tertre'); const [x] = S.m.pts.fond; fond(x, 6.4, ['butte', BAS(.3)], 'Place du Moulin', 1.7); } },
    butte: { t: ['La Butte Montmartre', 'La place du Moulin'], start: BAS(.3), set() { wings(); glowLamps(); F.amb = soir; porte(S.m.pts.porte, 'Entrer', ['atelier'], 1.35); bas(['lepic', [-3.5, 4.4]], 'La rue qui monte'); fond(0, 15.2, ['tertre', BAS(5)], 'Place du Tertre', 9, 3.6); } },
    atelier: { t: ['Horlogerie Cadence', 'Quarante-deux pendules, aucune à l’heure'], start: [-4.2, -1.0], set() { F.amb = dt => { const v = B(...S.m.lamps[0].p); if (R() < dt * 45) S.fx.flame(v.x + (R() - .5) * .7, v.y - .4, v.z - .25, .75); motes([1, .75, .4], 2, .07)(dt); }; F.thing(-5.0, -1.4, 1.5, 'Sortir', async () => { sfx('door'); await go('butte', [4.9, -.4]); }); } },
    tertre: { t: ['La place du Tertre', 'Cafés, parasols et chevalets'], start: BAS(-5), set() { glowLamps(); F.amb = soir; bas(['lepic', D_], 'La rue qui monte', -99, -1.5); bas(['butte', [0, 13.4]], 'Place du Moulin', 1.5, 99); fond(0, 11, ['sacre', BAS(0)], 'Le Sacré-Cœur'); } },
    sacre: { t: ['Le Sacré-Cœur', 'Le parvis'], start: BAS(0), set() { glowLamps(); F.amb = soir; bas(['tertre', [0, 8.6]], 'Place du Tertre'); } },
    pont: { t: ['Le pont', 'Entre les quais et l’île de la Cité'], start: [-8.2, 0], set() { glowLamps(); F.amb = nuit; bord(-1, ['quais', BAS(5)], 'Les quais', 0); bord(1, ['parvis', BAS(-3.5)], 'Notre-Dame', 0); { const e = S.m.pts.escalier, q = META.berges.pts.escalier; sortie((x, y) => y < -4.15, ['berges', q], [e[0], -1.6, e[0], -4.9, 0, 1.3]); } } },
    parvis: { t: ['Notre-Dame', 'Le parvis et son marché'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(nuit); bas(['pont', [8.2, 0]], 'Le pont', -99, 0); bas(['vosges', BAS(-4)], 'Place des Vosges', 0, 99); const p = S.m.pts.porte; porte([p[0], p[1] - .4], 'Entrer', ['nef']); const [bx, by] = S.m.pts.ballon; F.thing(bx - .9, by - 1.2, 1.7, 'Promenade en ballon', vol);
      const E = [['Minette', 'chatte', -5.6, 3.4, .5, 'Des fleurs pour ta maman, un petit pain pour toi. Encore tiède !'], ['Maître Goupil', 'erudit', -6.4, -1.6, 1.1, 'Cartes, grimoires, récits de voyage… Tout Paris tient dans mes rouleaux.'], ['Gaspard', 'epicier', 5.2, 4.6, -.45, 'Pommes du Limousin, poires de Touraine. Je pèse, tu goûtes.'], ['Père Miche', 'boulanger', -2.0, 6.6, .1, 'Baguettes dorées, croissants du matin ! Le four ne dort jamais.']];
      for (const [n, k, x, y, rz, t] of E) { const lx = n === 'Gaspard' ? -1.95 : 1.95, ly = -.75, p = n === 'Père Miche' ? F.snap(-1.7, 5.2) : F.snap(x + lx * Math.cos(rz) - ly * Math.sin(rz), y + lx * Math.sin(rz) + ly * Math.cos(rz)); dit(n, k, p[0], p[1], t); } } },
    nef: { t: ['Notre-Dame', 'La nef'], start: BAS(0), set() { F.amb = motes([.8, .7, 1], 4, .08); F.upd.push(dt => S.m.lamps.forEach(l => { const v = B(...l.p); for (let k = 0; k < 2; k++) if (R() < dt * 30) S.fx.flame(v.x + (R() - .5) * .7, v.y - .3, v.z + (R() - .5) * .7, .28); })); bas(['parvis', [0, 7.4]], 'Sortir', -1.6, 1.6); porte(S.m.pts.tours, 'Monter aux tours', ['galerie'], 1.7); } },
    galerie: { t: ['Notre-Dame', 'Galerie des Chimères'], start: [-5.4, -2.6], set() { glowLamps(); F.amb = motes([.8, .7, 1], 3); F.thing(-6.6, -2.6, 1.6, 'Redescendre', () => go('nef', [-6.4, -7.4])); } },
    berges: { t: ['Les berges de la Seine', 'Pêcheurs, péniches et reflets'], start: [-8.8, -1], set() { glowLamps(); F.amb = motes([.7, .8, 1], 2); sortie((x, y) => x < -11.4 && y < .8 && y > -2.7, ['pont', [8.9, -2.5]]); const p = S.m.pts, zw = p.bateau[2];
      dit('Père Moustache', 'pecheurChat', p.peche0[0], p.peche0[1] + .35, 'Chut… ça mord. Enfin, ça va mordre. Ça fait trois heures que ça va mordre.', { assis: .16, vers: [p.peche0[0], 30], brut: 1, r: 1.9 }); dit('Tonton Bouchon', 'pecheurChien', p.peche1[0], p.peche1[1] + .35, 'La Seine, petit, c’est comme la soupe : faut la regarder longtemps pour voir ce qu’il y a dedans.', { assis: .16, vers: [p.peche1[0], 30], brut: 1, r: 1.9 });
      const b = F.npc('peniche', 'peniche', 34, p.bateau[1], { z: zw + .62, solid: 0, noblob: 1, ry: PI }); let k = R() * 20; const f = B(...p.fumee);
      F.upd.push(dt => { k += dt; const x = 34 - ((k * 1.5) % 78); b.x = x; b.g.position.x = x; b.g.position.y = zw + .62 + Math.sin(k * 1.3) * .03; if (R() < dt * 9) S.fx.smoke(x + 4.4, zw + 3.2, -p.bateau[1] - .3, .9, [.5, .5, .56], .22); if (R() < dt * 30) { const v = B(x + 6.4 + R() * 3, p.bateau[1] + (R() - .5) * 2.6, zw + .05); S.fx.emit({ x: v.x, y: v.y, z: v.z, vx: .5 + R() * .5, l: 1.4, s: .12, s1: .5, k: 1, c: [.75, .85, 1], a: .16 }); }
        if (R() < dt * 5) S.fx.smoke(f.x, f.y, f.z, .5, [.45, .45, .5], .18); if (R() < dt * 26) { const v = B((R() - .5) * 44, 5 + R() * R() * 24, zw + .04); S.fx.emit({ x: v.x, y: v.y, z: v.z, l: .5 + R() * .6, s: .1 + R() * .12, k: 2, c: R() < .5 ? [1, .78, .45] : [.7, .85, 1], a: .55 }); } }); } },
    pigalle: { t: ['Pigalle', 'Le Moulin Rouge'], start: G_, set() { glowLamps(); F.amb = nuit; bord(-1, ['avenue', D_], 'Avenue de l’Opéra'); bord(1, ['lepic', G_], 'Montmartre');
      const g = new THREE.Group(), rouge = new THREE.MeshBasicMaterial({ color: '#9c1c22' }), amp = new THREE.MeshBasicMaterial({ color: '#ffd68a' }), bo = (w, h, d, x, y, m = rouge) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, 0); return q; };
      for (let i = 0; i < 4; i++) { const p = new THREE.Group(); p.rotation.z = i * PI / 2 + .3; p.add(bo(.12, 4.4, .1, 0, 2.2), bo(.07, 3.4, .06, .95, 2.7), bo(1.0, .07, .06, .48, 4.4), bo(1.0, .07, .06, .48, 1.0)); for (let k = 1; k < 9; k++) p.add(bo(.95, .04, .04, .48, 1.0 + k * .378)); for (let k = 0; k < 10; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), amp); s.position.set(.98, 1.0 + k * .378, .06); p.add(s); const s2 = s.clone(); s2.position.x = 0; p.add(s2); } g.add(p); }
      g.add(new THREE.Mesh(new THREE.SphereGeometry(.24, 12, 8), new THREE.MeshBasicMaterial({ color: '#d8a04a' }))); g.position.copy(B(...S.m.pts.ailes)); S.props.add(g); F.upd.push(dt => { g.rotation.z -= dt * .32; }); } },
    vosges: { t: ['La place des Vosges', 'Arcades, tilleuls et fontaines'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(soir); bas(['parvis', BAS(4)], 'Notre-Dame', -99, 0); bas(['lachaise', BAS(0)], 'Le Père-Lachaise', 0, 99); } },
    lachaise: { t: ['Le Père-Lachaise', 'Allées, tombeaux et veilleuses'], start: BAS(0), set() { glowLamps(); F.amb = leavesFx(motes([.7, .7, 1], 4, .1)); bas(['vosges', BAS(5)], 'Place des Vosges'); F.upd.push(dt => S.m.lamps.forEach(l => { if (R() < dt * 3) { const q = B(...l.p); S.fx.emit({ x: q.x + (R() - .5) * 6, y: q.y - 1.5 - R(), z: q.z + (R() - .5) * 6, vy: .15, l: 2.5, s: .6, s1: 1.6, k: 1, c: [.6, .62, .8], a: .05 }); } })); } },
    cafe: { t: ['Café du Grand Bal', 'Zinc, damier et chocolat chaud'], start: BAS(0), set() { F.amb = motes([1, .8, .5], 3, .07); bas(['avenue', [-8.7, 4.6]], 'Sortir', -1.8, 1.8); } },
    metro: { get t() { return ['Métropolitain', 'Station ' + (STA[G.station] || 'Louvre')]; }, start: [-7, -4.8], set() { F.amb = motes([1, .85, .6], 2, .06); const p = S.m.pts, st = STA[G.station] ? G.station : 'rivoli', q = META[st].pts; F.thing(p.rame[0], p.rame[1], 1.6, 'Monter dans la rame', trajet); for (const k of ['plaque0', 'plaque1']) if (p[k]) plaque(STA[st], p[k]);
      sortie((x, y) => x < p.start[0] - 2.1 && Math.abs(y - p.start[1]) < 1.7, [st, q.metroF || [q.metro[0], q.metro[1] - 1.9]]); } },
    rame: { get t() { return ['', '']; }, start: [0, -.45], set() { dit('Colombin', 'facteur', -1.05, .8, '', { assis: .5, vers: [-1.05, -3], brut: 1 }); dit('Dame Réglisse', 'herboriste', 1.25, .8, '', { assis: .5, vers: [1.25, -3], brut: 1 }); let k = 0; F.upd.push(dt => { k += dt; S.lamps([.75 + .25 * Math.sin(k * 23), .8 + .2 * Math.sin(k * 17 + 1), .75 + .25 * Math.sin(k * 29 + 2)]); A.g.position.y += Math.sin(k * 31) * .0035; for (const [x, y, zz] of S.m.pts.fen) if (R() < dt * 9) { const v = B(x + (R() - .5) * .8, y - .07, zz + (R() - .5) * .6); S.fx.emit({ x: v.x + .5, y: v.y, z: v.z, vx: -9 - R() * 5, l: .1 + R() * .05, s: .09, s1: .05, k: 2, c: R() < .3 ? [1, .8, .4] : [.6, .75, 1], a: .9 }); } }); } },
    cata: { t: ['Les catacombes', 'L’Empire des Ombres'], start: [-6.2, .4], set() { glowLamps(); F.amb = motes([.3, 1, .85], 7, .12); F.thing(-7.2, .6, 1.5, 'Remonter', () => go('quais', [5.4, -1.2])); } },
  };
  async function go(id, at, ry) {
    await fade(true, 380); $('#hud').hidden = false; $('#but').hidden = true; clean(); F.clear(); F.enc = null; const z = Z[id] || Z.quais; if (!Z[id]) { id = 'quais'; at = null; } G.scene = id; await S.plate(id); S.m.block = S.m.block.filter(q => !q.id); S.lamps([1, 1, 1], true); A.arm = false; A.g.visible = true; A.set('idle'); F.z = id === 'atelier' || id === 'cafe' ? 1.12 : id === 'tour' || id === 'rame' ? 1.02 : 1.3; F.useGrid(S.m.grid); let s = at || z.start; if (s[1] === 'b') s = [s[0], F.gr.y0 + 2.4]; s = F.snap(s[0], s[1], s[1] > 6 && S.m.grid && id !== 'nef' ? 2.5 : 0); F.h = F.height(s[0], s[1], F.zOf(s[0], s[1])); z.set(); peuple(id); bouche(id); sieges(); for (const k in S.m.pts) if (k.startsWith('eau') || k === 'fontaine') fontaine(S.m.pts[k], k !== 'fontaine'); const arr = id === 'quais' && !G.f.arr; if (arr) F.npcs.barque.g.position.copy(B(7.4, 21, -2.1)); F.place(s[0], s[1], F.h, id === 'atelier' ? 1.2 : Math.atan2(-s[0], s[1] - 1)); S.view.z = F.z * 1.12; for (const e of F.exits) e.in = e.test ? e.test(s[0], s[1]) : Math.hypot(s[0] - e.x, s[1] - e.y) < e.r; G.at = [s[0], s[1]]; save(); $('#bA').textContent = 'Agir'; $('#bB').hidden = !(G.f.boussole && EXT.has(id)); if (arr) A.g.visible = false; if (enVol) A.g.visible = false; await fade(false, 420); if (z.t[0]) banner(...z.t); if (arr) { F.lock++; arrivee().catch(e => console.error('ERR arrivee', e)).finally(() => { F.lock--; if (!G.f.c1) chap1().catch(e => console.error('ERR chapitre 1', e)); }); }
  }
  const intro = court => { arrCourt = !!court; return go('quais', [4.3, 4.5], PI); };
  return { go, intro, Z, clean, appel, survol, descente };
}
