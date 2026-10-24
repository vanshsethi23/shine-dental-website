import * as React from 'react';

/**
 * The badge, optionally locked up with the wordmark. Minimum badge size 44px;
 * clear space 25% of the diameter. Never place it on Shine Blue — the ring vanishes.
 */
export interface LogoProps extends React.HTMLAttributes<HTMLElement> {
  /** Badge diameter in px — 44 minimum */
  size?: number;
  /** Show the typographic wordmark beside the badge */
  wordmark?: boolean;
  /** White wordmark for navy surfaces */
  onDark?: boolean;
  /** Second line becomes "Your Smile · Our Passion" instead of "& Implant Centre" */
  tagline?: boolean;
  /** Path to the badge PNG, relative to the page that renders it */
  src?: string;
  href?: string;
}
export function Logo(props: LogoProps): JSX.Element;
