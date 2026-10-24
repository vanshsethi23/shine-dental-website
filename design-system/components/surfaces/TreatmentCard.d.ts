import * as React from 'react';

/**
 * A treatment in the clinic's list. Encodes the house copy shape: benefit verb →
 * what it is → the outcome you get, in one or two sentences.
 */
export interface TreatmentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Full treatment name, abbreviation included — "Root Canal Treatment (RCT)" */
  name: string;
  /** One or two sentences, ending on the outcome */
  description: string;
  /** Lucide icon name */
  icon?: string;
  href?: string;
  tone?: 'white' | 'paper';
}
export function TreatmentCard(props: TreatmentCardProps): JSX.Element;
