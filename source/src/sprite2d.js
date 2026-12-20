// personnages en sprites (une seule image pour toutes les planches) : planches en rendu 3D fournies par Germain, découpées et posées sur un panneau tourné vers la caméra
import * as THREE from 'three';
import P from './sprites2d.json';
// haut = taille du personnage en mètres, du sommet (chapeau compris) aux pieds
export const SPR = { hugo: { haut: 1.45 }, eiffel: { haut: 1.74 }, crieur: { haut: .82, fps: 9.5 }, detective: { haut: 1.55, fps: 7.5 }, acolyte: { haut: .8, fps: 9, perche: 1 }, tesla: { haut: 1.78, fps: 9 } };
for (const k in SPR) Object.assign(SPR[k], { M: P[k], src: 'i/sprites2d.webp' });
let CAM = null, SUN = null; const EMI = +(new URLSearchParams(location.search).get('emi') ?? .1); const TEX = {};
export const initSprites = (cam, sun) => { CAM = cam; SUN = sun; for (const k in SPR) tex(k); };
const tex = k => TEX[SPR[k].src] ||= (() => { const t = new THREE.TextureLoader().load(SPR[k].src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; })();
const V = new THREE.Vector3(), W = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0), SV = new THREE.Vector3();
export function sprite2d(actor, key) {
  if (actor.sprite) return actor.sprite; const { M, haut, fps = 8, perche } = SPR[key], cam = CAM, sun = SUN;
  const t = tex(key).clone(); t.needsUpdate = true; t.repeat.set(M.cw / M.W, M.ch / M.H);
  const k = haut / M.th, w = M.cw * k, h = M.ch * k, geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - M.bot * k, 0);
  // éclairé par les lumières du décor comme les personnages 3D (normales un peu levées vers le ciel), avec à peine de lumière propre
  { const N = geo.attributes.normal; for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, .55, .835); }
  const mat = new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(EMI, EMI, EMI), transparent: true, alphaTest: .32, side: THREE.DoubleSide });
  const m = new THREE.Mesh(geo, mat); m.name = 'sprite2d'; m.renderOrder = 3; actor.g.add(m); actor.sprite = m;
  // l'ombre portée : un second panneau, invisible à l'écran, tourné vers le soleil ; il ne compte que pour la carte des ombres (silhouette découpée)
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }));
  om.castShadow = true; om.name = 'sprite2d_ombre'; actor.g.add(om);
  const cache = () => { for (const kd of actor.kids || []) kd.visible = false; };
  cache(); const reskin = actor.reskin.bind(actor); actor.reskin = rig => { reskin(rig); cache(); };
  let last = null, mir = false, ph = 0, cur = -1, curMir = null, arret = 9, sens = 'descend';
  const pose = (n, mi) => { if (n === cur && mi === curMir) return; cur = n; curMir = mi; const c = n % M.cols, r = (n / M.cols) | 0;
    t.repeat.x = (mi ? -1 : 1) * M.cw / M.W; t.offset.set((M.x0 + (c + (mi ? 1 : 0)) * M.cw) / M.W, 1 - (M.y0 + (r + 1) * M.ch) / M.H); };
  // sens d'après un vecteur au sol, vu de la caméra : de profil, de dos (on s'éloigne) ou de face (on vient vers nous)
  const classe = (dx, dz) => { cam.getWorldDirection(V); V.y = 0; V.normalize(); const fx = V.x, fz = V.z, rx = -fz, rz = fx;
    const a = dx * rx + dz * rz, b = dx * fx + dz * fz; if (Math.abs(a) > Math.abs(b) * .9) return ['profil', a < 0]; return [b > 0 ? 'monte' : 'descend', false]; };
  actor.post = dt => {
    m.getWorldPosition(W); const p = actor.g.position;
    const cp = cam.getWorldPosition(V); Q.setFromAxisAngle(UP, Math.atan2(cp.x - W.x, cp.z - W.z)); actor.g.getWorldQuaternion(Q2); m.quaternion.copy(Q2.invert().multiply(Q));
    if (sun) { SV.copy(sun.position).sub(sun.target.position); Q.setFromAxisAngle(UP, Math.atan2(SV.x, SV.z)); actor.g.getWorldQuaternion(Q2); om.quaternion.copy(Q2.invert().multiply(Q)); }
    om.visible = m.visible = actor.g.visible !== false;
    let vx = 0, vz = 0; if (last) { vx = (p.x - last.x) / Math.max(dt, 1e-3); vz = (p.z - last.z) / Math.max(dt, 1e-3); } last = (last || new THREE.Vector3()).copy(p);
    const v = Math.hypot(vx, vz), marche = v > .25 && dt > 0;
    if (marche) { arret = 0; [sens, mir] = classe(vx, vz); ph += dt * fps * (v > 3.2 ? 1.4 : 1);
      // profil gauche : la planche dédiée si elle existe, sinon le profil droit en miroir
      const L = sens === 'profil' && mir && M.f.profilG ? M.f.profilG : M.f[sens]; pose(L[(ph | 0) % L.length], sens === 'profil' && mir && !M.f.profilG); return; }
    arret += dt; if (arret < .12 && cur >= 0 && !actor.sit) return; // un petit délai évite le clignotement entre deux pas
    const ry = actor.g.rotation.y, [s2, mi2] = classe(Math.sin(ry), Math.cos(ry)), F = M.f.vues, A2 = M.f.assis;
    // assis : les poses assises dessinées par Germain ; Gavroche se perche sur le siège (pattes arrière sur l'assise)
    if (actor.sit && A2) { const lift = perche ? (typeof actor.sit === 'number' ? actor.sit : .47) : 0; m.position.y = om.position.y = lift; m.position.z = om.position.z = .2; // un peu en avant sur l'assise : le dossier reste derrière lui, sans le traverser
      if (M.f.assisProfil) { if (s2 === 'monte' && A2[1] != null) { pose(A2[1], false); return; } if (s2 === 'descend' && A2[2] != null) { pose(A2[2], false); return; } pose(A2[0], s2 === 'profil' ? mi2 : false); return; }
      // de dos sans pose assise de dos : on le montre assis de profil
      if ((s2 === 'profil' || (s2 === 'monte' && A2[2] == null)) && A2[1] != null) { const d = s2 === 'profil' ? mi2 : false; pose(A2[1], M.f.assisPG ? !d : d); return; }
      pose(s2 === 'monte' && A2[2] != null ? A2[2] : A2[0], false); return; }
    m.position.y = om.position.y = 0; m.position.z = om.position.z = 0;
    // poses fixes : face, profil droit, dos, (profil gauche)
    if (s2 === 'profil') { if (mi2 && F[3] != null) pose(F[3], false); else pose(F[1], mi2); } else pose(s2 === 'monte' ? F[2] : F[0], false); };
  return m;
}
