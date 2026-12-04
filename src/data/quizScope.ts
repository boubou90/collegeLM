/**
 * Présentation fidèle de la portée de certains quiz (LOT 3 bis).
 * Les questions ne sont pas modifiées (src/data/quizData.ts) : ce fichier décrit seulement
 * ce que le quiz évalue réellement, pour ne pas laisser croire qu'il couvre toute la séquence.
 *
 * - revision : questionnaire de révision générale (et non quiz spécifique à la séquence) ;
 *   `shared` = questionnaire identique sur plusieurs séquences.
 * - partial  : quiz lié à la séquence mais qui n'en couvre qu'une partie ; `notions` résume
 *   les thèmes des questions, `notCovered` ce que le quiz n'aborde pas.
 */
export interface QuizScope {
  kind: 'revision' | 'partial';
  shared?: boolean;
  note: string;
  notions?: string[];
  notCovered?: string;
  /** Fin de la phrase « N questions pour vérifier ce que tu as retenu … » dans le quiz interactif. */
  scopeLabel: string;
}

const REVISION_3EME = (n: number): QuizScope => ({
  kind: 'revision',
  shared: true,
  note: `Ce quiz est une révision générale du programme de technologie de 3ème : les mêmes questions sont proposées dans les séquences 2 à 10. Il n'évalue pas spécifiquement la séquence ${n}.`,
  scopeLabel: 'sur le programme de technologie de 3ème',
});

export const quizScope: Record<string, Record<number, QuizScope>> = {
  '3eme': {
    2: REVISION_3EME(2), 3: REVISION_3EME(3), 4: REVISION_3EME(4), 5: REVISION_3EME(5),
    6: REVISION_3EME(6), 7: REVISION_3EME(7), 8: REVISION_3EME(8), 9: REVISION_3EME(9),
    10: {
      kind: 'revision',
      note: 'Révision générale du programme de technologie de 3ème pour préparer l\'épreuve du Brevet.',
      scopeLabel: 'sur le programme de technologie de 3ème',
    },
  },
  '5eme': {
    2: {
      kind: 'partial',
      note: 'Ce quiz porte sur une partie de la séquence : il n\'évalue pas l\'ensemble de ses activités.',
      notions: [
        'mots de passe (robustesse, réutilisation)',
        'hameçonnage et messages suspects',
        'logiciels malveillants, antivirus et mises à jour',
        'sauvegarde des données et cloud',
        'cyberviolence et signalement',
        'données personnelles, RGPD et droit à l\'oubli',
        'navigation sécurisée (HTTPS, sites fiables)',
      ],
      notCovered: 'l\'organisation des fichiers et dossiers, les formats de fichiers et les droits d\'accès (activités 1 et 2)',
      scopeLabel: 'sur la sécurité numérique',
    },
    3: {
      kind: 'partial',
      note: 'Ce quiz porte sur l\'évolution des objets techniques en général : il n\'évalue pas spécifiquement l\'étude des outils d\'écriture menée dans la séquence.',
      notions: [
        'invention et innovation',
        'évolution, classement et comparaison des objets techniques',
        'fonction technique et principe technique',
        'besoin, bête à cornes et contraintes',
        'cycle de vie et obsolescence',
        'matériaux et miniaturisation',
      ],
      notCovered: 'les familles et lignées des outils d\'écriture étudiés en activité',
      scopeLabel: 'sur l\'évolution des objets techniques',
    },
    6: {
      kind: 'partial',
      note: 'Ce quiz porte sur les critères de performance et l\'environnement de façon générale : il n\'évalue pas l\'ensemble des activités de la séquence.',
      notions: [
        'critères de performance',
        'cycle de vie, analyse du cycle de vie (ACV) et éco-conception',
        'empreinte carbone, recyclage et règle des 3R',
        'énergies renouvelables',
        'classe énergétique, labels et consommation en veille',
        'mesure de la consommation électrique et bilan énergétique',
      ],
      notCovered: 'les mesures sur les ampoules (flux lumineux, efficacité lumineuse) réalisées en activité',
      scopeLabel: 'sur les critères de performance et l\'environnement',
    },
  },
};

export function getQuizScope(level: string, seq: number): QuizScope | undefined {
  return quizScope[level]?.[seq];
}
