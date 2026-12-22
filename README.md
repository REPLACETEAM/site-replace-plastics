# Site REPLACE

- `npm install` puis `npm run dev` pour voir le site en local, `npm run build` pour le générer dans `dist/`.
- Hébergement : Cloudflare (déploiement automatique à chaque modification du dépôt GitHub).
- Comment mettre à jour le contenu : voir `CLAUDE.md`.

## Mise en ligne sur Cloudflare
Cloudflare > Workers & Pages > Créer > Importer un dépôt Git > `site-replace-plastics`.
- Commande de build : `npm run build`
- Commande de déploiement : `npx wrangler deploy` (lit `wrangler.jsonc`)
Chaque modification fusionnée sur `main` est mise en ligne automatiquement.

## Variables Cloudflare (Workers > site-replace-plastics > Settings > Variables and Secrets)
- `RESEND_API_KEY` (secret) : envoi des formulaires par e-mail. Sans elle, le visiteur voit « Message non envoyé ».
- `TURNSTILE_SECRET` (secret) : clé secrète anti-robot Turnstile. La clé publique va dans `src/data/site.ts` (`turnstileSiteKey`). Renseigner les deux en même temps.
- `DESTINATAIRE`, `EXPEDITEUR` (facultatives).
