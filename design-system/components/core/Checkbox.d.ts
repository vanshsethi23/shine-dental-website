import * as React from 'react';

/** Square 22px checkbox with the Lucide check glyph — consent lines and multi-select. */
export interface CheckboxProps {
  label?: React.ReactNode;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
export function Checkbox(props: CheckboxProps): JSX.Element;
