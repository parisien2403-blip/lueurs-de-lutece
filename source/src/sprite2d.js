// personnages en sprites (une seule image pour toutes les planches) : planches en rendu 3D fournies par Germain, découpées et posées sur un panneau tourné vers la caméra
import { IMG_PASSAGERS } from './caleche_img.js';
import { DANSEUSES } from './danseuses_img.js'; import * as THREE from 'three';
import P from './sprites2d.json'; import { MODELES } from './gens.js';
// haut = taille du personnage en mètres, du sommet (chapeau compris) aux pieds
// haut = taille du personnage en mètres, du sommet (chapeau compris) aux pieds
// les petits (Hugo, Gavroche, les petites bêtes) agrandis d'environ 40 % pour ne pas paraître minuscules à côté des grands
const HAUT = { hugo: 1.7, eiffel: 1.74, crieur: 1.15, detective: 1.55, acolyte: 1.1, tesla: 1.78, baronParis: 1.84, blaireau: 1.45, bouc: 1.62, canard: 1.42, castor: 1.4, cerf: 1.74, corbeau: 1.55, crapaud: 1.38, ecureuil: 1.2, hamster: 1.12, herisson: 1.18, loutre: 1.38, oie: 1.55, taupe: 1.18, tortue: 1.2, raton: 1.4, coq: 1.55, vieillard: 1.64, mamie: 1.5, vieilledame: 1.5, aviateur: 1.48, agent: 1.57, chien1: 1.52, chien2: 1.52, chien3: 1.52, chien4: 1.52, chien5: 1.52, chien6: 1.52, furet: 1.45, roussette: 1.25, balzac: 1.5, firmin: 1.42, soeur: 1.6, infirmiere: 1.62, sagefemme: 1.62, fauteuil: 1.62,
  horloger: 1.76, notable: 1.72, laitiere: 1.76, mecano: 1.76, gardien: 1.15, boulanger: 1.64, epicier: 1.76, erudit: 1.82, chatte: 1.64, pecheurChat: 1.76, pecheurChien: 1.76, minou: .6, facteur: 1.12, cure: 1.74, ermite: 1.74, herboriste: 1.68, garcon: 1.42, fille: 1.58 };
// les villageois n°7 à 56 (les passants dessinés par Germain) : la taille suit l'espèce
const ESP = { chat: 1.5, chien: 1.56, cochon: 1.52, renard: 1.54 }; MODELES.forEach((m, i) => { HAUT['v' + (i + 1)] = ESP[m[0]] || 1.5; });
// la carrure : les planches trop fines à côté des autres sont un peu élargies
const LARG = { baronParis: 1.08 };
const FPS = { firmin: 6, fauteuil: 6, crieur: 9.5, detective: 7.5, acolyte: 9, tesla: 9, vieillard: 7, mamie: 7, vieilledame: 7, tortue: 6.5, ecureuil: 9.5, hamster: 9 };
P.sergent = P.agent; HAUT.sergent = HAUT.agent; HAUT.voleur = 1.42; for (const k in DANSEUSES) { P[k] = DANSEUSES[k]; HAUT[k] = 1.86 * P[k].th / DANSEUSES.framboise.th; } export const SPR = {}; for (const k in P) SPR[k] = { M: P[k], src: P[k].src, haut: HAUT[k] || 1.5, fps: FPS[k], perche: k === 'acolyte' || k === 'facteur' };
let CAM = null, SUN = null; const EMI = +(new URLSearchParams(location.search).get('emi') ?? .1); const TEX = {};
// chaque personnage prend la lumière du décor autour de lui : plus sombre dans l'ombre, réchauffé sous une lanterne, teinté par le lieu
let SCENE = null; const L3 = [0, 0, 0], M3 = [0, 0, 0], PV = new THREE.Vector3(); export const REGL = { ref: .13, force: .5, min: .52, max: 1.1, teinte: .36, heros: .95 }; window.__regl = REGL;
export function eclaire(mat, pos, h, dt, E) {
  if ((E.t -= dt) <= 0) { E.t = .12; if (SCENE?.lueur(PV.copy(pos), L3)) { SCENE.lueur(PV.set(pos.x, pos.y + h * .5, pos.z), M3); const mini = E.h ? REGL.heros : REGL.min; const r = L3.map((v, k) => v * .65 + M3[k] * .35), l = Math.max(1e-4, r[0] * .3 + r[1] * .55 + r[2] * .15), g = Math.max(mini, Math.min(REGL.max, (l / REGL.ref) ** REGL.force)); E.l = l; E.b = r.map(v => g * (1 + REGL.teinte * (Math.max(.45, Math.min(1.7, v / l)) - 1))); if (!E.c) E.c = [...E.b]; } }
  if (!E.c) return; const q = 1 - Math.exp(-dt * 5); for (let k = 0; k < 3; k++) E.c[k] += (E.b[k] - E.c[k]) * q; mat.color.setRGB(...E.c); mat.emissive.setRGB(EMI * E.c[0], EMI * E.c[1], EMI * E.c[2]); }
export const initSprites = (cam, sun, scene) => { CAM = cam; SUN = sun; SCENE = scene; tex('hugo'); tex('acolyte'); }; // les autres planches se chargent quand le personnage apparaît
// une planche par personnage, chargée à sa première apparition ; chaque personnage en utilise une copie (décalage propre), remplie dès que l'image arrive
window.__planches = () => { let o = 0, n = 0; for (const k in TEX) { const i = TEX[k].image; if (i) { o += i.width * i.height * 5.33; n++; } } return [n, Math.round(o / 1048576)]; }; let ATT = 0; { const M = THREE.DefaultLoadingManager, d = M.itemStart.bind(M), f = M.itemEnd.bind(M); M.itemStart = u => { ATT++; d(u); }; M.itemEnd = u => { ATT--; f(u); }; } export const enCharge = () => ATT; // images encore en route
const charge = src => TEX[src] ||= (() => { const C = []; const t = new THREE.TextureLoader().load(src, () => { for (const c of C) { c.image = t.image; c.needsUpdate = true; } C.length = 0; }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.cop = []; t.copie = () => { const c = t.clone(); t.cop.push(c); if (t.image) c.version = 1; /* la planche est déjà sur la carte graphique : surtout ne pas la renvoyer (38 Mo) à chaque nouveau personnage */ else C.push(c); return c; }; return t; })();
// préparer à l'avance les planches des passants d'un quartier : chargées et envoyées à la carte graphique sous le noir, jamais en pleine marche
export const prepare = srcs => { for (const s of srcs) charge(s).lieu = SCENE.name; }; export const envoie = R => { for (const s in TEX) { const t = TEX[s]; if (t.image && !t.la) { t.la = 1; R.initTexture(t); } } };
const tex = k => charge(SPR[k].src);
// la mémoire du téléphone : les planches des personnages absents du lieu sont rendues (sauf les dernières vues, Hugo et Gavroche) ; sans cela, visiter tout Paris remplirait la mémoire et le jeu se fermerait
let VUE = 0; export function menage(garde = 6) { VUE++; const la = new Set(); SCENE?.S.traverse(o => { const m = o.material?.map; if (m?.source) la.add(m.source); }); const L = [];
  for (const src in TEX) { const t = TEX[src]; if (t.lieu === SCENE.name || la.has(t.source) || t.cop.some(c => la.has(c.source)) || /s_(hugo|acolyte)\./.test(src)) t.vu = VUE; else if (t.image) L.push([t.vu || 0, src]); else continue; }
  L.sort((a, b) => b[0] - a[0]); for (const [, src] of L.slice(garde)) { const t = TEX[src]; t.cop.forEach(c => c.dispose()); t.dispose(); delete TEX[src]; } return Object.keys(TEX).length; }
const V = new THREE.Vector3(), W = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), SV = new THREE.Vector3();
export function sprite2d(actor, key) {
  if (actor.sprite) return actor.sprite; const { M, haut, fps = 8, perche } = SPR[key], cam = CAM, sun = SUN;
  const t = tex(key).copie(); if (!M.r) t.repeat.set(M.cw / M.W, M.ch / M.H);
  const k = haut / M.th, w = M.r ? 1 : M.cw * k * (LARG[key] || 1), h = M.r ? 1 : M.ch * k, geo = new THREE.PlaneGeometry(w, h); if (M.r) geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, haut / 2, 0), haut); else geo.translate(M.pied ? (M.cw / 2 - M.pied) * k : 0, h / 2 - M.bot * k, 0);
  // éclairé par les lumières du décor comme les personnages 3D (normales un peu levées vers le ciel), avec à peine de lumière propre
  { const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); }
  const mat = new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, alphaTest: .32, side: THREE.DoubleSide });
  // les pattes dessinées un peu sous la ligne du sol ne s'enfoncent plus dans les pavés : le bas du panneau est rapproché de la caméra en profondeur, sans bouger à l'écran
  if (M.r) { mat.onBeforeCompile = q => { q.vertexShader = q.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 pr = projectionMatrix * vec4(mvPosition.xyz * (1. - .3 * (1. - uv.y) / max(1., -mvPosition.z)), 1.); gl_Position.z = pr.z / pr.w * gl_Position.w; }'); }; mat.customProgramCacheKey = () => 'pattes'; }
  const m = new THREE.Mesh(geo, mat); m.name = 'sprite2d'; m.renderOrder = 3; actor.g.add(m); actor.sprite = m;
  // l'ombre portée : un second panneau, invisible à l'écran, tourné vers le soleil ; il ne compte que pour la carte des ombres (silhouette découpée)
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }));
  om.castShadow = true; om.name = 'sprite2d_ombre'; actor.g.add(om);
  const cache = () => { for (const kd of actor.kids || []) kd.visible = false; };
  cache(); const reskin = actor.reskin.bind(actor); actor.reskin = rig => { reskin(rig); cache(); };
  let last = null, mir = false, ph = 0, cur = -1, curMir = null, arret = 9, sens = 'descend', court = false;
  const pose = (n, mi) => { if (n === cur && mi === curMir) return; cur = n; curMir = mi;
    // nouvelles planches : chaque image est rognée au plus juste ; le panneau prend sa taille exacte, posée sur les pieds
    if (M.r) { const [x, y, w, h, px, py] = M.r[n], P_ = geo.attributes.position, g = (mi ? px - w : -px) * k, d = g + w * k, ht = py * k, ba = (py - h) * k; t.repeat.set((mi ? -1 : 1) * w / M.W, h / M.H); t.offset.set((x + (mi ? w : 0)) / M.W, 1 - (y + h) / M.H); P_.setXY(0, g, ht); P_.setXY(1, d, ht); P_.setXY(2, g, ba); P_.setXY(3, d, ba); P_.needsUpdate = true; return; }
    const c = n % M.cols, r = (n / M.cols) | 0;
    t.repeat.x = (mi ? -1 : 1) * M.cw / M.W; t.offset.set((M.x0 + (c + (mi ? 1 : 0)) * M.cw) / M.W, 1 - (M.y0 + (r + 1) * M.ch) / M.H); };
  // sens d'après un vecteur au sol, vu de la caméra : de profil, de dos (on s'éloigne) ou de face (on vient vers nous)
  const classe = (dx, dz, dg) => { cam.getWorldDirection(V); V.y = 0; V.normalize(); const fx = V.x, fz = V.z, rx = -fz, rz = fx;
    const a = dx * rx + dz * rz, b = dx * fx + dz * fz; if (dg && M.f.diagA) { const t = Math.atan2(Math.abs(b), Math.abs(a)), q = /^diag/.test(sens) ? .07 : 0; if (t > .46 - q && t < 1.13 + q) return [b > 0 ? 'diagR' : 'diagA', a < 0]; } if (Math.abs(a) > Math.abs(b) * .9) return ['profil', a < 0]; return [b > 0 ? 'monte' : 'descend', false]; };
  if (M.r) pose(M.f.vues[0], false);
  const ecl = { t: 0, h: key === 'hugo' || key === 'acolyte' }; /* Hugo et Gavroche, vêtus de sombre, gardent toujours assez de lumière pour qu'on les suive */ actor.ecl = ecl;
  actor.post = dt => {
    m.getWorldPosition(W); eclaire(mat, W, haut, dt, ecl); const p = actor.g.position;
    const cp = cam.getWorldPosition(V); Q.setFromAxisAngle(UP, Math.atan2(cp.x - W.x, cp.z - W.z)); actor.g.getWorldQuaternion(Q2); m.quaternion.copy(Q2.invert().multiply(Q)); if (actor.penche) m.rotateZ(actor.penche); /* debout dans la rame, on se balance */
    if (sun) { SV.copy(sun.position).sub(sun.target.position); Q.setFromAxisAngle(UP, Math.atan2(SV.x, SV.z)); actor.g.getWorldQuaternion(Q2); om.quaternion.copy(Q2.invert().multiply(Q)); }
    om.visible = m.visible = actor.g.visible !== false;
    let vx = 0, vz = 0; if (last) { vx = (p.x - last.x) / Math.max(dt, 1e-3); vz = (p.z - last.z) / Math.max(dt, 1e-3); } last = (last || new THREE.Vector3()).copy(p);
    const v = Math.hypot(vx, vz), marche = v > .25 && dt > 0 && !(actor.gst && actor.gst.t < .2) && !actor.embarque; /* debout dans la barque : il ne marche pas sur place */
    // nouvelles planches (8 temps et diagonales) : le pas suit la distance parcourue, les pieds ne glissent plus ; un changement de direction garde le même temps du pas
    if (marche) actor.gst = null;
    if (marche && M.pas) { arret = 0; [sens, mir] = classe(vx, vz, 1); /* au-delà d'un certain pas, il court */ court = !!M.f.course && v > (court ? 2.1 : 2.45); const CD = M.cad || [.8, 1.55]; ph = (ph + dt * Math.max(CD[0], Math.min(CD[1], v / (court ? M.pasC : M.pas)))) % 1; const L = (court ? M.f.course : M.f)[sens], u = M.demi?.includes(sens) ? ph * 2 % 1 : ph; pose(L[Math.min(L.length - 1, u * L.length | 0)], mir); return; }
    if (marche) { arret = 0; [sens, mir] = classe(vx, vz); ph += dt * fps * (v > 2.7 ? 1.18 : 1);
      // profil gauche : la planche dédiée si elle existe, sinon le profil droit en miroir
      const L = sens === 'profil' && mir && M.f.profilG ? M.f.profilG : M.f[sens]; pose(L[(ph | 0) % L.length], sens === 'profil' && mir && !M.f.profilG); return; }
    arret += dt; if (arret < .12 && cur >= 0 && !actor.sit) return; // un petit délai évite le clignotement entre deux pas
    const ry = actor.g.rotation.y + (actor.porteur?.g.rotation.y || 0), [s2, mi2] = classe(Math.sin(ry), Math.cos(ry)), F = M.f.vues, A2 = M.f.assis;
    // se baisser pour ramasser ou examiner : il descend, touche le sol, puis se relève
    if (actor.gst && M.f.baisser) { const g = actor.gst; g.t += dt; const n = M.f.baisser[0].length, i = g.t < .44 ? g.t / .44 * n | 0 : g.t < .86 ? n - 1 : n - 1 - ((g.t - .86) / (.4 / n) | 0); if (g.t > .62 && g.ok) { g.ok(); g.ok = null; } if (i < 0) actor.gst = null; else { const pr = s2 !== 'descend'; pose(M.f.baisser[pr ? 1 : 0][Math.min(n - 1, i)], pr && mi2); return; } }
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
    if (s2 === 'profil') { if (mi2 && F[3] != null) pose(F[3], false); else pose(F[1], mi2); } else pose(s2 === 'monte' ? F[2] : F[0], false); };
  return m;
}

// ---------------------------------------------------------------- la calèche de Germain (cheval, caisse bordeaux, chien cocher) : 4 poses par sens, ~6 images/s
// ancrée par la ligne des sabots et des roues ; la caisse est à l'origine du groupe, le cheval devant, dans le sens de la marche
export function caleche2d() {
  const CW = 828, CH = 440, W2 = 1656, H2 = 1760, SOL = 6, k = 5.2 / 803, CX = 168; // CX : milieu de la caisse dans la case (vers la droite)
  const t = charge('i/s_caleche.webp').copie(); t.repeat.set(CW / W2, CH / H2);
  const w = CW * k, h = CH * k, geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - SOL * k, 0);
  { const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); }
  const g = new THREE.Group(), m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, alphaTest: .32, side: THREE.DoubleSide }));
  m.name = 'sprite2d'; m.renderOrder = 3; g.add(m);
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide })); om.castShadow = true; om.name = 'sprite2d_ombre'; g.add(om);
  // Hugo et Gavroche assis dedans : lui à la portière ouverte, le chat derrière la vitre
  let P = null; g.passagers = on => { if (on && !P) { const pt = new THREE.TextureLoader().load(IMG_PASSAGERS); pt.colorSpace = THREE.SRGBColorSpace; pt.repeat.set(.5, .25); P = new THREE.Mesh(new THREE.PlaneGeometry(280 * k, 210 * k), new THREE.MeshLambertMaterial({ map: pt, emissiveMap: pt, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, side: THREE.DoubleSide, depthWrite: false })); { const N = P.geometry.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); } P.name = 'sprite2d'; P.renderOrder = 4; P.position.z = .012; m.add(P); cur = -1; } if (P) P.visible = !!on; };
  // sa plaque : un numéro peint sur émail, comme sur tous les fiacres de Paris
  const PQ = [[0, 0], [-10, -10], [-4, -9], [1, -8]]; let Q_ = null; g.numero = n => { const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#c9a24a'; x.beginPath(); x.roundRect(2, 2, 124, 60, 12); x.fill(); x.fillStyle = '#15203c'; x.beginPath(); x.roundRect(8, 8, 112, 48, 8); x.fill(); x.fillStyle = '#f6ecd2'; x.font = '700 42px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(n, 64, 34); const t_ = new THREE.CanvasTexture(c); t_.colorSpace = THREE.SRGBColorSpace; t_.anisotropy = 4; Q_ = new THREE.Mesh(new THREE.PlaneGeometry(50 * k, 25 * k), new THREE.MeshLambertMaterial({ map: t_, emissiveMap: t_, emissive: new THREE.Color(.16, .15, .13), transparent: true, side: THREE.DoubleSide, depthWrite: false })); { const N = Q_.geometry.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); } Q_.name = 'sprite2d'; Q_.renderOrder = 4; Q_.position.z = .014; m.add(Q_); cur = -1; };
  // la portière dans le monde : c'est de là que partent les bulles
  g.fenetre = (qui, dir, v) => v.copy(g.position).add(W.set(dir * (qui === 'c' ? 1.35 : qui === 'h' ? .28 : -.95), qui === 'c' ? 2.35 : 1.95, 0));
  let ph = 0, cur = -1; const dx = (w / 2 - CX * k); // de la caisse au milieu de l'image
  const ecl = { t: 0 }; g.maj = (dt, dir, v) => { eclaire(m.material, g.position, 1.6, dt, ecl); if (v) ph += dt * 6 * Math.min(1.3, v / 2.1); if (!v) ph = Math.floor(ph / 4) * 4 + 3; /* arrêté : le cheval se tient droit */ const n = (dir > 0 ? 4 : 0) + ((ph | 0) % 4);
    if (n !== cur) { cur = n; t.offset.set((n % 2) * CW / W2, 1 - (((n / 2) | 0) + 1) * CH / H2); if (P) { P.material.map.offset.set((n % 2) * .5, 1 - (((n / 2) | 0) + 1) * .25); P.position.x = ((n < 4 ? 670 : 158) - CW / 2) * k; P.position.y = (CH - 205 - SOL) * k; } if (Q_) { const [qx, qy] = PQ[n % 4], X_ = 650 + qx; Q_.position.x = ((n < 4 ? X_ : CW - X_) - CW / 2) * k; Q_.position.y = (CH - (290 + qy) - SOL) * k; Q_.rotation.z = n < 4 ? .035 : -.035; } }
    if (Q_) Q_.material.color.copy(m.material.color).multiplyScalar(1.15);
    if (P) { P.material.color.copy(m.material.color).multiplyScalar(1.5); /* une petite lanterne éclaire l'intérieur */ P.material.emissive.setRGB(.34, .29, .22); P.material.emissiveIntensity = m.material.emissiveIntensity; }
    m.position.x = dir * dx; m.getWorldPosition(V); const cp = CAM.getWorldPosition(W); m.rotation.y = Math.atan2(cp.x - V.x, cp.z - V.z) - g.rotation.y;
    om.position.x = m.position.x; if (SUN) { SV.copy(SUN.position).sub(SUN.target.position); om.rotation.y = Math.atan2(SV.x, SV.z) - g.rotation.y; } };
  return g;
}
