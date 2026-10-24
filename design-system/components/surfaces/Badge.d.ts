import * as React from 'react';

/** Small pill for status and one-word qualifiers — "Open today", "Confirmed", "Single visit". */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  tone?: 'blue' | 'navy' | 'yellow' | 'success' | 'caution' | 'danger';
}
export function Badge(props: BadgeProps): JSX.Element;
