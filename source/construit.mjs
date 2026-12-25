// construit.mjs [entrée] [sortie] : assemble le jeu ; les grosses données (meta.json, sprites2d.json) y sont rangées compressées, relues à l'identique au démarrage
import { build } from 'esbuild'; import { readFileSync } from 'fs'; import { deflateRawSync } from 'zlib'; import { createRequire } from 'module';
const [e = 'src/main.js', o = 'dist/jeu.js'] = process.argv.slice(2), FF = createRequire('/home/claude/game/construit.mjs').resolve('fflate/browser');
const plugin = { name: 'compact', setup(b) { b.onLoad({ filter: /\/(meta|sprites2d)\.json$/ }, a => { const j = readFileSync(a.path, 'utf8'), s = JSON.stringify(JSON.parse(j));
  return { loader: 'js', contents: `import { inflateSync } from ${JSON.stringify(FF)}; const s = atob(${JSON.stringify(deflateRawSync(Buffer.from(s), { level: 9 }).toString('base64'))}), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); export default JSON.parse(new TextDecoder().decode(inflateSync(u)));` }; }); } };
await build({ entryPoints: [e], bundle: true, minify: true, outfile: o, logLevel: 'warning', plugins: [plugin] });
