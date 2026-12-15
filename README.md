# Site REPLACE

- `npm install` puis `npm run dev` pour voir le site en local, `npm run build` pour le générer dans `dist/`.
- Hébergement : Cloudflare (déploiement automatique à chaque modification du dépôt GitHub).
- Comment mettre à jour le contenu : voir `CLAUDE.md`.

## Mise en ligne sur Cloudflare
Cloudflare > Workers & Pages > Créer > Pages > Connecter à Git > `site-replace-plastics`.
- Framework : Astro
- Commande de build : `npm run build`
- Dossier de sortie : `dist`
Chaque modification fusionnée sur `main` est mise en ligne automatiquement ; chaque branche a son lien d'aperçu.
