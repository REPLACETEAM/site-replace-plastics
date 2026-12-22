// Informations générales du site. Modifiez ici, tout le site suit.
export const site = {
  nom: 'REPLACE',
  url: 'https://replace-plastics.com',
  slogan: 'Profilés en plastique 100 % recyclé, fabriqués en France',
  adresse: '310 rue de la Corvée, 51800 Vienne-le-Château, France',
  email: 'contact@replace-plastics.com',
  telephone: '07 45 29 62 44',
  catalogue: '/catalogues/catalogue-applications-2026.pdf',
  logo: 'https://replace-plastics.com/wp-content/uploads/2023/09/1.png',
  // Clé publique (« site key ») de Cloudflare Turnstile, l'anti-robot des formulaires. Vide = Turnstile désactivé.
  // La clé secrète correspondante se met dans Cloudflare, variable TURNSTILE_SECRET (jamais ici).
  turnstileSiteKey: '0x4AAAAAAG8DlD6lqq5L8bdt',
  linkedin: 'https://www.linkedin.com/company/replace-plastics/',
  cgv: 'https://replace-plastics.com/wp-content/uploads/2026/04/CGV-REPLACE-B-to-B-et-Distributeurs-v2026.pdf',
  chiffres: [
    { valeur: '6 300 t', libelle: 'de CO2 évitées par an' },
    { valeur: '2 500 t', libelle: 'de plastiques transformées par an' },
    { valeur: '3 millions', libelle: 'de marquants de vigne vendus' },
    { valeur: '75 %', libelle: 'des plastiques complexes ne sont pas recyclés' },
  ],
  recompenses: [
    'Cosmetic 360 Award, catégorie Packaging & Packing - 2026',
    'Lauréat de la 1re cohorte de l\u2019Accélérateur d\u2019Innovation Durable de L\u2019Oréal - 2026',
    'Trophée Usine RSE 2025, L\u2019Usine Nouvelle - 2025',
    'Prix Innovation du Prix Initiative Remarquable - 2024',
    'Finaliste prix Enterprize Generali, catégorie Climat - 2024',
    'Lauréat France 2030 ADEME - 2023',
    'Prix EY Start-up de l\u2019Année, Région Est - 2023',
    'Trophées de la RSE Grand Est, économie circulaire - 2023',
    'Trophées Investir l\u2019Avenir, Caisse d\u2019Épargne Grand Est - 2023',
    'Lauréat Next Innov\u2019 de la BPALC, Grand Est - 2023',
    'Solar Impulse Efficient Solution - 2021',
  ],
  labels: ['Origine France Garantie (AFNOR Cert. 112452)', 'Sival Innovation, médaille d’or', 'ACV ISO 14040-14044', 'Cosmetic 360 Award 2026', 'Trophée Usine RSE 2025'],
  // Logos affichés dans la section « Labels et récompenses ». Images dans public/images/labels/.
  distinctions: [
    { nom: 'Origine France Garantie', annee: 'AFNOR Cert. 112452', logo: '/images/labels/origine-france-garantie.jpg' },
    { nom: 'Cosmetic 360 Award, Packaging & Packing', annee: '2026', logo: '/images/labels/cosmetic-360-2026.jpg' },
    { nom: 'Trophée de l\u2019Usine RSE (L\u2019Usine Nouvelle)', annee: '2025', logo: '/images/labels/trophees-des-usines.png' },
    { nom: 'Initiative Remarquable, Prix Innovation', annee: '2024', logo: '/images/labels/initiative-remarquable.png' },
    { nom: 'Trophées de la RSE Grand Est, économie circulaire', annee: '2023', logo: '/images/labels/trophees-rse-grand-est.png' },
    { nom: 'EY Start-up de l\u2019année (Grand Est)', annee: '2023', logo: '/images/labels/ey.png' },
    { nom: 'France 2030 ADEME', annee: '2023', logo: '/images/labels/france-2030-ademe.png' },
    { nom: 'Solar Impulse Efficient Solution Label', annee: '2021', logo: '/images/labels/solar-impulse.png' },
  ],
};
