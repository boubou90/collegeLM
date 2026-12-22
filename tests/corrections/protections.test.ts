// Protection du système existant de 5ème, sécurité du stockage et contrôle du site construit.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ACTIVITIES, CORRIGES_ACTIFS } from '../../src/data/activityCorrections.ts';

const ROOT = process.cwd();
const REFERENCE = '2a75879'; // commit de référence du système protégé de 5ème
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');
const gitShow = (rev: string, p: string) => execFileSync('git', ['show', `${rev}:${p}`], { cwd: ROOT, encoding: 'utf8' });

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

test('la fonction protégée unlock-correction est identique à la référence', () => {
  assert.equal(read('netlify/functions/unlock-correction.ts'), gitShow(REFERENCE, 'netlify/functions/unlock-correction.ts'));
});

test('CorrectionUnlock.tsx est identique à la version livrée (5 couleurs autorisées seulement)', () => {
  assert.equal(read('src/components/CorrectionUnlock.tsx'), gitShow('HEAD', 'src/components/CorrectionUnlock.tsx'));
  const diff = execFileSync('git', ['diff', REFERENCE, 'HEAD', '--', 'src/components/CorrectionUnlock.tsx'], { cwd: ROOT, encoding: 'utf8' })
    .split('\n').filter((l) => /^[-+][^-+]/.test(l));
  assert.equal(diff.length, 10, '5 lignes remplacées (couleurs) depuis la référence');
});

// Seule modification autorisée d'une page protégée : retrait des deux liens PDF morts de la 5e S1 A3
// (mapping-reseau.pdf et correction-mapping.pdf, absents de public/). Le bloc exact est retiré de la version
// de référence avant comparaison : toute autre différence dans cette page fait toujours échouer le test.
const AUTORISE: Record<string, string> = {
  '5eme/sequence-1/activite-3': [
    '  },',
    '  {',
    '    title: "Exercice de mapping réseau",',
    '    pdfUrl: "/documents/5eme/sequence-1/activite-3/mapping-reseau.pdf"',
    '  },',
    '  {',
    '    title: "Correction du mapping",',
    '    pdfUrl: "/documents/5eme/sequence-1/activite-3/correction-mapping.pdf"',
    '',
  ].join('\n'),
};

test('les 14 pages du système protégé sont inchangées', () => {
  for (const a of ACTIVITIES.filter((x) => x.legacy)) {
    const file = `src/pages/${a.id}.astro`;
    const reference = gitShow('HEAD', file);
    const retrait = AUTORISE[a.id];
    assert.equal(read(file), retrait ? reference.replace(retrait, '') : reference, file);
  }
});

test('5e S1 A3 : les deux liens PDF morts sont retirés, le reste de la page protégée est conservé', () => {
  const page = read('src/pages/5eme/sequence-1/activite-3.astro');
  assert.ok(!/mapping-reseau\.pdf|correction-mapping\.pdf/.test(page), 'aucun lien vers les deux PDF absents');
  assert.ok(page.includes('pdfUrl: "/documents/5eme/sequence-1/activite-3/activite-3.pdf"'), 'document de l\'activité conservé');
  assert.ok(existsSync(join(ROOT, 'public/documents/5eme/sequence-1/activite-3/activite-3.pdf')), 'PDF de l\'activité présent');
  assert.match(page, /<CorrectionUnlock\s+client:load\s+activityId="5eme\/sequence-1\/activite-3"\s+\/>/, 'formulaire de correction conservé');
  assert.equal((page.match(/pdfUrl:/g) ?? []).length, 1, 'un seul document listé');
});

test('les 7 variables CSS protégées sont inchangées', () => {
  const VARS = ['--text', '--card-bg', '--border-color', '--heading', '--primary-dark', '--primary-solid', '--primary-solid-hover'];
  const defs = (src: string) => VARS.map((v) => (src.match(new RegExp(`${v}\\s*:[^;]+;`, 'g')) ?? []).join('|'));
  for (const file of ['src/layouts/Layout.astro', 'src/styles/tokens.css']) {
    assert.deepEqual(defs(read(file)), defs(gitShow('HEAD', file)), file);
  }
});

test('dépendances et script protégés toujours déclarés', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.dependencies['@supabase/supabase-js']);
  assert.ok(pkg.dependencies['bcryptjs']);
  assert.equal(pkg.scripts.migrate, 'node scripts/migrate-users.js');
});

test('aucun PDF de corrigé d\'activité n\'est publié dans public/', () => {
  // Les sujets de Brevet corrigés (public/documents/3eme/brevet/) sont publics par choix éditorial :
  // ce ne sont pas des corrigés d'activités. Tout autre PDF « corrigé » serait une fuite.
  const pdfs = walk(join(ROOT, 'public'))
    .map((p) => p.slice(ROOT.length + 1))
    .filter((p) => /\.pdf$/i.test(p) && /corrig|correction/i.test(p) && !p.startsWith('public/documents/3eme/brevet/'));
  assert.deepEqual(pdfs, []);
  assert.ok(!existsSync(join(ROOT, 'public/corrections')));
});

test('système unique : aucune fonction ni composant parallèle, ClassLayout réutilise CorrectionUnlock', () => {
  const functions = readdirSync(join(ROOT, 'netlify/functions')).sort();
  assert.deepEqual(functions, ['unlock-correction.ts'], 'seule la fonction existante doit être présente');
  for (const p of ['src/components/ActivityCorrection.astro', 'src/lib/correctionAccess.ts', 'netlify/functions/correction-access.ts']) {
    assert.ok(!existsSync(join(ROOT, p)), `${p} ne doit plus être dans le dépôt (archivé)`);
  }
  const layout = read('src/layouts/ClassLayout.astro');
  assert.match(layout, /import CorrectionUnlock from '\.\.\/components\/CorrectionUnlock\.tsx';/);
  assert.match(layout, /<CorrectionUnlock client:load activityId=\{correctionActivity\.id\} \/>/);
  for (const f of walk(join(ROOT, 'src'))) {
    assert.ok(!readFileSync(f, 'utf8').includes('correction-access'), `référence au système parallèle dans ${f}`);
  }
});

// ── Contrôles sur le site construit (après `npm run build`) ──
const DIST = join(ROOT, 'dist');
const built = existsSync(join(DIST, 'index.html'));
const ISLAND = /<astro-island[^>]*component-url="\/_astro\/CorrectionUnlock[^"]*"[^>]*>/g;

test('site construit : formulaire existant sur les 14 pages historiques + les corrigés activés, nulle part ailleurs',
  { skip: !built && 'lancer npm run build avant' }, () => {
  const expected = new Set([...ACTIVITIES.filter((a) => a.legacy).map((a) => a.id), ...CORRIGES_ACTIFS]);
  for (const a of ACTIVITIES) {
    const h = readFileSync(join(DIST, a.id, 'index.html'), 'utf8');
    const islands = h.match(ISLAND) ?? [];
    if (expected.has(a.id)) {
      assert.equal(islands.length, 1, `${a.id} : exactement un formulaire attendu`);
      assert.ok(islands[0].includes(`&quot;activityId&quot;:[0,&quot;${a.id}&quot;]`), `${a.id} : activityId transmis`);
      assert.ok(islands[0].includes('client="load"'), `${a.id} : même hydratation que le système existant`);
    } else {
      assert.equal(islands.length, 0, `${a.id} : aucun formulaire tant que le corrigé n'est pas activé`);
    }
  }
  const activityPages = new Set(ACTIVITIES.map((a) => join(DIST, a.id, 'index.html')));
  for (const p of walk(DIST).filter((f) => f.endsWith('.html') && !activityPages.has(f))) {
    assert.equal((readFileSync(p, 'utf8').match(ISLAND) ?? []).length, 0, p);
  }
});

test('site construit : aucune clé, URL de stockage ni chemin de corrigé exposé', { skip: !built && 'lancer npm run build avant' }, () => {
  const files = walk(DIST).filter((p) => /\.(html|js|css|json|txt|xml)$/.test(p));
  for (const p of files) {
    const t = readFileSync(p, 'utf8');
    for (const forbidden of ['supabase.co', 'service_role', 'SERVICE_ROLE', 'pdf_path', 'access_code_hash', 'storage/v1/object']) {
      assert.ok(!t.includes(forbidden), `${forbidden} trouvé dans ${p.slice(DIST.length)}`);
    }
  }
});
