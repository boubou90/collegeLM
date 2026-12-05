// Construction du fil d'Ariane visible (LOT 5, phase 2). Exécuté au build uniquement.
// Un segment intermédiaire n'est un lien que si la page existe (ex. /3eme/cours/ n'existe pas).
// Les données structurées BreadcrumbList de ClassLayout ne sont pas générées ici (inchangées).
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { crumbLabel } from '../data/navigation';

export interface Crumb {
  label: string;
  href: string;
  link: boolean;     // lien cliquable (page existante, hors page courante)
  current: boolean;  // page courante (aria-current="page")
}

function pageExists(path: string): boolean {
  const base = join(process.cwd(), 'src', 'pages', path);
  return existsSync(`${base}.astro`) || existsSync(join(base, 'index.astro'));
}

export function buildCrumbs(pathname: string): Crumb[] {
  const segs = pathname.split('/').filter(Boolean);
  const crumbs: Crumb[] = [{ label: 'Accueil', href: '/', link: segs.length > 0, current: segs.length === 0 }];
  let acc = '';
  segs.forEach((seg, i) => {
    acc += `/${seg}`;
    const last = i === segs.length - 1;
    crumbs.push({ label: crumbLabel(seg), href: `${acc}/`, link: !last && pageExists(acc), current: last });
  });
  return crumbs;
}

/** Liens « parents » déjà proposés par le fil d'Ariane de la page. */
export function crumbParentHrefs(pathname: string): string[] {
  return buildCrumbs(pathname).filter((c) => c.link).map((c) => c.href);
}
