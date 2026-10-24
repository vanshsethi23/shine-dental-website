import * as React from 'react';

/** A 1px blue-tinted rule. Grey rules are wrong in this brand, even at low opacity. */
export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  tone?: 'soft' | 'base' | 'strong' | 'onDark';
}
export function Divider(props: DividerProps): JSX.Element;
