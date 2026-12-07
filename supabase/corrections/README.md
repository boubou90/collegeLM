# Corrigés des activités — un seul système

Le site utilise **un seul système de corrigés**, celui mis en place pour la 5ème, réutilisé tel quel pour les autres activités :

| Élément | Rôle | Modifié par l'extension ? |
|---|---|---|
| `src/components/CorrectionUnlock.tsx` | formulaire « Code d'accès » et lien vers le PDF | **non** |
| `netlify/functions/unlock-correction.ts` | vérifie le code (bcrypt) et renvoie une URL signée de 5 minutes | **non** |
| Table Supabase `public.corrections` | `activity_id` (unique), `active`, `access_code_hash`, `pdf_path` | données seulement (nouvelles lignes) |
| Bucket privé `corrections` | les PDF, au chemin `<activity_id>.pdf` | **non** |
| `src/layouts/ClassLayout.astro` | affiche `CorrectionUnlock` sur les activités de `CORRIGES_ACTIFS` | oui (raccordement central) |
| `src/data/activityCorrections.ts` | registre des 83 activités et listes des corrigés | oui |

Les 14 activités de 5ème historiques intègrent le composant directement dans leur page. Elles ne sont jamais concernées par `ClassLayout`, et leurs lignes ne sont jamais modifiées.

## Identifiant d'une activité

C'est le chemin de sa page, sans les « / » de début et de fin. Par exemple, la page `/4eme/sequence-1/activite-2/` a pour identifiant `4eme/sequence-1/activite-2`, et son PDF est `4eme/sequence-1/activite-2.pdf`.

## Activer des corrigés

1. **Vérifier** que le PDF `<activity_id>.pdf` est le bon corrigé de l'activité, dans le tableau de bord Supabase, Storage → `corrections`.
2. **Générer les codes**, un par activité, dans un dossier privé **hors du dépôt** :
   ```
   node --experimental-strip-types scripts/corrections/generer-codes.ts --dossier ~/Documents/corriges-prives
   ```
   - Par défaut, le script traite les 37 corrigés retenus (`CORRIGES_RETENUS`).
   - Pour une liste précise : `--ids <id1>,<id2>`.
   - Il produit `codes-corriges-*.csv`, les codes **en clair**, réservés à l'enseignant.
   - Il produit aussi `insertion-corriges-*.sql`, qui ne contient **que des empreintes bcrypt**.
   - Ces deux fichiers ne sont lisibles que par toi. Ils ne doivent jamais être ajoutés au dépôt.
3. **Relire, puis exécuter** `insertion-corriges-*.sql` dans l'éditeur SQL de Supabase.
   - Chaque ligne n'est insérée que si l'activité n'a encore **aucune** ligne et si le PDF existe.
   - Aucune ligne existante ne peut être modifiée.
4. **Activer sur le site** :
   - ajouter les identifiants insérés à `CORRIGES_ACTIFS` (dans `src/data/activityCorrections.ts`) ;
   - `npm test`, `npm run build`, prévisualisation, puis publication.

**L'ordre compte** : on insère d'abord dans Supabase, on active sur le site ensuite. Dans l'ordre inverse, un code valide donnerait « Accès au corrigé impossible. ».

Pour une activité isolée, ou pour **réactiver** un corrigé désactivé, utiliser plutôt `ajouter-un-corrige.sql`, avec une empreinte produite par `node scripts/corrections/hacher-code.mjs`.

Pour **désactiver** un corrigé :
- en base : `update public.corrections set active = false where activity_id = '…';`
- sur le site : retirer son identifiant de `CORRIGES_ACTIFS`.

## Corrigés en attente

| Liste (dans `activityCorrections.ts`) | Contenu |
|---|---|
| `CORRIGES_RETENUS` (37) | PDF présent, numérotation cohérente : prêts à activer |
| `CORRIGES_INCERTAINS` (10) | 4ème S6, S8 et S10, 3ème S9 : numérotation des PDF différente de celle du site. **Ne pas activer avant vérification visuelle** ; le générateur les refuse |
| 22 activités | aucun PDF : rien n'est affiché |

## Schéma et sécurité

- **Aucune migration n'est nécessaire.** La contrainte `UNIQUE (activity_id)` garantit déjà une seule ligne par activité.
- **Accès** : le bucket est privé, la RLS est active et aucune politique ne donne accès aux visiteurs. Seules les fonctions serveur, avec la clé de service, lisent la table et signent les URL.
- **Codes** : jamais stockés en clair ; seule l'empreinte bcrypt (`$2b$10$…`) est en base.
- **Contrôles en lecture seule** : `verifications.sql`.
