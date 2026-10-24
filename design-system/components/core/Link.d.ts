import * as React from 'react';

/** Inline and standalone links. Darkens and gains a full-strength underline on hover. */
export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: React.ReactNode;
  href?: string;
  /** White treatment for blue and navy bands */
  onBlue?: boolean;
  /** Adds the Lucide arrow-right glyph — for "Read more" style links */
  arrow?: boolean;
}
export function Link(props: LinkProps): JSX.Element;
