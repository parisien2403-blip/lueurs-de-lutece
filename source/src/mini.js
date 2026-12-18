// Les mini-jeux de l'enquête, façon carnet d'énigmes : une page de parchemin bordée de laiton, un ruban « Énigme »,
// un tampon « Résolu ! » à la fin. Chacun renvoie true (réussi) ou false (abandonné).
import { $, el, sleep } from './ui.js'; import { sfx } from './audio.js'; import { G } from './data.js';
const LIEU = { louvre: 'Le Louvre', boutique: 'Antiquités de la Comtesse', labo: 'La chambre de Tesla', nef: 'Notre-Dame', pigalle: 'Le Moulin Rouge', cata: 'Les Catacombes', repaire: 'L’usine à gaz', tour: 'La tour Eiffel' };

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
@media (orientation:portrait){.rz-in{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;align-content:center}.rz-ro{width:min(92vw,56vh)}.rz-co{width:min(420px,92vw)}.rz-ti{grid-row:1}}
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
export function lettre(lignes, auto) {
  const P = panneau('La lettre déchirée', 'Douze morceaux, dont certains à l’envers. Touche deux morceaux pour les échanger ; touche deux fois le même pour le retourner.', { ruban: 'Indice', indices: ['Commence par les coins : le haut de la lettre a des lignes de cahier, le bas est taché de suie.', 'Les mots doivent se suivre de gauche à droite, ligne après ligne. Un morceau à l’envers a son écriture tête en bas.'] });
  const c = document.createElement('canvas'), W = 960, H = 672; c.width = W; c.height = H; const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#f7ead0'); gr.addColorStop(1, '#ead6a8'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${120 + Math.random() * 60},${80 + Math.random() * 40},30,${Math.random() * .05})`; x.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 6, 2 + Math.random() * 6); }
  const br = x.createRadialGradient(W * .8, H * .9, 10, W * .8, H * .9, 300); br.addColorStop(0, 'rgba(40,20,10,.45)'); br.addColorStop(1, 'rgba(90,40,10,0)'); x.fillStyle = br; x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(120,80,30,.22)'; x.lineWidth = 1.5; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(30, 98 + i * 66); x.lineTo(W - 30, 98 + i * 66); x.stroke(); }
  x.fillStyle = '#2a2040'; x.font = 'italic 40px Georgia'; lignes.forEach((l, i) => x.fillText(l, 52, 94 + i * 74)); const img = c.toDataURL('image/jpeg', .9);
  const g = el('<div class="pz-le"></div>', P.z), N = 12; let ordre = melange([...Array(N).keys()]), ret = [...Array(N)].map(() => Math.random() < .4), sel = -1; if (auto) { ordre = [...Array(N).keys()]; ret = ret.map(() => false); }
  const fini = () => ordre.every((v, j) => v === j) && ret.every(r => !r);
  const rend = () => { g.innerHTML = ''; ordre.forEach((k, i) => { const b = el(`<button class="pz-mo${sel === i ? ' sel' : ''}${ret[k] ? ' ret' : ''}"></button>`, g); b.style.backgroundImage = `url(${img})`; b.style.backgroundSize = '400% 300%'; b.style.backgroundPosition = `${(k % 4) * 100 / 3}% ${Math.floor(k / 4) * 50}%`; b.style.clipPath = dechire(k, i);
    b.onclick = () => { if (sel < 0) { sel = i; sfx('move'); } else if (sel === i) { ret[k] = !ret[k]; sel = -1; sfx('swing'); } else { [ordre[sel], ordre[i]] = [ordre[i], ordre[sel]]; sel = -1; sfx('ok'); } rend(); if (fini()) { g.style.pointerEvents = 'none'; gagne(P, 'La lettre est reconstituée. Prends le temps de la lire…', true); } }; }); };
  rend(); if (auto) setTimeout(() => gagne(P, 'La lettre est reconstituée !'), 50); return P.fin;
}

// 2. une énigme à choix (dossiers de suspects) : chaque choix peut porter une note « Nom|note » ; trois erreurs et le dossier se referme
const VISAGE = [['Père Miche', 'boulanger'], ['Maître Tocante', 'horloger'], ['Inspecteur Truffe', 'archiviste'], ['Marguerite', 'fermiere'], ['Boulon', 'forgeron'], ['Baron', 'baron']];
export function enigme(titre, question, choix, bon, indice, auto, o = {}) {
  const P = panneau(titre, question, { indices: o.indices || [indice] }); if (o.criteres) el(`<div class="pz-ix">${o.criteres.map(c => `<span>${c}</span>`).join('')}</div>`, P.z); const g = el('<div class="pz-ch"></div>', P.z); let err = 0;
  choix.forEach((t, i) => { const [nom, note] = t.split('|'), v = VISAGE.find(([n]) => nom.includes(n)), b = el(`<button class="pz-op${v ? ' vi' : ''}">${v ? `<em style="background-image:url(p/${v[1]}.webp)"></em>` : ''}<i>${'ABCDEF'[i]}</i><span><b></b>${note ? '<small></small>' : ''}</span></button>`, g); b.querySelector('b').textContent = nom; if (note) b.querySelector('small').textContent = note;
    b.onclick = () => { if (i === bon) { b.classList.add('bon'); g.style.pointerEvents = 'none'; gagne(P, o.bravo || 'Bonne réponse !'); } else { sfx('no'); b.disabled = true; b.classList.add('faux'); err++; if (o.max && err >= o.max) { P.msg('Trop d’erreurs… Relis bien les indices, et recommence.'); g.style.pointerEvents = 'none'; setTimeout(() => { P.w.remove(); P.w.querySelector('.pz-x').onclick(); }, 1800); return; } P.msg(o.max ? `Ce n’est pas lui… (${o.max - err} essai${o.max - err > 1 ? 's' : ''} restant${o.max - err > 1 ? 's' : ''})` : 'Ce n’est pas ça…'); } }; });
  if (auto) setTimeout(() => g.children[bon].click(), 50); return P.fin;
}

// 3. le cryptex : un mot à composer sur des anneaux de lettres
export function cryptex(titre, question, mot, indices, auto) {
  const P = panneau(titre, question, { indices, ruban: 'Énigme' }), A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', n = mot.length, v = [...Array(n)].map(() => Math.random() * 26 | 0);
  const w = el(`<div class="pz-cx">${[...Array(n)].map(() => '<div class="pz-an"><button aria-label="Lettre précédente">▲</button><b></b><button aria-label="Lettre suivante">▼</button></div>').join('')}</div>`, P.z), ok = el('<div class="pz-pied"><button class="pz-b">Ouvrir le cryptex</button></div>', P.z);
  const R = [...w.querySelectorAll('.pz-an')], rend = () => R.forEach((r, i) => { r.querySelector('b').textContent = A[v[i]]; });
  R.forEach((r, i) => { const [h, , b] = r.children, tourne = d => { v[i] = (v[i] + d + 26) % 26; sfx('move'); rend(); const l = r.querySelector('b'); l.classList.remove('tic'); void l.offsetWidth; l.classList.add('tic'); setTimeout(() => l.classList.remove('tic'), 150); }; h.onclick = () => tourne(-1); b.onclick = () => tourne(1); });
  ok.querySelector('button').onclick = () => { if (v.map(k => A[k]).join('') === mot) { ok.remove(); gagne(P, 'Le cryptex s’ouvre avec un petit déclic !'); } else { sfx('no'); P.msg('Le cryptex reste fermé…'); } };
  rend(); if (auto) setTimeout(() => { mot.split('').forEach((c, i) => { v[i] = A.indexOf(c); }); rend(); ok.querySelector('button').click(); }, 50); return P.fin;
}

// 4. la rosace à anneaux : trois couronnes de vitraux à faire tourner jusqu'à ce que chaque rayon n'ait qu'une couleur.
//    La couronne du milieu entraîne celle du cœur avec elle.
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
  rend(); return new Promise(r => { res = r; w.querySelector('.rz-x').onclick = () => { sfx('no'); w.remove(); r(false); }; if (auto) setTimeout(() => { fini = true; w.remove(); r(true); }, 50); });
}
export const suite = (titre, aide, pions, bonne, auto) => rosace(auto);

// 5. le mécanisme du Moulin Rouge : trois leviers, chacun tourne les ailes et le verrou à sa façon.
//    Il faut l'aile dorée tout en haut ET le verrou ouvert pour que la tranche de clé tombe.
export function moulin(auto) {
  const P = panneau('Le mécanisme du Moulin Rouge', 'La tranche de clé est accrochée à l’aile dorée. Elle ne tombera que si l’aile dorée est tout en haut et que le verrou est sur « ouvert ». Chaque levier fait bouger les deux à sa façon.', { indices: ['Le verrou a trois positions et l’aile quatre. Compte combien de fois il faut tirer chaque levier.', 'Regarde ce que fait le levier rouge si tu le tires plusieurs fois de suite… Trois tirages suffisent.'] });
  const aile = (rot, or) => `<g transform="rotate(${rot})"><path d="M-3 -8 L-3 -86 L3 -86 L3 -8Z" fill="#5a2a14"/><rect x="-18" y="-86" width="15" height="68" fill="${or ? '#f2c24a' : '#f1e4cc'}" stroke="#5a1410" stroke-width="2.5"/>${[-74, -60, -46, -32].map(y => `<path d="M-18 ${y}h15" stroke="#8a3a20" stroke-width="1.4"/>`).join('')}${or ? '<g transform="translate(-10.5 -52) rotate(90)"><circle r="4" fill="none" stroke="#7a3a10" stroke-width="2"/><path d="M4 0h10M10 0v4" stroke="#7a3a10" stroke-width="2"/></g>' : ''}</g>`;
  const w = el(`<div class="pz-mc"><svg viewBox="-100 -100 200 200"><image href="i/pz_moulin.webp" x="-100" y="-100" width="200" height="200"/><g transform="translate(0 -27.3) scale(.8)"><g class="ai">${aile(0, true)}${aile(90)}${aile(180)}${aile(270)}</g><circle r="8" fill="#d8a248" stroke="#5a1410" stroke-width="2.5"/></g><path d="M0 -91 L-7 -100 L7 -100Z" fill="#7aff9a" stroke="#1a4a24" stroke-width="1"/></svg><div class="pz-ve">Verrou : <i></i><i></i><i></i><span></span></div><div class="pz-lv"><button>Levier rouge<small>ailes ¼ de tour, verrou +1</small></button><button>Levier vert<small>ailes ½ tour</small></button><button>Levier bleu<small>ailes ¼ à l’envers, verrou +2</small></button></div></div>`, P.z);
  let ai = 1, vr = 0, deg = ai * 90; const AI = w.querySelector('.ai'), VE = [...w.querySelectorAll('.pz-ve i')], VS = w.querySelector('.pz-ve span'), LV = [...w.querySelectorAll('.pz-lv button')];
  const rend = () => { AI.setAttribute('transform', `rotate(${deg})`); AI.style.transform = ''; VE.forEach((v, i) => v.classList.toggle('on', i === vr)); VS.textContent = vr === 0 ? 'ouvert' : 'fermé'; }; rend();
  const agit = k => { if (k === 0) { ai = (ai + 1) % 4; deg += 90; vr = (vr + 1) % 3; } else if (k === 1) { ai = (ai + 2) % 4; deg += 180; } else { ai = (ai + 3) % 4; deg -= 90; vr = (vr + 2) % 3; } sfx('move'); rend(); if (ai === 0 && vr === 0) { LV.forEach(b => b.disabled = true); setTimeout(() => gagne(P, 'Clic ! Le verrou s’ouvre et la tranche de clé tombe dans ta main.'), 650); } };
  LV.forEach((b, k) => b.onclick = () => agit(k)); if (auto) setTimeout(() => gagne(P, 'La tranche de clé tombe !'), 50); return P.fin;
}

// 6. les cinq lanternes : chacune change aussi ses deux voisines (et la première touche la dernière, elles sont en cercle)
const LANT = `<svg viewBox="0 0 100 170"><path d="M50 2v14" stroke="#2a2420" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="none" stroke="#2a2420" stroke-width="3"/><path d="M28 30 L50 16 L72 30Z" fill="#2c2a2e" stroke="#151316" stroke-width="2"/><rect x="24" y="30" width="52" height="6" fill="#3a3640"/>
  <path class="ve" d="M28 36 L72 36 L66 118 L34 118Z" fill="#26303a"/><g class="fl"><ellipse cx="50" cy="84" rx="20" ry="30" fill="#ffd27a" opacity=".55"/><path d="M50 62 C60 78 60 92 50 100 C40 92 40 78 50 62Z" fill="#fff3c0"/><path d="M50 72 C55 82 55 90 50 96 C45 90 45 82 50 72Z" fill="#ff9a2a"/></g>
  <path d="M28 36 L72 36 L66 118 L34 118Z M50 36 V118 M30 64 H70 M32 92 H68" fill="none" stroke="#151316" stroke-width="3.5"/><path d="M30 118 H70 L64 130 H36Z" fill="#2c2a2e" stroke="#151316" stroke-width="2"/><path d="M50 130 V164 M40 164 H60" stroke="#2a2420" stroke-width="5" stroke-linecap="round"/></svg>`;
export function lanternes(auto) {
  const P = panneau('Les cinq lanternes', 'Les cinq lanternes forment un cercle autour de la grille : chacune touchée change aussi ses deux voisines, et la première est voisine de la dernière. Allume-les toutes.', { indices: ['Chaque lanterne n’a besoin d’être touchée qu’une fois au plus : la toucher deux fois revient à ne rien faire.', 'Ici, il faut toucher trois lanternes, et l’ordre n’a aucune importance.'] }), g = el('<div class="pz-la"></div>', P.z); const L0 = [1, 0, 0, 1, 0], L = [...L0];
  const rend = () => { g.innerHTML = ''; L.forEach((v, i) => { const b = el(`<button class="pz-lt${v ? ' on' : ''}">${LANT}</button>`, g); b.querySelector('.ve').setAttribute('fill', v ? '#ffcf70' : '#26303a'); b.onclick = () => { for (const j of [i - 1, i, i + 1]) L[(j + 5) % 5] ^= 1; sfx(L[i] ? 'ok' : 'move'); rend(); if (L.every(Boolean)) { g.style.pointerEvents = 'none'; gagne(P, 'Les cinq lanternes brillent : la grille s’ouvre !'); } }; }); };
  rend(); const raz = el('<div class="pz-pied"><button class="pz-ind">Tout remettre comme avant</button></div>', P.z); raz.querySelector('button').onclick = () => { L0.forEach((v, i) => { L[i] = v; }); sfx('move'); rend(); };
  if (auto) setTimeout(() => gagne(P, 'Les cinq lanternes brillent !'), 50); return P.fin;
}

// 7. les vannes : le code n'est plus écrit, il faut le déduire de la note de Tesla à la craie ; un levier pour essayer, trois essais
const VOLANT = c => `<svg viewBox="-55 -55 110 110"><circle r="46" fill="none" stroke="#2a1606" stroke-width="13"/><circle r="46" fill="none" stroke="${c}" stroke-width="9"/>${[0, 60, 120, 180, 240, 300].map(a => `<path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 44).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 44).toFixed(1)}" stroke="#2a1606" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 43).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 43).toFixed(1)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join('')}<circle r="14" fill="#c99a48" stroke="#2a1606" stroke-width="3"/><circle r="5" fill="#4a2a0c"/><circle cx="0" cy="-46" r="7" fill="#fff6d8" stroke="#2a1606" stroke-width="2.5"/></svg>`;
export function vannes(code, auto) {
  const P = panneau('Les trois vannes', 'Règle chaque vanne de 1 à 4, puis tire le levier. Tesla a laissé une note à la craie sur le mur.', { indices: ['Commence par la deuxième ligne : le rouge et le bleu sont séparés de deux crans.', 'Si le bleu était sur 2, le rouge serait sur 4… et le vert sur 6. Impossible !'] }), C = ['#c43a30', '#2f6aa8', '#3a8a4a'], V = [1, 1, 1]; let essais = 0;
  el(`<div class="pz-ar cr">« Le vert est la somme du rouge et du bleu.<br>Le rouge dépasse le bleu de deux crans.<br>Aucune vanne n’est sur le même chiffre. — N.T. »</div>`, P.z); const g = el('<div class="pz-va"></div>', P.z), lev = el('<div class="pz-pied"><button class="pz-b">Tirer le levier</button></div>', P.z);
  const rend = () => { g.innerHTML = ''; V.forEach((v, i) => { const b = el(`<button class="pz-vb">${VOLANT(C[i])}<b>${v}</b></button>`, g); b.querySelector('svg').style.transform = `rotate(${(v - 1) * 90}deg)`; b.onclick = () => { V[i] = V[i] % 4 + 1; sfx('move'); b.querySelector('svg').style.transform = `rotate(${(V[i] - 1) * 90 + (V[i] === 1 ? 360 : 0)}deg)`; b.querySelector('b').textContent = V[i]; }; }); };
  lev.querySelector('button').onclick = () => { if (V.every((x, j) => x === code[j])) { lev.remove(); g.style.pointerEvents = 'none'; gagne(P, 'Clac ! Le mécanisme se débloque.'); return; } essais++; sfx('no'); g.classList.remove('fum'); void g.offsetWidth; g.classList.add('fum'); if (essais >= 3) { essais = 0; V.fill(1); rend(); P.msg('Pfffsh ! Trop de vapeur : les vannes reviennent à 1. Relis bien la note.'); } else P.msg(`Un jet de vapeur ! Ce n’est pas la bonne combinaison. (${3 - essais} essai${3 - essais > 1 ? 's' : ''} avant que tout se remette à zéro)`); };
  rend(); if (auto) setTimeout(() => { code.forEach((c, i) => { V[i] = c; }); rend(); lev.querySelector('button').click(); }, 50); return P.fin;
}

// 8. le circuit final : des tuyaux de cuivre à faire pivoter pour amener le courant de la bobine jusqu'aux deux lignes de Paris
const T_ = { I: 5, L: 3, T: 7 }; // ouvertures : 1 haut, 2 droite, 4 bas, 8 gauche
const tourneB = (m, r) => { for (let i = 0; i < r; i++) m = ((m << 1) | (m >> 3)) & 15; return m; };
const TUYAU = m => `<svg viewBox="0 0 60 60">${[[1, 'M30 30V0'], [2, 'M30 30H60'], [4, 'M30 30V60'], [8, 'M30 30H0']].filter(([b]) => m & b).map(([, d]) => `<path d="${d}" stroke="#2a1606" stroke-width="16" stroke-linecap="butt"/><path class="cu" d="${d}" stroke="#c87a3a" stroke-width="10"/><path d="${d}" stroke="#ffd0a0" stroke-width="2.5" opacity=".6" transform="translate(-1.5 -1.5)"/>`).join('')}<circle cx="30" cy="30" r="9" fill="#a8582a" stroke="#2a1606" stroke-width="3"/></svg>`;
export function circuit(auto) {
  const P = panneau('Le circuit du Grand Phare', 'Touche les tuyaux de cuivre pour les faire pivoter. Le courant doit partir de la bobine (à gauche) et rejoindre les deux lignes de Paris (à droite).', { indices: ['Depuis la bobine, le courant doit se partager en deux : cherche la pièce en T.', 'Une branche monte vers la ligne du haut, l’autre descend puis file tout droit vers celle du bas.'] });
  const W = 5, H = 4, SOL = [['_', 'L6', 'I10', 'I10', 'I10'], ['I10', 'T13', 'L3', 'L12', 'I5'], ['L9', 'I5', 'I5', 'T7', 'L12'], ['L3', 'L3', 'I10', 'I10', 'I10']];
  const base = [], rot = []; SOL.forEach((row, y) => row.forEach((c, x) => { const t = c === '_' ? 'L' : c[0], m = c === '_' ? 3 : +c.slice(1); base.push(T_[t]); let r = 0; while (tourneB(T_[t], r) !== m && r < 4) r++; rot.push(r); }));
  const cur = rot.map(r => auto ? r : (r + 1 + (Math.random() * 3 | 0)) % 4), m = i => tourneB(base[i], cur[i]);
  const w = el(`<div class="pz-cg"><div class="gr" style="grid-template-columns:34px repeat(${W},auto) 34px"></div></div>`, P.z), gr = w.querySelector('.gr'); let CI = [];
  const flux = () => { const vu = new Set(), f = [[0, 1, 8]]; while (f.length) { const [x, y, d] = f.pop(); if (x < 0 || y < 0 || x >= W || y >= H) continue; const i = y * W + x; if (!(m(i) & d) || vu.has(i)) continue; vu.add(i); const k = m(i); if (k & 1) f.push([x, y - 1, 4]); if (k & 2) f.push([x + 1, y, 8]); if (k & 4) f.push([x, y + 1, 1]); if (k & 8) f.push([x - 1, y, 2]); } return vu; };
  const rend = () => { const vu = flux(); gr.innerHTML = ''; base.forEach((b, i) => { const x = i % W, y = i / W | 0; if (x === 0) el(y === 1 ? '<span class="bo so"><i></i></span>' : '<span></span>', gr); const t = el(`<button>${TUYAU(b)}</button>`, gr); if (x === W - 1) el(y === 0 || y === H - 1 ? '<span class="bo ci"><i></i></span>' : '<span></span>', gr); t.querySelector('svg').style.transform = `rotate(${cur[i] * 90}deg)`; if (vu.has(i)) t.querySelectorAll('.cu').forEach(p => p.setAttribute('stroke', '#7ad0ff')); t.onclick = () => { cur[i] = (cur[i] + 1) % 4; sfx('move'); rend(); }; });
    CI = [...gr.querySelectorAll('.ci')]; const a = vu.has(W - 1) && (m(W - 1) & 2), z = vu.has(H * W - 1) && (m(H * W - 1) & 2); CI[0].classList.toggle('on', !!a); CI[1].classList.toggle('on', !!z); if (a && z) { gr.style.pointerEvents = 'none'; gagne(P, 'Le courant jaillit dans les deux lignes de Paris !'); } };
  rend(); if (auto) setTimeout(() => gagne(P, 'Le courant passe !'), 50); return P.fin;
}
