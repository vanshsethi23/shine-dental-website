import * as React from 'react';

/**
 * Any Lucide glyph, stroked in currentColor. Outline only, 2px, round caps —
 * never filled, never two-tone, never given its own colour.
 * This icon set is a flagged substitution: the brand pack contains no icons.
 */
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon name in kebab-case, e.g. "calendar-check", "phone", "chevron-down" */
  name: string;
  /** 20 inline · 24 in buttons · 32 in feature blocks */
  size?: number;
}
export function Icon(props: IconProps): JSX.Element;
