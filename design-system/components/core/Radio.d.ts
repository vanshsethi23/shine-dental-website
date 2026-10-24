import * as React from 'react';

/** Circular single-choice control — first visit vs returning patient, morning vs evening. */
export interface RadioProps {
  label?: React.ReactNode;
  name?: string;
  value?: string;
  checked?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  disabled?: boolean;
  id?: string;
  style?: React.CSSProperties;
}
export function Radio(props: RadioProps): JSX.Element;
