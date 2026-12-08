/**
 * Données de navigation partagées (LOT 5, phase 2) : en-tête, menu mobile, fil d'Ariane, pied de page.
 * Aucune URL n'est créée ici : uniquement des liens vers des pages existantes ou des sites externes
 * déjà présents sur le site (barre d'accès rapide d'origine).
 */

export interface NavLevel {
  slug: '5eme' | '4eme' | '3eme';
  label: string;
  sequences: number;
}

export const NAV_LEVELS: NavLevel[] = [
  { slug: '5eme', label: '5ème', sequences: 7 },
  { slug: '4eme', label: '4ème', sequences: 10 },
  { slug: '3eme', label: '3ème', sequences: 10 },
];

/** Raccourcis de 3ème (anciennement affichés dans l'en-tête des pages de 3ème), libellés inchangés. */
export const TOOLS_3EME = [
  { href: '/3eme/brevet/', label: 'Sujet Brevet' },
  { href: '/3eme/orientation/', label: 'Orientation' },
  { href: '/3eme/revisions/', label: 'Révisions' },
  { href: '/3eme/orientation/calculateur-brevet/', label: 'Calculateur Brevet' },
];

/** Liens de premier niveau (libellés et destinations inchangés). */
export const NAV_LINKS = [
  { href: '/3eme/brevet/', label: 'Brevet' },
  { href: '/3eme/revisions/', label: 'Révisions' },
  { href: '/glossaire/', label: 'Glossaire' },
];

/** « Matériel » (page destinée surtout aux parents) : menu mobile + pied de page (« Matériel recommandé »),
    retiré de la barre ordinateur pour que l'en-tête tienne sur une ligne sans chevauchement. */
export const NAV_LINKS_MOBILE = [...NAV_LINKS, { href: '/materiel-recommande/', label: 'Matériel' }];

/** Liens externes de l'ancienne barre d'accès rapide : destinations et noms accessibles identiques. */
export const EXTERNAL_LINKS = [
  {
    href: 'https://pia.ac-paris.fr/serail/jcms/s1_2003410/fr/college-louise-michel',
    label: 'Collège',
    ariaLabel: 'Site officiel du Collège Louise Michel Paris',
  },
  {
    href: 'https://www.parisclassenumerique.fr/',
    label: 'PCN / Pronote',
    ariaLabel: 'Paris Classe Numérique — ENT et Pronote',
  },
  {
    href: 'https://www.ac-paris.fr/',
    label: 'Académie de Paris',
    ariaLabel: "Site de l'Académie de Paris",
  },
];

/** Libellés lisibles du fil d'Ariane (repris des titres des pages). */
const CRUMB_LABELS: Record<string, string> = {
  '5eme': '5ème', '4eme': '4ème', '3eme': '3ème',
  brevet: 'Brevet', revisions: 'Révisions', orientation: 'Orientation',
  cours: 'Cours', glossaire: 'Glossaire', actualites: 'Actualités', resources: 'Ressources',
  quiz: 'Quiz', 'quiz-2': 'Quiz 2', evaluation: 'Évaluation',
  // Cours de 3ème
  'adressage-IP': 'Adressage IP',
  'cours-chaine-energie-information': "Chaînes d'énergie et d'information",
  'la-bete-a-cornes': 'La bête à cornes',
  'les-formes-d-energies': "Formes et sources d'énergie",
  'les-logigrammes': 'Les organigrammes',
  // Orientation
  affectation: 'Affectation',
  apprentissage: 'Apprentissage',
  'calculateur-brevet': 'Calculateur Brevet',
  'lycee-general': 'Lycées généraux et technologiques',
  'lycee-professionnel': 'Lycées professionnels',
  'lycees-parisiens': 'Lycées parisiens',
  'recherche-lycees': 'Recherche de lycées',
  'recherche-lycees-pro': 'Recherche de lycées professionnels',
  // Actualités
  'preparer-brevet-technologie': 'Préparer le Brevet de technologie',
  'projet-robotique-2024': 'Projet robotique 2024',
  // Pages diverses
  'materiel-recommande': 'Matériel recommandé',
  'politique-confidentialite': 'Politique de confidentialité',
  'mentions-legales': 'Mentions légales',
};

export function crumbLabel(slug: string): string {
  if (CRUMB_LABELS[slug]) return CRUMB_LABELS[slug];
  const seq = slug.match(/^sequence-(\d+)$/);
  if (seq) return `Séquence ${seq[1]}`;
  const act = slug.match(/^activite-(\d+)$/);
  if (act) return `Activité ${act[1]}`;
  const sujet = slug.match(/^sujet-(\d+)$/);
  if (sujet) return `Sujet ${sujet[1]}`;
  return slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');
}

/** Normalise un chemin avec slash final. */
export function withSlash(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}
