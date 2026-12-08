// LOT 8 — Sommaire « Dans cette activité » : l'exclusion des pages historiques protégées est explicite
// et doit correspondre exactement à la liste des pages historiques (lecture seule des données).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const composant = readFileSync(join(ROOT, 'src/components/ActivitySection.astro'), 'utf8');
const bloc = composant.match(/const SOMMAIRE_EXCLUS = new Set\(\[([\s\S]*?)\]\);/);
const exclus = bloc ? [...bloc[1].matchAll(/'([^']+)'/g)].map((x) => x[1]).sort() : [];
const historiques = [...readFileSync(join(ROOT, 'src/data/activityCorrections.ts'), 'utf8')
  .matchAll(/id: "([^"]+)"[^}]*legacy: true/g)].map((x) => x[1]).sort();

test('la liste d\'exclusion du sommaire est exactement celle des 14 pages historiques protégées', () => {
  assert.equal(historiques.length, 14);
  assert.deepEqual(exclus, historiques);
});

const DIST = join(ROOT, 'dist');
const built = existsSync(join(DIST, 'index.html'));

test('site construit : aucun sommaire sur les 14 pages historiques protégées', { skip: !built && 'lancer npm run build avant' }, () => {
  for (const id of historiques) {
    const html = readFileSync(join(DIST, id, 'index.html'), 'utf8');
    assert.ok(!html.includes('sommaire-activite'), id);
  }
});
