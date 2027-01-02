// personnages en sprites (une seule image pour toutes les planches) : planches en rendu 3D fournies par Germain, découpées et posées sur un panneau tourné vers la caméra
import { IMG_PASSAGERS } from './caleche_img.js';
import { DANSEUSES } from './danseuses_img.js'; import * as THREE from 'three';
import P from './sprites2d.json'; import { MODELES, TENUE } from './gens.js';
// haut = taille du personnage en mètres, du sommet (chapeau compris) aux pieds
// haut = taille du personnage en mètres, du sommet (chapeau compris) aux pieds
// les petits (Hugo, Gavroche, les petites bêtes) agrandis d'environ 40 % pour ne pas paraître minuscules à côté des grands
const HAUT = { griffe: 1.16, hugo: 1.7, eiffel: 1.86, crieur: 1.15, detective: 1.55, acolyte: 1.1, tesla: 1.88, baronParis: 2.06, blaireau: 1.45, bouc: 1.62, canard: 1.42, castor: 1.4, cerf: 1.74, corbeau: 1.55, crapaud: 1.38, ecureuil: 1.2, hamster: 1.12, herisson: 1.18, loutre: 1.38, oie: 1.55, taupe: 1.18, tortue: 1.2, raton: 1.4, coq: 1.55, vieillard: 1.64, mamie: 1.5, vieilledame: 1.5, aviateur: 1.48, agent: 1.72, barbiche: 1.76, blond: 1.78, brun: 1.78, biblio: 1.84, loup: 1.86, duc: 1.98, allumeur: 1.5, filoche: 1.52, rabiot: 1.44, miette: 1.36, eveque: 2.04, chattev: 1.68, caniche: 1.68, hyene: 1.74, mere: 1.62, clemence: 1.58, blandine: 1.6, philomene: 1.5, amandine: 1.6, josephine: 1.56, pauline: 1.56, lucie: 1.46, poubelle: 1.8, chien1: 1.52, chien2: 1.52, chien3: 1.52, chien4: 1.52, chien5: 1.52, chien6: 1.52, furet: 1.45, roussette: 1.25, balzac: 1.5, firmin: 1.42, soeur: 1.6, infirmiere: 1.62, sagefemme: 1.62, fauteuil: 1.62,
  horloger: 1.76, notable: 1.72, laitiere: 1.76, mecano: 1.76, gardien: 1.15, boulanger: 1.64, epicier: 1.76, erudit: 1.82, chatte: 1.58, pecheurChat: 1.62, pecheurChien: 1.76, minou: .66, facteur: 1.12, cure: 1.74, ermite: 1.74, herboriste: 1.58, garcon: 1.42, fille: 1.58 };
// les villageois n°7 à 56 (les passants dessinés par Germain) : la taille suit l'espèce
const ESP = { chat: 1.5, chien: 1.56, cochon: 1.52, renard: 1.54 }; MODELES.forEach((m, i) => { HAUT['v' + (i + 1)] = ESP[m[0]] || 1.5; });
// la carrure : les planches trop fines à côté des autres sont un peu élargies
const LARG = { baronParis: 1.08 };
const FPS = { firmin: 6, fauteuil: 6, crieur: 9.5, detective: 7.5, acolyte: 9, tesla: 9, vieillard: 7, mamie: 7, vieilledame: 7, tortue: 6.5, ecureuil: 9.5, hamster: 9 };
P.sergent = P.brun; HAUT.sergent = HAUT.brun; HAUT.voleur = 1.42; for (const k in DANSEUSES) { P[k] = DANSEUSES[k]; HAUT[k] = 1.86 * P[k].th / DANSEUSES.framboise.th; } export const SPR = {}; for (const k in P) SPR[k] = { M: P[k], src: P[k].src, haut: P[k].haut || HAUT[k] || 1.5, fps: FPS[k], perche: (/^acolyte/.test(k) || k === 'facteur') && !P[k].f.repos };
// la tenue choisie dans la penderie : Hugo et Gavroche ont une planche par tenue (hugo_marin, acolyte_marin…) ; si le téléphone ne sait pas la lire, ils gardent leurs habits de tous les jours
const RATE = new Set(), habit = k => { const t = k === 'hugo' ? TENUE.h : k === 'acolyte' ? TENUE.g : 'detective', n = k + '_' + t; return t !== 'detective' && SPR[n] && !RATE.has(n) ? n : k; };
let CAM = null, SUN = null; const EMI = +(new URLSearchParams(location.search).get('emi') ?? .1); const TEX = {};
// chaque personnage prend la lumière du décor autour de lui : plus sombre dans l'ombre, réchauffé sous une lanterne, teinté par le lieu
let SCENE = null; const L3 = [0, 0, 0], M3 = [0, 0, 0], PV = new THREE.Vector3(); export const REGL = { ref: .13, force: .5, min: .52, max: 1.1, teinte: .22, heros: .95 }; window.__regl = REGL;
export function eclaire(mat, pos, h, dt, E) {
  if ((E.t -= dt) <= 0) { E.t = .12; if (SCENE?.lueur(PV.copy(pos), L3)) { SCENE.lueur(PV.set(pos.x, pos.y + h * .5, pos.z), M3); const mini = E.h ? REGL.heros : REGL.min; const r = L3.map((v, k) => v * .65 + M3[k] * .35), l = Math.max(1e-4, r[0] * .3 + r[1] * .55 + r[2] * .15), g = Math.max(mini, Math.min(REGL.max, (l / REGL.ref) ** REGL.force)); E.l = l; E.b = r.map(v => g * (1 + REGL.teinte * (Math.max(.45, Math.min(1.7, v / l)) - 1))); if (!E.c) E.c = [...E.b]; } }
  if (!E.c) return; const q = 1 - Math.exp(-dt * 5); for (let k = 0; k < 3; k++) E.c[k] += (E.b[k] - E.c[k]) * q; mat.color.setRGB(...E.c); mat.emissive.setRGB(EMI * E.c[0], EMI * E.c[1], EMI * E.c[2]); }
export const initSprites = (cam, sun, scene) => { CAM = cam; SUN = sun; SCENE = scene; tex(habit('hugo')); tex(habit('acolyte')); }; // les autres planches se chargent quand le personnage apparaît
// une planche par personnage, chargée à sa première apparition ; chaque personnage en utilise une copie (décalage propre), remplie dès que l'image arrive
window.__planches = () => { let o = 0, n = 0; for (const k in TEX) { const i = TEX[k].image; if (i) { o += i.width * i.height * 5.33; n++; } } return [n, Math.round(o / 1048576)]; }; let ATT = 0; { const M = THREE.DefaultLoadingManager, d = M.itemStart.bind(M), f = M.itemEnd.bind(M); M.itemStart = u => { ATT++; d(u); }; M.itemEnd = u => { ATT--; f(u); }; } export const enCharge = () => ATT; // images encore en route
// la mémoire a une limite : au-delà (lieux très peuplés, petits téléphones), une planche secondaire est rangée un peu plus petite ; ses repères sont en proportion, rien ne bouge à l'écran
const PLEIN = (navigator.deviceMemory || 8) <= 4 ? 170 : 300; const allege = t => { try { const i = t.image; if (!i || /s_(hugo|acolyte|caleche|combat)/.test(i.src || '')) return; let o = 0; for (const k in TEX) { const j = TEX[k].image; if (j && j !== i) o += j.width * j.height * 5.33 / 1048576; } const mo = i.width * i.height * 5.33 / 1048576; if (o + mo < PLEIN) return; const e = o > PLEIN ? .66 : .76, c = document.createElement('canvas'); c.width = Math.round(i.width * e); c.height = Math.round(i.height * e); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); t.image = c; t.needsUpdate = true; } catch { } };
const charge = src => TEX[src] ||= (() => { const C = []; const t = new THREE.TextureLoader().load(src, () => { allege(t); for (const c of C) { c.image = t.image; c.needsUpdate = true; } C.length = 0; }, undefined, () => { const n = Object.keys(SPR).find(q => SPR[q].src === src); if (/^(hugo|acolyte)_/.test(n)) { RATE.add(n); delete TEX[src]; VETUS.forEach(a => rhabille(a)); } }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.cop = []; t.copie = () => { const c = t.clone(); t.cop.push(c); if (t.image) c.version = 1; /* la planche est déjà sur la carte graphique : surtout ne pas la renvoyer (38 Mo) à chaque nouveau personnage */ else C.push(c); return c; }; return t; })();
// préparer à l'avance les planches des passants d'un quartier : chargées et envoyées à la carte graphique sous le noir, jamais en pleine marche
export const prepare = srcs => { for (const s of srcs) charge(s).lieu = SCENE.name; }; export const envoie = R => { for (const s in TEX) { const t = TEX[s]; if (t.image && !t.la) { t.la = 1; R.initTexture(t); } } };
const tex = k => charge(SPR[k].src);
// la mémoire du téléphone : les planches des personnages absents du lieu sont rendues (sauf les dernières vues, Hugo et Gavroche) ; sans cela, visiter tout Paris remplirait la mémoire et le jeu se fermerait
let VUE = 0; export function menage(garde = 6) { VUE++; const la = new Set(); SCENE?.S.traverse(o => { const m = o.material?.map; if (m?.source) la.add(m.source); }); const L = [];
  for (const src in TEX) { const t = TEX[src]; if (t.lieu === SCENE.name || la.has(t.source) || t.cop.some(c => la.has(c.source)) || src === SPR[habit('hugo')].src || src === SPR[habit('acolyte')].src) t.vu = VUE; else if (t.image) L.push([t.vu || 0, src]); else continue; }
  L.sort((a, b) => b[0] - a[0]); for (const [, src] of L.slice(garde)) { const t = TEX[src]; t.cop.forEach(c => c.dispose()); t.dispose(); delete TEX[src]; } return Object.keys(TEX).length; }
const V = new THREE.Vector3(), W = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), SV = new THREE.Vector3();
// changer de tenue : on ôte les deux panneaux du personnage et on les refait avec la nouvelle planche, sans toucher au reste
const VETUS = new Set(); export function rhabille(actor) { const q = actor.role, n = q && habit(q); if (!q || !actor.sprite || n === actor.habit) return; const v = actor.sprite; actor.g.remove(v, actor.sombre); v.geometry.dispose(); v.material.dispose(); actor.sombre.material.dispose(); actor.sprite = null; sprite2d(actor, q); }
// Hugo de côté : sur sa planche, le corps et les jambes sont tassés (13 % plus court que de face) alors que la tête est juste ; on rallonge du cou aux pieds. Ses gestes de profil, eux, sont dessinés un peu trop grands
const TA = {}, TAILLES = (k, M) => TA[k] ||= (() => { const o = {}; if (k !== 'hugo' || !M.f.course) return o; /* les tenues de boutique sont déjà justes */ const C = 112, met = (L, e, t = 1) => { for (const n of L || []) o[n] = [C, e, t]; }; met(M.f.profil, 1.155); met(M.f.course.profil, 1.16); met(M.f.diagR, 1.03); met(M.f.course.diagR, 1.03); met(M.f.main?.[1], 1, .945); met(M.f.baisser?.[1], 1, .955); return o; })();
export function sprite2d(actor, role) {
  if (actor.sprite) return actor.sprite; const key = habit(role); if (role === 'hugo' || role === 'acolyte') { actor.role = role; actor.habit = key; for (const a of VETUS) if (a !== actor && !a.g.parent) VETUS.delete(a); VETUS.add(actor); }
  const { M, haut, fps = 8, perche } = SPR[key], cam = CAM, sun = SUN;
  const t = tex(key).copie(); if (!M.r) t.repeat.set(M.cw / M.W, M.ch / M.H);
  const k = haut / M.th, w = M.r ? 1 : M.cw * k * (LARG[key] || 1), h = M.r ? 1 : M.ch * k, geo = new THREE.PlaneGeometry(w, h, 1, M.r ? 2 : 1); if (M.r) geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, haut / 2, 0), haut); else geo.translate(M.pied ? (M.cw / 2 - M.pied) * k : 0, h / 2 - M.bot * k, 0);
  // éclairé par les lumières du décor comme les personnages 3D (normales un peu levées vers le ciel), avec à peine de lumière propre
  { const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); }
  const mat = new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, alphaTest: .32, side: THREE.DoubleSide });
  // les pattes dessinées un peu sous la ligne du sol ne s'enfoncent plus dans les pavés : le bas du panneau est rapproché de la caméra en profondeur, sans bouger à l'écran
  if (M.r) { mat.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 pr = projectionMatrix * vec4(mvPosition.xyz * (1. - .3 * (1. - uv.y) / max(1., -mvPosition.z)), 1.); gl_Position.z = pr.z / pr.w * gl_Position.w; }'); }; mat.customProgramCacheKey = () => 'pattes'; }
  const m = new THREE.Mesh(geo, mat); m.name = 'sprite2d'; m.renderOrder = 3; actor.g.add(m); actor.sprite = m;
  // l'ombre portée : un second panneau, invisible à l'écran, tourné vers le soleil ; il ne compte que pour la carte des ombres (silhouette découpée)
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }));
  om.castShadow = true; om.name = 'sprite2d_ombre'; actor.g.add(om); actor.sombre = om;
  const cache = () => { for (const kd of actor.kids || []) kd.visible = false; };
  cache(); if (!actor.rs0) { actor.rs0 = actor.reskin.bind(actor); actor.reskin = rig => { actor.rs0(rig); cache(); rhabille(actor); }; }
  let last = null, mir = false, ph = 0, cur = -1, curMir = null, arret = 9, sens = 'descend', court = false;
  const pose = (n, mi) => { if (n === cur && mi === curMir) return; cur = n; curMir = mi;
    // nouvelles planches : chaque image est rognée au plus juste ; le panneau prend sa taille exacte, posée sur les pieds
    if (M.r) { const [x, y, w, h, px, py] = M.r[n], P_ = geo.attributes.position, U_ = geo.attributes.uv, [cou, et, ta] = TAILLES(key, M)[n] || [h / 2, 1, 1], kt = k * ta, g = (mi ? px - w : -px) * kt, d = g + w * kt; t.repeat.set((mi ? -1 : 1) * w / M.W, h / M.H); t.offset.set((x + (mi ? w : 0)) / M.W, 1 - (y + h) / M.H);
      // trois hauteurs : le sommet, le cou, les pieds ; entre le cou et les pieds, le corps peut être allongé sans toucher à la tête
      const mil = (py - cou) * et * kt, ht = mil + cou * kt, ba = (py - h) * kt; P_.setXY(0, g, ht); P_.setXY(1, d, ht); P_.setXY(2, g, mil); P_.setXY(3, d, mil); P_.setXY(4, g, ba); P_.setXY(5, d, ba); U_.setY(2, 1 - cou / h); U_.setY(3, 1 - cou / h); U_.needsUpdate = true; P_.needsUpdate = true; return; }
    const c = n % M.cols, r = (n / M.cols) | 0;
    t.repeat.x = (mi ? -1 : 1) * M.cw / M.W; t.offset.set((M.x0 + (c + (mi ? 1 : 0)) * M.cw) / M.W, 1 - (M.y0 + (r + 1) * M.ch) / M.H); };
  // sens d'après un vecteur au sol, vu de la caméra : de profil, de dos (on s'éloigne) ou de face (on vient vers nous)
  const classe = (dx, dz, dg) => { cam.getWorldDirection(V); V.y = 0; V.normalize(); const fx = V.x, fz = V.z, rx = -fz, rz = fx;
    const a = dx * rx + dz * rz, b = dx * fx + dz * fz; if (dg && M.f.diagA) { const t = Math.atan2(Math.abs(b), Math.abs(a)), q = /^diag/.test(sens) ? .07 : 0; if (t > .46 - q && t < 1.13 + q) return [b > 0 ? 'diagR' : 'diagA', a < 0]; } if (Math.abs(a) > Math.abs(b) * .9) return ['profil', a < 0]; return [b > 0 ? 'monte' : 'descend', false]; };
  if (M.r) pose(M.f.vues[0], false);
  const ecl = { t: 0, h: role === 'hugo' || role === 'acolyte' }; /* Hugo et Gavroche, vêtus de sombre, gardent toujours assez de lumière pour qu'on les suive */ actor.ecl = ecl;
  actor.post = dt => {
    m.getWorldPosition(W); eclaire(mat, W, haut, dt, ecl); const p = actor.g.position;
    const cp = cam.getWorldPosition(V); Q.setFromAxisAngle(UP, Math.atan2(cp.x - W.x, cp.z - W.z)); actor.g.getWorldQuaternion(Q2); m.quaternion.copy(Q2.invert().multiply(Q)); if (actor.penche) m.rotateZ(actor.penche); /* debout dans la rame, on se balance */
    if (sun) { SV.copy(sun.position).sub(sun.target.position); Q.setFromAxisAngle(UP, Math.atan2(SV.x, SV.z)); actor.g.getWorldQuaternion(Q2); om.quaternion.copy(Q2.invert().multiply(Q)); }
    om.visible = m.visible = actor.g.visible !== false;
    let vx = 0, vz = 0; if (last) { vx = (p.x - last.x) / Math.max(dt, 1e-3); vz = (p.z - last.z) / Math.max(dt, 1e-3); } last = (last || new THREE.Vector3()).copy(p);
    const v = Math.hypot(vx, vz), marche = v > .25 && dt > 0 && !(actor.gst && actor.gst.t < .2) && !actor.embarque && !actor.sit; /* debout dans la barque : il ne marche pas sur place */
    // nouvelles planches (8 temps et diagonales) : le pas suit la distance parcourue, les pieds ne glissent plus ; un changement de direction garde le même temps du pas
    if (marche) actor.gst = null;
    if (marche && M.pas) { arret = 0; [sens, mir] = classe(vx, vz, 1); /* au-delà d'un certain pas, il court */ court = !!M.f.course && v > (court ? 2.1 : 2.45); const CD = M.cad || [.8, 1.55]; ph = (ph + dt * Math.max(CD[0], Math.min(CD[1], v / (court ? M.pasC : M.pas)))) % 1; const L = (court ? M.f.course : M.f)[sens], u = M.demi?.includes(sens) ? ph * 2 % 1 : ph; pose(L[Math.min(L.length - 1, u * L.length | 0)], mir); return; }
    if (marche) { arret = 0; [sens, mir] = classe(vx, vz); ph += dt * fps * (v > 2.7 ? 1.18 : 1);
      // profil gauche : la planche dédiée si elle existe, sinon le profil droit en miroir
      const L = sens === 'profil' && mir && M.f.profilG ? M.f.profilG : M.f[sens]; pose(L[(ph | 0) % L.length], sens === 'profil' && mir && !M.f.profilG); return; }
    arret += dt; if (arret < .12 && cur >= 0 && !actor.sit) return; // un petit délai évite le clignotement entre deux pas
    const ry = actor.g.rotation.y + (actor.porteur?.g.rotation.y || 0), [s2, mi2] = classe(Math.sin(ry), Math.cos(ry)), F = M.f.vues, A2 = M.f.assis;
    // se baisser pour ramasser ou examiner : il descend, touche le sol, puis se relève
    // il parle : de temps en temps il tend la main, au début d'une réplique (jamais assis, jamais de dos)
    if (actor.talk && !actor.dit) { actor.dit = 1; actor.nd = (actor.nd || 0) + 1; if (M.f.main && !actor.gst && !actor.sit && s2 !== 'monte' && actor.nd % 3 === 1) actor.gst = { t: -.15, g: 'main', d: 1.5 }; } else if (!actor.talk) actor.dit = 0;
    if (actor.gst && !actor.sit && M.f[actor.gst.g || 'baisser']) { const g = actor.gst, J = M.f[g.g || 'baisser']; g.t += dt; const n = J[0].length, up = g.g ? .34 : .44, te = up + (g.d ?? .42), i = g.t < up ? Math.max(0, g.t) / up * n | 0 : g.t < te ? n - 1 : n - 1 - ((g.t - te) / (.4 / n) | 0); if (g.t > .62 && g.ok) { g.ok(); g.ok = null; } if (i < 0) actor.gst = null; else if (g.t >= 0) { const pr = s2 !== 'descend'; pose(J[pr ? 1 : 0][Math.min(n - 1, i)], pr && mi2); return; } }
    // s'asseoir et se relever en douceur
    if (M.f.asseoir) { actor.sit0 = actor.sit ? (actor.sit0 || 0) + dt : 0; const u = actor.leve ?? (actor.sit ? .26 - actor.sit0 : 0); if (actor.sit && u > 0 && s2 !== 'monte') { m.position.z = om.position.z = actor.chaise && s2 === 'descend' ? .36 : .2; const pr = s2 === 'profil'; const AS = M.f.asseoir[pr ? 1 : 0]; pose(AS[Math.max(0, Math.min(AS.length - 1, (1 - u / .26) * AS.length | 0))], pr && (M.r ? mi2 : !mi2)); return; } }
    // assis : les poses assises dessinées par Germain ; Gavroche se perche sur le siège (pattes arrière sur l'assise)
    if (actor.sit && A2) { const lift = perche ? (typeof actor.sit === 'number' ? actor.sit : .47) : 0; m.position.y = om.position.y = lift; m.position.z = om.position.z = actor.chaise && s2 === 'descend' ? .36 : .2; // un peu en avant sur l'assise : le dossier reste derrière lui, sans le traverser
            // de dos sans pose assise de dos : on le montre assis de profil
      if ((s2 === 'profil' || (s2 === 'monte' && A2[2] == null)) && A2[1] != null) { const d = s2 === 'profil' ? mi2 : false; pose(A2[1], M.f.assisPG ? !d : d); return; }
      pose(s2 === 'monte' && A2[2] != null ? A2[2] : A2[0], false); return; }
    m.position.y = om.position.y = 0; m.position.z = om.position.z = 0;
    // poses fixes : face, profil droit, dos, (profil gauche)
    if (M.f.vuesD) { const [s3, mi3] = classe(Math.sin(ry), Math.cos(ry), 1); if (s3 === 'diagA' || s3 === 'diagR') { pose(M.f.vuesD[s3 === 'diagR' ? 1 : 0], mi3); return; } }
    // au repos, de face : il respire, et cligne des yeux de temps en temps
    if (M.f.repos && s2 === 'descend') { actor.rp = ((actor.rp ?? Math.random()) + dt / (M.tr || 3.4)) % 1; pose(M.f.repos[actor.rp * M.f.repos.length | 0], false); return; }
    if (s2 === 'profil') { if (mi2 && F[3] != null) pose(F[3], false); else pose(F[1], mi2); } else pose(s2 === 'monte' ? F[2] : F[0], false); };
  return m;
}

// ---------------------------------------------------------------- la calèche de Germain : son cheval et son cocher, pattes articulées, attelés à un coupé refait en volume ; 8 images de trot
// l'image regarde à gauche ; vers la droite, elle est retournée (le numéro, lui, reste lisible). Ancrée par la ligne des sabots et des roues ; la caisse est à l'origine du groupe, le cheval devant
export function caleche2d() {
  const CW = 828, CH = 440, W2 = 1656, H2 = 1760, SOL = 12, k = 5.2 / 803, CX = 168, PH = .0092; // PH : ce que l'attelage parcourt par image, en mètres / 12
  const t = charge('i/s_caleche.webp').copie(); t.repeat.set(CW / W2, CH / H2);
  const w = CW * k, h = CH * k, geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - SOL * k, 0);
  { const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); }
  const g = new THREE.Group(), m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, alphaTest: .32, side: THREE.DoubleSide }));
  m.name = 'sprite2d'; m.renderOrder = 3; g.add(m); const pose = (o, x, y, z) => { o.userData.x = x; o.position.set((x - CW / 2) * k, (CH - y - SOL) * k, z); m.add(o); };
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })); om.castShadow = true; om.name = 'sprite2d_ombre'; g.add(om);
  // les lanternes brillent
  const hl = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.35), new THREE.MeshBasicMaterial({ map: HALO(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: .6 })); hl.name = 'sprite2d'; hl.renderOrder = 5; pose(hl, 561, 210, .02);
  // Hugo et Gavroche assis dedans, chacun à sa vitre
  const N0 = (q, w_, h_) => { const G_ = new THREE.PlaneGeometry(w_ * k, h_ * k), N = G_.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); q.geometry = G_; q.name = 'sprite2d'; q.renderOrder = 4; return q; };
  let P = null; g.passagers = on => { if (on && !P) { const pt = new THREE.TextureLoader().load(IMG_PASSAGERS); pt.colorSpace = THREE.SRGBColorSpace; pt.repeat.set(.5, .25); pt.offset.set(0, .5); P = N0(new THREE.Mesh(undefined, new THREE.MeshLambertMaterial({ map: pt, emissiveMap: pt, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, side: THREE.DoubleSide, depthWrite: false })), 235, 176); pose(P, 672, 205, .012); } if (P) P.visible = !!on; };
  // son numéro : peint sur une plaque d'émail à la portière, et en rouge sur la vitre des lanternes, comme sur tous les fiacres de Paris
  const Q_ = []; g.numero = n => { const carte = (lanterne) => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d'); if (!lanterne) { x.fillStyle = '#c9a24a'; x.beginPath(); x.roundRect(2, 2, 124, 60, 12); x.fill(); x.fillStyle = '#15203c'; x.beginPath(); x.roundRect(8, 8, 112, 48, 8); x.fill(); } x.fillStyle = lanterne ? '#a01408' : '#f6ecd2'; x.font = `700 ${lanterne ? 50 : 42}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 64, 34); const t_ = new THREE.CanvasTexture(c); t_.colorSpace = THREE.SRGBColorSpace; t_.anisotropy = 4; return new THREE.Mesh(undefined, new THREE.MeshLambertMaterial({ map: t_, emissiveMap: t_, emissive: new THREE.Color(.16, .15, .13), transparent: true, side: THREE.DoubleSide, depthWrite: false })); };
    const a = N0(carte(false), 54, 27), b = N0(carte(true), 17, 9); pose(a, 641, 296, .014); pose(b, 561, 211, .016); Q_.push(a, b); };
  // la portière dans le monde : c'est de là que partent les bulles
  g.fenetre = (qui, dir, v) => v.copy(g.position).add(W.set(dir * (qui === 'c' ? 1.35 : qui === 'h' ? .28 : -.95), qui === 'c' ? 2.35 : 1.95, 0));
  let ph = R0(), cur = -1, T = R0(); const dx = (w / 2 - CX * k); // de la caisse au milieu de l'image
  const ecl = { t: 0 }; g.maj = (dt, dir, v) => { T += dt; eclaire(m.material, g.position, 1.6, dt, ecl); if (v) ph = (ph + v * dt / (PH * 12)) % 8; else ph = 0; /* arrêté : les quatre fers au sol */ const n = ph | 0;
    if (n !== cur) { cur = n; t.offset.set((n % 2) * CW / W2, 1 - ((n >> 1) + 1) * CH / H2); }
    const s = dir > 0 ? -1 : 1; if (m.scale.x !== s) { m.scale.x = om.scale.x = s; for (const q of Q_) q.scale.x = s; }
    for (const q of Q_) q.material.color.copy(m.material.color).multiplyScalar(1.15); hl.material.opacity = .52 + .06 * Math.sin(T * 11) + .04 * Math.sin(T * 27);
    if (P) { P.material.color.copy(m.material.color).multiplyScalar(1.5); /* une petite lanterne éclaire l'intérieur */ P.material.emissive.setRGB(.34, .29, .22); P.material.emissiveIntensity = m.material.emissiveIntensity; }
    m.position.x = dir * dx; m.getWorldPosition(V); const cp = CAM.getWorldPosition(W); m.rotation.y = Math.atan2(cp.x - V.x, cp.z - V.z) - g.rotation.y;
    om.position.x = m.position.x; if (SUN) { SV.copy(SUN.position).sub(SUN.target.position); om.rotation.y = Math.atan2(SV.x, SV.z) - g.rotation.y; } };
  return g;
}
const R0 = () => Math.random() * 8; let HT = null; const HALO = () => { if (HT) return HT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 1, 32, 32, 31); q.addColorStop(0, 'rgba(255,226,160,1)'); q.addColorStop(.3, 'rgba(255,180,80,.45)'); q.addColorStop(1, 'rgba(255,140,40,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); HT = new THREE.CanvasTexture(c); HT.colorSpace = THREE.SRGBColorSpace; return HT; };

// ---------------------------------------------------------------- l'automobile de 1889 (d'après la photo de Germain) : 8 images de roulage, un lièvre en lunettes au guidon
// l'image regarde à gauche ; vers la droite, elle est retournée. Le moteur la fait trembler, la lanterne brille, le pot fume
export function auto2d() {
  const CW = 478, CH = 412, W2 = 1912, H2 = 824, SOL = 9, k = 5.2 / 803 * 1.0; const t = charge('i/s_auto.webp').copie(); t.repeat.set(CW / W2, CH / H2);
  const geo = new THREE.PlaneGeometry(CW * k, CH * k); geo.translate(0, CH * k / 2 - SOL * k, 0); { const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); }
  const g = new THREE.Group(), m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, alphaTest: .22, side: THREE.DoubleSide })); m.name = 'sprite2d'; m.renderOrder = 3; g.add(m);
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })); om.castShadow = true; om.name = 'sprite2d_ombre'; g.add(om);
  const hl = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: HALO(), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, opacity: .7 })); hl.name = 'sprite2d'; hl.renderOrder = 4; hl.position.set(-.72, 1.17, .02); m.add(hl);
  let ph = 0, cur = -1, T = 0; const ecl = { t: 0 }; g.auto = true; g.passagers = g.numero = () => { };
  g.maj = (dt, dir, v) => { T += dt; eclaire(m.material, g.position, 1.6, dt, ecl); m.material.color.multiplyScalar(1.0); m.material.emissiveIntensity = 2.6; ph = (ph + Math.min(3, v * dt / .035)) % 8; const n = ph | 0; if (n !== cur) { cur = n; t.offset.set((n % 4) * CW / W2, 1 - ((n >> 2) + 1) * CH / H2); }
    m.scale.x = om.scale.x = dir > 0 ? -1 : 1; m.position.y = .012 * Math.abs(Math.sin(T * 27)) + .006 * Math.sin(T * 61); hl.material.opacity = .62 + .1 * Math.sin(T * 19) + .06 * Math.sin(T * 41);
    m.getWorldPosition(V); const cp = CAM.getWorldPosition(W); m.rotation.y = Math.atan2(cp.x - V.x, cp.z - V.z) - g.rotation.y; if (SUN) { SV.copy(SUN.position).sub(SUN.target.position); om.rotation.y = Math.atan2(SV.x, SV.z) - g.rotation.y; } };
  return g;
}
