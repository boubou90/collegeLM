#!/usr/bin/env node
/**
 * Prépare l'activation de corrigés pour le système EXISTANT (CorrectionUnlock + unlock-correction).
 *
 *   node --experimental-strip-types scripts/corrections/generer-codes.ts --dossier <dossier privé hors du dépôt>
 *        [--ids 4eme/sequence-1/activite-1,4eme/sequence-1/activite-2]
 *
 * Par défaut : les 37 corrigés retenus (CORRIGES_RETENUS). Produit, dans le dossier indiqué :
 *   - codes-corriges-<horodatage>.csv      codes EN CLAIR (pour l'enseignant), droits 600
 *   - insertion-corriges-<horodatage>.sql  empreintes bcrypt SEULES, à exécuter dans Supabase, droits 600
 *
 * Garanties :
 *   - n'exécute rien dans Supabase ; n'affiche jamais un code ;
 *   - refuse un dossier situé dans le dépôt, et n'écrase jamais un fichier ;
 *   - refuse les 14 activités historiques de 5ème, les 10 correspondances incertaines et tout
 *     identifiant inconnu du registre ;
 *   - le SQL n'insère que si aucune ligne n'existe pour l'activité (`on conflict do nothing`) ET
 *     si le PDF `<id>.pdf` existe dans le bucket : les 14 lignes existantes ne peuvent pas être modifiées.
 */
import { randomInt } from 'node:crypto';
import { existsSync, mkdirSync, realpathSync, writeFileSync, chmodSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import bcrypt from 'bcryptjs';
import {
  ACTIVITIES,
  CORRIGES_INCERTAINS,
  CORRIGES_RETENUS,
  getActivity,
} from '../../src/data/activityCorrections.ts';

const BCRYPT_COST = 10; // même coût que 13 des 14 empreintes existantes ($2b$10$)
const CODE_LENGTH = 10;
// Sans caractères ambigus (0/o, 1/l/i) ; minuscules et chiffres seulement (la comparaison est
// sensible à la casse) ; premier caractère numérique (pas de majuscule automatique sur mobile).
const DIGITS = '23456789';
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const REPO_ROOT = realpathSync(resolve(import.meta.dirname, '..', '..'));

function fail(message: string): never {
  console.error(`Erreur : ${message}`);
  process.exit(1);
}

function argument(name: string): string | undefined {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
}

export function generateCode(): string {
  let code = DIGITS[randomInt(DIGITS.length)];
  while (code.length < CODE_LENGTH) code += ALPHABET[randomInt(ALPHABET.length)];
  return code;
}

const sqlString = (value: string) => `'${value.replace(/'/g, "''")}'`;
const csvField = (value: string) => `"${value.replace(/"/g, '""')}"`;

// ── Arguments ──
const folderArg = argument('--dossier');
if (!folderArg) fail('indiquer --dossier <dossier privé hors du dépôt>.');
const folder = resolve(folderArg);
const insideRepo = (p: string) => p === REPO_ROOT || p.startsWith(REPO_ROOT + sep);
const OUTSIDE_ONLY = 'le dossier de sortie doit être situé HORS du dépôt (les codes ne doivent jamais y être écrits).';
// Vérification AVANT toute création de dossier, puis à nouveau sur le chemin réel (liens symboliques).
if (insideRepo(folder) || (existsSync(folder) && insideRepo(realpathSync(folder)))) fail(OUTSIDE_ONLY);

const idsArg = argument('--ids');
const ids = idsArg ? idsArg.split(',').map((s) => s.trim()).filter(Boolean) : [...CORRIGES_RETENUS];
if (ids.length === 0) fail('aucune activité à traiter.');
if (new Set(ids).size !== ids.length) fail('identifiant en double dans la liste.');
for (const id of ids) {
  const activity = getActivity(id);
  if (!activity) fail(`activité inconnue du registre : ${id}`);
  if (activity.legacy) fail(`${id} fait partie des 14 corrigés historiques de 5ème : refusé.`);
  if (CORRIGES_INCERTAINS.includes(id)) fail(`${id} est une correspondance incertaine : vérification visuelle requise.`);
}

// Dossier créé seulement après validation complète des arguments.
mkdirSync(folder, { recursive: true, mode: 0o700 });
const realFolder = realpathSync(folder);
if (insideRepo(realFolder)) fail(OUTSIDE_ONLY);

// ── Génération ──
const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\..+$/, '').replace('T', '-');
const csvPath = join(realFolder, `codes-corriges-${stamp}.csv`);
const sqlPath = join(realFolder, `insertion-corriges-${stamp}.sql`);
for (const p of [csvPath, sqlPath]) if (existsSync(p)) fail(`le fichier existe déjà : ${p}`);

const titles = new Map(ACTIVITIES.map((a) => [a.id, a.title]));
const rows = ids.map((id) => {
  const code = generateCode();
  return { id, title: titles.get(id) ?? '', code, hash: bcrypt.hashSync(code, BCRYPT_COST), pdf: `${id}.pdf` };
});
if (new Set(rows.map((r) => r.code)).size !== rows.length) fail('collision de codes, relancer.');

const csv = ['activity_id;intitule;code', ...rows.map((r) => [r.id, r.title, r.code].map(csvField).join(';'))].join('\n') + '\n';

const sql = `-- Activation de ${rows.length} corrigés — système existant (table public.corrections).
-- Généré le ${new Date().toISOString()} par scripts/corrections/generer-codes.ts.
-- Contient UNIQUEMENT des empreintes bcrypt (aucun code en clair).
-- À exécuter manuellement dans l'éditeur SQL du projet Supabase des corrigés, après relecture.
--
-- Garde-fous :
--   * on conflict (activity_id) do nothing : aucune ligne existante (dont les 14 de 5ème) n'est modifiée ;
--   * insertion seulement si le PDF <activity_id>.pdf existe dans le bucket privé « corrections ».

-- 1. Avant : nombre de lignes (attendu : 14 tant qu'aucune activation n'a eu lieu)
select count(*) as lignes_avant from public.corrections;

-- 2. Insertion (une seule instruction, donc atomique)
insert into public.corrections (activity_id, active, access_code_hash, pdf_path)
select v.activity_id, true, v.access_code_hash, v.pdf_path
from (values
${rows.map((r) => `  (${sqlString(r.id)}, ${sqlString(r.pdf)}, ${sqlString(r.hash)})`).join(',\n')}
) as v(activity_id, pdf_path, access_code_hash)
where exists (
  select 1 from storage.objects o
  where o.bucket_id = 'corrections' and o.name = v.pdf_path
)
on conflict (activity_id) do nothing
returning activity_id;

-- 3. Après : contrôle (sans afficher les empreintes)
select count(*) as lignes_apres,
       count(*) filter (where active) as actives
from public.corrections;
`;

writeFileSync(csvPath, csv, { mode: 0o600, flag: 'wx' });
writeFileSync(sqlPath, sql, { mode: 0o600, flag: 'wx' });
chmodSync(csvPath, 0o600);
chmodSync(sqlPath, 0o600);

console.log(`${rows.length} codes générés (non affichés).`);
console.log(`Codes en clair (privé) : ${csvPath}`);
console.log(`SQL, empreintes seules  : ${sqlPath}`);
