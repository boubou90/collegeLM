/**
 * Articles de la rubrique Actualités.
 * `datePublished` = date « Publié le … » affichée sur chaque article (aucune date inventée).
 * `archive: true` = article conservé pour son intérêt pédagogique mais dont les informations
 * (événements, échéances) ne sont plus d'actualité.
 */
export interface Actualite {
  url: string;
  headline: string;
  datePublished: string; // AAAA-MM-JJ
  summary: string;
  archive: boolean;
}

export const actualites: Actualite[] = [
  {
    url: '/actualites/preparer-brevet-technologie/',
    headline: 'Comment préparer le Brevet de technologie avec son enfant ?',
    datePublished: '2026-01-10',
    summary: 'Guide pour les parents : l\'épreuve de technologie du Brevet, les notions clés à réviser, un planning de révision et les ressources gratuites du site.',
    archive: false,
  },
  {
    url: '/actualites/projet-robotique-2024/',
    headline: 'Projet Robotique 2024 : la RoboCup',
    datePublished: '2024-10-20',
    summary: 'Présentation de la RoboCup : chiffres clés, communauté, participation de la France et les différentes ligues de la compétition.',
    archive: true,
  },
];

export function formatDateFr(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
