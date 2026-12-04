/**
 * LOT F, phase 4 : jeu d'icônes de l'interface (remplace les emojis d'interface, voir
 * .claude/rapports/lotF-phase1/inventaire-emojis.md). Dessin propre au site : grille 24 × 24,
 * trait de 1,75 px en currentColor (suit la couleur du texte, du niveau et du thème).
 * Les emojis pédagogiques (cours, fiches, cartes de notions) ne sont PAS concernés.
 */
export const ICONS: Record<string, string> = {
  book: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5Z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/>',
  'book-open': '<path d="M3 5h5a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H3Z"/><path d="M21 5h-5a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h6Z"/>',
  pencil: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19Z"/><path d="M14.5 6.5l3 3"/>',
  clipboard: '<rect x="5" y="4.5" width="14" height="16.5" rx="1"/><path d="M9 3h6v3H9Z"/><path d="M9 11h6M9 15h4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z"/>',
  bolt: '<path d="M13 2.5 4.5 14H11l-1 7.5L18.5 10H12Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.7 5.5 3.7 9s-1.2 6.5-3.7 9c-2.5-2.5-3.7-5.5-3.7-9S9.5 5.5 12 3Z"/>',
  laptop: '<rect x="4.5" y="5" width="15" height="10.5" rx="1"/><path d="M2.5 19h19"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 8V4.5"/><circle cx="12" cy="3.5" r="1"/><path d="M9.5 12.5v1M14.5 12.5v1M9.5 16.5h5M3 12v3M21 12v3"/>',
  home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
  chart: '<path d="M4 20.5h16"/><path d="M6.5 17V11h3v6ZM11 17V6.5h3V17ZM15.5 17v-4h3v4Z"/>',
  signal: '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  wrench: '<path d="M14.5 3.5a5 5 0 0 0-4.6 6.8L3.5 16.7V20.5h3.8l6.4-6.4A5 5 0 0 0 20.5 9.5l-3 1.2-2.7-2.7 1.2-3A5 5 0 0 0 14.5 3.5Z"/>',
  ruler: '<path d="M4 20V4l16 16Z"/><path d="M8 16v-4l4 4Z"/><path d="M4 8h2M4 12h2"/>',
  sprout: '<path d="M12 21v-8"/><path d="M12 13c0-4.2 3-7 8-7 0 4.2-3 7-8 7Z"/><path d="M12 15.5c0-3.2-2.4-5.5-7-5.5 0 3.2 2.4 5.5 7 5.5Z"/>',
  cap: '<path d="M2 9.5 12 4.5l10 5-10 5Z"/><path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5"/><path d="M22 9.5v4.5"/>',
  rocket: '<path d="M9.5 14.5 6.5 11.5C8.5 5.5 13.5 3 20.5 3.5 21 10.5 18.5 15.5 12.5 17.5Z"/><circle cx="15" cy="9" r="1.6"/><path d="M6.5 14c-1.6.8-2.8 3.2-3 6.5 3.3-.2 5.7-1.4 6.5-3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2"/><path d="M10 2.5h4M18.5 6.5l1.5-1.5"/>',
  hourglass: '<path d="M6 3h12M6 21h12"/><path d="M7.5 3v3.5L12 12l4.5-5.5V3M7.5 21v-3.5L12 12l4.5 5.5V21"/>',
  folder: '<path d="M3.5 6.5a1 1 0 0 1 1-1h5l2 2h8a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1Z"/>',
  flask: '<path d="M9 3h6M10 3v6.5L4.8 18.6A1.6 1.6 0 0 0 6.2 21h11.6a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3"/><path d="M7.5 15h9"/>',
  puzzle: '<path d="M10 3.5a2 2 0 0 1 4 0V6h4.5v4.5H16a2 2 0 0 0 0 4h2.5V19H14v-2.5a2 2 0 0 0-4 0V19H5.5v-4.5H8a2 2 0 0 0 0-4H5.5V6H10Z"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.7"/><path d="M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><path d="M12 7.6h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10.5" rx="1"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  check: '<path d="M4.5 12.5 9.5 17.5 19.5 6.5"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8 5.2-5.6"/>',
  'x-circle': '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  star: '<path d="M12 3.2 14.7 8.8l6.1.8-4.5 4.2 1.2 6L12 16.9l-5.5 2.9 1.2-6-4.5-4.2 6.1-.8Z"/>',
  trophy: '<path d="M8 3.5h8V9a4 4 0 0 1-8 0Z"/><path d="M8 5.5H4.5v1.5A3 3 0 0 0 8 10M16 5.5h3.5v1.5A3 3 0 0 1 16 10"/><path d="M12 13v3.5M8 21h8M9.5 21v-2.5h5V21"/>',
  refresh: '<path d="M20 11A8 8 0 0 0 5.6 6.4L4 8"/><path d="M4 3.5V8h4.5"/><path d="M4 13a8 8 0 0 0 14.4 4.6L20 16"/><path d="M20 20.5V16h-4.5"/>',
  sparkles: '<path d="M11 3.5l1.7 4.3L17 9.5l-4.3 1.7L11 15.5l-1.7-4.3L5 9.5l4.3-1.7Z"/><path d="M18 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/>',
  'thumb-up': '<path d="M7.5 10.5V21H4V10.5Z"/><path d="M7.5 10.5 11 3.5a2 2 0 0 1 2.6 2.3L12.8 9.5H19a2 2 0 0 1 2 2.3l-1.3 7.5a2 2 0 0 1-2 1.7H7.5"/>',
  heart: '<path d="M12 20.5s-7.5-4.6-9.2-9.3A4.8 4.8 0 0 1 12 7.5a4.8 4.8 0 0 1 9.2 3.7C19.5 15.9 12 20.5 12 20.5Z"/>',
  teacher: '<rect x="9" y="3.5" width="12" height="9" rx="1"/><circle cx="6" cy="9.5" r="2.5"/><path d="M2 21v-2.5a4 4 0 0 1 8 0V21"/><path d="M10 15.5l3.5-3"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3.5"/>',
  gift: '<rect x="3.5" y="8" width="17" height="4.5" rx="1"/><path d="M5 12.5V21h14v-8.5M12 8v13"/><path d="M12 8C10.5 4.5 6.5 4 6.5 6.3 6.5 8 10 8 12 8Zm0 0c1.5-3.5 5.5-4 5.5-1.7C17.5 8 14 8 12 8Z"/>',
  box: '<path d="M3.5 7.5 12 3.5l8.5 4v9L12 20.5l-8.5-4Z"/><path d="M3.5 7.5 12 11.5l8.5-4M12 11.5v9"/>',
};

/** Icônes pleines (remplissage en currentColor, sans trait). */
export const FILLED_ICONS = new Set(['star', 'heart']);

export type IconName = keyof typeof ICONS;
