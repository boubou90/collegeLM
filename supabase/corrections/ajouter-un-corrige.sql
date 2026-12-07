-- Modèle : activer le corrigé d'UNE activité (système unique, table public.corrections).
-- À exécuter manuellement dans l'éditeur SQL de Supabase, après avoir vérifié le PDF dans le
-- bucket privé « corrections ». Pour plusieurs activités : scripts/corrections/generer-codes.ts.
--
-- Remplacer les trois valeurs entre chevrons :
--   <ACTIVITY_ID>  identifiant de l'activité, ex. 4eme/sequence-1/activite-2
--   <PDF_PATH>     doit valoir <ACTIVITY_ID>.pdf, ex. 4eme/sequence-1/activite-2.pdf
--   <HASH_BCRYPT>  empreinte produite par : node scripts/corrections/hacher-code.mjs
--                  (ne jamais écrire le code en clair ici)

-- A. Nouveau corrigé : n'agit que si l'activité n'a AUCUNE ligne (active ou inactive).
--    Les 14 corrigés historiques de 5ème, qui ont déjà leur ligne, ne peuvent donc pas être touchés.
insert into public.corrections (activity_id, active, access_code_hash, pdf_path)
select '<ACTIVITY_ID>', true, '<HASH_BCRYPT>', '<PDF_PATH>'
where '<ACTIVITY_ID>' ~ '^[345]eme/sequence-[0-9]{1,2}/activite-[0-9]{1,2}$'
  and '<PDF_PATH>' = '<ACTIVITY_ID>' || '.pdf'
  and '<HASH_BCRYPT>' ~ '^\$2[aby]\$[0-9]{2}\$.{53}$'
  and exists (select 1 from storage.objects o
              where o.bucket_id = 'corrections' and o.name = '<PDF_PATH>')
on conflict (activity_id) do nothing
returning activity_id, active;
-- Aucune ligne renvoyée : une ligne existe déjà pour cette activité (utiliser B si elle est
-- inactive), ou une condition n'est pas remplie (format, chemin, empreinte, PDF absent).

-- B. Réactiver un corrigé INACTIF existant (jamais un corrigé actif, jamais l'un des 14 historiques).
update public.corrections
set active = true, access_code_hash = '<HASH_BCRYPT>', pdf_path = '<PDF_PATH>'
where activity_id = '<ACTIVITY_ID>'
  and active = false
  and '<PDF_PATH>' = '<ACTIVITY_ID>' || '.pdf'
  and '<HASH_BCRYPT>' ~ '^\$2[aby]\$[0-9]{2}\$.{53}$'
  and exists (select 1 from storage.objects o
              where o.bucket_id = 'corrections' and o.name = '<PDF_PATH>')
  and activity_id not in (
    '5eme/sequence-1/activite-1', '5eme/sequence-1/activite-2', '5eme/sequence-1/activite-3',
    '5eme/sequence-2/activite-1', '5eme/sequence-2/activite-2', '5eme/sequence-2/activite-3',
    '5eme/sequence-2/activite-4', '5eme/sequence-3/activite-1', '5eme/sequence-4/activite-1',
    '5eme/sequence-5/activite-1', '5eme/sequence-5/activite-2', '5eme/sequence-6/activite-1',
    '5eme/sequence-6/activite-2', '5eme/sequence-6/activite-3')
returning activity_id, active;
-- updated_at est mis à jour automatiquement par le déclencheur existant trg_corrections_updated_at.

-- Contrôle (ne montre ni l'empreinte ni le code) :
select activity_id, active, pdf_path, updated_at
from public.corrections
where activity_id = '<ACTIVITY_ID>';
