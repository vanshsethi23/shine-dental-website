import * as React from 'react';

/**
 * The default surface: white, 12px radius, 1px --line-soft border and --shadow-2.
 * Border *and* a whisper of shadow — never one or the other.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** paper drops the shadow — use inside Cool Paper sections */
  tone?: 'white' | 'paper';
  /** Lifts to --shadow-3 on hover, for cards that are links */
  interactive?: boolean;
  padding?: number | string;
}
export function Card(props: CardProps): JSX.Element;
