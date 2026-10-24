import * as React from 'react';

/** Eyebrow + headline + yellow rule + optional intro. The standard opener for every marketing section. */
export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: React.ReactNode;
  /** One or two sentences, capped at 62 characters per line */
  intro?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
  /** The 48×4px Signal Yellow rule under the headline */
  rule?: boolean;
}
export function SectionHeading(props: SectionHeadingProps): JSX.Element;
