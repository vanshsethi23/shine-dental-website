import * as React from 'react';

/** The all-caps label above a section heading. 12px is the floor — never smaller. */
export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  /** Switches to Signal Yellow for blue and navy bands */
  onDark?: boolean;
}
export function Eyebrow(props: EyebrowProps): JSX.Element;
