-- Vérifications en LECTURE SEULE du système de corrigés (aucune modification).
-- Dans l'éditeur SQL de Supabase, exécuter les requêtes UNE PAR UNE (sélectionner la requête
-- puis « Run selected ») : en exécutant tout le fichier, seul le dernier résultat s'affiche.

-- 1. Bucket privé (public = false), types et taille maximale.
select id, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'corrections';

-- 2. RLS active sur la table et sur le stockage.
select n.nspname as schema, c.relname as table_name,
       c.relrowsecurity as rls_active, c.relforcerowsecurity as rls_forcee
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where (n.nspname, c.relname) in (('public', 'corrections'), ('storage', 'objects'), ('storage', 'buckets'));

-- 3. Politiques et leurs CONDITIONS : aucune ne doit ouvrir « corrections » (table ou bucket)
--    aux rôles anon / authenticated / public. Attendu aujourd'hui : aucune ligne.
select schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
from pg_policies
where (schemaname = 'public' and tablename = 'corrections')
   or (schemaname = 'storage' and tablename in ('objects', 'buckets'));

-- 4. Droits SQL effectifs sur la table (la RLS sans politique bloque anon/authenticated
--    même s'ils ont des droits SQL ; service_role contourne la RLS par conception).
select r.rolname,
       has_table_privilege(r.rolname, 'public.corrections', 'SELECT') as lecture,
       has_table_privilege(r.rolname, 'public.corrections', 'INSERT') as insertion,
       has_table_privilege(r.rolname, 'public.corrections', 'UPDATE') as modification,
       has_table_privilege(r.rolname, 'public.corrections', 'DELETE') as suppression,
       r.rolbypassrls as contourne_rls
from pg_roles r
where r.rolname in ('anon', 'authenticated', 'service_role')
order by 1;

-- 5. Unicité : contrainte UNIQUE (activity_id) présente (une seule ligne par activité).
select conname, pg_get_constraintdef(oid) as definition
from pg_constraint
where conrelid = 'public.corrections'::regclass and contype = 'u';

-- 6. Corrigés actifs par classe (sans empreinte ni code).
select split_part(activity_id, '/', 1) as classe, count(*) as corriges_actifs
from public.corrections
where active
group by 1
order by 1;

-- 7. Corrigés actifs dont le PDF est absent du bucket (attendu : aucune ligne).
select c.activity_id
from public.corrections c
where c.active
  and not exists (select 1 from storage.objects o
                  where o.bucket_id = 'corrections' and o.name = c.pdf_path);

-- 8. Format : identifiant, chemin <activity_id>.pdf et empreinte bcrypt (comptages seulement).
select count(*) filter (where activity_id !~ '^[345]eme/sequence-[0-9]{1,2}/activite-[0-9]{1,2}$') as identifiants_invalides,
       count(*) filter (where pdf_path <> activity_id || '.pdf') as chemins_non_conformes,
       count(*) filter (where access_code_hash !~ '^\$2[aby]\$[0-9]{2}\$.{53}$') as empreintes_invalides,
       count(*) as lignes
from public.corrections;

-- 9. Les 14 corrigés historiques de 5ème : tous actifs, PDF présent (S6 A3 : PDF manquant connu).
select v.activity_id,
       exists (select 1 from public.corrections c
               where c.activity_id = v.activity_id and c.active) as actif,
       exists (select 1 from public.corrections c
               join storage.objects o on o.bucket_id = 'corrections' and o.name = c.pdf_path
               where c.activity_id = v.activity_id and c.active) as pdf_present
from (values
  ('5eme/sequence-1/activite-1'), ('5eme/sequence-1/activite-2'), ('5eme/sequence-1/activite-3'),
  ('5eme/sequence-2/activite-1'), ('5eme/sequence-2/activite-2'), ('5eme/sequence-2/activite-3'),
  ('5eme/sequence-2/activite-4'), ('5eme/sequence-3/activite-1'), ('5eme/sequence-4/activite-1'),
  ('5eme/sequence-5/activite-1'), ('5eme/sequence-5/activite-2'), ('5eme/sequence-6/activite-1'),
  ('5eme/sequence-6/activite-2'), ('5eme/sequence-6/activite-3')
) as v(activity_id)
order by 1;
