import * as React from 'react';

/** Native select in the field skin — used for treatment and preferred-time pickers. */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  /** Strings, or {value,label} pairs */
  options?: Array<string | { value: string; label: string }>;
  placeholder?: string;
  invalid?: boolean;
}
export function Select(props: SelectProps): JSX.Element;
