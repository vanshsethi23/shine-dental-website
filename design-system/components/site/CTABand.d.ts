import * as React from 'react';

export interface CTAAction { label: string; onClick?: () => void }

/** The one full-bleed blue or navy band on a page — the booking prompt. One per page, no more. */
export interface CTABandProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  action?: CTAAction;
  secondary?: CTAAction;
  tone?: 'blue' | 'navy';
}
export function CTABand(props: CTABandProps): JSX.Element;
