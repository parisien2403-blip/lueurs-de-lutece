// les vignettes des tenues de la penderie : un seul fichier pour les vingt images (th_ = Hugo, tg_ = Gavroche)
import TNJ from './tenues_data.json';
// (rangées dans le jeu lui-même pour garder un fichier de moins sur l'hébergeur)
export let TN = TNJ;
export const chargeTenues = Promise.resolve();
export const tn = (p, k) => TN[p + '_' + k] || 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
