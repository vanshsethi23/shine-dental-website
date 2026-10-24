import * as React from 'react';

/** A single number with its caption — years in practice, treatments offered, clinic hours. */
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  value: React.ReactNode;
  label: string;
  onDark?: boolean;
}
export function Stat(props: StatProps): JSX.Element;
