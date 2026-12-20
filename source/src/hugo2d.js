// Hugo en sprites : les planches dessinées par Germain (rendu 3D), découpées et posées sur un panneau tourné vers la caméra
import * as THREE from 'three';
import M from './hugo_sprites.json';
const SRC = 'i/hugo_sprites.webp';
let tex = null;
const V = new THREE.Vector3(), W = new THREE.Vector3(), Q = new THREE.Quaternion(), Q2 = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
export function hugo2D(actor, cam, haut = 1.45, sun = null) {
  if (!tex) { tex = new THREE.TextureLoader().load(SRC); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; }
  const t = tex.clone(); t.needsUpdate = true; t.repeat.set(1 / M.cols, 1 / M.rows);
  // hauteur du panneau : le personnage (TH px) mesure « haut » ; le bas du panneau est sous les pieds (BOT px)
  const k = haut / M.th, w = M.cw * k, h = M.ch * k, geo = new THREE.PlaneGeometry(w, h); geo.translate(0, h / 2 - M.bot * k, 0);
  const mat = new THREE.MeshLambertMaterial({ map: t, emissiveMap: t, emissive: new THREE.Color(.42, .4, .38), transparent: true, alphaTest: .32, side: THREE.DoubleSide });
  const m = new THREE.Mesh(geo, mat); m.name = 'hugo2d'; m.renderOrder = 3; actor.g.add(m);
  // l'ombre portée : un second panneau, invisible à l'écran, tourné vers le soleil ; il ne sert qu'à la carte des ombres (silhouette découpée par la transparence)
  const om = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: t, alphaTest: .45, colorWrite: false, depthWrite: false, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }));
  om.castShadow = true; om.name = 'hugo2d_ombre'; actor.g.add(om);
  const SV = new THREE.Vector3();
  const cache = () => { for (const kd of actor.kids || []) kd.visible = false; };
  cache(); const reskin = actor.reskin.bind(actor); actor.reskin = rig => { reskin(rig); cache(); };
  let last = null, sens = 'descend', mir = false, ph = 0, cur = -1, curMir = null, arret = 0;
  const pose = (n, mi) => { if (n === cur && mi === curMir) return; cur = n; curMir = mi; const c = n % M.cols, r = (n / M.cols) | 0;
    t.repeat.x = (mi ? -1 : 1) / M.cols; t.offset.set((c + (mi ? 1 : 0)) / M.cols, 1 - (r + 1) / M.rows); };
  // sens d'après un vecteur au sol, vu de la caméra : de profil, de dos (on s'éloigne) ou de face (on descend vers nous)
  const classe = (dx, dz) => { cam.getWorldDirection(V); V.y = 0; V.normalize(); const fx = V.x, fz = V.z, rx = -fz, rz = fx;
    const a = dx * rx + dz * rz, b = dx * fx + dz * fz; if (Math.abs(a) > Math.abs(b) * .9) return ['profil', a < 0]; return [b > 0 ? 'monte' : 'descend', false]; };
  actor.post = dt => {
    m.getWorldPosition(W); const p = actor.g.position;
    // le panneau fait toujours face à la caméra, debout
    const cp = cam.getWorldPosition(V); const ang = Math.atan2(cp.x - W.x, cp.z - W.z); Q.setFromAxisAngle(UP, ang); actor.g.getWorldQuaternion(Q2); m.quaternion.copy(Q2.invert().multiply(Q));
    if (sun) { SV.copy(sun.position).sub(sun.target.position); const a2 = Math.atan2(SV.x, SV.z); Q.setFromAxisAngle(UP, a2); actor.g.getWorldQuaternion(Q2); om.quaternion.copy(Q2.invert().multiply(Q)); om.visible = m.visible; }
    let vx = 0, vz = 0; if (last) { vx = (p.x - last.x) / Math.max(dt, 1e-3); vz = (p.z - last.z) / Math.max(dt, 1e-3); } last = (last || new THREE.Vector3()).copy(p);
    const v = Math.hypot(vx, vz), marche = v > .25 && dt > 0;
    if (marche) { arret = 0; [sens, mir] = classe(vx, vz); ph += dt * (v > 3.2 ? 11 : 8); const L = M.f[sens]; pose(L[(ph | 0) % L.length], mir); return; }
    arret += dt; if (arret < .12 && cur >= 0) return; // un petit délai évite le clignotement entre deux pas
    const ry = actor.g.rotation.y; const [s2, mi2] = classe(Math.sin(ry), Math.cos(ry));
    // poses fixes : face, profil (tourné vers la droite, en miroir pour la gauche), dos
    const F = M.f.vues; pose(s2 === 'profil' ? F[1] : s2 === 'monte' ? F[2] : F[0], s2 === 'profil' ? mi2 : false); };
  return m;
}
