// Registre des activités : exhaustif, cohérent avec les pages réelles, identifiants stables.
// Lancer : npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  ACTIVITIES, CORRIGES_ACTIFS, CORRIGES_INCERTAINS, CORRIGES_RETENUS,
  getActivity, getActivityFromPath, shouldShowCorrection,
} from '../../src/data/activityCorrections.ts';

const ROOT = process.cwd();
const LEVELS = ['5eme', '4eme', '3eme'] as const;

/** Pages d'activité réellement présentes : src/pages/<niveau>/sequence-N/activite-M.astro */
function activityPagesOnDisk(): Map<string, string> {
  const pages = new Map<string, string>();
  for (const level of LEVELS) {
    const levelDir = join(ROOT, 'src/pages', level);
    for (const seq of readdirSync(levelDir)) {
      if (!/^sequence-\d+$/.test(seq)) continue;
      for (const file of readdirSync(join(levelDir, seq))) {
        const m = file.match(/^(activite-\d+)\.astro$/);
        if (m) pages.set(`${level}/${seq}/${m[1]}`, readFileSync(join(levelDir, seq, file), 'utf8'));
      }
    }
  }
  return pages;
}

const pages = activityPagesOnDisk();

test('le registre contient exactement les activités présentes sur le disque', () => {
  const registry = new Set(ACTIVITIES.map((a) => a.id));
  const disk = new Set(pages.keys());
  assert.deepEqual([...disk].filter((id) => !registry.has(id)), [], 'activités absentes du registre');
  assert.deepEqual([...registry].filter((id) => !disk.has(id)), [], 'activités du registre sans page');
  assert.equal(ACTIVITIES.length, 83);
});

test('répartition par classe : 21 en 5ème, 39 en 4ème, 23 en 3ème', () => {
  const count = (l: string) => ACTIVITIES.filter((a) => a.level === l).length;
  assert.equal(count('5eme'), 21);
  assert.equal(count('4eme'), 39);
  assert.equal(count('3eme'), 23);
});

test('identifiants uniques, au format stable, cohérents avec niveau / séquence / activité', () => {
  assert.equal(new Set(ACTIVITIES.map((a) => a.id)).size, ACTIVITIES.length);
  for (const a of ACTIVITIES) {
    assert.equal(a.id, `${a.level}/sequence-${a.sequence}/activite-${a.activity}`);
    assert.ok(a.title.trim().length > 0, `intitulé vide pour ${a.id}`);
  }
});

test('les 14 activités du système protégé de 5ème sont marquées legacy, avec le même activityId', () => {
  const legacyOnDisk = [...pages].filter(([, src]) => src.includes('<CorrectionUnlock')).map(([id]) => id).sort();
  const legacyInRegistry = ACTIVITIES.filter((a) => a.legacy).map((a) => a.id).sort();
  assert.equal(legacyOnDisk.length, 14);
  assert.deepEqual(legacyInRegistry, legacyOnDisk);
  for (const id of legacyOnDisk) {
    assert.ok(id.startsWith('5eme/'));
    assert.ok(pages.get(id)!.includes(`activityId="${id}"`), `activityId inattendu pour ${id}`);
  }
});

test('recherche par identifiant et par chemin de page', () => {
  assert.equal(getActivity('4eme/sequence-1/activite-2')?.level, '4eme');
  assert.equal(getActivityFromPath('/3eme/sequence-1/activite-1/')?.id, '3eme/sequence-1/activite-1');
  assert.equal(getActivity('4eme/sequence-99/activite-1'), undefined);
  assert.equal(getActivity('../../etc/passwd'), undefined);
  assert.equal(getActivity(42), undefined);
  assert.equal(getActivityFromPath('/4eme/sequence-1/'), undefined);
});

test('aucune page d\'activité hors des 14 historiques n\'intègre elle-même le composant (raccordement par ClassLayout)', () => {
  for (const [id, src] of pages) {
    const legacy = getActivity(id)!.legacy;
    assert.equal(src.includes('CorrectionUnlock'), legacy, id);
  }
  assert.ok(existsSync(join(ROOT, 'src/layouts/ClassLayout.astro')));
});

test('37 corrigés retenus et 10 incertains : listes disjointes, connues du registre, hors des 14 historiques', () => {
  assert.equal(CORRIGES_RETENUS.length, 37);
  assert.equal(CORRIGES_INCERTAINS.length, 10);
  assert.equal(new Set(CORRIGES_RETENUS).size, 37);
  assert.equal(new Set(CORRIGES_INCERTAINS).size, 10);
  for (const id of [...CORRIGES_RETENUS, ...CORRIGES_INCERTAINS]) {
    const a = getActivity(id);
    assert.ok(a, `inconnu : ${id}`);
    assert.equal(a!.legacy, false, `historique : ${id}`);
  }
  assert.deepEqual(CORRIGES_RETENUS.filter((id) => CORRIGES_INCERTAINS.includes(id)), []);
  const byLevel = (l: string) => CORRIGES_RETENUS.filter((id) => id.startsWith(l)).length;
  assert.deepEqual([byLevel('5eme'), byLevel('4eme'), byLevel('3eme')], [3, 19, 15]);
  const incByLevel = (l: string) => CORRIGES_INCERTAINS.filter((id) => id.startsWith(l)).length;
  assert.deepEqual([incByLevel('5eme'), incByLevel('4eme'), incByLevel('3eme')], [0, 9, 1]);
});

test('corrigés activés : uniquement parmi les retenus, jamais un incertain ni un historique', () => {
  for (const id of CORRIGES_ACTIFS) {
    assert.ok(CORRIGES_RETENUS.includes(id), `${id} n\'est pas dans les corrigés retenus`);
  }
  assert.equal(new Set(CORRIGES_ACTIFS).size, CORRIGES_ACTIFS.length);
  for (const a of ACTIVITIES) {
    assert.equal(shouldShowCorrection(a), !a.legacy && CORRIGES_ACTIFS.includes(a.id), a.id);
  }
  assert.equal(shouldShowCorrection(undefined), false);
});
