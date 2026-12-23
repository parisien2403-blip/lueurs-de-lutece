// Le bilan de l'enquête, après le générique : les Parisiens rencontrés (page de gauche), les énigmes résolues (page de droite), chaque fois sur le nombre qui existe.
import { el, ui, portraitDans, sleep } from './ui.js'; import { AMES } from './gens_ames.js'; import { sfx } from './audio.js'; import { IMG_O } from './objets_img.js';
const CSS = `
#bilan{position:fixed;inset:0;z-index:60;display:grid;place-items:center;background:#0b0f1e url(a/pano_b.webp) center/cover;opacity:0;transition:opacity .7s;font-family:'Alegreya Sans',sans-serif;color:#3a2410;font-variant-numeric:lining-nums;--u:min(1vw,2.05vh)}
#bilan::before{content:'';position:absolute;inset:0;background:radial-gradient(closest-side,rgba(8,12,28,.05),rgba(6,8,20,.45))}
#bilan.on{opacity:1}
.bl{position:relative;width:calc(94*var(--u));height:calc(45.6*var(--u));border-radius:calc(1.2*var(--u));background:#5a2a1c;box-shadow:0 0 0 calc(.22*var(--u)) #c9a45c,inset 0 0 0 calc(.18*var(--u)) #c9a45c,0 calc(1.4*var(--u)) calc(4*var(--u)) rgba(0,0,0,.7);display:grid;grid-template-columns:1fr 1fr;padding:calc(1*var(--u))}
.bl>section{position:relative;padding:calc(1.6*var(--u)) calc(2.4*var(--u)) calc(1.7*var(--u));background:radial-gradient(130% 120% at 50% 40%,#f6e6bf 0,#ecd3a0 58%,#cfa96c 100%);display:flex;flex-direction:column;min-width:0}
.bl>.g{border-radius:calc(.6*var(--u)) 0 0 calc(.6*var(--u));box-shadow:inset calc(-3.2*var(--u)) 0 calc(3*var(--u)) calc(-1.6*var(--u)) rgba(70,36,10,.55)}
.bl>.d{border-radius:0 calc(.6*var(--u)) calc(.6*var(--u)) 0;box-shadow:inset calc(3.2*var(--u)) 0 calc(3*var(--u)) calc(-1.6*var(--u)) rgba(70,36,10,.55)}
.bl>section::after{content:'';position:absolute;inset:calc(.7*var(--u));border:calc(.12*var(--u)) solid #9a6a2c;outline:calc(.07*var(--u)) solid #9a6a2c;outline-offset:calc(-.45*var(--u));pointer-events:none;opacity:.75}
.bl h3{margin:0;text-align:center;font:400 calc(2.9*var(--u))/1.05 'Almendra',serif;color:#5a1f14}
.bl .cpt{text-align:center;font:700 calc(1.75*var(--u))/1.2 'Alegreya Sans';margin:calc(.2*var(--u)) 0 calc(.7*var(--u));color:#6d4520}
.bl .cpt b{font:700 calc(2.4*var(--u))/1.1 Georgia,'Times New Roman',serif;color:#8a2a1a}
.blg{flex:1;min-height:0;display:grid;grid-template-columns:repeat(9,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:calc(.42*var(--u)) calc(.5*var(--u));justify-items:center;align-items:center}
.blg i{height:calc(4.7*var(--u));width:calc(3.95*var(--u));border-radius:calc(2.2*var(--u)) calc(2.2*var(--u)) calc(.5*var(--u)) calc(.5*var(--u));overflow:hidden;background:linear-gradient(#27426a,#101c36);box-shadow:0 0 0 calc(.2*var(--u)) #c9973f,0 0 0 calc(.28*var(--u)) #6e4214,0 calc(.3*var(--u)) calc(.5*var(--u)) rgba(50,25,5,.5);display:grid;place-items:end center}
.blg i.non{background:linear-gradient(#c5a575,#a98755);box-shadow:0 0 0 calc(.14*var(--u)) #9b7743;}
.blg canvas{width:100%;height:94%;display:block}
.blg .non canvas{filter:brightness(0);opacity:.3}
.bll{flex:1;display:grid;grid-auto-rows:1fr;align-items:center;min-height:0}
.blr{display:grid;grid-template-columns:calc(5.4*var(--u)) 1fr auto;column-gap:calc(1.3*var(--u));align-items:center}
.blr .ic{width:calc(5.2*var(--u));height:calc(5.2*var(--u));border-radius:50%;background:radial-gradient(circle at 40% 32%,#31507f,#101b35 78%);box-shadow:0 0 0 calc(.22*var(--u)) #d0a04a,0 0 0 calc(.32*var(--u)) #6e4214;display:grid;place-items:center;font:700 calc(3.7*var(--u))/1 'Almendra',serif;color:#ffd97a}
.blr .ic img{max-width:62%;max-height:66%;object-fit:contain}
.blr p{margin:0;font:700 calc(1.75*var(--u))/1.15 'Alegreya Sans'}
.blr u{display:block;height:calc(.95*var(--u));margin-top:calc(.55*var(--u));border-radius:9em;background:rgba(80,45,15,.32);box-shadow:inset 0 0 0 calc(.12*var(--u)) #7d5524;overflow:hidden}
.blr u s{display:block;height:100%;width:0;border-radius:9em;background:linear-gradient(#ffe08a,#d28b25);transition:width 1.3s .5s ease-out}
.blr>b{font:700 calc(2.3*var(--u))/1 Georgia,'Times New Roman',serif;color:#8a2a1a;min-width:calc(8*var(--u));text-align:right;white-space:nowrap}
.blt{display:flex;align-items:center;justify-content:center;gap:calc(1.6*var(--u));padding-top:calc(.7*var(--u));border-top:calc(.12*var(--u)) solid rgba(122,78,28,.6)}
.blt .sc{flex:none;width:calc(9.6*var(--u));height:calc(9.6*var(--u));border-radius:47% 53% 50% 50%/52% 48% 52% 48%;background:radial-gradient(circle at 36% 30%,#d4513b,#96201a 55%,#64100f);box-shadow:0 calc(.35*var(--u)) calc(.8*var(--u)) rgba(50,10,5,.6),inset 0 0 0 calc(.7*var(--u)) rgba(255,150,120,.13),inset 0 0 0 calc(.85*var(--u)) rgba(70,5,5,.4);display:grid;place-content:center;text-align:center;color:#ffe9c4;font:700 calc(3.3*var(--u))/1.05 Georgia,'Times New Roman',serif;text-shadow:0 calc(.15*var(--u)) 0 rgba(60,5,5,.75)}
.blt .sc small{font:700 calc(1.4*var(--u))/1.1 Georgia,'Times New Roman',serif}
.blt div:last-child{max-width:calc(25*var(--u))}
.blt h4{margin:0;font:400 calc(2.3*var(--u))/1.1 'Almendra',serif;color:#5a1f14}
.blt span{display:block;margin-top:calc(.35*var(--u));font:500 calc(1.55*var(--u))/1.2 'Alegreya Sans'}
#bilan button{margin-top:calc(.8*var(--u));position:relative;padding:calc(.75*var(--u)) calc(2.4*var(--u));border:0;border-radius:9em;background:linear-gradient(#2a4674,#13213f);box-shadow:0 0 0 calc(.2*var(--u)) #d0a04a,0 calc(.4*var(--u)) calc(1*var(--u)) rgba(0,0,0,.45);color:#ffe9bd;font:700 calc(1.8*var(--u))/1 'Alegreya Sans';white-space:nowrap}
#bilan button::after{content:'';position:absolute;inset:-10px -14px}
#bilan button.pad,#bilan button:focus-visible{outline:2px solid #fff2c8;outline-offset:3px}`;
export async function bilan(c) {
  if (!document.getElementById('bl-css')) el(`<style id="bl-css">${CSS}</style>`, document.head);
  const N = Object.keys(AMES).map(Number), vus = N.filter(n => c.gens[n] != null).length, reste = c.sur - c.n, D = Math.min(2, devicePixelRatio || 1);
  const IC = ['?', `<img src="${IMG_O.o_chandelier}" alt="">`, '<img src="i/lampeT.webp" alt="">'];
  const o = el(`<div id="bilan"><div class="bl"><section class="g"><h3>Parisiens rencontrés</h3><div class="cpt"><b>${vus} / ${N.length}</b></div><div class="blg"></div></section>
    <section class="d"><h3>Énigmes résolues</h3><div class="bll">${c.L.map(([t, n, s], i) => `<div class="blr"><div class="ic">${IC[i]}</div><div><p>${t}</p><u><s data-w="${n / s * 100}"></s></u></div><b>${n} / ${s}</b></div>`).join('')}</div>
    <div class="blt"><div class="sc">${c.n}<small>sur ${c.sur}</small></div><div><h4>${reste ? (c.n ? 'Belle enquête, Inspecteur !' : 'L’enquête est bouclée !') : 'Paris n’a plus de secret !'}</h4><span>${reste ? `Il reste ${reste} énigme${reste > 1 ? 's' : ''} à résoudre dans Paris.` : 'Toutes les énigmes sont résolues. Votre bourse n’aura plus de fond : ∞ francs.'}</span><button>Continuer</button></div></div></section></div></div>`, document.body);
  const g = o.querySelector('.blg'); for (const n of N) { const vu = c.gens[n] != null, i = el(`<i class="${vu ? '' : 'non'}"><canvas width="${88 * D | 0}" height="${96 * D | 0}"></canvas></i>`, g); if (vu) i.title = AMES[n][0]; portraitDans(i.firstChild, n); }
  await sleep(60); o.classList.add('on'); o.querySelectorAll('s').forEach(s => { s.style.width = s.dataset.w + '%'; });
  const b = o.querySelector('button'); await new Promise(res => { const fin = () => { sfx('ok'); res(); }; b.onclick = e => { e.stopPropagation(); fin(); }; ui.list = { mv() { }, ok: fin, non: fin }; }); ui.list = null; o.classList.remove('on'); await sleep(500); o.remove();
}
window.__bilan = bilan; // pour les essais
