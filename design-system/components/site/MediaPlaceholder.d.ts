import * as React from 'react';

/**
 * Stands in for clinic photography, which was not supplied. The caption states
 * exactly which photograph belongs there so it can be commissioned and dropped in.
 */
export interface MediaPlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** What photograph belongs here, e.g. "Dr Sethi with a patient, operatory, natural light" */
  caption: string;
  /** CSS aspect-ratio, e.g. "16 / 9", "4 / 5", "1 / 1" */
  ratio?: string;
  radius?: string;
}
export function MediaPlaceholder(props: MediaPlaceholderProps): JSX.Element;
