# Portfolio de Maxime Mandin

## Contexte du projet

Avant de travailler, lis la carte du projet : `~/memoire/projets/portfolio/carte.md`.
Les règles générales (comment lire et mettre à jour la mémoire) sont dans `~/memoire/AGENTS.md`.
Si le dossier `~/memoire` n'est pas sur la machine, il est dans le dépôt privé `maxoote/memoire`.

En fin de session, mets à jour la carte (état, prochaine étape, date) et dis à Maxime en une ligne ce que tu as écrit.

## Technique

- Astro, sans React ni Tailwind. Textes et projets dans `src/data/site.js`, page unique dans `src/layouts/Page.astro`, téléphone dans `src/styles/mobile.css`. L'ancien site est dans la branche `ancien-site`. Déployé sur Vercel à chaque push sur `main`.
- Commandes : `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.
- Les grosses vidéos sont en Git LFS.
- Le sous-dossier `viser/` vit dans `public/` pour que Vercel le déploie.

## Style de travail

Français, phrases courtes. Pas de tirets longs, pas d'emojis. Garder les anciennes versions à côté quand on refait un design.
