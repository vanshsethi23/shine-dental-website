import * as React from 'react';

export interface AccordionItem {
  question: string;
  answer: string;
}

/**
 * Patient questions. One panel open at a time, height animated at 180ms.
 */
export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: AccordionItem[];
  /** Index open on mount; -1 for all closed */
  defaultOpen?: number;
}
export function Accordion(props: AccordionProps): JSX.Element;
