/**
 * LOT F, phase 4 : icône SVG de l'interface (composants React). Mêmes tracés que Icon.astro
 * (src/data/icons.ts). Décorative (aria-hidden) : le sens est porté par le texte voisin.
 */
import type { CSSProperties } from 'react';
import { ICONS, FILLED_ICONS } from '../data/icons';

interface Props {
  name: string;
  size?: string;
  className?: string;
  style?: CSSProperties;
}

export default function Icon({ name, size = '1em', className, style }: Props) {
  const filled = FILLED_ICONS.has(name);
  return (
    <svg
      className={className ? `ico ${className}` : 'ico'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'inline-block', verticalAlign: '-0.14em', flexShrink: 0, ...style }}
      dangerouslySetInnerHTML={{ __html: ICONS[name] ?? '' }}
    />
  );
}
