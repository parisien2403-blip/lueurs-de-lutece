// la visite guidée du menu : au tout début, Gavroche (en dessin) montre à Hugo la sacoche et chaque onglet ;
// la case à toucher brille, les autres touches sont bloquées le temps de l'explication
import { sfx, soundOn } from './audio.js'; import { active } from './manette.js';
// la voix de Gavroche (enregistrée par Germain) : toutes les répliques dans un seul fichier, [début, fin] en secondes
const VOIX = [[0, 6.572], [7.172, 16.821], [17.421, 19.987], [20.587, 29.298], [29.898, 39.765], [40.365, 50.674], [51.274, 61.879], [62.479, 72.303], [72.903, 81.378], [81.978, 88.395], [88.995, 93.249], [93.849, 105.602], [106.202, 114.553], [115.153, 123.987], [124.587, 136.366], [136.966, 149.751], [150.351, 160.261]];
const css = `
.tuto{position:fixed;inset:0;z-index:9000;pointer-events:none}
.tuto .anneau{position:fixed;border-radius:16px;box-shadow:0 0 0 4px #ffd36a,0 0 26px 8px rgba(255,200,90,.85),0 0 0 9999px rgba(8,5,16,.42);transition:all .35s ease;animation:tutoPulse 1.2s ease-in-out infinite}
.tuto .anneau.sans{box-shadow:0 0 0 9999px rgba(8,5,16,.25);animation:none}
@keyframes tutoPulse{50%{box-shadow:0 0 0 6px #fff0b8,0 0 40px 14px rgba(255,210,110,.95),0 0 0 9999px rgba(8,5,16,.42)}}
.tuto .doigt{position:fixed;font-size:44px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5));animation:tutoDoigt .9s ease-in-out infinite;transition:left .35s,top .35s}
  .tuto .doigt.btn{min-width:40px;height:40px;padding:0 9px;box-sizing:border-box;border-radius:22px;display:grid;place-items:center;font:700 20px 'Alegreya Sans',sans-serif;color:#3a1e08;background:#ffe2a0;border:3px solid #4a2a0c}.tuto .doigt.btn[hidden]{display:none}
@keyframes tutoDoigt{50%{transform:translate(6px,8px)}}
.tuto .gav{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);width:min(94vw,760px);display:flex;align-items:center;gap:16px;pointer-events:none}
.tuto .gav.haut{bottom:auto;top:max(12px,env(safe-area-inset-top))}
.tuto .gav .vgn{width:min(24vw,128px);aspect-ratio:4/5;flex:none;border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#fff3d6,#e7cf9c 70%,#cfae6e);box-shadow:0 0 0 3px #7a5a2e,0 0 0 6px #e8d2a0,0 10px 24px rgba(0,0,0,.45)}
.tuto .gav .vgn img{width:100%;height:100%;object-fit:cover;object-position:50% 8%;transform:scaleX(-1)}
.tuto .gav .bul{flex:1;background:linear-gradient(180deg,#fbf3dd,#efe0bb);color:#2a1c10;border-radius:16px;padding:12px 16px 14px;box-shadow:0 0 0 3px #7a5a2e,0 10px 24px rgba(0,0,0,.45);font:500 calc(17px*var(--tx,1)) 'Alegreya Sans',sans-serif;line-height:1.35}
.tuto .gav b{display:block;font:700 calc(15px*var(--tx,1)) Almendra,Georgia,serif;color:#7a3e14;margin-bottom:3px}
.tuto .gav .bul{position:relative}.tuto .sauter{position:absolute;right:10px;bottom:9px;pointer-events:auto;padding:.42em 1em .48em;border:1.5px solid #7a5a2e;border-radius:999px;background:linear-gradient(#5a3a1e,#38200f);color:#f6e6c4;font:600 calc(15px*var(--tx,1)) 'Alegreya Sans',system-ui,sans-serif;letter-spacing:.04em}.tuto .sauter i{font-style:normal;color:#f0c878;font-size:.8em}.tuto .gav small{min-height:1.9em;padding-right:120px}
.tuto .gav small{display:block;margin-top:6px;color:#8a6a3a;font-size:.85em}`;
export function tutoMenu({ ouvrir }) { let saute = false;
  if (!document.getElementById('tuto-css')) { const s = document.createElement('style'); s.id = 'tuto-css'; s.textContent = css; document.head.appendChild(s); }
  const o = document.createElement('div'); o.className = 'tuto'; o.innerHTML = '<div class="anneau sans"></div><div class="doigt" hidden>👆</div><div class="gav"><div class="vgn"><img src="p/adjoint.webp" alt=""></div><div class="bul"><b>Agent Gavroche</b><p></p><small></small><button class="sauter">Passer <i>▸▸</i></button></div></div>'; document.body.appendChild(o);
  const an = o.querySelector('.anneau'), dg = o.querySelector('.doigt'), gav = o.querySelector('.gav');
  let cible = null, suite = null, mode = null, fin = 0; const au = new Audio('a/tuto_voix.mp3'); au.preload = 'auto';
  au.addEventListener('timeupdate', () => { if (fin && au.currentTime >= fin) { au.pause(); fin = 0; } });
  const dit = n => { au.pause(); fin = 0; if (n == null || !soundOn() || !VOIX[n - 1]) return; const [a, b] = VOIX[n - 1]; try { au.currentTime = a; fin = b; au.play().catch(() => { }); } catch { } };
  // on ne laisse passer que la touche demandée (ou n'importe où pour « continuer »)
  // « continuer » se fait au lever du doigt (sur téléphone, bloquer le toucher empêche le « click » d'arriver) ; juste après, on ignore les touches un instant
  let calme = 0, passe = false; const clic = c => { passe = true; try { c.click(); } finally { passe = false; } }; // un appui à la manette ou au clavier ouvre vraiment la case
  // « Passer » : on saute toute l'explication, la sacoche se referme et la partie commence
  const sauter = () => { if (saute) return; saute = true; dit(null); sfx('move'); const f = suite; suite = null; o.style.display = 'none'; f?.(); };
  const garde = e => { if (passe) return; if (e.target?.closest?.('.sauter')) { e.stopPropagation(); e.preventDefault(); if (e.type === 'pointerup' || e.type === 'click') sauter(); return; } if (!suite || performance.now() < calme) { if (suite || performance.now() < calme) { e.stopPropagation(); e.preventDefault(); } return; }
    const ok = mode === 'next' || (cible && cible.contains(e.target)); if (!ok) { e.stopPropagation(); e.preventDefault(); return; }
    if (mode === 'next') { e.stopPropagation(); e.preventDefault(); if (e.type !== 'pointerup') return; } else if (e.type !== 'click') return;
    const f = suite; suite = null; calme = performance.now() + 400; sfx(mode === 'next' ? 'move' : 'ok'); setTimeout(f, mode === 'next' ? 0 : 250); };
  for (const t of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup']) document.addEventListener(t, garde, true);
  const clav = e => { if (suite && mode === 'next' && /Enter|Space/.test(e.code)) { e.stopPropagation(); e.preventDefault(); const f = suite; suite = null; f(); } else if (suite) { e.stopPropagation(); if (/Enter|Space/.test(e.code) && cible) { e.preventDefault(); const f = suite; suite = null; clic(cible); setTimeout(f, 250); } } };
  document.addEventListener('keydown', clav, true);
  // à la manette : le bouton « agir » vaut un toucher ; pour ouvrir la sacoche ou fermer une page, leur bouton marche aussi
  o.manette = a => { if (a === 'retour' && !(mode === 'tap' && cible?.matches('.ret'))) return sauter(); if (!suite || performance.now() < calme) return; if (mode === 'tap') { const ok = a === 'agir' || a === 'sacoche' && cible?.id === 'bS' || a === 'retour' && cible?.matches('.ret'); if (!ok) return; const f = suite, c = cible; suite = null; calme = performance.now() + 300; sfx('ok'); clic(c); setTimeout(f, 250); } else { const f = suite; suite = null; calme = performance.now() + 250; sfx('move'); f(); } };
  const consigne = m => { if (!active()) return m === 'next' ? '▼ Touchez l’écran pour continuer' : 'Touchez la case qui brille'; return m === 'next' ? '▼ Appuyez sur « Agir » pour continuer' : cible?.id === 'bS' ? 'Ouvrez la sacoche' : cible?.matches?.('.ret') ? 'Appuyez sur « Retour »' : 'Appuyez sur « Agir »'; };
  const place = () => { if (!cible) { an.className = 'anneau sans'; an.style.cssText = 'left:50%;top:50%;width:0;height:0'; dg.hidden = true; return; }
    const r = cible.getBoundingClientRect(), m = 6; an.className = 'anneau'; Object.assign(an.style, { left: r.left - m + 'px', top: r.top - m + 'px', width: r.width + 2 * m + 'px', height: r.height + 2 * m + 'px' });
    dg.hidden = mode !== 'tap' || active(); dg.style.left = r.left + r.width / 2 - 14 + 'px'; dg.style.top = r.bottom + 4 + 'px';
    // la bulle se met en haut quand la case brille dans le bas de l'écran
    gav.classList.toggle('haut', r.top > innerHeight * .55); };
  const etape = (txt, quoi, m, v) => new Promise(res => { if (saute) { res(); return; } dit(v); cible = typeof quoi === 'function' ? quoi() : quoi ? document.querySelector(quoi) : null; mode = m; if (m === 'tap' && !cible) { res(); return; }
    gav.querySelector('p').textContent = txt; gav.querySelector('small').textContent = consigne(m); place(); suite = res; sfx('move'); });
  const ong = t => () => [...document.querySelectorAll('.ffm .ffn button')].find(b => b.textContent === t);
  const vue = () => document.querySelector('.ffm .ffv');
  const tab = async (t, txt, v) => { if (saute || !ong(t)()) return; await etape(`On ouvre « ${t} » ? Touchez l’onglet qui brille.`, ong(t), 'tap', t === 'Équipe' ? 3 : null); await etape(txt, vue, 'next', v); };
  const fini = () => { dit(null); for (const t of ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'mousedown', 'mouseup']) document.removeEventListener(t, garde, true); document.removeEventListener('keydown', clav, true); o.remove(); };
  const tick = setInterval(() => cible && place(), 300);
  return (async () => { try {
    await etape('Avant de filer, Inspecteur, je vous montre votre sacoche d’enquêteur. Elle est là, en haut à droite. Touchez-la !', '#bS', 'tap', 1);
    for (let i = 0; !saute && i < 20 && !document.querySelector('.ffm .ffn button'); i++) { if (i === 3) ouvrir(); await new Promise(r => setTimeout(r, 120)); }
    await etape('Voilà le menu ! Tout en haut, vous voyez le chapitre de l’histoire, le temps de jeu et nos francs. En dessous, les onglets : on les essaie un par un.', '.ffm .ffn', 'next', 2);
    await tab('Équipe', 'Ici, c’est notre équipe : vous et moi. Touchez un portrait et la personne vous dit un mot. Moi, je vous rappelle toujours ce qu’on doit faire.', 4);
    await tab('Objets', 'Tout ce qu’on ramasse arrive ici : les indices, les tickets de métro, les goûters… Touchez un goûter quand vous êtes fatigué : ça redonne des forces !', 5);
    await tab('Enquête', 'La page la plus importante ! Elle dit ce qu’on doit faire maintenant et où aller. Si un jour vous êtes perdu, venez lire ici.', 6);
    await tab('Mystères', 'Les grandes questions de l’enquête, et les petits services des Parisiens. Un « ! » au-dessus d’une tête : quelqu’un a besoin d’aide. Un « ? » : une devinette, et des francs à gagner si on trouve !', 7);
    await tab('Parisiens', 'Et voici l’album des Parisiens ! Au début, on ne voit que des ombres. Parlez aux gens dans la rue : leur portrait apparaît, avec leur nom et leur petite histoire.', 17);
    await tab('Plan', 'Le plan de Paris. Choisissez un départ et une arrivée, et le chemin se dessine : à pied ou en métro. Pratique pour ne jamais se perdre.', 8);
    await tab('Carnet', 'Le carnet de voyage, c’est pour sauvegarder. Écrivez sur une page, et la prochaine fois vous reprendrez la partie exactement ici.', 9);
    await tab('Options', 'Et là, on règle la musique, les bruits et la taille du texte. Comme ça, tout le monde y voit et y entend bien.', 10);
    await etape('C’est tout pour la sacoche ! Pour la refermer, touchez la croix.', '.ffm .ret', 'tap', 11);
    await new Promise(r => setTimeout(r, 300));
    await etape('Pour marcher, glissez le doigt sur le décor. Et quand un nom apparaît au-dessus de quelqu’un ou de quelque chose, le gros bouton « Agir » sert à lui parler ou à fouiller.', '#bA', 'next', 12);
    await etape('Et n’oubliez pas : je suis toujours à côté de vous. Si vous ne savez plus quoi faire, ou si vous voulez un renseignement, venez me parler, je vous aiderai !', null, 'next', 14);
    await etape('Là, sous nos francs, la barre verte, ce sont vos forces. Elles baissent tout doucement pendant qu’on se promène. Quand elles sont presque vides, vous êtes fatigué et vous marchez au ralenti.', '.forces', 'next', 15);
    await etape('Pour reprendre des forces : achetez à boire ou à manger chez les marchands, ou asseyez-vous un moment sur un banc ou une chaise. Et un conseil : faites attention à nos francs, la vie à Paris, c’est cher !', '.forces', 'next', 16);
    await etape('Les taches qui brillent par terre, ce sont les passages vers les autres quartiers. Allez, en route, Inspecteur : direction le métro !', null, 'next', 13);
  } finally { clearInterval(tick); fini(); if (saute) document.querySelector('.ffm .ret')?.click(); } })();
}
