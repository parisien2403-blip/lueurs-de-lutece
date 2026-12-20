// les vignettes des tenues de la penderie : un seul fichier pour les vingt images (th_ = Hugo, tg_ = Gavroche)
export let TN = {};
export const chargeTenues = fetch('t/tenues.json').then(r => r.json()).then(j => { TN = j; }).catch(() => {});
export const tn = (p, k) => TN[p + '_' + k] || 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
