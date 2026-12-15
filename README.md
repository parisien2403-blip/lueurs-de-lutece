# Lueurs de Lutèce

Une promenade dans un Paris de conte, à la façon des RPG de la fin des années 90 : décors précalculés et personnage 3D.

Aurèle arrive par la Seine sur son bateau, puis visite librement les quais, Montmartre, le Sacré-Cœur, Notre-Dame, les catacombes, le Louvre, l'Opéra, l'Arc de Triomphe, le Champ-de-Mars et la tour Eiffel. Version de travail centrée sur les décors : l'histoire et les combats sont conservés dans `source/src/story.js` et `battle.js`.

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
