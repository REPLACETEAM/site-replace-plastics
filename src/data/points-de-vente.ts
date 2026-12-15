import csv from './points-de-vente.csv?raw';

export type PointDeVente = {
  marche: string; departement: string; nom: string; type: string; region: string;
  adresse: string; code_postal: string; ville: string; lat: string; lon: string; site_web: string;
};

// Lit le fichier src/data/points-de-vente.csv (séparateur ;)
export function pointsDeVente(): PointDeVente[] {
  const [entete, ...lignes] = csv.trim().split(/\r?\n/);
  const cles = entete.split(';');
  return lignes.filter(Boolean).map((l) => {
    const v = l.split(';');
    return Object.fromEntries(cles.map((k, i) => [k, (v[i] ?? '').trim()])) as PointDeVente;
  });
}
