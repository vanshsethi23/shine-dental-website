import * as React from 'react';

/** Single-line text field. Cool Paper fill, 12px radius, blue border on focus. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}
export function Input(props: InputProps): JSX.Element;
