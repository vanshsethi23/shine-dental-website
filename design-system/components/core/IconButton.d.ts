import * as React from 'react';

/** A single unlabelled glyph in a circle. Permitted only for phone, WhatsApp, location, menu and close. */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide icon name, e.g. "phone" */
  name: string;
  /** Accessible label — required, since there is no visible text */
  label: string;
  variant?: 'ghost' | 'filled' | 'onBlue';
  /** Visual diameter in px; the hit target never drops below 44 */
  size?: number;
}
export function IconButton(props: IconButtonProps): JSX.Element;
