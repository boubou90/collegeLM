/**
 * Registre des activités du site et des corrigés activés.
 *
 * Système UNIQUE de corrigés : celui de 5ème (composant `CorrectionUnlock` + fonction Netlify
 * `unlock-correction` + table Supabase `corrections` + bucket privé `corrections`), réutilisé
 * tel quel, sans modification. Ce fichier sert seulement à décider sur quelles pages
 * `ClassLayout` affiche le composant existant.
 *
 * - `id` : identifiant STABLE de l'activité = chemin de sa page sans les « / » de bord
 *   (ex. « 4eme/sequence-1/activite-2 ») = valeur de `activity_id` dans la table `corrections`
 *   = prop `activityId` de `CorrectionUnlock`. Le PDF associé est `<id>.pdf` dans le bucket.
 * - `legacy: true` : une des 14 activités de 5ème qui intègrent DÉJÀ `CorrectionUnlock` dans leur
 *   page. `ClassLayout` ne l'affiche jamais une seconde fois sur ces pages.
 *
 * Le test `tests/corrections/registre.test.ts` vérifie que ce registre correspond exactement aux
 * pages d'activité présentes sur le disque.
 */

export type ActivityLevel = '5eme' | '4eme' | '3eme';

export interface ActivityEntry {
  id: string;
  level: ActivityLevel;
  sequence: number;
  activity: number;
  title: string;
  legacy: boolean;
}

export const ACTIVITIES: readonly ActivityEntry[] = [
  { id: "3eme/sequence-1/activite-1", level: "3eme", sequence: 1, activity: 1, title: "Comment fonctionnent les chaînes d'énergie et d'information ?", legacy: false },
  { id: "3eme/sequence-1/activite-2", level: "3eme", sequence: 1, activity: 2, title: "Comment identifier et analyser les chaînes d'énergie et d'information ?", legacy: false },
  { id: "3eme/sequence-1/activite-3", level: "3eme", sequence: 1, activity: 3, title: "Application sur un système technique réel", legacy: false },
  { id: "3eme/sequence-1/activite-4", level: "3eme", sequence: 1, activity: 4, title: "Évaluation des compétences", legacy: false },
  { id: "3eme/sequence-2/activite-1", level: "3eme", sequence: 2, activity: 1, title: "Le smartphone : entre innovation et responsabilité", legacy: false },
  { id: "3eme/sequence-2/activite-2", level: "3eme", sequence: 2, activity: 2, title: "Du téléphone au smartphone – Identifier les innovations et les ruptures", legacy: false },
  { id: "3eme/sequence-2/activite-3", level: "3eme", sequence: 2, activity: 3, title: "L'IA dans notre poche : comment les assistants vocaux transforment notre quotidien ?", legacy: false },
  { id: "3eme/sequence-3/activite-1", level: "3eme", sequence: 3, activity: 1, title: "Le système de navigation", legacy: false },
  { id: "3eme/sequence-3/activite-2", level: "3eme", sequence: 3, activity: 2, title: "Le système de navigation face aux règles de la société", legacy: false },
  { id: "3eme/sequence-4/activite-1", level: "3eme", sequence: 4, activity: 1, title: "Les impacts du numérique sur la société et les métiers", legacy: false },
  { id: "3eme/sequence-5/activite-1", level: "3eme", sequence: 5, activity: 1, title: "Data : le poids caché de nos vies numériques", legacy: false },
  { id: "3eme/sequence-6/activite-1", level: "3eme", sequence: 6, activity: 1, title: "Le Raspberry Pi 5 : interacteurs, choix raisonné et mesure de performance", legacy: false },
  { id: "3eme/sequence-6/activite-2", level: "3eme", sequence: 6, activity: 2, title: "Comparer pour mieux choisir", legacy: false },
  { id: "3eme/sequence-7/activite-1", level: "3eme", sequence: 7, activity: 1, title: "L’OST dans son environnement : interacteurs, choix raisonné et développement durable", legacy: false },
  { id: "3eme/sequence-7/activite-2", level: "3eme", sequence: 7, activity: 2, title: "Comparer pour mieux choisir", legacy: false },
  { id: "3eme/sequence-8/activite-1", level: "3eme", sequence: 8, activity: 1, title: "Les secrets d'un mBot", legacy: false },
  { id: "3eme/sequence-8/activite-2", level: "3eme", sequence: 8, activity: 2, title: "Analyse fonctionnelle du robot mBot", legacy: false },
  { id: "3eme/sequence-8/activite-3", level: "3eme", sequence: 8, activity: 3, title: "Analyse environnementale", legacy: false },
  { id: "3eme/sequence-9/activite-1", level: "3eme", sequence: 9, activity: 1, title: "La vie du VAE racontée par ses données", legacy: false },
  { id: "3eme/sequence-10/activite-1", level: "3eme", sequence: 10, activity: 1, title: "Bilan des notions clés", legacy: false },
  { id: "3eme/sequence-10/activite-2", level: "3eme", sequence: 10, activity: 2, title: "Méthode pour l'épreuve écrite", legacy: false },
  { id: "3eme/sequence-10/activite-3", level: "3eme", sequence: 10, activity: 3, title: "Entraînement sur annales", legacy: false },
  { id: "3eme/sequence-10/activite-4", level: "3eme", sequence: 10, activity: 4, title: "Ressources — Révisions Brevet", legacy: false },
  { id: "4eme/sequence-1/activite-1", level: "4eme", sequence: 1, activity: 1, title: "Comment faire bon usage de l'IAG (Intelligence Artificiel Générative) ?", legacy: false },
  { id: "4eme/sequence-1/activite-2", level: "4eme", sequence: 1, activity: 2, title: "Le numérique au quotidien, savoir l’utiliser sans danger", legacy: false },
  { id: "4eme/sequence-1/activite-3", level: "4eme", sequence: 1, activity: 3, title: "Ressources complémentaires — Biais algorithmiques et LLM", legacy: false },
  { id: "4eme/sequence-2/activite-1", level: "4eme", sequence: 2, activity: 1, title: "Comment le drone a-t-il évolué à travers le temps ? ", legacy: false },
  { id: "4eme/sequence-2/activite-2", level: "4eme", sequence: 2, activity: 2, title: "Identifier les éléments qui participent à l’évolution des besoins", legacy: false },
  { id: "4eme/sequence-2/activite-3", level: "4eme", sequence: 2, activity: 3, title: "Ressources complémentaires — Frise chronologique et principes de solution", legacy: false },
  { id: "4eme/sequence-3/activite-1", level: "4eme", sequence: 3, activity: 1, title: "Fiche de lancement de séquence ", legacy: false },
  { id: "4eme/sequence-3/activite-2", level: "4eme", sequence: 3, activity: 2, title: "Comment piloter une ampoule à distance", legacy: false },
  { id: "4eme/sequence-3/activite-3", level: "4eme", sequence: 3, activity: 3, title: "Choix et installation d’une ampoule connectée", legacy: false },
  { id: "4eme/sequence-3/activite-4", level: "4eme", sequence: 3, activity: 4, title: "Fiches de connaissances sur les objets techniques et leur environnement", legacy: false },
  { id: "4eme/sequence-3/activite-5", level: "4eme", sequence: 3, activity: 5, title: "Documents ressources - Séquence 3", legacy: false },
  { id: "4eme/sequence-4/activite-1", level: "4eme", sequence: 4, activity: 1, title: "Fiche de lancement de séquence ", legacy: false },
  { id: "4eme/sequence-4/activite-2", level: "4eme", sequence: 4, activity: 2, title: "Choisir le type de chauffage compatible avec le système TAPO", legacy: false },
  { id: "4eme/sequence-4/activite-3", level: "4eme", sequence: 4, activity: 3, title: "Mesurer la performance des systèmes de chauffage", legacy: false },
  { id: "4eme/sequence-4/activite-4", level: "4eme", sequence: 4, activity: 4, title: "Documents ressources - Séquence 4", legacy: false },
  { id: "4eme/sequence-4/activite-5", level: "4eme", sequence: 4, activity: 5, title: "Fiches de connaissances - Séquence 4", legacy: false },
  { id: "4eme/sequence-5/activite-1", level: "4eme", sequence: 5, activity: 1, title: "Fiche de lancement de séquence ", legacy: false },
  { id: "4eme/sequence-5/activite-2", level: "4eme", sequence: 5, activity: 2, title: "Identifier les constituants d’une chaîne d’information et comprendre leur rôle.", legacy: false },
  { id: "4eme/sequence-5/activite-3", level: "4eme", sequence: 5, activity: 3, title: "Analyser les flux et conversions d’énergie dans une chaîne d’énergie.", legacy: false },
  { id: "4eme/sequence-5/activite-4", level: "4eme", sequence: 5, activity: 4, title: "Choisir un procédé de fabrication adapté à la forme d’une pièce.", legacy: false },
  { id: "4eme/sequence-5/activite-5", level: "4eme", sequence: 5, activity: 5, title: "Fiches de connaissances - Séquence 5", legacy: false },
  { id: "4eme/sequence-6/activite-1", level: "4eme", sequence: 6, activity: 1, title: "Fiche de lancement de séquence ", legacy: false },
  { id: "4eme/sequence-6/activite-2", level: "4eme", sequence: 6, activity: 2, title: "Comment faire fonctionner la station météo Weather:bit ?", legacy: false },
  { id: "4eme/sequence-6/activite-3", level: "4eme", sequence: 6, activity: 3, title: "Relevés et Analyses des données de la station météo", legacy: false },
  { id: "4eme/sequence-6/activite-4", level: "4eme", sequence: 6, activity: 4, title: "Exploiter une table de données", legacy: false },
  { id: "4eme/sequence-6/activite-5", level: "4eme", sequence: 6, activity: 5, title: "Documents ressources - Séquence 6", legacy: false },
  { id: "4eme/sequence-7/activite-1", level: "4eme", sequence: 7, activity: 1, title: "Fiche de lancement de séquence ", legacy: false },
  { id: "4eme/sequence-7/activite-2", level: "4eme", sequence: 7, activity: 2, title: "Analyser le réseau existant – Identifier les causes de dysfonctionnement", legacy: false },
  { id: "4eme/sequence-7/activite-3", level: "4eme", sequence: 7, activity: 3, title: "Configurer un réseau mixte filaire et sans fil avec des postes supplémentaires", legacy: false },
  { id: "4eme/sequence-7/activite-4", level: "4eme", sequence: 7, activity: 4, title: "Documents ressources - Séquence 7", legacy: false },
  { id: "4eme/sequence-8/activite-1", level: "4eme", sequence: 8, activity: 1, title: "Fiche de lancement — Toy Rescue", legacy: false },
  { id: "4eme/sequence-8/activite-2", level: "4eme", sequence: 8, activity: 2, title: "Démontage et identification des composants", legacy: false },
  { id: "4eme/sequence-8/activite-3", level: "4eme", sequence: 8, activity: 3, title: "Réparation et remise en état", legacy: false },
  { id: "4eme/sequence-9/activite-1", level: "4eme", sequence: 9, activity: 1, title: "Histoire et évolution du jeu vidéo", legacy: false },
  { id: "4eme/sequence-9/activite-2", level: "4eme", sequence: 9, activity: 2, title: "Conception et game design", legacy: false },
  { id: "4eme/sequence-9/activite-3", level: "4eme", sequence: 9, activity: 3, title: "Programmation du jeu", legacy: false },
  { id: "4eme/sequence-10/activite-1", level: "4eme", sequence: 10, activity: 1, title: "Découverte et analyse du robot", legacy: false },
  { id: "4eme/sequence-10/activite-2", level: "4eme", sequence: 10, activity: 2, title: "Modifications et adaptations", legacy: false },
  { id: "4eme/sequence-10/activite-3", level: "4eme", sequence: 10, activity: 3, title: "Programmation des missions", legacy: false },
  { id: "5eme/sequence-1/activite-1", level: "5eme", sequence: 1, activity: 1, title: "Comment afficher sur mon ordinateur la page de garde stockée sur le serveur du collège ?", legacy: true },
  { id: "5eme/sequence-1/activite-2", level: "5eme", sequence: 1, activity: 2, title: "Comment se connecter au réseau du collège ?", legacy: true },
  { id: "5eme/sequence-1/activite-3", level: "5eme", sequence: 1, activity: 3, title: "Comment simuler la circulation des informations dans un réseau local comme celui du collège ?", legacy: true },
  { id: "5eme/sequence-1/activite-4", level: "5eme", sequence: 1, activity: 4, title: "Fiches de connaissance sur les réseaux informatiques", legacy: false },
  { id: "5eme/sequence-1/activite-5", level: "5eme", sequence: 1, activity: 5, title: "Comment créer une page de garde pour mon document ?", legacy: false },
  { id: "5eme/sequence-2/activite-1", level: "5eme", sequence: 2, activity: 1, title: "Organiser ses données dans un environnement numérique", legacy: true },
  { id: "5eme/sequence-2/activite-2", level: "5eme", sequence: 2, activity: 2, title: "Choisir un format de fichier et gérer les droits d'accès", legacy: true },
  { id: "5eme/sequence-2/activite-3", level: "5eme", sequence: 2, activity: 3, title: "Agir face aux usages dangereux du numérique", legacy: true },
  { id: "5eme/sequence-2/activite-4", level: "5eme", sequence: 2, activity: 4, title: "Se protéger et protéger ses données", legacy: true },
  { id: "5eme/sequence-3/activite-1", level: "5eme", sequence: 3, activity: 1, title: "Comprendre l'évolution des outils d'écriture", legacy: true },
  { id: "5eme/sequence-4/activite-1", level: "5eme", sequence: 4, activity: 1, title: "La souris informatique : interactions, contraintes et ergonomie", legacy: true },
  { id: "5eme/sequence-5/activite-1", level: "5eme", sequence: 5, activity: 1, title: "Comment choisir un objet performant et respectueux de l'environnement ?", legacy: true },
  { id: "5eme/sequence-5/activite-2", level: "5eme", sequence: 5, activity: 2, title: "Le choix d'une lampe performante et qui prend soin de la planète", legacy: true },
  { id: "5eme/sequence-6/activite-1", level: "5eme", sequence: 6, activity: 1, title: "Fiche ressource Activité 3 Critères 5emes ", legacy: true },
  { id: "5eme/sequence-6/activite-2", level: "5eme", sequence: 6, activity: 2, title: "Identifier les étapes du cycle de vie d’un OST ", legacy: true },
  { id: "5eme/sequence-6/activite-3", level: "5eme", sequence: 6, activity: 3, title: "Identifier et mesurer les critères de performance ", legacy: true },
  { id: "5eme/sequence-6/activite-4", level: "5eme", sequence: 6, activity: 4, title: "Fiche ressource Activité 3 Critères 5emes ", legacy: false },
  { id: "5eme/sequence-7/activite-1", level: "5eme", sequence: 7, activity: 1, title: " Lancement de séquence – Alimenter un habitat en énergie ", legacy: false },
  { id: "5eme/sequence-7/activite-2", level: "5eme", sequence: 7, activity: 2, title: " Identifier les différentes formes d’énergies « Reconnaître les différentes formes d’énergie ", legacy: false },
  { id: "5eme/sequence-7/activite-3", level: "5eme", sequence: 7, activity: 3, title: " Identifier des constituants de la chaîne d’énergie d’un objet technique ", legacy: false },
  { id: "5eme/sequence-7/activite-4", level: "5eme", sequence: 7, activity: 4, title: "Ressources", legacy: false },
];

const BY_ID: ReadonlyMap<string, ActivityEntry> = new Map(ACTIVITIES.map((a) => [a.id, a]));

/** Format d'un identifiant d'activité (contrôle syntaxique avant toute recherche). */
export const ACTIVITY_ID_PATTERN = /^[345]eme\/sequence-\d{1,2}\/activite-\d{1,2}$/;

/** Activité correspondant à un identifiant, ou `undefined` si l'identifiant est inconnu. */
export function getActivity(id: unknown): ActivityEntry | undefined {
  if (typeof id !== 'string' || !ACTIVITY_ID_PATTERN.test(id)) return undefined;
  return BY_ID.get(id);
}

/** Activité correspondant au chemin d'une page (« /4eme/sequence-1/activite-2/ »), sinon `undefined`. */
export function getActivityFromPath(pathname: string): ActivityEntry | undefined {
  return getActivity(pathname.replace(/^\/+|\/+$/g, ''));
}

/**
 * 37 corrigés retenus (audit du 2026-12-06) : PDF présent dans le bucket sous le nom `<id>.pdf`,
 * dans une séquence dont la numérotation des PDF est cohérente avec celle du site.
 * Le contenu des PDF n'a pas été lu : un contrôle par sondage reste recommandé.
 */
export const CORRIGES_RETENUS: readonly string[] = [
  '5eme/sequence-7/activite-1',
  '5eme/sequence-7/activite-2',
  '5eme/sequence-7/activite-3',
  '4eme/sequence-1/activite-1',
  '4eme/sequence-1/activite-2',
  '4eme/sequence-2/activite-1',
  '4eme/sequence-2/activite-2',
  '4eme/sequence-3/activite-1',
  '4eme/sequence-3/activite-2',
  '4eme/sequence-3/activite-3',
  '4eme/sequence-4/activite-1',
  '4eme/sequence-4/activite-2',
  '4eme/sequence-4/activite-3',
  '4eme/sequence-5/activite-1',
  '4eme/sequence-5/activite-2',
  '4eme/sequence-5/activite-3',
  '4eme/sequence-7/activite-1',
  '4eme/sequence-7/activite-2',
  '4eme/sequence-7/activite-3',
  '4eme/sequence-9/activite-1',
  '4eme/sequence-9/activite-2',
  '4eme/sequence-9/activite-3',
  '3eme/sequence-2/activite-1',
  '3eme/sequence-2/activite-2',
  '3eme/sequence-2/activite-3',
  '3eme/sequence-3/activite-1',
  '3eme/sequence-3/activite-2',
  '3eme/sequence-4/activite-1',
  '3eme/sequence-5/activite-1',
  '3eme/sequence-6/activite-1',
  '3eme/sequence-6/activite-2',
  '3eme/sequence-7/activite-1',
  '3eme/sequence-7/activite-2',
  '3eme/sequence-8/activite-1',
  '3eme/sequence-8/activite-2',
  '3eme/sequence-8/activite-3',
  '3eme/sequence-10/activite-1',
];

/**
 * 10 correspondances INCERTAINES : le bucket contient des PDF en trop dans ces séquences
 * (activite-0 ou numéros absents du site), signe d'une numérotation différente.
 * À NE PAS activer avant vérification visuelle du contenu des PDF.
 */
export const CORRIGES_INCERTAINS: readonly string[] = [
  '4eme/sequence-6/activite-1',
  '4eme/sequence-6/activite-2',
  '4eme/sequence-6/activite-3',
  '4eme/sequence-8/activite-1',
  '4eme/sequence-8/activite-2',
  '4eme/sequence-8/activite-3',
  '4eme/sequence-10/activite-1',
  '4eme/sequence-10/activite-2',
  '4eme/sequence-10/activite-3',
  '3eme/sequence-9/activite-1',
];

/**
 * Corrigés ACTIVÉS sur le site : `ClassLayout` affiche `CorrectionUnlock` sur ces activités.
 * N'y ajouter un identifiant qu'APRÈS l'insertion de sa ligne dans `public.corrections`
 * (sinon l'élève obtiendrait « Accès au corrigé impossible. » avec un code pourtant valide).
 * 2026-12-06 : 37 lignes insérées dans Supabase (les 37 corrigés retenus) ; activés ici le 2026-12-07.
 */
export const CORRIGES_ACTIFS: readonly string[] = [
  '5eme/sequence-7/activite-1',
  '5eme/sequence-7/activite-2',
  '5eme/sequence-7/activite-3',
  '4eme/sequence-1/activite-1',
  '4eme/sequence-1/activite-2',
  '4eme/sequence-2/activite-1',
  '4eme/sequence-2/activite-2',
  '4eme/sequence-3/activite-1',
  '4eme/sequence-3/activite-2',
  '4eme/sequence-3/activite-3',
  '4eme/sequence-4/activite-1',
  '4eme/sequence-4/activite-2',
  '4eme/sequence-4/activite-3',
  '4eme/sequence-5/activite-1',
  '4eme/sequence-5/activite-2',
  '4eme/sequence-5/activite-3',
  '4eme/sequence-7/activite-1',
  '4eme/sequence-7/activite-2',
  '4eme/sequence-7/activite-3',
  '4eme/sequence-9/activite-1',
  '4eme/sequence-9/activite-2',
  '4eme/sequence-9/activite-3',
  '3eme/sequence-2/activite-1',
  '3eme/sequence-2/activite-2',
  '3eme/sequence-2/activite-3',
  '3eme/sequence-3/activite-1',
  '3eme/sequence-3/activite-2',
  '3eme/sequence-4/activite-1',
  '3eme/sequence-5/activite-1',
  '3eme/sequence-6/activite-1',
  '3eme/sequence-6/activite-2',
  '3eme/sequence-7/activite-1',
  '3eme/sequence-7/activite-2',
  '3eme/sequence-8/activite-1',
  '3eme/sequence-8/activite-2',
  '3eme/sequence-8/activite-3',
  '3eme/sequence-10/activite-1',
];

/** Vrai si `ClassLayout` doit afficher le composant de corrigé existant sur cette activité. */
export function shouldShowCorrection(activity: ActivityEntry | undefined): activity is ActivityEntry {
  return Boolean(activity && !activity.legacy && CORRIGES_ACTIFS.includes(activity.id));
}
