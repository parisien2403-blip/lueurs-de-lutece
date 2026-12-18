# liste de tous les fichiers du jeu à installer (taille, empreinte) -> fichiers.json à la racine du dépôt
import os, hashlib, json, sys
R = sys.argv[1]; L = {}
for top in ['index.html', 'jeu.js', 'manifest.webmanifest', 'a', 'decors', 'f', 'i', 'icons', 'p', 't', 'v']:
    q = os.path.join(R, top)
    files = [q] if os.path.isfile(q) else [os.path.join(d, n) for d, _, ns in os.walk(q) for n in ns]
    for f in sorted(files):
        rel = os.path.relpath(f, R).replace(os.sep, '/')
        if rel in ('a/paris.webp', 'a/fin2.mp4') or rel.endswith('.py') or os.path.basename(rel).startswith('.'): continue
        b = open(f, 'rb').read(); L[rel] = [len(b), hashlib.sha1(b).hexdigest()[:10]]
v = hashlib.sha1(json.dumps(L, sort_keys=True).encode()).hexdigest()[:12]
json.dump({'v': v, 'f': L}, open(os.path.join(R, 'fichiers.json'), 'w'), separators=(',', ':'))
print(len(L), 'fichiers', round(sum(x[0] for x in L.values()) / 1048576), 'Mo', v)
