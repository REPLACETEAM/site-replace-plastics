// Gamme de produits finis, d'après le Catalogue des applications 2026.
// Dimensions en mm sauf mention contraire. Pour ajouter un produit : une ligne dans la bonne famille.
export type Article = { nom: string; details: string[]; image?: string };
export type Famille = { id: string; titre: string; intro: string; articles: Article[] };

export const gamme: Famille[] = [
  {
    id: 'mobilier',
    titre: 'Mobilier et aménagement',
    intro: 'Structures aluminium (tout coloris sur demande) et profilés 100 % composite recyclé et recyclable IPRA®.',
    articles: [
      { nom: 'Fauteuil Chardonnay', details: ['Avec ou sans accoudoirs', 'L 600 x l 550 x h 860'] },
      { nom: 'Tabouret Chardonnay', details: ['L 490 x l 490 x h 455'] },
      { nom: 'Banc 2 personnes Chardonnay', details: ['Avec ou sans accoudoirs', 'L 1200 x l 573 x h 861'] },
      { nom: 'Table à manger Chardonnay', details: ['4 pers. : L 1500 x l 900 x h 750', '6 pers. : L 2250 x l 900 x h 750', '8 pers. : L 3000 x l 900 x h 750', 'Chaise : L 600 x l 550 x h 855'] },
      { nom: 'Bain de soleil Chardonnay', details: ['Dossier réglable', 'L 1590 x l 650 x h 350'], image: '/images/chaises-longues.jpg' },
      { nom: 'Table de pique-nique Valmy', details: ['100 % IPRA', 'L 1800 x l 1380 x h 770'] },
      { nom: 'Table de pique-nique enfant', details: ['100 % IPRA', 'L 895 x l 900 x h 480'] },
      { nom: 'Table de pique-nique Syrah', details: ['L 1900 x l 1320 x h 730'] },
      { nom: 'Table de pique-nique Chardonnay', details: ['L 1800 x l 1250 x h 820'] },
      { nom: 'Banc double face Chardonnay', details: ['L 1980 x l 490 x h 455'] },
      { nom: 'Tables gigognes Chardonnay', details: ['L 1000 x l 276 x h 300', 'L 1100 x l 276 x h 500', 'L 1200 x l 276 x h 700'] },
      { nom: 'Banc ergonomique Arbane', details: ['L 2500 x l 604 x h 430', 'Exposé à la Grande Exposition du Fabriqué en France à l’Élysée (octobre 2024)'] },
      { nom: 'Banc Arbane', details: ['L 2200 x l 600 x h 430'] },
      { nom: 'Fauteuil Arbane', details: ['L 700 x l 600 x h 430'] },
      { nom: 'Chaise longue Arbane', details: ['Nous consulter'] },
      { nom: 'Bacs à fleurs rectangulaires Floralu', details: ['De l 610 x P 400 x h 400 à l 820 x P 400 x h 800', 'Sur mesure sur demande'] },
      { nom: 'Bacs à fleurs carrés Floralu', details: ['De 400 x 400 x 400 à 820 x 820 x 800', 'Sur mesure sur demande'] },
      { nom: 'Composteur Chardonnay 370 L', details: ['L 715 x l 715 x h 745', 'Existe en format collectif'] },
      { nom: 'Composteur Chardonnay 300 L', details: ['l 706 x P 760 x h 654'] },
      { nom: 'Poubelles Chardonnay', details: ['Avec clapet ou ouverture', '40 L, 75 L ou 100 L'], image: '/images/poubelle-chardonnay.jpg' },
      { nom: 'Mange-debout et tabourets Viognier', details: ['Mange-debout : l 600 x P 600 x h 1180', 'Tabouret : l 340 x P 335 x h 740'] },
      { nom: 'Mange-debout avec console', details: ['Console : l 1200 x P 400 x h 932', 'Idéal pour événements et stands'] },
      { nom: 'Assis-debout Syrah', details: ['l 1500 x P 295 x h 654'] },
      { nom: 'Barrière de protection', details: ['Avec ou sans porte simple ou double', 'Sur mesure'] },
      { nom: 'Support vélos', details: ['1 à 6 vélos, livré monté', 'L 900 x l 400 x h 720'] },
      { nom: 'Ganivelle IPRA® 10 m', details: ['Piquets 2 x 2 ou 2,5 x 2,5 cm, hauteur 80 à 150 cm', 'Espacement 2, 4, 6 ou 8 cm', 'Sur mesure'], image: '/images/ganivelle-espace-vert.jpg' },
      { nom: 'Poubelle urbaine 80 L', details: ['H 80 cm, Ø 47 cm, livrée montée', 'Fermeture clé triangle, anti-graffitis', 'Conforme NF P 99-610'] },
      { nom: 'Banc urbain', details: ['L 160 cm, assise 43 cm, 65 kg', 'Piétement en fonte de fonderie française', 'Conforme NF P 99-610'] },
      { nom: 'Banc en pierre naturelle', details: ['Assise et angles en IPRA®', 'L 215 x l 50 x H 46 cm, 1000 kg', 'Granit, multicolore ou Thénac'] },
    ],
  },
  {
    id: 'tp',
    titre: 'Travaux publics et bâtiment',
    intro: 'Supports principalement issus de la revalorisation d’équipements de la route en plastique en fin de vie.',
    articles: [
      { nom: 'Borne surélevée drapeau', details: ['PEHD soufflé blanc, 330 x 780 x 90 mm', 'Support 80 x 40 x 2000 mm en IPRA® 100 % recyclé', 'Réf. 14P61030202000 / 001 / 005'] },
      { nom: 'Jalonneur J 16', details: ['80 x 1100 mm, 0,5 kg', 'Conforme NF P 98-586', 'Blanc, orange, rouge ou vert', 'Réf. 14P60030412018 à 021'] },
    ],
  },
];

export const realisations = [
  { image: '/images/banc-serpentin.jpg', legende: 'Banc serpentin autour d’un arbre' },
  { image: '/images/banc-rond.jpg', legende: 'Banc circulaire dans un parc' },
  { image: '/images/salon-jardin.jpg', legende: 'Salon de jardin' },
  { image: '/images/table-pique-nique.jpg', legende: 'Table de pique-nique' },
  { image: '/images/banc-terrasse.jpg', legende: 'Banc sur terrasse' },
  { image: '/images/vigne-tuteurs.jpg', legende: 'Tuteurs en vigne' },
  { image: '/images/protection-plants.jpg', legende: 'Protection de jeunes plants' },
  { image: '/images/composteur.jpg', legende: 'Composteur' },
  { image: '/images/poubelle-bleue.jpg', legende: 'Corbeille' },
  { image: '/images/panneaux-routiers.jpg', legende: 'Signalisation routière' },
  { image: '/images/table-pique-nique-couleur.jpg', legende: 'Table de pique-nique en couleur' },
  { image: '/images/tables-interieur.jpg', legende: 'Mobilier d’intérieur' },
  { image: '/images/ganivelle-espace-vert.jpg', legende: 'Ganivelle IPRA® en espace vert' },
  { image: '/images/ganivelle-massif.jpg', legende: 'Ganivelle IPRA® autour d’un massif' },
  { image: '/images/ganivelle-trottoir.jpg', legende: 'Ganivelle IPRA® le long d’un trottoir' },
  { image: '/images/ganivelle-atelier.jpg', legende: 'Ganivelle IPRA® à l’atelier' },
];
