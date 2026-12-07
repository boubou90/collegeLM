// Outil local de préparation des corrigés : empreinte bcrypt compatible avec les fonctions serveur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import bcrypt from 'bcryptjs';

test('hacher-code.mjs produit une empreinte bcrypt vérifiable, sans réafficher le code', () => {
  const exemple = 'valeur-fictive-de-test'; // jamais un vrai code
  const out = execFileSync('node', ['scripts/corrections/hacher-code.mjs'], { input: `${exemple}\n`, encoding: 'utf8' });
  const hash = out.trim();
  assert.match(hash, /^\$2[aby]\$10\$.{53}$/);
  assert.ok(!out.includes(exemple));
  assert.ok(bcrypt.compareSync(exemple, hash));
  assert.ok(!bcrypt.compareSync('autre-valeur', hash));
});

// ── Générateur de codes (préparation de l'activation, aucun accès à Supabase) ──
import { mkdtempSync, readdirSync, readFileSync, statSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CORRIGES_INCERTAINS, CORRIGES_RETENUS } from '../../src/data/activityCorrections.ts';

const GEN = ['--experimental-strip-types', '--no-warnings', 'scripts/corrections/generer-codes.ts'];
const run = (args: string[]) => {
  try {
    return { ok: true, out: execFileSync('node', [...GEN, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }) };
  } catch (e) {
    return { ok: false, out: String((e as { stderr?: string }).stderr ?? e) };
  }
};

test('generer-codes : 37 codes privés hors du dépôt, SQL avec empreintes seules et garde-fous', () => {
  const dir = mkdtempSync(join(tmpdir(), 'corriges-test-'));
  try {
    const r = run(['--dossier', dir]);
    assert.ok(r.ok, r.out);
    const files = readdirSync(dir);
    const csvName = files.find((f) => f.startsWith('codes-corriges-'))!;
    const sqlName = files.find((f) => f.startsWith('insertion-corriges-'))!;
    for (const f of [csvName, sqlName]) assert.equal(statSync(join(dir, f)).mode & 0o777, 0o600, `${f} doit être privé`);
    const lines = readFileSync(join(dir, csvName), 'utf8').trim().split('\n').slice(1);
    const codes = lines.map((l) => l.split(';')[2].replace(/"/g, ''));
    const ids = lines.map((l) => l.split(';')[0].replace(/"/g, ''));
    assert.deepEqual(ids, [...CORRIGES_RETENUS]);
    assert.equal(new Set(codes).size, 37);
    for (const c of codes) assert.match(c, /^[2-9][a-hjkmnp-z2-9]{9}$/);
    const sql = readFileSync(join(dir, sqlName), 'utf8');
    for (const c of codes) assert.ok(!sql.includes(c), 'aucun code en clair dans le SQL');
    for (const c of codes) assert.ok(!r.out.includes(c), 'aucun code affiché');
    assert.match(sql, /on conflict \(activity_id\) do nothing/);
    assert.match(sql, /o\.bucket_id = 'corrections' and o\.name = v\.pdf_path/);
    assert.ok(!/\b(update|delete|drop|alter|truncate|grant|revoke)\b/i.test(sql.replace(/^--.*$/gm, '')), 'insertion seulement');
    const hashes = [...sql.matchAll(/\('([^']+)', '([^']+)', '(\$2b\$10\$[^']{53})'\)/g)];
    assert.equal(hashes.length, 37);
    hashes.forEach(([, id, pdf, hash], i) => {
      assert.equal(id, CORRIGES_RETENUS[i]);
      assert.equal(pdf, `${id}.pdf`);
      if (i < 5) assert.ok(bcrypt.compareSync(codes[i], hash), `empreinte vérifiable pour ${id}`);
    });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('generer-codes : refuse un dossier dans le dépôt, un historique, un incertain, un inconnu', () => {
  const dir = mkdtempSync(join(tmpdir(), 'corriges-test-'));
  try {
    assert.equal(run(['--dossier', 'tests']).ok, false);
    assert.equal(run(['--dossier', dir, '--ids', '5eme/sequence-1/activite-1']).ok, false);
    assert.equal(run(['--dossier', dir, '--ids', CORRIGES_INCERTAINS[0]]).ok, false);
    assert.equal(run(['--dossier', dir, '--ids', '4eme/sequence-99/activite-1']).ok, false);
    assert.equal(readdirSync(dir).length, 0, 'aucun fichier écrit en cas de refus');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
