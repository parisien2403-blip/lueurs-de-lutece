# Lueurs de Lutèce

Un jeu de quête dans un Paris de conte, à la façon des RPG de la fin des années 90 : décors précalculés, personnages 3D, dialogues en bulles et combats à jauge de temps.

Aurèle remonte la Seine sur son bateau pour retrouver son grand-père, allumeur de réverbères. Le soir où il arrive, toutes les lumières de Paris s'éteignent.

## Jouer

https://parisien2403-blip.github.io/lueurs-de-lutece/

Au doigt : glisser sur le décor pour marcher, bouton de droite pour agir.
Au clavier : flèches, Entrée, Échap.
À la manette : stick ou croix, A pour agir, B pour revenir, Start pour le menu.

## Contenu du dépôt

- `index.html`, `jeu.js`, `a/`, `f/` : le jeu tel qu'il est servi
- `source/` : le code du jeu (three.js, assemblé avec esbuild)
- `decors/` : les scripts Blender qui génèrent les décors

Pour reconstruire `jeu.js` :

```
cd source
npm install
npx esbuild src/main.js --bundle --minify --outfile=../jeu.js
```
