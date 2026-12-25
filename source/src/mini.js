// Les mini-jeux de l'enquête, façon carnet d'énigmes : une page de parchemin bordée de laiton, un ruban « Énigme »,
// un tampon « Résolu ! » à la fin. Chacun renvoie true (réussi) ou false (abandonné).
import { $, el, sleep } from './ui.js'; import { sfx } from './audio.js'; import { G } from './data.js';
const LIEU = { louvre: 'Le Louvre', boutique: 'Antiquités de la Comtesse', labo: 'La chambre de Tesla', nef: 'Notre-Dame', pigalle: 'Le Moulin Rose', cata: 'Les Catacombes', repaire: 'L’usine à gaz', tour: 'La tour Eiffel' };

const BRUIT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .3 0 0 0 0 .12 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E\")";
const COIN = '<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M4 56V24C4 12 12 4 24 4h32" fill="none" stroke="#9a6a24" stroke-width="2.4"/><path d="M10 56V28c0-10 8-18 18-18h28" fill="none" stroke="#c9963e" stroke-width="1.2"/><circle cx="12" cy="12" r="5" fill="#d6a24a" stroke="#7a4a18" stroke-width="1.5"/><path d="M20 12c6-6 12 4 18-2M12 20c-6 6 4 12-2 18" fill="none" stroke="#9a6a24" stroke-width="1.6" stroke-linecap="round"/></svg>';
const CSS = `
.pz{position:absolute;inset:0;z-index:9;display:grid;place-items:center;padding:10px;background:radial-gradient(ellipse at 50% 45%,rgba(20,10,30,.45),rgba(4,2,10,.86));backdrop-filter:blur(2px);pointer-events:auto!important;animation:pzF .25s ease}
@keyframes pzF{from{opacity:0}}@keyframes pzC{from{opacity:0;transform:translateY(18px) scale(.96)}}
.pz::before{content:'';position:absolute;inset:-30px;background:var(--fond,none) center/cover;filter:blur(6px) brightness(.42) saturate(1.15);z-index:-1}
.pz-cp{position:relative;margin:-8px -6px 0;height:clamp(80px,min(20vh,38vw),240px);background:#fff center/cover;border:7px solid #fbf6ea;outline:1px solid #c9b48a;box-shadow:0 4px 10px rgba(60,30,10,.35);transform:rotate(-1.2deg);filter:sepia(.12) contrast(1.04)}
.pz-cp span{position:absolute;left:8px;top:8px;max-width:calc(100% - 130px);padding:2px 8px;font:700 calc(clamp(10px,2.6vw,13px)*var(--tx,1))/1.25 'Alegreya Sans',sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#fbf2dc;text-shadow:0 1px 3px #000;background:linear-gradient(90deg,rgba(20,10,4,.65),rgba(20,10,4,.2) 85%,transparent)}
.pz-cp i{position:absolute;right:60px;top:10px;width:46px;height:56px;display:grid;place-items:center;text-align:center;font:700 8px/1.1 'Alegreya Sans',sans-serif;font-style:normal;letter-spacing:.08em;color:#8a1e24;background:#f6ead0;border:2px dotted #fbf6ea;outline:1.5px solid #c99a48;outline-offset:-5px;transform:rotate(4deg);box-shadow:0 2px 4px rgba(0,0,0,.35)}
.pz-cp i b{display:block;font:700 15px Almendra,Georgia,serif;color:#2c4c94}
.pz-cp + .pz-h{margin-top:-14px}
.pz-c{position:relative;width:min(640px,100%);max-height:calc(100dvh - 20px);overflow:auto;padding:26px clamp(16px,4vw,30px) 22px;border-radius:6px;color:#3a2410;
  background:${BRUIT},radial-gradient(ellipse at 18% 12%,rgba(255,250,232,.9),transparent 55%),radial-gradient(ellipse at 85% 90%,rgba(160,110,50,.28),transparent 60%),linear-gradient(170deg,#f8ecd0,#ecd7a8 60%,#e2c68c);
  box-shadow:inset 0 0 0 2px #a8782e,inset 0 0 0 7px rgba(248,236,208,.0),inset 0 0 0 8px #c99a48,inset 0 0 60px rgba(120,70,20,.35),0 0 0 3px #3a2410,0 0 0 6px #b8893c,0 0 0 8px #3a2410,0 24px 60px rgba(0,0,0,.7);animation:pzC .35s cubic-bezier(.2,.8,.2,1)}
.pz-k{position:absolute;width:46px;height:46px;pointer-events:none;opacity:.9}.pz-k.a{left:8px;top:8px}.pz-k.b{right:8px;top:8px;transform:scaleX(-1)}.pz-k.c{left:8px;bottom:8px;transform:scaleY(-1)}.pz-k.d{right:8px;bottom:8px;transform:scale(-1)}
.pz-x{position:absolute;right:16px;top:16px;z-index:2;width:42px;height:42px;padding:0;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#f6dc96,#c58e34 55%,#7a4a14);border:2px solid #4a2a0c;box-shadow:0 2px 6px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,250,220,.7)}
.pz-x svg{width:18px;height:18px;stroke:#3a1e08;stroke-width:3.2;stroke-linecap:round}
.pz-h{display:flex;flex-direction:column;align-items:center;gap:6px;margin:0 46px 12px}
.pz-r{position:relative;display:flex;align-items:center;gap:10px;padding:5px 22px 5px 10px;color:#fbe6b5;font:700 13px 'Alegreya Sans',sans-serif;letter-spacing:.42em;text-transform:uppercase;background:linear-gradient(180deg,#a8262e,#6e1218);clip-path:polygon(0 0,100% 0,calc(100% - 10px) 50%,100% 100%,0 100%,10px 50%);padding-left:26px;box-shadow:0 2px 0 #3a0a0c}
.pz-r b{display:grid;place-items:center;width:26px;height:26px;margin-left:-8px;border-radius:50%;font:700 17px Almendra,Georgia,serif;letter-spacing:0;color:#3a1e08;background:radial-gradient(circle at 35% 30%,#ffe8a8,#d39a3c 60%,#8a5414);border:1.5px solid #4a2a0c}
.pz-t{margin:2px 0 0;text-align:center;font:700 calc(27px*var(--tx,1))/1.1 Almendra,Georgia,serif;color:#3a1e08;text-shadow:0 1px 0 rgba(255,250,230,.8)}
.pz-o{width:180px;height:12px;background:radial-gradient(circle,#a8782e 0 3px,transparent 4px) center/12px 12px no-repeat,linear-gradient(90deg,transparent,#a8782e 25%,#a8782e 75%,transparent) center/100% 1.5px no-repeat}
.pz-q{position:relative;margin:4px 0 16px;padding:12px 16px;font:500 italic calc(18px*var(--tx,1))/1.38 'Alegreya Sans',sans-serif;color:#3a2410;background:rgba(255,250,236,.55);border:1px solid rgba(138,90,40,.45);border-radius:4px;box-shadow:inset 0 0 18px rgba(160,110,50,.18)}
.pz-q.cit::first-letter{float:none;margin:0;font:inherit;color:inherit}
.pz-q::first-letter{float:left;margin:2px 8px 0 0;font:700 calc(44px*var(--tx,1))/.8 Almendra,Georgia,serif;font-style:normal;color:#8a1e24}
.pz-z{position:relative}
.pz-m{display:flex;align-items:center;gap:10px;min-height:0;margin:14px 0 0;padding:0;font:700 calc(17px*var(--tx,1))/1.3 'Alegreya Sans',sans-serif;color:#7a2010;transition:.2s}
.pz-m:not(:empty){padding:9px 14px;border-radius:6px;background:rgba(255,236,190,.75);border:1px dashed #b07a2e}
.pz-m.ide::before{content:'';flex:none;width:26px;height:26px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2z' fill='%23f3c64a' stroke='%237a4a14' stroke-width='1.5'/%3E%3Cpath d='M9 20h6M10 22h4' stroke='%237a4a14' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
.pz.non .pz-c{animation:pzS .4s}@keyframes pzS{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.pz-st{position:absolute;left:50%;top:46%;z-index:5;display:grid;place-items:center;width:230px;height:230px;margin:-115px 0 0 -115px;border-radius:50%;border:6px double #b0182a;color:#b0182a;font:700 40px/1 Almendra,Georgia,serif;letter-spacing:.06em;text-align:center;transform:rotate(-14deg);opacity:0;pointer-events:none;mix-blend-mode:multiply;background:radial-gradient(circle,transparent 62%,rgba(176,24,42,.12) 63%,transparent 70%)}
.pz-st small{display:block;margin-top:8px;font:700 13px 'Alegreya Sans',sans-serif;letter-spacing:.3em}
.pz.ok .pz-st{animation:pzT .45s cubic-bezier(.3,1.6,.5,1) forwards}@keyframes pzT{from{opacity:0;transform:rotate(-14deg) scale(2.2)}to{opacity:.92;transform:rotate(-14deg) scale(1)}}
.pz.ok .pz-m{color:#2a5a2a}
/* bouton de laiton */
.pz-b{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:30px;font:700 calc(19px*var(--tx,1)) Almendra,Georgia,serif;letter-spacing:.12em;text-transform:uppercase;color:#3a1e08;background:linear-gradient(180deg,#ffe8a8,#d8a248 55%,#a8701e);border:2px solid #4a2a0c;box-shadow:0 3px 0 #4a2a0c,0 6px 14px rgba(0,0,0,.35),inset 0 1px 0 #fff6d8}
.pz-b:active{transform:translateY(2px);box-shadow:0 1px 0 #4a2a0c,inset 0 1px 0 #fff6d8}
/* énigme à choix */
.pz-ch{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:12px}
.pz-op{position:relative;display:flex;align-items:center;gap:14px;min-height:62px;padding:10px 16px 10px 10px;text-align:left;font:600 calc(18px*var(--tx,1))/1.2 'Alegreya Sans',sans-serif;color:#2e1a08;border-radius:8px;background:linear-gradient(180deg,#fffaf0,#f1e2c0);border:1.5px solid #a8782e;box-shadow:0 3px 0 #b8925a,0 5px 10px rgba(80,40,10,.25);transition:transform .12s}
.pz-op i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font:700 21px Almendra,Georgia,serif;font-style:normal;color:#fbe6b5;background:radial-gradient(circle at 35% 30%,#4a5aa8,#1d2a6a);border:2px solid #c99a48;box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}
.pz-op:active{transform:translateY(2px)}
.pz-op.vi{min-height:84px;padding-left:12px}.pz-op em{flex:none;width:64px;height:64px;border-radius:50%;background:#2a1a30 50% 12%/150% auto no-repeat;border:3px solid #c99a48;box-shadow:0 2px 6px rgba(0,0,0,.4)}.pz-op.vi i{position:absolute;left:58px;top:6px;width:26px;height:26px;font-size:14px}
.pz-op.faux{opacity:.55;filter:grayscale(.6);padding-right:46px}.pz-op.faux::after{content:'';position:absolute;right:14px;top:50%;width:26px;height:26px;margin-top:-13px;background:linear-gradient(45deg,transparent 42%,#b0182a 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,#b0182a 42% 58%,transparent 58%)}
.pz-op.bon{background:linear-gradient(180deg,#f4ffe8,#d8efc0);border-color:#4a8a3a}.pz-op.bon i{background:radial-gradient(circle at 35% 30%,#6ac25a,#2a6a22)}
/* lettre déchirée */
.pz-le{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:16px;border-radius:6px;aspect-ratio:600/420;background:linear-gradient(rgba(40,20,8,.45),rgba(30,14,4,.6)),url(i/pzf_labo.webp) 62% 75%/240% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.6),inset 0 0 0 3px #2a160a}
.pz-mo{padding:0;border:0;background-size:300% 200%;box-shadow:0 4px 8px rgba(0,0,0,.55);transition:transform .15s,filter .15s}
.pz-mo.sel{transform:translateY(-6px) scale(1.06) rotate(0deg)!important;filter:drop-shadow(0 0 10px #ffd27a) brightness(1.06);z-index:2}
/* rosace */
.pz-ro{display:grid;justify-items:center;gap:12px;padding:16px 8px 12px;border-radius:6px;background:linear-gradient(rgba(10,6,20,.35),rgba(10,6,20,.55)),url(i/pzf_nef.webp) 55% 25%/170% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.6),inset 0 0 0 3px #2a160a}.pz-ro .pz-pr i{border-color:#e8d4a8}.pz-ro svg{width:min(330px,74vw);filter:drop-shadow(0 6px 12px rgba(0,0,0,.4))}
.pz-ro path.v{cursor:pointer;transition:filter .2s}.pz-ro path.v.lu{filter:brightness(1.7) saturate(1.3) drop-shadow(0 0 8px #fff6c0)}
.pz-pr{display:flex;gap:10px;justify-content:center;min-height:28px}.pz-pr i{width:24px;height:24px;border-radius:50%;background:#d8c4a0;box-shadow:inset 0 2px 4px rgba(0,0,0,.35);border:2px solid #8a5a28}.pz-pr i.on{box-shadow:0 0 12px var(--c);background:radial-gradient(circle at 35% 30%,#fff,var(--c) 55%)}
/* moulin */
.pz-mu{display:grid;justify-items:center;gap:12px}.pz-mu svg{width:min(320px,72vw,33vh);border-radius:10px;box-shadow:inset 0 0 0 2px #3a2410,0 6px 14px rgba(0,0,0,.4)}
.pz-cl{display:flex;gap:14px}.pz-cl svg{width:46px;height:24px;box-shadow:none;border-radius:0;opacity:.45;filter:grayscale(1) brightness(.55)}.pz-cl svg.on{opacity:1;filter:drop-shadow(0 0 6px #ffd27a)}
/* lanternes */
.pz-la{display:flex;justify-content:center;gap:clamp(10px,4vw,30px);padding:20px 12px 16px;border-radius:6px;background:linear-gradient(rgba(6,12,14,.35),rgba(6,12,14,.6)),url(i/pzf_cata.webp) 50% 40%/150% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.7),inset 0 0 0 3px #1a181e}
.pz-lt{padding:0;border:0;background:none;width:clamp(76px,20vw,104px)}.pz-lt svg{width:100%;overflow:visible;transition:filter .3s}.pz-lt.on svg{filter:drop-shadow(0 0 18px #ffb84a) drop-shadow(0 0 40px rgba(255,170,60,.6))}
.pz-lt .ve{transition:fill .3s}.pz-lt .fl{transition:opacity .3s;opacity:0}.pz-lt.on .fl{opacity:1}
/* vannes */
.pz-ar{margin:0 auto 14px;width:fit-content;max-width:100%;padding:10px 18px;border-radius:4px;font:700 calc(20px*var(--tx,1)) 'Alegreya Sans',sans-serif;letter-spacing:.06em;color:#f2efe6;text-shadow:0 0 1px #fff;background:radial-gradient(ellipse at 30% 30%,#3e4a44,#232a26);border:6px solid #7a5230;box-shadow:inset 0 0 14px rgba(0,0,0,.6),0 3px 8px rgba(0,0,0,.4)}
.pz-va{position:relative;display:flex;justify-content:space-around;gap:10px;padding:22px 10px 14px;border-radius:6px;background:linear-gradient(rgba(10,14,8,.3),rgba(10,10,6,.55)),url(i/pzf_repaire.webp) 50% 55%/150% auto;box-shadow:inset 0 0 24px rgba(0,0,0,.6)}
.pz-va::before{content:'';position:absolute;left:0;right:0;top:calc(22px + clamp(40px,11vw,55px) - 10px);height:20px;background:linear-gradient(180deg,#e0915a,#b4602e 45%,#6e3416);box-shadow:0 3px 6px rgba(0,0,0,.5)}
.pz-vb{position:relative;display:grid;justify-items:center;gap:10px;padding:0;border:0;background:none}
.pz-vb svg{width:clamp(80px,22vw,110px);transition:transform .35s cubic-bezier(.3,1.4,.5,1);filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
.pz-vb b{display:grid;place-items:center;width:54px;height:40px;border-radius:6px;font:700 24px Almendra,Georgia,serif;color:#3a1e08;background:linear-gradient(180deg,#ffe8a8,#c99a48);border:2px solid #4a2a0c;box-shadow:inset 0 2px 3px rgba(255,255,255,.6),0 2px 4px rgba(0,0,0,.5)}
/* circuit */
.pz-ci{position:relative;display:flex;justify-content:space-between;align-items:stretch;min-height:250px;padding:16px;border-radius:8px;background:radial-gradient(circle at 12px 12px,#e8c27a 3px,transparent 4px) 0 0/calc(100% - 24px) calc(100% - 24px),linear-gradient(160deg,rgba(201,152,74,.72),rgba(138,90,34,.78) 60%,rgba(106,64,20,.85)),url(i/pzf_tour.webp) 50% 60%/140% auto;box-shadow:inset 0 0 0 3px #4a2a0c,inset 0 0 30px rgba(60,30,0,.6)}
.pz-ci .g,.pz-ci .d{position:relative;z-index:2;display:flex;flex-direction:column;justify-content:space-around;gap:12px}
.pz-fi{display:flex;align-items:center;gap:10px;min-width:118px;min-height:52px;padding:0 14px 0 6px;border-radius:26px;font:700 calc(17px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#fff;text-shadow:0 1px 2px #000;background:linear-gradient(180deg,rgba(255,255,255,.25),transparent 50%),var(--c);border:2px solid #2a1606;box-shadow:0 3px 6px rgba(0,0,0,.5)}
.pz-fi::before{content:'';width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d0,#c99a48 60%,#6a4014);border:2px solid #2a1606}
.pz-fi.sel{box-shadow:0 0 0 4px #fff6c0,0 0 22px var(--c)}.pz-fi.lie{opacity:.65}
.pz-bo{position:relative;width:56px;height:56px;padding:0;border-radius:50%;background:radial-gradient(circle,#1a0e06 0 30%,var(--c) 32% 52%,#3a2410 54% 60%,radial-gradient(circle at 35% 30%,#f6dc96,#a8701e) 62%);background:radial-gradient(circle,#1a0e06 0 28%,var(--c) 30% 54%,#e8c27a 56% 66%,#6a4014 68%);border:2px solid #2a1606;box-shadow:0 3px 6px rgba(0,0,0,.5)}
.pz-ci svg.cs{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;overflow:visible}
/* indice de Gavroche et bouton Continuer */
.pz-pied{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;margin-top:14px}
.pz-ind{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px 0 6px;border-radius:22px;font:700 calc(15px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#3a1e08;background:linear-gradient(180deg,#fff6dc,#e8cf98);border:1.5px solid #a8782e;box-shadow:0 2px 0 #a8782e}
.pz-ind img{width:30px;height:30px;border-radius:50%;object-fit:cover;object-position:50% 12%;background:#2a1a30;border:2px solid #c99a48}
.pz-ok{display:none}.pz.lire .pz-ok{display:inline-flex}.pz.lire .pz-ind{display:none}
.pz-cpt{font:700 13px 'Alegreya Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#7a4a18;text-align:center;margin:-4px 0 10px}
/* lettre en douze morceaux */
.pz-le{grid-template-columns:repeat(4,1fr)!important;gap:6px!important;padding:12px!important}
.pz-mo{transition:transform .25s,filter .15s}
.pz-mo.ret{transform:rotate(180deg)!important}
.pz-mo.sel.ret{transform:translateY(-6px) scale(1.06) rotate(180deg)!important}
.pz.ok .pz-le{gap:0!important;transition:gap .6s}.pz.ok .pz-mo{transform:none!important;clip-path:none!important;box-shadow:none}
/* cryptex */
.pz-cx{display:flex;justify-content:center;gap:clamp(4px,1.6vw,10px);padding:22px 14px;border-radius:12px;background:linear-gradient(180deg,#3a2410,#6a4018 18%,#b8893c 30%,#f2d48a 50%,#b8893c 70%,#6a4018 82%,#3a2410);box-shadow:inset 0 0 0 3px #2a1606,0 8px 18px rgba(0,0,0,.45)}
.pz-an{display:grid;grid-template-rows:auto 64px auto;justify-items:center;width:clamp(48px,12vw,62px);border-radius:8px;background:linear-gradient(90deg,#4a2a0c,#c99a48 30%,#f6dc96 50%,#c99a48 70%,#4a2a0c);box-shadow:inset 0 0 0 2px #2a1606}
.pz-an button{width:100%;height:30px;padding:0;border:0;background:none;color:#2a1606;font:700 18px Georgia}
.pz-an b{display:grid;place-items:center;width:100%;font:700 34px Almendra,Georgia,serif;color:#2a1606;text-shadow:0 1px 0 #fff3c0;background:linear-gradient(180deg,rgba(0,0,0,.25),transparent 30%,transparent 70%,rgba(0,0,0,.25));border-top:2px solid #2a1606;border-bottom:2px solid #2a1606;transition:transform .15s}
.pz-an b.tic{transform:translateY(-6px)}
/* rosace à anneaux */
.pz-ra{display:grid;justify-items:center;gap:10px;padding:14px 8px;border-radius:8px;background:linear-gradient(rgba(10,6,20,.45),rgba(10,6,20,.7)),url(i/pzf_nef.webp) 55% 25%/170% auto;box-shadow:inset 0 0 30px rgba(0,0,0,.6),inset 0 0 0 3px #2a160a}
.pz-ra svg{width:min(330px,74vw,40vh);filter:drop-shadow(0 6px 12px rgba(0,0,0,.5))}
.pz-ra g.an{cursor:pointer;transition:transform .45s cubic-bezier(.3,1.3,.5,1)}
.pz-ra .bt{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.pz.ok .pz-ra svg{filter:drop-shadow(0 0 24px #fff2b0) brightness(1.25)}
/* mécanisme du moulin */
.pz-mc{display:grid;justify-items:center;gap:12px}.pz-mc svg{width:min(300px,70vw,32vh);border-radius:10px;box-shadow:inset 0 0 0 2px #3a2410,0 6px 14px rgba(0,0,0,.4)}
.pz-mc .ai{transition:transform .6s cubic-bezier(.3,1.2,.5,1)}
.pz-lv{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.pz-lv button{display:grid;justify-items:center;gap:2px;min-width:92px;padding:8px 10px;border-radius:10px;font:700 calc(15px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#3a1e08;background:linear-gradient(180deg,#fff6dc,#e2c480);border:2px solid #4a2a0c;box-shadow:0 3px 0 #4a2a0c}
.pz-lv button small{font-weight:500;font-size:12px;opacity:.8}
.pz-lv button:active{transform:translateY(2px);box-shadow:0 1px 0 #4a2a0c}
.pz-ve{display:flex;gap:8px;align-items:center;font:700 14px 'Alegreya Sans',sans-serif;color:#3a1e08}.pz-ve i{width:22px;height:22px;border-radius:50%;background:#7a6a5a;border:2px solid #2a1606;box-shadow:inset 0 2px 3px rgba(0,0,0,.4)}.pz-ve i.on{background:radial-gradient(circle at 35% 30%,#fff7c0,#f0b030 60%,#8a5414)}
/* lanternes en arc */
.pz-la{flex-wrap:wrap}.pz-lt{width:clamp(56px,15vw,84px)!important}
.pz-lt:nth-child(1),.pz-lt:nth-child(5){margin-top:26px}.pz-lt:nth-child(2),.pz-lt:nth-child(4){margin-top:8px}
/* dossiers des suspects */
.pz-ix{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:-4px 0 14px}.pz-ix span{padding:4px 12px;border-radius:14px;font:700 calc(14px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#fbe6b5;background:#6e1218;box-shadow:0 2px 0 #3a0a0c}
.pz-op small{display:block;margin-top:4px;font:500 italic calc(14px*var(--tx,1))/1.3 'Alegreya Sans',sans-serif;color:#5a3a18}
/* tableau de craie des vannes */
.pz-ar.cr{font:500 calc(17px*var(--tx,1))/1.45 'Alegreya Sans',sans-serif;letter-spacing:.02em;text-align:left;max-width:520px}
.pz-va.fum::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,rgba(230,240,230,.9),transparent 60%);animation:fum 1.1s ease-out forwards;pointer-events:none}@keyframes fum{from{opacity:1}to{opacity:0}}
/* circuit à tuyaux */
.pz-cg{position:relative;display:grid;justify-content:center;padding:14px 34px;border-radius:8px;background:linear-gradient(160deg,rgba(40,28,14,.85),rgba(20,12,6,.92)),url(i/pzf_tour.webp) 50% 60%/140% auto;box-shadow:inset 0 0 0 3px #4a2a0c,inset 0 0 30px rgba(0,0,0,.6)}
.pz-cg .gr{display:grid;gap:3px}
.pz-cg button{width:clamp(48px,12.5vw,66px);height:clamp(48px,12.5vw,66px);padding:0;border:0;border-radius:6px;background:linear-gradient(160deg,#5a3a1a,#3a2410);box-shadow:inset 0 0 0 1.5px #8a5a28}
.pz-cg button svg{width:100%;height:100%;transition:transform .22s}
.pz-cg{padding:14px 10px!important}.pz-cg .bo{display:grid;place-items:center}.pz-cg .bo i{display:block;width:30px;height:30px;border-radius:50%;border:3px solid #2a1606}
.pz-cg .so i{background:radial-gradient(circle at 35% 30%,#bfe8ff,#2f7ad0 60%,#0a2a5a);box-shadow:0 0 14px #6ac0ff}
.pz-cg .ci i{background:radial-gradient(circle at 35% 30%,#fff2c0,#8a6a30 60%,#2a1a08)}.pz-cg .ci.on i{background:radial-gradient(circle at 35% 30%,#fffbe0,#ffd060 55%,#c07a10);box-shadow:0 0 18px #ffd060}
/* ===== énigme plein écran : la rosace de Notre-Dame ===== */
.rz{position:absolute;inset:0;z-index:9;overflow:hidden;color:#f6e6c4;pointer-events:auto!important;background:#07050c;animation:pzF .4s ease}
.rz-f{position:absolute;inset:-40px;background:url(i/pzf_nef.webp) center 30%/cover;filter:blur(7px) brightness(.32) saturate(1.2)}
.rz-f::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 25%,rgba(4,2,10,.85) 75%)}
.rz-rai{position:absolute;left:50%;top:0;width:150vmax;height:150vmax;margin-left:-75vmax;margin-top:-30vmax;background:conic-gradient(from 180deg at 50% 40%,transparent 0 40%,rgba(255,226,160,.07) 44%,transparent 47%,rgba(160,200,255,.06) 51%,transparent 54%,rgba(255,200,240,.06) 57%,transparent 60% 100%);pointer-events:none;animation:rzR 18s linear infinite}
@keyframes rzR{50%{transform:rotate(3deg)}}
.rz-in{position:relative;height:100%;display:grid;grid-template-columns:1fr auto;align-items:center;gap:clamp(10px,3vw,40px);padding:max(10px,env(safe-area-inset-top)) clamp(12px,4vw,44px) 10px}
.rz-ro{position:relative;justify-self:center;width:min(88vh,62vw);aspect-ratio:1}
.rz-ro svg{width:100%;height:100%;overflow:visible}
.rz-ro .an{cursor:pointer;transition:transform .6s cubic-bezier(.3,1.25,.5,1);transform-origin:0 0}
.rz-ro .an:active{filter:brightness(1.25)}
.rz-ro .seam{transition:opacity .5s,stroke-width .5s;opacity:0}.rz-ro .seam.on{opacity:1}
.rz.fin .rz-ro svg{animation:rzG 2.2s ease forwards}@keyframes rzG{to{filter:brightness(1.7) saturate(1.3) drop-shadow(0 0 40px #fff2c0)}}
.rz-ha{position:absolute;inset:-12%;border-radius:50%;background:radial-gradient(circle,rgba(255,236,180,.35),rgba(255,200,120,.08) 45%,transparent 68%);opacity:.5;pointer-events:none;transition:opacity 1s}.rz.fin .rz-ha{opacity:1}
.rz-co{display:grid;gap:clamp(8px,2vh,16px);justify-items:center;width:min(250px,34vw)}
.rz-ti{text-align:center}.rz-ti small{display:block;font:700 11px 'Alegreya Sans',sans-serif;letter-spacing:.4em;text-transform:uppercase;color:#d8b46a}
.rz-ti h3{margin:2px 0 0;font:700 clamp(20px,3.4vh,28px)/1.05 Almendra,Georgia,serif;color:#fff0cc;text-shadow:0 2px 10px rgba(0,0,0,.8),0 0 18px rgba(255,190,90,.35)}
.rz-q{margin:0;font:500 italic calc(clamp(13px,2.2vh,16px)*var(--tx,1))/1.35 'Alegreya Sans',sans-serif;color:#efe0c0;text-align:center;text-shadow:0 1px 4px #000}
.rz-q.cache{display:none}
.rz-bt{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(6px,1.5vw,12px);width:100%}
.rz-bt button{display:grid;justify-items:center;gap:4px;padding:6px 2px 8px;border:0;background:none;color:#fbe6b5;font:700 calc(13px*var(--tx,1)) 'Alegreya Sans',sans-serif;letter-spacing:.06em}
.rz-bt button svg{width:clamp(46px,9vh,64px);height:clamp(46px,9vh,64px);filter:drop-shadow(0 4px 8px rgba(0,0,0,.6));transition:transform .5s cubic-bezier(.3,1.3,.5,1)}
.rz-bt button:active svg{transform:scale(.92)}
.rz-pi{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.rz-pi button{display:inline-flex;align-items:center;gap:7px;min-height:38px;padding:0 14px 0 5px;border-radius:20px;font:700 calc(13px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#fbe6b5;background:rgba(30,18,40,.75);border:1.5px solid #b8893c}
.rz-pi img{width:28px;height:28px;border-radius:50%;object-fit:cover;object-position:50% 12%;border:2px solid #c99a48}
.rz-m{min-height:1.3em;margin:0;font:700 calc(14px*var(--tx,1))/1.35 'Alegreya Sans',sans-serif;color:#ffd890;text-align:center;text-shadow:0 1px 4px #000}
.rz-x{position:absolute;right:max(12px,env(safe-area-inset-right));top:max(10px,env(safe-area-inset-top));z-index:3;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#f6dc96,#c58e34 55%,#7a4a14);border:2px solid #4a2a0c;box-shadow:0 2px 8px rgba(0,0,0,.6)}
.rz-x svg{width:18px;height:18px;stroke:#3a1e08;stroke-width:3.2;stroke-linecap:round}
.rz-ok{display:none;padding:8px 24px;border-radius:30px;font:700 clamp(18px,3vh,24px) Almendra,Georgia,serif;color:#3a1e08;background:linear-gradient(180deg,#fff2c4,#e8b858);box-shadow:0 0 30px rgba(255,210,120,.8);animation:pzF .8s .5s both}.rz.fin .rz-ok{display:block}.rz.fin .rz-q,.rz.fin .rz-bt,.rz.fin .rz-pi,.rz.fin .rz-m{display:none}
@media (orientation:portrait){.rz-in{grid-template-columns:1fr;grid-template-rows:auto 1fr auto!important;align-content:center}.rz-ro{width:min(92vw,56vh)}.rz-co{width:min(420px,92vw)}.rz-ti{grid-row:1}}
/* petits téléphones couchés : la croix ne couvre plus le titre, et tout tient dans la hauteur */
.rz-in{grid-template-rows:minmax(0,1fr)}
@media (max-height:460px) and (orientation:landscape){.rz-x{width:40px;height:40px;top:max(6px,env(safe-area-inset-top));right:max(6px,env(safe-area-inset-right))}.rz-ti{padding:0 30px 0 6px}.rz-ti small{display:none}.rz-ti h3{font-size:20px}.rz-co{gap:7px;width:min(270px,36vw)}.rz-ct{gap:7px}.rz-m{min-height:0}.rz-gb{min-height:44px}}
/* ===== coque commune des énigmes plein écran ===== */
.rz-vi{position:relative;justify-self:center;display:grid;place-items:center;width:min(62vw,120vh);height:min(90vh,100%);max-height:calc(100dvh - 20px)}
.rz-ct{display:grid;gap:10px;justify-items:center;width:100%}
.rz-ct .rz-go{display:none}.rz.lire .rz-ct .rz-go{display:inline-flex}
.rz-gb{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:0 24px;border-radius:26px;font:700 calc(17px*var(--tx,1)) Almendra,Georgia,serif;letter-spacing:.08em;color:#3a1e08;background:linear-gradient(180deg,#ffe8a8,#d8a248 55%,#a8701e);border:2px solid #4a2a0c;box-shadow:0 3px 0 #4a2a0c,0 6px 16px rgba(0,0,0,.5),inset 0 1px 0 #fff6d8}
.rz-gb:active{transform:translateY(2px);box-shadow:0 1px 0 #4a2a0c}
.rz-gb.sec{min-height:40px;padding:0 16px;font:700 calc(14px*var(--tx,1)) 'Alegreya Sans',sans-serif;letter-spacing:.02em;color:#fbe6b5;background:rgba(30,18,40,.75);border:1.5px solid #b8893c;box-shadow:none}
.rz.fin .rz-ct{display:none}.rz.lire .rz-ct{display:grid}.rz.lire .rz-ct > :not(.rz-go){display:none}
@media (orientation:portrait){.rz-vi{width:min(94vw,100%);height:auto;min-height:40vh}}
/* lanternes */
.lx{position:relative;width:100%;aspect-ratio:4/3;max-height:100%}
.lx .gr{position:absolute;left:9%;width:82%;bottom:0;height:90%;transition:transform 2.2s cubic-bezier(.6,0,.4,1) .4s}
.rz.fin .lx .gr{transform:translateY(-92%)}
.lx .gr svg{width:100%;height:100%}
.lx .ar{position:absolute;left:26%;width:48%;bottom:1%;height:74%;border-radius:50% 50% 0 0/38% 38% 0 0;background:radial-gradient(ellipse at 50% 70%,#000 0 40%,#0c0a10 70%);overflow:hidden;box-shadow:0 0 0 clamp(8px,1.6vw,16px) #6a6458,0 0 0 calc(clamp(8px,1.6vw,16px) + 3px) #2a2620,inset 0 0 40px #000}
.lx .lnt{position:absolute;width:clamp(50px,17vh,120px);padding:0;border:0;background:none;transform:translateX(-50%)}
.lx .lnt svg{width:100%!important;height:auto!important;overflow:visible;transition:filter .4s}
.lx .lnt.on svg{filter:drop-shadow(0 0 14px #ffb84a) drop-shadow(0 0 34px rgba(255,170,60,.7))}
.lx .lnt .ve{transition:fill .35s}.lx .lnt .fl{transition:opacity .35s;opacity:0}.lx .lnt.on .fl{opacity:1}
.lx .lnt::after{content:'';position:absolute;left:50%;top:45%;width:240%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,190,90,.35),transparent 60%);opacity:0;transition:opacity .4s;pointer-events:none}.lx .lnt.on::after{opacity:1}
/* cryptex */
.cx{position:relative;width:100%;display:grid;place-items:center}
.cx .co{position:relative;display:flex;align-items:center}
.cx .bo{width:clamp(30px,6vw,64px);height:clamp(120px,30vh,190px);border-radius:14px;background:linear-gradient(90deg,#3a2410,#c99a48 40%,#fff0b8 55%,#a8701e 75%,#3a2410);border:3px solid #2a1606;box-shadow:0 10px 24px rgba(0,0,0,.6);transition:transform 1.4s cubic-bezier(.5,0,.3,1) .3s;z-index:2}
.cx .bo.g{border-radius:22px 8px 8px 22px}.cx .bo.d{border-radius:8px 22px 22px 8px}
.rz.fin .cx .bo.g{transform:translateX(-60%)}.rz.fin .cx .bo.d{transform:translateX(60%)}
.cx .an{display:grid;grid-template-rows:42px 1fr 42px;width:clamp(48px,8.4vw,84px);height:clamp(150px,36vh,230px);background:linear-gradient(90deg,#2a1606,#8a5a20 12%,#e8c070 35%,#fff3c4 50%,#d8a248 65%,#7a4a14 88%,#2a1606);border-left:2px solid #2a1606;border-right:2px solid #2a1606;box-shadow:inset 0 10px 18px rgba(0,0,0,.45),inset 0 -10px 18px rgba(0,0,0,.45)}
.cx .an button{padding:0;border:0;background:none;font:700 20px Georgia;color:#2a1606;text-shadow:0 1px 0 #fff3c0}
.cx .an b{display:grid;place-items:center;font:700 clamp(32px,6.4vh,52px) Almendra,Georgia,serif;color:#2a1606;text-shadow:0 1px 0 #fff3c0,0 -1px 0 rgba(0,0,0,.3);border-top:2px solid rgba(42,22,6,.6);border-bottom:2px solid rgba(42,22,6,.6);background:linear-gradient(180deg,rgba(0,0,0,.18),transparent 25%,transparent 75%,rgba(0,0,0,.18));transition:transform .15s}
.cx .an b.tic{transform:translateY(-8px)}
.cx .pa{position:absolute;left:50%;top:50%;width:70%;height:42%;transform:translate(-50%,-50%) scaleX(.2);border-radius:4px;background:linear-gradient(180deg,#f8ecd0,#e2c68c);box-shadow:0 6px 20px rgba(0,0,0,.6);display:grid;place-items:center;font:italic 700 clamp(18px,3vh,26px) Almendra,Georgia,serif;color:#3a2410;opacity:0;transition:transform 1s 1.3s,opacity .5s 1.3s;z-index:1}
.rz.fin .cx .pa{opacity:1;transform:translate(-50%,-50%) scaleX(1)}
.cx .gv{margin-top:18px;max-width:92%;padding:12px 18px;border-radius:6px;font:500 italic calc(clamp(14px,2.4vh,18px)*var(--tx,1))/1.45 Georgia,serif;color:#3a2410;text-align:center;background:linear-gradient(180deg,#f2e0b8,#dcc08a);box-shadow:inset 0 0 0 2px #a8782e,0 6px 16px rgba(0,0,0,.5)}
/* moulin */
.mx{position:relative;width:min(100%,82vh);aspect-ratio:1}
.mx>svg{width:100%;height:100%;border-radius:16px;box-shadow:0 0 0 3px #2a1606,0 14px 30px rgba(0,0,0,.6)}
.mx .ai{transition:transform .7s cubic-bezier(.3,1.25,.5,1)}
.mx .ve{position:absolute;left:4%;bottom:4%;display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:20px;font:700 13px 'Alegreya Sans',sans-serif;color:#fbe6b5;background:rgba(20,10,20,.78);border:1.5px solid #b8893c}
.mx .ve i{width:18px;height:18px;border-radius:50%;background:#4a3a30;border:2px solid #1a0e06}.mx .ve i.on{background:radial-gradient(circle at 35% 30%,#fff7c0,#f0b030 60%,#8a5414);box-shadow:0 0 10px #ffc040}
.mx .ke{position:absolute;left:50%;top:30%;width:12%;opacity:0;transform:translate(-50%,0);transition:transform 1.2s cubic-bezier(.5,0,.6,1) .4s,opacity .3s .4s}.rz.fin .mx .ke{opacity:1;transform:translate(-50%,180%) rotate(380deg)}
.lv3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}
.lv3 button{display:grid;justify-items:center;gap:4px;padding:4px 2px;border:0;background:none;color:#fbe6b5;font:700 calc(13px*var(--tx,1))/1.15 'Alegreya Sans',sans-serif;text-align:center}
.lv3 button small{font-weight:500;font-size:11px;opacity:.85}
.lv3 svg{width:clamp(44px,9vh,60px);height:clamp(60px,12vh,80px);overflow:visible}
.lv3 svg .ba{transform-origin:30px 70px;transition:transform .25s}.lv3 button.tire svg .ba{transform:rotate(40deg)}
/* vannes */
.vx{position:relative;width:100%;display:grid;gap:clamp(8px,2vh,18px);justify-items:center;padding:clamp(10px,2vh,20px) 10px;border-radius:12px;background:linear-gradient(rgba(20,8,4,.2),rgba(10,4,2,.5)),repeating-linear-gradient(0deg,transparent 0 22px,#3a1a10 22px 25px),repeating-linear-gradient(90deg,#8a3a22 0 50px,#3a1a10 50px 53px),#7a3420;background-blend-mode:normal;box-shadow:inset 0 0 50px rgba(0,0,0,.75),0 10px 24px rgba(0,0,0,.6)}
.vx .tb{padding:10px 18px;border-radius:4px;font:500 calc(clamp(14px,2.4vh,18px)*var(--tx,1))/1.5 'Alegreya Sans',sans-serif;color:#f2efe6;text-shadow:0 0 1px #fff,0 0 2px rgba(255,255,255,.4);background:radial-gradient(ellipse at 30% 30%,#3e4a44,#1e2420);border:clamp(5px,1vw,9px) solid #6a4426;box-shadow:inset 0 0 18px rgba(0,0,0,.7),0 4px 10px rgba(0,0,0,.6)}
.vx .tu{position:relative;display:flex;justify-content:space-around;width:100%;padding-top:8px}
.vx .tu::before{content:'';position:absolute;left:-10px;right:-10px;top:calc(8px + clamp(44px,9vh,62px) - 12px);height:24px;background:linear-gradient(180deg,#f0a06a,#b4602e 45%,#5e2a10);box-shadow:0 4px 8px rgba(0,0,0,.6)}
.vx .vb{position:relative;display:grid;justify-items:center;gap:8px;padding:0;border:0;background:none}
.vx .vb svg{width:clamp(88px,18vh,126px);transition:transform .4s cubic-bezier(.3,1.4,.5,1);filter:drop-shadow(0 6px 8px rgba(0,0,0,.7))}
.vx .vb b{display:grid;place-items:center;width:52px;height:40px;border-radius:6px;font:700 26px Almendra,Georgia,serif;color:#3a1e08;background:linear-gradient(180deg,#ffe8a8,#c99a48);border:2px solid #4a2a0c}
.vx .va{position:absolute;inset:0;border-radius:12px;background:radial-gradient(circle at 50% 55%,rgba(240,245,240,.95),transparent 62%);opacity:0;pointer-events:none}.vx.fum .va{animation:fum 1.2s ease-out}
/* circuit */
.ix{position:relative;display:grid;justify-items:center;gap:8px;padding:clamp(10px,2vh,18px);border-radius:14px;background:radial-gradient(circle at 14px 14px,#9a8a70 3px,#3a3028 4px,transparent 5px) 0 0/calc(100% - 28px) calc(100% - 28px),linear-gradient(160deg,#3a342e,#1e1a16);box-shadow:inset 0 0 0 3px #0e0c0a,inset 0 0 40px rgba(0,0,0,.7),0 14px 30px rgba(0,0,0,.6)}
.ix .gr{display:grid;gap:3px}
.ix .gr{--tu:clamp(40px,min(8vw,15vh),76px)}@media (orientation:portrait){.ix .gr{--tu:clamp(40px,min(11.5vw,9vh),76px)}}.ix .gr>span{height:var(--tu);min-width:0;padding:0;margin:0}.ix .gr>button{width:var(--tu);height:var(--tu);padding:0;border:0;border-radius:6px;background:linear-gradient(160deg,#4a3a2a,#2a2018);box-shadow:inset 0 0 0 1.5px #6a5034}
.ix .gr>button svg{width:100%;height:100%;transition:transform .22s}
.ix .bo{display:grid;place-items:center;align-content:center;gap:3px;width:58px;height:var(--tu);overflow:visible;text-align:center;line-height:1.15;font:700 11.5px 'Alegreya Sans',sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#d8c8a8}
.ix .bo i{display:block;width:30px;height:30px;border-radius:50%;border:3px solid #0e0c0a}
.ix .so i{background:radial-gradient(circle at 35% 30%,#bfe8ff,#2f7ad0 60%,#0a2a5a);box-shadow:0 0 16px #6ac0ff}
.ix .ci i{background:radial-gradient(circle at 35% 30%,#fff2c0,#6a5a40 60%,#2a1a08)}.ix .ci.on i{background:radial-gradient(circle at 35% 30%,#fffbe0,#ffd060 55%,#c07a10);box-shadow:0 0 22px #ffd060}
.rz.fin .ix{box-shadow:inset 0 0 0 3px #0e0c0a,inset 0 0 60px rgba(120,200,255,.35),0 0 60px rgba(120,200,255,.5)}
/* lettre */
.ex{position:relative;width:100%;padding:clamp(10px,2vh,20px);border-radius:12px;background:repeating-linear-gradient(90deg,rgba(0,0,0,.08) 0 3px,transparent 3px 41px),linear-gradient(180deg,#6a3e1e,#4a2812);box-shadow:inset 0 0 40px rgba(0,0,0,.6),0 14px 30px rgba(0,0,0,.6)}
.ex .pz-le{width:min(100%,calc((90vh - 40px)*1.43));margin:auto;background:none!important;box-shadow:none!important;aspect-ratio:960/672}.ex .pz-le.lt{width:min(100%,calc((90vh - 40px)*.75));aspect-ratio:3/4;grid-template-columns:repeat(3,1fr)!important}.pz-le.lt .pz-mo{background-color:transparent;box-shadow:none;filter:drop-shadow(0 3px 5px rgba(0,0,0,.55))}.pz-le.lt .pz-mo.sel{filter:drop-shadow(0 0 10px #ffd27a) brightness(1.06)}
/* traître */
.tx{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,1.6vw,16px);width:100%}
.tx button{position:relative;display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:center;padding:12px 12px 12px 10px;text-align:left;border:0;border-radius:4px 10px 10px 4px;color:#2e1a08;background:linear-gradient(180deg,#f2dc9e,#e0c27a);box-shadow:inset 6px 0 0 #b88a40,0 6px 14px rgba(0,0,0,.55);transition:transform .15s}
.tx button::before{content:'';position:absolute;right:16px;top:-8px;width:16px;height:26px;border:3px solid #8a8a90;border-radius:8px;border-bottom:0}
.tx em{width:clamp(56px,11vh,78px);height:clamp(56px,11vh,78px);border-radius:6px;background:#2a1a30 50% 12%/150% auto no-repeat;border:3px solid #fff8e0;box-shadow:0 2px 6px rgba(0,0,0,.4);transform:rotate(-3deg)}
.tx b{display:block;font:700 calc(clamp(15px,2.6vh,19px)*var(--tx,1))/1.15 Almendra,Georgia,serif}
.tx small{display:block;margin-top:4px;font:500 italic calc(clamp(12px,2vh,14px)*var(--tx,1))/1.3 'Alegreya Sans',sans-serif;color:#4a2e12}
.tx button.faux{opacity:.5;filter:grayscale(.7)}.tx button.faux::after{content:'ÉCARTÉ';position:absolute;right:10px;bottom:10px;padding:2px 8px;border:3px solid #a8182a;color:#a8182a;font:800 13px 'Alegreya Sans',sans-serif;letter-spacing:.12em;transform:rotate(-12deg)}
.tx button.bon{box-shadow:inset 6px 0 0 #3a8a3a,0 0 0 3px #6ac25a,0 0 30px rgba(120,220,100,.6)}.tx button.bon::after{content:'COUPABLE';position:absolute;right:10px;bottom:10px;padding:2px 8px;border:3px solid #a8182a;color:#a8182a;font:800 15px 'Alegreya Sans',sans-serif;letter-spacing:.12em;transform:rotate(-12deg);background:rgba(255,240,220,.6)}
.rz-cr{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.rz-cr span{padding:4px 12px;border-radius:14px;font:700 calc(13px*var(--tx,1)) 'Alegreya Sans',sans-serif;color:#fbe6b5;background:#7a1820;box-shadow:0 2px 0 #3a0a0c}
@media (orientation:portrait){.tx{grid-template-columns:1fr}}
`;
const style = () => { if (!document.getElementById('pz-css')) el(`<style id="pz-css">${CSS}</style>`, document.head); };
let numero = 0;
const panneau = (titre, aide, o = {}) => { style(); numero++; if (o.lieu === undefined) o.lieu = LIEU[G.scene] ? G.scene : null;
  const w = el(`<div class="jeu pz"><div class="pz-c">${['a', 'b', 'c', 'd'].map(k => `<span class="pz-k ${k}">${COIN}</span>`).join('')}<button class="pz-x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    ${o.lieu ? `<div class="pz-cp" style="background-image:url(i/pz_${o.lieu}.webp)"><span>Paris — ${LIEU[o.lieu]}</span><i>LUTÈCE<b>1889</b>10 c</i></div>` : ''}<header class="pz-h"><div class="pz-r"><b>?</b>${o.ruban || 'Énigme'}</div><h3 class="pz-t"></h3><div class="pz-o"></div></header><p class="pz-q"></p><div class="pz-z"></div><p class="pz-m"></p><div class="pz-pied"><button class="pz-ind"><img src="p/adjoint.webp" alt="">Un indice, Gavroche ?</button><button class="pz-b pz-ok">Continuer</button></div><div class="pz-st">Résolu&nbsp;!<small>BRAVO</small></div></div></div>`, $('#ui'));
  if (o.lieu) w.style.setProperty('--fond', `url(i/pzf_${o.lieu}.webp)`); w.querySelector('.pz-t').textContent = titre; w.querySelector('.pz-q').textContent = aide; w.querySelector('.pz-q').classList.toggle('cit', /^[«"“]/.test(aide)); w.addEventListener('pointerdown', e => e.stopPropagation()); const t0 = performance.now(); for (const ev of ['click', 'pointerup', 'pointerdown', 'touchend']) w.addEventListener(ev, e => { if (e.isTrusted && performance.now() - t0 < 500) { e.stopPropagation(); e.preventDefault(); } }, true);
  const m = w.querySelector('.pz-m'), ind = o.indices || [], bi = w.querySelector('.pz-ind'); let ni = 0; if (!ind.length) bi.remove(); else bi.onclick = () => { sfx('ok'); m.textContent = '« ' + ind[Math.min(ni, ind.length - 1)] + ' »'; m.classList.add('ide'); ni++; if (ni >= ind.length) bi.querySelector('img').nextSibling.textContent = 'Revoir l’indice'; };
  return { w, z: w.querySelector('.pz-z'), msg: (t, ide) => { m.textContent = t; m.classList.toggle('ide', !!ide); if (!ide && t) { w.classList.remove('non'); void w.offsetWidth; w.classList.add('non'); } },
    fin: new Promise(r => { w.querySelector('.pz-x').onclick = () => { sfx('no'); w.remove(); r(false); }; w._ok = () => r(true); }) }; };
// réussite : le tampon « Résolu ! », puis on ferme (ou, si lire, on laisse le temps de lire avant « Continuer »)
const gagne = async (P, t, lire) => { P.msg(t); P.w.classList.remove('non'); sfx('heal'); P.w.classList.add('ok', 'gagne'); if (lire && !window.__fast && !window.__auto) { await sleep(900); P.w.classList.add('lire'); const b = P.w.querySelector('.pz-ok'); await new Promise(r => { b.onclick = () => { sfx('ok'); r(); }; }); } else await sleep(window.__fast ? 50 : 1900); P.w.remove(); P.w._ok(); };
const melange = L => { const a = [...L]; do { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } } while (a.every((v, i) => v === L[i])); return a; };

// 1. la lettre déchirée : douze morceaux, certains à l'envers. Toucher deux morceaux les échange ; toucher deux fois le même le retourne.
const dechire = (k, s) => { const r = (a, b) => a + ((k * 7 + s * 13) % 5) / 4 * (b - a); const h = [], v = []; for (let i = 0; i <= 8; i++) { h.push(`${i * 12.5}% ${r(0, 4) + (i % 2) * 3}%`); } for (let i = 8; i >= 0; i--) v.push(`${i * 12.5}% ${100 - r(0, 4) - ((i + k) % 2) * 3}%`); return `polygon(${h.join(',')},100% 50%,${v.join(',')},0 50%)`; };
const VISAGE = [['Père Miche', 'boulanger'], ['Maître Tocante', 'horloger'], ['Inspecteur Truffe', 'archiviste'], ['Marguerite', 'fermiere'], ['Boulon', 'forgeron'], ['Baron', 'baron']];
export function rosace(auto) { style();
  // trois couronnes de vitraux à faire tourner ; celle du milieu entraîne le cœur. Résolu quand chaque rayon n'a qu'une couleur.
  const C = [['#d8452f', '#7a1408'], ['#f2c040', '#8a5a08'], ['#3f7ae0', '#0e2a6a'], ['#3fb06a', '#0c4a24'], ['#a24ad0', '#3a0c5a'], ['#f08a30', '#7a3008']], N = 6;
  const IND = ['La couronne du milieu entraîne celle du cœur ! Accorde d’abord le cœur avec le milieu… puis le milieu avec le bord.', 'Ne touche plus au bord : fais tourner le milieu jusqu’à ce qu’il soit accordé au bord, puis rattrape le cœur tout seul.'];
  let o = auto ? [0, 0, 0] : [0, 4, 2]; const sol = () => o.every(x => x % N === o[0] % N);
  const arc = (a0, a1, ra, rb) => { const p = (a, r) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`; return `M${p(a0, ra)}A${ra} ${ra} 0 0 1 ${p(a1, ra)}L${p(a1, rb)}A${rb} ${rb} 0 0 0 ${p(a0, rb)}Z`; };
  const RA = [[20, 43], [46, 71], [74, 98]];
  let defs = '<defs><filter id="rzv" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="overlay"/></filter>';
  C.forEach(([c, d], i) => { defs += `<radialGradient id="rzc${i}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".25" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient>`; });
  defs += '<radialGradient id="rzp" r="60%"><stop offset="0" stop-color="#e8d9b8"/><stop offset=".8" stop-color="#a8946e"/><stop offset="1" stop-color="#6a5a40"/></radialGradient><radialGradient id="rzk"><stop offset="0" stop-color="#fff8d8"/><stop offset=".5" stop-color="#f0c050"/><stop offset="1" stop-color="#8a5a10"/></radialGradient></defs>';
  let svg = `<svg viewBox="-112 -112 224 224">${defs}<circle r="111" fill="url(#rzp)" stroke="#3a3020" stroke-width="1.5"/>`;
  for (let k = 0; k < 24; k++) { const a = k / 24 * Math.PI * 2; svg += `<circle cx="${(Math.cos(a) * 105).toFixed(1)}" cy="${(Math.sin(a) * 105).toFixed(1)}" r="4.2" fill="${k % 2 ? '#3f7ae0' : '#d8452f'}" stroke="#2a2418" stroke-width="1.6" filter="url(#rzv)"/>`; }
  svg += '<circle r="100" fill="#120c14"/>';
  RA.forEach(([ra, rb], k) => { svg += `<g class="an" data-k="${k}">`; for (let i = 0; i < N; i++) { const a0 = -Math.PI / 2 + (i - .5) * 2 * Math.PI / N, a1 = a0 + 2 * Math.PI / N; svg += `<path d="${arc(a0 + .015, a1 - .015, rb, ra)}" fill="url(#rzc${i})" filter="url(#rzv)"/>`;
      const am = (a0 + a1) / 2, rm = (ra + rb) / 2; svg += `<path d="M${(Math.cos(am) * ra).toFixed(1)} ${(Math.sin(am) * ra).toFixed(1)}L${(Math.cos(am) * rb).toFixed(1)} ${(Math.sin(am) * rb).toFixed(1)}" stroke="#1a1418" stroke-width="1.2" opacity=".7"/><circle cx="${(Math.cos(am) * rm).toFixed(1)}" cy="${(Math.sin(am) * rm).toFixed(1)}" r="${((rb - ra) * .2).toFixed(1)}" fill="#fff" opacity=".22"/>`;
      svg += `<path d="M${(Math.cos(a0) * ra).toFixed(1)} ${(Math.sin(a0) * ra).toFixed(1)}L${(Math.cos(a0) * rb).toFixed(1)} ${(Math.sin(a0) * rb).toFixed(1)}" stroke="#16101a" stroke-width="3.4" stroke-linecap="round"/>`; }
    svg += `<circle r="${ra}" fill="none" stroke="#16101a" stroke-width="3.2"/><circle r="${rb}" fill="none" stroke="#16101a" stroke-width="3.2"/></g>`; });
  svg += `<circle class="seam" data-s="0" r="44.5" fill="none" stroke="#fff3c0" stroke-width="2.4" filter="drop-shadow(0 0 3px #ffd27a)"/><circle class="seam" data-s="1" r="72.5" fill="none" stroke="#fff3c0" stroke-width="2.4"/>`;
  svg += `<circle r="18" fill="url(#rzk)" stroke="#3a2410" stroke-width="2.5"/><path d="M0 -11 L3 -3 11 0 3 3 0 11 -3 3 -11 0 -3 -3Z" fill="#7a4a18"/><circle r="100" fill="none" stroke="#2a2418" stroke-width="3"/></svg>`;
  const bouton = (k, nom) => { const r = RA[k]; return `<button data-k="${k}" aria-label="Faire tourner : ${nom}"><svg viewBox="-34 -34 68 68"><circle r="32" fill="url(#rzb)" stroke="#2a1606" stroke-width="2.5"/><circle r="${8 + k * 7}" fill="none" stroke="#fff3c0" stroke-width="${k === 1 ? 7 : 6}" opacity=".95"/>${k === 1 ? '<circle r="8" fill="none" stroke="#fff3c0" stroke-width="3" stroke-dasharray="3 3" opacity=".8"/>' : ''}<path d="M18 -24 a28 28 0 0 1 10 14 l4 -6 m-4 6 l-7 -2" fill="none" stroke="#2a1606" stroke-width="3" stroke-linecap="round"/><defs><radialGradient id="rzb" cx="35%" cy="30%"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#c58e34"/><stop offset="1" stop-color="#6a3a10"/></radialGradient></defs></svg>${nom}</button>`; };
  const w = el(`<div class="jeu rz"><div class="rz-f"></div><div class="rz-rai"></div><button class="rz-x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    <div class="rz-in"><div class="rz-ro"><div class="rz-ha"></div>${svg}</div>
      <div class="rz-co"><div class="rz-ti"><small>Notre-Dame · la grande rosace</small><h3>Les anneaux de la rosace</h3></div>
        <div class="rz-ok">La rosace s’illumine !</div><p class="rz-q">Fais tourner les couronnes de vitraux. La rosace ne s’allumera que lorsque chacun des six rayons portera une seule couleur, du cœur jusqu’au bord.</p>
        <div class="rz-bt">${bouton(0, 'Cœur')}${bouton(1, 'Milieu')}${bouton(2, 'Bord')}</div><p class="rz-m"></p>
        <div class="rz-pi"><button class="rz-ind"><img src="p/adjoint.webp" alt="">Un indice, Gavroche ?</button><button class="rz-aide">Consigne</button></div></div></div></div>`, $('#ui'));
  w.addEventListener('pointerdown', e => e.stopPropagation());
  const G_ = [...w.querySelectorAll('g.an')], SE = [...w.querySelectorAll('.seam')], M = w.querySelector('.rz-m'), deg = o.map(x => x * 60); let ni = 0, fini = false, res;
  const rend = () => { G_.forEach((g, k) => { g.style.transform = `rotate(${deg[k]}deg)`; }); SE[0].classList.toggle('on', o[0] % N === o[1] % N); SE[1].classList.toggle('on', o[1] % N === o[2] % N); };
  const tourne = k => { if (fini) return; for (const j of (k === 1 ? [1, 0] : [k])) { o[j] = (o[j] + 1) % N; deg[j] += 60; } sfx('move'); M.textContent = ''; rend();
    if (sol()) { fini = true; setTimeout(async () => { sfx('heal'); w.classList.add('fin'); await sleep(window.__fast ? 50 : 2800); w.remove(); res(true); }, 650); } };
  w.querySelectorAll('.rz-bt button').forEach(b => b.onclick = () => tourne(+b.dataset.k)); G_.forEach(g => g.addEventListener('click', () => tourne(+g.dataset.k)));
  w.querySelector('.rz-ind').onclick = () => { sfx('ok'); M.textContent = '« ' + IND[Math.min(ni, IND.length - 1)] + ' »'; ni++; };
  w.querySelector('.rz-aide').onclick = () => { sfx('move'); w.querySelector('.rz-q').classList.toggle('cache'); };
  rend(); cale(w); return new Promise(r => { res = r; w.querySelector('.rz-x').onclick = () => { sfx('no'); w.remove(); r(false); }; if (auto) setTimeout(() => { fini = true; w.remove(); r(true); }, 50); });
}
export const suite = (titre, aide, pions, bonne, auto) => rosace(auto);

// 5. le mécanisme du Moulin Rose : trois leviers, chacun tourne les ailes et le verrou à sa façon.
//    Il faut l'aile dorée tout en haut ET le verrou ouvert pour que la tranche de clé tombe.
const LANT = `<svg viewBox="0 0 100 170"><path d="M50 2v14" stroke="#2a2420" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="none" stroke="#2a2420" stroke-width="3"/><path d="M28 30 L50 16 L72 30Z" fill="#2c2a2e" stroke="#151316" stroke-width="2"/><rect x="24" y="30" width="52" height="6" fill="#3a3640"/>
  <path class="ve" d="M28 36 L72 36 L66 118 L34 118Z" fill="#26303a"/><g class="fl"><ellipse cx="50" cy="84" rx="20" ry="30" fill="#ffd27a" opacity=".55"/><path d="M50 62 C60 78 60 92 50 100 C40 92 40 78 50 62Z" fill="#fff3c0"/><path d="M50 72 C55 82 55 90 50 96 C45 90 45 82 50 72Z" fill="#ff9a2a"/></g>
  <path d="M28 36 L72 36 L66 118 L34 118Z M50 36 V118 M30 64 H70 M32 92 H68" fill="none" stroke="#151316" stroke-width="3.5"/><path d="M30 118 H70 L64 130 H36Z" fill="#2c2a2e" stroke="#151316" stroke-width="2"/><path d="M50 130 V164 M40 164 H60" stroke="#2a2420" stroke-width="5" stroke-linecap="round"/></svg>`;
const VOLANT = c => `<svg viewBox="-55 -55 110 110"><circle r="46" fill="none" stroke="#2a1606" stroke-width="13"/><circle r="46" fill="none" stroke="${c}" stroke-width="9"/>${[0, 60, 120, 180, 240, 300].map(a => `<path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 44).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 44).toFixed(1)}" stroke="#2a1606" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 43).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 43).toFixed(1)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle r="14" fill="#c99a48" stroke="#2a1606" stroke-width="3"/><circle r="5" fill="#4a2a0c"/><circle cx="0" cy="-46" r="7" fill="#fff6d8" stroke="#2a1606" stroke-width="2.5"/></svg>`;
const T_ = { I: 5, L: 3, T: 7 }; // ouvertures : 1 haut, 2 droite, 4 bas, 8 gauche
const tourneB = (m, r) => { for (let i = 0; i < r; i++) m = ((m << 1) | (m >> 3)) & 15; return m; };
const TUYAU = m => `<svg viewBox="0 0 60 60">${[[1, 'M30 30V0'], [2, 'M30 30H60'], [4, 'M30 30V60'], [8, 'M30 30H0']].filter(([b]) => m & b).map(([, d]) => `<path d="${d}" stroke="#2a1606" stroke-width="16" stroke-linecap="butt"/><path class="cu" d="${d}" stroke="#c87a3a" stroke-width="10"/><path d="${d}" stroke="#ffd0a0" stroke-width="2.5" opacity=".6" transform="translate(-1.5 -1.5)"/>`).join('')}<circle cx="30" cy="30" r="9" fill="#a8582a" stroke="#2a1606" stroke-width="3"/></svg>`;

// ---------------------------------------------------------------- coque commune : l'énigme en plein écran (décor flou, visuel à gauche, commandes à droite)
// tout tient à l'écran sur chaque téléphone : la colonne ou le visuel trop hauts sont réduits d'autant (recalculé quand un message s'ajoute ou que l'écran change)
const cale = w => { if (typeof ResizeObserver === 'undefined') return; let att = false; const co = w.querySelector('.rz-co'), f = () => { att = false; if (!w.isConnected) return ob.disconnect(); if (innerHeight > innerWidth) return; const H = w.clientHeight - 16; for (const d of [co, w.querySelector('.rz-vi')?.firstElementChild]) { if (!d) continue; d.style.zoom = 1; const h = d.getBoundingClientRect().height, z = h > H ? Math.max(.6, H / h) : 1; d.style.zoom = z; } }, ob = new ResizeObserver(() => { if (!att) { att = true; requestAnimationFrame(f); } }); ob.observe(co); ob.observe(w); };
const plein = o => { style(); const w = el(`<div class="jeu rz ${o.cls || ''}"><div class="rz-f" style="background-image:url(${o.img || `i/pzf_${o.fond}.webp`})"></div><div class="rz-rai"></div><button class="rz-x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
  <div class="rz-in"><div class="rz-vi"></div><div class="rz-co"><div class="rz-ti"><small></small><h3></h3></div><div class="rz-ok"></div><p class="rz-q"></p><div class="rz-ct"><button class="rz-gb rz-go">Continuer</button></div><p class="rz-m"></p>
  <div class="rz-pi">${o.indices?.length ? '<button class="rz-ind"><img src="p/adjoint.webp" alt="">Un indice, Gavroche ?</button>' : ''}<button class="rz-aide">Consigne</button></div></div></div></div>`, $('#ui'));
  w.querySelector('.rz-ti small').textContent = o.lieu; w.querySelector('.rz-ti h3').textContent = o.titre; w.querySelector('.rz-q').textContent = o.q; w.querySelector('.rz-ok').textContent = o.ok; w.addEventListener('pointerdown', e => e.stopPropagation());
  const M = w.querySelector('.rz-m'), ct = w.querySelector('.rz-ct'), go = w.querySelector('.rz-go'); let ni = 0, res, fini = false;
  w.querySelector('.rz-ind')?.addEventListener('click', () => { sfx('ok'); M.textContent = '« ' + o.indices[Math.min(ni, o.indices.length - 1)] + ' »'; ni++; });
  w.querySelector('.rz-aide').onclick = () => { sfx('move'); w.querySelector('.rz-q').classList.toggle('cache'); };
  const fin = new Promise(r => { res = r; w.querySelector('.rz-x').onclick = () => { sfx('no'); w.remove(); r(false); }; });
  cale(w); return { w, vi: w.querySelector('.rz-vi'), ct, fin, get fini() { return fini; },
    add: h => { const e = el(h, ct); ct.insertBefore(e, go); return e; },
    msg: (t, non) => { M.textContent = t; if (non) sfx('no'); },
    gagne: async (lire, attente = 2600) => { if (fini) return; fini = true; sfx('heal'); w.classList.add('fin'); if (window.__fast || window.__auto) { w.remove(); return res(true); }
      if (lire) { await sleep(1200); w.classList.add('lire'); await new Promise(r => { go.onclick = () => { sfx('ok'); r(); }; }); } else await sleep(attente); w.remove(); res(true); },
    auto: () => { fini = true; w.remove(); res(true); } }; };

// 1. la lettre déchirée, sur le bureau de Tesla
export function lettre(lignes, auto) {
  const P = plein({ fond: 'labo', lieu: 'Montmartre · la chambre de Tesla', titre: 'La lettre déchirée', ok: 'La lettre est reconstituée !', q: 'Douze morceaux, dont certains à l’envers. Touche deux morceaux pour les échanger ; touche deux fois le même pour le retourner.', indices: ['Commence par les coins : ce sont eux que le feu a le plus noircis. La signature « N.T. » est en bas, à droite.', 'Les mots se suivent de gauche à droite, ligne après ligne. Un morceau à l’envers a son écriture tête en bas.'] });
  const img = 'i/lettre_tesla.webp'; // la lettre à moitié brûlée, découpée en 12 morceaux (3 × 4)
  const g = el('<div class="ex"><div class="pz-le lt"></div></div>', P.vi).firstChild, N = 12; let ordre = melange([...Array(N).keys()]), ret = [...Array(N)].map(() => Math.random() < .4), sel = -1;
  const fini = () => ordre.every((v, j) => v === j) && ret.every(r => !r);
  const rend = () => { g.innerHTML = ''; ordre.forEach((k, i) => { const b = el(`<button class="pz-mo${sel === i ? ' sel' : ''}${ret[k] ? ' ret' : ''}"></button>`, g); b.style.backgroundImage = `url(${img})`; b.style.backgroundSize = '300% 400%'; b.style.backgroundPosition = `${(k % 3) * 50}% ${Math.floor(k / 3) * 100 / 3}%`; b.style.clipPath = dechire(k, i);
    b.onclick = () => { if (P.fini) return; if (sel < 0) { sel = i; sfx('move'); } else if (sel === i) { ret[k] = !ret[k]; sel = -1; sfx('swing'); } else { [ordre[sel], ordre[i]] = [ordre[i], ordre[sel]]; sel = -1; sfx('ok'); } rend(); if (fini()) { g.classList.add('ok'); P.w.classList.add('ok'); P.msg('Prends le temps de la lire…'); P.gagne(true); } }; }); };
  rend(); if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 1 bis. le dernier chapitre de Balzac : remettre ses quatre feuillets dans l'ordre du récit
const FZCSS = `.fz{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(100%,calc((88vh - 40px)*1.5));margin:auto;padding:6px}
.fz-k{position:relative;padding:0;border:0;background:none;aspect-ratio:720/465;transition:transform .2s,filter .2s;filter:drop-shadow(0 5px 8px rgba(0,0,0,.55))}
.fz-k img{width:100%;height:100%;display:block;pointer-events:none}
.fz-k:nth-child(1){transform:rotate(-1.6deg)}.fz-k:nth-child(2){transform:rotate(1.2deg)}.fz-k:nth-child(3){transform:rotate(.8deg)}.fz-k:nth-child(4){transform:rotate(-1deg)}
.fz-k.sel{transform:translateY(-6px) scale(1.04)!important;filter:drop-shadow(0 0 12px #ffd27a) brightness(1.05)}
.fz-k b{position:absolute;z-index:2;text-align:center;font-size:16px!important;left:-6px;top:-8px;width:30px;height:30px;border-radius:50%;background:radial-gradient(#f6dc8c,#b8862e);color:#3a2408;font-weight:700;line-height:30px;font-family:Almendra,Georgia,serif;box-shadow:0 2px 5px rgba(0,0,0,.5)}
.fz.ok .fz-k{transform:none!important;filter:drop-shadow(0 0 10px rgba(255,214,120,.7))}
@media (max-width:620px){.fz{grid-template-columns:1fr;width:min(100%,calc((60vh - 40px)*.62*1.55))}}`;
export function feuilletsBalzac(auto) {
  if (!document.getElementById('fzcss')) { const st = document.createElement('style'); st.id = 'fzcss'; st.textContent = FZCSS; document.head.append(st); }
  const P = plein({ img: 'v/lachaise.webp', lieu: 'Le Père-Lachaise · le caveau de Balzac', titre: 'Le dernier chapitre', ok: 'Le chapitre est dans l’ordre !', q: 'Le vent a mélangé les quatre feuillets. Touche deux feuillets pour les échanger, jusqu’à ce que le récit se lise du premier au dernier.', indices: ['Un récit commence souvent par le moment de la journée : le soir qui tombe.', 'Le jeune homme monte d’abord la colline, puis il regarde la ville… et seulement alors il lance son défi.'] });
  const g = el('<div class="ex"><div class="fz"></div></div>', P.vi).firstChild; let ordre = melange([0, 1, 2, 3]); while (ordre.every((v, j) => v === j)) ordre = melange([0, 1, 2, 3]); let sel = -1;
  const rend = () => { g.innerHTML = ''; ordre.forEach((k, i) => { const b = el(`<button class="fz-k${sel === i ? ' sel' : ''}"><img src="i/feuillet_${k + 1}.webp" alt=""><b>${i + 1}</b></button>`, g);
    b.onclick = () => { if (P.fini) return; if (sel < 0) { sel = i; sfx('move'); } else if (sel === i) { sel = -1; sfx('move'); } else { [ordre[sel], ordre[i]] = [ordre[i], ordre[sel]]; sel = -1; sfx('swing'); } rend();
      if (ordre.every((v, j) => v === j)) { g.classList.add('ok'); P.w.classList.add('ok'); P.msg('Relis le chapitre en entier…'); P.gagne(true); } }; }); };
  rend(); if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 2. le dossier des suspects : chaque fiche « Nom|note » ; trois erreurs et le dossier se referme
export function enigme(titre, question, choix, bon, indice, auto, o = {}) {
  const P = plein({ fond: o.fond || 'boutique', lieu: o.lieu || 'Le dossier de l’enquête', titre, ok: o.bravo || 'Bonne réponse !', q: question, indices: o.indices || (indice ? [indice] : []) }); let err = 0;
  if (o.criteres) P.add(`<div class="rz-cr">${o.criteres.map(c => `<span>${c}</span>`).join('')}</div>`);
  const g = el('<div class="tx"></div>', P.vi);
  choix.forEach((t, i) => { const [nom, note] = t.split('|'), v = VISAGE.find(([n]) => nom.includes(n)), b = el(`<button>${v ? `<em style="background-image:url(p/${v[1]}.webp)"></em>` : '<span></span>'}<span><b></b>${note ? '<small></small>' : ''}</span></button>`, g); b.querySelector('b').textContent = nom; if (note) b.querySelector('small').textContent = note;
    b.onclick = () => { if (P.fini) return; if (i === bon) { b.classList.add('bon'); P.gagne(false, 2400); } else { b.disabled = true; b.classList.add('faux'); err++; if (o.max && err >= o.max) { P.msg('Trop d’erreurs… Relis bien les indices, et recommence.', true); setTimeout(() => P.w.querySelector('.rz-x').onclick(), 2000); return; } P.msg(o.max ? `Ce n’est pas lui… (${o.max - err} essai${o.max - err > 1 ? 's' : ''} restant${o.max - err > 1 ? 's' : ''})` : 'Ce n’est pas ça…', true); } }; });
  if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 3. le cryptex de la verrière
export function cryptex(titre, question, mot, indices, auto, o = {}) {
  const P = plein({ fond: o.fond || 'louvre', lieu: o.lieu || 'Le Louvre · au pied de la statue', titre, ok: 'Le cryptex s’ouvre !', q: 'Compose le mot qui répond à l’énigme gravée, puis ouvre le cryptex.', indices }), A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', n = mot.length, v = [...Array(n)].map(() => Math.random() * 26 | 0);
  const w = el(`<div class="cx"><div class="co"><div class="bo g"></div>${[...Array(n)].map(() => '<div class="an"><button aria-label="Lettre précédente">▲</button><b></b><button aria-label="Lettre suivante">▼</button></div>').join('')}<div class="bo d"></div><div class="pa">Morceau de clé</div></div><div class="gv"></div></div>`, P.vi); w.querySelector('.gv').textContent = question;
  const R = [...w.querySelectorAll('.an')], rend = () => R.forEach((r, i) => { r.querySelector('b').textContent = A[v[i]]; });
  R.forEach((r, i) => { const [h, , b] = r.children, tourne = d => { if (P.fini) return; v[i] = (v[i] + d + 26) % 26; sfx('move'); rend(); const l = r.querySelector('b'); l.classList.remove('tic'); void l.offsetWidth; l.classList.add('tic'); }; h.onclick = () => tourne(-1); b.onclick = () => tourne(1); });
  P.add('<button class="rz-gb">Ouvrir le cryptex</button>').onclick = () => { if (v.map(k => A[k]).join('') === mot) P.gagne(false, 3200); else P.msg('Le cryptex reste fermé…', true); };
  rend(); if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 4. le mécanisme du Moulin Rose : trois leviers bougent les ailes et le verrou
const LEVIER = c => `<svg viewBox="0 0 60 90"><rect x="14" y="62" width="32" height="22" rx="4" fill="#5a3a1a" stroke="#1a0e06" stroke-width="2.5"/><g class="ba"><path d="M30 70 L30 14" stroke="#1a0e06" stroke-width="9" stroke-linecap="round"/><path d="M30 70 L30 14" stroke="#c99a48" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="12" r="10" fill="${c}" stroke="#1a0e06" stroke-width="2.5"/><circle cx="27" cy="9" r="3" fill="#fff" opacity=".5"/></g><circle cx="30" cy="70" r="6" fill="#c99a48" stroke="#1a0e06" stroke-width="2"/></svg>`;
export function moulin(auto) {
  const P = plein({ fond: 'pigalle', lieu: 'Pigalle · le Moulin Rose', titre: 'Le mécanisme du moulin', ok: 'La tranche de clé tombe !', q: 'La tranche de clé est accrochée à l’aile dorée. Elle ne tombera que si l’aile dorée est tout en haut ET que le verrou est ouvert. Chaque levier bouge les deux à sa façon.', indices: ['Le verrou a trois positions, les ailes quatre. Compte ce que fait chaque levier.', 'Regarde ce que fait le levier rouge si tu le tires plusieurs fois de suite… Trois tirages suffisent.'] });
  const aile = (rot, or) => `<g transform="rotate(${rot})"><path d="M-3 -8 L-3 -86 L3 -86 L3 -8Z" fill="#5a2a14"/><rect x="-18" y="-86" width="15" height="68" fill="${or ? '#f2c24a' : '#f1e4cc'}" stroke="#5a1410" stroke-width="2.5"/>${[-74, -60, -46, -32].map(y => `<path d="M-18 ${y}h15" stroke="#8a3a20" stroke-width="1.4"/>`).join('')}${or ? '<g transform="translate(-10.5 -52) rotate(90)"><circle r="4" fill="none" stroke="#7a3a10" stroke-width="2"/><path d="M4 0h10M10 0v4" stroke="#7a3a10" stroke-width="2"/></g>' : ''}</g>`;
  const w = el(`<div class="mx"><svg viewBox="-100 -100 200 200"><image href="i/pz_moulin.webp" x="-100" y="-100" width="200" height="200"/><g transform="translate(0 -27.3) scale(.8)"><g class="ai">${aile(0, true)}${aile(90)}${aile(180)}${aile(270)}</g><circle r="8" fill="#d8a248" stroke="#5a1410" stroke-width="2.5"/></g><path d="M0 -91 L-7 -100 L7 -100Z" fill="#7aff9a" stroke="#1a4a24" stroke-width="1"/></svg><svg class="ke" viewBox="0 0 46 24"><circle cx="9" cy="12" r="7" fill="none" stroke="#f2c24a" stroke-width="4"/><path d="M16 12h26M34 12v7M40 12v5" stroke="#f2c24a" stroke-width="4" stroke-linecap="round"/></svg><div class="ve">Verrou <i></i><i></i><i></i><span></span></div></div>`, P.vi);
  const L = P.add(`<div class="lv3"><button>${LEVIER('#d0402e')}Rouge<small>ailes ¼ de tour<br>verrou +1</small></button><button>${LEVIER('#3a9a4a')}Vert<small>ailes ½ tour</small></button><button>${LEVIER('#2f6ad0')}Bleu<small>ailes ¼ à l’envers<br>verrou +2</small></button></div>`);
  let ai = 1, vr = 0, deg = ai * 90; const AI = w.querySelector('.ai'), VE = [...w.querySelectorAll('.ve i')], VS = w.querySelector('.ve span');
  const rend = () => { AI.style.transformOrigin = '0 0'; AI.style.transform = `rotate(${deg}deg)`; VE.forEach((x, i) => x.classList.toggle('on', i === vr)); VS.textContent = vr === 0 ? 'ouvert' : 'fermé'; }; rend();
  [...L.children].forEach((b, k) => b.onclick = () => { if (P.fini) return; b.classList.add('tire'); setTimeout(() => b.classList.remove('tire'), 300); if (k === 0) { ai = (ai + 1) % 4; deg += 90; vr = (vr + 1) % 3; } else if (k === 1) { ai = (ai + 2) % 4; deg += 180; } else { ai = (ai + 3) % 4; deg -= 90; vr = (vr + 2) % 3; } sfx('move'); rend(); if (ai === 0 && vr === 0) setTimeout(() => P.gagne(false, 2800), 700); });
  if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 5. les cinq lanternes autour de la grille des catacombes
const GRILLE = `<svg viewBox="0 0 100 140" preserveAspectRatio="none">${[...Array(9)].map((_, i) => `<path d="M${6 + i * 11} 0V140" stroke="#1a1614" stroke-width="5"/><path d="M${6 + i * 11} 0V140" stroke="#5a5448" stroke-width="2"/><path d="M${6 + i * 11} -2 l-4 8 h8z" fill="#3a3630"/>`).join('')}${[20, 70, 120].map(y => `<path d="M0 ${y}H100" stroke="#1a1614" stroke-width="6"/><path d="M0 ${y}H100" stroke="#5a5448" stroke-width="2.5"/>`).join('')}<circle cx="50" cy="70" r="9" fill="#3a3630" stroke="#1a1614" stroke-width="3"/><path d="M50 66v10" stroke="#0a0806" stroke-width="3"/></svg>`;
export function lanternes(auto) {
  const P = plein({ fond: 'cata', lieu: 'Les catacombes · la grille', titre: 'Les cinq lanternes', ok: 'La grille s’ouvre !', q: 'Les cinq lanternes forment un cercle autour de la grille : chacune touchée change aussi ses deux voisines, et la première est voisine de la dernière. Allume-les toutes.', indices: ['Chaque lanterne n’a besoin d’être touchée qu’une fois au plus : deux fois, c’est comme rien.', 'Il faut toucher trois lanternes, et l’ordre n’a aucune importance.'] });
  const L0 = [1, 0, 0, 1, 0], L = [...L0], POS = [[9, 50], [17, 12], [50, -6], [83, 12], [91, 50]];
  const w = el(`<div class="lx"><div class="ar"><div class="gr">${GRILLE}</div></div>${POS.map(([x, y]) => `<button class="lnt" style="left:${x}%;top:${y}%">${LANT}</button>`).join('')}</div>`, P.vi), B_ = [...w.querySelectorAll('.lnt')];
  const rend = () => B_.forEach((b, i) => { b.classList.toggle('on', !!L[i]); b.querySelector('.ve').setAttribute('fill', L[i] ? '#ffcf70' : '#26303a'); });
  B_.forEach((b, i) => b.onclick = () => { if (P.fini) return; for (const j of [i - 1, i, i + 1]) L[(j + 5) % 5] ^= 1; sfx(L[i] ? 'ok' : 'move'); rend(); if (L.every(Boolean)) { sfx('door'); P.gagne(false, 3000); } });
  P.add('<button class="rz-gb sec">Tout remettre comme avant</button>').onclick = () => { if (P.fini) return; L0.forEach((v, i) => { L[i] = v; }); sfx('move'); rend(); };
  rend(); if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 6. les vannes de l'usine : le code se déduit de la note de Tesla à la craie
export function vannes(code, auto) {
  const P = plein({ fond: 'repaire', lieu: 'L’usine à gaz · la chaise de Tesla', titre: 'Les trois vannes', ok: 'Clac ! Le mécanisme se débloque.', q: 'Règle chaque vanne de 1 à 4 en la touchant, puis tire le levier. Tesla a laissé la combinaison à la craie… sous forme d’énigme.', indices: ['Commence par la deuxième ligne : le rouge et le bleu sont séparés de deux crans.', 'Si le bleu était sur 2, le rouge serait sur 4… et le vert sur 6. Impossible !'] }), C = ['#c43a30', '#2f6aa8', '#3a8a4a'], V = [1, 1, 1]; let essais = 0;
  const w = el(`<div class="vx"><div class="tb">« Le vert est la somme du rouge et du bleu.<br>Le rouge dépasse le bleu de deux crans.<br>Aucune vanne n’est sur le même chiffre. — N.T. »</div><div class="tu"></div><div class="va"></div></div>`, P.vi), tu = w.querySelector('.tu');
  const rend = () => { tu.innerHTML = ''; V.forEach((v, i) => { const b = el(`<button class="vb">${VOLANT(C[i])}<b>${v}</b></button>`, tu); b.querySelector('svg').style.transform = `rotate(${(v - 1) * 90}deg)`; b.onclick = () => { if (P.fini) return; V[i] = V[i] % 4 + 1; sfx('move'); b.querySelector('svg').style.transform = `rotate(${(V[i] - 1) * 90 + (V[i] === 1 ? 360 : 0)}deg)`; b.querySelector('b').textContent = V[i]; }; }); };
  P.add('<button class="rz-gb">Tirer le levier</button>').onclick = () => { if (P.fini) return; if (V.every((x, j) => x === code[j])) return P.gagne(false, 2600); essais++; w.classList.remove('fum'); void w.offsetWidth; w.classList.add('fum'); if (essais >= 3) { essais = 0; V.fill(1); rend(); P.msg('Pfffsh ! Trop de vapeur : les vannes reviennent à 1. Relis bien la note.', true); } else P.msg(`Un jet de vapeur ! Ce n’est pas la bonne combinaison. (${3 - essais} essai${3 - essais > 1 ? 's' : ''} avant la remise à zéro)`, true); };
  rend(); if (auto) setTimeout(P.auto, 50); return P.fin;
}

// 7. le circuit du Grand Phare : faire pivoter les tuyaux pour amener le courant aux deux lignes de Paris
export function circuit(auto) {
  const P = plein({ fond: 'tour', lieu: 'La tour Eiffel · le Grand Phare', titre: 'Le circuit du Grand Phare', ok: 'Le courant jaillit dans tout Paris !', q: 'Touche les tuyaux de cuivre pour les faire pivoter. Le courant doit partir de la bobine (à gauche) et rejoindre les deux lignes de Paris (à droite).', indices: ['Depuis la bobine, le courant doit se partager en deux : cherche la pièce en T.', 'Une branche monte vers la ligne du haut, l’autre descend puis file tout droit vers celle du bas.'] });
  const W = 5, H = 4, SOL = [['_', 'L6', 'I10', 'I10', 'I10'], ['I10', 'T13', 'L3', 'L12', 'I5'], ['L9', 'I5', 'I5', 'T7', 'L12'], ['L3', 'L3', 'I10', 'I10', 'I10']];
  const base = [], rot = []; SOL.forEach(row => row.forEach(c => { const t = c === '_' ? 'L' : c[0], m = c === '_' ? 3 : +c.slice(1); base.push(T_[t]); let r = 0; while (tourneB(T_[t], r) !== m && r < 4) r++; rot.push(r); }));
  const cur = rot.map(r => (r + 1 + (Math.random() * 3 | 0)) % 4), m = i => tourneB(base[i], cur[i]);
  const gr = el(`<div class="ix"><div class="gr" style="grid-template-columns:auto repeat(${W},auto) auto"></div></div>`, P.vi).firstChild;
  const flux = () => { const vu = new Set(), f = [[0, 1, 8]]; while (f.length) { const [x, y, d] = f.pop(); if (x < 0 || y < 0 || x >= W || y >= H) continue; const i = y * W + x; if (!(m(i) & d) || vu.has(i)) continue; vu.add(i); const k = m(i); if (k & 1) f.push([x, y - 1, 4]); if (k & 2) f.push([x + 1, y, 8]); if (k & 4) f.push([x, y + 1, 1]); if (k & 8) f.push([x - 1, y, 2]); } return vu; };
  const rend = () => { const vu = flux(); gr.innerHTML = ''; base.forEach((b, i) => { const x = i % W, y = i / W | 0; if (x === 0) el(y === 1 ? '<span class="bo so"><i></i>Bobine</span>' : '<span></span>', gr); const t = el(`<button>${TUYAU(b)}</button>`, gr); t.querySelector('svg').style.transform = `rotate(${cur[i] * 90}deg)`; if (vu.has(i)) t.querySelectorAll('.cu').forEach(p => p.setAttribute('stroke', '#7ad0ff')); t.onclick = () => { if (P.fini) return; cur[i] = (cur[i] + 1) % 4; sfx('move'); rend(); }; if (x === W - 1) el(y === 0 ? '<span class="bo ci"><i></i>Rive droite</span>' : y === H - 1 ? '<span class="bo ci"><i></i>Rive gauche</span>' : '<span></span>', gr); });
    const CI = [...gr.querySelectorAll('.ci')], a = vu.has(W - 1) && (m(W - 1) & 2), z = vu.has(H * W - 1) && (m(H * W - 1) & 2); CI[0].classList.toggle('on', !!a); CI[1].classList.toggle('on', !!z); if (a && z) P.gagne(false, 2600); };
  rend(); if (auto) setTimeout(P.auto, 50); return P.fin;
}
