import * as React from 'react';

/**
 * The clinic's action. Primary is Shine Blue and there is one per view — almost
 * always "Book an appointment". Pill radius, darkens on hover, never fades.
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  /** primary = Shine Blue fill · secondary = white with blue border · ghost = text only · onBlue = white fill for use on blue bands */
  variant?: 'primary' | 'secondary' | 'ghost' | 'onBlue';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  /** Full-width — mobile forms and the fixed call bar only */
  block?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Renders an <a> when set */
  href?: string;
  as?: 'button' | 'a';
}
export function Button(props: ButtonProps): JSX.Element;
