# Site REPLACE : guide pour Claude et pour l'équipe commerciale

Site statique Astro, hébergé sur Cloudflare. Tout le contenu est dans des fichiers texte :

| Contenu | Fichier |
| --- | --- |
| Points de vente | `src/data/points-de-vente.csv` (séparateur `;`) |
| Produits | `src/content/produits/<nom>.md` (une fiche par produit) ; version anglaise : `src/content/produits-en/<nom>.md` |
| Applications (agriculture, logistique, aménagement, signalisation) | `src/content/applications/<nom>.md` ; anglais : `src/content/applications-en/<nom>.md` |
| Page PPWR / cosmétique | `src/pages/ppwr.astro` ; anglais : `src/pages/en/ppwr.astro` ; fiche PDF : `public/catalogues/fiche-replace-ppwr-cosmetique.pdf` |
| Autres pages en anglais | `src/pages/en/` (accueil, about, contact) |
| Actualités | `src/content/actualites/AAAA-MM-<titre>.md` |
| Chiffres clés, labels, récompenses, téléphone, adresse, applications | `src/data/site.ts` |
| Gamme mobilier / TP (catalogue) et réalisations | `src/data/gamme.ts` |
| Photos | `public/images/` (JPG, 1600 px max) |
| Catalogue PDF | `public/catalogues/` |
| Redirections des anciennes adresses | `public/_redirects` |
| Mentions légales, politique de confidentialité (RGPD) | `src/pages/mentions-legales.astro`, `src/pages/politique-de-confidentialite.astro` |
| Anti-robot et mention RGPD sous les formulaires | `src/components/AntiSpam.astro` ; clé publique Turnstile dans `src/data/site.ts` |
| En-têtes de sécurité (CSP...) | `public/_headers` |
| Réception des formulaires | `worker/index.js` |

## Règles
- Écrire en français, ton sobre, phrases courtes. Ne jamais inventer un chiffre, un prix, une date ou une récompense.
- Ne jamais modifier les CGV, les prix ou les mentions légales sans demande explicite.
- Toujours lancer `npm run build` : il doit réussir avant de proposer la modification.
- Toujours travailler sur une branche et ouvrir une pull request : Cloudflare crée un lien d'aperçu ; la mise en ligne se fait quand la personne valide (fusion).

- Sécurité : ne pas ajouter de script, police, vidéo ou outil externe sans l'autoriser dans `public/_headers` (sinon il est bloqué) et sans vérifier qu'il ne dépose pas de cookie (sinon il faut un bandeau de consentement). Pour les statistiques, utiliser Cloudflare Web Analytics (sans cookie). Pas de script écrit directement dans les pages : le mettre dans `public/js/`.
- Tout nouveau formulaire doit contenir `<AntiSpam />` et ses champs doivent être ajoutés à la liste `CHAMPS` de `worker/index.js`.

## Tâches courantes
- **Ajouter un point de vente** : une ligne dans le CSV. Colonnes : `marche` (MAGASINS, AGRICULTURE, AMENAGEMENT, TP-BTP, EN LIGNE), `departement` (2 chiffres, ex. 08), `nom` (MAJUSCULES, « ENSEIGNE – VILLE »), `type`, `region`, `adresse`, `code_postal`, `ville`, `lat`, `lon`, `site_web`. Si l'adresse est connue, renseigner `lat`/`lon` (géocodage via api-adresse.data.gouv.fr) : le point apparaît alors précisément sur la carte.
- **Retirer un point de vente** : supprimer sa ligne, et le dire dans le résumé.
- **Mettre à jour la liste complète** à partir d'un fichier Excel du commercial : comparer, puis lister ajouts, retraits et corrections avant de modifier.
- **Nouvelle actualité** : créer un fichier avec `titre`, `date`, `resume`, puis le texte. À partir d'une photo + 3 lignes, ou d'un post LinkedIn.
- **Nouveau produit / format** : modifier ou créer la fiche dans `src/content/produits/`, puis faire la même modification dans `src/content/produits-en/` (version anglaise, même nom de fichier).
- **Version anglaise** : toute modification d'un produit, d'une application ou de la page PPWR se reporte aussi en anglais. Les actualités, la gamme mobilier et les points de vente restent en français.
