import * as React from 'react';

export interface HeroAction { label: string; onClick?: () => void }

/**
 * Page opener: eyebrow, display headline, yellow rule, one paragraph, up to two
 * actions, and media on the right. White background — never a gradient.
 */
export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  /** A MediaPlaceholder or an <img> — omit for a text-only page header */
  media?: React.ReactNode;
}
export function Hero(props: HeroProps): JSX.Element;
