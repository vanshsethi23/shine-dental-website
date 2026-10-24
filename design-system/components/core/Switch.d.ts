import * as React from 'react';

/** Immediate on/off — language toggle, reminder preferences. Not a form-submit control. */
export interface SwitchProps {
  label?: React.ReactNode;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
export function Switch(props: SwitchProps): JSX.Element;
