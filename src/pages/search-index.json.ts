/**
 * Index de recherche du site, généré au build à partir des données réelles :
 * - titres et descriptions : src/data/seoMeta.ts (rédigés d'après le contenu de chaque page) ;
 * - quiz : src/data/quizData.ts (titre réel du quiz, nombre réel de questions) ;
 * - mots-clés : notions « Ce que je dois retenir » (champs `term`) présentes dans la source de la page.
 * Seules les URL dont le fichier de page existe sont indexées.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { seoMeta, quizMeta, extraQuizMeta, LEVEL_LABEL } from '../data/seoMeta';
import { quizData, extraQuizData } from '../data/quizData';

export interface SearchEntry {
  url: string;
  title: string;
  description: string;
  level: string;
  type: string;
  keywords: string[];
}

const PAGES_DIR = join(process.cwd(), 'src', 'pages');

function sourceFile(url: string): string | undefined {
  const p = url.replace(/^\/|\/$/g, '');
  const candidates = p === '' ? ['index.astro'] : [`${p}.astro`, `${p}/index.astro`];
  return candidates.map((c) => join(PAGES_DIR, c)).find((f) => existsSync(f));
}

function keywordsOf(file: string | undefined): string[] {
  if (!file) return [];
  const src = readFileSync(file, 'utf8');
  const terms = [...src.matchAll(/\bterm:\s*(["'`])(.*?)\1/g)].map((m) => m[2].trim());
  return [...new Set(terms)].slice(0, 12);
}

function levelOf(url: string): string {
  const m = url.match(/^\/([345]eme)\//);
  return m ? LEVEL_LABEL[m[1]] : 'Tous niveaux';
}

function typeOf(url: string): string {
  if (/\/quiz\/$/.test(url)) return 'Quiz';
  if (/\/activite-\d+\/$/.test(url)) return 'Activité';
  if (/\/sequence-\d+\/$/.test(url)) return 'Séquence';
  if (/\/(resources|evaluation)\/$/.test(url)) return 'Ressources';
  if (/^\/[345]eme\/$/.test(url)) return 'Niveau';
  if (url.includes('/cours/')) return 'Cours';
  if (url.includes('/brevet')) return 'Brevet';
  if (url.includes('/orientation')) return 'Orientation';
  if (url.includes('/revisions')) return 'Révisions';
  if (url.startsWith('/actualites/')) return 'Actualité';
  return 'Page';
}

// Exclus : pages sans contenu pédagogique (institutionnelles) ; page de ressources dont tous les documents sont introuvables.
const EXCLUDED = new Set(['/politique-confidentialite/', '/a-propos/', '/contact/', '/mentions-legales/', '/4eme/sequence-2/resources/', '/3eme/sequence-1/resources/']);

export function GET() {
  const entries: SearchEntry[] = [];

  for (const [url, meta] of Object.entries(seoMeta)) {
    if (EXCLUDED.has(url)) continue;
    const file = sourceFile(url);
    if (!file) continue; // pas de page réelle : pas d'entrée
    entries.push({
      url,
      title: meta.title.replace(/\s+–\s+[345]ème$/, ''),
      description: meta.description,
      level: levelOf(url),
      type: typeOf(url),
      keywords: keywordsOf(file),
    });
  }

  for (const [level, byLevel] of Object.entries(quizData)) {
    for (const [n, quiz] of Object.entries(byLevel)) {
      const meta = quizMeta(level, Number(n), quiz.questions.length);
      // Quiz 3ème 2-9 : questionnaire commun de révision générale → numéro de séquence ajouté (comme le h1).
      const shared = level === '3eme' && Number(n) >= 2 && Number(n) <= 9;
      entries.push({
        url: `/${level}/sequence-${n}/quiz/`,
        title: shared ? `Quiz : ${quiz.title} — séquence ${n}` : `Quiz : ${quiz.title}`,
        description: meta.description,
        level: LEVEL_LABEL[level] ?? level,
        type: 'Quiz',
        keywords: [],
      });
    }
  }

  // Seconds quiz de séquence (LOT 3 ter)
  for (const [level, byLevel] of Object.entries(extraQuizData)) {
    for (const [n, quiz] of Object.entries(byLevel)) {
      entries.push({
        url: `/${level}/sequence-${n}/quiz-2/`,
        title: `Quiz 2 : ${quiz.title}`,
        description: extraQuizMeta(level, Number(n), quiz.questions.length).description,
        level: LEVEL_LABEL[level] ?? level,
        type: 'Quiz',
        keywords: [],
      });
    }
  }

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
