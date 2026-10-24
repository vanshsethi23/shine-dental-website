import * as React from 'react';

/** Multi-line field — "What would you like to be seen for?" and nothing longer. */
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  rows?: number;
}
export function Textarea(props: TextareaProps): JSX.Element;
