// la visite guidée du menu : au tout début, Gavroche (en dessin) montre à Hugo la sacoche et chaque onglet ;
// la case à toucher brille, les autres touches sont bloquées le temps de l'explication
import { sfx } from './audio.js';
const css = `
.tuto{position:fixed;inset:0;z-index:9000;pointer-events:none}
.tuto .anneau{position:fixed;border-radius:16px;box-shadow:0 0 0 4px #ffd36a,0 0 26px 8px rgba(255,200,90,.85),0 0 0 9999px rgba(8,5,16,.42);transition:all .35s ease;animation:tutoPulse 1.2s ease-in-out infinite}
.tuto .anneau.sans{box-shadow:0 0 0 9999px rgba(8,5,16,.25);animation:none}
@keyframes tutoPulse{50%{box-shadow:0 0 0 6px #fff0b8,0 0 40px 14px rgba(255,210,110,.95),0 0 0 9999px rgba(8,5,16,.42)}}
.tuto .doigt{position:fixed;font-size:44px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5));animation:tutoDoigt .9s ease-in-out infinite;transition:left .35s,top .35s}
@keyframes tutoDoigt{50%{transform:translate(6px,8px)}}
.tuto .gav{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,760px);display:flex;align-items:center;gap:16px;pointer-events:none}
.tuto .gav.haut{bottom:auto;top:max(12px,env(safe-area-inset-top))}
.tuto .gav .cad{width:min(24vw,128px);aspect-ratio:4/5;flex:none;border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#fff3d6,#e7cf9c 70%,#cfae6e);box-shadow:0 0 0 3px #7a5a2e,0 0 0 6px #e8d2a0,0 10px 24px rgba(0,0,0,.45)}
.tuto .gav .cad img{width:100%;height:100%;object-fit:cover;object-position:50% 8%;transform:scaleX(-1)}
.tuto .gav .bul{flex:1;background:linear-gradient(180deg,#fbf3dd,#efe0bb);color:#2a1c10;border-radius:16px;padding:12px 16px 14px;box-shadow:0 0 0 3px #7a5a2e,0 10px 24px rgba(0,0,0,.45);font:500 calc(17px*var(--tx,1)) 'Alegreya Sans',sans-serif;line-height:1.35}
.tuto .gav b{display:block;font:700 calc(15px*var(--tx,1)) Almendra,Georgia,serif;color:#7a3e14;margin-bottom:3px}
.tuto .gav small{display:block;margin-top:6px;color:#8a6a3a;font-size:.85em}`;
export function tutoMenu({ ouvrir }) {
  if (!document.getElementById('tuto-css')) { const s = document.createElement('style'); s.id = 'tuto-css'; s.textContent = css; document.head.appendChild(s); }
  const o = document.createElement('div'); o.className = 'tuto'; o.innerHTML = '<div class="anneau sans"></div><div class="doigt" hidden>👆</div><div class="gav"><div class="cad"><img src="p/adjoint.webp" alt=""></div><div class="bul"><b>Agent Gavroche</b><p></p><small></small></div></div>'; document.body.appendChild(o);
  const an = o.querySelector('.anneau'), dg = o.querySelector('.doigt'), gav = o.querySelector('.gav');
  let cible = null, suite = null, mode = null;
  // on ne laisse passer que la touche demandée (ou n'importe où pour « continuer »)
  // « continuer » se fait au lever du doigt (sur téléphone, bloquer le toucher empêche le « click » d'arriver) ; juste après, on ignore les touches un instant
  let calme = 0;
  const garde = e => { if (!suite || performance.now() < calme) { if (suite || performance.now() < calme) { e.stopPropagation(); e.preventDefault(); } return; }
    const ok = mode === 'next' || (cible && cible.contains(e.target)); if (!ok) { e.stopPropagation(); e.preventDefault(); return; }
    if (mode === 'next') { e.stopPropagation(); e.preventDefault(); if (e.type !== 'pointerup') return; } else if (e.type !== 'click') return;
    const f = suite; suite = null; calme = performance.now() + 400; sfx(mode === 'next' ? 'move' : 'ok'); setTimeout(f, mode === 'next' ? 0 : 250); };
  for (const t of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup']) document.addEventListener(t, garde, true);
  const clav = e => { if (suite && mode === 'next' && /Enter|Space/.test(e.code)) { e.stopPropagation(); e.preventDefault(); const f = suite; suite = null; f(); } else if (suite) { e.stopPropagation(); if (/Enter|Space/.test(e.code) && cible) { e.preventDefault(); const f = suite; suite = null; cible.click(); setTimeout(f, 250); } } };
  document.addEventListener('keydown', clav, true);
  const place = () => { if (!cible) { an.className = 'anneau sans'; an.style.cssText = 'left:50%;top:50%;width:0;height:0'; dg.hidden = true; return; }
    const r = cible.getBoundingClientRect(), m = 6; an.className = 'anneau'; Object.assign(an.style, { left: r.left - m + 'px', top: r.top - m + 'px', width: r.width + 2 * m + 'px', height: r.height + 2 * m + 'px' });
    dg.hidden = mode !== 'tap'; dg.style.left = r.left + r.width / 2 - 14 + 'px'; dg.style.top = r.bottom + 4 + 'px';
    // la bulle se met en haut quand la case brille dans le bas de l'écran
    gav.classList.toggle('haut', r.top > innerHeight * .55); };
  const etape = (txt, quoi, m) => new Promise(res => { cible = typeof quoi === 'function' ? quoi() : quoi ? document.querySelector(quoi) : null; mode = m; if (m === 'tap' && !cible) { res(); return; }
    gav.querySelector('p').textContent = txt; gav.querySelector('small').textContent = m === 'next' ? '▼ Touche l’écran pour continuer' : 'Touche la case qui brille'; place(); suite = res; sfx('move'); });
  const ong = t => () => [...document.querySelectorAll('.ffm .ffn button')].find(b => b.textContent === t);
  const vue = () => document.querySelector('.ffm .ffv');
  const tab = async (t, txt) => { if (!ong(t)()) return; await etape(`On ouvre « ${t} » ? Touchez l’onglet qui brille.`, ong(t), 'tap'); await etape(txt, vue, 'next'); };
  const fin = () => { for (const t of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup']) document.removeEventListener(t, garde, true); document.removeEventListener('keydown', clav, true); o.remove(); };
  const tick = setInterval(() => cible && place(), 300);
  return (async () => { try {
    await etape('Avant de filer, Inspecteur, je vous montre votre sacoche d’enquêteur. Elle est là, en haut à droite. Touchez-la !', '#bS', 'tap');
    for (let i = 0; i < 20 && !document.querySelector('.ffm .ffn button'); i++) { if (i === 3) ouvrir(); await new Promise(r => setTimeout(r, 120)); }
    await etape('Voilà le menu ! Tout en haut, vous voyez le chapitre de l’histoire, le temps de jeu et nos francs. En dessous, les onglets : on les essaie un par un.', '.ffm .ffn', 'next');
    await tab('Équipe', 'Ici, c’est notre équipe : vous et moi. Touchez un portrait et la personne vous dit un mot. Moi, je vous rappelle toujours ce qu’on doit faire.');
    await tab('Objets', 'Tout ce qu’on ramasse arrive ici : les indices, les tickets de métro, les goûters… Touchez un goûter quand vous êtes fatigué : ça redonne des forces !');
    await tab('Enquête', 'La page la plus importante ! Elle dit ce qu’on doit faire maintenant et où aller. Si un jour vous êtes perdu, venez lire ici.');
    await tab('Quêtes', 'Les petites missions des Parisiens. Un « ! » au-dessus d’une tête : quelqu’un a besoin d’aide. Un « ? » : une devinette, et des francs à gagner si on trouve !');
    await tab('Plan', 'Le plan de Paris. Choisissez un départ et une arrivée, et le chemin se dessine : à pied ou en métro. Pratique pour ne jamais se perdre.');
    await tab('Carnet', 'Le carnet de voyage, c’est pour sauvegarder. Écrivez sur une page, et la prochaine fois vous reprendrez la partie exactement ici.');
    await tab('Options', 'Et là, on règle la musique, les bruits et la taille du texte. Comme ça, tout le monde y voit et y entend bien.');
    await etape('C’est tout pour la sacoche ! Pour la refermer, touchez la croix.', '.ffm .ret', 'tap');
    await new Promise(r => setTimeout(r, 300));
    await etape('Pour marcher, glissez le doigt sur le décor. Et quand un nom apparaît au-dessus de quelqu’un ou de quelque chose, le gros bouton « Agir » sert à lui parler ou à fouiller.', '#bA', 'next');
    await etape('Les taches orange qui brillent par terre, ce sont les passages vers les autres quartiers. Allez, en route, Inspecteur : direction le métro !', null, 'next');
  } finally { clearInterval(tick); fin(); } })();
}
