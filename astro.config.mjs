import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

// ── Date de dernière modification réelle de chaque page (sitemap) ─────────────
// = date du dernier commit Git touchant le fichier source de la page (et, pour les quiz,
//   leurs données). Si l'historique Git est absent ou partiel (clone « shallow »), aucune
//   date n'est publiée plutôt qu'une date fausse.
function git(args) {
  try { return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); }
  catch { return ''; }
}
const GIT_HISTORY_OK = git(['rev-parse', '--is-shallow-repository']) === 'false';

function sourceFilesFor(pathname) {
  const p = decodeURIComponent(pathname).replace(/^\/|\/$/g, '');
  const quiz = p.match(/^([345]eme)\/sequence-\d+\/quiz$/);
  if (quiz) return [`src/pages/${quiz[1]}/sequence-[n]/quiz.astro`, 'src/data/quizData.ts'];
  const quiz2 = p.match(/^([345]eme)\/sequence-\d+\/quiz-2$/);
  if (quiz2) return [`src/pages/${quiz2[1]}/sequence-[n]/quiz-2.astro`, 'src/data/quizData.ts'];
  if (p === '') return ['src/pages/index.astro'];
  return [`src/pages/${p}.astro`, `src/pages/${p}/index.astro`].filter((f) => existsSync(f));
}

function lastModified(url) {
  if (!GIT_HISTORY_OK) return undefined;
  const dates = sourceFilesFor(new URL(url).pathname)
    .map((f) => git(['log', '-1', '--format=%cI', '--', f]))
    .filter(Boolean)
    .sort();
  return dates.length ? dates[dates.length - 1] : undefined;
}

// Pages en noindex,follow exclues du sitemap (pages ressources sans contenu propre, audit AdSense).
const SITEMAP_EXCLUDED = ['/3eme/sequence-1/resources/', '/4eme/sequence-2/resources/'];

export default defineConfig({
  site: 'https://collegelouisemichel.net',
  integrations: [
    react(),
    tailwind(),
    sitemap({
      // Quiz de révision générale 3ème S2-S9 : même questionnaire que S10, pages en noindex,follow
      // (LOT 3 ter) → absents du sitemap. Le quiz S10 reste indexable.
      filter: (page) => !/\/3eme\/sequence-[2-9]\/quiz\/$/.test(page),
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        // Pages ressources orphelines en noindex,follow (audit AdSense) : exclues du sitemap
        // (une entrée sans retour est ignorée par @astrojs/sitemap).
        if (SITEMAP_EXCLUDED.some((path) => item.url.endsWith(path))) return undefined;
        const lastmod = lastModified(item.url);
        if (lastmod) item.lastmod = lastmod;
        else delete item.lastmod;
        return item;
      },
    })
  ],
  output: 'static',
  // Les URL publiques se terminent par « / » (format des pages, canonicals et sitemap).
  // 'always' fait respecter cette forme en développement : un lien sans slash y est signalé.
  trailingSlash: 'always',
  build: {
    minify: true,
    treeshake: true,
    inlineStylesheets: 'auto'
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    },
    remotePatterns: [{ protocol: 'https' }]
  },
  vite: {
    build: {
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom']
          }
        }
      }
    }
  }
});
