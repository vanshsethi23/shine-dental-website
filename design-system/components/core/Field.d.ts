import * as React from 'react';

/** Label + control + hint/error wrapper. Every form control in the system sits inside one. */
export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  htmlFor?: string;
  /** Helper text in Clinical Grey, e.g. "We only use this to confirm your slot." */
  hint?: string;
  /** Replaces the hint and turns it Root-canal red */
  error?: string;
  required?: boolean;
  children?: React.ReactNode;
}
export function Field(props: FieldProps): JSX.Element;
